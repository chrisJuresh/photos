var _o = Array.isArray, Cu = Array.prototype.indexOf, eo = Array.prototype.includes, wo = Array.from, Ou = Object.defineProperty, Ea = Object.getOwnPropertyDescriptor, Lu = Object.getOwnPropertyDescriptors, oc = Object.prototype, Nu = Array.prototype, _l = Object.getPrototypeOf, Kl = Object.isExtensible;
function Iu(t) {
  return typeof t == "function";
}
const Ct = () => {
};
function Du(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function lc() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function wl(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function ra(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const hn = 2, za = 4, yo = 8, ic = 1 << 24, Hn = 16, Un = 32, Er = 64, Jo = 128, Yn = 512, on = 1024, ln = 2048, er = 4096, En = 8192, Ln = 16384, ua = 32768, Qo = 1 << 25, Tr = 65536, to = 1 << 17, Fu = 1 << 18, Fa = 1 << 19, ju = 1 << 20, ir = 1 << 25, ia = 65536, no = 1 << 21, Ta = 1 << 22, Br = 1 << 23, aa = Symbol("$state"), Bu = Symbol("legacy props"), qu = Symbol(""), cc = Symbol("attributes"), $o = Symbol("class"), el = Symbol("style"), tl = Symbol("text"), Ks = Symbol("form reset"), ks = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Hu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function uc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Yu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Uu(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Wu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ku() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Gu(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Vu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Xu(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Zu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ju() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Qu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function $u() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ed = 1, td = 2, dc = 4, nd = 8, rd = 16, ad = 1, sd = 4, od = 8, ld = 16, id = 1, cd = 2, ud = 4, fc = 1, dd = 2, sn = Symbol("uninitialized"), fd = "http://www.w3.org/1999/xhtml";
function hd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function vd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function gd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function hc(t) {
  return t === this.v;
}
function pd(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function vc(t) {
  return !pd(t, this.v);
}
const md = [];
function Gl(t, e = !1, r = !1) {
  return Gs(t, /* @__PURE__ */ new Map(), "", md, null, r);
}
function Gs(t, e, r, a, s = null, o = !1) {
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
    if (_o(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      e.set(t, i), s !== null && e.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = Gs(u, e, r, a, null, o));
      }
      return i;
    }
    if (_l(t) === oc) {
      i = {}, e.set(t, i), s !== null && e.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Gs(
          // @ts-expect-error
          t[d],
          e,
          r,
          a,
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
      return Gs(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        e,
        r,
        a,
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
function Ca(t) {
  pn = t;
}
function Et(t, e = !1, r) {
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
function Tt(t) {
  var e = (
    /** @type {ComponentContext} */
    pn
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      Lc(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, pn = e.p, t ?? /** @type {T} */
  {};
}
function gc() {
  return !0;
}
let ta = [];
function pc() {
  var t = ta;
  ta = [], Du(t);
}
function Jn(t) {
  if (ta.length === 0 && !gs) {
    var e = ta;
    queueMicrotask(() => {
      e === ta && pc();
    });
  }
  ta.push(t);
}
function bd() {
  for (; ta.length > 0; )
    pc();
}
function mc(t) {
  var e = Mt;
  if (e === null)
    return Pt.f |= Br, t;
  if ((e.f & ua) === 0 && (e.f & za) === 0)
    throw t;
  Fr(t, e);
}
function Fr(t, e) {
  if (!(e !== null && (e.f & Ln) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & Jo) !== 0) {
        if ((e.f & ua) === 0)
          throw t;
        try {
          e.b.error(t);
          return;
        } catch (r) {
          t = r;
        }
      }
      e = e.parent;
    }
    throw t;
  }
}
const _d = -7169;
function Zt(t, e) {
  t.f = t.f & _d | e;
}
function yl(t) {
  (t.f & Yn) !== 0 || t.deps === null ? Zt(t, on) : Zt(t, er);
}
function bc(t) {
  if (t !== null)
    for (const e of t)
      (e.f & hn) === 0 || (e.f & ia) === 0 || (e.f ^= ia, bc(
        /** @type {Derived} */
        e.deps
      ));
}
function _c(t, e, r) {
  (t.f & ln) !== 0 ? e.add(t) : (t.f & er) !== 0 && r.add(t), bc(t.deps), Zt(t, on);
}
let js = !1;
function wd(t) {
  var e = js;
  try {
    return js = !1, [t(), js];
  } finally {
    js = e;
  }
}
function xl(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, Jn(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let Vl = !1;
function yd() {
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
            e[Ks]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function xd(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  Es(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function dr(t) {
  var e = Pt, r = Mt;
  Wn(null), ur(null);
  try {
    return t();
  } finally {
    Wn(e), ur(r);
  }
}
function kd(t, e, r, a = r) {
  t.addEventListener(e, () => dr(r));
  const s = (
    /** @type {any} */
    t[Ks]
  );
  s ? t[Ks] = () => {
    s(), a(!0);
  } : t[Ks] = () => a(!0), yd();
}
function wc(t) {
  let e = 0, r = ca(0), a;
  return () => {
    El() && (n(r), xo(() => (e === 0 && (a = en(() => t(() => ps(r)))), e += 1, () => {
      Jn(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, ps(r));
      });
    })));
  };
}
var Sd = Tr | Fa;
function Md(t, e, r, a) {
  new Ed(t, e, r, a);
}
class Ed {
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
  #b = wc(() => (this.#d = ca(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(e, r, a, s) {
    this.#e = e, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Mt
      );
      l.b = this, l.f |= Jo, a(o);
    }, this.parent = /** @type {Effect} */
    Mt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ba(() => {
      this.#h();
    }, Sd);
  }
  #m() {
    try {
      this.#o = Bn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(e);
    Jn(s), r && (this.#i = Bn(() => {
      r(
        this.#e,
        () => e,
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
  #_(e) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        gd();
        return;
      }
      r = !0, a && $u(), this.#i !== null && oa(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        Fr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#r = Bn(() => e(this.#e)), Jn(() => {
      var r = this.#s = document.createDocumentFragment(), a = kr();
      r.append(a), this.#o = this.#v(() => Bn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, oa(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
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
        var e = this.#s = document.createDocumentFragment();
        Al(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Bn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          St
        );
    } catch (r) {
      this.error(r);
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
    _c(e, this.#f, this.#p);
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
    var r = Mt, a = Pt, s = pn;
    ur(this.#a), Wn(this.#a), Ca(this.#a.ctx);
    try {
      return qr.ensure(), e();
    } catch (o) {
      return mc(o), null;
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
  #k(e, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(e, r);
      return;
    }
    this.#c += e, this.#c === 0 && (this.#w(r), this.#r && oa(this.#r, () => {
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
  update_pending_count(e, r) {
    this.#k(e, r), this.#g += e, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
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
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    St?.is_fork ? (this.#o && St.skip_effect(this.#o), this.#r && St.skip_effect(this.#r), this.#i && St.skip_effect(this.#i), St.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (Rn(this.#o), this.#o = null), this.#r && (Rn(this.#r), this.#r = null), this.#i && (Rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              Mt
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
        s = this.transform_error(e);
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
function Td(t, e, r, a) {
  const s = bs;
  var o = t.filter((g) => !g.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Mt
  ), c = Ad(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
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
  var v = yc();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((g) => /* @__PURE__ */ Rd(g))).then(d).catch((g) => Fr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), ro();
  }) : h();
}
function Ad() {
  var t = (
    /** @type {Effect} */
    Mt
  ), e = Pt, r = pn, a = (
    /** @type {Batch} */
    St
  );
  return function(o = !0) {
    ur(t), Wn(e), Ca(r), o && (t.f & Ln) === 0 && (a?.activate(), a?.apply());
  };
}
function ro(t = !0) {
  ur(null), Wn(null), Ca(null), t && St?.deactivate();
}
function yc() {
  var t = (
    /** @type {Effect} */
    Mt
  ), e = t.b, r = (
    /** @type {Batch} */
    St
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function bs(t) {
  var e = hn | ln;
  return Mt !== null && (Mt.f |= Fa), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: hc,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      sn
    ),
    wv: 0,
    parent: Mt,
    ac: null
  };
}
const cs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Rd(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    Mt
  );
  a === null && Yu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ca(
    /** @type {V} */
    sn
  ), l = !Pt, i = /* @__PURE__ */ new Set();
  return Ud(() => {
    var c = (
      /** @type {Effect} */
      Mt
    ), u = lc();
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
      St
    );
    if (l) {
      if ((c.f & ua) !== 0)
        var v = yc();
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
function Y(t) {
  const e = /* @__PURE__ */ bs(t);
  return jc(e), e;
}
// @__NO_SIDE_EFFECTS__
function Ss(t) {
  const e = /* @__PURE__ */ bs(t);
  return e.equals = vc, e;
}
function Pd(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      Rn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function kl(t) {
  var e, r = Mt, a = t.parent;
  if (!Ar && a !== null && t.v !== sn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ln | En)) !== 0)
    return hd(), t.v;
  ur(a);
  try {
    t.f &= ~ia, Pd(t), e = Yc(t);
  } finally {
    ur(r);
  }
  return e;
}
function xc(t) {
  var e = kl(t);
  if (!t.equals(e) && (t.wv = qc(), (!St?.is_fork || t.deps === null) && (St !== null ? (St.capture(t, e, !0), nl?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Zt(t, on);
    return;
  }
  Ar || (Qn !== null ? (El() || St?.is_fork) && Qn.set(t, e) : yl(t));
}
function zd(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && dr(() => {
        e.ac.abort(ks), e.ac = null;
      }), e.fn !== null && (e.teardown = Ct), _s(e, 0), Tl(e));
}
function kc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && La(e);
}
let zo = null, ba = null, St = null, nl = null, Qn = null, rl = null, gs = !1, Co = !1, ka = null, Vs = null;
var Xl = 0;
let Cd = 1;
class qr {
  id = Cd++;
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
      for (var e = a, r = !1; e.parent !== null; ) {
        if (this.#f.has(e)) {
          r = !0;
          break;
        }
        e = e.parent;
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
  skip_effect(e) {
    this.#f.has(e) || this.#f.set(e, { d: [], m: [] }), this.#p.delete(e);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(e, r = (a) => this.schedule(a)) {
    var a = this.#f.get(e);
    if (a) {
      this.#f.delete(e);
      for (var s of a.d)
        Zt(s, ln), r(s);
      for (s of a.m)
        Zt(s, er), r(s);
    }
    this.#p.add(e);
  }
  #m() {
    this.#e = !0, Xl++ > 1e3 && (this.#v(), Ld());
    for (const c of this.#c)
      this.#u.delete(c), Zt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Zt(c, er), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = ka = [], a = [], s = Vs = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Ec(c), this.#b() || this.discard(), u;
      }
    if (St = null, s.length > 0) {
      var o = qr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ka = null, Vs = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        Mc(c, u);
      s.length > 0 && /** @type {unknown} */
      St.#m();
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
  #y(e, r, a) {
    e.f ^= on;
    for (var s = e.first; s !== null; ) {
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
    for (var e = this.#n; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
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
    for (const [a, s] of e.current)
      !this.previous.has(a) && e.previous.has(a) && this.previous.set(a, e.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of e.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    e.async_deriveds.clear(), this.transfer_effects(e.#c, e.#u);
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
    this.oncommit(() => e.discard()), e.#v(), St = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(e) {
    for (var r = 0; r < e.length; r += 1)
      _c(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== sn && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & Br) === 0 && (this.current.set(e, [r, a]), Qn?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    St = this;
  }
  deactivate() {
    St = null, Qn = null;
  }
  flush() {
    try {
      Co = !0, St = this, this.#m();
    } finally {
      Xl = 0, rl = null, ka = null, Vs = null, Co = !1, St = null, Qn = null, sa.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(cs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#g.push(e);
  }
  #w() {
    for (let v = zo; v !== null; v = v.#t) {
      var e = v.id < this.id, r = [];
      for (const [h, [g, S]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (e && g !== a)
            v.current.set(h, [g, S]);
          else
            continue;
        }
        r.push(h);
      }
      if (e)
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
          e && v.discard();
        else if (r.length > 0) {
          if (e)
            for (const h of this.#p)
              v.unskip_effect(h, (g) => {
                (g.f & (Hn | Ta)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Sc(c, o, l, i);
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
  increment(e, r) {
    if (this.#o += 1, e) {
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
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
  transfer_effects(e, r) {
    for (const a of e)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    e.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(e) {
    this.#l.add(e);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(e) {
    this.#a.add(e);
  }
  settled() {
    return (this.#i ??= lc()).promise;
  }
  static ensure() {
    if (St === null) {
      const e = St = new qr();
      !Co && !gs && Jn(() => {
        e.#e || e.flush();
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
  schedule(e) {
    if (rl = e, e.b?.is_pending && (e.f & (za | yo | ic)) !== 0 && (e.f & ua) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ka !== null && r === Mt && (Pt === null || (Pt.f & hn) === 0))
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
      var e = this.#n, r = this.#t;
      e === null ? zo = r : e.#t = r, r === null ? ba = e : r.#n = e, this.linked = !1;
    }
  }
}
function Od(t) {
  var e = gs;
  gs = !0;
  try {
    for (var r; ; ) {
      if (bd(), St === null)
        return (
          /** @type {T} */
          r
        );
      St.flush();
    }
  } finally {
    gs = e;
  }
}
function Ld() {
  try {
    Vu();
  } catch (t) {
    Fr(t, rl);
  }
}
let mr = null;
function Zl(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (Ln | En)) === 0 && Ts(a) && (mr = /* @__PURE__ */ new Set(), La(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ic(a), mr?.size > 0)) {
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
function Sc(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & hn) !== 0 ? Sc(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (Ta | Hn)) !== 0 && (o & ln) === 0 && Sl(s, e, a) && (Zt(s, ln), Ml(
        /** @type {Effect} */
        s
      ));
    }
}
function Sl(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (eo.call(e, s))
        return !0;
      if ((s.f & hn) !== 0 && Sl(
        /** @type {Derived} */
        s,
        e,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(t, !1), !1;
}
function Ml(t) {
  St.schedule(t);
}
function Mc(t, e) {
  if (!((t.f & Un) !== 0 && (t.f & on) !== 0)) {
    (t.f & ln) !== 0 ? e.d.push(t) : (t.f & er) !== 0 && e.m.push(t), Zt(t, on);
    for (var r = t.first; r !== null; )
      Mc(r, e), r = r.next;
  }
}
function Ec(t) {
  Zt(t, on);
  for (var e = t.first; e !== null; )
    Ec(e), e = e.next;
}
let ao = /* @__PURE__ */ new Set();
const sa = /* @__PURE__ */ new Map();
let Tc = !1;
function ca(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: hc,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function re(t, e) {
  const r = ca(t);
  return jc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Nd(t, e = !1, r = !0) {
  const a = ca(t);
  return e || (a.equals = vc), a;
}
function x(t, e, r = !1) {
  Pt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (Pt.f & to) !== 0) && gc() && (Pt.f & (hn | Hn | Ta | to)) !== 0 && (cr === null || !cr.has(t)) && Qu();
  let a = r ? At(e) : e;
  return Oa(t, a, Vs);
}
function Oa(t, e, r = null) {
  if (!t.equals(e)) {
    sa.set(t, Ar ? e : t.v);
    var a = qr.ensure();
    if (a.capture(t, e), (t.f & hn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & ln) !== 0 && kl(s), Qn === null && yl(s);
    }
    t.wv = qc(), Rc(t, ln, r), Mt !== null && (Mt.f & on) !== 0 && (Mt.f & (Un | Er)) === 0 && (Fn === null ? Gd([t]) : Fn.push(t)), !a.is_fork && ao.size > 0 && !Tc && Id();
  }
  return e;
}
function Id() {
  Tc = !1;
  for (const t of ao) {
    (t.f & on) !== 0 && Zt(t, er);
    let e;
    try {
      e = Ts(t);
    } catch {
      e = !0;
    }
    e && La(t);
  }
  ao.clear();
}
function Ac(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return x(t, r), a;
}
function ps(t) {
  x(t, t.v + 1);
}
function Rc(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & ln) === 0;
      if (c && Zt(l, e), (i & to) !== 0)
        ao.add(
          /** @type {Effect} */
          l
        );
      else if ((i & hn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & ia) === 0 && (i & Yn && (Mt === null || (Mt.f & no) === 0) && (l.f |= ia), Rc(u, er, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Hn) !== 0 && mr !== null && mr.add(d), r !== null ? r.push(d) : Ml(d);
      }
    }
}
function At(t) {
  if (typeof t != "object" || t === null || aa in t)
    return t;
  const e = _l(t);
  if (e !== oc && e !== Nu)
    return t;
  var r = /* @__PURE__ */ new Map(), a = _o(t), s = /* @__PURE__ */ re(0), o = la, l = (i) => {
    if (la === o)
      return i();
    var c = Pt, u = la;
    Wn(null), $l(o);
    var d = i();
    return Wn(c), $l(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ re(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Zu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ re(u.value);
          return r.set(c, v), v;
        }) : x(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ re(sn));
            r.set(c, d), ps(s);
          }
        } else
          x(u, sn), ps(s);
        return !0;
      },
      get(i, c, u) {
        if (c === aa)
          return t;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Ea(i, c)?.writable) && (d = l(() => {
          var g = At(v ? i[c] : sn), S = /* @__PURE__ */ re(g);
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
        if (u !== void 0 || Mt !== null && (!d || Ea(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? At(i[c]) : sn, g = /* @__PURE__ */ re(h);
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
            S !== void 0 ? x(S, sn) : g in i && (S = l(() => /* @__PURE__ */ re(sn)), r.set(g + "", S));
          }
        if (v === void 0)
          (!h || Ea(i, c)?.writable) && (v = l(() => /* @__PURE__ */ re(void 0)), x(v, At(u)), r.set(c, v));
        else {
          h = v.v !== sn;
          var b = l(() => At(u));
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
        Ju();
      }
    }
  );
}
function Jl(t) {
  try {
    if (t !== null && typeof t == "object" && aa in t)
      return t[aa];
  } catch {
  }
  return t;
}
function Dd(t, e) {
  return Object.is(Jl(t), Jl(e));
}
var Qt, Pc, zc, Cc;
function Fd() {
  if (Qt === void 0) {
    Qt = window, Pc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    zc = Ea(e, "firstChild").get, Cc = Ea(e, "nextSibling").get, Kl(t) && (t[$o] = void 0, t[cc] = null, t[el] = void 0, t.__e = void 0), Kl(r) && (r[tl] = void 0);
  }
}
function kr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function br(t) {
  return (
    /** @type {TemplateNode | null} */
    zc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Ms(t) {
  return (
    /** @type {TemplateNode | null} */
    Cc.call(t)
  );
}
function f(t, e) {
  return /* @__PURE__ */ br(t);
}
function Xe(t, e = !1) {
  {
    var r = /* @__PURE__ */ br(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ms(r) : r;
  }
}
function p(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ms(a);
  return a;
}
function jd(t) {
  t.textContent = "";
}
function Oc() {
  return !1;
}
function Bd(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function qd(t) {
  Mt === null && (Pt === null && Gu(), Ku()), Ar && Wu();
}
function Hd(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function Rr(t, e) {
  var r = Mt;
  r !== null && (r.f & En) !== 0 && (t |= En);
  var a = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: t | ln | Yn,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  St?.register_created_effect(a);
  var s = a;
  if ((t & za) !== 0)
    ka !== null ? ka.push(a) : qr.ensure().schedule(a);
  else if (e !== null) {
    try {
      La(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fa) === 0 && (s = s.first, (t & Hn) !== 0 && (t & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && Hd(s, r), Pt !== null && (Pt.f & hn) !== 0 && (t & Er) === 0)) {
    var o = (
      /** @type {Derived} */
      Pt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function El() {
  return Pt !== null && !$n;
}
function Es(t) {
  const e = Rr(yo, null);
  return Zt(e, on), e.teardown = t, e;
}
function zt(t) {
  qd();
  var e = (
    /** @type {Effect} */
    Mt.f
  ), r = !Pt && (e & Un) !== 0 && pn !== null && !pn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      pn
    );
    (a.e ??= []).push(t);
  } else
    return Lc(t);
}
function Lc(t) {
  return Rr(za | ju, t);
}
function Yd(t) {
  qr.ensure();
  const e = Rr(Er | Fa, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? oa(e, () => {
      Rn(e), a(void 0);
    }) : (Rn(e), a(void 0));
  });
}
function ja(t) {
  return Rr(za, t);
}
function Ud(t) {
  return Rr(Ta | Fa, t);
}
function xo(t, e = 0) {
  return Rr(yo | e, t);
}
function q(t, e = [], r = [], a = []) {
  Td(a, e, r, (s) => {
    Rr(yo, () => {
      t(...s.map(n));
    });
  });
}
function Ba(t, e = 0) {
  var r = Rr(Hn | e, t);
  return r;
}
function Bn(t) {
  return Rr(Un | Fa, t);
}
function Nc(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = Ar, a = Pt;
    Ql(!0), Wn(null);
    try {
      e.call(null);
    } finally {
      Ql(r), Wn(a);
    }
  }
}
function Tl(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && dr(() => {
      s.abort(ks);
    });
    var a = r.next;
    (r.f & Er) !== 0 ? r.parent = null : Rn(r, e), r = a;
  }
}
function Wd(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & Un) === 0 && Rn(e), e = r;
  }
}
function Rn(t, e = !0) {
  var r = !1;
  (e || (t.f & Fu) !== 0) && t.nodes !== null && t.nodes.end !== null && (Kd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= Qo, Tl(t, e && !r), _s(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Nc(t), t.f ^= Qo, t.f |= Ln;
  var s = t.parent;
  s !== null && s.first !== null && Ic(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Kd(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ Ms(t);
    t.remove(), t = r;
  }
}
function Ic(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function oa(t, e, r = !0) {
  var a = [];
  Dc(t, a, !0);
  var s = () => {
    r && Rn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Dc(t, e, r) {
  if ((t.f & En) === 0) {
    t.f ^= En;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Er) === 0) {
        var l = (s.f & Tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (t.f & Hn) !== 0;
        Dc(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function so(t) {
  Fc(t, !0);
}
function Fc(t, e) {
  if ((t.f & En) !== 0) {
    t.f ^= En, (t.f & on) === 0 && (Zt(t, ln), qr.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & Un) !== 0;
      Fc(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function Al(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ms(r);
      e.append(r), r = s;
    }
}
let Xs = !1, Ar = !1;
function Ql(t) {
  Ar = t;
}
let Pt = null, $n = !1;
function Wn(t) {
  Pt = t;
}
let Mt = null;
function ur(t) {
  Mt = t;
}
let cr = null;
function jc(t) {
  Pt !== null && (cr ??= /* @__PURE__ */ new Set()).add(t);
}
let An = null, Cn = 0, Fn = null;
function Gd(t) {
  Fn = t;
}
let Bc = 1, na = 0, la = na;
function $l(t) {
  la = t;
}
function qc() {
  return ++Bc;
}
function Ts(t) {
  var e = t.f;
  if ((e & ln) !== 0)
    return !0;
  if (e & hn && (t.f &= ~ia), (e & er) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ts(
        /** @type {Derived} */
        o
      ) && xc(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Zt(t, on);
  }
  return !1;
}
function Hc(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(cr !== null && cr.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & hn) !== 0 ? Hc(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Zt(o, ln) : (o.f & on) !== 0 && Zt(o, er), Ml(
        /** @type {Effect} */
        o
      ));
    }
}
function Yc(t) {
  var e = An, r = Cn, a = Fn, s = Pt, o = cr, l = pn, i = $n, c = la, u = t.f;
  An = /** @type {null | Value[]} */
  null, Cn = 0, Fn = null, Pt = (u & (Un | Er)) === 0 ? t : null, cr = null, Ca(t.ctx), $n = !1, la = ++na, t.ac !== null && (dr(() => {
    t.ac.abort(ks);
  }), t.ac = null);
  try {
    t.f |= no;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= ua;
    var h = t.deps, g = St?.is_fork;
    if (An !== null) {
      var S;
      if (g || _s(t, Cn), h !== null && Cn > 0)
        for (h.length = Cn + An.length, S = 0; S < An.length; S++)
          h[Cn + S] = An[S];
      else
        t.deps = h = An;
      if (El() && (t.f & Yn) !== 0)
        for (S = Cn; S < h.length; S++)
          (h[S].reactions ??= []).push(t);
    } else !g && h !== null && Cn < h.length && (_s(t, Cn), h.length = Cn);
    if (gc() && Fn !== null && !$n && h !== null && (t.f & (hn | er | ln)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Fn.length; S++)
        Hc(
          Fn[S],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (na++, s.deps !== null)
        for (let b = 0; b < r; b += 1)
          s.deps[b].rv = na;
      if (e !== null)
        for (const b of e)
          b.rv = na;
      Fn !== null && (a === null ? a = Fn : a.push(.../** @type {Source[]} */
      Fn));
    }
    return (t.f & Br) !== 0 && (t.f ^= Br), v;
  } catch (b) {
    return mc(b);
  } finally {
    t.f ^= no, An = e, Cn = r, Fn = a, Pt = s, cr = o, Ca(l), $n = i, la = c;
  }
}
function Vd(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = Cu.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & hn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !eo.call(An, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~ia), o.v !== sn && yl(o), o.ac !== null && dr(() => {
      o.ac.abort(ks), o.ac = null, Zt(o, ln);
    }), zd(o), _s(o, 0);
  }
}
function _s(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      Vd(t, r[a]);
}
function La(t) {
  var e = t.f;
  if ((e & Ln) === 0) {
    Zt(t, on);
    var r = Mt, a = Xs;
    Mt = t, Xs = (e & (Un | Er)) === 0;
    try {
      (e & (Hn | ic)) !== 0 ? Wd(t) : Tl(t), Nc(t);
      var s = Yc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Bc;
      var o;
    } finally {
      Xs = a, Mt = r;
    }
  }
}
async function Hr() {
  await Promise.resolve(), Od();
}
function n(t) {
  var e = t.f, r = (e & hn) !== 0;
  if (Pt !== null && !$n) {
    var a = Mt !== null && (Mt.f & Ln) !== 0;
    if (!a && (cr === null || !cr.has(t))) {
      var s = Pt.deps;
      if ((Pt.f & no) !== 0)
        t.rv < na && (t.rv = na, An === null && s !== null && s[Cn] === t ? Cn++ : An === null ? An = [t] : An.push(t));
      else {
        Pt.deps ??= [], eo.call(Pt.deps, t) || Pt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Pt] : eo.call(o, Pt) || o.push(Pt);
      }
    }
  }
  if (Ar && sa.has(t))
    return sa.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Ar) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || Wc(l)) && (i = kl(l)), sa.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && Pt !== null && (Xs || (Pt.f & Yn) !== 0), u = (l.f & ua) === 0;
    Ts(l) && (c && (l.f |= Yn), xc(l)), c && !u && (kc(l), Uc(l));
  }
  if (Qn?.has(t))
    return Qn.get(t);
  if ((t.f & Br) !== 0)
    throw t.v;
  return t.v;
}
function Uc(t) {
  if (t.f |= Yn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & hn) !== 0 && (e.f & Yn) === 0 && (kc(
        /** @type {Derived} */
        e
      ), Uc(
        /** @type {Derived} */
        e
      ));
}
function Wc(t) {
  if (t.v === sn) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (sa.has(e) || (e.f & hn) !== 0 && Wc(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function en(t) {
  var e = $n;
  try {
    return $n = !0, t();
  } finally {
    $n = e;
  }
}
const Xd = ["touchstart", "touchmove"];
function Zd(t) {
  return Xd.includes(t);
}
const us = Symbol("events"), Kc = /* @__PURE__ */ new Set(), al = /* @__PURE__ */ new Set();
function Gc(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || sl.call(e, o), !o.cancelBubble)
      return dr(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Jn(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function Jd(t, e, r, a = {}) {
  var s = Gc(e, t, r, a);
  return () => {
    t.removeEventListener(e, s, a);
  };
}
function Rt(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = Gc(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && Es(() => {
    e.removeEventListener(t, l, o);
  });
}
function ee(t, e, r) {
  (e[us] ??= {})[t] = r;
}
function Ot(t) {
  for (var e = 0; e < t.length; e++)
    Kc.add(t[e]);
  for (var r of al)
    r(t);
}
let ei = null;
function sl(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ei = t;
  var l = 0, i = ei === t && t[us];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[us] = e;
      return;
    }
    var u = s.indexOf(e);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Ou(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = Pt, v = Mt;
    Wn(null), ur(null);
    try {
      for (var h, g = []; o !== null && o !== e; ) {
        try {
          var S = o[us]?.[a];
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
      t[us] = e, delete t.currentTarget, Wn(d), ur(v);
    }
  }
}
const Qd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function $d(t) {
  return (
    /** @type {string} */
    Qd?.createHTML(t) ?? t
  );
}
function Vc(t) {
  var e = Bd("template");
  return e.innerHTML = $d(t.replaceAll("<!>", "<!---->")), e.content;
}
function Na(t, e) {
  var r = (
    /** @type {Effect} */
    Mt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(t, e) {
  var r = (e & fc) !== 0, a = (e & dd) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Vc(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ br(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Pc ? document.importNode(s, !0) : s.cloneNode(!0)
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
function ef(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & fc) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Vc(o)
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
function Pn(t, e) {
  return /* @__PURE__ */ ef(t, e, "svg");
}
function Jt(t = "") {
  {
    var e = kr(t + "");
    return Na(e, e), e;
  }
}
function On() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = kr();
  return t.append(e, r), Na(e, r), t;
}
function k(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let ol = !0;
function j(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[tl] ??= t.nodeValue) && (t[tl] = r, t.nodeValue = `${r}`);
}
function tf(t, e) {
  return nf(t, e);
}
const Bs = /* @__PURE__ */ new Map();
function nf(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Fd();
  var c = void 0, u = Yd(() => {
    var d = r ?? e.appendChild(kr());
    Md(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Et({});
        var S = (
          /** @type {ComponentContext} */
          pn
        );
        o && (S.c = o), s && (a.$$events = s), ol = l, c = t(g, a) || {}, ol = !0, Tt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var S = 0; S < g.length; S++) {
        var b = g[S];
        if (!v.has(b)) {
          v.add(b);
          var w = Zd(b);
          for (const E of [e, document]) {
            var M = Bs.get(E);
            M === void 0 && (M = /* @__PURE__ */ new Map(), Bs.set(E, M));
            var y = M.get(b);
            y === void 0 ? (E.addEventListener(b, sl, { passive: w }), M.set(b, 1)) : M.set(b, y + 1);
          }
        }
      }
    };
    return h(wo(Kc)), al.add(h), () => {
      for (var g of v)
        for (const w of [e, document]) {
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
  return rf.set(c, u), c;
}
let rf = /* @__PURE__ */ new WeakMap();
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
  constructor(e, r = !0) {
    this.anchor = e, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (e) => {
    if (this.#e.has(e)) {
      var r = (
        /** @type {Key} */
        this.#e.get(e)
      ), a = this.#n.get(r);
      if (a)
        so(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (so(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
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
  #r = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      St
    ), s = Oc();
    if (r && !this.#n.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = kr();
        o.append(l), this.#t.set(e, {
          effect: Bn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          e,
          Bn(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [i, c] of this.#n)
        i === e ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function te(t, e, r = !1) {
  var a = new ko(t), s = r ? Tr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ba(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const af = Symbol("NaN");
function oo(t, e, r) {
  var a = new ko(t);
  Ba(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    af), a.ensure(s, r);
  });
}
function Zn(t, e) {
  return e;
}
function sf(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let v = e[i];
    oa(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            ll(t, wo(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      jd(d), d.append(u), t.items.clear();
    }
    ll(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ll(t, e, r = !0) {
  var a;
  if (t.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if (a?.has(o)) {
      o.f |= ir;
      const l = document.createDocumentFragment();
      Al(o, l);
    } else
      Rn(e[s], r);
  }
}
var ti;
function mt(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & dc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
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
    (y.effect.f & Ln) === 0 && (y.pending.delete(E), y.fallback = d, of(y, h, l, e, a), d !== null && (h.length === 0 ? (d.f & ir) === 0 ? so(d) : (d.f ^= ir, ds(d, null, l)) : oa(d, () => {
      d = null;
    })));
  }
  function w(E) {
    y.pending.delete(E);
  }
  var M = Ba(() => {
    h = /** @type {V[]} */
    n(v);
    for (var E = h.length, P = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      St
    ), z = Oc(), F = 0; F < E; F += 1) {
      var B = h[F], H = a(B, F), A = S ? null : i.get(H);
      A ? (A.v && Oa(A.v, B), A.i && Oa(A.i, F), z && L.unskip_effect(A.e)) : (A = lf(
        i,
        S ? l : ti ??= kr(),
        B,
        H,
        F,
        s,
        e,
        r
      ), S || (A.e.f |= ir), i.set(H, A)), P.add(H);
    }
    if (E === 0 && o && !d && (S ? d = Bn(() => o(l)) : (d = Bn(() => o(ti ??= kr())), d.f |= ir)), E > P.size && Uu(), !S)
      if (g.set(L, P), z) {
        for (const [N, D] of i)
          P.has(N) || L.skip_effect(D.e);
        L.oncommit(b), L.ondiscard(w);
      } else
        b(L);
    n(v);
  }), y = { effect: M, items: i, pending: g, outrogroups: null, fallback: d };
  S = !1;
}
function ss(t) {
  for (; t !== null && (t.f & Un) === 0; )
    t = t.next;
  return t;
}
function of(t, e, r, a, s) {
  var o = (a & nd) !== 0, l = e.length, i = t.items, c = ss(t.effect.first), u, d = null, v, h = [], g = [], S, b, w, M;
  if (o)
    for (M = 0; M < l; M += 1)
      S = e[M], b = s(S, M), w = /** @type {EachItem} */
      i.get(b).e, (w.f & ir) === 0 && (w.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(w));
  for (M = 0; M < l; M += 1) {
    if (S = e[M], b = s(S, M), w = /** @type {EachItem} */
    i.get(b).e, t.outrogroups !== null)
      for (const A of t.outrogroups)
        A.pending.delete(w), A.done.delete(w);
    if ((w.f & En) !== 0 && (so(w), o && (w.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & ir) !== 0)
      if (w.f ^= ir, w === c)
        ds(w, null, r);
      else {
        var y = d ? d.next : c;
        w === t.effect.last && (t.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Lr(t, d, w), Lr(t, w, y), ds(w, y, r), d = w, h = [], g = [], c = ss(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (h.length < g.length) {
          var E = g[0], P;
          d = E.prev;
          var L = h[0], z = h[h.length - 1];
          for (P = 0; P < h.length; P += 1)
            ds(h[P], E, r);
          for (P = 0; P < g.length; P += 1)
            u.delete(g[P]);
          Lr(t, L.prev, z.next), Lr(t, d, L), Lr(t, z, E), c = E, d = z, M -= 1, h = [], g = [];
        } else
          u.delete(w), ds(w, c, r), Lr(t, w.prev, w.next), Lr(t, w, d === null ? t.effect.first : d.next), Lr(t, d, w), d = w;
        continue;
      }
      for (h = [], g = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ss(c.next);
      if (c === null)
        continue;
    }
    (w.f & ir) === 0 && h.push(w), d = w, c = ss(w.next);
  }
  if (t.outrogroups !== null) {
    for (const A of t.outrogroups)
      A.pending.size === 0 && (ll(t, wo(A.done)), t.outrogroups?.delete(A));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var F = [];
    if (u !== void 0)
      for (w of u)
        (w.f & En) === 0 && F.push(w);
    for (; c !== null; )
      (c.f & En) === 0 && c !== t.fallback && F.push(c), c = ss(c.next);
    var B = F.length;
    if (B > 0) {
      var H = (a & dc) !== 0 && l === 0 ? r : null;
      if (o) {
        for (M = 0; M < B; M += 1)
          F[M].nodes?.a?.measure();
        for (M = 0; M < B; M += 1)
          F[M].nodes?.a?.fix();
      }
      sf(t, F, H);
    }
  }
  o && Jn(() => {
    if (v !== void 0)
      for (w of v)
        w.nodes?.a?.apply();
  });
}
function lf(t, e, r, a, s, o, l, i) {
  var c = (l & ed) !== 0 ? (l & rd) === 0 ? /* @__PURE__ */ Nd(r, !1, !1) : ca(r) : null, u = (l & td) !== 0 ? ca(s) : null;
  return {
    v: c,
    i: u,
    e: Bn(() => (o(e, c ?? r, u ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function ds(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & ir) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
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
function Lr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function As(t, e, ...r) {
  var a = new ko(t);
  Ba(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
function cf(t, e, r) {
  var a = new ko(t);
  Ba(() => {
    var s = e() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Tr);
}
const uf = () => performance.now(), _r = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => uf(),
  tasks: /* @__PURE__ */ new Set()
};
function Xc() {
  const t = _r.now();
  _r.tasks.forEach((e) => {
    e.c(t) || (_r.tasks.delete(e), e.f());
  }), _r.tasks.size !== 0 && _r.tick(Xc);
}
function df(t) {
  let e;
  return _r.tasks.size === 0 && _r.tick(Xc), {
    promise: new Promise((r) => {
      _r.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      _r.tasks.delete(e);
    }
  };
}
function qs(t, e) {
  dr(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function ff(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function ni(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = ff(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const hf = (t) => t;
function vf(t, e, r) {
  var a = (
    /** @type {Effect} */
    Mt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = e()(this.element, { from: o, to: l }, r?.());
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
function tr(t, e, r, a) {
  var s = (t & id) !== 0, o = (t & cd) !== 0, l = s && o, i = (t & ud) !== 0, c = l ? "both" : s ? "in" : "out", u, d = e.inert, v = e.style.overflow, h, g;
  function S() {
    return dr(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (e.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = lo(
        e,
        S(),
        g,
        1,
        () => {
          qs(e, "introstart");
        },
        () => {
          qs(e, "introend"), h?.abort(), h = u = void 0, e.style.overflow = v;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      e.inert = !0, g = lo(
        e,
        S(),
        h,
        0,
        () => {
          qs(e, "outrostart");
        },
        () => {
          qs(e, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, w = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Mt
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
function lo(t, e, r, a, s, o) {
  var l = a === 1;
  if (Iu(e)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var M = e({ direction: l ? "in" : "out" });
        i = lo(t, M, r, a, s, o);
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
  if (r?.deactivate(), !e?.duration && !e?.delay)
    return s(), o(), {
      abort: Ct,
      deactivate: Ct,
      reset: Ct,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = hf } = e;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var S = ni(d(0, 1));
    g.push(S, S);
  }
  var b = () => 1 - a, w = t.animate(g, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var M = r?.t() ?? 1 - a;
    r?.abort();
    var y = a - M, E = (
      /** @type {number} */
      e.duration * Math.abs(y)
    ), P = [];
    if (E > 0) {
      var L = !1;
      if (d)
        for (var z = Math.ceil(E / 16.666666666666668), F = 0; F <= z; F += 1) {
          var B = M + y * h(F / z), H = ni(d(B, 1 - B));
          P.push(H), L ||= H.overflow === "hidden";
        }
      L && (t.style.overflow = "hidden"), b = () => {
        var A = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return M + y * h(A / E);
      }, v && df(() => {
        if (w.playState !== "running") return !1;
        var A = b();
        return v(A, 1 - A), !0;
      });
    }
    w = t.animate(P, { duration: E, fill: "forwards" }), w.onfinish = () => {
      b = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Ct);
    },
    deactivate: () => {
      o = Ct;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => b()
  };
}
function nn(t, e, r) {
  ja(() => {
    var a = en(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Zc(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = Zc(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function gf() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = Zc(t)) && (a && (a += " "), a += e);
  return a;
}
function So(t) {
  return typeof t == "object" ? gf(t) : t ?? "";
}
const ri = [...` 	
\r\f \v\uFEFF`];
function pf(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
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
function ai(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function mf(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += ai(a)), s && (r += ai(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function He(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[$o]
  );
  if (l !== r || l === void 0) {
    var i = pf(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[$o] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function Oo(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function Nt(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[el]
  );
  if (s !== e) {
    var o = mf(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[el] = e;
  } else a && (Array.isArray(a) ? (Oo(t, r?.[0], a[0]), Oo(t, r?.[1], a[1], "important")) : Oo(t, r, a));
  return a;
}
function fs(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!_o(e))
      return vd();
    for (var a of t.options)
      a.selected = e.includes(si(a));
    return;
  }
  for (a of t.options) {
    var s = si(a);
    if (Dd(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function Hs(t) {
  var e = new MutationObserver(() => {
    "__value" in t && fs(t, t.__value);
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
const bf = Symbol("is custom element"), _f = Symbol("is html"), wf = Hu ? "progress" : "PROGRESS";
function wr(t, e) {
  var r = Rl(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== wf) || (t.value = e ?? "");
}
function yf(t, e) {
  var r = Rl(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function ue(t, e, r, a) {
  var s = Rl(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[qu] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && xf(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Rl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[cc] ??= {
      [bf]: t.nodeName.includes("-"),
      [_f]: t.namespaceURI === fd
    }
  );
}
var oi = /* @__PURE__ */ new Map();
function xf(t) {
  var e = t.getAttribute("is") || t.nodeName, r = oi.get(e);
  if (r) return r;
  oi.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Lu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = _l(s);
  }
  return r;
}
function ws(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  kd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Lo(t) ? No(o) : o, r(o), St !== null && a.add(St), await Hr(), o !== (o = e())) {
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
  en(e) == null && t.value && (r(Lo(t) ? No(t.value) : t.value), St !== null && a.add(St)), xo(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        St
      );
      if (a.has(o))
        return;
    }
    Lo(t) && s === No(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Lo(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function No(t) {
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
  observe(e, r) {
    var a = this.#e.get(e) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(e, a), this.#l().observe(e, this.#t), () => {
      var s = this.#e.get(e);
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#n.unobserve(e));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
          Pl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var kf = /* @__PURE__ */ new Pl({
  box: "border-box"
});
function Yr(t, e, r) {
  var a = kf.observe(t, () => r(t[e]));
  ja(() => (en(() => r(t[e])), a));
}
function Io(t, e) {
  return t === e || t?.[aa] === e;
}
function yn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    Mt
  );
  return ja(() => {
    var l, i;
    return xo(() => {
      l = i, i = [], en(() => {
        Io(r(...i), t) || (e(t, ...i), l && Io(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Qo; )
        c = c.parent;
      const u = () => {
        i && Io(r(...i), t) && e(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Sf(t, e, r = e) {
  var a = t === "x", s = () => dr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  xo(() => {
    var u = e();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ja(s), Es(() => {
    removeEventListener("scroll", s);
  });
}
function Jc(t, e) {
  xd(window, ["resize"], () => dr(() => e(window[t])));
}
function se(t, e, r, a) {
  var s = !0, o = (r & od) !== 0, l = (r & ld) !== 0, i = (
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
    var h = aa in t || Bu in t;
    v = Ea(t, e)?.set ?? (h && e in t ? (P) => t[e] = P : void 0);
  }
  var g, S = !1;
  o ? [g, S] = wd(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = d(), v && (Xu(), v(g)));
  var b;
  if (b = () => {
    var P = (
      /** @type {V} */
      t[e]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (r & sd) === 0)
    return b;
  if (v) {
    var w = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, L) {
        return arguments.length > 0 ? ((!L || w || S) && v(L ? b() : P), P) : b();
      })
    );
  }
  var M = !1, y = ((r & ad) !== 0 ? bs : Ss)(() => (M = !1, b()));
  o && n(y);
  var E = (
    /** @type {Effect} */
    Mt
  );
  return (
    /** @type {() => V} */
    (function(P, L) {
      if (arguments.length > 0) {
        const z = L ? n(y) : o ? At(P) : P;
        return x(y, z), M = !0, i !== void 0 && (i = z), P;
      }
      return Ar && M || (E.f & Ln) !== 0 ? y.v : n(y);
    })
  );
}
function vn(t) {
  pn === null && uc(), zt(() => {
    const e = en(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function Mf(t) {
  pn === null && uc(), vn(() => () => en(t));
}
const Ef = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ef);
function Tf(t) {
  const e = new URLSearchParams();
  for (const [a, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) e.append(a, String(o));
      else
        e.set(a, String(s));
  const r = e.toString();
  return r ? "?" + r : "";
}
async function In(t, e = {}) {
  const r = await fetch(t + Tf(e));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Nr(t, e) {
  const r = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(e)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function li(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Dt = {
  // --- reads
  photos: (t) => In("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => In("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => In("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => In("/api/triage/counts", { ...li(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => In("/api/triage/files"),
  screen: (t, e = {}) => In("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => In("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => In("/api/triage/page", { ...li(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => In("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => Nr("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => Nr("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => Nr("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => Nr("/api/triage/override", { sha256: t, decision: e }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => In("/api/people"),
  faces: (t) => In("/api/people/faces", t),
  name: (t) => Nr("/api/people", t),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Nr("/api/stack", t),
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
  revealPhoto: (t) => Nr("/api/reveal", { id: t }),
  revealOrigin: (t) => Nr("/api/reveal", { origin: t }),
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
  rebuildStatus: () => In("/api/triage/rebuild")
};
function Af() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Qc(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const ii = ["B", "KB", "MB", "GB", "TB"];
function Nn(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < ii.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${ii[r]}`;
}
function pt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Rf, Pf] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Sr(t, e = "long") {
  return (e === "long" ? Rf : Pf).format(Mo(t));
}
const zf = new Intl.DateTimeFormat(void 0, { month: "long" }), zl = new Intl.DateTimeFormat(void 0, { month: "short" }), Cf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), $c = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Mo(t) {
  const [e, r, a] = t.split("-").map(Number);
  return new Date(e, r - 1, a);
}
function Of(t) {
  return t ? { name: zl.format(Mo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Lf(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Mo(t);
  return {
    month: zl.format(r),
    year: e ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: $c.format(r)
  };
}
function Nf(t, e, r) {
  if (!t) return [["No date", ""]];
  const a = Mo(t), s = t.slice(0, 4), o = Cf.format(a), l = $c.format(a);
  return e && r >= 164 ? [[(r >= 202 ? zf : zl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, e ? s : l]];
}
const Cl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], eu = "photos.days";
function If() {
  const t = localStorage.getItem(eu);
  return Cl.some(({ value: e }) => e === t) ? t : "above";
}
function Df(t) {
  return localStorage.setItem(eu, t), t;
}
async function gr(t, e) {
  let r;
  try {
    r = await fetch(`/api/import${t}`, e === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e)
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
  scan: (t) => gr("/scan", t === void 0 ? {} : { source: t }),
  add: () => gr("/add", {}),
  stop: () => gr("/stop", {}),
  drop: () => gr("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += ci)
      await gr("/choose", { [t]: e.slice(r, r + ci) });
  }
}, il = (t) => `/api/import/t/${t.s}.webp`, Ff = (t) => `/api/import/p/${t.s}.webp`, jf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, io = (t) => jf[t.hint], tu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", cl = (t) => t ? Sr(t) : "No reliable date";
function Bf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Eo(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const ul = (t, e, r = e + "s") => `${pt(t)} ${t === 1 ? e : r}`, dl = (t, e) => [t && ul(t, "photo"), e && ul(e, "video")].filter(Boolean).join(" and "), fl = "http://www.w3.org/2000/svg", Qr = {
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
}, qf = [
  { dark: "tint", light: "tintLight", base: Qr },
  { dark: "sheet", light: "sheetLight", base: yr },
  { dark: "control", light: "controlLight", base: yr },
  { dark: "ink", light: "inkLight", base: yr },
  { dark: "tally", light: "tallyLight", base: yr },
  { dark: "tallyInk", light: "tallyInkLight", base: yr }
], hl = /* @__PURE__ */ new Set();
let qn = { ...yr };
function Hf() {
  return qn;
}
function Do(t) {
  qn = Wf(t), Ol();
  for (const e of hl) e(qn);
  return qn;
}
function Yf(t) {
  return hl.add(t), () => hl.delete(t);
}
function hs(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function Uf(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: fn(hs(t.r, e.r), 0, 255),
    g: fn(hs(t.g, e.g), 0, 255),
    b: fn(hs(t.b, e.b), 0, 255),
    a: fn(hs(t.a, e.a), 0, 1)
  };
}
function Wf(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(yr))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = Uf(e[a], s) : r[a] = hs(e[a], s);
  return r;
}
function Dn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Xt(a, 3)})`;
}
function Xt(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function ui(t, e) {
  const r = 0.4 + fn(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - fn(e, 0, 100) / 100) };
}
function di(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? fn(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return fn(o ** (0.1 + fn(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Kf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Gf(t, e, r) {
  const a = fn(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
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
  for (const [g, S, b] of Kf)
    for (let w = 0; w <= u; w++) {
      const [M, y] = d[b ? u - w : w];
      h(g * (i + M), S * (c + y), g * M ** (a - 1), -S * y ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Xt(di(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Ol() {
  const t = qn, e = document.documentElement.style, r = ui(t.refFresnelRange, t.refFresnelHardness), a = ui(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Xt(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Xt(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", Dn(t.tint)), e.setProperty("--glass-tint-light", Dn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", Dn(t.sheet)), e.setProperty("--glass-tint-sheet-light", Dn(t.sheetLight)), e.setProperty("--glass-ctl-dark", Dn(t.control)), e.setProperty("--glass-ctl-light", Dn(t.controlLight)), e.setProperty("--glass-text-dark", Dn(t.ink)), e.setProperty("--glass-text-light", Dn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", Dn(t.tally)), e.setProperty("--glass-tint-tally-light", Dn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", Dn(t.tallyInk)), e.setProperty("--glass-text-tally-light", Dn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Xt(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Xt(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Xt(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Xt(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Xt(t.shadowX)}px ${Xt(-t.shadowY)}px ${Xt(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Xt(fn(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Xt(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Xt(Math.log2(fn(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Xt(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Xt(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Xt(fn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Xt(a.width)}px`), e.setProperty("--glass-glare-blur", `${Xt(a.blur)}px`);
}
function fn(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function Vf(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Xf = 0.75;
function Zf(t, e, r) {
  const a = t / 2, s = e / 2, o = fn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (h, g) => Vf(h - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, S = Math.asin(fn(g * g, 0, 1)), b = Math.asin(fn(Math.sin(S) / c, 0, 1));
    v[h] = Math.tan(S - b) * i;
  }
  return (h, g) => {
    const S = Math.max(-u(h, g), Xf);
    if (S >= i) return null;
    const b = v[Math.round(S / i * d)];
    if (b === 0) return null;
    const w = 0.75, M = u(h + w, g) - u(h - w, g), y = u(h, g + w) - u(h, g - w), E = Math.hypot(M, y);
    if (E === 0) return null;
    const P = -b / E;
    return { dx: M * P, dy: y * P };
  };
}
function Jf(t, e, r, a) {
  const s = Math.round(t * r), o = Math.round(e * r), l = document.createElement("canvas");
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
function jo(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Xt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
const Qf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _a = null, $f = 0;
function eh() {
  if (_a) return _a;
  const t = document.createElementNS(fl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), _a = document.createElementNS(fl, "defs"), t.appendChild(_a), document.body.appendChild(t), _a.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Qf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _a;
}
function rn(t) {
  const e = `glass-refract-${++$f}`, r = document.createElementNS(fl, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), eh().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const v = matchMedia("(pointer: coarse)").matches;
  function h() {
    t.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), t.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function g() {
    const L = getComputedStyle(t), z = L.borderTopLeftRadius, F = Number.parseFloat(L.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: z.endsWith("px") ? Number.parseFloat(z) : qn.shapeRadius,
      shapeRoundness: F ? 2 ** F : qn.shapeRoundness
    };
  }
  function S() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", Gf(a, s, g()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const L = g(), z = Jf(a, s, o, Zf(a, s, L)), F = L.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${z.url}" result="map"/>` + jo(z.scale * (1 + F), Fo[0], "r") + jo(z.scale, Fo[1], "g") + jo(z.scale * (1 - F), Fo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, d = `url(#${r.id})`, h();
    const B = getComputedStyle(t).backdropFilter.includes("url(");
    B || (d = "", h()), t.classList.toggle("bends", B), u = c.map((H) => qn[H]).join(" ");
  }
  function w() {
    v || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const M = new ResizeObserver(([L]) => {
    const z = L.borderBoxSize?.[0], F = z ? { w: Math.round(z.inlineSize), h: Math.round(z.blockSize) } : { w: Math.round(L.contentRect.width), h: Math.round(L.contentRect.height) };
    F.w === a && F.h === s || (a = F.w, s = F.h, S(), w());
  });
  M.observe(t);
  let y = null;
  function E() {
    y?.removeEventListener("change", E), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", E), w();
  }
  E();
  const P = Yf(() => {
    S(), c.map((L) => qn[L]).join(" ") !== u ? w() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), M.disconnect(), y.removeEventListener("change", E), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var th = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), nh = /* @__PURE__ */ R("<section><!> <!></section>");
function Ll(t, e) {
  let r = se(e, "title", 3, ""), a = se(e, "middle", 3, !1);
  var s = nh();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = th(), v = f(d);
      q(() => j(v, r())), k(u, d);
    };
    te(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  As(c, () => e.children), nn(s, (u) => rn?.(u)), q(() => o = He(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(t, s);
}
var rh = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), ah = /* @__PURE__ */ Pn('<path d="m15 25 6.5 6.5L34 18"></path>'), sh = /* @__PURE__ */ Pn('<path d="M24 14v13M24 33.5v.1"></path>'), oh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), lh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), ih = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ch = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), uh = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), dh = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), fh = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function hh(t, e) {
  Et(e, !0);
  const r = (i) => {
    var c = rh(), u = f(c);
    q(
      (d) => {
        ue(c, "title", e.batch.source), j(u, d);
      },
      [() => Eo(e.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ Y(() => e.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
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
  Ll(t, {
    middle: !0,
    children: (i, c) => {
      var u = fh(), d = Xe(u);
      let v;
      var h = p(f(d));
      {
        var g = (B) => {
          var H = ah();
          k(B, H);
        }, S = (B) => {
          var H = sh();
          k(B, H);
        };
        te(h, (B) => {
          n(a).complete ? B(g) : B(S, -1);
        });
      }
      var b = p(d, 2);
      {
        var w = (B) => {
          var H = oh(), A = p(Xe(H), 2), N = p(f(A));
          r(N), k(B, H);
        }, M = (B) => {
          var H = lh(), A = p(Xe(H), 2), N = f(A);
          r(N), k(B, H);
        }, y = (B) => {
          var H = uh(), A = p(Xe(H), 2), N = f(A), D = p(N);
          r(D);
          var X = p(D), $ = p(A, 2), ke = f($);
          mt(ke, 17, () => n(a).problems, (W) => W.name + W.why, (W, me) => {
            var ce = ih(), de = f(ce), ie = f(de), ne = p(de, 2), we = f(ne);
            q(() => {
              j(ie, n(me).name), j(we, n(me).why);
            }), k(W, ce);
          });
          var U = p(ke, 2);
          {
            var K = (W) => {
              var me = ch(), ce = f(me);
              q((de) => j(ce, `and ${de ?? ""} more`), [
                () => pt(n(a).problem_count - n(a).problems.length)
              ]), k(W, me);
            };
            te(U, (W) => {
              n(a).problem_count > n(a).problems.length && W(K);
            });
          }
          q(
            (W) => {
              j(N, `${W ?? ""} in `), j(X, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ul(n(a).problem_count, "file")]
          ), k(B, H);
        };
        te(b, (B) => {
          n(a).complete ? B(w) : n(a).checked ? B(y, -1) : B(M, 1);
        });
      }
      var E = p(b, 2);
      mt(E, 21, () => n(l), ([B, H]) => B, (B, H) => {
        var A = /* @__PURE__ */ Y(() => ra(n(H), 2));
        let N = () => n(A)[0], D = () => n(A)[1];
        var X = dh(), $ = f(X), ke = f($), U = p($), K = f(U);
        q(() => {
          j(ke, N()), j(K, D());
        }), k(B, X);
      });
      var P = p(E, 2), L = f(P), z = p(L, 2), F = f(z);
      q(() => {
        v = He(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), j(F, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), ee("click", L, function(...B) {
        e.onread?.apply(this, B);
      }), ee("click", z, () => {
        e.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Tt();
}
Ot(["click"]);
const vh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Nl(t) {
  const e = (
    /** @type {HTMLElement} */
    t.target
  ), r = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (e instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = e.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = os(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = vh[t.key] ?? [];
    if (!c) return;
    const d = e.closest("[data-row]");
    if (d && c === "x") i = os(d)[os(d).indexOf(e) + u];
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
  t.preventDefault(), i?.focus();
}
function os(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function co(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function uo(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var gh = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), ph = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function nu(t, e) {
  Et(e, !0);
  let r = se(e, "items", 19, () => []), a = se(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ re(null), o = /* @__PURE__ */ re(0), l = /* @__PURE__ */ re(0);
  zt(() => {
    x(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var c = ph();
  Rt("pointerdown", Qt, (d) => n(s) && !n(s).contains(d.target) && a()()), Rt("scroll", Qt, () => a()()), Rt("blur", Qt, () => a()()), Rt("keydown", Qt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  mt(c, 21, r, (d) => d.label, (d, v) => {
    var h = gh(), g = f(h), S = f(g);
    q(() => j(S, n(v).label)), ee("click", h, () => i(n(v))), k(d, h);
  }), yn(c, (d) => x(s, d), () => n(s)), nn(c, (d) => rn?.(d)), q(() => u = Nt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), ee("keydown", c, function(...d) {
    Nl?.apply(this, d);
  }), ee("contextmenu", c, (d) => d.preventDefault()), tr(1, c, () => co, () => ({ duration: 140 })), tr(2, c, () => co, () => ({ duration: 90 })), k(t, c), Tt();
}
Ot(["keydown", "contextmenu", "click"]);
var mh = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), bh = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Bo(t, e) {
  Et(e, !0);
  let r = se(e, "no", 3, "Keep reviewing"), a = se(e, "lasting", 3, !1), s = /* @__PURE__ */ re(void 0);
  zt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = bh(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  As(u, () => e.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (w) => {
      var M = mh(), y = f(M);
      q(() => j(y, r())), ee("click", M, function(...E) {
        e.onno?.apply(this, E);
      }), k(w, M);
    };
    te(v, (w) => {
      r() && w(h);
    });
  }
  var g = p(v, 2);
  let S;
  var b = f(g);
  nn(o, (w) => rn?.(w)), yn(o, (w) => x(s, w), () => n(s)), q(() => {
    ue(o, "aria-label", e.title), j(c, e.title), S = He(g, 1, "menu svelte-boz1c", null, S, { go: !a(), lasting: a() }), j(b, e.yes);
  }), Rt("cancel", o, (w) => {
    w.preventDefault(), e.onno();
  }), ee("click", o, (w) => w.target === n(s) && e.onno()), ee("keydown", o, (w) => w.stopPropagation()), ee("click", g, function(...w) {
    e.onyes?.apply(this, w);
  }), k(t, o), Tt();
}
Ot(["click", "keydown"]);
const Xr = 236, _h = 300, Sa = 6, Zs = 8, vl = 12, wh = 42, fi = 58, ru = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function au(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: tu(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function yh(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = hi(r, s, a, e)), s = [];
  }, l = au(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: fi, indices: u }), a += fi;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([v], e) < Xr * 0.8) {
        o();
        const S = [[]];
        for (const w of d.items)
          Zr([{ unit: d, items: S.at(-1) }], e) <= Xr && S.push([]), S.at(-1).push(w);
        const b = Zr([{ unit: d, items: S[0] }], e);
        S.forEach((w, M) => {
          const y = M === S.length - 1;
          a = hi(r, [{ unit: d, items: w, first: !M, last: y }], a, e, b);
        });
        continue;
      }
      const h = Zr(s, e), g = Zr([...s, v], e);
      s.length && g < Xr && Xr / g > h / Xr && o(), s.push(v), Zr(s, e) <= Xr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Aa = (t) => t.unit.items.length > 1;
function su(t, e) {
  return Aa(t) || Aa(e) ? vl : Sa;
}
function Zr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= Sa * (s.items.length - 1) + (Aa(s) ? Zs * 2 : 0), o && (r -= su(t[o - 1], s));
    for (const l of s.items) a += ru(l);
  }), a ? r / a : 1 / 0;
}
function hi(t, e, r, a, s = 0) {
  const o = Zr(e, a), l = s ? Math.min(o, s) : o <= _h ? o : Xr, i = Math.round(l), c = e.some(Aa), { first: u, last: d } = e[0], v = c && u ? wh : 0, h = d ? Zs : Sa;
  c && t.at(-1)?.panels?.length === 0 && (r += vl - Sa);
  const g = [], S = [];
  let b = 0;
  e.forEach((M, y) => {
    y && (b += su(e[y - 1], M));
    const E = Math.round(b);
    if (Aa(M) && (b += Zs), M.items.forEach((P, L) => {
      L && (b += Sa);
      const z = Math.round(b);
      b += ru(P) * l, g.push({ index: P.index, twin: P.twin, x: z, y: v, w: Math.round(b) - z, h: i });
    }), Aa(M)) {
      b += Zs;
      const { g: P, size: L } = M.unit, z = s ? a : Math.round(b) - E;
      S.push({ g: P, size: L, x: E, w: z, h: v + i + h, label: u, last: d });
    }
  });
  const w = v + i + (c ? h : 0);
  return t.push({ top: r, height: w, tiles: g, panels: S }), r + w + (c ? d ? vl : 0 : Sa);
}
function xh(t, e, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === e) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function kh(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function qo(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const Js = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function ou(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const Sh = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function vi(t, e, r, a = ou(e)) {
  const s = e.filter((l) => Js[t].has(l, a, r)), o = au(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Mh(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function lu(t) {
  try {
    const e = Uint8Array.from(atob(t), (D) => D.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, b = 0;
    const w = (D, X, $) => {
      const ke = [];
      for (let U = 0; U < X; U++)
        for (let K = U ? 0 : 1; K * X < D * (X - U); K++) {
          const W = e[S + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ke.push((W / 7.5 - 1) * $);
        }
      return ke;
    }, M = w(h, g, i), y = w(3, 3, u * 1.25), E = w(3, 3, d * 1.25), P = h / g, L = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), z = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), F = document.createElement("canvas");
    F.width = L, F.height = z;
    const B = F.getContext("2d", { willReadFrequently: !0 }), H = B.createImageData(L, z), A = [], N = [];
    for (let D = 0, X = 0; D < z; D++)
      for (let $ = 0; $ < L; $++, X += 4) {
        let ke = s, U = o, K = l;
        for (let de = 0; de < h; de++) A[de] = Math.cos(Math.PI / L * ($ + 0.5) * de);
        for (let de = 0; de < g; de++) N[de] = Math.cos(Math.PI / z * (D + 0.5) * de);
        for (let de = 0, ie = 0; de < g; de++)
          for (let ne = de ? 0 : 1; ne * g < h * (g - de); ne++, ie++)
            ke += M[ie] * A[ne] * N[de] * 2;
        for (let de = 0, ie = 0; de < 3; de++)
          for (let ne = de ? 0 : 1; ne < 3 - de; ne++, ie++) {
            const we = A[ne] * N[de] * 2;
            U += y[ie] * we, K += E[ie] * we;
          }
        const W = ke - 2 / 3 * U, me = (3 * ke - W + K) / 2, ce = me - K;
        H.data[X] = Math.max(0, Math.min(255, Math.round(255 * me))), H.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * ce))), H.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * W))), H.data[X + 3] = 255;
      }
    return B.putImageData(H, 0, 0), F.toDataURL();
  } catch {
    return null;
  }
}
var Eh = /* @__PURE__ */ R("<span> </span>"), Th = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ah = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Rh(t, e) {
  Et(e, !0);
  const r = /* @__PURE__ */ Y(() => [
    e.best && "Best",
    io(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Ah();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  mt(c, 20, () => n(r), (g) => g, (g, S) => {
    var b = Eh();
    let w;
    var M = f(b);
    q(
      (y) => {
        w = He(b, 1, "svelte-1q5l86f", null, w, y), j(M, S);
      },
      [
        () => ({ best: S === "Best", hint: S === io(e.shot) })
      ]
    ), k(g, b);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var S = Jt("Discard");
      k(g, S);
    }, h = (g) => {
      var S = Th(), b = Xe(S), w = f(b);
      q(() => j(w, e.shot.old ? "Turned down before" : "Discarded")), k(g, S);
    };
    te(d, (g) => {
      e.kept ? g(v) : g(h, -1);
    });
  }
  q(
    (g, S) => {
      s = He(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), ue(a, "data-shot", e.shot.s), ue(a, "data-at", e.box.index), o = Nt(a, "", o, g), ue(l, "aria-label", e.shot.files[0]), ue(i, "src", S), ue(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${lu(e.shot.th)})` : null
      }),
      () => il(e.shot)
    ]
  ), ee("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), ee("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), ee("click", u, function(...g) {
    e.onflip?.apply(this, g);
  }), k(t, a), Tt();
}
Ot(["contextmenu", "click"]);
const iu = "photos.theme", cu = "dark";
function Il() {
  return document.documentElement.dataset.theme === "light" ? "light" : cu;
}
function Ph() {
  const t = localStorage.getItem(iu), e = t === "dark" || t === "light" ? t : cu;
  return document.documentElement.dataset.theme = e, e;
}
function Dl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(iu, t), t;
}
var zh = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ch = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Oh = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function gl(t, e) {
  Et(e, !0);
  let r = /* @__PURE__ */ re(At(Il()));
  const a = /* @__PURE__ */ Y(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Oh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = zh();
      k(u, d);
    }, c = (u) => {
      var d = Ch();
      k(u, d);
    };
    te(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  q(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), ee("click", s, () => x(r, Dl(n(r) === "dark" ? "light" : "dark"), !0)), k(t, s), Tt();
}
Ot(["click"]);
var Lh = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67"> </h1>'), Nh = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fl(t, e) {
  Et(e, !0);
  let r = se(e, "title", 3, "Add photos"), a = se(e, "children", 3, void 0), s = se(e, "wide", 3, !1), o = se(e, "height", 15, 0);
  var l = Nh();
  let i;
  var c = f(l), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  {
    var g = (M) => {
      var y = On(), E = Xe(y);
      As(E, a), k(M, y);
    }, S = (M) => {
      var y = Lh(), E = f(y);
      q(() => j(E, r())), k(M, y);
    };
    te(h, (M) => {
      a() ? M(g) : M(S, -1);
    });
  }
  var b = p(v, 2), w = f(b);
  gl(w, {}), nn(c, (M) => rn?.(M)), ja(() => Yr(c, "clientHeight", o)), q(() => i = He(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), ee("click", d, () => location.assign("/")), k(t, l), Tt();
}
Ot(["click"]);
var Ih = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), Dh = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Fh = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), jh = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Bh = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), qh = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), Hh = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Yh = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Uh = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Wh(t, e) {
  Et(e, !0);
  const r = 15, a = /* @__PURE__ */ Y(() => e.members[e.index]), s = /* @__PURE__ */ Y(() => n(a).twin ?? e.group.find((ae) => ae.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const ae = e.members.findIndex((Ae) => Ae.g === n(a).g), fe = e.members.filter((Ae) => Ae.g === n(a).g).length, Be = fe > r ? e.index : ae + Math.floor((fe - 1) / 2), at = Math.max(0, Math.min(Be - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(at, at + r).map((Ae, Ee) => ({ item: Ae, at: at + Ee }));
  }), l = /* @__PURE__ */ Y(() => e.members.map((ae, fe) => ({ item: ae, at: fe })).filter(({ item: ae, at: fe }) => Math.abs(fe - e.index) < 2 || ae.g === n(a).g && Math.abs(fe - e.index) < 12));
  let i = /* @__PURE__ */ re(0), c = /* @__PURE__ */ re(0);
  function u(ae) {
    if (!ae.w || !ae.h) return { w: n(i), h: n(c) };
    const fe = Math.min(n(i) / ae.w, n(c) / ae.h);
    return { w: Math.round(ae.w * fe), h: Math.round(ae.h * fe) };
  }
  let d = /* @__PURE__ */ re(null);
  zt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ re(null);
  zt(() => {
    e.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Uh(), g = f(h), S = f(g), b = f(S), w = p(S, 2), M = f(w), y = p(w, 2);
  {
    var E = (ae) => {
      var fe = Ih(), Be = f(fe);
      q((at) => j(Be, at), [() => io(n(a))]), k(ae, fe);
    }, P = /* @__PURE__ */ Y(() => io(n(a)));
    te(y, (ae) => {
      n(P) && ae(E);
    });
  }
  var L = p(y, 4), z = f(L), F = p(L, 2);
  nn(F, (ae) => rn?.(ae));
  var B = p(g, 2), H = f(B);
  nn(H, (ae) => rn?.(ae));
  var A = p(H, 2);
  let N;
  var D = f(A);
  mt(D, 21, () => n(l), ({ item: ae, at: fe }) => ae.s, (ae, fe) => {
    let Be = () => n(fe).item, at = () => n(fe).at;
    const Ae = /* @__PURE__ */ Y(() => u(Be()));
    var Ee = Dh();
    let qe, We;
    q(
      (Je, ot) => {
        ue(Ee, "src", Je), qe = He(Ee, 1, "svelte-nogjv9", null, qe, { now: at() === e.index }), We = Nt(Ee, "", We, ot);
      },
      [
        () => Ff(Be()),
        () => ({
          width: `${n(Ae).w ?? ""}px`,
          height: `${n(Ae).h ?? ""}px`,
          "background-image": `url(${il(Be()) ?? ""})`
        })
      ]
    ), k(ae, Ee);
  });
  var X = p(D, 2);
  {
    var $ = (ae) => {
      var fe = Fh();
      k(ae, fe);
    };
    te(X, (ae) => {
      n(s) && ae($);
    });
  }
  var ke = p(A, 2);
  {
    var U = (ae) => {
      const fe = /* @__PURE__ */ Y(() => u(n(s)));
      var Be = jh(), at = f(Be), Ae = f(at);
      let Ee;
      var qe = p(at, 2), We = f(qe);
      q(
        (Je) => {
          ue(Ae, "src", `/d/${n(s).s ?? ""}.webp`), Ee = Nt(Ae, "", Ee, {
            width: `${n(fe).w ?? ""}px`,
            height: `${n(fe).h ?? ""}px`
          }), j(We, `Already in your library${Je ?? ""}`);
        },
        [
          () => n(s).t ? `, ${cl(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(ae, Be);
    };
    te(ke, (ae) => {
      n(s) && ae(U);
    });
  }
  var K = p(ke, 2);
  nn(K, (ae) => rn?.(ae));
  var W = p(B, 2), me = f(W);
  mt(me, 21, () => n(o), ({ item: ae, at: fe }) => ae.s, (ae, fe) => {
    let Be = () => n(fe).item, at = () => n(fe).at;
    var Ae = Bh();
    let Ee;
    var qe = f(Ae);
    q(
      (We) => {
        Ee = He(Ae, 1, "small svelte-nogjv9", null, Ee, {
          now: at() === e.index,
          out: !e.kept[Be().s],
          linked: at() > 0 && e.members[at() - 1].g === Be().g
        }), ue(Ae, "aria-label", Be().files[0]), ue(qe, "src", We);
      },
      [() => il(Be())]
    ), ee("click", Ae, () => e.ongo(at() - e.index)), k(ae, Ae);
  }), yn(me, (ae) => x(v, ae), () => n(v));
  var ce = p(me, 2), de = f(ce);
  {
    var ie = (ae) => {
      var fe = Hh(), Be = f(fe);
      {
        var at = (Ee) => {
          var qe = qh(), We = p(Xe(qe));
          q(() => j(We, ` of ${e.group.length ?? ""}`)), k(Ee, qe);
        }, Ae = (Ee) => {
          var qe = Jt();
          q((We) => j(qe, `${We ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), k(Ee, qe);
        };
        te(Be, (Ee) => {
          e.best ? Ee(at) : Ee(Ae, -1);
        });
      }
      k(ae, fe);
    };
    te(de, (ae) => {
      e.group.length > 1 && ae(ie);
    });
  }
  var ne = p(de, 2);
  let we;
  var Re = f(ne), xe = p(ne, 2), Me = f(xe), Ie = p(Me), Ue = f(Ie), he = p(xe, 2);
  {
    var Se = (ae) => {
      var fe = Yh();
      ee("click", fe, function(...Be) {
        e.onbest?.apply(this, Be);
      }), k(ae, fe);
    };
    te(he, (ae) => {
      e.group.length > 1 && ae(Se);
    });
  }
  nn(ce, (ae) => rn?.(ae)), yn(h, (ae) => x(d, ae), () => n(d)), q(
    (ae, fe, Be, at) => {
      ue(h, "aria-label", n(a).files[0]), j(b, ae), j(M, `${fe ?? ""}${Be ?? ""} · ${at ?? ""}`), j(z, `${e.index + 1} of ${e.members.length ?? ""}`), H.disabled = e.index === 0, N = He(A, 1, "svelte-nogjv9", null, N, { out: !e.kept[n(a).s] }), K.disabled = e.index === e.members.length - 1, we = He(ne, 1, "state svelte-nogjv9", null, we, { gone: !e.kept[n(a).s] }), j(Re, e.kept[n(a).s] ? "Keeping" : "Discarded"), j(Me, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), j(Ue, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => cl(tu(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Nn(n(a).bytes)
    ]
  ), Rt("cancel", h, (ae) => {
    ae.preventDefault(), e.onclose();
  }), Rt("wheel", h, (ae) => ae.preventDefault()), ee("click", F, function(...ae) {
    e.onclose?.apply(this, ae);
  }), ee("click", H, () => e.ongo(-1)), Yr(D, "clientWidth", (ae) => x(i, ae)), Yr(D, "clientHeight", (ae) => x(c, ae)), ee("click", K, () => e.ongo(1)), ee("click", xe, function(...ae) {
    e.onflip?.apply(this, ae);
  }), k(t, h), Tt();
}
Ot(["click"]);
var Kh = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Gh = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Vh = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Xh = /* @__PURE__ */ R("<div><!></div>"), Zh = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Jh = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Qh = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), $h = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), ev = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), tv = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), gi = /* @__PURE__ */ R("<li> </li>"), nv = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), rv = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), av = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), sv = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ov = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), lv = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function iv(t, e) {
  Et(e, !0);
  let r = se(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ re([]), o = /* @__PURE__ */ re(At({})), l = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(""), c = /* @__PURE__ */ re("all"), u = /* @__PURE__ */ re([]), d = /* @__PURE__ */ re(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ re(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ re(!1), S = /* @__PURE__ */ re(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ re([]), w = /* @__PURE__ */ re(
    null
    // `{x, y, shot}` under a right click
  ), M = /* @__PURE__ */ re(0), y = /* @__PURE__ */ re(0), E = /* @__PURE__ */ re(800), P = /* @__PURE__ */ re(56);
  const L = /* @__PURE__ */ Y(() => ou(n(s))), z = /* @__PURE__ */ Y(() => new Set([...n(L).values()].filter((Q) => Q.length > 1).map((Q) => qo(Q).s))), F = /* @__PURE__ */ Y(() => yh(n(u), n(M))), B = /* @__PURE__ */ Y(() => n(F).rows.filter((Q) => Q.top + Q.height > n(y) - a && Q.top < n(y) + n(E) + a)), H = /* @__PURE__ */ Y(() => {
    const Q = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const le of n(s))
      n(o)[le.s] ? (Q.keeping += 1, Q.bytes += le.bytes, le.k === "video" && (Q.videos += 1)) : le.old || (Q.discarding += 1);
    return Q;
  }), A = /* @__PURE__ */ Y(() => dl(n(H).keeping - n(H).videos, n(H).videos)), N = /* @__PURE__ */ Y(() => Object.keys(Js).map((Q) => [
    Q,
    n(s).reduce((le, Ce) => le + (Js[Q].has(Ce, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      x(s, Sh((await jn.shots()).shots)), x(o, Object.fromEntries(n(s).map((Q) => [Q.s, Q.keep])), !0), n(l) ? x(u, vi(n(c), n(s), n(o))) : await U($.view ?? n(c)), x(l, !0);
    } catch (Q) {
      x(i, Q.message, !0);
    }
  }
  const X = "photos.import.places";
  let $ = {};
  const ke = () => {
    n(l) && ($ = {
      ...$,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify($)));
  };
  vn(() => {
    const Q = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    Q.of === e.batch.created_at && ($ = Q), D();
  });
  async function U(Q) {
    ke();
    const le = Q === n(c) && n(l) ? 0 : $[Q] ?? 0;
    x(c, Q, !0), x(u, vi(Q, n(s), n(o), n(L))), x(d, 0), x(v, h = !1, !0), await Hr(), scrollTo(0, le);
  }
  let K = Promise.resolve();
  function W(Q) {
    for (const [le, Ce] of Q) n(o)[le] = Ce;
    K = K.then(async () => {
      try {
        for (const le of [!0, !1]) {
          const Ce = Q.filter((Pe) => Pe[1] === le).map((Pe) => Pe[0]);
          Ce.length && await jn.choose(le ? "keep" : "discard", Ce);
        }
        x(i, "");
      } catch (le) {
        await D(), x(i, `That was not saved. ${le.message}`);
      }
    });
  }
  function me(Q) {
    const le = Q.filter(([Ce, Pe]) => n(o)[Ce.s] !== Pe).map(([Ce, Pe]) => [Ce.s, Pe]);
    return le.length ? (x(b, [
      ...n(b),
      le.map(([Ce, Pe]) => [Ce, !Pe])
    ]), W(le), !0) : !1;
  }
  function ce() {
    const Q = n(b).at(-1);
    if (!Q) return;
    x(b, n(b).slice(0, -1)), W(Q);
    const le = n(u).findIndex((Ce) => Ce.s === Q[0][0]);
    le >= 0 && Re(le);
  }
  const de = (Q, le) => me(n(L).get(Q).map((Ce) => [Ce, le]));
  function ie(Q) {
    const le = qo(n(L).get(Q));
    me(n(L).get(Q).map((Ce) => [Ce, Ce === le])), n(g) && n(u).includes(le) && Re(n(u).indexOf(le));
  }
  function ne(Q) {
    x(d, Q, !0), h = x(g, !0);
  }
  function we(Q) {
    const le = [
      { label: "Open", run: () => ne(n(u).indexOf(Q)) },
      {
        label: n(o)[Q.s] ? "Discard" : "Keep",
        run: () => me([[Q, !n(o)[Q.s]]])
      }
    ];
    return n(L).get(Q.g).length < 2 ? le : [
      ...le,
      {
        label: "Keep only the best alike",
        run: () => ie(Q.g)
      },
      { label: "Keep all alike", run: () => de(Q.g, !0) },
      { label: "Discard all alike", run: () => de(Q.g, !1) }
    ];
  }
  async function Re(Q) {
    x(d, Math.min(Math.max(Q, 0), n(u).length - 1), !0), x(v, h = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Hr();
    const le = xe(n(d));
    if (!le) return;
    const Ce = n(P) + 30;
    le.top < scrollY ? scrollTo({ top: le.top - 12 }) : le.top + le.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: le.top + le.height + Ce - innerHeight + 90 });
  }
  const xe = (Q) => n(F).rows.find((le) => le.tiles?.some((Ce) => Ce.index === Q));
  function Me() {
    const Q = xe(n(d)), le = Q && Q.top + n(P) + 30 - scrollY;
    return h && Q && le + Q.height > n(P) && le < innerHeight;
  }
  function Ie(Q) {
    if (!Q.movementX && !Q.movementY) return;
    const le = Q.target.closest("[data-shot]");
    le && (x(d, Number(le.dataset.at), !0), h = !0, x(v, !1));
  }
  function Ue(Q) {
    if (n(S) || n(w) || !n(u).length || Q.altKey || Q.metaKey) return;
    const le = Q.key.length === 1 ? Q.key.toLowerCase() : Q.key, Ce = n(u)[n(d)];
    if (Q.ctrlKey) {
      if (le !== "z") return;
      ce();
    } else if (le === "Escape") x(g, !1);
    else if (le === "?") x(S, "keys");
    else if (le === "u") ce();
    else {
      if ((le === "Enter" || le === " ") && Q.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (he.has(le)) {
        if (!n(g) && !Me()) Re(ae());
        else if (n(g) && (le === "ArrowUp" || le === "ArrowDown"))
          Re(kh(n(u), n(d), le === "ArrowDown" ? 1 : -1));
        else if (le.startsWith("Arrow")) Re(xh(n(F).rows, n(d), le));
        else if (le === "Enter" || le === " ")
          x(g, !n(g)), x(v, !0);
        else if (le === "a") de(Ce.g, !0);
        else if (le === "b") ie(Ce.g);
        else if (le === "k") me([[Ce, !0]]);
        else if ((le === "x" || le === "Delete") && Q.shiftKey) de(Ce.g, !1);
        else if (le === "x" || le === "Delete") {
          const Pe = n(o)[Ce.s];
          me([[Ce, !Pe]]), Pe && n(g) && Re(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !Q.ctrlKey && le.length === 1 && x(v, h, !0), Q.preventDefault();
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
  function Se(Q) {
    const le = Q.filter((Ce) => n(u)[Ce].k === "video").length;
    return dl(Q.length - le, le);
  }
  function ae() {
    return n(F).rows.find((le) => le.tiles?.some((Ce) => Ce.index !== void 0) && le.top >= scrollY)?.tiles.find((le) => le.index !== void 0).index ?? 0;
  }
  function fe(Q) {
    const le = n(L).get(Q.g), Ce = le.filter((rt) => n(o)[rt.s]), Pe = Q.size < le.length ? `${Q.size} of ${le.length} alike` : `${le.length} alike`;
    return {
      several: le.length > 1,
      says: le.length > 1 ? Pe : "Like one you have",
      twin: le.length > 1 && le.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: Ce.length < le.length ? `keeping ${Ce.length ? pt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === qo(le),
      all: Ce.length === le.length,
      none: !Ce.length
    };
  }
  var Be = lv();
  Rt("keydown", Qt, Ue), Rt("pagehide", Qt, ke);
  var at = Xe(Be);
  Fl(at, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(Q) {
      x(P, Q, !0);
    },
    children: (Q, le) => {
      var Ce = On(), Pe = Xe(Ce);
      mt(Pe, 17, () => n(N), ([rt, lt]) => rt, (rt, lt) => {
        var $e = /* @__PURE__ */ Y(() => ra(n(lt), 2));
        let G = () => n($e)[0], be = () => n($e)[1];
        var Oe = On(), oe = Xe(Oe);
        {
          var ge = (ye) => {
            var J = Kh();
            let ve;
            var Ke = f(J), Qe = p(Ke), tt = f(Qe);
            q(
              (Ne) => {
                ve = He(J, 1, "menu", null, ve, { on: n(c) === G() }), ue(J, "aria-pressed", n(c) === G()), j(Ke, `${Js[G()].label ?? ""} `), j(tt, Ne);
              },
              [() => pt(be())]
            ), ee("click", J, () => U(G())), k(ye, J);
          };
          te(oe, (ye) => {
            (be() || G() === "all" || G() === n(c)) && ye(ge);
          });
        }
        k(rt, Oe);
      }), k(Q, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ae = p(at, 2);
  let Ee;
  var qe = f(Ae);
  let We;
  mt(qe, 21, () => n(B), (Q) => Q.top, (Q, le) => {
    var Ce = On(), Pe = Xe(Ce);
    {
      var rt = ($e) => {
        var G = Jh();
        let be;
        var Oe = f(G);
        mt(Oe, 17, () => n(le).panels, (ge) => ge.x, (ge, ye) => {
          var J = Xh();
          let ve, Ke;
          var Qe = f(J);
          {
            var tt = (Ne) => {
              const Fe = /* @__PURE__ */ Y(() => fe(n(ye)));
              var Ye = Vh(), Ge = Xe(Ye), ct = f(Ge), ht = f(ct), vt = p(ct, 2);
              {
                var ft = (kt) => {
                  var Wt = Jt();
                  q((pe) => j(Wt, pe), [
                    () => [n(Fe).twin, n(Fe).keeping].filter(Boolean).join(", ")
                  ]), k(kt, Wt);
                };
                te(vt, (kt) => {
                  n(ye).w > 480 && kt(ft);
                });
              }
              var It = p(Ge, 2);
              {
                var jt = (kt) => {
                  var Wt = Gh(), pe = Xe(Wt), je = p(pe, 2), Ze = p(je, 2);
                  q(() => {
                    pe.disabled = n(Fe).best, je.disabled = n(Fe).all, Ze.disabled = n(Fe).none;
                  }), ee("click", pe, () => ie(n(ye).g)), ee("click", je, () => de(n(ye).g, !0)), ee("click", Ze, () => de(n(ye).g, !1)), k(kt, Wt);
                };
                te(It, (kt) => {
                  n(Fe).several && kt(jt);
                });
              }
              q(() => j(ht, n(Fe).says)), k(Ne, Ye);
            };
            te(Qe, (Ne) => {
              n(ye).label && Ne(tt);
            });
          }
          q(() => {
            ve = He(J, 1, "panel svelte-1bn1j5r", null, ve, { first: n(ye).label, last: n(ye).last }), Ke = Nt(J, "", Ke, {
              left: `${n(ye).x ?? ""}px`,
              width: `${n(ye).w ?? ""}px`,
              height: `${n(ye).h ?? ""}px`
            });
          }), k(ge, J);
        });
        var oe = p(Oe, 2);
        mt(oe, 17, () => n(le).tiles, (ge) => ge.twin ? `twin ${ge.x}` : n(u)[ge.index].s, (ge, ye) => {
          var J = On(), ve = Xe(J);
          {
            var Ke = (tt) => {
              var Ne = Zh();
              let Fe;
              var Ye = f(Ne);
              q(() => {
                Fe = Nt(Ne, "", Fe, {
                  left: `${n(ye).x ?? ""}px`,
                  top: `${n(ye).y ?? ""}px`,
                  width: `${n(ye).w ?? ""}px`,
                  height: `${n(ye).h ?? ""}px`
                }), ue(Ye, "src", `/t/${n(ye).twin.s ?? ""}.webp`);
              }), k(tt, Ne);
            }, Qe = (tt) => {
              const Ne = /* @__PURE__ */ Y(() => n(u)[n(ye).index]);
              {
                let Fe = /* @__PURE__ */ Y(() => n(z).has(n(Ne).s)), Ye = /* @__PURE__ */ Y(() => n(v) && n(d) === n(ye).index);
                Rh(tt, {
                  get shot() {
                    return n(Ne);
                  },
                  get box() {
                    return n(ye);
                  },
                  get kept() {
                    return n(o)[n(Ne).s];
                  },
                  get best() {
                    return n(Fe);
                  },
                  get focused() {
                    return n(Ye);
                  },
                  onopen: () => ne(n(ye).index),
                  onflip: () => me([[n(Ne), !n(o)[n(Ne).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), x(d, n(ye).index, !0), x(w, { x: Ge.clientX, y: Ge.clientY, shot: n(Ne) });
                  }
                });
              }
            };
            te(ve, (tt) => {
              n(ye).twin ? tt(Ke) : tt(Qe, -1);
            });
          }
          k(ge, J);
        }), q(() => be = Nt(G, "", be, {
          top: `${n(le).top ?? ""}px`,
          height: `${n(le).height ?? ""}px`
        })), k($e, G);
      }, lt = ($e) => {
        var G = Qh();
        let be;
        var Oe = f(G), oe = p(Oe), ge = f(oe);
        q(
          (ye, J) => {
            be = Nt(G, "", be, { top: `${n(le).top ?? ""}px` }), j(Oe, `${ye ?? ""} `), j(ge, J);
          },
          [
            () => cl(n(le).day),
            () => Se(n(le).indices)
          ]
        ), k($e, G);
      };
      te(Pe, ($e) => {
        n(le).tiles ? $e(rt) : $e(lt, -1);
      });
    }
    k(Q, Ce);
  });
  var Je = p(qe, 2);
  {
    var ot = (Q) => {
      var le = $h(), Ce = f(le);
      q(() => j(Ce, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(Q, le);
    };
    te(Je, (Q) => {
      n(l) && !n(u).length && Q(ot);
    });
  }
  var wt = p(Ae, 2);
  {
    var Le = (Q) => {
      var le = tv(), Ce = f(le);
      {
        var Pe = (tt) => {
          var Ne = ev(), Fe = f(Ne);
          q(() => j(Fe, n(i) || r())), k(tt, Ne);
        };
        te(Ce, (tt) => {
          (n(i) || r()) && tt(Pe);
        });
      }
      var rt = p(Ce, 2), lt = f(rt);
      let $e;
      var G = p(f(lt)), be = f(G), Oe = p(G, 4);
      let oe;
      var ge = f(Oe), ye = p(lt, 2), J = p(ye, 2), ve = p(J, 2), Ke = p(ve, 2), Qe = f(Ke);
      nn(rt, (tt) => rn?.(tt)), q(
        (tt, Ne, Fe) => {
          $e = Nt(lt, "", $e, tt), j(be, Ne), oe = He(Oe, 1, "svelte-1bn1j5r", null, oe, { some: n(H).discarding }), j(ge, Fe), ve.disabled = !n(b).length, Ke.disabled = !n(l), j(Qe, n(A) ? `Add ${n(A)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(n(s).length).length ?? ""}ch` }),
          () => pt(n(H).keeping),
          () => pt(n(H).discarding)
        ]
      ), ee("click", ye, () => x(S, "cancel")), ee("click", J, () => x(S, "keys")), ee("click", ve, ce), ee("click", Ke, () => x(S, "add")), k(Q, le);
    };
    te(wt, (Q) => {
      (n(l) || n(i)) && Q(Le);
    });
  }
  var Ve = p(wt, 2);
  {
    var et = (Q) => {
      {
        let le = /* @__PURE__ */ Y(() => we(n(w).shot));
        nu(Q, {
          get x() {
            return n(w).x;
          },
          get y() {
            return n(w).y;
          },
          get items() {
            return n(le);
          },
          onclose: () => x(w, null)
        });
      }
    };
    te(Ve, (Q) => {
      n(w) && Q(et);
    });
  }
  var it = p(Ve, 2);
  {
    var nt = (Q) => {
      const le = /* @__PURE__ */ Y(() => n(L).get(n(u)[n(d)].g));
      {
        let Ce = /* @__PURE__ */ Y(() => n(z).has(n(u)[n(d)].s));
        Wh(Q, {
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
            return n(Ce);
          },
          get group() {
            return n(le);
          },
          ongo: (Pe) => Re(n(d) + Pe),
          onflip: () => me([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ie(n(u)[n(d)].g),
          onclose: () => x(g, !1)
        });
      }
    };
    te(it, (Q) => {
      n(g) && n(u)[n(d)] && Q(nt);
    });
  }
  var De = p(it, 2);
  {
    var gt = (Q) => {
      {
        let le = /* @__PURE__ */ Y(() => n(A) ? `Add ${n(A)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ Y(() => n(A) ? `Add ${n(A)}` : "Finish");
        Bo(Q, {
          get title() {
            return n(le);
          },
          get yes() {
            return n(Ce);
          },
          onno: () => x(S, ""),
          onyes: async () => {
            x(S, ""), await K, e.onadd();
          },
          children: (Pe, rt) => {
            var lt = nv(), $e = f(lt);
            {
              var G = (J) => {
                var ve = gi(), Ke = f(ve);
                q((Qe) => j(Ke, `${Qe ?? ""} will be copied into the library.`), [() => Nn(n(H).bytes)]), k(J, ve);
              };
              te($e, (J) => {
                n(A) && J(G);
              });
            }
            var be = p($e, 2);
            {
              var Oe = (J) => {
                var ve = gi(), Ke = f(ve);
                q((Qe) => j(Ke, `The ${Qe ?? ""} discarded will be remembered as turned down.`), [() => pt(n(H).discarding)]), k(J, ve);
              };
              te(be, (J) => {
                n(H).discarding && J(Oe);
              });
            }
            var oe = p(be, 2), ge = p(f(oe)), ye = f(ge);
            q(
              (J) => {
                ue(ge, "title", e.batch.source), j(ye, J);
              },
              [() => Eo(e.batch.source)]
            ), k(Pe, lt);
          },
          $$slots: { default: !0 }
        });
      }
    }, _t = (Q) => {
      Bo(Q, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(S, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (le, Ce) => {
          var Pe = rv();
          k(le, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Lt = (Q) => {
      Bo(Q, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(S, ""),
        onyes: () => x(S, ""),
        children: (le, Ce) => {
          var Pe = ov(), rt = Xe(Pe);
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
            ([lt, $e]) => lt,
            (lt, $e) => {
              var G = /* @__PURE__ */ Y(() => ra($e, 2));
              let be = () => n(G)[0], Oe = () => n(G)[1];
              var oe = sv(), ge = Xe(oe);
              mt(ge, 20, () => be().split(" "), (ve) => ve, (ve, Ke) => {
                var Qe = av(), tt = f(Qe);
                q(() => j(tt, Ke)), k(ve, Qe);
              });
              var ye = p(ge, 2), J = f(ye);
              q(() => j(J, Oe())), k(lt, oe);
            }
          ), k(le, Pe);
        },
        $$slots: { default: !0 }
      });
    };
    te(De, (Q) => {
      n(S) === "add" ? Q(gt) : n(S) === "cancel" ? Q(_t, 1) : n(S) === "keys" && Q(Lt, 2);
    });
  }
  q(() => {
    Ee = Nt(Ae, "", Ee, { "padding-top": `${n(P) + 30}px` }), We = Nt(qe, "", We, { height: `${n(F).height ?? ""}px` });
  }), Sf("y", () => n(y), (Q) => x(y, Q, !0)), Jc("innerHeight", (Q) => x(E, Q, !0)), ee("pointermove", qe, Ie), Yr(qe, "clientWidth", (Q) => x(M, Q)), k(t, Be), Tt();
}
Ot(["click", "pointermove"]);
var cv = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), uv = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), dv = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), fv = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function hv(t, e) {
  Et(e, !0);
  let r = se(e, "error", 3, ""), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(
    null
    // until the first answer
  ), o = /* @__PURE__ */ re(!1), l = /* @__PURE__ */ re(""), i = /* @__PURE__ */ re(""), c = /* @__PURE__ */ re(void 0);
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
    x(l, h, !0), x(i, ""), await e.onscan(h), x(l, "");
  }
  Ll(t, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var S = fv(), b = p(Xe(S), 2);
      mt(
        b,
        17,
        () => n(s) ?? [],
        (A) => A.path,
        (A, N) => {
          var D = cv(), X = p(f(D), 2), $ = f(X), ke = f($), U = p($, 2), K = f(U), W = p(X, 2), me = f(W);
          q(
            (ce, de) => {
              D.disabled = !!n(l), ue(D, "title", n(N).path), j(ke, n(N).label || "Card"), j(K, `${ce ?? ""} · ${de ?? ""} on it`), j(me, n(l) === n(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => Eo(n(N).path, 40),
              () => Nn(n(N).used)
            ]
          ), ee("click", D, () => v(n(N).path)), k(A, D);
        },
        (A) => {
          var N = uv(), D = f(N);
          q(() => j(D, n(s) ? "Put a card in and it will show up here." : "")), k(A, N);
        }
      );
      var w = p(b, 2), M = p(f(w), 2), y = f(M);
      xl(y);
      var E = p(y, 2), P = f(E), L = p(E, 2);
      let z;
      var F = f(L);
      yn(L, (A) => x(c, A), () => n(c));
      var B = p(w, 2);
      {
        var H = (A) => {
          var N = dv(), D = f(N);
          q(() => j(D, n(i) || r())), k(A, N);
        };
        te(B, (A) => {
          (n(i) || r()) && A(H);
        });
      }
      q(
        (A, N) => {
          ue(y, "title", n(a)), E.disabled = n(o), j(P, n(o) ? "Choosing…" : "Choose…"), z = He(L, 1, "menu", null, z, A), L.disabled = N, j(F, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Rt("submit", w, (A) => {
        A.preventDefault(), v(n(a));
      }), ws(y, () => n(a), (A) => x(a, A)), ee("click", E, d), k(h, S);
    },
    $$slots: { default: !0 }
  }), Tt();
}
Ot(["click"]);
var vv = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), gv = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), pv = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), mv = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), bv = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), _v = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), wv = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), yv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), xv = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), kv = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Sv(t, e) {
  Et(e, !0);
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
  ], s = /* @__PURE__ */ Y(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ Y(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ Y(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (S) => n(c) ? Nn(S) : pt(S), d = /* @__PURE__ */ Y(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ Y(() => n(d) > 0.05 ? Bf(n(l).left) : ""), h = /* @__PURE__ */ Y(() => a.filter(([S]) => S === "new" || e.batch?.counts[S])), g = /* @__PURE__ */ Y(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ Y(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ll(t, {
      get title() {
        return n(S);
      },
      children: (b, w) => {
        var M = kv(), y = Xe(M), E = f(y), P = p(y, 2);
        {
          var L = (z) => {
            var F = xv(), B = Xe(F);
            oo(B, () => n(i), (ce) => {
              var de = vv();
              let ie;
              var ne = f(de);
              let we;
              q(
                (Re) => {
                  ie = He(de, 1, "track svelte-1p70u5a", null, ie, { unknown: e.running && !n(d) }), ue(de, "aria-label", r[n(o)[n(i)]]), ue(de, "aria-valuenow", Re), we = Nt(ne, "", we, {
                    width: `${(n(d) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(ce, de);
            });
            var H = p(B, 2), A = f(H), N = f(A), D = p(A, 2), X = f(D), $ = p(H, 2);
            mt($, 22, () => n(o), (ce) => ce, (ce, de, ie) => {
              var ne = pv();
              let we;
              var Re = f(ne), xe = f(Re);
              {
                var Me = (Ue) => {
                  var he = gv();
                  k(Ue, he);
                };
                te(xe, (Ue) => {
                  n(ie) < n(i) && Ue(Me);
                });
              }
              var Ie = p(Re);
              q(() => {
                ue(ne, "aria-current", n(ie) === n(i) ? "step" : void 0), we = He(ne, 1, "svelte-1p70u5a", null, we, {
                  done: n(ie) < n(i),
                  now: n(ie) === n(i),
                  still: !e.running
                }), j(Ie, ` ${r[de] ?? ""}`);
              }), k(ce, ne);
            });
            var ke = p($, 2);
            {
              var U = (ce) => {
                var de = bv(), ie = f(de), ne = f(ie), we = f(ne), Re = p(ne), xe = f(Re), Me = p(ie, 2);
                mt(Me, 17, () => n(h), ([Ie, Ue]) => Ie, (Ie, Ue) => {
                  var he = /* @__PURE__ */ Y(() => ra(n(Ue), 2));
                  let Se = () => n(he)[0], ae = () => n(he)[1];
                  var fe = mv(), Be = f(fe), at = f(Be), Ae = p(Be), Ee = f(Ae);
                  q(
                    (qe) => {
                      He(fe, 1, So(Se()), "svelte-1p70u5a"), j(at, qe), j(Ee, ae());
                    },
                    [
                      () => e.batch?.files ? pt(e.batch.counts[Se()] ?? 0) : "–"
                    ]
                  ), k(Ie, fe);
                }), q(
                  (Ie, Ue) => {
                    j(we, Ie), j(xe, `found${Ue ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? pt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${Nn(e.batch.bytes)}` : ""
                  ]
                ), k(ce, de);
              };
              te(ke, (ce) => {
                n(s) || ce(U);
              });
            }
            var K = p(ke, 2);
            {
              var W = (ce) => {
                var de = _v(), ie = p(f(de), 2);
                ee("click", ie, function(...ne) {
                  e.onstop?.apply(this, ne);
                }), k(ce, de);
              }, me = (ce) => {
                var de = yv(), ie = f(de);
                let ne;
                var we = f(ie), Re = p(ie, 2);
                {
                  var xe = (Ie) => {
                    var Ue = wv();
                    ee("click", Ue, function(...he) {
                      e.oncancel?.apply(this, he);
                    }), k(Ie, Ue);
                  };
                  te(Re, (Ie) => {
                    n(s) || Ie(xe);
                  });
                }
                var Me = p(Re, 2);
                q(
                  (Ie) => {
                    ne = He(ie, 1, "svelte-1p70u5a", null, ne, Ie), j(we, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), ee("click", Me, function(...Ie) {
                  e.oncontinue?.apply(this, Ie);
                }), k(ce, de);
              };
              te(K, (ce) => {
                e.running ? ce(W) : ce(me, -1);
              });
            }
            q(
              (ce) => {
                j(N, `${ce ?? ""} `), j(X, e.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(z, F);
          };
          te(P, (z) => {
            e.running !== "drop" && z(L);
          });
        }
        q(
          (z) => {
            ue(y, "title", e.batch?.source), j(E, `${z ?? ""} `);
          },
          [
            () => e.batch ? Eo(e.batch.source, 72) : ""
          ]
        ), k(b, M);
      },
      $$slots: { default: !0 }
    });
  }
  Tt();
}
Ot(["click"]);
var Mv = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Ev = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Tv = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Av(t, e) {
  Et(e, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ re(At(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), i = /* @__PURE__ */ Y(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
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
  zt(() => {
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
  var v = On(), h = Xe(v);
  {
    var g = (b) => {
      {
        let w = /* @__PURE__ */ Y(() => n(r).error || n(a));
        iv(b, {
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
      var w = Tv(), M = Xe(w);
      Fl(M, {});
      var y = p(M, 2), E = f(y);
      {
        var P = (H) => {
          var A = Mv(), N = f(A);
          q(() => j(N, n(a) || "Loading…")), k(H, A);
        }, L = (H) => {
          var A = Ev();
          k(H, A);
        }, z = (H) => {
          {
            let A = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            hv(H, {
              onscan: (N) => u(() => jn.scan(N)),
              get error() {
                return n(A);
              }
            });
          }
        }, F = (H) => {
          hh(H, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, B = (H) => {
          {
            let A = /* @__PURE__ */ Y(() => n(i) === "start" ? null : n(l)), N = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            Sv(H, {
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
        te(E, (H) => {
          n(r) === null ? H(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? H(z, 2) : n(i) === "done" && !n(r).running ? H(F, 3) : H(B, -1) : H(L, 1);
        });
      }
      k(b, w);
    };
    te(h, (b) => {
      n(i) === "review" && !n(r).running ? b(g) : b(S, -1);
    });
  }
  k(t, v), Tt();
}
class Rv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(e, r) {
    this.#e = e, this.#n = wc(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Pv = /\(.+\)/, zv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Cv extends Rv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(e, r) {
    let a = Pv.test(e) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    e.split(/[\s,]+/).some((o) => zv.has(o.trim())) ? e : `(${e})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Jd(s, "change", o)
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
      value: e ? `${Ia}\\${e}\\${t.key}` : `${Ia}\\${t.key}`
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
function uu(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Ia.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function jl(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Ov(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const mi = { width: "wide", height: "tall", long_edge: "on the long side" };
function fo(t) {
  const { column: e, op: r, value: a } = t;
  if (e in mi)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${mi[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Lv(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function du(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Lv(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const Ys = (t, e = Ct, r = Ct, a = Ct, s = Ct) => {
  var o = Nv(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  q(
    (g, S) => {
      He(l, 1, So(e()), "svelte-1vgp6n7"), j(i, r()), j(d, g), j(h, S);
    },
    [
      () => a() === void 0 ? "…" : pt(a()),
      () => a() === void 0 ? "" : Nn(s())
    ]
  ), k(t, o);
};
var Nv = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Iv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Dv(t, e) {
  Et(e, !0);
  let r = se(e, "counts", 3, null), a = se(e, "files", 3, null), s = se(e, "filesAt", 3, null), o = se(e, "stale", 3, !1), l = se(e, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => a() === "loading");
  var c = Iv(), u = f(c);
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
  var P = p(w, 2), L = f(P), z = p(b, 2);
  let F;
  var B = f(z);
  {
    var H = (X) => {
      var $ = Jt("This can take half a minute.");
      k(X, $);
    }, A = (X) => {
      var $ = Jt("Rules changed since this count. Recounting can take half a minute.");
      k(X, $);
    }, N = (X) => {
      var $ = Jt();
      q(() => j($, `Saved rules only, counted at ${s() ?? ""}.`)), k(X, $);
    }, D = (X) => {
      var $ = Jt("Not counted yet.");
      k(X, $);
    };
    te(B, (X) => {
      n(i) ? X(H) : o() ? X(A, 1) : a() ? X(N, 2) : X(D, -1);
    });
  }
  q(() => {
    d = He(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), M = He(w, 1, "svelte-1vgp6n7", null, M, { outdated: o() || n(i) }), P.disabled = n(i), j(L, n(i) ? "Counting…" : "Recount"), F = He(z, 1, "svelte-1vgp6n7", null, F, { stale: o() });
  }), ee("click", P, function(...X) {
    e.onfiles?.apply(this, X);
  }), k(t, c), Tt();
}
Ot(["click"]);
function fu(t, e) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (a) => r(a) || e[a.name]?.length
  );
}
function Fv(t, e, r) {
  const a = e[t.name] ?? [];
  return t.one && !a.length ? r === t.options[0]?.value : a.includes(r);
}
function jv(t, e, r) {
  if (t.one) return r === t.options[0].value ? [] : [r];
  const a = e[t.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function hu(t, e) {
  return t.flatMap(
    (r) => (e[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
const Qs = [768, 1536], Bv = 0.9, dn = globalThis.document?.documentElement.dataset.hosted !== void 0, Ma = (t, e = dn) => e ? `/p/384/${t}` : `/t/${t}.webp`, bi = (t, e = dn) => e ? `/p/160/${t}` : `/t/${t}.webp`, $r = (t) => Qs.find((e) => t * Bv <= e) ?? Qs[Qs.length - 1], ho = (t, e = 1 / 0, r = dn) => r ? `/p/${$r(e)}/${t}` : `/${$r(e) === Qs[0] ? "m" : "d"}/${t}.webp`;
let _i = "";
var qv = /* @__PURE__ */ R('<span class="badge"> </span>'), Hv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Yv = /* @__PURE__ */ R('<button class="link">Name people</button>'), Uv = /* @__PURE__ */ R('<button class="link">Clear</button>'), Wv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Kv = /* @__PURE__ */ R('<span class="n"> </span>'), Gv = /* @__PURE__ */ R('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Vv = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), Xv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Zv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function vu(t, e) {
  Et(e, !0);
  let r = se(e, "dimensions", 19, () => []), a = se(e, "filters", 19, () => ({})), s = se(e, "onfilter", 3, () => {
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
    const [L, z] = [
      l[r()[P - 1]?.name],
      l[r()[P].name]
    ];
    return L !== void 0 && z !== void 0 && L !== z;
  };
  let c = /* @__PURE__ */ re(At(_i)), u = /* @__PURE__ */ re("");
  const d = (P) => a()[P] ?? [], v = /* @__PURE__ */ Y(() => r().find((P) => P.name === n(c)) ?? r().find((P) => d(P.name).length > 0) ?? r().find(({ one: P, options: L }) => !P && L.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ Y(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ Y(() => (n(v)?.options ?? []).filter((P) => n(h).every((L) => P.label.toLowerCase().includes(L))));
  function S(P) {
    x(c, _i = P, !0), x(u, "");
  }
  function b(P) {
    P.key !== "Escape" || !n(u) || (P.preventDefault(), P.stopPropagation(), x(u, ""));
  }
  var w = Zv(), M = f(w);
  mt(M, 23, r, (P) => P.name, (P, L, z, F) => {
    const B = /* @__PURE__ */ Y(() => d(n(L).name).length);
    var H = Hv();
    let A;
    var N = f(H), D = f(N), X = p(N, 2);
    {
      var $ = (ke) => {
        var U = qv(), K = f(U);
        q(() => j(K, n(B))), k(ke, U);
      };
      te(X, (ke) => {
        n(B) && ke($);
      });
    }
    q(
      (ke) => {
        A = He(H, 1, "item kind svelte-19tg5h7", null, A, ke), ue(H, "aria-selected", n(L) === n(v)), ue(H, "data-current", n(L) === n(v)), j(D, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(v),
          starts: i(n(z))
        })
      ]
    ), ee("click", H, () => S(n(L).name)), k(P, H);
  });
  var y = p(M, 2);
  {
    var E = (P) => {
      var L = Xv(), z = f(L), F = f(z), B = f(F), H = p(F, 2);
      {
        var A = (K) => {
          var W = Yv();
          ee("click", W, () => location.assign("/people")), k(K, W);
        };
        te(H, (K) => {
          n(v).name === "person" && !dn && K(A);
        });
      }
      var N = p(H, 2);
      {
        var D = (K) => {
          var W = Uv();
          ee("click", W, () => s()(n(v).name, [])), k(K, W);
        }, X = /* @__PURE__ */ Y(() => d(n(v).name).length);
        te(N, (K) => {
          n(X) && K(D);
        });
      }
      var $ = p(z, 2);
      {
        var ke = (K) => {
          var W = Wv();
          q(() => ue(W, "aria-label", `Search ${n(v).title ?? ""}`)), ee("keydown", W, b), ws(W, () => n(u), (me) => x(u, me)), k(K, W);
        };
        te($, (K) => {
          n(v).options.length > o && K(ke);
        });
      }
      var U = p($, 2);
      mt(
        U,
        21,
        () => n(g),
        (K) => K.value,
        (K, W) => {
          const me = /* @__PURE__ */ Y(() => Fv(n(v), a(), n(W).value));
          var ce = Gv();
          let de;
          var ie = f(ce), ne = p(ie, 2), we = f(ne), Re = p(ne, 2);
          {
            var xe = (Me) => {
              var Ie = Kv(), Ue = f(Ie);
              q((he) => j(Ue, he), [() => pt(n(W).count)]), k(Me, Ie);
            };
            te(Re, (Me) => {
              n(W).count !== null && Me(xe);
            });
          }
          q(() => {
            de = He(ce, 1, "item", null, de, { on: n(me) }), ue(ce, "role", n(v).one ? "radio" : "checkbox"), ue(ce, "aria-checked", n(me)), ue(ce, "title", n(W).label), He(ie, 1, So(n(v).one ? "tickmark" : "box")), j(we, n(W).label);
          }), ee("click", ce, () => s()(n(v).name, jv(n(v), a(), n(W).value))), k(K, ce);
        },
        (K) => {
          var W = Vv(), me = f(W);
          q((ce) => j(me, ce), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(K, W);
        }
      ), q(() => {
        ue(L, "aria-label", n(v).title), j(B, n(v).title), ue(U, "role", n(v).one ? "radiogroup" : null), ue(U, "aria-label", n(v).one ? n(v).title : null);
      }), k(P, L);
    };
    te(y, (P) => {
      n(v) && P(E);
    });
  }
  k(t, w), Tt();
}
Ot(["click", "keydown"]);
const gu = "photolib.mix";
function Jv(t, e) {
  return t[e.name] ?? e.start;
}
function Qv(t, e, r) {
  const { [e.name]: a, ...s } = t;
  return r === e.start ? s : { ...s, [e.name]: r };
}
function pu(t) {
  return Object.keys(t).length > 0;
}
function $v(t, e) {
  const r = new Set(e.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([a]) => r.has(a)));
}
function eg(t) {
  const e = Object.keys(t).sort().map((r) => `${r}:${t[r]}`);
  return e.length ? e.join(",") : void 0;
}
function tg(t, e = Math.random) {
  const r = t.filter((s) => s.style), a = {};
  for (const s of t)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = e() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(e() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(e() * 13);
  }
  return a;
}
function ng() {
  try {
    const t = JSON.parse(localStorage.getItem(gu) ?? "{}"), e = Object.entries(t ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(e);
  } catch {
    return {};
  }
}
function rg(t) {
  try {
    localStorage.setItem(gu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var ag = /* @__PURE__ */ R('<button class="link">Reset</button>'), sg = /* @__PURE__ */ R('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), og = /* @__PURE__ */ R('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), lg = /* @__PURE__ */ R('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function mu(t, e) {
  Et(e, !0);
  let r = se(e, "groups", 19, () => []), a = se(e, "mix", 19, () => ({})), s = se(e, "onmix", 3, () => {
  }), o = /* @__PURE__ */ re(At({ ...a() }));
  const l = Qc((M) => s()(M), 220);
  Mf(() => l.now(Gl(n(o))));
  const i = /* @__PURE__ */ Y(() => r().flatMap((M) => M.sliders));
  function c(M, y) {
    x(o, Qv(n(o), M, y), !0), l(Gl(n(o)));
  }
  function u(M) {
    x(o, M, !0), l.now(M);
  }
  var d = lg(), v = f(d), h = p(f(v), 2), g = p(h, 2);
  {
    var S = (M) => {
      var y = ag();
      ee("click", y, () => u({})), k(M, y);
    }, b = /* @__PURE__ */ Y(() => pu(n(o)));
    te(g, (M) => {
      n(b) && M(S);
    });
  }
  var w = p(v, 2);
  mt(w, 21, r, (M) => M.title, (M, y) => {
    var E = og(), P = f(E), L = f(P), z = p(P, 2);
    mt(z, 17, () => n(y).sliders, (F) => F.name, (F, B) => {
      const H = /* @__PURE__ */ Y(() => Jv(n(o), n(B)));
      var A = sg();
      let N;
      var D = f(A), X = f(D), $ = p(D, 2);
      let ke;
      var U = f($);
      q(
        (K) => {
          ue(A, "title", n(B).about), N = He(A, 1, "svelte-1t49skv", null, N, { moved: n(B).name in n(o) }), j(X, n(B).label), ke = Nt($, "", ke, { "--at": (n(H) + 100) / 200 }), wr(U, n(H)), ue(U, "aria-label", n(B).label), ue(U, "aria-valuetext", K);
        },
        [
          () => n(H) === 0 ? "Not counted" : `${Math.abs(n(H))}% ${n(H) < 0 ? "less" : "more"}`
        ]
      ), ee("input", U, (K) => c(n(B), K.currentTarget.valueAsNumber)), ee("dblclick", U, () => c(n(B), n(B).start)), k(F, A);
    }), q(() => j(L, n(y).title)), k(M, E);
  }), ee("click", h, () => u(tg(n(i)))), k(t, d), Tt();
}
Ot(["click", "input", "dblclick"]);
var ig = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ls(t, e) {
  Et(e, !0);
  let r = se(e, "left", 3, 0), a = /* @__PURE__ */ re(null);
  vn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = ig();
  let o;
  var l = f(s);
  As(l, () => e.children), yn(s, (i) => x(a, i), () => n(a)), nn(s, (i) => rn?.(i)), q(() => {
    ue(s, "aria-label", e.label), o = Nt(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), ee("keydown", s, function(...i) {
    Nl?.apply(this, i);
  }), tr(1, s, () => co, () => ({ duration: 180 })), tr(2, s, () => co, () => ({ duration: 110 })), k(t, s), Tt();
}
Ot(["keydown"]);
var cg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), ug = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), dg = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), fg = /* @__PURE__ */ R("<!> <!>", 1), hg = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), vg = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function bu(t, e) {
  Et(e, !0);
  let r = se(e, "offered", 3, null), a = se(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(e, "none", 3, !1), o = se(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => r()?.levels ?? []), i = /* @__PURE__ */ Y(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ re(null);
  function u(E) {
    const P = { ...e.stacking, ...E };
    a().photos > 0 ? x(c, P, !0) : o()(P);
  }
  function d(E) {
    E !== n(i) && u({ level: E === r().default ? null : E });
  }
  var v = vg(), h = f(v), g = p(f(h), 2);
  let S;
  var b = p(h, 2);
  {
    var w = (E) => {
      var P = fg(), L = Xe(P);
      {
        var z = (H) => {
          var A = ug(), N = p(f(A), 2);
          mt(N, 21, () => n(l), ($) => $.value, ($, ke) => {
            var U = cg();
            let K;
            var W = f(U);
            q(() => {
              K = He(U, 1, "segment", null, K, { on: n(ke).value === n(i) }), ue(U, "aria-checked", n(ke).value === n(i)), j(W, n(ke).label);
            }), ee("click", U, () => d(n(ke).value)), k($, U);
          });
          var D = p(N, 2), X = f(D);
          q(($) => j(X, $), [
            () => n(l).find(($) => $.value === n(i))?.hint ?? ""
          ]), k(H, A);
        };
        te(L, (H) => {
          n(l).length && H(z);
        });
      }
      var F = p(L, 2);
      {
        var B = (H) => {
          var A = dg();
          k(H, A);
        };
        te(F, (H) => {
          s() && H(B);
        });
      }
      k(E, P);
    };
    te(b, (E) => {
      e.stacking.on && E(w);
    });
  }
  var M = p(b, 2);
  {
    var y = (E) => {
      var P = hg(), L = f(P), z = f(L), F = p(L, 2), B = f(F), H = p(B, 2);
      q(
        (A) => j(z, `This clears your selection of ${A ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(a().photos)]
      ), ee("click", B, () => x(c, null)), ee("click", H, () => {
        const A = n(c);
        x(c, null), o()(A);
      }), k(E, P);
    };
    te(M, (E) => {
      n(c) && E(y);
    });
  }
  q(() => {
    ue(h, "aria-checked", e.stacking.on), S = He(g, 1, "switch", null, S, { on: e.stacking.on });
  }), ee("click", h, () => u({ on: !e.stacking.on })), k(t, v), Tt();
}
Ot(["click"]);
const tn = 4, qa = 220, _u = 380, vo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, wi = 384, gg = 0.9;
function pg(t, e, r, a) {
  return t.w && t.h && Math.max(t.w, t.h) <= wi ? !1 : Math.max(e, r) * a >= wi * gg;
}
const mg = 3;
function wu(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (vo[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function To(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Bl = 28, pl = 34, bg = 24, go = 28, yu = 14, yi = 6, _g = 2, wg = 0.375, yg = 0.95, xg = 2e-3, kg = 0.01, Sg = 0.12, Mg = 960, Eg = 0.02, Tg = 800, Ag = 640, Rg = 1.5, Pg = 3, ql = 8;
function xr(t, e, r) {
  let a = t[e].d ?? "";
  for (let s = e + 1; r && s <= e + ql && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const xi = 2 ** 20;
function zg(t, e, r, a, s, o) {
  const l = new Float64Array(t.length - e + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && e > 0 ? xr(t, e - 1, s) : void 0;
  for (let v = e; v < t.length; v++) {
    const h = Math.round(To(t[v]) * xi) / xi, g = s ? xr(t, v, s) : u;
    l[v - e + 1] = l[v - e] + h, i[v - e + 1] = i[v - e] + h * wu(a, t[v]), c[v - e + 1] = c[v - e] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, h) => c[h - e] - c[v - e];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, h) => l[h - e] - l[v - e],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, h) {
      const g = d(v + 1, h), S = o ? (go + tn) * d(v, h) + yu * g : (Bl - tn) * g;
      return (r - tn * (h - v - 1) - S + i[h - e] - i[v - e]) / (l[h - e] - l[v - e]);
    }
  };
}
function Cg(t, e, r, a, s, { fill: o, starts: l, started: i }) {
  const c = e - t, u = new Uint8Array(c);
  for (let b = t, w; b < e; b = w) {
    for (w = b + 1; w < e && !l(w); ) w++;
    (s || !l(b) || o(b, w) < r * yg) && u.fill(1, b - t, w - t);
  }
  const d = (b) => b === t || b === e || l(b) || u[b - t] === 1, v = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let b = t + 1; b <= e; b++) {
    if (!d(b)) continue;
    const w = b === e ? a : l(b), M = u[b - 1 - t];
    for (let y = b - 1; y >= t && !(u[y - t] !== M || M && !s && i(y + 1, b)); y--) {
      if (!d(y)) continue;
      const E = o(y, b);
      let P = Math.log(E / r) ** 2;
      if (E < r && P >= v[b - t]) break;
      let L = 0;
      if (E > r) {
        const F = xg + (w ? kg : Sg) * (1 - r / E);
        b === e && !a ? P = 0 : !s && F < P && ([P, L] = [F, 1]);
      }
      s && !l(y) && i(y + 1, b) && (P += Eg);
      const z = v[y - t] + P;
      z < v[b - t] && (v[b - t] = z, h[b - t] = y, g[b - t] = L);
    }
  }
  const S = [];
  for (let b = e; b > t; b = S[0].from) {
    const w = h[b - t];
    S.unshift({ from: w, to: b, height: o(w, b), short: g[b - t] === 1 });
  }
  return S;
}
function Og(t, e, r, a, s, o, l, i, c) {
  const u = a || !l ? t.length : t.length - ql, d = zg(t, e, r, o, l, i), v = r <= Ag && c >= _u, h = v ? r * Rg : c / (1 + wg * c / r), g = v ? r * Pg : Tg, S = r <= Mg;
  let b = e, w = e;
  for (; b < u; ) {
    for (; w < u && d.wide(b, w) * h < r * yi; ) w++;
    const M = d.wide(b, w) * h < r * yi;
    if (M && !a) break;
    const y = Cg(b, w, h, M, S, d);
    M || (y.length = Math.max(1, y.length - _g));
    for (const E of y) {
      const P = E.short || E.height > g;
      s(E.from, E.to, Math.round(P ? h : E.height), P), b = E.to;
    }
  }
  return b;
}
function $s(t, e, r, a, s, o, l = null, i = !1, c = qa) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Og(e, r, a, s, (h, g, S, b = !1) => {
    const w = [];
    for (let y = h; l && y < g; y++) {
      const E = xr(e, y, l), P = y > 0 ? xr(e, y - 1, l) : void 0;
      E !== P && w.push({ at: y, day: E, month: P === void 0 || E?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const M = w.length && !i ? pl + (h > 0 ? bg : 0) : 0;
    t.push({ top: d + M, height: S, from: h, to: g, lead: M, loose: b, days: w, beside: i }), d += M + S + tn;
  }, o, l, i, c);
}
function Mr(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += go + tn + (l > t.from ? yu : 0) : l > t.from && (o += Bl - tn));
    const i = wu(a, e[l]), c = Math.round(To(e[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Ho(t, e, r, a) {
  if (!t.days.length) return [];
  const s = Mr(t, e, r, a);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - tn - go;
    return { ...o, beside: !0, leads: l === 0, x: i, w: go, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - Bl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: t.top - pl, height: pl };
  });
}
function Lg(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function vs(t, e) {
  return vo[t] ? Lg(e, vo[t].steps.length) : [];
}
function Hl(t, e, r, a) {
  const { steps: s, lean: o } = vo[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + mg * (u + 1) / e) };
  });
}
function Yo(t, e, r, a, s) {
  const o = wn(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Mr(c, e, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function wn(t, e, r) {
  if (!t.length) return null;
  let a = 0, s = t.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    t[l].top + t[l].height < e ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = t.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    t[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const Da = [95, 125, 165, qa, 290, _u], Yl = Da.flatMap((t, e) => e ? [Math.round(Math.sqrt(Da[e - 1] * t)), t] : [t]);
function Ra(t) {
  const e = (r) => Math.abs(Math.log(r / t));
  return Yl.reduce((r, a) => e(a) < e(r) ? a : r);
}
const ys = Da[0], Ul = Da[Da.length - 1], xu = "photos.zoom";
function ms(t, e, r = Da) {
  const a = Ra(t);
  return (e > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function ku(t) {
  return 100 * Math.log(t / ys) / Math.log(Ul / ys);
}
function Su(t) {
  return Math.round(ys * (Ul / ys) ** (t / 100));
}
function Ng() {
  const t = Number(localStorage.getItem(xu));
  return t >= ys && t <= Ul ? t : qa;
}
function Ig(t) {
  return localStorage.setItem(xu, String(t)), t;
}
var Dg = /* @__PURE__ */ R('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Fg = /* @__PURE__ */ R('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ki(t, e) {
  Et(e, !0);
  const r = (v, h = Ct, g = Ct, S = Ct, b = Ct, w = Ct, M = Ct, y = Ct, E = Ct) => {
    const P = /* @__PURE__ */ Y(() => ms(e.size, h()));
    var L = Dg(), z = f(L), F = f(z);
    q(() => {
      ue(L, "title", S()), ue(L, "aria-label", g()), ue(L, "aria-disabled", n(P) === null), ue(F, "x", b()), ue(F, "y", w()), ue(F, "width", M()), ue(F, "height", y()), ue(F, "rx", E());
    }), ee("click", L, () => n(P) !== null && e.onzoom(n(P))), k(v, L);
  }, a = /* @__PURE__ */ Y(() => ku(e.size));
  function s(v) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!h) return;
    v.preventDefault();
    const g = ms(e.size, h, Yl);
    g !== null && e.onzoom(g);
  }
  var o = Fg(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (v) => {
      c = Nt(i, "", c, { "--at": n(a) / 100 }), ue(u, "aria-valuetext", `${v ?? ""} pixels tall`), wr(u, n(a));
    },
    [() => Ra(e.size)]
  ), ee("keydown", u, s), ee("input", u, (v) => e.onzoom(Su(v.currentTarget.valueAsNumber))), k(t, o), Tt();
}
Ot(["click", "keydown", "input"]);
var jg = /* @__PURE__ */ R('<span class="badge"> </span>'), Bg = /* @__PURE__ */ R("Filters<!>", 1), qg = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Hg = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Yg = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Ug = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Wg = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Kg = /* @__PURE__ */ R("<div><!> <!></div>"), Gg = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Vg = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Xg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Zg = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Jg = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Qg = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Sign out</span></button>'), $g = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), ep = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><!></div>'), tp = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), np = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), rp = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), ap = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), sp = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), op = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function lp(t, e) {
  Et(e, !0);
  const r = (J, ve = Ct, Ke) => {
    let Qe = /* @__PURE__ */ Ss(() => wl(Ke?.(), !1));
    var tt = qg();
    let Ne;
    var Fe = f(tt);
    {
      var Ye = (vt) => {
        var ft = Jt();
        q(() => j(ft, n(Re))), k(vt, ft);
      }, Ge = (vt) => {
        var ft = Jt("Style");
        k(vt, ft);
      }, ct = (vt) => {
        var ft = Bg(), It = p(Xe(ft));
        {
          var jt = (kt) => {
            var Wt = jg(), pe = f(Wt);
            q(() => j(pe, n(xe))), k(kt, Wt);
          };
          te(It, (kt) => {
            n(xe) && kt(jt);
          });
        }
        k(vt, ft);
      }, ht = (vt) => {
        var ft = Jt();
        q(() => j(ft, i().on ? "Stacks" : "Stacks off")), k(vt, ft);
      };
      te(Fe, (vt) => {
        ve() === "sort" ? vt(Ye) : ve() === "mix" ? vt(Ge, 1) : ve() === "filters" ? vt(ct, 2) : vt(ht, -1);
      });
    }
    q(() => {
      Ne = He(tt, 1, "menu svelte-zne36e", null, Ne, { open: n(K) === ve(), on: n(Qe) }), ue(tt, "aria-expanded", n(K) === ve());
    }), ee("click", tt, (vt) => Be(ve(), vt)), k(J, tt);
  };
  let a = se(e, "facets", 3, null), s = se(e, "filters", 19, () => ({})), o = se(e, "sort", 3, "newest"), l = se(e, "dates", 3, null), i = se(e, "stacking", 19, () => ({ on: !1, level: null })), c = se(e, "total", 3, null), u = se(e, "tiles", 3, null), d = se(e, "stacked", 3, null), v = se(e, "loading", 3, !1), h = se(e, "day", 3, null), g = se(e, "selecting", 3, !1), S = se(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = se(e, "onfilter", 3, () => {
  }), w = se(e, "onsort", 3, () => {
  }), M = se(e, "mixes", 3, null), y = se(e, "mix", 19, () => ({})), E = se(e, "onmix", 3, () => {
  }), P = se(e, "ondates", 3, () => {
  }), L = se(e, "onstack", 3, () => {
  }), z = se(e, "onzoom", 3, () => {
  }), F = se(e, "onclear", 3, () => {
  }), B = se(e, "onday", 3, () => {
  }), H = se(e, "onleaveday", 3, () => {
  }), A = se(e, "onselecting", 3, () => {
  }), N = se(e, "oncopy", 3, () => {
  }), D = se(e, "ondeselect", 3, () => {
  }), X = se(e, "onstackthese", 3, null), $ = se(e, "fixing", 3, !1), ke = se(e, "ontriage", 3, () => {
  }), U = se(e, "onsignout", 3, null), K = /* @__PURE__ */ re(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ re(null), me = /* @__PURE__ */ re(0), ce = /* @__PURE__ */ re(null);
  const de = /* @__PURE__ */ Y(() => u() ?? c()), ie = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), ne = /* @__PURE__ */ Y(() => fu(a(), s())), we = /* @__PURE__ */ Y(() => a()?.sorts ?? []), Re = /* @__PURE__ */ Y(() => n(we).find((J) => J.value === o())?.label ?? o()), xe = /* @__PURE__ */ Y(() => Object.values(s()).reduce((J, ve) => J + ve.length, 0)), Me = /* @__PURE__ */ Y(() => hu(n(ne), s()));
  function Ie(J) {
    b()(J.dimension, s()[J.dimension].filter((ve) => ve !== J.value));
  }
  let Ue = /* @__PURE__ */ re(!1);
  const he = /* @__PURE__ */ Y(() => n(K) === "filters" ? n(Ue) : n(Me).length > 0), Se = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, ae = /* @__PURE__ */ Y(() => Math.min(Se[n(K)] ?? 0, n(me))), fe = /* @__PURE__ */ Y(() => Math.max(0, Math.min((n(ce)?.offsetLeft ?? 0) - 13, n(me) - n(ae))));
  function Be(J, ve) {
    x(ce, ve.currentTarget, !0), x(Ue, n(Me).length > 0), x(K, n(K) === J ? "" : J, !0);
  }
  function at() {
    x(K, ""), n(ce)?.focus({ preventScroll: !0 });
  }
  function Ae(J) {
    J.key === "Escape" && n(K) && at();
  }
  function Ee(J) {
    n(K) && !J.target.closest(".popover, [aria-haspopup]") && x(K, "");
  }
  function qe(J) {
    n(K) && !J.target.closest(".popover, [aria-haspopup]") && x(K, "");
  }
  zt(() => {
    h()?.day, x(K, "");
  }), vn(() => {
    const J = new ResizeObserver(([ve]) => {
      const Ke = Math.round(ve.borderBoxSize?.[0]?.blockSize ?? ve.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ke + "px");
    });
    return J.observe(n(W)), () => {
      J.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var We = op();
  Rt("keydown", Qt, Ae), Rt("pointerdown", Qt, Ee), Rt("focusin", Qt, qe);
  var Je = Xe(We), ot = f(Je), wt = f(ot);
  let Le;
  var Ve = f(wt), et = f(Ve), it = f(et), nt = p(et, 2), De = f(nt), gt = p(nt, 2);
  {
    var _t = (J) => {
      var ve = Hg(), Ke = p(Xe(ve), 2), Qe = f(Ke), tt = p(Ke, 2), Ne = f(tt);
      q(
        (Fe) => {
          j(Qe, Fe), j(Ne, n(ie) === 1 ? "stack" : "stacks");
        },
        [() => pt(n(ie))]
      ), k(J, ve);
    };
    te(gt, (J) => {
      n(ie) && J(_t);
    });
  }
  nn(wt, (J) => rn?.(J));
  var Lt = p(ot, 2), Q = f(Lt);
  let le;
  var Ce = f(Q);
  {
    var Pe = (J) => {
      var ve = Yg(), Ke = Xe(ve), Qe = f(Ke), tt = p(Ke, 2), Ne = f(tt), Fe = p(Ne, 2), Ye = f(Fe), Ge = p(Fe, 2), ct = p(tt, 2), ht = f(ct);
      r(ht, () => "stacks", () => !i().on);
      var vt = p(ht, 2);
      ki(vt, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return z();
        }
      });
      var ft = p(vt, 2);
      gl(ft, {}), q(
        (It, jt, kt) => {
          ue(Ne, "title", It), Ne.disabled = !h().previous, j(Ye, jt), ue(Ge, "title", kt), Ge.disabled = !h().next;
        },
        [
          () => h().previous ? Sr(h().previous) : "No earlier photos",
          () => Sr(h().day),
          () => h().next ? Sr(h().next) : "No later photos"
        ]
      ), ee("click", Qe, () => H()()), ee("click", Ne, () => B()(h().previous)), ee("click", Ge, () => B()(h().next)), k(J, ve);
    }, rt = (J) => {
      var ve = Gg(), Ke = Xe(ve), Qe = f(Ke);
      r(Qe, () => "sort");
      var tt = p(Qe, 2);
      {
        var Ne = (pe) => {
          {
            let je = /* @__PURE__ */ Y(() => pu(y()));
            r(pe, () => "mix", () => n(je));
          }
        };
        te(tt, (pe) => {
          M() && pe(Ne);
        });
      }
      var Fe = p(tt, 2);
      r(Fe, () => "filters", () => n(xe) > 0);
      var Ye = p(Fe, 2);
      r(Ye, () => "stacks", () => !i().on);
      var Ge = p(Ye, 2);
      let ct;
      var ht = p(Ge, 2);
      {
        var vt = (pe) => {
          var je = Kg();
          let Ze;
          var yt = f(je);
          mt(yt, 17, () => n(Me), (Bt) => Bt.dimension + " " + Bt.value, (Bt, qt) => {
            var mn = Ug(), fr = f(mn), nr = f(fr);
            q(() => {
              ue(mn, "title", `${n(qt).title ?? ""}: ${n(qt).label ?? ""}`), ue(mn, "aria-label", `Remove ${n(qt).title ?? ""}: ${n(qt).label ?? ""}`), j(nr, n(qt).label);
            }), ee("click", mn, () => Ie(n(qt))), k(Bt, mn);
          });
          var Gt = p(yt, 2);
          {
            var Kt = (Bt) => {
              var qt = Wg();
              ee("click", qt, () => F()()), k(Bt, qt);
            };
            te(Gt, (Bt) => {
              n(Me).length > 1 && Bt(Kt);
            });
          }
          q(() => Ze = He(je, 1, "chips svelte-zne36e", null, Ze, { waiting: !n(he) })), k(pe, je);
        };
        te(ht, (pe) => {
          (n(Me).length || n(he)) && pe(vt);
        });
      }
      var ft = p(Ke, 2), It = f(ft);
      ki(It, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return z();
        }
      });
      var jt = p(It, 2);
      gl(jt, {});
      var kt = p(jt, 2);
      let Wt;
      q(() => {
        ct = He(Ge, 1, "menu svelte-zne36e", null, ct, { on: g() }), ue(Ge, "aria-checked", g()), Wt = He(kt, 1, "menu round svelte-zne36e", null, Wt, { open: n(K) === "more" }), ue(kt, "aria-expanded", n(K) === "more");
      }), ee("click", Ge, () => A()(!g())), ee("click", kt, (pe) => Be("more", pe)), k(J, ve);
    };
    te(Ce, (J) => {
      h() ? J(Pe) : J(rt, -1);
    });
  }
  nn(Q, (J) => rn?.(J));
  var lt = p(Q, 2);
  {
    var $e = (J) => {
      ls(J, {
        label: "Sort",
        get left() {
          return n(fe);
        },
        get width() {
          return n(ae);
        },
        children: (ve, Ke) => {
          var Qe = Jg(), tt = Xe(Qe);
          mt(tt, 23, () => n(we), (Ye) => Ye.value, (Ye, Ge, ct) => {
            var ht = Vg();
            let vt;
            var ft = f(ht), It = f(ft);
            q(() => {
              vt = He(ht, 1, "item svelte-zne36e", null, vt, {
                pair: n(ct) > 0 && n(ct) % 2 === 0,
                on: n(Ge).value === o()
              }), ue(ht, "aria-checked", n(Ge).value === o()), ue(ht, "data-current", n(Ge).value === o()), j(It, n(Ge).label);
            }), ee("click", ht, () => {
              w()(n(Ge).value), at();
            }), k(Ye, ht);
          });
          var Ne = p(tt, 2);
          {
            var Fe = (Ye) => {
              var Ge = Zg(), ct = p(f(Ge), 2);
              mt(ct, 21, () => Cl, (ht) => ht.value, (ht, vt) => {
                var ft = Xg();
                let It;
                var jt = f(ft);
                q(() => {
                  It = He(ft, 1, "segment", null, It, { on: n(vt).value === l() }), ue(ft, "aria-checked", n(vt).value === l()), j(jt, n(vt).label);
                }), ee("click", ft, () => P()(n(vt).value)), k(ht, ft);
              }), k(Ye, Ge);
            };
            te(Ne, (Ye) => {
              l() !== null && Ye(Fe);
            });
          }
          k(ve, Qe);
        },
        $$slots: { default: !0 }
      });
    }, G = (J) => {
      ls(J, {
        label: "Style",
        get left() {
          return n(fe);
        },
        get width() {
          return n(ae);
        },
        children: (ve, Ke) => {
          mu(ve, {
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
    }, be = (J) => {
      ls(J, {
        label: "Filters",
        get left() {
          return n(fe);
        },
        get width() {
          return n(ae);
        },
        children: (ve, Ke) => {
          vu(ve, {
            get dimensions() {
              return n(ne);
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
    }, Oe = (J) => {
      ls(J, {
        label: "Stacks",
        get left() {
          return n(fe);
        },
        get width() {
          return n(ae);
        },
        children: (ve, Ke) => {
          {
            let Qe = /* @__PURE__ */ Y(() => a()?.stacking), tt = /* @__PURE__ */ Y(() => !v() && c() !== null && c() === u());
            bu(ve, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Qe);
              },
              get selected() {
                return S();
              },
              get none() {
                return n(tt);
              },
              get onstack() {
                return L();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, oe = (J) => {
      ls(J, {
        label: "More",
        get left() {
          return n(fe);
        },
        get width() {
          return n(ae);
        },
        children: (ve, Ke) => {
          var Qe = ep(), tt = f(Qe);
          {
            var Ne = (Ye) => {
              var Ge = Qg();
              ee("click", Ge, () => U()()), k(Ye, Ge);
            }, Fe = (Ye) => {
              var Ge = $g(), ct = Xe(Ge), ht = p(ct, 2), vt = p(ht, 2);
              ee("click", ct, () => location.assign("/add")), ee("click", ht, () => location.assign("/people")), ee("click", vt, () => ke()()), k(Ye, Ge);
            };
            te(tt, (Ye) => {
              U() ? Ye(Ne) : Ye(Fe, -1);
            });
          }
          k(ve, Qe);
        },
        $$slots: { default: !0 }
      });
    };
    te(lt, (J) => {
      n(K) === "sort" ? J($e) : n(K) === "mix" && M() ? J(G, 1) : n(K) === "filters" ? J(be, 2) : n(K) === "stacks" ? J(Oe, 3) : n(K) === "more" && J(oe, 4);
    });
  }
  yn(Je, (J) => x(W, J), () => n(W));
  var ge = p(Je, 2);
  {
    var ye = (J) => {
      var ve = sp(), Ke = f(ve);
      {
        var Qe = (Ne) => {
          var Fe = rp(), Ye = Xe(Fe), Ge = f(Ye), ct = f(Ge), ht = p(Ge, 2), vt = f(ht), ft = p(ht, 2);
          {
            var It = (je) => {
              var Ze = tp(), yt = p(Xe(Ze), 2), Gt = f(yt), Kt = p(yt, 2), Bt = f(Kt);
              q(
                (qt) => {
                  j(Gt, qt), j(Bt, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(S().stacks)]
              ), k(je, Ze);
            };
            te(ft, (je) => {
              S().stacks && je(It);
            });
          }
          var jt = p(Ye, 2);
          {
            var kt = (je) => {
              var Ze = np();
              q(() => Ze.disabled = $()), ee("click", Ze, () => X()()), k(je, Ze);
            };
            te(jt, (je) => {
              X() && je(kt);
            });
          }
          var Wt = p(jt, 2), pe = p(Wt, 2);
          q(
            (je) => {
              j(ct, je), j(vt, S().photos === 1 ? "photo" : "photos");
            },
            [() => pt(S().photos)]
          ), ee("click", Wt, () => N()()), ee("click", pe, () => D()()), k(Ne, Fe);
        }, tt = (Ne) => {
          var Fe = ap(), Ye = p(Xe(Fe), 2);
          ee("click", Ye, () => A()(!1)), k(Ne, Fe);
        };
        te(Ke, (Ne) => {
          S().photos ? Ne(Qe) : Ne(tt, -1);
        });
      }
      nn(ve, (Ne) => rn?.(Ne)), tr(1, ve, () => uo, () => ({ duration: 180 })), tr(2, ve, () => uo, () => ({ duration: 120 })), k(J, ve);
    };
    te(ge, (J) => {
      g() && !h() && J(ye);
    });
  }
  q(
    (J) => {
      Le = He(wt, 1, "glass lifts tally svelte-zne36e", null, Le, { paired: i().on, loading: v() }), ue(wt, "aria-busy", v()), j(it, J), j(De, n(de) === 1 ? "photo" : "photos"), le = He(Q, 1, "glass lifts bar svelte-zne36e", null, le, { chipped: n(he) });
    },
    [() => n(de) === null ? "…" : pt(n(de))]
  ), Yr(Lt, "clientWidth", (J) => x(me, J)), k(t, We), Tt();
}
Ot(["click"]);
function ip(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function cp(t, { delay: e = 0, duration: r = 400, easing: a = ip, axis: s = "y" } = {}) {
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
    delay: e,
    duration: r,
    easing: a,
    css: (M) => `overflow: hidden;opacity: ${Math.min(M * 20, 1) * l};${i}: ${M * c}px;padding-${u[0]}: ${M * v}px;padding-${u[1]}: ${M * h}px;margin-${u[0]}: ${M * g}px;margin-${u[1]}: ${M * S}px;border-${u[0]}-width: ${M * b}px;border-${u[1]}-width: ${M * w}px;min-${i}: 0`
  };
}
var up = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function xs(t, e) {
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
  var a = up(), s = f(a);
  q(() => ue(s, "d", r[e.name])), k(t, a);
}
var dp = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><!></div>');
function is(t, e) {
  Et(e, !0);
  let r = se(e, "slim", 3, !1), a = /* @__PURE__ */ re(null);
  vn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${e.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const h = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = dp();
  let l;
  var i = f(o);
  As(i, () => e.children), yn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), q(() => {
    l = He(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ue(o, "aria-label", e.label);
  }), ee("keydown", o, function(...c) {
    Nl?.apply(this, c);
  }), tr(1, o, () => s, () => ({ duration: 240 })), tr(2, o, () => s, () => ({ duration: 120 })), k(t, o), Tt();
}
Ot(["keydown"]);
var fp = /* @__PURE__ */ R('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function hp(t, e) {
  Et(e, !0);
  let r = /* @__PURE__ */ re(!1);
  const a = /* @__PURE__ */ Y(() => ku(e.size) / 100);
  function s(b) {
    const w = ms(e.size, b);
    w !== null && e.onzoom(w);
  }
  function o(b) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    w && (b.preventDefault(), b.stopPropagation(), s(w));
  }
  var l = fp();
  let i, c;
  var u = f(l), d = f(u);
  xs(d, { name: "smaller" });
  var v = p(u, 2), h = p(f(v), 4), g = p(v, 2), S = f(g);
  xs(S, { name: "larger" }), q(
    (b, w) => {
      i = He(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Nt(l, "", c, { "--at": n(a) }), u.disabled = b, ue(h, "aria-valuetext", `${e.size ?? ""} pixels tall`), wr(h, n(a) * 100), g.disabled = w;
    },
    [
      () => ms(e.size, -1) === null,
      () => ms(e.size, 1) === null
    ]
  ), ee("click", u, () => s(-1)), ee("input", h, (b) => e.onzoom(Su(b.currentTarget.valueAsNumber))), ee("keydown", h, o), ee("pointerdown", h, () => x(r, !0)), ee("pointerup", h, () => x(r, !1)), Rt("pointercancel", h, () => x(r, !1)), ee("change", h, () => x(r, !1)), ee("click", g, () => s(1)), k(t, l), Tt();
}
Ot([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wa = (t, e = Ct, r = Ct, a = Ct, s) => {
  let o = /* @__PURE__ */ Ss(() => wl(s?.(), !1));
  var l = pp(), i = f(l);
  xs(i, {
    get name() {
      return e();
    }
  }), q(() => {
    ue(l, "aria-label", r()), l.disabled = n(o);
  }), ee("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(t, l);
}, Si = (t, e = Ct, r = Ct, a = Ct, s = Ct) => {
  var o = _p();
  mt(o, 21, r, (l) => l.value, (l, i) => {
    var c = bp();
    let u;
    var d = f(c);
    q(() => {
      u = He(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ue(c, "aria-checked", n(i).value === a()), j(d, n(i).label);
    }), ee("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => ue(o, "aria-label", e())), k(t, o);
};
var vp = /* @__PURE__ */ R('<span class="badge svelte-cmxzsd"> </span>'), gp = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <!></button>'), pp = /* @__PURE__ */ R('<button class="tool svelte-cmxzsd"><!></button>'), mp = /* @__PURE__ */ R("<!> <!> <!>", 1), bp = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), _p = /* @__PURE__ */ R('<div class="segments" role="radiogroup" data-row=""></div>'), wp = /* @__PURE__ */ R('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), yp = /* @__PURE__ */ R('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), xp = /* @__PURE__ */ R('<div class="chips svelte-cmxzsd"></div>'), kp = /* @__PURE__ */ R('<small class="svelte-cmxzsd"> </small>'), Sp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Mp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd">Tap photos</strong>'), Ep = /* @__PURE__ */ R('<button class="word go svelte-cmxzsd">Stack</button>'), Tp = /* @__PURE__ */ R('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Ap = /* @__PURE__ */ R('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Rp = /* @__PURE__ */ R("<!> <!> <!> <!>", 1), Pp = /* @__PURE__ */ R("<!> <!> <!> <!> <!>", 1), zp = /* @__PURE__ */ R('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Cp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Op = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Lp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><!></section>'), Np = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Ip = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Dp = /* @__PURE__ */ R('<div class="styles svelte-cmxzsd"><!></div>'), Fp = /* @__PURE__ */ R('<div class="stacks svelte-cmxzsd"><!></div>'), jp = /* @__PURE__ */ R('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Bp(t, e) {
  Et(e, !0);
  const r = (oe, ge = Ct, ye = Ct, J = Ct, ve) => {
    let Ke = /* @__PURE__ */ Ss(() => wl(ve?.(), 0));
    var Qe = gp();
    let tt;
    var Ne = f(Qe);
    xs(Ne, {
      get name() {
        return ye();
      }
    });
    var Fe = p(Ne, 2);
    {
      var Ye = (Ge) => {
        var ct = vp(), ht = f(ct);
        q(() => j(ht, n(Ke))), k(Ge, ct);
      };
      te(Fe, (Ge) => {
        n(Ke) && Ge(Ye);
      });
    }
    q(() => {
      tt = He(Qe, 1, "tool svelte-cmxzsd", null, tt, { on: n(U) === ge() }), ue(Qe, "aria-label", J()), ue(Qe, "aria-expanded", n(U) === ge());
    }), ee("click", Qe, (Ge) => Be(ge(), Ge)), k(oe, Qe);
  }, a = (oe) => {
    var ge = mp(), ye = Xe(ge);
    r(ye, () => "stacks", () => "stacks", () => "Stacks");
    var J = p(ye, 2);
    r(J, () => "zoom", () => "zoom", () => "Zoom");
    var ve = p(J, 2);
    wa(ve, () => n(ce) === "dark" ? "sun" : "moon", () => n(ce) === "dark" ? "White background" : "Black background", () => () => x(ce, Dl(n(ce) === "dark" ? "light" : "dark"), !0)), k(oe, ge);
  };
  let s = se(e, "facets", 3, null), o = se(e, "filters", 19, () => ({})), l = se(e, "sort", 3, "newest"), i = se(e, "dates", 3, null), c = se(e, "stacking", 19, () => ({ on: !1, level: null })), u = se(e, "total", 3, null), d = se(e, "tiles", 3, null), v = se(e, "stacked", 3, null), h = se(e, "loading", 3, !1), g = se(e, "day", 3, null), S = se(e, "selecting", 3, !1), b = se(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = se(e, "onfilter", 3, () => {
  }), M = se(e, "onsort", 3, () => {
  }), y = se(e, "mixes", 3, null), E = se(e, "mix", 19, () => ({})), P = se(e, "onmix", 3, () => {
  }), L = se(e, "ondates", 3, () => {
  }), z = se(e, "onstack", 3, () => {
  }), F = se(e, "onzoom", 3, () => {
  }), B = se(e, "onclear", 3, () => {
  }), H = se(e, "onday", 3, () => {
  }), A = se(e, "onleaveday", 3, () => {
  }), N = se(e, "onselecting", 3, () => {
  }), D = se(e, "oncopy", 3, () => {
  }), X = se(e, "onstackthese", 3, null), $ = se(e, "fixing", 3, !1), ke = se(
    e,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), U = /* @__PURE__ */ re(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), K = /* @__PURE__ */ re(0), W = null, me = /* @__PURE__ */ re(null), ce = /* @__PURE__ */ re(At(Il())), de = /* @__PURE__ */ re(
    !1
    // the corner's icon has opened into its words
  );
  const ie = /* @__PURE__ */ Y(() => d() ?? u()), ne = /* @__PURE__ */ Y(() => c().on ? v() ?? 0 : 0), we = /* @__PURE__ */ Y(() => fu(s(), o())), Re = /* @__PURE__ */ Y(() => hu(n(we), o())), xe = /* @__PURE__ */ Y(() => S() && !g()), Me = (oe, ge) => `${pt(oe)} ${oe === 1 ? ge : ge + "s"}`, Ie = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ue = /* @__PURE__ */ Y(() => s()?.sorts ?? []), he = /* @__PURE__ */ Y(() => n(Ue).flatMap((oe, ge) => ge % 2 ? [] : [
    {
      name: Ie[oe.value] ?? oe.label,
      ways: n(Ue).slice(ge, ge + 2)
    }
  ])), Se = /* @__PURE__ */ Y(() => n(he).find(({ ways: oe }) => oe.some((ge) => ge.value === l()))), ae = /* @__PURE__ */ Y(() => n(Ue).find((oe) => oe.value === l())?.label ?? "");
  function fe(oe) {
    w()(oe.dimension, o()[oe.dimension].filter((ge) => ge !== oe.value));
  }
  function Be(oe, ge) {
    W = ge.currentTarget;
    const { left: ye, width: J } = W.getBoundingClientRect();
    x(K, ye + J / 2), x(U, n(U) === oe ? "" : oe, !0);
  }
  function at(oe) {
    oe.key !== "Escape" || !n(U) || (x(U, ""), W?.focus({ preventScroll: !0 }));
  }
  function Ae() {
    n(de) && ke()(), x(de, !n(de));
  }
  zt(() => {
    if (!n(de)) return;
    const oe = setTimeout(() => x(de, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function Ee(oe) {
    oe.target.closest(".out") || x(de, !1), !(!n(U) || oe.target.closest(".popover, .pill")) && (oe.preventDefault(), oe.stopPropagation(), x(U, ""));
  }
  zt(() => {
    g()?.day, n(xe), x(U, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", n(U) ? "hidden" : "visible"));
  const qe = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  vn(() => {
    const oe = document.documentElement.style, ge = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${n(me).offsetHeight}px - var(--header-top))`));
    ge.observe(n(me));
    for (const [ye, J] of Object.entries(qe)) oe.setProperty(ye, J);
    return () => {
      ge.disconnect();
      for (const ye in qe) oe.removeProperty(ye);
    };
  });
  var We = jp();
  Rt("keydown", Qt, at), Rt("click", Qt, Ee, !0);
  var Je = Xe(We), ot = f(Je);
  let wt;
  var Le = f(ot), Ve = p(ot, 2), et = f(Ve), it = p(Ve, 2);
  {
    var nt = (oe) => {
      var ge = wp();
      let ye;
      var J = f(ge);
      xs(J, { name: "out" }), q(() => {
        ye = He(ge, 1, "out svelte-cmxzsd", null, ye, { open: n(de) }), ue(ge, "aria-expanded", n(de));
      }), ee("click", ge, Ae), k(oe, ge);
    };
    te(it, (oe) => {
      ke() && !g() && oe(nt);
    });
  }
  var De = p(it, 2);
  {
    var gt = (oe) => {
      var ge = xp();
      mt(ge, 21, () => n(Re), (ye) => ye.dimension + " " + ye.value, (ye, J) => {
        var ve = yp(), Ke = f(ve), Qe = f(Ke);
        q(() => {
          ue(ve, "aria-label", `Remove ${n(J).title ?? ""}: ${n(J).label ?? ""}`), j(Qe, n(J).label);
        }), ee("click", ve, () => fe(n(J))), k(ye, ve);
      }), k(oe, ge);
    };
    te(De, (oe) => {
      n(Re).length && !g() && oe(gt);
    });
  }
  yn(Je, (oe) => x(me, oe), () => n(me));
  var _t = p(Je, 2);
  let Lt;
  var Q = f(_t);
  {
    var le = (oe) => {
      var ge = Ap(), ye = Xe(ge);
      wa(ye, () => "close", () => "Stop selecting", () => () => N()(!1));
      var J = p(ye, 2), ve = f(J);
      {
        var Ke = (Fe) => {
          var Ye = Sp(), Ge = Xe(Ye), ct = f(Ge), ht = p(Ge, 2);
          {
            var vt = (ft) => {
              var It = kp(), jt = f(It);
              q((kt) => j(jt, kt), [() => Me(b().stacks, "stack")]), k(ft, It);
            };
            te(ht, (ft) => {
              b().stacks && ft(vt);
            });
          }
          q((ft) => j(ct, ft), [() => Me(b().photos, "photo")]), k(Fe, Ye);
        }, Qe = (Fe) => {
          var Ye = Mp();
          k(Fe, Ye);
        };
        te(ve, (Fe) => {
          b().photos ? Fe(Ke) : Fe(Qe, -1);
        });
      }
      var tt = p(J, 2);
      {
        var Ne = (Fe) => {
          var Ye = Tp(), Ge = Xe(Ye), ct = p(Ge, 2);
          {
            var ht = (vt) => {
              var ft = Ep();
              q(() => ft.disabled = $()), ee("click", ft, () => X()()), k(vt, ft);
            };
            te(ct, (vt) => {
              X() && vt(ht);
            });
          }
          ee("click", Ge, () => D()()), k(Fe, Ye);
        };
        te(tt, (Fe) => {
          b().photos && Fe(Ne);
        });
      }
      k(oe, ge);
    }, Ce = (oe) => {
      var ge = Rp(), ye = Xe(ge);
      wa(ye, () => "close", () => "Back to all photos", () => () => A()());
      var J = p(ye, 2);
      wa(J, () => "back", () => "Previous day", () => () => H()(g().previous), () => !g().previous);
      var ve = p(J, 2);
      wa(ve, () => "next", () => "Next day", () => () => H()(g().next), () => !g().next);
      var Ke = p(ve, 2);
      a(Ke), k(oe, ge);
    }, Pe = (oe) => {
      var ge = Pp(), ye = Xe(ge);
      r(ye, () => "filters", () => "filter", () => "Filters", () => n(Re).length);
      var J = p(ye, 2);
      r(J, () => "sort", () => "sort", () => "Sort");
      var ve = p(J, 2);
      {
        var Ke = (Ne) => {
          r(Ne, () => "mix", () => "mix", () => "Style");
        };
        te(ve, (Ne) => {
          y() && Ne(Ke);
        });
      }
      var Qe = p(ve, 2);
      a(Qe);
      var tt = p(Qe, 2);
      wa(tt, () => "select", () => "Select", () => () => N()(!0)), k(oe, ge);
    };
    te(Q, (oe) => {
      n(xe) ? oe(le) : g() ? oe(Ce, 1) : oe(Pe, -1);
    });
  }
  nn(_t, (oe) => rn?.(oe));
  var rt = p(_t, 2);
  {
    var lt = (oe) => {
      is(oe, {
        label: "Filters",
        get from() {
          return n(K);
        },
        children: (ge, ye) => {
          var J = Cp(), ve = Xe(J), Ke = p(f(ve), 2);
          {
            var Qe = (Fe) => {
              var Ye = zp(), Ge = Xe(Ye), ct = f(Ge), ht = p(Ge, 2);
              q((vt) => j(ct, vt), [
                () => n(ie) === null ? "" : Me(n(ie), "photo")
              ]), ee("click", ht, () => B()()), k(Fe, Ye);
            };
            te(Ke, (Fe) => {
              n(Re).length && Fe(Qe);
            });
          }
          var tt = p(ve, 2), Ne = f(tt);
          vu(Ne, {
            get dimensions() {
              return n(we);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), k(ge, J);
        },
        $$slots: { default: !0 }
      });
    }, $e = (oe) => {
      is(oe, {
        label: "Sort",
        get from() {
          return n(K);
        },
        children: (ge, ye) => {
          var J = Ip(), ve = p(Xe(J), 2), Ke = f(ve);
          mt(Ke, 21, () => n(he), (Ye) => Ye.name, (Ye, Ge) => {
            var ct = Op();
            let ht;
            var vt = f(ct), ft = f(vt);
            q(() => {
              ht = He(ct, 1, "item svelte-cmxzsd", null, ht, { on: n(Ge) === n(Se) }), ue(ct, "aria-checked", n(Ge) === n(Se)), j(ft, n(Ge).name);
            }), ee("click", ct, () => n(Ge) !== n(Se) && M()(n(Ge).ways[0].value)), k(Ye, ct);
          });
          var Qe = p(Ke, 2);
          {
            var tt = (Ye) => {
              var Ge = Lp(), ct = f(Ge);
              Si(ct, () => "Order", () => n(Se).ways, l, M), k(Ye, Ge);
            };
            te(Qe, (Ye) => {
              n(Se) && Ye(tt);
            });
          }
          var Ne = p(Qe, 2);
          {
            var Fe = (Ye) => {
              var Ge = Np(), ct = p(f(Ge), 2);
              Si(ct, () => "Dates", () => Cl, i, L), tr(3, Ge, () => cp, () => ({ duration: 200 })), k(Ye, Ge);
            };
            te(Ne, (Ye) => {
              i() !== null && Ye(Fe);
            });
          }
          k(ge, J);
        },
        $$slots: { default: !0 }
      });
    }, G = (oe) => {
      is(oe, {
        label: "Style",
        get from() {
          return n(K);
        },
        children: (ge, ye) => {
          var J = Dp(), ve = f(J);
          mu(ve, {
            get groups() {
              return y();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return P();
            }
          }), k(ge, J);
        },
        $$slots: { default: !0 }
      });
    }, be = (oe) => {
      is(oe, {
        label: "Stacks",
        get from() {
          return n(K);
        },
        children: (ge, ye) => {
          var J = Fp(), ve = f(J);
          {
            let Ke = /* @__PURE__ */ Y(() => s()?.stacking), Qe = /* @__PURE__ */ Y(() => !h() && u() !== null && u() === d());
            bu(ve, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ke);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(Qe);
              },
              get onstack() {
                return z();
              }
            });
          }
          k(ge, J);
        },
        $$slots: { default: !0 }
      });
    }, Oe = (oe) => {
      is(oe, {
        label: "Zoom",
        get from() {
          return n(K);
        },
        slim: !0,
        children: (ge, ye) => {
          hp(ge, {
            get size() {
              return e.size;
            },
            get onzoom() {
              return F();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    te(rt, (oe) => {
      n(U) === "filters" ? oe(lt) : n(U) === "sort" ? oe($e, 1) : n(U) === "mix" && y() ? oe(G, 2) : n(U) === "stacks" ? oe(be, 3) : n(U) === "zoom" && oe(Oe, 4);
    });
  }
  q(
    (oe, ge) => {
      ue(ot, "aria-busy", h()), wt = He(ot, 1, "svelte-cmxzsd", null, wt, { loading: h() }), j(Le, oe), j(et, ge), Lt = He(_t, 1, "glass pill svelte-cmxzsd", null, Lt, { picking: n(xe) });
    },
    [
      () => g() ? Sr(g().day, "short") : n(ie) === null ? "Photos" : Me(n(ie), "photo"),
      () => [
        g() ? n(ie) !== null && Me(n(ie), "photo") : n(ae),
        n(ne) > 0 && Me(n(ne), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(t, We), Tt();
}
Ot(["click"]);
const qp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Mi = "That photo is no longer in the library.", Ei = "The file for that photo is not where it should be.", Hp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Mi,
  "/api/reveal 404": Mi,
  "/api/reveal 403": Ei,
  "/api/reveal 409": Ei
};
function Yp(t, e = !1) {
  const r = String(t), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = qp.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Hp[`${a} ${s}`] ?? o, again: !1 };
    const l = e && r.includes("503 (library)");
    return { text: e ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: e ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Up(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Wp(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (z) => Math.sqrt(z) * 120, easing: l = Up } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = Kp(t), h = t.clientWidth / r.width / v, g = t.clientHeight / r.height / v, S = e.left + e.width * u, b = e.top + e.height * d, w = r.left + r.width * u, M = r.top + r.height * d, y = (S - w) * h, E = (b - M) * g, P = e.width / r.width, L = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(y * y + E * E)) : o,
    easing: l,
    css: (z, F) => {
      var B = F * y, H = F * E, A = z + F * P, N = z + F * L;
      return `transform: ${c} translate(${B}px, ${H}px) scale(${A}, ${N});`;
    }
  };
}
function Kp(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var e = t, r = 1; e !== null; )
    r *= +getComputedStyle(e).zoom, e = /** @type {Element | null} */
    e.parentElement;
  return r;
}
function Gp(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function Vp(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Xp(t) {
  return { action: "remove", photos: [t.s] };
}
function Zp(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Jp(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Qp = 25;
function Ti(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = To(o) * r;
    s + tn + l > e && (a.push([]), s = -tn), a.at(-1).push(l), s += tn + l;
  }
  return a;
}
function Ai(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(To)));
  const o = (d) => {
    const v = Ti(t, e, d).length;
    return v * d + tn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Qp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Ti(t, e, a), i = (d) => d.reduce((v, h) => v + h, 0) + tn * (d.length - 1), c = (e - Math.max(...l.map(i))) / 2, u = (r - l.length * a - tn * (l.length - 1)) / 2;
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
function Ri(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function $p(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const Uo = (t) => {
  var e = e1();
  k(t, e);
};
var e1 = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), t1 = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), n1 = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), r1 = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), a1 = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), s1 = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), o1 = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), l1 = /* @__PURE__ */ R("<div><!> <!></div>"), i1 = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), c1 = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), u1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), d1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), f1 = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), h1 = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function v1(t, e) {
  Et(e, !0);
  const r = (pe, je = Ct, Ze = Ct, yt = Ct) => {
    var Gt = t1(), Kt = Xe(Gt), Bt = p(Kt, 2);
    let qt;
    q(
      (mn, fr, nr) => {
        ue(Kt, "src", mn), ue(Kt, "decoding", dn && !yt() ? "async" : "sync"), ue(Bt, "src", fr), ue(Bt, "decoding", n(W) >= 0 ? "sync" : "async"), qt = He(Bt, 1, "svelte-5g1i2z", null, qt, nr);
      },
      [
        () => Ma(je().s),
        () => ho(je().s, Math.max(Ze().w, Ze().h) * devicePixelRatio),
        () => ({ loaded: n(X).has(je().id) })
      ]
    ), Rt("load", Bt, () => x(X, new Set(n(X)).add(je().id), !0)), k(pe, Gt);
  };
  let a = se(e, "frames", 19, () => []), s = se(e, "cover", 3, null), o = se(e, "origin", 3, null), l = se(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(e, "caption", 3, async () => null), c = se(e, "onsameday", 3, null), u = se(e, "name", 3, null), d = se(e, "onfix", 3, () => {
  }), v = se(e, "fixing", 3, !1), h = se(e, "still", 3, !1), g = se(e, "back", 3, !1), S = se(e, "forward", 3, !1), b = se(e, "onstep", 3, () => {
  }), w = se(e, "onreveal", 3, null), M = se(e, "onclose", 3, () => {
  }), y = /* @__PURE__ */ re(At(document.documentElement.clientWidth)), E = /* @__PURE__ */ re(At(document.documentElement.clientHeight));
  const P = 84, L = 44, z = /* @__PURE__ */ Y(() => n(y) < 640), F = /* @__PURE__ */ Y(() => n(z) ? 64 : 28), B = /* @__PURE__ */ Y(() => n(z) ? 12 : 72), H = /* @__PURE__ */ Y(() => a().length > 1), A = /* @__PURE__ */ Y(() => n(H) ? `${a().length} photos in this stack` : "One photo"), N = /* @__PURE__ */ Y(() => a().findIndex((pe) => pe.id === s()));
  let D = /* @__PURE__ */ re(null), X = /* @__PURE__ */ re(At(/* @__PURE__ */ new Set()));
  const $ = /* @__PURE__ */ Y(() => Math.max(0, n(y) - n(B) * 2)), ke = /* @__PURE__ */ Y(() => Math.max(0, n(E) - n(F) - P)), U = /* @__PURE__ */ Y(() => Ai(a(), n($), n(ke)));
  let K = /* @__PURE__ */ re(null);
  const W = /* @__PURE__ */ Y(() => $p(a(), n(K))), me = /* @__PURE__ */ Y(() => n(U).map((pe, je) => je === n(W) ? Ai([a()[je]], n($), n(ke))[0] : pe)), ce = /* @__PURE__ */ Y(() => n(W) >= 0 ? `${n(W) + 1} of ${a().length}` : `${a().length} photos`), de = /* @__PURE__ */ Y(() => a()[n(W) >= 0 ? n(W) : Math.max(0, n(N))]);
  function ie(pe, je, Ze) {
    const yt = pe.id === s() || Ze === n(W) ? o() : l().get(pe.id);
    return yt ? Ri(
      {
        x: yt.left - n(B),
        y: yt.top - n(we) - n(F),
        w: yt.width,
        h: yt.height
      },
      je
    ) : null;
  }
  let ne = window.scrollY, we = /* @__PURE__ */ re(0);
  zt(() => {
    o(), ne = window.scrollY;
  });
  let Re = /* @__PURE__ */ re(null);
  const xe = /* @__PURE__ */ Y(() => n(de)?.id);
  zt(() => {
    const pe = n(xe);
    let je = !0;
    const Ze = setTimeout(
      async () => {
        const yt = await i()(pe);
        je && x(Re, yt, !0);
      },
      90
    );
    return () => {
      je = !1, clearTimeout(Ze);
    };
  });
  const Me = 220, Ie = 110, Ue = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let he = /* @__PURE__ */ re(null), Se = null, ae = 0;
  const fe = (pe) => n(D)?.querySelectorAll(".frame")[pe];
  function Be() {
    Se?.cancel(), Se = null, x(he, null);
  }
  async function at(pe, je) {
    const Ze = n(D).querySelector(".frames").getBoundingClientRect(), yt = fe(pe).getBoundingClientRect();
    if (Be(), x(K, je, !0), Ue() || (x(he, a()[pe].id, !0), await Hr(), !n(
      D
      // closed meanwhile
    ))) return;
    const Gt = {
      x: yt.left - Ze.left,
      y: yt.top - Ze.top,
      w: yt.width,
      h: yt.height
    }, Kt = fe(pe)?.animate({ transform: [Ri(Gt, n(me)[pe]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Be();
    Se = Kt, Kt.onfinish = () => Se === Kt && Be();
  }
  let Ae = !1;
  function Ee(pe, je) {
    n(et) || (Ae = je, at(pe, { id: a()[pe].id, at: pe }), n(D).focus({ preventScroll: !0 }));
  }
  async function qe() {
    const pe = n(W);
    await at(pe, null), Ae && n(D) && fe(pe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function We(pe) {
    const je = n(W) + pe;
    je < 0 || je >= a().length || (Be(), x(K, { id: a()[je].id, at: je }, !0));
  }
  zt(() => {
    n(W), a().length < 2 && x(K, null), Hr().then(() => {
      document.activeElement === document.body && n(D)?.focus({ preventScroll: !0 });
    });
  });
  const Je = 1600;
  let ot = /* @__PURE__ */ re(!1), wt = 0;
  function Le() {
    x(ot, !1), clearTimeout(wt), wt = setTimeout(() => x(ot, !0), Je);
  }
  const Ve = 220;
  let et = /* @__PURE__ */ re(!1), it = 0;
  function nt() {
    n(et) || (Be(), x(we, window.scrollY - ne), x(et, !0), it = setTimeout(M(), Ve));
  }
  function De(pe, je = !1) {
    if (n(et)) return;
    if (n(W) < 0) {
      b()(pe, je);
      return;
    }
    const Ze = performance.now();
    je && Ze - ae < Ie || (ae = Ze, We(pe));
  }
  function gt(pe) {
    const je = [...n(D).querySelectorAll("button:not(:disabled)")].filter((Gt) => Gt.checkVisibility({ visibilityProperty: !0 })), Ze = je.indexOf(document.activeElement), yt = Ze >= 0 || document.activeElement === n(D);
    (pe.shiftKey ? Ze > 0 : yt && Ze < je.length - 1) || (pe.preventDefault(), je.at(pe.shiftKey ? -1 : 0)?.focus());
  }
  function _t(pe) {
    if (!(pe.altKey || pe.ctrlKey || pe.metaKey)) {
      if (pe.key === "Tab") {
        gt(pe);
        return;
      }
      if (pe.key === "Escape") {
        n(W) >= 0 && !n(et) ? qe() : nt();
        return;
      }
      if ((pe.key === "Enter" || pe.key === " ") && pe.target === n(D)) {
        if (pe.preventDefault(), pe.repeat || !n(H)) return;
        n(W) >= 0 ? qe() : Ee(Math.max(0, n(N)), !1);
        return;
      }
      pe.key !== "ArrowLeft" && pe.key !== "ArrowRight" || (pe.preventDefault(), De(pe.key === "ArrowLeft" ? -1 : 1, pe.repeat));
    }
  }
  function Lt(pe) {
    pe.button !== 0 || !n(D).contains(pe.target) || pe.target.closest(".frame, .lane, .actions") || nt();
  }
  vn(() => (n(D)?.focus(), Le(), () => {
    Se?.cancel(), clearTimeout(wt), clearTimeout(it);
  }));
  var Q = h1();
  Rt("keydown", Qt, _t), Rt("pointerdown", Qt, Lt), Rt("pointermove", Qt, Le);
  let le;
  Nt(Q, "", {}, { "--leave": "220ms" });
  var Ce = f(Q);
  let Pe, rt;
  mt(Ce, 31, a, (pe) => pe.id, (pe, je, Ze) => {
    var yt = l1();
    let Gt, Kt;
    var Bt = f(yt);
    {
      var qt = (bn) => {
        var an = n1(), Kn = f(an);
        r(Kn, () => n(je), () => n(me)[n(Ze)], () => n(Ze) === n(N)), q(() => ue(an, "aria-label", n(Ze) === n(W) ? "Back to the whole stack" : `Enlarge photo ${n(Ze) + 1} of ${a().length}${n(Ze) === n(N) ? ", the cover" : ""}`)), ee("click", an, (_n) => n(Ze) === n(W) ? qe() : Ee(n(Ze), _n.detail === 0)), k(bn, an);
      }, mn = (bn) => {
        var an = r1(), Kn = f(an);
        r(Kn, () => n(je), () => n(me)[n(Ze)], () => !0), k(bn, an);
      };
      te(Bt, (bn) => {
        n(H) ? bn(qt) : bn(mn, -1);
      });
    }
    var fr = p(Bt, 2);
    {
      var nr = (bn) => {
        var an = o1();
        let Kn;
        var _n = f(an);
        {
          var hr = (ze) => {
            var xn = a1(), Gn = f(xn);
            Uo(Gn), k(ze, xn);
          }, Ur = (ze) => {
            var xn = s1(), Gn = f(xn);
            Uo(Gn), ee("click", xn, () => d()("cover", n(je))), k(ze, xn);
          };
          te(_n, (ze) => {
            n(Ze) === n(N) ? ze(hr) : ze(Ur, -1);
          });
        }
        var Pr = p(_n, 2);
        q(() => Kn = He(an, 1, "tools svelte-5g1i2z", null, Kn, {
          small: n(me)[n(Ze)].w < 264,
          tiny: n(me)[n(Ze)].w < 130
        })), ee("click", Pr, () => d()("remove", n(je))), k(bn, an);
      };
      te(fr, (bn) => {
        n(H) && u() && bn(nr);
      });
    }
    q(
      (bn, an) => {
        Gt = He(yt, 1, "frame svelte-5g1i2z", null, Gt, bn), Kt = Nt(yt, "", Kt, an);
      },
      [
        () => ({
          cover: n(Ze) === n(N),
          large: n(Ze) === n(W),
          top: n(je).id === n(he),
          flies: n(Ze) === n(N) || l().has(n(je).id) || n(et) && n(Ze) === n(W)
        }),
        () => ({
          left: `${n(me)[n(Ze)].x ?? ""}px`,
          top: `${n(me)[n(Ze)].y ?? ""}px`,
          width: `${n(me)[n(Ze)].w ?? ""}px`,
          height: `${n(me)[n(Ze)].h ?? ""}px`,
          "--flight": ie(n(je), n(me)[n(Ze)], n(Ze))
        })
      ]
    ), vf(yt, () => Wp, () => ({ duration: n(W) >= 0 || Ue() ? 0 : 220 })), k(pe, yt);
  });
  var lt = p(Ce, 2);
  let $e;
  var G = f(lt);
  {
    var be = (pe) => {
      var je = i1(), Ze = f(je);
      q(() => j(Ze, n(ce))), k(pe, je);
    };
    te(G, (pe) => {
      n(H) && pe(be);
    });
  }
  var Oe = p(G, 2), oe = f(Oe), ge = p(Oe, 2);
  {
    var ye = (pe) => {
      var je = c1(), Ze = Xe(je);
      let yt;
      var Gt = f(Ze);
      Uo(Gt);
      var Kt = p(Gt, 1, !0), Bt = p(Ze, 2), qt = f(Bt);
      q(() => {
        yt = He(Ze, 1, "crown svelte-5g1i2z", null, yt, { on: n(W) === n(N) }), ue(Ze, "aria-disabled", n(W) === n(N)), j(Kt, n(W) === n(N) ? "Cover" : "Make cover"), j(qt, n(z) ? "Take out" : "Take out of stack");
      }), ee("click", Ze, () => n(W) !== n(N) && d()("cover", n(de))), ee("click", Bt, () => d()("remove", n(de))), k(pe, je);
    }, J = (pe) => {
      var je = u1(), Ze = p(f(je)), yt = f(Ze);
      q(
        (Gt) => {
          je.disabled = !n(Re)?.day, j(yt, Gt);
        },
        [() => n(Re)?.day ? pt(n(Re).count) : ""]
      ), ee("click", je, () => c()(s())), k(pe, je);
    };
    te(ge, (pe) => {
      n(W) >= 0 && u() ? pe(ye) : c() && pe(J, 1);
    });
  }
  var ve = p(ge, 2);
  {
    var Ke = (pe) => {
      var je = d1();
      q(() => ue(je, "title", n(H) && n(W) < 0 ? "Show the cover in its folder" : null)), ee("click", je, () => w()(n(de))), k(pe, je);
    };
    te(ve, (pe) => {
      w() && !(n(z) && n(W) >= 0) && pe(Ke);
    });
  }
  var Qe = p(ve, 2);
  {
    var tt = (pe) => {
      var je = f1(), Ze = f(je);
      q(() => j(Ze, n(H) ? "Reset stack" : "Put back in stack")), ee("click", je, () => d()("reset")), k(pe, je);
    }, Ne = /* @__PURE__ */ Y(() => n(W) < 0 && u() && (n(H) || Jp(u())));
    te(Qe, (pe) => {
      n(Ne) && pe(tt);
    });
  }
  nn(lt, (pe) => rn?.(pe));
  var Fe = p(lt, 2);
  let Ye, Ge;
  var ct = f(Fe);
  nn(ct, (pe) => rn?.(pe));
  var ht = p(Fe, 2);
  let vt, ft;
  var It = f(ht);
  nn(It, (pe) => rn?.(pe));
  var jt = p(ht, 2);
  let kt;
  var Wt = f(jt);
  nn(Wt, (pe) => rn?.(pe)), yn(Q, (pe) => x(D, pe), () => n(D)), q(
    (pe) => {
      le = He(Q, 1, "glass pane svelte-5g1i2z", null, le, {
        resting: n(ot),
        leaving: n(et),
        still: h(),
        fixing: v()
      }), ue(Q, "aria-label", n(A)), Pe = He(Ce, 1, "frames svelte-5g1i2z", null, Pe, { one: n(W) >= 0, moving: n(he) !== null }), rt = Nt(Ce, "", rt, { inset: `${n(F) ?? ""}px ${n(B) ?? ""}px 84px` }), $e = He(lt, 1, "glass actions svelte-5g1i2z", null, $e, { narrow: n(z) }), j(oe, pe), Ye = He(Fe, 1, "lane svelte-5g1i2z", null, Ye, { narrow: n(z) }), Ge = Nt(Fe, "", Ge, {
        width: "44px",
        left: `${(n(z) ? n(B) : (n(B) - L) / 2) ?? ""}px`
      }), ue(ct, "title", `${n(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(ct, "aria-label", n(W) >= 0 ? "Previous in this stack" : "Previous"), ct.disabled = n(W) >= 0 ? n(W) === 0 : !g(), vt = He(ht, 1, "lane svelte-5g1i2z", null, vt, { narrow: n(z) }), ft = Nt(ht, "", ft, {
        width: "44px",
        right: `${(n(z) ? n(B) : (n(B) - L) / 2) ?? ""}px`
      }), ue(It, "title", `${n(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(It, "aria-label", n(W) >= 0 ? "Next in this stack" : "Next"), It.disabled = n(W) >= 0 ? n(W) === a().length - 1 : !S(), kt = Nt(jt, "", kt, {
        width: "44px",
        right: `${(n(z) ? n(B) : (n(B) - L) / 2) ?? ""}px`
      }), ue(Wt, "title", n(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Re)?.day ? Sr(n(Re).day, n(z) ? "short" : "long") : ""
    ]
  ), ee("click", ct, () => De(-1)), ee("click", It, () => De(1)), ee("click", Wt, nt), Yr(Q, "clientWidth", (pe) => x(y, pe)), Yr(Q, "clientHeight", (pe) => x(E, pe)), k(t, Q), Tt();
}
Ot(["click"]);
var g1 = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), p1 = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), m1 = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), b1 = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function _1(t, e) {
  Et(e, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re(!1), s = /* @__PURE__ */ re(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await Dt.probe(), !0);
    } catch (h) {
      x(s, String(h), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = b1(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = g1(), S = f(g);
      q(() => j(S, n(s))), k(h, g);
    }, v = (h) => {
      var g = On(), S = Xe(g);
      {
        var b = (M) => {
          var y = p1(), E = f(y);
          q(
            (P) => j(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(M, y);
        }, w = (M) => {
          var y = m1(), E = f(y), P = f(E), L = p(E, 2), z = f(L);
          q(
            (F) => {
              j(P, F), j(z, n(r).command);
            },
            [() => pt(n(r).worklist)]
          ), k(M, y);
        };
        te(S, (M) => {
          n(r).worklist === 0 ? M(b) : M(w, -1);
        });
      }
      k(h, g);
    };
    te(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  q(() => {
    i.disabled = n(a), j(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), ee("click", i, o), k(t, l), Tt();
}
Ot(["click"]);
var w1 = /* @__PURE__ */ R("<button> </button>"), y1 = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), x1 = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), k1 = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), S1 = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), M1 = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), E1 = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), T1 = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), A1 = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), R1 = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function P1(t, e) {
  Et(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(!1), o = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(null), i = /* @__PURE__ */ re(null);
  const c = /* @__PURE__ */ Y(() => n(a)?.state === "running"), u = /* @__PURE__ */ Y(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => n(a)?.steps.find((ne) => ne.state === "failed"));
  zt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const ne = await Dt.rebuildStatus();
      x(a, ne, !0), x(o, null), ne.state === "done" && ne.started_at !== n(i) && (x(i, ne.started_at, !0), e.oncomplete?.());
    } catch (ne) {
      x(o, String(ne), !0);
    }
  }
  vn(() => {
    v();
  }), zt(() => {
    if (!n(c)) return;
    const ne = setInterval(v, 700);
    return () => clearInterval(ne);
  });
  async function h() {
    x(s, !0), x(o, null);
    try {
      x(a, await Dt.rebuild(), !0);
    } catch (ne) {
      x(o, String(ne), !0);
    }
  }
  var g = R1(), S = Xe(g), b = f(S), w = f(b), M = p(b, 2);
  {
    var y = (ne) => {
      var we = w1();
      let Re;
      var xe = f(we);
      q(() => {
        Re = He(we, 1, "link svelte-1xjbga", null, Re, { bad: n(a).state === "failed" }), j(xe, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), ee("click", we, () => x(s, !0)), k(ne, we);
    };
    te(M, (ne) => {
      n(a) && n(a).state !== "idle" && ne(y);
    });
  }
  var E = p(S, 2), P = f(E), L = f(P), z = f(L), F = p(L, 2);
  {
    var B = (ne) => {
      var we = y1(), Re = f(we);
      q(() => j(Re, n(o))), k(ne, we);
    };
    te(F, (ne) => {
      n(o) && ne(B);
    });
  }
  var H = p(F, 2), A = f(H);
  {
    var N = (ne) => {
      var we = Jt();
      q(() => j(we, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(ne, we);
    }, D = (ne) => {
      var we = Jt("The grid now matches your rules.");
      k(ne, we);
    }, X = (ne) => {
      var we = Jt("This can take a few minutes. You can close this and it carries on.");
      k(ne, we);
    };
    te(A, (ne) => {
      n(a)?.state === "failed" ? ne(N) : n(a)?.state === "done" ? ne(D, 1) : n(c) && ne(X, 2);
    });
  }
  var $ = p(H, 2);
  {
    var ke = (ne) => {
      var we = x1(), Re = f(we);
      q(() => j(Re, n(a).error)), k(ne, we);
    };
    te($, (ne) => {
      n(a)?.state === "failed" && ne(ke);
    });
  }
  var U = p($, 2);
  mt(U, 21, () => n(a)?.steps ?? [], Zn, (ne, we) => {
    var Re = T1(), xe = f(Re), Me = f(xe), Ie = f(Me);
    {
      var Ue = (Je) => {
        var ot = k1();
        k(Je, ot);
      }, he = (Je) => {
        var ot = S1();
        k(Je, ot);
      }, Se = (Je) => {
        var ot = M1();
        q(() => ue(ot, "r", n(we).state === "running" ? 4 : 2)), k(Je, ot);
      };
      te(Ie, (Je) => {
        n(we).state === "done" ? Je(Ue) : n(we).state === "failed" ? Je(he, 1) : Je(Se, -1);
      });
    }
    var ae = p(xe, 2), fe = f(ae), Be = p(fe), at = f(Be), Ae = p(ae, 2), Ee = f(Ae), qe = p(Ae, 2);
    {
      var We = (Je) => {
        var ot = E1(), wt = p(f(ot), 2), Le = f(wt);
        q(
          (Ve) => {
            ot.open = n(we).state === "failed", j(Le, Ve);
          },
          [() => n(we).log.join(`
`)]
        ), k(Je, ot);
      };
      te(qe, (Je) => {
        n(we).log.length && Je(We);
      });
    }
    q(() => {
      He(Re, 1, So(n(we).state), "svelte-1xjbga"), j(fe, r[n(we).name] ?? n(we).name), j(at, `, ${n(we).state ?? ""}`), j(Ee, n(we).seconds === null ? "" : n(we).seconds + " s");
    }), k(ne, Re);
  });
  var K = p(U, 2);
  {
    var W = (ne) => {
      var we = A1(), Re = p(f(we), 6), xe = f(Re);
      q(() => j(xe, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(ne, we);
    };
    te(K, (ne) => {
      n(u) && ne(W);
    });
  }
  var me = p(K, 2), ce = f(me), de = f(ce), ie = p(ce, 2);
  xl(ie), yn(E, (ne) => x(l, ne), () => n(l)), q(() => {
    b.disabled = n(c), j(w, n(c) ? "Applying…" : "Apply to grid"), j(z, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(de, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), ee("click", b, h), Rt("close", E, () => x(s, !1)), ee("click", E, (ne) => ne.target === n(l) && x(s, !1)), ee("click", ie, () => x(s, !1)), k(t, g), Tt();
}
Ot(["click"]);
var z1 = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Pi = /* @__PURE__ */ R("<option> </option>"), C1 = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), O1 = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function L1(t, e) {
  Et(e, !0);
  let r = se(e, "candidate", 3, null), a = se(e, "saving", 3, !1), s = se(e, "counts", 3, null), o = se(e, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ Y(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ Y(() => (r()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, L = Nn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const z = `${pt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${L})`;
    return P > 0 ? `Excludes ${z} more.` : `Brings back ${z}.`;
  });
  function b(P, L) {
    const z = { ...r(), [P]: L };
    if (P === "column") {
      const F = i[L] ?? ["="];
      F.includes(z.op) || (z.op = F[0]), z.value = d.has(L) ? 0 : "";
    }
    P === "op" && L === "is null" && (z.value = null), P === "value" && d.has(z.column) && (z.value = Number(L) || 0), e.onedit(z);
  }
  var w = On(), M = Xe(w);
  {
    var y = (P) => {
      var L = z1(), z = f(L), F = f(z), B = p(z, 2);
      q((H) => j(F, `Showing ${H ?? ""}.`), [() => fo(r()).toLowerCase()]), ee("click", B, function(...H) {
        e.onclear?.apply(this, H);
      }), k(P, L);
    }, E = (P) => {
      var L = O1(), z = f(L), F = f(z), B = f(F);
      B.value = B.__value = "exclude";
      var H = p(B);
      H.value = H.__value = "include";
      var A;
      Hs(F);
      var N = p(F, 2);
      mt(N, 21, () => l, Zn, (he, Se) => {
        var ae = Pi(), fe = f(ae), Be = {};
        q(() => {
          j(fe, c[n(Se)]), Be !== (Be = n(Se)) && (ae.value = (ae.__value = n(Se)) ?? "");
        }), k(he, ae);
      });
      var D;
      Hs(N);
      var X = p(N, 2);
      mt(X, 21, () => n(v), Zn, (he, Se) => {
        var ae = Pi(), fe = f(ae), Be = {};
        q(() => {
          j(fe, u[n(Se)]), Be !== (Be = n(Se)) && (ae.value = (ae.__value = n(Se)) ?? "");
        }), k(he, ae);
      });
      var $;
      Hs(X);
      var ke = p(X, 2);
      {
        var U = (he) => {
          var Se = C1();
          q(() => wr(Se, r().value ?? "")), ee("input", Se, (ae) => b("value", ae.currentTarget.value)), k(he, Se);
        };
        te(ke, (he) => {
          n(h) && he(U);
        });
      }
      var K = p(ke, 2), W = f(K);
      W.value = W.__value = "end";
      var me = p(W);
      me.value = me.__value = "0";
      var ce;
      Hs(K);
      var de = p(z, 2), ie = f(de), ne = f(ie), we = f(ne), Re = p(ne, 2), xe = f(Re), Me = p(ie, 2), Ie = f(Me), Ue = p(Me, 2);
      q(
        (he, Se, ae) => {
          A !== (A = r().decision ?? "exclude") && (F.value = (F.__value = r().decision ?? "exclude") ?? "", fs(F, r().decision ?? "exclude")), D !== (D = r().column) && (N.value = (N.__value = r().column) ?? "", fs(N, r().column)), $ !== ($ = r().op) && (X.value = (X.__value = r().op) ?? "", fs(X, r().op)), ce !== (ce = he) && (K.value = (K.__value = he) ?? "", fs(K, he)), j(we, n(S)), ue(Re, "title", Se), j(xe, ae), Me.disabled = a(), j(Ie, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Ov(r()),
          () => fo(r())
        ]
      ), ee("change", F, (he) => b("decision", he.currentTarget.value)), ee("change", N, (he) => b("column", he.currentTarget.value)), ee("change", X, (he) => b("op", he.currentTarget.value)), ee("change", K, (he) => b("at", he.currentTarget.value)), ee("click", Me, function(...he) {
        e.onconfirm?.apply(this, he);
      }), ee("click", Ue, function(...he) {
        e.onclear?.apply(this, he);
      }), k(P, L);
    };
    te(M, (P) => {
      r() && e.screen.rule === !1 ? P(y) : r() && P(E, 1);
    });
  }
  k(t, w), Tt();
}
Ot(["click", "change", "input"]);
var N1 = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), I1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), D1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), F1 = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function j1(t, e) {
  Et(e, !0);
  let r = se(e, "rules", 19, () => []), a = se(e, "unmatched", 3, null), s = se(e, "busy", 3, !1);
  var o = F1(), l = f(o), i = p(f(l));
  {
    var c = (b) => {
      var w = N1(), M = f(w);
      q(() => j(M, r().length)), k(b, w);
    };
    te(i, (b) => {
      r().length && b(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  mt(h, 19, r, (b) => b.id, (b, w, M) => {
    var y = I1(), E = f(y), P = f(E), L = p(E, 2), z = f(L), F = p(L, 2);
    let B;
    var H = f(F), A = p(F, 2), N = f(A), D = p(A, 2), X = f(D), $ = p(X, 2), ke = p($, 2);
    q(
      (U, K, W) => {
        j(P, n(M) + 1), ue(L, "title", n(w).predicate), j(z, U), B = He(F, 1, "dec svelte-aof9c2", null, B, { exclude: n(w).decision === "exclude" }), j(H, n(w).decision === "exclude" ? "Exclude" : "Keep"), j(N, `${K ?? ""} files · ${W ?? ""}`), X.disabled = s() || n(M) === 0, ue(X, "aria-label", `Move rule ${n(M) + 1} up`), $.disabled = s() || n(M) === r().length - 1, ue($, "aria-label", `Move rule ${n(M) + 1} down`), ke.disabled = s(), ue(ke, "aria-label", `Delete rule ${n(M) + 1}`);
      },
      [
        () => fo(n(w).term),
        () => pt(n(w).paths),
        () => Nn(n(w).bytes)
      ]
    ), ee("click", X, () => e.onmove(n(w), n(M) - 1)), ee("click", $, () => e.onmove(n(w), n(M) + 1)), ee("click", ke, () => e.ondelete(n(w))), k(b, y);
  });
  var g = p(h, 2);
  {
    var S = (b) => {
      var w = D1(), M = p(f(w), 6), y = f(M);
      q((E, P) => j(y, `${E ?? ""} files · ${P ?? ""}`), [
        () => pt(a().paths),
        () => Nn(a().bytes)
      ]), k(b, w);
    };
    te(g, (b) => {
      a() && b(S);
    });
  }
  q(() => j(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(t, o), Tt();
}
Ot(["click"]);
function po(t) {
  return t.k ?? t.s;
}
function ya(t) {
  const e = t.m ?? [t];
  return {
    key: po(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function B1(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || q1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function q1(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function zi(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function Wo(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function H1(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Y1(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Mu(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function Mu(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function U1(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Y1(t) + `
` + r;
}
function W1() {
  let t = [], e = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, g = !1, S = qa) {
      (!(u === a && d === s && h === o && g === l && S === i) || c[0] !== t[0] || c.length < r) && (e = [], r = 0, a = u, s = d, o = h, l = g, i = S), t = c, !(a <= 0) && (r = $s(e, t, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = wn(e, c, c);
      return u ? xr(t, e[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => e.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => e[Eu(e, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = wn(e, c, c);
      if (!u) return -1;
      const d = e[u[0]];
      return (d.top < c ? e[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => K1({ rows: e, items: t, width: a, look: s }, c, u, d, v)
  };
}
function Eu(t, e) {
  let r = 0, a = t.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    t[s].to <= e ? r = s + 1 : a = s;
  }
  return r;
}
function K1({ rows: t, items: e, width: r, look: a }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Eu(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, w(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, w(t[d].top + l));
  else return null;
  const h = Mr(t[d], e, r, a)[s - t[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: g };
  const S = (M) => Math.max(M.x - g, g - M.x - M.w, 0);
  return { at: Mr(t[v], e, r, a).reduce(
    (M, y) => S(y) < S(M) ? y : M
  ).index, goal: g };
  function w(M) {
    return wn(t, M, M)[0];
  }
}
function G1(t, e, r, a = null) {
  const s = [];
  if (t.forEach(({ day: b, top: w }, M) => {
    if (!b) return;
    const y = b.slice(0, 4);
    s.at(-1)?.year !== y && s.push({ year: y, held: [] }), s.at(-1).held.push({ day: b, top: w, end: Math.max(w, Math.min(e, t[M + 1]?.top ?? e)) });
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
function Ko({ rungs: t }, e) {
  const a = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var V1 = /* @__PURE__ */ R("<b> </b>"), X1 = /* @__PURE__ */ R("<div><span> </span> <!></div>"), Z1 = /* @__PURE__ */ R('<div role="presentation" aria-hidden="true"></div>');
function J1(t, e) {
  Et(e, !0);
  let r = se(e, "months", 19, () => []), a = se(e, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ re(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ re(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ re(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ re(!1), u = /* @__PURE__ */ re(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ re(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ Y(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ Y(() => G1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ Y(() => n(h).rungs), S = /* @__PURE__ */ Y(() => n(i) === null || !n(g).length ? null : Ko(n(h), n(i))), b = /* @__PURE__ */ Y(() => {
    const N = Array.from({ length: 12 }, (D, X) => Of(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? N.reverse() : N;
  });
  zt(() => {
    const N = n(o)?.slice(0, 4);
    if (n(c) || !N) return;
    const D = setTimeout(() => x(d, N, !0), s);
    return () => clearTimeout(D);
  });
  let w = null;
  zt(() => {
    a() || !r().length || (w = null, en(y));
  });
  function M({ day: N, top: D }) {
    window.scrollTo(0, D), w = { day: N, y: window.scrollY }, y();
  }
  function y() {
    w?.y !== window.scrollY && (w = null);
    const N = w ? w.day : e.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, N, !0), n(o) && x(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), vn(() => (window.addEventListener("scroll", y, { passive: !0 }), () => window.removeEventListener("scroll", y)));
  const E = (N) => Math.max(0, Math.min(n(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function P(N) {
    N.button !== 0 || !n(g).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), x(c, !0), x(i, E(N), !0), M(Ko(n(h), n(i))));
  }
  function L(N) {
    const D = n(i);
    x(i, E(N), !0), n(c) && n(i) !== D && M(Ko(n(h), n(i)));
  }
  function z(N) {
    x(c, !1), x(i, null), N.pointerType !== "mouse" && x(u, !1);
  }
  function F() {
    n(c) || (x(u, !1), x(i, null));
  }
  var B = Z1();
  let H, A;
  mt(B, 21, () => r().length > 1 ? n(g) : [], (N) => N.year, (N, D) => {
    const X = /* @__PURE__ */ Y(() => n(o)?.startsWith(n(D).year));
    var $ = X1();
    let ke, U;
    var K = f($);
    let W;
    var me = f(K), ce = p(K, 2);
    mt(ce, 17, () => n(D).slots, Zn, (de, ie, ne) => {
      var we = V1();
      let Re;
      Nt(we, "", {}, { "--slot": ne + 1 });
      var xe = f(we);
      q(
        (Me) => {
          Re = He(we, 1, "svelte-13u5rpl", null, Re, Me), j(xe, n(ie) ? n(b)[ne] : "");
        },
        [
          () => ({
            none: !n(ie),
            here: n(X) && n(ie)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ie) && n(ie).day === n(S)?.day
          })
        ]
      ), k(de, we);
    }), q(
      (de, ie) => {
        ke = He($, 1, "rung svelte-13u5rpl", null, ke, { open: n(h).named && n(D).year === n(d) }), U = Nt($, "", U, { "--y": `${n(D).y ?? ""}px` }), W = He(K, 1, "svelte-13u5rpl", null, W, de), j(me, ie);
      },
      [
        () => ({
          here: n(X),
          aim: n(S)?.day.startsWith(n(D).year)
        }),
        () => n(D).year.slice(2)
      ]
    ), k(N, $);
  }), q(() => {
    H = He(B, 1, "edge svelte-13u5rpl", null, H, { using: n(u) }), ue(B, "hidden", a()), A = Nt(B, "", A, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), Rt("pointerenter", B, () => x(u, !0)), ee("pointerdown", B, P), ee("pointermove", B, L), ee("pointerup", B, z), Rt("pointercancel", B, z), Rt("pointerleave", B, F), Yr(B, "clientHeight", (N) => x(l, N)), k(t, B), Tt();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const ea = 640, Q1 = ea * ea / 2, pr = 32, Ci = 24, Oi = 8, $1 = 3, em = 15e3, tm = 2, nm = 4, rm = 80;
function am(t, e, r) {
  const a = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), b = 0, w = 0, M = 0, y = 0, E = !1, P = !1;
  function L(D) {
    if (!P) {
      v = D.slice(0, pr * (E ? s.length : Ci)), h = new Set(v);
      for (let X = v.length - 1; X >= 0; X--) {
        const $ = o.get(v[X]);
        $ !== void 0 && (o.delete(v[X]), o.set(v[X], $));
      }
      z();
    }
  }
  function z() {
    const D = performance.now();
    for (; !P && M < $1 && u.length < Oi * 2; ) {
      const X = [];
      for (const $ of v)
        if (!(o.has($) || i.has($) || D - (c.get($) ?? -1 / 0) < em) && X.push($) === Oi)
          break;
      if (!X.length) return;
      for (const $ of X) i.add($);
      F(X);
    }
  }
  async function F(D) {
    M++;
    try {
      const X = await fetch("/g?l=" + D.join("."));
      if (!X.ok) throw new Error(String(X.status));
      const $ = new Uint8Array(await X.arrayBuffer());
      let ke = D.length;
      D.forEach((U, K) => {
        if ($[K] !== 1) {
          c.set(U, performance.now()), i.delete(U);
          return;
        }
        u.push({ hash: U, data: $.subarray(ke, ke += Q1) });
      });
    } catch {
      for (const X of D)
        c.set(X, performance.now()), i.delete(X);
    }
    M--, !P && (u.length && !y && (y = requestAnimationFrame(A)), z());
  }
  function B() {
    for (; !E; ) H();
    if (l.length) return l.pop();
    for (const [D, X] of o)
      if (!(h.has(D) || g.has(D)))
        return o.delete(D), X;
    return null;
  }
  function H() {
    const D = t.createTexture();
    if (t.bindTexture(a, D), t.texStorage3D(a, 1, e, ea, ea, pr), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(D), E = !0;
      return;
    }
    t.texParameteri(a, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(a, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(a, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const X = s.push(D) * pr - pr;
    for (let $ = pr - 1; $ >= 0; $--) l.push(X + $);
    E = s.length === Ci;
  }
  function A() {
    if (y = 0, P) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < nm && performance.now() < D; ) {
      for (let X = 0; X < tm && u.length; ) {
        const { hash: $, data: ke } = u.shift();
        if (i.delete($), !h.has($)) continue;
        const U = B();
        if (U === null) {
          c.set($, performance.now());
          continue;
        }
        t.bindTexture(a, s[Math.floor(U / pr)]), t.compressedTexSubImage3D(a, 0, 0, 0, U % pr, ea, ea, 1, e, ke), o.set($, U), S.add($), X++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (y = requestAnimationFrame(A)), S.size && !w && (w = setTimeout(N, Math.max(0, b + rm - performance.now()))), z();
  }
  function N() {
    w = 0, b = performance.now();
    const D = S;
    S = /* @__PURE__ */ new Set(), r(D);
  }
  return {
    SIDE: ea,
    want: L,
    /** Where a photograph's is, or null. */
    find(D) {
      const X = o.get(D);
      return X === void 0 ? null : { texture: s[Math.floor(X / pr)], layer: X % pr };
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
const Dr = 256, Li = Dr * Dr / 2, sm = 0.9, xa = 256, om = 128, lm = 64, Ni = 2, im = 2, cm = 5e3, um = 8, dm = 16, fm = 4, hm = 5, Ii = 1, Di = [4, 4, 4, 4, 3, 2], Go = 21, Wl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, vm = 12, gm = `#version 300 es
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
}`, pm = `#version 300 es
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
function ml(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Fi(t, e, { x: r, y: a, w: s, h: o }) {
  return Hl(t, e, s, o).map(({ rest: l }) => {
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
const bl = (t) => t > Dr * sm;
function mm(t, e, r, a, s) {
  const o = s ? r - e * (1 + Ii) : e * Ii;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function bm(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, gm], [t.FRAGMENT_SHADER, pm]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function _m(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? bm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, S = !1, b = !1;
  a.useProgram(o);
  const w = (Le) => a.getUniformLocation(o, Le), M = w("size"), y = w("from"), E = w("to"), P = w("turn"), L = w("spread"), z = w("side"), F = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, F);
  for (const Le of Di.keys())
    a.enableVertexAttribArray(Le), a.vertexAttribDivisor(Le, 1);
  a.enable(a.BLEND);
  const B = am(a, l, (Le) => {
    for (const Ve of Le) Ie.has(Ve) && (he = !0);
    he && e.arrived();
  }), H = [];
  let A = 0, N = !1, D = 0, X = 0;
  function $() {
    for (; !b && !S && !N && A < Ni && A + H.length < Ni + im; ) {
      const Le = e.next(lm);
      if (!Le.length) break;
      for (const Ve of Le) d.add(Ve);
      U(Le);
    }
    b || A || H.length || (v.size && !S && !X && D < um && (X = setTimeout(ke, cm * 2 ** Math.min(D++, 4))), e.idle());
  }
  function ke() {
    clearTimeout(X), X = 0, N = !1;
    for (const Le of v) d.delete(Le);
    v.clear(), $();
  }
  async function U(Le) {
    A++;
    try {
      const Ve = await fetch("/g?s=" + Le.join("."));
      if (!Ve.ok) throw new Error(String(Ve.status));
      const et = new Uint8Array(await Ve.arrayBuffer()), it = Le.filter((nt, De) => et[De] === 1);
      it.length && (H.push({ hashes: it, data: et.subarray(Le.length) }), D = 0), Le.forEach((nt, De) => et[De] === 1 || v.add(nt));
    } catch {
      for (const Ve of Le) v.add(Ve);
      N = !0;
    }
    A--, !b && (H.length && me(), $());
  }
  const K = [];
  let W = 0;
  function me() {
    !W && !b && (W = requestAnimationFrame(ce));
  }
  function ce() {
    if (W = 0, b) return;
    for (; K.length && a.getSyncParameter(K[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(K.shift());
    const Le = performance.now() + 2;
    let Ve = !1;
    for (; H.length && !S && K.length < fm && performance.now() < Le; ) {
      const et = H[0], it = g % xa;
      if (it === 0 && !de()) break;
      const nt = Math.min(dm, et.hashes.length, xa - it);
      a.bindTexture(i, h[Math.floor(g / xa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        it,
        Dr,
        Dr,
        nt,
        l,
        et.data.subarray(0, nt * Li)
      );
      for (const De of et.hashes.splice(0, nt))
        u.set(De, g++), Me.has(De) && (he = !0);
      et.data = et.data.subarray(nt * Li), et.hashes.length || H.shift(), K.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ve = !0;
    }
    S && (H.length = 0), Ve && e.arrived(), H.length && me(), $();
  }
  function de() {
    if (h.length >= om)
      return S = !0, !1;
    const Le = a.createTexture();
    return a.bindTexture(i, Le), a.texStorage3D(i, 1, l, Dr, Dr, xa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Le), S = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(Le), !0);
  }
  let ie = 0, ne = 0, we = 0, Re = 0, xe = !0;
  const Me = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set();
  let Ue = /* @__PURE__ */ new Set(), he = !1, Se = "";
  function ae() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Se && !xe) return !1;
    Se = Le;
    const { rim: Ve, ink: et, drops: it, shine: nt, dim: De } = Wl[Se];
    return a.uniform1f(w("px"), Re), a.uniform4fv(w("rim"), Ve), a.uniform3fv(w("shadow"), et), a.uniform3fv(w("drops"), it), a.uniform1f(w("shine"), nt), a.uniform1f(w("dim"), De), !0;
  }
  function fe(Le, Ve, et) {
    Ve === ne && Le === we && et === Re || (ne = Ve, we = Le, Re = et, r.width = Math.round(Le * et), r.height = Math.round(Ve * et), r.style.width = Le + "px", r.style.height = Ve + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(M, r.width, r.height), xe = !0);
  }
  function Be({ rows: Le, items: Ve, width: et, look: it, top: nt, upward: De, vh: gt, whole: _t, between: Lt }) {
    if (b || et <= 0) return;
    const Q = window.devicePixelRatio || 1, le = Math.min(gt * hm, Math.ceil(_t), Math.floor(c / Q));
    if (r.hidden = le <= 0, r.hidden) return;
    fe(et, le, Q), ae() && (xe = !0);
    const Ce = mm(nt, gt, ne, _t, De), Pe = nt - ie < gt * (De ? 2 : 0.25) && ie > 0 || ie + ne - nt - gt < gt * (De ? 0.25 : 2) && ie + ne < _t;
    if (!xe && (!Pe || Ce === ie)) return;
    xe = !1, ie = Ce, r.style.transform = "translateY(" + ie + "px)";
    const rt = [], lt = Lt(ie, ie + ne);
    for (let G = lt ? lt[0] : 0; lt && G <= lt[1]; G++) {
      const { top: be, height: Oe } = Le[G];
      for (const { index: oe, x: ge, w: ye, dy: J } of Mr(Le[G], Ve, et, it)) {
        const ve = { x: ge, y: be + J, w: ye, h: Oe - J };
        rt.push({ index: oe, a: ve, b: ve, fade: 0 });
      }
    }
    const $e = at(rt, Ve, it, ie, ie);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, F), a.bufferData(a.ARRAY_BUFFER, $e.data, a.STREAM_DRAW), Ae($e);
  }
  function at(Le, Ve, et, it, nt) {
    const De = Re;
    Me.clear(), Ie.clear(), Ue = /* @__PURE__ */ new Set(), he = !1;
    const gt = [[], []];
    let _t = 0;
    const Lt = (Pe, rt, lt, $e, G, be, Oe) => {
      let oe = u.get(Pe.s);
      oe === void 0 && (Me.add(Pe.s), oe = u.get(rt.s), Pe = rt);
      let ge = oe === void 0 ? null : h[Math.floor(oe / xa)], ye = oe === void 0 ? -1 : oe % xa;
      const J = bl(Math.max($e.w, $e.h, G.w, G.h) * De);
      if (be <= 0 && (J || oe === void 0)) {
        const Ye = B.find(Pe.s);
        Ye && ({ texture: ge, layer: ye } = Ye), J && (Ye ? Ue : Ie).add(Pe.s);
      }
      const [ve, Ke] = ml(Pe, $e.w, $e.h), [Qe, tt] = $e === G ? [ve, Ke] : ml(Pe, G.w, G.h), Ne = gt[Oe ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let Fe = Ne.get(ge);
      Fe || Ne.set(ge, Fe = []), Fe.push(
        $e.x * De,
        ($e.y - it) * De,
        $e.w * De,
        $e.h * De,
        G.x * De,
        (G.y - nt) * De,
        G.w * De,
        G.h * De,
        ve,
        Ke,
        Qe,
        tt,
        ye,
        (be < 0 ? 3 : 5) * De,
        be,
        Oe,
        lt[0],
        lt[1],
        lt[2],
        Math.min($e.shown ?? $e.h, $e.h) * De,
        Math.min(G.shown ?? G.h, G.h) * De
      ), _t++;
    };
    for (const { index: Pe, a: rt, b: lt, fade: $e } of Le) {
      const G = Ve[Pe], be = u.has(G.s) ? [0, 0, 0] : e.colour(G);
      if (!be) {
        Me.add(G.s);
        continue;
      }
      const Oe = vs(et, G);
      if (Lt(G, G, be, rt, lt, Oe.length ? 0 : -1, $e), !Oe.length) continue;
      const oe = Fi(et, Oe.length, rt), ge = rt === lt ? oe : Fi(et, Oe.length, lt);
      Oe.forEach((ye, J) => Lt(ye, G, be, oe[J], ge[J], J + 1, $e));
    }
    for (const Pe of gt) Pe.reverse();
    const Q = new Float32Array(_t * Go);
    let le = 0;
    for (const Pe of gt.flat())
      for (const rt of Pe?.values() ?? [])
        Q.set(rt, le), le += rt.length;
    const Ce = gt.map(
      (Pe) => Pe.filter(Boolean).map(
        (rt) => [...rt].map(([lt, $e]) => ({ texture: lt, floats: $e.length }))
      )
    );
    return { data: Q, passes: Ce };
  }
  function Ae({ passes: Le }) {
    let Ve = 0;
    for (const et of Le)
      for (const it of et) {
        et.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, vm * Re), Ee(Ve, it.reduce((nt, { floats: De }) => nt + De, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, 0);
        for (const { texture: nt, floats: De } of it)
          a.bindTexture(i, nt), a.uniform1f(z, h.includes(nt) ? Dr : B.SIDE), Ee(Ve, De), Ve += De;
      }
  }
  function Ee(Le, Ve) {
    let et = Le * 4;
    Di.forEach((it, nt) => {
      a.vertexAttribPointer(nt, it, a.FLOAT, !1, Go * 4, et), et += it * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ve / Go);
  }
  const qe = a.createBuffer();
  let We = null;
  function Je(Le, Ve, et, { width: it, top: nt, vh: De }) {
    if (b) return;
    const gt = window.devicePixelRatio || 1;
    r.hidden = !1, fe(it, Math.max(ne, De), gt), (nt < ie || nt + De > ie + ne) && (ie = nt < ie ? nt : nt + De - ne, r.style.transform = "translateY(" + ie + "px)"), ae(), xe = !0, a.bindBuffer(a.ARRAY_BUFFER, qe), (We?.near !== Le.near || he) && (We = { near: Le.near, set: at(Le.near, Le.items, Le.look, ...Le.down) }, a.bufferData(a.ARRAY_BUFFER, We.set.data, a.STATIC_DRAW), B.pin(Ue)), a.uniform1f(y, (Ve[0] + nt - ie) * gt), a.uniform1f(E, (Ve[1] + nt - ie) * gt), a.uniform1f(P, et), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ie + ne - nt - De) * gt), r.width, Math.ceil(De * gt) + 1), Ae(We.set), a.disable(a.SCISSOR_TEST);
  }
  function ot() {
    We = null, B.pin(/* @__PURE__ */ new Set()), a.uniform1f(y, 0), a.uniform1f(P, 0), xe = !0;
  }
  function wt() {
    b = !0, clearTimeout(X), cancelAnimationFrame(W), H.length = 0, u.clear(), B.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    b || (wt(), e.lost());
  }), t.prepend(r), {
    paint: Be,
    glide: Je,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Le) => u.has(Le),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: B.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Le) => Ue.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => d.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, N ? ke() : $();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      xe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return he && (xe = !0), he;
    },
    destroy() {
      wt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Jr = 18, Ir = 5, mo = 24, wm = 3, ym = 40, xm = 380, ji = 50, km = 16, Tu = (t, e, r) => t + (e - t) * r;
function Vo(t, e, r, a, s = () => 0) {
  return Hl(t, e, r, a).map(({ rest: o, open: l }, i) => {
    const c = Tu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const Pa = ([t, e, r], a = 1) => `rgb(${t * 255} ${e * 255} ${r * 255} / ${a})`, Bi = /* @__PURE__ */ new Map();
function Sm(t, e) {
  const r = `${t} ${e}`;
  let a = Bi.get(r);
  if (a) return a;
  const { rim: s, ink: o, drops: l } = Wl[t];
  a = document.createElement("canvas"), a.width = Math.round((mo * 2 + 1) * e), a.height = Math.round(($t * 2 + Jr + 24) * e);
  const i = a.getContext("2d", { willReadFrequently: !0 });
  i.scale(e, e);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, mo * 2 + 1 - ($t - u) * 2, 200, Ir + u);
  };
  c(0), i.fillStyle = Pa(o);
  for (const [u, d, v] of [l.slice(3), l.slice(0, 3)])
    v && (i.shadowColor = Pa(o, v), i.shadowOffsetY = u * e, i.shadowBlur = d * 2 * e, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pa(s, s[3]), i.fill(), Bi.set(r, a), a;
}
function Mm(t, e, r) {
  const a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let l = [];
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  let d = 0;
  function v(y) {
    y && i.add(y), d ||= requestAnimationFrame((E) => {
      d = 0;
      for (const z of c) z.draw(E);
      const P = performance.now() + wm, L = [...i].map((z) => ({ one: z, near: e(z.el) }));
      L.sort((z, F) => Number(F.near) - Number(z.near));
      for (const { one: z, near: F } of L) {
        if (!F && performance.now() > P) break;
        i.delete(z), z.draw(E);
      }
      (i.size || c.size) && v();
    });
  }
  async function h(y, E, P = !1) {
    const L = new AbortController();
    let z = null, F = null;
    if (P) {
      if (F = new Image(), F.fetchPriority = "low", F.src = t(y), F.complete && F.naturalWidth) {
        g(y, F);
        return;
      }
      L.signal.addEventListener("abort", () => F.removeAttribute("src"));
    }
    s.set(y, { halt: L, decks: E });
    try {
      if (F)
        await F.decode(), z = F;
      else {
        const B = await fetch(t(y), { priority: "low", signal: L.signal });
        B.ok && (z = await createImageBitmap(await B.blob()));
      }
    } catch {
    }
    if (!L.signal.aborted) {
      s.delete(y), z ? g(y, z) : o.add(y), S();
      for (const B of E) B.came(y);
    }
  }
  function g(y, E) {
    o.delete(y), a.set(y, E), a.size > r && a.delete(a.keys().next().value);
  }
  function S() {
    for (; l.length && s.size < ym; ) {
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
    let L = null, z = !1, F = 0, B = 0, H = [], A = [];
    const N = { el: y, came: D, draw: X };
    function D(U) {
      P.delete(U), P.size || v(N);
    }
    function X(U, K = !1) {
      if (!L) return;
      const { frames: W, w: me, h: ce, look: de, tint: ie } = L;
      let ne = !1;
      A = W.map((fe, Be) => {
        const at = Math.min(1, Math.max(0, (U - B - ji - (Be + 1) * km) / xm));
        return ne ||= at < 1 && H[Be] !== F, Tu(H[Be] ?? 0, F, 1 - (1 - at) ** 3);
      }), ne ? c.add(N) : c.delete(N);
      const we = window.devicePixelRatio || 1, Re = Vo(de, W.length, me, ce, () => 1), xe = Math.ceil($t - Re[Re.length - 1].y), Me = Math.round((me + $t * 2) * we), Ie = Math.round((xe + Jr) * we);
      (y.width !== Me || y.height !== Ie) && (y.width = Me, y.height = Ie, y.style.width = me + $t * 2 + "px", y.style.height = xe + Jr + "px", y.style.top = -xe + "px", y.style.left = -$t + "px");
      const Ue = document.documentElement.dataset.theme === "light" ? "light" : "dark", he = z ? getComputedStyle(y).getPropertyValue("--accent") : "";
      E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, Me, Ie), E.setTransform(we, 0, 0, we, $t * we, xe * we);
      const Se = Vo(de, W.length, me, ce, (fe) => A[fe]);
      for (let fe = Se.length - 1; fe >= 0; fe--)
        $(Se[fe], W[fe], ie, fe + 1, Ue, we, he, K);
      if (K) return;
      const ae = E.createLinearGradient(0, Ir - 1, 0, Jr);
      ae.addColorStop(0, "rgb(0 0 0 / 0)"), ae.addColorStop(1, "rgb(0 0 0 / 1)"), E.globalCompositeOperation = "destination-out", E.fillStyle = ae, E.fillRect(-$t, Ir - 1, me + $t * 2, Jr), E.globalCompositeOperation = "source-over";
    }
    function $({ x: U, y: K, w: W, h: me }, ce, de, ie, ne, we, Re, xe) {
      const { shine: Me, dim: Ie, rim: Ue } = Wl[ne];
      if (xe) {
        const Ae = (Ee, qe) => {
          E.beginPath(), E.roundRect(U - Ee, K - Ee, W + Ee * 2, Jr - K + Ir * 2, Ir + Ee), E.fillStyle = qe, E.fill();
        };
        Ae(1, Pa(Ue, Ue[3])), Ae(0, Pa(de.map((Ee) => Ee * (1 - Ie * ie))));
        return;
      }
      const he = Sm(ne, we), Se = Math.min(mo, W / 2 + $t) * we, ae = Math.min(me, Jr - K), fe = (Ae, Ee, qe, We, Je) => E.drawImage(he, Ae, 0, Ee, Je * we, qe, K - $t, We, Je);
      fe(0, Se, U - $t, Se / we, $t + ae), fe(mo * we, we, U - $t + Se / we, W + $t * 2 - Se * 2 / we, $t + 1), fe(he.width - Se, Se, U + W + $t - Se / we, Se / we, $t + ae);
      const Be = (Ae = 0) => E.roundRect(U, K + Ae, W, ae + Ir, [Ir, Ir, 0, 0]);
      E.save(), E.beginPath(), Be(), E.fillStyle = Pa(de), E.fill(), E.clip();
      const at = a.get(ce.s);
      if (at) {
        const [Ae, Ee] = ml({ w: at.width, h: at.height }, W, me), [qe, We] = [at.width * Ae, at.height * Ee], [Je, ot] = [(at.width - qe) / 2, (at.height - We) / 2];
        E.drawImage(at, Je, ot, qe, We * ae / me, U, K, W, ae);
      }
      E.globalAlpha = Re ? 0.5 : Ie * ie, E.fillStyle = Re || "#000", E.fillRect(U, K, W, ae), Me && (E.beginPath(), Be(), Be(1), E.globalAlpha = Me, E.fillStyle = "#fff", E.fill("evenodd")), E.restore();
    }
    function ke() {
      for (const U of P) {
        const K = s.get(U);
        K && (K.decks.delete(N), !K.decks.size && (K.halt.abort(), s.delete(U)));
      }
      P.clear();
    }
    return {
      el: y,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `urgent` is
       * for one in the window. */
      show(U, K, W, me, ce, de = !1) {
        ke(), L = { frames: U, w: K, h: W, look: me, tint: ce ?? [0.12, 0.12, 0.14] }, y.hidden = !1, u.add(N), [F, B, H] = [0, 0, U.map(() => 0)];
        for (const { s: ie } of U)
          w(ie, N, de) || P.add(ie);
        X(performance.now(), P.size > 0);
      },
      /** The cover is another size. */
      resize(U, K) {
        L && (Object.assign(L, { w: U, h: K }), X(performance.now()));
      },
      hide() {
        L && (ke(), L = null, z = !1, y.hidden = !0, u.delete(N), i.delete(N), c.delete(N));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !L || F === Number(U) || ([H, F, B] = [A, Number(U), performance.now()], U || (B -= ji), c.add(N), v(N));
      },
      /** Selected, or not any more. */
      wash(U) {
        z !== U && (z = U, L && v(N));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!L) return /* @__PURE__ */ new Map();
        const U = Vo(L.look, L.frames.length, L.w, L.h, (K) => A[K]);
        return new Map(L.frames.map(({ id: K }, W) => [K, U[W]]));
      }
    };
  }
  return {
    create: M,
    /** Fetch the pictures of decks that are coming, the nearest first, and no longer those that
     * were coming the last time and are not now. */
    ahead(y) {
      const E = new Set(y.slice(0, r / 3));
      for (const [P, { halt: L, decks: z }] of s)
        z.size || E.has(P) || (L.abort(), s.delete(P));
      l = [...E], S();
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(y) {
      return new Promise((E) => {
        const P = new Set(y), L = {
          came(z) {
            P.delete(z), P.size || E();
          }
        };
        for (const z of y) w(z, L, !0) && P.delete(z);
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
const Em = 1.35, Tm = 1.55, Am = 1.1, Rm = 25, Pm = 15;
function zm({ size: t, speed: e }, r, a, s = !1) {
  const o = s ? Rm : Pm, l = a / 1e3, i = Math.log(t / r), c = (e + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (e - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function qi(t, e, r = null) {
  const a = e > t, s = (i, c) => a ? i / c : c / i, o = Yl.filter((i) => s(i, t) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, t) <= (r ? Tm : Em));
  return r ? l.find((i) => s(r(i), r(t)) >= Am) ?? l.at(-1) ?? null : l.filter((i) => s(e, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hi = (t, e, r) => Math.log(t / e) / Math.log(r / e);
function Cm(t, e) {
  if (!t) return 1;
  const r = Math.min(1, Math.max(0, (t < 0 ? 1 - e : e) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Om({ middle: t, y: e, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, e - t));
}
function Lm(t, e, r, a) {
  const s = (b, w) => {
    const M = b.rows[w];
    return Mr(M, b.items, b.width, b.look).map(({ index: y, x: E, w: P, dy: L }) => ({
      index: y,
      x: E,
      y: M.top + L,
      w: P,
      h: M.height - L,
      top: M.top
    }));
  }, o = wn(t.rows, ...r), l = wn(e.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: u, ofB: d } = Im(t.rows, e.rows, i, c, t.middle, r[1] - r[0]), v = [], h = ({ x: b, w }) => b + w <= 0 || b >= t.width, g = (b, [w, M]) => b.top + b.height >= w && b.top <= M;
  for (const [b, w] of u) {
    if (!g(t.rows[b], r) && !g(e.rows[w], a)) continue;
    const M = s(t, b), y = s(e, w), E = Math.max(M[0].index, y[0].index), P = Math.min(M[M.length - 1].index, y[y.length - 1].index), L = (z, F) => z[F - z[0].index];
    for (const z of M) {
      const { index: F } = z, B = F >= E && F <= P, H = F < E ? E : P, A = B ? L(y, F) : Yi(z, L(M, H), L(y, H));
      v.push({ index: F, a: z, b: A, only: B ? 0 : -1, fade: B || h(A) ? 0 : -1 });
    }
    for (const z of y) {
      const { index: F } = z;
      if (F >= E && F <= P) continue;
      const B = F < E ? E : P, H = Yi(z, L(y, B), L(M, B));
      v.push({ index: F, a: H, b: z, only: 1, fade: h(H) ? 0 : 1 });
    }
  }
  const S = (b, w, M, y, E) => {
    const [P, L] = bo(b.rows, i, c);
    for (let z = P; z <= L; z++) {
      if (y.has(z) || !g(b.rows[z], M)) continue;
      const F = Dm(b, w, y, z);
      for (const B of s(b, z)) {
        const H = F(B);
        v.push({ index: B.index, a: E < 0 ? B : H, b: E < 0 ? H : B, only: E, fade: E });
      }
    }
  };
  return S(t, e, r, u, -1), S(e, t, a, d, 1), v;
}
function bo(t, e, r) {
  const a = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(e), a(r - 1)];
}
function Nm(t, e, r) {
  let [a] = bo(t, e, r), s = 0;
  for (; t[a] && t[a].from < r; a++)
    s += (Math.min(r, t[a].to) - Math.max(e, t[a].from)) * Math.log(t[a].height);
  return Math.exp(s / (r - e));
}
function Im(t, e, r, a, s = 0, o = 1 / 0) {
  const [l, i] = bo(t, r, a), [c, u] = bo(e, r, a), d = [];
  for (let g = l, S = c; g <= i && S <= u; ) {
    const b = Math.min(t[g].to, e[S].to) - Math.max(t[g].from, e[S].from), w = Math.abs(t[g].top + t[g].height / 2 - s);
    b > 0 && d.push({ i: g, j: S, worth: b / (1 + 2 * w / o) }), t[g].to < e[S].to ? g++ : S++;
  }
  d.sort((g, S) => S.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: S } of d)
    v.has(g) || h.has(S) || (v.set(g, S), h.set(S, g));
  return { ofA: v, ofB: h };
}
function Yi(t, e, r) {
  const a = r.h / e.h, o = t.x > e.x ? r.x + r.w + (t.x - e.x - e.w) * a : r.x + (t.x - e.x) * a, l = r.top;
  return { x: o, y: l + (t.y - t.top) * a, w: t.w * a, h: t.h * a, top: l };
}
function Dm(t, e, r, a) {
  const s = e.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = a + h; t.rows[g] && Math.abs(g - a) < 12; g += h)
      if (r.has(g)) return { here: o(t.rows[g]), there: o(e.rows[r.get(g)]) };
    return null;
  }, i = o(t.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: e.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - i, top: h.top + v - i });
}
const Ui = 2500, Fm = 6e4, jm = 1500, Wi = 2, Bm = 200, Ki = 0.5, qm = 2, Hm = 2, Ym = 3e3, Um = 4, Gi = 1, Xo = 2, Vi = 4, Wm = 3e7, Us = 1.2, Ws = 110, Km = 40, Gm = 2200, Xi = 120, Vm = 450, Xm = 4, Zm = 80, Zi = 150, Jm = 900, Qm = 4, $m = 400, Ji = 4, Qi = 1, e0 = 200, Vt = /* @__PURE__ */ new WeakMap();
function t0(t) {
  return Vt.get(t).photo.getBoundingClientRect();
}
function n0(t) {
  const { cards: e, photo: r, deck: a } = Vt.get(t), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of e)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function r0(t, e, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const v = Mm(
    bi,
    (_) => J.has(Number(_.parentElement?.dataset.index)),
    dn ? 1200 : 400
  );
  let h = 0, g = r.look ?? "plain", S = g, b = r.order ?? null, w = r.beside ?? !1, M = r.tall ?? qa, y = Ra(M), E = 0, P = null, L = null, z = null, F = null, B = !1, H = !1, A = 0, N = 0, D = 0, X = r.onState || (() => {
  }), $ = !0, ke = 0, U = !1, K = !1, W = null, me = !1;
  function ce(_) {
    if (A <= 0) return;
    const T = s.length, O = ze ? ze.began : y;
    if (h = $s(s, a, h, A, _, g, b, w, O), s.length > T) {
      const I = s[s.length - 1];
      E = I.top + I.height + tn;
      for (const Z of s.slice(T)) o.push(...Ho(Z, a, A, g));
    }
    ie();
  }
  function de() {
    if (L === null || B || A <= 0 || h >= L) return 0;
    const _ = s.length ? h / s.length : Math.max(1, A / y), T = s.length ? E / s.length : y + tn, O = Math.round((L - h) / _ * T);
    return Math.max(0, Math.min(O, Wm - E));
  }
  function ie() {
    t.style.height = E + de() + "px", e.style.top = Math.max(0, E - 1) + "px";
  }
  function ne() {
    return window.scrollY - t.offsetTop;
  }
  function we(_) {
    for (const Z of [c, i])
      for (let m = Z.length - 1; m >= 0; m--)
        if (Z[m].classList.contains("stacked") === _) return Z.splice(m, 1)[0];
    const T = document.createElement("div");
    T.className = _ ? "tile stacked" : "tile", T.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const I = document.createElement("img");
    return I.decoding = "async", I.draggable = !1, I.addEventListener("load", () => {
      Vt.get(T).thumbed = !0, We(T);
    }), I.addEventListener("error", () => T.classList.add("missing")), O.appendChild(I), T.appendChild(O), Vt.set(T, { img: I, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(T), T;
  }
  function Re(_, T, O = !1) {
    const I = Vt.get(T);
    for (const Z of [I.img, ...I.cards.map((m) => m.firstChild)])
      Z.complete || Z.removeAttribute("src");
    if (qe(I), I.deck?.hide(), I.asked = I.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), I.photo.style.backgroundImage = "", l.delete(_), ye.delete(_), I.kept = O && !T.contains(document.activeElement), I.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function xe(_) {
    const T = Vt.get(_);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((I) => I.firstChild.complete) && _.classList.add("dealt");
  }
  function Me(_, T) {
    const O = Vt.get(_);
    for (!d && !O.deck && (O.deck = v.create(), _.insertBefore(O.deck.el, O.photo)); d && O.cards.length < T; ) {
      const I = document.createElement("div");
      I.className = "print", I.hidden = !0;
      const Z = document.createElement("img");
      Z.decoding = "async", Z.draggable = !1, Z.fetchPriority = "low", Z.addEventListener("load", () => {
        I.classList.add("in"), xe(_);
      }), Z.addEventListener("error", () => xe(_)), I.appendChild(Z), _.insertBefore(I, _.firstChild), I.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(I);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Ie(_, T, O, I, Z, m) {
    const C = Vt.get(_);
    O.length && Me(_, O.length), _.classList.remove("dealt"), C.frames = d ? O : [], C.w = I, C.h = Z, !d && O.length && C.deck.show(O, I, Z, g, le(T), m);
    for (const V of C.cards)
      V.hidden || (V.hidden = !0, V.className = "print");
    C.tally && (C.tally.firstChild.data = String(T.n));
  }
  function Ue(_, T) {
    const O = Hl(g, _.frames.length, _.w, _.h);
    _.frames.forEach((I, Z) => {
      const m = _.cards[Z];
      m.dataset.id = String(I.id), m.className = T ? "print" : "print prompt", m.style.setProperty("--rest", Le(O[Z].rest)), m.style.setProperty("--open", Le(O[Z].open)), m.hidden = !1, m.firstChild.src = bi(I.s);
    });
  }
  const he = /* @__PURE__ */ new Set(), Se = /* @__PURE__ */ new Map();
  let ae = 0;
  const fe = (_, T) => r.sharp && !he.has(_.s) && pg(_, T.w, T.h, devicePixelRatio);
  function Be(_ = ne(), T = window.innerHeight) {
    if (!r.sharp || !$ || ze || d && De >= Us) return;
    const O = d ? 0 : Math.min(T, De * Zi) * (U ? -1 : 1), I = [];
    for (const [Z, m] of l) {
      const C = Vt.get(m), V = a[Z];
      if (!C.edge && !fe(V, C)) continue;
      const _e = C.y + C.h / 2 - _ - T / 2, Te = Math.abs(_e - O) - C.h / 2, st = Math.max(C.w, C.h) * devicePixelRatio;
      C.edge && Te > T * 2 ? (qe(C), We(m)) : $r(st) > C.edge && Te < T && I.push({ el: m, item: V, away: Te, long: st });
    }
    I.sort((Z, m) => Z.away - m.away);
    for (const { el: Z, item: m, long: C } of I.slice(0, Xm - ae)) at(Z, m.s, C);
  }
  async function at(_, T, O) {
    const I = Vt.get(_), Z = new Image();
    Ee(I), I.coming = Z;
    const m = new Promise((C, V) => I.halt = V);
    I.edge = $r(O), Z.alt = "", Z.draggable = !1, Z.src = ho(T, O), ae++;
    try {
      const C = Z.decode().catch((V) => {
        if (I.coming !== Z || dn || I.edge === $r(1 / 0)) throw V;
        return I.edge = $r(1 / 0), Z.src = ho(T), Z.decode();
      });
      await Promise.race([C, m]), I.coming === Z && Ae(I, T, Z);
    } catch {
      I.coming === Z && (I.coming = null, I.sharp || (I.edge = 0, he.add(T)));
    }
    We(_), ae--, Be(gt.top, gt.vh);
  }
  function Ae(_, T, O) {
    _.sharp?.remove(), _.sharp = O, _.coming = null, _.img.after(O), Se.delete(T), Se.set(T, { img: O, edge: _.edge }), Se.size > Zm && Se.delete(Se.keys().next().value);
  }
  function Ee(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function qe(_) {
    _.sharp?.remove(), Ee(_), _.sharp = null, _.edge = 0;
  }
  function We(_) {
    const T = Vt.get(_), O = a[Number(_.dataset.index)];
    if (!O || !T.thumbed) return;
    const I = !T.sharp && _.classList.contains("backed") && d?.clear(O.s) && fe(O, T);
    _.classList.toggle("loaded", !I);
  }
  let Je = null, ot = 0;
  function wt(_, T) {
    if (!d) return;
    const O = De === 0;
    if (clearTimeout(ot), O || (ot = setTimeout(() => {
      !$ || ze || (De = 0, wt(ne(), window.innerHeight));
    }, Ws)), Je && Je.tall === y && Je.still === O && Je.count === s.length && Math.abs(Je.top - _) < T / 4) return;
    Je = { top: _, tall: y, still: O, count: s.length };
    const Z = U ? -1 : 1, m = _ + T / 2 + De * Zi * Z, [C, V] = U ? [Ji, Qi] : [Qi, Ji], _e = wn(s, m - T * (0.5 + C), m + T * (0.5 + V));
    if (!_e) return d.want([]);
    const Te = [];
    for (let ut = _e[0]; ut <= _e[1]; ut++) {
      const xt = s[ut], dt = (xt.top + xt.height / 2 - m) * Z;
      Te.push({ row: xt, away: dt < 0 ? -dt * 2 : dt });
    }
    Te.sort((ut, xt) => ut.away - xt.away);
    const st = [];
    for (const { row: ut } of Te)
      for (const { index: xt, w: dt } of Mr(ut, a, A, g))
        (bl(Math.max(dt, ut.height) * devicePixelRatio) || O && st.length < e0) && st.push(a[xt].s);
    d.want(st);
  }
  const Le = ({ y: _, s: T }) => `translateY(${_.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ve = 0;
  function et(_ = ne()) {
    if (clearTimeout(Ve), Ve = 0, g === "plain" || !$ || !d) return;
    const T = window.innerHeight, O = _ - T / 2, I = wn(s, O, O + T * 2);
    if (I)
      for (let Z = s[I[0]].from; Z < s[I[1]].to; Z++) {
        const m = Vt.get(l.get(Z));
        if (!m || m.asked || (m.asked = !0, !m.frames.length)) continue;
        const C = l.get(Z).classList.contains("backed");
        Ue(m, De === 0 && !m.kept && !C && J.has(Z));
      }
  }
  let it = 0, nt = 0, De = 0, gt = { top: 0, vh: window.innerHeight };
  function _t({ top: _, vh: T }) {
    De < Us ? (et(_), Be(_, T)) : (d || Be(_, T), clearTimeout(Ve), Ve = setTimeout(() => {
      De = 0, et(), Be();
    }, Ws));
  }
  function Lt(_, T, O, I, Z, m) {
    let C = l.get(_);
    const V = a[_];
    if (ye.delete(_)) {
      const _e = Vt.get(C);
      _e.w = I, _e.h = Z, _e.deck?.resize(I, Z), C.classList.contains("loaded") || u.push(_);
    }
    if (!C) {
      const _e = vs(g, V);
      C = we(_e.length > 0), C.dataset.index = String(_);
      const Te = Vt.get(C).img;
      Ie(C, V, _e, I, Z, m), Te.fetchPriority = m ? "high" : "low", C.classList.remove("loaded", "missing"), Te.src = Ma(V.s), Te.complete && Te.naturalWidth && (Vt.get(C).thumbed = !0, C.classList.add("loaded"));
      const st = d?.has(V.s) ?? !1;
      C.classList.toggle("backed", st);
      const ut = fe(V, Vt.get(C)) ? Se.get(V.s) : null;
      ut && !ut.img.isConnected && ut.edge >= $r(Math.max(I, Z) * devicePixelRatio) && (Vt.get(C).edge = ut.edge, Ae(Vt.get(C), V.s, ut.img)), st || u.push(_), r.fill && r.fill(C, V), Q(C), C.isConnected || t.appendChild(C), l.set(_, C);
    }
    Vt.get(C).y = O, C.style.width = I + "px", C.style.height = Z + "px", C.style.transform = "translate(" + T + "px," + O + "px)";
  }
  function Q(_) {
    Vt.get(_).deck?.wash(_.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function le(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function Ce(_, T) {
    T.th && (T.url === void 0 && (T.url = r.thumbHash(T.th)), T.url && (Vt.get(_).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Pe() {
    D = 0;
    const _ = performance.now() + Um, T = [];
    for (const I of u) {
      const Z = l.get(I);
      Z && !Z.classList.contains("loaded") && T.push(I);
    }
    T.sort((I, Z) => Number(J.has(Z)) - Number(J.has(I)));
    let O = 0;
    for (; O < T.length && performance.now() < _; ) {
      const I = T[O++];
      Ce(l.get(I), a[I]);
    }
    u.length = 0;
    for (const I of T.slice(O)) u.push(I);
    u.length && (D = requestAnimationFrame(Pe));
  }
  const rt = /* @__PURE__ */ new Map(), lt = [];
  let $e = "";
  function G(_, T) {
    const O = o.length ? wn(o, _ - T, _ + T * 2) : null, I = O ? O.join() : "";
    if (I !== $e) {
      $e = I;
      for (const [Z, m] of rt)
        O && Z >= O[0] && Z <= O[1] || (rt.delete(Z), m.remove(), lt.push(m));
      for (let Z = O?.[0] ?? 0; O && Z <= O[1]; Z++) {
        if (rt.has(Z)) continue;
        const m = o[Z], C = lt.pop() ?? r.makeHead();
        C.dataset.head = String(Z), be(C, m), t.appendChild(C), rt.set(Z, C);
      }
    }
  }
  function be(_, T) {
    _.style.width = T.w + "px", _.style.height = T.height + "px", _.style.transform = "translate(" + T.x + "px," + T.top + "px)", r.fillHead(_, T, oe(T.at));
  }
  function Oe() {
    for (const _ of rt.values())
      _.remove(), lt.push(_);
    rt.clear(), o.length = 0, $e = "";
  }
  function oe(_) {
    const T = xr(a, _, b);
    let O = _ + 1;
    for (; O < a.length && xr(a, O, b) === T; ) O++;
    return a.slice(_, O);
  }
  let ge = 0;
  const ye = /* @__PURE__ */ new Set(), J = /* @__PURE__ */ new Set();
  let ve = 0, Ke = 0;
  function Qe(_, T, O) {
    cancelAnimationFrame(ve), ve = 0;
    const I = O ? 1 / 0 : performance.now() + Hm, Z = s[_[0]].from, m = s[_[1]].to, C = [];
    for (const bt of l.keys()) (bt < Z || bt >= m) && C.push(bt);
    const V = [];
    for (let bt = _[0]; bt <= _[1]; bt++) V.push(bt);
    const _e = window.innerHeight, Te = (bt) => bt.top < T + _e && bt.top + bt.height > T, st = (bt) => Te(bt) ? 0 : bt.top < T === U ? 1 : 2;
    V.sort((bt, Ft) => st(s[bt]) - st(s[Ft]) || (U ? Ft - bt : bt - Ft)), J.clear();
    for (const bt of V) {
      if (!Te(s[bt])) break;
      for (let Ft = s[bt].from; Ft < s[bt].to; Ft++) J.add(Ft);
    }
    let ut = !1, xt = 0;
    const dt = !ct(T, _e);
    for (const bt of V) {
      const Ft = s[bt];
      if (!(!ye.size && l.has(Ft.from) && l.has(Ft.to - 1))) {
        if (!(dt && Te(Ft)) && I < 1 / 0 && (ut = xt++ >= qm || performance.now() > I))
          break;
        for (let gn = Ft.from; gn < Ft.to && C.length; gn++) {
          const Yt = C.pop();
          Re(Yt, l.get(Yt), !0);
        }
        tt(Ft, Te(Ft));
      }
    }
    for (const bt of c) bt.remove();
    for (i.push(...c.splice(0)); C.length && !(ut ||= performance.now() > I); ) {
      const bt = C.pop();
      Re(bt, l.get(bt));
    }
    ut && (ve = requestAnimationFrame(() => Ne())), u.length && !D && (D = requestAnimationFrame(Pe));
  }
  function tt(_, T) {
    for (const O of Mr(_, a, A, g))
      Lt(O.index, O.x, _.top + O.dy, O.w, _.height - O.dy, T);
  }
  function Ne(_ = !1) {
    if (!$ || ze) return;
    const T = window.innerHeight, O = window.scrollY, I = O - t.offsetTop, Z = performance.now();
    if (gt = { top: I, vh: T }, O !== it) {
      U = O > 0 && O < it;
      const Te = Math.max(1, Z - nt);
      De += (Math.abs(O - it) / Te - De) * (1 - Math.exp(-Te / Km)), it = ke = O, nt = Z;
    } else Z - nt >= Ws && (De = 0);
    d?.paint({
      rows: s,
      items: a,
      width: A,
      look: g,
      top: I,
      upward: U,
      vh: T,
      whole: E,
      between: (Te, st) => wn(s, Te, st)
    }), wt(I, T), G(I, T);
    const m = ct(I, T), C = m ? Ki : U ? Xo : Gi, V = m ? Ki : U ? Gi : Xo, _e = wn(s, I - T * C, I + T * (1 + V));
    if (_e) {
      if (O !== ge && (ge = O, qt = U ? Math.max(0, s[_e[0]].from - Bm) : s[_e[0]].from), clearTimeout(Ke), !_ && De >= Us && m) {
        clearTimeout(Ve), Ke = setTimeout(Ne, Ws);
        return;
      }
      Qe(_e, I, _), Ge(_e, T), _t(gt);
    }
  }
  const Fe = /* @__PURE__ */ new Map();
  let Ye = -1;
  function Ge(_, T) {
    if (d || !r.readAhead || De < Us) return;
    const O = U ? -1 : 1, I = Math.min(De * Jm, T * Qm), Z = s[U ? _[0] : _[1]];
    for (let V = (U ? _[0] : _[1]) + O; s[V] && !(Math.abs(s[V].top - Z.top) > I); V += O)
      for (let _e = s[V].from; _e < s[V].to; _e++) {
        const { s: Te } = a[_e];
        if (Fe.has(Te)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Ma(Te), Fe.set(Te, st);
      }
    for (const [V, _e] of Fe) {
      if (Fe.size <= $m) break;
      _e.complete || _e.removeAttribute("src"), Fe.delete(V);
    }
    const m = U ? _[0] : _[1];
    if (g === "plain" || m === Ye) return;
    Ye = m;
    const C = [];
    for (let V = U ? _[1] : _[0]; s[V] && !((s[V].top - Z.top) * O > I); V += O)
      for (let _e = s[V].from; _e < s[V].to; _e++)
        l.has(_e) || C.push(...vs(g, a[_e]).map(({ s: Te }) => Te));
    v.ahead(C);
  }
  function ct(_, T) {
    const O = d && wn(s, _, _ + T);
    if (!O) return !1;
    const I = s[O[0]].from, Z = s[O[1]].to;
    let m = 0;
    for (let C = I; C < Z; C++) d.has(a[C].s) || m++;
    return m <= (Z - I) * 0.1;
  }
  function ht(_ = ne()) {
    return A <= 0 || !$ ? !1 : E - (_ + window.innerHeight) < Ui;
  }
  function vt() {
    return r.readAhead && $ && A > 0 && !B && a.length < Fm;
  }
  function ft() {
    vt() ? kt(!0) : d ? d.load() : It();
  }
  function It() {
    for (let _ = 0; _ < Wi; _++) bn();
  }
  let jt = Promise.resolve();
  function kt(_ = !1) {
    return H || B || me || (H = !0, jt = Gt(_)), jt;
  }
  function Wt(_) {
    typeof _.stacks == "number" ? (L = _.stacks, z = typeof _.total == "number" ? _.total : null, F = _.stacked ?? null) : typeof _.total == "number" && (L = _.total);
  }
  function pe(_, T) {
    for (const O of _.photos) a.push(O);
    P = _.next, B = P === null, Wt(_), ce(B), d?.spoil(), Ne(), d?.load(), X({ loading: !T, count: a.length, exhausted: B, total: L, tiles: z, stacked: F });
  }
  async function je() {
    const _ = N, T = W;
    let O = !1;
    X({ loading: !0, exhausted: !1 });
    try {
      const I = await r.fetchPage(null);
      if (_ !== N) return;
      const Z = [];
      $s(Z, I.photos, 0, A, I.next === null, g, T.order, T.beside, y);
      const m = Z.findIndex((V) => V.top > window.innerHeight - t.offsetTop), C = I.photos.slice(0, Z[m < 0 ? Z.length - 1 : m]?.to ?? 0);
      if (await Ze(C, T.pictures), _ !== N) return;
      yt(T.order, T.beside), pe(I, !1);
    } catch (I) {
      if (O = !0, _ !== N) return;
      yt(T.order, T.beside), X({ error: String(I) });
    } finally {
      _ === N && (H = !1, X({ loading: !1, count: a.length, exhausted: B, total: L, tiles: z, stacked: F }), !O && !B && ht() ? kt() : O || ft());
    }
  }
  function Ze(_, T) {
    const O = _.filter(({ s: I }) => !d?.has(I)).map(({ s: I }) => {
      const Z = new Image();
      return T.push(Z), Z.fetchPriority = "high", Z.src = Ma(I), Z.decode().catch(() => {
      });
    });
    return d || O.push(v.ready(_.flatMap((I) => vs(g, I).map(({ s: Z }) => Z)))), Promise.race([Promise.all(O), new Promise((I) => setTimeout(I, jm))]);
  }
  function yt(_, T) {
    W = null, zr(), b = _, w = T;
    for (const [O, I] of Array.from(l)) Re(O, I);
    v.ahead([]), Ye = -1, a.length = 0, s.length = 0, Oe(), u.length = 0, h = 0, E = 0, _n = xn = null, P = null, L = null, z = null, F = null, B = !1, t.style.height = "0px", d?.spoil(), ke = 0, $ && window.scrollTo(0, 0);
  }
  async function Gt(_) {
    const T = N;
    let O = !1;
    X({ loading: !_, count: a.length, exhausted: B, total: L, tiles: z, stacked: F });
    try {
      do {
        const I = await r.fetchPage(P);
        if (T !== N) return;
        pe(I, _);
      } while (!B && ht());
    } catch (I) {
      O = !0, T === N && X({ error: String(I) });
    } finally {
      T === N && (H = !1, X({ loading: !1, count: a.length, exhausted: B, total: L, tiles: z, stacked: F }), O || ft());
    }
  }
  const Kt = /* @__PURE__ */ new Set();
  let Bt = 0, qt = 0;
  function mn(_) {
    for (let T = 0; T < a.length; T++) {
      qt >= a.length && (qt = 0);
      const O = _(a[qt]);
      if (O) return O;
      qt++;
    }
    return null;
  }
  const fr = () => mn(({ s: _ }) => Kt.has(_) || d?.has(_) ? null : _);
  function nr(_) {
    const T = /* @__PURE__ */ new Set(), O = ({ s: m }) => !T.has(m) && !d.asked(m), I = (m) => O(m) ? m.s : null, Z = (m) => vs(g, m).find(O)?.s;
    for (const m of [I, Z])
      for (let C; T.size < _ && (C = mn(m)); ) T.add(C);
    return [...T];
  }
  async function bn() {
    if (!r.readAhead || r.sparing || Bt >= Wi) return;
    Bt++;
    let _ = 0;
    for (let T; $ && !H && _ < 3 && (T = fr()) !== null; ) {
      Kt.add(T);
      try {
        await (await fetch(Ma(T), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Kt.delete(T), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    Bt--;
  }
  let an = 0;
  function Kn() {
    $ && (ke = window.scrollY, !an && (an = requestAnimationFrame(() => {
      an = 0;
      const _ = ne();
      Ne(), Ht && pa(), ht(_) && kt();
    })));
  }
  let _n = null;
  function hr() {
    const _ = wn(s, ne(), ne() + window.innerHeight), T = [];
    if (_)
      for (const O of s.slice(_[0], _[1] + 1))
        for (let I = O.from; I < O.to; I++)
          T.push({ id: a[I].id, at: I, offset: O.top - ne() });
    return T;
  }
  function Ur() {
    if (_n?.y === window.scrollY) return [_n.anchor];
    const _ = hr(), T = _.filter((O) => O.offset >= t.offsetTop);
    return T.length ? T : _;
  }
  function Pr(_, T = null) {
    zr(), xn = Je = null;
    const O = T ?? hr(), I = !d && !_ && g === S;
    S = g;
    for (const [V, _e] of Array.from(l))
      I && !_e.classList.contains("backed") ? ye.add(V) : Re(V, _e);
    s.length = 0, Oe(), u.length = 0, h = 0, E = 0, d?.spoil();
    const Z = O.find((V) => V.offset >= t.offsetTop) ?? O[0];
    let m = _n && _n.y === window.scrollY ? _n.anchor : Z;
    if (_) {
      _();
      const V = new Map(a.flatMap((Te, st) => (Te.m ?? [Te]).map((ut) => [ut.id, st]))), _e = O.filter((Te) => V.has(Te.id)).map((Te) => ({ ...Te, at: V.get(Te.id), by: Math.abs(V.get(Te.id) - Te.at) }));
      m = _e.reduce((Te, st) => st.by < Te.by ? st : Te, _e[0]);
    }
    ce(B);
    const C = m && s.find((V) => V.to > m.at);
    C && window.scrollY > 0 ? (window.scrollTo(0, C.top + t.offsetTop - m.offset), _n = { anchor: m, y: window.scrollY }) : _n = null, Ne(!0);
    for (const V of ye) Re(V, l.get(V));
    r.laid?.(), ht() && kt();
  }
  let ze = null, xn = null;
  const Gn = () => $ && d !== null && ct(ne(), window.innerHeight);
  function Ha(_, T) {
    const O = _.rows.find((I) => I.to > T.at) ?? _.rows[_.rows.length - 1];
    return _.middle = T.at < 0 ? 0 : O.top + O.height / 2, _;
  }
  function Ya(_) {
    const T = -da(_), O = wn(_.rows, T, T + window.innerHeight) ?? [0, 0], { from: I } = _.rows[O[0]], { to: Z } = _.rows[O[1]];
    return (m) => Nm(Wr(m).rows, I, Z);
  }
  function Wr(_) {
    let T = ze.views.get(_);
    if (T) return T;
    T = _ === ze.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= $s(T.rows, a, 0, A, B, g, b, w, _);
    const O = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: _, items: a, width: A, look: g, whole: O.top + O.height + tn }), ze.views.set(_, Ha(T, ze.anchor)), T;
  }
  function Rs() {
    const _ = window.scrollY;
    if (!ze && xn?.y === _) return xn.anchor;
    if (_ <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [O] = wn(s, ne() + T, ne() + T), I = (m) => Math.abs(m.x + m.w / 2 - A / 2), { index: Z } = Mr(s[O], a, A, g).reduce((m, C) => I(C) < I(m) ? C : m);
    return { at: Z, y: s[O].top + s[O].height / 2 - ne() };
  }
  function Ps(_) {
    const T = performance.now();
    if (!ze) {
      const O = Rs(), I = t.offsetTop;
      ze = {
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
        foot: document.documentElement.scrollHeight - I - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(zs)
      }, ze.a = Wr(y), clearTimeout(Ke), clearTimeout(Ve), cancelAnimationFrame(ve);
    }
    ze.dragged = T - ze.since < Xi, ze.since = T, M = _, y = Ra(_);
  }
  const da = (_) => Om({
    middle: _.middle,
    y: ze.anchor.y,
    whole: _.whole,
    head: ze.head,
    foot: B ? ze.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Ao(_) {
    const T = ze.dragged && _ - ze.since < Xi;
    let O = T ? M : y;
    if (ze.b && !T) {
      const { a: { size: I }, b: { size: Z } } = ze;
      if (O > Math.min(I, Z) && O < Math.max(I, Z)) {
        const m = Ya(ze.a);
        O = Hi(m(y), m(I), m(Z)) < 0.5 ? I : Z;
      }
    }
    for (Object.assign(ze, zm(ze, O, Math.min(40, _ - ze.then), T), { then: _ }); ; ) {
      if (!ze.b) {
        const { size: Z, a: m } = ze;
        if (Z === m.size) return 0;
        const C = Z > m.size ? Math.max(Z, O) : Math.min(Z, O), V = qi(m.size, C, T ? Ya(m) : null);
        if (V === null) return 0;
        ze.b = Wr(V);
      }
      const I = Hi(ze.size, ze.a.size, ze.b.size);
      if (I > 0 && I < 1) return I;
      I >= 1 && (ze.a = ze.b), ze.b = null;
    }
  }
  function zs() {
    const _ = performance.now(), T = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - ze.y) > T) {
      ze.anchor = Rs();
      for (const st of ze.views.values()) Ha(st, ze.anchor);
      ze.near = ze.ahead = null;
    } else O !== ze.y && (ze.anchor = { ...ze.anchor, y: ze.anchor.y - (O - ze.y) });
    ze.y = O;
    const I = Ao(_), { a: Z } = ze, m = ze.b ?? Z, C = [Z, m].map(da), V = (st) => st?.a === Z && st.b === m && st.spans.every(([ut, xt], dt) => -C[dt] >= ut && T - C[dt] <= xt);
    V(ze.near) ? ze.b && ha(T) : (ze.near = V(ze.ahead) ? ze.ahead : fa(Z, m, T), ze.ahead = null, Ua(ze.near, T), va());
    const { near: _e } = ze, Te = O - ze.head;
    t.classList.add("zooming"), d.glide(_e, C.map((st, ut) => st + _e.down[ut]), I, { width: A, top: Te, vh: T }), Ka(C, I, Te), !ze.b && ze.size === y && _ - ze.since > Vm ? ga() : ze.frame = requestAnimationFrame(zs);
  }
  function fa(_, T, O) {
    const I = O * 0.4, Z = [_, T].map(da).map((V) => [-V - I, O - V + I]), m = Lm(_, T, Z[0], Z[1]), C = Wa(T, 1, m);
    return _ !== T && C.push(...Wa(_, 0, m)), { a: _, b: T, near: m, items: a, look: g, down: Z.map(([V]) => V), spans: Z, signs: C };
  }
  function Ua(_, T) {
    const [{ down: O }, I] = [_, T / 2 + T * 0.4], Z = [];
    for (const { index: m, a: C, b: V } of _.near)
      bl(Math.max(C.w, C.h, V.w, V.h) * devicePixelRatio) && Z.push({ s: a[m].s, away: Math.abs(V.y + V.h / 2 - O[1] - I) });
    Je = null, d.want(Z.sort((m, C) => m.away - C.away).map(({ s: m }) => m));
  }
  function ha(_) {
    if (ze.ahead) return;
    const { a: T, b: O } = ze, I = O.size > T.size ? 1 / 0 : 0;
    let Z = !1;
    const m = Ya(O), C = qi(O.size, I, (V) => ze.views.has(V) ? m(V) : Z ? I : (Z = !0, m(V)));
    C !== null && !Z && (ze.ahead = fa(O, Wr(C), _));
  }
  function va() {
    for (const { el: _ } of ze.signs) _.remove();
    ze.signs = ze.near.signs, t.append(...ze.signs.map(({ el: _ }) => _));
  }
  function Wa(_, T, O) {
    const I = /* @__PURE__ */ new Map();
    for (const _e of O)
      (T ? _e.only >= 0 : _e.only < 0) && I.set(_e.index, _e);
    const Z = [];
    if (!I.size) return Z;
    const m = Math.max(...I.keys()), C = Math.min(...I.keys()), V = _.rows.filter((_e) => _e.to > C && _e.from <= m);
    for (const _e of V.flatMap((Te) => Ho(Te, a, A, g))) {
      const Te = I.get(_e.at);
      if (!Te) continue;
      const st = r.makeHead();
      st.classList.add("adrift"), be(st, _e);
      const ut = T ? Te.b : Te.a;
      Z.push({ el: st, box: Te, right: _e.x - ut.x, down: _e.top - ut.top });
    }
    return Z;
  }
  function Ka(_, T, O) {
    for (const { el: I, box: Z, right: m, down: C } of ze.signs) {
      const V = Z.a.top + _[0], _e = Z.a.x + (Z.b.x - Z.a.x) * T + m, Te = V + (Z.b.top + _[1] - V) * T + C + O;
      I.style.transform = "translate(" + _e.toFixed(2) + "px," + Te.toFixed(2) + "px)", Z.only && (I.style.opacity = Cm(Z.only, T).toFixed(3));
    }
  }
  function zr() {
    if (ze) {
      cancelAnimationFrame(ze.frame);
      for (const { el: _ } of ze.signs) _.remove();
      ze = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function ga() {
    const { a: _, anchor: T } = ze, O = Math.round(ze.head - da(_));
    if (zr(), _.rows !== s) {
      for (const [I, Z] of Array.from(l)) Re(I, Z);
      Oe(), u.length = 0, s.length = 0;
      for (const I of _.rows) {
        s.push(I);
        for (const Z of Ho(I, a, A, g)) o.push(Z);
      }
      h = _.packed, E = _.whole, ce(B);
    }
    if (_n = null, !$) {
      ke = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), it = ke = window.scrollY, nt = performance.now(), De = 0, xn = { anchor: T, y: window.scrollY }, Ne(), r.laid?.(), ht() && kt();
  }
  function Kr() {
    ze && (ze.a = Wr(y), ga());
  }
  async function Ro() {
    const _ = ++N;
    H = !0, X({ loading: !0 });
    const T = () => {
      if (!r.readAhead) return a.length;
      const V = wn(s, ne(), ne() + window.innerHeight * (1 + Xo));
      return V ? s[V[1]].to : 0;
    }, O = [], I = /* @__PURE__ */ new Map(), Z = () => {
      if (!me || window.scrollY <= 0) return O.length >= T();
      const V = Ur(), _e = V.filter((Te) => I.has(Te.id)).map((Te) => I.get(Te.id));
      return _e.length * 2 > V.length && O.length >= Math.max(..._e) + 2 * hr().length;
    };
    let m = null, C = !1;
    try {
      do {
        const _e = await r.fetchPage(m);
        if (_ !== N) return;
        for (const Te of _e.photos) {
          if (me) for (const st of Te.m ?? [Te]) I.set(st.id, O.length);
          O.push(Te);
        }
        m = _e.next, Wt(_e);
      } while (m !== null && !Z());
      const V = me ? Ur() : null;
      me = !1, H = !1, P = m, B = m === null, Pr(() => {
        a.length = 0;
        for (const _e of O) a.push(_e);
      }, V);
    } catch (V) {
      C = !0, _ === N && X({ error: String(V) });
    } finally {
      _ === N && (C && (H = !1), X({ loading: !1, count: a.length, exhausted: B, total: L, tiles: z, stacked: F }), C || ft());
    }
  }
  function Cs() {
    if (!$) return;
    const _ = t.clientWidth;
    _ === A || _ <= 0 || (A = _, Pr());
  }
  let Ga = !1, Ht = null, Cr = 0, zn = null, Gr = !1;
  function Va(_, T) {
    const O = t.getBoundingClientRect();
    return { x: _ - O.left, y: T - O.top };
  }
  function Xa(_) {
    zn || (zn = document.createElement("div"), zn.className = "marquee", t.appendChild(zn)), zn.hidden = !1, zn.style.width = _.right - _.left + "px", zn.style.height = _.bottom - _.top + "px", zn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function pa() {
    if (!Ht) return;
    const { x: _, y: T } = Va(Ht.cx, Ht.cy);
    if (!Ht.live) {
      if (Math.abs(_ - Ht.ax) < Vi && Math.abs(T - Ht.ay) < Vi) return;
      Ht.live = !0, r.sweepStart(Ht.index === null ? null : a[Ht.index], Ht.index);
    }
    const O = {
      left: Math.min(Ht.ax, _),
      right: Math.max(Ht.ax, _),
      top: Math.min(Ht.ay, T),
      bottom: Math.max(Ht.ay, T)
    };
    Xa(O), r.sweepMove(Yo(s, a, A, O, g).map((I) => a[I]));
  }
  function Za(_) {
    if (Kr(), Gr = !1, !Ga || _.button !== 0 || _.shiftKey) return;
    const { x: T, y: O } = Va(_.clientX, _.clientY), Z = Yo(s, a, A, { left: T, top: O, right: T, bottom: O }, g);
    Ht = {
      ax: T,
      ay: O,
      cx: _.clientX,
      cy: _.clientY,
      index: Z.length ? Z[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ja), window.addEventListener("pointerup", Or), window.addEventListener("pointercancel", Or);
  }
  function Ja(_) {
    Ht && (Ht.cx = _.clientX, Ht.cy = _.clientY, !Cr && (Cr = requestAnimationFrame(() => {
      Cr = 0, pa();
    })));
  }
  function Or(_) {
    if (!Ht) return;
    window.removeEventListener("pointermove", Ja), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), cancelAnimationFrame(Cr), Cr = 0, Ht.cx = _.clientX, Ht.cy = _.clientY, pa();
    const T = Ht.live;
    Ht = null, zn && (zn.hidden = !0), T && (Gr = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Za);
  function Qa(_) {
    const T = _.target.closest(".tile");
    if (T || !d) return T;
    const { x: O, y: I } = Va(_.clientX, _.clientY), [Z] = Yo(s, a, A, { left: O, top: I, right: O, bottom: I }, g);
    return Z === void 0 ? null : (Ne(!0), l.get(Z) ?? null);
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
    if (!O || !t.contains(O)) return;
    const I = Number(O.dataset.index), Z = a[I];
    Z && r.activate && r.activate(Z, _, O, I);
  }
  t.addEventListener("click", Os);
  let ma = null;
  const Po = matchMedia("(prefers-reduced-motion: reduce)");
  function Vr(_) {
    const T = Vt.get(_.target.closest(".tile"));
    for (const I of T?.cards ?? []) I.classList.remove("prompt");
    const O = _.type === "pointerover" && _.pointerType === "mouse" && !Po.matches ? T?.deck : null;
    O !== ma && (ma?.open(!1), O?.open(!0), ma = O);
  }
  t.addEventListener("pointerover", Vr), t.addEventListener("pointerleave", Vr);
  const Ls = new MutationObserver(v.redraw);
  Ls.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Ns(_) {
    const T = r.menu && Qa(_);
    if (!T) return;
    const O = Number(T.dataset.index);
    a[O] && r.menu(a[O], _, T, O);
  }
  t.addEventListener("contextmenu", Ns), window.addEventListener("scroll", Kn, { passive: !0 });
  let $a = 0;
  const es = new ResizeObserver(() => {
    clearTimeout($a), $a = setTimeout(Cs, 100);
  });
  es.observe(t);
  const Is = new IntersectionObserver(
    (_) => {
      $ && _.some((T) => T.isIntersecting) && kt();
    },
    { rootMargin: "0px 0px " + Ui + "px 0px" }
  );
  Is.observe(e);
  let Ds = 3, Fs = 0;
  function ts() {
    !r.readAhead || r.sparing || Ds-- <= 0 || (Je = null, d = _m(t, {
      next: (_) => $ ? nr(_) : [],
      colour: le,
      arrived: () => {
        d.freshen() && Ne();
      },
      idle: It,
      lost: () => {
        d = null, zr(), Pr(), ft(), Fs = setTimeout(() => {
          ts(), ft();
        }, Ym);
      }
    }));
  }
  return A = t.clientWidth, kt(), ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, T = !1) {
      N++, me = !1;
      for (const O of W?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (r.readAhead && a.length) {
        W = { order: _, beside: T, pictures: [] }, H = !0, jt = je();
        return;
      }
      H = !1, yt(_, T), Ne(), kt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const T = typeof _ == "number" ? _ : null;
      T !== L && (L = T, ie(), X({ total: L }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, T] of rt) r.fillHead(T, o[_], oe(o[_].at));
      if (r.fill)
        for (const [_, T] of l)
          r.fill(T, a[_]), Q(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, T = M, O = b, I = w) {
      W && (Object.assign(W, { order: O, beside: I }), [O, I] = [b, w]);
      const Z = _ === g && O === b && I === w;
      if (!(Z && T === M)) {
        if (Z && (ze || Gn())) {
          Ps(T);
          return;
        }
        g = _, M = T, y = Ra(T), b = O, w = I, A = t.clientWidth, Pr(), ft();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== $ && ($ = _, Kr(), clearTimeout(Ve), _ && (window.scrollTo(0, ke), Cs(), Ne(!0), K ? this.refresh() : ht() ? kt() : ft()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return K = !$, K ? Promise.resolve() : (W ? this.reset(W.order, W.beside) : jt = Ro(), jt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return me = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const T = (I) => I.id === _ || I.m?.some((Z) => Z.id === _);
      let O = 0;
      for (; ; ) {
        for (; O < a.length; O++) if (T(a[O])) return O;
        if (B) return -1;
        const I = a.length;
        if (await kt(), a.length === I) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      ze && (Kr(), Ne(!0));
      const T = l.get(_);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Gm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (Kr(); _ >= h && !B; ) {
        const Z = h;
        if (await kt(), h === Z) break;
      }
      const T = s.find((Z) => Z.to > _);
      if (!T) return null;
      const O = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - O)), Ne(!0);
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
        const Z = oe(I), m = a.length;
        if (B || I + Z.length < m - ql) return { from: I, day: O, items: Z };
        if (await kt(), T !== N || a.length === m) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, T) {
      return a.slice(Math.min(_, T), Math.max(_, T) + 1);
    },
    destroy() {
      N++, $ = !1, t.removeEventListener("click", Os), t.removeEventListener("pointerover", Vr), t.removeEventListener("pointerleave", Vr), Ls.disconnect(), v.destroy(), t.removeEventListener("contextmenu", Ns), clearTimeout(Ve), t.removeEventListener("pointerdown", Za), window.removeEventListener("pointermove", Ja), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), window.removeEventListener("scroll", Kn), es.disconnect(), Is.disconnect(), clearTimeout($a), clearTimeout(Ke), clearTimeout(Fs), cancelAnimationFrame(ve), cancelAnimationFrame(D), zr(), d?.destroy(), cancelAnimationFrame(Cr), zn?.remove();
    }
  };
}
var a0 = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $i(t, e) {
  Et(e, !0);
  let r = se(e, "key", 3, ""), a = se(e, "grouped", 3, ""), s = se(e, "total", 3, null), o = se(e, "triage", 3, !1), l = se(e, "look", 3, "plain"), i = se(e, "tall", 3, qa), c = se(e, "active", 3, !0), u = se(e, "dated", 3, null), d = se(e, "dates", 3, "above"), v = se(e, "excludedDirs", 19, () => []), h = se(e, "selecting", 3, !1), g = se(e, "selectedKeys", 19, () => []), S = se(e, "onActivate", 3, () => {
  }), b = se(e, "onMenu", 3, null), w = se(e, "onDay", 3, () => {
  }), M = se(e, "onOverride", 3, async () => null), y = se(e, "onExcludeFolder", 3, () => {
  }), E = se(e, "onState", 3, () => {
  }), P = se(e, "onSweepStart", 3, () => {
  }), L = se(e, "onSweepMove", 3, () => {
  }), z = se(e, "onSweepEnd", 3, () => {
  }), F = /* @__PURE__ */ re(null), B = /* @__PURE__ */ re(null), H = /* @__PURE__ */ re(null), A = null, N = "", D = "";
  const X = /* @__PURE__ */ Y(() => new Set(g())), $ = { null: "exclude", exclude: "include", include: "clear" };
  function ke(G) {
    const be = G.toLowerCase().startsWith(Ia.toLowerCase()) ? G.slice(Ia.length + 1) : G;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function U(G) {
    const be = document.createElement("div");
    be.className = "tile-path", G.appendChild(be);
    const Oe = document.createElement("button");
    Oe.className = "chip", Oe.type = "button", G.appendChild(Oe);
    const oe = document.createElement("button");
    oe.className = "dirchip", oe.type = "button", oe.textContent = "Exclude folder", G.appendChild(oe);
  }
  function K(G, be) {
    const Oe = G.querySelector(".tile-path");
    Oe && (Oe.textContent = be.p ? ke(be.p) : "");
    const oe = G.querySelector(".dirchip");
    if (oe) {
      const ye = uu(be.p ?? ""), J = ye !== "" && jl(v(), ye);
      oe.hidden = ye === "", oe.disabled = J, oe.dataset.state = J ? "exclude" : "none", oe.title = J ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const ge = G.querySelector(".chip");
    ge && (ge.dataset.state = be.o || "none", ge.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", ge.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const W = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), me = /* @__PURE__ */ Y(() => d() === "beside"), ce = W1();
  let de = !0, ie = !1;
  function ne() {
    if (de && n(F).clientWidth > 0) {
      const G = Ra(i());
      ce.update(A.itemsBetween(0, 1 / 0), n(F).clientWidth, l(), ie, n(W), n(me), G), de = !1;
    }
    return ce;
  }
  const we = (G) => c() ? ne().dayAt(G) : void 0;
  let Re = /* @__PURE__ */ re(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function xe() {
    de = !0, n(W) && requestIdleCallback(() => {
      n(F) && n(W) && x(Re, ne() && ie ? ce.months() : []);
    });
  }
  let Me = null;
  function Ie(G) {
    const be = G.target.closest(".tile");
    if (!be || G.ctrlKey || G.altKey || G.metaKey) return;
    const Oe = Number(be.dataset.index);
    if (G.key === "Tab" && G.shiftKey) {
      n(H).tabIndex = -1, setTimeout(() => n(H).tabIndex = 0);
      return;
    }
    if (G.key === "Enter" || G.key === " " && h()) {
      G.preventDefault(), G.repeat || S()(A.at(Oe).item, be, Oe, G.shiftKey);
      return;
    }
    const oe = ne().step(Oe, G.key, window.innerHeight - n(F).offsetTop, Me);
    oe && (G.preventDefault(), Me = oe.goal, oe.at !== Oe && Ue(oe.at));
  }
  async function Ue(G) {
    he(G), A.at(G).tile || await A.walkTo(G), A.focus(G);
  }
  function he(G) {
    const { top: be, height: Oe, lead: oe } = ce.rowOf(G), ge = be - oe, ye = Oe + oe, J = h() ? 78 : 14, ve = ge + ye + n(F).offsetTop + J - window.innerHeight;
    window.scrollY > ge ? window.scrollTo(0, ge) : window.scrollY < ve && window.scrollTo(0, ve);
  }
  function Se() {
    A.finishZoom();
    const G = ne().firstBelow(window.scrollY);
    G >= 0 && Ue(G);
  }
  function ae(G) {
    const be = G.target.closest(".tile"), Oe = be && A.at(Number(be.dataset.index)).item;
    if (!Oe) return;
    const oe = Oe.d ? Sr(Oe.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Oe.n > 1 ? `${oe}, stack of ${Oe.n}` : oe);
  }
  function fe() {
    n(H).tabIndex = 0, n(H).addEventListener("focus", Se), n(F).addEventListener("keydown", Ie), n(F).addEventListener("pointerdown", () => Me = null), n(F).addEventListener("focusin", ae);
  }
  function Be(G) {
    const be = document.createElement("span");
    be.className = "tick", G.appendChild(be);
  }
  function at(G, be) {
    G.dataset.selected = n(X).has(po(be)) ? "on" : "off";
  }
  function Ae() {
    const G = document.createElement("div");
    G.className = "day", G.setAttribute("role", "heading"), G.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Oe = document.createElement("button");
    return Oe.type = "button", Oe.className = "day-all", Oe.tabIndex = -1, G.append(be, Oe), G;
  }
  function Ee(G, be, Oe, oe) {
    const ge = Lf(be, Oe);
    G.replaceChildren(...["date", "weekday", "month", "year"].map((ye) => {
      const J = document.createElement("span");
      return J.className = ye, J.textContent = ge[ye], J;
    })), G.classList.toggle("first", Oe), G.classList.toggle("leads", oe);
  }
  function qe(G, { day: be, month: Oe, w: oe, beside: ge, leads: ye }, J) {
    G.classList.toggle("beside", ge === !0);
    const [ve, Ke] = G.children;
    ge ? Ee(ve, be, Oe, ye) : ve.replaceChildren(...Nf(be, Oe, oe).flatMap(([Fe, Ye], Ge) => {
      const ct = document.createElement("strong");
      return ct.textContent = Fe, [Ge ? " · " : "", ct, Ye && " " + Ye];
    }));
    const Qe = be ? Sr(be) : "No date";
    ve.title = h() || !be ? "" : `See only ${Qe}`;
    const tt = h() ? J.filter((Fe) => n(X).has(po(Fe))).length : 0, Ne = tt ? tt === J.length ? "all" : "some" : "none";
    Ke.dataset.state = Ne, Ke.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", Ke.setAttribute("aria-label", `Select the whole day, ${Qe}`), Ke.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  vn(() => (A = r0(n(F), n(B), {
    fetchPage: (G) => e.fetchPage(G),
    thumbHash: lu,
    average: Mh,
    readAhead: !o(),
    sparing: dn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? U : Be,
    fill: o() ? K : at,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => n(W)),
    beside: en(() => n(me)),
    makeHead: Ae,
    fillHead: qe,
    head: ({ day: G, at: be }, Oe) => {
      Oe.target.closest(".day-all, .day-name") && w()(G, be);
    },
    laid: xe,
    menu: b() ? (G, be, Oe, oe) => {
      be.preventDefault(), b()(G, Oe, oe, be.clientX, be.clientY);
    } : null,
    onState: (G) => {
      ie = G.exhausted ?? ie, xe(), E()(G);
    },
    sweepStart: (G, be) => P()(G, be),
    sweepMove: (G) => L()(G),
    sweepEnd: () => z()(),
    activate: async (G, be, Oe, oe) => {
      if (be.target.closest(".dirchip")) {
        y()(G);
        return;
      }
      if (!be.target.closest(".chip")) {
        S()(G, Oe, oe, be.shiftKey);
        return;
      }
      const ge = $[G.o ?? "null"];
      G.o = await M()(G, ge), K(Oe, G);
    }
  }), N = r(), D = a(), A.setSweeping(h()), A.setActive(c()), o() || fe(), () => A?.destroy())), zt(() => {
    A?.setSweeping(h());
  }), zt(() => {
    const G = r(), be = a(), Oe = s(), oe = c(), ge = l(), ye = i(), J = n(W), ve = n(me);
    A && (A.setActive(oe), oe && (de = !0, G !== N ? (N = G, x(Re, []), A.setLook(ge, ye), A.reset(J, ve)) : (A.setLook(ge, ye, J, ve), be !== D && A.regroup()), D = be, Oe !== null && A.setTotal(Oe)));
  });
  function We() {
    A?.finishZoom();
  }
  function Je(G) {
    return A?.walkTo(G);
  }
  function ot() {
    return A?.refresh();
  }
  function wt(G) {
    return A?.at(G);
  }
  function Le(G) {
    A?.focus(G);
  }
  async function Ve(G) {
    return await A?.indexOf(G) ?? -1;
  }
  function et(G) {
    A?.flash(G);
  }
  function it(G, be) {
    return A?.itemsBetween(G, be) ?? [];
  }
  async function nt(G) {
    return await A?.dayAround(G) ?? { from: G, day: null, items: [] };
  }
  let De = "";
  zt(() => {
    const G = v().join(`
`);
    !A || G === De || (De = G, A.refill());
  });
  let gt = null, _t = !1;
  zt(() => {
    const G = g(), be = h();
    !A || G === gt && be === _t || (gt = G, _t = be, A.refill());
  });
  var Lt = {
    finishZoom: We,
    walkTo: Je,
    refresh: ot,
    tileAt: wt,
    focusTile: Le,
    indexOf: Ve,
    flash: et,
    itemsBetween: it,
    dayAround: nt
  }, Q = a0();
  Rt("resize", Qt, () => de = !0);
  var le = Xe(Q);
  {
    var Ce = (G) => {
      {
        let be = /* @__PURE__ */ Y(() => !c());
        J1(G, {
          dayAt: we,
          get months() {
            return n(Re);
          },
          get hidden() {
            return n(be);
          }
        });
      }
    };
    te(le, (G) => {
      n(W) && G(Ce);
    });
  }
  var Pe = p(le, 2);
  yn(Pe, (G) => x(H, G), () => n(H));
  var rt = p(Pe, 2);
  let lt;
  var $e = f(rt);
  return yn($e, (G) => x(B, G), () => n(B)), yn(rt, (G) => x(F, G), () => n(F)), q(() => {
    ue(Pe, "hidden", !c()), lt = He(rt, 1, "canvas", null, lt, { selecting: h() }), ue(rt, "hidden", !c());
  }), k(t, Q), Tt(Lt);
}
const Au = "photos.stack", ec = { on: !0, level: null };
function s0(t) {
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
function o0() {
  return s0(localStorage.getItem(Au));
}
function tc({ on: t, level: e }) {
  const r = { on: t, level: e };
  return localStorage.setItem(Au, JSON.stringify(r)), r;
}
function l0(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function nc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var i0 = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), c0 = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), u0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), d0 = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), f0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), h0 = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), v0 = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), g0 = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), p0 = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function m0(t, e) {
  Et(e, !0);
  let r = se(e, "rows", 19, () => []), a = se(e, "rules", 19, () => []), s = se(e, "root", 3, null), o = se(e, "picked", 3, null), l = se(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => e.screen.rule !== !1);
  function c(S) {
    const b = e.screen.id === 0 && a().find((w) => w.predicate === S.key)?.term;
    return b ? fo(b) : e.screen.label ? e.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(r().map((S) => [
    S.key,
    e.screen.rule === !1 ? null : du(a(), e.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = On(), h = Xe(v);
  {
    var g = (S) => {
      var b = p0(), w = f(b), M = f(w), y = f(M);
      {
        var E = (H) => {
          var A = i0();
          k(H, A);
        };
        te(y, (H) => {
          n(i) && H(E);
        });
      }
      var P = p(y), L = f(P), z = p(P, 3);
      {
        var F = (H) => {
          var A = c0(), N = f(A);
          q(() => j(N, e.screen.heading[1])), k(H, A);
        };
        te(z, (H) => {
          e.screen.heading[1] && H(F);
        });
      }
      var B = p(w);
      mt(B, 21, r, Zn, (H, A, N) => {
        const D = /* @__PURE__ */ Y(() => n(u).get(n(A).key));
        var X = g0();
        let $;
        var ke = f(X);
        {
          var U = (he) => {
            const Se = /* @__PURE__ */ Y(() => l().has(n(A).key));
            var ae = d0(), fe = f(ae);
            let Be;
            var at = f(fe);
            {
              var Ae = (Ee) => {
                var qe = u0();
                k(Ee, qe);
              };
              te(at, (Ee) => {
                n(Se) && Ee(Ae);
              });
            }
            q(
              (Ee) => {
                Be = He(fe, 1, "check svelte-1v3p82v", null, Be, { on: n(Se) }), ue(fe, "aria-checked", n(Se)), ue(fe, "aria-label", `Tick ${Ee ?? ""}`);
              },
              [() => c(n(A))]
            ), ee("click", fe, (Ee) => {
              Ee.stopPropagation(), e.oncheck(n(A), N, Ee.shiftKey);
            }), k(he, ae);
          };
          te(ke, (he) => {
            n(i) && he(U);
          });
        }
        var K = p(ke), W = f(K), me = f(W);
        {
          var ce = (he) => {
            var Se = f0(), ae = f(Se);
            q(() => {
              ue(Se, "aria-label", d[n(D)]), ue(ae, "d", n(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(he, Se);
          };
          te(me, (he) => {
            n(D) && he(ce);
          });
        }
        var de = p(W, 2);
        {
          var ie = (he) => {
            var Se = h0(), ae = f(Se);
            q(
              (fe) => {
                ue(Se, "aria-pressed", o() === n(A).key), j(ae, fe);
              },
              [() => c(n(A))]
            ), k(he, Se);
          }, ne = (he) => {
            var Se = Jt();
            q((ae) => j(Se, ae), [() => c(n(A))]), k(he, Se);
          };
          te(de, (he) => {
            e.screen.sheet !== !1 ? he(ie) : he(ne, -1);
          });
        }
        var we = p(K), Re = f(we), xe = p(we), Me = f(xe), Ie = p(xe);
        {
          var Ue = (he) => {
            var Se = v0(), ae = f(Se);
            q(() => j(ae, n(A).detail ?? "")), k(he, Se);
          };
          te(Ie, (he) => {
            e.screen.heading[1] && he(Ue);
          });
        }
        q(
          (he, Se) => {
            $ = He(X, 1, "svelte-1v3p82v", null, $, {
              picked: o() === n(A).key,
              clickable: e.screen.sheet !== !1
            }), He(W, 1, `mark ${n(D) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(W, "title", d[n(D)] ?? ""), j(Re, he), j(Me, Se);
          },
          [() => pt(n(A).paths), () => Nn(n(A).bytes)]
        ), ee("click", X, () => e.onpick(n(A))), k(H, X);
      }), q(() => j(L, e.screen.heading[0] ?? "")), k(S, b);
    };
    te(h, (S) => {
      r().length && S(g);
    });
  }
  k(t, v), Tt();
}
Ot(["click"]);
var b0 = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), _0 = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), w0 = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), y0 = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function rc(t, e) {
  Et(e, !0);
  let r = se(e, "error", 3, !1), a = se(e, "action", 3, null), s = se(e, "onclose", 3, () => {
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
  var u = y0();
  let d;
  var v = f(u);
  {
    var h = (E) => {
      var P = b0();
      k(E, P);
    };
    te(v, (E) => {
      r() && E(h);
    });
  }
  var g = p(v, 2), S = f(g), b = p(g, 2);
  {
    var w = (E) => {
      var P = _0(), L = f(P);
      q(() => j(L, a().label)), ee("click", P, () => {
        a().run(), s()();
      }), k(E, P);
    };
    te(b, (E) => {
      a() && E(w);
    });
  }
  var M = p(b, 2);
  {
    var y = (E) => {
      var P = w0();
      ee("click", P, () => s()()), k(E, P);
    };
    te(M, (E) => {
      r() && E(y);
    });
  }
  nn(u, (E) => rn?.(E)), q(() => {
    d = He(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), j(S, e.text);
  }), Rt("pointerenter", u, i), Rt("pointerleave", u, c), ee("focusin", u, i), ee("focusout", u, c), tr(1, u, () => uo, () => ({ duration: 180 })), tr(2, u, () => uo, () => ({ duration: 120 })), k(t, u), Tt();
}
Ot(["focusin", "focusout", "click"]);
var x0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), k0 = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), S0 = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), M0 = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), E0 = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), T0 = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), A0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), R0 = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), P0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), z0 = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), C0 = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function O0(t, e) {
  Et(e, !0);
  let r = se(e, "version", 3, 0), a = se(e, "excludedDirs", 19, () => []), s = se(e, "picked", 3, null), o = se(e, "busy", 3, !1), l = /* @__PURE__ */ re(At(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ re(At(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ re(At(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ re(At(/* @__PURE__ */ new Set()));
  async function d(M) {
    x(c, new Set(n(c)).add(M), !0);
    const y = await e.onload(M), E = new Map(n(l)), P = new Set(n(u));
    y ? (E.set(M, y), P.delete(M)) : P.add(M), x(l, E, !0), x(u, P, !0), x(c, new Set([...n(c)].filter((L) => L !== M)), !0);
  }
  function v(M) {
    if (n(i).has(M)) {
      x(i, new Set([...n(i)].filter((y) => y !== M)), !0);
      return;
    }
    x(i, new Set(n(i)).add(M), !0), n(l).has(M) || d(M);
  }
  let h = -1;
  zt(() => {
    const M = r();
    if (M !== h) {
      h = M, n(i).has(e.root) || x(i, new Set(n(i)).add(e.root), !0);
      for (const y of n(i)) d(y);
    }
  });
  const g = /* @__PURE__ */ Y(() => {
    const M = [], y = (z, F, B, H, A, N) => {
      const D = n(l).get(z), X = n(i).has(z);
      if (M.push({
        key: z,
        name: F,
        depth: B,
        paths: H,
        bytes: A,
        deeper: N,
        expanded: X,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(c).has(z),
        failed: n(u).has(z),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: jl(a(), z)
      }), !(!X || !D))
        for (const $ of D.children)
          y($.path, $.name, B + 1, $.paths, $.bytes, $.deeper);
    }, E = n(l).get(e.root), P = E ? E.children.reduce((z, F) => z + F.paths, 0) + E.here.paths : 0, L = E ? E.children.reduce((z, F) => z + F.bytes, 0) + E.here.bytes : 0;
    return y(e.root, e.root, 0, P, L, !0), M;
  }), S = 8;
  var b = C0(), w = p(f(b), 2);
  mt(w, 17, () => n(g), (M) => M.key, (M, y) => {
    var E = z0(), P = Xe(E);
    let L;
    var z = f(P);
    let F;
    var B = p(z, 2);
    {
      var H = (xe) => {
        var Me = k0(), Ie = f(Me);
        {
          var Ue = (Se) => {
            var ae = Jt("…");
            k(Se, ae);
          }, he = (Se) => {
            var ae = x0(), fe = f(ae);
            q(() => ue(fe, "d", n(y).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Se, ae);
          };
          te(Ie, (Se) => {
            n(y).loading ? Se(Ue) : Se(he, -1);
          });
        }
        q(() => {
          ue(Me, "aria-expanded", n(y).expanded), ue(Me, "aria-label", `${n(y).expanded ? "Close" : "Open"} ${n(y).name ?? ""}`), ue(Me, "title", n(y).expanded ? "Close" : "Open");
        }), ee("click", Me, () => v(n(y).key)), k(xe, Me);
      }, A = (xe) => {
        var Me = S0();
        k(xe, Me);
      };
      te(B, (xe) => {
        n(y).deeper ? xe(H) : xe(A, -1);
      });
    }
    var N = p(B, 2);
    {
      var D = (xe) => {
        var Me = M0(), Ie = f(Me);
        q(() => j(Ie, n(y).key)), k(xe, Me);
      }, X = (xe) => {
        var Me = E0(), Ie = f(Me);
        q(() => {
          ue(Me, "title", `Show the kept files in ${n(y).key ?? ""}`), j(Ie, n(y).name);
        }), ee("click", Me, () => e.onpick(n(y))), k(xe, Me);
      };
      te(N, (xe) => {
        n(y).depth === 0 ? xe(D) : xe(X, -1);
      });
    }
    var $ = p(N, 2), ke = f($), U = p($, 2), K = f(U), W = p(U, 2), me = f(W);
    {
      var ce = (xe) => {
        var Me = T0();
        q(() => {
          Me.disabled = o() || n(y).excluded, ue(Me, "aria-label", `Exclude ${n(y).name ?? ""}`), ue(Me, "title", n(y).excluded ? "Already excluded" : `Exclude everything in ${n(y).key}, subfolders included. Saved at once.`);
        }), ee("click", Me, () => e.onexclude(n(y))), k(xe, Me);
      };
      te(me, (xe) => {
        n(y).depth > 0 && xe(ce);
      });
    }
    var de = p(P, 2);
    {
      var ie = (xe) => {
        var Me = A0();
        let Ie;
        q((Ue) => Ie = Nt(Me, "", Ie, Ue), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, S) * 11 + 24}px`
          })
        ]), k(xe, Me);
      }, ne = (xe) => {
        var Me = R0();
        let Ie;
        var Ue = f(Me);
        q(
          (he, Se, ae) => {
            Ie = Nt(Me, "", Ie, he), j(Ue, `${Se ?? ""} files directly inside · ${ae ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(y).depth, S) * 11 + 24}px`
            }),
            () => pt(n(y).here.paths),
            () => Nn(n(y).here.bytes)
          ]
        ), k(xe, Me);
      };
      te(de, (xe) => {
        n(y).expanded && n(y).failed ? xe(ie) : n(y).expanded && n(y).here && n(y).here.paths > 0 && xe(ne, 1);
      });
    }
    var we = p(de, 2);
    {
      var Re = (xe) => {
        var Me = P0();
        let Ie;
        q((Ue) => Ie = Nt(Me, "", Ie, Ue), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, S) * 11 + 24}px`
          })
        ]), k(xe, Me);
      };
      te(we, (xe) => {
        n(y).truncated && xe(Re);
      });
    }
    q(
      (xe, Me, Ie) => {
        L = He(P, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(y).key,
          gone: n(y).excluded
        }), F = Nt(z, "", F, xe), j(ke, Me), j(K, Ie);
      },
      [
        () => ({ width: `${Math.min(n(y).depth, S) * 11}px` }),
        () => pt(n(y).paths),
        () => Nn(n(y).bytes)
      ]
    ), k(M, E);
  }), k(t, b), Tt();
}
Ot(["click"]);
var L0 = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), N0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), I0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), D0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), F0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), j0 = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), B0 = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), q0 = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function H0(t, e) {
  Et(e, !0);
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
  let i = /* @__PURE__ */ re(At(Hf())), c = /* @__PURE__ */ re(!0), u = /* @__PURE__ */ re(!1), d = /* @__PURE__ */ re(At(Il())), v = /* @__PURE__ */ re(At(window.innerWidth));
  const h = (D) => n(d) === "light" ? D.light : D.dark, g = (D) => D in Qr ? Qr : yr, S = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, b = /* @__PURE__ */ Y(() => JSON.stringify(n(i), null, 2));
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
  var L = q0();
  let z;
  var F = f(L), B = p(f(F), 4), H = f(B), A = p(F, 2);
  {
    var N = (D) => {
      var X = B0();
      {
        const Be = (Ae, Ee = Ct, qe = Ct, We = Ct) => {
          var Je = L0();
          let ot;
          q(() => {
            ot = He(Je, 1, "undo svelte-1hh0fwb", null, ot, { idle: !qe() }), ue(Je, "aria-label", `Reset ${Ee() ?? ""}`);
          }), ee("click", Je, function(...wt) {
            We()?.apply(this, wt);
          }), k(Ae, Je);
        };
        var $ = p(f(X), 2);
        mt($, 17, () => a, Zn, (Ae, Ee) => {
          var qe = I0(), We = f(qe), Je = f(We), ot = p(We, 2), wt = f(ot), Le = p(ot, 2);
          mt(Le, 17, () => n(Ee).rows, Zn, (Ve, et) => {
            var it = /* @__PURE__ */ Y(() => ra(n(et), 5));
            let nt = () => n(it)[0], De = () => n(it)[1], gt = () => n(it)[2], _t = () => n(it)[3], Lt = () => n(it)[4];
            const Q = /* @__PURE__ */ Y(() => n(i)[nt()] !== g(nt())[nt()]), le = /* @__PURE__ */ Y(() => typeof _t() == "function" ? _t()(n(v)) : _t());
            var Ce = N0();
            let Pe;
            var rt = f(Ce), lt = f(rt), $e = p(rt, 2), G = p($e, 2), be = p(G, 2);
            Be(be, De, () => n(Q), () => () => y(nt())), q(() => {
              Pe = He(Ce, 1, "row svelte-1hh0fwb", null, Pe, { moved: n(Q) }), j(lt, De()), ue($e, "min", gt()), ue($e, "max", n(le)), ue($e, "step", Lt()), ue($e, "aria-label", De()), wr($e, n(i)[nt()]), ue(G, "min", gt()), ue(G, "max", n(le)), ue(G, "step", Lt()), ue(G, "aria-label", `${De() ?? ""} value`), wr(G, n(i)[nt()]);
            }), ee("input", $e, (Oe) => w({ [nt()]: Number(Oe.currentTarget.value) })), ee("input", G, (Oe) => w({ [nt()]: Number(Oe.currentTarget.value) })), k(Ve, Ce);
          }), q(() => {
            j(Je, n(Ee).title), j(wt, n(Ee).note);
          }), k(Ae, qe);
        });
        var ke = p($, 2), U = f(ke), K = p(ke, 2), W = f(K), me = p(K, 2);
        mt(me, 17, () => qf, Zn, (Ae, Ee) => {
          const qe = /* @__PURE__ */ Y(() => h(n(Ee))), We = /* @__PURE__ */ Y(() => n(i)[n(qe)]), Je = /* @__PURE__ */ Y(() => n(Ee).base[n(qe)]);
          var ot = F0(), wt = f(ot), Le = f(wt), Ve = p(Le), et = f(Ve), it = p(wt, 2), nt = f(it), De = p(it, 2);
          mt(De, 17, () => o, Zn, (Q, le) => {
            var Ce = /* @__PURE__ */ Y(() => ra(n(le), 3));
            let Pe = () => n(Ce)[0], rt = () => n(Ce)[1], lt = () => n(Ce)[2];
            const $e = /* @__PURE__ */ Y(() => n(We)[Pe()] !== n(Je)[Pe()]);
            var G = D0();
            let be;
            var Oe = f(G), oe = f(Oe), ge = p(Oe, 2), ye = p(ge, 2), J = p(ye, 2);
            Be(J, rt, () => n($e), () => () => w({
              [n(qe)]: { ...n(We), [Pe()]: n(Je)[Pe()] }
            })), q(() => {
              be = He(G, 1, "row svelte-1hh0fwb", null, be, { moved: n($e) }), j(oe, rt()), ue(ge, "max", lt()), ue(ge, "step", lt() === 1 ? 0.01 : 1), ue(ge, "aria-label", `${n(d) ?? ""} ${s[n(Ee).dark].title ?? ""} ${rt() ?? ""}`), wr(ge, n(We)[Pe()]), ue(ye, "max", lt()), ue(ye, "step", lt() === 1 ? 0.01 : 1), ue(ye, "aria-label", `${n(d) ?? ""} ${s[n(Ee).dark].title ?? ""} ${rt() ?? ""} value`), wr(ye, n(We)[Pe()]);
            }), ee("input", ge, (ve) => w({
              [n(qe)]: {
                ...n(We),
                [Pe()]: Number(ve.currentTarget.value)
              }
            })), ee("input", ye, (ve) => w({
              [n(qe)]: {
                ...n(We),
                [Pe()]: Number(ve.currentTarget.value)
              }
            })), k(Q, G);
          });
          var gt = p(De, 2);
          let _t;
          var Lt = f(gt);
          q(
            (Q, le) => {
              j(Le, `${s[n(Ee).dark].title ?? ""} `), j(et, n(d)), j(nt, s[n(Ee).dark].note), _t = Nt(gt, "", _t, Q), j(Lt, le);
            },
            [
              () => ({ background: S(n(We)) }),
              () => S(n(We))
            ]
          ), k(Ae, ot);
        });
        var ce = p(me, 2), de = p(f(ce), 4);
        let at;
        var ie = f(de), ne = f(ie), we = p(ie, 2);
        Be(we, () => "Blur at the edge", () => n(i).blurEdge !== Qr.blurEdge, () => () => y("blurEdge"));
        var Re = p(ce, 2), xe = p(f(Re), 4);
        mt(xe, 21, () => l, Zn, (Ae, Ee) => {
          var qe = /* @__PURE__ */ Y(() => ra(n(Ee), 2));
          let We = () => n(qe)[0], Je = () => n(qe)[1];
          var ot = j0(), wt = f(ot), Le = f(wt), Ve = p(wt);
          q(() => {
            j(Le, We()), j(Ve, ` — ${Je() ?? ""}`);
          }), k(Ae, ot);
        });
        var Me = p(Re, 2), Ie = p(f(Me), 4), Ue = f(Ie), he = p(Ue, 2), Se = p(he, 2), ae = f(Se), fe = p(Ie, 2);
        q(() => {
          j(U, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(W, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), at = He(de, 1, "row toggle svelte-1hh0fwb", null, at, { moved: n(i).blurEdge !== Qr.blurEdge }), yf(ne, n(i).blurEdge), j(ae, n(u) ? "Copied" : "Copy"), wr(fe, n(b));
        }), ee("click", K, E), ee("change", ne, (Ae) => w({ blurEdge: Ae.currentTarget.checked })), ee("click", Ue, () => M(yr)), ee("click", he, () => M(Qr)), ee("click", Se, P);
      }
      k(D, X);
    };
    te(A, (D) => {
      n(c) && D(N);
    });
  }
  q(() => {
    z = He(L, 1, "tuner svelte-1hh0fwb", null, z, { folded: !n(c) }), ue(B, "title", n(c) ? "Fold away" : "Open"), j(H, n(c) ? "–" : "+");
  }), Jc("innerWidth", (D) => x(v, D, !0)), ee("click", B, () => x(c, !n(c))), k(t, L), Tt();
}
Ot(["click", "input", "change"]);
function Zo(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var Y0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), U0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), W0 = /* @__PURE__ */ R('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), K0 = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), G0 = /* @__PURE__ */ R("<h2> </h2>"), V0 = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), X0 = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Z0 = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), J0 = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), Q0 = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), $0 = /* @__PURE__ */ R("<!> <!> <!>", 1), eb = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), tb = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), nb = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), rb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), ab = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), sb = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), ob = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), lb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), ib = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), cb = /* @__PURE__ */ R('<button class="svelte-1n46o8q">Add photos</button>'), ub = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), db = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), fb = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function hb(t, e) {
  Et(e, !0);
  const r = location.pathname === "/tune", a = new Cv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => a.current ? Bp : lp);
  let o = /* @__PURE__ */ re("grid"), l = /* @__PURE__ */ re(0), i = /* @__PURE__ */ re(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ re(At([])), u = /* @__PURE__ */ re(null), d = /* @__PURE__ */ re(null), v = /* @__PURE__ */ re(At(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ re(null), g = /* @__PURE__ */ re(null), S = /* @__PURE__ */ re(null), b = /* @__PURE__ */ re(null), w = /* @__PURE__ */ re(null), M = /* @__PURE__ */ re(!1), y = /* @__PURE__ */ re(!1), E = /* @__PURE__ */ re(!1), P = /* @__PURE__ */ re(!1), L = /* @__PURE__ */ re(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), z = /* @__PURE__ */ re(null), F = /* @__PURE__ */ re(null), B = /* @__PURE__ */ re(null), H = /* @__PURE__ */ re(0);
  function A() {
    const m = new URLSearchParams(location.search).get("person");
    return !m || !/^[1-9][0-9]*$/.test(m) ? {} : (history.replaceState(null, "", location.pathname), { person: [m] });
  }
  let N = /* @__PURE__ */ re(null), D = /* @__PURE__ */ re(At(A())), X = /* @__PURE__ */ re("newest");
  const $ = /* @__PURE__ */ Y(() => n(X) === "newest" || n(X) === "oldest");
  let ke = /* @__PURE__ */ re(At(
    ng()
    // how much each style counts in Best photos, remembered too
  ));
  const U = /* @__PURE__ */ Y(() => n(N)?.mix?.sorts.includes(n(X)) ? n(N).mix.groups : null);
  let K = /* @__PURE__ */ re(At(
    If()
    // "above" their days, "beside" them, or "off"
  )), W = /* @__PURE__ */ re(At(o0())), me = /* @__PURE__ */ re(At(
    Ng()
    // how large the photographs are drawn, remembered too
  )), ce = /* @__PURE__ */ re(null), de = /* @__PURE__ */ re(null), ie = /* @__PURE__ */ re(null), ne = /* @__PURE__ */ re(null), we = /* @__PURE__ */ re(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Re = /* @__PURE__ */ Y(() => n(ie) ? n(ne) : n(de)), xe = /* @__PURE__ */ Y(() => n(ie) ? n(we) : n(L)), Me = /* @__PURE__ */ Y(() => n(o) === "grid" && !n(ie) && n(L).total === null ? n(F) : null);
  let Ie = /* @__PURE__ */ re(null), Ue = /* @__PURE__ */ re(!1), he = /* @__PURE__ */ re(At([])), Se = /* @__PURE__ */ re(null), ae = null;
  const fe = /* @__PURE__ */ Y(() => pi[n(l)]), Be = /* @__PURE__ */ Y(() => n(fe).table !== !1), at = /* @__PURE__ */ Y(() => n(Be) || n(fe).tree === !0), Ae = /* @__PURE__ */ Y(() => n(fe).sheet !== !1 && (n(d) !== null || !n(at))), Ee = /* @__PURE__ */ Y(() => ({
    sort: n(X),
    ...n(U) && { mix: eg($v(n(ke), n(U))) },
    ...Object.fromEntries(Object.entries(n(D)).filter(([, m]) => m.length > 0))
  })), qe = /* @__PURE__ */ Y(() => ({ ...n(Ee), ...nc(n(W)) })), We = /* @__PURE__ */ Y(() => n(D).kind?.length ? { kind: n(D).kind } : {}), Je = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: n(ie)?.day, ...n(We) })), ot = /* @__PURE__ */ Y(() => ({ ...n(Je), ...nc(n(W)) })), wt = /* @__PURE__ */ Y(() => n(W).on ? "deck" : "plain"), Le = /* @__PURE__ */ Y(() => n(he).map((m) => m.key)), Ve = /* @__PURE__ */ Y(() => H1(n(he))), et = /* @__PURE__ */ Y(() => Mu(n(W)));
  zt(() => {
    n(et), en(() => {
      x(he, [], !0), n(
        B
        // it would bring back stacks that are gone
      )?.undo && x(B, null);
    });
  }), zt(() => {
    n(qe), en(() => {
      x(Se, null);
    });
  });
  const it = (m) => n(o) === "grid" ? `grid:${JSON.stringify(m)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, nt = /* @__PURE__ */ Y(() => it(n(Ee))), De = /* @__PURE__ */ Y(() => it(n(qe))), gt = /* @__PURE__ */ Y(() => n(fe).rule === !1 || n(v).size === 0 ? [] : n(c).filter((m) => n(v).has(m.key)).map((m) => n(fe).toRule(m, n(i))).filter((m) => m && du(n(g)?.rules ?? [], m) !== "exclude")), _t = /* @__PURE__ */ Y(() => (n(g)?.rules ?? []).filter((m) => m.decision === "exclude" && m.term?.column === "dir_under").map((m) => String(m.term.value).replace(/[\\/]+$/, "").toLowerCase())), Lt = Af();
  function Q(m, C = null) {
    const { text: V, again: _e, soon: Te } = Yp(m, dn);
    if (dn && C && _e && n(o) === "grid" && !n(ie) && n(L).total === null) {
      const ut = String(m).includes("/api/") ? "Your photos did not load" : V;
      x(
        F,
        {
          text: ut,
          soon: Te,
          retries: new Set(n(F)?.retries).add(C)
        },
        !0
      );
      return;
    }
    const st = new Set(n(z)?.retries);
    C && _e && st.add(C), x(z, { text: V, retries: st }, !0);
  }
  function le() {
    const { retries: m } = n(z);
    x(z, null);
    for (const C of m) C();
  }
  function Ce() {
    for (const m of n(F).retries) m();
  }
  zt(() => {
    if (!n(Me)?.soon) return;
    const m = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(m);
  });
  async function Pe(m, C = null) {
    try {
      return n(z)?.retries.size || x(z, null), await m();
    } catch (V) {
      return Q(V, C), null;
    }
  }
  function rt(m, { undo: C = null } = {}) {
    x(B, { text: m, undo: C }, !0);
  }
  const lt = () => n(Re)?.refresh();
  async function $e(m) {
    const C = await m;
    return n(z)?.retries.has(lt) && x(z, null), C;
  }
  function G({ error: m, ...C }) {
    return m && Q(m, lt), C;
  }
  const be = Qc(
    () => {
      x(y, !0), Pe(async () => {
        const m = n(d), C = m?.at === "end" || m?.at === void 0 ? void 0 : 0, { stale: V, value: _e } = await Lt(() => Dt.counts(m, C));
        V || (x(g, _e, !0), x(S, m, !0));
      }).finally(() => {
        x(y, !1);
      });
    },
    220
  );
  async function Oe() {
    x(b, "loading");
    const m = await Pe(() => Dt.files());
    x(b, m, !0), x(M, !1), x(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function oe(m = !1) {
    if (n(o) !== "triage" || !n(Be)) {
      x(c, [], !0);
      return;
    }
    x(P, !0);
    const C = n(fe).name === "source_folder" && n(i) ? { root: n(i) } : {};
    m && (C.live = "1");
    const V = await Pe(() => Dt.screen(n(fe).name, C));
    x(c, V?.rows ?? [], !0), x(P, !1);
  }
  let ge = !1;
  zt(() => {
    n(l), n(o), en(() => {
      x(u, null), x(d, null), x(i, null), Qe(), n(o) === "triage" && (oe(), be.now(), ge || (ge = !0, Oe()));
    });
  }), zt(() => {
    n(i), en(() => {
      n(o) === "triage" && (Qe(), oe());
    });
  });
  async function ye() {
    await Pe(
      async () => {
        x(N, await Dt.facets(), !0);
      },
      ye
    );
  }
  vn(ye), zt(() => {
    if (!n(N)) return;
    const m = n(N).stacking?.levels ?? [];
    en(() => {
      const C = l0(n(W), m);
      C !== n(W) && x(W, tc(C), !0);
    });
  });
  function J(m, C) {
    x(D, { ...n(D), [m]: C }, !0);
  }
  function ve(m) {
    if (n(fe).sheet !== !1) {
      if (n(fe).drill && !n(i)) {
        x(u, m.key, !0), x(
          d,
          {
            ...n(fe).toRule(m, null),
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
          ...n(fe).toRule(m, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Ke(m, C, V) {
    const _e = new Set(n(v)), Te = !_e.has(m.key), st = V && n(h) !== null ? n(c).findIndex((dt) => dt.key === n(h)) : -1, [ut, xt] = st < 0 ? [C, C] : st < C ? [st, C] : [C, st];
    for (let dt = ut; dt <= xt; dt++)
      Te ? _e.add(n(c)[dt].key) : _e.delete(n(c)[dt].key);
    x(v, _e, !0), x(h, m.key, !0);
  }
  function Qe() {
    x(v, /* @__PURE__ */ new Set(), !0), x(h, null);
  }
  function tt(m) {
    x(d, m, !0), x(
      u,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ne(m = !1) {
    x(d, null), x(u, null), m && x(i, null), be.now();
  }
  async function Fe() {
    x(
      M,
      !0
      // the distinct-content number now says so on its face
    ), Ac(H), await oe(), be.now();
  }
  async function Ye() {
    if (!n(d)) return;
    x(E, !0);
    const m = n(d).at === "end" ? void 0 : 0, C = await Pe(() => Dt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(fe).id} ${n(fe).title}`
      },
      m
    ));
    x(E, !1), C && (x(d, null), x(u, null), await Fe());
  }
  async function Ge() {
    const m = n(gt);
    if (!m.length) {
      Qe();
      return;
    }
    x(E, !0);
    for (const C of m)
      if (!await Pe(() => Dt.addRule({
        column: C.column,
        op: C.op,
        value: C.value,
        decision: "exclude",
        note: `screen ${n(fe).id} ${n(fe).title}`
      }))) break;
    x(E, !1), Qe(), x(d, null), x(u, null), await Fe();
  }
  async function ct(m) {
    if (!m || jl(n(_t), m)) return;
    x(E, !0);
    const C = await Pe(() => Dt.addRule({
      column: "dir_under",
      op: "=",
      value: m,
      decision: "exclude",
      note: `screen ${n(fe).id} ${n(fe).title}`
    }));
    x(E, !1), C && await Fe();
  }
  const ht = (m) => ct(uu(m.p ?? "")), vt = (m) => ct(m.key);
  async function ft(m) {
    x(E, !0), await Pe(() => Dt.deleteRule(m.id)), x(E, !1), await Fe();
  }
  async function It(m, C) {
    x(E, !0), await Pe(() => Dt.moveRule(m.id, C)), x(E, !1), await Fe();
  }
  async function jt() {
    await Pe(async () => {
      x(N, await Dt.facets(), !0);
    });
  }
  async function kt(m, C) {
    const V = await Pe(() => Dt.override(m.s, C));
    return V ? (x(M, !0), be(), V.decision) : m.o ?? null;
  }
  async function Wt(m) {
    if (n(o) !== "grid") return Dt.page(n(d), m);
    const C = n(De), V = m ? 1e3 : 200, _e = await $e(Dt.photos({ limit: V, ...n(qe), ...m || {} }));
    return n(he).length && C === n(De) && x(he, B1(n(he), _e.photos.map(ya)), !0), _e;
  }
  const pe = (m) => m.m ?? [{ id: m.id, s: m.s, w: m.w, h: m.h }];
  function je(m, C, V, _e = !1) {
    if (n(o) === "grid") {
      if (n(Ue) && !n(ie)) {
        if (_e && n(Se) !== null) {
          const Te = n(de)?.itemsBetween(n(Se), V) ?? [];
          x(he, Wo(n(he), Te.map(ya), !yt(m)), !0);
        } else
          x(he, zi(n(he), ya(m)), !0);
        x(Se, V, !0);
        return;
      }
      Ze(m, C, V);
      return;
    }
    Pe(() => Dt.revealOrigin(m.id));
  }
  function Ze(m, C, V) {
    x(
      ce,
      {
        name: m.k ?? null,
        frames: pe(m),
        cover: m.id,
        origin: C && t0(C),
        prints: C ? n0(C) : /* @__PURE__ */ new Map(),
        at: V,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const yt = (m) => n(he).some((C) => C.key === po(m));
  function Gt(m, C) {
    ae = {
      from: n(he),
      adding: m === null || !yt(m)
    }, C !== null && x(Se, C, !0);
  }
  function Kt(m) {
    x(he, Wo(ae.from, m.map(ya), ae.adding), !0);
  }
  function Bt() {
    ae = null;
  }
  function qt() {
    x(he, [], !0), x(Se, null);
  }
  function mn() {
    const m = n(he);
    qt(), !(m.length < 2) && rt("Selection cleared", {
      undo: () => {
        x(Ue, !0), x(he, m, !0);
      }
    });
  }
  function fr(m, C) {
    x(Ue, !0), x(he, zi(n(he), ya(m)), !0), x(Se, C, !0);
  }
  async function nr(m, C = !1) {
    const V = n(De), { from: _e, items: Te } = await n(de)?.dayAround(m) ?? { from: m, items: [] };
    !Te.length || V !== n(De) || (x(Ue, !0), x(he, Wo(n(he), Te.map(ya), C || !Te.every(yt)), !0), x(Se, _e, !0));
  }
  function bn(m, C) {
    n(Ue) ? nr(C) : m && va({ day: m }, C);
  }
  const an = /* @__PURE__ */ Y(() => n(ce) !== null && Zo(n(ce).at, -1, n(xe).count, n(xe).exhausted) !== null), Kn = /* @__PURE__ */ Y(() => n(ce) !== null && Zo(n(ce).at, 1, n(xe).count, n(xe).exhausted) !== null), _n = 120;
  let hr = !1, Ur = 0;
  async function Pr(m, C = !1) {
    const V = performance.now();
    if (!n(ce) || hr || C && V - Ur < _n) return;
    const _e = Zo(n(ce).at, m, n(xe).count, n(xe).exhausted);
    if (_e !== null) {
      Ur = V, hr = !0;
      try {
        const Te = await n(Re)?.walkTo(_e);
        if (!Te || !n(ce)) return;
        Ze(Te.item, Te.tile, _e), n(ce).still = !0;
      } finally {
        hr = !1;
      }
    }
  }
  zt(() => {
    const m = n(ce)?.at;
    if (m === void 0 || dn && !n(ce).still) return;
    const C = setTimeout(
      () => {
        for (const V of [m + 1, m - 1]) {
          const _e = V >= 0 && V < n(xe).count ? n(Re)?.tileAt(V)?.item : null;
          _e && !(dn && _e.m) && (new Image().src = ho(_e.s));
        }
      },
      200
    );
    return () => clearTimeout(C);
  });
  async function ze() {
    const m = n(ce)?.at ?? null;
    x(ce, null), await Hr(), m !== null && n(Re)?.focusTile(m);
  }
  function xn(m) {
    Pe(() => Dt.revealPhoto(m.id));
  }
  let Gn = /* @__PURE__ */ re(!1);
  async function Ha(m) {
    if (n(Gn)) return !1;
    x(Gn, !0);
    try {
      return await Pe(async () => (await Dt.fixStack(m), !0)) ? (n(
        ie
        // hidden, so it waits until it is shown
      ) && n(de)?.refresh(), await n(Re)?.refresh(), !0) : !1;
    } finally {
      x(Gn, !1);
    }
  }
  async function Ya(m, C) {
    const { frames: V, cover: _e, taken: Te } = n(ce), st = m === "cover" ? Vp(V, C) : m === "remove" ? Xp(C) : Zp(V, Te);
    if (!await Ha(st) || (rt(m === "reset" && V.length === 1 ? "Put back in its stack" : Wr[m]), !n(ce))) return;
    const ut = m === "remove" ? V.filter((gn) => gn.id !== C.id) : V, xt = m === "cover" ? C : ut.find((gn) => gn.id === _e) ?? ut[0], dt = await n(Re)?.indexOf(xt.id) ?? -1;
    if (!n(ce)) return;
    if (dt < 0) {
      x(ce, null);
      return;
    }
    const { item: bt, tile: Ft } = n(Re).tileAt(dt);
    Ze(bt, Ft, dt), n(ce).still = !0, n(ce).taken = m === "remove" ? [...Te, C.s] : m === "reset" ? [] : Te;
  }
  const Wr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Rs() {
    const [m] = n(he)[0].ids, { photos: C } = n(Ve);
    if (!await Ha(Gp(n(he)))) return;
    qt(), rt(`Stacked ${pt(C)} photos`);
    const V = await n(de)?.indexOf(m) ?? -1;
    V >= 0 && n(de).flash(V);
  }
  function Ps(m, C, V, _e, Te) {
    x(Ie, { item: m, tile: C, at: V, x: _e, y: Te }, !0);
  }
  function da() {
    const m = n(Ie)?.at ?? null;
    x(Ie, null), m !== null && n(Re)?.focusTile(m);
  }
  function Ao({ item: m, tile: C, at: V }) {
    return [
      {
        label: m.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ze(m, C, V)
      },
      ...n(ie) ? [] : [
        {
          label: "Same day",
          run: () => va({ photo: m.id }, V)
        }
      ],
      ...dn ? [] : [{ label: "Show in folder", run: () => xn(m) }],
      ...n(ie) ? [] : [
        {
          label: yt(m) ? "Deselect" : "Select",
          run: () => fr(m, V)
        }
      ],
      ...n(Ue) && !n(ie) && n($) && n(K) !== "off" ? [{ label: "Select whole day", run: () => nr(V, !0) }] : []
    ];
  }
  const zs = (m) => Dt.day({ photo: m, ...n(We) }).catch(() => null), fa = (m) => location.pathname + (m ? `?day=${m}` : "");
  async function Ua(m, C) {
    const V = await Pe(() => Dt.day({ ...m, ...n(We) }), C);
    return V && !V.day && rt("That photo has no date, so it is not in any day"), V?.day ? V : null;
  }
  let ha = null;
  async function va(m, C) {
    const V = await Ua(m, () => va(m, C));
    if (!V || n(ie)) return;
    const _e = m.photo ?? null;
    x(ce, null), ha = C, n(
      de
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _e, entered: !0 }, "", fa(V.day)), x(ie, { ...V, photo: _e }, !0);
  }
  async function Wa(m) {
    const C = await Ua({ day: m }, () => Wa(m));
    !C || !n(ie) || (history.replaceState({ ...history.state, photo: null }, "", fa(C.day)), x(ie, { ...C, photo: null }, !0));
  }
  function Ka() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fa(null)), zr();
  }
  async function zr() {
    x(ce, null), x(Ie, null), n(ie) && (x(ie, null), await Hr(), ha !== null && n(de)?.flash(ha), ha = null);
  }
  async function ga() {
    const m = new URLSearchParams(location.search).get("day"), C = m ? await Ua({ day: m }, ga) : null;
    if (!C) {
      zr();
      return;
    }
    x(ce, null), x(Ie, null), x(ie, { ...C, photo: history.state?.photo ?? null }, !0);
  }
  vn(ga), zt(() => {
    const m = n(ie)?.photo, C = n(ne);
    !m || !C || en(async () => {
      const V = await C.indexOf(m);
      V < 0 || n(ie)?.photo !== m || (await C.walkTo(V), C.flash(V));
    });
  });
  const Kr = (m) => $e(Dt.photos({ limit: 500, ...n(ot), ...m || {} }));
  async function Ro() {
    const { photos: m } = n(Ve);
    try {
      await navigator.clipboard.writeText(U1(
        {
          stacking: n(W),
          sort: n(X),
          filters: n(D)
        },
        n(he)
      )), rt(`Copied the ${m === 1 ? "id" : "ids"} of ${pt(m)} ${m === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        z,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Cs(m) {
    m.key !== "Escape" || n(o) !== "grid" || n(ce) || n(Ie) || document.querySelector(".popover") || (n(ie) ? Ka() : n(he).length ? mn() : x(Ue, !1));
  }
  zt(() => {
    document.title = n(ie) ? `${Sr(n(ie).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ga = fb();
  Rt("popstate", Qt, ga), Rt("keydown", Qt, Cs, !0);
  var Ht = Xe(Ga);
  {
    var Cr = (m) => {
      var C = W0(), V = f(C);
      {
        var _e = (ut) => {
          var xt = Y0();
          k(ut, xt);
        }, Te = (ut) => {
          var xt = U0(), dt = Xe(xt), bt = f(dt), Ft = p(dt, 2);
          q(() => j(bt, n(Me).text)), ee("click", Ft, Ce), k(ut, xt);
        };
        te(V, (ut) => {
          n(Me).soon ? ut(_e) : ut(Te, -1);
        });
      }
      var st = p(V, 2);
      ee("click", st, () => Pe(Dt.signOut)), k(m, C);
    }, zn = (m) => {
      var C = On(), V = Xe(C);
      {
        let _e = /* @__PURE__ */ Y(() => n($) ? n(K) : null), Te = /* @__PURE__ */ Y(() => !dn && n(W).on && n(he).length > 1 ? Rs : null), st = /* @__PURE__ */ Y(() => dn ? () => Pe(Dt.signOut) : null);
        cf(V, () => n(s), (ut, xt) => {
          xt(ut, {
            get facets() {
              return n(N);
            },
            get filters() {
              return n(D);
            },
            get sort() {
              return n(X);
            },
            get dates() {
              return n(_e);
            },
            get stacking() {
              return n(W);
            },
            get total() {
              return n(xe).total;
            },
            get tiles() {
              return n(xe).tiles;
            },
            get stacked() {
              return n(xe).stacked;
            },
            get loading() {
              return n(xe).loading;
            },
            get day() {
              return n(ie);
            },
            onday: Wa,
            onleaveday: Ka,
            get selecting() {
              return n(Ue);
            },
            get selectedTally() {
              return n(Ve);
            },
            onfilter: J,
            onsort: (dt) => x(X, dt, !0),
            get mixes() {
              return n(U);
            },
            get mix() {
              return n(ke);
            },
            onmix: (dt) => x(ke, rg(dt), !0),
            ondates: (dt) => x(K, Df(dt), !0),
            onstack: (dt) => x(W, tc(dt), !0),
            get size() {
              return n(me);
            },
            onzoom: (dt) => x(me, Ig(dt), !0),
            onclear: () => x(D, {}, !0),
            onselecting: (dt) => {
              x(Ue, dt, !0), dt || mn();
            },
            oncopy: Ro,
            get onstackthese() {
              return n(Te);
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
      k(m, C);
    };
    te(Ht, (m) => {
      n(Me) ? m(Cr) : n(o) === "grid" && m(zn, 1);
    });
  }
  var Gr = p(Ht, 2);
  {
    var Va = (m) => {
      H0(m, {});
    };
    te(Gr, (m) => {
      r && m(Va);
    });
  }
  var Xa = p(Gr, 2);
  let pa;
  var Za = f(Xa);
  {
    var Ja = (m) => {
      var C = eb(), V = f(C), _e = p(V, 4);
      mt(_e, 21, () => pi, Zn, (Yt, cn, rr) => {
        var Ut = K0();
        let Tn;
        var Vn = f(Ut), vr = f(Vn), un = p(Vn, 1, !0);
        q(() => {
          Tn = He(Ut, 1, "nav svelte-1n46o8q", null, Tn, { on: rr === n(l) }), ue(Ut, "aria-current", rr === n(l) ? "page" : void 0), j(vr, n(cn).id), j(un, n(cn).title);
        }), ee("click", Ut, () => x(l, rr, !0)), k(Yt, Ut);
      });
      var Te = p(_e, 2);
      {
        var st = (Yt) => {
          var cn = G0(), rr = f(cn);
          q(() => j(rr, n(fe).picker)), k(Yt, cn);
        };
        te(Te, (Yt) => {
          n(fe).picker && Yt(st);
        });
      }
      var ut = p(Te, 2);
      {
        var xt = (Yt) => {
          var cn = $0(), rr = Xe(cn);
          {
            var Ut = (un) => {
              var kn = J0(), Sn = f(kn);
              {
                var Xn = (sr) => {
                  var or = V0(), Mn = Xe(or), lr = /* @__PURE__ */ Y(() => Ne.bind(null, !0)), ns = p(Mn, 2), rs = f(ns);
                  q(() => j(rs, `in ${n(i) ?? ""}`)), ee("click", Mn, function(...as) {
                    n(lr)?.apply(this, as);
                  }), k(sr, or);
                }, ar = (sr) => {
                  var or = Z0(), Mn = Xe(or), lr = f(Mn), ns = p(Mn, 2);
                  {
                    var rs = (as) => {
                      var zu = X0();
                      k(as, zu);
                    };
                    te(ns, (as) => {
                      n(c)[0]?.scope === "whole inventory" && as(rs);
                    });
                  }
                  q(() => j(lr, n(fe).relive)), ee("click", Mn, () => oe(!0)), k(sr, or);
                };
                te(Sn, (sr) => {
                  n(fe).drill && n(i) ? sr(Xn) : sr(ar, -1);
                });
              }
              k(un, kn);
            };
            te(rr, (un) => {
              (n(fe).drill && n(i) || n(fe).relive) && un(Ut);
            });
          }
          var Tn = p(rr, 2);
          {
            var Vn = (un) => {
              var kn = Q0();
              k(un, kn);
            };
            te(Tn, (un) => {
              n(P) && un(Vn);
            });
          }
          var vr = p(Tn, 2);
          {
            let un = /* @__PURE__ */ Y(() => n(g)?.rules ?? []);
            m0(vr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(fe);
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
              onpick: ve,
              oncheck: Ke
            });
          }
          k(Yt, cn);
        };
        te(ut, (Yt) => {
          n(Be) && Yt(xt);
        });
      }
      var dt = p(ut, 2);
      {
        var bt = (Yt) => {
          O0(Yt, {
            get root() {
              return Ia;
            },
            get version() {
              return n(H);
            },
            get excludedDirs() {
              return n(_t);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(E);
            },
            onload: (cn) => Pe(() => Dt.tree(cn)),
            onpick: ve,
            onexclude: vt
          });
        };
        te(dt, (Yt) => {
          n(fe).tree && Yt(bt);
        });
      }
      var Ft = p(dt, 2);
      {
        let Yt = /* @__PURE__ */ Y(() => n(g)?.rules ?? []), cn = /* @__PURE__ */ Y(() => n(g)?.unmatched ?? null);
        j1(Ft, {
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
          onmove: It
        });
      }
      var gn = p(Ft, 2);
      P1(gn, { oncomplete: jt }), ee("click", V, () => x(o, "grid")), k(m, C);
    };
    te(Za, (m) => {
      n(o) === "triage" && m(Ja);
    });
  }
  var Or = p(Za, 2), Qa = f(Or);
  {
    var Os = (m) => {
      var C = ob(), V = Xe(C), _e = f(V), Te = p(V, 2), st = f(Te), ut = p(Te, 2);
      Dv(ut, {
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
        onfiles: Oe
      });
      var xt = p(ut, 2);
      {
        var dt = (Ut) => {
          _1(Ut, {});
        };
        te(xt, (Ut) => {
          n(fe).name === "dimensions" && Ut(dt);
        });
      }
      var bt = p(xt, 2);
      {
        var Ft = (Ut) => {
          var Tn = tb(), Vn = f(Tn), vr = f(Vn), un = p(Vn, 2), kn = f(un);
          {
            var Sn = (Mn) => {
              var lr = Jt("Already excluded.");
              k(Mn, lr);
            }, Xn = (Mn) => {
              var lr = Jt();
              q(
                (ns, rs) => j(lr, `Saves ${ns ?? ""} exclude ${n(gt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${rs ?? ""}`),
                [
                  () => pt(n(gt).length),
                  () => n(gt).length < n(v).size ? ` ${pt(n(v).size - n(gt).length)} already excluded.` : ""
                ]
              ), k(Mn, lr);
            };
            te(kn, (Mn) => {
              n(gt).length ? Mn(Xn, -1) : Mn(Sn);
            });
          }
          var ar = p(un, 2), sr = f(ar), or = p(ar, 2);
          q(
            (Mn, lr) => {
              j(vr, `${Mn ?? ""} ticked`), ar.disabled = n(E) || !n(gt).length, j(sr, lr), or.disabled = n(E);
            },
            [
              () => pt(n(v).size),
              () => n(E) ? "Saving…" : `Exclude ${pt(n(gt).length)}`
            ]
          ), ee("click", ar, Ge), ee("click", or, Qe), k(Ut, Tn);
        };
        te(bt, (Ut) => {
          n(v).size && Ut(Ft);
        });
      }
      var gn = p(bt, 2);
      {
        let Ut = /* @__PURE__ */ Y(() => n(S) === n(d) ? n(g) : null);
        L1(gn, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(fe);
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
          onedit: tt,
          onconfirm: Ye,
          onclear: Ne
        });
      }
      var Yt = p(gn, 2);
      {
        var cn = (Ut) => {
          var Tn = nb(), Vn = f(Tn), vr = f(Vn);
          {
            var un = (Sn) => {
              var Xn = Jt("No kept files match.");
              k(Sn, Xn);
            }, kn = (Sn) => {
              var Xn = Jt();
              q((ar) => j(Xn, `${ar ?? ""} files${n(L).loading ? " · loading…" : ""}`), [() => pt(n(L).total ?? n(L).count)]), k(Sn, Xn);
            };
            te(vr, (Sn) => {
              n(L).exhausted && !n(L).count ? Sn(un) : Sn(kn, -1);
            });
          }
          k(Ut, Tn);
        }, rr = (Ut) => {
          var Tn = sb(), Vn = f(Tn);
          {
            var vr = (kn) => {
              var Sn = rb();
              k(kn, Sn);
            }, un = (kn) => {
              var Sn = ab(), Xn = Xe(Sn), ar = f(Xn), sr = p(Xn, 2), or = f(sr);
              q(() => {
                j(ar, `${n(fe).prompt ?? ""} on the left`), j(or, `Its files appear here${n(fe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            te(Vn, (kn) => {
              n(fe).sheet === !1 ? kn(vr) : kn(un, -1);
            });
          }
          k(Ut, Tn);
        };
        te(Yt, (Ut) => {
          n(Ae) ? Ut(cn) : Ut(rr, -1);
        });
      }
      q(() => {
        j(_e, n(fe).title), j(st, n(fe).blurb);
      }), k(m, C);
    };
    te(Qa, (m) => {
      n(o) === "triage" && m(Os);
    });
  }
  var ma = p(Qa, 2);
  {
    var Po = (m) => {
      var C = On(), V = Xe(C);
      oo(V, () => n(o), (_e) => {
        {
          let Te = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(et) : ""), st = /* @__PURE__ */ Y(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), ut = /* @__PURE__ */ Y(() => n(o) === "triage"), xt = /* @__PURE__ */ Y(() => n(o) === "grid" && n(Ue)), dt = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(wt) : "plain"), bt = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(me) : void 0), Ft = /* @__PURE__ */ Y(() => !n(ie)), gn = /* @__PURE__ */ Y(() => n(o) === "grid" && n($) ? n(X) : null), Yt = /* @__PURE__ */ Y(() => n(o) === "grid" ? Ps : null);
          yn(
            $i(_e, {
              get key() {
                return n(nt);
              },
              get grouped() {
                return n(Te);
              },
              fetchPage: Wt,
              get total() {
                return n(st);
              },
              get triage() {
                return n(ut);
              },
              get excludedDirs() {
                return n(_t);
              },
              get selecting() {
                return n(xt);
              },
              get selectedKeys() {
                return n(Le);
              },
              get look() {
                return n(dt);
              },
              get tall() {
                return n(bt);
              },
              get active() {
                return n(Ft);
              },
              get dated() {
                return n(gn);
              },
              get dates() {
                return n(K);
              },
              onDay: bn,
              get onMenu() {
                return n(Yt);
              },
              onActivate: je,
              onOverride: kt,
              onExcludeFolder: ht,
              onSweepStart: Gt,
              onSweepMove: Kt,
              onSweepEnd: Bt,
              onState: (cn) => x(L, { ...n(L), ...G(cn) }, !0)
            }),
            (cn) => x(de, cn, !0),
            () => n(de)
          );
        }
      }), k(m, C);
    };
    te(ma, (m) => {
      (n(Ae) || n(o) === "grid") && m(Po);
    });
  }
  var Vr = p(ma, 2);
  {
    var Ls = (m) => {
      var C = db(), V = f(C);
      {
        var _e = (xt) => {
          var dt = lb(), bt = p(Xe(dt), 2);
          ee("click", bt, Ka), k(xt, dt);
        }, Te = (xt) => {
          var dt = ib(), bt = p(Xe(dt), 2);
          ee("click", bt, () => x(D, {}, !0)), k(xt, dt);
        }, st = /* @__PURE__ */ Y(() => Object.values(n(D)).some((xt) => xt.length)), ut = (xt) => {
          var dt = ub(), bt = p(Xe(dt), 2);
          {
            var Ft = (gn) => {
              var Yt = cb();
              ee("click", Yt, () => location.assign("/add")), k(gn, Yt);
            };
            te(bt, (gn) => {
              dn || gn(Ft);
            });
          }
          k(xt, dt);
        };
        te(V, (xt) => {
          n(ie) ? xt(_e) : n(st) ? xt(Te, 1) : xt(ut, -1);
        });
      }
      k(m, C);
    };
    te(Vr, (m) => {
      n(o) === "grid" && n(xe).total === 0 && !n(xe).loading && m(Ls);
    });
  }
  var Ns = p(Vr, 2);
  {
    var $a = (m) => {
      {
        let C = /* @__PURE__ */ Y(() => JSON.stringify(n(Je)));
        yn(
          $i(m, {
            get key() {
              return n(C);
            },
            get grouped() {
              return n(et);
            },
            fetchPage: Kr,
            get look() {
              return n(wt);
            },
            get tall() {
              return n(me);
            },
            onMenu: Ps,
            onActivate: je,
            onState: (V) => x(we, { ...n(we), ...G(V) }, !0)
          }),
          (V) => x(ne, V, !0),
          () => n(ne)
        );
      }
    };
    te(Ns, (m) => {
      n(ie) && m($a);
    });
  }
  var es = p(Xa, 2);
  {
    var Is = (m) => {
      {
        let C = /* @__PURE__ */ Y(() => dn ? null : n(ce).name), V = /* @__PURE__ */ Y(() => n(ie) ? null : (Te) => va({ photo: Te }, n(ce).at)), _e = /* @__PURE__ */ Y(() => dn ? null : xn);
        v1(m, {
          get frames() {
            return n(ce).frames;
          },
          get cover() {
            return n(ce).cover;
          },
          get origin() {
            return n(ce).origin;
          },
          get prints() {
            return n(ce).prints;
          },
          get name() {
            return n(C);
          },
          get still() {
            return n(ce).still;
          },
          get fixing() {
            return n(Gn);
          },
          onfix: Ya,
          caption: zs,
          get onsameday() {
            return n(V);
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
          onclose: ze
        });
      }
    };
    te(es, (m) => {
      n(ce) && m(Is);
    });
  }
  var Ds = p(es, 2);
  {
    var Fs = (m) => {
      {
        let C = /* @__PURE__ */ Y(() => Ao(n(Ie)));
        nu(m, {
          get x() {
            return n(Ie).x;
          },
          get y() {
            return n(Ie).y;
          },
          get items() {
            return n(C);
          },
          onclose: da
        });
      }
    };
    te(Ds, (m) => {
      n(Ie) && m(Fs);
    });
  }
  var ts = p(Ds, 2);
  let _;
  var T = f(ts);
  {
    var O = (m) => {
      {
        let C = /* @__PURE__ */ Y(() => n(z)?.text), V = /* @__PURE__ */ Y(() => n(z)?.retries.size ? { label: "Try again", run: le } : null);
        rc(m, {
          error: !0,
          get text() {
            return n(C);
          },
          get action() {
            return n(V);
          },
          onclose: () => x(z, null)
        });
      }
    };
    te(T, (m) => {
      n(z) && m(O);
    });
  }
  var I = p(T, 2);
  {
    var Z = (m) => {
      var C = On(), V = Xe(C);
      oo(V, () => n(B), (_e) => {
        {
          let Te = /* @__PURE__ */ Y(() => n(B)?.text), st = /* @__PURE__ */ Y(() => n(B)?.undo ? { label: "Undo", run: n(B).undo } : null);
          rc(_e, {
            get text() {
              return n(Te);
            },
            get action() {
              return n(st);
            },
            onclose: () => x(B, null)
          });
        }
      }), k(m, C);
    };
    te(I, (m) => {
      n(B) && m(Z);
    });
  }
  q(() => {
    pa = He(Xa, 1, "shell", null, pa, { bare: n(o) === "grid" }), _ = He(ts, 1, "status", null, _, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ce) || n(Ue) && !n(ie))
    });
  }), k(t, Ga), Tt();
}
Ot(["click"]);
var vb = /* @__PURE__ */ R('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), gb = /* @__PURE__ */ R('<img class="whole svelte-1v0n1ex" alt=""/>'), pb = /* @__PURE__ */ R('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Ru(t, e) {
  Et(e, !0);
  let r = se(e, "marked", 19, () => /* @__PURE__ */ new Set()), a = se(e, "onpress", 3, () => {
  }), s = se(e, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ re(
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
  zt(() => () => clearTimeout(i));
  var d = pb();
  Rt("scroll", Qt, u);
  var v = Xe(d);
  mt(v, 23, () => e.faces, (S) => S.id, (S, b, w) => {
    var M = vb();
    let y;
    var E = f(M);
    q(
      (P, L, z) => {
        ue(M, "aria-pressed", P), ue(M, "aria-label", `Face ${n(w) + 1}${L ?? ""}`), y = He(M, 1, "svelte-1v0n1ex", null, y, z), ue(E, "src", `/f/${n(b).id ?? ""}`);
      },
      [
        () => r().has(n(b).id),
        () => r().has(n(b).id) ? `, ${s()}` : "",
        () => ({ marked: r().has(n(b).id) })
      ]
    ), ee("click", M, () => a()(n(b))), Rt("pointerenter", M, (P) => c(P, n(b))), Rt("pointerleave", M, u), k(S, M);
  });
  var h = p(v, 2);
  {
    var g = (S) => {
      var b = gb();
      let w;
      q(
        (M) => {
          ue(b, "src", M), w = Nt(b, "", w, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => Ma(n(l).s)]
      ), k(S, b);
    };
    te(h, (S) => {
      n(l) && S(g);
    });
  }
  k(t, d), Tt();
}
Ot(["click"]);
const ac = 40;
function mb(t) {
  return {
    likely: t.filter((e) => e.friend && !e.animal),
    pets: t.filter((e) => e.friend && e.animal),
    others: t.filter((e) => !e.friend)
  };
}
const jr = (t) => t.trim().split(/\s+/).join(" ");
function bb(t, e, r, a) {
  return a.size ? { action: "name", name: jr(t), faces: r.filter((s) => !a.has(s.id)).map((s) => s.id) } : { action: "name", name: jr(t), grp: e.grp };
}
const _b = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function wb(t) {
  return _b.map((e) => ({ ...e, faces: t.filter((r) => r.level === e.level) })).filter((e) => e.faces.length);
}
function Pu(t, e) {
  const r = new Set(t);
  return r.delete(e) || r.add(e), r;
}
var yb = /* @__PURE__ */ R('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), xb = /* @__PURE__ */ R('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), kb = /* @__PURE__ */ R('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function sc(t, e) {
  Et(e, !0);
  let r = se(e, "busy", 3, !1), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ re(At(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (n(s)) {
      x(s, null), x(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      x(s, (await Dt.faces({ grp: e.group.grp })).faces, !0);
    } catch (z) {
      e.onfail(z);
    }
  }
  function i(z) {
    z.preventDefault(), jr(n(a)) && n(o).size < (n(s)?.length ?? 1 / 0) && e.onanswer(bb(n(a), e.group, n(s) ?? [], n(o)));
  }
  var c = kb(), u = f(c);
  mt(u, 20, () => e.group.faces.slice(0, 8), (z) => z, (z, F) => {
    var B = yb();
    q(() => ue(B, "src", `/f/${F ?? ""}`)), k(z, B);
  });
  var d = p(u, 2), v = f(d), h = p(v, 2), g = p(d, 2), S = f(g), b = f(S), w = p(S, 2), M = f(w), y = p(w, 2), E = f(y), P = p(g, 2);
  {
    var L = (z) => {
      var F = xb(), B = f(F), H = f(B), A = p(B, 2);
      Ru(A, {
        get faces() {
          return n(s);
        },
        get marked() {
          return n(o);
        },
        word: "left out",
        onpress: (N) => x(o, Pu(n(o), N.id), !0)
      }), q((N) => j(H, N), [
        () => n(o).size ? `${pt(n(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), k(z, F);
    };
    te(P, (z) => {
      n(s) && z(L);
    });
  }
  q(
    (z, F) => {
      ue(v, "placeholder", e.group.animal ? `Which ${e.group.animal} is this?` : "Who is this?"), ue(v, "aria-label", `Name of this ${e.group.animal ?? "person" ?? ""}, in ${e.group.photos ?? ""} photos`), h.disabled = z, j(b, `${F ?? ""} ${e.group.photos === 1 ? "photo" : "photos"}`), ue(w, "aria-expanded", n(s) !== null), j(M, n(s) ? "Hide them" : "See them all"), y.disabled = r(), j(E, e.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => r() || !jr(n(a)),
      () => pt(e.group.photos)
    ]
  ), Rt("submit", d, i), ws(v, () => n(a), (z) => x(a, z)), ee("click", w, l), ee("click", y, () => e.onanswer({ action: "nobody", grp: e.group.grp })), k(t, c), Tt();
}
Ot(["click"]);
var Sb = /* @__PURE__ */ R('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Mb = /* @__PURE__ */ R('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Eb = /* @__PURE__ */ R('<p class="svelte-16n09hc">Loading…</p>'), Tb = /* @__PURE__ */ R('<p class="svelte-16n09hc"> </p>'), Ab = /* @__PURE__ */ R('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Rb = /* @__PURE__ */ R('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Pb = /* @__PURE__ */ R("<button> </button>"), zb = /* @__PURE__ */ R('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Cb = /* @__PURE__ */ R('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Ob = /* @__PURE__ */ R('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Lb(t, e) {
  Et(e, !0);
  let r = se(e, "busy", 3, !1), a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(At(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ re(""), l = /* @__PURE__ */ re(""), i = /* @__PURE__ */ re(!1);
  zt(() => {
    e.version;
    const A = e.person.id;
    let N = !0;
    return Dt.faces({ person: A }).then(
      (D) => {
        if (!N) return;
        x(a, D.faces);
        const X = new Set(n(a).map(($) => $.id));
        x(s, new Set([...n(s)].filter(($) => X.has($))), !0);
      },
      (D) => N && e.onfail(D)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ Y(() => wb(n(a) ?? [])), u = (A) => x(s, Pu(n(s), A.id), !0);
  async function d(A) {
    await e.onanswer(A) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function v(A) {
    A.preventDefault();
    const N = jr(n(l));
    if (!N || N === e.person.name) return x(i, !1);
    const D = e.people.find((X) => X.id !== e.person.id && X.name.toLowerCase() === N.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${e.person.name} and ${D.name} one person?`) || await e.onanswer({ action: "rename", person: e.person.id, name: N }) && x(i, !1);
  }
  function h() {
    confirm(`Remove the name ${e.person.name}? Their photos stay. The faces go back to being unnamed.`) && e.onanswer({ action: "forget", person: e.person.id });
  }
  const g = (A) => e.onanswer({ action: "yes", person: e.person.id, faces: A });
  var S = Ob(), b = Xe(S), w = f(b);
  {
    var M = (A) => {
      var N = Sb(), D = f(N);
      xl(D);
      var X = p(D, 2), $ = p(X, 2);
      q(() => X.disabled = r()), Rt("submit", N, v), ws(D, () => n(l), (ke) => x(l, ke)), ee("click", $, () => x(i, !1)), k(A, N);
    }, y = (A) => {
      var N = Mb(), D = Xe(N), X = f(D), $ = p(D, 2), ke = f($), U = p($, 2), K = p(U, 2);
      q(
        (W) => {
          j(X, e.person.name), j(ke, `See ${W ?? ""} ${e.person.photos === 1 ? "photo" : "photos"}`), K.disabled = r();
        },
        [() => pt(e.person.photos)]
      ), ee("click", $, () => location.assign(`/?person=${e.person.id}`)), ee("click", U, () => (x(l, e.person.name, !0), x(i, !0))), ee("click", K, h), k(A, N);
    };
    te(w, (A) => {
      n(i) ? A(M) : A(y, -1);
    });
  }
  var E = p(b, 2);
  {
    var P = (A) => {
      var N = Eb();
      k(A, N);
    }, L = (A) => {
      var N = Tb(), D = f(N);
      q(() => j(D, `No faces are ${e.person.name ?? ""}’s any more.`)), k(A, N);
    }, z = (A) => {
      var N = Rb(), D = Xe(N);
      mt(D, 21, () => n(c), (ke) => ke.level, (ke, U) => {
        var K = Ab(), W = f(K), me = p(W), ce = f(me);
        q(
          (de) => {
            j(W, `${n(U).title ?? ""} `), j(ce, de);
          },
          [() => pt(n(U).faces.length)]
        ), ee("click", K, () => document.getElementById(n(U).level)?.scrollIntoView({ behavior: "smooth" })), k(ke, K);
      });
      var X = p(D, 2), $ = f(X);
      q(() => j($, `Press the ones that are not ${e.person.name ?? ""}.`)), k(A, N);
    };
    te(E, (A) => {
      n(a) === null ? A(P) : n(c).length ? A(z, -1) : A(L, 1);
    });
  }
  var F = p(E, 2);
  mt(F, 17, () => n(c), (A) => A.level, (A, N) => {
    const D = /* @__PURE__ */ Y(() => n(N).faces.filter((ie) => !n(s).has(ie.id)).map((ie) => ie.id));
    var X = zb(), $ = f(X), ke = f($), U = f(ke), K = p(ke, 2);
    {
      var W = (ie) => {
        var ne = Pb(), we = f(ne);
        q(() => {
          ne.disabled = r() || !n(D).length, j(we, n(D).length < n(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), ee("click", ne, () => g(n(D))), k(ie, ne);
      };
      te(K, (ie) => {
        n(N).level !== "said" && ie(W);
      });
    }
    var me = p($, 2), ce = f(me), de = p(me, 2);
    Ru(de, {
      get faces() {
        return n(N).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: u
    }), q(() => {
      ue(X, "id", n(N).level), j(U, n(N).title), j(ce, n(N).about);
    }), k(A, X);
  });
  var B = p(F, 2);
  {
    var H = (A) => {
      var N = Cb(), D = f(N), X = f(D), $ = p(D, 2), ke = f($), U = p($, 2), K = p(U, 2), W = p(K, 2);
      q(
        (me, ce) => {
          j(X, me), $.disabled = r(), j(ke, `Not ${e.person.name ?? ""}`), K.disabled = ce;
        },
        [
          () => pt(n(s).size),
          () => r() || !jr(n(o))
        ]
      ), Rt("submit", N, (me) => {
        me.preventDefault(), jr(n(o)) && d({
          action: "name",
          name: jr(n(o)),
          faces: [...n(s)]
        });
      }), ee("click", $, () => d({
        action: "not",
        person: e.person.id,
        faces: [...n(s)]
      })), ws(U, () => n(o), (me) => x(o, me)), ee("click", W, () => x(s, /* @__PURE__ */ new Set(), !0)), k(A, N);
    };
    te(B, (A) => {
      n(s).size && A(H);
    });
  }
  k(t, S), Tt();
}
Ot(["click"]);
var Nb = /* @__PURE__ */ R("<option></option>"), Ib = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert"> </p>'), Db = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Fb = /* @__PURE__ */ R('<p class="svelte-1rro77u">Loading…</p>'), jb = /* @__PURE__ */ R('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Bb = /* @__PURE__ */ R('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), qb = /* @__PURE__ */ R('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Hb = /* @__PURE__ */ R('<span class="blank svelte-1rro77u"></span>'), Yb = /* @__PURE__ */ R('<span class="unsure svelte-1rro77u"> </span>'), Ub = /* @__PURE__ */ R('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Wb = /* @__PURE__ */ R('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Kb = /* @__PURE__ */ R('<div class="end svelte-1rro77u"><button> </button></div>'), Gb = /* @__PURE__ */ R('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Vb = /* @__PURE__ */ R("<button>Show more</button>"), Xb = /* @__PURE__ */ R("<button> </button>"), Zb = /* @__PURE__ */ R('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Jb = /* @__PURE__ */ R('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Qb(t, e) {
  Et(e, !0);
  const r = 4;
  let a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(""), o = /* @__PURE__ */ re(!1), l = /* @__PURE__ */ re(0), i = /* @__PURE__ */ re(At(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ re(At(ac)), u = /* @__PURE__ */ re(!1), d = /* @__PURE__ */ re(!1);
  const v = /* @__PURE__ */ Y(() => n(a)?.people.find((U) => U.id === n(i)) ?? null), h = /* @__PURE__ */ Y(() => mb(n(a)?.groups ?? [])), g = /* @__PURE__ */ Y(() => n(u) ? [...n(h).likely, ...n(h).others] : n(h).likely), S = (U) => x(s, U.message, !0);
  let b = 0;
  async function w() {
    clearTimeout(b);
    try {
      x(a, await Dt.people()), Ac(l);
    } catch (U) {
      S(U);
    }
    n(a)?.matching && (b = setTimeout(w, 1200));
  }
  async function M(U) {
    if (n(o)) return !1;
    x(o, !0), x(s, "");
    try {
      const { person: K } = await Dt.name(U);
      return await w(), U.action === "rename" && y(K, !0), !0;
    } catch (K) {
      return S(K), !1;
    } finally {
      x(o, !1);
    }
  }
  function y(U, K = !1) {
    const W = U ? `/people?who=${U}` : "/people";
    K ? history.replaceState(null, "", W) : history.pushState(null, "", W), x(i, U, !0), scrollTo(0, 0);
  }
  vn(() => (w(), () => clearTimeout(b))), zt(() => {
    document.title = n(v) ? `${n(v).name} · People` : "People";
  });
  var E = Jb();
  Rt("popstate", Qt, () => x(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var P = Xe(E);
  Fl(P, { title: "People" });
  var L = p(P, 2);
  mt(L, 21, () => n(a)?.people ?? [], (U) => U.id, (U, K) => {
    var W = Nb(), me = {};
    q(() => {
      me !== (me = n(K).name) && (W.value = (W.__value = n(K).name) ?? "");
    }), k(U, W);
  });
  var z = p(L, 2), F = f(z);
  {
    var B = (U) => {
      var K = Ib(), W = f(K);
      q(() => j(W, `That did not work: ${n(s) ?? ""}`)), k(U, K);
    };
    te(F, (U) => {
      n(s) && U(B);
    });
  }
  var H = p(F, 2);
  {
    var A = (U) => {
      var K = Db();
      k(U, K);
    };
    te(H, (U) => {
      n(a)?.failed && U(A);
    });
  }
  var N = p(H, 2);
  {
    var D = (U) => {
      var K = On(), W = Xe(K);
      {
        var me = (ce) => {
          var de = Fb();
          k(ce, de);
        };
        te(W, (ce) => {
          n(s) || ce(me);
        });
      }
      k(U, K);
    }, X = (U) => {
      var K = jb();
      k(U, K);
    }, $ = (U) => {
      var K = Bb(), W = Xe(K), me = p(W, 2);
      oo(me, () => n(v).id, (ce) => {
        Lb(ce, {
          get person() {
            return n(v);
          },
          get people() {
            return n(a).people;
          },
          get version() {
            return n(l);
          },
          get busy() {
            return n(o);
          },
          onanswer: M,
          onfail: S
        });
      }), ee("click", W, () => y(null)), k(U, K);
    }, ke = (U) => {
      var K = Zb(), W = Xe(K);
      {
        var me = (Ae) => {
          var Ee = Wb();
          mt(Ee, 21, () => n(a).people, (qe) => qe.id, (qe, We) => {
            var Je = Ub(), ot = f(Je);
            {
              var wt = (_t) => {
                var Lt = qb();
                q(() => ue(Lt, "src", `/f/${n(We).face ?? ""}`)), k(_t, Lt);
              }, Le = (_t) => {
                var Lt = Hb();
                k(_t, Lt);
              };
              te(ot, (_t) => {
                n(We).face ? _t(wt) : _t(Le, -1);
              });
            }
            var Ve = p(ot, 2), et = f(Ve), it = p(Ve, 2), nt = f(it), De = p(it, 2);
            {
              var gt = (_t) => {
                var Lt = Yb(), Q = f(Lt);
                q((le) => j(Q, `${le ?? ""} to check`), [() => pt(n(We).unsure)]), k(_t, Lt);
              };
              te(De, (_t) => {
                n(We).unsure && _t(gt);
              });
            }
            q(
              (_t) => {
                j(et, n(We).name), j(nt, `${_t ?? ""} ${n(We).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(n(We).photos)]
            ), ee("click", Je, () => y(n(We).id)), k(qe, Je);
          }), k(Ae, Ee);
        };
        te(W, (Ae) => {
          n(a).people.length && Ae(me);
        });
      }
      var ce = p(W, 2);
      {
        var de = (Ae) => {
          var Ee = Gb(), qe = p(f(Ee), 4);
          mt(qe, 17, () => n(h).pets.slice(0, n(d) ? void 0 : r), (ot) => ot.grp, (ot, wt) => {
            sc(ot, {
              get group() {
                return n(wt);
              },
              get busy() {
                return n(o);
              },
              onanswer: M,
              onfail: S
            });
          });
          var We = p(qe, 2);
          {
            var Je = (ot) => {
              var wt = Kb(), Le = f(wt), Ve = f(Le);
              q((et) => j(Ve, `Show all ${et ?? ""}`), [() => pt(n(h).pets.length)]), ee("click", Le, () => x(d, !0)), k(ot, wt);
            };
            te(We, (ot) => {
              n(h).pets.length > r && !n(d) && ot(Je);
            });
          }
          k(Ae, Ee);
        };
        te(ce, (Ae) => {
          n(h).pets.length && Ae(de);
        });
      }
      var ie = p(ce, 2), ne = f(ie), we = f(ne), Re = p(ne, 2), xe = f(Re);
      {
        var Me = (Ae) => {
          var Ee = Jt("Finding more photos of the people you named…");
          k(Ae, Ee);
        }, Ie = (Ae) => {
          var Ee = Jt();
          q((qe) => j(Ee, `${qe ?? ""} ${n(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(n(h).likely.length)]), k(Ae, Ee);
        }, Ue = (Ae) => {
          var Ee = Jt("Everybody you seem to know has a name.");
          k(Ae, Ee);
        };
        te(xe, (Ae) => {
          n(a).matching ? Ae(Me) : n(h).likely.length ? Ae(Ie, 1) : Ae(Ue, -1);
        });
      }
      var he = p(Re, 2);
      mt(he, 17, () => n(g).slice(0, n(c)), (Ae) => Ae.grp, (Ae, Ee) => {
        sc(Ae, {
          get group() {
            return n(Ee);
          },
          get busy() {
            return n(o);
          },
          onanswer: M,
          onfail: S
        });
      });
      var Se = p(he, 2), ae = f(Se);
      {
        var fe = (Ae) => {
          var Ee = Vb();
          ee("click", Ee, () => x(c, n(c) + ac)), k(Ae, Ee);
        };
        te(ae, (Ae) => {
          n(g).length > n(c) && Ae(fe);
        });
      }
      var Be = p(ae, 2);
      {
        var at = (Ae) => {
          var Ee = Xb(), qe = f(Ee);
          q((We) => j(qe, `Include ${We ?? ""} who look like strangers`), [() => pt(n(h).others.length)]), ee("click", Ee, () => x(u, !0)), k(Ae, Ee);
        };
        te(Be, (Ae) => {
          n(h).others.length && !n(u) && Ae(at);
        });
      }
      q(() => j(we, n(a).people.length ? "Who else is here" : "Who is here")), k(U, K);
    };
    te(N, (U) => {
      n(a) === null ? U(D) : n(a).ready ? n(v) ? U($, 2) : U(ke, -1) : U(X, 1);
    });
  }
  k(t, E), Tt();
}
Ot(["click"]);
Ph();
Ol();
const $b = { "/add": Av, "/people": Qb };
tf($b[location.pathname] ?? hb, { target: document.getElementById("app") });
