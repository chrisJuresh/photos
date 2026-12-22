var ks = Array.isArray, wi = Array.prototype.indexOf, ba = Array.prototype.includes, Aa = Array.from, yi = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, xi = Object.getOwnPropertyDescriptors, ki = Object.prototype, Si = Array.prototype, Go = Object.getPrototypeOf, no = Object.isExtensible;
function Ei(e) {
  return typeof e == "function";
}
const Sn = () => {
};
function Ti(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Xo() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Mi(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Tr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const zt = 2, Rr = 4, Ra = 8, Vo = 1 << 24, ln = 16, fn = 32, zn = 64, as = 128, cn = 512, Nt = 1024, Lt = 2048, yn = 4096, Xt = 8192, tn = 16384, dr = 32768, ss = 1 << 25, Vn = 65536, ma = 1 << 17, Ai = 1 << 18, Ir = 1 << 19, Ri = 1 << 20, Tn = 1 << 25, cr = 65536, wa = 1 << 21, Mr = 1 << 22, Xn = 1 << 23, sr = Symbol("$state"), Pi = Symbol("legacy props"), Ci = Symbol(""), Jo = Symbol("attributes"), os = Symbol("class"), ls = Symbol("style"), is = Symbol("text"), pa = Symbol("form reset"), na = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Oi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ni(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Li() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ji(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ii(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Fi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Di(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function qi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Bi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Hi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ui() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Yi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Wi = 1, Ki = 2, Qo = 4, Gi = 8, Xi = 16, Vi = 1, Ji = 4, Qi = 8, Zi = 16, $i = 1, ec = 2, tc = 4, Zo = 1, nc = 2, Ot = Symbol("uninitialized"), rc = "http://www.w3.org/1999/xhtml";
function ac() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function sc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function oc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function $o(e) {
  return e === this.v;
}
function lc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function el(e) {
  return !lc(e, this.v);
}
let Wt = null;
function Pr(e) {
  Wt = e;
}
function dt(e, t = !1, r) {
  Wt = {
    p: Wt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Xe
    ),
    l: null
  };
}
function ft(e) {
  var t = (
    /** @type {ComponentContext} */
    Wt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      bl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Wt = t.p, e ?? /** @type {T} */
  {};
}
function tl() {
  return !0;
}
let nr = [];
function nl() {
  var e = nr;
  nr = [], Ti(e);
}
function _n(e) {
  if (nr.length === 0 && !Vr) {
    var t = nr;
    queueMicrotask(() => {
      t === nr && nl();
    });
  }
  nr.push(e);
}
function ic() {
  for (; nr.length > 0; )
    nl();
}
function rl(e) {
  var t = Xe;
  if (t === null)
    return Je.f |= Xn, e;
  if ((t.f & dr) === 0 && (t.f & Rr) === 0)
    throw e;
  Gn(e, t);
}
function Gn(e, t) {
  if (!(t !== null && (t.f & tn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & as) !== 0) {
        if ((t.f & dr) === 0)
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
const cc = -7169;
function Et(e, t) {
  e.f = e.f & cc | t;
}
function Ss(e) {
  (e.f & cn) !== 0 || e.deps === null ? Et(e, Nt) : Et(e, yn);
}
function al(e) {
  if (e !== null)
    for (const t of e)
      (t.f & zt) === 0 || (t.f & cr) === 0 || (t.f ^= cr, al(
        /** @type {Derived} */
        t.deps
      ));
}
function sl(e, t, r) {
  (e.f & Lt) !== 0 ? t.add(e) : (e.f & yn) !== 0 && r.add(e), al(e.deps), Et(e, Nt);
}
let ua = !1;
function uc(e) {
  var t = ua;
  try {
    return ua = !1, [e(), ua];
  } finally {
    ua = t;
  }
}
function dc(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, _n(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let ro = !1;
function fc() {
  ro || (ro = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[pa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function vc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  aa(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function Cn(e) {
  var t = Je, r = Xe;
  vn(null), Rn(null);
  try {
    return e();
  } finally {
    vn(t), Rn(r);
  }
}
function hc(e, t, r, a = r) {
  e.addEventListener(t, () => Cn(r));
  const s = (
    /** @type {any} */
    e[pa]
  );
  s ? e[pa] = () => {
    s(), a(!0);
  } : e[pa] = () => a(!0), fc();
}
function pc(e) {
  let t = 0, r = ur(0), a;
  return () => {
    Rs() && (n(r), Pa(() => (t === 0 && (a = Gt(() => e(() => Jr(r)))), t += 1, () => {
      _n(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Jr(r));
      });
    })));
  };
}
var gc = Vn | Ir;
function _c(e, t, r, a) {
  new bc(e, t, r, a);
}
class bc {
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
  #r = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #p = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #g = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #b = pc(() => (this.#d = ur(this.#p), () => {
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
      var i = (
        /** @type {Effect} */
        Xe
      );
      i.b = this, i.f |= as, a(o);
    }, this.parent = /** @type {Effect} */
    Xe.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = sa(() => {
      this.#v();
    }, gc);
  }
  #_() {
    try {
      this.#o = on(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    _n(s), r && (this.#i = on(() => {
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
  #m(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        oc();
        return;
      }
      r = !0, a && Yi(), this.#i !== null && lr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (i) {
        Gn(i, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = on(() => t(this.#e)), _n(() => {
      var r = this.#s = document.createDocumentFragment(), a = Dn();
      r.append(a), this.#o = this.#h(() => on(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, lr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ue
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = on(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Cs(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = on(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ue
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    sl(t, this.#f, this.#g);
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
    var r = Xe, a = Je, s = Wt;
    Rn(this.#a), vn(this.#a), Pr(this.#a.ctx);
    try {
      return Jn.ensure(), t();
    } catch (o) {
      return rl(o), null;
    } finally {
      Rn(r), vn(a), Pr(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && lr(this.#n, () => {
      this.#n = null;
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, _n(() => {
      this.#u = !1, this.#d && Cr(this.#d, this.#p);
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
    Ue?.is_fork ? (this.#o && Ue.skip_effect(this.#o), this.#n && Ue.skip_effect(this.#n), this.#i && Ue.skip_effect(this.#i), Ue.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Zt(this.#o), this.#o = null), this.#n && (Zt(this.#n), this.#n = null), this.#i && (Zt(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: i } = this.#m(s);
      i(), r && (this.#i = this.#h(() => {
        try {
          return on(() => {
            var c = (
              /** @type {Effect} */
              Xe
            );
            c.b = this, c.f |= as, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Gn(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    _n(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Gn(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Gn(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function mc(e, t, r, a) {
  const s = Zr;
  var o = e.filter((h) => !h.settled), i = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(i);
    return;
  }
  var c = (
    /** @type {Effect} */
    Xe
  ), l = wc(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((h) => h.promise)) : null;
  function f(h) {
    if ((c.f & tn) === 0) {
      l();
      try {
        a([...i, ...h]);
      } catch (m) {
        Gn(m, c);
      }
      ya();
    }
  }
  var p = ol();
  if (r.length === 0) {
    u.then(() => f([])).finally(p);
    return;
  }
  function b() {
    Promise.all(r.map((h) => /* @__PURE__ */ yc(h))).then(f).catch((h) => Gn(h, c)).finally(p);
  }
  u ? u.then(() => {
    l(), b(), ya();
  }) : b();
}
function wc() {
  var e = (
    /** @type {Effect} */
    Xe
  ), t = Je, r = Wt, a = (
    /** @type {Batch} */
    Ue
  );
  return function(o = !0) {
    Rn(e), vn(t), Pr(r), o && (e.f & tn) === 0 && (a?.activate(), a?.apply());
  };
}
function ya(e = !0) {
  Rn(null), vn(null), Pr(null), e && Ue?.deactivate();
}
function ol() {
  var e = (
    /** @type {Effect} */
    Xe
  ), t = e.b, r = (
    /** @type {Batch} */
    Ue
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Zr(e) {
  var t = zt | Lt;
  return Xe !== null && (Xe.f |= Ir), {
    ctx: Wt,
    deps: null,
    effects: null,
    equals: $o,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ot
    ),
    wv: 0,
    parent: Xe,
    ac: null
  };
}
const Yr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function yc(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    Xe
  );
  a === null && Li();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ur(
    /** @type {V} */
    Ot
  ), i = !Je, c = /* @__PURE__ */ new Set();
  return Fc(() => {
    var l = (
      /** @type {Effect} */
      Xe
    ), u = Xo();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (h) => {
        h !== na && u.reject(h);
      }).finally(ya);
    } catch (h) {
      u.reject(h), ya();
    }
    var f = (
      /** @type {Batch} */
      Ue
    );
    if (i) {
      if ((l.f & dr) !== 0)
        var p = ol();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(l)?.reject(Yr);
      else
        for (const h of c.values())
          h.reject(Yr);
      c.add(u), f.async_deriveds.set(l, u);
    }
    const b = (h, m = void 0) => {
      p?.(), c.delete(u), m !== Yr && (f.activate(), m ? (o.f |= Xn, Cr(o, m)) : ((o.f & Xn) !== 0 && (o.f ^= Xn), Cr(o, h)), f.deactivate());
    };
    u.promise.then(b, (h) => b(null, h || "unknown"));
  }), aa(() => {
    for (const l of c)
      l.reject(Yr);
  }), new Promise((l) => {
    function u(f) {
      function p() {
        f === s ? l(o) : u(s);
      }
      f.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function q(e) {
  const t = /* @__PURE__ */ Zr(e);
  return kl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Es(e) {
  const t = /* @__PURE__ */ Zr(e);
  return t.equals = el, t;
}
function xc(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Zt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Ts(e) {
  var t, r = Xe, a = e.parent;
  if (!qn && a !== null && e.v !== Ot && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (tn | Xt)) !== 0)
    return ac(), e.v;
  Rn(a);
  try {
    e.f &= ~cr, xc(e), t = Ml(e);
  } finally {
    Rn(r);
  }
  return t;
}
function ll(e) {
  var t = Ts(e);
  if (!e.equals(t) && (e.wv = El(), (!Ue?.is_fork || e.deps === null) && (Ue !== null ? (Ue.capture(e, t, !0), cs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Et(e, Nt);
    return;
  }
  qn || (bn !== null ? (Rs() || Ue?.is_fork) && bn.set(e, t) : Ss(e));
}
function kc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Cn(() => {
        t.ac.abort(na), t.ac = null;
      }), t.fn !== null && (t.teardown = Sn), $r(t, 0), Ps(t));
}
function il(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Or(t);
}
let Ha = null, _r = null, Ue = null, cs = null, bn = null, us = null, Vr = !1, Ua = !1, kr = null, ga = null;
var ao = 0;
let Sc = 1;
class Jn {
  id = Sc++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #r = null;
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
  #n = /* @__PURE__ */ new Map();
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
  #p = [];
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
  #g = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    _r === null ? Ha = _r = this : (_r.#t = this, this.#r = _r), _r = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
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
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#g.delete(t);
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
        Et(s, Lt), r(s);
      for (s of a.m)
        Et(s, yn), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, ao++ > 1e3 && (this.#h(), Tc());
    for (const l of this.#c)
      this.#u.delete(l), Et(l, Lt), this.schedule(l);
    for (const l of this.#u)
      Et(l, yn), this.schedule(l);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = kr = [], a = [], s = ga = [];
    for (const l of t)
      try {
        this.#y(l, r, a);
      } catch (u) {
        throw dl(l), this.#b() || this.discard(), u;
      }
    if (Ue = null, s.length > 0) {
      var o = Jn.ensure();
      for (const l of s)
        o.schedule(l);
    }
    if (kr = null, ga = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [l, u] of this.#f)
        ul(l, u);
      s.length > 0 && /** @type {unknown} */
      Ue.#_();
      return;
    }
    const i = this.#m();
    if (i) {
      this.#v(a), this.#v(r), i.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const l of this.#l) l(this);
    this.#l.clear(), cs = this, so(a), so(r), cs = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ue
    );
    if (this.#o === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const l = c;
        l.#s.push(...this.#s.filter((u) => !l.#s.includes(u)));
      } else
        c = this;
    c !== null && c.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= Nt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, i = (o & (fn | zn)) !== 0, c = i && (o & Nt) !== 0, l = c || (o & Xt) !== 0 || this.#f.has(s);
      if (!l && s.fn !== null) {
        i ? s.f ^= Nt : (o & Rr) !== 0 ? r.push(s) : oa(s) && ((o & ln) !== 0 && this.#u.add(s), Or(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var f = s.next;
        if (f !== null) {
          s = f;
          break;
        }
        s = s.parent;
      }
    }
  }
  #m() {
    for (var t = this.#r; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#r;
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
      if (s !== null && !((a.f & zt) !== 0 && (a.f & (Lt | yn)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & zt) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var i = (
              /** @type {Effect} */
              c
            );
            o & (Mr | ln) && !this.async_deriveds.has(i) && (this.#u.delete(i), Et(i, Lt), this.schedule(i));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), Ue = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      sl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Ot && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Xn) === 0 && (this.current.set(t, [r, a]), bn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    Ue = this;
  }
  deactivate() {
    Ue = null, bn = null;
  }
  flush() {
    try {
      Ua = !0, Ue = this, this.#_();
    } finally {
      ao = 0, us = null, kr = null, ga = null, Ua = !1, Ue = null, bn = null, or.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Yr);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let p = Ha; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [b, [h, m]] of this.current) {
        if (p.current.has(b)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(b)[0]
          );
          if (t && h !== a)
            p.current.set(b, [h, m]);
          else
            continue;
        }
        r.push(b);
      }
      if (t)
        for (const [b, h] of this.async_deriveds) {
          const m = p.async_deriveds.get(b);
          m && h.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...p.current.keys()].filter(
        (b) => !/** @type {[any, boolean]} */
        p.current.get(b)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((b) => !this.current.has(b));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const b of this.#g)
              p.unskip_effect(b, (h) => {
                (h.f & (ln | Mr)) !== 0 ? p.schedule(h) : p.#v([h]);
              });
          p.activate();
          var i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var l of r)
            cl(l, o, i, c);
          c = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([b, h]) => {
            const m = this.current.get(b);
            return m ? m[0] !== h[0] || m[1] !== h[1] : !0;
          }).map(([b]) => b);
          if (u.length > 0)
            for (const b of this.#p)
              (b.f & (tn | Xt | ma)) === 0 && Ms(b, u, c) && ((b.f & (Mr | ln)) !== 0 ? (Et(b, Lt), p.schedule(b)) : p.#c.add(b));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var f of p.#s)
              p.#y(f, [], []);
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
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, _n(() => {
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
    return (this.#i ??= Xo()).promise;
  }
  static ensure() {
    if (Ue === null) {
      const t = Ue = new Jn();
      !Ua && !Vr && _n(() => {
        t.#e || t.flush();
      });
    }
    return Ue;
  }
  apply() {
    {
      bn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (us = t, t.b?.is_pending && (t.f & (Rr | Ra | Vo)) !== 0 && (t.f & dr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (kr !== null && r === Xe && (Je === null || (Je.f & zt) === 0))
        return;
      if ((a & (zn | fn)) !== 0) {
        if ((a & Nt) === 0)
          return;
        r.f ^= Nt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Ha = r : t.#t = r, r === null ? _r = t : r.#r = t, this.linked = !1;
    }
  }
}
function Ec(e) {
  var t = Vr;
  Vr = !0;
  try {
    for (var r; ; ) {
      if (ic(), Ue === null)
        return (
          /** @type {T} */
          r
        );
      Ue.flush();
    }
  } finally {
    Vr = t;
  }
}
function Tc() {
  try {
    zi();
  } catch (e) {
    Gn(e, us);
  }
}
let Nn = null;
function so(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (tn | Xt)) === 0 && oa(a) && (Nn = /* @__PURE__ */ new Set(), Or(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && wl(a), Nn?.size > 0)) {
        or.clear();
        for (const s of Nn) {
          if ((s.f & (tn | Xt)) !== 0) continue;
          const o = [s];
          let i = s.parent;
          for (; i !== null; )
            Nn.has(i) && (Nn.delete(i), o.push(i)), i = i.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const l = o[c];
            (l.f & (tn | Xt)) === 0 && Or(l);
          }
        }
        Nn.clear();
      }
    }
    Nn = null;
  }
}
function cl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & zt) !== 0 ? cl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Mr | ln)) !== 0 && (o & Lt) === 0 && Ms(s, t, a) && (Et(s, Lt), As(
        /** @type {Effect} */
        s
      ));
    }
}
function Ms(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ba.call(t, s))
        return !0;
      if ((s.f & zt) !== 0 && Ms(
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
function As(e) {
  Ue.schedule(e);
}
function ul(e, t) {
  if (!((e.f & fn) !== 0 && (e.f & Nt) !== 0)) {
    (e.f & Lt) !== 0 ? t.d.push(e) : (e.f & yn) !== 0 && t.m.push(e), Et(e, Nt);
    for (var r = e.first; r !== null; )
      ul(r, t), r = r.next;
  }
}
function dl(e) {
  Et(e, Nt);
  for (var t = e.first; t !== null; )
    dl(t), t = t.next;
}
let xa = /* @__PURE__ */ new Set();
const or = /* @__PURE__ */ new Map();
let fl = !1;
function ur(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: $o,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function re(e, t) {
  const r = ur(e);
  return kl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Mc(e, t = !1, r = !0) {
  const a = ur(e);
  return t || (a.equals = el), a;
}
function _(e, t, r = !1) {
  Je !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!mn || (Je.f & ma) !== 0) && tl() && (Je.f & (zt | ln | Mr | ma)) !== 0 && (An === null || !An.has(e)) && Ui();
  let a = r ? ut(t) : t;
  return Cr(e, a, ga);
}
function Cr(e, t, r = null) {
  if (!e.equals(t)) {
    or.set(e, qn ? t : e.v);
    var a = Jn.ensure();
    if (a.capture(e, t), (e.f & zt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Lt) !== 0 && Ts(s), bn === null && Ss(s);
    }
    e.wv = El(), vl(e, Lt, r), Xe !== null && (Xe.f & Nt) !== 0 && (Xe.f & (fn | zn)) === 0 && (an === null ? qc([e]) : an.push(e)), !a.is_fork && xa.size > 0 && !fl && Ac();
  }
  return t;
}
function Ac() {
  fl = !1;
  for (const e of xa) {
    (e.f & Nt) !== 0 && Et(e, yn);
    let t;
    try {
      t = oa(e);
    } catch {
      t = !0;
    }
    t && Or(e);
  }
  xa.clear();
}
function Rc(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return _(e, r), a;
}
function Jr(e) {
  _(e, e.v + 1);
}
function vl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var i = a[o], c = i.f, l = (c & Lt) === 0;
      if (l && Et(i, t), (c & ma) !== 0)
        xa.add(
          /** @type {Effect} */
          i
        );
      else if ((c & zt) !== 0) {
        var u = (
          /** @type {Derived} */
          i
        );
        bn?.delete(u), (c & cr) === 0 && (c & cn && (Xe === null || (Xe.f & wa) === 0) && (i.f |= cr), vl(u, yn, r));
      } else if (l) {
        var f = (
          /** @type {Effect} */
          i
        );
        (c & ln) !== 0 && Nn !== null && Nn.add(f), r !== null ? r.push(f) : As(f);
      }
    }
}
function ut(e) {
  if (typeof e != "object" || e === null || sr in e)
    return e;
  const t = Go(e);
  if (t !== ki && t !== Si)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ks(e), s = /* @__PURE__ */ re(0), o = ir, i = (c) => {
    if (ir === o)
      return c();
    var l = Je, u = ir;
    vn(null), io(o);
    var f = c();
    return vn(l), io(u), f;
  };
  return a && r.set("length", /* @__PURE__ */ re(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, l, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Bi();
        var f = r.get(l);
        return f === void 0 ? i(() => {
          var p = /* @__PURE__ */ re(u.value);
          return r.set(l, p), p;
        }) : _(f, u.value, !0), !0;
      },
      deleteProperty(c, l) {
        var u = r.get(l);
        if (u === void 0) {
          if (l in c) {
            const f = i(() => /* @__PURE__ */ re(Ot));
            r.set(l, f), Jr(s);
          }
        } else
          _(u, Ot), Jr(s);
        return !0;
      },
      get(c, l, u) {
        if (l === sr)
          return e;
        var f = r.get(l), p = l in c;
        if (f === void 0 && (!p || Er(c, l)?.writable) && (f = i(() => {
          var h = ut(p ? c[l] : Ot), m = /* @__PURE__ */ re(h);
          return m;
        }), r.set(l, f)), f !== void 0) {
          var b = n(f);
          return b === Ot ? void 0 : b;
        }
        return Reflect.get(c, l, u);
      },
      getOwnPropertyDescriptor(c, l) {
        var u = Reflect.getOwnPropertyDescriptor(c, l);
        if (u && "value" in u) {
          var f = r.get(l);
          f && (u.value = n(f));
        } else if (u === void 0) {
          var p = r.get(l), b = p?.v;
          if (p !== void 0 && b !== Ot)
            return {
              enumerable: !0,
              configurable: !0,
              value: b,
              writable: !0
            };
        }
        return u;
      },
      has(c, l) {
        if (l === sr)
          return !0;
        var u = r.get(l), f = u !== void 0 && u.v !== Ot || Reflect.has(c, l);
        if (u !== void 0 || Xe !== null && (!f || Er(c, l)?.writable)) {
          u === void 0 && (u = i(() => {
            var b = f ? ut(c[l]) : Ot, h = /* @__PURE__ */ re(b);
            return h;
          }), r.set(l, u));
          var p = n(u);
          if (p === Ot)
            return !1;
        }
        return f;
      },
      set(c, l, u, f) {
        var p = r.get(l), b = l in c;
        if (a && l === "length")
          for (var h = u; h < /** @type {Source<number>} */
          p.v; h += 1) {
            var m = r.get(h + "");
            m !== void 0 ? _(m, Ot) : h in c && (m = i(() => /* @__PURE__ */ re(Ot)), r.set(h + "", m));
          }
        if (p === void 0)
          (!b || Er(c, l)?.writable) && (p = i(() => /* @__PURE__ */ re(void 0)), _(p, ut(u)), r.set(l, p));
        else {
          b = p.v !== Ot;
          var x = i(() => ut(u));
          _(p, x);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, l);
        if (g?.set && g.set.call(f, u), !b) {
          if (a && typeof l == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), R = Number(l);
            Number.isInteger(R) && R >= w.v && _(w, R + 1);
          }
          Jr(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var l = Reflect.ownKeys(c).filter((p) => {
          var b = r.get(p);
          return b === void 0 || b.v !== Ot;
        });
        for (var [u, f] of r)
          f.v !== Ot && !(u in c) && l.push(u);
        return l;
      },
      setPrototypeOf() {
        Hi();
      }
    }
  );
}
function oo(e) {
  try {
    if (e !== null && typeof e == "object" && sr in e)
      return e[sr];
  } catch {
  }
  return e;
}
function Pc(e, t) {
  return Object.is(oo(e), oo(t));
}
var Yt, hl, pl, gl;
function Cc() {
  if (Yt === void 0) {
    Yt = window, hl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    pl = Er(t, "firstChild").get, gl = Er(t, "nextSibling").get, no(e) && (e[os] = void 0, e[Jo] = null, e[ls] = void 0, e.__e = void 0), no(r) && (r[is] = void 0);
  }
}
function Dn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function jn(e) {
  return (
    /** @type {TemplateNode | null} */
    pl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ra(e) {
  return (
    /** @type {TemplateNode | null} */
    gl.call(e)
  );
}
function d(e, t) {
  return /* @__PURE__ */ jn(e);
}
function ze(e, t = !1) {
  {
    var r = /* @__PURE__ */ jn(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ra(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ra(a);
  return a;
}
function Oc(e) {
  e.textContent = "";
}
function _l() {
  return !1;
}
function Nc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Lc(e) {
  Xe === null && (Je === null && Di(), Fi()), qn && Ii();
}
function jc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Bn(e, t) {
  var r = Xe;
  r !== null && (r.f & Xt) !== 0 && (e |= Xt);
  var a = {
    ctx: Wt,
    deps: null,
    nodes: null,
    f: e | Lt | cn,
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
  Ue?.register_created_effect(a);
  var s = a;
  if ((e & Rr) !== 0)
    kr !== null ? kr.push(a) : Jn.ensure().schedule(a);
  else if (t !== null) {
    try {
      Or(a);
    } catch (i) {
      throw Zt(a), i;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ir) === 0 && (s = s.first, (e & ln) !== 0 && (e & Vn) !== 0 && s !== null && (s.f |= Vn));
  }
  if (s !== null && (s.parent = r, r !== null && jc(s, r), Je !== null && (Je.f & zt) !== 0 && (e & zn) === 0)) {
    var o = (
      /** @type {Derived} */
      Je
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Rs() {
  return Je !== null && !mn;
}
function aa(e) {
  const t = Bn(Ra, null);
  return Et(t, Nt), t.teardown = e, t;
}
function Rt(e) {
  Lc();
  var t = (
    /** @type {Effect} */
    Xe.f
  ), r = !Je && (t & fn) !== 0 && Wt !== null && !Wt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Wt
    );
    (a.e ??= []).push(e);
  } else
    return bl(e);
}
function bl(e) {
  return Bn(Rr | Ri, e);
}
function Ic(e) {
  Jn.ensure();
  const t = Bn(zn | Ir, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? lr(t, () => {
      Zt(t), a(void 0);
    }) : (Zt(t), a(void 0));
  });
}
function Fr(e) {
  return Bn(Rr, e);
}
function Fc(e) {
  return Bn(Mr | Ir, e);
}
function Pa(e, t = 0) {
  return Bn(Ra | t, e);
}
function j(e, t = [], r = [], a = []) {
  mc(a, t, r, (s) => {
    Bn(Ra, () => {
      e(...s.map(n));
    });
  });
}
function sa(e, t = 0) {
  var r = Bn(ln | t, e);
  return r;
}
function on(e) {
  return Bn(fn | Ir, e);
}
function ml(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = qn, a = Je;
    lo(!0), vn(null);
    try {
      t.call(null);
    } finally {
      lo(r), vn(a);
    }
  }
}
function Ps(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Cn(() => {
      s.abort(na);
    });
    var a = r.next;
    (r.f & zn) !== 0 ? r.parent = null : Zt(r, t), r = a;
  }
}
function Dc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & fn) === 0 && Zt(t), t = r;
  }
}
function Zt(e, t = !0) {
  var r = !1;
  (t || (e.f & Ai) !== 0) && e.nodes !== null && e.nodes.end !== null && (zc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= ss, Ps(e, t && !r), $r(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ml(e), e.f ^= ss, e.f |= tn;
  var s = e.parent;
  s !== null && s.first !== null && wl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function zc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ra(e);
    e.remove(), e = r;
  }
}
function wl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function lr(e, t, r = !0) {
  var a = [];
  yl(e, a, !0);
  var s = () => {
    r && Zt(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var i = () => --o || s();
    for (var c of a)
      c.out(i);
  } else
    s();
}
function yl(e, t, r) {
  if ((e.f & Xt) === 0) {
    e.f ^= Xt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & zn) === 0) {
        var i = (s.f & Vn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & fn) !== 0 && (e.f & ln) !== 0;
        yl(s, t, i ? r : !1);
      }
      s = o;
    }
  }
}
function ka(e) {
  xl(e, !0);
}
function xl(e, t) {
  if ((e.f & Xt) !== 0) {
    e.f ^= Xt, (e.f & Nt) === 0 && (Et(e, Lt), Jn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Vn) !== 0 || (r.f & fn) !== 0;
      xl(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const i of o)
        (i.is_global || t) && i.in();
  }
}
function Cs(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ra(r);
      t.append(r), r = s;
    }
}
let _a = !1, qn = !1;
function lo(e) {
  qn = e;
}
let Je = null, mn = !1;
function vn(e) {
  Je = e;
}
let Xe = null;
function Rn(e) {
  Xe = e;
}
let An = null;
function kl(e) {
  Je !== null && (An ??= /* @__PURE__ */ new Set()).add(e);
}
let Qt = null, en = 0, an = null;
function qc(e) {
  an = e;
}
let Sl = 1, rr = 0, ir = rr;
function io(e) {
  ir = e;
}
function El() {
  return ++Sl;
}
function oa(e) {
  var t = e.f;
  if ((t & Lt) !== 0)
    return !0;
  if (t & zt && (e.f &= ~cr), (t & yn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (oa(
        /** @type {Derived} */
        o
      ) && ll(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & cn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    bn === null && Et(e, Nt);
  }
  return !1;
}
function Tl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(An !== null && An.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & zt) !== 0 ? Tl(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Et(o, Lt) : (o.f & Nt) !== 0 && Et(o, yn), As(
        /** @type {Effect} */
        o
      ));
    }
}
function Ml(e) {
  var t = Qt, r = en, a = an, s = Je, o = An, i = Wt, c = mn, l = ir, u = e.f;
  Qt = /** @type {null | Value[]} */
  null, en = 0, an = null, Je = (u & (fn | zn)) === 0 ? e : null, An = null, Pr(e.ctx), mn = !1, ir = ++rr, e.ac !== null && (Cn(() => {
    e.ac.abort(na);
  }), e.ac = null);
  try {
    e.f |= wa;
    var f = (
      /** @type {Function} */
      e.fn
    ), p = f();
    e.f |= dr;
    var b = e.deps, h = Ue?.is_fork;
    if (Qt !== null) {
      var m;
      if (h || $r(e, en), b !== null && en > 0)
        for (b.length = en + Qt.length, m = 0; m < Qt.length; m++)
          b[en + m] = Qt[m];
      else
        e.deps = b = Qt;
      if (Rs() && (e.f & cn) !== 0)
        for (m = en; m < b.length; m++)
          (b[m].reactions ??= []).push(e);
    } else !h && b !== null && en < b.length && ($r(e, en), b.length = en);
    if (tl() && an !== null && !mn && b !== null && (e.f & (zt | yn | Lt)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      an.length; m++)
        Tl(
          an[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (rr++, s.deps !== null)
        for (let x = 0; x < r; x += 1)
          s.deps[x].rv = rr;
      if (t !== null)
        for (const x of t)
          x.rv = rr;
      an !== null && (a === null ? a = an : a.push(.../** @type {Source[]} */
      an));
    }
    return (e.f & Xn) !== 0 && (e.f ^= Xn), p;
  } catch (x) {
    return rl(x);
  } finally {
    e.f ^= wa, Qt = t, en = r, an = a, Je = s, An = o, Pr(i), mn = c, ir = l;
  }
}
function Bc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = wi.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & zt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Qt === null || !ba.call(Qt, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & cn) !== 0 && (o.f ^= cn, o.f &= ~cr), o.v !== Ot && Ss(o), o.ac !== null && Cn(() => {
      o.ac.abort(na), o.ac = null, Et(o, Lt);
    }), kc(o), $r(o, 0);
  }
}
function $r(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Bc(e, r[a]);
}
function Or(e) {
  var t = e.f;
  if ((t & tn) === 0) {
    Et(e, Nt);
    var r = Xe, a = _a;
    Xe = e, _a = (t & (fn | zn)) === 0;
    try {
      (t & (ln | Vo)) !== 0 ? Dc(e) : Ps(e), ml(e);
      var s = Ml(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Sl;
      var o;
    } finally {
      _a = a, Xe = r;
    }
  }
}
async function Sa() {
  await Promise.resolve(), Ec();
}
function n(e) {
  var t = e.f, r = (t & zt) !== 0;
  if (Je !== null && !mn) {
    var a = Xe !== null && (Xe.f & tn) !== 0;
    if (!a && (An === null || !An.has(e))) {
      var s = Je.deps;
      if ((Je.f & wa) !== 0)
        e.rv < rr && (e.rv = rr, Qt === null && s !== null && s[en] === e ? en++ : Qt === null ? Qt = [e] : Qt.push(e));
      else {
        Je.deps ??= [], ba.call(Je.deps, e) || Je.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Je] : ba.call(o, Je) || o.push(Je);
      }
    }
  }
  if (qn && or.has(e))
    return or.get(e);
  if (r) {
    var i = (
      /** @type {Derived} */
      e
    );
    if (qn) {
      var c = i.v;
      return ((i.f & Nt) === 0 && i.reactions !== null || Rl(i)) && (c = Ts(i)), or.set(i, c), c;
    }
    var l = (i.f & cn) === 0 && !mn && Je !== null && (_a || (Je.f & cn) !== 0), u = (i.f & dr) === 0;
    oa(i) && (l && (i.f |= cn), ll(i)), l && !u && (il(i), Al(i));
  }
  if (bn?.has(e))
    return bn.get(e);
  if ((e.f & Xn) !== 0)
    throw e.v;
  return e.v;
}
function Al(e) {
  if (e.f |= cn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & zt) !== 0 && (t.f & cn) === 0 && (il(
        /** @type {Derived} */
        t
      ), Al(
        /** @type {Derived} */
        t
      ));
}
function Rl(e) {
  if (e.v === Ot) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (or.has(t) || (t.f & zt) !== 0 && Rl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Gt(e) {
  var t = mn;
  try {
    return mn = !0, e();
  } finally {
    mn = t;
  }
}
const Hc = ["touchstart", "touchmove"];
function Uc(e) {
  return Hc.includes(e);
}
const Wr = Symbol("events"), Pl = /* @__PURE__ */ new Set(), ds = /* @__PURE__ */ new Set();
function Yc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || fs.call(t, o), !o.cancelBubble)
      return Cn(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? _n(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function jt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, i = Yc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && aa(() => {
    t.removeEventListener(e, i, o);
  });
}
function $(e, t, r) {
  (t[Wr] ??= {})[e] = r;
}
function bt(e) {
  for (var t = 0; t < e.length; t++)
    Pl.add(e[t]);
  for (var r of ds)
    r(e);
}
let co = null;
function fs(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  co = e;
  var i = 0, c = co === e && e[Wr];
  if (c) {
    var l = s.indexOf(c);
    if (l !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Wr] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    l <= u && (i = l);
  }
  if (o = /** @type {Element} */
  s[i] || e.target, o !== t) {
    yi(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var f = Je, p = Xe;
    vn(null), Rn(null);
    try {
      for (var b, h = []; o !== null && o !== t; ) {
        try {
          var m = o[Wr]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (x) {
          b ? h.push(x) : b = x;
        }
        if (e.cancelBubble) break;
        i++, o = i < s.length ? (
          /** @type {Element} */
          s[i]
        ) : null;
      }
      if (b) {
        for (let x of h)
          queueMicrotask(() => {
            throw x;
          });
        throw b;
      }
    } finally {
      e[Wr] = t, delete e.currentTarget, vn(f), Rn(p);
    }
  }
}
const Wc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Kc(e) {
  return (
    /** @type {string} */
    Wc?.createHTML(e) ?? e
  );
}
function Cl(e) {
  var t = Nc("template");
  return t.innerHTML = Kc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Nr(e, t) {
  var r = (
    /** @type {Effect} */
    Xe
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var r = (t & Zo) !== 0, a = (t & nc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Cl(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ jn(s)));
    var i = (
      /** @type {TemplateNode} */
      a || hl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ jn(i)
      ), l = (
        /** @type {TemplateNode} */
        i.lastChild
      );
      Nr(c, l);
    } else
      Nr(i, i);
    return i;
  };
}
// @__NO_SIDE_EFFECTS__
function Gc(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Zo) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (!i) {
      var c = (
        /** @type {DocumentFragment} */
        Cl(o)
      ), l = (
        /** @type {Element} */
        /* @__PURE__ */ jn(c)
      );
      if (s)
        for (i = document.createDocumentFragment(); /* @__PURE__ */ jn(l); )
          i.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ jn(l)
          );
      else
        i = /** @type {Element} */
        /* @__PURE__ */ jn(l);
    }
    var u = (
      /** @type {TemplateNode} */
      i.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ jn(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Nr(f, p);
    } else
      Nr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Os(e, t) {
  return /* @__PURE__ */ Gc(e, t, "svg");
}
function Mn(e = "") {
  {
    var t = Dn(e + "");
    return Nr(t, t), t;
  }
}
function wn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Dn();
  return e.append(t, r), Nr(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let vs = !0;
function A(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[is] ??= e.nodeValue) && (e[is] = r, e.nodeValue = `${r}`);
}
function Xc(e, t) {
  return Vc(e, t);
}
const da = /* @__PURE__ */ new Map();
function Vc(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: i = !0, transformError: c }) {
  Cc();
  var l = void 0, u = Ic(() => {
    var f = r ?? t.appendChild(Dn());
    _c(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        dt({});
        var m = (
          /** @type {ComponentContext} */
          Wt
        );
        o && (m.c = o), s && (a.$$events = s), vs = i, l = e(h, a) || {}, vs = !0, ft();
      },
      c
    );
    var p = /* @__PURE__ */ new Set(), b = (h) => {
      for (var m = 0; m < h.length; m++) {
        var x = h[m];
        if (!p.has(x)) {
          p.add(x);
          var g = Uc(x);
          for (const T of [t, document]) {
            var w = da.get(T);
            w === void 0 && (w = /* @__PURE__ */ new Map(), da.set(T, w));
            var R = w.get(x);
            R === void 0 ? (T.addEventListener(x, fs, { passive: g }), w.set(x, 1)) : w.set(x, R + 1);
          }
        }
      }
    };
    return b(Aa(Pl)), ds.add(b), () => {
      for (var h of p)
        for (const g of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            da.get(g)
          ), x = (
            /** @type {number} */
            m.get(h)
          );
          --x == 0 ? (g.removeEventListener(h, fs), m.delete(h), m.size === 0 && da.delete(g)) : m.set(h, x);
        }
      ds.delete(b), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return Jc.set(l, u), l;
}
let Jc = /* @__PURE__ */ new WeakMap();
class Ns {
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
  #r = /* @__PURE__ */ new Map();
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
      ), a = this.#r.get(r);
      if (a)
        ka(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ka(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, i] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(i);
        c && (Zt(c.effect), this.#t.delete(i));
      }
      for (const [o, i] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Cs(i, u), u.append(Dn()), this.#t.set(o, { effect: i, fragment: u });
          } else
            Zt(i);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), lr(i, c, !1)) : c();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Zt(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      Ue
    ), s = _l();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), i = Dn();
        o.append(i), this.#t.set(t, {
          effect: on(() => r(i)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          on(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, l] of this.#r)
        c === t ? a.unskip_effect(l) : a.skip_effect(l);
      for (const [c, l] of this.#t)
        c === t ? a.unskip_effect(l.effect) : a.skip_effect(l.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function G(e, t, r = !1) {
  var a = new Ns(e), s = r ? Vn : 0;
  function o(i, c) {
    a.ensure(i, c);
  }
  sa(() => {
    var i = !1;
    t((c, l = 0) => {
      i = !0, o(l, c);
    }), i || o(-1, null);
  }, s);
}
const Qc = Symbol("NaN");
function hs(e, t, r) {
  var a = new Ns(e);
  sa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Qc), a.ensure(s, r);
  });
}
function En(e, t) {
  return t;
}
function Zc(e, t, r) {
  for (var a = [], s = t.length, o, i = t.length, c = 0; c < s; c++) {
    let p = t[c];
    lr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var b = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ps(e, Aa(o.done)), b.delete(o), b.size === 0 && (e.outrogroups = null);
          }
        } else
          i -= 1;
      },
      !1
    );
  }
  if (i === 0) {
    var l = a.length === 0 && r !== null;
    if (l) {
      var u = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        u.parentNode
      );
      Oc(f), f.append(u), e.items.clear();
    }
    ps(e, t, !l);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ps(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const i of e.pending.values())
      for (const c of i)
        a.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= Tn;
      const i = document.createDocumentFragment();
      Cs(o, i);
    } else
      Zt(t[s], r);
  }
}
var uo;
function tt(e, t, r, a, s, o = null) {
  var i = e, c = /* @__PURE__ */ new Map(), l = (t & Qo) !== 0;
  if (l) {
    var u = (
      /** @type {Element} */
      e
    );
    i = u.appendChild(Dn());
  }
  var f = null, p = /* @__PURE__ */ Es(() => {
    var T = r();
    return (
      /** @type {V[]} */
      ks(T) ? T : T == null ? [] : Aa(T)
    );
  }), b, h = /* @__PURE__ */ new Map(), m = !0;
  function x(T) {
    (R.effect.f & tn) === 0 && (R.pending.delete(T), R.fallback = f, $c(R, b, i, t, a), f !== null && (b.length === 0 ? (f.f & Tn) === 0 ? ka(f) : (f.f ^= Tn, Kr(f, null, i)) : lr(f, () => {
      f = null;
    })));
  }
  function g(T) {
    R.pending.delete(T);
  }
  var w = sa(() => {
    b = /** @type {V[]} */
    n(p);
    for (var T = b.length, P = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      Ue
    ), D = _l(), Z = 0; Z < T; Z += 1) {
      var oe = b[Z], B = a(oe, Z), O = m ? null : c.get(B);
      O ? (O.v && Cr(O.v, oe), O.i && Cr(O.i, Z), D && C.unskip_effect(O.e)) : (O = eu(
        c,
        m ? i : uo ??= Dn(),
        oe,
        B,
        Z,
        s,
        t,
        r
      ), m || (O.e.f |= Tn), c.set(B, O)), P.add(B);
    }
    if (T === 0 && o && !f && (m ? f = on(() => o(i)) : (f = on(() => o(uo ??= Dn())), f.f |= Tn)), T > P.size && ji(), !m)
      if (h.set(C, P), D) {
        for (const [ne, L] of c)
          P.has(ne) || C.skip_effect(L.e);
        C.oncommit(x), C.ondiscard(g);
      } else
        x(C);
    n(p);
  }), R = { effect: w, items: c, pending: h, outrogroups: null, fallback: f };
  m = !1;
}
function qr(e) {
  for (; e !== null && (e.f & fn) === 0; )
    e = e.next;
  return e;
}
function $c(e, t, r, a, s) {
  var o = (a & Gi) !== 0, i = t.length, c = e.items, l = qr(e.effect.first), u, f = null, p, b = [], h = [], m, x, g, w;
  if (o)
    for (w = 0; w < i; w += 1)
      m = t[w], x = s(m, w), g = /** @type {EachItem} */
      c.get(x).e, (g.f & Tn) === 0 && (g.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < i; w += 1) {
    if (m = t[w], x = s(m, w), g = /** @type {EachItem} */
    c.get(x).e, e.outrogroups !== null)
      for (const O of e.outrogroups)
        O.pending.delete(g), O.done.delete(g);
    if ((g.f & Xt) !== 0 && (ka(g), o && (g.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Tn) !== 0)
      if (g.f ^= Tn, g === l)
        Kr(g, null, r);
      else {
        var R = f ? f.next : l;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Kn(e, f, g), Kn(e, g, R), Kr(g, R, r), f = g, b = [], h = [], l = qr(f.next);
        continue;
      }
    if (g !== l) {
      if (u !== void 0 && u.has(g)) {
        if (b.length < h.length) {
          var T = h[0], P;
          f = T.prev;
          var C = b[0], D = b[b.length - 1];
          for (P = 0; P < b.length; P += 1)
            Kr(b[P], T, r);
          for (P = 0; P < h.length; P += 1)
            u.delete(h[P]);
          Kn(e, C.prev, D.next), Kn(e, f, C), Kn(e, D, T), l = T, f = D, w -= 1, b = [], h = [];
        } else
          u.delete(g), Kr(g, l, r), Kn(e, g.prev, g.next), Kn(e, g, f === null ? e.effect.first : f.next), Kn(e, f, g), f = g;
        continue;
      }
      for (b = [], h = []; l !== null && l !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(l), h.push(l), l = qr(l.next);
      if (l === null)
        continue;
    }
    (g.f & Tn) === 0 && b.push(g), f = g, l = qr(g.next);
  }
  if (e.outrogroups !== null) {
    for (const O of e.outrogroups)
      O.pending.size === 0 && (ps(e, Aa(O.done)), e.outrogroups?.delete(O));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (l !== null || u !== void 0) {
    var Z = [];
    if (u !== void 0)
      for (g of u)
        (g.f & Xt) === 0 && Z.push(g);
    for (; l !== null; )
      (l.f & Xt) === 0 && l !== e.fallback && Z.push(l), l = qr(l.next);
    var oe = Z.length;
    if (oe > 0) {
      var B = (a & Qo) !== 0 && i === 0 ? r : null;
      if (o) {
        for (w = 0; w < oe; w += 1)
          Z[w].nodes?.a?.measure();
        for (w = 0; w < oe; w += 1)
          Z[w].nodes?.a?.fix();
      }
      Zc(e, Z, B);
    }
  }
  o && _n(() => {
    if (p !== void 0)
      for (g of p)
        g.nodes?.a?.apply();
  });
}
function eu(e, t, r, a, s, o, i, c) {
  var l = (i & Wi) !== 0 ? (i & Xi) === 0 ? /* @__PURE__ */ Mc(r, !1, !1) : ur(r) : null, u = (i & Ki) !== 0 ? ur(s) : null;
  return {
    v: l,
    i: u,
    e: on(() => (o(t, l ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Kr(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & Tn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ra(a)
      );
      if (o.before(a), a === s)
        return;
      a = i;
    }
}
function Kn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ls(e, t, ...r) {
  var a = new Ns(e);
  sa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Vn);
}
const tu = () => performance.now(), In = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => tu(),
  tasks: /* @__PURE__ */ new Set()
};
function Ol() {
  const e = In.now();
  In.tasks.forEach((t) => {
    t.c(e) || (In.tasks.delete(t), t.f());
  }), In.tasks.size !== 0 && In.tick(Ol);
}
function nu(e) {
  let t;
  return In.tasks.size === 0 && In.tick(Ol), {
    promise: new Promise((r) => {
      In.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      In.tasks.delete(t);
    }
  };
}
function fa(e, t) {
  Cn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function ru(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function fo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const i = ru(s.trim());
    t[i] = o.trim();
  }
  return t;
}
const au = (e) => e;
function Lr(e, t, r, a) {
  var s = (e & $i) !== 0, o = (e & ec) !== 0, i = s && o, c = (e & tc) !== 0, l = i ? "both" : s ? "in" : "out", u, f = t.inert, p = t.style.overflow, b, h;
  function m() {
    return Cn(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: l
    }));
  }
  var x = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      o || b?.abort(), b = gs(
        t,
        m(),
        h,
        1,
        () => {
          fa(t, "introstart");
        },
        () => {
          fa(t, "introend"), b?.abort(), b = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      t.inert = !0, h = gs(
        t,
        m(),
        b,
        0,
        () => {
          fa(t, "outrostart");
        },
        () => {
          fa(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      b?.abort(), h?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Xe
  );
  if ((g.nodes.t ??= []).push(x), s && vs) {
    var w = c;
    if (!w) {
      for (var R = (
        /** @type {Effect | null} */
        g.parent
      ); R && (R.f & Vn) !== 0; )
        for (; (R = R.parent) && (R.f & ln) === 0; )
          ;
      w = !R || (R.f & dr) !== 0;
    }
    w && Fr(() => {
      Gt(() => x.in());
    });
  }
}
function gs(e, t, r, a, s, o) {
  var i = a === 1;
  if (Ei(t)) {
    var c, l = !1;
    return _n(() => {
      if (!l) {
        var w = t({ direction: i ? "in" : "out" });
        c = gs(e, w, r, a, s, o);
      }
    }), {
      abort: () => {
        l = !0, c?.abort();
      },
      deactivate: () => c.deactivate(),
      reset: () => c.reset(),
      t: () => c.t()
    };
  }
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Sn,
      deactivate: Sn,
      reset: Sn,
      t: () => a
    };
  const { delay: u = 0, css: f, tick: p, easing: b = au } = t;
  var h = [];
  if (i && r === void 0 && (p && p(0, 1), f)) {
    var m = fo(f(0, 1));
    h.push(m, m);
  }
  var x = () => 1 - a, g = e.animate(h, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var R = a - w, T = (
      /** @type {number} */
      t.duration * Math.abs(R)
    ), P = [];
    if (T > 0) {
      var C = !1;
      if (f)
        for (var D = Math.ceil(T / 16.666666666666668), Z = 0; Z <= D; Z += 1) {
          var oe = w + R * b(Z / D), B = fo(f(oe, 1 - oe));
          P.push(B), C ||= B.overflow === "hidden";
        }
      C && (e.style.overflow = "hidden"), x = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return w + R * b(O / T);
      }, p && nu(() => {
        if (g.playState !== "running") return !1;
        var O = x();
        return p(O, 1 - O), !0;
      });
    }
    g = e.animate(P, { duration: T, fill: "forwards" }), g.onfinish = () => {
      x = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Sn);
    },
    deactivate: () => {
      o = Sn;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
    },
    t: () => x()
  };
}
function un(e, t, r) {
  Fr(() => {
    var a = Gt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Nl(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Nl(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function su() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Nl(e)) && (a && (a += " "), a += t);
  return a;
}
function ou(e) {
  return typeof e == "object" ? su(e) : e ?? "";
}
const vo = [...` 	
\r\f \v\uFEFF`];
function lu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, i = 0; (i = a.indexOf(s, i)) >= 0; ) {
          var c = i + o;
          (i === 0 || vo.includes(a[i - 1])) && (c === a.length || vo.includes(a[c])) ? a = (i === 0 ? "" : a.substring(0, i)) + a.substring(c + 1) : i = c;
        }
  }
  return a === "" ? null : a;
}
function ho(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function iu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ho(a)), s && (r += ho(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ce(e, t, r, a, s, o) {
  var i = (
    /** @type {any} */
    e[os]
  );
  if (i !== r || i === void 0) {
    var c = lu(r, a, o);
    c == null ? e.removeAttribute("class") : e.className = c, e[os] = r;
  } else if (o && s !== o)
    for (var l in o) {
      var u = !!o[l];
      (s == null || u !== !!s[l]) && e.classList.toggle(l, u);
    }
  return o;
}
function Ya(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Tt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[ls]
  );
  if (s !== t) {
    var o = iu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[ls] = t;
  } else a && (Array.isArray(a) ? (Ya(e, r?.[0], a[0]), Ya(e, r?.[1], a[1], "important")) : Ya(e, r, a));
  return a;
}
function Gr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ks(t))
      return sc();
    for (var a of e.options)
      a.selected = t.includes(po(a));
    return;
  }
  for (a of e.options) {
    var s = po(a);
    if (Pc(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function va(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Gr(e, e.__value);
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
  }), aa(() => {
    t.disconnect();
  });
}
function po(e) {
  return "__value" in e ? e.__value : e.value;
}
const cu = Symbol("is custom element"), uu = Symbol("is html"), du = Oi ? "progress" : "PROGRESS";
function wr(e, t) {
  var r = js(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== du) || (e.value = t ?? "");
}
function fu(e, t) {
  var r = js(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Te(e, t, r, a) {
  var s = js(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Ci] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && vu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function js(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Jo] ??= {
      [cu]: e.nodeName.includes("-"),
      [uu]: e.namespaceURI === rc
    }
  );
}
var go = /* @__PURE__ */ new Map();
function vu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = go.get(t);
  if (r) return r;
  go.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = xi(s);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && r.push(i);
    s = Go(s);
  }
  return r;
}
function Ll(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  hc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Wa(e) ? Ka(o) : o, r(o), Ue !== null && a.add(Ue), await Sa(), o !== (o = t())) {
      var i = e.selectionStart, c = e.selectionEnd, l = e.value.length;
      if (e.value = o ?? "", c !== null) {
        var u = e.value.length;
        i === c && c === l && u > l ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = i, e.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Gt(t) == null && e.value && (r(Wa(e) ? Ka(e.value) : e.value), Ue !== null && a.add(Ue)), Pa(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Ue
      );
      if (a.has(o))
        return;
    }
    Wa(e) && s === Ka(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Wa(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ka(e) {
  return e === "" ? null : +e;
}
class Is {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          Is.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var hu = /* @__PURE__ */ new Is({
  box: "border-box"
});
function ea(e, t, r) {
  var a = hu.observe(e, () => r(e[t]));
  Fr(() => (Gt(() => r(e[t])), a));
}
function Ga(e, t) {
  return e === t || e?.[sr] === t;
}
function Pn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Wt.r
  ), o = (
    /** @type {Effect} */
    Xe
  );
  return Fr(() => {
    var i, c;
    return Pa(() => {
      i = c, c = [], Gt(() => {
        Ga(r(...c), e) || (t(e, ...c), i && Ga(r(...i), e) && t(null, ...i));
      });
    }), () => {
      let l = o;
      for (; l !== s && l.parent !== null && l.parent.f & ss; )
        l = l.parent;
      const u = () => {
        c && Ga(r(...c), e) && t(null, ...c);
      }, f = l.teardown;
      l.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
function pu(e, t, r = t) {
  var a = e === "x", s = () => Cn(() => {
    o = !0, clearTimeout(i), i = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, i, c = () => {
    o = !1;
  }, l = !0;
  Pa(() => {
    var u = t();
    l ? l = !1 : !o && u != null && (o = !0, clearTimeout(i), scrollTo(window.scrollX, u), i = setTimeout(c, 100));
  }), Fr(s), aa(() => {
    removeEventListener("scroll", s);
  });
}
function jl(e, t) {
  vc(window, ["resize"], () => Cn(() => t(window[e])));
}
function le(e, t, r, a) {
  var s = !0, o = (r & Qi) !== 0, i = (r & Zi) !== 0, c = (
    /** @type {V} */
    a
  ), l = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => i && s ? (u ??= /* @__PURE__ */ Zr(
    /** @type {() => V} */
    a
  ), n(u)) : (l && (l = !1, c = i ? Gt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let p;
  if (o) {
    var b = sr in e || Pi in e;
    p = Er(e, t)?.set ?? (b && t in e ? (P) => e[t] = P : void 0);
  }
  var h, m = !1;
  o ? [h, m] = uc(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), p && (qi(), p(h)));
  var x;
  if (x = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? f() : (l = !0, P);
  }, (r & Ji) === 0)
    return x;
  if (p) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, C) {
        return arguments.length > 0 ? ((!C || g || m) && p(C ? x() : P), P) : x();
      })
    );
  }
  var w = !1, R = ((r & Vi) !== 0 ? Zr : Es)(() => (w = !1, x()));
  o && n(R);
  var T = (
    /** @type {Effect} */
    Xe
  );
  return (
    /** @type {() => V} */
    (function(P, C) {
      if (arguments.length > 0) {
        const D = C ? n(R) : o ? ut(P) : P;
        return _(R, D), w = !0, c !== void 0 && (c = D), P;
      }
      return qn && w || (T.f & tn) !== 0 ? R.v : n(R);
    })
  );
}
function nn(e) {
  Wt === null && Ni(), Rt(() => {
    const t = Gt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const gu = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(gu);
function _u(e) {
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
async function kn(e, t = {}) {
  const r = await fetch(e + _u(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Qn(e, t) {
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
function _o(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const xt = {
  // --- reads
  photos: (e) => kn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => kn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => kn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => kn("/api/triage/counts", { ..._o(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => kn("/api/triage/files"),
  screen: (e, t = {}) => kn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => kn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => kn("/api/triage/page", { ..._o(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => kn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Qn("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Qn("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Qn("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Qn("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Qn("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Qn("/api/reveal", { id: e }),
  revealOrigin: (e) => Qn("/api/reveal", { origin: e }),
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
  rebuildStatus: () => kn("/api/triage/rebuild")
};
function bu() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function mu(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const bo = ["B", "KB", "MB", "GB", "TB"];
function Ht(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < bo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${bo[r]}`;
}
function Ge(e) {
  return (Number(e) || 0).toLocaleString();
}
function Ar(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function On(e, t) {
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
const mo = 2e3, sn = {
  status: () => On(""),
  drives: () => On("/drives"),
  shots: () => On("/shots"),
  pick: () => On("/pick", {}),
  scan: (e) => On("/scan", e === void 0 ? {} : { source: e }),
  add: () => On("/add", {}),
  stop: () => On("/stop", {}),
  drop: () => On("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += mo)
      await On("/choose", { [e]: t.slice(r, r + mo) });
  }
}, Il = (e) => `/api/import/t/${e.s}.webp`, wo = (e) => `/api/import/p/${e.s}.webp`, wu = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ea = (e) => wu[e.hint], Fl = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", _s = (e) => e ? Ar(e) : "No reliable date";
function yu(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const er = (e, t, r = t + "s") => `${Ge(e)} ${e === 1 ? t : r}`, bs = (e, t) => [e && er(e, "photo"), t && er(t, "video")].filter(Boolean).join(" and ");
var br = /* @__PURE__ */ M('<li class="svelte-7wjaef"> </li>'), xu = /* @__PURE__ */ M(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), ku = /* @__PURE__ */ M(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Su = /* @__PURE__ */ M('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Eu = /* @__PURE__ */ M('<p class="why svelte-7wjaef"> </p>'), Tu = /* @__PURE__ */ M('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Mu = /* @__PURE__ */ M('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function Au(e, t) {
  dt(t, !0);
  const r = /* @__PURE__ */ q(() => t.batch.summary), a = /* @__PURE__ */ q(() => bs(n(r).photos, n(r).videos)), s = /* @__PURE__ */ q(() => Object.values(n(r).other).reduce((I, X) => I + X, 0)), o = /* @__PURE__ */ q(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var i = Mu(), c = d(i), l = d(c), u = v(c, 2), f = d(u);
  {
    var p = (I) => {
      var X = br(), ee = d(X);
      j((K) => A(ee, `${K ?? ""} copied into the library and checked`), [() => Ht(n(r).bytes)]), y(I, X);
    };
    G(f, (I) => {
      n(r).bytes && I(p);
    });
  }
  var b = v(f, 2);
  {
    var h = (I) => {
      var X = br(), ee = d(X);
      j((K) => A(ee, `${K ?? ""} turned down, and remembered for next time`), [() => Ge(n(r).discarded)]), y(I, X);
    };
    G(b, (I) => {
      n(r).discarded && I(h);
    });
  }
  var m = v(b, 2);
  {
    var x = (I) => {
      var X = br(), ee = d(X);
      j((K) => A(ee, `${K ?? ""} already in the library`), [() => er(n(r).library, "file was", "files were")]), y(I, X);
    };
    G(m, (I) => {
      n(r).library && I(x);
    });
  }
  var g = v(m, 2);
  {
    var w = (I) => {
      var X = br(), ee = d(X);
      j((K) => A(ee, `${K ?? ""} you turned down before`), [() => er(n(r).turned_down, "file", "files")]), y(I, X);
    };
    G(g, (I) => {
      n(r).turned_down && I(w);
    });
  }
  var R = v(g, 2);
  {
    var T = (I) => {
      var X = br(), ee = d(X);
      j((K) => A(ee, `${K ?? ""} of another here`), [
        () => er(n(r).repeats, "file was a repeat", "files were repeats")
      ]), y(I, X);
    };
    G(R, (I) => {
      n(r).repeats && I(T);
    });
  }
  var P = v(R, 2);
  {
    var C = (I) => {
      var X = br(), ee = d(X);
      j((K) => A(ee, `${K ?? ""} (${n(o) ?? ""})`), [
        () => er(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), y(I, X);
    };
    G(P, (I) => {
      n(s) && I(C);
    });
  }
  var D = v(u, 2);
  {
    var Z = (I) => {
      var X = xu(), ee = v(d(X), 2), K = d(ee);
      j(() => A(K, t.batch.source)), y(I, X);
    }, oe = (I) => {
      var X = ku(), ee = v(d(X), 2), K = d(ee);
      j(() => A(K, t.batch.source)), y(I, X);
    }, B = (I) => {
      var X = Tu(), ee = ze(X), K = v(d(ee)), se = v(K), be = d(se), de = v(se), fe = v(ee, 2), U = d(fe);
      tt(U, 17, () => n(r).problems, (ae) => ae.name + ae.why, (ae, ve) => {
        var Y = Su(), ie = d(Y), xe = d(ie), Ee = v(ie, 2), he = d(Ee);
        j(() => {
          A(xe, n(ve).name), A(he, n(ve).why);
        }), y(ae, Y);
      });
      var F = v(U, 2);
      {
        var W = (ae) => {
          var ve = Eu(), Y = d(ve);
          j((ie) => A(Y, `and ${ie ?? ""} more`), [
            () => Ge(n(r).problem_count - n(r).problems.length)
          ]), y(ae, ve);
        };
        G(F, (ae) => {
          n(r).problem_count > n(r).problems.length && ae(W);
        });
      }
      j(
        (ae) => {
          A(K, ` ${ae ?? ""} in `), A(be, t.batch.source), A(de, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => er(n(r).problem_count, "file")]
      ), y(I, X);
    };
    G(D, (I) => {
      n(r).complete ? I(Z) : n(r).checked ? I(B, -1) : I(oe, 1);
    });
  }
  var O = v(D, 2), ne = d(O), L = v(ne, 2);
  j(() => A(l, n(a) ? `${n(a)} added` : "Nothing new was added")), $("click", ne, function(...I) {
    t.onread?.apply(this, I);
  }), $("click", L, function(...I) {
    t.onread?.apply(this, I);
  }), y(e, i), ft();
}
bt(["click"]);
const ms = "http://www.w3.org/2000/svg", tr = {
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
}, Fn = {
  ...tr,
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
  tallyHeight: 42,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, Ru = [
  { dark: "tint", light: "tintLight", base: tr },
  { dark: "sheet", light: "sheetLight", base: Fn },
  { dark: "control", light: "controlLight", base: Fn },
  { dark: "ink", light: "inkLight", base: Fn },
  { dark: "tally", light: "tallyLight", base: Fn },
  { dark: "tallyInk", light: "tallyInkLight", base: Fn }
], ws = /* @__PURE__ */ new Set();
let gn = { ...Fn };
function Pu() {
  return gn;
}
function Xa(e) {
  gn = Nu(e), Fs();
  for (const t of ws) t(gn);
  return gn;
}
function Cu(e) {
  return ws.add(e), () => ws.delete(e);
}
function Xr(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Ou(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Dt(Xr(e.r, t.r), 0, 255),
    g: Dt(Xr(e.g, t.g), 0, 255),
    b: Dt(Xr(e.b, t.b), 0, 255),
    a: Dt(Xr(e.a, t.a), 0, 1)
  };
}
function Nu(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Fn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Ou(t[a], s) : r[a] = Xr(t[a], s);
  return r;
}
function rn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${St(a, 3)})`;
}
function St(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function yo(e, t) {
  const r = 0.4 + Dt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Dt(t, 0, 100) / 100) };
}
function xo(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Dt(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Dt(o ** (0.1 + Dt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Lu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ju(e, t, r) {
  const a = Dt(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, i = Math.min(r.shapeRadius, s, o), c = s - i, l = o - i, u = 8, f = [];
  for (let h = 0; h <= u; h++) {
    const m = h / u * (Math.PI / 2);
    f.push([i * Math.cos(m) ** (2 / a), i * Math.sin(m) ** (2 / a)]);
  }
  const p = [], b = (h, m, x, g) => {
    let w = Math.atan2(h, -m);
    w < 0 && (w += Math.PI * 2);
    let R = Math.atan2(g, x);
    R < 0 && (R += Math.PI * 2);
    const T = St(xo(R, r), 3);
    p.push(`rgba(255, 255, 255, ${T}) ${St(w / (Math.PI * 2) * 100, 2)}%`);
  };
  b(0, -o, 0, 1);
  for (const [h, m, x] of Lu)
    for (let g = 0; g <= u; g++) {
      const [w, R] = f[x ? u - g : g];
      b(h * (c + w), m * (l + R), h * w ** (a - 1), -m * R ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${St(xo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Fs() {
  const e = gn, t = document.documentElement.style, r = yo(e.refFresnelRange, e.refFresnelHardness), a = yo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${St(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${St(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", rn(e.tint)), t.setProperty("--glass-tint-light", rn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", rn(e.sheet)), t.setProperty("--glass-tint-sheet-light", rn(e.sheetLight)), t.setProperty("--glass-ctl-dark", rn(e.control)), t.setProperty("--glass-ctl-light", rn(e.controlLight)), t.setProperty("--glass-text-dark", rn(e.ink)), t.setProperty("--glass-text-light", rn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", rn(e.tally)), t.setProperty("--glass-tint-tally-light", rn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", rn(e.tallyInk)), t.setProperty("--glass-text-tally-light", rn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${St(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${St(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${St(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${St(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${St(e.shadowX)}px ${St(-e.shadowY)}px ${St(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(St(Dt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${St(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(St(Math.log2(Dt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${St(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${St(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${St(Dt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${St(a.width)}px`), t.setProperty("--glass-glare-blur", `${St(a.blur)}px`);
}
function Dt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Iu(e, t, r, a, s, o) {
  const i = Math.abs(e) - r + s, c = Math.abs(t) - a + s, l = Math.max(i, 0), u = Math.max(c, 0), f = o === 2 ? Math.hypot(l, u) : (l ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(i, c), 0) + f - s;
}
function Fu(e, t, r) {
  const a = e / 2, s = t / 2, o = Dt(r.shapeRoundness, 2, 7), i = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), l = Math.max(1.0001, r.refFactor), u = (b, h) => Iu(b - a, h - s, a, s, i, o), f = 256, p = new Float32Array(f + 1);
  for (let b = 0; b <= f; b++) {
    const h = 1 - b / f, m = Math.asin(Dt(h * h, 0, 1)), x = Math.asin(Dt(Math.sin(m) / l, 0, 1));
    p[b] = Math.tan(m - x) * c;
  }
  return (b, h) => {
    const m = -u(b, h);
    if (m < 0 || m >= c) return null;
    const x = p[Math.round(m / c * f)];
    if (x === 0) return null;
    const g = 0.75, w = u(b + g, h) - u(b - g, h), R = u(b, h + g) - u(b, h - g), T = Math.hypot(w, R);
    if (T === 0) return null;
    const P = -x / T;
    return { dx: w * P, dy: R * P };
  };
}
function Du(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), o = s.createImageData(e, t), i = o.data, c = e * t, l = new Float32Array(c), u = new Float32Array(c);
  let f = 0;
  for (let b = 0; b < t; b++)
    for (let h = 0; h < e; h++) {
      const m = r(h + 0.5, b + 0.5);
      if (!m) continue;
      const x = b * e + h;
      l[x] = m.dx, u[x] = m.dy;
      const g = Math.hypot(m.dx, m.dy);
      g > f && (f = g);
    }
  const p = f > 0 ? 127 / f : 0;
  for (let b = 0; b < c; b++) {
    const h = b * 4;
    i[h] = 128 + Dt(Math.round(l[b] * p), -127, 127), i[h + 1] = 128 + Dt(Math.round(u[b] * p), -127, 127), i[h + 2] = 128, i[h + 3] = 255;
  }
  return s.putImageData(o, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const Va = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ja(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${St(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Br = null, zu = 0;
function qu() {
  if (Br) return Br;
  const e = document.createElementNS(ms, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Br = document.createElementNS(ms, "defs"), e.appendChild(Br), document.body.appendChild(e), Br;
}
function dn(e) {
  const t = `glass-refract-${++zu}`, r = document.createElementNS(ms, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), qu().appendChild(r);
  let a = 0, s = 0, o = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let l = null, u = "";
  function f() {
    e.style.setProperty("--glass-pre", gn.blurEdge ? "" : u), e.style.setProperty("--glass-post", gn.blurEdge ? u : "");
  }
  function p() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...gn, shapeRadius: Number.parseFloat(w) } : gn;
  }
  function b() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", ju(a, s, p()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const w = p(), R = Du(a, s, Fu(a, s, w)), T = w.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + Ja(R.scale * (1 + T), Va[0], "r") + Ja(R.scale, Va[1], "g") + Ja(R.scale * (1 - T), Va[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++o}`, u = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (u = "", f()), l = c.map((P) => gn[P]).join(" ");
  }
  function m() {
    i || (i = requestAnimationFrame(() => {
      i = 0, h();
    }));
  }
  const x = new ResizeObserver(([w]) => {
    const R = w.borderBoxSize?.[0], T = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    T.w === a && T.h === s || (a = T.w, s = T.h, b(), m());
  });
  x.observe(e);
  const g = Cu(() => {
    b(), c.map((w) => gn[w]).join(" ") !== l ? m() : f();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), g(), x.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const Bu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Dl(e) {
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
  const o = Hr(s), i = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [l, u] = Bu[e.key] ?? [];
    if (!l) return;
    const f = t.closest("[data-row]");
    if (f && l === "x") c = Hr(f)[Hr(f).indexOf(t) + u];
    else if (f) {
      const p = Hr(f);
      c = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (l === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[i + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], b = p[p.indexOf(s) + u], h = b ? Hr(b) : [];
      c = h.find((m) => m.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Hr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ta(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ko(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Hu = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Uu = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function zl(e, t) {
  dt(t, !0);
  let r = le(t, "items", 19, () => []), a = le(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ re(null), o = /* @__PURE__ */ re(0), i = /* @__PURE__ */ re(0);
  Rt(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), _(i, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), nn(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function c(f) {
    a()(), f.run();
  }
  var l = Uu();
  jt("pointerdown", Yt, (f) => n(s) && !n(s).contains(f.target) && a()()), jt("scroll", Yt, () => a()()), jt("blur", Yt, () => a()()), jt("keydown", Yt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let u;
  tt(l, 21, r, (f) => f.label, (f, p) => {
    var b = Hu(), h = d(b), m = d(h);
    j(() => A(m, n(p).label)), $("click", b, () => c(n(p))), y(f, b);
  }), Pn(l, (f) => _(s, f), () => n(s)), un(l, (f) => dn?.(f)), j(() => u = Tt(l, "", u, { left: `${n(o) ?? ""}px`, top: `${n(i) ?? ""}px` })), $("keydown", l, function(...f) {
    Dl?.apply(this, f);
  }), $("contextmenu", l, (f) => f.preventDefault()), Lr(1, l, () => Ta, () => ({ duration: 140 })), Lr(2, l, () => Ta, () => ({ duration: 90 })), y(e, l), ft();
}
bt(["keydown", "contextmenu", "click"]);
var Yu = /* @__PURE__ */ M('<button class="menu">Back</button>'), Wu = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Qa(e, t) {
  dt(t, !0);
  let r = le(t, "back", 3, !0), a = /* @__PURE__ */ re(void 0);
  Rt(() => n(a).showModal());
  var s = Wu(), o = d(s), i = d(o), c = v(o, 2);
  Ls(c, () => t.children);
  var l = v(c, 2), u = d(l);
  {
    var f = (h) => {
      var m = Yu();
      $("click", m, function(...x) {
        t.onno?.apply(this, x);
      }), y(h, m);
    };
    G(u, (h) => {
      r() && h(f);
    });
  }
  var p = v(u, 2), b = d(p);
  un(s, (h) => dn?.(h)), Pn(s, (h) => _(a, h), () => n(a)), j(() => {
    A(i, t.title), A(b, t.yes);
  }), jt("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), $("keydown", s, (h) => h.stopPropagation()), $("click", p, function(...h) {
    t.onyes?.apply(this, h);
  }), y(e, s), ft();
}
bt(["keydown", "click"]);
const Zn = 236, Ku = 300, Ma = 6, yr = 8, ql = 12, Gu = 38, So = 58, Bl = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Xu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Fl(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Vu(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Eo(r, s, a, t)), s = [];
  }, i = Xu(e);
  for (const c of new Set(i.map((l) => l.day))) {
    const l = i.filter((f) => f.day === c), u = l.flatMap((f) => f.items.flatMap((p) => p.index ?? []));
    r.push({ day: c, top: a, height: So, indices: u }), a += So;
    for (const f of l) {
      const p = { unit: f, items: f.items, first: !0 };
      if (xr([p], t) < Zn * 0.8) {
        o();
        let m = [], x = !0;
        for (const g of f.items)
          m.push(g), xr([{ unit: f, items: m }], t) <= Zn && (a = Eo(r, [{ unit: f, items: m, first: x }], a, t), m = [], x = !1);
        m.length && (s = [{ unit: f, items: m, first: x }]), o();
        continue;
      }
      const b = xr(s, t), h = xr([...s, p], t);
      s.length && h < Zn && Zn / h > b / Zn && o(), s.push(p), xr(s, t) <= Zn && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ar = (e) => e.unit.items.length > 1;
function Hl(e, t) {
  return ar(e) || ar(t) ? ql : Ma;
}
function xr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Ma * (s.items.length - 1) + (ar(s) ? yr * 2 : 0), o && (r -= Hl(e[o - 1], s));
    for (const i of s.items) a += Bl(i);
  }), a ? r / a : 1 / 0;
}
function Eo(e, t, r, a) {
  const s = xr(t, a), o = s <= Ku ? s : Zn, i = Math.round(o), c = t.some(ar), l = c ? t.some((h) => ar(h) && h.first) ? Gu : yr : 0, u = [], f = [];
  let p = 0;
  t.forEach((h, m) => {
    m && (p += Hl(t[m - 1], h));
    const x = Math.round(p);
    if (ar(h) && (p += yr), h.items.forEach((g, w) => {
      w && (p += Ma);
      const R = Math.round(p);
      p += Bl(g) * o, u.push({ index: g.index, twin: g.twin, x: R, y: l, w: Math.round(p) - R, h: i });
    }), ar(h)) {
      p += yr;
      const { g, size: w } = h.unit;
      f.push({ g, size: w, x, w: Math.round(p) - x, h: l + i + yr, label: h.first });
    }
  });
  const b = l + i + (c ? yr : 0);
  return e.push({ top: r, height: b, tiles: u, panels: f }), r + b + (c ? ql : Ma);
}
function Ju(e, t, r) {
  const a = e.filter((l) => l.tiles).map((l) => l.tiles.filter((u) => u.index !== void 0)).filter((l) => l.length), s = a.findIndex((l) => l.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const l = a.flat(), u = l.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return l[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const i = a[s].find((l) => l.index === t), c = (l) => l.x + l.w / 2;
  return o.reduce(
    (l, u) => Math.abs(c(u) - c(i)) < Math.abs(c(l) - c(i)) ? u : l
  ).index;
}
function To(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const ys = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Ul(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const Mo = (e, t, r) => {
  const a = Ul(t);
  return t.filter((s) => ys[e].has(s, a, r));
};
function Qu(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, i = a - 2 / 3 * s, c = (3 * a - i + o) / 2;
    return [c, c - o, i].map((l) => Math.min(1, Math.max(0, l)));
  } catch {
    return null;
  }
}
function Yl(e) {
  try {
    const t = Uint8Array.from(atob(e), (L) => L.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, i = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, l = r >> 23, u = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, p = a >> 15, b = Math.max(3, p ? l ? 5 : 7 : a & 7), h = Math.max(3, p ? a & 7 : l ? 5 : 7);
    let m = l ? 6 : 5, x = 0;
    const g = (L, I, X) => {
      const ee = [];
      for (let K = 0; K < I; K++)
        for (let se = K ? 0 : 1; se * I < L * (I - K); se++) {
          const be = t[m + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          ee.push((be / 7.5 - 1) * X);
        }
      return ee;
    }, w = g(b, h, c), R = g(3, 3, u * 1.25), T = g(3, 3, f * 1.25), P = b / h, C = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), D = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), Z = document.createElement("canvas");
    Z.width = C, Z.height = D;
    const oe = Z.getContext("2d", { willReadFrequently: !0 }), B = oe.createImageData(C, D), O = [], ne = [];
    for (let L = 0, I = 0; L < D; L++)
      for (let X = 0; X < C; X++, I += 4) {
        let ee = s, K = o, se = i;
        for (let U = 0; U < b; U++) O[U] = Math.cos(Math.PI / C * (X + 0.5) * U);
        for (let U = 0; U < h; U++) ne[U] = Math.cos(Math.PI / D * (L + 0.5) * U);
        for (let U = 0, F = 0; U < h; U++)
          for (let W = U ? 0 : 1; W * h < b * (h - U); W++, F++)
            ee += w[F] * O[W] * ne[U] * 2;
        for (let U = 0, F = 0; U < 3; U++)
          for (let W = U ? 0 : 1; W < 3 - U; W++, F++) {
            const ae = O[W] * ne[U] * 2;
            K += R[F] * ae, se += T[F] * ae;
          }
        const be = ee - 2 / 3 * K, de = (3 * ee - be + se) / 2, fe = de - se;
        B.data[I] = Math.max(0, Math.min(255, Math.round(255 * de))), B.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), B.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * be))), B.data[I + 3] = 255;
      }
    return oe.putImageData(B, 0, 0), Z.toDataURL();
  } catch {
    return null;
  }
}
var Zu = /* @__PURE__ */ M("<span> </span>"), $u = /* @__PURE__ */ M('<span class="gone svelte-1q5l86f"> </span>'), ed = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function td(e, t) {
  dt(t, !0);
  const r = /* @__PURE__ */ q(() => [
    t.best && "Best",
    Ea(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = ed();
  let s, o;
  var i = d(a), c = d(i), l = v(i, 2);
  tt(l, 20, () => n(r), (h) => h, (h, m) => {
    var x = Zu();
    let g;
    var w = d(x);
    j(
      (R) => {
        g = Ce(x, 1, "svelte-1q5l86f", null, g, R), A(w, m);
      },
      [
        () => ({ best: m === "Best", hint: m === Ea(t.shot) })
      ]
    ), y(h, x);
  });
  var u = v(l, 2);
  {
    var f = (h) => {
      var m = $u(), x = d(m);
      j(() => A(x, t.shot.old ? "Turned down before" : "Discarded")), y(h, m);
    };
    G(u, (h) => {
      t.kept || h(f);
    });
  }
  var p = v(u, 2), b = d(p);
  j(
    (h, m) => {
      s = Ce(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Te(a, "data-shot", t.shot.s), o = Tt(a, "", o, h), Te(i, "aria-label", t.shot.files[0]), Te(c, "src", m), Te(p, "title", t.kept ? "Discard (X)" : "Keep (K)"), A(b, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Yl(t.shot.th)})` : null
      }),
      () => Il(t.shot)
    ]
  ), $("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), $("click", i, function(...h) {
    t.onopen?.apply(this, h);
  }), $("click", p, function(...h) {
    t.onflip?.apply(this, h);
  }), y(e, a), ft();
}
bt(["contextmenu", "click"]);
const Wl = "photos.theme", Kl = "dark";
function Gl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Kl;
}
function nd() {
  const e = localStorage.getItem(Wl), t = e === "dark" || e === "light" ? e : Kl;
  return document.documentElement.dataset.theme = t, t;
}
function Xl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Wl, e), e;
}
var rd = /* @__PURE__ */ Os('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), ad = /* @__PURE__ */ Os('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), sd = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function xs(e, t) {
  dt(t, !0);
  let r = /* @__PURE__ */ re(ut(Gl()));
  const a = /* @__PURE__ */ q(() => n(r) === "dark" ? "White background" : "Black background");
  var s = sd(), o = d(s), i = d(o);
  {
    var c = (u) => {
      var f = rd();
      y(u, f);
    }, l = (u) => {
      var f = ad();
      y(u, f);
    };
    G(i, (u) => {
      n(r) === "dark" ? u(c) : u(l, -1);
    });
  }
  j(() => {
    Te(s, "title", n(a)), Te(s, "aria-label", n(a));
  }), $("click", s, () => _(r, Xl(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), ft();
}
bt(["click"]);
var od = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67">Add photos</h1>'), ld = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Vl(e, t) {
  dt(t, !0);
  let r = le(t, "children", 3, void 0), a = le(t, "wide", 3, !1), s = le(t, "height", 15, 0);
  var o = ld();
  let i;
  var c = d(o), l = d(c), u = d(l), f = v(l, 2), p = d(f);
  {
    var b = (g) => {
      var w = wn(), R = ze(w);
      Ls(R, r), y(g, w);
    }, h = (g) => {
      var w = od();
      y(g, w);
    };
    G(p, (g) => {
      r() ? g(b) : g(h, -1);
    });
  }
  var m = v(f, 2), x = d(m);
  xs(x, {}), un(c, (g) => dn?.(g)), Fr(() => ea(c, "clientHeight", s)), j(() => i = Ce(o, 1, "topbar svelte-1i8pk67", null, i, { wide: a() })), $("click", u, () => location.assign("/")), y(e, o), ft();
}
bt(["click"]);
var id = /* @__PURE__ */ M("<span> </span>"), cd = /* @__PURE__ */ M('<span class="tag hint svelte-nogjv9"> </span>'), ud = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-nogjv9"/>'), dd = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), fd = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), vd = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), hd = /* @__PURE__ */ M('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), pd = /* @__PURE__ */ M('<link rel="preload" as="image"/>'), gd = /* @__PURE__ */ M('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function _d(e, t) {
  dt(t, !0);
  const r = /* @__PURE__ */ q(() => t.members[t.index]), a = /* @__PURE__ */ q(() => t.members.map((he, ce) => ({ item: he, at: ce })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ q(() => t.members[t.index + 1]);
  let o = /* @__PURE__ */ re(null);
  Rt(() => {
    t.index, n(o)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var i = gd(), c = d(i), l = d(c), u = d(l), f = d(u), p = v(u, 2), b = d(p), h = v(l, 2);
  {
    var m = (he) => {
      var ce = id();
      let ke;
      var Le = d(ce);
      j(() => {
        ke = Ce(ce, 1, "tag svelte-nogjv9", null, ke, { best: t.best }), A(Le, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), y(he, ce);
    };
    G(h, (he) => {
      t.groupSize > 1 && he(m);
    });
  }
  var x = v(h, 2);
  {
    var g = (he) => {
      var ce = cd(), ke = d(ce);
      j((Le) => A(ke, Le), [() => Ea(n(r))]), y(he, ce);
    }, w = /* @__PURE__ */ q(() => Ea(n(r)));
    G(x, (he) => {
      n(w) && he(g);
    });
  }
  var R = v(x, 4), T = d(R), P = v(R, 2), C = v(c, 2);
  let D;
  var Z = d(C), oe = v(Z, 2);
  let B;
  var O = d(oe);
  hs(O, () => n(r).s, (he) => {
    var ce = ud();
    j((ke) => Te(ce, "src", ke), [() => wo(n(r))]), y(he, ce);
  });
  var ne = v(O, 2);
  {
    var L = (he) => {
      var ce = dd();
      y(he, ce);
    };
    G(ne, (he) => {
      n(r).twin && he(L);
    });
  }
  var I = v(oe, 2);
  {
    var X = (he) => {
      var ce = fd(), ke = d(ce), Le = v(ke, 2), Fe = d(Le);
      j(
        (Be) => {
          Te(ke, "src", `/d/${n(r).twin.s ?? ""}.webp`), A(Fe, `Already in your library${Be ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${_s(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), y(he, ce);
    };
    G(I, (he) => {
      n(r).twin && he(X);
    });
  }
  var ee = v(I, 2), K = v(C, 2), se = d(K);
  tt(se, 21, () => n(a), ({ item: he, at: ce }) => he.s, (he, ce) => {
    let ke = () => n(ce).item, Le = () => n(ce).at;
    var Fe = vd();
    let Be;
    var Ve = d(Fe);
    j(
      (Se) => {
        Be = Ce(Fe, 1, "small svelte-nogjv9", null, Be, {
          now: Le() === t.index,
          out: !t.kept[ke().s],
          linked: Le() > 0 && t.members[Le() - 1].g === ke().g
        }), Te(Fe, "aria-label", ke().files[0]), Te(Ve, "src", Se);
      },
      [() => Il(ke())]
    ), $("click", Fe, () => t.ongo(Le() - t.index)), y(he, Fe);
  }), Pn(se, (he) => _(o, he), () => n(o));
  var be = v(se, 2), de = d(be);
  let fe;
  var U = d(de), F = v(de, 2), W = d(F), ae = v(W), ve = d(ae), Y = v(F, 2);
  {
    var ie = (he) => {
      var ce = hd();
      $("click", ce, function(...ke) {
        t.onbest?.apply(this, ke);
      }), y(he, ce);
    };
    G(Y, (he) => {
      t.groupSize > 1 && he(ie);
    });
  }
  var xe = v(K, 2);
  {
    var Ee = (he) => {
      var ce = pd();
      j((ke) => Te(ce, "href", ke), [() => wo(n(s))]), y(he, ce);
    };
    G(xe, (he) => {
      n(s) && he(Ee);
    });
  }
  j(
    (he, ce, ke, Le) => {
      Te(i, "aria-label", n(r).files[0]), A(f, he), A(b, `${ce ?? ""}${ke ?? ""} · ${Le ?? ""}`), A(T, `${t.index + 1} of ${t.members.length ?? ""}`), D = Ce(C, 1, "stage svelte-nogjv9", null, D, { pair: n(r).twin }), Z.disabled = t.index === 0, B = Ce(oe, 1, "svelte-nogjv9", null, B, { out: !t.kept[n(r).s] }), ee.disabled = !n(s), fe = Ce(de, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[n(r).s] }), A(U, t.kept[n(r).s] ? "Keeping" : "Discarded"), A(W, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), A(ve, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => _s(Fl(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => Ht(n(r).bytes)
    ]
  ), $("click", P, function(...he) {
    t.onclose?.apply(this, he);
  }), $("click", Z, () => t.ongo(-1)), $("click", ee, () => t.ongo(1)), $("click", F, function(...he) {
    t.onflip?.apply(this, he);
  }), y(e, i), ft();
}
bt(["click"]);
var bd = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), md = /* @__PURE__ */ M('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), wd = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"> </span> <!>', 1), yd = /* @__PURE__ */ M('<div class="panel svelte-1bn1j5r"><!></div>'), xd = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), kd = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Sd = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Ed = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Td = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Md = /* @__PURE__ */ M('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Ad = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Rd = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Pd = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Cd = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl>'), Od = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Nd(e, t) {
  dt(t, !0);
  let r = le(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ re([]), o = /* @__PURE__ */ re(ut({})), i = /* @__PURE__ */ re(!1), c = /* @__PURE__ */ re(""), l = /* @__PURE__ */ re("all"), u = /* @__PURE__ */ re([]), f = /* @__PURE__ */ re(0), p = /* @__PURE__ */ re(
    !1
    // no ring until a key has been used
  ), b = /* @__PURE__ */ re(!1), h = /* @__PURE__ */ re(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ re([]), x = /* @__PURE__ */ re(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ re(0), w = /* @__PURE__ */ re(0), R = /* @__PURE__ */ re(800), T = /* @__PURE__ */ re(56);
  const P = /* @__PURE__ */ q(() => Ul(n(s))), C = /* @__PURE__ */ q(() => new Set([...n(P).values()].filter((z) => z.length > 1).map((z) => To(z).s))), D = /* @__PURE__ */ q(() => Vu(n(u), n(g))), Z = /* @__PURE__ */ q(() => n(D).rows.filter((z) => z.top + z.height > n(w) - a && z.top < n(w) + n(R) + a)), oe = /* @__PURE__ */ q(() => {
    const z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const S of n(s))
      n(o)[S.s] ? (z.keeping += 1, z.bytes += S.bytes, S.k === "video" && (z.videos += 1)) : S.old || (z.discarding += 1);
    return z;
  }), B = /* @__PURE__ */ q(() => bs(n(oe).keeping - n(oe).videos, n(oe).videos)), O = /* @__PURE__ */ q(() => Object.keys(ys).map((z) => [z, Mo(z, n(s), n(o)).length]));
  async function ne() {
    try {
      _(s, (await sn.shots()).shots), _(o, Object.fromEntries(n(s).map((z) => [z.s, z.keep])), !0), L(n(l)), _(i, !0);
    } catch (z) {
      _(c, z.message, !0);
    }
  }
  nn(ne);
  function L(z) {
    _(l, z, !0), _(u, Mo(z, n(s), n(o))), _(f, 0), _(p, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function X(z) {
    for (const [S, V] of z) n(o)[S] = V;
    I = I.then(async () => {
      try {
        for (const S of [!0, !1]) {
          const V = z.filter((ge) => ge[1] === S).map((ge) => ge[0]);
          V.length && await sn.choose(S ? "keep" : "discard", V);
        }
        _(c, "");
      } catch (S) {
        await ne(), _(c, `That was not saved. ${S.message}`);
      }
    });
  }
  function ee(z) {
    const S = z.filter(([V, ge]) => n(o)[V.s] !== ge).map(([V, ge]) => [V.s, ge]);
    return S.length ? (_(m, [
      ...n(m),
      S.map(([V, ge]) => [V, !ge])
    ]), X(S), !0) : !1;
  }
  function K() {
    const z = n(m).at(-1);
    if (!z) return;
    _(m, n(m).slice(0, -1)), X(z);
    const S = n(u).findIndex((V) => V.s === z[0][0]);
    S >= 0 && fe(S);
  }
  const se = (z, S) => ee(n(P).get(z).map((V) => [V, S]));
  function be(z) {
    const S = To(n(P).get(z));
    ee(n(P).get(z).map((V) => [V, V === S]));
  }
  function de(z) {
    const S = [
      { label: "Open", run: () => _(b, !0) },
      {
        label: n(o)[z.s] ? "Discard" : "Keep",
        run: () => ee([[z, !n(o)[z.s]]])
      }
    ];
    return n(P).get(z.g).length < 2 ? S : [
      ...S,
      {
        label: "Keep only the best alike",
        run: () => be(z.g)
      },
      { label: "Keep all alike", run: () => se(z.g, !0) },
      { label: "Discard all alike", run: () => se(z.g, !1) }
    ];
  }
  async function fe(z) {
    _(f, Math.min(Math.max(z, 0), n(u).length - 1), !0), _(p, !0), await Sa();
    const S = n(D).rows.find((ge) => ge.tiles?.some((De) => De.index === n(f)));
    if (!S) return;
    const V = n(T) + 30;
    S.top < scrollY ? scrollTo({ top: S.top - 12 }) : S.top + S.height + V > scrollY + innerHeight - 90 && scrollTo({ top: S.top + S.height + V - innerHeight + 90 });
  }
  function U(z) {
    if (n(h) || n(x) || !n(u).length || z.altKey || z.metaKey) return;
    const S = z.key.length === 1 ? z.key.toLowerCase() : z.key, V = n(u)[n(f)];
    if (z.ctrlKey) {
      if (S !== "z") return;
      K();
    } else if (S.startsWith("Arrow")) {
      if (n(b) && (S === "ArrowUp" || S === "ArrowDown")) return;
      !n(p) && !n(b) ? fe(W()) : fe(Ju(n(D).rows, n(f), S));
    } else if (S === "Enter" || S === " ") {
      if (z.target.closest?.("button, a") && !n(b)) return;
      _(b, !n(b)), _(p, !0);
    } else if (S === "Escape") _(b, !1);
    else if (S === "?") _(h, "keys");
    else if (S === "u") K();
    else if (S === "a") se(V.g, !0);
    else if (S === "b") be(V.g);
    else if (S === "k") ee([[V, !0]]);
    else if ((S === "x" || S === "Delete") && z.shiftKey) se(V.g, !1);
    else if (S === "x" || S === "Delete") {
      const ge = n(o)[V.s];
      ee([[V, !ge]]), ge && n(b) && fe(n(f) + 1);
    } else return;
    z.preventDefault();
  }
  function F(z) {
    const S = z.filter((V) => n(u)[V].k === "video").length;
    return bs(z.length - S, S);
  }
  function W() {
    return n(D).rows.find((S) => S.tiles?.some((V) => V.index !== void 0) && S.top >= scrollY)?.tiles.find((S) => S.index !== void 0).index ?? 0;
  }
  const ae = (z) => {
    const S = n(P).get(z.g).some((V) => V.twin);
    return z.size === 1 ? "Like one you have" : `${z.size} alike${S ? ", and like one you have" : ""}`;
  };
  var ve = Od();
  jt("keydown", Yt, U);
  var Y = ze(ve);
  Vl(Y, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(z) {
      _(T, z, !0);
    },
    children: (z, S) => {
      var V = wn(), ge = ze(V);
      tt(ge, 17, () => n(O), ([De, Oe]) => De, (De, Oe) => {
        var Re = /* @__PURE__ */ q(() => Tr(n(Oe), 2));
        let J = () => n(Re)[0], ue = () => n(Re)[1];
        var me = wn(), Ae = ze(me);
        {
          var ye = (_e) => {
            var Pe = bd();
            let Qe;
            var Ze = d(Pe), nt = v(Ze), He = d(nt);
            j(
              ($e) => {
                Qe = Ce(Pe, 1, "menu", null, Qe, { on: n(l) === J() }), A(Ze, `${ys[J()].label ?? ""} `), A(He, $e);
              },
              [() => Ge(ue())]
            ), $("click", Pe, () => L(J())), y(_e, Pe);
          };
          G(Ae, (_e) => {
            (ue() || J() === "all" || J() === n(l)) && _e(ye);
          });
        }
        y(De, me);
      }), y(z, V);
    },
    $$slots: { default: !0 }
  });
  var ie = v(Y, 2);
  let xe;
  var Ee = d(ie);
  let he;
  tt(Ee, 21, () => n(Z), (z) => z.top, (z, S) => {
    var V = wn(), ge = ze(V);
    {
      var De = (Re) => {
        var J = kd();
        let ue;
        var me = d(J);
        tt(me, 17, () => n(S).panels, (ye) => ye.x, (ye, _e) => {
          var Pe = yd();
          let Qe;
          var Ze = d(Pe);
          {
            var nt = (He) => {
              var $e = wd(), rt = ze($e), E = d(rt), N = v(rt, 2);
              {
                var H = (te) => {
                  var we = md(), Me = ze(we), Ie = v(Me, 2), qe = v(Ie, 2);
                  $("click", Me, () => be(n(_e).g)), $("click", Ie, () => se(n(_e).g, !0)), $("click", qe, () => se(n(_e).g, !1)), y(te, we);
                };
                G(N, (te) => {
                  n(_e).size > 1 && te(H);
                });
              }
              j((te) => A(E, te), [() => ae(n(_e))]), y(He, $e);
            };
            G(Ze, (He) => {
              n(_e).label && He(nt);
            });
          }
          j(() => Qe = Tt(Pe, "", Qe, {
            left: `${n(_e).x ?? ""}px`,
            width: `${n(_e).w ?? ""}px`,
            height: `${n(_e).h ?? ""}px`
          })), y(ye, Pe);
        });
        var Ae = v(me, 2);
        tt(Ae, 17, () => n(S).tiles, (ye) => ye.twin ? `twin ${ye.x}` : n(u)[ye.index].s, (ye, _e) => {
          var Pe = wn(), Qe = ze(Pe);
          {
            var Ze = (He) => {
              var $e = xd();
              let rt;
              var E = d($e);
              j(() => {
                rt = Tt($e, "", rt, {
                  left: `${n(_e).x ?? ""}px`,
                  top: `${n(_e).y ?? ""}px`,
                  width: `${n(_e).w ?? ""}px`,
                  height: `${n(_e).h ?? ""}px`
                }), Te(E, "src", `/t/${n(_e).twin.s ?? ""}.webp`);
              }), y(He, $e);
            }, nt = (He) => {
              const $e = /* @__PURE__ */ q(() => n(u)[n(_e).index]);
              {
                let rt = /* @__PURE__ */ q(() => n(C).has(n($e).s)), E = /* @__PURE__ */ q(() => n(p) && n(f) === n(_e).index);
                td(He, {
                  get shot() {
                    return n($e);
                  },
                  get box() {
                    return n(_e);
                  },
                  get kept() {
                    return n(o)[n($e).s];
                  },
                  get best() {
                    return n(rt);
                  },
                  get focused() {
                    return n(E);
                  },
                  onopen: () => {
                    _(f, n(_e).index, !0), _(b, !0);
                  },
                  onflip: () => ee([[n($e), !n(o)[n($e).s]]]),
                  onmenu: (N) => {
                    N.preventDefault(), _(f, n(_e).index, !0), _(x, { x: N.clientX, y: N.clientY, shot: n($e) });
                  }
                });
              }
            };
            G(Qe, (He) => {
              n(_e).twin ? He(Ze) : He(nt, -1);
            });
          }
          y(ye, Pe);
        }), j(() => ue = Tt(J, "", ue, {
          top: `${n(S).top ?? ""}px`,
          height: `${n(S).height ?? ""}px`
        })), y(Re, J);
      }, Oe = (Re) => {
        var J = Sd();
        let ue;
        var me = d(J), Ae = v(me), ye = d(Ae);
        j(
          (_e, Pe) => {
            ue = Tt(J, "", ue, { top: `${n(S).top ?? ""}px` }), A(me, `${_e ?? ""} `), A(ye, Pe);
          },
          [
            () => _s(n(S).day),
            () => F(n(S).indices)
          ]
        ), y(Re, J);
      };
      G(ge, (Re) => {
        n(S).tiles ? Re(De) : Re(Oe, -1);
      });
    }
    y(z, V);
  });
  var ce = v(Ee, 2);
  {
    var ke = (z) => {
      var S = Ed(), V = d(S);
      j(() => A(V, n(l) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(z, S);
    };
    G(ce, (z) => {
      n(i) && !n(u).length && z(ke);
    });
  }
  var Le = v(ie, 2), Fe = d(Le);
  {
    var Be = (z) => {
      var S = Td(), V = d(S);
      j(() => A(V, n(c) || r())), y(z, S);
    };
    G(Fe, (z) => {
      (n(c) || r()) && z(Be);
    });
  }
  var Ve = v(Fe, 2), Se = d(Ve), je = v(d(Se)), Ne = d(je), Ye = v(je, 4);
  let We;
  var Ke = d(Ye), et = v(Se, 2), lt = v(et, 2), mt = v(lt, 2), st = v(mt, 2), vt = d(st);
  un(Ve, (z) => dn?.(z));
  var ht = v(Le, 2);
  {
    var Pt = (z) => {
      {
        let S = /* @__PURE__ */ q(() => de(n(x).shot));
        zl(z, {
          get x() {
            return n(x).x;
          },
          get y() {
            return n(x).y;
          },
          get items() {
            return n(S);
          },
          onclose: () => _(x, null)
        });
      }
    };
    G(ht, (z) => {
      n(x) && z(Pt);
    });
  }
  var Mt = v(ht, 2);
  {
    var It = (z) => {
      {
        let S = /* @__PURE__ */ q(() => n(C).has(n(u)[n(f)].s)), V = /* @__PURE__ */ q(() => n(P).get(n(u)[n(f)].g).length);
        _d(z, {
          get members() {
            return n(u);
          },
          get index() {
            return n(f);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(S);
          },
          get groupSize() {
            return n(V);
          },
          ongo: (ge) => fe(n(f) + ge),
          onflip: () => ee([
            [
              n(u)[n(f)],
              !n(o)[n(u)[n(f)].s]
            ]
          ]),
          onbest: () => be(n(u)[n(f)].g),
          onclose: () => _(b, !1)
        });
      }
    };
    G(Mt, (z) => {
      n(b) && n(u)[n(f)] && z(It);
    });
  }
  var pt = v(Mt, 2);
  {
    var wt = (z) => {
      {
        let S = /* @__PURE__ */ q(() => n(B) ? `Add ${n(B)}?` : "Finish without adding any?"), V = /* @__PURE__ */ q(() => n(B) ? "Add to library" : "Finish");
        Qa(z, {
          get title() {
            return n(S);
          },
          get yes() {
            return n(V);
          },
          onno: () => _(h, ""),
          onyes: async () => {
            _(h, ""), await I, t.onadd();
          },
          children: (ge, De) => {
            var Oe = Md(), Re = d(Oe);
            {
              var J = (_e) => {
                var Pe = Mn();
                j((Qe) => A(Pe, `${Qe ?? ""} will be copied into the library.`), [() => Ht(n(oe).bytes)]), y(_e, Pe);
              };
              G(Re, (_e) => {
                n(B) && _e(J);
              });
            }
            var ue = v(Re, 2);
            {
              var me = (_e) => {
                var Pe = Mn();
                j((Qe) => A(Pe, `The ${Qe ?? ""} discarded will be remembered as turned down.`), [() => Ge(n(oe).discarding)]), y(_e, Pe);
              };
              G(ue, (_e) => {
                n(oe).discarding && _e(me);
              });
            }
            var Ae = v(ue, 2), ye = d(Ae);
            j(() => A(ye, t.batch.source)), y(ge, Oe);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ct = (z) => {
      Qa(z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => _(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (S, V) => {
          var ge = Ad();
          y(S, ge);
        },
        $$slots: { default: !0 }
      });
    }, it = (z) => {
      Qa(z, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => _(h, ""),
        onyes: () => _(h, ""),
        children: (S, V) => {
          var ge = Cd();
          tt(
            ge,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([De, Oe]) => De,
            (De, Oe) => {
              var Re = /* @__PURE__ */ q(() => Tr(Oe, 2));
              let J = () => n(Re)[0], ue = () => n(Re)[1];
              var me = Pd(), Ae = ze(me);
              tt(Ae, 20, () => J().split(" "), (Pe) => Pe, (Pe, Qe) => {
                var Ze = Rd(), nt = d(Ze);
                j(() => A(nt, Qe)), y(Pe, Ze);
              });
              var ye = v(Ae, 2), _e = d(ye);
              j(() => A(_e, ue())), y(De, me);
            }
          ), y(S, ge);
        },
        $$slots: { default: !0 }
      });
    };
    G(pt, (z) => {
      n(h) === "add" ? z(wt) : n(h) === "cancel" ? z(Ct, 1) : n(h) === "keys" && z(it, 2);
    });
  }
  j(
    (z, S) => {
      xe = Tt(ie, "", xe, { "padding-top": `${n(T) + 30}px` }), he = Tt(Ee, "", he, { height: `${n(D).height ?? ""}px` }), A(Ne, z), We = Ce(Ye, 1, "svelte-1bn1j5r", null, We, { some: n(oe).discarding }), A(Ke, S), et.disabled = !n(m).length, st.disabled = !n(i), A(vt, n(B) ? `Add ${n(B)}` : "Finish");
    },
    [
      () => Ge(n(oe).keeping),
      () => Ge(n(oe).discarding)
    ]
  ), pu("y", () => n(w), (z) => _(w, z, !0)), jl("innerHeight", (z) => _(R, z, !0)), ea(Ee, "clientWidth", (z) => _(g, z)), $("click", et, K), $("click", lt, () => _(h, "keys")), $("click", mt, () => _(h, "cancel")), $("click", st, () => _(h, "add")), y(e, ve), ft();
}
bt(["click"]);
var Ld = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), jd = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Id = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Fd = /* @__PURE__ */ M(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function Dd(e, t) {
  dt(t, !0);
  let r = le(t, "error", 3, ""), a = /* @__PURE__ */ re(""), s = /* @__PURE__ */ re(ut([])), o = /* @__PURE__ */ re(!1), i = /* @__PURE__ */ re(!1), c = /* @__PURE__ */ re("");
  async function l() {
    _(s, (await sn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  nn(() => {
    l();
    const C = setInterval(l, 4e3);
    return () => clearInterval(C);
  });
  async function u() {
    _(o, !0), _(c, "");
    try {
      _(a, (await sn.pick()).path ?? n(a), !0);
    } catch (C) {
      _(c, C.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function f(C) {
    _(i, !0), await t.onscan(C), _(i, !1);
  }
  var p = Fd(), b = v(d(p), 4);
  tt(
    b,
    17,
    () => n(s),
    (C) => C.path,
    (C, D) => {
      var Z = Ld(), oe = v(d(Z), 2), B = d(oe), O = v(B), ne = d(O), L = v(oe, 2), I = d(L);
      j(
        (X) => {
          Z.disabled = n(i), A(B, `${(n(D).label || "Card") ?? ""} `), A(ne, n(D).path), A(I, `${X ?? ""} on it`);
        },
        [() => Ht(n(D).used)]
      ), $("click", Z, () => f(n(D).path)), y(C, Z);
    },
    (C) => {
      var D = jd();
      y(C, D);
    }
  );
  var h = v(b, 2), m = d(h);
  dc(m);
  var x = v(m, 2), g = d(x), w = v(x, 2), R = d(w), T = v(h, 2);
  {
    var P = (C) => {
      var D = Id(), Z = d(D);
      j(() => A(Z, n(c) || r())), y(C, D);
    };
    G(T, (C) => {
      (n(c) || r()) && C(P);
    });
  }
  j(
    (C) => {
      x.disabled = n(o), A(g, n(o) ? "Choosing…" : "Browse…"), w.disabled = C, A(R, n(i) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(i)]
  ), jt("submit", h, (C) => {
    C.preventDefault(), f(n(a));
  }), Ll(m, () => n(a), (C) => _(a, C)), $("click", x, u), y(e, p), ft();
}
bt(["click"]);
var zd = /* @__PURE__ */ M('<p class="source mono svelte-1p70u5a"> </p>'), qd = /* @__PURE__ */ M("<p>Cancelling…</p>"), Bd = /* @__PURE__ */ M('<span class="figures svelte-1p70u5a"> </span>'), Hd = /* @__PURE__ */ M('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), Ud = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), Yd = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Wd = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Kd = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), Gd = /* @__PURE__ */ M('<button class="svelte-1p70u5a">Cancel this import</button>'), Xd = /* @__PURE__ */ M('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), Vd = /* @__PURE__ */ M('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Jd = /* @__PURE__ */ M('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function Qd(e, t) {
  dt(t, !0);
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), i = /* @__PURE__ */ q(() => t.batch?.progress ?? null), c = /* @__PURE__ */ q(() => n(o).indexOf(n(i)?.step)), l = /* @__PURE__ */ q(() => n(i)?.step === "reading" || n(i)?.step === "copying"), u = (P) => n(l) ? Ht(P) : Ge(P), f = /* @__PURE__ */ q(() => n(i)?.total ? Math.min(n(i).done / n(i).total, 1) : null);
  var p = Jd(), b = d(p), h = d(b), m = d(h), x = v(h, 2);
  {
    var g = (P) => {
      var C = zd(), D = d(C);
      j(() => A(D, t.batch.source)), y(P, C);
    };
    G(x, (P) => {
      t.batch && P(g);
    });
  }
  var w = v(b, 2);
  {
    var R = (P) => {
      var C = qd();
      y(P, C);
    }, T = (P) => {
      var C = Vd(), D = ze(C);
      tt(D, 22, () => n(o), (L) => L, (L, I, X) => {
        var ee = Ud(), K = ze(ee);
        let se;
        var be = d(K), de = d(be), fe = v(be, 2), U = d(fe), F = v(fe, 2);
        {
          var W = (Y) => {
            var ie = Bd(), xe = d(ie);
            j((Ee, he) => A(xe, `${Ee ?? ""} of ${he ?? ""}`), [
              () => u(n(i).done),
              () => u(n(i).total)
            ]), y(Y, ie);
          };
          G(F, (Y) => {
            n(X) === n(c) && n(i).total && Y(W);
          });
        }
        var ae = v(K, 2);
        {
          var ve = (Y) => {
            var ie = Hd(), xe = ze(ie);
            let Ee;
            var he = d(xe);
            let ce;
            var ke = v(xe, 2), Le = d(ke);
            j(
              (Fe) => {
                Ee = Ce(xe, 1, "track svelte-1p70u5a", null, Ee, { unknown: n(f) === null }), ce = Tt(he, "", ce, { width: `${(n(f) ?? 0.3) * 100}%` }), A(Le, `${Fe ?? ""} `);
              },
              [() => yu(n(i).left)]
            ), y(Y, ie);
          };
          G(ae, (Y) => {
            n(X) === n(c) && t.running && Y(ve);
          });
        }
        j(() => {
          se = Ce(K, 1, "svelte-1p70u5a", null, se, { done: n(X) < n(c), now: n(X) === n(c) }), A(de, n(X) < n(c) ? "✓" : ""), A(U, r[I]);
        }), y(L, ee);
      });
      var Z = v(D, 2);
      {
        var oe = (L) => {
          var I = Wd(), X = d(I), ee = d(X), K = d(ee), se = v(ee), be = d(se), de = v(X, 2);
          tt(de, 17, () => a, ([fe, U]) => fe, (fe, U) => {
            var F = /* @__PURE__ */ q(() => Tr(n(U), 2));
            let W = () => n(F)[0], ae = () => n(F)[1];
            var ve = wn(), Y = ze(ve);
            {
              var ie = (xe) => {
                var Ee = Yd(), he = d(Ee), ce = d(he), ke = v(he), Le = d(ke);
                j(
                  (Fe) => {
                    Ce(Ee, 1, ou(W()), "svelte-1p70u5a"), A(ce, Fe), A(Le, ae());
                  },
                  [() => Ge(t.batch.counts[W()] ?? 0)]
                ), y(xe, Ee);
              };
              G(Y, (xe) => {
                (t.batch.counts[W()] || W() === "new") && xe(ie);
              });
            }
            y(fe, ve);
          }), j(
            (fe, U) => {
              A(K, fe), A(be, `found, ${U ?? ""}`);
            },
            [
              () => Ge(t.batch.files),
              () => Ht(t.batch.bytes)
            ]
          ), y(L, I);
        };
        G(Z, (L) => {
          t.batch && !n(s) && t.batch.files && L(oe);
        });
      }
      var B = v(Z, 2);
      {
        var O = (L) => {
          var I = Kd(), X = v(d(I), 2);
          $("click", X, function(...ee) {
            t.onstop?.apply(this, ee);
          }), y(L, I);
        }, ne = (L) => {
          var I = Xd(), X = ze(I), ee = d(X), K = v(X, 2), se = d(K), be = v(se, 2);
          {
            var de = (fe) => {
              var U = Gd();
              $("click", U, function(...F) {
                t.oncancel?.apply(this, F);
              }), y(fe, U);
            };
            G(be, (fe) => {
              n(s) || fe(de);
            });
          }
          j(() => A(ee, t.error || "This was interrupted. Everything done so far is kept.")), $("click", se, function(...fe) {
            t.oncontinue?.apply(this, fe);
          }), y(L, I);
        };
        G(B, (L) => {
          t.running ? L(O) : L(ne, -1);
        });
      }
      y(P, C);
    };
    G(w, (P) => {
      t.running === "drop" ? P(R) : P(T, -1);
    });
  }
  j(() => A(m, n(s) ? "Adding your photos" : "Looking for new photos")), y(e, p), ft();
}
bt(["click"]);
var Zd = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), $d = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), ef = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function tf(e, t) {
  dt(t, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ re(ut(localStorage.getItem(s)));
  const i = /* @__PURE__ */ q(() => n(r)?.batch ?? null), c = /* @__PURE__ */ q(() => !n(i) || n(i).phase === "done" && n(o) === n(i).created_at ? "start" : n(i).phase);
  async function l() {
    try {
      _(r, await sn.status(), !0), _(a, "");
    } catch (x) {
      _(a, x.message, !0);
    }
  }
  async function u(x) {
    try {
      await x(), await l();
    } catch (g) {
      await l(), _(a, g.message, !0);
    }
  }
  nn(() => {
    document.title = "Add photos";
    let x = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await l(), x = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(x);
  });
  function f() {
    _(o, n(i).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = wn(), b = ze(p);
  {
    var h = (x) => {
      {
        let g = /* @__PURE__ */ q(() => n(r).error || n(a));
        Nd(x, {
          get batch() {
            return n(i);
          },
          onadd: () => u(sn.add),
          oncancel: () => u(sn.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, m = (x) => {
      var g = ef(), w = ze(g);
      Vl(w, {});
      var R = v(w, 2), T = d(R);
      {
        var P = (B) => {
          var O = Zd(), ne = d(O);
          j(() => A(ne, n(a) || "Loading…")), y(B, O);
        }, C = (B) => {
          var O = $d();
          y(B, O);
        }, D = (B) => {
          {
            let O = /* @__PURE__ */ q(() => n(a) || n(r).error);
            Dd(B, {
              onscan: (ne) => u(() => sn.scan(ne)),
              get error() {
                return n(O);
              }
            });
          }
        }, Z = (B) => {
          Au(B, {
            get batch() {
              return n(i);
            },
            onread: f
          });
        }, oe = (B) => {
          {
            let O = /* @__PURE__ */ q(() => n(c) === "start" ? null : n(i)), ne = /* @__PURE__ */ q(() => n(a) || n(r).error);
            Qd(B, {
              get batch() {
                return n(O);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(ne);
              },
              onstop: () => u(sn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? sn.add() : sn.scan()),
              oncancel: () => u(sn.drop)
            });
          }
        };
        G(T, (B) => {
          n(r) === null ? B(P) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? B(D, 2) : n(c) === "done" && !n(r).running ? B(Z, 3) : B(oe, -1) : B(C, 1);
        });
      }
      y(x, g);
    };
    G(b, (x) => {
      n(c) === "review" && !n(r).running ? x(h) : x(m, -1);
    });
  }
  y(e, p), ft();
}
const jr = "G:\\photos", Ao = [
  {
    id: 0,
    name: "no_image_content",
    title: "No image content",
    blurb: "Every exclude rule in the set, and what each one takes. Shown so that nothing is invisible — it starts as the nine categorical prefilter rules and grows as you work.",
    sheet: !1,
    rule: !1,
    heading: ["rule", "decision"],
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Container directories",
    blurb: "The biggest single win. node_modules, .git, site-packages, .venv, .cache, AppData, vendor, browser profiles — `home-chris arch backup` is 1,077,495 files and is the target.",
    heading: ["directory name", "directories"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Re-cost against current rules (~2-3 s)",
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every extension still kept, with count and bytes. .gif, .webp and .bmp resolve in one click each.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Dimensions",
    blurb: "The filter that actually kills the 54,899 .png. Nearly all UI and web assets die at a long edge of 512 or less.",
    heading: ["long edge", ""],
    // Bands are cumulative because that is what one `long_edge <= N` rule
    // means: picking <=512 takes <=256 and <=64 with it. Saying so on the row
    // is cheaper than a range predicate nobody asked for.
    note: "Bands are cumulative: <=512 includes <=256 and <=64.",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact-dimension clusters",
    blurb: "Screenshots pile up hard at your screen and phone resolutions. This is what separates 'these 4,000 are all 1920x1080' in one action.",
    heading: ["width x height", ""],
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "EXIF camera presence",
    blurb: "A sort, not a filter. Messaging apps strip EXIF, so the absence of a camera tag is not evidence of anything — use it to order the remainder for review, folder by folder.",
    rule: !1,
    heading: ["camera tag", ""],
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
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
    blurb: "The eight trees, then the second level. Accept lumix\\DCIM and usb f\\DCIM (189 GB, pure camera) wholesale; scrutinise the backup trees.",
    heading: ["folder", ""],
    drill: !0,
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${jr}\\${t}\\${e.key}` : `${jr}\\${e.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "The remainder, as a plain contact sheet. Nothing reaches the vault without having been seen at thumbnail scale at least once.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Directory tree",
    blurb: "What is left of the folder structure, expanded one level at a time. A folder only appears while it still holds something, so excluding one removes it from the tree — which is what makes this readable as a shrinking list of places still to decide. Biggest first, not alphabetical.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function Jl(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = jr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ds(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function nf(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function rf(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Ql(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && rf(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var af = /* @__PURE__ */ M('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), sf = /* @__PURE__ */ M('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), of = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7">…</div>'), lf = /* @__PURE__ */ M('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), cf = /* @__PURE__ */ M('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), uf = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7"> </div>'), df = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function ff(e, t) {
  dt(t, !0);
  let r = le(t, "counts", 3, null), a = le(t, "files", 3, null), s = le(t, "filesAt", 3, null), o = le(t, "stale", 3, !1), i = le(t, "candidate", 3, null), c = le(t, "busy", 3, !1);
  const l = /* @__PURE__ */ q(() => r() && i() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var u = df(), f = d(u);
  let p;
  var b = v(d(f), 2);
  {
    var h = (B) => {
      var O = sf(), ne = ze(O), L = d(ne), I = d(L), X = v(L, 2), ee = d(X), K = v(X, 4), se = d(K), be = v(K, 2), de = d(be), fe = v(ne, 2);
      {
        var U = (F) => {
          var W = af(), ae = v(d(W), 2), ve = d(ae), Y = v(ae, 2), ie = d(Y), xe = v(Y, 4), Ee = d(xe), he = v(xe, 2), ce = d(he), ke = v(he, 2), Le = d(ke);
          j(
            (Fe, Be, Ve, Se, je) => {
              A(ve, `kept ${Fe ?? ""}`), A(ie, Be), A(Ee, `excluded ${Ve ?? ""}`), A(ce, Se), A(Le, `${n(l) >= 0 ? "+" : ""}${je ?? ""} excluded`);
            },
            [
              () => Ge(r().candidate_kept_paths),
              () => Ht(r().candidate_kept_bytes),
              () => Ge(r().candidate_excluded_paths),
              () => Ht(r().candidate_excluded_bytes),
              () => Ge(n(l))
            ]
          ), y(F, W);
        };
        G(fe, (F) => {
          i() && F(U);
        });
      }
      j(
        (F, W, ae, ve) => {
          A(I, `kept ${F ?? ""}`), A(ee, W), A(se, `excluded ${ae ?? ""}`), A(de, ve);
        },
        [
          () => Ge(r().kept_paths),
          () => Ht(r().kept_bytes),
          () => Ge(r().excluded_paths),
          () => Ht(r().excluded_bytes)
        ]
      ), y(B, O);
    }, m = (B) => {
      var O = of();
      y(B, O);
    };
    G(b, (B) => {
      r() ? B(h) : B(m, -1);
    });
  }
  var x = v(f, 2);
  let g;
  var w = d(x), R = v(d(w), 3), T = d(R), P = v(R, 2);
  {
    var C = (B) => {
      var O = lf();
      y(B, O);
    };
    G(P, (B) => {
      o() && a() && a() !== "loading" && B(C);
    });
  }
  var D = v(w, 2);
  {
    var Z = (B) => {
      var O = cf(), ne = ze(O);
      let L;
      var I = d(ne), X = d(I), ee = v(I, 2), K = d(ee), se = v(ee, 4), be = d(se), de = v(se, 2), fe = d(de), U = v(ne, 2), F = d(U);
      j(
        (W, ae, ve, Y) => {
          L = Ce(ne, 1, "line svelte-1vgp6n7", null, L, { outdated: o() }), A(X, `kept ${W ?? ""}`), A(K, ae), A(be, `excluded ${ve ?? ""}`), A(fe, Y), A(F, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ge(a().kept_files),
          () => Ht(a().kept_bytes),
          () => Ge(a().excluded_files),
          () => Ht(a().excluded_bytes)
        ]
      ), y(B, O);
    }, oe = (B) => {
      var O = uf(), ne = d(O);
      j(() => A(ne, a() === "loading" ? "counting…" : "not counted yet")), y(B, O);
    };
    G(D, (B) => {
      a() && a() !== "loading" ? B(Z) : B(oe, -1);
    });
  }
  j(() => {
    p = Ce(f, 1, "block svelte-1vgp6n7", null, p, { busy: c() }), g = Ce(x, 1, "block svelte-1vgp6n7", null, g, { busy: a() === "loading" }), R.disabled = a() === "loading", A(T, a() === "loading" ? "counting…" : "recount");
  }), $("click", R, function(...B) {
    t.onfiles?.apply(this, B);
  }), y(e, u), ft();
}
bt(["click"]);
let Ro = "";
var vf = /* @__PURE__ */ M('<span class="badge"> </span>'), hf = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), pf = /* @__PURE__ */ M('<button class="link">Clear</button>'), gf = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), _f = /* @__PURE__ */ M('<span class="n"> </span>'), bf = /* @__PURE__ */ M('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), mf = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), wf = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), yf = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function xf(e, t) {
  dt(t, !0);
  let r = le(t, "dimensions", 19, () => []), a = le(t, "filters", 19, () => ({})), s = le(t, "onfilter", 3, () => {
  });
  const o = 20, i = {
    kind: 0,
    year: 1,
    month: 1,
    camera: 2,
    lens: 2,
    ext: 2,
    root: 2,
    orient: 3,
    res: 3,
    size: 3,
    grade: 3,
    gps: 4,
    pair: 4,
    dup: 4,
    dated: 4
  }, c = (C) => {
    const [D, Z] = [
      i[r()[C - 1]?.name],
      i[r()[C].name]
    ];
    return D !== void 0 && Z !== void 0 && D !== Z;
  };
  let l = /* @__PURE__ */ re(ut(Ro)), u = /* @__PURE__ */ re("");
  const f = (C) => a()[C] ?? [], p = /* @__PURE__ */ q(() => r().find((C) => C.name === n(l)) ?? r().find((C) => f(C.name).length > 0) ?? r().find((C) => C.options.length > 3) ?? // a list worth a look
  r()[0]), b = /* @__PURE__ */ q(() => n(u).trim().toLowerCase().split(/\s+/)), h = /* @__PURE__ */ q(() => (n(p)?.options ?? []).filter((C) => n(b).every((D) => C.label.toLowerCase().includes(D))));
  function m(C) {
    _(l, Ro = C, !0), _(u, "");
  }
  function x(C) {
    C.key !== "Escape" || !n(u) || (C.preventDefault(), C.stopPropagation(), _(u, ""));
  }
  function g(C) {
    const D = f(n(p).name);
    s()(n(p).name, D.includes(C) ? D.filter((Z) => Z !== C) : [...D, C]);
  }
  var w = yf(), R = d(w);
  tt(R, 23, r, (C) => C.name, (C, D, Z, oe) => {
    const B = /* @__PURE__ */ q(() => f(n(D).name).length);
    var O = hf();
    let ne;
    var L = d(O), I = d(L), X = v(L, 2);
    {
      var ee = (K) => {
        var se = vf(), be = d(se);
        j(() => A(be, n(B))), y(K, se);
      };
      G(X, (K) => {
        n(B) && K(ee);
      });
    }
    j(
      (K) => {
        ne = Ce(O, 1, "item kind svelte-19tg5h7", null, ne, K), Te(O, "aria-selected", n(D) === n(p)), Te(O, "data-current", n(D) === n(p)), A(I, n(D).title);
      },
      [
        () => ({
          here: n(D) === n(p),
          starts: c(n(Z))
        })
      ]
    ), $("click", O, () => m(n(D).name)), y(C, O);
  });
  var T = v(R, 2);
  {
    var P = (C) => {
      var D = wf(), Z = d(D), oe = d(Z), B = d(oe), O = v(oe, 2);
      {
        var ne = (K) => {
          var se = pf();
          $("click", se, () => s()(n(p).name, [])), y(K, se);
        }, L = /* @__PURE__ */ q(() => f(n(p).name).length);
        G(O, (K) => {
          n(L) && K(ne);
        });
      }
      var I = v(Z, 2);
      {
        var X = (K) => {
          var se = gf();
          j(() => Te(se, "aria-label", `Search ${n(p).title ?? ""}`)), $("keydown", se, x), Ll(se, () => n(u), (be) => _(u, be)), y(K, se);
        };
        G(I, (K) => {
          n(p).options.length > o && K(X);
        });
      }
      var ee = v(I, 2);
      tt(
        ee,
        21,
        () => n(h),
        (K) => K.value,
        (K, se) => {
          const be = /* @__PURE__ */ q(() => f(n(p).name).includes(n(se).value));
          var de = bf();
          let fe;
          var U = v(d(de), 2), F = d(U), W = v(U, 2);
          {
            var ae = (ve) => {
              var Y = _f(), ie = d(Y);
              j((xe) => A(ie, xe), [() => Ge(n(se).count)]), y(ve, Y);
            };
            G(W, (ve) => {
              n(se).count !== null && ve(ae);
            });
          }
          j(() => {
            fe = Ce(de, 1, "item", null, fe, { on: n(be) }), Te(de, "aria-checked", n(be)), Te(de, "title", n(se).label), A(F, n(se).label);
          }), $("click", de, () => g(n(se).value)), y(K, de);
        },
        (K) => {
          var se = mf(), be = d(se);
          j((de) => A(be, de), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(K, se);
        }
      ), j(() => {
        Te(D, "aria-label", n(p).title), A(B, n(p).title);
      }), y(C, D);
    };
    G(T, (C) => {
      n(p) && C(P);
    });
  }
  y(e, w), ft();
}
bt(["click", "keydown"]);
var kf = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ha(e, t) {
  dt(t, !0);
  let r = le(t, "left", 3, 0), a = /* @__PURE__ */ re(null);
  nn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = kf();
  let o;
  var i = d(s);
  Ls(i, () => t.children), Pn(s, (c) => _(a, c), () => n(a)), un(s, (c) => dn?.(c)), j(() => {
    Te(s, "aria-label", t.label), o = Tt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), $("keydown", s, function(...c) {
    Dl?.apply(this, c);
  }), Lr(1, s, () => Ta, () => ({ duration: 180 })), Lr(2, s, () => Ta, () => ({ duration: 110 })), y(e, s), ft();
}
bt(["keydown"]);
const Zl = "photos.stack", zs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Za = { on: !0, look: zs[0].value, level: null };
function Sf(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Za };
  }
  return t === null || typeof t != "object" ? { ...Za } : {
    on: t.on !== !1,
    look: zs.some((r) => r.value === t.look) ? t.look : Za.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Ef() {
  return Sf(localStorage.getItem(Zl));
}
function Po({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Zl, JSON.stringify(a)), a;
}
function Tf(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Co(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Mf = /* @__PURE__ */ M('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Af = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Rf = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Pf = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Cf = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Of = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Nf = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Lf(e, t) {
  dt(t, !0);
  let r = le(t, "offered", 3, null), a = le(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(t, "none", 3, !1), o = le(t, "onstack", 3, () => {
  });
  const i = /* @__PURE__ */ q(() => r()?.levels ?? []), c = /* @__PURE__ */ q(() => t.stacking.level ?? r()?.default);
  let l = /* @__PURE__ */ re(null);
  function u(T) {
    const P = { ...t.stacking, ...T };
    a().photos > 0 ? _(l, P, !0) : o()(P);
  }
  function f(T) {
    T !== n(c) && u({ level: T === r().default ? null : T });
  }
  var p = Nf(), b = d(p), h = v(d(b), 2);
  let m;
  var x = v(b, 2);
  {
    var g = (T) => {
      var P = Cf(), C = ze(P), D = v(d(C), 2);
      tt(D, 21, () => zs, (ne) => ne.value, (ne, L) => {
        var I = Mf();
        let X;
        var ee = d(I), K = v(ee);
        j(() => {
          X = Ce(I, 1, "look svelte-qfl0n1", null, X, { on: t.stacking.look === n(L).value }), Te(I, "aria-checked", t.stacking.look === n(L).value), Ce(ee, 1, `mini ${n(L).value ?? ""}`, "svelte-qfl0n1"), A(K, ` ${n(L).label ?? ""}`);
        }), $("click", I, () => o()({ ...t.stacking, look: n(L).value })), y(ne, I);
      });
      var Z = v(C, 2);
      {
        var oe = (ne) => {
          var L = Rf(), I = v(d(L), 2);
          tt(I, 21, () => n(i), (X) => X.value, (X, ee) => {
            var K = Af();
            let se;
            var be = d(K);
            j(() => {
              se = Ce(K, 1, "segment svelte-qfl0n1", null, se, { on: n(ee).value === n(c) }), Te(K, "aria-checked", n(ee).value === n(c)), A(be, n(ee).label);
            }), $("click", K, () => f(n(ee).value)), y(X, K);
          }), y(ne, L);
        };
        G(Z, (ne) => {
          n(i).length && ne(oe);
        });
      }
      var B = v(Z, 2);
      {
        var O = (ne) => {
          var L = Pf();
          y(ne, L);
        };
        G(B, (ne) => {
          s() && ne(O);
        });
      }
      y(T, P);
    };
    G(x, (T) => {
      t.stacking.on && T(g);
    });
  }
  var w = v(x, 2);
  {
    var R = (T) => {
      var P = Of(), C = d(P), D = d(C), Z = v(C, 2), oe = d(Z), B = v(oe, 2);
      j(
        (O) => A(D, `This clears your selection of ${O ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Ge(a().photos)]
      ), $("click", oe, () => _(l, null)), $("click", B, () => {
        const O = n(l);
        _(l, null), o()(O);
      }), y(T, P);
    };
    G(w, (T) => {
      n(l) && T(R);
    });
  }
  j(() => {
    Te(b, "aria-checked", t.stacking.on), m = Ce(h, 1, "switch svelte-qfl0n1", null, m, { on: t.stacking.on });
  }), $("click", b, () => u({ on: !t.stacking.on })), y(e, p), ft();
}
bt(["click"]);
var jf = /* @__PURE__ */ M('<span class="badge"> </span>'), If = /* @__PURE__ */ M("Filters<!>", 1), Ff = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Df = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), zf = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), qf = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Bf = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Hf = /* @__PURE__ */ M("<div><!> <!></div>"), Uf = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Yf = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Wf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Kf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Gf = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Xf = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), Vf = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Jf = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Qf = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Zf = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function $f(e, t) {
  dt(t, !0);
  const r = (S, V = Sn, ge) => {
    let De = /* @__PURE__ */ Es(() => Mi(ge?.(), !1));
    var Oe = Ff();
    let Re;
    var J = d(Oe);
    {
      var ue = (ye) => {
        var _e = Mn();
        j(() => A(_e, n(de))), y(ye, _e);
      }, me = (ye) => {
        var _e = If(), Pe = v(ze(_e));
        {
          var Qe = (Ze) => {
            var nt = jf(), He = d(nt);
            j(() => A(He, n(fe))), y(Ze, nt);
          };
          G(Pe, (Ze) => {
            n(fe) && Ze(Qe);
          });
        }
        y(ye, _e);
      }, Ae = (ye) => {
        var _e = Mn();
        j(() => A(_e, i().on ? "Stacks" : "Stacks off")), y(ye, _e);
      };
      G(J, (ye) => {
        V() === "sort" ? ye(ue) : V() === "filters" ? ye(me, 1) : ye(Ae, -1);
      });
    }
    j(() => {
      Re = Ce(Oe, 1, "menu svelte-zne36e", null, Re, { open: n(O) === V(), on: n(De) }), Te(Oe, "aria-expanded", n(O) === V());
    }), $("click", Oe, (ye) => xe(V(), ye)), y(S, Oe);
  };
  let a = le(t, "facets", 3, null), s = le(t, "filters", 19, () => ({})), o = le(t, "sort", 3, "newest"), i = le(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = le(t, "total", 3, null), l = le(t, "tiles", 3, null), u = le(t, "stacked", 3, null), f = le(t, "loading", 3, !1), p = le(t, "day", 3, null), b = le(t, "selecting", 3, !1), h = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = le(t, "onfilter", 3, () => {
  }), x = le(t, "onsort", 3, () => {
  }), g = le(t, "onstack", 3, () => {
  }), w = le(t, "onclear", 3, () => {
  }), R = le(t, "onday", 3, () => {
  }), T = le(t, "onleaveday", 3, () => {
  }), P = le(t, "onselecting", 3, () => {
  }), C = le(t, "oncopy", 3, () => {
  }), D = le(t, "ondeselect", 3, () => {
  }), Z = le(t, "onstackthese", 3, null), oe = le(t, "fixing", 3, !1), B = le(t, "ontriage", 3, () => {
  }), O = /* @__PURE__ */ re(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), ne = /* @__PURE__ */ re(null), L = /* @__PURE__ */ re(0), I = /* @__PURE__ */ re(null);
  const X = /* @__PURE__ */ q(() => l() ?? c()), ee = /* @__PURE__ */ q(() => i().on ? u() ?? 0 : 0), K = ({ options: S }) => S.length > 1 || S.length === 1 && S[0].count < a().total, se = /* @__PURE__ */ q(() => (a()?.dimensions ?? []).filter((S) => K(S) || s()[S.name]?.length)), be = /* @__PURE__ */ q(() => a()?.sorts ?? []), de = /* @__PURE__ */ q(() => n(be).find((S) => S.value === o())?.label ?? o()), fe = /* @__PURE__ */ q(() => Object.values(s()).reduce((S, V) => S + V.length, 0)), U = /* @__PURE__ */ q(() => n(se).flatMap((S) => (s()[S.name] ?? []).map((V) => ({
    dimension: S.name,
    value: V,
    title: S.title,
    label: S.options.find((ge) => ge.value === V)?.label ?? String(V)
  }))));
  function F(S) {
    m()(S.dimension, s()[S.dimension].filter((V) => V !== S.value));
  }
  let W = /* @__PURE__ */ re(!1);
  const ae = /* @__PURE__ */ q(() => n(O) === "filters" ? n(W) : n(U).length > 0), ve = { sort: 216, filters: 540, stacks: 304, more: 176 }, Y = /* @__PURE__ */ q(() => Math.min(ve[n(O)] ?? 0, n(L))), ie = /* @__PURE__ */ q(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(L) - n(Y))));
  function xe(S, V) {
    _(I, V.currentTarget, !0), _(W, n(U).length > 0), _(O, n(O) === S ? "" : S, !0);
  }
  function Ee() {
    _(O, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function he(S) {
    S.key === "Escape" && n(O) && Ee();
  }
  function ce(S) {
    n(O) && !S.target.closest(".popover, [aria-haspopup]") && _(O, "");
  }
  function ke(S) {
    n(O) && !S.target.closest(".popover, [aria-haspopup]") && _(O, "");
  }
  Rt(() => {
    p()?.day, _(O, "");
  }), nn(() => {
    const S = new ResizeObserver(([V]) => {
      const ge = Math.round(V.borderBoxSize?.[0]?.blockSize ?? V.contentRect.height);
      document.documentElement.style.setProperty("--header-h", ge + "px");
    });
    return S.observe(n(ne)), () => {
      S.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Le = Zf();
  jt("keydown", Yt, he), jt("pointerdown", Yt, ce), jt("focusin", Yt, ke);
  var Fe = ze(Le), Be = d(Fe), Ve = d(Be);
  let Se;
  var je = d(Ve), Ne = d(je), Ye = v(je, 2), We = d(Ye), Ke = v(Ye, 2);
  {
    var et = (S) => {
      var V = Df(), ge = v(ze(V), 2), De = d(ge), Oe = v(ge, 2), Re = d(Oe);
      j(
        (J) => {
          A(De, J), A(Re, n(ee) === 1 ? "stack" : "stacks");
        },
        [() => Ge(n(ee))]
      ), y(S, V);
    };
    G(Ke, (S) => {
      n(ee) && S(et);
    });
  }
  un(Ve, (S) => dn?.(S));
  var lt = v(Be, 2), mt = d(lt);
  let st;
  var vt = d(mt);
  {
    var ht = (S) => {
      var V = zf(), ge = ze(V), De = d(ge), Oe = v(ge, 2), Re = d(Oe), J = v(Re, 2), ue = d(J), me = v(J, 2), Ae = v(Oe, 2), ye = d(Ae);
      r(ye, () => "stacks", () => !i().on);
      var _e = v(ye, 2);
      xs(_e, {}), j(
        (Pe, Qe, Ze) => {
          Te(Re, "title", Pe), Re.disabled = !p().previous, A(ue, Qe), Te(me, "title", Ze), me.disabled = !p().next;
        },
        [
          () => p().previous ? Ar(p().previous) : "No earlier photos",
          () => Ar(p().day),
          () => p().next ? Ar(p().next) : "No later photos"
        ]
      ), $("click", De, () => T()()), $("click", Re, () => R()(p().previous)), $("click", me, () => R()(p().next)), y(S, V);
    }, Pt = (S) => {
      var V = Uf(), ge = ze(V), De = d(ge);
      r(De, () => "sort");
      var Oe = v(De, 2);
      r(Oe, () => "filters", () => n(fe) > 0);
      var Re = v(Oe, 2);
      r(Re, () => "stacks", () => !i().on);
      var J = v(Re, 2);
      let ue;
      var me = v(J, 2);
      {
        var Ae = (Ze) => {
          var nt = Hf();
          let He;
          var $e = d(nt);
          tt($e, 17, () => n(U), (N) => N.dimension + " " + N.value, (N, H) => {
            var te = qf(), we = d(te), Me = d(we);
            j(() => {
              Te(te, "title", `${n(H).title ?? ""}: ${n(H).label ?? ""}`), Te(te, "aria-label", `Remove ${n(H).title ?? ""}: ${n(H).label ?? ""}`), A(Me, n(H).label);
            }), $("click", te, () => F(n(H))), y(N, te);
          });
          var rt = v($e, 2);
          {
            var E = (N) => {
              var H = Bf();
              $("click", H, () => w()()), y(N, H);
            };
            G(rt, (N) => {
              n(U).length > 1 && N(E);
            });
          }
          j(() => He = Ce(nt, 1, "chips svelte-zne36e", null, He, { waiting: !n(ae) })), y(Ze, nt);
        };
        G(me, (Ze) => {
          (n(U).length || n(ae)) && Ze(Ae);
        });
      }
      var ye = v(ge, 2), _e = d(ye);
      xs(_e, {});
      var Pe = v(_e, 2);
      let Qe;
      j(() => {
        ue = Ce(J, 1, "menu svelte-zne36e", null, ue, { on: b() }), Te(J, "aria-checked", b()), Qe = Ce(Pe, 1, "menu round svelte-zne36e", null, Qe, { open: n(O) === "more" }), Te(Pe, "aria-expanded", n(O) === "more");
      }), $("click", J, () => P()(!b())), $("click", Pe, (Ze) => xe("more", Ze)), y(S, V);
    };
    G(vt, (S) => {
      p() ? S(ht) : S(Pt, -1);
    });
  }
  un(mt, (S) => dn?.(S));
  var Mt = v(mt, 2);
  {
    var It = (S) => {
      ha(S, {
        label: "Sort",
        get left() {
          return n(ie);
        },
        get width() {
          return n(Y);
        },
        children: (V, ge) => {
          var De = Wf();
          tt(De, 23, () => n(be), (Oe) => Oe.value, (Oe, Re, J) => {
            var ue = Yf();
            let me;
            var Ae = d(ue), ye = d(Ae);
            j(() => {
              me = Ce(ue, 1, "item svelte-zne36e", null, me, {
                pair: n(J) > 0 && n(J) % 2 === 0,
                on: n(Re).value === o()
              }), Te(ue, "aria-checked", n(Re).value === o()), Te(ue, "data-current", n(Re).value === o()), A(ye, n(Re).label);
            }), $("click", ue, () => {
              x()(n(Re).value), Ee();
            }), y(Oe, ue);
          }), y(V, De);
        },
        $$slots: { default: !0 }
      });
    }, pt = (S) => {
      ha(S, {
        label: "Filters",
        get left() {
          return n(ie);
        },
        get width() {
          return n(Y);
        },
        children: (V, ge) => {
          xf(V, {
            get dimensions() {
              return n(se);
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
    }, wt = (S) => {
      ha(S, {
        label: "Stacks",
        get left() {
          return n(ie);
        },
        get width() {
          return n(Y);
        },
        children: (V, ge) => {
          {
            let De = /* @__PURE__ */ q(() => a()?.stacking), Oe = /* @__PURE__ */ q(() => !f() && c() !== null && c() === l());
            Lf(V, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(De);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(Oe);
              },
              get onstack() {
                return g();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ct = (S) => {
      ha(S, {
        label: "More",
        get left() {
          return n(ie);
        },
        get width() {
          return n(Y);
        },
        children: (V, ge) => {
          var De = Kf(), Oe = d(De), Re = v(Oe, 2);
          $("click", Oe, () => location.assign("/add")), $("click", Re, () => B()()), y(V, De);
        },
        $$slots: { default: !0 }
      });
    };
    G(Mt, (S) => {
      n(O) === "sort" ? S(It) : n(O) === "filters" ? S(pt, 1) : n(O) === "stacks" ? S(wt, 2) : n(O) === "more" && S(Ct, 3);
    });
  }
  Pn(Fe, (S) => _(ne, S), () => n(ne));
  var it = v(Fe, 2);
  {
    var z = (S) => {
      var V = Qf(), ge = d(V);
      {
        var De = (Re) => {
          var J = Vf(), ue = ze(J), me = d(ue), Ae = d(me), ye = v(me, 2), _e = d(ye), Pe = v(ye, 2);
          {
            var Qe = (rt) => {
              var E = Gf(), N = v(ze(E), 2), H = d(N), te = v(N, 2), we = d(te);
              j(
                (Me) => {
                  A(H, Me), A(we, h().stacks === 1 ? "stack" : "stacks");
                },
                [() => Ge(h().stacks)]
              ), y(rt, E);
            };
            G(Pe, (rt) => {
              h().stacks && rt(Qe);
            });
          }
          var Ze = v(ue, 2);
          {
            var nt = (rt) => {
              var E = Xf();
              j(() => E.disabled = oe()), $("click", E, () => Z()()), y(rt, E);
            };
            G(Ze, (rt) => {
              Z() && rt(nt);
            });
          }
          var He = v(Ze, 2), $e = v(He, 2);
          j(
            (rt) => {
              A(Ae, rt), A(_e, h().photos === 1 ? "photo" : "photos");
            },
            [() => Ge(h().photos)]
          ), $("click", He, () => C()()), $("click", $e, () => D()()), y(Re, J);
        }, Oe = (Re) => {
          var J = Jf(), ue = v(ze(J), 2);
          $("click", ue, () => P()(!1)), y(Re, J);
        };
        G(ge, (Re) => {
          h().photos ? Re(De) : Re(Oe, -1);
        });
      }
      un(V, (Re) => dn?.(Re)), y(S, V);
    };
    G(it, (S) => {
      b() && !p() && S(z);
    });
  }
  j(
    (S) => {
      Se = Ce(Ve, 1, "glass lifts tally svelte-zne36e", null, Se, { paired: i().on, loading: f() }), Te(Ve, "aria-busy", f()), A(Ne, S), A(We, n(X) === 1 ? "photo" : "photos"), st = Ce(mt, 1, "glass lifts bar svelte-zne36e", null, st, { chipped: n(ae) });
    },
    [() => n(X) === null ? "…" : Ge(n(X))]
  ), ea(lt, "clientWidth", (S) => _(L, S)), y(e, Le), ft();
}
bt(["click"]);
const ev = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Oo = "That photo is no longer in the library.", No = "The file for that photo is not where it should be.", tv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Oo,
  "/api/reveal 404": Oo,
  "/api/reveal 403": No,
  "/api/reveal 409": No
};
function nv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = ev.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: tv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function rv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function av(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function sv(e) {
  return { action: "remove", photos: [e.s] };
}
function ov(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function lv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const pn = 4, Qr = 220, iv = 340, Ca = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, cv = 3;
function $l(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Ca[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ta(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function uv(e, t, r, a, s, o) {
  let i = t;
  for (; i < e.length; ) {
    let c = i, l = 0, u = 0, f = 1 / 0;
    for (; c < e.length && (l += ta(e[c]), u += ta(e[c]) * $l(o, e[c]), c++, f = (r - pn * (c - i - 1) + u) / l, !(f <= Qr)); )
      ;
    if (f > Qr && !a) break;
    s(i, c, Math.round(f > iv ? Qr : f)), i = c;
  }
  return i;
}
function qs(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let i = e.from; i < e.to; i++) {
    const c = $l(a, t[i]), l = Math.round(ta(t[i]) * (e.height - c)), u = i === e.to - 1 && o + l > r * 0.8 ? r - o : l;
    s.push({ index: i, x: o, w: u, dy: c }), o += u + pn;
  }
  return s;
}
function dv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function fv(e, t, r, a) {
  const { steps: s, lean: o } = Ca[e], i = Math.min(o, r * 0.1 / s.reduce((l, u) => l + u, 0));
  let c = 0;
  return s.slice(0, t).map((l, u) => {
    c += l;
    const f = 1 - 2 * c * i / r, p = (b) => ({ y: -b - a * (1 - f) / 2, s: f });
    return { rest: p(c), open: p(c + cv * (u + 1) / t) };
  });
}
function $a(e, t, r, a, s) {
  const o = $n(e, a.top, a.bottom);
  if (!o) return [];
  const i = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const l = e[c];
    if (!(l.top > a.bottom || l.top + l.height < a.top))
      for (const u of qs(l, t, r, s))
        l.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && i.push(u.index);
  }
  return i;
}
function $n(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const i = a + s >> 1;
    e[i].top + e[i].height < t ? a = i + 1 : s = i;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const i = a + s + 1 >> 1;
    e[i].top <= r ? a = i : s = i - 1;
  }
  return [o, Math.max(o, a)];
}
var vv = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt=""/>'), hv = /* @__PURE__ */ M('<span class="is svelte-5g1i2z">Cover</span>'), pv = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), gv = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), _v = /* @__PURE__ */ M('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), bv = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), mv = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), wv = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function yv(e, t) {
  dt(t, !0);
  let r = le(t, "frames", 19, () => []), a = le(t, "cover", 3, null), s = le(t, "origin", 3, null), o = le(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = le(t, "caption", 3, async () => null), c = le(t, "onsameday", 3, null), l = le(t, "name", 3, null), u = le(t, "onfix", 3, () => {
  }), f = le(t, "fixing", 3, !1), p = le(t, "still", 3, !1), b = le(t, "back", 3, !1), h = le(t, "forward", 3, !1), m = le(t, "onstep", 3, () => {
  }), x = le(t, "onreveal", 3, () => {
  }), g = le(t, "onclose", 3, () => {
  }), w = /* @__PURE__ */ re(ut(document.documentElement.clientWidth)), R = /* @__PURE__ */ re(ut(document.documentElement.clientHeight));
  const T = 84, P = 44, C = /* @__PURE__ */ q(() => n(w) < 640), D = /* @__PURE__ */ q(() => n(C) ? 64 : 28), Z = /* @__PURE__ */ q(() => n(C) ? 12 : 72), oe = /* @__PURE__ */ q(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), B = /* @__PURE__ */ q(() => r().findIndex((J) => J.id === a()));
  let O = /* @__PURE__ */ re(null), ne = /* @__PURE__ */ re(ut(/* @__PURE__ */ new Set()));
  const L = 4, I = 25, X = { x: 0, y: 0, w: 0, h: 0 }, ee = /* @__PURE__ */ q(() => Math.max(0, n(w) - n(Z) * 2)), K = /* @__PURE__ */ q(() => Math.max(0, n(R) - n(D) - T)), se = /* @__PURE__ */ q(() => n(ee) > 0 && n(K) > 0 ? U(r(), n(ee), n(K)) : r().map(() => X));
  function be(J, ue, me) {
    const Ae = [];
    let ye = 0, _e = 0;
    for (let Pe = 0; Pe < J.length; Pe++)
      _e += ta(J[Pe]), _e * me + pn * (Pe - ye) >= ue && (Ae.push({ from: ye, to: Pe + 1, sum: _e }), ye = Pe + 1, _e = 0);
    return ye < J.length && Ae.push({ from: ye, to: J.length, sum: _e }), Ae;
  }
  function de(J, ue, me) {
    return J.map((Ae, ye) => {
      const _e = (ue - pn * (Ae.to - Ae.from - 1)) / Ae.sum;
      return ye === J.length - 1 && _e > me ? me : _e;
    });
  }
  function fe(J, ue, me) {
    return de(J, ue, me).reduce((Ae, ye) => Ae + ye, 0) + pn * (J.length - 1);
  }
  function U(J, ue, me) {
    let Ae = L, ye = Math.max(L, me);
    for (let nt = 0; nt < I; nt++) {
      const He = (Ae + ye) / 2;
      fe(be(J, ue, He), ue, He) <= me ? Ae = He : ye = He;
    }
    const _e = be(J, ue, Ae), Pe = de(_e, ue, Ae), Qe = [];
    let Ze = (me - (Pe.reduce((nt, He) => nt + He, 0) + pn * (_e.length - 1))) / 2;
    return _e.forEach((nt, He) => {
      const $e = Pe[He], rt = [];
      for (let H = nt.from; H < nt.to; H++) rt.push(ta(J[H]) * $e);
      const E = rt.reduce((H, te) => H + te, 0) + pn * (rt.length - 1);
      let N = (ue - E) / 2;
      for (const H of rt)
        Qe.push({
          x: Math.round(N),
          y: Math.round(Ze),
          w: Math.round(H),
          h: Math.round($e)
        }), N += H + pn;
      Ze += $e + pn;
    }), Qe;
  }
  function F(J, ue) {
    const me = J.id === a() ? s() : o().get(J.id);
    if (!me || !ue.w || !ue.h) return null;
    const Ae = me.left + me.width / 2 - (n(Z) + ue.x + ue.w / 2), ye = me.top - n(ae) + me.height / 2 - (n(D) + ue.y + ue.h / 2);
    return `translate(${Ae}px, ${ye}px) scale(${me.width / ue.w}, ${me.height / ue.h})`;
  }
  let W = window.scrollY, ae = /* @__PURE__ */ re(0);
  Rt(() => {
    s(), W = window.scrollY;
  });
  let ve = /* @__PURE__ */ re(null);
  Rt(() => {
    const J = a();
    _(ve, null);
    const ue = setTimeout(
      async () => {
        const me = await i()(J);
        J === a() && _(ve, me, !0);
      },
      90
    );
    return () => clearTimeout(ue);
  });
  const Y = 1600;
  let ie = /* @__PURE__ */ re(!1), xe = 0;
  function Ee() {
    _(ie, !1), clearTimeout(xe), xe = setTimeout(() => _(ie, !0), Y);
  }
  const he = 220;
  let ce = /* @__PURE__ */ re(!1), ke = 0;
  function Le() {
    n(ce) || (_(ae, window.scrollY - W), _(ce, !0), ke = setTimeout(g(), he));
  }
  function Fe(J, ue = !1) {
    n(ce) || m()(J, ue);
  }
  function Be(J) {
    if (J.key === "Escape") {
      Le();
      return;
    }
    J.key !== "ArrowLeft" && J.key !== "ArrowRight" || (J.preventDefault(), Fe(J.key === "ArrowLeft" ? -1 : 1, J.repeat));
  }
  function Ve(J) {
    J.target.closest(".frame, .lane, .actions") || Le();
  }
  function Se(J) {
    n(ce) || (x()(J), Le());
  }
  nn(() => (n(O)?.focus(), Ee(), () => {
    clearTimeout(xe), clearTimeout(ke);
  }));
  var je = wv();
  jt("keydown", Yt, Be), jt("pointerdown", Yt, Ve), jt("pointermove", Yt, Ee);
  let Ne;
  Tt(je, "", {}, { "--leave": "220ms" });
  var Ye = d(je);
  let We;
  tt(Ye, 23, r, (J) => J.id, (J, ue, me) => {
    var Ae = _v();
    let ye, _e;
    var Pe = d(Ae), Qe = d(Pe);
    {
      var Ze = (N) => {
        var H = vv();
        j(() => Te(H, "src", `/t/${n(ue).s ?? ""}.webp`)), y(N, H);
      }, nt = /* @__PURE__ */ q(() => n(me) === n(B) || o().has(n(ue).id));
      G(Qe, (N) => {
        n(nt) && N(Ze);
      });
    }
    var He = v(Qe, 2);
    let $e;
    var rt = v(Pe, 2);
    {
      var E = (N) => {
        var H = gv();
        let te;
        var we = d(H);
        {
          var Me = (at) => {
            var At = hv();
            y(at, At);
          }, Ie = (at) => {
            var At = pv();
            j(() => At.disabled = f()), $("click", At, () => u()("cover", n(ue))), y(at, At);
          };
          G(we, (at) => {
            n(me) === n(B) ? at(Me) : at(Ie, -1);
          });
        }
        var qe = v(we, 2);
        j(() => {
          te = Ce(H, 1, "tools svelte-5g1i2z", null, te, { small: n(se)[n(me)].w < 236 }), qe.disabled = f();
        }), $("click", qe, () => u()("remove", n(ue))), y(N, H);
      };
      G(rt, (N) => {
        r().length > 1 && l() && N(E);
      });
    }
    j(
      (N, H, te) => {
        ye = Ce(Ae, 1, "frame svelte-5g1i2z", null, ye, N), _e = Tt(Ae, "", _e, H), Te(He, "src", `/d/${n(ue).s ?? ""}.webp`), $e = Ce(He, 1, "svelte-5g1i2z", null, $e, te);
      },
      [
        () => ({
          cover: n(me) === n(B),
          flies: n(me) === n(B) || o().has(n(ue).id)
        }),
        () => ({
          left: `${n(se)[n(me)].x ?? ""}px`,
          top: `${n(se)[n(me)].y ?? ""}px`,
          width: `${n(se)[n(me)].w ?? ""}px`,
          height: `${n(se)[n(me)].h ?? ""}px`,
          "--flight": F(n(ue), n(se)[n(me)])
        }),
        () => ({ loaded: n(ne).has(n(ue).id) })
      ]
    ), $("click", Pe, () => Se(n(ue))), jt("load", He, () => _(ne, new Set(n(ne)).add(n(ue).id), !0)), y(J, Ae);
  });
  var Ke = v(Ye, 2);
  let et;
  var lt = d(Ke), mt = d(lt), st = v(lt, 2);
  {
    var vt = (J) => {
      var ue = bv(), me = v(d(ue)), Ae = d(me);
      j(
        (ye) => {
          ue.disabled = !n(ve)?.day, A(Ae, ye);
        },
        [() => n(ve)?.day ? Ge(n(ve).count) : ""]
      ), $("click", ue, () => c()(a())), y(J, ue);
    };
    G(st, (J) => {
      c() && J(vt);
    });
  }
  var ht = v(st, 2), Pt = v(ht, 2);
  {
    var Mt = (J) => {
      var ue = mv(), me = d(ue);
      j(() => {
        ue.disabled = f(), A(me, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), $("click", ue, () => u()("reset")), y(J, ue);
    }, It = /* @__PURE__ */ q(() => l() && (r().length > 1 || lv(l())));
    G(Pt, (J) => {
      n(It) && J(Mt);
    });
  }
  var pt = v(Ke, 2);
  let wt, Ct;
  var it = d(pt);
  un(it, (J) => dn?.(J));
  var z = v(pt, 2);
  let S, V;
  var ge = d(z);
  un(ge, (J) => dn?.(J));
  var De = v(z, 2);
  let Oe;
  var Re = d(De);
  un(Re, (J) => dn?.(J)), Pn(je, (J) => _(O, J), () => n(O)), j(
    (J) => {
      Ne = Ce(je, 1, "glass pane svelte-5g1i2z", null, Ne, {
        resting: n(ie),
        leaving: n(ce),
        still: p()
      }), Te(je, "aria-label", n(oe)), We = Tt(Ye, "", We, { inset: `${n(D) ?? ""}px ${n(Z) ?? ""}px 84px` }), et = Ce(Ke, 1, "glass actions svelte-5g1i2z", null, et, { narrow: n(C) }), A(mt, J), wt = Ce(pt, 1, "lane svelte-5g1i2z", null, wt, { narrow: n(C) }), Ct = Tt(pt, "", Ct, {
        width: "44px",
        left: `${(n(C) ? n(Z) : (n(Z) - P) / 2) ?? ""}px`
      }), it.disabled = !b(), S = Ce(z, 1, "lane svelte-5g1i2z", null, S, { narrow: n(C) }), V = Tt(z, "", V, {
        width: "44px",
        right: `${(n(C) ? n(Z) : (n(Z) - P) / 2) ?? ""}px`
      }), ge.disabled = !h(), Oe = Tt(De, "", Oe, {
        width: "44px",
        right: `${(n(C) ? n(Z) : (n(Z) - P) / 2) ?? ""}px`
      });
    },
    [
      () => n(ve)?.day ? Ar(n(ve).day, n(C) ? "short" : "long") : ""
    ]
  ), $("click", ht, () => Se(r()[Math.max(0, n(B))])), $("click", it, () => Fe(-1)), $("click", ge, () => Fe(1)), $("click", Re, Le), ea(je, "clientWidth", (J) => _(w, J)), ea(je, "clientHeight", (J) => _(R, J)), y(e, je), ft();
}
bt(["click"]);
var xv = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), kv = /* @__PURE__ */ M(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Sv = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Ev = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Tv = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Mv(e, t) {
  dt(t, !0);
  let r = /* @__PURE__ */ re(null), a = /* @__PURE__ */ re(!1), s = /* @__PURE__ */ re(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await xt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(a, !1);
    }
  }
  var i = Tv(), c = d(i), l = d(c), u = v(c, 2);
  {
    var f = (h) => {
      var m = xv(), x = d(m);
      j(() => A(x, n(s))), y(h, m);
    }, p = (h) => {
      var m = wn(), x = ze(m);
      {
        var g = (R) => {
          var T = kv(), P = v(d(T), 2);
          j(
            (C) => A(P, ` above are formats the header
        reader cannot measure (${C ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), y(R, T);
        }, w = (R) => {
          var T = Sv(), P = d(T), C = d(P), D = v(P, 2), Z = d(D);
          j(
            (oe) => {
              A(C, oe), A(Z, n(r).command);
            },
            [() => Ge(n(r).worklist)]
          ), y(R, T);
        };
        G(x, (R) => {
          n(r).worklist === 0 ? R(g) : R(w, -1);
        });
      }
      y(h, m);
    }, b = (h) => {
      var m = Ev(), x = d(m);
      j(() => A(x, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), y(h, m);
    };
    G(u, (h) => {
      n(s) ? h(f) : n(r) ? h(p, 1) : h(b, -1);
    });
  }
  j(() => {
    c.disabled = n(a), A(l, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), $("click", c, o), y(e, i), ft();
}
bt(["click"]);
var Av = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), Rv = /* @__PURE__ */ M('<pre class="svelte-1xjbga"> </pre>'), Pv = /* @__PURE__ */ M('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Cv = /* @__PURE__ */ M(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Ov = /* @__PURE__ */ M('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Nv = /* @__PURE__ */ M('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Lv = /* @__PURE__ */ M(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), jv = /* @__PURE__ */ M('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Iv = /* @__PURE__ */ M(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Fv(e, t) {
  dt(t, !0);
  const r = {
    snapshot: "snapshot the triage state",
    tiles: "rebuild the tiles",
    stacks: "gather the stacks",
    pack: "ready them for scrolling"
  };
  let a = /* @__PURE__ */ re(null), s = /* @__PURE__ */ re(!1), o = /* @__PURE__ */ re(null), i = /* @__PURE__ */ re(null);
  const c = /* @__PURE__ */ q(() => n(a)?.state === "running"), l = /* @__PURE__ */ q(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function u() {
    try {
      const T = await xt.rebuildStatus();
      _(a, T, !0), _(o, null), T.state === "done" && T.started_at !== n(i) && (_(i, T.started_at, !0), t.oncomplete?.());
    } catch (T) {
      _(o, String(T), !0);
    }
  }
  nn(() => {
    u();
  }), Rt(() => {
    if (!n(c)) return;
    const T = setInterval(u, 700);
    return () => clearInterval(T);
  });
  async function f() {
    _(s, !0), _(o, null);
    try {
      _(a, await xt.rebuild(), !0);
    } catch (T) {
      _(o, String(T), !0);
    }
  }
  function p(T) {
    T.key === "Escape" && _(s, !1);
  }
  var b = Iv();
  jt("keydown", Yt, p);
  var h = ze(b), m = d(h), x = d(m), g = v(m, 2), w = v(h, 2);
  {
    var R = (T) => {
      var P = jv(), C = ze(P), D = v(C, 2), Z = d(D), oe = v(d(Z), 4), B = d(oe), O = v(oe, 2), ne = v(Z, 2);
      {
        var L = (fe) => {
          var U = Av(), F = d(U);
          j(() => A(F, n(o))), y(fe, U);
        };
        G(ne, (fe) => {
          n(o) && fe(L);
        });
      }
      var I = v(ne, 2);
      tt(I, 17, () => n(a)?.steps ?? [], En, (fe, U) => {
        var F = Pv();
        let W;
        var ae = d(F), ve = d(ae), Y = d(ve);
        {
          var ie = (Se) => {
            var je = Mn("✓");
            y(Se, je);
          }, xe = (Se) => {
            var je = Mn("✕");
            y(Se, je);
          }, Ee = (Se) => {
            var je = Mn("·");
            y(Se, je);
          }, he = (Se) => {
            var je = Mn(" ");
            y(Se, je);
          };
          G(Y, (Se) => {
            n(U).state === "done" ? Se(ie) : n(U).state === "failed" ? Se(xe, 1) : n(U).state === "running" ? Se(Ee, 2) : Se(he, -1);
          });
        }
        var ce = v(ve, 2), ke = d(ce), Le = v(ce, 4), Fe = d(Le), Be = v(ae, 2);
        {
          var Ve = (Se) => {
            var je = Rv(), Ne = d(je);
            j((Ye) => A(Ne, Ye), [() => n(U).log.join(`
`)]), y(Se, je);
          };
          G(Be, (Se) => {
            n(U).log.length && Se(Ve);
          });
        }
        j(() => {
          W = Ce(F, 1, "step svelte-1xjbga", null, W, {
            on: n(U).state === "running",
            bad: n(U).state === "failed"
          }), A(ke, r[n(U).name] ?? n(U).name), A(Fe, n(U).seconds === null ? "" : n(U).seconds + "s");
        }), y(fe, F);
      });
      var X = v(I, 2);
      {
        var ee = (fe) => {
          var U = Cv(), F = ze(U), W = d(F);
          j(() => A(W, n(a).error)), y(fe, U);
        }, K = (fe) => {
          var U = Ov();
          y(fe, U);
        }, se = (fe) => {
          var U = Nv();
          y(fe, U);
        };
        G(X, (fe) => {
          n(a)?.state === "failed" ? fe(ee) : n(a)?.state === "done" ? fe(K, 1) : n(c) && fe(se, 2);
        });
      }
      var be = v(X, 2);
      {
        var de = (fe) => {
          var U = Lv(), F = v(d(U), 6), W = d(F);
          j(() => A(W, `python -m photolib.restore_state ${n(l) ?? ""}`)), y(fe, U);
        };
        G(be, (fe) => {
          n(l) && fe(de);
        });
      }
      j(() => A(B, `${n(a)?.seconds ?? 0 ?? ""}s`)), $("click", C, () => _(s, !1)), $("click", O, () => _(s, !1)), y(T, P);
    };
    G(w, (T) => {
      n(s) && T(R);
    });
  }
  j(() => {
    m.disabled = n(c), A(x, n(c) ? "applying…" : "Apply to grid"), g.disabled = !n(a) || n(a).state === "idle";
  }), $("click", m, f), $("click", g, () => _(s, !0)), y(e, b), ft();
}
bt(["click"]);
var Dv = /* @__PURE__ */ M('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), Lo = /* @__PURE__ */ M("<option> </option>"), zv = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), qv = /* @__PURE__ */ M('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Bv = /* @__PURE__ */ M('<div class="none muted svelte-bqi9ky"> </div>'), Hv = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><!></div>');
function Uv(e, t) {
  dt(t, !0);
  let r = le(t, "candidate", 3, null), a = le(t, "saving", 3, !1);
  const s = [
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
  ], o = {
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
  }, i = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ q(() => r() ? o[r().column] ?? ["="] : ["="]), l = /* @__PURE__ */ q(() => !!r() && r().op !== "is null");
  function u(x, g) {
    const w = { ...r(), [x]: g };
    if (x === "column") {
      const R = o[g] ?? ["="];
      R.includes(w.op) || (w.op = R[0]), w.value = i.has(g) ? 0 : "";
    }
    x === "op" && g === "is null" && (w.value = null), x === "value" && i.has(w.column) && (w.value = Number(g) || 0), t.onedit(w);
  }
  var f = Hv(), p = d(f);
  {
    var b = (x) => {
      var g = Dv(), w = d(g), R = d(w), T = v(w, 2), P = d(T);
      j(() => {
        A(R, `${t.screen.title ?? ""} does not save a rule.`), A(P, t.screen.blurb);
      }), y(x, g);
    }, h = (x) => {
      var g = qv(), w = ze(g), R = d(w);
      tt(R, 21, () => s, En, (U, F) => {
        var W = Lo(), ae = d(W), ve = {};
        j(() => {
          A(ae, n(F)), ve !== (ve = n(F)) && (W.value = (W.__value = n(F)) ?? "");
        }), y(U, W);
      });
      var T;
      va(R);
      var P = v(R, 2);
      tt(P, 21, () => n(c), En, (U, F) => {
        var W = Lo(), ae = d(W), ve = {};
        j(() => {
          A(ae, n(F)), ve !== (ve = n(F)) && (W.value = (W.__value = n(F)) ?? "");
        }), y(U, W);
      });
      var C;
      va(P);
      var D = v(P, 2);
      {
        var Z = (U) => {
          var F = zv();
          j(() => wr(F, r().value ?? "")), $("input", F, (W) => u("value", W.currentTarget.value)), y(U, F);
        };
        G(D, (U) => {
          n(l) && U(Z);
        });
      }
      var oe = v(D, 2), B = d(oe);
      B.value = B.__value = "exclude";
      var O = v(B);
      O.value = O.__value = "include";
      var ne;
      va(oe);
      var L = v(oe, 2), I = d(L);
      I.value = I.__value = "end";
      var X = v(I);
      X.value = X.__value = "0";
      var ee;
      va(L);
      var K = v(L, 2), se = d(K), be = v(K, 2), de = v(w, 2), fe = d(de);
      j(
        (U, F) => {
          T !== (T = r().column) && (R.value = (R.__value = r().column) ?? "", Gr(R, r().column)), C !== (C = r().op) && (P.value = (P.__value = r().op) ?? "", Gr(P, r().op)), ne !== (ne = r().decision ?? "exclude") && (oe.value = (oe.__value = r().decision ?? "exclude") ?? "", Gr(oe, r().decision ?? "exclude")), ee !== (ee = U) && (L.value = (L.__value = U) ?? "", Gr(L, U)), K.disabled = a(), A(se, a() ? "saving…" : "Confirm"), A(fe, `${F ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => nf(r())
        ]
      ), $("change", R, (U) => u("column", U.currentTarget.value)), $("change", P, (U) => u("op", U.currentTarget.value)), $("change", oe, (U) => u("decision", U.currentTarget.value)), $("change", L, (U) => u("at", U.currentTarget.value)), $("click", K, function(...U) {
        t.onconfirm?.apply(this, U);
      }), $("click", be, function(...U) {
        t.onclear?.apply(this, U);
      }), y(x, g);
    }, m = (x) => {
      var g = Bv(), w = d(g);
      j(() => A(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), y(x, g);
    };
    G(p, (x) => {
      t.screen.rule === !1 ? x(b) : r() ? x(h, 1) : x(m, -1);
    });
  }
  y(e, f), ft();
}
bt(["change", "input", "click"]);
var Yv = /* @__PURE__ */ M('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Wv = /* @__PURE__ */ M('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), Kv = /* @__PURE__ */ M('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), Gv = /* @__PURE__ */ M('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function Xv(e, t) {
  dt(t, !0);
  let r = le(t, "rules", 19, () => []), a = le(t, "unmatched", 3, null), s = le(t, "busy", 3, !1);
  var o = Gv(), i = d(o), c = v(d(i)), l = d(c), u = v(i, 2);
  {
    var f = (m) => {
      var x = Yv();
      y(m, x);
    };
    G(u, (m) => {
      r().length === 0 && m(f);
    });
  }
  var p = v(u, 2);
  tt(p, 19, r, (m) => m.id, (m, x, g) => {
    var w = Wv();
    let R;
    var T = d(w), P = d(T), C = d(P), D = v(P, 2), Z = d(D), oe = v(D, 2), B = d(oe), O = v(T, 2), ne = d(O), L = d(ne), I = v(ne, 2), X = d(I), ee = v(I, 4), K = v(ee, 2), se = v(K, 2);
    j(
      (be, de) => {
        R = Ce(w, 1, "rule svelte-aof9c2", null, R, { exclude: n(x).decision === "exclude" }), A(C, n(g)), A(Z, n(x).predicate), A(B, n(x).decision), A(L, `${be ?? ""} paths`), A(X, de), ee.disabled = s() || n(g) === 0, K.disabled = s() || n(g) === r().length - 1, se.disabled = s();
      },
      [
        () => Ge(n(x).paths),
        () => Ht(n(x).bytes)
      ]
    ), $("click", ee, () => t.onmove(n(x), n(g) - 1)), $("click", K, () => t.onmove(n(x), n(g) + 1)), $("click", se, () => t.ondelete(n(x))), y(m, w);
  });
  var b = v(p, 2);
  {
    var h = (m) => {
      var x = Kv(), g = v(d(x), 2), w = d(g), R = d(w), T = v(w, 2), P = d(T);
      j(
        (C, D) => {
          A(R, `${C ?? ""} paths`), A(P, D);
        },
        [
          () => Ge(a().paths),
          () => Ht(a().bytes)
        ]
      ), y(m, x);
    };
    G(b, (m) => {
      a() && m(h);
    });
  }
  j(() => A(l, `${r().length ?? ""} rules · top-down, first match wins`)), y(e, o), ft();
}
bt(["click"]);
function Bs(e) {
  return e.k ?? e.s;
}
function Ur(e) {
  const t = e.m ?? [e];
  return {
    key: Bs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Vv(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const i = r.get(o.key);
    return i === void 0 || Jv(o.ids, i.ids) ? o : (a = !0, i);
  });
  return a ? s : e;
}
function Jv(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function jo(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Io(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Qv(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Zv(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${ei(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ei(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function $v(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Zv(e) + `
` + r;
}
const Sr = 256, Fo = Sr * Sr / 2, mr = 256, eh = 128, th = 64, Do = 2, nh = 2, rh = 5e3, ah = 8, sh = 16, oh = 4, lh = 5, zo = 1, es = 11, ih = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
uniform vec2 size;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 p = (box.xy + corner * box.zw) / size;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  at = vec3((corner - 0.5) * look.xy + 0.5, look.z);
  spot = (corner - 0.5) * box.zw;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, ch = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
out vec4 ink;
void main() {
  highp vec2 q = abs(spot) - extent + radius;
  float edge = length(max(q, 0.0)) - radius;
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  ink = vec4(c * cover, cover);
}`;
function uh(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function dh(e, t, r, a, s) {
  const o = s ? r - t * (1 + zo) : t * zo;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function fh(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, ih], [e.FRAGMENT_SHADER, ch]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function vh(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? fh(a) : null;
  if (!o) return null;
  const i = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, l = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), b = [];
  let h = 0, m = !1, x = !1;
  a.useProgram(o);
  const g = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const F of [0, 1, 2])
    a.enableVertexAttribArray(F), a.vertexAttribDivisor(F, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let R = 0, T = !1, P = 0, C = 0;
  function D() {
    for (; !x && !m && !T && R < Do && R + w.length < Do + nh; ) {
      const F = [];
      for (let W; F.length < th && (W = t.next()) !== null; )
        f.add(W), F.push(W);
      if (!F.length) break;
      oe(F);
    }
    x || R || w.length || (p.size && !m && !C && P < ah && (C = setTimeout(Z, rh * 2 ** Math.min(P++, 4))), t.idle());
  }
  function Z() {
    clearTimeout(C), C = 0, T = !1, p.size && (de = !0);
    for (const F of p) f.delete(F);
    p.clear(), D();
  }
  async function oe(F) {
    R++;
    try {
      const W = await fetch("/g?s=" + F.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const ae = new Uint8Array(await W.arrayBuffer()), ve = F.filter((Y, ie) => ae[ie] === 1);
      ve.length && (w.push({ hashes: ve, data: ae.subarray(F.length) }), P = 0), F.forEach((Y, ie) => ae[ie] === 1 || p.add(Y));
    } catch {
      for (const W of F) p.add(W);
      T = !0;
    }
    R--, !x && (w.length && ne(), D());
  }
  const B = [];
  let O = 0;
  function ne() {
    !O && !x && (O = requestAnimationFrame(L));
  }
  function L() {
    if (O = 0, x) return;
    for (; B.length && a.getSyncParameter(B[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(B.shift());
    const F = performance.now() + 2;
    let W = !1;
    for (; w.length && !m && B.length < oh && performance.now() < F; ) {
      const ae = w[0], ve = h % mr;
      if (ve === 0 && !I()) break;
      const Y = Math.min(sh, ae.hashes.length, mr - ve);
      a.bindTexture(c, b[Math.floor(h / mr)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        ve,
        Sr,
        Sr,
        Y,
        i,
        ae.data.subarray(0, Y * Fo)
      );
      for (const ie of ae.hashes.splice(0, Y)) u.set(ie, h++);
      ae.data = ae.data.subarray(Y * Fo), ae.hashes.length || w.shift(), B.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), W = !0;
    }
    m && (w.length = 0), W && t.arrived(), w.length && ne(), D();
  }
  function I() {
    if (b.length >= eh)
      return m = !0, !1;
    const F = a.createTexture();
    return a.bindTexture(c, F), a.texStorage3D(c, 1, i, Sr, Sr, mr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(F), m = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), b.push(F), !0);
  }
  let X = 0, ee = 0, K = 0, se = 0, be = !0, de = !0;
  function fe({ rows: F, items: W, width: ae, look: ve, top: Y, upward: ie, vh: xe, whole: Ee, between: he }) {
    if (x || ae <= 0) return;
    const ce = window.devicePixelRatio || 1, ke = Math.min(xe * lh, Math.ceil(Ee), Math.floor(l / ce));
    if (r.hidden = ke <= 0, r.hidden) return;
    (ke !== ee || ae !== K || ce !== se) && (ee = ke, K = ae, se = ce, r.width = Math.round(ae * ce), r.height = Math.round(ke * ce), r.style.width = ae + "px", r.style.height = ke + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(g, r.width, r.height), be = !0);
    const Le = dh(Y, xe, ee, Ee, ie), Fe = Y - X < xe * (ie ? 2 : 0.25) && X > 0 || X + ee - Y - xe < xe * (ie ? 0.25 : 2) && X + ee < Ee;
    if (!be && (!Fe || Le === X)) return;
    be = !1, X = Le, r.style.transform = "translateY(" + X + "px)";
    const Be = /* @__PURE__ */ new Map();
    let Ve = 0;
    de = !1;
    const Se = he(X, X + ee);
    for (let We = Se ? Se[0] : 0; Se && We <= Se[1]; We++) {
      const Ke = F[We];
      for (const et of qs(Ke, W, ae, ve)) {
        const lt = W[et.index], mt = u.get(lt.s), st = Ke.height - et.dy;
        let vt = -1, ht = [0, 0, 0], Pt = 0;
        if (mt === void 0) {
          if (p.has(lt.s) || (de = !0), ht = t.colour(lt), !ht) continue;
        } else
          vt = mt % mr, Pt = Math.floor(mt / mr);
        const [Mt, It] = uh(lt, et.w, st), pt = (ve !== "plain" && lt.m?.length > 1 ? 5 : 3) * ce;
        let wt = Be.get(Pt);
        wt || Be.set(Pt, wt = []), wt.push(
          et.x * ce,
          (Ke.top + et.dy - X) * ce,
          et.w * ce,
          st * ce,
          Mt,
          It,
          vt,
          pt,
          ht[0],
          ht[1],
          ht[2]
        ), Ve++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Ve) return;
    const je = new Float32Array(Ve * es);
    let Ne = 0;
    for (const We of Be.values())
      je.set(We, Ne), Ne += We.length;
    a.bufferData(a.ARRAY_BUFFER, je, a.STREAM_DRAW);
    let Ye = 0;
    for (const [We, Ke] of Be) {
      const et = es * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, et, Ye), a.vertexAttribPointer(1, 4, a.FLOAT, !1, et, Ye + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, et, Ye + 32), a.bindTexture(c, b[We] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ke.length / es), Ye += Ke.length * 4;
    }
  }
  function U() {
    x = !0, clearTimeout(C), cancelAnimationFrame(O), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (U(), t.lost());
  }), e.prepend(r), {
    paint: fe,
    /** Whether a photograph's picture is here to draw. */
    has: (F) => u.has(F),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (F) => f.has(F),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, T ? Z() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      be = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return de && (be = !0), de;
    },
    destroy() {
      U(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const qo = 2500, hh = 6e4, Bo = 2, ph = 200, gh = 4, _h = 3e3, bh = 4, Ho = 1, ts = 2, Uo = 4, mh = 3e7, Yo = 1.2, ns = 110, wh = 2200, yh = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', xh = Math.max(...Object.values(Ca).map((e) => e.steps.length)), Ln = /* @__PURE__ */ new WeakMap();
function kh(e) {
  return Ln.get(e).photo.getBoundingClientRect();
}
function Sh(e) {
  const { cards: t } = Ln.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Eh(e, t, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), i = [], c = [];
  let l = null, u = 0, f = r.look ?? "plain", p = 0, b = null, h = null, m = null, x = null, g = !1, w = !1, R = 0, T = 0, P = 0, C = r.onState || (() => {
  }), D = !0, Z = 0, oe = !1, B = !1;
  function O(E) {
    R <= 0 || (u = uv(a, u, R, E, (N, H, te) => {
      s.push({ top: p, height: te, from: N, to: H }), p += te + pn;
    }, f), L());
  }
  function ne() {
    if (h === null || g || R <= 0 || u >= h) return 0;
    const E = s.length ? u / s.length : Math.max(1, R / Qr), N = s.length ? p / s.length : Qr + pn, H = Math.round((h - u) / E * N);
    return Math.max(0, Math.min(H, mh - p));
  }
  function L() {
    e.style.height = p + ne() + "px", t.style.top = Math.max(0, p - 1) + "px";
  }
  function I() {
    return window.scrollY - e.offsetTop;
  }
  function X() {
    const E = i.pop();
    if (E) return E;
    const N = document.createElement("div");
    N.className = "tile", N.tabIndex = -1;
    const H = document.createElement("div");
    H.className = "tile-photo";
    const te = document.createElement("img");
    return te.decoding = "async", te.draggable = !1, te.addEventListener("load", () => N.classList.add("loaded")), te.addEventListener("error", () => N.classList.add("missing")), H.appendChild(te), N.appendChild(H), Ln.set(N, { img: te, photo: H, cards: [], behind: 0, tally: null, asked: !1 }), r.extend && r.extend(N), N;
  }
  function ee(E, N) {
    const H = Ln.get(N);
    H.img.removeAttribute("src");
    for (const te of H.cards) te.firstChild.removeAttribute("src");
    H.asked = !1, N.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", N.remove(), o.delete(E), i.push(N);
  }
  function K(E) {
    const N = Ln.get(E);
    for (let H = 0; H < xh; H++) {
      const te = document.createElement("div");
      te.className = "print";
      const we = document.createElement("img");
      we.decoding = "async", we.draggable = !1, we.fetchPriority = "low", we.addEventListener("load", () => te.classList.add("in")), te.appendChild(we), E.insertBefore(te, E.firstChild), te.style.setProperty("--deep", String(N.cards.length + 1)), N.cards.push(te);
    }
    N.tally = document.createElement("span"), N.tally.className = "tally-chip", N.tally.innerHTML = yh + "<span></span>", N.photo.appendChild(N.tally);
  }
  function se(E, N, H, te) {
    const we = Ln.get(E), Me = f === "plain" ? [] : dv(N, Ca[f].steps.length);
    E.classList.toggle("stacked", Me.length > 0), Me.length && !we.cards.length && K(E), we.behind = Me.length;
    const Ie = Me.length ? fv(f, Me.length, H, te) : [];
    we.cards.forEach((qe, at) => {
      qe.classList.remove("in"), qe.hidden = !0, !(at >= Me.length) && (qe.dataset.id = String(Me[at].id), qe.dataset.src = "/t/" + Me[at].s + ".webp", qe.style.setProperty("--rest", be(Ie[at].rest)), qe.style.setProperty("--open", be(Ie[at].open)));
    }), we.tally && (we.tally.hidden = !Me.length, we.tally.lastChild.textContent = String(N.n));
  }
  const be = ({ y: E, s: N }) => `translateY(${E.toFixed(2)}px) scale(${N.toFixed(4)})`;
  let de = 0;
  function fe(E = I()) {
    if (clearTimeout(de), de = 0, f === "plain" || !D) return;
    const N = window.innerHeight, H = E - N / 2, te = $n(s, H, H + N * 2);
    if (te)
      for (let we = s[te[0]].from; we < s[te[1]].to; we++) {
        const Me = Ln.get(o.get(we));
        if (!(!Me || Me.asked)) {
          Me.asked = !0;
          for (const Ie of Me.cards.slice(0, Me.behind))
            Ie.hidden = !1, Ie.firstChild.src = Ie.dataset.src;
        }
      }
  }
  let U = 0, F = 0, W = 0;
  function ae(E) {
    W < Yo ? fe(E) : (clearTimeout(de), de = setTimeout(() => fe(), ns));
  }
  function ve(E, N, H, te, we, Me) {
    let Ie = o.get(E);
    const qe = a[E];
    if (!Ie) {
      Ie = X(), Ie.dataset.index = String(E);
      const at = Ln.get(Ie).img;
      se(Ie, qe, te, we), at.fetchPriority = Me ? "high" : "low", at.src = "/t/" + qe.s + ".webp";
      const At = l?.has(qe.s) ?? !1;
      Ie.classList.toggle("backed", At), At || c.push(E), r.fill && r.fill(Ie, qe), e.appendChild(Ie), o.set(E, Ie);
    }
    Ie.style.width = te + "px", Ie.style.height = we + "px", Ie.style.transform = "translate(" + N + "px," + H + "px)";
  }
  function Y(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function ie(E, N) {
    N.th && (N.url === void 0 && (N.url = r.thumbHash(N.th)), N.url && (Ln.get(E).photo.style.backgroundImage = "url(" + N.url + ")"));
  }
  function xe() {
    P = 0;
    const E = performance.now() + bh, N = [];
    for (const te of c) {
      const we = o.get(te);
      we && !we.classList.contains("loaded") && N.push(te);
    }
    N.sort((te, we) => Number(he.has(we)) - Number(he.has(te)));
    let H = 0;
    for (; H < N.length && performance.now() < E; ) {
      const te = N[H++];
      ie(o.get(te), a[te]);
    }
    c.length = 0;
    for (const te of N.slice(H)) c.push(te);
    c.length && (P = requestAnimationFrame(xe));
  }
  let Ee = 0;
  const he = /* @__PURE__ */ new Set();
  let ce = 0, ke = 0;
  function Le(E, N, H) {
    cancelAnimationFrame(ce), ce = 0;
    const te = H || !l ? 1 / 0 : performance.now() + gh, we = s[E[0]].from, Me = s[E[1]].to, Ie = [];
    for (const ot of o.keys()) (ot < we || ot >= Me) && Ie.push(ot);
    const qe = [];
    for (let ot = E[0]; ot <= E[1]; ot++) qe.push(ot);
    const at = window.innerHeight, At = (ot) => ot.top < N + at && ot.top + ot.height > N, la = (ot) => At(ot) ? 0 : ot.top < N === oe ? 1 : 2;
    qe.sort((ot, qt) => la(s[ot]) - la(s[qt]) || (oe ? qt - ot : ot - qt)), he.clear();
    for (const ot of qe) {
      if (!At(s[ot])) break;
      for (let qt = s[ot].from; qt < s[ot].to; qt++) he.add(qt);
    }
    let Dr = !1;
    const Oa = !Ve(N, at);
    for (const ot of qe) {
      const qt = s[ot];
      if (!(o.has(qt.from) && o.has(qt.to - 1))) {
        if (!(Oa && At(qt)) && (Dr = performance.now() > te)) break;
        for (let ia = qt.from; ia < qt.to && Ie.length; ia++) {
          const fr = Ie.pop();
          ee(fr, o.get(fr));
        }
        Fe(qt, At(qt));
      }
    }
    for (; Ie.length && !(Dr ||= performance.now() > te); ) {
      const ot = Ie.pop();
      ee(ot, o.get(ot));
    }
    Dr && (ce = requestAnimationFrame(() => Be())), c.length && !P && (P = requestAnimationFrame(xe));
  }
  function Fe(E, N) {
    for (const H of qs(E, a, R, f))
      ve(H.index, H.x, E.top + H.dy, H.w, E.height - H.dy, N);
  }
  function Be(E = !1) {
    if (!D) return;
    const N = window.innerHeight, H = window.scrollY, te = H - e.offsetTop, we = performance.now();
    H !== U ? (oe = H > 0 && H < U, W = Math.abs(H - U) / Math.max(1, we - F), U = Z = H, F = we) : we - F >= ns && (W = 0), l?.paint({
      rows: s,
      items: a,
      width: R,
      look: f,
      top: te,
      upward: oe,
      vh: N,
      whole: p,
      between: (at, At) => $n(s, at, At)
    });
    const Me = oe ? ts : Ho, Ie = oe ? Ho : ts, qe = $n(s, te - N * Me, te + N * (1 + Ie));
    if (qe) {
      if (H !== Ee && (Ee = H, vt = oe ? Math.max(0, s[qe[0]].from - ph) : s[qe[0]].from), clearTimeout(ke), !E && W >= Yo && Ve(te, N)) {
        ke = setTimeout(Be, ns);
        return;
      }
      Le(qe, te, E), ae(te);
    }
  }
  function Ve(E, N) {
    const H = l && $n(s, E, E + N);
    if (!H) return !1;
    const te = s[H[0]].from, we = s[H[1]].to;
    let Me = 0;
    for (let Ie = te; Ie < we; Ie++) l.has(a[Ie].s) || Me++;
    return Me <= (we - te) * 0.1;
  }
  function Se(E = I()) {
    return R <= 0 || !D ? !1 : p - (E + window.innerHeight) < qo;
  }
  function je() {
    return r.readAhead && D && R > 0 && !g && a.length < hh;
  }
  function Ne() {
    je() ? Ke(!0) : l ? l.load() : Ye();
  }
  function Ye() {
    for (let E = 0; E < Bo; E++) Mt();
  }
  let We = Promise.resolve();
  function Ke(E = !1) {
    return w || g || (w = !0, We = lt(E)), We;
  }
  function et(E) {
    typeof E.stacks == "number" ? (h = E.stacks, m = typeof E.total == "number" ? E.total : null, x = E.stacked ?? null) : typeof E.total == "number" && (h = E.total);
  }
  async function lt(E) {
    const N = T;
    let H = !1;
    C({ loading: !E, count: a.length, exhausted: g, total: h, tiles: m, stacked: x });
    try {
      do {
        const te = await r.fetchPage(b);
        if (N !== T) return;
        for (const we of te.photos) a.push(we);
        b = te.next, g = b === null, et(te), O(g), l?.spoil(), Be(), l?.load(), C({ loading: !E, count: a.length, exhausted: g, total: h, tiles: m, stacked: x });
      } while (!g && Se());
    } catch (te) {
      H = !0, N === T && C({ error: String(te) });
    } finally {
      N === T && (w = !1, C({ loading: !1, count: a.length, exhausted: g, total: h, tiles: m, stacked: x }), H || Ne());
    }
  }
  const mt = /* @__PURE__ */ new Set();
  let st = 0, vt = 0;
  function ht(E) {
    for (let N = 0; N < a.length; N++) {
      vt >= a.length && (vt = 0);
      const { s: H } = a[vt++];
      if (!E(H)) return H;
    }
    return null;
  }
  const Pt = () => ht((E) => mt.has(E) || l?.has(E));
  async function Mt() {
    if (!r.readAhead || st >= Bo) return;
    st++;
    let E = 0;
    for (let N; D && !w && E < 3 && (N = Pt()) !== null; ) {
      mt.add(N);
      try {
        await (await fetch("/t/" + N + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, mt.delete(N), await new Promise((H) => setTimeout(H, 1e3));
      }
    }
    st--;
  }
  let It = 0;
  function pt() {
    D && (Z = window.scrollY, !It && (It = requestAnimationFrame(() => {
      It = 0;
      const E = I();
      Be(), S && J(), Se(E) && Ke();
    })));
  }
  function wt(E) {
    const N = $n(s, I(), I() + window.innerHeight), H = [];
    if (N)
      for (const Me of s.slice(N[0], N[1] + 1))
        for (let Ie = Me.from; Ie < Me.to; Ie++)
          H.push({ id: a[Ie].id, at: Ie, offset: Me.top - I() });
    for (const [Me, Ie] of Array.from(o)) ee(Me, Ie);
    s.length = 0, c.length = 0, u = 0, p = 0, l?.spoil();
    let te = H[0];
    if (E) {
      E();
      const Me = new Map(a.flatMap((qe, at) => (qe.m ?? [qe]).map((At) => [At.id, at]))), Ie = H.filter((qe) => Me.has(qe.id)).map((qe) => ({ ...qe, at: Me.get(qe.id), by: Math.abs(Me.get(qe.id) - qe.at) }));
      te = Ie.reduce((qe, at) => at.by < qe.by ? at : qe, Ie[0]);
    }
    O(g);
    const we = te && s.find((Me) => Me.to > te.at);
    we && window.scrollY > 0 && window.scrollTo(0, we.top + e.offsetTop - te.offset), Be(!0), Se() && Ke();
  }
  async function Ct() {
    const E = ++T;
    w = !0, C({ loading: !0 });
    const N = () => {
      if (!r.readAhead) return a.length;
      const Me = $n(s, I(), I() + window.innerHeight * (1 + ts));
      return Me ? s[Me[1]].to : 0;
    }, H = [];
    let te = null, we = !1;
    try {
      do {
        const Me = await r.fetchPage(te);
        if (E !== T) return;
        H.push(...Me.photos), te = Me.next, et(Me);
      } while (te !== null && H.length < N());
      w = !1, b = te, g = te === null, wt(() => {
        a.length = 0;
        for (const Me of H) a.push(Me);
      });
    } catch (Me) {
      we = !0, E === T && C({ error: String(Me) });
    } finally {
      E === T && (we && (w = !1), C({ loading: !1, count: a.length, exhausted: g, total: h, tiles: m, stacked: x }), we || Ne());
    }
  }
  function it() {
    if (!D) return;
    const E = e.clientWidth;
    E === R || E <= 0 || (R = E, wt());
  }
  let z = !1, S = null, V = 0, ge = null, De = !1;
  function Oe(E, N) {
    const H = e.getBoundingClientRect();
    return { x: E - H.left, y: N - H.top };
  }
  function Re(E) {
    ge || (ge = document.createElement("div"), ge.className = "marquee", e.appendChild(ge)), ge.hidden = !1, ge.style.width = E.right - E.left + "px", ge.style.height = E.bottom - E.top + "px", ge.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function J() {
    if (!S) return;
    const { x: E, y: N } = Oe(S.cx, S.cy);
    if (!S.live) {
      if (Math.abs(E - S.ax) < Uo && Math.abs(N - S.ay) < Uo) return;
      S.live = !0, r.sweepStart(S.index === null ? null : a[S.index], S.index);
    }
    const H = {
      left: Math.min(S.ax, E),
      right: Math.max(S.ax, E),
      top: Math.min(S.ay, N),
      bottom: Math.max(S.ay, N)
    };
    Re(H), r.sweepMove($a(s, a, R, H, f).map((te) => a[te]));
  }
  function ue(E) {
    if (De = !1, !z || E.button !== 0 || E.shiftKey) return;
    const { x: N, y: H } = Oe(E.clientX, E.clientY), we = $a(s, a, R, { left: N, top: H, right: N, bottom: H }, f);
    S = {
      ax: N,
      ay: H,
      cx: E.clientX,
      cy: E.clientY,
      index: we.length ? we[0] : null,
      live: !1
    }, window.addEventListener("pointermove", me), window.addEventListener("pointerup", Ae), window.addEventListener("pointercancel", Ae);
  }
  function me(E) {
    S && (S.cx = E.clientX, S.cy = E.clientY, !V && (V = requestAnimationFrame(() => {
      V = 0, J();
    })));
  }
  function Ae(E) {
    if (!S) return;
    window.removeEventListener("pointermove", me), window.removeEventListener("pointerup", Ae), window.removeEventListener("pointercancel", Ae), cancelAnimationFrame(V), V = 0, S.cx = E.clientX, S.cy = E.clientY, J();
    const N = S.live;
    S = null, ge && (ge.hidden = !0), N && (De = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ue);
  function ye(E) {
    const N = E.target.closest(".tile");
    if (N || !l) return N;
    const { x: H, y: te } = Oe(E.clientX, E.clientY), [we] = $a(s, a, R, { left: H, top: te, right: H, bottom: te }, f);
    return we === void 0 ? null : (Be(!0), o.get(we) ?? null);
  }
  function _e(E) {
    if (De) {
      De = !1;
      return;
    }
    const N = ye(E);
    if (!N || !e.contains(N)) return;
    const H = Number(N.dataset.index), te = a[H];
    te && r.activate && r.activate(te, E, N, H);
  }
  e.addEventListener("click", _e);
  function Pe(E) {
    const N = r.menu && ye(E);
    if (!N) return;
    const H = Number(N.dataset.index);
    a[H] && r.menu(a[H], E, N, H);
  }
  e.addEventListener("contextmenu", Pe), window.addEventListener("scroll", pt, { passive: !0 });
  let Qe = 0;
  const Ze = new ResizeObserver(() => {
    clearTimeout(Qe), Qe = setTimeout(it, 100);
  });
  Ze.observe(e);
  const nt = new IntersectionObserver(
    (E) => {
      D && E.some((N) => N.isIntersecting) && Ke();
    },
    { rootMargin: "0px 0px " + qo + "px 0px" }
  );
  nt.observe(t);
  let He = 3, $e = 0;
  function rt() {
    !r.readAhead || He-- <= 0 || (l = vh(e, {
      next: () => D ? ht(l.asked) : null,
      colour: Y,
      arrived: () => {
        l.freshen() && Be();
      },
      idle: Ye,
      lost: () => {
        l = null, wt(), Ne(), $e = setTimeout(() => {
          rt(), Ne();
        }, _h);
      }
    }));
  }
  return R = e.clientWidth, Ke(), rt(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      T++, w = !1;
      for (const [E, N] of Array.from(o)) ee(E, N);
      a.length = 0, s.length = 0, c.length = 0, u = 0, p = 0, b = null, h = null, m = null, x = null, g = !1, e.style.height = "0px", l?.spoil(), window.scrollTo(0, 0), Be(), Ke();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const N = typeof E == "number" ? E : null;
      N !== h && (h = N, L(), C({ total: h }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [E, N] of o) r.fill(N, a[E]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(E) {
      E !== f && (f = E, R = e.clientWidth, wt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== D && (D = E, clearTimeout(de), E && (window.scrollTo(0, Z), it(), Be(!0), B ? this.refresh() : Se() ? Ke() : Ne()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return B = !D, B ? Promise.resolve() : (We = Ct(), We);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: o.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const N = (te) => te.id === E || te.m?.some((we) => we.id === E);
      let H = 0;
      for (; ; ) {
        for (; H < a.length; H++) if (N(a[H])) return H;
        if (g) return -1;
        const te = a.length;
        if (await Ke(), a.length === te) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const N = o.get(E);
      N && (N.classList.add("found"), setTimeout(() => N.classList.remove("found"), wh));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= u && !g; ) {
        const we = u;
        if (await Ke(), u === we) break;
      }
      const N = s.find((we) => we.to > E);
      if (!N) return null;
      const H = Math.max(0, (window.innerHeight - N.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + N.top - H)), Be(!0);
      const te = o.get(E);
      return te ? { item: a[E], tile: te } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      o.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      z = E;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, N) {
      return a.slice(Math.min(E, N), Math.max(E, N) + 1);
    },
    destroy() {
      T++, D = !1, e.removeEventListener("click", _e), e.removeEventListener("contextmenu", Pe), clearTimeout(de), e.removeEventListener("pointerdown", ue), window.removeEventListener("pointermove", me), window.removeEventListener("pointerup", Ae), window.removeEventListener("pointercancel", Ae), window.removeEventListener("scroll", pt), Ze.disconnect(), nt.disconnect(), clearTimeout(Qe), clearTimeout(ke), clearTimeout($e), cancelAnimationFrame(ce), cancelAnimationFrame(P), l?.destroy(), cancelAnimationFrame(V), ge?.remove();
    }
  };
}
var Th = /* @__PURE__ */ M('<main><div class="sentinel"></div></main>');
function Wo(e, t) {
  dt(t, !0);
  let r = le(t, "key", 3, ""), a = le(t, "total", 3, null), s = le(t, "triage", 3, !1), o = le(t, "look", 3, "plain"), i = le(t, "active", 3, !0), c = le(t, "excludedDirs", 19, () => []), l = le(t, "selecting", 3, !1), u = le(t, "selectedKeys", 19, () => []), f = le(t, "onActivate", 3, () => {
  }), p = le(t, "onMenu", 3, null), b = le(t, "onOverride", 3, async () => null), h = le(t, "onExcludeFolder", 3, () => {
  }), m = le(t, "onState", 3, () => {
  }), x = le(t, "onSweepStart", 3, () => {
  }), g = le(t, "onSweepMove", 3, () => {
  }), w = le(t, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ re(null), T = /* @__PURE__ */ re(null), P = null, C = "";
  const D = /* @__PURE__ */ q(() => new Set(u())), Z = { null: "exclude", exclude: "include", include: "clear" };
  function oe(Y) {
    const ie = Y.toLowerCase().startsWith(jr.toLowerCase()) ? Y.slice(jr.length + 1) : Y;
    return ie.length > 64 ? "…" + ie.slice(-64) : ie;
  }
  function B(Y) {
    const ie = document.createElement("div");
    ie.className = "tile-path", Y.appendChild(ie);
    const xe = document.createElement("button");
    xe.className = "chip", xe.type = "button", Y.appendChild(xe);
    const Ee = document.createElement("button");
    Ee.className = "dirchip", Ee.type = "button", Ee.textContent = "dir", Y.appendChild(Ee);
  }
  function O(Y, ie) {
    const xe = Y.querySelector(".tile-path");
    xe && (xe.textContent = ie.p ? oe(ie.p) : "");
    const Ee = Y.querySelector(".dirchip");
    if (Ee) {
      const ce = Jl(ie.p ?? ""), ke = ce !== "" && Ds(c(), ce);
      Ee.hidden = ce === "", Ee.disabled = ke, Ee.dataset.state = ke ? "exclude" : "none", Ee.title = ke ? `already excluded: ${ce}` : `exclude everything under ${ce}, subfolders included — one exclude rule at the end of the order`;
    }
    const he = Y.querySelector(".chip");
    he && (he.dataset.state = ie.o || "none", he.textContent = ie.o === "exclude" ? "drop" : ie.o === "include" ? "keep" : "·", he.title = ie.o === "exclude" ? "overridden: excluded — click to keep" : ie.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function ne(Y) {
    const ie = document.createElement("span");
    ie.className = "tick", Y.appendChild(ie);
  }
  function L(Y, ie) {
    Y.dataset.selected = n(D).has(Bs(ie)) ? "on" : "off";
  }
  nn(() => (P = Eh(n(R), n(T), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: Yl,
    average: Qu,
    readAhead: !s(),
    extend: s() ? B : ne,
    fill: s() ? O : L,
    look: Gt(() => o()),
    menu: p() ? (Y, ie, xe, Ee) => {
      ie.preventDefault(), p()(Y, xe, Ee, ie.clientX, ie.clientY);
    } : null,
    onState: (Y) => m()(Y),
    sweepStart: (Y, ie) => x()(Y, ie),
    sweepMove: (Y) => g()(Y),
    sweepEnd: () => w()(),
    activate: async (Y, ie, xe, Ee) => {
      if (ie.target.closest(".dirchip")) {
        h()(Y);
        return;
      }
      if (!ie.target.closest(".chip")) {
        f()(Y, xe, Ee, ie.shiftKey);
        return;
      }
      const he = Z[Y.o ?? "null"];
      Y.o = await b()(Y, he), O(xe, Y);
    }
  }), C = r(), P.setSweeping(l()), P.setActive(i()), () => P?.destroy())), Rt(() => {
    P?.setSweeping(l());
  }), Rt(() => {
    const Y = r(), ie = a(), xe = i(), Ee = o();
    P && (P.setActive(xe), xe && (P.setLook(Ee), Y !== C && (C = Y, P.reset()), ie !== null && P.setTotal(ie)));
  });
  function I(Y) {
    return P?.walkTo(Y);
  }
  function X() {
    return P?.refresh();
  }
  function ee(Y) {
    return P?.at(Y);
  }
  function K(Y) {
    P?.focus(Y);
  }
  async function se(Y) {
    return await P?.indexOf(Y) ?? -1;
  }
  function be(Y) {
    P?.flash(Y);
  }
  function de(Y, ie) {
    return P?.itemsBetween(Y, ie) ?? [];
  }
  let fe = "";
  Rt(() => {
    const Y = c().join(`
`);
    !P || Y === fe || (fe = Y, P.refill());
  });
  let U = null;
  Rt(() => {
    const Y = u();
    !P || Y === U || (U = Y, P.refill());
  });
  var F = {
    walkTo: I,
    refresh: X,
    tileAt: ee,
    focusTile: K,
    indexOf: se,
    flash: be,
    itemsBetween: de
  }, W = Th();
  let ae;
  var ve = d(W);
  return Pn(ve, (Y) => _(T, Y), () => n(T)), Pn(W, (Y) => _(R, Y), () => n(R)), j(() => {
    ae = Ce(W, 1, "canvas", null, ae, { selecting: l(), framed: o() === "framed" }), Te(W, "hidden", !i());
  }), y(e, W), ft(F);
}
var Mh = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ah = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Rh = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Ph = /* @__PURE__ */ M('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Ch = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Oh = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Nh = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Lh(e, t) {
  dt(t, !0);
  let r = le(t, "rows", 19, () => []), a = le(t, "rules", 19, () => []), s = le(t, "root", 3, null), o = le(t, "picked", 3, null), i = le(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function l(x) {
    return t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(r().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Ql(a(), t.screen.toRule(x, s()))
  ]))), f = { exclude: "✕", include: "✓" }, p = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var b = wn(), h = ze(b);
  {
    var m = (x) => {
      var g = Nh(), w = d(g), R = d(w), T = d(R);
      {
        var P = (O) => {
          var ne = Mh();
          y(O, ne);
        };
        G(T, (O) => {
          n(c) && O(P);
        });
      }
      var C = v(T), D = d(C), Z = v(C, 3);
      {
        var oe = (O) => {
          var ne = Ah(), L = d(ne);
          j(() => A(L, t.screen.heading[1])), y(O, ne);
        };
        G(Z, (O) => {
          t.screen.heading[1] && O(oe);
        });
      }
      var B = v(w);
      tt(B, 21, r, En, (O, ne, L) => {
        const I = /* @__PURE__ */ q(() => n(u).get(n(ne).key));
        var X = Oh();
        let ee;
        var K = d(X);
        {
          var se = (ce) => {
            const ke = /* @__PURE__ */ q(() => i().has(n(ne).key));
            var Le = Rh(), Fe = d(Le);
            let Be;
            var Ve = d(Fe);
            j(
              (Se) => {
                Be = Ce(Fe, 1, "tick svelte-1v3p82v", null, Be, { on: n(ke) }), Te(Fe, "aria-checked", n(ke)), Te(Fe, "aria-label", `select ${Se ?? ""}`), A(Ve, n(ke) ? "✓" : "");
              },
              [() => l(n(ne))]
            ), $("click", Fe, (Se) => {
              Se.stopPropagation(), t.oncheck(n(ne), L, Se.shiftKey);
            }), y(ce, Le);
          };
          G(K, (ce) => {
            n(c) && ce(se);
          });
        }
        var be = v(K), de = d(be);
        let fe;
        var U = d(de), F = v(de), W = v(F);
        {
          var ae = (ce) => {
            var ke = Ph();
            y(ce, ke);
          };
          G(W, (ce) => {
            n(ne).scope === "whole inventory" && ce(ae);
          });
        }
        var ve = v(be), Y = d(ve), ie = v(ve), xe = d(ie), Ee = v(ie);
        {
          var he = (ce) => {
            var ke = Ch(), Le = d(ke);
            j(() => A(Le, n(ne).detail ?? "")), y(ce, ke);
          };
          G(Ee, (ce) => {
            t.screen.heading[1] && ce(he);
          });
        }
        j(
          (ce, ke, Le) => {
            ee = Ce(X, 1, "svelte-1v3p82v", null, ee, {
              picked: o() === n(ne).key,
              clickable: t.screen.sheet !== !1
            }), fe = Ce(de, 1, "mark svelte-1v3p82v", null, fe, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Te(de, "title", p[n(I)] ?? ""), A(U, f[n(I)] ?? ""), A(F, `${ce ?? ""} `), A(Y, ke), A(xe, Le);
          },
          [
            () => l(n(ne)),
            () => Ge(n(ne).paths),
            () => Ht(n(ne).bytes)
          ]
        ), $("click", X, () => t.onpick(n(ne))), y(O, X);
      }), j(() => A(D, t.screen.heading[0] ?? "")), y(x, g);
    };
    G(h, (x) => {
      r().length && x(m);
    });
  }
  y(e, b), ft();
}
bt(["click"]);
var jh = /* @__PURE__ */ Os('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ih = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), Fh = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Dh = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Ko(e, t) {
  dt(t, !0);
  let r = le(t, "error", 3, !1), a = le(t, "action", 3, null), s = le(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let i = 0;
  function c() {
    clearTimeout(i);
  }
  function l() {
    clearTimeout(i), r() || (i = setTimeout(s(), o()));
  }
  nn(() => (l(), c));
  var u = Dh();
  let f;
  var p = d(u);
  {
    var b = (T) => {
      var P = jh();
      y(T, P);
    };
    G(p, (T) => {
      r() && T(b);
    });
  }
  var h = v(p, 2), m = d(h), x = v(h, 2);
  {
    var g = (T) => {
      var P = Ih(), C = d(P);
      j(() => A(C, a().label)), $("click", P, () => {
        a().run(), s()();
      }), y(T, P);
    };
    G(x, (T) => {
      a() && T(g);
    });
  }
  var w = v(x, 2);
  {
    var R = (T) => {
      var P = Fh();
      $("click", P, () => s()()), y(T, P);
    };
    G(w, (T) => {
      r() && T(R);
    });
  }
  un(u, (T) => dn?.(T)), j(() => {
    f = Ce(u, 1, "glass foot toast svelte-1q6vvua", null, f, { error: r() }), A(m, t.text);
  }), jt("pointerenter", u, c), jt("pointerleave", u, l), $("focusin", u, c), $("focusout", u, l), Lr(1, u, () => ko, () => ({ duration: 180 })), Lr(2, u, () => ko, () => ({ duration: 120 })), y(e, u), ft();
}
bt(["focusin", "focusout", "click"]);
var zh = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"> </button>'), qh = /* @__PURE__ */ M('<span class="twisty leaf svelte-pucy57">·</span>'), Bh = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Hh = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Uh = /* @__PURE__ */ M('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Yh = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Wh = /* @__PURE__ */ M('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Kh = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Gh = /* @__PURE__ */ M('<div class="tree svelte-pucy57"></div>');
function Xh(e, t) {
  dt(t, !0);
  let r = le(t, "version", 3, 0), a = le(t, "excludedDirs", 19, () => []), s = le(t, "picked", 3, null), o = le(t, "busy", 3, !1), i = /* @__PURE__ */ re(ut(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ re(ut(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ re(ut(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ re(ut(/* @__PURE__ */ new Set()));
  async function f(g) {
    _(l, new Set(n(l)).add(g), !0);
    const w = await t.onload(g), R = new Map(n(i)), T = new Set(n(u));
    w ? (R.set(g, w), T.delete(g)) : T.add(g), _(i, R, !0), _(u, T, !0), _(l, new Set([...n(l)].filter((P) => P !== g)), !0);
  }
  function p(g) {
    if (n(c).has(g)) {
      _(c, new Set([...n(c)].filter((w) => w !== g)), !0);
      return;
    }
    _(c, new Set(n(c)).add(g), !0), n(i).has(g) || f(g);
  }
  let b = -1;
  Rt(() => {
    const g = r();
    if (g !== b) {
      b = g, n(c).has(t.root) || _(c, new Set(n(c)).add(t.root), !0);
      for (const w of n(c)) f(w);
    }
  });
  const h = /* @__PURE__ */ q(() => {
    const g = [], w = (C, D, Z, oe, B, O) => {
      const ne = n(i).get(C), L = n(c).has(C);
      if (g.push({
        key: C,
        name: D,
        depth: Z,
        paths: oe,
        bytes: B,
        deeper: O,
        expanded: L,
        here: ne?.here ?? null,
        truncated: !!ne?.truncated,
        loading: n(l).has(C),
        failed: n(u).has(C),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ds(a(), C)
      }), !(!L || !ne))
        for (const I of ne.children)
          w(I.path, I.name, Z + 1, I.paths, I.bytes, I.deeper);
    }, R = n(i).get(t.root), T = R ? R.children.reduce((C, D) => C + D.paths, 0) + R.here.paths : 0, P = R ? R.children.reduce((C, D) => C + D.bytes, 0) + R.here.bytes : 0;
    return w(t.root, t.root, 0, T, P, !0), g;
  }), m = 8;
  var x = Gh();
  tt(x, 21, () => n(h), (g) => g.key, (g, w) => {
    var R = Kh(), T = ze(R);
    let P;
    var C = d(T);
    let D;
    var Z = v(C, 2);
    {
      var oe = (W) => {
        var ae = zh(), ve = d(ae);
        j(() => {
          Te(ae, "aria-expanded", n(w).expanded), Te(ae, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), Te(ae, "title", n(w).expanded ? "collapse" : "expand"), A(ve, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), $("click", ae, () => p(n(w).key)), y(W, ae);
      }, B = (W) => {
        var ae = qh();
        y(W, ae);
      };
      G(Z, (W) => {
        n(w).deeper ? W(oe) : W(B, -1);
      });
    }
    var O = v(Z, 2);
    {
      var ne = (W) => {
        var ae = Bh(), ve = d(ae);
        j(() => A(ve, n(w).key)), y(W, ae);
      }, L = (W) => {
        var ae = Hh(), ve = d(ae);
        j(() => {
          Te(ae, "title", `Show every kept file under ${n(w).key ?? ""}`), A(ve, n(w).name);
        }), $("click", ae, () => t.onpick(n(w))), y(W, ae);
      };
      G(O, (W) => {
        n(w).depth === 0 ? W(ne) : W(L, -1);
      });
    }
    var I = v(O, 2), X = d(I), ee = v(I, 2), K = d(ee), se = v(ee, 2), be = v(T, 2);
    {
      var de = (W) => {
        var ae = Uh();
        let ve;
        j((Y) => ve = Tt(ae, "", ve, Y), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(W, ae);
      }, fe = (W) => {
        var ae = Yh();
        let ve;
        var Y = d(ae);
        j(
          (ie, xe, Ee) => {
            ve = Tt(ae, "", ve, ie), A(Y, `${xe ?? ""} directly here · ${Ee ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
            }),
            () => Ge(n(w).here.paths),
            () => Ht(n(w).here.bytes)
          ]
        ), y(W, ae);
      };
      G(be, (W) => {
        n(w).expanded && n(w).failed ? W(de) : n(w).expanded && n(w).here && n(w).here.paths > 0 && W(fe, 1);
      });
    }
    var U = v(be, 2);
    {
      var F = (W) => {
        var ae = Wh();
        let ve;
        j((Y) => ve = Tt(ae, "", ve, Y), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(W, ae);
      };
      G(U, (W) => {
        n(w).truncated && W(F);
      });
    }
    j(
      (W, ae, ve) => {
        P = Ce(T, 1, "row svelte-pucy57", null, P, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), D = Tt(C, "", D, W), A(X, ae), A(K, ve), se.disabled = o() || n(w).excluded || n(w).depth === 0, Te(se, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, m) * 11}px` }),
        () => Ge(n(w).paths),
        () => Ht(n(w).bytes)
      ]
    ), $("click", se, () => t.onexclude(n(w))), y(g, R);
  }), y(e, x), ft();
}
bt(["click"]);
var Vh = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Jh = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Qh = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Zh = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), $h = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ep = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), tp = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), np = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function rp(e, t) {
  dt(t, !0);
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
        ["headerSide", "Sides", 0, (L) => Math.floor(L / 2), 1],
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
  ], i = [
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
  let c = /* @__PURE__ */ re(ut(Pu())), l = /* @__PURE__ */ re(!0), u = /* @__PURE__ */ re(!1), f = /* @__PURE__ */ re(ut(Gl())), p = /* @__PURE__ */ re(ut(window.innerWidth));
  const b = (L) => n(f) === "light" ? L.light : L.dark, h = (L) => L in tr ? tr : Fn, m = (L) => `rgba(${L.r}, ${L.g}, ${L.b}, ${L.a})`, x = /* @__PURE__ */ q(() => JSON.stringify(n(c), null, 2));
  nn(() => {
    const L = localStorage.getItem(r);
    if (L)
      try {
        _(c, Xa(JSON.parse(L)), !0);
        return;
      } catch {
      }
    Fs();
  });
  function g(L) {
    _(c, Xa({ ...n(c), ...L }), !0), localStorage.setItem(r, JSON.stringify(n(c))), _(u, !1);
  }
  function w(L) {
    _(c, Xa(L), !0), localStorage.setItem(r, JSON.stringify(n(c))), _(u, !1);
  }
  function R(L) {
    g({ [L]: h(L)[L] });
  }
  function T() {
    _(f, Xl(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(x)), _(u, !0);
  }
  var C = np();
  let D;
  var Z = d(C), oe = v(d(Z), 4), B = d(oe), O = v(Z, 2);
  {
    var ne = (L) => {
      var I = tp();
      {
        const Fe = (Ve, Se = Sn, je = Sn, Ne = Sn) => {
          var Ye = Vh();
          let We;
          j(() => {
            We = Ce(Ye, 1, "undo svelte-1hh0fwb", null, We, { idle: !je() }), Te(Ye, "aria-label", `Reset ${Se() ?? ""}`);
          }), $("click", Ye, function(...Ke) {
            Ne()?.apply(this, Ke);
          }), y(Ve, Ye);
        };
        var X = v(d(I), 2);
        tt(X, 17, () => a, En, (Ve, Se) => {
          var je = Qh(), Ne = d(je), Ye = d(Ne), We = v(Ne, 2), Ke = d(We), et = v(We, 2);
          tt(et, 17, () => n(Se).rows, En, (lt, mt) => {
            var st = /* @__PURE__ */ q(() => Tr(n(mt), 5));
            let vt = () => n(st)[0], ht = () => n(st)[1], Pt = () => n(st)[2], Mt = () => n(st)[3], It = () => n(st)[4];
            const pt = /* @__PURE__ */ q(() => n(c)[vt()] !== h(vt())[vt()]), wt = /* @__PURE__ */ q(() => typeof Mt() == "function" ? Mt()(n(p)) : Mt());
            var Ct = Jh();
            let it;
            var z = d(Ct), S = d(z), V = v(z, 2), ge = v(V, 2), De = v(ge, 2);
            Fe(De, ht, () => n(pt), () => () => R(vt())), j(() => {
              it = Ce(Ct, 1, "row svelte-1hh0fwb", null, it, { moved: n(pt) }), A(S, ht()), Te(V, "min", Pt()), Te(V, "max", n(wt)), Te(V, "step", It()), Te(V, "aria-label", ht()), wr(V, n(c)[vt()]), Te(ge, "min", Pt()), Te(ge, "max", n(wt)), Te(ge, "step", It()), Te(ge, "aria-label", `${ht() ?? ""} value`), wr(ge, n(c)[vt()]);
            }), $("input", V, (Oe) => g({ [vt()]: Number(Oe.currentTarget.value) })), $("input", ge, (Oe) => g({ [vt()]: Number(Oe.currentTarget.value) })), y(lt, Ct);
          }), j(() => {
            A(Ye, n(Se).title), A(Ke, n(Se).note);
          }), y(Ve, je);
        });
        var ee = v(X, 2), K = d(ee), se = v(ee, 2), be = d(se), de = v(se, 2);
        tt(de, 17, () => Ru, En, (Ve, Se) => {
          const je = /* @__PURE__ */ q(() => b(n(Se))), Ne = /* @__PURE__ */ q(() => n(c)[n(je)]), Ye = /* @__PURE__ */ q(() => n(Se).base[n(je)]);
          var We = $h(), Ke = d(We), et = d(Ke), lt = v(et), mt = d(lt), st = v(Ke, 2), vt = d(st), ht = v(st, 2);
          tt(ht, 17, () => o, En, (pt, wt) => {
            var Ct = /* @__PURE__ */ q(() => Tr(n(wt), 3));
            let it = () => n(Ct)[0], z = () => n(Ct)[1], S = () => n(Ct)[2];
            const V = /* @__PURE__ */ q(() => n(Ne)[it()] !== n(Ye)[it()]);
            var ge = Zh();
            let De;
            var Oe = d(ge), Re = d(Oe), J = v(Oe, 2), ue = v(J, 2), me = v(ue, 2);
            Fe(me, z, () => n(V), () => () => g({
              [n(je)]: { ...n(Ne), [it()]: n(Ye)[it()] }
            })), j(() => {
              De = Ce(ge, 1, "row svelte-1hh0fwb", null, De, { moved: n(V) }), A(Re, z()), Te(J, "max", S()), Te(J, "step", S() === 1 ? 0.01 : 1), Te(J, "aria-label", `${n(f) ?? ""} ${s[n(Se).dark].title ?? ""} ${z() ?? ""}`), wr(J, n(Ne)[it()]), Te(ue, "max", S()), Te(ue, "step", S() === 1 ? 0.01 : 1), Te(ue, "aria-label", `${n(f) ?? ""} ${s[n(Se).dark].title ?? ""} ${z() ?? ""} value`), wr(ue, n(Ne)[it()]);
            }), $("input", J, (Ae) => g({
              [n(je)]: {
                ...n(Ne),
                [it()]: Number(Ae.currentTarget.value)
              }
            })), $("input", ue, (Ae) => g({
              [n(je)]: {
                ...n(Ne),
                [it()]: Number(Ae.currentTarget.value)
              }
            })), y(pt, ge);
          });
          var Pt = v(ht, 2);
          let Mt;
          var It = d(Pt);
          j(
            (pt, wt) => {
              A(et, `${s[n(Se).dark].title ?? ""} `), A(mt, n(f)), A(vt, s[n(Se).dark].note), Mt = Tt(Pt, "", Mt, pt), A(It, wt);
            },
            [
              () => ({ background: m(n(Ne)) }),
              () => m(n(Ne))
            ]
          ), y(Ve, We);
        });
        var fe = v(de, 2), U = v(d(fe), 4);
        let Be;
        var F = d(U), W = d(F), ae = v(F, 2);
        Fe(ae, () => "Blur at the edge", () => n(c).blurEdge !== tr.blurEdge, () => () => R("blurEdge"));
        var ve = v(fe, 2), Y = v(d(ve), 4);
        tt(Y, 21, () => i, En, (Ve, Se) => {
          var je = /* @__PURE__ */ q(() => Tr(n(Se), 2));
          let Ne = () => n(je)[0], Ye = () => n(je)[1];
          var We = ep(), Ke = d(We), et = d(Ke), lt = v(Ke);
          j(() => {
            A(et, Ne()), A(lt, ` — ${Ye() ?? ""}`);
          }), y(Ve, We);
        });
        var ie = v(ve, 2), xe = v(d(ie), 4), Ee = d(xe), he = v(Ee, 2), ce = v(he, 2), ke = d(ce), Le = v(xe, 2);
        j(() => {
          A(K, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), A(be, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), Be = Ce(U, 1, "row toggle svelte-1hh0fwb", null, Be, { moved: n(c).blurEdge !== tr.blurEdge }), fu(W, n(c).blurEdge), A(ke, n(u) ? "Copied" : "Copy"), wr(Le, n(x));
        }), $("click", se, T), $("change", W, (Ve) => g({ blurEdge: Ve.currentTarget.checked })), $("click", Ee, () => w(Fn)), $("click", he, () => w(tr)), $("click", ce, P);
      }
      y(L, I);
    };
    G(O, (L) => {
      n(l) && L(ne);
    });
  }
  j(() => {
    D = Ce(C, 1, "tuner svelte-1hh0fwb", null, D, { folded: !n(l) }), Te(oe, "title", n(l) ? "Fold away" : "Open"), A(B, n(l) ? "–" : "+");
  }), jl("innerWidth", (L) => _(p, L, !0)), $("click", oe, () => _(l, !n(l))), y(e, C), ft();
}
bt(["click", "input", "change"]);
function rs(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var ap = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), sp = /* @__PURE__ */ M('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), op = /* @__PURE__ */ M('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), lp = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">loading…</div>'), ip = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), cp = /* @__PURE__ */ M('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), up = /* @__PURE__ */ M('<p class="blurb"> </p>'), dp = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), fp = /* @__PURE__ */ M('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), vp = /* @__PURE__ */ M('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), hp = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), pp = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), gp = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), _p = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), bp = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), mp = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!>  <div aria-live="polite"><!> <!></div>', 1);
function wp(e, t) {
  dt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ re("grid"), s = /* @__PURE__ */ re(0), o = /* @__PURE__ */ re(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ re(ut([])), c = /* @__PURE__ */ re(null), l = /* @__PURE__ */ re(null), u = /* @__PURE__ */ re(ut(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ re(null), p = /* @__PURE__ */ re(null), b = /* @__PURE__ */ re(null), h = /* @__PURE__ */ re(null), m = /* @__PURE__ */ re(!1), x = /* @__PURE__ */ re(!1), g = /* @__PURE__ */ re(!1), w = /* @__PURE__ */ re(!1), R = /* @__PURE__ */ re(ut({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ re(null), P = /* @__PURE__ */ re(null), C = /* @__PURE__ */ re(0), D = /* @__PURE__ */ re(null), Z = /* @__PURE__ */ re(ut({})), oe = /* @__PURE__ */ re("newest"), B = /* @__PURE__ */ re(ut(Ef())), O = /* @__PURE__ */ re(null), ne = /* @__PURE__ */ re(null), L = /* @__PURE__ */ re(null), I = /* @__PURE__ */ re(null), X = /* @__PURE__ */ re(ut({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ee = /* @__PURE__ */ q(() => n(L) ? n(I) : n(ne)), K = /* @__PURE__ */ q(() => n(L) ? n(X) : n(R));
  let se = /* @__PURE__ */ re(null), be = /* @__PURE__ */ re(!1), de = /* @__PURE__ */ re(ut([])), fe = /* @__PURE__ */ re(null), U = null;
  const F = /* @__PURE__ */ q(() => Ao[n(s)]), W = /* @__PURE__ */ q(() => n(F).table !== !1), ae = /* @__PURE__ */ q(() => n(W) || n(F).tree === !0), ve = /* @__PURE__ */ q(() => n(F).sheet !== !1 && (n(l) !== null || !n(ae))), Y = /* @__PURE__ */ q(() => ({
    sort: n(oe),
    ...Co(n(B)),
    ...Object.fromEntries(Object.entries(n(Z)).filter(([, k]) => k.length > 0))
  })), ie = /* @__PURE__ */ q(() => n(Z).kind?.length ? { kind: n(Z).kind } : {}), xe = /* @__PURE__ */ q(() => ({
    sort: "oldest",
    day: n(L)?.day,
    ...Co(n(B)),
    ...n(ie)
  })), Ee = /* @__PURE__ */ q(() => n(B).on ? n(B).look : "plain"), he = /* @__PURE__ */ q(() => n(de).map((k) => k.key)), ce = /* @__PURE__ */ q(() => Qv(n(de))), ke = /* @__PURE__ */ q(() => ei(n(B)));
  Rt(() => {
    n(ke), Gt(() => {
      _(de, [], !0), n(
        P
        // it would bring back stacks that are gone
      )?.undo && _(P, null);
    });
  }), Rt(() => {
    n(Y), Gt(() => {
      _(fe, null);
    });
  });
  const Le = /* @__PURE__ */ q(() => n(a) === "grid" ? `grid:${JSON.stringify(n(Y))}` : `triage:${n(s)}:${JSON.stringify(n(l))}`), Fe = /* @__PURE__ */ q(() => n(F).rule === !1 || n(u).size === 0 ? [] : n(i).filter((k) => n(u).has(k.key)).map((k) => n(F).toRule(k, n(o))).filter((k) => k && Ql(n(p)?.rules ?? [], k) !== "exclude")), Be = /* @__PURE__ */ q(() => (n(p)?.rules ?? []).filter((k) => k.decision === "exclude" && k.term?.column === "dir_under").map((k) => String(k.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ve = bu();
  function Se(k, Q = null) {
    const { text: pe, again: gt } = nv(k), ct = new Set(n(T)?.retries);
    Q && gt && ct.add(Q), _(T, { text: pe, retries: ct }, !0);
  }
  function je() {
    const { retries: k } = n(T);
    _(T, null);
    for (const Q of k) Q();
  }
  async function Ne(k, Q = null) {
    try {
      return n(T)?.retries.size || _(T, null), await k();
    } catch (pe) {
      return Se(pe, Q), null;
    }
  }
  function Ye(k, { undo: Q = null } = {}) {
    _(P, { text: k, undo: Q }, !0);
  }
  const We = () => n(ee)?.refresh();
  async function Ke(k) {
    const Q = await k;
    return n(T)?.retries.has(We) && _(T, null), Q;
  }
  function et({ error: k, ...Q }) {
    return k && Se(k, We), Q;
  }
  const lt = mu(
    () => {
      _(x, !0), Ne(async () => {
        const k = n(l)?.at === "end" || n(l)?.at === void 0 ? void 0 : 0, { stale: Q, value: pe } = await Ve(() => xt.counts(n(l), k));
        Q || _(p, pe, !0);
      }).finally(() => {
        _(x, !1);
      });
    },
    220
  );
  async function mt() {
    _(b, "loading");
    const k = await Ne(() => xt.files());
    _(b, k, !0), _(m, !1), _(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function st(k = !1) {
    if (n(a) !== "triage" || !n(W)) {
      _(i, [], !0);
      return;
    }
    _(w, !0);
    const Q = n(F).name === "source_folder" && n(o) ? { root: n(o) } : {};
    k && (Q.live = "1");
    const pe = await Ne(() => xt.screen(n(F).name, Q));
    _(i, pe?.rows ?? [], !0), _(w, !1);
  }
  let vt = !1;
  Rt(() => {
    n(s), n(a), Gt(() => {
      _(c, null), _(l, null), _(o, null), pt(), n(a) === "triage" && (st(), lt.now(), vt || (vt = !0, mt()));
    });
  }), Rt(() => {
    n(o), Gt(() => {
      n(a) === "triage" && (pt(), st());
    });
  });
  async function ht() {
    await Ne(
      async () => {
        _(D, await xt.facets(), !0);
      },
      ht
    );
  }
  nn(ht), Rt(() => {
    if (!n(D)) return;
    const k = n(D).stacking?.levels ?? [];
    Gt(() => {
      const Q = Tf(n(B), k);
      Q !== n(B) && _(B, Po(Q), !0);
    });
  });
  function Pt(k, Q) {
    _(Z, { ...n(Z), [k]: Q }, !0);
  }
  function Mt(k) {
    if (n(F).sheet !== !1) {
      if (n(F).drill && !n(o)) {
        _(c, k.key, !0), _(
          l,
          {
            ...n(F).toRule(k, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, k.key, !0);
        return;
      }
      _(c, k.key, !0), _(
        l,
        {
          ...n(F).toRule(k, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), lt();
    }
  }
  function It(k, Q, pe) {
    const gt = new Set(n(u)), ct = !gt.has(k.key), Bt = pe && n(f) !== null ? n(i).findIndex((_t) => _t.key === n(f)) : -1, [$t, kt] = Bt < 0 ? [Q, Q] : Bt < Q ? [Bt, Q] : [Q, Bt];
    for (let _t = $t; _t <= kt; _t++)
      ct ? gt.add(n(i)[_t].key) : gt.delete(n(i)[_t].key);
    _(u, gt, !0), _(f, k.key, !0);
  }
  function pt() {
    _(u, /* @__PURE__ */ new Set(), !0), _(f, null);
  }
  function wt(k) {
    _(l, k, !0), _(
      c,
      null
      // it no longer corresponds to a row
    ), lt();
  }
  function Ct(k = !1) {
    _(l, null), _(c, null), k && _(o, null), lt.now();
  }
  async function it() {
    _(
      m,
      !0
      // the distinct-content number now says so on its face
    ), Rc(C), await st(), lt.now();
  }
  async function z() {
    if (!n(l)) return;
    _(g, !0);
    const k = n(l).at === "end" ? void 0 : 0, Q = await Ne(() => xt.addRule(
      {
        column: n(l).column,
        op: n(l).op,
        value: n(l).value,
        decision: n(l).decision ?? "exclude",
        note: `screen ${n(F).id} ${n(F).title}`
      },
      k
    ));
    _(g, !1), Q && (_(l, null), _(c, null), await it());
  }
  async function S() {
    const k = n(Fe);
    if (!k.length) {
      pt();
      return;
    }
    _(g, !0);
    for (const Q of k)
      if (!await Ne(() => xt.addRule({
        column: Q.column,
        op: Q.op,
        value: Q.value,
        decision: "exclude",
        note: `screen ${n(F).id} ${n(F).title}`
      }))) break;
    _(g, !1), pt(), _(l, null), _(c, null), await it();
  }
  async function V(k) {
    if (!k || Ds(n(Be), k)) return;
    _(g, !0);
    const Q = await Ne(() => xt.addRule({
      column: "dir_under",
      op: "=",
      value: k,
      decision: "exclude",
      note: `screen ${n(F).id} ${n(F).title}`
    }));
    _(g, !1), Q && await it();
  }
  const ge = (k) => V(Jl(k.p ?? "")), De = (k) => V(k.key);
  async function Oe(k) {
    _(g, !0), await Ne(() => xt.deleteRule(k.id)), _(g, !1), await it();
  }
  async function Re(k, Q) {
    _(g, !0), await Ne(() => xt.moveRule(k.id, Q)), _(g, !1), await it();
  }
  async function J() {
    await Ne(async () => {
      _(D, await xt.facets(), !0);
    });
  }
  async function ue(k, Q) {
    const pe = await Ne(() => xt.override(k.s, Q));
    return pe ? (_(m, !0), lt(), pe.decision) : k.o ?? null;
  }
  async function me(k) {
    if (n(a) !== "grid") return xt.page(n(l), k);
    const Q = n(Le), pe = await Ke(xt.photos({ limit: 500, ...n(Y), ...k || {} }));
    return n(de).length && Q === n(Le) && _(de, Vv(n(de), pe.photos.map(Ur)), !0), pe;
  }
  const Ae = (k) => k.m ?? [{ id: k.id, s: k.s, w: k.w, h: k.h }];
  function ye(k, Q, pe, gt = !1) {
    if (n(a) === "grid") {
      if (n(be) && !n(L)) {
        if (gt && n(fe) !== null) {
          const ct = n(ne)?.itemsBetween(n(fe), pe) ?? [];
          _(de, Io(n(de), ct.map(Ur), !Pe(k)), !0);
        } else
          _(de, jo(n(de), Ur(k)), !0);
        _(fe, pe, !0);
        return;
      }
      _e(k, Q, pe);
      return;
    }
    Ne(() => xt.revealOrigin(k.id));
  }
  function _e(k, Q, pe) {
    _(
      O,
      {
        name: k.k ?? null,
        frames: Ae(k),
        cover: k.id,
        origin: Q && kh(Q),
        prints: Q ? Sh(Q) : /* @__PURE__ */ new Map(),
        at: pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const Pe = (k) => n(de).some((Q) => Q.key === Bs(k));
  function Qe(k, Q) {
    U = {
      from: n(de),
      adding: k === null || !Pe(k)
    }, Q !== null && _(fe, Q, !0);
  }
  function Ze(k) {
    _(de, Io(U.from, k.map(Ur), U.adding), !0);
  }
  function nt() {
    U = null;
  }
  function He() {
    _(de, [], !0), _(fe, null);
  }
  function $e() {
    const k = n(de);
    He(), !(k.length < 2) && Ye("Selection cleared", {
      undo: () => {
        _(be, !0), _(de, k, !0);
      }
    });
  }
  function rt(k, Q) {
    _(be, !0), _(de, jo(n(de), Ur(k)), !0), _(fe, Q, !0);
  }
  const E = /* @__PURE__ */ q(() => n(O) !== null && rs(n(O).at, -1, n(K).count, n(K).exhausted) !== null), N = /* @__PURE__ */ q(() => n(O) !== null && rs(n(O).at, 1, n(K).count, n(K).exhausted) !== null), H = 120;
  let te = !1, we = 0;
  async function Me(k, Q = !1) {
    const pe = performance.now();
    if (!n(O) || te || Q && pe - we < H) return;
    const gt = rs(n(O).at, k, n(K).count, n(K).exhausted);
    if (gt !== null) {
      we = pe, te = !0;
      try {
        const ct = await n(ee)?.walkTo(gt);
        if (!ct || !n(O)) return;
        _e(ct.item, ct.tile, gt);
      } finally {
        te = !1;
      }
    }
  }
  async function Ie() {
    const k = n(O)?.at ?? null;
    _(O, null), await Sa(), k !== null && n(ee)?.focusTile(k);
  }
  function qe(k) {
    Ne(() => xt.revealPhoto(k.id));
  }
  let at = /* @__PURE__ */ re(!1);
  async function At(k) {
    if (n(at)) return !1;
    _(at, !0);
    try {
      return await Ne(async () => (await xt.fixStack(k), !0)) ? (n(
        L
        // hidden, so it waits until it is shown
      ) && n(ne)?.refresh(), await n(ee)?.refresh(), !0) : !1;
    } finally {
      _(at, !1);
    }
  }
  async function la(k, Q) {
    const { frames: pe, cover: gt, taken: ct } = n(O), Bt = k === "cover" ? av(pe, Q) : k === "remove" ? sv(Q) : ov(pe, ct);
    if (!await At(Bt) || (Ye(k === "reset" && pe.length === 1 ? "Put back in its stack" : Dr[k]), !n(O))) return;
    const $t = k === "remove" ? pe.filter((Ft) => Ft.id !== Q.id) : pe, kt = k === "cover" ? Q : $t.find((Ft) => Ft.id === gt) ?? $t[0], _t = await n(ee)?.indexOf(kt.id) ?? -1;
    if (!n(O)) return;
    if (_t < 0) {
      _(O, null);
      return;
    }
    const { item: Vt, tile: xn } = n(ee).tileAt(_t);
    _e(Vt, xn, _t), n(O).still = !0, n(O).taken = k === "remove" ? [...ct, Q.s] : k === "reset" ? [] : ct;
  }
  const Dr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Oa() {
    const [k] = n(de)[0].ids, { photos: Q } = n(ce);
    if (!await At(rv(n(de)))) return;
    He(), Ye(`Stacked ${Ge(Q)} photos`);
    const pe = await n(ne)?.indexOf(k) ?? -1;
    pe >= 0 && n(ne).flash(pe);
  }
  function ot(k, Q, pe, gt, ct) {
    _(se, { item: k, tile: Q, at: pe, x: gt, y: ct }, !0);
  }
  function qt({ item: k, tile: Q, at: pe }) {
    return [
      {
        label: k.m?.length > 1 ? "Open stack" : "Open",
        run: () => _e(k, Q, pe)
      },
      ...n(L) ? [] : [{ label: "Same day", run: () => La(k.id, pe) }],
      { label: "Show in folder", run: () => qe(k) },
      ...n(L) ? [] : [
        {
          label: Pe(k) ? "Deselect" : "Select",
          run: () => rt(k, pe)
        }
      ]
    ];
  }
  const ia = (k) => xt.day({ photo: k, ...n(ie) }).catch(() => null), fr = (k) => location.pathname + (k ? `?day=${k}` : "");
  async function Na(k, Q) {
    const pe = await Ne(() => xt.day({ ...k, ...n(ie) }), Q);
    return pe && !pe.day && Ye("That photo has no date, so it is not in any day"), pe?.day ? pe : null;
  }
  let ca = null;
  async function La(k, Q) {
    const pe = await Na({ photo: k }, () => La(k, Q));
    !pe || n(L) || (_(O, null), ca = Q, history.pushState({ photo: k, entered: !0 }, "", fr(pe.day)), _(L, { ...pe, photo: k }, !0));
  }
  async function Hs(k) {
    const Q = await Na({ day: k }, () => Hs(k));
    !Q || !n(L) || (history.replaceState({ ...history.state, photo: null }, "", fr(Q.day)), _(L, { ...Q, photo: null }, !0));
  }
  function ja() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fr(null)), Us();
  }
  async function Us() {
    _(O, null), _(se, null), n(L) && (_(L, null), await Sa(), ca !== null && n(ne)?.flash(ca), ca = null);
  }
  async function Ia() {
    const k = new URLSearchParams(location.search).get("day"), Q = k ? await Na({ day: k }, Ia) : null;
    if (!Q) {
      Us();
      return;
    }
    _(O, null), _(se, null), _(L, { ...Q, photo: history.state?.photo ?? null }, !0);
  }
  nn(Ia), Rt(() => {
    const k = n(L)?.photo, Q = n(I);
    !k || !Q || Gt(async () => {
      const pe = await Q.indexOf(k);
      pe < 0 || n(L)?.photo !== k || (await Q.walkTo(pe), Q.flash(pe));
    });
  });
  const ti = (k) => Ke(xt.photos({ limit: 500, ...n(xe), ...k || {} }));
  async function ni() {
    const { photos: k } = n(ce);
    try {
      await navigator.clipboard.writeText($v(
        {
          stacking: n(B),
          sort: n(oe),
          filters: n(Z)
        },
        n(de)
      )), Ye(`Copied the ${k === 1 ? "id" : "ids"} of ${Ge(k)} ${k === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ri(k) {
    k.key !== "Escape" || n(a) !== "grid" || n(O) || n(se) || document.querySelector(".popover") || (n(L) ? ja() : n(de).length ? $e() : _(be, !1));
  }
  Rt(() => {
    document.title = n(L) ? `${Ar(n(L).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ys = mp();
  jt("popstate", Yt, Ia), jt("keydown", Yt, ri, !0);
  var Ws = ze(Ys);
  {
    var ai = (k) => {
      {
        let Q = /* @__PURE__ */ q(() => n(B).on && n(de).length > 1 ? Oa : null);
        $f(k, {
          get facets() {
            return n(D);
          },
          get filters() {
            return n(Z);
          },
          get sort() {
            return n(oe);
          },
          get stacking() {
            return n(B);
          },
          get total() {
            return n(K).total;
          },
          get tiles() {
            return n(K).tiles;
          },
          get stacked() {
            return n(K).stacked;
          },
          get loading() {
            return n(K).loading;
          },
          get day() {
            return n(L);
          },
          onday: Hs,
          onleaveday: ja,
          get selecting() {
            return n(be);
          },
          get selectedTally() {
            return n(ce);
          },
          onfilter: Pt,
          onsort: (pe) => _(oe, pe, !0),
          onstack: (pe) => _(B, Po(pe), !0),
          onclear: () => _(Z, {}, !0),
          onselecting: (pe) => {
            _(be, pe, !0), pe || $e();
          },
          oncopy: ni,
          get onstackthese() {
            return n(Q);
          },
          get fixing() {
            return n(at);
          },
          ondeselect: $e,
          ontriage: () => _(a, "triage")
        });
      }
    };
    G(Ws, (k) => {
      n(a) === "grid" && k(ai);
    });
  }
  var Ks = v(Ws, 2);
  {
    var si = (k) => {
      rp(k, {});
    };
    G(Ks, (k) => {
      r && k(si);
    });
  }
  var Fa = v(Ks, 2);
  let Gs;
  var Xs = d(Fa);
  {
    var oi = (k) => {
      var Q = cp(), pe = d(Q), gt = d(pe), ct = v(pe, 2);
      tt(ct, 21, () => Ao, En, (Ft, hn, Hn) => {
        var Un = ap();
        let vr;
        var hr = d(Un), yt = d(hr), Jt = v(hr, 1, !0);
        j(() => {
          vr = Ce(Un, 1, "nav svelte-1n46o8q", null, vr, { on: Hn === n(s) }), A(yt, n(hn).id), A(Jt, n(hn).title);
        }), $("click", Un, () => _(s, Hn, !0)), y(Ft, Un);
      });
      var Bt = v(ct, 2);
      {
        var $t = (Ft) => {
          var hn = ip(), Hn = ze(hn), Un = d(Hn);
          {
            var vr = (Ut) => {
              var Kt = sp(), pr = ze(Kt), zr = /* @__PURE__ */ q(() => Ct.bind(null, !0)), za = v(pr, 2), qa = d(za);
              j(() => A(qa, `inside ${n(o) ?? ""}`)), $("click", pr, function(...Ba) {
                n(zr)?.apply(this, Ba);
              }), y(Ut, Kt);
            }, hr = (Ut) => {
              var Kt = op(), pr = d(Kt);
              j(() => A(pr, n(F).relive)), $("click", Kt, () => st(!0)), y(Ut, Kt);
            };
            G(Un, (Ut) => {
              n(F).drill && n(o) ? Ut(vr) : n(F).relive && Ut(hr, 1);
            });
          }
          var yt = v(Hn, 2);
          {
            var Jt = (Ut) => {
              var Kt = lp();
              y(Ut, Kt);
            };
            G(yt, (Ut) => {
              n(w) && Ut(Jt);
            });
          }
          var Yn = v(yt, 2);
          {
            let Ut = /* @__PURE__ */ q(() => n(p)?.rules ?? []);
            Lh(Yn, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(F);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Ut);
              },
              get picked() {
                return n(c);
              },
              onpick: Mt,
              oncheck: It
            });
          }
          y(Ft, hn);
        };
        G(Bt, (Ft) => {
          n(W) && Ft($t);
        });
      }
      var kt = v(Bt, 2);
      {
        var _t = (Ft) => {
          Xh(Ft, {
            get root() {
              return jr;
            },
            get version() {
              return n(C);
            },
            get excludedDirs() {
              return n(Be);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(g);
            },
            onload: (hn) => Ne(() => xt.tree(hn)),
            onpick: Mt,
            onexclude: De
          });
        };
        G(kt, (Ft) => {
          n(F).tree && Ft(_t);
        });
      }
      var Vt = v(kt, 2);
      {
        let Ft = /* @__PURE__ */ q(() => n(p)?.rules ?? []), hn = /* @__PURE__ */ q(() => n(p)?.unmatched ?? null);
        Xv(Vt, {
          get rules() {
            return n(Ft);
          },
          get unmatched() {
            return n(hn);
          },
          get busy() {
            return n(g);
          },
          ondelete: Oe,
          onmove: Re
        });
      }
      var xn = v(Vt, 2);
      Fv(xn, { oncomplete: J }), $("click", gt, () => _(a, "grid")), y(k, Q);
    };
    G(Xs, (k) => {
      n(a) === "triage" && k(oi);
    });
  }
  var li = v(Xs, 2), Vs = d(li);
  {
    var ii = (k) => {
      var Q = hp(), pe = ze(Q), gt = d(pe), ct = v(pe, 2), Bt = d(ct), $t = v(ct, 2);
      {
        var kt = (yt) => {
          var Jt = up(), Yn = d(Jt);
          j(() => A(Yn, n(F).note)), y(yt, Jt);
        };
        G($t, (yt) => {
          n(F).note && yt(kt);
        });
      }
      var _t = v($t, 2);
      {
        var Vt = (yt) => {
          Mv(yt, {
            get screen() {
              return n(F);
            }
          });
        };
        G(_t, (yt) => {
          n(F).name === "dimensions" && yt(Vt);
        });
      }
      var xn = v(_t, 2);
      ff(xn, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(b);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(m);
        },
        get candidate() {
          return n(l);
        },
        get busy() {
          return n(x);
        },
        onfiles: mt
      });
      var Ft = v(xn, 2);
      {
        var hn = (yt) => {
          var Jt = dp(), Yn = d(Jt), Ut = d(Yn), Kt = v(Yn, 2), pr = d(Kt), zr = v(Kt, 2), za = v(zr, 2), qa = d(za);
          {
            var Ba = (Wn) => {
              var gr = Mn("already excluded — nothing left to write");
              y(Wn, gr);
            }, bi = (Wn) => {
              var gr = Mn();
              j((mi) => A(gr, `one exclude rule each, at the end of the order${mi ?? ""}`), [
                () => n(Fe).length < n(u).size ? ` · ${Ge(n(u).size - n(Fe).length)} already excluded, skipped` : ""
              ]), y(Wn, gr);
            };
            G(qa, (Wn) => {
              n(Fe).length ? Wn(bi, -1) : Wn(Ba);
            });
          }
          j(
            (Wn, gr) => {
              A(Ut, `${Wn ?? ""} ticked`), Kt.disabled = n(g) || !n(Fe).length, A(pr, gr), zr.disabled = n(g);
            },
            [
              () => Ge(n(u).size),
              () => n(g) ? "saving…" : `Exclude ${Ge(n(Fe).length)}`
            ]
          ), $("click", Kt, S), $("click", zr, pt), y(yt, Jt);
        };
        G(Ft, (yt) => {
          n(u).size && yt(hn);
        });
      }
      var Hn = v(Ft, 2);
      Uv(Hn, {
        get candidate() {
          return n(l);
        },
        get screen() {
          return n(F);
        },
        get saving() {
          return n(g);
        },
        onedit: wt,
        onconfirm: z,
        onclear: Ct
      });
      var Un = v(Hn, 2);
      {
        var vr = (yt) => {
          var Jt = fp(), Yn = d(Jt);
          j((Ut, Kt) => A(Yn, `${Ut ?? ""}${Kt ?? ""} loaded${n(R).exhausted ? " · all of them" : ""}${n(R).loading ? " · loading…" : ""} `), [
            () => Ge(n(R).count),
            () => n(R).total ? " of " + Ge(n(R).total) : ""
          ]), y(yt, Jt);
        }, hr = (yt) => {
          var Jt = vp();
          y(yt, Jt);
        };
        G(Un, (yt) => {
          n(ve) ? yt(vr) : n(F).sheet === !1 && yt(hr, 1);
        });
      }
      j(() => {
        A(gt, `${n(F).id ?? ""} · ${n(F).title ?? ""}`), A(Bt, n(F).blurb);
      }), y(k, Q);
    };
    G(Vs, (k) => {
      n(a) === "triage" && k(ii);
    });
  }
  var Js = v(Vs, 2);
  {
    var ci = (k) => {
      var Q = wn(), pe = ze(Q);
      hs(pe, () => n(a), (gt) => {
        {
          let ct = /* @__PURE__ */ q(() => n(a) === "grid" ? null : n(p)?.page_paths ?? null), Bt = /* @__PURE__ */ q(() => n(a) === "triage"), $t = /* @__PURE__ */ q(() => n(a) === "grid" && n(be)), kt = /* @__PURE__ */ q(() => n(a) === "grid" ? n(Ee) : "plain"), _t = /* @__PURE__ */ q(() => !n(L)), Vt = /* @__PURE__ */ q(() => n(a) === "grid" ? ot : null);
          Pn(
            Wo(gt, {
              get key() {
                return n(Le);
              },
              fetchPage: me,
              get total() {
                return n(ct);
              },
              get triage() {
                return n(Bt);
              },
              get excludedDirs() {
                return n(Be);
              },
              get selecting() {
                return n($t);
              },
              get selectedKeys() {
                return n(he);
              },
              get look() {
                return n(kt);
              },
              get active() {
                return n(_t);
              },
              get onMenu() {
                return n(Vt);
              },
              onActivate: ye,
              onOverride: ue,
              onExcludeFolder: ge,
              onSweepStart: Qe,
              onSweepMove: Ze,
              onSweepEnd: nt,
              onState: (xn) => _(R, { ...n(R), ...et(xn) }, !0)
            }),
            (xn) => _(ne, xn, !0),
            () => n(ne)
          );
        }
      }), y(k, Q);
    };
    G(Js, (k) => {
      (n(ve) || n(a) === "grid") && k(ci);
    });
  }
  var Qs = v(Js, 2);
  {
    var ui = (k) => {
      var Q = bp(), pe = d(Q);
      {
        var gt = (kt) => {
          var _t = pp(), Vt = v(ze(_t), 2);
          $("click", Vt, ja), y(kt, _t);
        }, ct = (kt) => {
          var _t = gp(), Vt = v(ze(_t), 2);
          $("click", Vt, () => _(Z, {}, !0)), y(kt, _t);
        }, Bt = /* @__PURE__ */ q(() => Object.values(n(Z)).some((kt) => kt.length)), $t = (kt) => {
          var _t = _p(), Vt = v(ze(_t), 2);
          $("click", Vt, () => location.assign("/add")), y(kt, _t);
        };
        G(pe, (kt) => {
          n(L) ? kt(gt) : n(Bt) ? kt(ct, 1) : kt($t, -1);
        });
      }
      y(k, Q);
    };
    G(Qs, (k) => {
      n(a) === "grid" && n(K).total === 0 && !n(K).loading && k(ui);
    });
  }
  var di = v(Qs, 2);
  {
    var fi = (k) => {
      {
        let Q = /* @__PURE__ */ q(() => JSON.stringify(n(xe)));
        Pn(
          Wo(k, {
            get key() {
              return n(Q);
            },
            fetchPage: ti,
            get look() {
              return n(Ee);
            },
            onMenu: ot,
            onActivate: ye,
            onState: (pe) => _(X, { ...n(X), ...et(pe) }, !0)
          }),
          (pe) => _(I, pe, !0),
          () => n(I)
        );
      }
    };
    G(di, (k) => {
      n(L) && k(fi);
    });
  }
  var Zs = v(Fa, 2);
  {
    var vi = (k) => {
      {
        let Q = /* @__PURE__ */ q(() => n(L) ? null : (pe) => La(pe, n(O).at));
        yv(k, {
          get frames() {
            return n(O).frames;
          },
          get cover() {
            return n(O).cover;
          },
          get origin() {
            return n(O).origin;
          },
          get prints() {
            return n(O).prints;
          },
          get name() {
            return n(O).name;
          },
          get still() {
            return n(O).still;
          },
          get fixing() {
            return n(at);
          },
          onfix: la,
          caption: ia,
          get onsameday() {
            return n(Q);
          },
          get back() {
            return n(E);
          },
          get forward() {
            return n(N);
          },
          onstep: Me,
          onreveal: qe,
          onclose: Ie
        });
      }
    };
    G(Zs, (k) => {
      n(O) && k(vi);
    });
  }
  var $s = v(Zs, 2);
  {
    var hi = (k) => {
      {
        let Q = /* @__PURE__ */ q(() => qt(n(se)));
        zl(k, {
          get x() {
            return n(se).x;
          },
          get y() {
            return n(se).y;
          },
          get items() {
            return n(Q);
          },
          onclose: () => _(se, null)
        });
      }
    };
    G($s, (k) => {
      n(se) && k(hi);
    });
  }
  var Da = v($s, 2);
  let eo;
  var to = d(Da);
  {
    var pi = (k) => {
      {
        let Q = /* @__PURE__ */ q(() => n(T)?.text), pe = /* @__PURE__ */ q(() => n(T)?.retries.size ? { label: "Try again", run: je } : null);
        Ko(k, {
          error: !0,
          get text() {
            return n(Q);
          },
          get action() {
            return n(pe);
          },
          onclose: () => _(T, null)
        });
      }
    };
    G(to, (k) => {
      n(T) && k(pi);
    });
  }
  var gi = v(to, 2);
  {
    var _i = (k) => {
      var Q = wn(), pe = ze(Q);
      hs(pe, () => n(P), (gt) => {
        {
          let ct = /* @__PURE__ */ q(() => n(P)?.text), Bt = /* @__PURE__ */ q(() => n(P)?.undo ? { label: "Undo", run: n(P).undo } : null);
          Ko(gt, {
            get text() {
              return n(ct);
            },
            get action() {
              return n(Bt);
            },
            onclose: () => _(P, null)
          });
        }
      }), y(k, Q);
    };
    G(gi, (k) => {
      n(P) && k(_i);
    });
  }
  j(() => {
    Gs = Ce(Fa, 1, "shell", null, Gs, { bare: n(a) === "grid" }), eo = Ce(Da, 1, "status", null, eo, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(O) || n(be) && !n(L))
    });
  }), $("pointerdown", Da, (k) => k.stopPropagation()), y(e, Ys), ft();
}
bt(["click", "pointerdown"]);
nd();
Fs();
Xc(location.pathname === "/add" ? tf : wp, { target: document.getElementById("app") });
