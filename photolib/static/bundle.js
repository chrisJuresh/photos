var Os = Array.isArray, Mi = Array.prototype.indexOf, Pa = Array.prototype.includes, Fa = Array.from, Ai = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, Ri = Object.getOwnPropertyDescriptors, Pi = Object.prototype, Ci = Array.prototype, al = Object.getPrototypeOf, uo = Object.isExtensible;
function Oi(t) {
  return typeof t == "function";
}
const Sn = () => {
};
function Ni(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function sl() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function Li(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function _r(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const Wt = 2, Br = 4, qa = 8, ol = 1 << 24, gn = 16, bn = 32, Wn = 64, fs = 128, _n = 512, Dt = 1024, Ft = 2048, Rn = 4096, tn = 8192, cn = 16384, Er = 32768, vs = 1 << 25, sr = 65536, Ca = 1 << 17, ji = 1 << 18, Xr = 1 << 19, Ii = 1 << 20, jn = 1 << 25, xr = 65536, Oa = 1 << 21, Dr = 1 << 22, ar = 1 << 23, br = Symbol("$state"), zi = Symbol("legacy props"), Di = Symbol(""), ll = Symbol("attributes"), hs = Symbol("class"), ps = Symbol("style"), gs = Symbol("text"), Ea = Symbol("form reset"), ha = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Fi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function qi(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Bi() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Hi(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ui(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ki() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Yi(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Wi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Gi(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Xi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Vi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ji() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Zi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Qi = 1, $i = 2, il = 4, ec = 8, tc = 16, nc = 1, rc = 4, ac = 8, sc = 16, oc = 1, lc = 2, ic = 4, cl = 1, cc = 2, zt = Symbol("uninitialized"), uc = "http://www.w3.org/1999/xhtml";
function dc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function fc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function vc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ul(t) {
  return t === this.v;
}
function hc(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function dl(t) {
  return !hc(t, this.v);
}
let Qt = null;
function Hr(t) {
  Qt = t;
}
function dt(t, e = !1, r) {
  Qt = {
    p: Qt,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Ze
    ),
    l: null
  };
}
function ft(t) {
  var e = (
    /** @type {ComponentContext} */
    Qt
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      Rl(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, Qt = e.p, t ?? /** @type {T} */
  {};
}
function fl() {
  return !0;
}
let pr = [];
function vl() {
  var t = pr;
  pr = [], Ni(t);
}
function En(t) {
  if (pr.length === 0 && !ia) {
    var e = pr;
    queueMicrotask(() => {
      e === pr && vl();
    });
  }
  pr.push(t);
}
function pc() {
  for (; pr.length > 0; )
    vl();
}
function hl(t) {
  var e = Ze;
  if (e === null)
    return nt.f |= ar, t;
  if ((e.f & Er) === 0 && (e.f & Br) === 0)
    throw t;
  rr(t, e);
}
function rr(t, e) {
  if (!(e !== null && (e.f & cn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & fs) !== 0) {
        if ((e.f & Er) === 0)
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
const gc = -7169;
function Pt(t, e) {
  t.f = t.f & gc | e;
}
function Ns(t) {
  (t.f & _n) !== 0 || t.deps === null ? Pt(t, Dt) : Pt(t, Rn);
}
function pl(t) {
  if (t !== null)
    for (const e of t)
      (e.f & Wt) === 0 || (e.f & xr) === 0 || (e.f ^= xr, pl(
        /** @type {Derived} */
        e.deps
      ));
}
function gl(t, e, r) {
  (t.f & Ft) !== 0 ? e.add(t) : (t.f & Rn) !== 0 && r.add(t), pl(t.deps), Pt(t, Dt);
}
let wa = !1;
function _c(t) {
  var e = wa;
  try {
    return wa = !1, [t(), wa];
  } finally {
    wa = e;
  }
}
function bc(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, En(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let fo = !1;
function mc() {
  fo || (fo = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[Ea]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function wc(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  ga(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function Fn(t) {
  var e = nt, r = Ze;
  mn(null), Dn(null);
  try {
    return t();
  } finally {
    mn(e), Dn(r);
  }
}
function yc(t, e, r, a = r) {
  t.addEventListener(e, () => Fn(r));
  const s = (
    /** @type {any} */
    t[Ea]
  );
  s ? t[Ea] = () => {
    s(), a(!0);
  } : t[Ea] = () => a(!0), mc();
}
function xc(t) {
  let e = 0, r = kr(0), a;
  return () => {
    Ds() && (n(r), Ba(() => (e === 0 && (a = en(() => t(() => ca(r)))), e += 1, () => {
      En(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, ca(r));
      });
    })));
  };
}
var kc = sr | Xr;
function Sc(t, e, r, a) {
  new Ec(t, e, r, a);
}
class Ec {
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
  #b = xc(() => (this.#d = kr(this.#p), () => {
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
        Ze
      );
      l.b = this, l.f |= fs, a(o);
    }, this.parent = /** @type {Effect} */
    Ze.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = _a(() => {
      this.#v();
    }, kc);
  }
  #_() {
    try {
      this.#o = hn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(e);
    En(s), r && (this.#i = hn(() => {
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
  #m(e) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        vc();
        return;
      }
      r = !0, a && Zi(), this.#i !== null && wr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        rr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#n = hn(() => e(this.#e)), En(() => {
      var r = this.#s = document.createDocumentFragment(), a = Yn();
      r.append(a), this.#o = this.#h(() => hn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, wr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Je
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = hn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        qs(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = hn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Je
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(e) {
    this.is_pending = !1, e.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(e) {
    gl(e, this.#f, this.#g);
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
  #h(e) {
    var r = Ze, a = nt, s = Qt;
    Dn(this.#a), mn(this.#a), Hr(this.#a.ctx);
    try {
      return or.ensure(), e();
    } catch (o) {
      return hl(o), null;
    } finally {
      Dn(r), mn(a), Hr(s);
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
    this.#c += e, this.#c === 0 && (this.#w(r), this.#n && wr(this.#n, () => {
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
  update_pending_count(e, r) {
    this.#k(e, r), this.#p += e, !(!this.#d || this.#u) && (this.#u = !0, En(() => {
      this.#u = !1, this.#d && Ur(this.#d, this.#p);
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
    Je?.is_fork ? (this.#o && Je.skip_effect(this.#o), this.#n && Je.skip_effect(this.#n), this.#i && Je.skip_effect(this.#i), Je.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (sn(this.#o), this.#o = null), this.#n && (sn(this.#n), this.#n = null), this.#i && (sn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#m(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return hn(() => {
            var i = (
              /** @type {Effect} */
              Ze
            );
            i.b = this, i.f |= fs, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return rr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    En(() => {
      var s;
      try {
        s = this.transform_error(e);
      } catch (o) {
        rr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => rr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Tc(t, e, r, a) {
  const s = da;
  var o = t.filter((_) => !_.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ze
  ), c = Mc(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((_) => _.promise)) : null;
  function f(_) {
    if ((i.f & cn) === 0) {
      c();
      try {
        a([...l, ..._]);
      } catch (b) {
        rr(b, i);
      }
      Na();
    }
  }
  var h = _l();
  if (r.length === 0) {
    u.then(() => f([])).finally(h);
    return;
  }
  function g() {
    Promise.all(r.map((_) => /* @__PURE__ */ Ac(_))).then(f).catch((_) => rr(_, i)).finally(h);
  }
  u ? u.then(() => {
    c(), g(), Na();
  }) : g();
}
function Mc() {
  var t = (
    /** @type {Effect} */
    Ze
  ), e = nt, r = Qt, a = (
    /** @type {Batch} */
    Je
  );
  return function(o = !0) {
    Dn(t), mn(e), Hr(r), o && (t.f & cn) === 0 && (a?.activate(), a?.apply());
  };
}
function Na(t = !0) {
  Dn(null), mn(null), Hr(null), t && Je?.deactivate();
}
function _l() {
  var t = (
    /** @type {Effect} */
    Ze
  ), e = t.b, r = (
    /** @type {Batch} */
    Je
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function da(t) {
  var e = Wt | Ft;
  return Ze !== null && (Ze.f |= Xr), {
    ctx: Qt,
    deps: null,
    effects: null,
    equals: ul,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      zt
    ),
    wv: 0,
    parent: Ze,
    ac: null
  };
}
const ra = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ac(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    Ze
  );
  a === null && Bi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = kr(
    /** @type {V} */
    zt
  ), l = !nt, i = /* @__PURE__ */ new Set();
  return Kc(() => {
    var c = (
      /** @type {Effect} */
      Ze
    ), u = sl();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (_) => {
        _ !== ha && u.reject(_);
      }).finally(Na);
    } catch (_) {
      u.reject(_), Na();
    }
    var f = (
      /** @type {Batch} */
      Je
    );
    if (l) {
      if ((c.f & Er) !== 0)
        var h = _l();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(c)?.reject(ra);
      else
        for (const _ of i.values())
          _.reject(ra);
      i.add(u), f.async_deriveds.set(c, u);
    }
    const g = (_, b = void 0) => {
      h?.(), i.delete(u), b !== ra && (f.activate(), b ? (o.f |= ar, Ur(o, b)) : ((o.f & ar) !== 0 && (o.f ^= ar), Ur(o, _)), f.deactivate());
    };
    u.promise.then(g, (_) => g(null, _ || "unknown"));
  }), ga(() => {
    for (const c of i)
      c.reject(ra);
  }), new Promise((c) => {
    function u(f) {
      function h() {
        f === s ? c(o) : u(s);
      }
      f.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function q(t) {
  const e = /* @__PURE__ */ da(t);
  return Ll(e), e;
}
// @__NO_SIDE_EFFECTS__
function Ls(t) {
  const e = /* @__PURE__ */ da(t);
  return e.equals = dl, e;
}
function Rc(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      sn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function js(t) {
  var e, r = Ze, a = t.parent;
  if (!Gn && a !== null && t.v !== zt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (cn | tn)) !== 0)
    return dc(), t.v;
  Dn(a);
  try {
    t.f &= ~xr, Rc(t), e = Dl(t);
  } finally {
    Dn(r);
  }
  return e;
}
function bl(t) {
  var e = js(t);
  if (!t.equals(e) && (t.wv = Il(), (!Je?.is_fork || t.deps === null) && (Je !== null ? (Je.capture(t, e, !0), _s?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Pt(t, Dt);
    return;
  }
  Gn || (Tn !== null ? (Ds() || Je?.is_fork) && Tn.set(t, e) : Ns(t));
}
function Pc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && Fn(() => {
        e.ac.abort(ha), e.ac = null;
      }), e.fn !== null && (e.teardown = Sn), fa(e, 0), Fs(e));
}
function ml(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Kr(e);
}
let Xa = null, Cr = null, Je = null, _s = null, Tn = null, bs = null, ia = !1, Va = !1, Lr = null, Ta = null;
var vo = 0;
let Cc = 1;
class or {
  id = Cc++;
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
    Cr === null ? Xa = Cr = this : (Cr.#t = this, this.#r = Cr), Cr = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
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
    this.#f.has(e) || this.#f.set(e, { d: [], m: [] }), this.#g.delete(e);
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
        Pt(s, Ft), r(s);
      for (s of a.m)
        Pt(s, Rn), r(s);
    }
    this.#g.add(e);
  }
  #_() {
    this.#e = !0, vo++ > 1e3 && (this.#h(), Nc());
    for (const c of this.#c)
      this.#u.delete(c), Pt(c, Ft), this.schedule(c);
    for (const c of this.#u)
      Pt(c, Rn), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = Lr = [], a = [], s = Ta = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw xl(c), this.#b() || this.discard(), u;
      }
    if (Je = null, s.length > 0) {
      var o = or.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Lr = null, Ta = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        yl(c, u);
      s.length > 0 && /** @type {unknown} */
      Je.#_();
      return;
    }
    const l = this.#m();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), _s = this, ho(a), ho(r), _s = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Je
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(e, r, a) {
    e.f ^= Dt;
    for (var s = e.first; s !== null; ) {
      var o = s.f, l = (o & (bn | Wn)) !== 0, i = l && (o & Dt) !== 0, c = i || (o & tn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Dt : (o & Br) !== 0 ? r.push(s) : ba(s) && ((o & gn) !== 0 && this.#u.add(s), Kr(s));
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
    for (var e = this.#r; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
            return e;
      }
      e = e.#r;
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
      if (s !== null && !((a.f & Wt) !== 0 && (a.f & (Ft | Rn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Wt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Dr | gn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Pt(l, Ft), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => e.discard()), e.#h(), Je = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(e) {
    for (var r = 0; r < e.length; r += 1)
      gl(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== zt && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & ar) === 0 && (this.current.set(e, [r, a]), Tn?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    Je = this;
  }
  deactivate() {
    Je = null, Tn = null;
  }
  flush() {
    try {
      Va = !0, Je = this, this.#_();
    } finally {
      vo = 0, bs = null, Lr = null, Ta = null, Va = !1, Je = null, Tn = null, mr.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(ra);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#p.push(e);
  }
  #w() {
    for (let h = Xa; h !== null; h = h.#t) {
      var e = h.id < this.id, r = [];
      for (const [g, [_, b]] of this.current) {
        if (h.current.has(g)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(g)[0]
          );
          if (e && _ !== a)
            h.current.set(g, [_, b]);
          else
            continue;
        }
        r.push(g);
      }
      if (e)
        for (const [g, _] of this.async_deriveds) {
          const b = h.async_deriveds.get(g);
          b && _.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...h.current.keys()].filter(
        (g) => !/** @type {[any, boolean]} */
        h.current.get(g)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((g) => !this.current.has(g));
        if (o.length === 0)
          e && h.discard();
        else if (r.length > 0) {
          if (e)
            for (const g of this.#g)
              h.unskip_effect(g, (_) => {
                (_.f & (gn | Dr)) !== 0 ? h.schedule(_) : h.#v([_]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            wl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([g, _]) => {
            const b = this.current.get(g);
            return b ? b[0] !== _[0] || b[1] !== _[1] : !0;
          }).map(([g]) => g);
          if (u.length > 0)
            for (const g of this.#p)
              (g.f & (cn | tn | Ca)) === 0 && Is(g, u, i) && ((g.f & (Dr | gn)) !== 0 ? (Pt(g, Ft), h.schedule(g)) : h.#c.add(g));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var f of h.#s)
              h.#y(f, [], []);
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
  increment(e, r) {
    if (this.#o += 1, e) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, En(() => {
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
    return (this.#i ??= sl()).promise;
  }
  static ensure() {
    if (Je === null) {
      const e = Je = new or();
      !Va && !ia && En(() => {
        e.#e || e.flush();
      });
    }
    return Je;
  }
  apply() {
    {
      Tn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(e) {
    if (bs = e, e.b?.is_pending && (e.f & (Br | qa | ol)) !== 0 && (e.f & Er) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Lr !== null && r === Ze && (nt === null || (nt.f & Wt) === 0))
        return;
      if ((a & (Wn | bn)) !== 0) {
        if ((a & Dt) === 0)
          return;
        r.f ^= Dt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var e = this.#r, r = this.#t;
      e === null ? Xa = r : e.#t = r, r === null ? Cr = e : r.#r = e, this.linked = !1;
    }
  }
}
function Oc(t) {
  var e = ia;
  ia = !0;
  try {
    for (var r; ; ) {
      if (pc(), Je === null)
        return (
          /** @type {T} */
          r
        );
      Je.flush();
    }
  } finally {
    ia = e;
  }
}
function Nc() {
  try {
    Wi();
  } catch (t) {
    rr(t, bs);
  }
}
let Bn = null;
function ho(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (cn | tn)) === 0 && ba(a) && (Bn = /* @__PURE__ */ new Set(), Kr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Cl(a), Bn?.size > 0)) {
        mr.clear();
        for (const s of Bn) {
          if ((s.f & (cn | tn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Bn.has(l) && (Bn.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (cn | tn)) === 0 && Kr(c);
          }
        }
        Bn.clear();
      }
    }
    Bn = null;
  }
}
function wl(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Wt) !== 0 ? wl(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (Dr | gn)) !== 0 && (o & Ft) === 0 && Is(s, e, a) && (Pt(s, Ft), zs(
        /** @type {Effect} */
        s
      ));
    }
}
function Is(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Pa.call(e, s))
        return !0;
      if ((s.f & Wt) !== 0 && Is(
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
function zs(t) {
  Je.schedule(t);
}
function yl(t, e) {
  if (!((t.f & bn) !== 0 && (t.f & Dt) !== 0)) {
    (t.f & Ft) !== 0 ? e.d.push(t) : (t.f & Rn) !== 0 && e.m.push(t), Pt(t, Dt);
    for (var r = t.first; r !== null; )
      yl(r, e), r = r.next;
  }
}
function xl(t) {
  Pt(t, Dt);
  for (var e = t.first; e !== null; )
    xl(e), e = e.next;
}
let La = /* @__PURE__ */ new Set();
const mr = /* @__PURE__ */ new Map();
let kl = !1;
function kr(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: ul,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(t, e) {
  const r = kr(t);
  return Ll(r), r;
}
// @__NO_SIDE_EFFECTS__
function Lc(t, e = !1, r = !0) {
  const a = kr(t);
  return e || (a.equals = dl), a;
}
function m(t, e, r = !1) {
  nt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Mn || (nt.f & Ca) !== 0) && fl() && (nt.f & (Wt | gn | Dr | Ca)) !== 0 && (zn === null || !zn.has(t)) && Ji();
  let a = r ? vt(e) : e;
  return Ur(t, a, Ta);
}
function Ur(t, e, r = null) {
  if (!t.equals(e)) {
    mr.set(t, Gn ? e : t.v);
    var a = or.ensure();
    if (a.capture(t, e), (t.f & Wt) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Ft) !== 0 && js(s), Tn === null && Ns(s);
    }
    t.wv = Il(), Sl(t, Ft, r), Ze !== null && (Ze.f & Dt) !== 0 && (Ze.f & (bn | Wn)) === 0 && (fn === null ? Gc([t]) : fn.push(t)), !a.is_fork && La.size > 0 && !kl && jc();
  }
  return e;
}
function jc() {
  kl = !1;
  for (const t of La) {
    (t.f & Dt) !== 0 && Pt(t, Rn);
    let e;
    try {
      e = ba(t);
    } catch {
      e = !0;
    }
    e && Kr(t);
  }
  La.clear();
}
function Ic(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return m(t, r), a;
}
function ca(t) {
  m(t, t.v + 1);
}
function Sl(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Ft) === 0;
      if (c && Pt(l, e), (i & Ca) !== 0)
        La.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wt) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Tn?.delete(u), (i & xr) === 0 && (i & _n && (Ze === null || (Ze.f & Oa) === 0) && (l.f |= xr), Sl(u, Rn, r));
      } else if (c) {
        var f = (
          /** @type {Effect} */
          l
        );
        (i & gn) !== 0 && Bn !== null && Bn.add(f), r !== null ? r.push(f) : zs(f);
      }
    }
}
function vt(t) {
  if (typeof t != "object" || t === null || br in t)
    return t;
  const e = al(t);
  if (e !== Pi && e !== Ci)
    return t;
  var r = /* @__PURE__ */ new Map(), a = Os(t), s = /* @__PURE__ */ $(0), o = yr, l = (i) => {
    if (yr === o)
      return i();
    var c = nt, u = yr;
    mn(null), _o(o);
    var f = i();
    return mn(c), _o(u), f;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Xi();
        var f = r.get(c);
        return f === void 0 ? l(() => {
          var h = /* @__PURE__ */ $(u.value);
          return r.set(c, h), h;
        }) : m(f, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const f = l(() => /* @__PURE__ */ $(zt));
            r.set(c, f), ca(s);
          }
        } else
          m(u, zt), ca(s);
        return !0;
      },
      get(i, c, u) {
        if (c === br)
          return t;
        var f = r.get(c), h = c in i;
        if (f === void 0 && (!h || zr(i, c)?.writable) && (f = l(() => {
          var _ = vt(h ? i[c] : zt), b = /* @__PURE__ */ $(_);
          return b;
        }), r.set(c, f)), f !== void 0) {
          var g = n(f);
          return g === zt ? void 0 : g;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var f = r.get(c);
          f && (u.value = n(f));
        } else if (u === void 0) {
          var h = r.get(c), g = h?.v;
          if (h !== void 0 && g !== zt)
            return {
              enumerable: !0,
              configurable: !0,
              value: g,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === br)
          return !0;
        var u = r.get(c), f = u !== void 0 && u.v !== zt || Reflect.has(i, c);
        if (u !== void 0 || Ze !== null && (!f || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var g = f ? vt(i[c]) : zt, _ = /* @__PURE__ */ $(g);
            return _;
          }), r.set(c, u));
          var h = n(u);
          if (h === zt)
            return !1;
        }
        return f;
      },
      set(i, c, u, f) {
        var h = r.get(c), g = c in i;
        if (a && c === "length")
          for (var _ = u; _ < /** @type {Source<number>} */
          h.v; _ += 1) {
            var b = r.get(_ + "");
            b !== void 0 ? m(b, zt) : _ in i && (b = l(() => /* @__PURE__ */ $(zt)), r.set(_ + "", b));
          }
        if (h === void 0)
          (!g || zr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ $(void 0)), m(h, vt(u)), r.set(c, h));
        else {
          g = h.v !== zt;
          var x = l(() => vt(u));
          m(h, x);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(f, u), !g) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), R = Number(c);
            Number.isInteger(R) && R >= w.v && m(w, R + 1);
          }
          ca(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var g = r.get(h);
          return g === void 0 || g.v !== zt;
        });
        for (var [u, f] of r)
          f.v !== zt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Vi();
      }
    }
  );
}
function po(t) {
  try {
    if (t !== null && typeof t == "object" && br in t)
      return t[br];
  } catch {
  }
  return t;
}
function zc(t, e) {
  return Object.is(po(t), po(e));
}
var Jt, El, Tl, Ml;
function Dc() {
  if (Jt === void 0) {
    Jt = window, El = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Tl = zr(e, "firstChild").get, Ml = zr(e, "nextSibling").get, uo(t) && (t[hs] = void 0, t[ll] = null, t[ps] = void 0, t.__e = void 0), uo(r) && (r[gs] = void 0);
  }
}
function Yn(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function Hn(t) {
  return (
    /** @type {TemplateNode | null} */
    Tl.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function pa(t) {
  return (
    /** @type {TemplateNode | null} */
    Ml.call(t)
  );
}
function d(t, e) {
  return /* @__PURE__ */ Hn(t);
}
function Fe(t, e = !1) {
  {
    var r = /* @__PURE__ */ Hn(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ pa(r) : r;
  }
}
function v(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ pa(a);
  return a;
}
function Fc(t) {
  t.textContent = "";
}
function Al() {
  return !1;
}
function qc(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function Bc(t) {
  Ze === null && (nt === null && Yi(), Ki()), Gn && Ui();
}
function Hc(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function Xn(t, e) {
  var r = Ze;
  r !== null && (r.f & tn) !== 0 && (t |= tn);
  var a = {
    ctx: Qt,
    deps: null,
    nodes: null,
    f: t | Ft | _n,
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
  Je?.register_created_effect(a);
  var s = a;
  if ((t & Br) !== 0)
    Lr !== null ? Lr.push(a) : or.ensure().schedule(a);
  else if (e !== null) {
    try {
      Kr(a);
    } catch (l) {
      throw sn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Xr) === 0 && (s = s.first, (t & gn) !== 0 && (t & sr) !== 0 && s !== null && (s.f |= sr));
  }
  if (s !== null && (s.parent = r, r !== null && Hc(s, r), nt !== null && (nt.f & Wt) !== 0 && (t & Wn) === 0)) {
    var o = (
      /** @type {Derived} */
      nt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Ds() {
  return nt !== null && !Mn;
}
function ga(t) {
  const e = Xn(qa, null);
  return Pt(e, Dt), e.teardown = t, e;
}
function wt(t) {
  Bc();
  var e = (
    /** @type {Effect} */
    Ze.f
  ), r = !nt && (e & bn) !== 0 && Qt !== null && !Qt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Qt
    );
    (a.e ??= []).push(t);
  } else
    return Rl(t);
}
function Rl(t) {
  return Xn(Br | Ii, t);
}
function Uc(t) {
  or.ensure();
  const e = Xn(Wn | Xr, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? wr(e, () => {
      sn(e), a(void 0);
    }) : (sn(e), a(void 0));
  });
}
function Vr(t) {
  return Xn(Br, t);
}
function Kc(t) {
  return Xn(Dr | Xr, t);
}
function Ba(t, e = 0) {
  return Xn(qa | e, t);
}
function D(t, e = [], r = [], a = []) {
  Tc(a, e, r, (s) => {
    Xn(qa, () => {
      t(...s.map(n));
    });
  });
}
function _a(t, e = 0) {
  var r = Xn(gn | e, t);
  return r;
}
function hn(t) {
  return Xn(bn | Xr, t);
}
function Pl(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = Gn, a = nt;
    go(!0), mn(null);
    try {
      e.call(null);
    } finally {
      go(r), mn(a);
    }
  }
}
function Fs(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Fn(() => {
      s.abort(ha);
    });
    var a = r.next;
    (r.f & Wn) !== 0 ? r.parent = null : sn(r, e), r = a;
  }
}
function Yc(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & bn) === 0 && sn(e), e = r;
  }
}
function sn(t, e = !0) {
  var r = !1;
  (e || (t.f & ji) !== 0) && t.nodes !== null && t.nodes.end !== null && (Wc(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= vs, Fs(t, e && !r), fa(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Pl(t), t.f ^= vs, t.f |= cn;
  var s = t.parent;
  s !== null && s.first !== null && Cl(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Wc(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ pa(t);
    t.remove(), t = r;
  }
}
function Cl(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function wr(t, e, r = !0) {
  var a = [];
  Ol(t, a, !0);
  var s = () => {
    r && sn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Ol(t, e, r) {
  if ((t.f & tn) === 0) {
    t.f ^= tn;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Wn) === 0) {
        var l = (s.f & sr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & bn) !== 0 && (t.f & gn) !== 0;
        Ol(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function ja(t) {
  Nl(t, !0);
}
function Nl(t, e) {
  if ((t.f & tn) !== 0) {
    t.f ^= tn, (t.f & Dt) === 0 && (Pt(t, Ft), or.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & sr) !== 0 || (r.f & bn) !== 0;
      Nl(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function qs(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ pa(r);
      e.append(r), r = s;
    }
}
let Ma = !1, Gn = !1;
function go(t) {
  Gn = t;
}
let nt = null, Mn = !1;
function mn(t) {
  nt = t;
}
let Ze = null;
function Dn(t) {
  Ze = t;
}
let zn = null;
function Ll(t) {
  nt !== null && (zn ??= /* @__PURE__ */ new Set()).add(t);
}
let an = null, ln = 0, fn = null;
function Gc(t) {
  fn = t;
}
let jl = 1, gr = 0, yr = gr;
function _o(t) {
  yr = t;
}
function Il() {
  return ++jl;
}
function ba(t) {
  var e = t.f;
  if ((e & Ft) !== 0)
    return !0;
  if (e & Wt && (t.f &= ~xr), (e & Rn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ba(
        /** @type {Derived} */
        o
      ) && bl(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & _n) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Tn === null && Pt(t, Dt);
  }
  return !1;
}
function zl(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(zn !== null && zn.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Wt) !== 0 ? zl(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Pt(o, Ft) : (o.f & Dt) !== 0 && Pt(o, Rn), zs(
        /** @type {Effect} */
        o
      ));
    }
}
function Dl(t) {
  var e = an, r = ln, a = fn, s = nt, o = zn, l = Qt, i = Mn, c = yr, u = t.f;
  an = /** @type {null | Value[]} */
  null, ln = 0, fn = null, nt = (u & (bn | Wn)) === 0 ? t : null, zn = null, Hr(t.ctx), Mn = !1, yr = ++gr, t.ac !== null && (Fn(() => {
    t.ac.abort(ha);
  }), t.ac = null);
  try {
    t.f |= Oa;
    var f = (
      /** @type {Function} */
      t.fn
    ), h = f();
    t.f |= Er;
    var g = t.deps, _ = Je?.is_fork;
    if (an !== null) {
      var b;
      if (_ || fa(t, ln), g !== null && ln > 0)
        for (g.length = ln + an.length, b = 0; b < an.length; b++)
          g[ln + b] = an[b];
      else
        t.deps = g = an;
      if (Ds() && (t.f & _n) !== 0)
        for (b = ln; b < g.length; b++)
          (g[b].reactions ??= []).push(t);
    } else !_ && g !== null && ln < g.length && (fa(t, ln), g.length = ln);
    if (fl() && fn !== null && !Mn && g !== null && (t.f & (Wt | Rn | Ft)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      fn.length; b++)
        zl(
          fn[b],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (gr++, s.deps !== null)
        for (let x = 0; x < r; x += 1)
          s.deps[x].rv = gr;
      if (e !== null)
        for (const x of e)
          x.rv = gr;
      fn !== null && (a === null ? a = fn : a.push(.../** @type {Source[]} */
      fn));
    }
    return (t.f & ar) !== 0 && (t.f ^= ar), h;
  } catch (x) {
    return hl(x);
  } finally {
    t.f ^= Oa, an = e, ln = r, fn = a, nt = s, zn = o, Hr(l), Mn = i, yr = c;
  }
}
function Xc(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = Mi.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & Wt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (an === null || !Pa.call(an, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & _n) !== 0 && (o.f ^= _n, o.f &= ~xr), o.v !== zt && Ns(o), o.ac !== null && Fn(() => {
      o.ac.abort(ha), o.ac = null, Pt(o, Ft);
    }), Pc(o), fa(o, 0);
  }
}
function fa(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      Xc(t, r[a]);
}
function Kr(t) {
  var e = t.f;
  if ((e & cn) === 0) {
    Pt(t, Dt);
    var r = Ze, a = Ma;
    Ze = t, Ma = (e & (bn | Wn)) === 0;
    try {
      (e & (gn | ol)) !== 0 ? Yc(t) : Fs(t), Pl(t);
      var s = Dl(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = jl;
      var o;
    } finally {
      Ma = a, Ze = r;
    }
  }
}
async function lr() {
  await Promise.resolve(), Oc();
}
function n(t) {
  var e = t.f, r = (e & Wt) !== 0;
  if (nt !== null && !Mn) {
    var a = Ze !== null && (Ze.f & cn) !== 0;
    if (!a && (zn === null || !zn.has(t))) {
      var s = nt.deps;
      if ((nt.f & Oa) !== 0)
        t.rv < gr && (t.rv = gr, an === null && s !== null && s[ln] === t ? ln++ : an === null ? an = [t] : an.push(t));
      else {
        nt.deps ??= [], Pa.call(nt.deps, t) || nt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [nt] : Pa.call(o, nt) || o.push(nt);
      }
    }
  }
  if (Gn && mr.has(t))
    return mr.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Gn) {
      var i = l.v;
      return ((l.f & Dt) === 0 && l.reactions !== null || ql(l)) && (i = js(l)), mr.set(l, i), i;
    }
    var c = (l.f & _n) === 0 && !Mn && nt !== null && (Ma || (nt.f & _n) !== 0), u = (l.f & Er) === 0;
    ba(l) && (c && (l.f |= _n), bl(l)), c && !u && (ml(l), Fl(l));
  }
  if (Tn?.has(t))
    return Tn.get(t);
  if ((t.f & ar) !== 0)
    throw t.v;
  return t.v;
}
function Fl(t) {
  if (t.f |= _n, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & Wt) !== 0 && (e.f & _n) === 0 && (ml(
        /** @type {Derived} */
        e
      ), Fl(
        /** @type {Derived} */
        e
      ));
}
function ql(t) {
  if (t.v === zt) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (mr.has(e) || (e.f & Wt) !== 0 && ql(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function en(t) {
  var e = Mn;
  try {
    return Mn = !0, t();
  } finally {
    Mn = e;
  }
}
const Vc = ["touchstart", "touchmove"];
function Jc(t) {
  return Vc.includes(t);
}
const aa = Symbol("events"), Bl = /* @__PURE__ */ new Set(), ms = /* @__PURE__ */ new Set();
function Zc(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || ws.call(e, o), !o.cancelBubble)
      return Fn(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? En(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function Ct(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = Zc(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && ga(() => {
    e.removeEventListener(t, l, o);
  });
}
function J(t, e, r) {
  (e[aa] ??= {})[t] = r;
}
function bt(t) {
  for (var e = 0; e < t.length; e++)
    Bl.add(t[e]);
  for (var r of ms)
    r(t);
}
let bo = null;
function ws(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  bo = t;
  var l = 0, i = bo === t && t[aa];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[aa] = e;
      return;
    }
    var u = s.indexOf(e);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Ai(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var f = nt, h = Ze;
    mn(null), Dn(null);
    try {
      for (var g, _ = []; o !== null && o !== e; ) {
        try {
          var b = o[aa]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && b.call(o, t);
        } catch (x) {
          g ? _.push(x) : g = x;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (g) {
        for (let x of _)
          queueMicrotask(() => {
            throw x;
          });
        throw g;
      }
    } finally {
      t[aa] = e, delete t.currentTarget, mn(f), Dn(h);
    }
  }
}
const Qc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function $c(t) {
  return (
    /** @type {string} */
    Qc?.createHTML(t) ?? t
  );
}
function Hl(t) {
  var e = qc("template");
  return e.innerHTML = $c(t.replaceAll("<!>", "<!---->")), e.content;
}
function Yr(t, e) {
  var r = (
    /** @type {Effect} */
    Ze
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, e) {
  var r = (e & cl) !== 0, a = (e & cc) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Hl(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Hn(s)));
    var l = (
      /** @type {TemplateNode} */
      a || El ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Hn(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Yr(i, c);
    } else
      Yr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function eu(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & cl) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Hl(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Hn(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Hn(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Hn(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Hn(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Hn(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Yr(f, h);
    } else
      Yr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Tr(t, e) {
  return /* @__PURE__ */ eu(t, e, "svg");
}
function An(t = "") {
  {
    var e = Yn(t + "");
    return Yr(e, e), e;
  }
}
function In() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = Yn();
  return t.append(e, r), Yr(e, r), t;
}
function y(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let ys = !0;
function P(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[gs] ??= t.nodeValue) && (t[gs] = r, t.nodeValue = `${r}`);
}
function tu(t, e) {
  return nu(t, e);
}
const ya = /* @__PURE__ */ new Map();
function nu(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Dc();
  var c = void 0, u = Uc(() => {
    var f = r ?? e.appendChild(Yn());
    Sc(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (_) => {
        dt({});
        var b = (
          /** @type {ComponentContext} */
          Qt
        );
        o && (b.c = o), s && (a.$$events = s), ys = l, c = t(_, a) || {}, ys = !0, ft();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), g = (_) => {
      for (var b = 0; b < _.length; b++) {
        var x = _[b];
        if (!h.has(x)) {
          h.add(x);
          var p = Jc(x);
          for (const T of [e, document]) {
            var w = ya.get(T);
            w === void 0 && (w = /* @__PURE__ */ new Map(), ya.set(T, w));
            var R = w.get(x);
            R === void 0 ? (T.addEventListener(x, ws, { passive: p }), w.set(x, 1)) : w.set(x, R + 1);
          }
        }
      }
    };
    return g(Fa(Bl)), ms.add(g), () => {
      for (var _ of h)
        for (const p of [e, document]) {
          var b = (
            /** @type {Map<string, number>} */
            ya.get(p)
          ), x = (
            /** @type {number} */
            b.get(_)
          );
          --x == 0 ? (p.removeEventListener(_, ws), b.delete(_), b.size === 0 && ya.delete(p)) : b.set(_, x);
        }
      ms.delete(g), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return ru.set(c, u), c;
}
let ru = /* @__PURE__ */ new WeakMap();
class Bs {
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
      ), a = this.#r.get(r);
      if (a)
        ja(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ja(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const i = this.#t.get(l);
        i && (sn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            qs(l, u), u.append(Yn()), this.#t.set(o, { effect: l, fragment: u });
          } else
            sn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), wr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (sn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      Je
    ), s = Al();
    if (r && !this.#r.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = Yn();
        o.append(l), this.#t.set(e, {
          effect: hn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          e,
          hn(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [i, c] of this.#r)
        i === e ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function Z(t, e, r = !1) {
  var a = new Bs(t), s = r ? sr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  _a(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const au = Symbol("NaN");
function xs(t, e, r) {
  var a = new Bs(t);
  _a(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    au), a.ensure(s, r);
  });
}
function Ln(t, e) {
  return e;
}
function su(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let h = e[i];
    wr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var g = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            ks(t, Fa(o.done)), g.delete(o), g.size === 0 && (t.outrogroups = null);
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
      ), f = (
        /** @type {Element} */
        u.parentNode
      );
      Fc(f), f.append(u), t.items.clear();
    }
    ks(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ks(t, e, r = !0) {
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
      o.f |= jn;
      const l = document.createDocumentFragment();
      qs(o, l);
    } else
      sn(e[s], r);
  }
}
var mo;
function at(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & il) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(Yn());
  }
  var f = null, h = /* @__PURE__ */ Ls(() => {
    var T = r();
    return (
      /** @type {V[]} */
      Os(T) ? T : T == null ? [] : Fa(T)
    );
  }), g, _ = /* @__PURE__ */ new Map(), b = !0;
  function x(T) {
    (R.effect.f & cn) === 0 && (R.pending.delete(T), R.fallback = f, ou(R, g, l, e, a), f !== null && (g.length === 0 ? (f.f & jn) === 0 ? ja(f) : (f.f ^= jn, sa(f, null, l)) : wr(f, () => {
      f = null;
    })));
  }
  function p(T) {
    R.pending.delete(T);
  }
  var w = _a(() => {
    g = /** @type {V[]} */
    n(h);
    for (var T = g.length, C = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      Je
    ), K = Al(), G = 0; G < T; G += 1) {
      var ee = g[G], j = a(ee, G), E = b ? null : i.get(j);
      E ? (E.v && Ur(E.v, ee), E.i && Ur(E.i, G), K && L.unskip_effect(E.e)) : (E = lu(
        i,
        b ? l : mo ??= Yn(),
        ee,
        j,
        G,
        s,
        e,
        r
      ), b || (E.e.f |= jn), i.set(j, E)), C.add(j);
    }
    if (T === 0 && o && !f && (b ? f = hn(() => o(l)) : (f = hn(() => o(mo ??= Yn())), f.f |= jn)), T > C.size && Hi(), !b)
      if (_.set(L, C), K) {
        for (const [H, N] of i)
          C.has(H) || L.skip_effect(N.e);
        L.oncommit(x), L.ondiscard(p);
      } else
        x(L);
    n(h);
  }), R = { effect: w, items: i, pending: _, outrogroups: null, fallback: f };
  b = !1;
}
function $r(t) {
  for (; t !== null && (t.f & bn) === 0; )
    t = t.next;
  return t;
}
function ou(t, e, r, a, s) {
  var o = (a & ec) !== 0, l = e.length, i = t.items, c = $r(t.effect.first), u, f = null, h, g = [], _ = [], b, x, p, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = e[w], x = s(b, w), p = /** @type {EachItem} */
      i.get(x).e, (p.f & jn) === 0 && (p.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(p));
  for (w = 0; w < l; w += 1) {
    if (b = e[w], x = s(b, w), p = /** @type {EachItem} */
    i.get(x).e, t.outrogroups !== null)
      for (const E of t.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & tn) !== 0 && (ja(p), o && (p.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & jn) !== 0)
      if (p.f ^= jn, p === c)
        sa(p, null, r);
      else {
        var R = f ? f.next : c;
        p === t.effect.last && (t.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), nr(t, f, p), nr(t, p, R), sa(p, R, r), f = p, g = [], _ = [], c = $r(f.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (g.length < _.length) {
          var T = _[0], C;
          f = T.prev;
          var L = g[0], K = g[g.length - 1];
          for (C = 0; C < g.length; C += 1)
            sa(g[C], T, r);
          for (C = 0; C < _.length; C += 1)
            u.delete(_[C]);
          nr(t, L.prev, K.next), nr(t, f, L), nr(t, K, T), c = T, f = K, w -= 1, g = [], _ = [];
        } else
          u.delete(p), sa(p, c, r), nr(t, p.prev, p.next), nr(t, p, f === null ? t.effect.first : f.next), nr(t, f, p), f = p;
        continue;
      }
      for (g = [], _ = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), _.push(c), c = $r(c.next);
      if (c === null)
        continue;
    }
    (p.f & jn) === 0 && g.push(p), f = p, c = $r(p.next);
  }
  if (t.outrogroups !== null) {
    for (const E of t.outrogroups)
      E.pending.size === 0 && (ks(t, Fa(E.done)), t.outrogroups?.delete(E));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var G = [];
    if (u !== void 0)
      for (p of u)
        (p.f & tn) === 0 && G.push(p);
    for (; c !== null; )
      (c.f & tn) === 0 && c !== t.fallback && G.push(c), c = $r(c.next);
    var ee = G.length;
    if (ee > 0) {
      var j = (a & il) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < ee; w += 1)
          G[w].nodes?.a?.measure();
        for (w = 0; w < ee; w += 1)
          G[w].nodes?.a?.fix();
      }
      su(t, G, j);
    }
  }
  o && En(() => {
    if (h !== void 0)
      for (p of h)
        p.nodes?.a?.apply();
  });
}
function lu(t, e, r, a, s, o, l, i) {
  var c = (l & Qi) !== 0 ? (l & tc) === 0 ? /* @__PURE__ */ Lc(r, !1, !1) : kr(r) : null, u = (l & $i) !== 0 ? kr(s) : null;
  return {
    v: c,
    i: u,
    e: hn(() => (o(e, c ?? r, u ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function sa(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & jn) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ pa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function nr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function Ha(t, e, ...r) {
  var a = new Bs(t);
  _a(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, sr);
}
const iu = () => performance.now(), Un = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => iu(),
  tasks: /* @__PURE__ */ new Set()
};
function Ul() {
  const t = Un.now();
  Un.tasks.forEach((e) => {
    e.c(t) || (Un.tasks.delete(e), e.f());
  }), Un.tasks.size !== 0 && Un.tick(Ul);
}
function cu(t) {
  let e;
  return Un.tasks.size === 0 && Un.tick(Ul), {
    promise: new Promise((r) => {
      Un.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      Un.tasks.delete(e);
    }
  };
}
function xa(t, e) {
  Fn(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function uu(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function wo(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = uu(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const du = (t) => t;
function fu(t, e, r) {
  var a = (
    /** @type {Effect} */
    Ze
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
        i = Ia(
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
        var { position: u, width: f, height: h } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var g = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: g.position,
            width: g.width,
            height: g.height,
            transform: g.transform
          }, g.position = "absolute", g.width = f, g.height = h;
          var _ = t.getBoundingClientRect();
          if (o.left !== _.left || o.top !== _.top) {
            var b = `translate(${o.left - _.left}px, ${o.top - _.top}px)`;
            g.transform = g.transform ? `${g.transform} ${b}` : b;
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
function Wr(t, e, r, a) {
  var s = (t & oc) !== 0, o = (t & lc) !== 0, l = s && o, i = (t & ic) !== 0, c = l ? "both" : s ? "in" : "out", u, f = e.inert, h = e.style.overflow, g, _;
  function b() {
    return Fn(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var x = {
    is_global: i,
    in() {
      if (e.inert = f, !s) {
        _?.abort(), _?.reset?.();
        return;
      }
      o || g?.abort(), g = Ia(
        e,
        b(),
        _,
        1,
        () => {
          xa(e, "introstart");
        },
        () => {
          xa(e, "introend"), g?.abort(), g = u = void 0, e.style.overflow = h;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      e.inert = !0, _ = Ia(
        e,
        b(),
        g,
        0,
        () => {
          xa(e, "outrostart");
        },
        () => {
          xa(e, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      g?.abort(), _?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ze
  );
  if ((p.nodes.t ??= []).push(x), s && ys) {
    var w = i;
    if (!w) {
      for (var R = (
        /** @type {Effect | null} */
        p.parent
      ); R && (R.f & sr) !== 0; )
        for (; (R = R.parent) && (R.f & gn) === 0; )
          ;
      w = !R || (R.f & Er) !== 0;
    }
    w && Vr(() => {
      en(() => x.in());
    });
  }
}
function Ia(t, e, r, a, s, o) {
  var l = a === 1;
  if (Oi(e)) {
    var i, c = !1;
    return En(() => {
      if (!c) {
        var w = e({ direction: l ? "in" : "out" });
        i = Ia(t, w, r, a, s, o);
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
      abort: Sn,
      deactivate: Sn,
      reset: Sn,
      t: () => a
    };
  const { delay: u = 0, css: f, tick: h, easing: g = du } = e;
  var _ = [];
  if (l && r === void 0 && (h && h(0, 1), f)) {
    var b = wo(f(0, 1));
    _.push(b, b);
  }
  var x = () => 1 - a, p = t.animate(_, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var R = a - w, T = (
      /** @type {number} */
      e.duration * Math.abs(R)
    ), C = [];
    if (T > 0) {
      var L = !1;
      if (f)
        for (var K = Math.ceil(T / 16.666666666666668), G = 0; G <= K; G += 1) {
          var ee = w + R * g(G / K), j = wo(f(ee, 1 - ee));
          C.push(j), L ||= j.overflow === "hidden";
        }
      L && (t.style.overflow = "hidden"), x = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return w + R * g(E / T);
      }, h && cu(() => {
        if (p.playState !== "running") return !1;
        var E = x();
        return h(E, 1 - E), !0;
      });
    }
    p = t.animate(C, { duration: T, fill: "forwards" }), p.onfinish = () => {
      x = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Sn);
    },
    deactivate: () => {
      o = Sn;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => x()
  };
}
function Ut(t, e, r) {
  Vr(() => {
    var a = en(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Kl(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = Kl(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function vu() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = Kl(t)) && (a && (a += " "), a += e);
  return a;
}
function hu(t) {
  return typeof t == "object" ? vu(t) : t ?? "";
}
const yo = [...` 	
\r\f \v\uFEFF`];
function pu(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || yo.includes(a[l - 1])) && (i === a.length || yo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function xo(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function gu(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += xo(a)), s && (r += xo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function Oe(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[hs]
  );
  if (l !== r || l === void 0) {
    var i = pu(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[hs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function Ja(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function yt(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[ps]
  );
  if (s !== e) {
    var o = gu(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[ps] = e;
  } else a && (Array.isArray(a) ? (Ja(t, r?.[0], a[0]), Ja(t, r?.[1], a[1], "important")) : Ja(t, r, a));
  return a;
}
function oa(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!Os(e))
      return fc();
    for (var a of t.options)
      a.selected = e.includes(ko(a));
    return;
  }
  for (a of t.options) {
    var s = ko(a);
    if (zc(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function ka(t) {
  var e = new MutationObserver(() => {
    "__value" in t && oa(t, t.__value);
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
  }), ga(() => {
    e.disconnect();
  });
}
function ko(t) {
  return "__value" in t ? t.__value : t.value;
}
const _u = Symbol("is custom element"), bu = Symbol("is html"), mu = Fi ? "progress" : "PROGRESS";
function Nr(t, e) {
  var r = Hs(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== mu) || (t.value = e ?? "");
}
function wu(t, e) {
  var r = Hs(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function _e(t, e, r, a) {
  var s = Hs(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[Di] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && yu(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Hs(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[ll] ??= {
      [_u]: t.nodeName.includes("-"),
      [bu]: t.namespaceURI === uc
    }
  );
}
var So = /* @__PURE__ */ new Map();
function yu(t) {
  var e = t.getAttribute("is") || t.nodeName, r = So.get(e);
  if (r) return r;
  So.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Ri(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = al(s);
  }
  return r;
}
function Yl(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  yc(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Za(t) ? Qa(o) : o, r(o), Je !== null && a.add(Je), await lr(), o !== (o = e())) {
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
  en(e) == null && t.value && (r(Za(t) ? Qa(t.value) : t.value), Je !== null && a.add(Je)), Ba(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Je
      );
      if (a.has(o))
        return;
    }
    Za(t) && s === Qa(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Za(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function Qa(t) {
  return t === "" ? null : +t;
}
class Us {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#r.unobserve(e));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
          Us.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var xu = /* @__PURE__ */ new Us({
  box: "border-box"
});
function Sr(t, e, r) {
  var a = xu.observe(t, () => r(t[e]));
  Vr(() => (en(() => r(t[e])), a));
}
function $a(t, e) {
  return t === e || t?.[br] === e;
}
function wn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Qt.r
  ), o = (
    /** @type {Effect} */
    Ze
  );
  return Vr(() => {
    var l, i;
    return Ba(() => {
      l = i, i = [], en(() => {
        $a(r(...i), t) || (e(t, ...i), l && $a(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & vs; )
        c = c.parent;
      const u = () => {
        i && $a(r(...i), t) && e(null, ...i);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), t;
}
function ku(t, e, r = e) {
  var a = t === "x", s = () => Fn(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Ba(() => {
    var u = e();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Vr(s), ga(() => {
    removeEventListener("scroll", s);
  });
}
function Wl(t, e) {
  wc(window, ["resize"], () => Fn(() => e(window[t])));
}
function oe(t, e, r, a) {
  var s = !0, o = (r & ac) !== 0, l = (r & sc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => l && s ? (u ??= /* @__PURE__ */ da(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var g = br in t || zi in t;
    h = zr(t, e)?.set ?? (g && e in t ? (C) => t[e] = C : void 0);
  }
  var _, b = !1;
  o ? [_, b] = _c(() => (
    /** @type {V} */
    t[e]
  )) : _ = /** @type {V} */
  t[e], _ === void 0 && a !== void 0 && (_ = f(), h && (Gi(), h(_)));
  var x;
  if (x = () => {
    var C = (
      /** @type {V} */
      t[e]
    );
    return C === void 0 ? f() : (c = !0, C);
  }, (r & rc) === 0)
    return x;
  if (h) {
    var p = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, L) {
        return arguments.length > 0 ? ((!L || p || b) && h(L ? x() : C), C) : x();
      })
    );
  }
  var w = !1, R = ((r & nc) !== 0 ? da : Ls)(() => (w = !1, x()));
  o && n(R);
  var T = (
    /** @type {Effect} */
    Ze
  );
  return (
    /** @type {() => V} */
    (function(C, L) {
      if (arguments.length > 0) {
        const K = L ? n(R) : o ? vt(C) : C;
        return m(R, K), w = !0, i !== void 0 && (i = K), C;
      }
      return Gn && w || (T.f & cn) !== 0 ? R.v : n(R);
    })
  );
}
function un(t) {
  Qt === null && qi(), wt(() => {
    const e = en(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
const Su = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Su);
function Eu(t) {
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
async function On(t, e = {}) {
  const r = await fetch(t + Eu(e));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function ur(t, e) {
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
function Eo(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Tt = {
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
  counts: (t, e) => On("/api/triage/counts", { ...Eo(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => On("/api/triage/files"),
  screen: (t, e = {}) => On("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => On("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => On("/api/triage/page", { ...Eo(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => On("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => ur("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => ur("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => ur("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => ur("/api/triage/override", { sha256: t, decision: e }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => ur("/api/stack", t),
  // --- the two surfaces that leave the process
  revealPhoto: (t) => ur("/api/reveal", { id: t }),
  revealOrigin: (t) => ur("/api/reveal", { origin: t }),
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
  rebuildStatus: () => On("/api/triage/rebuild")
};
function Tu() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Mu(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const To = ["B", "KB", "MB", "GB", "TB"];
function Vt(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < To.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${To[r]}`;
}
function Ke(t) {
  return (Number(t) || 0).toLocaleString();
}
function Fr(t, e = "long") {
  const [r, a, s] = t.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: e === "long" ? "long" : "short",
    day: "numeric",
    month: e === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function qn(t, e) {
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
const Mo = 2e3, vn = {
  status: () => qn(""),
  drives: () => qn("/drives"),
  shots: () => qn("/shots"),
  pick: () => qn("/pick", {}),
  scan: (t) => qn("/scan", t === void 0 ? {} : { source: t }),
  add: () => qn("/add", {}),
  stop: () => qn("/stop", {}),
  drop: () => qn("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += Mo)
      await qn("/choose", { [t]: e.slice(r, r + Mo) });
  }
}, Ss = (t) => `/api/import/t/${t.s}.webp`, Au = (t) => `/api/import/p/${t.s}.webp`, Ru = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, za = (t) => Ru[t.hint], Gl = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Es = (t) => t ? Fr(t) : "No reliable date";
function Pu(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Ua(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Ts = (t, e, r = e + "s") => `${Ke(t)} ${t === 1 ? e : r}`, Ms = (t, e) => [t && Ts(t, "photo"), e && Ts(e, "video")].filter(Boolean).join(" and "), As = "http://www.w3.org/2000/svg", hr = {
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
}, Kn = {
  ...hr,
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
}, Cu = [
  { dark: "tint", light: "tintLight", base: hr },
  { dark: "sheet", light: "sheetLight", base: Kn },
  { dark: "control", light: "controlLight", base: Kn },
  { dark: "ink", light: "inkLight", base: Kn },
  { dark: "tally", light: "tallyLight", base: Kn },
  { dark: "tallyInk", light: "tallyInkLight", base: Kn }
], Rs = /* @__PURE__ */ new Set();
let kn = { ...Kn };
function Ou() {
  return kn;
}
function es(t) {
  kn = ju(t), Ks();
  for (const e of Rs) e(kn);
  return kn;
}
function Nu(t) {
  return Rs.add(t), () => Rs.delete(t);
}
function la(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function Lu(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: Kt(la(t.r, e.r), 0, 255),
    g: Kt(la(t.g, e.g), 0, 255),
    b: Kt(la(t.b, e.b), 0, 255),
    a: Kt(la(t.a, e.a), 0, 1)
  };
}
function ju(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(Kn))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = Lu(e[a], s) : r[a] = la(e[a], s);
  return r;
}
function dn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Rt(a, 3)})`;
}
function Rt(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function Ao(t, e) {
  const r = 0.4 + Kt(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Kt(e, 0, 100) / 100) };
}
function Ro(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Kt(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return Kt(o ** (0.1 + Kt(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Iu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function zu(t, e, r) {
  const a = Kt(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, f = [];
  for (let _ = 0; _ <= u; _++) {
    const b = _ / u * (Math.PI / 2);
    f.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const h = [], g = (_, b, x, p) => {
    let w = Math.atan2(_, -b);
    w < 0 && (w += Math.PI * 2);
    let R = Math.atan2(p, x);
    R < 0 && (R += Math.PI * 2);
    const T = Rt(Ro(R, r), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${Rt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -o, 0, 1);
  for (const [_, b, x] of Iu)
    for (let p = 0; p <= u; p++) {
      const [w, R] = f[x ? u - p : p];
      g(_ * (i + w), b * (c + R), _ * w ** (a - 1), -b * R ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Rt(Ro(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function Ks() {
  const t = kn, e = document.documentElement.style, r = Ao(t.refFresnelRange, t.refFresnelHardness), a = Ao(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Rt(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Rt(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", dn(t.tint)), e.setProperty("--glass-tint-light", dn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", dn(t.sheet)), e.setProperty("--glass-tint-sheet-light", dn(t.sheetLight)), e.setProperty("--glass-ctl-dark", dn(t.control)), e.setProperty("--glass-ctl-light", dn(t.controlLight)), e.setProperty("--glass-text-dark", dn(t.ink)), e.setProperty("--glass-text-light", dn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", dn(t.tally)), e.setProperty("--glass-tint-tally-light", dn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", dn(t.tallyInk)), e.setProperty("--glass-text-tally-light", dn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Rt(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Rt(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Rt(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Rt(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Rt(t.shadowX)}px ${Rt(-t.shadowY)}px ${Rt(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Rt(Kt(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Rt(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Rt(Math.log2(Kt(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Rt(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Rt(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Rt(Kt(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Rt(a.width)}px`), e.setProperty("--glass-glare-blur", `${Rt(a.blur)}px`);
}
function Kt(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function Du(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), f = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + f - s;
}
function Fu(t, e, r) {
  const a = t / 2, s = e / 2, o = Kt(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (g, _) => Du(g - a, _ - s, a, s, l, o), f = 256, h = new Float32Array(f + 1);
  for (let g = 0; g <= f; g++) {
    const _ = 1 - g / f, b = Math.asin(Kt(_ * _, 0, 1)), x = Math.asin(Kt(Math.sin(b) / c, 0, 1));
    h[g] = Math.tan(b - x) * i;
  }
  return (g, _) => {
    const b = -u(g, _);
    if (b < 0 || b >= i) return null;
    const x = h[Math.round(b / i * f)];
    if (x === 0) return null;
    const p = 0.75, w = u(g + p, _) - u(g - p, _), R = u(g, _ + p) - u(g, _ - p), T = Math.hypot(w, R);
    if (T === 0) return null;
    const C = -x / T;
    return { dx: w * C, dy: R * C };
  };
}
function qu(t, e, r) {
  const a = document.createElement("canvas");
  a.width = t, a.height = e;
  const s = a.getContext("2d", { willReadFrequently: !0 }), o = s.createImageData(t, e), l = o.data, i = t * e, c = new Float32Array(i), u = new Float32Array(i);
  let f = 0;
  for (let g = 0; g < e; g++)
    for (let _ = 0; _ < t; _++) {
      const b = r(_ + 0.5, g + 0.5);
      if (!b) continue;
      const x = g * t + _;
      c[x] = b.dx, u[x] = b.dy;
      const p = Math.hypot(b.dx, b.dy);
      p > f && (f = p);
    }
  const h = f > 0 ? 127 / f : 0;
  for (let g = 0; g < i; g++) {
    const _ = g * 4;
    l[_] = 128 + Kt(Math.round(c[g] * h), -127, 127), l[_ + 1] = 128 + Kt(Math.round(u[g] * h), -127, 127), l[_ + 2] = 128, l[_ + 3] = 255;
  }
  return s.putImageData(o, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const ts = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ns(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Rt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
let ea = null, Bu = 0;
function Hu() {
  if (ea) return ea;
  const t = document.createElementNS(As, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), ea = document.createElementNS(As, "defs"), t.appendChild(ea), document.body.appendChild(t), ea;
}
function Yt(t) {
  const e = `glass-refract-${++Bu}`, r = document.createElementNS(As, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Hu().appendChild(r);
  let a = 0, s = 0, o = 0, l = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, u = "";
  function f() {
    t.style.setProperty("--glass-pre", kn.blurEdge ? "" : u), t.style.setProperty("--glass-post", kn.blurEdge ? u : "");
  }
  function h() {
    const w = getComputedStyle(t).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...kn, shapeRadius: Number.parseFloat(w) } : kn;
  }
  function g() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", zu(a, s, h()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const w = h(), R = qu(a, s, Fu(a, s, w)), T = w.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + ns(R.scale * (1 + T), ts[0], "r") + ns(R.scale, ts[1], "g") + ns(R.scale * (1 - T), ts[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++o}`, u = `url(#${r.id})`, f(), getComputedStyle(t).backdropFilter.includes("url(") || (u = "", f()), c = i.map((C) => kn[C]).join(" ");
  }
  function b() {
    l || (l = requestAnimationFrame(() => {
      l = 0, _();
    }));
  }
  const x = new ResizeObserver(([w]) => {
    const R = w.borderBoxSize?.[0], T = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    T.w === a && T.h === s || (a = T.w, s = T.h, g(), b());
  });
  x.observe(t);
  const p = Nu(() => {
    g(), i.map((w) => kn[w]).join(" ") !== c ? b() : f();
  });
  return {
    destroy() {
      l && cancelAnimationFrame(l), p(), x.disconnect(), r.remove(), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var Uu = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Ku = /* @__PURE__ */ A("<section><!> <!></section>");
function Ys(t, e) {
  let r = oe(e, "title", 3, ""), a = oe(e, "middle", 3, !1);
  var s = Ku();
  let o;
  var l = d(s);
  {
    var i = (u) => {
      var f = Uu(), h = d(f);
      D(() => P(h, r())), y(u, f);
    };
    Z(l, (u) => {
      r() && u(i);
    });
  }
  var c = v(l, 2);
  Ha(c, () => e.children), Ut(s, (u) => Yt?.(u)), D(() => o = Oe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(t, s);
}
var Yu = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), Wu = /* @__PURE__ */ Tr('<path d="m15 25 6.5 6.5L34 18"></path>'), Gu = /* @__PURE__ */ Tr('<path d="M24 14v13M24 33.5v.1"></path>'), Xu = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Vu = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Ju = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Zu = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Qu = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), $u = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), ed = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function td(t, e) {
  dt(e, !0);
  const r = (i) => {
    var c = Yu(), u = d(c);
    D(
      (f) => {
        _e(c, "title", e.batch.source), P(u, f);
      },
      [() => Ua(e.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ q(() => e.batch.summary), s = /* @__PURE__ */ q(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      Ms(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Vt(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && Ke(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && Ke(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && Ke(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && Ke(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && Ke(n(s))
    ]
  ].filter((i) => i[1]));
  Ys(t, {
    middle: !0,
    children: (i, c) => {
      var u = ed(), f = Fe(u);
      let h;
      var g = v(d(f));
      {
        var _ = (ee) => {
          var j = Wu();
          y(ee, j);
        }, b = (ee) => {
          var j = Gu();
          y(ee, j);
        };
        Z(g, (ee) => {
          n(a).complete ? ee(_) : ee(b, -1);
        });
      }
      var x = v(f, 2);
      {
        var p = (ee) => {
          var j = Xu(), E = v(Fe(j), 2), H = v(d(E));
          r(H), y(ee, j);
        }, w = (ee) => {
          var j = Vu(), E = v(Fe(j), 2), H = d(E);
          r(H), y(ee, j);
        }, R = (ee) => {
          var j = Qu(), E = v(Fe(j), 2), H = d(E), N = v(H);
          r(N);
          var de = v(N), ce = v(E, 2), ve = d(ce);
          at(ve, 17, () => n(a).problems, (Q) => Q.name + Q.why, (Q, se) => {
            var ue = Ju(), F = d(ue), z = d(F), Y = v(F, 2), ne = d(Y);
            D(() => {
              P(z, n(se).name), P(ne, n(se).why);
            }), y(Q, ue);
          });
          var ae = v(ve, 2);
          {
            var le = (Q) => {
              var se = Zu(), ue = d(se);
              D((F) => P(ue, `and ${F ?? ""} more`), [
                () => Ke(n(a).problem_count - n(a).problems.length)
              ]), y(Q, se);
            };
            Z(ae, (Q) => {
              n(a).problem_count > n(a).problems.length && Q(le);
            });
          }
          D(
            (Q) => {
              P(H, `${Q ?? ""} in `), P(de, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ts(n(a).problem_count, "file")]
          ), y(ee, j);
        };
        Z(x, (ee) => {
          n(a).complete ? ee(p) : n(a).checked ? ee(R, -1) : ee(w, 1);
        });
      }
      var T = v(x, 2);
      at(T, 21, () => n(l), ([ee, j]) => ee, (ee, j) => {
        var E = /* @__PURE__ */ q(() => _r(n(j), 2));
        let H = () => n(E)[0], N = () => n(E)[1];
        var de = $u(), ce = d(de), ve = d(ce), ae = v(ce), le = d(ae);
        D(() => {
          P(ve, H()), P(le, N());
        }), y(ee, de);
      });
      var C = v(T, 2), L = d(C), K = v(L, 2), G = d(K);
      D(() => {
        h = Oe(f, 0, "mark svelte-7wjaef", null, h, { bad: !n(a).complete }), P(G, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", L, function(...ee) {
        e.onread?.apply(this, ee);
      }), J("click", K, () => {
        e.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), ft();
}
bt(["click"]);
const nd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Xl(t) {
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
  const o = ta(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = nd[t.key] ?? [];
    if (!c) return;
    const f = e.closest("[data-row]");
    if (f && c === "x") i = ta(f)[ta(f).indexOf(e) + u];
    else if (f) {
      const h = ta(f);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...r.querySelectorAll("[data-col]")], g = h[h.indexOf(s) + u], _ = g ? ta(g) : [];
      i = _.find((b) => b.dataset.current === "true") ?? _[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function ta(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Da(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Po(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var rd = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), ad = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Vl(t, e) {
  dt(e, !0);
  let r = oe(e, "items", 19, () => []), a = oe(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  wt(() => {
    m(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), m(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), un(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function i(f) {
    a()(), f.run();
  }
  var c = ad();
  Ct("pointerdown", Jt, (f) => n(s) && !n(s).contains(f.target) && a()()), Ct("scroll", Jt, () => a()()), Ct("blur", Jt, () => a()()), Ct("keydown", Jt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let u;
  at(c, 21, r, (f) => f.label, (f, h) => {
    var g = rd(), _ = d(g), b = d(_);
    D(() => P(b, n(h).label)), J("click", g, () => i(n(h))), y(f, g);
  }), wn(c, (f) => m(s, f), () => n(s)), Ut(c, (f) => Yt?.(f)), D(() => u = yt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), J("keydown", c, function(...f) {
    Xl?.apply(this, f);
  }), J("contextmenu", c, (f) => f.preventDefault()), Wr(1, c, () => Da, () => ({ duration: 140 })), Wr(2, c, () => Da, () => ({ duration: 90 })), y(t, c), ft();
}
bt(["keydown", "contextmenu", "click"]);
var sd = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), od = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function rs(t, e) {
  dt(e, !0);
  let r = oe(e, "no", 3, "Keep reviewing"), a = oe(e, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  wt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = od(), l = d(o), i = d(l), c = d(i), u = v(i, 2);
  Ha(u, () => e.children);
  var f = v(u, 2), h = d(f);
  {
    var g = (p) => {
      var w = sd(), R = d(w);
      D(() => P(R, r())), J("click", w, function(...T) {
        e.onno?.apply(this, T);
      }), y(p, w);
    };
    Z(h, (p) => {
      r() && p(g);
    });
  }
  var _ = v(h, 2);
  let b;
  var x = d(_);
  Ut(o, (p) => Yt?.(p)), wn(o, (p) => m(s, p), () => n(s)), D(() => {
    _e(o, "aria-label", e.title), P(c, e.title), b = Oe(_, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), P(x, e.yes);
  }), Ct("cancel", o, (p) => {
    p.preventDefault(), e.onno();
  }), J("click", o, (p) => p.target === n(s) && e.onno()), J("keydown", o, (p) => p.stopPropagation()), J("click", _, function(...p) {
    e.onyes?.apply(this, p);
  }), y(t, o), ft();
}
bt(["click", "keydown"]);
const dr = 236, ld = 300, jr = 6, Aa = 8, Ps = 12, id = 42, Co = 58, Jl = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function Zl(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: Gl(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function cd(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Oo(r, s, a, e)), s = [];
  }, l = Zl(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((f) => f.day === i), u = c.flatMap((f) => f.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: Co, indices: u }), a += Co;
    for (const f of c) {
      const h = { unit: f, items: f.items, first: !0, last: !0 };
      if (fr([h], e) < dr * 0.8) {
        o();
        const b = [[]];
        for (const p of f.items)
          fr([{ unit: f, items: b.at(-1) }], e) <= dr && b.push([]), b.at(-1).push(p);
        const x = fr([{ unit: f, items: b[0] }], e);
        b.forEach((p, w) => {
          const R = w === b.length - 1;
          a = Oo(r, [{ unit: f, items: p, first: !w, last: R }], a, e, x);
        });
        continue;
      }
      const g = fr(s, e), _ = fr([...s, h], e);
      s.length && _ < dr && dr / _ > g / dr && o(), s.push(h), fr(s, e) <= dr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const qr = (t) => t.unit.items.length > 1;
function Ql(t, e) {
  return qr(t) || qr(e) ? Ps : jr;
}
function fr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= jr * (s.items.length - 1) + (qr(s) ? Aa * 2 : 0), o && (r -= Ql(t[o - 1], s));
    for (const l of s.items) a += Jl(l);
  }), a ? r / a : 1 / 0;
}
function Oo(t, e, r, a, s = 0) {
  const o = fr(e, a), l = s ? Math.min(o, s) : o <= ld ? o : dr, i = Math.round(l), c = e.some(qr), { first: u, last: f } = e[0], h = c && u ? id : 0, g = f ? Aa : jr;
  c && t.at(-1)?.panels?.length === 0 && (r += Ps - jr);
  const _ = [], b = [];
  let x = 0;
  e.forEach((w, R) => {
    R && (x += Ql(e[R - 1], w));
    const T = Math.round(x);
    if (qr(w) && (x += Aa), w.items.forEach((C, L) => {
      L && (x += jr);
      const K = Math.round(x);
      x += Jl(C) * l, _.push({ index: C.index, twin: C.twin, x: K, y: h, w: Math.round(x) - K, h: i });
    }), qr(w)) {
      x += Aa;
      const { g: C, size: L } = w.unit, K = s ? a : Math.round(x) - T;
      b.push({ g: C, size: L, x: T, w: K, h: h + i + g, label: u, last: f });
    }
  });
  const p = h + i + (c ? g : 0);
  return t.push({ top: r, height: p, tiles: _, panels: b }), r + p + (c ? f ? Ps : 0 : jr);
}
function ud(t, e, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((f) => f.index === e) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function dd(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function as(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const Ra = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function $l(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const fd = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function No(t, e, r, a = $l(e)) {
  const s = e.filter((l) => Ra[t].has(l, a, r)), o = Zl(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function vd(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ei(t) {
  try {
    const e = Uint8Array.from(atob(t), (N) => N.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, h = a >> 15, g = Math.max(3, h ? c ? 5 : 7 : a & 7), _ = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, x = 0;
    const p = (N, de, ce) => {
      const ve = [];
      for (let ae = 0; ae < de; ae++)
        for (let le = ae ? 0 : 1; le * de < N * (de - ae); le++) {
          const Q = e[b + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          ve.push((Q / 7.5 - 1) * ce);
        }
      return ve;
    }, w = p(g, _, i), R = p(3, 3, u * 1.25), T = p(3, 3, f * 1.25), C = g / _, L = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), K = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), G = document.createElement("canvas");
    G.width = L, G.height = K;
    const ee = G.getContext("2d", { willReadFrequently: !0 }), j = ee.createImageData(L, K), E = [], H = [];
    for (let N = 0, de = 0; N < K; N++)
      for (let ce = 0; ce < L; ce++, de += 4) {
        let ve = s, ae = o, le = l;
        for (let F = 0; F < g; F++) E[F] = Math.cos(Math.PI / L * (ce + 0.5) * F);
        for (let F = 0; F < _; F++) H[F] = Math.cos(Math.PI / K * (N + 0.5) * F);
        for (let F = 0, z = 0; F < _; F++)
          for (let Y = F ? 0 : 1; Y * _ < g * (_ - F); Y++, z++)
            ve += w[z] * E[Y] * H[F] * 2;
        for (let F = 0, z = 0; F < 3; F++)
          for (let Y = F ? 0 : 1; Y < 3 - F; Y++, z++) {
            const ne = E[Y] * H[F] * 2;
            ae += R[z] * ne, le += T[z] * ne;
          }
        const Q = ve - 2 / 3 * ae, se = (3 * ve - Q + le) / 2, ue = se - le;
        j.data[de] = Math.max(0, Math.min(255, Math.round(255 * se))), j.data[de + 1] = Math.max(0, Math.min(255, Math.round(255 * ue))), j.data[de + 2] = Math.max(0, Math.min(255, Math.round(255 * Q))), j.data[de + 3] = 255;
      }
    return ee.putImageData(j, 0, 0), G.toDataURL();
  } catch {
    return null;
  }
}
var hd = /* @__PURE__ */ A("<span> </span>"), pd = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), gd = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function _d(t, e) {
  dt(e, !0);
  const r = /* @__PURE__ */ q(() => [
    e.best && "Best",
    za(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = gd();
  let s, o;
  var l = d(a), i = d(l), c = v(l, 2);
  at(c, 20, () => n(r), (_) => _, (_, b) => {
    var x = hd();
    let p;
    var w = d(x);
    D(
      (R) => {
        p = Oe(x, 1, "svelte-1q5l86f", null, p, R), P(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === za(e.shot) })
      ]
    ), y(_, x);
  });
  var u = v(c, 2), f = d(u);
  {
    var h = (_) => {
      var b = An("Discard");
      y(_, b);
    }, g = (_) => {
      var b = pd(), x = Fe(b), p = d(x);
      D(() => P(p, e.shot.old ? "Turned down before" : "Discarded")), y(_, b);
    };
    Z(f, (_) => {
      e.kept ? _(h) : _(g, -1);
    });
  }
  D(
    (_, b) => {
      s = Oe(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), _e(a, "data-shot", e.shot.s), _e(a, "data-at", e.box.index), o = yt(a, "", o, _), _e(l, "aria-label", e.shot.files[0]), _e(i, "src", b), _e(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${ei(e.shot.th)})` : null
      }),
      () => Ss(e.shot)
    ]
  ), J("contextmenu", a, function(..._) {
    e.onmenu?.apply(this, _);
  }), J("click", l, function(..._) {
    e.onopen?.apply(this, _);
  }), J("click", u, function(..._) {
    e.onflip?.apply(this, _);
  }), y(t, a), ft();
}
bt(["contextmenu", "click"]);
const ti = "photos.theme", ni = "dark";
function ri() {
  return document.documentElement.dataset.theme === "light" ? "light" : ni;
}
function bd() {
  const t = localStorage.getItem(ti), e = t === "dark" || t === "light" ? t : ni;
  return document.documentElement.dataset.theme = e, e;
}
function ai(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(ti, t), t;
}
var md = /* @__PURE__ */ Tr('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), wd = /* @__PURE__ */ Tr('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), yd = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Cs(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ $(vt(ri()));
  const a = /* @__PURE__ */ q(() => n(r) === "dark" ? "White background" : "Black background");
  var s = yd(), o = d(s), l = d(o);
  {
    var i = (u) => {
      var f = md();
      y(u, f);
    }, c = (u) => {
      var f = wd();
      y(u, f);
    };
    Z(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    _e(s, "title", n(a)), _e(s, "aria-label", n(a));
  }), J("click", s, () => m(r, ai(n(r) === "dark" ? "light" : "dark"), !0)), y(t, s), ft();
}
bt(["click"]);
var xd = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), kd = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function si(t, e) {
  dt(e, !0);
  let r = oe(e, "children", 3, void 0), a = oe(e, "wide", 3, !1), s = oe(e, "height", 15, 0);
  var o = kd();
  let l;
  var i = d(o), c = d(i), u = d(c), f = v(c, 2), h = d(f);
  {
    var g = (p) => {
      var w = In(), R = Fe(w);
      Ha(R, r), y(p, w);
    }, _ = (p) => {
      var w = xd();
      y(p, w);
    };
    Z(h, (p) => {
      r() ? p(g) : p(_, -1);
    });
  }
  var b = v(f, 2), x = d(b);
  Cs(x, {}), Ut(i, (p) => Yt?.(p)), Vr(() => Sr(i, "clientHeight", s)), D(() => l = Oe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), y(t, o), ft();
}
bt(["click"]);
var Sd = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Ed = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Td = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Md = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Ad = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Rd = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Pd = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Cd = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Od = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Nd(t, e) {
  dt(e, !0);
  const r = 15, a = /* @__PURE__ */ q(() => e.members[e.index]), s = /* @__PURE__ */ q(() => n(a).twin ?? e.group.find((te) => te.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const te = e.members.findIndex((je) => je.g === n(a).g), we = e.members.filter((je) => je.g === n(a).g).length, Se = we > r ? e.index : te + Math.floor((we - 1) / 2), ze = Math.max(0, Math.min(Se - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(ze, ze + r).map((je, be) => ({ item: je, at: ze + be }));
  }), l = /* @__PURE__ */ q(() => e.members.map((te, we) => ({ item: te, at: we })).filter(({ item: te, at: we }) => Math.abs(we - e.index) < 2 || te.g === n(a).g && Math.abs(we - e.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(te) {
    if (!te.w || !te.h) return { w: n(i), h: n(c) };
    const we = Math.min(n(i) / te.w, n(c) / te.h);
    return { w: Math.round(te.w * we), h: Math.round(te.h * we) };
  }
  let f = /* @__PURE__ */ $(null);
  wt(() => {
    n(f).showModal(), n(f).focus();
  });
  let h = /* @__PURE__ */ $(null);
  wt(() => {
    e.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var g = Od(), _ = d(g), b = d(_), x = d(b), p = v(b, 2), w = d(p), R = v(p, 2);
  {
    var T = (te) => {
      var we = Sd(), Se = d(we);
      D((ze) => P(Se, ze), [() => za(n(a))]), y(te, we);
    }, C = /* @__PURE__ */ q(() => za(n(a)));
    Z(R, (te) => {
      n(C) && te(T);
    });
  }
  var L = v(R, 4), K = d(L), G = v(L, 2);
  Ut(G, (te) => Yt?.(te));
  var ee = v(_, 2), j = d(ee);
  Ut(j, (te) => Yt?.(te));
  var E = v(j, 2);
  let H;
  var N = d(E);
  at(N, 21, () => n(l), ({ item: te, at: we }) => te.s, (te, we) => {
    let Se = () => n(we).item, ze = () => n(we).at;
    const je = /* @__PURE__ */ q(() => u(Se()));
    var be = Ed();
    let ye, Le;
    D(
      (Xe, $e) => {
        _e(be, "src", Xe), ye = Oe(be, 1, "svelte-nogjv9", null, ye, { now: ze() === e.index }), Le = yt(be, "", Le, $e);
      },
      [
        () => Au(Se()),
        () => ({
          width: `${n(je).w ?? ""}px`,
          height: `${n(je).h ?? ""}px`,
          "background-image": `url(${Ss(Se()) ?? ""})`
        })
      ]
    ), y(te, be);
  });
  var de = v(N, 2);
  {
    var ce = (te) => {
      var we = Td();
      y(te, we);
    };
    Z(de, (te) => {
      n(s) && te(ce);
    });
  }
  var ve = v(E, 2);
  {
    var ae = (te) => {
      const we = /* @__PURE__ */ q(() => u(n(s)));
      var Se = Md(), ze = d(Se), je = d(ze);
      let be;
      var ye = v(ze, 2), Le = d(ye);
      D(
        (Xe) => {
          _e(je, "src", `/d/${n(s).s ?? ""}.webp`), be = yt(je, "", be, {
            width: `${n(we).w ?? ""}px`,
            height: `${n(we).h ?? ""}px`
          }), P(Le, `Already in your library${Xe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Es(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(te, Se);
    };
    Z(ve, (te) => {
      n(s) && te(ae);
    });
  }
  var le = v(ve, 2);
  Ut(le, (te) => Yt?.(te));
  var Q = v(ee, 2), se = d(Q);
  at(se, 21, () => n(o), ({ item: te, at: we }) => te.s, (te, we) => {
    let Se = () => n(we).item, ze = () => n(we).at;
    var je = Ad();
    let be;
    var ye = d(je);
    D(
      (Le) => {
        be = Oe(je, 1, "small svelte-nogjv9", null, be, {
          now: ze() === e.index,
          out: !e.kept[Se().s],
          linked: ze() > 0 && e.members[ze() - 1].g === Se().g
        }), _e(je, "aria-label", Se().files[0]), _e(ye, "src", Le);
      },
      [() => Ss(Se())]
    ), J("click", je, () => e.ongo(ze() - e.index)), y(te, je);
  }), wn(se, (te) => m(h, te), () => n(h));
  var ue = v(se, 2), F = d(ue);
  {
    var z = (te) => {
      var we = Pd(), Se = d(we);
      {
        var ze = (be) => {
          var ye = Rd(), Le = v(Fe(ye));
          D(() => P(Le, ` of ${e.group.length ?? ""}`)), y(be, ye);
        }, je = (be) => {
          var ye = An();
          D((Le) => P(ye, `${Le ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), y(be, ye);
        };
        Z(Se, (be) => {
          e.best ? be(ze) : be(je, -1);
        });
      }
      y(te, we);
    };
    Z(F, (te) => {
      e.group.length > 1 && te(z);
    });
  }
  var Y = v(F, 2);
  let ne;
  var fe = d(Y), W = v(Y, 2), pe = d(W), Ee = v(pe), Ne = d(Ee), Ge = v(W, 2);
  {
    var Ae = (te) => {
      var we = Cd();
      J("click", we, function(...Se) {
        e.onbest?.apply(this, Se);
      }), y(te, we);
    };
    Z(Ge, (te) => {
      e.group.length > 1 && te(Ae);
    });
  }
  Ut(ue, (te) => Yt?.(te)), wn(g, (te) => m(f, te), () => n(f)), D(
    (te, we, Se, ze) => {
      _e(g, "aria-label", n(a).files[0]), P(x, te), P(w, `${we ?? ""}${Se ?? ""} · ${ze ?? ""}`), P(K, `${e.index + 1} of ${e.members.length ?? ""}`), j.disabled = e.index === 0, H = Oe(E, 1, "svelte-nogjv9", null, H, { out: !e.kept[n(a).s] }), le.disabled = e.index === e.members.length - 1, ne = Oe(Y, 1, "state svelte-nogjv9", null, ne, { gone: !e.kept[n(a).s] }), P(fe, e.kept[n(a).s] ? "Keeping" : "Discarded"), P(pe, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), P(Ne, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Es(Gl(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Vt(n(a).bytes)
    ]
  ), Ct("cancel", g, (te) => {
    te.preventDefault(), e.onclose();
  }), Ct("wheel", g, (te) => te.preventDefault()), J("click", G, function(...te) {
    e.onclose?.apply(this, te);
  }), J("click", j, () => e.ongo(-1)), Sr(N, "clientWidth", (te) => m(i, te)), Sr(N, "clientHeight", (te) => m(c, te)), J("click", le, () => e.ongo(1)), J("click", W, function(...te) {
    e.onflip?.apply(this, te);
  }), y(t, g), ft();
}
bt(["click"]);
var Ld = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), jd = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Id = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), zd = /* @__PURE__ */ A("<div><!></div>"), Dd = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Fd = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), qd = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Bd = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Hd = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Ud = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Lo = /* @__PURE__ */ A("<li> </li>"), Kd = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Yd = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Wd = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Gd = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Xd = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Vd = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Jd(t, e) {
  dt(e, !0);
  let r = oe(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(vt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), f = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), g = !1, _ = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), x = /* @__PURE__ */ $([]), p = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(0), T = /* @__PURE__ */ $(800), C = /* @__PURE__ */ $(56);
  const L = /* @__PURE__ */ q(() => $l(n(s))), K = /* @__PURE__ */ q(() => new Set([...n(L).values()].filter((I) => I.length > 1).map((I) => as(I).s))), G = /* @__PURE__ */ q(() => cd(n(u), n(w))), ee = /* @__PURE__ */ q(() => n(G).rows.filter((I) => I.top + I.height > n(R) - a && I.top < n(R) + n(T) + a)), j = /* @__PURE__ */ q(() => {
    const I = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const U of n(s))
      n(o)[U.s] ? (I.keeping += 1, I.bytes += U.bytes, U.k === "video" && (I.videos += 1)) : U.old || (I.discarding += 1);
    return I;
  }), E = /* @__PURE__ */ q(() => Ms(n(j).keeping - n(j).videos, n(j).videos)), H = /* @__PURE__ */ q(() => Object.keys(Ra).map((I) => [
    I,
    n(s).reduce((U, ge) => U + (Ra[I].has(ge, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      m(s, fd((await vn.shots()).shots)), m(o, Object.fromEntries(n(s).map((I) => [I.s, I.keep])), !0), n(l) ? m(u, No(n(c), n(s), n(o))) : await ae(ce.view ?? n(c)), m(l, !0);
    } catch (I) {
      m(i, I.message, !0);
    }
  }
  const de = "photos.import.places";
  let ce = {};
  const ve = () => {
    n(l) && (ce = {
      ...ce,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(de, JSON.stringify(ce)));
  };
  un(() => {
    const I = JSON.parse(sessionStorage.getItem(de) ?? "{}");
    I.of === e.batch.created_at && (ce = I), N();
  });
  async function ae(I) {
    ve();
    const U = I === n(c) && n(l) ? 0 : ce[I] ?? 0;
    m(c, I, !0), m(u, No(I, n(s), n(o), n(L))), m(f, 0), m(h, g = !1, !0), await lr(), scrollTo(0, U);
  }
  let le = Promise.resolve();
  function Q(I) {
    for (const [U, ge] of I) n(o)[U] = ge;
    le = le.then(async () => {
      try {
        for (const U of [!0, !1]) {
          const ge = I.filter((Ie) => Ie[1] === U).map((Ie) => Ie[0]);
          ge.length && await vn.choose(U ? "keep" : "discard", ge);
        }
        m(i, "");
      } catch (U) {
        await N(), m(i, `That was not saved. ${U.message}`);
      }
    });
  }
  function se(I) {
    const U = I.filter(([ge, Ie]) => n(o)[ge.s] !== Ie).map(([ge, Ie]) => [ge.s, Ie]);
    return U.length ? (m(x, [
      ...n(x),
      U.map(([ge, Ie]) => [ge, !Ie])
    ]), Q(U), !0) : !1;
  }
  function ue() {
    const I = n(x).at(-1);
    if (!I) return;
    m(x, n(x).slice(0, -1)), Q(I);
    const U = n(u).findIndex((ge) => ge.s === I[0][0]);
    U >= 0 && fe(U);
  }
  const F = (I, U) => se(n(L).get(I).map((ge) => [ge, U]));
  function z(I) {
    const U = as(n(L).get(I));
    se(n(L).get(I).map((ge) => [ge, ge === U])), n(_) && n(u).includes(U) && fe(n(u).indexOf(U));
  }
  function Y(I) {
    m(f, I, !0), g = m(_, !0);
  }
  function ne(I) {
    const U = [
      { label: "Open", run: () => Y(n(u).indexOf(I)) },
      {
        label: n(o)[I.s] ? "Discard" : "Keep",
        run: () => se([[I, !n(o)[I.s]]])
      }
    ];
    return n(L).get(I.g).length < 2 ? U : [
      ...U,
      {
        label: "Keep only the best alike",
        run: () => z(I.g)
      },
      { label: "Keep all alike", run: () => F(I.g, !0) },
      { label: "Discard all alike", run: () => F(I.g, !1) }
    ];
  }
  async function fe(I) {
    m(f, Math.min(Math.max(I, 0), n(u).length - 1), !0), m(h, g = !0, !0), n(
      _
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await lr();
    const U = W(n(f));
    if (!U) return;
    const ge = n(C) + 30;
    U.top < scrollY ? scrollTo({ top: U.top - 12 }) : U.top + U.height + ge > scrollY + innerHeight - 90 && scrollTo({ top: U.top + U.height + ge - innerHeight + 90 });
  }
  const W = (I) => n(G).rows.find((U) => U.tiles?.some((ge) => ge.index === I));
  function pe() {
    const I = W(n(f)), U = I && I.top + n(C) + 30 - scrollY;
    return g && I && U + I.height > n(C) && U < innerHeight;
  }
  function Ee(I) {
    if (!I.movementX && !I.movementY) return;
    const U = I.target.closest("[data-shot]");
    U && (m(f, Number(U.dataset.at), !0), g = !0, m(h, !1));
  }
  function Ne(I) {
    if (n(b) || n(p) || !n(u).length || I.altKey || I.metaKey) return;
    const U = I.key.length === 1 ? I.key.toLowerCase() : I.key, ge = n(u)[n(f)];
    if (I.ctrlKey) {
      if (U !== "z") return;
      ue();
    } else if (U === "Escape") m(_, !1);
    else if (U === "?") m(b, "keys");
    else if (U === "u") ue();
    else {
      if ((U === "Enter" || U === " ") && I.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Ge.has(U)) {
        if (!n(_) && !pe()) fe(te());
        else if (n(_) && (U === "ArrowUp" || U === "ArrowDown"))
          fe(dd(n(u), n(f), U === "ArrowDown" ? 1 : -1));
        else if (U.startsWith("Arrow")) fe(ud(n(G).rows, n(f), U));
        else if (U === "Enter" || U === " ")
          m(_, !n(_)), m(h, !0);
        else if (U === "a") F(ge.g, !0);
        else if (U === "b") z(ge.g);
        else if (U === "k") se([[ge, !0]]);
        else if ((U === "x" || U === "Delete") && I.shiftKey) F(ge.g, !1);
        else if (U === "x" || U === "Delete") {
          const Ie = n(o)[ge.s];
          se([[ge, !Ie]]), Ie && n(_) && fe(n(f) + 1);
        }
      } else return;
    }
    !n(_) && !I.ctrlKey && U.length === 1 && m(h, g, !0), I.preventDefault();
  }
  const Ge = /* @__PURE__ */ new Set([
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
  function Ae(I) {
    const U = I.filter((ge) => n(u)[ge].k === "video").length;
    return Ms(I.length - U, U);
  }
  function te() {
    return n(G).rows.find((U) => U.tiles?.some((ge) => ge.index !== void 0) && U.top >= scrollY)?.tiles.find((U) => U.index !== void 0).index ?? 0;
  }
  function we(I) {
    const U = n(L).get(I.g), ge = U.filter((tt) => n(o)[tt.s]), Ie = I.size < U.length ? `${I.size} of ${U.length} alike` : `${U.length} alike`;
    return {
      several: U.length > 1,
      says: U.length > 1 ? Ie : "Like one you have",
      twin: U.length > 1 && U.some((tt) => tt.twin) ? "and like one you have" : "",
      keeping: ge.length < U.length ? `keeping ${ge.length ? Ke(ge.length) : "none"}` : "",
      best: ge.length === 1 && ge[0] === as(U),
      all: ge.length === U.length,
      none: !ge.length
    };
  }
  var Se = Vd();
  Ct("keydown", Jt, Ne), Ct("pagehide", Jt, ve);
  var ze = Fe(Se);
  si(ze, {
    wide: !0,
    get height() {
      return n(C);
    },
    set height(I) {
      m(C, I, !0);
    },
    children: (I, U) => {
      var ge = In(), Ie = Fe(ge);
      at(Ie, 17, () => n(H), ([tt, re]) => tt, (tt, re) => {
        var me = /* @__PURE__ */ q(() => _r(n(re), 2));
        let Te = () => n(me)[0], ke = () => n(me)[1];
        var Re = In(), Me = Fe(Re);
        {
          var Pe = (xe) => {
            var De = Ld();
            let He;
            var Be = d(De), Ye = v(Be), Ue = d(Ye);
            D(
              (Qe) => {
                He = Oe(De, 1, "menu", null, He, { on: n(c) === Te() }), _e(De, "aria-pressed", n(c) === Te()), P(Be, `${Ra[Te()].label ?? ""} `), P(Ue, Qe);
              },
              [() => Ke(ke())]
            ), J("click", De, () => ae(Te())), y(xe, De);
          };
          Z(Me, (xe) => {
            (ke() || Te() === "all" || Te() === n(c)) && xe(Pe);
          });
        }
        y(tt, Re);
      }), y(I, ge);
    },
    $$slots: { default: !0 }
  });
  var je = v(ze, 2);
  let be;
  var ye = d(je);
  let Le;
  at(ye, 21, () => n(ee), (I) => I.top, (I, U) => {
    var ge = In(), Ie = Fe(ge);
    {
      var tt = (me) => {
        var Te = Fd();
        let ke;
        var Re = d(Te);
        at(Re, 17, () => n(U).panels, (Pe) => Pe.x, (Pe, xe) => {
          var De = zd();
          let He, Be;
          var Ye = d(De);
          {
            var Ue = (Qe) => {
              const We = /* @__PURE__ */ q(() => we(n(xe)));
              var xt = Id(), kt = Fe(xt), Nt = d(kt), St = d(Nt), qt = v(Nt, 2);
              {
                var jt = (M) => {
                  var B = An();
                  D((S) => P(B, S), [
                    () => [n(We).twin, n(We).keeping].filter(Boolean).join(", ")
                  ]), y(M, B);
                };
                Z(qt, (M) => {
                  n(xe).w > 480 && M(jt);
                });
              }
              var mt = v(kt, 2);
              {
                var It = (M) => {
                  var B = jd(), S = Fe(B), O = v(S, 2), X = v(O, 2);
                  D(() => {
                    S.disabled = n(We).best, O.disabled = n(We).all, X.disabled = n(We).none;
                  }), J("click", S, () => z(n(xe).g)), J("click", O, () => F(n(xe).g, !0)), J("click", X, () => F(n(xe).g, !1)), y(M, B);
                };
                Z(mt, (M) => {
                  n(We).several && M(It);
                });
              }
              D(() => P(St, n(We).says)), y(Qe, xt);
            };
            Z(Ye, (Qe) => {
              n(xe).label && Qe(Ue);
            });
          }
          D(() => {
            He = Oe(De, 1, "panel svelte-1bn1j5r", null, He, { first: n(xe).label, last: n(xe).last }), Be = yt(De, "", Be, {
              left: `${n(xe).x ?? ""}px`,
              width: `${n(xe).w ?? ""}px`,
              height: `${n(xe).h ?? ""}px`
            });
          }), y(Pe, De);
        });
        var Me = v(Re, 2);
        at(Me, 17, () => n(U).tiles, (Pe) => Pe.twin ? `twin ${Pe.x}` : n(u)[Pe.index].s, (Pe, xe) => {
          var De = In(), He = Fe(De);
          {
            var Be = (Ue) => {
              var Qe = Dd();
              let We;
              var xt = d(Qe);
              D(() => {
                We = yt(Qe, "", We, {
                  left: `${n(xe).x ?? ""}px`,
                  top: `${n(xe).y ?? ""}px`,
                  width: `${n(xe).w ?? ""}px`,
                  height: `${n(xe).h ?? ""}px`
                }), _e(xt, "src", `/t/${n(xe).twin.s ?? ""}.webp`);
              }), y(Ue, Qe);
            }, Ye = (Ue) => {
              const Qe = /* @__PURE__ */ q(() => n(u)[n(xe).index]);
              {
                let We = /* @__PURE__ */ q(() => n(K).has(n(Qe).s)), xt = /* @__PURE__ */ q(() => n(h) && n(f) === n(xe).index);
                _d(Ue, {
                  get shot() {
                    return n(Qe);
                  },
                  get box() {
                    return n(xe);
                  },
                  get kept() {
                    return n(o)[n(Qe).s];
                  },
                  get best() {
                    return n(We);
                  },
                  get focused() {
                    return n(xt);
                  },
                  onopen: () => Y(n(xe).index),
                  onflip: () => se([[n(Qe), !n(o)[n(Qe).s]]]),
                  onmenu: (kt) => {
                    kt.preventDefault(), m(f, n(xe).index, !0), m(p, { x: kt.clientX, y: kt.clientY, shot: n(Qe) });
                  }
                });
              }
            };
            Z(He, (Ue) => {
              n(xe).twin ? Ue(Be) : Ue(Ye, -1);
            });
          }
          y(Pe, De);
        }), D(() => ke = yt(Te, "", ke, {
          top: `${n(U).top ?? ""}px`,
          height: `${n(U).height ?? ""}px`
        })), y(me, Te);
      }, re = (me) => {
        var Te = qd();
        let ke;
        var Re = d(Te), Me = v(Re), Pe = d(Me);
        D(
          (xe, De) => {
            ke = yt(Te, "", ke, { top: `${n(U).top ?? ""}px` }), P(Re, `${xe ?? ""} `), P(Pe, De);
          },
          [
            () => Es(n(U).day),
            () => Ae(n(U).indices)
          ]
        ), y(me, Te);
      };
      Z(Ie, (me) => {
        n(U).tiles ? me(tt) : me(re, -1);
      });
    }
    y(I, ge);
  });
  var Xe = v(ye, 2);
  {
    var $e = (I) => {
      var U = Bd(), ge = d(U);
      D(() => P(ge, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(I, U);
    };
    Z(Xe, (I) => {
      n(l) && !n(u).length && I($e);
    });
  }
  var rt = v(je, 2);
  {
    var lt = (I) => {
      var U = Ud(), ge = d(U);
      {
        var Ie = (Ue) => {
          var Qe = Hd(), We = d(Qe);
          D(() => P(We, n(i) || r())), y(Ue, Qe);
        };
        Z(ge, (Ue) => {
          (n(i) || r()) && Ue(Ie);
        });
      }
      var tt = v(ge, 2), re = d(tt);
      let me;
      var Te = v(d(re)), ke = d(Te), Re = v(Te, 4);
      let Me;
      var Pe = d(Re), xe = v(re, 2), De = v(xe, 2), He = v(De, 2), Be = v(He, 2), Ye = d(Be);
      Ut(tt, (Ue) => Yt?.(Ue)), D(
        (Ue, Qe, We) => {
          me = yt(re, "", me, Ue), P(ke, Qe), Me = Oe(Re, 1, "svelte-1bn1j5r", null, Me, { some: n(j).discarding }), P(Pe, We), He.disabled = !n(x).length, Be.disabled = !n(l), P(Ye, n(E) ? `Add ${n(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${Ke(n(s).length).length ?? ""}ch` }),
          () => Ke(n(j).keeping),
          () => Ke(n(j).discarding)
        ]
      ), J("click", xe, () => m(b, "cancel")), J("click", De, () => m(b, "keys")), J("click", He, ue), J("click", Be, () => m(b, "add")), y(I, U);
    };
    Z(rt, (I) => {
      (n(l) || n(i)) && I(lt);
    });
  }
  var st = v(rt, 2);
  {
    var et = (I) => {
      {
        let U = /* @__PURE__ */ q(() => ne(n(p).shot));
        Vl(I, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(U);
          },
          onclose: () => m(p, null)
        });
      }
    };
    Z(st, (I) => {
      n(p) && I(et);
    });
  }
  var it = v(st, 2);
  {
    var ht = (I) => {
      const U = /* @__PURE__ */ q(() => n(L).get(n(u)[n(f)].g));
      {
        let ge = /* @__PURE__ */ q(() => n(K).has(n(u)[n(f)].s));
        Nd(I, {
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
            return n(ge);
          },
          get group() {
            return n(U);
          },
          ongo: (Ie) => fe(n(f) + Ie),
          onflip: () => se([
            [
              n(u)[n(f)],
              !n(o)[n(u)[n(f)].s]
            ]
          ]),
          onbest: () => z(n(u)[n(f)].g),
          onclose: () => m(_, !1)
        });
      }
    };
    Z(it, (I) => {
      n(_) && n(u)[n(f)] && I(ht);
    });
  }
  var ct = v(it, 2);
  {
    var Ot = (I) => {
      {
        let U = /* @__PURE__ */ q(() => n(E) ? `Add ${n(E)}?` : "Finish without adding any?"), ge = /* @__PURE__ */ q(() => n(E) ? `Add ${n(E)}` : "Finish");
        rs(I, {
          get title() {
            return n(U);
          },
          get yes() {
            return n(ge);
          },
          onno: () => m(b, ""),
          onyes: async () => {
            m(b, ""), await le, e.onadd();
          },
          children: (Ie, tt) => {
            var re = Kd(), me = d(re);
            {
              var Te = (De) => {
                var He = Lo(), Be = d(He);
                D((Ye) => P(Be, `${Ye ?? ""} will be copied into the library.`), [() => Vt(n(j).bytes)]), y(De, He);
              };
              Z(me, (De) => {
                n(E) && De(Te);
              });
            }
            var ke = v(me, 2);
            {
              var Re = (De) => {
                var He = Lo(), Be = d(He);
                D((Ye) => P(Be, `The ${Ye ?? ""} discarded will be remembered as turned down.`), [() => Ke(n(j).discarding)]), y(De, He);
              };
              Z(ke, (De) => {
                n(j).discarding && De(Re);
              });
            }
            var Me = v(ke, 2), Pe = v(d(Me)), xe = d(Pe);
            D(
              (De) => {
                _e(Pe, "title", e.batch.source), P(xe, De);
              },
              [() => Ua(e.batch.source)]
            ), y(Ie, re);
          },
          $$slots: { default: !0 }
        });
      }
    }, Mt = (I) => {
      rs(I, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => m(b, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (U, ge) => {
          var Ie = Yd();
          y(U, Ie);
        },
        $$slots: { default: !0 }
      });
    }, Gt = (I) => {
      rs(I, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => m(b, ""),
        onyes: () => m(b, ""),
        children: (U, ge) => {
          var Ie = Xd(), tt = Fe(Ie);
          at(
            tt,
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
            ([re, me]) => re,
            (re, me) => {
              var Te = /* @__PURE__ */ q(() => _r(me, 2));
              let ke = () => n(Te)[0], Re = () => n(Te)[1];
              var Me = Gd(), Pe = Fe(Me);
              at(Pe, 20, () => ke().split(" "), (He) => He, (He, Be) => {
                var Ye = Wd(), Ue = d(Ye);
                D(() => P(Ue, Be)), y(He, Ye);
              });
              var xe = v(Pe, 2), De = d(xe);
              D(() => P(De, Re())), y(re, Me);
            }
          ), y(U, Ie);
        },
        $$slots: { default: !0 }
      });
    };
    Z(ct, (I) => {
      n(b) === "add" ? I(Ot) : n(b) === "cancel" ? I(Mt, 1) : n(b) === "keys" && I(Gt, 2);
    });
  }
  D(() => {
    be = yt(je, "", be, { "padding-top": `${n(C) + 30}px` }), Le = yt(ye, "", Le, { height: `${n(G).height ?? ""}px` });
  }), ku("y", () => n(R), (I) => m(R, I, !0)), Wl("innerHeight", (I) => m(T, I, !0)), J("pointermove", ye, Ee), Sr(ye, "clientWidth", (I) => m(w, I)), y(t, Se), ft();
}
bt(["click", "pointermove"]);
var Zd = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Qd = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), $d = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), ef = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function tf(t, e) {
  dt(e, !0);
  let r = oe(e, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    m(s, (await vn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  un(() => {
    u();
    const g = setInterval(u, 4e3);
    return () => clearInterval(g);
  });
  async function f() {
    m(o, !0), m(i, "");
    try {
      const g = (await vn.pick()).path;
      g && (m(a, g, !0), await lr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (g) {
      m(i, g.message, !0);
    } finally {
      m(o, !1);
    }
  }
  async function h(g) {
    m(l, g, !0), m(i, ""), await e.onscan(g), m(l, "");
  }
  Ys(t, {
    title: "Where are the new photos?",
    children: (g, _) => {
      var b = ef(), x = v(Fe(b), 2);
      at(
        x,
        17,
        () => n(s) ?? [],
        (E) => E.path,
        (E, H) => {
          var N = Zd(), de = v(d(N), 2), ce = d(de), ve = d(ce), ae = v(ce, 2), le = d(ae), Q = v(de, 2), se = d(Q);
          D(
            (ue, F) => {
              N.disabled = !!n(l), _e(N, "title", n(H).path), P(ve, n(H).label || "Card"), P(le, `${ue ?? ""} · ${F ?? ""} on it`), P(se, n(l) === n(H).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ua(n(H).path, 40),
              () => Vt(n(H).used)
            ]
          ), J("click", N, () => h(n(H).path)), y(E, N);
        },
        (E) => {
          var H = Qd(), N = d(H);
          D(() => P(N, n(s) ? "Put a card in and it will show up here." : "")), y(E, H);
        }
      );
      var p = v(x, 2), w = v(d(p), 2), R = d(w);
      bc(R);
      var T = v(R, 2), C = d(T), L = v(T, 2);
      let K;
      var G = d(L);
      wn(L, (E) => m(c, E), () => n(c));
      var ee = v(p, 2);
      {
        var j = (E) => {
          var H = $d(), N = d(H);
          D(() => P(N, n(i) || r())), y(E, H);
        };
        Z(ee, (E) => {
          (n(i) || r()) && E(j);
        });
      }
      D(
        (E, H) => {
          _e(R, "title", n(a)), T.disabled = n(o), P(C, n(o) ? "Choosing…" : "Choose…"), K = Oe(L, 1, "menu", null, K, E), L.disabled = H, P(G, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Ct("submit", p, (E) => {
        E.preventDefault(), h(n(a));
      }), Yl(R, () => n(a), (E) => m(a, E)), J("click", T, f), y(g, b);
    },
    $$slots: { default: !0 }
  }), ft();
}
bt(["click"]);
var nf = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), rf = /* @__PURE__ */ Tr('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), af = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), sf = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), of = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), lf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), cf = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), uf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), df = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), ff = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function vf(t, e) {
  dt(e, !0);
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
  ], s = /* @__PURE__ */ q(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ q(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ q(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(c) ? Vt(b) : Ke(b), f = /* @__PURE__ */ q(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ q(() => n(f) > 0.05 ? Pu(n(l).left) : ""), g = /* @__PURE__ */ q(() => a.filter(([b]) => b === "new" || e.batch?.counts[b])), _ = /* @__PURE__ */ q(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ q(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ys(t, {
      get title() {
        return n(b);
      },
      children: (x, p) => {
        var w = ff(), R = Fe(w), T = d(R), C = v(R, 2);
        {
          var L = (K) => {
            var G = df(), ee = Fe(G);
            xs(ee, () => n(i), (ue) => {
              var F = nf();
              let z;
              var Y = d(F);
              let ne;
              D(
                (fe) => {
                  z = Oe(F, 1, "track svelte-1p70u5a", null, z, { unknown: e.running && !n(f) }), _e(F, "aria-label", r[n(o)[n(i)]]), _e(F, "aria-valuenow", fe), ne = yt(Y, "", ne, {
                    width: `${(n(f) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(f) === null ? void 0 : Math.round(n(f) * 100)
                ]
              ), y(ue, F);
            });
            var j = v(ee, 2), E = d(j), H = d(E), N = v(E, 2), de = d(N), ce = v(j, 2);
            at(ce, 22, () => n(o), (ue) => ue, (ue, F, z) => {
              var Y = af();
              let ne;
              var fe = d(Y), W = d(fe);
              {
                var pe = (Ne) => {
                  var Ge = rf();
                  y(Ne, Ge);
                };
                Z(W, (Ne) => {
                  n(z) < n(i) && Ne(pe);
                });
              }
              var Ee = v(fe);
              D(() => {
                _e(Y, "aria-current", n(z) === n(i) ? "step" : void 0), ne = Oe(Y, 1, "svelte-1p70u5a", null, ne, {
                  done: n(z) < n(i),
                  now: n(z) === n(i),
                  still: !e.running
                }), P(Ee, ` ${r[F] ?? ""}`);
              }), y(ue, Y);
            });
            var ve = v(ce, 2);
            {
              var ae = (ue) => {
                var F = of(), z = d(F), Y = d(z), ne = d(Y), fe = v(Y), W = d(fe), pe = v(z, 2);
                at(pe, 17, () => n(g), ([Ee, Ne]) => Ee, (Ee, Ne) => {
                  var Ge = /* @__PURE__ */ q(() => _r(n(Ne), 2));
                  let Ae = () => n(Ge)[0], te = () => n(Ge)[1];
                  var we = sf(), Se = d(we), ze = d(Se), je = v(Se), be = d(je);
                  D(
                    (ye) => {
                      Oe(we, 1, hu(Ae()), "svelte-1p70u5a"), P(ze, ye), P(be, te());
                    },
                    [
                      () => e.batch?.files ? Ke(e.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), y(Ee, we);
                }), D(
                  (Ee, Ne) => {
                    P(ne, Ee), P(W, `found${Ne ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? Ke(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${Vt(e.batch.bytes)}` : ""
                  ]
                ), y(ue, F);
              };
              Z(ve, (ue) => {
                n(s) || ue(ae);
              });
            }
            var le = v(ve, 2);
            {
              var Q = (ue) => {
                var F = lf(), z = v(d(F), 2);
                J("click", z, function(...Y) {
                  e.onstop?.apply(this, Y);
                }), y(ue, F);
              }, se = (ue) => {
                var F = uf(), z = d(F);
                let Y;
                var ne = d(z), fe = v(z, 2);
                {
                  var W = (Ee) => {
                    var Ne = cf();
                    J("click", Ne, function(...Ge) {
                      e.oncancel?.apply(this, Ge);
                    }), y(Ee, Ne);
                  };
                  Z(fe, (Ee) => {
                    n(s) || Ee(W);
                  });
                }
                var pe = v(fe, 2);
                D(
                  (Ee) => {
                    Y = Oe(z, 1, "svelte-1p70u5a", null, Y, Ee), P(ne, n(_));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(_)) })
                  ]
                ), J("click", pe, function(...Ee) {
                  e.oncontinue?.apply(this, Ee);
                }), y(ue, F);
              };
              Z(le, (ue) => {
                e.running ? ue(Q) : ue(se, -1);
              });
            }
            D(
              (ue) => {
                P(H, `${ue ?? ""} `), P(de, e.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(K, G);
          };
          Z(C, (K) => {
            e.running !== "drop" && K(L);
          });
        }
        D(
          (K) => {
            _e(R, "title", e.batch?.source), P(T, `${K ?? ""} `);
          },
          [
            () => e.batch ? Ua(e.batch.source, 72) : ""
          ]
        ), y(x, w);
      },
      $$slots: { default: !0 }
    });
  }
  ft();
}
bt(["click"]);
var hf = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), pf = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), gf = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function _f(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(vt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => n(r)?.batch ?? null), i = /* @__PURE__ */ q(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      m(r, await vn.status(), !0), m(a, "");
    } catch (x) {
      m(a, x.message, !0);
    }
  }
  async function u(x) {
    try {
      await x(), await c();
    } catch (p) {
      await c(), m(a, p.message, !0);
    }
  }
  wt(() => {
    const x = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = x ? `${x}…` : p ?? "Add photos";
  }), un(() => {
    let x = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), x = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(x);
  });
  function f() {
    m(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = In(), g = Fe(h);
  {
    var _ = (x) => {
      {
        let p = /* @__PURE__ */ q(() => n(r).error || n(a));
        Jd(x, {
          get batch() {
            return n(l);
          },
          onadd: () => u(vn.add),
          oncancel: () => u(vn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, b = (x) => {
      var p = gf(), w = Fe(p);
      si(w, {});
      var R = v(w, 2), T = d(R);
      {
        var C = (j) => {
          var E = hf(), H = d(E);
          D(() => P(H, n(a) || "Loading…")), y(j, E);
        }, L = (j) => {
          var E = pf();
          y(j, E);
        }, K = (j) => {
          {
            let E = /* @__PURE__ */ q(() => n(a) || n(r).error);
            tf(j, {
              onscan: (H) => u(() => vn.scan(H)),
              get error() {
                return n(E);
              }
            });
          }
        }, G = (j) => {
          td(j, {
            get batch() {
              return n(l);
            },
            onread: f
          });
        }, ee = (j) => {
          {
            let E = /* @__PURE__ */ q(() => n(i) === "start" ? null : n(l)), H = /* @__PURE__ */ q(() => n(a) || n(r).error);
            vf(j, {
              get batch() {
                return n(E);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(H);
              },
              onstop: () => u(vn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? vn.add() : vn.scan()),
              oncancel: () => u(vn.drop)
            });
          }
        };
        Z(T, (j) => {
          n(r) === null ? j(C) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? j(K, 2) : n(i) === "done" && !n(r).running ? j(G, 3) : j(ee, -1) : j(L, 1);
        });
      }
      y(x, p);
    };
    Z(g, (x) => {
      n(i) === "review" && !n(r).running ? x(_) : x(b, -1);
    });
  }
  y(t, h), ft();
}
const Gr = "G:\\photos", jo = [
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
    toRule: (t) => ({ column: "dir_segment", op: "=", value: t.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every extension still kept, with count and bytes. .gif, .webp and .bmp resolve in one click each.",
    heading: ["extension", ""],
    label: (t) => t.key === "" ? "(no extension)" : t.key,
    toRule: (t) => ({ column: "ext", op: "=", value: t.key })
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
    toRule: (t) => t.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : t.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(t.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact-dimension clusters",
    blurb: "Screenshots pile up hard at your screen and phone resolutions. This is what separates 'these 4,000 are all 1920x1080' in one action.",
    heading: ["width x height", ""],
    toRule: (t) => ({ column: "dims", op: "=", value: t.key })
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
    blurb: "The eight trees, then the second level. Accept lumix\\DCIM and usb f\\DCIM (189 GB, pure camera) wholesale; scrutinise the backup trees.",
    heading: ["folder", ""],
    drill: !0,
    toRule: (t, e) => ({
      column: "dir_under",
      op: "=",
      value: e ? `${Gr}\\${e}\\${t.key}` : `${Gr}\\${t.key}`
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
    toRule: (t) => ({ column: "dir_under", op: "=", value: t.key })
  }
];
function oi(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Gr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ws(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function bf(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
function mf(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function li(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && mf(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
var wf = /* @__PURE__ */ A('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), yf = /* @__PURE__ */ A('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), xf = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7">…</div>'), kf = /* @__PURE__ */ A('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Sf = /* @__PURE__ */ A('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Ef = /* @__PURE__ */ A('<div class="line muted svelte-1vgp6n7"> </div>'), Tf = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Mf(t, e) {
  dt(e, !0);
  let r = oe(e, "counts", 3, null), a = oe(e, "files", 3, null), s = oe(e, "filesAt", 3, null), o = oe(e, "stale", 3, !1), l = oe(e, "candidate", 3, null), i = oe(e, "busy", 3, !1);
  const c = /* @__PURE__ */ q(() => r() && l() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var u = Tf(), f = d(u);
  let h;
  var g = v(d(f), 2);
  {
    var _ = (j) => {
      var E = yf(), H = Fe(E), N = d(H), de = d(N), ce = v(N, 2), ve = d(ce), ae = v(ce, 4), le = d(ae), Q = v(ae, 2), se = d(Q), ue = v(H, 2);
      {
        var F = (z) => {
          var Y = wf(), ne = v(d(Y), 2), fe = d(ne), W = v(ne, 2), pe = d(W), Ee = v(W, 4), Ne = d(Ee), Ge = v(Ee, 2), Ae = d(Ge), te = v(Ge, 2), we = d(te);
          D(
            (Se, ze, je, be, ye) => {
              P(fe, `kept ${Se ?? ""}`), P(pe, ze), P(Ne, `excluded ${je ?? ""}`), P(Ae, be), P(we, `${n(c) >= 0 ? "+" : ""}${ye ?? ""} excluded`);
            },
            [
              () => Ke(r().candidate_kept_paths),
              () => Vt(r().candidate_kept_bytes),
              () => Ke(r().candidate_excluded_paths),
              () => Vt(r().candidate_excluded_bytes),
              () => Ke(n(c))
            ]
          ), y(z, Y);
        };
        Z(ue, (z) => {
          l() && z(F);
        });
      }
      D(
        (z, Y, ne, fe) => {
          P(de, `kept ${z ?? ""}`), P(ve, Y), P(le, `excluded ${ne ?? ""}`), P(se, fe);
        },
        [
          () => Ke(r().kept_paths),
          () => Vt(r().kept_bytes),
          () => Ke(r().excluded_paths),
          () => Vt(r().excluded_bytes)
        ]
      ), y(j, E);
    }, b = (j) => {
      var E = xf();
      y(j, E);
    };
    Z(g, (j) => {
      r() ? j(_) : j(b, -1);
    });
  }
  var x = v(f, 2);
  let p;
  var w = d(x), R = v(d(w), 3), T = d(R), C = v(R, 2);
  {
    var L = (j) => {
      var E = kf();
      y(j, E);
    };
    Z(C, (j) => {
      o() && a() && a() !== "loading" && j(L);
    });
  }
  var K = v(w, 2);
  {
    var G = (j) => {
      var E = Sf(), H = Fe(E);
      let N;
      var de = d(H), ce = d(de), ve = v(de, 2), ae = d(ve), le = v(ve, 4), Q = d(le), se = v(le, 2), ue = d(se), F = v(H, 2), z = d(F);
      D(
        (Y, ne, fe, W) => {
          N = Oe(H, 1, "line svelte-1vgp6n7", null, N, { outdated: o() }), P(ce, `kept ${Y ?? ""}`), P(ae, ne), P(Q, `excluded ${fe ?? ""}`), P(ue, W), P(z, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ke(a().kept_files),
          () => Vt(a().kept_bytes),
          () => Ke(a().excluded_files),
          () => Vt(a().excluded_bytes)
        ]
      ), y(j, E);
    }, ee = (j) => {
      var E = Ef(), H = d(E);
      D(() => P(H, a() === "loading" ? "counting…" : "not counted yet")), y(j, E);
    };
    Z(K, (j) => {
      a() && a() !== "loading" ? j(G) : j(ee, -1);
    });
  }
  D(() => {
    h = Oe(f, 1, "block svelte-1vgp6n7", null, h, { busy: i() }), p = Oe(x, 1, "block svelte-1vgp6n7", null, p, { busy: a() === "loading" }), R.disabled = a() === "loading", P(T, a() === "loading" ? "counting…" : "recount");
  }), J("click", R, function(...j) {
    e.onfiles?.apply(this, j);
  }), y(t, u), ft();
}
bt(["click"]);
let Io = "";
var Af = /* @__PURE__ */ A('<span class="badge"> </span>'), Rf = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Pf = /* @__PURE__ */ A('<button class="link">Clear</button>'), Cf = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Of = /* @__PURE__ */ A('<span class="n"> </span>'), Nf = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Lf = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), jf = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), If = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function zf(t, e) {
  dt(e, !0);
  let r = oe(e, "dimensions", 19, () => []), a = oe(e, "filters", 19, () => ({})), s = oe(e, "onfilter", 3, () => {
  });
  const o = 20, l = {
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
  }, i = (L) => {
    const [K, G] = [
      l[r()[L - 1]?.name],
      l[r()[L].name]
    ];
    return K !== void 0 && G !== void 0 && K !== G;
  };
  let c = /* @__PURE__ */ $(vt(Io)), u = /* @__PURE__ */ $("");
  const f = (L) => a()[L] ?? [], h = /* @__PURE__ */ q(() => r().find((L) => L.name === n(c)) ?? r().find((L) => f(L.name).length > 0) ?? r().find((L) => L.options.length > 3) ?? // a list worth a look
  r()[0]), g = /* @__PURE__ */ q(() => n(u).trim().toLowerCase().split(/\s+/)), _ = /* @__PURE__ */ q(() => (n(h)?.options ?? []).filter((L) => n(g).every((K) => L.label.toLowerCase().includes(K))));
  function b(L) {
    m(c, Io = L, !0), m(u, "");
  }
  function x(L) {
    L.key !== "Escape" || !n(u) || (L.preventDefault(), L.stopPropagation(), m(u, ""));
  }
  function p(L) {
    const K = f(n(h).name);
    s()(n(h).name, K.includes(L) ? K.filter((G) => G !== L) : [...K, L]);
  }
  var w = If(), R = d(w);
  at(R, 23, r, (L) => L.name, (L, K, G, ee) => {
    const j = /* @__PURE__ */ q(() => f(n(K).name).length);
    var E = Rf();
    let H;
    var N = d(E), de = d(N), ce = v(N, 2);
    {
      var ve = (ae) => {
        var le = Af(), Q = d(le);
        D(() => P(Q, n(j))), y(ae, le);
      };
      Z(ce, (ae) => {
        n(j) && ae(ve);
      });
    }
    D(
      (ae) => {
        H = Oe(E, 1, "item kind svelte-19tg5h7", null, H, ae), _e(E, "aria-selected", n(K) === n(h)), _e(E, "data-current", n(K) === n(h)), P(de, n(K).title);
      },
      [
        () => ({
          here: n(K) === n(h),
          starts: i(n(G))
        })
      ]
    ), J("click", E, () => b(n(K).name)), y(L, E);
  });
  var T = v(R, 2);
  {
    var C = (L) => {
      var K = jf(), G = d(K), ee = d(G), j = d(ee), E = v(ee, 2);
      {
        var H = (ae) => {
          var le = Pf();
          J("click", le, () => s()(n(h).name, [])), y(ae, le);
        }, N = /* @__PURE__ */ q(() => f(n(h).name).length);
        Z(E, (ae) => {
          n(N) && ae(H);
        });
      }
      var de = v(G, 2);
      {
        var ce = (ae) => {
          var le = Cf();
          D(() => _e(le, "aria-label", `Search ${n(h).title ?? ""}`)), J("keydown", le, x), Yl(le, () => n(u), (Q) => m(u, Q)), y(ae, le);
        };
        Z(de, (ae) => {
          n(h).options.length > o && ae(ce);
        });
      }
      var ve = v(de, 2);
      at(
        ve,
        21,
        () => n(_),
        (ae) => ae.value,
        (ae, le) => {
          const Q = /* @__PURE__ */ q(() => f(n(h).name).includes(n(le).value));
          var se = Nf();
          let ue;
          var F = v(d(se), 2), z = d(F), Y = v(F, 2);
          {
            var ne = (fe) => {
              var W = Of(), pe = d(W);
              D((Ee) => P(pe, Ee), [() => Ke(n(le).count)]), y(fe, W);
            };
            Z(Y, (fe) => {
              n(le).count !== null && fe(ne);
            });
          }
          D(() => {
            ue = Oe(se, 1, "item", null, ue, { on: n(Q) }), _e(se, "aria-checked", n(Q)), _e(se, "title", n(le).label), P(z, n(le).label);
          }), J("click", se, () => p(n(le).value)), y(ae, se);
        },
        (ae) => {
          var le = Lf(), Q = d(le);
          D((se) => P(Q, se), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(ae, le);
        }
      ), D(() => {
        _e(K, "aria-label", n(h).title), P(j, n(h).title);
      }), y(L, K);
    };
    Z(T, (L) => {
      n(h) && L(C);
    });
  }
  y(t, w), ft();
}
bt(["click", "keydown"]);
var Df = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Sa(t, e) {
  dt(e, !0);
  let r = oe(e, "left", 3, 0), a = /* @__PURE__ */ $(null);
  un(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Df();
  let o;
  var l = d(s);
  Ha(l, () => e.children), wn(s, (i) => m(a, i), () => n(a)), Ut(s, (i) => Yt?.(i)), D(() => {
    _e(s, "aria-label", e.label), o = yt(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    Xl?.apply(this, i);
  }), Wr(1, s, () => Da, () => ({ duration: 180 })), Wr(2, s, () => Da, () => ({ duration: 110 })), y(t, s), ft();
}
bt(["keydown"]);
const ii = "photos.stack", Gs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ss = { on: !0, look: Gs[0].value, level: null };
function Ff(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...ss };
  }
  return e === null || typeof e != "object" ? { ...ss } : {
    on: e.on !== !1,
    look: Gs.some((r) => r.value === e.look) ? e.look : ss.look,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function qf() {
  return Ff(localStorage.getItem(ii));
}
function zo({ on: t, look: e, level: r }) {
  const a = { on: t, look: e, level: r };
  return localStorage.setItem(ii, JSON.stringify(a)), a;
}
function Bf(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function Do(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Hf = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Uf = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Kf = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Yf = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Wf = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Gf = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Xf = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Vf(t, e) {
  dt(e, !0);
  let r = oe(e, "offered", 3, null), a = oe(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(e, "none", 3, !1), o = oe(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => r()?.levels ?? []), i = /* @__PURE__ */ q(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(T) {
    const C = { ...e.stacking, ...T };
    a().photos > 0 ? m(c, C, !0) : o()(C);
  }
  function f(T) {
    T !== n(i) && u({ level: T === r().default ? null : T });
  }
  var h = Xf(), g = d(h), _ = v(d(g), 2);
  let b;
  var x = v(g, 2);
  {
    var p = (T) => {
      var C = Wf(), L = Fe(C), K = v(d(L), 2);
      at(K, 21, () => Gs, (H) => H.value, (H, N) => {
        var de = Hf();
        let ce;
        var ve = d(de), ae = v(ve);
        D(() => {
          ce = Oe(de, 1, "look svelte-qfl0n1", null, ce, { on: e.stacking.look === n(N).value }), _e(de, "aria-checked", e.stacking.look === n(N).value), Oe(ve, 1, `mini ${n(N).value ?? ""}`, "svelte-qfl0n1"), P(ae, ` ${n(N).label ?? ""}`);
        }), J("click", de, () => o()({ ...e.stacking, look: n(N).value })), y(H, de);
      });
      var G = v(L, 2);
      {
        var ee = (H) => {
          var N = Kf(), de = v(d(N), 2);
          at(de, 21, () => n(l), (ce) => ce.value, (ce, ve) => {
            var ae = Uf();
            let le;
            var Q = d(ae);
            D(() => {
              le = Oe(ae, 1, "segment svelte-qfl0n1", null, le, { on: n(ve).value === n(i) }), _e(ae, "aria-checked", n(ve).value === n(i)), P(Q, n(ve).label);
            }), J("click", ae, () => f(n(ve).value)), y(ce, ae);
          }), y(H, N);
        };
        Z(G, (H) => {
          n(l).length && H(ee);
        });
      }
      var j = v(G, 2);
      {
        var E = (H) => {
          var N = Yf();
          y(H, N);
        };
        Z(j, (H) => {
          s() && H(E);
        });
      }
      y(T, C);
    };
    Z(x, (T) => {
      e.stacking.on && T(p);
    });
  }
  var w = v(x, 2);
  {
    var R = (T) => {
      var C = Gf(), L = d(C), K = d(L), G = v(L, 2), ee = d(G), j = v(ee, 2);
      D(
        (E) => P(K, `This clears your selection of ${E ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Ke(a().photos)]
      ), J("click", ee, () => m(c, null)), J("click", j, () => {
        const E = n(c);
        m(c, null), o()(E);
      }), y(T, C);
    };
    Z(w, (T) => {
      n(c) && T(R);
    });
  }
  D(() => {
    _e(g, "aria-checked", e.stacking.on), b = Oe(_, 1, "switch svelte-qfl0n1", null, b, { on: e.stacking.on });
  }), J("click", g, () => u({ on: !e.stacking.on })), y(t, h), ft();
}
bt(["click"]);
var Jf = /* @__PURE__ */ A('<span class="badge"> </span>'), Zf = /* @__PURE__ */ A("Filters<!>", 1), Qf = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), $f = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), ev = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), tv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), nv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), rv = /* @__PURE__ */ A("<div><!> <!></div>"), av = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), sv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ov = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), lv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), iv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), cv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), uv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), dv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), fv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), vv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function hv(t, e) {
  dt(e, !0);
  const r = (re, me = Sn, Te) => {
    let ke = /* @__PURE__ */ Ls(() => Li(Te?.(), !1));
    var Re = Qf();
    let Me;
    var Pe = d(Re);
    {
      var xe = (Be) => {
        var Ye = An();
        D(() => P(Ye, n(se))), y(Be, Ye);
      }, De = (Be) => {
        var Ye = Zf(), Ue = v(Fe(Ye));
        {
          var Qe = (We) => {
            var xt = Jf(), kt = d(xt);
            D(() => P(kt, n(ue))), y(We, xt);
          };
          Z(Ue, (We) => {
            n(ue) && We(Qe);
          });
        }
        y(Be, Ye);
      }, He = (Be) => {
        var Ye = An();
        D(() => P(Ye, l().on ? "Stacks" : "Stacks off")), y(Be, Ye);
      };
      Z(Pe, (Be) => {
        me() === "sort" ? Be(xe) : me() === "filters" ? Be(De, 1) : Be(He, -1);
      });
    }
    D(() => {
      Me = Oe(Re, 1, "menu svelte-zne36e", null, Me, { open: n(E) === me(), on: n(ke) }), _e(Re, "aria-expanded", n(E) === me());
    }), J("click", Re, (Be) => Ee(me(), Be)), y(re, Re);
  };
  let a = oe(e, "facets", 3, null), s = oe(e, "filters", 19, () => ({})), o = oe(e, "sort", 3, "newest"), l = oe(e, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = oe(e, "total", 3, null), c = oe(e, "tiles", 3, null), u = oe(e, "stacked", 3, null), f = oe(e, "loading", 3, !1), h = oe(e, "day", 3, null), g = oe(e, "selecting", 3, !1), _ = oe(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(e, "onfilter", 3, () => {
  }), x = oe(e, "onsort", 3, () => {
  }), p = oe(e, "onstack", 3, () => {
  }), w = oe(e, "onclear", 3, () => {
  }), R = oe(e, "onday", 3, () => {
  }), T = oe(e, "onleaveday", 3, () => {
  }), C = oe(e, "onselecting", 3, () => {
  }), L = oe(e, "oncopy", 3, () => {
  }), K = oe(e, "ondeselect", 3, () => {
  }), G = oe(e, "onstackthese", 3, null), ee = oe(e, "fixing", 3, !1), j = oe(e, "ontriage", 3, () => {
  }), E = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), H = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(0), de = /* @__PURE__ */ $(null);
  const ce = /* @__PURE__ */ q(() => c() ?? i()), ve = /* @__PURE__ */ q(() => l().on ? u() ?? 0 : 0), ae = ({ options: re }) => re.length > 1 || re.length === 1 && re[0].count < a().total, le = /* @__PURE__ */ q(() => (a()?.dimensions ?? []).filter((re) => ae(re) || s()[re.name]?.length)), Q = /* @__PURE__ */ q(() => a()?.sorts ?? []), se = /* @__PURE__ */ q(() => n(Q).find((re) => re.value === o())?.label ?? o()), ue = /* @__PURE__ */ q(() => Object.values(s()).reduce((re, me) => re + me.length, 0)), F = /* @__PURE__ */ q(() => n(le).flatMap((re) => (s()[re.name] ?? []).map((me) => ({
    dimension: re.name,
    value: me,
    title: re.title,
    label: re.options.find((Te) => Te.value === me)?.label ?? String(me)
  }))));
  function z(re) {
    b()(re.dimension, s()[re.dimension].filter((me) => me !== re.value));
  }
  let Y = /* @__PURE__ */ $(!1);
  const ne = /* @__PURE__ */ q(() => n(E) === "filters" ? n(Y) : n(F).length > 0), fe = { sort: 216, filters: 540, stacks: 304, more: 176 }, W = /* @__PURE__ */ q(() => Math.min(fe[n(E)] ?? 0, n(N))), pe = /* @__PURE__ */ q(() => Math.max(0, Math.min((n(de)?.offsetLeft ?? 0) - 12, n(N) - n(W))));
  function Ee(re, me) {
    m(de, me.currentTarget, !0), m(Y, n(F).length > 0), m(E, n(E) === re ? "" : re, !0);
  }
  function Ne() {
    m(E, ""), n(de)?.focus({ preventScroll: !0 });
  }
  function Ge(re) {
    re.key === "Escape" && n(E) && Ne();
  }
  function Ae(re) {
    n(E) && !re.target.closest(".popover, [aria-haspopup]") && m(E, "");
  }
  function te(re) {
    n(E) && !re.target.closest(".popover, [aria-haspopup]") && m(E, "");
  }
  wt(() => {
    h()?.day, m(E, "");
  }), un(() => {
    const re = new ResizeObserver(([me]) => {
      const Te = Math.round(me.borderBoxSize?.[0]?.blockSize ?? me.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Te + "px");
    });
    return re.observe(n(H)), () => {
      re.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var we = vv();
  Ct("keydown", Jt, Ge), Ct("pointerdown", Jt, Ae), Ct("focusin", Jt, te);
  var Se = Fe(we), ze = d(Se), je = d(ze);
  let be;
  var ye = d(je), Le = d(ye), Xe = v(ye, 2), $e = d(Xe), rt = v(Xe, 2);
  {
    var lt = (re) => {
      var me = $f(), Te = v(Fe(me), 2), ke = d(Te), Re = v(Te, 2), Me = d(Re);
      D(
        (Pe) => {
          P(ke, Pe), P(Me, n(ve) === 1 ? "stack" : "stacks");
        },
        [() => Ke(n(ve))]
      ), y(re, me);
    };
    Z(rt, (re) => {
      n(ve) && re(lt);
    });
  }
  Ut(je, (re) => Yt?.(re));
  var st = v(ze, 2), et = d(st);
  let it;
  var ht = d(et);
  {
    var ct = (re) => {
      var me = ev(), Te = Fe(me), ke = d(Te), Re = v(Te, 2), Me = d(Re), Pe = v(Me, 2), xe = d(Pe), De = v(Pe, 2), He = v(Re, 2), Be = d(He);
      r(Be, () => "stacks", () => !l().on);
      var Ye = v(Be, 2);
      Cs(Ye, {}), D(
        (Ue, Qe, We) => {
          _e(Me, "title", Ue), Me.disabled = !h().previous, P(xe, Qe), _e(De, "title", We), De.disabled = !h().next;
        },
        [
          () => h().previous ? Fr(h().previous) : "No earlier photos",
          () => Fr(h().day),
          () => h().next ? Fr(h().next) : "No later photos"
        ]
      ), J("click", ke, () => T()()), J("click", Me, () => R()(h().previous)), J("click", De, () => R()(h().next)), y(re, me);
    }, Ot = (re) => {
      var me = av(), Te = Fe(me), ke = d(Te);
      r(ke, () => "sort");
      var Re = v(ke, 2);
      r(Re, () => "filters", () => n(ue) > 0);
      var Me = v(Re, 2);
      r(Me, () => "stacks", () => !l().on);
      var Pe = v(Me, 2);
      let xe;
      var De = v(Pe, 2);
      {
        var He = (We) => {
          var xt = rv();
          let kt;
          var Nt = d(xt);
          at(Nt, 17, () => n(F), (jt) => jt.dimension + " " + jt.value, (jt, mt) => {
            var It = tv(), M = d(It), B = d(M);
            D(() => {
              _e(It, "title", `${n(mt).title ?? ""}: ${n(mt).label ?? ""}`), _e(It, "aria-label", `Remove ${n(mt).title ?? ""}: ${n(mt).label ?? ""}`), P(B, n(mt).label);
            }), J("click", It, () => z(n(mt))), y(jt, It);
          });
          var St = v(Nt, 2);
          {
            var qt = (jt) => {
              var mt = nv();
              J("click", mt, () => w()()), y(jt, mt);
            };
            Z(St, (jt) => {
              n(F).length > 1 && jt(qt);
            });
          }
          D(() => kt = Oe(xt, 1, "chips svelte-zne36e", null, kt, { waiting: !n(ne) })), y(We, xt);
        };
        Z(De, (We) => {
          (n(F).length || n(ne)) && We(He);
        });
      }
      var Be = v(Te, 2), Ye = d(Be);
      Cs(Ye, {});
      var Ue = v(Ye, 2);
      let Qe;
      D(() => {
        xe = Oe(Pe, 1, "menu svelte-zne36e", null, xe, { on: g() }), _e(Pe, "aria-checked", g()), Qe = Oe(Ue, 1, "menu round svelte-zne36e", null, Qe, { open: n(E) === "more" }), _e(Ue, "aria-expanded", n(E) === "more");
      }), J("click", Pe, () => C()(!g())), J("click", Ue, (We) => Ee("more", We)), y(re, me);
    };
    Z(ht, (re) => {
      h() ? re(ct) : re(Ot, -1);
    });
  }
  Ut(et, (re) => Yt?.(re));
  var Mt = v(et, 2);
  {
    var Gt = (re) => {
      Sa(re, {
        label: "Sort",
        get left() {
          return n(pe);
        },
        get width() {
          return n(W);
        },
        children: (me, Te) => {
          var ke = ov();
          at(ke, 23, () => n(Q), (Re) => Re.value, (Re, Me, Pe) => {
            var xe = sv();
            let De;
            var He = d(xe), Be = d(He);
            D(() => {
              De = Oe(xe, 1, "item svelte-zne36e", null, De, {
                pair: n(Pe) > 0 && n(Pe) % 2 === 0,
                on: n(Me).value === o()
              }), _e(xe, "aria-checked", n(Me).value === o()), _e(xe, "data-current", n(Me).value === o()), P(Be, n(Me).label);
            }), J("click", xe, () => {
              x()(n(Me).value), Ne();
            }), y(Re, xe);
          }), y(me, ke);
        },
        $$slots: { default: !0 }
      });
    }, I = (re) => {
      Sa(re, {
        label: "Filters",
        get left() {
          return n(pe);
        },
        get width() {
          return n(W);
        },
        children: (me, Te) => {
          zf(me, {
            get dimensions() {
              return n(le);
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
    }, U = (re) => {
      Sa(re, {
        label: "Stacks",
        get left() {
          return n(pe);
        },
        get width() {
          return n(W);
        },
        children: (me, Te) => {
          {
            let ke = /* @__PURE__ */ q(() => a()?.stacking), Re = /* @__PURE__ */ q(() => !f() && i() !== null && i() === c());
            Vf(me, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(ke);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Re);
              },
              get onstack() {
                return p();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ge = (re) => {
      Sa(re, {
        label: "More",
        get left() {
          return n(pe);
        },
        get width() {
          return n(W);
        },
        children: (me, Te) => {
          var ke = lv(), Re = d(ke), Me = v(Re, 2);
          J("click", Re, () => location.assign("/add")), J("click", Me, () => j()()), y(me, ke);
        },
        $$slots: { default: !0 }
      });
    };
    Z(Mt, (re) => {
      n(E) === "sort" ? re(Gt) : n(E) === "filters" ? re(I, 1) : n(E) === "stacks" ? re(U, 2) : n(E) === "more" && re(ge, 3);
    });
  }
  wn(Se, (re) => m(H, re), () => n(H));
  var Ie = v(Se, 2);
  {
    var tt = (re) => {
      var me = fv(), Te = d(me);
      {
        var ke = (Me) => {
          var Pe = uv(), xe = Fe(Pe), De = d(xe), He = d(De), Be = v(De, 2), Ye = d(Be), Ue = v(Be, 2);
          {
            var Qe = (St) => {
              var qt = iv(), jt = v(Fe(qt), 2), mt = d(jt), It = v(jt, 2), M = d(It);
              D(
                (B) => {
                  P(mt, B), P(M, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => Ke(_().stacks)]
              ), y(St, qt);
            };
            Z(Ue, (St) => {
              _().stacks && St(Qe);
            });
          }
          var We = v(xe, 2);
          {
            var xt = (St) => {
              var qt = cv();
              D(() => qt.disabled = ee()), J("click", qt, () => G()()), y(St, qt);
            };
            Z(We, (St) => {
              G() && St(xt);
            });
          }
          var kt = v(We, 2), Nt = v(kt, 2);
          D(
            (St) => {
              P(He, St), P(Ye, _().photos === 1 ? "photo" : "photos");
            },
            [() => Ke(_().photos)]
          ), J("click", kt, () => L()()), J("click", Nt, () => K()()), y(Me, Pe);
        }, Re = (Me) => {
          var Pe = dv(), xe = v(Fe(Pe), 2);
          J("click", xe, () => C()(!1)), y(Me, Pe);
        };
        Z(Te, (Me) => {
          _().photos ? Me(ke) : Me(Re, -1);
        });
      }
      Ut(me, (Me) => Yt?.(Me)), y(re, me);
    };
    Z(Ie, (re) => {
      g() && !h() && re(tt);
    });
  }
  D(
    (re) => {
      be = Oe(je, 1, "glass lifts tally svelte-zne36e", null, be, { paired: l().on, loading: f() }), _e(je, "aria-busy", f()), P(Le, re), P($e, n(ce) === 1 ? "photo" : "photos"), it = Oe(et, 1, "glass lifts bar svelte-zne36e", null, it, { chipped: n(ne) });
    },
    [() => n(ce) === null ? "…" : Ke(n(ce))]
  ), Sr(st, "clientWidth", (re) => m(N, re)), y(t, we), ft();
}
bt(["click"]);
const pv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Fo = "That photo is no longer in the library.", qo = "The file for that photo is not where it should be.", gv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Fo,
  "/api/reveal 404": Fo,
  "/api/reveal 403": qo,
  "/api/reveal 409": qo
};
function _v(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = pv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: gv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function bv(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function mv(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (K) => Math.sqrt(K) * 120, easing: l = bv } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, f] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, f /= t.clientHeight;
  var h = wv(t), g = t.clientWidth / r.width / h, _ = t.clientHeight / r.height / h, b = e.left + e.width * u, x = e.top + e.height * f, p = r.left + r.width * u, w = r.top + r.height * f, R = (b - p) * g, T = (x - w) * _, C = e.width / r.width, L = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(R * R + T * T)) : o,
    easing: l,
    css: (K, G) => {
      var ee = G * R, j = G * T, E = K + G * C, H = K + G * L;
      return `transform: ${c} translate(${ee}px, ${j}px) scale(${E}, ${H});`;
    }
  };
}
function wv(t) {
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
function yv(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function xv(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function kv(t) {
  return { action: "remove", photos: [t.s] };
}
function Sv(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Ev(t) {
  return t?.endsWith("-alone") ?? !1;
}
const pn = 4, ua = 220, Tv = 340, Xs = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Mv = 3;
function ci(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (Xs[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function va(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
function Av(t, e, r, a, s, o) {
  let l = e;
  for (; l < t.length; ) {
    let i = l, c = 0, u = 0, f = 1 / 0;
    for (; i < t.length && (c += va(t[i]), u += va(t[i]) * ci(o, t[i]), i++, f = (r - pn * (i - l - 1) + u) / c, !(f <= ua)); )
      ;
    if (f > ua && !a) break;
    s(l, i, Math.round(f > Tv ? ua : f)), l = i;
  }
  return l;
}
function Vs(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    const i = ci(a, e[l]), c = Math.round(va(e[l]) * (t.height - i)), u = l === t.to - 1 && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + pn;
  }
  return s;
}
function Rv(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function Pv(t, e, r, a) {
  const { steps: s, lean: o } = Xs[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const f = 1 - 2 * i * l / r, h = (g) => ({ y: -g - a * (1 - f) / 2, s: f });
    return { rest: h(i), open: h(i + Mv * (u + 1) / e) };
  });
}
function os(t, e, r, a, s) {
  const o = vr(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Vs(c, e, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function vr(t, e, r) {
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
const Cv = 25;
function Bo(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = va(o) * r;
    s + pn + l > e && (a.push([]), s = -pn), a.at(-1).push(l), s += pn + l;
  }
  return a;
}
function Ho(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(va)));
  const o = (f) => {
    const h = Bo(t, e, f).length;
    return h * f + pn * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let f = 0; f < Cv && a < s; f++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = Bo(t, e, a), i = (f) => f.reduce((h, g) => h + g, 0) + pn * (f.length - 1), c = (e - Math.max(...l.map(i))) / 2, u = (r - l.length * a - pn * (l.length - 1)) / 2;
  return l.flatMap((f, h) => {
    let g = c;
    return f.map((_) => {
      const b = {
        x: Math.round(g),
        y: Math.round(u + h * (a + pn)),
        w: Math.round(_),
        h: Math.round(a)
      };
      return g += _ + pn, b;
    });
  });
}
function Uo(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Ov(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const ls = (t) => {
  var e = Nv();
  y(t, e);
};
var Nv = /* @__PURE__ */ Tr('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Lv = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), jv = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Iv = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), zv = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Dv = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Fv = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), qv = /* @__PURE__ */ A("<div><!> <!></div>"), Bv = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Hv = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Uv = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Kv = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Yv = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Wv = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Gv(t, e) {
  dt(e, !0);
  const r = (S, O = Sn) => {
    var X = Lv(), ie = Fe(X), Ce = v(ie, 2);
    let Ve;
    D(
      (_t) => {
        _e(ie, "src", `/t/${O().s ?? ""}.webp`), _e(Ce, "src", `/d/${O().s ?? ""}.webp`), _e(Ce, "decoding", n(Q) >= 0 ? "sync" : "async"), Ve = Oe(Ce, 1, "svelte-5g1i2z", null, Ve, _t);
      },
      [() => ({ loaded: n(de).has(O().id) })]
    ), Ct("load", Ce, () => m(de, new Set(n(de)).add(O().id), !0)), y(S, X);
  };
  let a = oe(e, "frames", 19, () => []), s = oe(e, "cover", 3, null), o = oe(e, "origin", 3, null), l = oe(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(e, "caption", 3, async () => null), c = oe(e, "onsameday", 3, null), u = oe(e, "name", 3, null), f = oe(e, "onfix", 3, () => {
  }), h = oe(e, "fixing", 3, !1), g = oe(e, "still", 3, !1), _ = oe(e, "back", 3, !1), b = oe(e, "forward", 3, !1), x = oe(e, "onstep", 3, () => {
  }), p = oe(e, "onreveal", 3, () => {
  }), w = oe(e, "onclose", 3, () => {
  }), R = /* @__PURE__ */ $(vt(document.documentElement.clientWidth)), T = /* @__PURE__ */ $(vt(document.documentElement.clientHeight));
  const C = 84, L = 44, K = /* @__PURE__ */ q(() => n(R) < 640), G = /* @__PURE__ */ q(() => n(K) ? 64 : 28), ee = /* @__PURE__ */ q(() => n(K) ? 12 : 72), j = /* @__PURE__ */ q(() => a().length > 1), E = /* @__PURE__ */ q(() => n(j) ? `${a().length} photos in this stack` : "One photo"), H = /* @__PURE__ */ q(() => a().findIndex((S) => S.id === s()));
  let N = /* @__PURE__ */ $(null), de = /* @__PURE__ */ $(vt(/* @__PURE__ */ new Set()));
  const ce = /* @__PURE__ */ q(() => Math.max(0, n(R) - n(ee) * 2)), ve = /* @__PURE__ */ q(() => Math.max(0, n(T) - n(G) - C)), ae = /* @__PURE__ */ q(() => Ho(a(), n(ce), n(ve)));
  let le = /* @__PURE__ */ $(null);
  const Q = /* @__PURE__ */ q(() => Ov(a(), n(le))), se = /* @__PURE__ */ q(() => n(ae).map((S, O) => O === n(Q) ? Ho([a()[O]], n(ce), n(ve))[0] : S)), ue = /* @__PURE__ */ q(() => n(Q) >= 0 ? `${n(Q) + 1} of ${a().length}` : `${a().length} photos`), F = /* @__PURE__ */ q(() => a()[n(Q) >= 0 ? n(Q) : Math.max(0, n(H))]);
  function z(S, O, X) {
    const ie = S.id === s() || X === n(Q) ? o() : l().get(S.id);
    return ie ? Uo(
      {
        x: ie.left - n(ee),
        y: ie.top - n(ne) - n(G),
        w: ie.width,
        h: ie.height
      },
      O
    ) : null;
  }
  let Y = window.scrollY, ne = /* @__PURE__ */ $(0);
  wt(() => {
    o(), Y = window.scrollY;
  });
  let fe = /* @__PURE__ */ $(null);
  const W = /* @__PURE__ */ q(() => n(F)?.id);
  wt(() => {
    const S = n(W);
    let O = !0;
    const X = setTimeout(
      async () => {
        const ie = await i()(S);
        O && m(fe, ie, !0);
      },
      90
    );
    return () => {
      O = !1, clearTimeout(X);
    };
  });
  const pe = 220, Ee = 110, Ne = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ge = /* @__PURE__ */ $(null), Ae = null, te = 0;
  const we = (S) => n(N)?.querySelectorAll(".frame")[S];
  function Se() {
    Ae?.cancel(), Ae = null, m(Ge, null);
  }
  async function ze(S, O) {
    const X = n(N).querySelector(".frames").getBoundingClientRect(), ie = we(S).getBoundingClientRect();
    if (Se(), m(le, O, !0), Ne() || (m(Ge, a()[S].id, !0), await lr(), !n(
      N
      // closed meanwhile
    ))) return;
    const Ce = {
      x: ie.left - X.left,
      y: ie.top - X.top,
      w: ie.width,
      h: ie.height
    }, Ve = we(S)?.animate({ transform: [Uo(Ce, n(se)[S]) ?? "none", "none"] }, {
      duration: pe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ve) return Se();
    Ae = Ve, Ve.onfinish = () => Ae === Ve && Se();
  }
  let je = !1;
  function be(S, O) {
    n(et) || (je = O, ze(S, { id: a()[S].id, at: S }), n(N).focus({ preventScroll: !0 }));
  }
  async function ye() {
    const S = n(Q);
    await ze(S, null), je && n(N) && we(S)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Le(S) {
    const O = n(Q) + S;
    O < 0 || O >= a().length || (Se(), m(le, { id: a()[O].id, at: O }, !0));
  }
  wt(() => {
    n(Q), a().length < 2 && m(le, null), lr().then(() => {
      document.activeElement === document.body && n(N)?.focus({ preventScroll: !0 });
    });
  });
  const Xe = 1600;
  let $e = /* @__PURE__ */ $(!1), rt = 0;
  function lt() {
    m($e, !1), clearTimeout(rt), rt = setTimeout(() => m($e, !0), Xe);
  }
  const st = 220;
  let et = /* @__PURE__ */ $(!1), it = 0;
  function ht() {
    n(et) || (Se(), m(ne, window.scrollY - Y), m(et, !0), it = setTimeout(w(), st));
  }
  function ct(S, O = !1) {
    if (n(et)) return;
    if (n(Q) < 0) {
      x()(S, O);
      return;
    }
    const X = performance.now();
    O && X - te < Ee || (te = X, Le(S));
  }
  function Ot(S) {
    const O = [...n(N).querySelectorAll("button:not(:disabled)")].filter((Ce) => Ce.checkVisibility({ visibilityProperty: !0 })), X = O.indexOf(document.activeElement), ie = X >= 0 || document.activeElement === n(N);
    (S.shiftKey ? X > 0 : ie && X < O.length - 1) || (S.preventDefault(), O.at(S.shiftKey ? -1 : 0)?.focus());
  }
  function Mt(S) {
    if (!(S.altKey || S.ctrlKey || S.metaKey)) {
      if (S.key === "Tab") {
        Ot(S);
        return;
      }
      if (S.key === "Escape") {
        n(Q) >= 0 && !n(et) ? ye() : ht();
        return;
      }
      if ((S.key === "Enter" || S.key === " ") && S.target === n(N)) {
        if (S.preventDefault(), S.repeat || !n(j)) return;
        n(Q) >= 0 ? ye() : be(Math.max(0, n(H)), !1);
        return;
      }
      S.key !== "ArrowLeft" && S.key !== "ArrowRight" || (S.preventDefault(), ct(S.key === "ArrowLeft" ? -1 : 1, S.repeat));
    }
  }
  function Gt(S) {
    S.button !== 0 || !n(N).contains(S.target) || S.target.closest(".frame, .lane, .actions") || ht();
  }
  un(() => (n(N)?.focus(), lt(), () => {
    Ae?.cancel(), clearTimeout(rt), clearTimeout(it);
  }));
  var I = Wv();
  Ct("keydown", Jt, Mt), Ct("pointerdown", Jt, Gt), Ct("pointermove", Jt, lt);
  let U;
  yt(I, "", {}, { "--leave": "220ms" });
  var ge = d(I);
  let Ie, tt;
  at(ge, 31, a, (S) => S.id, (S, O, X) => {
    var ie = qv();
    let Ce, Ve;
    var _t = d(ie);
    {
      var Lt = (Bt) => {
        var qe = jv(), pt = d(qe);
        r(pt, () => n(O)), D(() => _e(qe, "aria-label", n(X) === n(Q) ? "Back to the whole stack" : `Enlarge photo ${n(X) + 1} of ${a().length}${n(X) === n(H) ? ", the cover" : ""}`)), J("click", qe, (Pn) => n(X) === n(Q) ? ye() : be(n(X), Pn.detail === 0)), y(Bt, qe);
      }, yn = (Bt) => {
        var qe = Iv(), pt = d(qe);
        r(pt, () => n(O)), y(Bt, qe);
      };
      Z(_t, (Bt) => {
        n(j) ? Bt(Lt) : Bt(yn, -1);
      });
    }
    var ir = v(_t, 2);
    {
      var cr = (Bt) => {
        var qe = Fv();
        let pt;
        var Pn = d(qe);
        {
          var Vn = (Jn) => {
            var Zn = zv(), Zr = d(Zn);
            ls(Zr), y(Jn, Zn);
          }, ma = (Jn) => {
            var Zn = Dv(), Zr = d(Zn);
            ls(Zr), J("click", Zn, () => f()("cover", n(O))), y(Jn, Zn);
          };
          Z(Pn, (Jn) => {
            n(X) === n(H) ? Jn(Vn) : Jn(ma, -1);
          });
        }
        var Jr = v(Pn, 2);
        D(() => pt = Oe(qe, 1, "tools svelte-5g1i2z", null, pt, {
          small: n(se)[n(X)].w < 264,
          tiny: n(se)[n(X)].w < 130
        })), J("click", Jr, () => f()("remove", n(O))), y(Bt, qe);
      };
      Z(ir, (Bt) => {
        n(j) && u() && Bt(cr);
      });
    }
    D(
      (Bt, qe) => {
        Ce = Oe(ie, 1, "frame svelte-5g1i2z", null, Ce, Bt), Ve = yt(ie, "", Ve, qe);
      },
      [
        () => ({
          cover: n(X) === n(H),
          large: n(X) === n(Q),
          top: n(O).id === n(Ge),
          flies: n(X) === n(H) || l().has(n(O).id) || n(et) && n(X) === n(Q)
        }),
        () => ({
          left: `${n(se)[n(X)].x ?? ""}px`,
          top: `${n(se)[n(X)].y ?? ""}px`,
          width: `${n(se)[n(X)].w ?? ""}px`,
          height: `${n(se)[n(X)].h ?? ""}px`,
          "--flight": z(n(O), n(se)[n(X)], n(X))
        })
      ]
    ), fu(ie, () => mv, () => ({ duration: n(Q) >= 0 || Ne() ? 0 : 220 })), y(S, ie);
  });
  var re = v(ge, 2);
  let me;
  var Te = d(re);
  {
    var ke = (S) => {
      var O = Bv(), X = d(O);
      D(() => P(X, n(ue))), y(S, O);
    };
    Z(Te, (S) => {
      n(j) && S(ke);
    });
  }
  var Re = v(Te, 2), Me = d(Re), Pe = v(Re, 2);
  {
    var xe = (S) => {
      var O = Hv(), X = Fe(O);
      let ie;
      var Ce = d(X);
      ls(Ce);
      var Ve = v(Ce, 1, !0), _t = v(X, 2), Lt = d(_t);
      D(() => {
        ie = Oe(X, 1, "crown svelte-5g1i2z", null, ie, { on: n(Q) === n(H) }), _e(X, "aria-disabled", n(Q) === n(H)), P(Ve, n(Q) === n(H) ? "Cover" : "Make cover"), P(Lt, n(K) ? "Take out" : "Take out of stack");
      }), J("click", X, () => n(Q) !== n(H) && f()("cover", n(F))), J("click", _t, () => f()("remove", n(F))), y(S, O);
    }, De = (S) => {
      var O = Uv(), X = v(d(O)), ie = d(X);
      D(
        (Ce) => {
          O.disabled = !n(fe)?.day, P(ie, Ce);
        },
        [() => n(fe)?.day ? Ke(n(fe).count) : ""]
      ), J("click", O, () => c()(s())), y(S, O);
    };
    Z(Pe, (S) => {
      n(Q) >= 0 && u() ? S(xe) : c() && S(De, 1);
    });
  }
  var He = v(Pe, 2);
  {
    var Be = (S) => {
      var O = Kv();
      D(() => _e(O, "title", n(j) && n(Q) < 0 ? "Show the cover in its folder" : null)), J("click", O, () => p()(n(F))), y(S, O);
    };
    Z(He, (S) => {
      n(K) && n(Q) >= 0 || S(Be);
    });
  }
  var Ye = v(He, 2);
  {
    var Ue = (S) => {
      var O = Yv(), X = d(O);
      D(() => P(X, n(j) ? "Reset stack" : "Put back in stack")), J("click", O, () => f()("reset")), y(S, O);
    }, Qe = /* @__PURE__ */ q(() => n(Q) < 0 && u() && (n(j) || Ev(u())));
    Z(Ye, (S) => {
      n(Qe) && S(Ue);
    });
  }
  Ut(re, (S) => Yt?.(S));
  var We = v(re, 2);
  let xt, kt;
  var Nt = d(We);
  Ut(Nt, (S) => Yt?.(S));
  var St = v(We, 2);
  let qt, jt;
  var mt = d(St);
  Ut(mt, (S) => Yt?.(S));
  var It = v(St, 2);
  let M;
  var B = d(It);
  Ut(B, (S) => Yt?.(S)), wn(I, (S) => m(N, S), () => n(N)), D(
    (S) => {
      U = Oe(I, 1, "glass pane svelte-5g1i2z", null, U, {
        resting: n($e),
        leaving: n(et),
        still: g(),
        fixing: h()
      }), _e(I, "aria-label", n(E)), Ie = Oe(ge, 1, "frames svelte-5g1i2z", null, Ie, { one: n(Q) >= 0, moving: n(Ge) !== null }), tt = yt(ge, "", tt, { inset: `${n(G) ?? ""}px ${n(ee) ?? ""}px 84px` }), me = Oe(re, 1, "glass actions svelte-5g1i2z", null, me, { narrow: n(K) }), P(Me, S), xt = Oe(We, 1, "lane svelte-5g1i2z", null, xt, { narrow: n(K) }), kt = yt(We, "", kt, {
        width: "44px",
        left: `${(n(K) ? n(ee) : (n(ee) - L) / 2) ?? ""}px`
      }), _e(Nt, "title", `${n(Q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), _e(Nt, "aria-label", n(Q) >= 0 ? "Previous in this stack" : "Previous"), Nt.disabled = n(Q) >= 0 ? n(Q) === 0 : !_(), qt = Oe(St, 1, "lane svelte-5g1i2z", null, qt, { narrow: n(K) }), jt = yt(St, "", jt, {
        width: "44px",
        right: `${(n(K) ? n(ee) : (n(ee) - L) / 2) ?? ""}px`
      }), _e(mt, "title", `${n(Q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), _e(mt, "aria-label", n(Q) >= 0 ? "Next in this stack" : "Next"), mt.disabled = n(Q) >= 0 ? n(Q) === a().length - 1 : !b(), M = yt(It, "", M, {
        width: "44px",
        right: `${(n(K) ? n(ee) : (n(ee) - L) / 2) ?? ""}px`
      }), _e(B, "title", n(Q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(fe)?.day ? Fr(n(fe).day, n(K) ? "short" : "long") : ""
    ]
  ), J("click", Nt, () => ct(-1)), J("click", mt, () => ct(1)), J("click", B, ht), Sr(I, "clientWidth", (S) => m(R, S)), Sr(I, "clientHeight", (S) => m(T, S)), y(t, I), ft();
}
bt(["click"]);
var Xv = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Vv = /* @__PURE__ */ A(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Jv = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Zv = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Qv = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function $v(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    m(a, !0), m(s, null);
    try {
      m(r, await Tt.probe(), !0);
    } catch (_) {
      m(s, String(_), !0);
    } finally {
      m(a, !1);
    }
  }
  var l = Qv(), i = d(l), c = d(i), u = v(i, 2);
  {
    var f = (_) => {
      var b = Xv(), x = d(b);
      D(() => P(x, n(s))), y(_, b);
    }, h = (_) => {
      var b = In(), x = Fe(b);
      {
        var p = (R) => {
          var T = Vv(), C = v(d(T), 2);
          D(
            (L) => P(C, ` above are formats the header
        reader cannot measure (${L ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), y(R, T);
        }, w = (R) => {
          var T = Jv(), C = d(T), L = d(C), K = v(C, 2), G = d(K);
          D(
            (ee) => {
              P(L, ee), P(G, n(r).command);
            },
            [() => Ke(n(r).worklist)]
          ), y(R, T);
        };
        Z(x, (R) => {
          n(r).worklist === 0 ? R(p) : R(w, -1);
        });
      }
      y(_, b);
    }, g = (_) => {
      var b = Zv(), x = d(b);
      D(() => P(x, `Screen ${e.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), y(_, b);
    };
    Z(u, (_) => {
      n(s) ? _(f) : n(r) ? _(h, 1) : _(g, -1);
    });
  }
  D(() => {
    i.disabled = n(a), P(c, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), J("click", i, o), y(t, l), ft();
}
bt(["click"]);
var eh = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), th = /* @__PURE__ */ A('<pre class="svelte-1xjbga"> </pre>'), nh = /* @__PURE__ */ A('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), rh = /* @__PURE__ */ A(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), ah = /* @__PURE__ */ A('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), sh = /* @__PURE__ */ A('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), oh = /* @__PURE__ */ A(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), lh = /* @__PURE__ */ A('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), ih = /* @__PURE__ */ A(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function ch(t, e) {
  dt(e, !0);
  const r = {
    snapshot: "snapshot the triage state",
    tiles: "rebuild the tiles",
    stacks: "gather the stacks",
    pack: "ready them for scrolling"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ q(() => n(a)?.state === "running"), c = /* @__PURE__ */ q(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function u() {
    try {
      const T = await Tt.rebuildStatus();
      m(a, T, !0), m(o, null), T.state === "done" && T.started_at !== n(l) && (m(l, T.started_at, !0), e.oncomplete?.());
    } catch (T) {
      m(o, String(T), !0);
    }
  }
  un(() => {
    u();
  }), wt(() => {
    if (!n(i)) return;
    const T = setInterval(u, 700);
    return () => clearInterval(T);
  });
  async function f() {
    m(s, !0), m(o, null);
    try {
      m(a, await Tt.rebuild(), !0);
    } catch (T) {
      m(o, String(T), !0);
    }
  }
  function h(T) {
    T.key === "Escape" && m(s, !1);
  }
  var g = ih();
  Ct("keydown", Jt, h);
  var _ = Fe(g), b = d(_), x = d(b), p = v(b, 2), w = v(_, 2);
  {
    var R = (T) => {
      var C = lh(), L = Fe(C), K = v(L, 2), G = d(K), ee = v(d(G), 4), j = d(ee), E = v(ee, 2), H = v(G, 2);
      {
        var N = (ue) => {
          var F = eh(), z = d(F);
          D(() => P(z, n(o))), y(ue, F);
        };
        Z(H, (ue) => {
          n(o) && ue(N);
        });
      }
      var de = v(H, 2);
      at(de, 17, () => n(a)?.steps ?? [], Ln, (ue, F) => {
        var z = nh();
        let Y;
        var ne = d(z), fe = d(ne), W = d(fe);
        {
          var pe = (be) => {
            var ye = An("✓");
            y(be, ye);
          }, Ee = (be) => {
            var ye = An("✕");
            y(be, ye);
          }, Ne = (be) => {
            var ye = An("·");
            y(be, ye);
          }, Ge = (be) => {
            var ye = An(" ");
            y(be, ye);
          };
          Z(W, (be) => {
            n(F).state === "done" ? be(pe) : n(F).state === "failed" ? be(Ee, 1) : n(F).state === "running" ? be(Ne, 2) : be(Ge, -1);
          });
        }
        var Ae = v(fe, 2), te = d(Ae), we = v(Ae, 4), Se = d(we), ze = v(ne, 2);
        {
          var je = (be) => {
            var ye = th(), Le = d(ye);
            D((Xe) => P(Le, Xe), [() => n(F).log.join(`
`)]), y(be, ye);
          };
          Z(ze, (be) => {
            n(F).log.length && be(je);
          });
        }
        D(() => {
          Y = Oe(z, 1, "step svelte-1xjbga", null, Y, {
            on: n(F).state === "running",
            bad: n(F).state === "failed"
          }), P(te, r[n(F).name] ?? n(F).name), P(Se, n(F).seconds === null ? "" : n(F).seconds + "s");
        }), y(ue, z);
      });
      var ce = v(de, 2);
      {
        var ve = (ue) => {
          var F = rh(), z = Fe(F), Y = d(z);
          D(() => P(Y, n(a).error)), y(ue, F);
        }, ae = (ue) => {
          var F = ah();
          y(ue, F);
        }, le = (ue) => {
          var F = sh();
          y(ue, F);
        };
        Z(ce, (ue) => {
          n(a)?.state === "failed" ? ue(ve) : n(a)?.state === "done" ? ue(ae, 1) : n(i) && ue(le, 2);
        });
      }
      var Q = v(ce, 2);
      {
        var se = (ue) => {
          var F = oh(), z = v(d(F), 6), Y = d(z);
          D(() => P(Y, `python -m photolib.restore_state ${n(c) ?? ""}`)), y(ue, F);
        };
        Z(Q, (ue) => {
          n(c) && ue(se);
        });
      }
      D(() => P(j, `${n(a)?.seconds ?? 0 ?? ""}s`)), J("click", L, () => m(s, !1)), J("click", E, () => m(s, !1)), y(T, C);
    };
    Z(w, (T) => {
      n(s) && T(R);
    });
  }
  D(() => {
    b.disabled = n(i), P(x, n(i) ? "applying…" : "Apply to grid"), p.disabled = !n(a) || n(a).state === "idle";
  }), J("click", b, f), J("click", p, () => m(s, !0)), y(t, g), ft();
}
bt(["click"]);
var uh = /* @__PURE__ */ A('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), Ko = /* @__PURE__ */ A("<option> </option>"), dh = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), fh = /* @__PURE__ */ A('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), vh = /* @__PURE__ */ A('<div class="none muted svelte-bqi9ky"> </div>'), hh = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><!></div>');
function ph(t, e) {
  dt(e, !0);
  let r = oe(e, "candidate", 3, null), a = oe(e, "saving", 3, !1);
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
  }, l = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), i = /* @__PURE__ */ q(() => r() ? o[r().column] ?? ["="] : ["="]), c = /* @__PURE__ */ q(() => !!r() && r().op !== "is null");
  function u(x, p) {
    const w = { ...r(), [x]: p };
    if (x === "column") {
      const R = o[p] ?? ["="];
      R.includes(w.op) || (w.op = R[0]), w.value = l.has(p) ? 0 : "";
    }
    x === "op" && p === "is null" && (w.value = null), x === "value" && l.has(w.column) && (w.value = Number(p) || 0), e.onedit(w);
  }
  var f = hh(), h = d(f);
  {
    var g = (x) => {
      var p = uh(), w = d(p), R = d(w), T = v(w, 2), C = d(T);
      D(() => {
        P(R, `${e.screen.title ?? ""} does not save a rule.`), P(C, e.screen.blurb);
      }), y(x, p);
    }, _ = (x) => {
      var p = fh(), w = Fe(p), R = d(w);
      at(R, 21, () => s, Ln, (F, z) => {
        var Y = Ko(), ne = d(Y), fe = {};
        D(() => {
          P(ne, n(z)), fe !== (fe = n(z)) && (Y.value = (Y.__value = n(z)) ?? "");
        }), y(F, Y);
      });
      var T;
      ka(R);
      var C = v(R, 2);
      at(C, 21, () => n(i), Ln, (F, z) => {
        var Y = Ko(), ne = d(Y), fe = {};
        D(() => {
          P(ne, n(z)), fe !== (fe = n(z)) && (Y.value = (Y.__value = n(z)) ?? "");
        }), y(F, Y);
      });
      var L;
      ka(C);
      var K = v(C, 2);
      {
        var G = (F) => {
          var z = dh();
          D(() => Nr(z, r().value ?? "")), J("input", z, (Y) => u("value", Y.currentTarget.value)), y(F, z);
        };
        Z(K, (F) => {
          n(c) && F(G);
        });
      }
      var ee = v(K, 2), j = d(ee);
      j.value = j.__value = "exclude";
      var E = v(j);
      E.value = E.__value = "include";
      var H;
      ka(ee);
      var N = v(ee, 2), de = d(N);
      de.value = de.__value = "end";
      var ce = v(de);
      ce.value = ce.__value = "0";
      var ve;
      ka(N);
      var ae = v(N, 2), le = d(ae), Q = v(ae, 2), se = v(w, 2), ue = d(se);
      D(
        (F, z) => {
          T !== (T = r().column) && (R.value = (R.__value = r().column) ?? "", oa(R, r().column)), L !== (L = r().op) && (C.value = (C.__value = r().op) ?? "", oa(C, r().op)), H !== (H = r().decision ?? "exclude") && (ee.value = (ee.__value = r().decision ?? "exclude") ?? "", oa(ee, r().decision ?? "exclude")), ve !== (ve = F) && (N.value = (N.__value = F) ?? "", oa(N, F)), ae.disabled = a(), P(le, a() ? "saving…" : "Confirm"), P(ue, `${z ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => bf(r())
        ]
      ), J("change", R, (F) => u("column", F.currentTarget.value)), J("change", C, (F) => u("op", F.currentTarget.value)), J("change", ee, (F) => u("decision", F.currentTarget.value)), J("change", N, (F) => u("at", F.currentTarget.value)), J("click", ae, function(...F) {
        e.onconfirm?.apply(this, F);
      }), J("click", Q, function(...F) {
        e.onclear?.apply(this, F);
      }), y(x, p);
    }, b = (x) => {
      var p = vh(), w = d(p);
      D(() => P(w, `Pick a ${e.screen.tree ? "folder" : "row"} to build a rule${e.screen.table === !1 && !e.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), y(x, p);
    };
    Z(h, (x) => {
      e.screen.rule === !1 ? x(g) : r() ? x(_, 1) : x(b, -1);
    });
  }
  y(t, f), ft();
}
bt(["change", "input", "click"]);
var gh = /* @__PURE__ */ A('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), _h = /* @__PURE__ */ A('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), bh = /* @__PURE__ */ A('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), mh = /* @__PURE__ */ A('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function wh(t, e) {
  dt(e, !0);
  let r = oe(e, "rules", 19, () => []), a = oe(e, "unmatched", 3, null), s = oe(e, "busy", 3, !1);
  var o = mh(), l = d(o), i = v(d(l)), c = d(i), u = v(l, 2);
  {
    var f = (b) => {
      var x = gh();
      y(b, x);
    };
    Z(u, (b) => {
      r().length === 0 && b(f);
    });
  }
  var h = v(u, 2);
  at(h, 19, r, (b) => b.id, (b, x, p) => {
    var w = _h();
    let R;
    var T = d(w), C = d(T), L = d(C), K = v(C, 2), G = d(K), ee = v(K, 2), j = d(ee), E = v(T, 2), H = d(E), N = d(H), de = v(H, 2), ce = d(de), ve = v(de, 4), ae = v(ve, 2), le = v(ae, 2);
    D(
      (Q, se) => {
        R = Oe(w, 1, "rule svelte-aof9c2", null, R, { exclude: n(x).decision === "exclude" }), P(L, n(p)), P(G, n(x).predicate), P(j, n(x).decision), P(N, `${Q ?? ""} paths`), P(ce, se), ve.disabled = s() || n(p) === 0, ae.disabled = s() || n(p) === r().length - 1, le.disabled = s();
      },
      [
        () => Ke(n(x).paths),
        () => Vt(n(x).bytes)
      ]
    ), J("click", ve, () => e.onmove(n(x), n(p) - 1)), J("click", ae, () => e.onmove(n(x), n(p) + 1)), J("click", le, () => e.ondelete(n(x))), y(b, w);
  });
  var g = v(h, 2);
  {
    var _ = (b) => {
      var x = bh(), p = v(d(x), 2), w = d(p), R = d(w), T = v(w, 2), C = d(T);
      D(
        (L, K) => {
          P(R, `${L ?? ""} paths`), P(C, K);
        },
        [
          () => Ke(a().paths),
          () => Vt(a().bytes)
        ]
      ), y(b, x);
    };
    Z(g, (b) => {
      a() && b(_);
    });
  }
  D(() => P(c, `${r().length ?? ""} rules · top-down, first match wins`)), y(t, o), ft();
}
bt(["click"]);
function Js(t) {
  return t.k ?? t.s;
}
function na(t) {
  const e = t.m ?? [t];
  return {
    key: Js(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function yh(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || xh(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function xh(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function Yo(t, e) {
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
function kh(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Sh(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${ui(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function ui(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Eh(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Sh(t) + `
` + r;
}
const Ir = 256, Go = Ir * Ir / 2, Or = 256, Th = 128, Mh = 64, Xo = 2, Ah = 2, Rh = 5e3, Ph = 8, Ch = 16, Oh = 4, Nh = 5, Vo = 1, is = 11, Lh = `#version 300 es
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
}`, jh = `#version 300 es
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
function Ih(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function zh(t, e, r, a, s) {
  const o = s ? r - e * (1 + Vo) : e * Vo;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function Dh(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, Lh], [t.FRAGMENT_SHADER, jh]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function Fh(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Dh(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), g = [];
  let _ = 0, b = !1, x = !1;
  a.useProgram(o);
  const p = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const z of [0, 1, 2])
    a.enableVertexAttribArray(z), a.vertexAttribDivisor(z, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let R = 0, T = !1, C = 0, L = 0;
  function K() {
    for (; !x && !b && !T && R < Xo && R + w.length < Xo + Ah; ) {
      const z = [];
      for (let Y; z.length < Mh && (Y = e.next()) !== null; )
        f.add(Y), z.push(Y);
      if (!z.length) break;
      ee(z);
    }
    x || R || w.length || (h.size && !b && !L && C < Ph && (L = setTimeout(G, Rh * 2 ** Math.min(C++, 4))), e.idle());
  }
  function G() {
    clearTimeout(L), L = 0, T = !1, h.size && (se = !0);
    for (const z of h) f.delete(z);
    h.clear(), K();
  }
  async function ee(z) {
    R++;
    try {
      const Y = await fetch("/g?s=" + z.join("."));
      if (!Y.ok) throw new Error(String(Y.status));
      const ne = new Uint8Array(await Y.arrayBuffer()), fe = z.filter((W, pe) => ne[pe] === 1);
      fe.length && (w.push({ hashes: fe, data: ne.subarray(z.length) }), C = 0), z.forEach((W, pe) => ne[pe] === 1 || h.add(W));
    } catch {
      for (const Y of z) h.add(Y);
      T = !0;
    }
    R--, !x && (w.length && H(), K());
  }
  const j = [];
  let E = 0;
  function H() {
    !E && !x && (E = requestAnimationFrame(N));
  }
  function N() {
    if (E = 0, x) return;
    for (; j.length && a.getSyncParameter(j[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(j.shift());
    const z = performance.now() + 2;
    let Y = !1;
    for (; w.length && !b && j.length < Oh && performance.now() < z; ) {
      const ne = w[0], fe = _ % Or;
      if (fe === 0 && !de()) break;
      const W = Math.min(Ch, ne.hashes.length, Or - fe);
      a.bindTexture(i, g[Math.floor(_ / Or)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        fe,
        Ir,
        Ir,
        W,
        l,
        ne.data.subarray(0, W * Go)
      );
      for (const pe of ne.hashes.splice(0, W)) u.set(pe, _++);
      ne.data = ne.data.subarray(W * Go), ne.hashes.length || w.shift(), j.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Y = !0;
    }
    b && (w.length = 0), Y && e.arrived(), w.length && H(), K();
  }
  function de() {
    if (g.length >= Th)
      return b = !0, !1;
    const z = a.createTexture();
    return a.bindTexture(i, z), a.texStorage3D(i, 1, l, Ir, Ir, Or), a.getError() !== a.NO_ERROR ? (a.deleteTexture(z), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), g.push(z), !0);
  }
  let ce = 0, ve = 0, ae = 0, le = 0, Q = !0, se = !0;
  function ue({ rows: z, items: Y, width: ne, look: fe, top: W, upward: pe, vh: Ee, whole: Ne, between: Ge }) {
    if (x || ne <= 0) return;
    const Ae = window.devicePixelRatio || 1, te = Math.min(Ee * Nh, Math.ceil(Ne), Math.floor(c / Ae));
    if (r.hidden = te <= 0, r.hidden) return;
    (te !== ve || ne !== ae || Ae !== le) && (ve = te, ae = ne, le = Ae, r.width = Math.round(ne * Ae), r.height = Math.round(te * Ae), r.style.width = ne + "px", r.style.height = te + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(p, r.width, r.height), Q = !0);
    const we = zh(W, Ee, ve, Ne, pe), Se = W - ce < Ee * (pe ? 2 : 0.25) && ce > 0 || ce + ve - W - Ee < Ee * (pe ? 0.25 : 2) && ce + ve < Ne;
    if (!Q && (!Se || we === ce)) return;
    Q = !1, ce = we, r.style.transform = "translateY(" + ce + "px)";
    const ze = /* @__PURE__ */ new Map();
    let je = 0;
    se = !1;
    const be = Ge(ce, ce + ve);
    for (let $e = be ? be[0] : 0; be && $e <= be[1]; $e++) {
      const rt = z[$e];
      for (const lt of Vs(rt, Y, ne, fe)) {
        const st = Y[lt.index], et = u.get(st.s), it = rt.height - lt.dy;
        let ht = -1, ct = [0, 0, 0], Ot = 0;
        if (et === void 0) {
          if (h.has(st.s) || (se = !0), ct = e.colour(st), !ct) continue;
        } else
          ht = et % Or, Ot = Math.floor(et / Or);
        const [Mt, Gt] = Ih(st, lt.w, it), I = (fe !== "plain" && st.m?.length > 1 ? 5 : 3) * Ae;
        let U = ze.get(Ot);
        U || ze.set(Ot, U = []), U.push(
          lt.x * Ae,
          (rt.top + lt.dy - ce) * Ae,
          lt.w * Ae,
          it * Ae,
          Mt,
          Gt,
          ht,
          I,
          ct[0],
          ct[1],
          ct[2]
        ), je++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !je) return;
    const ye = new Float32Array(je * is);
    let Le = 0;
    for (const $e of ze.values())
      ye.set($e, Le), Le += $e.length;
    a.bufferData(a.ARRAY_BUFFER, ye, a.STREAM_DRAW);
    let Xe = 0;
    for (const [$e, rt] of ze) {
      const lt = is * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, lt, Xe), a.vertexAttribPointer(1, 4, a.FLOAT, !1, lt, Xe + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, lt, Xe + 32), a.bindTexture(i, g[$e] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, rt.length / is), Xe += rt.length * 4;
    }
  }
  function F() {
    x = !0, clearTimeout(L), cancelAnimationFrame(E), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (F(), e.lost());
  }), t.prepend(r), {
    paint: ue,
    /** Whether a photograph's picture is here to draw. */
    has: (z) => u.has(z),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (z) => f.has(z),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, T ? G() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Q = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return se && (Q = !0), se;
    },
    destroy() {
      F(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Jo = 2500, qh = 6e4, Zo = 2, Bh = 200, Qo = 0.5, Hh = 2, Uh = 2, Kh = 3e3, Yh = 4, $o = 1, cs = 2, el = 4, Wh = 3e7, tl = 1.2, us = 110, Gh = 40, Xh = 2200, Vh = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Nn = /* @__PURE__ */ new WeakMap();
function Jh(t) {
  return Nn.get(t).photo.getBoundingClientRect();
}
function Zh(t) {
  const { cards: e } = Nn.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Qh(t, e, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, f = 0, h = r.look ?? "plain", g = 0, _ = null, b = null, x = null, p = null, w = !1, R = !1, T = 0, C = 0, L = 0, K = r.onState || (() => {
  }), G = !0, ee = 0, j = !1, E = !1;
  function H(M) {
    T <= 0 || (f = Av(a, f, T, M, (B, S, O) => {
      s.push({ top: g, height: O, from: B, to: S }), g += O + pn;
    }, h), de());
  }
  function N() {
    if (b === null || w || T <= 0 || f >= b) return 0;
    const M = s.length ? f / s.length : Math.max(1, T / ua), B = s.length ? g / s.length : ua + pn, S = Math.round((b - f) / M * B);
    return Math.max(0, Math.min(S, Wh - g));
  }
  function de() {
    t.style.height = g + N() + "px", e.style.top = Math.max(0, g - 1) + "px";
  }
  function ce() {
    return window.scrollY - t.offsetTop;
  }
  function ve(M) {
    for (const X of [i, l])
      for (let ie = X.length - 1; ie >= 0; ie--)
        if (X[ie].classList.contains("stacked") === M) return X.splice(ie, 1)[0];
    const B = document.createElement("div");
    B.className = M ? "tile stacked" : "tile", B.tabIndex = -1;
    const S = document.createElement("div");
    S.className = "tile-photo";
    const O = document.createElement("img");
    return O.decoding = "async", O.draggable = !1, O.addEventListener("load", () => B.classList.add("loaded")), O.addEventListener("error", () => B.classList.add("missing")), S.appendChild(O), B.appendChild(S), Nn.set(B, { img: O, photo: S, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(B), B;
  }
  function ae(M, B, S = !1) {
    const O = Nn.get(B);
    for (const X of [O.img, ...O.cards.map((ie) => ie.firstChild)])
      X.complete || X.removeAttribute("src");
    if (O.asked = !1, B.classList.remove("loaded", "missing", "error", "found"), O.photo.style.backgroundImage = "", o.delete(M), O.kept = S && !B.contains(document.activeElement), O.kept) {
      i.push(B);
      return;
    }
    B.remove(), l.push(B);
  }
  function le(M, B) {
    const S = Nn.get(M);
    for (; S.cards.length < B; ) {
      const O = document.createElement("div");
      O.className = "print", O.hidden = !0;
      const X = document.createElement("img");
      X.decoding = "async", X.draggable = !1, X.fetchPriority = "low", X.addEventListener("load", () => O.classList.add("in")), O.appendChild(X), M.insertBefore(O, M.firstChild), O.style.setProperty("--deep", String(S.cards.length + 1)), S.cards.push(O);
    }
    S.tally || (S.tally = document.createElement("span"), S.tally.className = "tally-chip", S.tally.innerHTML = Vh + "<span>0</span>", S.photo.appendChild(S.tally));
  }
  const Q = (M) => h === "plain" ? [] : Rv(M, Xs[h].steps.length);
  function se(M, B, S, O, X) {
    const ie = Nn.get(M);
    S.length && le(M, S.length), ie.frames = S, ie.w = O, ie.h = X;
    for (const Ce of ie.cards)
      Ce.hidden || (Ce.hidden = !0, Ce.className = "print");
    ie.tally && (ie.tally.lastChild.firstChild.data = String(B.n));
  }
  function ue(M, B) {
    const S = Pv(h, M.frames.length, M.w, M.h);
    M.frames.forEach((O, X) => {
      const ie = M.cards[X];
      ie.dataset.id = String(O.id), ie.className = B ? "print" : "print prompt", ie.style.setProperty("--rest", F(S[X].rest)), ie.style.setProperty("--open", F(S[X].open)), ie.hidden = !1, ie.firstChild.src = "/t/" + O.s + ".webp";
    });
  }
  const F = ({ y: M, s: B }) => `translateY(${M.toFixed(2)}px) scale(${B.toFixed(4)})`;
  let z = 0;
  function Y(M = ce()) {
    if (clearTimeout(z), z = 0, h === "plain" || !G) return;
    const B = window.innerHeight, S = M - B / 2, O = vr(s, S, S + B * 2);
    if (O)
      for (let X = s[O[0]].from; X < s[O[1]].to; X++) {
        const ie = Nn.get(o.get(X));
        !ie || ie.asked || (ie.asked = !0, ie.frames.length && ue(ie, W === 0 && !ie.kept && we.has(X)));
      }
  }
  let ne = 0, fe = 0, W = 0;
  function pe(M) {
    W < tl ? Y(M) : (clearTimeout(z), z = setTimeout(() => {
      W = 0, Y();
    }, us));
  }
  function Ee(M, B, S, O, X, ie) {
    let Ce = o.get(M);
    const Ve = a[M];
    if (!Ce) {
      const _t = Q(Ve);
      Ce = ve(_t.length > 0), Ce.dataset.index = String(M);
      const Lt = Nn.get(Ce).img;
      se(Ce, Ve, _t, O, X), Lt.fetchPriority = ie ? "high" : "low", Ce.classList.remove("loaded", "missing"), Lt.src = "/t/" + Ve.s + ".webp";
      const yn = u?.has(Ve.s) ?? !1;
      Ce.classList.toggle("backed", yn), yn || c.push(M), r.fill && r.fill(Ce, Ve), Ce.isConnected || t.appendChild(Ce), o.set(M, Ce);
    }
    Ce.style.width = O + "px", Ce.style.height = X + "px", Ce.style.transform = "translate(" + B + "px," + S + "px)";
  }
  function Ne(M) {
    return M.tint === void 0 && (M.tint = M.th ? r.average(M.th) : null), M.tint;
  }
  function Ge(M, B) {
    B.th && (B.url === void 0 && (B.url = r.thumbHash(B.th)), B.url && (Nn.get(M).photo.style.backgroundImage = "url(" + B.url + ")"));
  }
  function Ae() {
    L = 0;
    const M = performance.now() + Yh, B = [];
    for (const O of c) {
      const X = o.get(O);
      X && !X.classList.contains("loaded") && B.push(O);
    }
    B.sort((O, X) => Number(we.has(X)) - Number(we.has(O)));
    let S = 0;
    for (; S < B.length && performance.now() < M; ) {
      const O = B[S++];
      Ge(o.get(O), a[O]);
    }
    c.length = 0;
    for (const O of B.slice(S)) c.push(O);
    c.length && (L = requestAnimationFrame(Ae));
  }
  let te = 0;
  const we = /* @__PURE__ */ new Set();
  let Se = 0, ze = 0;
  function je(M, B, S) {
    cancelAnimationFrame(Se), Se = 0;
    const O = S || !u ? 1 / 0 : performance.now() + Uh, X = s[M[0]].from, ie = s[M[1]].to, Ce = [];
    for (const qe of o.keys()) (qe < X || qe >= ie) && Ce.push(qe);
    const Ve = [];
    for (let qe = M[0]; qe <= M[1]; qe++) Ve.push(qe);
    const _t = window.innerHeight, Lt = (qe) => qe.top < B + _t && qe.top + qe.height > B, yn = (qe) => Lt(qe) ? 0 : qe.top < B === j ? 1 : 2;
    Ve.sort((qe, pt) => yn(s[qe]) - yn(s[pt]) || (j ? pt - qe : qe - pt)), we.clear();
    for (const qe of Ve) {
      if (!Lt(s[qe])) break;
      for (let pt = s[qe].from; pt < s[qe].to; pt++) we.add(pt);
    }
    let ir = !1, cr = 0;
    const Bt = !Le(B, _t);
    for (const qe of Ve) {
      const pt = s[qe];
      if (!(o.has(pt.from) && o.has(pt.to - 1))) {
        if (!(Bt && Lt(pt)) && O < 1 / 0 && (ir = cr++ >= Hh || performance.now() > O))
          break;
        for (let Pn = pt.from; Pn < pt.to && Ce.length; Pn++) {
          const Vn = Ce.pop();
          ae(Vn, o.get(Vn), !0);
        }
        be(pt, Lt(pt));
      }
    }
    for (const qe of i) qe.remove();
    for (l.push(...i.splice(0)); Ce.length && !(ir ||= performance.now() > O); ) {
      const qe = Ce.pop();
      ae(qe, o.get(qe));
    }
    ir && (Se = requestAnimationFrame(() => ye())), c.length && !L && (L = requestAnimationFrame(Ae));
  }
  function be(M, B) {
    for (const S of Vs(M, a, T, h))
      Ee(S.index, S.x, M.top + S.dy, S.w, M.height - S.dy, B);
  }
  function ye(M = !1) {
    if (!G) return;
    const B = window.innerHeight, S = window.scrollY, O = S - t.offsetTop, X = performance.now();
    if (S !== ne) {
      j = S > 0 && S < ne;
      const Lt = Math.max(1, X - fe);
      W += (Math.abs(S - ne) / Lt - W) * (1 - Math.exp(-Lt / Gh)), ne = ee = S, fe = X;
    } else X - fe >= us && (W = 0);
    u?.paint({
      rows: s,
      items: a,
      width: T,
      look: h,
      top: O,
      upward: j,
      vh: B,
      whole: g,
      between: (Lt, yn) => vr(s, Lt, yn)
    });
    const ie = Le(O, B), Ce = ie ? Qo : j ? cs : $o, Ve = ie ? Qo : j ? $o : cs, _t = vr(s, O - B * Ce, O + B * (1 + Ve));
    if (_t) {
      if (S !== te && (te = S, Mt = j ? Math.max(0, s[_t[0]].from - Bh) : s[_t[0]].from), clearTimeout(ze), !M && W >= tl && ie) {
        clearTimeout(z), ze = setTimeout(ye, us);
        return;
      }
      je(_t, O, M), pe(O);
    }
  }
  function Le(M, B) {
    const S = u && vr(s, M, M + B);
    if (!S) return !1;
    const O = s[S[0]].from, X = s[S[1]].to;
    let ie = 0;
    for (let Ce = O; Ce < X; Ce++) u.has(a[Ce].s) || ie++;
    return ie <= (X - O) * 0.1;
  }
  function Xe(M = ce()) {
    return T <= 0 || !G ? !1 : g - (M + window.innerHeight) < Jo;
  }
  function $e() {
    return r.readAhead && G && T > 0 && !w && a.length < qh;
  }
  function rt() {
    $e() ? et(!0) : u ? u.load() : lt();
  }
  function lt() {
    for (let M = 0; M < Zo; M++) U();
  }
  let st = Promise.resolve();
  function et(M = !1) {
    return R || w || (R = !0, st = ht(M)), st;
  }
  function it(M) {
    typeof M.stacks == "number" ? (b = M.stacks, x = typeof M.total == "number" ? M.total : null, p = M.stacked ?? null) : typeof M.total == "number" && (b = M.total);
  }
  async function ht(M) {
    const B = C;
    let S = !1;
    K({ loading: !M, count: a.length, exhausted: w, total: b, tiles: x, stacked: p });
    try {
      do {
        const O = await r.fetchPage(_);
        if (B !== C) return;
        for (const X of O.photos) a.push(X);
        _ = O.next, w = _ === null, it(O), H(w), u?.spoil(), ye(), u?.load(), K({ loading: !M, count: a.length, exhausted: w, total: b, tiles: x, stacked: p });
      } while (!w && Xe());
    } catch (O) {
      S = !0, B === C && K({ error: String(O) });
    } finally {
      B === C && (R = !1, K({ loading: !1, count: a.length, exhausted: w, total: b, tiles: x, stacked: p }), S || rt());
    }
  }
  const ct = /* @__PURE__ */ new Set();
  let Ot = 0, Mt = 0;
  function Gt(M) {
    for (let B = 0; B < a.length; B++) {
      Mt >= a.length && (Mt = 0);
      const { s: S } = a[Mt++];
      if (!M(S)) return S;
    }
    return null;
  }
  const I = () => Gt((M) => ct.has(M) || u?.has(M));
  async function U() {
    if (!r.readAhead || Ot >= Zo) return;
    Ot++;
    let M = 0;
    for (let B; G && !R && M < 3 && (B = I()) !== null; ) {
      ct.add(B);
      try {
        await (await fetch("/t/" + B + ".webp", { priority: "low" })).arrayBuffer(), M = 0;
      } catch {
        M++, ct.delete(B), await new Promise((S) => setTimeout(S, 1e3));
      }
    }
    Ot--;
  }
  let ge = 0;
  function Ie() {
    G && (ee = window.scrollY, !ge && (ge = requestAnimationFrame(() => {
      ge = 0;
      const M = ce();
      ye(), ke && He(), Xe(M) && et();
    })));
  }
  function tt(M) {
    const B = vr(s, ce(), ce() + window.innerHeight), S = [];
    if (B)
      for (const ie of s.slice(B[0], B[1] + 1))
        for (let Ce = ie.from; Ce < ie.to; Ce++)
          S.push({ id: a[Ce].id, at: Ce, offset: ie.top - ce() });
    for (const [ie, Ce] of Array.from(o)) ae(ie, Ce);
    s.length = 0, c.length = 0, f = 0, g = 0, u?.spoil();
    let O = S[0];
    if (M) {
      M();
      const ie = new Map(a.flatMap((Ve, _t) => (Ve.m ?? [Ve]).map((Lt) => [Lt.id, _t]))), Ce = S.filter((Ve) => ie.has(Ve.id)).map((Ve) => ({ ...Ve, at: ie.get(Ve.id), by: Math.abs(ie.get(Ve.id) - Ve.at) }));
      O = Ce.reduce((Ve, _t) => _t.by < Ve.by ? _t : Ve, Ce[0]);
    }
    H(w);
    const X = O && s.find((ie) => ie.to > O.at);
    X && window.scrollY > 0 && window.scrollTo(0, X.top + t.offsetTop - O.offset), ye(!0), Xe() && et();
  }
  async function re() {
    const M = ++C;
    R = !0, K({ loading: !0 });
    const B = () => {
      if (!r.readAhead) return a.length;
      const ie = vr(s, ce(), ce() + window.innerHeight * (1 + cs));
      return ie ? s[ie[1]].to : 0;
    }, S = [];
    let O = null, X = !1;
    try {
      do {
        const ie = await r.fetchPage(O);
        if (M !== C) return;
        S.push(...ie.photos), O = ie.next, it(ie);
      } while (O !== null && S.length < B());
      R = !1, _ = O, w = O === null, tt(() => {
        a.length = 0;
        for (const ie of S) a.push(ie);
      });
    } catch (ie) {
      X = !0, M === C && K({ error: String(ie) });
    } finally {
      M === C && (X && (R = !1), K({ loading: !1, count: a.length, exhausted: w, total: b, tiles: x, stacked: p }), X || rt());
    }
  }
  function me() {
    if (!G) return;
    const M = t.clientWidth;
    M === T || M <= 0 || (T = M, tt());
  }
  let Te = !1, ke = null, Re = 0, Me = null, Pe = !1;
  function xe(M, B) {
    const S = t.getBoundingClientRect();
    return { x: M - S.left, y: B - S.top };
  }
  function De(M) {
    Me || (Me = document.createElement("div"), Me.className = "marquee", t.appendChild(Me)), Me.hidden = !1, Me.style.width = M.right - M.left + "px", Me.style.height = M.bottom - M.top + "px", Me.style.transform = "translate(" + M.left + "px," + M.top + "px)";
  }
  function He() {
    if (!ke) return;
    const { x: M, y: B } = xe(ke.cx, ke.cy);
    if (!ke.live) {
      if (Math.abs(M - ke.ax) < el && Math.abs(B - ke.ay) < el) return;
      ke.live = !0, r.sweepStart(ke.index === null ? null : a[ke.index], ke.index);
    }
    const S = {
      left: Math.min(ke.ax, M),
      right: Math.max(ke.ax, M),
      top: Math.min(ke.ay, B),
      bottom: Math.max(ke.ay, B)
    };
    De(S), r.sweepMove(os(s, a, T, S, h).map((O) => a[O]));
  }
  function Be(M) {
    if (Pe = !1, !Te || M.button !== 0 || M.shiftKey) return;
    const { x: B, y: S } = xe(M.clientX, M.clientY), X = os(s, a, T, { left: B, top: S, right: B, bottom: S }, h);
    ke = {
      ax: B,
      ay: S,
      cx: M.clientX,
      cy: M.clientY,
      index: X.length ? X[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ye), window.addEventListener("pointerup", Ue), window.addEventListener("pointercancel", Ue);
  }
  function Ye(M) {
    ke && (ke.cx = M.clientX, ke.cy = M.clientY, !Re && (Re = requestAnimationFrame(() => {
      Re = 0, He();
    })));
  }
  function Ue(M) {
    if (!ke) return;
    window.removeEventListener("pointermove", Ye), window.removeEventListener("pointerup", Ue), window.removeEventListener("pointercancel", Ue), cancelAnimationFrame(Re), Re = 0, ke.cx = M.clientX, ke.cy = M.clientY, He();
    const B = ke.live;
    ke = null, Me && (Me.hidden = !0), B && (Pe = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Be);
  function Qe(M) {
    const B = M.target.closest(".tile");
    if (B || !u) return B;
    const { x: S, y: O } = xe(M.clientX, M.clientY), [X] = os(s, a, T, { left: S, top: O, right: S, bottom: O }, h);
    return X === void 0 ? null : (ye(!0), o.get(X) ?? null);
  }
  function We(M) {
    if (Pe) {
      Pe = !1;
      return;
    }
    const B = Qe(M);
    if (!B || !t.contains(B)) return;
    const S = Number(B.dataset.index), O = a[S];
    O && r.activate && r.activate(O, M, B, S);
  }
  t.addEventListener("click", We);
  function xt(M) {
    const B = Nn.get(M.target.closest(".tile"));
    for (const S of B?.cards ?? []) S.classList.remove("prompt");
  }
  t.addEventListener("pointerover", xt);
  function kt(M) {
    const B = r.menu && Qe(M);
    if (!B) return;
    const S = Number(B.dataset.index);
    a[S] && r.menu(a[S], M, B, S);
  }
  t.addEventListener("contextmenu", kt), window.addEventListener("scroll", Ie, { passive: !0 });
  let Nt = 0;
  const St = new ResizeObserver(() => {
    clearTimeout(Nt), Nt = setTimeout(me, 100);
  });
  St.observe(t);
  const qt = new IntersectionObserver(
    (M) => {
      G && M.some((B) => B.isIntersecting) && et();
    },
    { rootMargin: "0px 0px " + Jo + "px 0px" }
  );
  qt.observe(e);
  let jt = 3, mt = 0;
  function It() {
    !r.readAhead || jt-- <= 0 || (u = Fh(t, {
      next: () => G ? Gt(u.asked) : null,
      colour: Ne,
      arrived: () => {
        u.freshen() && ye();
      },
      idle: lt,
      lost: () => {
        u = null, tt(), rt(), mt = setTimeout(() => {
          It(), rt();
        }, Kh);
      }
    }));
  }
  return T = t.clientWidth, et(), It(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      C++, R = !1;
      for (const [M, B] of Array.from(o)) ae(M, B);
      a.length = 0, s.length = 0, c.length = 0, f = 0, g = 0, _ = null, b = null, x = null, p = null, w = !1, t.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), ye(), et();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(M) {
      const B = typeof M == "number" ? M : null;
      B !== b && (b = B, de(), K({ total: b }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [M, B] of o) r.fill(B, a[M]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(M) {
      M !== h && (h = M, T = t.clientWidth, tt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(M) {
      M !== G && (G = M, clearTimeout(z), M && (window.scrollTo(0, ee), me(), ye(!0), E ? this.refresh() : Xe() ? et() : rt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return E = !G, E ? Promise.resolve() : (st = re(), st);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(M) {
      return { item: a[M], tile: o.get(M) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(M) {
      const B = (O) => O.id === M || O.m?.some((X) => X.id === M);
      let S = 0;
      for (; ; ) {
        for (; S < a.length; S++) if (B(a[S])) return S;
        if (w) return -1;
        const O = a.length;
        if (await et(), a.length === O) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(M) {
      const B = o.get(M);
      B && (B.classList.add("found"), setTimeout(() => B.classList.remove("found"), Xh));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(M) {
      for (; M >= f && !w; ) {
        const X = f;
        if (await et(), f === X) break;
      }
      const B = s.find((X) => X.to > M);
      if (!B) return null;
      const S = Math.max(0, (window.innerHeight - B.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + B.top - S)), ye(!0);
      const O = o.get(M);
      return O ? { item: a[M], tile: O } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(M) {
      o.get(M)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(M) {
      Te = M;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(M, B) {
      return a.slice(Math.min(M, B), Math.max(M, B) + 1);
    },
    destroy() {
      C++, G = !1, t.removeEventListener("click", We), t.removeEventListener("pointerover", xt), t.removeEventListener("contextmenu", kt), clearTimeout(z), t.removeEventListener("pointerdown", Be), window.removeEventListener("pointermove", Ye), window.removeEventListener("pointerup", Ue), window.removeEventListener("pointercancel", Ue), window.removeEventListener("scroll", Ie), St.disconnect(), qt.disconnect(), clearTimeout(Nt), clearTimeout(ze), clearTimeout(mt), cancelAnimationFrame(Se), cancelAnimationFrame(L), u?.destroy(), cancelAnimationFrame(Re), Me?.remove();
    }
  };
}
var $h = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function nl(t, e) {
  dt(e, !0);
  let r = oe(e, "key", 3, ""), a = oe(e, "total", 3, null), s = oe(e, "triage", 3, !1), o = oe(e, "look", 3, "plain"), l = oe(e, "active", 3, !0), i = oe(e, "excludedDirs", 19, () => []), c = oe(e, "selecting", 3, !1), u = oe(e, "selectedKeys", 19, () => []), f = oe(e, "onActivate", 3, () => {
  }), h = oe(e, "onMenu", 3, null), g = oe(e, "onOverride", 3, async () => null), _ = oe(e, "onExcludeFolder", 3, () => {
  }), b = oe(e, "onState", 3, () => {
  }), x = oe(e, "onSweepStart", 3, () => {
  }), p = oe(e, "onSweepMove", 3, () => {
  }), w = oe(e, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ $(null), T = /* @__PURE__ */ $(null), C = null, L = "";
  const K = /* @__PURE__ */ q(() => new Set(u())), G = { null: "exclude", exclude: "include", include: "clear" };
  function ee(W) {
    const pe = W.toLowerCase().startsWith(Gr.toLowerCase()) ? W.slice(Gr.length + 1) : W;
    return pe.length > 64 ? "…" + pe.slice(-64) : pe;
  }
  function j(W) {
    const pe = document.createElement("div");
    pe.className = "tile-path", W.appendChild(pe);
    const Ee = document.createElement("button");
    Ee.className = "chip", Ee.type = "button", W.appendChild(Ee);
    const Ne = document.createElement("button");
    Ne.className = "dirchip", Ne.type = "button", Ne.textContent = "dir", W.appendChild(Ne);
  }
  function E(W, pe) {
    const Ee = W.querySelector(".tile-path");
    Ee && (Ee.textContent = pe.p ? ee(pe.p) : "");
    const Ne = W.querySelector(".dirchip");
    if (Ne) {
      const Ae = oi(pe.p ?? ""), te = Ae !== "" && Ws(i(), Ae);
      Ne.hidden = Ae === "", Ne.disabled = te, Ne.dataset.state = te ? "exclude" : "none", Ne.title = te ? `already excluded: ${Ae}` : `exclude everything under ${Ae}, subfolders included — one exclude rule at the end of the order`;
    }
    const Ge = W.querySelector(".chip");
    Ge && (Ge.dataset.state = pe.o || "none", Ge.textContent = pe.o === "exclude" ? "drop" : pe.o === "include" ? "keep" : "·", Ge.title = pe.o === "exclude" ? "overridden: excluded — click to keep" : pe.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function H(W) {
    const pe = document.createElement("span");
    pe.className = "tick", W.appendChild(pe);
  }
  function N(W, pe) {
    W.dataset.selected = n(K).has(Js(pe)) ? "on" : "off";
  }
  un(() => (C = Qh(n(R), n(T), {
    fetchPage: (W) => e.fetchPage(W),
    thumbHash: ei,
    average: vd,
    readAhead: !s(),
    extend: s() ? j : H,
    fill: s() ? E : N,
    look: en(() => o()),
    menu: h() ? (W, pe, Ee, Ne) => {
      pe.preventDefault(), h()(W, Ee, Ne, pe.clientX, pe.clientY);
    } : null,
    onState: (W) => b()(W),
    sweepStart: (W, pe) => x()(W, pe),
    sweepMove: (W) => p()(W),
    sweepEnd: () => w()(),
    activate: async (W, pe, Ee, Ne) => {
      if (pe.target.closest(".dirchip")) {
        _()(W);
        return;
      }
      if (!pe.target.closest(".chip")) {
        f()(W, Ee, Ne, pe.shiftKey);
        return;
      }
      const Ge = G[W.o ?? "null"];
      W.o = await g()(W, Ge), E(Ee, W);
    }
  }), L = r(), C.setSweeping(c()), C.setActive(l()), () => C?.destroy())), wt(() => {
    C?.setSweeping(c());
  }), wt(() => {
    const W = r(), pe = a(), Ee = l(), Ne = o();
    C && (C.setActive(Ee), Ee && (C.setLook(Ne), W !== L && (L = W, C.reset()), pe !== null && C.setTotal(pe)));
  });
  function de(W) {
    return C?.walkTo(W);
  }
  function ce() {
    return C?.refresh();
  }
  function ve(W) {
    return C?.at(W);
  }
  function ae(W) {
    C?.focus(W);
  }
  async function le(W) {
    return await C?.indexOf(W) ?? -1;
  }
  function Q(W) {
    C?.flash(W);
  }
  function se(W, pe) {
    return C?.itemsBetween(W, pe) ?? [];
  }
  let ue = "";
  wt(() => {
    const W = i().join(`
`);
    !C || W === ue || (ue = W, C.refill());
  });
  let F = null;
  wt(() => {
    const W = u();
    !C || W === F || (F = W, C.refill());
  });
  var z = {
    walkTo: de,
    refresh: ce,
    tileAt: ve,
    focusTile: ae,
    indexOf: le,
    flash: Q,
    itemsBetween: se
  }, Y = $h();
  let ne;
  var fe = d(Y);
  return wn(fe, (W) => m(T, W), () => n(T)), wn(Y, (W) => m(R, W), () => n(R)), D(() => {
    ne = Oe(Y, 1, "canvas", null, ne, { selecting: c(), framed: o() === "framed" }), _e(Y, "hidden", !l());
  }), y(t, Y), ft(z);
}
var ep = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), tp = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), np = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), rp = /* @__PURE__ */ A('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), ap = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), sp = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), op = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function lp(t, e) {
  dt(e, !0);
  let r = oe(e, "rows", 19, () => []), a = oe(e, "rules", 19, () => []), s = oe(e, "root", 3, null), o = oe(e, "picked", 3, null), l = oe(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => e.screen.rule !== !1);
  function c(x) {
    return e.screen.label ? e.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(r().map((x) => [
    x.key,
    e.screen.rule === !1 ? null : li(a(), e.screen.toRule(x, s()))
  ]))), f = { exclude: "✕", include: "✓" }, h = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var g = In(), _ = Fe(g);
  {
    var b = (x) => {
      var p = op(), w = d(p), R = d(w), T = d(R);
      {
        var C = (E) => {
          var H = ep();
          y(E, H);
        };
        Z(T, (E) => {
          n(i) && E(C);
        });
      }
      var L = v(T), K = d(L), G = v(L, 3);
      {
        var ee = (E) => {
          var H = tp(), N = d(H);
          D(() => P(N, e.screen.heading[1])), y(E, H);
        };
        Z(G, (E) => {
          e.screen.heading[1] && E(ee);
        });
      }
      var j = v(w);
      at(j, 21, r, Ln, (E, H, N) => {
        const de = /* @__PURE__ */ q(() => n(u).get(n(H).key));
        var ce = sp();
        let ve;
        var ae = d(ce);
        {
          var le = (Ae) => {
            const te = /* @__PURE__ */ q(() => l().has(n(H).key));
            var we = np(), Se = d(we);
            let ze;
            var je = d(Se);
            D(
              (be) => {
                ze = Oe(Se, 1, "tick svelte-1v3p82v", null, ze, { on: n(te) }), _e(Se, "aria-checked", n(te)), _e(Se, "aria-label", `select ${be ?? ""}`), P(je, n(te) ? "✓" : "");
              },
              [() => c(n(H))]
            ), J("click", Se, (be) => {
              be.stopPropagation(), e.oncheck(n(H), N, be.shiftKey);
            }), y(Ae, we);
          };
          Z(ae, (Ae) => {
            n(i) && Ae(le);
          });
        }
        var Q = v(ae), se = d(Q);
        let ue;
        var F = d(se), z = v(se), Y = v(z);
        {
          var ne = (Ae) => {
            var te = rp();
            y(Ae, te);
          };
          Z(Y, (Ae) => {
            n(H).scope === "whole inventory" && Ae(ne);
          });
        }
        var fe = v(Q), W = d(fe), pe = v(fe), Ee = d(pe), Ne = v(pe);
        {
          var Ge = (Ae) => {
            var te = ap(), we = d(te);
            D(() => P(we, n(H).detail ?? "")), y(Ae, te);
          };
          Z(Ne, (Ae) => {
            e.screen.heading[1] && Ae(Ge);
          });
        }
        D(
          (Ae, te, we) => {
            ve = Oe(ce, 1, "svelte-1v3p82v", null, ve, {
              picked: o() === n(H).key,
              clickable: e.screen.sheet !== !1
            }), ue = Oe(se, 1, "mark svelte-1v3p82v", null, ue, {
              exclude: n(de) === "exclude",
              include: n(de) === "include"
            }), _e(se, "title", h[n(de)] ?? ""), P(F, f[n(de)] ?? ""), P(z, `${Ae ?? ""} `), P(W, te), P(Ee, we);
          },
          [
            () => c(n(H)),
            () => Ke(n(H).paths),
            () => Vt(n(H).bytes)
          ]
        ), J("click", ce, () => e.onpick(n(H))), y(E, ce);
      }), D(() => P(K, e.screen.heading[0] ?? "")), y(x, p);
    };
    Z(_, (x) => {
      r().length && x(b);
    });
  }
  y(t, g), ft();
}
bt(["click"]);
var ip = /* @__PURE__ */ Tr('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), cp = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), up = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), dp = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function rl(t, e) {
  dt(e, !0);
  let r = oe(e, "error", 3, !1), a = oe(e, "action", 3, null), s = oe(e, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  un(() => (c(), i));
  var u = dp();
  let f;
  var h = d(u);
  {
    var g = (T) => {
      var C = ip();
      y(T, C);
    };
    Z(h, (T) => {
      r() && T(g);
    });
  }
  var _ = v(h, 2), b = d(_), x = v(_, 2);
  {
    var p = (T) => {
      var C = cp(), L = d(C);
      D(() => P(L, a().label)), J("click", C, () => {
        a().run(), s()();
      }), y(T, C);
    };
    Z(x, (T) => {
      a() && T(p);
    });
  }
  var w = v(x, 2);
  {
    var R = (T) => {
      var C = up();
      J("click", C, () => s()()), y(T, C);
    };
    Z(w, (T) => {
      r() && T(R);
    });
  }
  Ut(u, (T) => Yt?.(T)), D(() => {
    f = Oe(u, 1, "glass foot toast svelte-1q6vvua", null, f, { error: r() }), P(b, e.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Wr(1, u, () => Po, () => ({ duration: 180 })), Wr(2, u, () => Po, () => ({ duration: 120 })), y(t, u), ft();
}
bt(["focusin", "focusout", "click"]);
var fp = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"> </button>'), vp = /* @__PURE__ */ A('<span class="twisty leaf svelte-pucy57">·</span>'), hp = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), pp = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), gp = /* @__PURE__ */ A('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), _p = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), bp = /* @__PURE__ */ A('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), mp = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), wp = /* @__PURE__ */ A('<div class="tree svelte-pucy57"></div>');
function yp(t, e) {
  dt(e, !0);
  let r = oe(e, "version", 3, 0), a = oe(e, "excludedDirs", 19, () => []), s = oe(e, "picked", 3, null), o = oe(e, "busy", 3, !1), l = /* @__PURE__ */ $(vt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(vt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(vt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(vt(/* @__PURE__ */ new Set()));
  async function f(p) {
    m(c, new Set(n(c)).add(p), !0);
    const w = await e.onload(p), R = new Map(n(l)), T = new Set(n(u));
    w ? (R.set(p, w), T.delete(p)) : T.add(p), m(l, R, !0), m(u, T, !0), m(c, new Set([...n(c)].filter((C) => C !== p)), !0);
  }
  function h(p) {
    if (n(i).has(p)) {
      m(i, new Set([...n(i)].filter((w) => w !== p)), !0);
      return;
    }
    m(i, new Set(n(i)).add(p), !0), n(l).has(p) || f(p);
  }
  let g = -1;
  wt(() => {
    const p = r();
    if (p !== g) {
      g = p, n(i).has(e.root) || m(i, new Set(n(i)).add(e.root), !0);
      for (const w of n(i)) f(w);
    }
  });
  const _ = /* @__PURE__ */ q(() => {
    const p = [], w = (L, K, G, ee, j, E) => {
      const H = n(l).get(L), N = n(i).has(L);
      if (p.push({
        key: L,
        name: K,
        depth: G,
        paths: ee,
        bytes: j,
        deeper: E,
        expanded: N,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: n(c).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ws(a(), L)
      }), !(!N || !H))
        for (const de of H.children)
          w(de.path, de.name, G + 1, de.paths, de.bytes, de.deeper);
    }, R = n(l).get(e.root), T = R ? R.children.reduce((L, K) => L + K.paths, 0) + R.here.paths : 0, C = R ? R.children.reduce((L, K) => L + K.bytes, 0) + R.here.bytes : 0;
    return w(e.root, e.root, 0, T, C, !0), p;
  }), b = 8;
  var x = wp();
  at(x, 21, () => n(_), (p) => p.key, (p, w) => {
    var R = mp(), T = Fe(R);
    let C;
    var L = d(T);
    let K;
    var G = v(L, 2);
    {
      var ee = (Y) => {
        var ne = fp(), fe = d(ne);
        D(() => {
          _e(ne, "aria-expanded", n(w).expanded), _e(ne, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), _e(ne, "title", n(w).expanded ? "collapse" : "expand"), P(fe, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), J("click", ne, () => h(n(w).key)), y(Y, ne);
      }, j = (Y) => {
        var ne = vp();
        y(Y, ne);
      };
      Z(G, (Y) => {
        n(w).deeper ? Y(ee) : Y(j, -1);
      });
    }
    var E = v(G, 2);
    {
      var H = (Y) => {
        var ne = hp(), fe = d(ne);
        D(() => P(fe, n(w).key)), y(Y, ne);
      }, N = (Y) => {
        var ne = pp(), fe = d(ne);
        D(() => {
          _e(ne, "title", `Show every kept file under ${n(w).key ?? ""}`), P(fe, n(w).name);
        }), J("click", ne, () => e.onpick(n(w))), y(Y, ne);
      };
      Z(E, (Y) => {
        n(w).depth === 0 ? Y(H) : Y(N, -1);
      });
    }
    var de = v(E, 2), ce = d(de), ve = v(de, 2), ae = d(ve), le = v(ve, 2), Q = v(T, 2);
    {
      var se = (Y) => {
        var ne = gp();
        let fe;
        D((W) => fe = yt(ne, "", fe, W), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, b) * 11 + 18}px`
          })
        ]), y(Y, ne);
      }, ue = (Y) => {
        var ne = _p();
        let fe;
        var W = d(ne);
        D(
          (pe, Ee, Ne) => {
            fe = yt(ne, "", fe, pe), P(W, `${Ee ?? ""} directly here · ${Ne ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, b) * 11 + 18}px`
            }),
            () => Ke(n(w).here.paths),
            () => Vt(n(w).here.bytes)
          ]
        ), y(Y, ne);
      };
      Z(Q, (Y) => {
        n(w).expanded && n(w).failed ? Y(se) : n(w).expanded && n(w).here && n(w).here.paths > 0 && Y(ue, 1);
      });
    }
    var F = v(Q, 2);
    {
      var z = (Y) => {
        var ne = bp();
        let fe;
        D((W) => fe = yt(ne, "", fe, W), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, b) * 11 + 18}px`
          })
        ]), y(Y, ne);
      };
      Z(F, (Y) => {
        n(w).truncated && Y(z);
      });
    }
    D(
      (Y, ne, fe) => {
        C = Oe(T, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), K = yt(L, "", K, Y), P(ce, ne), P(ae, fe), le.disabled = o() || n(w).excluded || n(w).depth === 0, _e(le, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, b) * 11}px` }),
        () => Ke(n(w).paths),
        () => Vt(n(w).bytes)
      ]
    ), J("click", le, () => e.onexclude(n(w))), y(p, R);
  }), y(t, x), ft();
}
bt(["click"]);
var xp = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), kp = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Sp = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ep = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Tp = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Mp = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Ap = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Rp = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Pp(t, e) {
  dt(e, !0);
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
  let i = /* @__PURE__ */ $(vt(Ou())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), f = /* @__PURE__ */ $(vt(ri())), h = /* @__PURE__ */ $(vt(window.innerWidth));
  const g = (N) => n(f) === "light" ? N.light : N.dark, _ = (N) => N in hr ? hr : Kn, b = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, x = /* @__PURE__ */ q(() => JSON.stringify(n(i), null, 2));
  un(() => {
    const N = localStorage.getItem(r);
    if (N)
      try {
        m(i, es(JSON.parse(N)), !0);
        return;
      } catch {
      }
    Ks();
  });
  function p(N) {
    m(i, es({ ...n(i), ...N }), !0), localStorage.setItem(r, JSON.stringify(n(i))), m(u, !1);
  }
  function w(N) {
    m(i, es(N), !0), localStorage.setItem(r, JSON.stringify(n(i))), m(u, !1);
  }
  function R(N) {
    p({ [N]: _(N)[N] });
  }
  function T() {
    m(f, ai(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(n(x)), m(u, !0);
  }
  var L = Rp();
  let K;
  var G = d(L), ee = v(d(G), 4), j = d(ee), E = v(G, 2);
  {
    var H = (N) => {
      var de = Ap();
      {
        const Se = (je, be = Sn, ye = Sn, Le = Sn) => {
          var Xe = xp();
          let $e;
          D(() => {
            $e = Oe(Xe, 1, "undo svelte-1hh0fwb", null, $e, { idle: !ye() }), _e(Xe, "aria-label", `Reset ${be() ?? ""}`);
          }), J("click", Xe, function(...rt) {
            Le()?.apply(this, rt);
          }), y(je, Xe);
        };
        var ce = v(d(de), 2);
        at(ce, 17, () => a, Ln, (je, be) => {
          var ye = Sp(), Le = d(ye), Xe = d(Le), $e = v(Le, 2), rt = d($e), lt = v($e, 2);
          at(lt, 17, () => n(be).rows, Ln, (st, et) => {
            var it = /* @__PURE__ */ q(() => _r(n(et), 5));
            let ht = () => n(it)[0], ct = () => n(it)[1], Ot = () => n(it)[2], Mt = () => n(it)[3], Gt = () => n(it)[4];
            const I = /* @__PURE__ */ q(() => n(i)[ht()] !== _(ht())[ht()]), U = /* @__PURE__ */ q(() => typeof Mt() == "function" ? Mt()(n(h)) : Mt());
            var ge = kp();
            let Ie;
            var tt = d(ge), re = d(tt), me = v(tt, 2), Te = v(me, 2), ke = v(Te, 2);
            Se(ke, ct, () => n(I), () => () => R(ht())), D(() => {
              Ie = Oe(ge, 1, "row svelte-1hh0fwb", null, Ie, { moved: n(I) }), P(re, ct()), _e(me, "min", Ot()), _e(me, "max", n(U)), _e(me, "step", Gt()), _e(me, "aria-label", ct()), Nr(me, n(i)[ht()]), _e(Te, "min", Ot()), _e(Te, "max", n(U)), _e(Te, "step", Gt()), _e(Te, "aria-label", `${ct() ?? ""} value`), Nr(Te, n(i)[ht()]);
            }), J("input", me, (Re) => p({ [ht()]: Number(Re.currentTarget.value) })), J("input", Te, (Re) => p({ [ht()]: Number(Re.currentTarget.value) })), y(st, ge);
          }), D(() => {
            P(Xe, n(be).title), P(rt, n(be).note);
          }), y(je, ye);
        });
        var ve = v(ce, 2), ae = d(ve), le = v(ve, 2), Q = d(le), se = v(le, 2);
        at(se, 17, () => Cu, Ln, (je, be) => {
          const ye = /* @__PURE__ */ q(() => g(n(be))), Le = /* @__PURE__ */ q(() => n(i)[n(ye)]), Xe = /* @__PURE__ */ q(() => n(be).base[n(ye)]);
          var $e = Tp(), rt = d($e), lt = d(rt), st = v(lt), et = d(st), it = v(rt, 2), ht = d(it), ct = v(it, 2);
          at(ct, 17, () => o, Ln, (I, U) => {
            var ge = /* @__PURE__ */ q(() => _r(n(U), 3));
            let Ie = () => n(ge)[0], tt = () => n(ge)[1], re = () => n(ge)[2];
            const me = /* @__PURE__ */ q(() => n(Le)[Ie()] !== n(Xe)[Ie()]);
            var Te = Ep();
            let ke;
            var Re = d(Te), Me = d(Re), Pe = v(Re, 2), xe = v(Pe, 2), De = v(xe, 2);
            Se(De, tt, () => n(me), () => () => p({
              [n(ye)]: { ...n(Le), [Ie()]: n(Xe)[Ie()] }
            })), D(() => {
              ke = Oe(Te, 1, "row svelte-1hh0fwb", null, ke, { moved: n(me) }), P(Me, tt()), _e(Pe, "max", re()), _e(Pe, "step", re() === 1 ? 0.01 : 1), _e(Pe, "aria-label", `${n(f) ?? ""} ${s[n(be).dark].title ?? ""} ${tt() ?? ""}`), Nr(Pe, n(Le)[Ie()]), _e(xe, "max", re()), _e(xe, "step", re() === 1 ? 0.01 : 1), _e(xe, "aria-label", `${n(f) ?? ""} ${s[n(be).dark].title ?? ""} ${tt() ?? ""} value`), Nr(xe, n(Le)[Ie()]);
            }), J("input", Pe, (He) => p({
              [n(ye)]: {
                ...n(Le),
                [Ie()]: Number(He.currentTarget.value)
              }
            })), J("input", xe, (He) => p({
              [n(ye)]: {
                ...n(Le),
                [Ie()]: Number(He.currentTarget.value)
              }
            })), y(I, Te);
          });
          var Ot = v(ct, 2);
          let Mt;
          var Gt = d(Ot);
          D(
            (I, U) => {
              P(lt, `${s[n(be).dark].title ?? ""} `), P(et, n(f)), P(ht, s[n(be).dark].note), Mt = yt(Ot, "", Mt, I), P(Gt, U);
            },
            [
              () => ({ background: b(n(Le)) }),
              () => b(n(Le))
            ]
          ), y(je, $e);
        });
        var ue = v(se, 2), F = v(d(ue), 4);
        let ze;
        var z = d(F), Y = d(z), ne = v(z, 2);
        Se(ne, () => "Blur at the edge", () => n(i).blurEdge !== hr.blurEdge, () => () => R("blurEdge"));
        var fe = v(ue, 2), W = v(d(fe), 4);
        at(W, 21, () => l, Ln, (je, be) => {
          var ye = /* @__PURE__ */ q(() => _r(n(be), 2));
          let Le = () => n(ye)[0], Xe = () => n(ye)[1];
          var $e = Mp(), rt = d($e), lt = d(rt), st = v(rt);
          D(() => {
            P(lt, Le()), P(st, ` — ${Xe() ?? ""}`);
          }), y(je, $e);
        });
        var pe = v(fe, 2), Ee = v(d(pe), 4), Ne = d(Ee), Ge = v(Ne, 2), Ae = v(Ge, 2), te = d(Ae), we = v(Ee, 2);
        D(() => {
          P(ae, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), P(Q, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), ze = Oe(F, 1, "row toggle svelte-1hh0fwb", null, ze, { moved: n(i).blurEdge !== hr.blurEdge }), wu(Y, n(i).blurEdge), P(te, n(u) ? "Copied" : "Copy"), Nr(we, n(x));
        }), J("click", le, T), J("change", Y, (je) => p({ blurEdge: je.currentTarget.checked })), J("click", Ne, () => w(Kn)), J("click", Ge, () => w(hr)), J("click", Ae, C);
      }
      y(N, de);
    };
    Z(E, (N) => {
      n(c) && N(H);
    });
  }
  D(() => {
    K = Oe(L, 1, "tuner svelte-1hh0fwb", null, K, { folded: !n(c) }), _e(ee, "title", n(c) ? "Fold away" : "Open"), P(j, n(c) ? "–" : "+");
  }), Wl("innerWidth", (N) => m(h, N, !0)), J("click", ee, () => m(c, !n(c))), y(t, L), ft();
}
bt(["click", "input", "change"]);
function ds(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var Cp = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), Op = /* @__PURE__ */ A('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Np = /* @__PURE__ */ A('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Lp = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">loading…</div>'), jp = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), Ip = /* @__PURE__ */ A('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), zp = /* @__PURE__ */ A('<p class="blurb"> </p>'), Dp = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), Fp = /* @__PURE__ */ A('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), qp = /* @__PURE__ */ A('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), Bp = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), Hp = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Up = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Kp = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Yp = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), Wp = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Gp(t, e) {
  dt(e, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ $("grid"), s = /* @__PURE__ */ $(0), o = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ $(vt([])), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null), u = /* @__PURE__ */ $(vt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(!1), p = /* @__PURE__ */ $(!1), w = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(vt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ $(null), C = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(0), K = /* @__PURE__ */ $(null), G = /* @__PURE__ */ $(vt({})), ee = /* @__PURE__ */ $("newest"), j = /* @__PURE__ */ $(vt(qf())), E = /* @__PURE__ */ $(null), H = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), de = /* @__PURE__ */ $(null), ce = /* @__PURE__ */ $(vt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ve = /* @__PURE__ */ q(() => n(N) ? n(de) : n(H)), ae = /* @__PURE__ */ q(() => n(N) ? n(ce) : n(R));
  let le = /* @__PURE__ */ $(null), Q = /* @__PURE__ */ $(!1), se = /* @__PURE__ */ $(vt([])), ue = /* @__PURE__ */ $(null), F = null;
  const z = /* @__PURE__ */ q(() => jo[n(s)]), Y = /* @__PURE__ */ q(() => n(z).table !== !1), ne = /* @__PURE__ */ q(() => n(Y) || n(z).tree === !0), fe = /* @__PURE__ */ q(() => n(z).sheet !== !1 && (n(c) !== null || !n(ne))), W = /* @__PURE__ */ q(() => ({
    sort: n(ee),
    ...Do(n(j)),
    ...Object.fromEntries(Object.entries(n(G)).filter(([, k]) => k.length > 0))
  })), pe = /* @__PURE__ */ q(() => n(G).kind?.length ? { kind: n(G).kind } : {}), Ee = /* @__PURE__ */ q(() => ({
    sort: "oldest",
    day: n(N)?.day,
    ...Do(n(j)),
    ...n(pe)
  })), Ne = /* @__PURE__ */ q(() => n(j).on ? n(j).look : "plain"), Ge = /* @__PURE__ */ q(() => n(se).map((k) => k.key)), Ae = /* @__PURE__ */ q(() => kh(n(se))), te = /* @__PURE__ */ q(() => ui(n(j)));
  wt(() => {
    n(te), en(() => {
      m(se, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && m(C, null);
    });
  }), wt(() => {
    n(W), en(() => {
      m(ue, null);
    });
  });
  const we = /* @__PURE__ */ q(() => n(a) === "grid" ? `grid:${JSON.stringify(n(W))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Se = /* @__PURE__ */ q(() => n(z).rule === !1 || n(u).size === 0 ? [] : n(l).filter((k) => n(u).has(k.key)).map((k) => n(z).toRule(k, n(o))).filter((k) => k && li(n(h)?.rules ?? [], k) !== "exclude")), ze = /* @__PURE__ */ q(() => (n(h)?.rules ?? []).filter((k) => k.decision === "exclude" && k.term?.column === "dir_under").map((k) => String(k.term.value).replace(/[\\/]+$/, "").toLowerCase())), je = Tu();
  function be(k, V = null) {
    const { text: he, again: ot } = _v(k), ut = new Set(n(T)?.retries);
    V && ot && ut.add(V), m(T, { text: he, retries: ut }, !0);
  }
  function ye() {
    const { retries: k } = n(T);
    m(T, null);
    for (const V of k) V();
  }
  async function Le(k, V = null) {
    try {
      return n(T)?.retries.size || m(T, null), await k();
    } catch (he) {
      return be(he, V), null;
    }
  }
  function Xe(k, { undo: V = null } = {}) {
    m(C, { text: k, undo: V }, !0);
  }
  const $e = () => n(ve)?.refresh();
  async function rt(k) {
    const V = await k;
    return n(T)?.retries.has($e) && m(T, null), V;
  }
  function lt({ error: k, ...V }) {
    return k && be(k, $e), V;
  }
  const st = Mu(
    () => {
      m(x, !0), Le(async () => {
        const k = n(c)?.at === "end" || n(c)?.at === void 0 ? void 0 : 0, { stale: V, value: he } = await je(() => Tt.counts(n(c), k));
        V || m(h, he, !0);
      }).finally(() => {
        m(x, !1);
      });
    },
    220
  );
  async function et() {
    m(g, "loading");
    const k = await Le(() => Tt.files());
    m(g, k, !0), m(b, !1), m(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function it(k = !1) {
    if (n(a) !== "triage" || !n(Y)) {
      m(l, [], !0);
      return;
    }
    m(w, !0);
    const V = n(z).name === "source_folder" && n(o) ? { root: n(o) } : {};
    k && (V.live = "1");
    const he = await Le(() => Tt.screen(n(z).name, V));
    m(l, he?.rows ?? [], !0), m(w, !1);
  }
  let ht = !1;
  wt(() => {
    n(s), n(a), en(() => {
      m(i, null), m(c, null), m(o, null), I(), n(a) === "triage" && (it(), st.now(), ht || (ht = !0, et()));
    });
  }), wt(() => {
    n(o), en(() => {
      n(a) === "triage" && (I(), it());
    });
  });
  async function ct() {
    await Le(
      async () => {
        m(K, await Tt.facets(), !0);
      },
      ct
    );
  }
  un(ct), wt(() => {
    if (!n(K)) return;
    const k = n(K).stacking?.levels ?? [];
    en(() => {
      const V = Bf(n(j), k);
      V !== n(j) && m(j, zo(V), !0);
    });
  });
  function Ot(k, V) {
    m(G, { ...n(G), [k]: V }, !0);
  }
  function Mt(k) {
    if (n(z).sheet !== !1) {
      if (n(z).drill && !n(o)) {
        m(i, k.key, !0), m(
          c,
          {
            ...n(z).toRule(k, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(o, k.key, !0);
        return;
      }
      m(i, k.key, !0), m(
        c,
        {
          ...n(z).toRule(k, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), st();
    }
  }
  function Gt(k, V, he) {
    const ot = new Set(n(u)), ut = !ot.has(k.key), Xt = he && n(f) !== null ? n(l).findIndex((gt) => gt.key === n(f)) : -1, [on, At] = Xt < 0 ? [V, V] : Xt < V ? [Xt, V] : [V, Xt];
    for (let gt = on; gt <= At; gt++)
      ut ? ot.add(n(l)[gt].key) : ot.delete(n(l)[gt].key);
    m(u, ot, !0), m(f, k.key, !0);
  }
  function I() {
    m(u, /* @__PURE__ */ new Set(), !0), m(f, null);
  }
  function U(k) {
    m(c, k, !0), m(
      i,
      null
      // it no longer corresponds to a row
    ), st();
  }
  function ge(k = !1) {
    m(c, null), m(i, null), k && m(o, null), st.now();
  }
  async function Ie() {
    m(
      b,
      !0
      // the distinct-content number now says so on its face
    ), Ic(L), await it(), st.now();
  }
  async function tt() {
    if (!n(c)) return;
    m(p, !0);
    const k = n(c).at === "end" ? void 0 : 0, V = await Le(() => Tt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(z).id} ${n(z).title}`
      },
      k
    ));
    m(p, !1), V && (m(c, null), m(i, null), await Ie());
  }
  async function re() {
    const k = n(Se);
    if (!k.length) {
      I();
      return;
    }
    m(p, !0);
    for (const V of k)
      if (!await Le(() => Tt.addRule({
        column: V.column,
        op: V.op,
        value: V.value,
        decision: "exclude",
        note: `screen ${n(z).id} ${n(z).title}`
      }))) break;
    m(p, !1), I(), m(c, null), m(i, null), await Ie();
  }
  async function me(k) {
    if (!k || Ws(n(ze), k)) return;
    m(p, !0);
    const V = await Le(() => Tt.addRule({
      column: "dir_under",
      op: "=",
      value: k,
      decision: "exclude",
      note: `screen ${n(z).id} ${n(z).title}`
    }));
    m(p, !1), V && await Ie();
  }
  const Te = (k) => me(oi(k.p ?? "")), ke = (k) => me(k.key);
  async function Re(k) {
    m(p, !0), await Le(() => Tt.deleteRule(k.id)), m(p, !1), await Ie();
  }
  async function Me(k, V) {
    m(p, !0), await Le(() => Tt.moveRule(k.id, V)), m(p, !1), await Ie();
  }
  async function Pe() {
    await Le(async () => {
      m(K, await Tt.facets(), !0);
    });
  }
  async function xe(k, V) {
    const he = await Le(() => Tt.override(k.s, V));
    return he ? (m(b, !0), st(), he.decision) : k.o ?? null;
  }
  async function De(k) {
    if (n(a) !== "grid") return Tt.page(n(c), k);
    const V = n(we), he = k ? 1e3 : 200, ot = await rt(Tt.photos({ limit: he, ...n(W), ...k || {} }));
    return n(se).length && V === n(we) && m(se, yh(n(se), ot.photos.map(na)), !0), ot;
  }
  const He = (k) => k.m ?? [{ id: k.id, s: k.s, w: k.w, h: k.h }];
  function Be(k, V, he, ot = !1) {
    if (n(a) === "grid") {
      if (n(Q) && !n(N)) {
        if (ot && n(ue) !== null) {
          const ut = n(H)?.itemsBetween(n(ue), he) ?? [];
          m(se, Wo(n(se), ut.map(na), !Ue(k)), !0);
        } else
          m(se, Yo(n(se), na(k)), !0);
        m(ue, he, !0);
        return;
      }
      Ye(k, V, he);
      return;
    }
    Le(() => Tt.revealOrigin(k.id));
  }
  function Ye(k, V, he) {
    m(
      E,
      {
        name: k.k ?? null,
        frames: He(k),
        cover: k.id,
        origin: V && Jh(V),
        prints: V ? Zh(V) : /* @__PURE__ */ new Map(),
        at: he,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ue = (k) => n(se).some((V) => V.key === Js(k));
  function Qe(k, V) {
    F = {
      from: n(se),
      adding: k === null || !Ue(k)
    }, V !== null && m(ue, V, !0);
  }
  function We(k) {
    m(se, Wo(F.from, k.map(na), F.adding), !0);
  }
  function xt() {
    F = null;
  }
  function kt() {
    m(se, [], !0), m(ue, null);
  }
  function Nt() {
    const k = n(se);
    kt(), !(k.length < 2) && Xe("Selection cleared", {
      undo: () => {
        m(Q, !0), m(se, k, !0);
      }
    });
  }
  function St(k, V) {
    m(Q, !0), m(se, Yo(n(se), na(k)), !0), m(ue, V, !0);
  }
  const qt = /* @__PURE__ */ q(() => n(E) !== null && ds(n(E).at, -1, n(ae).count, n(ae).exhausted) !== null), jt = /* @__PURE__ */ q(() => n(E) !== null && ds(n(E).at, 1, n(ae).count, n(ae).exhausted) !== null), mt = 120;
  let It = !1, M = 0;
  async function B(k, V = !1) {
    const he = performance.now();
    if (!n(E) || It || V && he - M < mt) return;
    const ot = ds(n(E).at, k, n(ae).count, n(ae).exhausted);
    if (ot !== null) {
      M = he, It = !0;
      try {
        const ut = await n(ve)?.walkTo(ot);
        if (!ut || !n(E)) return;
        Ye(ut.item, ut.tile, ot), n(E).still = !0;
      } finally {
        It = !1;
      }
    }
  }
  wt(() => {
    const k = n(E)?.at;
    if (k === void 0) return;
    const V = setTimeout(
      () => {
        for (const he of [k + 1, k - 1]) {
          const ot = he >= 0 && he < n(ae).count ? n(ve)?.tileAt(he)?.item : null;
          ot && (new Image().src = `/d/${ot.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(V);
  });
  async function S() {
    const k = n(E)?.at ?? null;
    m(E, null), await lr(), k !== null && n(ve)?.focusTile(k);
  }
  function O(k) {
    Le(() => Tt.revealPhoto(k.id));
  }
  let X = /* @__PURE__ */ $(!1);
  async function ie(k) {
    if (n(X)) return !1;
    m(X, !0);
    try {
      return await Le(async () => (await Tt.fixStack(k), !0)) ? (n(
        N
        // hidden, so it waits until it is shown
      ) && n(H)?.refresh(), await n(ve)?.refresh(), !0) : !1;
    } finally {
      m(X, !1);
    }
  }
  async function Ce(k, V) {
    const { frames: he, cover: ot, taken: ut } = n(E), Xt = k === "cover" ? xv(he, V) : k === "remove" ? kv(V) : Sv(he, ut);
    if (!await ie(Xt) || (Xe(k === "reset" && he.length === 1 ? "Put back in its stack" : Ve[k]), !n(E))) return;
    const on = k === "remove" ? he.filter((Ht) => Ht.id !== V.id) : he, At = k === "cover" ? V : on.find((Ht) => Ht.id === ot) ?? on[0], gt = await n(ve)?.indexOf(At.id) ?? -1;
    if (!n(E)) return;
    if (gt < 0) {
      m(E, null);
      return;
    }
    const { item: nn, tile: Cn } = n(ve).tileAt(gt);
    Ye(nn, Cn, gt), n(E).still = !0, n(E).taken = k === "remove" ? [...ut, V.s] : k === "reset" ? [] : ut;
  }
  const Ve = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function _t() {
    const [k] = n(se)[0].ids, { photos: V } = n(Ae);
    if (!await ie(yv(n(se)))) return;
    kt(), Xe(`Stacked ${Ke(V)} photos`);
    const he = await n(H)?.indexOf(k) ?? -1;
    he >= 0 && n(H).flash(he);
  }
  function Lt(k, V, he, ot, ut) {
    m(le, { item: k, tile: V, at: he, x: ot, y: ut }, !0);
  }
  function yn({ item: k, tile: V, at: he }) {
    return [
      {
        label: k.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ye(k, V, he)
      },
      ...n(N) ? [] : [{ label: "Same day", run: () => pt(k.id, he) }],
      { label: "Show in folder", run: () => O(k) },
      ...n(N) ? [] : [
        {
          label: Ue(k) ? "Deselect" : "Select",
          run: () => St(k, he)
        }
      ]
    ];
  }
  const ir = (k) => Tt.day({ photo: k, ...n(pe) }).catch(() => null), cr = (k) => location.pathname + (k ? `?day=${k}` : "");
  async function Bt(k, V) {
    const he = await Le(() => Tt.day({ ...k, ...n(pe) }), V);
    return he && !he.day && Xe("That photo has no date, so it is not in any day"), he?.day ? he : null;
  }
  let qe = null;
  async function pt(k, V) {
    const he = await Bt({ photo: k }, () => pt(k, V));
    !he || n(N) || (m(E, null), qe = V, history.pushState({ photo: k, entered: !0 }, "", cr(he.day)), m(N, { ...he, photo: k }, !0));
  }
  async function Pn(k) {
    const V = await Bt({ day: k }, () => Pn(k));
    !V || !n(N) || (history.replaceState({ ...history.state, photo: null }, "", cr(V.day)), m(N, { ...V, photo: null }, !0));
  }
  function Vn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", cr(null)), ma();
  }
  async function ma() {
    m(E, null), m(le, null), n(N) && (m(N, null), await lr(), qe !== null && n(H)?.flash(qe), qe = null);
  }
  async function Jr() {
    const k = new URLSearchParams(location.search).get("day"), V = k ? await Bt({ day: k }, Jr) : null;
    if (!V) {
      ma();
      return;
    }
    m(E, null), m(le, null), m(N, { ...V, photo: history.state?.photo ?? null }, !0);
  }
  un(Jr), wt(() => {
    const k = n(N)?.photo, V = n(de);
    !k || !V || en(async () => {
      const he = await V.indexOf(k);
      he < 0 || n(N)?.photo !== k || (await V.walkTo(he), V.flash(he));
    });
  });
  const Jn = (k) => rt(Tt.photos({ limit: 500, ...n(Ee), ...k || {} }));
  async function Zn() {
    const { photos: k } = n(Ae);
    try {
      await navigator.clipboard.writeText(Eh(
        {
          stacking: n(j),
          sort: n(ee),
          filters: n(G)
        },
        n(se)
      )), Xe(`Copied the ${k === 1 ? "id" : "ids"} of ${Ke(k)} ${k === 1 ? "photo" : "photos"}`);
    } catch {
      m(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Zr(k) {
    k.key !== "Escape" || n(a) !== "grid" || n(E) || n(le) || document.querySelector(".popover") || (n(N) ? Vn() : n(se).length ? Nt() : m(Q, !1));
  }
  wt(() => {
    document.title = n(N) ? `${Fr(n(N).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Zs = Wp();
  Ct("popstate", Jt, Jr), Ct("keydown", Jt, Zr, !0);
  var Qs = Fe(Zs);
  {
    var di = (k) => {
      {
        let V = /* @__PURE__ */ q(() => n(j).on && n(se).length > 1 ? _t : null);
        hv(k, {
          get facets() {
            return n(K);
          },
          get filters() {
            return n(G);
          },
          get sort() {
            return n(ee);
          },
          get stacking() {
            return n(j);
          },
          get total() {
            return n(ae).total;
          },
          get tiles() {
            return n(ae).tiles;
          },
          get stacked() {
            return n(ae).stacked;
          },
          get loading() {
            return n(ae).loading;
          },
          get day() {
            return n(N);
          },
          onday: Pn,
          onleaveday: Vn,
          get selecting() {
            return n(Q);
          },
          get selectedTally() {
            return n(Ae);
          },
          onfilter: Ot,
          onsort: (he) => m(ee, he, !0),
          onstack: (he) => m(j, zo(he), !0),
          onclear: () => m(G, {}, !0),
          onselecting: (he) => {
            m(Q, he, !0), he || Nt();
          },
          oncopy: Zn,
          get onstackthese() {
            return n(V);
          },
          get fixing() {
            return n(X);
          },
          ondeselect: Nt,
          ontriage: () => m(a, "triage")
        });
      }
    };
    Z(Qs, (k) => {
      n(a) === "grid" && k(di);
    });
  }
  var $s = v(Qs, 2);
  {
    var fi = (k) => {
      Pp(k, {});
    };
    Z($s, (k) => {
      r && k(fi);
    });
  }
  var Ka = v($s, 2);
  let eo;
  var to = d(Ka);
  {
    var vi = (k) => {
      var V = Ip(), he = d(V), ot = d(he), ut = v(he, 2);
      at(ut, 21, () => jo, Ln, (Ht, xn, Qn) => {
        var $n = Cp();
        let Mr;
        var Ar = d($n), Et = d(Ar), rn = v(Ar, 1, !0);
        D(() => {
          Mr = Oe($n, 1, "nav svelte-1n46o8q", null, Mr, { on: Qn === n(s) }), P(Et, n(xn).id), P(rn, n(xn).title);
        }), J("click", $n, () => m(s, Qn, !0)), y(Ht, $n);
      });
      var Xt = v(ut, 2);
      {
        var on = (Ht) => {
          var xn = jp(), Qn = Fe(xn), $n = d(Qn);
          {
            var Mr = (Zt) => {
              var $t = Op(), Rr = Fe($t), Qr = /* @__PURE__ */ q(() => ge.bind(null, !0)), Ya = v(Rr, 2), Wa = d(Ya);
              D(() => P(Wa, `inside ${n(o) ?? ""}`)), J("click", Rr, function(...Ga) {
                n(Qr)?.apply(this, Ga);
              }), y(Zt, $t);
            }, Ar = (Zt) => {
              var $t = Np(), Rr = d($t);
              D(() => P(Rr, n(z).relive)), J("click", $t, () => it(!0)), y(Zt, $t);
            };
            Z($n, (Zt) => {
              n(z).drill && n(o) ? Zt(Mr) : n(z).relive && Zt(Ar, 1);
            });
          }
          var Et = v(Qn, 2);
          {
            var rn = (Zt) => {
              var $t = Lp();
              y(Zt, $t);
            };
            Z(Et, (Zt) => {
              n(w) && Zt(rn);
            });
          }
          var er = v(Et, 2);
          {
            let Zt = /* @__PURE__ */ q(() => n(h)?.rules ?? []);
            lp(er, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(z);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Zt);
              },
              get picked() {
                return n(i);
              },
              onpick: Mt,
              oncheck: Gt
            });
          }
          y(Ht, xn);
        };
        Z(Xt, (Ht) => {
          n(Y) && Ht(on);
        });
      }
      var At = v(Xt, 2);
      {
        var gt = (Ht) => {
          yp(Ht, {
            get root() {
              return Gr;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(ze);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(p);
            },
            onload: (xn) => Le(() => Tt.tree(xn)),
            onpick: Mt,
            onexclude: ke
          });
        };
        Z(At, (Ht) => {
          n(z).tree && Ht(gt);
        });
      }
      var nn = v(At, 2);
      {
        let Ht = /* @__PURE__ */ q(() => n(h)?.rules ?? []), xn = /* @__PURE__ */ q(() => n(h)?.unmatched ?? null);
        wh(nn, {
          get rules() {
            return n(Ht);
          },
          get unmatched() {
            return n(xn);
          },
          get busy() {
            return n(p);
          },
          ondelete: Re,
          onmove: Me
        });
      }
      var Cn = v(nn, 2);
      ch(Cn, { oncomplete: Pe }), J("click", ot, () => m(a, "grid")), y(k, V);
    };
    Z(to, (k) => {
      n(a) === "triage" && k(vi);
    });
  }
  var hi = v(to, 2), no = d(hi);
  {
    var pi = (k) => {
      var V = Bp(), he = Fe(V), ot = d(he), ut = v(he, 2), Xt = d(ut), on = v(ut, 2);
      {
        var At = (Et) => {
          var rn = zp(), er = d(rn);
          D(() => P(er, n(z).note)), y(Et, rn);
        };
        Z(on, (Et) => {
          n(z).note && Et(At);
        });
      }
      var gt = v(on, 2);
      {
        var nn = (Et) => {
          $v(Et, {
            get screen() {
              return n(z);
            }
          });
        };
        Z(gt, (Et) => {
          n(z).name === "dimensions" && Et(nn);
        });
      }
      var Cn = v(gt, 2);
      Mf(Cn, {
        get counts() {
          return n(h);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(_);
        },
        get stale() {
          return n(b);
        },
        get candidate() {
          return n(c);
        },
        get busy() {
          return n(x);
        },
        onfiles: et
      });
      var Ht = v(Cn, 2);
      {
        var xn = (Et) => {
          var rn = Dp(), er = d(rn), Zt = d(er), $t = v(er, 2), Rr = d($t), Qr = v($t, 2), Ya = v(Qr, 2), Wa = d(Ya);
          {
            var Ga = (tr) => {
              var Pr = An("already excluded — nothing left to write");
              y(tr, Pr);
            }, Ei = (tr) => {
              var Pr = An();
              D((Ti) => P(Pr, `one exclude rule each, at the end of the order${Ti ?? ""}`), [
                () => n(Se).length < n(u).size ? ` · ${Ke(n(u).size - n(Se).length)} already excluded, skipped` : ""
              ]), y(tr, Pr);
            };
            Z(Wa, (tr) => {
              n(Se).length ? tr(Ei, -1) : tr(Ga);
            });
          }
          D(
            (tr, Pr) => {
              P(Zt, `${tr ?? ""} ticked`), $t.disabled = n(p) || !n(Se).length, P(Rr, Pr), Qr.disabled = n(p);
            },
            [
              () => Ke(n(u).size),
              () => n(p) ? "saving…" : `Exclude ${Ke(n(Se).length)}`
            ]
          ), J("click", $t, re), J("click", Qr, I), y(Et, rn);
        };
        Z(Ht, (Et) => {
          n(u).size && Et(xn);
        });
      }
      var Qn = v(Ht, 2);
      ph(Qn, {
        get candidate() {
          return n(c);
        },
        get screen() {
          return n(z);
        },
        get saving() {
          return n(p);
        },
        onedit: U,
        onconfirm: tt,
        onclear: ge
      });
      var $n = v(Qn, 2);
      {
        var Mr = (Et) => {
          var rn = Fp(), er = d(rn);
          D((Zt, $t) => P(er, `${Zt ?? ""}${$t ?? ""} loaded${n(R).exhausted ? " · all of them" : ""}${n(R).loading ? " · loading…" : ""} `), [
            () => Ke(n(R).count),
            () => n(R).total ? " of " + Ke(n(R).total) : ""
          ]), y(Et, rn);
        }, Ar = (Et) => {
          var rn = qp();
          y(Et, rn);
        };
        Z($n, (Et) => {
          n(fe) ? Et(Mr) : n(z).sheet === !1 && Et(Ar, 1);
        });
      }
      D(() => {
        P(ot, `${n(z).id ?? ""} · ${n(z).title ?? ""}`), P(Xt, n(z).blurb);
      }), y(k, V);
    };
    Z(no, (k) => {
      n(a) === "triage" && k(pi);
    });
  }
  var ro = v(no, 2);
  {
    var gi = (k) => {
      var V = In(), he = Fe(V);
      xs(he, () => n(a), (ot) => {
        {
          let ut = /* @__PURE__ */ q(() => n(a) === "grid" ? null : n(h)?.page_paths ?? null), Xt = /* @__PURE__ */ q(() => n(a) === "triage"), on = /* @__PURE__ */ q(() => n(a) === "grid" && n(Q)), At = /* @__PURE__ */ q(() => n(a) === "grid" ? n(Ne) : "plain"), gt = /* @__PURE__ */ q(() => !n(N)), nn = /* @__PURE__ */ q(() => n(a) === "grid" ? Lt : null);
          wn(
            nl(ot, {
              get key() {
                return n(we);
              },
              fetchPage: De,
              get total() {
                return n(ut);
              },
              get triage() {
                return n(Xt);
              },
              get excludedDirs() {
                return n(ze);
              },
              get selecting() {
                return n(on);
              },
              get selectedKeys() {
                return n(Ge);
              },
              get look() {
                return n(At);
              },
              get active() {
                return n(gt);
              },
              get onMenu() {
                return n(nn);
              },
              onActivate: Be,
              onOverride: xe,
              onExcludeFolder: Te,
              onSweepStart: Qe,
              onSweepMove: We,
              onSweepEnd: xt,
              onState: (Cn) => m(R, { ...n(R), ...lt(Cn) }, !0)
            }),
            (Cn) => m(H, Cn, !0),
            () => n(H)
          );
        }
      }), y(k, V);
    };
    Z(ro, (k) => {
      (n(fe) || n(a) === "grid") && k(gi);
    });
  }
  var ao = v(ro, 2);
  {
    var _i = (k) => {
      var V = Yp(), he = d(V);
      {
        var ot = (At) => {
          var gt = Hp(), nn = v(Fe(gt), 2);
          J("click", nn, Vn), y(At, gt);
        }, ut = (At) => {
          var gt = Up(), nn = v(Fe(gt), 2);
          J("click", nn, () => m(G, {}, !0)), y(At, gt);
        }, Xt = /* @__PURE__ */ q(() => Object.values(n(G)).some((At) => At.length)), on = (At) => {
          var gt = Kp(), nn = v(Fe(gt), 2);
          J("click", nn, () => location.assign("/add")), y(At, gt);
        };
        Z(he, (At) => {
          n(N) ? At(ot) : n(Xt) ? At(ut, 1) : At(on, -1);
        });
      }
      y(k, V);
    };
    Z(ao, (k) => {
      n(a) === "grid" && n(ae).total === 0 && !n(ae).loading && k(_i);
    });
  }
  var bi = v(ao, 2);
  {
    var mi = (k) => {
      {
        let V = /* @__PURE__ */ q(() => JSON.stringify(n(Ee)));
        wn(
          nl(k, {
            get key() {
              return n(V);
            },
            fetchPage: Jn,
            get look() {
              return n(Ne);
            },
            onMenu: Lt,
            onActivate: Be,
            onState: (he) => m(ce, { ...n(ce), ...lt(he) }, !0)
          }),
          (he) => m(de, he, !0),
          () => n(de)
        );
      }
    };
    Z(bi, (k) => {
      n(N) && k(mi);
    });
  }
  var so = v(Ka, 2);
  {
    var wi = (k) => {
      {
        let V = /* @__PURE__ */ q(() => n(N) ? null : (he) => pt(he, n(E).at));
        Gv(k, {
          get frames() {
            return n(E).frames;
          },
          get cover() {
            return n(E).cover;
          },
          get origin() {
            return n(E).origin;
          },
          get prints() {
            return n(E).prints;
          },
          get name() {
            return n(E).name;
          },
          get still() {
            return n(E).still;
          },
          get fixing() {
            return n(X);
          },
          onfix: Ce,
          caption: ir,
          get onsameday() {
            return n(V);
          },
          get back() {
            return n(qt);
          },
          get forward() {
            return n(jt);
          },
          onstep: B,
          onreveal: O,
          onclose: S
        });
      }
    };
    Z(so, (k) => {
      n(E) && k(wi);
    });
  }
  var oo = v(so, 2);
  {
    var yi = (k) => {
      {
        let V = /* @__PURE__ */ q(() => yn(n(le)));
        Vl(k, {
          get x() {
            return n(le).x;
          },
          get y() {
            return n(le).y;
          },
          get items() {
            return n(V);
          },
          onclose: () => m(le, null)
        });
      }
    };
    Z(oo, (k) => {
      n(le) && k(yi);
    });
  }
  var lo = v(oo, 2);
  let io;
  var co = d(lo);
  {
    var xi = (k) => {
      {
        let V = /* @__PURE__ */ q(() => n(T)?.text), he = /* @__PURE__ */ q(() => n(T)?.retries.size ? { label: "Try again", run: ye } : null);
        rl(k, {
          error: !0,
          get text() {
            return n(V);
          },
          get action() {
            return n(he);
          },
          onclose: () => m(T, null)
        });
      }
    };
    Z(co, (k) => {
      n(T) && k(xi);
    });
  }
  var ki = v(co, 2);
  {
    var Si = (k) => {
      var V = In(), he = Fe(V);
      xs(he, () => n(C), (ot) => {
        {
          let ut = /* @__PURE__ */ q(() => n(C)?.text), Xt = /* @__PURE__ */ q(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          rl(ot, {
            get text() {
              return n(ut);
            },
            get action() {
              return n(Xt);
            },
            onclose: () => m(C, null)
          });
        }
      }), y(k, V);
    };
    Z(ki, (k) => {
      n(C) && k(Si);
    });
  }
  D(() => {
    eo = Oe(Ka, 1, "shell", null, eo, { bare: n(a) === "grid" }), io = Oe(lo, 1, "status", null, io, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(E) || n(Q) && !n(N))
    });
  }), y(t, Zs), ft();
}
bt(["click"]);
bd();
Ks();
tu(location.pathname === "/add" ? _f : Gp, { target: document.getElementById("app") });
