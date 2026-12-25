var Vs = Array.isArray, ac = Array.prototype.indexOf, Ya = Array.prototype.includes, rs = Array.from, sc = Object.defineProperty, $r = Object.getOwnPropertyDescriptor, oc = Object.getOwnPropertyDescriptors, lc = Object.prototype, ic = Array.prototype, Tl = Object.getPrototypeOf, Po = Object.isExtensible;
function cc(e) {
  return typeof e == "function";
}
const hn = () => {
};
function uc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ml() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function dc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Or(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const en = 2, na = 4, as = 8, Al = 1 << 24, Dn = 16, zn = 32, pr = 64, As = 128, jn = 512, Wt = 1024, Gt = 2048, Jn = 4096, pn = 8192, Mn = 16384, Kr = 32768, Rs = 1 << 25, Sr = 65536, Ua = 1 << 17, fc = 1 << 18, ca = 1 << 19, vc = 1 << 20, ar = 1 << 25, qr = 65536, Wa = 1 << 21, ea = 1 << 22, kr = 1 << 23, Ir = Symbol("$state"), hc = Symbol("legacy props"), pc = Symbol(""), Rl = Symbol("attributes"), Ps = Symbol("class"), Cs = Symbol("style"), Ls = Symbol("text"), za = Symbol("form reset"), Ta = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), gc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function mc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function bc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function _c(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function wc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function yc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function xc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function kc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Sc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Ec() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Tc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Mc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ac() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Rc = 1, Pc = 2, Pl = 4, Cc = 8, Lc = 16, Nc = 1, Oc = 4, Ic = 8, Dc = 16, jc = 1, zc = 2, Fc = 4, Cl = 1, qc = 2, Ut = Symbol("uninitialized"), Bc = "http://www.w3.org/1999/xhtml";
function Hc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Kc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Yc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ll(e) {
  return e === this.v;
}
function Uc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Nl(e) {
  return !Uc(e, this.v);
}
let ln = null;
function ra(e) {
  ln = e;
}
function bt(e, t = !1, r) {
  ln = {
    p: ln,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      at
    ),
    l: null
  };
}
function _t(e) {
  var t = (
    /** @type {ComponentContext} */
    ln
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Ql(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ln = t.p, e ?? /** @type {T} */
  {};
}
function Ol() {
  return !0;
}
let Lr = [];
function Il() {
  var e = Lr;
  Lr = [], uc(e);
}
function Un(e) {
  if (Lr.length === 0 && !xa) {
    var t = Lr;
    queueMicrotask(() => {
      t === Lr && Il();
    });
  }
  Lr.push(e);
}
function Wc() {
  for (; Lr.length > 0; )
    Il();
}
function Dl(e) {
  var t = at;
  if (t === null)
    return ct.f |= kr, e;
  if ((t.f & Kr) === 0 && (t.f & na) === 0)
    throw e;
  xr(e, t);
}
function xr(e, t) {
  if (!(t !== null && (t.f & Mn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & As) !== 0) {
        if ((t.f & Kr) === 0)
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
const Gc = -7169;
function jt(e, t) {
  e.f = e.f & Gc | t;
}
function Js(e) {
  (e.f & jn) !== 0 || e.deps === null ? jt(e, Wt) : jt(e, Jn);
}
function jl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & en) === 0 || (t.f & qr) === 0 || (t.f ^= qr, jl(
        /** @type {Derived} */
        t.deps
      ));
}
function zl(e, t, r) {
  (e.f & Gt) !== 0 ? t.add(e) : (e.f & Jn) !== 0 && r.add(e), jl(e.deps), jt(e, Wt);
}
let La = !1;
function Xc(e) {
  var t = La;
  try {
    return La = !1, [e(), La];
  } finally {
    La = t;
  }
}
function Fl(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Un(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Co = !1;
function Vc() {
  Co || (Co = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[za]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Jc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Aa(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function lr(e) {
  var t = ct, r = at;
  Fn(null), or(null);
  try {
    return e();
  } finally {
    Fn(t), or(r);
  }
}
function Zc(e, t, r, a = r) {
  e.addEventListener(t, () => lr(r));
  const s = (
    /** @type {any} */
    e[za]
  );
  s ? e[za] = () => {
    s(), a(!0);
  } : e[za] = () => a(!0), Vc();
}
function Qc(e) {
  let t = 0, r = Br(0), a;
  return () => {
    to() && (n(r), ss(() => (t === 0 && (a = on(() => e(() => ka(r)))), t += 1, () => {
      Un(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ka(r));
      });
    })));
  };
}
var $c = Sr | ca;
function eu(e, t, r, a) {
  new tu(e, t, r, a);
}
class tu {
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
  #b = Qc(() => (this.#d = Br(this.#p), () => {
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
        at
      );
      l.b = this, l.f |= As, a(o);
    }, this.parent = /** @type {Effect} */
    at.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ra(() => {
      this.#v();
    }, $c);
  }
  #m() {
    try {
      this.#o = On(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Un(s), r && (this.#i = On(() => {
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
        Yc();
        return;
      }
      r = !0, a && Ac(), this.#i !== null && jr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        xr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = On(() => t(this.#e)), Un(() => {
      var r = this.#s = document.createDocumentFragment(), a = hr();
      r.append(a), this.#o = this.#h(() => On(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, jr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        nt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = On(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        ro(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = On(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          nt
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
    zl(t, this.#f, this.#g);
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
    var r = at, a = ct, s = ln;
    or(this.#a), Fn(this.#a), ra(this.#a.ctx);
    try {
      return Er.ensure(), t();
    } catch (o) {
      return Dl(o), null;
    } finally {
      or(r), Fn(a), ra(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && jr(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Un(() => {
      this.#u = !1, this.#d && aa(this.#d, this.#p);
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
    nt?.is_fork ? (this.#o && nt.skip_effect(this.#o), this.#n && nt.skip_effect(this.#n), this.#i && nt.skip_effect(this.#i), nt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (xn(this.#o), this.#o = null), this.#n && (xn(this.#n), this.#n = null), this.#i && (xn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return On(() => {
            var i = (
              /** @type {Effect} */
              at
            );
            i.b = this, i.f |= As, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return xr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Un(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        xr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => xr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function nu(e, t, r, a) {
  const s = Sa;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    at
  ), c = ru(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Mn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (_) {
        xr(_, i);
      }
      Ga();
    }
  }
  var h = ql();
  if (r.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ au(g))).then(d).catch((g) => xr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Ga();
  }) : v();
}
function ru() {
  var e = (
    /** @type {Effect} */
    at
  ), t = ct, r = ln, a = (
    /** @type {Batch} */
    nt
  );
  return function(o = !0) {
    or(e), Fn(t), ra(r), o && (e.f & Mn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ga(e = !0) {
  or(null), Fn(null), ra(null), e && nt?.deactivate();
}
function ql() {
  var e = (
    /** @type {Effect} */
    at
  ), t = e.b, r = (
    /** @type {Batch} */
    nt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Sa(e) {
  var t = en | Gt;
  return at !== null && (at.f |= ca), {
    ctx: ln,
    deps: null,
    effects: null,
    equals: Ll,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ut
    ),
    wv: 0,
    parent: at,
    ac: null
  };
}
const ma = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function au(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    at
  );
  a === null && bc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Br(
    /** @type {V} */
    Ut
  ), l = !ct, i = /* @__PURE__ */ new Set();
  return wu(() => {
    var c = (
      /** @type {Effect} */
      at
    ), u = Ml();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ta && u.reject(g);
      }).finally(Ga);
    } catch (g) {
      u.reject(g), Ga();
    }
    var d = (
      /** @type {Batch} */
      nt
    );
    if (l) {
      if ((c.f & Kr) !== 0)
        var h = ql();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ma);
      else
        for (const g of i.values())
          g.reject(ma);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, _ = void 0) => {
      h?.(), i.delete(u), _ !== ma && (d.activate(), _ ? (o.f |= kr, aa(o, _)) : ((o.f & kr) !== 0 && (o.f ^= kr), aa(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Aa(() => {
    for (const c of i)
      c.reject(ma);
  }), new Promise((c) => {
    function u(d) {
      function h() {
        d === s ? c(o) : u(s);
      }
      d.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function z(e) {
  const t = /* @__PURE__ */ Sa(e);
  return ri(t), t;
}
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = /* @__PURE__ */ Sa(e);
  return t.equals = Nl, t;
}
function su(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      xn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Qs(e) {
  var t, r = at, a = e.parent;
  if (!gr && a !== null && e.v !== Ut && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Mn | pn)) !== 0)
    return Hc(), e.v;
  or(a);
  try {
    e.f &= ~qr, su(e), t = li(e);
  } finally {
    or(r);
  }
  return t;
}
function Bl(e) {
  var t = Qs(e);
  if (!e.equals(t) && (e.wv = si(), (!nt?.is_fork || e.deps === null) && (nt !== null ? (nt.capture(e, t, !0), Ns?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    jt(e, Wt);
    return;
  }
  gr || (Wn !== null ? (to() || nt?.is_fork) && Wn.set(e, t) : Js(e));
}
function ou(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && lr(() => {
        t.ac.abort(Ta), t.ac = null;
      }), t.fn !== null && (t.teardown = hn), Ea(t, 0), no(t));
}
function Hl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && sa(t);
}
let cs = null, Ur = null, nt = null, Ns = null, Wn = null, Os = null, xa = !1, us = !1, Jr = null, Fa = null;
var Lo = 0;
let lu = 1;
class Er {
  id = lu++;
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
    Ur === null ? cs = Ur = this : (Ur.#t = this, this.#r = Ur), Ur = this;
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
        jt(s, Gt), r(s);
      for (s of a.m)
        jt(s, Jn), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Lo++ > 1e3 && (this.#h(), cu());
    for (const c of this.#c)
      this.#u.delete(c), jt(c, Gt), this.schedule(c);
    for (const c of this.#u)
      jt(c, Jn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Jr = [], a = [], s = Fa = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Ul(c), this.#b() || this.discard(), u;
      }
    if (nt = null, s.length > 0) {
      var o = Er.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Jr = null, Fa = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Yl(c, u);
      s.length > 0 && /** @type {unknown} */
      nt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Ns = this, No(a), No(r), Ns = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      nt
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
  #y(t, r, a) {
    t.f ^= Wt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (zn | pr)) !== 0, i = l && (o & Wt) !== 0, c = i || (o & pn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Wt : (o & na) !== 0 ? r.push(s) : Pa(s) && ((o & Dn) !== 0 && this.#u.add(s), sa(s));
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
      if (s !== null && !((a.f & en) !== 0 && (a.f & (Gt | Jn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & en) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ea | Dn) && !this.async_deriveds.has(l) && (this.#u.delete(l), jt(l, Gt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), nt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      zl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Ut && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & kr) === 0 && (this.current.set(t, [r, a]), Wn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    nt = this;
  }
  deactivate() {
    nt = null, Wn = null;
  }
  flush() {
    try {
      us = !0, nt = this, this.#m();
    } finally {
      Lo = 0, Os = null, Jr = null, Fa = null, us = !1, nt = null, Wn = null, Dr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ma);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let h = cs; h !== null; h = h.#t) {
      var t = h.id < this.id, r = [];
      for (const [v, [g, _]] of this.current) {
        if (h.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (t && g !== a)
            h.current.set(v, [g, _]);
          else
            continue;
        }
        r.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const _ = h.async_deriveds.get(v);
          _ && g.promise.then(_.resolve).catch(_.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && h.discard();
        else if (r.length > 0) {
          if (t)
            for (const v of this.#g)
              h.unskip_effect(v, (g) => {
                (g.f & (Dn | ea)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Kl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const _ = this.current.get(v);
            return _ ? _[0] !== g[0] || _[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (Mn | pn | Ua)) === 0 && $s(v, u, i) && ((v.f & (ea | Dn)) !== 0 ? (jt(v, Gt), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var d of h.#s)
              h.#y(d, [], []);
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
    this.#d || (this.#d = !0, Un(() => {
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
    return (this.#i ??= Ml()).promise;
  }
  static ensure() {
    if (nt === null) {
      const t = nt = new Er();
      !us && !xa && Un(() => {
        t.#e || t.flush();
      });
    }
    return nt;
  }
  apply() {
    {
      Wn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Os = t, t.b?.is_pending && (t.f & (na | as | Al)) !== 0 && (t.f & Kr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Jr !== null && r === at && (ct === null || (ct.f & en) === 0))
        return;
      if ((a & (pr | zn)) !== 0) {
        if ((a & Wt) === 0)
          return;
        r.f ^= Wt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? cs = r : t.#t = r, r === null ? Ur = t : r.#r = t, this.linked = !1;
    }
  }
}
function iu(e) {
  var t = xa;
  xa = !0;
  try {
    for (var r; ; ) {
      if (Wc(), nt === null)
        return (
          /** @type {T} */
          r
        );
      nt.flush();
    }
  } finally {
    xa = t;
  }
}
function cu() {
  try {
    kc();
  } catch (e) {
    xr(e, Os);
  }
}
let ur = null;
function No(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Mn | pn)) === 0 && Pa(a) && (ur = /* @__PURE__ */ new Set(), sa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ei(a), ur?.size > 0)) {
        Dr.clear();
        for (const s of ur) {
          if ((s.f & (Mn | pn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Mn | pn)) === 0 && sa(c);
          }
        }
        ur.clear();
      }
    }
    ur = null;
  }
}
function Kl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & en) !== 0 ? Kl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ea | Dn)) !== 0 && (o & Gt) === 0 && $s(s, t, a) && (jt(s, Gt), eo(
        /** @type {Effect} */
        s
      ));
    }
}
function $s(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ya.call(t, s))
        return !0;
      if ((s.f & en) !== 0 && $s(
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
function eo(e) {
  nt.schedule(e);
}
function Yl(e, t) {
  if (!((e.f & zn) !== 0 && (e.f & Wt) !== 0)) {
    (e.f & Gt) !== 0 ? t.d.push(e) : (e.f & Jn) !== 0 && t.m.push(e), jt(e, Wt);
    for (var r = e.first; r !== null; )
      Yl(r, t), r = r.next;
  }
}
function Ul(e) {
  jt(e, Wt);
  for (var t = e.first; t !== null; )
    Ul(t), t = t.next;
}
let Xa = /* @__PURE__ */ new Set();
const Dr = /* @__PURE__ */ new Map();
let Wl = !1;
function Br(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Ll,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const r = Br(e);
  return ri(r), r;
}
// @__NO_SIDE_EFFECTS__
function uu(e, t = !1, r = !0) {
  const a = Br(e);
  return t || (a.equals = Nl), a;
}
function b(e, t, r = !1) {
  ct !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Gn || (ct.f & Ua) !== 0) && Ol() && (ct.f & (en | Dn | ea | Ua)) !== 0 && (sr === null || !sr.has(e)) && Mc();
  let a = r ? xt(t) : t;
  return aa(e, a, Fa);
}
function aa(e, t, r = null) {
  if (!e.equals(t)) {
    Dr.set(e, gr ? t : e.v);
    var a = Er.ensure();
    if (a.capture(e, t), (e.f & en) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Gt) !== 0 && Qs(s), Wn === null && Js(s);
    }
    e.wv = si(), Gl(e, Gt, r), at !== null && (at.f & Wt) !== 0 && (at.f & (zn | pr)) === 0 && (Ln === null ? ku([e]) : Ln.push(e)), !a.is_fork && Xa.size > 0 && !Wl && du();
  }
  return t;
}
function du() {
  Wl = !1;
  for (const e of Xa) {
    (e.f & Wt) !== 0 && jt(e, Jn);
    let t;
    try {
      t = Pa(e);
    } catch {
      t = !0;
    }
    t && sa(e);
  }
  Xa.clear();
}
function fu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function ka(e) {
  b(e, e.v + 1);
}
function Gl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Gt) === 0;
      if (c && jt(l, t), (i & Ua) !== 0)
        Xa.add(
          /** @type {Effect} */
          l
        );
      else if ((i & en) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Wn?.delete(u), (i & qr) === 0 && (i & jn && (at === null || (at.f & Wa) === 0) && (l.f |= qr), Gl(u, Jn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Dn) !== 0 && ur !== null && ur.add(d), r !== null ? r.push(d) : eo(d);
      }
    }
}
function xt(e) {
  if (typeof e != "object" || e === null || Ir in e)
    return e;
  const t = Tl(e);
  if (t !== lc && t !== ic)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Vs(e), s = /* @__PURE__ */ X(0), o = zr, l = (i) => {
    if (zr === o)
      return i();
    var c = ct, u = zr;
    Fn(null), Do(o);
    var d = i();
    return Fn(c), Do(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Ec();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ X(u.value);
          return r.set(c, h), h;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ X(Ut));
            r.set(c, d), ka(s);
          }
        } else
          b(u, Ut), ka(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Ir)
          return e;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || $r(i, c)?.writable) && (d = l(() => {
          var g = xt(h ? i[c] : Ut), _ = /* @__PURE__ */ X(g);
          return _;
        }), r.set(c, d)), d !== void 0) {
          var v = n(d);
          return v === Ut ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var h = r.get(c), v = h?.v;
          if (h !== void 0 && v !== Ut)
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
        if (c === Ir)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Ut || Reflect.has(i, c);
        if (u !== void 0 || at !== null && (!d || $r(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? xt(i[c]) : Ut, g = /* @__PURE__ */ X(v);
            return g;
          }), r.set(c, u));
          var h = n(u);
          if (h === Ut)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = r.get(c), v = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var _ = r.get(g + "");
            _ !== void 0 ? b(_, Ut) : g in i && (_ = l(() => /* @__PURE__ */ X(Ut)), r.set(g + "", _));
          }
        if (h === void 0)
          (!v || $r(i, c)?.writable) && (h = l(() => /* @__PURE__ */ X(void 0)), b(h, xt(u)), r.set(c, h));
        else {
          v = h.v !== Ut;
          var y = l(() => xt(u));
          b(h, y);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), x = Number(c);
            Number.isInteger(x) && x >= k.v && b(k, x + 1);
          }
          ka(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== Ut;
        });
        for (var [u, d] of r)
          d.v !== Ut && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Tc();
      }
    }
  );
}
function Oo(e) {
  try {
    if (e !== null && typeof e == "object" && Ir in e)
      return e[Ir];
  } catch {
  }
  return e;
}
function vu(e, t) {
  return Object.is(Oo(e), Oo(t));
}
var Zt, Xl, Vl, Jl;
function hu() {
  if (Zt === void 0) {
    Zt = window, Xl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Vl = $r(t, "firstChild").get, Jl = $r(t, "nextSibling").get, Po(e) && (e[Ps] = void 0, e[Rl] = null, e[Cs] = void 0, e.__e = void 0), Po(r) && (r[Ls] = void 0);
  }
}
function hr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
  return (
    /** @type {TemplateNode | null} */
    Vl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ma(e) {
  return (
    /** @type {TemplateNode | null} */
    Jl.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ dr(e);
}
function Ve(e, t = !1) {
  {
    var r = /* @__PURE__ */ dr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ma(r) : r;
  }
}
function p(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ma(a);
  return a;
}
function pu(e) {
  e.textContent = "";
}
function Zl() {
  return !1;
}
function gu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function mu(e) {
  at === null && (ct === null && xc(), yc()), gr && wc();
}
function bu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function br(e, t) {
  var r = at;
  r !== null && (r.f & pn) !== 0 && (e |= pn);
  var a = {
    ctx: ln,
    deps: null,
    nodes: null,
    f: e | Gt | jn,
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
  nt?.register_created_effect(a);
  var s = a;
  if ((e & na) !== 0)
    Jr !== null ? Jr.push(a) : Er.ensure().schedule(a);
  else if (t !== null) {
    try {
      sa(a);
    } catch (l) {
      throw xn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ca) === 0 && (s = s.first, (e & Dn) !== 0 && (e & Sr) !== 0 && s !== null && (s.f |= Sr));
  }
  if (s !== null && (s.parent = r, r !== null && bu(s, r), ct !== null && (ct.f & en) !== 0 && (e & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      ct
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function to() {
  return ct !== null && !Gn;
}
function Aa(e) {
  const t = br(as, null);
  return jt(t, Wt), t.teardown = e, t;
}
function At(e) {
  mu();
  var t = (
    /** @type {Effect} */
    at.f
  ), r = !ct && (t & zn) !== 0 && ln !== null && !ln.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      ln
    );
    (a.e ??= []).push(e);
  } else
    return Ql(e);
}
function Ql(e) {
  return br(na | vc, e);
}
function _u(e) {
  Er.ensure();
  const t = br(pr | ca, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? jr(t, () => {
      xn(t), a(void 0);
    }) : (xn(t), a(void 0));
  });
}
function ua(e) {
  return br(na, e);
}
function wu(e) {
  return br(ea | ca, e);
}
function ss(e, t = 0) {
  return br(as | t, e);
}
function I(e, t = [], r = [], a = []) {
  nu(a, t, r, (s) => {
    br(as, () => {
      e(...s.map(n));
    });
  });
}
function Ra(e, t = 0) {
  var r = br(Dn | t, e);
  return r;
}
function On(e) {
  return br(zn | ca, e);
}
function $l(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = gr, a = ct;
    Io(!0), Fn(null);
    try {
      t.call(null);
    } finally {
      Io(r), Fn(a);
    }
  }
}
function no(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && lr(() => {
      s.abort(Ta);
    });
    var a = r.next;
    (r.f & pr) !== 0 ? r.parent = null : xn(r, t), r = a;
  }
}
function yu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & zn) === 0 && xn(t), t = r;
  }
}
function xn(e, t = !0) {
  var r = !1;
  (t || (e.f & fc) !== 0) && e.nodes !== null && e.nodes.end !== null && (xu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Rs, no(e, t && !r), Ea(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  $l(e), e.f ^= Rs, e.f |= Mn;
  var s = e.parent;
  s !== null && s.first !== null && ei(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function xu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ma(e);
    e.remove(), e = r;
  }
}
function ei(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function jr(e, t, r = !0) {
  var a = [];
  ti(e, a, !0);
  var s = () => {
    r && xn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function ti(e, t, r) {
  if ((e.f & pn) === 0) {
    e.f ^= pn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & pr) === 0) {
        var l = (s.f & Sr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & zn) !== 0 && (e.f & Dn) !== 0;
        ti(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Va(e) {
  ni(e, !0);
}
function ni(e, t) {
  if ((e.f & pn) !== 0) {
    e.f ^= pn, (e.f & Wt) === 0 && (jt(e, Gt), Er.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Sr) !== 0 || (r.f & zn) !== 0;
      ni(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function ro(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ma(r);
      t.append(r), r = s;
    }
}
let qa = !1, gr = !1;
function Io(e) {
  gr = e;
}
let ct = null, Gn = !1;
function Fn(e) {
  ct = e;
}
let at = null;
function or(e) {
  at = e;
}
let sr = null;
function ri(e) {
  ct !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let yn = null, Tn = 0, Ln = null;
function ku(e) {
  Ln = e;
}
let ai = 1, Nr = 0, zr = Nr;
function Do(e) {
  zr = e;
}
function si() {
  return ++ai;
}
function Pa(e) {
  var t = e.f;
  if ((t & Gt) !== 0)
    return !0;
  if (t & en && (e.f &= ~qr), (t & Jn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Pa(
        /** @type {Derived} */
        o
      ) && Bl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & jn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Wn === null && jt(e, Wt);
  }
  return !1;
}
function oi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & en) !== 0 ? oi(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? jt(o, Gt) : (o.f & Wt) !== 0 && jt(o, Jn), eo(
        /** @type {Effect} */
        o
      ));
    }
}
function li(e) {
  var t = yn, r = Tn, a = Ln, s = ct, o = sr, l = ln, i = Gn, c = zr, u = e.f;
  yn = /** @type {null | Value[]} */
  null, Tn = 0, Ln = null, ct = (u & (zn | pr)) === 0 ? e : null, sr = null, ra(e.ctx), Gn = !1, zr = ++Nr, e.ac !== null && (lr(() => {
    e.ac.abort(Ta);
  }), e.ac = null);
  try {
    e.f |= Wa;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= Kr;
    var v = e.deps, g = nt?.is_fork;
    if (yn !== null) {
      var _;
      if (g || Ea(e, Tn), v !== null && Tn > 0)
        for (v.length = Tn + yn.length, _ = 0; _ < yn.length; _++)
          v[Tn + _] = yn[_];
      else
        e.deps = v = yn;
      if (to() && (e.f & jn) !== 0)
        for (_ = Tn; _ < v.length; _++)
          (v[_].reactions ??= []).push(e);
    } else !g && v !== null && Tn < v.length && (Ea(e, Tn), v.length = Tn);
    if (Ol() && Ln !== null && !Gn && v !== null && (e.f & (en | Jn | Gt)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      Ln.length; _++)
        oi(
          Ln[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Nr++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = Nr;
      if (t !== null)
        for (const y of t)
          y.rv = Nr;
      Ln !== null && (a === null ? a = Ln : a.push(.../** @type {Source[]} */
      Ln));
    }
    return (e.f & kr) !== 0 && (e.f ^= kr), h;
  } catch (y) {
    return Dl(y);
  } finally {
    e.f ^= Wa, yn = t, Tn = r, Ln = a, ct = s, sr = o, ra(l), Gn = i, zr = c;
  }
}
function Su(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = ac.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & en) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (yn === null || !Ya.call(yn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & jn) !== 0 && (o.f ^= jn, o.f &= ~qr), o.v !== Ut && Js(o), o.ac !== null && lr(() => {
      o.ac.abort(Ta), o.ac = null, jt(o, Gt);
    }), ou(o), Ea(o, 0);
  }
}
function Ea(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Su(e, r[a]);
}
function sa(e) {
  var t = e.f;
  if ((t & Mn) === 0) {
    jt(e, Wt);
    var r = at, a = qa;
    at = e, qa = (t & (zn | pr)) === 0;
    try {
      (t & (Dn | Al)) !== 0 ? yu(e) : no(e), $l(e);
      var s = li(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ai;
      var o;
    } finally {
      qa = a, at = r;
    }
  }
}
async function Tr() {
  await Promise.resolve(), iu();
}
function n(e) {
  var t = e.f, r = (t & en) !== 0;
  if (ct !== null && !Gn) {
    var a = at !== null && (at.f & Mn) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = ct.deps;
      if ((ct.f & Wa) !== 0)
        e.rv < Nr && (e.rv = Nr, yn === null && s !== null && s[Tn] === e ? Tn++ : yn === null ? yn = [e] : yn.push(e));
      else {
        ct.deps ??= [], Ya.call(ct.deps, e) || ct.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [ct] : Ya.call(o, ct) || o.push(ct);
      }
    }
  }
  if (gr && Dr.has(e))
    return Dr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (gr) {
      var i = l.v;
      return ((l.f & Wt) === 0 && l.reactions !== null || ci(l)) && (i = Qs(l)), Dr.set(l, i), i;
    }
    var c = (l.f & jn) === 0 && !Gn && ct !== null && (qa || (ct.f & jn) !== 0), u = (l.f & Kr) === 0;
    Pa(l) && (c && (l.f |= jn), Bl(l)), c && !u && (Hl(l), ii(l));
  }
  if (Wn?.has(e))
    return Wn.get(e);
  if ((e.f & kr) !== 0)
    throw e.v;
  return e.v;
}
function ii(e) {
  if (e.f |= jn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & en) !== 0 && (t.f & jn) === 0 && (Hl(
        /** @type {Derived} */
        t
      ), ii(
        /** @type {Derived} */
        t
      ));
}
function ci(e) {
  if (e.v === Ut) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Dr.has(t) || (t.f & en) !== 0 && ci(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function on(e) {
  var t = Gn;
  try {
    return Gn = !0, e();
  } finally {
    Gn = t;
  }
}
const Eu = ["touchstart", "touchmove"];
function Tu(e) {
  return Eu.includes(e);
}
const ba = Symbol("events"), ui = /* @__PURE__ */ new Set(), Is = /* @__PURE__ */ new Set();
function Mu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Ds.call(t, o), !o.cancelBubble)
      return lr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Un(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Pt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Mu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Aa(() => {
    t.removeEventListener(e, l, o);
  });
}
function Z(e, t, r) {
  (t[ba] ??= {})[e] = r;
}
function Ct(e) {
  for (var t = 0; t < e.length; t++)
    ui.add(e[t]);
  for (var r of Is)
    r(e);
}
let jo = null;
function Ds(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  jo = e;
  var l = 0, i = jo === e && e[ba];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ba] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    sc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = ct, h = at;
    Fn(null), or(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var _ = o[ba]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (y) {
          v ? g.push(y) : v = y;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let y of g)
          queueMicrotask(() => {
            throw y;
          });
        throw v;
      }
    } finally {
      e[ba] = t, delete e.currentTarget, Fn(d), or(h);
    }
  }
}
const Au = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Ru(e) {
  return (
    /** @type {string} */
    Au?.createHTML(e) ?? e
  );
}
function di(e) {
  var t = gu("template");
  return t.innerHTML = Ru(e.replaceAll("<!>", "<!---->")), t.content;
}
function oa(e, t) {
  var r = (
    /** @type {Effect} */
    at
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(e, t) {
  var r = (t & Cl) !== 0, a = (t & qc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = di(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ dr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Xl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      oa(i, c);
    } else
      oa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Pu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Cl) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        di(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ dr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ dr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ dr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ dr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      oa(d, h);
    } else
      oa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Rn(e, t) {
  return /* @__PURE__ */ Pu(e, t, "svg");
}
function Qt(e = "") {
  {
    var t = hr(e + "");
    return oa(t, t), t;
  }
}
function Xn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = hr();
  return e.append(t, r), oa(t, r), e;
}
function w(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let js = !0;
function O(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ls] ??= e.nodeValue) && (e[Ls] = r, e.nodeValue = `${r}`);
}
function Cu(e, t) {
  return Lu(e, t);
}
const Na = /* @__PURE__ */ new Map();
function Lu(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  hu();
  var c = void 0, u = _u(() => {
    var d = r ?? t.appendChild(hr());
    eu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        bt({});
        var _ = (
          /** @type {ComponentContext} */
          ln
        );
        o && (_.c = o), s && (a.$$events = s), js = l, c = e(g, a) || {}, js = !0, _t();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var _ = 0; _ < g.length; _++) {
        var y = g[_];
        if (!h.has(y)) {
          h.add(y);
          var m = Tu(y);
          for (const M of [t, document]) {
            var k = Na.get(M);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Na.set(M, k));
            var x = k.get(y);
            x === void 0 ? (M.addEventListener(y, Ds, { passive: m }), k.set(y, 1)) : k.set(y, x + 1);
          }
        }
      }
    };
    return v(rs(ui)), Is.add(v), () => {
      for (var g of h)
        for (const m of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            Na.get(m)
          ), y = (
            /** @type {number} */
            _.get(g)
          );
          --y == 0 ? (m.removeEventListener(g, Ds), _.delete(g), _.size === 0 && Na.delete(m)) : _.set(g, y);
        }
      Is.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Nu.set(c, u), c;
}
let Nu = /* @__PURE__ */ new WeakMap();
class ao {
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
        Va(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Va(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (xn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            ro(l, u), u.append(hr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            xn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), jr(l, i, !1)) : i();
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
      r.includes(a) || (xn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      nt
    ), s = Zl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = hr();
        o.append(l), this.#t.set(t, {
          effect: On(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          On(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#r)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function V(e, t, r = !1) {
  var a = new ao(e), s = r ? Sr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ra(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Ou = Symbol("NaN");
function zs(e, t, r) {
  var a = new ao(e);
  Ra(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Ou), a.ensure(s, r);
  });
}
function rr(e, t) {
  return t;
}
function Iu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let h = t[i];
    jr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Fs(e, rs(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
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
      pu(d), d.append(u), e.items.clear();
    }
    Fs(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Fs(e, t, r = !0) {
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
      o.f |= ar;
      const l = document.createDocumentFragment();
      ro(o, l);
    } else
      xn(t[s], r);
  }
}
var zo;
function ut(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Pl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(hr());
  }
  var d = null, h = /* @__PURE__ */ Zs(() => {
    var M = r();
    return (
      /** @type {V[]} */
      Vs(M) ? M : M == null ? [] : rs(M)
    );
  }), v, g = /* @__PURE__ */ new Map(), _ = !0;
  function y(M) {
    (x.effect.f & Mn) === 0 && (x.pending.delete(M), x.fallback = d, Du(x, v, l, t, a), d !== null && (v.length === 0 ? (d.f & ar) === 0 ? Va(d) : (d.f ^= ar, _a(d, null, l)) : jr(d, () => {
      d = null;
    })));
  }
  function m(M) {
    x.pending.delete(M);
  }
  var k = Ra(() => {
    v = /** @type {V[]} */
    n(h);
    for (var M = v.length, T = /* @__PURE__ */ new Set(), A = (
      /** @type {Batch} */
      nt
    ), L = Zl(), K = 0; K < M; K += 1) {
      var D = v[K], F = a(D, K), P = _ ? null : i.get(F);
      P ? (P.v && aa(P.v, D), P.i && aa(P.i, K), L && A.unskip_effect(P.e)) : (P = ju(
        i,
        _ ? l : zo ??= hr(),
        D,
        F,
        K,
        s,
        t,
        r
      ), _ || (P.e.f |= ar), i.set(F, P)), T.add(F);
    }
    if (M === 0 && o && !d && (_ ? d = On(() => o(l)) : (d = On(() => o(zo ??= hr())), d.f |= ar)), M > T.size && _c(), !_)
      if (g.set(A, T), L) {
        for (const [Y, C] of i)
          T.has(Y) || A.skip_effect(C.e);
        A.oncommit(y), A.ondiscard(m);
      } else
        y(A);
    n(h);
  }), x = { effect: k, items: i, pending: g, outrogroups: null, fallback: d };
  _ = !1;
}
function ha(e) {
  for (; e !== null && (e.f & zn) === 0; )
    e = e.next;
  return e;
}
function Du(e, t, r, a, s) {
  var o = (a & Cc) !== 0, l = t.length, i = e.items, c = ha(e.effect.first), u, d = null, h, v = [], g = [], _, y, m, k;
  if (o)
    for (k = 0; k < l; k += 1)
      _ = t[k], y = s(_, k), m = /** @type {EachItem} */
      i.get(y).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (k = 0; k < l; k += 1) {
    if (_ = t[k], y = s(_, k), m = /** @type {EachItem} */
    i.get(y).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(m), P.done.delete(m);
    if ((m.f & pn) !== 0 && (Va(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
      if (m.f ^= ar, m === c)
        _a(m, null, r);
      else {
        var x = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), yr(e, d, m), yr(e, m, x), _a(m, x, r), d = m, v = [], g = [], c = ha(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < g.length) {
          var M = g[0], T;
          d = M.prev;
          var A = v[0], L = v[v.length - 1];
          for (T = 0; T < v.length; T += 1)
            _a(v[T], M, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          yr(e, A.prev, L.next), yr(e, d, A), yr(e, L, M), c = M, d = L, k -= 1, v = [], g = [];
        } else
          u.delete(m), _a(m, c, r), yr(e, m.prev, m.next), yr(e, m, d === null ? e.effect.first : d.next), yr(e, d, m), d = m;
        continue;
      }
      for (v = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ha(c.next);
      if (c === null)
        continue;
    }
    (m.f & ar) === 0 && v.push(m), d = m, c = ha(m.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Fs(e, rs(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (m of u)
        (m.f & pn) === 0 && K.push(m);
    for (; c !== null; )
      (c.f & pn) === 0 && c !== e.fallback && K.push(c), c = ha(c.next);
    var D = K.length;
    if (D > 0) {
      var F = (a & Pl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < D; k += 1)
          K[k].nodes?.a?.measure();
        for (k = 0; k < D; k += 1)
          K[k].nodes?.a?.fix();
      }
      Iu(e, K, F);
    }
  }
  o && Un(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function ju(e, t, r, a, s, o, l, i) {
  var c = (l & Rc) !== 0 ? (l & Lc) === 0 ? /* @__PURE__ */ uu(r, !1, !1) : Br(r) : null, u = (l & Pc) !== 0 ? Br(s) : null;
  return {
    v: c,
    i: u,
    e: On(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function _a(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & ar) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ma(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function yr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function os(e, t, ...r) {
  var a = new ao(e);
  Ra(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Sr);
}
const zu = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => zu(),
  tasks: /* @__PURE__ */ new Set()
};
function fi() {
  const e = fr.now();
  fr.tasks.forEach((t) => {
    t.c(e) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(fi);
}
function Fu(e) {
  let t;
  return fr.tasks.size === 0 && fr.tick(fi), {
    promise: new Promise((r) => {
      fr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      fr.tasks.delete(t);
    }
  };
}
function Oa(e, t) {
  lr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function qu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Fo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = qu(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Bu = (e) => e;
function Hu(e, t, r) {
  var a = (
    /** @type {Effect} */
    at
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
        i = Ja(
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
        var { position: u, width: d, height: h } = getComputedStyle(e);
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
          }, v.position = "absolute", v.width = d, v.height = h;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var _ = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${_}` : _;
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
function Mr(e, t, r, a) {
  var s = (e & jc) !== 0, o = (e & zc) !== 0, l = s && o, i = (e & Fc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, h = t.style.overflow, v, g;
  function _() {
    return lr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var y = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = Ja(
        t,
        _(),
        g,
        1,
        () => {
          Oa(t, "introstart");
        },
        () => {
          Oa(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = h;
        }
      );
    },
    out(M) {
      if (!o) {
        M?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Ja(
        t,
        _(),
        v,
        0,
        () => {
          Oa(t, "outrostart");
        },
        () => {
          Oa(t, "outroend"), M?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    at
  );
  if ((m.nodes.t ??= []).push(y), s && js) {
    var k = i;
    if (!k) {
      for (var x = (
        /** @type {Effect | null} */
        m.parent
      ); x && (x.f & Sr) !== 0; )
        for (; (x = x.parent) && (x.f & Dn) === 0; )
          ;
      k = !x || (x.f & Kr) !== 0;
    }
    k && ua(() => {
      on(() => y.in());
    });
  }
}
function Ja(e, t, r, a, s, o) {
  var l = a === 1;
  if (cc(t)) {
    var i, c = !1;
    return Un(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Ja(e, k, r, a, s, o);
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
      abort: hn,
      deactivate: hn,
      reset: hn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: h, easing: v = Bu } = t;
  var g = [];
  if (l && r === void 0 && (h && h(0, 1), d)) {
    var _ = Fo(d(0, 1));
    g.push(_, _);
  }
  var y = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var x = a - k, M = (
      /** @type {number} */
      t.duration * Math.abs(x)
    ), T = [];
    if (M > 0) {
      var A = !1;
      if (d)
        for (var L = Math.ceil(M / 16.666666666666668), K = 0; K <= L; K += 1) {
          var D = k + x * v(K / L), F = Fo(d(D, 1 - D));
          T.push(F), A ||= F.overflow === "hidden";
        }
      A && (e.style.overflow = "hidden"), y = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return k + x * v(P / M);
      }, h && Fu(() => {
        if (m.playState !== "running") return !1;
        var P = y();
        return h(P, 1 - P), !0;
      });
    }
    m = e.animate(T, { duration: M, fill: "forwards" }), m.onfinish = () => {
      y = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = hn);
    },
    deactivate: () => {
      o = hn;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => y()
  };
}
function Bt(e, t, r) {
  ua(() => {
    var a = on(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function vi(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = vi(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Ku() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = vi(e)) && (a && (a += " "), a += t);
  return a;
}
function so(e) {
  return typeof e == "object" ? Ku(e) : e ?? "";
}
const qo = [...` 	
\r\f \v\uFEFF`];
function Yu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || qo.includes(a[l - 1])) && (i === a.length || qo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Bo(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Uu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Bo(a)), s && (r += Bo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function ze(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Ps]
  );
  if (l !== r || l === void 0) {
    var i = Yu(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Ps] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function ds(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Rt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Cs]
  );
  if (s !== t) {
    var o = Uu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Cs] = t;
  } else a && (Array.isArray(a) ? (ds(e, r?.[0], a[0]), ds(e, r?.[1], a[1], "important")) : ds(e, r, a));
  return a;
}
function wa(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Vs(t))
      return Kc();
    for (var a of e.options)
      a.selected = t.includes(Ho(a));
    return;
  }
  for (a of e.options) {
    var s = Ho(a);
    if (vu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ia(e) {
  var t = new MutationObserver(() => {
    "__value" in e && wa(e, e.__value);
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
  }), Aa(() => {
    t.disconnect();
  });
}
function Ho(e) {
  return "__value" in e ? e.__value : e.value;
}
const Wu = Symbol("is custom element"), Gu = Symbol("is html"), Xu = gc ? "progress" : "PROGRESS";
function Vr(e, t) {
  var r = oo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Xu) || (e.value = t ?? "");
}
function Vu(e, t) {
  var r = oo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function he(e, t, r, a) {
  var s = oo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[pc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Ju(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function oo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Rl] ??= {
      [Wu]: e.nodeName.includes("-"),
      [Gu]: e.namespaceURI === Bc
    }
  );
}
var Ko = /* @__PURE__ */ new Map();
function Ju(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ko.get(t);
  if (r) return r;
  Ko.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = oc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Tl(s);
  }
  return r;
}
function hi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Zc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = fs(e) ? vs(o) : o, r(o), nt !== null && a.add(nt), await Tr(), o !== (o = t())) {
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
  on(t) == null && e.value && (r(fs(e) ? vs(e.value) : e.value), nt !== null && a.add(nt)), ss(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        nt
      );
      if (a.has(o))
        return;
    }
    fs(e) && s === vs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function fs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function vs(e) {
  return e === "" ? null : +e;
}
class lo {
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
          lo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Zu = /* @__PURE__ */ new lo({
  box: "border-box"
});
function Hr(e, t, r) {
  var a = Zu.observe(e, () => r(e[t]));
  ua(() => (on(() => r(e[t])), a));
}
function hs(e, t) {
  return e === t || e?.[Ir] === t;
}
function cn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    ln.r
  ), o = (
    /** @type {Effect} */
    at
  );
  return ua(() => {
    var l, i;
    return ss(() => {
      l = i, i = [], on(() => {
        hs(r(...i), e) || (t(e, ...i), l && hs(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Rs; )
        c = c.parent;
      const u = () => {
        i && hs(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Qu(e, t, r = t) {
  var a = e === "x", s = () => lr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ss(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ua(s), Aa(() => {
    removeEventListener("scroll", s);
  });
}
function pi(e, t) {
  Jc(window, ["resize"], () => lr(() => t(window[e])));
}
function re(e, t, r, a) {
  var s = !0, o = (r & Ic) !== 0, l = (r & Dc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Sa(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = Ir in e || hc in e;
    h = $r(e, t)?.set ?? (v && t in e ? (T) => e[t] = T : void 0);
  }
  var g, _ = !1;
  o ? [g, _] = Xc(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), h && (Sc(), h(g)));
  var y;
  if (y = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (c = !0, T);
  }, (r & Oc) === 0)
    return y;
  if (h) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, A) {
        return arguments.length > 0 ? ((!A || m || _) && h(A ? y() : T), T) : y();
      })
    );
  }
  var k = !1, x = ((r & Nc) !== 0 ? Sa : Zs)(() => (k = !1, y()));
  o && n(x);
  var M = (
    /** @type {Effect} */
    at
  );
  return (
    /** @type {() => V} */
    (function(T, A) {
      if (arguments.length > 0) {
        const L = A ? n(x) : o ? xt(T) : T;
        return b(x, L), k = !0, i !== void 0 && (i = L), T;
      }
      return gr && k || (M.f & Mn) !== 0 ? x.v : n(x);
    })
  );
}
function gn(e) {
  ln === null && mc(), At(() => {
    const t = on(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const $u = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add($u);
function ed(e) {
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
async function nr(e, t = {}) {
  const r = await fetch(e + ed(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Ar(e, t) {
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
function Yo(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ot = {
  // --- reads
  photos: (e) => nr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => nr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => nr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => nr("/api/triage/counts", { ...Yo(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => nr("/api/triage/files"),
  screen: (e, t = {}) => nr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => nr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => nr("/api/triage/page", { ...Yo(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => nr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Ar("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Ar("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Ar("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Ar("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Ar("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Ar("/api/reveal", { id: e }),
  revealOrigin: (e) => Ar("/api/reveal", { origin: e }),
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
  rebuildStatus: () => nr("/api/triage/rebuild")
};
function td() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function nd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Uo = ["B", "KB", "MB", "GB", "TB"];
function An(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Uo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Uo[r]}`;
}
function rt(e) {
  return (Number(e) || 0).toLocaleString();
}
function Fr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
const rd = new Intl.DateTimeFormat(void 0, { month: "long", year: "numeric" }), ad = new Intl.DateTimeFormat(void 0, { month: "short", year: "numeric" });
function io(e, t = !1) {
  if (!e) return "No date";
  const [r, a] = e.split("-").map(Number);
  return (t ? ad : rd).format(new Date(r, a - 1));
}
const sd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "long" }), od = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ld = new Intl.DateTimeFormat(void 0, { weekday: "long" });
function Wo(e, t = !1) {
  if (!e) return { name: "No date", weekday: "" };
  const [r, a, s] = e.split("-").map(Number), o = new Date(r, a - 1, s);
  return { name: (t ? od : sd).format(o), weekday: ld.format(o) };
}
const gi = "photos.days";
function id() {
  return localStorage.getItem(gi) !== "off";
}
function cd(e) {
  return localStorage.setItem(gi, e ? "on" : "off"), e;
}
async function cr(e, t) {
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
const Go = 2e3, Nn = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (e) => cr("/scan", e === void 0 ? {} : { source: e }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Go)
      await cr("/choose", { [e]: t.slice(r, r + Go) });
  }
}, qs = (e) => `/api/import/t/${e.s}.webp`, ud = (e) => `/api/import/p/${e.s}.webp`, dd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Za = (e) => dd[e.hint], mi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Bs = (e) => e ? Fr(e) : "No reliable date";
function fd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ls(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Hs = (e, t, r = t + "s") => `${rt(e)} ${e === 1 ? t : r}`, Ks = (e, t) => [e && Hs(e, "photo"), t && Hs(t, "video")].filter(Boolean).join(" and "), Ys = "http://www.w3.org/2000/svg", Cr = {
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
}, vr = {
  ...Cr,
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
}, vd = [
  { dark: "tint", light: "tintLight", base: Cr },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], Us = /* @__PURE__ */ new Set();
let Yn = { ...vr };
function hd() {
  return Yn;
}
function ps(e) {
  Yn = md(e), co();
  for (const t of Us) t(Yn);
  return Yn;
}
function pd(e) {
  return Us.add(e), () => Us.delete(e);
}
function ya(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function gd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: $t(ya(e.r, t.r), 0, 255),
    g: $t(ya(e.g, t.g), 0, 255),
    b: $t(ya(e.b, t.b), 0, 255),
    a: $t(ya(e.a, t.a), 0, 1)
  };
}
function md(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(vr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = gd(t[a], s) : r[a] = ya(t[a], s);
  return r;
}
function Cn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Dt(a, 3)})`;
}
function Dt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Xo(e, t) {
  const r = 0.4 + $t(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - $t(t, 0, 100) / 100) };
}
function Vo(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? $t(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return $t(o ** (0.1 + $t(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const bd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function _d(e, t, r) {
  const a = $t(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const _ = g / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const h = [], v = (g, _, y, m) => {
    let k = Math.atan2(g, -_);
    k < 0 && (k += Math.PI * 2);
    let x = Math.atan2(m, y);
    x < 0 && (x += Math.PI * 2);
    const M = Dt(Vo(x, r), 3);
    h.push(`rgba(255, 255, 255, ${M}) ${Dt(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, _, y] of bd)
    for (let m = 0; m <= u; m++) {
      const [k, x] = d[y ? u - m : m];
      v(g * (i + k), _ * (c + x), g * k ** (a - 1), -_ * x ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Dt(Vo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function co() {
  const e = Yn, t = document.documentElement.style, r = Xo(e.refFresnelRange, e.refFresnelHardness), a = Xo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Dt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Dt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Cn(e.tint)), t.setProperty("--glass-tint-light", Cn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Cn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Cn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Cn(e.control)), t.setProperty("--glass-ctl-light", Cn(e.controlLight)), t.setProperty("--glass-text-dark", Cn(e.ink)), t.setProperty("--glass-text-light", Cn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Cn(e.tally)), t.setProperty("--glass-tint-tally-light", Cn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Cn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Cn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Dt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Dt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Dt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Dt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Dt(e.shadowX)}px ${Dt(-e.shadowY)}px ${Dt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Dt($t(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Dt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Dt(Math.log2($t(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Dt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Dt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Dt($t(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Dt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Dt(a.blur)}px`);
}
function $t(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function wd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const yd = 0.75;
function xd(e, t, r) {
  const a = e / 2, s = t / 2, o = $t(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => wd(v - a, g - s, a, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, _ = Math.asin($t(g * g, 0, 1)), y = Math.asin($t(Math.sin(_) / c, 0, 1));
    h[v] = Math.tan(_ - y) * i;
  }
  return (v, g) => {
    const _ = Math.max(-u(v, g), yd);
    if (_ >= i) return null;
    const y = h[Math.round(_ / i * d)];
    if (y === 0) return null;
    const m = 0.75, k = u(v + m, g) - u(v - m, g), x = u(v, g + m) - u(v, g - m), M = Math.hypot(k, x);
    if (M === 0) return null;
    const T = -y / M;
    return { dx: k * T, dy: x * T };
  };
}
function kd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let y = 0; y < o; y++)
    for (let m = 0; m < s; m++) {
      const k = a((m + 0.5) / r, (y + 0.5) / r);
      if (!k) continue;
      const x = y * s + m;
      h[x] = k.dx, v[x] = k.dy;
      const M = Math.hypot(k.dx, k.dy);
      M > g && (g = M);
    }
  const _ = g > 0 ? 127 / g : 0;
  for (let y = 0; y < d; y++) {
    const m = y * 4;
    u[m] = 128 + $t(Math.round(h[y] * _), -127, 127), u[m + 1] = 128 + $t(Math.round(v[y] * _), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const gs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ms(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Dt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Sd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, Ed = 0;
function Td() {
  if (Wr) return Wr;
  const e = document.createElementNS(Ys, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Wr = document.createElementNS(Ys, "defs"), e.appendChild(Wr), document.body.appendChild(e), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Sd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function Ht(e) {
  const t = `glass-refract-${++Ed}`, r = document.createElementNS(Ys, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Td().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    e.style.setProperty("--glass-pre", Yn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Yn.blurEdge ? d : "");
  }
  function v() {
    const T = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return T.endsWith("px") ? { ...Yn, shapeRadius: Number.parseFloat(T) } : Yn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", _d(a, s, v()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const T = v(), A = kd(a, s, o, xd(a, s, T)), L = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + ms(A.scale * (1 + L), gs[0], "r") + ms(A.scale, gs[1], "g") + ms(A.scale * (1 - L), gs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, h();
    const K = getComputedStyle(e).backdropFilter.includes("url(");
    K || (d = "", h()), e.classList.toggle("bends", K), u = c.map((D) => Yn[D]).join(" ");
  }
  function y() {
    i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const m = new ResizeObserver(([T]) => {
    const A = T.borderBoxSize?.[0], L = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), y());
  });
  m.observe(e);
  let k = null;
  function x() {
    k?.removeEventListener("change", x), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", x), y();
  }
  x();
  const M = pd(() => {
    g(), c.map((T) => Yn[T]).join(" ") !== u ? y() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), M(), m.disconnect(), k.removeEventListener("change", x), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Md = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), Ad = /* @__PURE__ */ R("<section><!> <!></section>");
function uo(e, t) {
  let r = re(t, "title", 3, ""), a = re(t, "middle", 3, !1);
  var s = Ad();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Md(), h = f(d);
      I(() => O(h, r())), w(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  os(c, () => t.children), Bt(s, (u) => Ht?.(u)), I(() => o = ze(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), w(e, s);
}
var Rd = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), Pd = /* @__PURE__ */ Rn('<path d="m15 25 6.5 6.5L34 18"></path>'), Cd = /* @__PURE__ */ Rn('<path d="M24 14v13M24 33.5v.1"></path>'), Ld = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Nd = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Od = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Id = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), Dd = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), jd = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), zd = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Fd(e, t) {
  bt(t, !0);
  const r = (i) => {
    var c = Rd(), u = f(c);
    I(
      (d) => {
        he(c, "title", t.batch.source), O(u, d);
      },
      [() => ls(t.batch.source)]
    ), w(i, c);
  }, a = /* @__PURE__ */ z(() => t.batch.summary), s = /* @__PURE__ */ z(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ z(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ z(() => [
    [
      "Added",
      Ks(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && An(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && rt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && rt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && rt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && rt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && rt(n(s))
    ]
  ].filter((i) => i[1]));
  uo(e, {
    middle: !0,
    children: (i, c) => {
      var u = zd(), d = Ve(u);
      let h;
      var v = p(f(d));
      {
        var g = (D) => {
          var F = Pd();
          w(D, F);
        }, _ = (D) => {
          var F = Cd();
          w(D, F);
        };
        V(v, (D) => {
          n(a).complete ? D(g) : D(_, -1);
        });
      }
      var y = p(d, 2);
      {
        var m = (D) => {
          var F = Ld(), P = p(Ve(F), 2), Y = p(f(P));
          r(Y), w(D, F);
        }, k = (D) => {
          var F = Nd(), P = p(Ve(F), 2), Y = f(P);
          r(Y), w(D, F);
        }, x = (D) => {
          var F = Dd(), P = p(Ve(F), 2), Y = f(P), C = p(Y);
          r(C);
          var U = p(C), ae = p(P, 2), oe = f(ae);
          ut(oe, 17, () => n(a).problems, ($) => $.name + $.why, ($, xe) => {
            var Te = Od(), le = f(Te), ge = f(le), Q = p(le, 2), me = f(Q);
            I(() => {
              O(ge, n(xe).name), O(me, n(xe).why);
            }), w($, Te);
          });
          var ce = p(oe, 2);
          {
            var ve = ($) => {
              var xe = Id(), Te = f(xe);
              I((le) => O(Te, `and ${le ?? ""} more`), [
                () => rt(n(a).problem_count - n(a).problems.length)
              ]), w($, xe);
            };
            V(ce, ($) => {
              n(a).problem_count > n(a).problems.length && $(ve);
            });
          }
          I(
            ($) => {
              O(Y, `${$ ?? ""} in `), O(U, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Hs(n(a).problem_count, "file")]
          ), w(D, F);
        };
        V(y, (D) => {
          n(a).complete ? D(m) : n(a).checked ? D(x, -1) : D(k, 1);
        });
      }
      var M = p(y, 2);
      ut(M, 21, () => n(l), ([D, F]) => D, (D, F) => {
        var P = /* @__PURE__ */ z(() => Or(n(F), 2));
        let Y = () => n(P)[0], C = () => n(P)[1];
        var U = jd(), ae = f(U), oe = f(ae), ce = p(ae), ve = f(ce);
        I(() => {
          O(oe, Y()), O(ve, C());
        }), w(D, U);
      });
      var T = p(M, 2), A = f(T), L = p(A, 2), K = f(L);
      I(() => {
        h = ze(d, 0, "mark svelte-7wjaef", null, h, { bad: !n(a).complete }), O(K, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", A, function(...D) {
        t.onread?.apply(this, D);
      }), Z("click", L, () => {
        t.onread(), location.assign("/");
      }), w(i, u);
    },
    $$slots: { default: !0 }
  }), _t();
}
Ct(["click"]);
const qd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function bi(e) {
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
  const o = pa(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = qd[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = pa(d)[pa(d).indexOf(t) + u];
    else if (d) {
      const h = pa(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...r.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], g = v ? pa(v) : [];
      i = g.find((_) => _.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function pa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Qa(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function $a(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Bd = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Hd = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function _i(e, t) {
  bt(t, !0);
  let r = re(t, "items", 19, () => []), a = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  At(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), gn(() => {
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
  var c = Hd();
  Pt("pointerdown", Zt, (d) => n(s) && !n(s).contains(d.target) && a()()), Pt("scroll", Zt, () => a()()), Pt("blur", Zt, () => a()()), Pt("keydown", Zt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ut(c, 21, r, (d) => d.label, (d, h) => {
    var v = Bd(), g = f(v), _ = f(g);
    I(() => O(_, n(h).label)), Z("click", v, () => i(n(h))), w(d, v);
  }), cn(c, (d) => b(s, d), () => n(s)), Bt(c, (d) => Ht?.(d)), I(() => u = Rt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    bi?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), Mr(1, c, () => Qa, () => ({ duration: 140 })), Mr(2, c, () => Qa, () => ({ duration: 90 })), w(e, c), _t();
}
Ct(["keydown", "contextmenu", "click"]);
var Kd = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), Yd = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function bs(e, t) {
  bt(t, !0);
  let r = re(t, "no", 3, "Keep reviewing"), a = re(t, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  At(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Yd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  os(u, () => t.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (m) => {
      var k = Kd(), x = f(k);
      I(() => O(x, r())), Z("click", k, function(...M) {
        t.onno?.apply(this, M);
      }), w(m, k);
    };
    V(h, (m) => {
      r() && m(v);
    });
  }
  var g = p(h, 2);
  let _;
  var y = f(g);
  Bt(o, (m) => Ht?.(m)), cn(o, (m) => b(s, m), () => n(s)), I(() => {
    he(o, "aria-label", t.title), O(c, t.title), _ = ze(g, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), O(y, t.yes);
  }), Pt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), Z("click", o, (m) => m.target === n(s) && t.onno()), Z("keydown", o, (m) => m.stopPropagation()), Z("click", g, function(...m) {
    t.onyes?.apply(this, m);
  }), w(e, o), _t();
}
Ct(["click", "keydown"]);
const Rr = 236, Ud = 300, Zr = 6, Ba = 8, Ws = 12, Wd = 42, Jo = 58, wi = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function yi(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: mi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Gd(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Zo(r, s, a, t)), s = [];
  }, l = yi(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: Jo, indices: u }), a += Jo;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Pr([h], t) < Rr * 0.8) {
        o();
        const _ = [[]];
        for (const m of d.items)
          Pr([{ unit: d, items: _.at(-1) }], t) <= Rr && _.push([]), _.at(-1).push(m);
        const y = Pr([{ unit: d, items: _[0] }], t);
        _.forEach((m, k) => {
          const x = k === _.length - 1;
          a = Zo(r, [{ unit: d, items: m, first: !k, last: x }], a, t, y);
        });
        continue;
      }
      const v = Pr(s, t), g = Pr([...s, h], t);
      s.length && g < Rr && Rr / g > v / Rr && o(), s.push(h), Pr(s, t) <= Rr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ta = (e) => e.unit.items.length > 1;
function xi(e, t) {
  return ta(e) || ta(t) ? Ws : Zr;
}
function Pr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Zr * (s.items.length - 1) + (ta(s) ? Ba * 2 : 0), o && (r -= xi(e[o - 1], s));
    for (const l of s.items) a += wi(l);
  }), a ? r / a : 1 / 0;
}
function Zo(e, t, r, a, s = 0) {
  const o = Pr(t, a), l = s ? Math.min(o, s) : o <= Ud ? o : Rr, i = Math.round(l), c = t.some(ta), { first: u, last: d } = t[0], h = c && u ? Wd : 0, v = d ? Ba : Zr;
  c && e.at(-1)?.panels?.length === 0 && (r += Ws - Zr);
  const g = [], _ = [];
  let y = 0;
  t.forEach((k, x) => {
    x && (y += xi(t[x - 1], k));
    const M = Math.round(y);
    if (ta(k) && (y += Ba), k.items.forEach((T, A) => {
      A && (y += Zr);
      const L = Math.round(y);
      y += wi(T) * l, g.push({ index: T.index, twin: T.twin, x: L, y: h, w: Math.round(y) - L, h: i });
    }), ta(k)) {
      y += Ba;
      const { g: T, size: A } = k.unit, L = s ? a : Math.round(y) - M;
      _.push({ g: T, size: A, x: M, w: L, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return e.push({ top: r, height: m, tiles: g, panels: _ }), r + m + (c ? d ? Ws : 0 : Zr);
}
function Xd(e, t, r) {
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
function Vd(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function _s(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ha = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function ki(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Jd = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Qo(e, t, r, a = ki(t)) {
  const s = t.filter((l) => Ha[e].has(l, a, r)), o = yi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Zd(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Si(e) {
  try {
    const t = Uint8Array.from(atob(e), (C) => C.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let _ = c ? 6 : 5, y = 0;
    const m = (C, U, ae) => {
      const oe = [];
      for (let ce = 0; ce < U; ce++)
        for (let ve = ce ? 0 : 1; ve * U < C * (U - ce); ve++) {
          const $ = t[_ + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          oe.push(($ / 7.5 - 1) * ae);
        }
      return oe;
    }, k = m(v, g, i), x = m(3, 3, u * 1.25), M = m(3, 3, d * 1.25), T = v / g, A = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), L = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), K = document.createElement("canvas");
    K.width = A, K.height = L;
    const D = K.getContext("2d", { willReadFrequently: !0 }), F = D.createImageData(A, L), P = [], Y = [];
    for (let C = 0, U = 0; C < L; C++)
      for (let ae = 0; ae < A; ae++, U += 4) {
        let oe = s, ce = o, ve = l;
        for (let le = 0; le < v; le++) P[le] = Math.cos(Math.PI / A * (ae + 0.5) * le);
        for (let le = 0; le < g; le++) Y[le] = Math.cos(Math.PI / L * (C + 0.5) * le);
        for (let le = 0, ge = 0; le < g; le++)
          for (let Q = le ? 0 : 1; Q * g < v * (g - le); Q++, ge++)
            oe += k[ge] * P[Q] * Y[le] * 2;
        for (let le = 0, ge = 0; le < 3; le++)
          for (let Q = le ? 0 : 1; Q < 3 - le; Q++, ge++) {
            const me = P[Q] * Y[le] * 2;
            ce += x[ge] * me, ve += M[ge] * me;
          }
        const $ = oe - 2 / 3 * ce, xe = (3 * oe - $ + ve) / 2, Te = xe - ve;
        F.data[U] = Math.max(0, Math.min(255, Math.round(255 * xe))), F.data[U + 1] = Math.max(0, Math.min(255, Math.round(255 * Te))), F.data[U + 2] = Math.max(0, Math.min(255, Math.round(255 * $))), F.data[U + 3] = 255;
      }
    return D.putImageData(F, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var Qd = /* @__PURE__ */ R("<span> </span>"), $d = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), ef = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function tf(e, t) {
  bt(t, !0);
  const r = /* @__PURE__ */ z(() => [
    t.best && "Best",
    Za(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = ef();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  ut(c, 20, () => n(r), (g) => g, (g, _) => {
    var y = Qd();
    let m;
    var k = f(y);
    I(
      (x) => {
        m = ze(y, 1, "svelte-1q5l86f", null, m, x), O(k, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Za(t.shot) })
      ]
    ), w(g, y);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var _ = Qt("Discard");
      w(g, _);
    }, v = (g) => {
      var _ = $d(), y = Ve(_), m = f(y);
      I(() => O(m, t.shot.old ? "Turned down before" : "Discarded")), w(g, _);
    };
    V(d, (g) => {
      t.kept ? g(h) : g(v, -1);
    });
  }
  I(
    (g, _) => {
      s = ze(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(a, "data-shot", t.shot.s), he(a, "data-at", t.box.index), o = Rt(a, "", o, g), he(l, "aria-label", t.shot.files[0]), he(i, "src", _), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Si(t.shot.th)})` : null
      }),
      () => qs(t.shot)
    ]
  ), Z("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Z("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Z("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), w(e, a), _t();
}
Ct(["contextmenu", "click"]);
const Ei = "photos.theme", Ti = "dark";
function Mi() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ti;
}
function nf() {
  const e = localStorage.getItem(Ei), t = e === "dark" || e === "light" ? e : Ti;
  return document.documentElement.dataset.theme = t, t;
}
function Ai(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ei, e), e;
}
var rf = /* @__PURE__ */ Rn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), af = /* @__PURE__ */ Rn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), sf = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gs(e, t) {
  bt(t, !0);
  let r = /* @__PURE__ */ X(xt(Mi()));
  const a = /* @__PURE__ */ z(() => n(r) === "dark" ? "White background" : "Black background");
  var s = sf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = rf();
      w(u, d);
    }, c = (u) => {
      var d = af();
      w(u, d);
    };
    V(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    he(s, "title", n(a)), he(s, "aria-label", n(a));
  }), Z("click", s, () => b(r, Ai(n(r) === "dark" ? "light" : "dark"), !0)), w(e, s), _t();
}
Ct(["click"]);
var of = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), lf = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ri(e, t) {
  bt(t, !0);
  let r = re(t, "children", 3, void 0), a = re(t, "wide", 3, !1), s = re(t, "height", 15, 0);
  var o = lf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (m) => {
      var k = Xn(), x = Ve(k);
      os(x, r), w(m, k);
    }, g = (m) => {
      var k = of();
      w(m, k);
    };
    V(h, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var _ = p(d, 2), y = f(_);
  Gs(y, {}), Bt(i, (m) => Ht?.(m)), ua(() => Hr(i, "clientHeight", s)), I(() => l = ze(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), w(e, o), _t();
}
Ct(["click"]);
var cf = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), uf = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), df = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), ff = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), vf = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), hf = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), pf = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), gf = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), mf = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function bf(e, t) {
  bt(t, !0);
  const r = 15, a = /* @__PURE__ */ z(() => t.members[t.index]), s = /* @__PURE__ */ z(() => n(a).twin ?? t.group.find((H) => H.twin)?.twin), o = /* @__PURE__ */ z(() => {
    const H = t.members.findIndex((qe) => qe.g === n(a).g), _e = t.members.filter((qe) => qe.g === n(a).g).length, Me = _e > r ? t.index : H + Math.floor((_e - 1) / 2), We = Math.max(0, Math.min(Me - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(We, We + r).map((qe, Le) => ({ item: qe, at: We + Le }));
  }), l = /* @__PURE__ */ z(() => t.members.map((H, _e) => ({ item: H, at: _e })).filter(({ item: H, at: _e }) => Math.abs(_e - t.index) < 2 || H.g === n(a).g && Math.abs(_e - t.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(H) {
    if (!H.w || !H.h) return { w: n(i), h: n(c) };
    const _e = Math.min(n(i) / H.w, n(c) / H.h);
    return { w: Math.round(H.w * _e), h: Math.round(H.h * _e) };
  }
  let d = /* @__PURE__ */ X(null);
  At(() => {
    n(d).showModal(), n(d).focus();
  });
  let h = /* @__PURE__ */ X(null);
  At(() => {
    t.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = mf(), g = f(v), _ = f(g), y = f(_), m = p(_, 2), k = f(m), x = p(m, 2);
  {
    var M = (H) => {
      var _e = cf(), Me = f(_e);
      I((We) => O(Me, We), [() => Za(n(a))]), w(H, _e);
    }, T = /* @__PURE__ */ z(() => Za(n(a)));
    V(x, (H) => {
      n(T) && H(M);
    });
  }
  var A = p(x, 4), L = f(A), K = p(A, 2);
  Bt(K, (H) => Ht?.(H));
  var D = p(g, 2), F = f(D);
  Bt(F, (H) => Ht?.(H));
  var P = p(F, 2);
  let Y;
  var C = f(P);
  ut(C, 21, () => n(l), ({ item: H, at: _e }) => H.s, (H, _e) => {
    let Me = () => n(_e).item, We = () => n(_e).at;
    const qe = /* @__PURE__ */ z(() => u(Me()));
    var Le = uf();
    let Ne, Ge;
    I(
      (Qe, $e) => {
        he(Le, "src", Qe), Ne = ze(Le, 1, "svelte-nogjv9", null, Ne, { now: We() === t.index }), Ge = Rt(Le, "", Ge, $e);
      },
      [
        () => ud(Me()),
        () => ({
          width: `${n(qe).w ?? ""}px`,
          height: `${n(qe).h ?? ""}px`,
          "background-image": `url(${qs(Me()) ?? ""})`
        })
      ]
    ), w(H, Le);
  });
  var U = p(C, 2);
  {
    var ae = (H) => {
      var _e = df();
      w(H, _e);
    };
    V(U, (H) => {
      n(s) && H(ae);
    });
  }
  var oe = p(P, 2);
  {
    var ce = (H) => {
      const _e = /* @__PURE__ */ z(() => u(n(s)));
      var Me = ff(), We = f(Me), qe = f(We);
      let Le;
      var Ne = p(We, 2), Ge = f(Ne);
      I(
        (Qe) => {
          he(qe, "src", `/d/${n(s).s ?? ""}.webp`), Le = Rt(qe, "", Le, {
            width: `${n(_e).w ?? ""}px`,
            height: `${n(_e).h ?? ""}px`
          }), O(Ge, `Already in your library${Qe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Bs(n(s).t.slice(0, 10))}` : ""
        ]
      ), w(H, Me);
    };
    V(oe, (H) => {
      n(s) && H(ce);
    });
  }
  var ve = p(oe, 2);
  Bt(ve, (H) => Ht?.(H));
  var $ = p(D, 2), xe = f($);
  ut(xe, 21, () => n(o), ({ item: H, at: _e }) => H.s, (H, _e) => {
    let Me = () => n(_e).item, We = () => n(_e).at;
    var qe = vf();
    let Le;
    var Ne = f(qe);
    I(
      (Ge) => {
        Le = ze(qe, 1, "small svelte-nogjv9", null, Le, {
          now: We() === t.index,
          out: !t.kept[Me().s],
          linked: We() > 0 && t.members[We() - 1].g === Me().g
        }), he(qe, "aria-label", Me().files[0]), he(Ne, "src", Ge);
      },
      [() => qs(Me())]
    ), Z("click", qe, () => t.ongo(We() - t.index)), w(H, qe);
  }), cn(xe, (H) => b(h, H), () => n(h));
  var Te = p(xe, 2), le = f(Te);
  {
    var ge = (H) => {
      var _e = pf(), Me = f(_e);
      {
        var We = (Le) => {
          var Ne = hf(), Ge = p(Ve(Ne));
          I(() => O(Ge, ` of ${t.group.length ?? ""}`)), w(Le, Ne);
        }, qe = (Le) => {
          var Ne = Qt();
          I((Ge) => O(Ne, `${Ge ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), w(Le, Ne);
        };
        V(Me, (Le) => {
          t.best ? Le(We) : Le(qe, -1);
        });
      }
      w(H, _e);
    };
    V(le, (H) => {
      t.group.length > 1 && H(ge);
    });
  }
  var Q = p(le, 2);
  let me;
  var de = f(Q), Ee = p(Q, 2), Re = f(Ee), Ce = p(Re), Se = f(Ce), ie = p(Ee, 2);
  {
    var pe = (H) => {
      var _e = gf();
      Z("click", _e, function(...Me) {
        t.onbest?.apply(this, Me);
      }), w(H, _e);
    };
    V(ie, (H) => {
      t.group.length > 1 && H(pe);
    });
  }
  Bt(Te, (H) => Ht?.(H)), cn(v, (H) => b(d, H), () => n(d)), I(
    (H, _e, Me, We) => {
      he(v, "aria-label", n(a).files[0]), O(y, H), O(k, `${_e ?? ""}${Me ?? ""} · ${We ?? ""}`), O(L, `${t.index + 1} of ${t.members.length ?? ""}`), F.disabled = t.index === 0, Y = ze(P, 1, "svelte-nogjv9", null, Y, { out: !t.kept[n(a).s] }), ve.disabled = t.index === t.members.length - 1, me = ze(Q, 1, "state svelte-nogjv9", null, me, { gone: !t.kept[n(a).s] }), O(de, t.kept[n(a).s] ? "Keeping" : "Discarded"), O(Re, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), O(Se, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Bs(mi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => An(n(a).bytes)
    ]
  ), Pt("cancel", v, (H) => {
    H.preventDefault(), t.onclose();
  }), Pt("wheel", v, (H) => H.preventDefault()), Z("click", K, function(...H) {
    t.onclose?.apply(this, H);
  }), Z("click", F, () => t.ongo(-1)), Hr(C, "clientWidth", (H) => b(i, H)), Hr(C, "clientHeight", (H) => b(c, H)), Z("click", ve, () => t.ongo(1)), Z("click", Ee, function(...H) {
    t.onflip?.apply(this, H);
  }), w(e, v), _t();
}
Ct(["click"]);
var _f = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), wf = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), yf = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), xf = /* @__PURE__ */ R("<div><!></div>"), kf = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Sf = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ef = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Tf = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), Mf = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Af = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), $o = /* @__PURE__ */ R("<li> </li>"), Rf = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Pf = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Cf = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), Lf = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Nf = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Of = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function If(e, t) {
  bt(t, !0);
  let r = re(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(xt({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X("all"), u = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ X(!1), _ = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), y = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ X(0), x = /* @__PURE__ */ X(0), M = /* @__PURE__ */ X(800), T = /* @__PURE__ */ X(56);
  const A = /* @__PURE__ */ z(() => ki(n(s))), L = /* @__PURE__ */ z(() => new Set([...n(A).values()].filter((N) => N.length > 1).map((N) => _s(N).s))), K = /* @__PURE__ */ z(() => Gd(n(u), n(k))), D = /* @__PURE__ */ z(() => n(K).rows.filter((N) => N.top + N.height > n(x) - a && N.top < n(x) + n(M) + a)), F = /* @__PURE__ */ z(() => {
    const N = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const j of n(s))
      n(o)[j.s] ? (N.keeping += 1, N.bytes += j.bytes, j.k === "video" && (N.videos += 1)) : j.old || (N.discarding += 1);
    return N;
  }), P = /* @__PURE__ */ z(() => Ks(n(F).keeping - n(F).videos, n(F).videos)), Y = /* @__PURE__ */ z(() => Object.keys(Ha).map((N) => [
    N,
    n(s).reduce((j, be) => j + (Ha[N].has(be, n(A), n(o)) ? 1 : 0), 0)
  ]));
  async function C() {
    try {
      b(s, Jd((await Nn.shots()).shots)), b(o, Object.fromEntries(n(s).map((N) => [N.s, N.keep])), !0), n(l) ? b(u, Qo(n(c), n(s), n(o))) : await ce(ae.view ?? n(c)), b(l, !0);
    } catch (N) {
      b(i, N.message, !0);
    }
  }
  const U = "photos.import.places";
  let ae = {};
  const oe = () => {
    n(l) && (ae = {
      ...ae,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(U, JSON.stringify(ae)));
  };
  gn(() => {
    const N = JSON.parse(sessionStorage.getItem(U) ?? "{}");
    N.of === t.batch.created_at && (ae = N), C();
  });
  async function ce(N) {
    oe();
    const j = N === n(c) && n(l) ? 0 : ae[N] ?? 0;
    b(c, N, !0), b(u, Qo(N, n(s), n(o), n(A))), b(d, 0), b(h, v = !1, !0), await Tr(), scrollTo(0, j);
  }
  let ve = Promise.resolve();
  function $(N) {
    for (const [j, be] of N) n(o)[j] = be;
    ve = ve.then(async () => {
      try {
        for (const j of [!0, !1]) {
          const be = N.filter((Fe) => Fe[1] === j).map((Fe) => Fe[0]);
          be.length && await Nn.choose(j ? "keep" : "discard", be);
        }
        b(i, "");
      } catch (j) {
        await C(), b(i, `That was not saved. ${j.message}`);
      }
    });
  }
  function xe(N) {
    const j = N.filter(([be, Fe]) => n(o)[be.s] !== Fe).map(([be, Fe]) => [be.s, Fe]);
    return j.length ? (b(y, [
      ...n(y),
      j.map(([be, Fe]) => [be, !Fe])
    ]), $(j), !0) : !1;
  }
  function Te() {
    const N = n(y).at(-1);
    if (!N) return;
    b(y, n(y).slice(0, -1)), $(N);
    const j = n(u).findIndex((be) => be.s === N[0][0]);
    j >= 0 && de(j);
  }
  const le = (N, j) => xe(n(A).get(N).map((be) => [be, j]));
  function ge(N) {
    const j = _s(n(A).get(N));
    xe(n(A).get(N).map((be) => [be, be === j])), n(g) && n(u).includes(j) && de(n(u).indexOf(j));
  }
  function Q(N) {
    b(d, N, !0), v = b(g, !0);
  }
  function me(N) {
    const j = [
      { label: "Open", run: () => Q(n(u).indexOf(N)) },
      {
        label: n(o)[N.s] ? "Discard" : "Keep",
        run: () => xe([[N, !n(o)[N.s]]])
      }
    ];
    return n(A).get(N.g).length < 2 ? j : [
      ...j,
      {
        label: "Keep only the best alike",
        run: () => ge(N.g)
      },
      { label: "Keep all alike", run: () => le(N.g, !0) },
      { label: "Discard all alike", run: () => le(N.g, !1) }
    ];
  }
  async function de(N) {
    b(d, Math.min(Math.max(N, 0), n(u).length - 1), !0), b(h, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Tr();
    const j = Ee(n(d));
    if (!j) return;
    const be = n(T) + 30;
    j.top < scrollY ? scrollTo({ top: j.top - 12 }) : j.top + j.height + be > scrollY + innerHeight - 90 && scrollTo({ top: j.top + j.height + be - innerHeight + 90 });
  }
  const Ee = (N) => n(K).rows.find((j) => j.tiles?.some((be) => be.index === N));
  function Re() {
    const N = Ee(n(d)), j = N && N.top + n(T) + 30 - scrollY;
    return v && N && j + N.height > n(T) && j < innerHeight;
  }
  function Ce(N) {
    if (!N.movementX && !N.movementY) return;
    const j = N.target.closest("[data-shot]");
    j && (b(d, Number(j.dataset.at), !0), v = !0, b(h, !1));
  }
  function Se(N) {
    if (n(_) || n(m) || !n(u).length || N.altKey || N.metaKey) return;
    const j = N.key.length === 1 ? N.key.toLowerCase() : N.key, be = n(u)[n(d)];
    if (N.ctrlKey) {
      if (j !== "z") return;
      Te();
    } else if (j === "Escape") b(g, !1);
    else if (j === "?") b(_, "keys");
    else if (j === "u") Te();
    else {
      if ((j === "Enter" || j === " ") && N.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ie.has(j)) {
        if (!n(g) && !Re()) de(H());
        else if (n(g) && (j === "ArrowUp" || j === "ArrowDown"))
          de(Vd(n(u), n(d), j === "ArrowDown" ? 1 : -1));
        else if (j.startsWith("Arrow")) de(Xd(n(K).rows, n(d), j));
        else if (j === "Enter" || j === " ")
          b(g, !n(g)), b(h, !0);
        else if (j === "a") le(be.g, !0);
        else if (j === "b") ge(be.g);
        else if (j === "k") xe([[be, !0]]);
        else if ((j === "x" || j === "Delete") && N.shiftKey) le(be.g, !1);
        else if (j === "x" || j === "Delete") {
          const Fe = n(o)[be.s];
          xe([[be, !Fe]]), Fe && n(g) && de(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !N.ctrlKey && j.length === 1 && b(h, v, !0), N.preventDefault();
  }
  const ie = /* @__PURE__ */ new Set([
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
  function pe(N) {
    const j = N.filter((be) => n(u)[be].k === "video").length;
    return Ks(N.length - j, j);
  }
  function H() {
    return n(K).rows.find((j) => j.tiles?.some((be) => be.index !== void 0) && j.top >= scrollY)?.tiles.find((j) => j.index !== void 0).index ?? 0;
  }
  function _e(N) {
    const j = n(A).get(N.g), be = j.filter((B) => n(o)[B.s]), Fe = N.size < j.length ? `${N.size} of ${j.length} alike` : `${j.length} alike`;
    return {
      several: j.length > 1,
      says: j.length > 1 ? Fe : "Like one you have",
      twin: j.length > 1 && j.some((B) => B.twin) ? "and like one you have" : "",
      keeping: be.length < j.length ? `keeping ${be.length ? rt(be.length) : "none"}` : "",
      best: be.length === 1 && be[0] === _s(j),
      all: be.length === j.length,
      none: !be.length
    };
  }
  var Me = Of();
  Pt("keydown", Zt, Se), Pt("pagehide", Zt, oe);
  var We = Ve(Me);
  Ri(We, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(N) {
      b(T, N, !0);
    },
    children: (N, j) => {
      var be = Xn(), Fe = Ve(be);
      ut(Fe, 17, () => n(Y), ([B, ne]) => B, (B, ne) => {
        var fe = /* @__PURE__ */ z(() => Or(n(ne), 2));
        let we = () => n(fe)[0], G = () => n(fe)[1];
        var ye = Xn(), Ye = Ve(ye);
        {
          var je = (Ae) => {
            var Pe = _f();
            let Ue;
            var Ze = f(Pe), et = p(Ze), Ie = f(et);
            I(
              (De) => {
                Ue = ze(Pe, 1, "menu", null, Ue, { on: n(c) === we() }), he(Pe, "aria-pressed", n(c) === we()), O(Ze, `${Ha[we()].label ?? ""} `), O(Ie, De);
              },
              [() => rt(G())]
            ), Z("click", Pe, () => ce(we())), w(Ae, Pe);
          };
          V(Ye, (Ae) => {
            (G() || we() === "all" || we() === n(c)) && Ae(je);
          });
        }
        w(B, ye);
      }), w(N, be);
    },
    $$slots: { default: !0 }
  });
  var qe = p(We, 2);
  let Le;
  var Ne = f(qe);
  let Ge;
  ut(Ne, 21, () => n(D), (N) => N.top, (N, j) => {
    var be = Xn(), Fe = Ve(be);
    {
      var B = (fe) => {
        var we = Sf();
        let G;
        var ye = f(we);
        ut(ye, 17, () => n(j).panels, (je) => je.x, (je, Ae) => {
          var Pe = xf();
          let Ue, Ze;
          var et = f(Pe);
          {
            var Ie = (De) => {
              const Be = /* @__PURE__ */ z(() => _e(n(Ae)));
              var mt = yf(), Et = Ve(mt), kt = f(Et), zt = f(kt), Xt = p(kt, 2);
              {
                var tn = (St) => {
                  var Tt = Qt();
                  I((ee) => O(Tt, ee), [
                    () => [n(Be).twin, n(Be).keeping].filter(Boolean).join(", ")
                  ]), w(St, Tt);
                };
                V(Xt, (St) => {
                  n(Ae).w > 480 && St(tn);
                });
              }
              var yt = p(Et, 2);
              {
                var Kt = (St) => {
                  var Tt = wf(), ee = Ve(Tt), Oe = p(ee, 2), Ke = p(Oe, 2);
                  I(() => {
                    ee.disabled = n(Be).best, Oe.disabled = n(Be).all, Ke.disabled = n(Be).none;
                  }), Z("click", ee, () => ge(n(Ae).g)), Z("click", Oe, () => le(n(Ae).g, !0)), Z("click", Ke, () => le(n(Ae).g, !1)), w(St, Tt);
                };
                V(yt, (St) => {
                  n(Be).several && St(Kt);
                });
              }
              I(() => O(zt, n(Be).says)), w(De, mt);
            };
            V(et, (De) => {
              n(Ae).label && De(Ie);
            });
          }
          I(() => {
            Ue = ze(Pe, 1, "panel svelte-1bn1j5r", null, Ue, { first: n(Ae).label, last: n(Ae).last }), Ze = Rt(Pe, "", Ze, {
              left: `${n(Ae).x ?? ""}px`,
              width: `${n(Ae).w ?? ""}px`,
              height: `${n(Ae).h ?? ""}px`
            });
          }), w(je, Pe);
        });
        var Ye = p(ye, 2);
        ut(Ye, 17, () => n(j).tiles, (je) => je.twin ? `twin ${je.x}` : n(u)[je.index].s, (je, Ae) => {
          var Pe = Xn(), Ue = Ve(Pe);
          {
            var Ze = (Ie) => {
              var De = kf();
              let Be;
              var mt = f(De);
              I(() => {
                Be = Rt(De, "", Be, {
                  left: `${n(Ae).x ?? ""}px`,
                  top: `${n(Ae).y ?? ""}px`,
                  width: `${n(Ae).w ?? ""}px`,
                  height: `${n(Ae).h ?? ""}px`
                }), he(mt, "src", `/t/${n(Ae).twin.s ?? ""}.webp`);
              }), w(Ie, De);
            }, et = (Ie) => {
              const De = /* @__PURE__ */ z(() => n(u)[n(Ae).index]);
              {
                let Be = /* @__PURE__ */ z(() => n(L).has(n(De).s)), mt = /* @__PURE__ */ z(() => n(h) && n(d) === n(Ae).index);
                tf(Ie, {
                  get shot() {
                    return n(De);
                  },
                  get box() {
                    return n(Ae);
                  },
                  get kept() {
                    return n(o)[n(De).s];
                  },
                  get best() {
                    return n(Be);
                  },
                  get focused() {
                    return n(mt);
                  },
                  onopen: () => Q(n(Ae).index),
                  onflip: () => xe([[n(De), !n(o)[n(De).s]]]),
                  onmenu: (Et) => {
                    Et.preventDefault(), b(d, n(Ae).index, !0), b(m, { x: Et.clientX, y: Et.clientY, shot: n(De) });
                  }
                });
              }
            };
            V(Ue, (Ie) => {
              n(Ae).twin ? Ie(Ze) : Ie(et, -1);
            });
          }
          w(je, Pe);
        }), I(() => G = Rt(we, "", G, {
          top: `${n(j).top ?? ""}px`,
          height: `${n(j).height ?? ""}px`
        })), w(fe, we);
      }, ne = (fe) => {
        var we = Ef();
        let G;
        var ye = f(we), Ye = p(ye), je = f(Ye);
        I(
          (Ae, Pe) => {
            G = Rt(we, "", G, { top: `${n(j).top ?? ""}px` }), O(ye, `${Ae ?? ""} `), O(je, Pe);
          },
          [
            () => Bs(n(j).day),
            () => pe(n(j).indices)
          ]
        ), w(fe, we);
      };
      V(Fe, (fe) => {
        n(j).tiles ? fe(B) : fe(ne, -1);
      });
    }
    w(N, be);
  });
  var Qe = p(Ne, 2);
  {
    var $e = (N) => {
      var j = Tf(), be = f(j);
      I(() => O(be, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(N, j);
    };
    V(Qe, (N) => {
      n(l) && !n(u).length && N($e);
    });
  }
  var Xe = p(qe, 2);
  {
    var ft = (N) => {
      var j = Af(), be = f(j);
      {
        var Fe = (Ie) => {
          var De = Mf(), Be = f(De);
          I(() => O(Be, n(i) || r())), w(Ie, De);
        };
        V(be, (Ie) => {
          (n(i) || r()) && Ie(Fe);
        });
      }
      var B = p(be, 2), ne = f(B);
      let fe;
      var we = p(f(ne)), G = f(we), ye = p(we, 4);
      let Ye;
      var je = f(ye), Ae = p(ne, 2), Pe = p(Ae, 2), Ue = p(Pe, 2), Ze = p(Ue, 2), et = f(Ze);
      Bt(B, (Ie) => Ht?.(Ie)), I(
        (Ie, De, Be) => {
          fe = Rt(ne, "", fe, Ie), O(G, De), Ye = ze(ye, 1, "svelte-1bn1j5r", null, Ye, { some: n(F).discarding }), O(je, Be), Ue.disabled = !n(y).length, Ze.disabled = !n(l), O(et, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${rt(n(s).length).length ?? ""}ch` }),
          () => rt(n(F).keeping),
          () => rt(n(F).discarding)
        ]
      ), Z("click", Ae, () => b(_, "cancel")), Z("click", Pe, () => b(_, "keys")), Z("click", Ue, Te), Z("click", Ze, () => b(_, "add")), w(N, j);
    };
    V(Xe, (N) => {
      (n(l) || n(i)) && N(ft);
    });
  }
  var Lt = p(Xe, 2);
  {
    var wt = (N) => {
      {
        let j = /* @__PURE__ */ z(() => me(n(m).shot));
        _i(N, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(j);
          },
          onclose: () => b(m, null)
        });
      }
    };
    V(Lt, (N) => {
      n(m) && N(wt);
    });
  }
  var it = p(Lt, 2);
  {
    var ot = (N) => {
      const j = /* @__PURE__ */ z(() => n(A).get(n(u)[n(d)].g));
      {
        let be = /* @__PURE__ */ z(() => n(L).has(n(u)[n(d)].s));
        bf(N, {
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
            return n(be);
          },
          get group() {
            return n(j);
          },
          ongo: (Fe) => de(n(d) + Fe),
          onflip: () => xe([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ge(n(u)[n(d)].g),
          onclose: () => b(g, !1)
        });
      }
    };
    V(it, (N) => {
      n(g) && n(u)[n(d)] && N(ot);
    });
  }
  var vt = p(it, 2);
  {
    var lt = (N) => {
      {
        let j = /* @__PURE__ */ z(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), be = /* @__PURE__ */ z(() => n(P) ? `Add ${n(P)}` : "Finish");
        bs(N, {
          get title() {
            return n(j);
          },
          get yes() {
            return n(be);
          },
          onno: () => b(_, ""),
          onyes: async () => {
            b(_, ""), await ve, t.onadd();
          },
          children: (Fe, B) => {
            var ne = Rf(), fe = f(ne);
            {
              var we = (Pe) => {
                var Ue = $o(), Ze = f(Ue);
                I((et) => O(Ze, `${et ?? ""} will be copied into the library.`), [() => An(n(F).bytes)]), w(Pe, Ue);
              };
              V(fe, (Pe) => {
                n(P) && Pe(we);
              });
            }
            var G = p(fe, 2);
            {
              var ye = (Pe) => {
                var Ue = $o(), Ze = f(Ue);
                I((et) => O(Ze, `The ${et ?? ""} discarded will be remembered as turned down.`), [() => rt(n(F).discarding)]), w(Pe, Ue);
              };
              V(G, (Pe) => {
                n(F).discarding && Pe(ye);
              });
            }
            var Ye = p(G, 2), je = p(f(Ye)), Ae = f(je);
            I(
              (Pe) => {
                he(je, "title", t.batch.source), O(Ae, Pe);
              },
              [() => ls(t.batch.source)]
            ), w(Fe, ne);
          },
          $$slots: { default: !0 }
        });
      }
    }, tt = (N) => {
      bs(N, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (j, be) => {
          var Fe = Pf();
          w(j, Fe);
        },
        $$slots: { default: !0 }
      });
    }, st = (N) => {
      bs(N, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(_, ""),
        onyes: () => b(_, ""),
        children: (j, be) => {
          var Fe = Nf(), B = Ve(Fe);
          ut(
            B,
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
            ([ne, fe]) => ne,
            (ne, fe) => {
              var we = /* @__PURE__ */ z(() => Or(fe, 2));
              let G = () => n(we)[0], ye = () => n(we)[1];
              var Ye = Lf(), je = Ve(Ye);
              ut(je, 20, () => G().split(" "), (Ue) => Ue, (Ue, Ze) => {
                var et = Cf(), Ie = f(et);
                I(() => O(Ie, Ze)), w(Ue, et);
              });
              var Ae = p(je, 2), Pe = f(Ae);
              I(() => O(Pe, ye())), w(ne, Ye);
            }
          ), w(j, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    V(vt, (N) => {
      n(_) === "add" ? N(lt) : n(_) === "cancel" ? N(tt, 1) : n(_) === "keys" && N(st, 2);
    });
  }
  I(() => {
    Le = Rt(qe, "", Le, { "padding-top": `${n(T) + 30}px` }), Ge = Rt(Ne, "", Ge, { height: `${n(K).height ?? ""}px` });
  }), Qu("y", () => n(x), (N) => b(x, N, !0)), pi("innerHeight", (N) => b(M, N, !0)), Z("pointermove", Ne, Ce), Hr(Ne, "clientWidth", (N) => b(k, N)), w(e, Me), _t();
}
Ct(["click", "pointermove"]);
var Df = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), jf = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), zf = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), Ff = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function qf(e, t) {
  bt(t, !0);
  let r = re(t, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
  async function u() {
    b(s, (await Nn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  gn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const v = (await Nn.pick()).path;
      v && (b(a, v, !0), await Tr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      b(i, v.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function h(v) {
    b(l, v, !0), b(i, ""), await t.onscan(v), b(l, "");
  }
  uo(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var _ = Ff(), y = p(Ve(_), 2);
      ut(
        y,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, Y) => {
          var C = Df(), U = p(f(C), 2), ae = f(U), oe = f(ae), ce = p(ae, 2), ve = f(ce), $ = p(U, 2), xe = f($);
          I(
            (Te, le) => {
              C.disabled = !!n(l), he(C, "title", n(Y).path), O(oe, n(Y).label || "Card"), O(ve, `${Te ?? ""} · ${le ?? ""} on it`), O(xe, n(l) === n(Y).path ? "Starting…" : "Find new photos");
            },
            [
              () => ls(n(Y).path, 40),
              () => An(n(Y).used)
            ]
          ), Z("click", C, () => h(n(Y).path)), w(P, C);
        },
        (P) => {
          var Y = jf(), C = f(Y);
          I(() => O(C, n(s) ? "Put a card in and it will show up here." : "")), w(P, Y);
        }
      );
      var m = p(y, 2), k = p(f(m), 2), x = f(k);
      Fl(x);
      var M = p(x, 2), T = f(M), A = p(M, 2);
      let L;
      var K = f(A);
      cn(A, (P) => b(c, P), () => n(c));
      var D = p(m, 2);
      {
        var F = (P) => {
          var Y = zf(), C = f(Y);
          I(() => O(C, n(i) || r())), w(P, Y);
        };
        V(D, (P) => {
          (n(i) || r()) && P(F);
        });
      }
      I(
        (P, Y) => {
          he(x, "title", n(a)), M.disabled = n(o), O(T, n(o) ? "Choosing…" : "Choose…"), L = ze(A, 1, "menu", null, L, P), A.disabled = Y, O(K, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Pt("submit", m, (P) => {
        P.preventDefault(), h(n(a));
      }), hi(x, () => n(a), (P) => b(a, P)), Z("click", M, d), w(v, _);
    },
    $$slots: { default: !0 }
  }), _t();
}
Ct(["click"]);
var Bf = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Hf = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Kf = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Yf = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Uf = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Wf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Gf = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), Xf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Vf = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Jf = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Zf(e, t) {
  bt(t, !0);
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
  ], s = /* @__PURE__ */ z(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ z(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ z(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ z(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ z(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(c) ? An(_) : rt(_), d = /* @__PURE__ */ z(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ z(() => n(d) > 0.05 ? fd(n(l).left) : ""), v = /* @__PURE__ */ z(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), g = /* @__PURE__ */ z(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ z(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    uo(e, {
      get title() {
        return n(_);
      },
      children: (y, m) => {
        var k = Jf(), x = Ve(k), M = f(x), T = p(x, 2);
        {
          var A = (L) => {
            var K = Vf(), D = Ve(K);
            zs(D, () => n(i), (Te) => {
              var le = Bf();
              let ge;
              var Q = f(le);
              let me;
              I(
                (de) => {
                  ge = ze(le, 1, "track svelte-1p70u5a", null, ge, { unknown: t.running && !n(d) }), he(le, "aria-label", r[n(o)[n(i)]]), he(le, "aria-valuenow", de), me = Rt(Q, "", me, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), w(Te, le);
            });
            var F = p(D, 2), P = f(F), Y = f(P), C = p(P, 2), U = f(C), ae = p(F, 2);
            ut(ae, 22, () => n(o), (Te) => Te, (Te, le, ge) => {
              var Q = Kf();
              let me;
              var de = f(Q), Ee = f(de);
              {
                var Re = (Se) => {
                  var ie = Hf();
                  w(Se, ie);
                };
                V(Ee, (Se) => {
                  n(ge) < n(i) && Se(Re);
                });
              }
              var Ce = p(de);
              I(() => {
                he(Q, "aria-current", n(ge) === n(i) ? "step" : void 0), me = ze(Q, 1, "svelte-1p70u5a", null, me, {
                  done: n(ge) < n(i),
                  now: n(ge) === n(i),
                  still: !t.running
                }), O(Ce, ` ${r[le] ?? ""}`);
              }), w(Te, Q);
            });
            var oe = p(ae, 2);
            {
              var ce = (Te) => {
                var le = Uf(), ge = f(le), Q = f(ge), me = f(Q), de = p(Q), Ee = f(de), Re = p(ge, 2);
                ut(Re, 17, () => n(v), ([Ce, Se]) => Ce, (Ce, Se) => {
                  var ie = /* @__PURE__ */ z(() => Or(n(Se), 2));
                  let pe = () => n(ie)[0], H = () => n(ie)[1];
                  var _e = Yf(), Me = f(_e), We = f(Me), qe = p(Me), Le = f(qe);
                  I(
                    (Ne) => {
                      ze(_e, 1, so(pe()), "svelte-1p70u5a"), O(We, Ne), O(Le, H());
                    },
                    [
                      () => t.batch?.files ? rt(t.batch.counts[pe()] ?? 0) : "–"
                    ]
                  ), w(Ce, _e);
                }), I(
                  (Ce, Se) => {
                    O(me, Ce), O(Ee, `found${Se ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? rt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${An(t.batch.bytes)}` : ""
                  ]
                ), w(Te, le);
              };
              V(oe, (Te) => {
                n(s) || Te(ce);
              });
            }
            var ve = p(oe, 2);
            {
              var $ = (Te) => {
                var le = Wf(), ge = p(f(le), 2);
                Z("click", ge, function(...Q) {
                  t.onstop?.apply(this, Q);
                }), w(Te, le);
              }, xe = (Te) => {
                var le = Xf(), ge = f(le);
                let Q;
                var me = f(ge), de = p(ge, 2);
                {
                  var Ee = (Ce) => {
                    var Se = Gf();
                    Z("click", Se, function(...ie) {
                      t.oncancel?.apply(this, ie);
                    }), w(Ce, Se);
                  };
                  V(de, (Ce) => {
                    n(s) || Ce(Ee);
                  });
                }
                var Re = p(de, 2);
                I(
                  (Ce) => {
                    Q = ze(ge, 1, "svelte-1p70u5a", null, Q, Ce), O(me, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Z("click", Re, function(...Ce) {
                  t.oncontinue?.apply(this, Ce);
                }), w(Te, le);
              };
              V(ve, (Te) => {
                t.running ? Te($) : Te(xe, -1);
              });
            }
            I(
              (Te) => {
                O(Y, `${Te ?? ""} `), O(U, t.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), w(L, K);
          };
          V(T, (L) => {
            t.running !== "drop" && L(A);
          });
        }
        I(
          (L) => {
            he(x, "title", t.batch?.source), O(M, `${L ?? ""} `);
          },
          [
            () => t.batch ? ls(t.batch.source, 72) : ""
          ]
        ), w(y, k);
      },
      $$slots: { default: !0 }
    });
  }
  _t();
}
Ct(["click"]);
var Qf = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), $f = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), ev = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function tv(e, t) {
  bt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(xt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ z(() => n(r)?.batch ?? null), i = /* @__PURE__ */ z(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      b(r, await Nn.status(), !0), b(a, "");
    } catch (y) {
      b(a, y.message, !0);
    }
  }
  async function u(y) {
    try {
      await y(), await c();
    } catch (m) {
      await c(), b(a, m.message, !0);
    }
  }
  At(() => {
    const y = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = y ? `${y}…` : m ?? "Add photos";
  }), gn(() => {
    let y = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), y = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(y);
  });
  function d() {
    b(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = Xn(), v = Ve(h);
  {
    var g = (y) => {
      {
        let m = /* @__PURE__ */ z(() => n(r).error || n(a));
        If(y, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Nn.add),
          oncancel: () => u(Nn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, _ = (y) => {
      var m = ev(), k = Ve(m);
      Ri(k, {});
      var x = p(k, 2), M = f(x);
      {
        var T = (F) => {
          var P = Qf(), Y = f(P);
          I(() => O(Y, n(a) || "Loading…")), w(F, P);
        }, A = (F) => {
          var P = $f();
          w(F, P);
        }, L = (F) => {
          {
            let P = /* @__PURE__ */ z(() => n(a) || n(r).error);
            qf(F, {
              onscan: (Y) => u(() => Nn.scan(Y)),
              get error() {
                return n(P);
              }
            });
          }
        }, K = (F) => {
          Fd(F, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, D = (F) => {
          {
            let P = /* @__PURE__ */ z(() => n(i) === "start" ? null : n(l)), Y = /* @__PURE__ */ z(() => n(a) || n(r).error);
            Zf(F, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(Y);
              },
              onstop: () => u(Nn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Nn.add() : Nn.scan()),
              oncancel: () => u(Nn.drop)
            });
          }
        };
        V(M, (F) => {
          n(r) === null ? F(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? F(L, 2) : n(i) === "done" && !n(r).running ? F(K, 3) : F(D, -1) : F(A, 1);
        });
      }
      w(y, m);
    };
    V(v, (y) => {
      n(i) === "review" && !n(r).running ? y(g) : y(_, -1);
    });
  }
  w(e, h), _t();
}
const la = "G:\\photos", el = [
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
      value: t ? `${la}\\${t}\\${e.key}` : `${la}\\${e.key}`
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
function Pi(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = la.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function fo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function nv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const tl = { width: "wide", height: "tall", long_edge: "on the long side" };
function es(e) {
  const { column: t, op: r, value: a } = e;
  if (t in tl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${tl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function rv(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Ci(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && rv(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Da = (e, t = hn, r = hn, a = hn, s = hn) => {
  var o = av(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  I(
    (g, _) => {
      ze(l, 1, so(t()), "svelte-1vgp6n7"), O(i, r()), O(d, g), O(v, _);
    },
    [
      () => a() === void 0 ? "…" : rt(a()),
      () => a() === void 0 ? "" : An(s())
    ]
  ), w(e, o);
};
var av = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), sv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function ov(e, t) {
  bt(t, !0);
  let r = re(t, "counts", 3, null), a = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ z(() => a() === "loading");
  var c = sv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  Da(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  Da(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = p(u, 2), y = p(f(_), 2), m = f(y);
  let k;
  var x = f(m);
  Da(x, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var M = p(x, 2);
  Da(M, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = p(m, 2), A = f(T), L = p(y, 2);
  let K;
  var D = f(L);
  {
    var F = (U) => {
      var ae = Qt("This can take half a minute.");
      w(U, ae);
    }, P = (U) => {
      var ae = Qt("Rules changed since this count. Recounting can take half a minute.");
      w(U, ae);
    }, Y = (U) => {
      var ae = Qt();
      I(() => O(ae, `Saved rules only, counted at ${s() ?? ""}.`)), w(U, ae);
    }, C = (U) => {
      var ae = Qt("Not counted yet.");
      w(U, ae);
    };
    V(D, (U) => {
      n(i) ? U(F) : o() ? U(P, 1) : a() ? U(Y, 2) : U(C, -1);
    });
  }
  I(() => {
    d = ze(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = ze(m, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), T.disabled = n(i), O(A, n(i) ? "Counting…" : "Recount"), K = ze(L, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), Z("click", T, function(...U) {
    t.onfiles?.apply(this, U);
  }), w(e, c), _t();
}
Ct(["click"]);
let nl = "";
var lv = /* @__PURE__ */ R('<span class="badge"> </span>'), iv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), cv = /* @__PURE__ */ R('<button class="link">Clear</button>'), uv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), dv = /* @__PURE__ */ R('<span class="n"> </span>'), fv = /* @__PURE__ */ R('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), vv = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), hv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), pv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function gv(e, t) {
  bt(t, !0);
  let r = re(t, "dimensions", 19, () => []), a = re(t, "filters", 19, () => ({})), s = re(t, "onfilter", 3, () => {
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
  }, i = (A) => {
    const [L, K] = [
      l[r()[A - 1]?.name],
      l[r()[A].name]
    ];
    return L !== void 0 && K !== void 0 && L !== K;
  };
  let c = /* @__PURE__ */ X(xt(nl)), u = /* @__PURE__ */ X("");
  const d = (A) => a()[A] ?? [], h = /* @__PURE__ */ z(() => r().find((A) => A.name === n(c)) ?? r().find((A) => d(A.name).length > 0) ?? r().find((A) => A.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ z(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ z(() => (n(h)?.options ?? []).filter((A) => n(v).every((L) => A.label.toLowerCase().includes(L))));
  function _(A) {
    b(c, nl = A, !0), b(u, "");
  }
  function y(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), b(u, ""));
  }
  function m(A) {
    const L = d(n(h).name);
    s()(n(h).name, L.includes(A) ? L.filter((K) => K !== A) : [...L, A]);
  }
  var k = pv(), x = f(k);
  ut(x, 23, r, (A) => A.name, (A, L, K, D) => {
    const F = /* @__PURE__ */ z(() => d(n(L).name).length);
    var P = iv();
    let Y;
    var C = f(P), U = f(C), ae = p(C, 2);
    {
      var oe = (ce) => {
        var ve = lv(), $ = f(ve);
        I(() => O($, n(F))), w(ce, ve);
      };
      V(ae, (ce) => {
        n(F) && ce(oe);
      });
    }
    I(
      (ce) => {
        Y = ze(P, 1, "item kind svelte-19tg5h7", null, Y, ce), he(P, "aria-selected", n(L) === n(h)), he(P, "data-current", n(L) === n(h)), O(U, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(h),
          starts: i(n(K))
        })
      ]
    ), Z("click", P, () => _(n(L).name)), w(A, P);
  });
  var M = p(x, 2);
  {
    var T = (A) => {
      var L = hv(), K = f(L), D = f(K), F = f(D), P = p(D, 2);
      {
        var Y = (ce) => {
          var ve = cv();
          Z("click", ve, () => s()(n(h).name, [])), w(ce, ve);
        }, C = /* @__PURE__ */ z(() => d(n(h).name).length);
        V(P, (ce) => {
          n(C) && ce(Y);
        });
      }
      var U = p(K, 2);
      {
        var ae = (ce) => {
          var ve = uv();
          I(() => he(ve, "aria-label", `Search ${n(h).title ?? ""}`)), Z("keydown", ve, y), hi(ve, () => n(u), ($) => b(u, $)), w(ce, ve);
        };
        V(U, (ce) => {
          n(h).options.length > o && ce(ae);
        });
      }
      var oe = p(U, 2);
      ut(
        oe,
        21,
        () => n(g),
        (ce) => ce.value,
        (ce, ve) => {
          const $ = /* @__PURE__ */ z(() => d(n(h).name).includes(n(ve).value));
          var xe = fv();
          let Te;
          var le = p(f(xe), 2), ge = f(le), Q = p(le, 2);
          {
            var me = (de) => {
              var Ee = dv(), Re = f(Ee);
              I((Ce) => O(Re, Ce), [() => rt(n(ve).count)]), w(de, Ee);
            };
            V(Q, (de) => {
              n(ve).count !== null && de(me);
            });
          }
          I(() => {
            Te = ze(xe, 1, "item", null, Te, { on: n($) }), he(xe, "aria-checked", n($)), he(xe, "title", n(ve).label), O(ge, n(ve).label);
          }), Z("click", xe, () => m(n(ve).value)), w(ce, xe);
        },
        (ce) => {
          var ve = vv(), $ = f(ve);
          I((xe) => O($, xe), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), w(ce, ve);
        }
      ), I(() => {
        he(L, "aria-label", n(h).title), O(F, n(h).title);
      }), w(A, L);
    };
    V(M, (A) => {
      n(h) && A(T);
    });
  }
  w(e, k), _t();
}
Ct(["click", "keydown"]);
var mv = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ja(e, t) {
  bt(t, !0);
  let r = re(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  gn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = mv();
  let o;
  var l = f(s);
  os(l, () => t.children), cn(s, (i) => b(a, i), () => n(a)), Bt(s, (i) => Ht?.(i)), I(() => {
    he(s, "aria-label", t.label), o = Rt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    bi?.apply(this, i);
  }), Mr(1, s, () => Qa, () => ({ duration: 180 })), Mr(2, s, () => Qa, () => ({ duration: 110 })), w(e, s), _t();
}
Ct(["keydown"]);
const Li = "photos.stack", vo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ws = { on: !0, look: vo[0].value, level: null };
function bv(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...ws };
  }
  return t === null || typeof t != "object" ? { ...ws } : {
    on: t.on !== !1,
    look: vo.some((r) => r.value === t.look) ? t.look : ws.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function _v() {
  return bv(localStorage.getItem(Li));
}
function rl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Li, JSON.stringify(a)), a;
}
function wv(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function al(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var yv = /* @__PURE__ */ R('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), xv = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), kv = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Sv = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Ev = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Tv = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Mv = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Av(e, t) {
  bt(t, !0);
  let r = re(t, "offered", 3, null), a = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ z(() => r()?.levels ?? []), i = /* @__PURE__ */ z(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(M) {
    const T = { ...t.stacking, ...M };
    a().photos > 0 ? b(c, T, !0) : o()(T);
  }
  function d(M) {
    M !== n(i) && u({ level: M === r().default ? null : M });
  }
  var h = Mv(), v = f(h), g = p(f(v), 2);
  let _;
  var y = p(v, 2);
  {
    var m = (M) => {
      var T = Ev(), A = Ve(T), L = p(f(A), 2);
      ut(L, 21, () => vo, (Y) => Y.value, (Y, C) => {
        var U = yv();
        let ae;
        var oe = f(U), ce = p(oe);
        I(() => {
          ae = ze(U, 1, "look svelte-qfl0n1", null, ae, { on: t.stacking.look === n(C).value }), he(U, "aria-checked", t.stacking.look === n(C).value), ze(oe, 1, `mini ${n(C).value ?? ""}`, "svelte-qfl0n1"), O(ce, ` ${n(C).label ?? ""}`);
        }), Z("click", U, () => o()({ ...t.stacking, look: n(C).value })), w(Y, U);
      });
      var K = p(A, 2);
      {
        var D = (Y) => {
          var C = kv(), U = p(f(C), 2);
          ut(U, 21, () => n(l), (ae) => ae.value, (ae, oe) => {
            var ce = xv();
            let ve;
            var $ = f(ce);
            I(() => {
              ve = ze(ce, 1, "segment svelte-qfl0n1", null, ve, { on: n(oe).value === n(i) }), he(ce, "aria-checked", n(oe).value === n(i)), O($, n(oe).label);
            }), Z("click", ce, () => d(n(oe).value)), w(ae, ce);
          }), w(Y, C);
        };
        V(K, (Y) => {
          n(l).length && Y(D);
        });
      }
      var F = p(K, 2);
      {
        var P = (Y) => {
          var C = Sv();
          w(Y, C);
        };
        V(F, (Y) => {
          s() && Y(P);
        });
      }
      w(M, T);
    };
    V(y, (M) => {
      t.stacking.on && M(m);
    });
  }
  var k = p(y, 2);
  {
    var x = (M) => {
      var T = Tv(), A = f(T), L = f(A), K = p(A, 2), D = f(K), F = p(D, 2);
      I(
        (P) => O(L, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => rt(a().photos)]
      ), Z("click", D, () => b(c, null)), Z("click", F, () => {
        const P = n(c);
        b(c, null), o()(P);
      }), w(M, T);
    };
    V(k, (M) => {
      n(c) && M(x);
    });
  }
  I(() => {
    he(v, "aria-checked", t.stacking.on), _ = ze(g, 1, "switch", null, _, { on: t.stacking.on });
  }), Z("click", v, () => u({ on: !t.stacking.on })), w(e, h), _t();
}
Ct(["click"]);
var Rv = /* @__PURE__ */ R('<span class="badge"> </span>'), Pv = /* @__PURE__ */ R("Filters<!>", 1), Cv = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Lv = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Nv = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Ov = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Iv = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Dv = /* @__PURE__ */ R("<div><!> <!></div>"), jv = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), zv = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Fv = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><button class="item" role="switch" data-item=""><span class="name">Day headings</span> <span aria-hidden="true"></span></button></div>'), qv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Bv = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Hv = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Kv = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), Yv = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Uv = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Wv = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Gv = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Xv(e, t) {
  bt(t, !0);
  const r = (G, ye = hn, Ye) => {
    let je = /* @__PURE__ */ Zs(() => dc(Ye?.(), !1));
    var Ae = Cv();
    let Pe;
    var Ue = f(Ae);
    {
      var Ze = (De) => {
        var Be = Qt();
        I(() => O(Be, n(le))), w(De, Be);
      }, et = (De) => {
        var Be = Pv(), mt = p(Ve(Be));
        {
          var Et = (kt) => {
            var zt = Rv(), Xt = f(zt);
            I(() => O(Xt, n(ge))), w(kt, zt);
          };
          V(mt, (kt) => {
            n(ge) && kt(Et);
          });
        }
        w(De, Be);
      }, Ie = (De) => {
        var Be = Qt();
        I(() => O(Be, i().on ? "Stacks" : "Stacks off")), w(De, Be);
      };
      V(Ue, (De) => {
        ye() === "sort" ? De(Ze) : ye() === "filters" ? De(et, 1) : De(Ie, -1);
      });
    }
    I(() => {
      Pe = ze(Ae, 1, "menu svelte-zne36e", null, Pe, { open: n(C) === ye(), on: n(je) }), he(Ae, "aria-expanded", n(C) === ye());
    }), Z("click", Ae, (De) => ie(ye(), De)), w(G, Ae);
  };
  let a = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "byDay", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), v = re(t, "day", 3, null), g = re(t, "selecting", 3, !1), _ = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), y = re(t, "onfilter", 3, () => {
  }), m = re(t, "onsort", 3, () => {
  }), k = re(t, "onbyday", 3, () => {
  }), x = re(t, "onstack", 3, () => {
  }), M = re(t, "onclear", 3, () => {
  }), T = re(t, "onday", 3, () => {
  }), A = re(t, "onleaveday", 3, () => {
  }), L = re(t, "onselecting", 3, () => {
  }), K = re(t, "oncopy", 3, () => {
  }), D = re(t, "ondeselect", 3, () => {
  }), F = re(t, "onstackthese", 3, null), P = re(t, "fixing", 3, !1), Y = re(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ X(null), ae = /* @__PURE__ */ X(0), oe = /* @__PURE__ */ X(null);
  const ce = /* @__PURE__ */ z(() => u() ?? c()), ve = /* @__PURE__ */ z(() => i().on ? d() ?? 0 : 0), $ = ({ options: G }) => G.length > 1 || G.length === 1 && G[0].count < a().total, xe = /* @__PURE__ */ z(() => (a()?.dimensions ?? []).filter((G) => $(G) || s()[G.name]?.length)), Te = /* @__PURE__ */ z(() => a()?.sorts ?? []), le = /* @__PURE__ */ z(() => n(Te).find((G) => G.value === o())?.label ?? o()), ge = /* @__PURE__ */ z(() => Object.values(s()).reduce((G, ye) => G + ye.length, 0)), Q = /* @__PURE__ */ z(() => n(xe).flatMap((G) => (s()[G.name] ?? []).map((ye) => ({
    dimension: G.name,
    value: ye,
    title: G.title,
    label: G.options.find((Ye) => Ye.value === ye)?.label ?? String(ye)
  }))));
  function me(G) {
    y()(G.dimension, s()[G.dimension].filter((ye) => ye !== G.value));
  }
  let de = /* @__PURE__ */ X(!1);
  const Ee = /* @__PURE__ */ z(() => n(C) === "filters" ? n(de) : n(Q).length > 0), Re = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ce = /* @__PURE__ */ z(() => Math.min(Re[n(C)] ?? 0, n(ae))), Se = /* @__PURE__ */ z(() => Math.max(0, Math.min((n(oe)?.offsetLeft ?? 0) - 13, n(ae) - n(Ce))));
  function ie(G, ye) {
    b(oe, ye.currentTarget, !0), b(de, n(Q).length > 0), b(C, n(C) === G ? "" : G, !0);
  }
  function pe() {
    b(C, ""), n(oe)?.focus({ preventScroll: !0 });
  }
  function H(G) {
    G.key === "Escape" && n(C) && pe();
  }
  function _e(G) {
    n(C) && !G.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  function Me(G) {
    n(C) && !G.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  At(() => {
    v()?.day, b(C, "");
  }), gn(() => {
    const G = new ResizeObserver(([ye]) => {
      const Ye = Math.round(ye.borderBoxSize?.[0]?.blockSize ?? ye.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ye + "px");
    });
    return G.observe(n(U)), () => {
      G.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var We = Gv();
  Pt("keydown", Zt, H), Pt("pointerdown", Zt, _e), Pt("focusin", Zt, Me);
  var qe = Ve(We), Le = f(qe), Ne = f(Le);
  let Ge;
  var Qe = f(Ne), $e = f(Qe), Xe = f($e), ft = p($e, 2), Lt = f(ft), wt = p(ft, 2);
  {
    var it = (G) => {
      var ye = Lv(), Ye = p(Ve(ye), 2), je = f(Ye), Ae = p(Ye, 2), Pe = f(Ae);
      I(
        (Ue) => {
          O(je, Ue), O(Pe, n(ve) === 1 ? "stack" : "stacks");
        },
        [() => rt(n(ve))]
      ), w(G, ye);
    };
    V(wt, (G) => {
      n(ve) && G(it);
    });
  }
  Bt(Ne, (G) => Ht?.(G));
  var ot = p(Le, 2), vt = f(ot);
  let lt;
  var tt = f(vt);
  {
    var st = (G) => {
      var ye = Nv(), Ye = Ve(ye), je = f(Ye), Ae = p(Ye, 2), Pe = f(Ae), Ue = p(Pe, 2), Ze = f(Ue), et = p(Ue, 2), Ie = p(Ae, 2), De = f(Ie);
      r(De, () => "stacks", () => !i().on);
      var Be = p(De, 2);
      Gs(Be, {}), I(
        (mt, Et, kt) => {
          he(Pe, "title", mt), Pe.disabled = !v().previous, O(Ze, Et), he(et, "title", kt), et.disabled = !v().next;
        },
        [
          () => v().previous ? Fr(v().previous) : "No earlier photos",
          () => Fr(v().day),
          () => v().next ? Fr(v().next) : "No later photos"
        ]
      ), Z("click", je, () => A()()), Z("click", Pe, () => T()(v().previous)), Z("click", et, () => T()(v().next)), w(G, ye);
    }, N = (G) => {
      var ye = jv(), Ye = Ve(ye), je = f(Ye);
      r(je, () => "sort");
      var Ae = p(je, 2);
      r(Ae, () => "filters", () => n(ge) > 0);
      var Pe = p(Ae, 2);
      r(Pe, () => "stacks", () => !i().on);
      var Ue = p(Pe, 2);
      let Ze;
      var et = p(Ue, 2);
      {
        var Ie = (kt) => {
          var zt = Dv();
          let Xt;
          var tn = f(zt);
          ut(tn, 17, () => n(Q), (St) => St.dimension + " " + St.value, (St, Tt) => {
            var ee = Ov(), Oe = f(ee), Ke = f(Oe);
            I(() => {
              he(ee, "title", `${n(Tt).title ?? ""}: ${n(Tt).label ?? ""}`), he(ee, "aria-label", `Remove ${n(Tt).title ?? ""}: ${n(Tt).label ?? ""}`), O(Ke, n(Tt).label);
            }), Z("click", ee, () => me(n(Tt))), w(St, ee);
          });
          var yt = p(tn, 2);
          {
            var Kt = (St) => {
              var Tt = Iv();
              Z("click", Tt, () => M()()), w(St, Tt);
            };
            V(yt, (St) => {
              n(Q).length > 1 && St(Kt);
            });
          }
          I(() => Xt = ze(zt, 1, "chips svelte-zne36e", null, Xt, { waiting: !n(Ee) })), w(kt, zt);
        };
        V(et, (kt) => {
          (n(Q).length || n(Ee)) && kt(Ie);
        });
      }
      var De = p(Ye, 2), Be = f(De);
      Gs(Be, {});
      var mt = p(Be, 2);
      let Et;
      I(() => {
        Ze = ze(Ue, 1, "menu svelte-zne36e", null, Ze, { on: g() }), he(Ue, "aria-checked", g()), Et = ze(mt, 1, "menu round svelte-zne36e", null, Et, { open: n(C) === "more" }), he(mt, "aria-expanded", n(C) === "more");
      }), Z("click", Ue, () => L()(!g())), Z("click", mt, (kt) => ie("more", kt)), w(G, ye);
    };
    V(tt, (G) => {
      v() ? G(st) : G(N, -1);
    });
  }
  Bt(vt, (G) => Ht?.(G));
  var j = p(vt, 2);
  {
    var be = (G) => {
      ja(G, {
        label: "Sort",
        get left() {
          return n(Se);
        },
        get width() {
          return n(Ce);
        },
        children: (ye, Ye) => {
          var je = qv(), Ae = Ve(je);
          ut(Ae, 23, () => n(Te), (Ze) => Ze.value, (Ze, et, Ie) => {
            var De = zv();
            let Be;
            var mt = f(De), Et = f(mt);
            I(() => {
              Be = ze(De, 1, "item svelte-zne36e", null, Be, {
                pair: n(Ie) > 0 && n(Ie) % 2 === 0,
                on: n(et).value === o()
              }), he(De, "aria-checked", n(et).value === o()), he(De, "data-current", n(et).value === o()), O(Et, n(et).label);
            }), Z("click", De, () => {
              m()(n(et).value), pe();
            }), w(Ze, De);
          });
          var Pe = p(Ae, 2);
          {
            var Ue = (Ze) => {
              var et = Fv(), Ie = f(et), De = p(f(Ie), 2);
              let Be;
              I(() => {
                he(Ie, "aria-checked", l()), Be = ze(De, 1, "switch", null, Be, { on: l() });
              }), Z("click", Ie, () => k()(!l())), w(Ze, et);
            };
            V(Pe, (Ze) => {
              l() !== null && Ze(Ue);
            });
          }
          w(ye, je);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (G) => {
      ja(G, {
        label: "Filters",
        get left() {
          return n(Se);
        },
        get width() {
          return n(Ce);
        },
        children: (ye, Ye) => {
          gv(ye, {
            get dimensions() {
              return n(xe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return y();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, B = (G) => {
      ja(G, {
        label: "Stacks",
        get left() {
          return n(Se);
        },
        get width() {
          return n(Ce);
        },
        children: (ye, Ye) => {
          {
            let je = /* @__PURE__ */ z(() => a()?.stacking), Ae = /* @__PURE__ */ z(() => !h() && c() !== null && c() === u());
            Av(ye, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(je);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Ae);
              },
              get onstack() {
                return x();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ne = (G) => {
      ja(G, {
        label: "More",
        get left() {
          return n(Se);
        },
        get width() {
          return n(Ce);
        },
        children: (ye, Ye) => {
          var je = Bv(), Ae = f(je), Pe = p(Ae, 2);
          Z("click", Ae, () => location.assign("/add")), Z("click", Pe, () => Y()()), w(ye, je);
        },
        $$slots: { default: !0 }
      });
    };
    V(j, (G) => {
      n(C) === "sort" ? G(be) : n(C) === "filters" ? G(Fe, 1) : n(C) === "stacks" ? G(B, 2) : n(C) === "more" && G(ne, 3);
    });
  }
  cn(qe, (G) => b(U, G), () => n(U));
  var fe = p(qe, 2);
  {
    var we = (G) => {
      var ye = Wv(), Ye = f(ye);
      {
        var je = (Pe) => {
          var Ue = Yv(), Ze = Ve(Ue), et = f(Ze), Ie = f(et), De = p(et, 2), Be = f(De), mt = p(De, 2);
          {
            var Et = (yt) => {
              var Kt = Hv(), St = p(Ve(Kt), 2), Tt = f(St), ee = p(St, 2), Oe = f(ee);
              I(
                (Ke) => {
                  O(Tt, Ke), O(Oe, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => rt(_().stacks)]
              ), w(yt, Kt);
            };
            V(mt, (yt) => {
              _().stacks && yt(Et);
            });
          }
          var kt = p(Ze, 2);
          {
            var zt = (yt) => {
              var Kt = Kv();
              I(() => Kt.disabled = P()), Z("click", Kt, () => F()()), w(yt, Kt);
            };
            V(kt, (yt) => {
              F() && yt(zt);
            });
          }
          var Xt = p(kt, 2), tn = p(Xt, 2);
          I(
            (yt) => {
              O(Ie, yt), O(Be, _().photos === 1 ? "photo" : "photos");
            },
            [() => rt(_().photos)]
          ), Z("click", Xt, () => K()()), Z("click", tn, () => D()()), w(Pe, Ue);
        }, Ae = (Pe) => {
          var Ue = Uv(), Ze = p(Ve(Ue), 2);
          Z("click", Ze, () => L()(!1)), w(Pe, Ue);
        };
        V(Ye, (Pe) => {
          _().photos ? Pe(je) : Pe(Ae, -1);
        });
      }
      Bt(ye, (Pe) => Ht?.(Pe)), Mr(1, ye, () => $a, () => ({ duration: 180 })), Mr(2, ye, () => $a, () => ({ duration: 120 })), w(G, ye);
    };
    V(fe, (G) => {
      g() && !v() && G(we);
    });
  }
  I(
    (G) => {
      Ge = ze(Ne, 1, "glass lifts tally svelte-zne36e", null, Ge, { paired: i().on, loading: h() }), he(Ne, "aria-busy", h()), O(Xe, G), O(Lt, n(ce) === 1 ? "photo" : "photos"), lt = ze(vt, 1, "glass lifts bar svelte-zne36e", null, lt, { chipped: n(Ee) });
    },
    [() => n(ce) === null ? "…" : rt(n(ce))]
  ), Hr(ot, "clientWidth", (G) => b(ae, G)), w(e, We), _t();
}
Ct(["click"]);
const Vv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], sl = "That photo is no longer in the library.", ol = "The file for that photo is not where it should be.", Jv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": sl,
  "/api/reveal 404": sl,
  "/api/reveal 403": ol,
  "/api/reveal 409": ol
};
function Zv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Vv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Jv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Qv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function $v(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Qv } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = eh(e), v = e.clientWidth / r.width / h, g = e.clientHeight / r.height / h, _ = t.left + t.width * u, y = t.top + t.height * d, m = r.left + r.width * u, k = r.top + r.height * d, x = (_ - m) * v, M = (y - k) * g, T = t.width / r.width, A = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(x * x + M * M)) : o,
    easing: l,
    css: (L, K) => {
      var D = K * x, F = K * M, P = L + K * T, Y = L + K * A;
      return `transform: ${c} translate(${D}px, ${F}px) scale(${P}, ${Y});`;
    }
  };
}
function eh(e) {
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
function th(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function nh(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function rh(e) {
  return { action: "remove", photos: [e.s] };
}
function ah(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function sh(e) {
  return e?.endsWith("-alone") ?? !1;
}
const an = 4, Vn = 220, oh = 340, ts = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, lh = 3;
function ho(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (ts[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function mr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function ih(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += mr(e[i]), u += mr(e[i]) * ho(o, e[i]), i++, d = (r - an * (i - l - 1) + u) / c, !(d <= Vn)); )
      ;
    if (d > Vn && !a) break;
    s(l, i, Math.round(d > oh ? Vn : d)), l = i;
  }
  return l;
}
const po = 28, Ni = 30, Oi = 44, ch = 22, uh = 160, Ii = 300, dh = (e) => Math.min(uh, e * 0.3), fh = 4, ll = 64, go = 8;
function In(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + go && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ga(e, t, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = t; u < r; u++)
    l += mr(e[u]), i += mr(e[u]) * ho(o, e[u]);
  const c = an * (r - t - 1) + (po - an) * (a - 1);
  return (s - c + i) / l;
}
function vh(e) {
  return e > Ii ? 2 + 2 * (1 - Vn / e) : 0.1 + 3 * (e / Vn - 1) ** 2;
}
function il(e, t, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < t && l < o - 1) break;
      const c = a[l].cost + vh(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function hh(e, t, r, a, s, o, l) {
  const i = a ? e.length : e.length - go, c = (h, v, g) => {
    const _ = g > Ii;
    s(h, v, Math.round(_ ? Vn : g), _);
  }, u = dh(r);
  let d = t;
  for (; d < i; ) {
    const h = [];
    let v = d, g = !0;
    for (; v < i && v - d < ll; ) {
      const x = In(e, v, l), M = v > 0 && In(e, v - 1, l) === x;
      let T = v + 1;
      for (; T < i && In(e, T, l) === x; ) T++;
      if (M || ga(e, v, T, 1, r, o) < u) break;
      if (T === i && !a) {
        g = !1;
        break;
      }
      h.push({ from: v, to: T }), v = T;
    }
    if (h.length) {
      if (!g || v === i && !a) return d;
      const x = il(h.length, u, (M, T) => ga(e, h[M].from, h[T - 1].to, T - M, r, o));
      v - d >= ll && v < i && x.length > 2 && (x.length -= 2);
      for (const M of x) c(h[M.from].from, h[M.to - 1].to, M.height);
      d = h[x[x.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const _ = In(e, d, l);
    let y = d + 1;
    for (; y < i && In(e, y, l) === _; ) y++;
    let m = 0;
    for (let x = d; x < y; x++) m += mr(e[x]) * Vn;
    for (; m > r * fh; ) {
      let x = d + 1;
      for (; x < y && ga(e, d, x, 1, r, o) > Vn; ) x++;
      for (c(d, x, ga(e, d, x, 1, r, o)); d < x; d++) m -= mr(e[d]) * Vn;
    }
    if (y === i && !a) return d;
    const k = d;
    for (const x of il(y - k, u, (M, T) => ga(e, k + M, k + T, 1, r, o)))
      c(k + x.from, k + x.to, x.height);
    d = y;
  }
  return d;
}
function Di(e, t, r, a, s, o, l = null) {
  const i = e[e.length - 1];
  let c = i ? i.top + i.height + an : 0;
  return (l ? hh : ih)(t, r, a, s, (d, h, v, g = !1) => {
    const _ = [];
    for (let m = d; l && m < h; m++) {
      const k = In(t, m, l), x = m > 0 ? In(t, m - 1, l) : void 0;
      k !== x && _.push({ at: m, day: k, month: x === void 0 || k?.slice(0, 7) !== x?.slice(0, 7) });
    }
    const y = _.length ? Ni + (_.some((m) => m.month) ? Oi : 0) + (d > 0 ? ch : 0) : 0;
    e.push({ top: c + y, height: v, from: d, to: h, lead: y, loose: g, days: _ }), c += y + v + an;
  }, o, l);
}
function ia(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    l > e.from && e.days?.some((d) => d.at === l) && (o += po - an);
    const i = ho(a, t[l]), c = Math.round(mr(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + an;
  }
  return s;
}
const ph = 160, gh = 210;
function mh(e, t, r, a) {
  if (!e.days.length) return [];
  const s = ia(e, t, r, a), o = e.days.map((c, u) => {
    const d = s[c.at - e.from], h = e.days[u + 1], v = h ? s[h.at - e.from].x - po : r, g = Ni + (c.month ? Oi : 0);
    return { ...c, x: d.x, w: v - d.x, top: e.top - g, height: g };
  }), l = o.some((c) => c.w < ph), i = o.some((c) => c.month && c.w < gh);
  return o.map((c) => ({ ...c, short: l, brief: i }));
}
function bh(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Xs(e, t) {
  return ts[e] ? bh(t, ts[e].steps.length) : [];
}
function ji(e, t, r, a) {
  const { steps: s, lean: o } = ts[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + lh * (u + 1) / t) };
  });
}
function ys(e, t, r, a, s) {
  const o = Kn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ia(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Kn(e, t, r) {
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
const _h = 25;
function cl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = mr(o) * r;
    s + an + l > t && (a.push([]), s = -an), a.at(-1).push(l), s += an + l;
  }
  return a;
}
function ul(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(mr)));
  const o = (d) => {
    const h = cl(e, t, d).length;
    return h * d + an * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < _h && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = cl(e, t, a), i = (d) => d.reduce((h, v) => h + v, 0) + an * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - an * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((g) => {
      const _ = {
        x: Math.round(v),
        y: Math.round(u + h * (a + an)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + an, _;
    });
  });
}
function dl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function wh(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const xs = (e) => {
  var t = yh();
  w(e, t);
};
var yh = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), xh = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), kh = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Sh = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), Eh = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Th = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Mh = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Ah = /* @__PURE__ */ R("<div><!> <!></div>"), Rh = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ph = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Ch = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Lh = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Nh = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), Oh = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Ih(e, t) {
  bt(t, !0);
  const r = (ee, Oe = hn) => {
    var Ke = xh(), dt = Ve(Ke), Ft = p(dt, 2);
    let nn;
    I(
      (kn) => {
        he(dt, "src", `/t/${Oe().s ?? ""}.webp`), he(Ft, "src", `/d/${Oe().s ?? ""}.webp`), he(Ft, "decoding", n($) >= 0 ? "sync" : "async"), nn = ze(Ft, 1, "svelte-5g1i2z", null, nn, kn);
      },
      [() => ({ loaded: n(U).has(Oe().id) })]
    ), Pt("load", Ft, () => b(U, new Set(n(U)).add(Oe().id), !0)), w(ee, Ke);
  };
  let a = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), h = re(t, "fixing", 3, !1), v = re(t, "still", 3, !1), g = re(t, "back", 3, !1), _ = re(t, "forward", 3, !1), y = re(t, "onstep", 3, () => {
  }), m = re(t, "onreveal", 3, () => {
  }), k = re(t, "onclose", 3, () => {
  }), x = /* @__PURE__ */ X(xt(document.documentElement.clientWidth)), M = /* @__PURE__ */ X(xt(document.documentElement.clientHeight));
  const T = 84, A = 44, L = /* @__PURE__ */ z(() => n(x) < 640), K = /* @__PURE__ */ z(() => n(L) ? 64 : 28), D = /* @__PURE__ */ z(() => n(L) ? 12 : 72), F = /* @__PURE__ */ z(() => a().length > 1), P = /* @__PURE__ */ z(() => n(F) ? `${a().length} photos in this stack` : "One photo"), Y = /* @__PURE__ */ z(() => a().findIndex((ee) => ee.id === s()));
  let C = /* @__PURE__ */ X(null), U = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set()));
  const ae = /* @__PURE__ */ z(() => Math.max(0, n(x) - n(D) * 2)), oe = /* @__PURE__ */ z(() => Math.max(0, n(M) - n(K) - T)), ce = /* @__PURE__ */ z(() => ul(a(), n(ae), n(oe)));
  let ve = /* @__PURE__ */ X(null);
  const $ = /* @__PURE__ */ z(() => wh(a(), n(ve))), xe = /* @__PURE__ */ z(() => n(ce).map((ee, Oe) => Oe === n($) ? ul([a()[Oe]], n(ae), n(oe))[0] : ee)), Te = /* @__PURE__ */ z(() => n($) >= 0 ? `${n($) + 1} of ${a().length}` : `${a().length} photos`), le = /* @__PURE__ */ z(() => a()[n($) >= 0 ? n($) : Math.max(0, n(Y))]);
  function ge(ee, Oe, Ke) {
    const dt = ee.id === s() || Ke === n($) ? o() : l().get(ee.id);
    return dt ? dl(
      {
        x: dt.left - n(D),
        y: dt.top - n(me) - n(K),
        w: dt.width,
        h: dt.height
      },
      Oe
    ) : null;
  }
  let Q = window.scrollY, me = /* @__PURE__ */ X(0);
  At(() => {
    o(), Q = window.scrollY;
  });
  let de = /* @__PURE__ */ X(null);
  const Ee = /* @__PURE__ */ z(() => n(le)?.id);
  At(() => {
    const ee = n(Ee);
    let Oe = !0;
    const Ke = setTimeout(
      async () => {
        const dt = await i()(ee);
        Oe && b(de, dt, !0);
      },
      90
    );
    return () => {
      Oe = !1, clearTimeout(Ke);
    };
  });
  const Re = 220, Ce = 110, Se = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ie = /* @__PURE__ */ X(null), pe = null, H = 0;
  const _e = (ee) => n(C)?.querySelectorAll(".frame")[ee];
  function Me() {
    pe?.cancel(), pe = null, b(ie, null);
  }
  async function We(ee, Oe) {
    const Ke = n(C).querySelector(".frames").getBoundingClientRect(), dt = _e(ee).getBoundingClientRect();
    if (Me(), b(ve, Oe, !0), Se() || (b(ie, a()[ee].id, !0), await Tr(), !n(
      C
      // closed meanwhile
    ))) return;
    const Ft = {
      x: dt.left - Ke.left,
      y: dt.top - Ke.top,
      w: dt.width,
      h: dt.height
    }, nn = _e(ee)?.animate({ transform: [dl(Ft, n(xe)[ee]) ?? "none", "none"] }, {
      duration: Re,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!nn) return Me();
    pe = nn, nn.onfinish = () => pe === nn && Me();
  }
  let qe = !1;
  function Le(ee, Oe) {
    n(wt) || (qe = Oe, We(ee, { id: a()[ee].id, at: ee }), n(C).focus({ preventScroll: !0 }));
  }
  async function Ne() {
    const ee = n($);
    await We(ee, null), qe && n(C) && _e(ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ge(ee) {
    const Oe = n($) + ee;
    Oe < 0 || Oe >= a().length || (Me(), b(ve, { id: a()[Oe].id, at: Oe }, !0));
  }
  At(() => {
    n($), a().length < 2 && b(ve, null), Tr().then(() => {
      document.activeElement === document.body && n(C)?.focus({ preventScroll: !0 });
    });
  });
  const Qe = 1600;
  let $e = /* @__PURE__ */ X(!1), Xe = 0;
  function ft() {
    b($e, !1), clearTimeout(Xe), Xe = setTimeout(() => b($e, !0), Qe);
  }
  const Lt = 220;
  let wt = /* @__PURE__ */ X(!1), it = 0;
  function ot() {
    n(wt) || (Me(), b(me, window.scrollY - Q), b(wt, !0), it = setTimeout(k(), Lt));
  }
  function vt(ee, Oe = !1) {
    if (n(wt)) return;
    if (n($) < 0) {
      y()(ee, Oe);
      return;
    }
    const Ke = performance.now();
    Oe && Ke - H < Ce || (H = Ke, Ge(ee));
  }
  function lt(ee) {
    const Oe = [...n(C).querySelectorAll("button:not(:disabled)")].filter((Ft) => Ft.checkVisibility({ visibilityProperty: !0 })), Ke = Oe.indexOf(document.activeElement), dt = Ke >= 0 || document.activeElement === n(C);
    (ee.shiftKey ? Ke > 0 : dt && Ke < Oe.length - 1) || (ee.preventDefault(), Oe.at(ee.shiftKey ? -1 : 0)?.focus());
  }
  function tt(ee) {
    if (!(ee.altKey || ee.ctrlKey || ee.metaKey)) {
      if (ee.key === "Tab") {
        lt(ee);
        return;
      }
      if (ee.key === "Escape") {
        n($) >= 0 && !n(wt) ? Ne() : ot();
        return;
      }
      if ((ee.key === "Enter" || ee.key === " ") && ee.target === n(C)) {
        if (ee.preventDefault(), ee.repeat || !n(F)) return;
        n($) >= 0 ? Ne() : Le(Math.max(0, n(Y)), !1);
        return;
      }
      ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), vt(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
    }
  }
  function st(ee) {
    ee.button !== 0 || !n(C).contains(ee.target) || ee.target.closest(".frame, .lane, .actions") || ot();
  }
  gn(() => (n(C)?.focus(), ft(), () => {
    pe?.cancel(), clearTimeout(Xe), clearTimeout(it);
  }));
  var N = Oh();
  Pt("keydown", Zt, tt), Pt("pointerdown", Zt, st), Pt("pointermove", Zt, ft);
  let j;
  Rt(N, "", {}, { "--leave": "220ms" });
  var be = f(N);
  let Fe, B;
  ut(be, 31, a, (ee) => ee.id, (ee, Oe, Ke) => {
    var dt = Ah();
    let Ft, nn;
    var kn = f(dt);
    {
      var E = (ue) => {
        var se = kh(), He = f(se);
        r(He, () => n(Oe)), I(() => he(se, "aria-label", n(Ke) === n($) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(Y) ? ", the cover" : ""}`)), Z("click", se, (pt) => n(Ke) === n($) ? Ne() : Le(n(Ke), pt.detail === 0)), w(ue, se);
      }, q = (ue) => {
        var se = Sh(), He = f(se);
        r(He, () => n(Oe)), w(ue, se);
      };
      V(kn, (ue) => {
        n(F) ? ue(E) : ue(q, -1);
      });
    }
    var W = p(kn, 2);
    {
      var te = (ue) => {
        var se = Mh();
        let He;
        var pt = f(se);
        {
          var Yt = (un) => {
            var En = Eh(), _r = f(En);
            xs(_r), w(un, En);
          }, qt = (un) => {
            var En = Th(), _r = f(En);
            xs(_r), Z("click", En, () => d()("cover", n(Oe))), w(un, En);
          };
          V(pt, (un) => {
            n(Ke) === n(Y) ? un(Yt) : un(qt, -1);
          });
        }
        var Sn = p(pt, 2);
        I(() => He = ze(se, 1, "tools svelte-5g1i2z", null, He, {
          small: n(xe)[n(Ke)].w < 264,
          tiny: n(xe)[n(Ke)].w < 130
        })), Z("click", Sn, () => d()("remove", n(Oe))), w(ue, se);
      };
      V(W, (ue) => {
        n(F) && u() && ue(te);
      });
    }
    I(
      (ue, se) => {
        Ft = ze(dt, 1, "frame svelte-5g1i2z", null, Ft, ue), nn = Rt(dt, "", nn, se);
      },
      [
        () => ({
          cover: n(Ke) === n(Y),
          large: n(Ke) === n($),
          top: n(Oe).id === n(ie),
          flies: n(Ke) === n(Y) || l().has(n(Oe).id) || n(wt) && n(Ke) === n($)
        }),
        () => ({
          left: `${n(xe)[n(Ke)].x ?? ""}px`,
          top: `${n(xe)[n(Ke)].y ?? ""}px`,
          width: `${n(xe)[n(Ke)].w ?? ""}px`,
          height: `${n(xe)[n(Ke)].h ?? ""}px`,
          "--flight": ge(n(Oe), n(xe)[n(Ke)], n(Ke))
        })
      ]
    ), Hu(dt, () => $v, () => ({ duration: n($) >= 0 || Se() ? 0 : 220 })), w(ee, dt);
  });
  var ne = p(be, 2);
  let fe;
  var we = f(ne);
  {
    var G = (ee) => {
      var Oe = Rh(), Ke = f(Oe);
      I(() => O(Ke, n(Te))), w(ee, Oe);
    };
    V(we, (ee) => {
      n(F) && ee(G);
    });
  }
  var ye = p(we, 2), Ye = f(ye), je = p(ye, 2);
  {
    var Ae = (ee) => {
      var Oe = Ph(), Ke = Ve(Oe);
      let dt;
      var Ft = f(Ke);
      xs(Ft);
      var nn = p(Ft, 1, !0), kn = p(Ke, 2), E = f(kn);
      I(() => {
        dt = ze(Ke, 1, "crown svelte-5g1i2z", null, dt, { on: n($) === n(Y) }), he(Ke, "aria-disabled", n($) === n(Y)), O(nn, n($) === n(Y) ? "Cover" : "Make cover"), O(E, n(L) ? "Take out" : "Take out of stack");
      }), Z("click", Ke, () => n($) !== n(Y) && d()("cover", n(le))), Z("click", kn, () => d()("remove", n(le))), w(ee, Oe);
    }, Pe = (ee) => {
      var Oe = Ch(), Ke = p(f(Oe)), dt = f(Ke);
      I(
        (Ft) => {
          Oe.disabled = !n(de)?.day, O(dt, Ft);
        },
        [() => n(de)?.day ? rt(n(de).count) : ""]
      ), Z("click", Oe, () => c()(s())), w(ee, Oe);
    };
    V(je, (ee) => {
      n($) >= 0 && u() ? ee(Ae) : c() && ee(Pe, 1);
    });
  }
  var Ue = p(je, 2);
  {
    var Ze = (ee) => {
      var Oe = Lh();
      I(() => he(Oe, "title", n(F) && n($) < 0 ? "Show the cover in its folder" : null)), Z("click", Oe, () => m()(n(le))), w(ee, Oe);
    };
    V(Ue, (ee) => {
      n(L) && n($) >= 0 || ee(Ze);
    });
  }
  var et = p(Ue, 2);
  {
    var Ie = (ee) => {
      var Oe = Nh(), Ke = f(Oe);
      I(() => O(Ke, n(F) ? "Reset stack" : "Put back in stack")), Z("click", Oe, () => d()("reset")), w(ee, Oe);
    }, De = /* @__PURE__ */ z(() => n($) < 0 && u() && (n(F) || sh(u())));
    V(et, (ee) => {
      n(De) && ee(Ie);
    });
  }
  Bt(ne, (ee) => Ht?.(ee));
  var Be = p(ne, 2);
  let mt, Et;
  var kt = f(Be);
  Bt(kt, (ee) => Ht?.(ee));
  var zt = p(Be, 2);
  let Xt, tn;
  var yt = f(zt);
  Bt(yt, (ee) => Ht?.(ee));
  var Kt = p(zt, 2);
  let St;
  var Tt = f(Kt);
  Bt(Tt, (ee) => Ht?.(ee)), cn(N, (ee) => b(C, ee), () => n(C)), I(
    (ee) => {
      j = ze(N, 1, "glass pane svelte-5g1i2z", null, j, {
        resting: n($e),
        leaving: n(wt),
        still: v(),
        fixing: h()
      }), he(N, "aria-label", n(P)), Fe = ze(be, 1, "frames svelte-5g1i2z", null, Fe, { one: n($) >= 0, moving: n(ie) !== null }), B = Rt(be, "", B, { inset: `${n(K) ?? ""}px ${n(D) ?? ""}px 84px` }), fe = ze(ne, 1, "glass actions svelte-5g1i2z", null, fe, { narrow: n(L) }), O(Ye, ee), mt = ze(Be, 1, "lane svelte-5g1i2z", null, mt, { narrow: n(L) }), Et = Rt(Be, "", Et, {
        width: "44px",
        left: `${(n(L) ? n(D) : (n(D) - A) / 2) ?? ""}px`
      }), he(kt, "title", `${n($) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(kt, "aria-label", n($) >= 0 ? "Previous in this stack" : "Previous"), kt.disabled = n($) >= 0 ? n($) === 0 : !g(), Xt = ze(zt, 1, "lane svelte-5g1i2z", null, Xt, { narrow: n(L) }), tn = Rt(zt, "", tn, {
        width: "44px",
        right: `${(n(L) ? n(D) : (n(D) - A) / 2) ?? ""}px`
      }), he(yt, "title", `${n($) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(yt, "aria-label", n($) >= 0 ? "Next in this stack" : "Next"), yt.disabled = n($) >= 0 ? n($) === a().length - 1 : !_(), St = Rt(Kt, "", St, {
        width: "44px",
        right: `${(n(L) ? n(D) : (n(D) - A) / 2) ?? ""}px`
      }), he(Tt, "title", n($) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(de)?.day ? Fr(n(de).day, n(L) ? "short" : "long") : ""
    ]
  ), Z("click", kt, () => vt(-1)), Z("click", yt, () => vt(1)), Z("click", Tt, ot), Hr(N, "clientWidth", (ee) => b(x, ee)), Hr(N, "clientHeight", (ee) => b(M, ee)), w(e, N), _t();
}
Ct(["click"]);
var Dh = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), jh = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), zh = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Fh = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function qh(e, t) {
  bt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await Ot.probe(), !0);
    } catch (v) {
      b(s, String(v), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Fh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = Dh(), _ = f(g);
      I(() => O(_, n(s))), w(v, g);
    }, h = (v) => {
      var g = Xn(), _ = Ve(g);
      {
        var y = (k) => {
          var x = jh(), M = f(x);
          I(
            (T) => O(M, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), w(k, x);
        }, m = (k) => {
          var x = zh(), M = f(x), T = f(M), A = p(M, 2), L = f(A);
          I(
            (K) => {
              O(T, K), O(L, n(r).command);
            },
            [() => rt(n(r).worklist)]
          ), w(k, x);
        };
        V(_, (k) => {
          n(r).worklist === 0 ? k(y) : k(m, -1);
        });
      }
      w(v, g);
    };
    V(u, (v) => {
      n(s) ? v(d) : n(r) && v(h, 1);
    });
  }
  I(() => {
    i.disabled = n(a), O(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), w(e, l), _t();
}
Ct(["click"]);
var Bh = /* @__PURE__ */ R("<button> </button>"), Hh = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), Kh = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), Yh = /* @__PURE__ */ Rn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Uh = /* @__PURE__ */ Rn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Wh = /* @__PURE__ */ Rn('<circle cx="8" cy="8"></circle>'), Gh = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Xh = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Vh = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Jh = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Zh(e, t) {
  bt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ z(() => n(a)?.state === "running"), u = /* @__PURE__ */ z(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ z(() => n(a)?.steps.find((Q) => Q.state === "failed"));
  At(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const Q = await Ot.rebuildStatus();
      b(a, Q, !0), b(o, null), Q.state === "done" && Q.started_at !== n(i) && (b(i, Q.started_at, !0), t.oncomplete?.());
    } catch (Q) {
      b(o, String(Q), !0);
    }
  }
  gn(() => {
    h();
  }), At(() => {
    if (!n(c)) return;
    const Q = setInterval(h, 700);
    return () => clearInterval(Q);
  });
  async function v() {
    b(s, !0), b(o, null);
    try {
      b(a, await Ot.rebuild(), !0);
    } catch (Q) {
      b(o, String(Q), !0);
    }
  }
  var g = Jh(), _ = Ve(g), y = f(_), m = f(y), k = p(y, 2);
  {
    var x = (Q) => {
      var me = Bh();
      let de;
      var Ee = f(me);
      I(() => {
        de = ze(me, 1, "link svelte-1xjbga", null, de, { bad: n(a).state === "failed" }), O(Ee, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", me, () => b(s, !0)), w(Q, me);
    };
    V(k, (Q) => {
      n(a) && n(a).state !== "idle" && Q(x);
    });
  }
  var M = p(_, 2), T = f(M), A = f(T), L = f(A), K = p(A, 2);
  {
    var D = (Q) => {
      var me = Hh(), de = f(me);
      I(() => O(de, n(o))), w(Q, me);
    };
    V(K, (Q) => {
      n(o) && Q(D);
    });
  }
  var F = p(K, 2), P = f(F);
  {
    var Y = (Q) => {
      var me = Qt();
      I(() => O(me, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(Q, me);
    }, C = (Q) => {
      var me = Qt("The grid now matches your rules.");
      w(Q, me);
    }, U = (Q) => {
      var me = Qt("This can take a few minutes. You can close this and it carries on.");
      w(Q, me);
    };
    V(P, (Q) => {
      n(a)?.state === "failed" ? Q(Y) : n(a)?.state === "done" ? Q(C, 1) : n(c) && Q(U, 2);
    });
  }
  var ae = p(F, 2);
  {
    var oe = (Q) => {
      var me = Kh(), de = f(me);
      I(() => O(de, n(a).error)), w(Q, me);
    };
    V(ae, (Q) => {
      n(a)?.state === "failed" && Q(oe);
    });
  }
  var ce = p(ae, 2);
  ut(ce, 21, () => n(a)?.steps ?? [], rr, (Q, me) => {
    var de = Xh(), Ee = f(de), Re = f(Ee), Ce = f(Re);
    {
      var Se = (Qe) => {
        var $e = Yh();
        w(Qe, $e);
      }, ie = (Qe) => {
        var $e = Uh();
        w(Qe, $e);
      }, pe = (Qe) => {
        var $e = Wh();
        I(() => he($e, "r", n(me).state === "running" ? 4 : 2)), w(Qe, $e);
      };
      V(Ce, (Qe) => {
        n(me).state === "done" ? Qe(Se) : n(me).state === "failed" ? Qe(ie, 1) : Qe(pe, -1);
      });
    }
    var H = p(Ee, 2), _e = f(H), Me = p(_e), We = f(Me), qe = p(H, 2), Le = f(qe), Ne = p(qe, 2);
    {
      var Ge = (Qe) => {
        var $e = Gh(), Xe = p(f($e), 2), ft = f(Xe);
        I(
          (Lt) => {
            $e.open = n(me).state === "failed", O(ft, Lt);
          },
          [() => n(me).log.join(`
`)]
        ), w(Qe, $e);
      };
      V(Ne, (Qe) => {
        n(me).log.length && Qe(Ge);
      });
    }
    I(() => {
      ze(de, 1, so(n(me).state), "svelte-1xjbga"), O(_e, r[n(me).name] ?? n(me).name), O(We, `, ${n(me).state ?? ""}`), O(Le, n(me).seconds === null ? "" : n(me).seconds + " s");
    }), w(Q, de);
  });
  var ve = p(ce, 2);
  {
    var $ = (Q) => {
      var me = Vh(), de = p(f(me), 6), Ee = f(de);
      I(() => O(Ee, `python -m photolib.restore_state ${n(u) ?? ""}`)), w(Q, me);
    };
    V(ve, (Q) => {
      n(u) && Q($);
    });
  }
  var xe = p(ve, 2), Te = f(xe), le = f(Te), ge = p(Te, 2);
  Fl(ge), cn(M, (Q) => b(l, Q), () => n(l)), I(() => {
    y.disabled = n(c), O(m, n(c) ? "Applying…" : "Apply to grid"), O(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), O(le, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", y, v), Pt("close", M, () => b(s, !1)), Z("click", M, (Q) => Q.target === n(l) && b(s, !1)), Z("click", ge, () => b(s, !1)), w(e, g), _t();
}
Ct(["click"]);
var Qh = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), fl = /* @__PURE__ */ R("<option> </option>"), $h = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), ep = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function tp(e, t) {
  bt(t, !0);
  let r = re(t, "candidate", 3, null), a = re(t, "saving", 3, !1), s = re(t, "counts", 3, null), o = re(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ z(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ z(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ z(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ z(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, A = An(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const L = `${rt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${A})`;
    return T > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function y(T, A) {
    const L = { ...r(), [T]: A };
    if (T === "column") {
      const K = i[A] ?? ["="];
      K.includes(L.op) || (L.op = K[0]), L.value = d.has(A) ? 0 : "";
    }
    T === "op" && A === "is null" && (L.value = null), T === "value" && d.has(L.column) && (L.value = Number(A) || 0), t.onedit(L);
  }
  var m = Xn(), k = Ve(m);
  {
    var x = (T) => {
      var A = Qh(), L = f(A), K = f(L), D = p(L, 2);
      I((F) => O(K, `Showing ${F ?? ""}.`), [() => es(r()).toLowerCase()]), Z("click", D, function(...F) {
        t.onclear?.apply(this, F);
      }), w(T, A);
    }, M = (T) => {
      var A = ep(), L = f(A), K = f(L), D = f(K);
      D.value = D.__value = "exclude";
      var F = p(D);
      F.value = F.__value = "include";
      var P;
      Ia(K);
      var Y = p(K, 2);
      ut(Y, 21, () => l, rr, (ie, pe) => {
        var H = fl(), _e = f(H), Me = {};
        I(() => {
          O(_e, c[n(pe)]), Me !== (Me = n(pe)) && (H.value = (H.__value = n(pe)) ?? "");
        }), w(ie, H);
      });
      var C;
      Ia(Y);
      var U = p(Y, 2);
      ut(U, 21, () => n(h), rr, (ie, pe) => {
        var H = fl(), _e = f(H), Me = {};
        I(() => {
          O(_e, u[n(pe)]), Me !== (Me = n(pe)) && (H.value = (H.__value = n(pe)) ?? "");
        }), w(ie, H);
      });
      var ae;
      Ia(U);
      var oe = p(U, 2);
      {
        var ce = (ie) => {
          var pe = $h();
          I(() => Vr(pe, r().value ?? "")), Z("input", pe, (H) => y("value", H.currentTarget.value)), w(ie, pe);
        };
        V(oe, (ie) => {
          n(v) && ie(ce);
        });
      }
      var ve = p(oe, 2), $ = f(ve);
      $.value = $.__value = "end";
      var xe = p($);
      xe.value = xe.__value = "0";
      var Te;
      Ia(ve);
      var le = p(L, 2), ge = f(le), Q = f(ge), me = f(Q), de = p(Q, 2), Ee = f(de), Re = p(ge, 2), Ce = f(Re), Se = p(Re, 2);
      I(
        (ie, pe, H) => {
          P !== (P = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", wa(K, r().decision ?? "exclude")), C !== (C = r().column) && (Y.value = (Y.__value = r().column) ?? "", wa(Y, r().column)), ae !== (ae = r().op) && (U.value = (U.__value = r().op) ?? "", wa(U, r().op)), Te !== (Te = ie) && (ve.value = (ve.__value = ie) ?? "", wa(ve, ie)), O(me, n(_)), he(de, "title", pe), O(Ee, H), Re.disabled = a(), O(Ce, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => nv(r()),
          () => es(r())
        ]
      ), Z("change", K, (ie) => y("decision", ie.currentTarget.value)), Z("change", Y, (ie) => y("column", ie.currentTarget.value)), Z("change", U, (ie) => y("op", ie.currentTarget.value)), Z("change", ve, (ie) => y("at", ie.currentTarget.value)), Z("click", Re, function(...ie) {
        t.onconfirm?.apply(this, ie);
      }), Z("click", Se, function(...ie) {
        t.onclear?.apply(this, ie);
      }), w(T, A);
    };
    V(k, (T) => {
      r() && t.screen.rule === !1 ? T(x) : r() && T(M, 1);
    });
  }
  w(e, m), _t();
}
Ct(["click", "change", "input"]);
var np = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), rp = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), ap = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), sp = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function op(e, t) {
  bt(t, !0);
  let r = re(t, "rules", 19, () => []), a = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = sp(), l = f(o), i = p(f(l));
  {
    var c = (y) => {
      var m = np(), k = f(m);
      I(() => O(k, r().length)), w(y, m);
    };
    V(i, (y) => {
      r().length && y(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  ut(v, 19, r, (y) => y.id, (y, m, k) => {
    var x = rp(), M = f(x), T = f(M), A = p(M, 2), L = f(A), K = p(A, 2);
    let D;
    var F = f(K), P = p(K, 2), Y = f(P), C = p(P, 2), U = f(C), ae = p(U, 2), oe = p(ae, 2);
    I(
      (ce, ve, $) => {
        O(T, n(k) + 1), he(A, "title", n(m).predicate), O(L, ce), D = ze(K, 1, "dec svelte-aof9c2", null, D, { exclude: n(m).decision === "exclude" }), O(F, n(m).decision === "exclude" ? "Exclude" : "Keep"), O(Y, `${ve ?? ""} files · ${$ ?? ""}`), U.disabled = s() || n(k) === 0, he(U, "aria-label", `Move rule ${n(k) + 1} up`), ae.disabled = s() || n(k) === r().length - 1, he(ae, "aria-label", `Move rule ${n(k) + 1} down`), oe.disabled = s(), he(oe, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => es(n(m).term),
        () => rt(n(m).paths),
        () => An(n(m).bytes)
      ]
    ), Z("click", U, () => t.onmove(n(m), n(k) - 1)), Z("click", ae, () => t.onmove(n(m), n(k) + 1)), Z("click", oe, () => t.ondelete(n(m))), w(y, x);
  });
  var g = p(v, 2);
  {
    var _ = (y) => {
      var m = ap(), k = p(f(m), 6), x = f(k);
      I((M, T) => O(x, `${M ?? ""} files · ${T ?? ""}`), [
        () => rt(a().paths),
        () => An(a().bytes)
      ]), w(y, m);
    };
    V(g, (y) => {
      a() && y(_);
    });
  }
  I(() => O(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(e, o), _t();
}
Ct(["click"]);
function ns(e) {
  return e.k ?? e.s;
}
function Gr(e) {
  const t = e.m ?? [e];
  return {
    key: ns(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function lp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || ip(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function ip(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function vl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function ks(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function cp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function up(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${zi(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function zi(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function dp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return up(e) + `
` + r;
}
function fp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(l, i, c, u, d = null) {
      (l[0] !== e[0] || l.length < r || i !== a || c !== s || d !== o) && (t = [], r = 0, a = i, s = c, o = d), e = l, !(a <= 0) && (r = Di(t, e, r, a, u, s, o));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(l) {
      const i = Kn(t, l, l);
      return i ? In(e, t[i[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (l) => (l.days ?? []).filter((i) => i.month).map((i) => ({ day: i.day, top: l.top - l.lead }))
    ),
    /** The row an item is in. */
    rowOf: (l) => t[Fi(t, l)],
    /** The first item whose whole row is below `y`. */
    firstBelow(l) {
      const i = Kn(t, l, l);
      if (!i) return -1;
      const c = t[i[0]];
      return (c.top < l ? t[i[0] + 1] ?? c : c).from;
    },
    step: (l, i, c, u) => vp({ rows: t, items: e, width: a, look: s }, l, i, c, u)
  };
}
function Fi(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function vp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Fi(e, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const v = ia(e[d], t, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: g };
  const _ = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: ia(e[h], t, r, a).reduce(
    (k, x) => _(x) < _(k) ? x : k
  ).index, goal: g };
  function m(k) {
    return Kn(e, k, k)[0];
  }
}
var hp = /* @__PURE__ */ R('<div aria-hidden="true">&nbsp;</div>');
function pp(e, t) {
  bt(t, !0);
  let r = re(t, "quiet", 3, !1);
  const a = 700;
  let s = /* @__PURE__ */ X(null);
  gn(() => {
    const i = n(s).firstChild;
    let c = "", u = !1, d = 0;
    function h() {
      const g = window.scrollY;
      clearTimeout(d);
      const _ = g > 0 ? t.dayAt(g) : void 0;
      if (_ === void 0) return;
      const y = _ ? _.slice(0, 7) : "none";
      y !== c && (c = y, i.data = io(_)), u || n(s).classList.toggle("shown", u = !0);
    }
    function v() {
      clearTimeout(d), d = setTimeout(() => n(s).classList.toggle("shown", u = !1), a);
    }
    return window.addEventListener("scroll", h, { passive: !0 }), window.addEventListener("scrollend", v), () => {
      clearTimeout(d), window.removeEventListener("scroll", h), window.removeEventListener("scrollend", v);
    };
  });
  var o = hp();
  let l;
  cn(o, (i) => b(s, i), () => n(s)), Bt(o, (i) => Ht?.(i)), I(() => l = ze(o, 1, "glass date svelte-1y04kqt", null, l, { quiet: r() })), w(e, o), _t();
}
const Qr = 256, hl = Qr * Qr / 2, Xr = 256, gp = 128, mp = 64, pl = 2, bp = 2, _p = 5e3, wp = 8, yp = 16, xp = 4, kp = 5, gl = 1, Ss = 13, Sp = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Ep = 3, Tp = 12, Mp = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
layout(location=3) in vec2 card; // how deep in its stack, -1 if in none; how much is drawn
uniform vec2 size;
uniform float spread; // above 0, shadows are being drawn and not photographs
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(card.y, look.w * 2.0) : card.y;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && card.x < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * look.xy + 0.5, look.z);
  deep = card.x;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, Ap = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
uniform float frame;
out vec4 ink;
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
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  if (deep >= 0.0) {
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover);
}`;
function Rp(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Pp(e, t, r, a, s) {
  const o = s ? r - t * (1 + gl) : t * gl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Cp(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Mp], [e.FRAGMENT_SHADER, Ap]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Lp(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Cp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, _ = !1, y = !1;
  a.useProgram(o);
  const m = (Se) => a.getUniformLocation(o, Se), k = m("size"), x = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const Se of [0, 1, 2, 3])
    a.enableVertexAttribArray(Se), a.vertexAttribDivisor(Se, 1);
  a.enable(a.BLEND);
  const M = [];
  let T = 0, A = !1, L = 0, K = 0;
  function D() {
    for (; !y && !_ && !A && T < pl && T + M.length < pl + bp; ) {
      const Se = t.next(mp);
      if (!Se.length) break;
      for (const ie of Se) d.add(ie);
      P(Se);
    }
    y || T || M.length || (h.size && !_ && !K && L < wp && (K = setTimeout(F, _p * 2 ** Math.min(L++, 4))), t.idle());
  }
  function F() {
    clearTimeout(K), K = 0, A = !1;
    for (const Se of h) d.delete(Se);
    h.clear(), D();
  }
  async function P(Se) {
    T++;
    try {
      const ie = await fetch("/g?s=" + Se.join("."));
      if (!ie.ok) throw new Error(String(ie.status));
      const pe = new Uint8Array(await ie.arrayBuffer()), H = Se.filter((_e, Me) => pe[Me] === 1);
      H.length && (M.push({ hashes: H, data: pe.subarray(Se.length) }), L = 0), Se.forEach((_e, Me) => pe[Me] === 1 || h.add(_e));
    } catch {
      for (const ie of Se) h.add(ie);
      A = !0;
    }
    T--, !y && (M.length && U(), D());
  }
  const Y = [];
  let C = 0;
  function U() {
    !C && !y && (C = requestAnimationFrame(ae));
  }
  function ae() {
    if (C = 0, y) return;
    for (; Y.length && a.getSyncParameter(Y[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Y.shift());
    const Se = performance.now() + 2;
    let ie = !1;
    for (; M.length && !_ && Y.length < xp && performance.now() < Se; ) {
      const pe = M[0], H = g % Xr;
      if (H === 0 && !oe()) break;
      const _e = Math.min(yp, pe.hashes.length, Xr - H);
      a.bindTexture(i, v[Math.floor(g / Xr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        H,
        Qr,
        Qr,
        _e,
        l,
        pe.data.subarray(0, _e * hl)
      );
      for (const Me of pe.hashes.splice(0, _e))
        u.set(Me, g++), le.has(Me) && (ge = !0);
      pe.data = pe.data.subarray(_e * hl), pe.hashes.length || M.shift(), Y.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), ie = !0;
    }
    _ && (M.length = 0), ie && t.arrived(), M.length && U(), D();
  }
  function oe() {
    if (v.length >= gp)
      return _ = !0, !1;
    const Se = a.createTexture();
    return a.bindTexture(i, Se), a.texStorage3D(i, 1, l, Qr, Qr, Xr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Se), _ = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(Se), !0);
  }
  let ce = 0, ve = 0, $ = 0, xe = 0, Te = !0;
  const le = /* @__PURE__ */ new Set();
  let ge = !1, Q = "", me = null;
  function de(Se) {
    const ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ie === Q && me === (Se === "framed") && !Te) return !1;
    Q = ie, me = Se === "framed";
    const { rim: pe, ink: H, drops: _e, shine: Me, dim: We } = Sp[Q];
    return a.uniform1f(m("px"), xe), a.uniform4fv(m("rim"), pe), a.uniform3fv(m("shadow"), H), a.uniform3fv(m("drops"), _e), a.uniform1f(m("shine"), Me), a.uniform1f(m("dim"), We), a.uniform1f(m("frame"), me ? Ep * xe : 0), !0;
  }
  function Ee({ rows: Se, items: ie, width: pe, look: H, top: _e, upward: Me, vh: We, whole: qe, between: Le }) {
    if (y || pe <= 0) return;
    const Ne = window.devicePixelRatio || 1, Ge = Math.min(We * kp, Math.ceil(qe), Math.floor(c / Ne));
    if (r.hidden = Ge <= 0, r.hidden) return;
    (Ge !== ve || pe !== $ || Ne !== xe) && (ve = Ge, $ = pe, xe = Ne, r.width = Math.round(pe * Ne), r.height = Math.round(Ge * Ne), r.style.width = pe + "px", r.style.height = Ge + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), Te = !0), de(H) && (Te = !0);
    const Qe = Pp(_e, We, ve, qe, Me), $e = _e - ce < We * (Me ? 2 : 0.25) && ce > 0 || ce + ve - _e - We < We * (Me ? 0.25 : 2) && ce + ve < qe;
    if (!Te && (!$e || Qe === ce)) return;
    Te = !1, ce = Qe, r.style.transform = "translateY(" + ce + "px)";
    const Xe = [];
    let ft = 0;
    le.clear(), ge = !1;
    const Lt = (lt, tt, st, N, j, be, Fe, B, ne) => {
      let fe = u.get(lt.s);
      fe === void 0 && (le.add(lt.s), fe = u.get(tt.s), lt = tt);
      const we = fe === void 0 ? 0 : Math.floor(fe / Xr), [G, ye] = Rp(lt, be, Fe), Ye = Xe[Math.max(0, ne)] ??= /* @__PURE__ */ new Map();
      let je = Ye.get(we);
      je || Ye.set(we, je = []), je.push(
        N * Ne,
        (j - ce) * Ne,
        be * Ne,
        Fe * Ne,
        G,
        ye,
        fe === void 0 ? -1 : fe % Xr,
        (ne < 0 ? 3 : 5) * Ne,
        st[0],
        st[1],
        st[2],
        ne,
        Math.min(B, Fe) * Ne
      ), ft++;
    }, wt = Le(ce, ce + ve);
    for (let lt = wt ? wt[0] : 0; wt && lt <= wt[1]; lt++) {
      const tt = Se[lt];
      for (const st of ia(tt, ie, pe, H)) {
        const N = ie[st.index], j = tt.height - st.dy, be = tt.top + st.dy, Fe = u.has(N.s) ? [0, 0, 0] : t.colour(N);
        if (!Fe) {
          le.add(N.s);
          continue;
        }
        const B = Xs(H, N);
        Lt(N, N, Fe, st.x, be, st.w, j, j, B.length ? 0 : -1), B.length && ji(H, B.length, st.w, j).forEach(({ rest: ne }, fe) => {
          const we = st.w * (1 - ne.s) / 2, G = -ne.y - j * (1 - ne.s) / 2;
          Lt(B[fe], N, Fe, st.x + we, be - G, st.w * ne.s, j * ne.s, G + 6, fe + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !ft) return;
    const it = new Float32Array(ft * Ss);
    let ot = 0;
    Xe.reverse();
    for (const lt of Xe)
      for (const tt of lt?.values() ?? [])
        it.set(tt, ot), ot += tt.length;
    a.bufferData(a.ARRAY_BUFFER, it, a.STREAM_DRAW);
    let vt = 0;
    for (const lt of Xe)
      if (lt) {
        if (Xe.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(x, Tp * Ne);
          let tt = 0;
          for (const st of lt.values()) tt += st.length;
          Re(vt, tt);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(x, 0);
        for (const [tt, st] of lt)
          a.bindTexture(i, v[tt] ?? null), Re(vt, st.length), vt += st.length;
      }
  }
  function Re(Se, ie) {
    let pe = Se * 4;
    [4, 4, 3, 2].forEach((H, _e) => {
      a.vertexAttribPointer(_e, H, a.FLOAT, !1, Ss * 4, pe), pe += H * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, ie / Ss);
  }
  function Ce() {
    y = !0, clearTimeout(K), cancelAnimationFrame(C), M.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    y || (Ce(), t.lost());
  }), e.prepend(r), {
    paint: Ee,
    /** Whether a photograph's picture is here to draw. */
    has: (Se) => u.has(Se),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Se) => d.has(Se),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      L = 0, A ? F() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Te = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (Te = !0), ge;
    },
    destroy() {
      Ce(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const ml = 2500, Np = 6e4, bl = 2, Op = 200, _l = 0.5, Ip = 2, Dp = 2, jp = 3e3, zp = 4, wl = 1, Es = 2, yl = 4, Fp = 3e7, xl = 1.2, Ts = 110, qp = 40, Bp = 2200, Hn = /* @__PURE__ */ new WeakMap();
function Hp(e) {
  return Hn.get(e).photo.getBoundingClientRect();
}
function Kp(e) {
  const { cards: t } = Hn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Yp(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", g = r.order ?? null, _ = 0, y = null, m = null, k = null, x = null, M = !1, T = !1, A = 0, L = 0, K = 0, D = r.onState || (() => {
  }), F = !0, P = 0, Y = !1, C = !1;
  function U(E) {
    if (A <= 0) return;
    const q = s.length;
    if (h = Di(s, a, h, A, E, v, g), s.length > q) {
      const W = s[s.length - 1];
      _ = W.top + W.height + an;
      for (const te of s.slice(q)) o.push(...mh(te, a, A, v));
    }
    oe();
  }
  function ae() {
    if (m === null || M || A <= 0 || h >= m) return 0;
    const E = s.length ? h / s.length : Math.max(1, A / Vn), q = s.length ? _ / s.length : Vn + an, W = Math.round((m - h) / E * q);
    return Math.max(0, Math.min(W, Fp - _));
  }
  function oe() {
    e.style.height = _ + ae() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function ce() {
    return window.scrollY - e.offsetTop;
  }
  function ve(E) {
    for (const ue of [c, i])
      for (let se = ue.length - 1; se >= 0; se--)
        if (ue[se].classList.contains("stacked") === E) return ue.splice(se, 1)[0];
    const q = document.createElement("div");
    q.className = E ? "tile stacked" : "tile", q.tabIndex = -1;
    const W = document.createElement("div");
    W.className = "tile-photo";
    const te = document.createElement("img");
    return te.decoding = "async", te.draggable = !1, te.addEventListener("load", () => q.classList.add("loaded")), te.addEventListener("error", () => q.classList.add("missing")), W.appendChild(te), q.appendChild(W), Hn.set(q, { img: te, photo: W, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function $(E, q, W = !1) {
    const te = Hn.get(q);
    for (const ue of [te.img, ...te.cards.map((se) => se.firstChild)])
      ue.complete || ue.removeAttribute("src");
    if (te.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), te.photo.style.backgroundImage = "", l.delete(E), te.kept = W && !q.contains(document.activeElement), te.kept) {
      c.push(q);
      return;
    }
    q.remove(), i.push(q);
  }
  function xe(E) {
    const q = Hn.get(E);
    if (!q.asked) return;
    q.cards.slice(0, q.frames.length).every((te) => te.firstChild.complete) && E.classList.add("dealt");
  }
  function Te(E, q) {
    const W = Hn.get(E);
    for (; W.cards.length < q; ) {
      const te = document.createElement("div");
      te.className = "print", te.hidden = !0;
      const ue = document.createElement("img");
      ue.decoding = "async", ue.draggable = !1, ue.fetchPriority = "low", ue.addEventListener("load", () => {
        te.classList.add("in"), xe(E);
      }), ue.addEventListener("error", () => xe(E)), te.appendChild(ue), E.insertBefore(te, E.firstChild), te.style.setProperty("--deep", String(W.cards.length + 1)), W.cards.push(te);
    }
    W.tally || (W.tally = document.createElement("span"), W.tally.className = "tally-chip", W.tally.textContent = "0", W.photo.appendChild(W.tally));
  }
  function le(E, q, W, te, ue) {
    const se = Hn.get(E);
    W.length && Te(E, W.length), E.classList.remove("dealt"), se.frames = W, se.w = te, se.h = ue;
    for (const He of se.cards)
      He.hidden || (He.hidden = !0, He.className = "print");
    se.tally && (se.tally.firstChild.data = String(q.n));
  }
  function ge(E, q) {
    const W = ji(v, E.frames.length, E.w, E.h);
    E.frames.forEach((te, ue) => {
      const se = E.cards[ue];
      se.dataset.id = String(te.id), se.className = q ? "print" : "print prompt", se.style.setProperty("--rest", Q(W[ue].rest)), se.style.setProperty("--open", Q(W[ue].open)), se.hidden = !1, se.firstChild.src = "/t/" + te.s + ".webp";
    });
  }
  const Q = ({ y: E, s: q }) => `translateY(${E.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let me = 0;
  function de(E = ce()) {
    if (clearTimeout(me), me = 0, v === "plain" || !F) return;
    const q = window.innerHeight, W = E - q / 2, te = Kn(s, W, W + q * 2);
    if (te)
      for (let ue = s[te[0]].from; ue < s[te[1]].to; ue++) {
        const se = Hn.get(l.get(ue));
        if (!se || se.asked || (se.asked = !0, !se.frames.length)) continue;
        const He = l.get(ue).classList.contains("backed");
        ge(se, Ce === 0 && !se.kept && !He && $e.has(ue));
      }
  }
  let Ee = 0, Re = 0, Ce = 0;
  function Se(E) {
    Ce < xl ? de(E) : (clearTimeout(me), me = setTimeout(() => {
      Ce = 0, de();
    }, Ts));
  }
  function ie(E, q, W, te, ue, se) {
    let He = l.get(E);
    const pt = a[E];
    if (!He) {
      const Yt = Xs(v, pt);
      He = ve(Yt.length > 0), He.dataset.index = String(E);
      const qt = Hn.get(He).img;
      le(He, pt, Yt, te, ue), qt.fetchPriority = se ? "high" : "low", He.classList.remove("loaded", "missing"), qt.src = "/t/" + pt.s + ".webp";
      const Sn = d?.has(pt.s) ?? !1;
      He.classList.toggle("backed", Sn), Sn || u.push(E), r.fill && r.fill(He, pt), He.isConnected || e.appendChild(He), l.set(E, He);
    }
    He.style.width = te + "px", He.style.height = ue + "px", He.style.transform = "translate(" + q + "px," + W + "px)";
  }
  function pe(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function H(E, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (Hn.get(E).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function _e() {
    K = 0;
    const E = performance.now() + zp, q = [];
    for (const te of u) {
      const ue = l.get(te);
      ue && !ue.classList.contains("loaded") && q.push(te);
    }
    q.sort((te, ue) => Number($e.has(ue)) - Number($e.has(te)));
    let W = 0;
    for (; W < q.length && performance.now() < E; ) {
      const te = q[W++];
      H(l.get(te), a[te]);
    }
    u.length = 0;
    for (const te of q.slice(W)) u.push(te);
    u.length && (K = requestAnimationFrame(_e));
  }
  const Me = /* @__PURE__ */ new Map(), We = [];
  let qe = "";
  function Le(E, q) {
    const W = o.length ? Kn(o, E - q, E + q * 2) : null, te = W ? W.join() : "";
    if (te !== qe) {
      qe = te;
      for (const [ue, se] of Me)
        W && ue >= W[0] && ue <= W[1] || (Me.delete(ue), se.remove(), We.push(se));
      for (let ue = W?.[0] ?? 0; W && ue <= W[1]; ue++) {
        if (Me.has(ue)) continue;
        const se = o[ue], He = We.pop() ?? r.makeHead();
        He.dataset.head = String(ue), He.style.width = se.w + "px", He.style.height = se.height + "px", He.style.transform = "translate(" + se.x + "px," + se.top + "px)", r.fillHead(He, se, Ge(se.at)), e.appendChild(He), Me.set(ue, He);
      }
    }
  }
  function Ne() {
    for (const E of Me.values())
      E.remove(), We.push(E);
    Me.clear(), o.length = 0, qe = "";
  }
  function Ge(E) {
    const q = In(a, E, g);
    let W = E + 1;
    for (; W < a.length && In(a, W, g) === q; ) W++;
    return a.slice(E, W);
  }
  let Qe = 0;
  const $e = /* @__PURE__ */ new Set();
  let Xe = 0, ft = 0;
  function Lt(E, q, W) {
    cancelAnimationFrame(Xe), Xe = 0;
    const te = W || !d ? 1 / 0 : performance.now() + Dp, ue = s[E[0]].from, se = s[E[1]].to, He = [];
    for (const ht of l.keys()) (ht < ue || ht >= se) && He.push(ht);
    const pt = [];
    for (let ht = E[0]; ht <= E[1]; ht++) pt.push(ht);
    const Yt = window.innerHeight, qt = (ht) => ht.top < q + Yt && ht.top + ht.height > q, Sn = (ht) => qt(ht) ? 0 : ht.top < q === Y ? 1 : 2;
    pt.sort((ht, Vt) => Sn(s[ht]) - Sn(s[Vt]) || (Y ? Vt - ht : ht - Vt)), $e.clear();
    for (const ht of pt) {
      if (!qt(s[ht])) break;
      for (let Vt = s[ht].from; Vt < s[ht].to; Vt++) $e.add(Vt);
    }
    let un = !1, En = 0;
    const _r = !ot(q, Yt);
    for (const ht of pt) {
      const Vt = s[ht];
      if (!(l.has(Vt.from) && l.has(Vt.to - 1))) {
        if (!(_r && qt(Vt)) && te < 1 / 0 && (un = En++ >= Ip || performance.now() > te))
          break;
        for (let Yr = Vt.from; Yr < Vt.to && He.length; Yr++) {
          const Ca = He.pop();
          $(Ca, l.get(Ca), !0);
        }
        wt(Vt, qt(Vt));
      }
    }
    for (const ht of c) ht.remove();
    for (i.push(...c.splice(0)); He.length && !(un ||= performance.now() > te); ) {
      const ht = He.pop();
      $(ht, l.get(ht));
    }
    un && (Xe = requestAnimationFrame(() => it())), u.length && !K && (K = requestAnimationFrame(_e));
  }
  function wt(E, q) {
    for (const W of ia(E, a, A, v))
      ie(W.index, W.x, E.top + W.dy, W.w, E.height - W.dy, q);
  }
  function it(E = !1) {
    if (!F) return;
    const q = window.innerHeight, W = window.scrollY, te = W - e.offsetTop, ue = performance.now();
    if (W !== Ee) {
      Y = W > 0 && W < Ee;
      const qt = Math.max(1, ue - Re);
      Ce += (Math.abs(W - Ee) / qt - Ce) * (1 - Math.exp(-qt / qp)), Ee = P = W, Re = ue;
    } else ue - Re >= Ts && (Ce = 0);
    d?.paint({
      rows: s,
      items: a,
      width: A,
      look: v,
      top: te,
      upward: Y,
      vh: q,
      whole: _,
      between: (qt, Sn) => Kn(s, qt, Sn)
    }), Le(te, q);
    const se = ot(te, q), He = se ? _l : Y ? Es : wl, pt = se ? _l : Y ? wl : Es, Yt = Kn(s, te - q * He, te + q * (1 + pt));
    if (Yt) {
      if (W !== Qe && (Qe = W, fe = Y ? Math.max(0, s[Yt[0]].from - Op) : s[Yt[0]].from), clearTimeout(ft), !E && Ce >= xl && se) {
        clearTimeout(me), ft = setTimeout(it, Ts);
        return;
      }
      Lt(Yt, te, E), Se(te);
    }
  }
  function ot(E, q) {
    const W = d && Kn(s, E, E + q);
    if (!W) return !1;
    const te = s[W[0]].from, ue = s[W[1]].to;
    let se = 0;
    for (let He = te; He < ue; He++) d.has(a[He].s) || se++;
    return se <= (ue - te) * 0.1;
  }
  function vt(E = ce()) {
    return A <= 0 || !F ? !1 : _ - (E + window.innerHeight) < ml;
  }
  function lt() {
    return r.readAhead && F && A > 0 && !M && a.length < Np;
  }
  function tt() {
    lt() ? j(!0) : d ? d.load() : st();
  }
  function st() {
    for (let E = 0; E < bl; E++) Ye();
  }
  let N = Promise.resolve();
  function j(E = !1) {
    return T || M || (T = !0, N = Fe(E)), N;
  }
  function be(E) {
    typeof E.stacks == "number" ? (m = E.stacks, k = typeof E.total == "number" ? E.total : null, x = E.stacked ?? null) : typeof E.total == "number" && (m = E.total);
  }
  async function Fe(E) {
    const q = L;
    let W = !1;
    D({ loading: !E, count: a.length, exhausted: M, total: m, tiles: k, stacked: x });
    try {
      do {
        const te = await r.fetchPage(y);
        if (q !== L) return;
        for (const ue of te.photos) a.push(ue);
        y = te.next, M = y === null, be(te), U(M), d?.spoil(), it(), d?.load(), D({ loading: !E, count: a.length, exhausted: M, total: m, tiles: k, stacked: x });
      } while (!M && vt());
    } catch (te) {
      W = !0, q === L && D({ error: String(te) });
    } finally {
      q === L && (T = !1, D({ loading: !1, count: a.length, exhausted: M, total: m, tiles: k, stacked: x }), W || tt());
    }
  }
  const B = /* @__PURE__ */ new Set();
  let ne = 0, fe = 0;
  function we(E) {
    for (let q = 0; q < a.length; q++) {
      fe >= a.length && (fe = 0);
      const W = E(a[fe]);
      if (W) return W;
      fe++;
    }
    return null;
  }
  const G = () => we(({ s: E }) => B.has(E) || d?.has(E) ? null : E);
  function ye(E) {
    const q = /* @__PURE__ */ new Set(), W = ({ s: se }) => !q.has(se) && !d.asked(se), te = (se) => W(se) ? se.s : null, ue = (se) => Xs(v, se).find(W)?.s;
    for (const se of [te, ue])
      for (let He; q.size < E && (He = we(se)); ) q.add(He);
    return [...q];
  }
  async function Ye() {
    if (!r.readAhead || ne >= bl) return;
    ne++;
    let E = 0;
    for (let q; F && !T && E < 3 && (q = G()) !== null; ) {
      B.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, B.delete(q), await new Promise((W) => setTimeout(W, 1e3));
      }
    }
    ne--;
  }
  let je = 0;
  function Ae() {
    F && (P = window.scrollY, !je && (je = requestAnimationFrame(() => {
      je = 0;
      const E = ce();
      it(), Ie && zt(), vt(E) && j();
    })));
  }
  function Pe(E) {
    const q = Kn(s, ce(), ce() + window.innerHeight), W = [];
    if (q)
      for (const se of s.slice(q[0], q[1] + 1))
        for (let He = se.from; He < se.to; He++)
          W.push({ id: a[He].id, at: He, offset: se.top - ce() });
    for (const [se, He] of Array.from(l)) $(se, He);
    s.length = 0, Ne(), u.length = 0, h = 0, _ = 0, d?.spoil();
    let te = W[0];
    if (E) {
      E();
      const se = new Map(a.flatMap((pt, Yt) => (pt.m ?? [pt]).map((qt) => [qt.id, Yt]))), He = W.filter((pt) => se.has(pt.id)).map((pt) => ({ ...pt, at: se.get(pt.id), by: Math.abs(se.get(pt.id) - pt.at) }));
      te = He.reduce((pt, Yt) => Yt.by < pt.by ? Yt : pt, He[0]);
    }
    U(M);
    const ue = te && s.find((se) => se.to > te.at);
    ue && window.scrollY > 0 && window.scrollTo(0, ue.top + e.offsetTop - te.offset), it(!0), r.laid?.(), vt() && j();
  }
  async function Ue() {
    const E = ++L;
    T = !0, D({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const se = Kn(s, ce(), ce() + window.innerHeight * (1 + Es));
      return se ? s[se[1]].to : 0;
    }, W = [];
    let te = null, ue = !1;
    try {
      do {
        const se = await r.fetchPage(te);
        if (E !== L) return;
        W.push(...se.photos), te = se.next, be(se);
      } while (te !== null && W.length < q());
      T = !1, y = te, M = te === null, Pe(() => {
        a.length = 0;
        for (const se of W) a.push(se);
      });
    } catch (se) {
      ue = !0, E === L && D({ error: String(se) });
    } finally {
      E === L && (ue && (T = !1), D({ loading: !1, count: a.length, exhausted: M, total: m, tiles: k, stacked: x }), ue || tt());
    }
  }
  function Ze() {
    if (!F) return;
    const E = e.clientWidth;
    E === A || E <= 0 || (A = E, Pe());
  }
  let et = !1, Ie = null, De = 0, Be = null, mt = !1;
  function Et(E, q) {
    const W = e.getBoundingClientRect();
    return { x: E - W.left, y: q - W.top };
  }
  function kt(E) {
    Be || (Be = document.createElement("div"), Be.className = "marquee", e.appendChild(Be)), Be.hidden = !1, Be.style.width = E.right - E.left + "px", Be.style.height = E.bottom - E.top + "px", Be.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function zt() {
    if (!Ie) return;
    const { x: E, y: q } = Et(Ie.cx, Ie.cy);
    if (!Ie.live) {
      if (Math.abs(E - Ie.ax) < yl && Math.abs(q - Ie.ay) < yl) return;
      Ie.live = !0, r.sweepStart(Ie.index === null ? null : a[Ie.index], Ie.index);
    }
    const W = {
      left: Math.min(Ie.ax, E),
      right: Math.max(Ie.ax, E),
      top: Math.min(Ie.ay, q),
      bottom: Math.max(Ie.ay, q)
    };
    kt(W), r.sweepMove(ys(s, a, A, W, v).map((te) => a[te]));
  }
  function Xt(E) {
    if (mt = !1, !et || E.button !== 0 || E.shiftKey) return;
    const { x: q, y: W } = Et(E.clientX, E.clientY), ue = ys(s, a, A, { left: q, top: W, right: q, bottom: W }, v);
    Ie = {
      ax: q,
      ay: W,
      cx: E.clientX,
      cy: E.clientY,
      index: ue.length ? ue[0] : null,
      live: !1
    }, window.addEventListener("pointermove", tn), window.addEventListener("pointerup", yt), window.addEventListener("pointercancel", yt);
  }
  function tn(E) {
    Ie && (Ie.cx = E.clientX, Ie.cy = E.clientY, !De && (De = requestAnimationFrame(() => {
      De = 0, zt();
    })));
  }
  function yt(E) {
    if (!Ie) return;
    window.removeEventListener("pointermove", tn), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), cancelAnimationFrame(De), De = 0, Ie.cx = E.clientX, Ie.cy = E.clientY, zt();
    const q = Ie.live;
    Ie = null, Be && (Be.hidden = !0), q && (mt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Xt);
  function Kt(E) {
    const q = E.target.closest(".tile");
    if (q || !d) return q;
    const { x: W, y: te } = Et(E.clientX, E.clientY), [ue] = ys(s, a, A, { left: W, top: te, right: W, bottom: te }, v);
    return ue === void 0 ? null : (it(!0), l.get(ue) ?? null);
  }
  function St(E) {
    if (mt) {
      mt = !1;
      return;
    }
    const q = E.target.closest(".day");
    if (q) {
      r.head(o[Number(q.dataset.head)], E);
      return;
    }
    const W = Kt(E);
    if (!W || !e.contains(W)) return;
    const te = Number(W.dataset.index), ue = a[te];
    ue && r.activate && r.activate(ue, E, W, te);
  }
  e.addEventListener("click", St);
  function Tt(E) {
    const q = Hn.get(E.target.closest(".tile"));
    for (const W of q?.cards ?? []) W.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Tt);
  function ee(E) {
    const q = r.menu && Kt(E);
    if (!q) return;
    const W = Number(q.dataset.index);
    a[W] && r.menu(a[W], E, q, W);
  }
  e.addEventListener("contextmenu", ee), window.addEventListener("scroll", Ae, { passive: !0 });
  let Oe = 0;
  const Ke = new ResizeObserver(() => {
    clearTimeout(Oe), Oe = setTimeout(Ze, 100);
  });
  Ke.observe(e);
  const dt = new IntersectionObserver(
    (E) => {
      F && E.some((q) => q.isIntersecting) && j();
    },
    { rootMargin: "0px 0px " + ml + "px 0px" }
  );
  dt.observe(t);
  let Ft = 3, nn = 0;
  function kn() {
    !r.readAhead || Ft-- <= 0 || (d = Lp(e, {
      next: (E) => F ? ye(E) : [],
      colour: pe,
      arrived: () => {
        d.freshen() && it();
      },
      idle: st,
      lost: () => {
        d = null, Pe(), tt(), nn = setTimeout(() => {
          kn(), tt();
        }, jp);
      }
    }));
  }
  return A = e.clientWidth, j(), kn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(E = null) {
      L++, g = E, T = !1;
      for (const [q, W] of Array.from(l)) $(q, W);
      a.length = 0, s.length = 0, Ne(), u.length = 0, h = 0, _ = 0, y = null, m = null, k = null, x = null, M = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), it(), j();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const q = typeof E == "number" ? E : null;
      q !== m && (m = q, oe(), D({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [E, q] of Me) r.fillHead(q, o[E], Ge(o[E].at));
      if (r.fill)
        for (const [E, q] of l) r.fill(q, a[E]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(E, q = g) {
      E === v && q === g || (v = E, g = q, A = e.clientWidth, Pe(), tt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== F && (F = E, clearTimeout(me), E && (window.scrollTo(0, P), Ze(), it(!0), C ? this.refresh() : vt() ? j() : tt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return C = !F, C ? Promise.resolve() : (N = Ue(), N);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const q = (te) => te.id === E || te.m?.some((ue) => ue.id === E);
      let W = 0;
      for (; ; ) {
        for (; W < a.length; W++) if (q(a[W])) return W;
        if (M) return -1;
        const te = a.length;
        if (await j(), a.length === te) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const q = l.get(E);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), Bp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= h && !M; ) {
        const ue = h;
        if (await j(), h === ue) break;
      }
      const q = s.find((ue) => ue.to > E);
      if (!q) return null;
      const W = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + q.top - W)), it(!0);
      const te = l.get(E);
      return te ? { item: a[E], tile: te } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      l.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      et = E;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(E) {
      const q = L, W = In(a, E, g);
      let te = E;
      for (; te > 0 && In(a, te - 1, g) === W; ) te--;
      for (; ; ) {
        const ue = Ge(te), se = a.length;
        if (M || te + ue.length < se - go) return { from: te, day: W, items: ue };
        if (await j(), q !== L || a.length === se) return { from: E, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, q) {
      return a.slice(Math.min(E, q), Math.max(E, q) + 1);
    },
    destroy() {
      L++, F = !1, e.removeEventListener("click", St), e.removeEventListener("pointerover", Tt), e.removeEventListener("contextmenu", ee), clearTimeout(me), e.removeEventListener("pointerdown", Xt), window.removeEventListener("pointermove", tn), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), window.removeEventListener("scroll", Ae), Ke.disconnect(), dt.disconnect(), clearTimeout(Oe), clearTimeout(ft), clearTimeout(nn), cancelAnimationFrame(Xe), cancelAnimationFrame(K), d?.destroy(), cancelAnimationFrame(De), Be?.remove();
    }
  };
}
const Ka = 18, Up = 8, qi = (e, t, r) => Math.min(1, e / t) * r;
function Wp(e, t, r) {
  if (r <= 0) return [];
  const a = [];
  let s = -1 / 0, o = -1 / 0, l = "";
  for (const { day: i, top: c } of e) {
    if (!i) continue;
    const u = qi(c, t, r), d = i.slice(0, 4);
    if (d !== l && u - s >= Ka) {
      for (; a.length && a.at(-1).year === null && u - a.at(-1).y < Ka / 2; ) a.pop();
      a.push({ day: i, top: c, y: u, year: d }), s = o = u, l = d;
    } else u - o >= Up && u - s >= Ka / 2 + 2 && (a.push({ day: i, top: c, y: u, year: null }), o = u);
  }
  return a;
}
function kl(e, t, r, a, s) {
  const o = t.find((i) => i.year !== null && Math.abs(i.y - s) <= Ka / 2);
  if (o) return { day: o.day, top: o.top };
  let l = e[0] ?? null;
  for (const i of e) {
    if (qi(i.top, r, a) > s) break;
    l = i;
  }
  return l;
}
var Gp = /* @__PURE__ */ R("<span> </span>"), Xp = /* @__PURE__ */ R('<div class="glass month svelte-x2htv8"> </div>'), Vp = /* @__PURE__ */ R('<div aria-hidden="true"><div class="face svelte-x2htv8"><!> <i class="svelte-x2htv8"></i></div> <!></div>');
function Jp(e, t) {
  bt(t, !0);
  let r = re(t, "hidden", 3, !1), a = re(t, "using", 15, !1);
  const s = 900, o = 4;
  let l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(
    0
    // the track, in px
  ), c = /* @__PURE__ */ X(
    1
    // how far the page scrolls
  ), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(
    0
    // the pointer, down the track
  ), h = null;
  const v = /* @__PURE__ */ z(() => Wp(t.months, n(c), n(i))), g = /* @__PURE__ */ z(() => a() ? kl(t.months, n(v), n(c), n(i), n(d)) : null);
  At(() => {
    t.months, r() || _();
  });
  function _() {
    b(i, n(l)?.clientHeight ?? 0, !0), b(c, Math.max(1, document.documentElement.scrollHeight - window.innerHeight), !0);
  }
  gn(() => {
    let P = 0;
    const Y = () => {
      clearTimeout(P), !n(u) && window.scrollY > 0 && b(u, !0);
    }, C = () => {
      clearTimeout(P), P = setTimeout(() => b(u, !1), s);
    };
    return window.addEventListener("scroll", Y, { passive: !0 }), window.addEventListener("scrollend", C), () => {
      clearTimeout(P), window.removeEventListener("scroll", Y), window.removeEventListener("scrollend", C);
    };
  });
  function y(P) {
    b(d, Math.max(0, Math.min(n(i), P.clientY - n(l).getBoundingClientRect().top)), !0);
  }
  function m(P) {
    if (P.button !== 0) return;
    P.preventDefault(), _(), y(P), a(!0), n(l).setPointerCapture(P.pointerId), h = { from: n(d), live: !1 };
    const Y = kl(t.months, n(v), n(c), n(i), n(d));
    Y && window.scrollTo(0, Y.top);
  }
  function k(P) {
    y(P), a(!0), !(!h || !h.live && Math.abs(n(d) - h.from) < o) && (h.live = !0, window.scrollTo(0, n(d) / n(i) * n(c)));
  }
  function x(P) {
    h = null, P.pointerType !== "mouse" && a(!1);
  }
  function M() {
    h || a(!1);
  }
  var T = Vp();
  Pt("resize", Zt, _);
  let A;
  var L = f(T), K = f(L);
  ut(K, 17, () => n(v), (P) => P.day, (P, Y) => {
    var C = Gp();
    let U, ae;
    var oe = f(C);
    I(() => {
      U = ze(C, 1, "svelte-x2htv8", null, U, { year: n(Y).year }), ae = Rt(C, "", ae, { top: `${n(Y).y ?? ""}px` }), O(oe, n(Y).year ?? "");
    }), w(P, C);
  });
  var D = p(L, 2);
  {
    var F = (P) => {
      var Y = Xp();
      let C;
      var U = f(Y);
      Bt(Y, (ae) => Ht?.(ae)), I(
        (ae) => {
          C = Rt(Y, "", C, { top: `${n(d) ?? ""}px` }), O(U, ae);
        },
        [() => io(n(g).day)]
      ), w(P, Y);
    };
    V(D, (P) => {
      n(g) && P(F);
    });
  }
  cn(T, (P) => b(l, P), () => n(l)), I(() => {
    A = ze(T, 1, "scale svelte-x2htv8", null, A, {
      shown: n(u) || a(),
      using: a(),
      empty: n(v).length < 2
    }), he(T, "hidden", r());
  }), Z("pointerdown", T, m), Z("pointermove", T, k), Z("pointerup", T, x), Pt("pointercancel", T, x), Pt("pointerleave", T, M), w(e, T), _t();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
var Zp = /* @__PURE__ */ R('<!> <!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Sl(e, t) {
  bt(t, !0);
  let r = re(t, "key", 3, ""), a = re(t, "total", 3, null), s = re(t, "triage", 3, !1), o = re(t, "look", 3, "plain"), l = re(t, "active", 3, !0), i = re(t, "dated", 3, null), c = re(t, "byDay", 3, !0), u = re(t, "excludedDirs", 19, () => []), d = re(t, "selecting", 3, !1), h = re(t, "selectedKeys", 19, () => []), v = re(t, "onActivate", 3, () => {
  }), g = re(t, "onMenu", 3, null), _ = re(t, "onDay", 3, () => {
  }), y = re(t, "onOverride", 3, async () => null), m = re(t, "onExcludeFolder", 3, () => {
  }), k = re(t, "onState", 3, () => {
  }), x = re(t, "onSweepStart", 3, () => {
  }), M = re(t, "onSweepMove", 3, () => {
  }), T = re(t, "onSweepEnd", 3, () => {
  }), A = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(null), K = /* @__PURE__ */ X(null), D = null, F = "";
  const P = /* @__PURE__ */ z(() => new Set(h())), Y = { null: "exclude", exclude: "include", include: "clear" };
  function C(B) {
    const ne = B.toLowerCase().startsWith(la.toLowerCase()) ? B.slice(la.length + 1) : B;
    return ne.length > 64 ? "…" + ne.slice(-64) : ne;
  }
  function U(B) {
    const ne = document.createElement("div");
    ne.className = "tile-path", B.appendChild(ne);
    const fe = document.createElement("button");
    fe.className = "chip", fe.type = "button", B.appendChild(fe);
    const we = document.createElement("button");
    we.className = "dirchip", we.type = "button", we.textContent = "Exclude folder", B.appendChild(we);
  }
  function ae(B, ne) {
    const fe = B.querySelector(".tile-path");
    fe && (fe.textContent = ne.p ? C(ne.p) : "");
    const we = B.querySelector(".dirchip");
    if (we) {
      const ye = Pi(ne.p ?? ""), Ye = ye !== "" && fo(u(), ye);
      we.hidden = ye === "", we.disabled = Ye, we.dataset.state = Ye ? "exclude" : "none", we.title = Ye ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const G = B.querySelector(".chip");
    G && (G.dataset.state = ne.o || "none", G.textContent = ne.o === "exclude" ? "Excluded" : ne.o === "include" ? "Kept" : "Exclude this file", G.title = ne.o === "exclude" ? "You excluded this file. Click to keep it" : ne.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ z(() => c() ? i() : null), ce = fp();
  let ve = !0, $ = !1;
  function xe() {
    return ve && n(A).clientWidth > 0 && (ce.update(D.itemsBetween(0, 1 / 0), n(A).clientWidth, o(), $, n(oe)), ve = !1), ce;
  }
  const Te = (B) => l() ? xe().dayAt(B) : void 0;
  let le = /* @__PURE__ */ X(
    []
    // for the scale; none until the whole view has been read
  ), ge = /* @__PURE__ */ X(
    !1
    // the pointer is on it
  );
  function Q() {
    ve = !0, n(oe) && requestIdleCallback(() => {
      n(A) && n(oe) && b(le, xe() && $ ? ce.months() : []);
    });
  }
  let me = null;
  function de(B) {
    const ne = B.target.closest(".tile");
    if (!ne || B.ctrlKey || B.altKey || B.metaKey) return;
    const fe = Number(ne.dataset.index);
    if (B.key === "Tab" && B.shiftKey) {
      n(K).tabIndex = -1, setTimeout(() => n(K).tabIndex = 0);
      return;
    }
    if (B.key === "Enter" || B.key === " " && d()) {
      B.preventDefault(), B.repeat || v()(D.at(fe).item, ne, fe, B.shiftKey);
      return;
    }
    const we = xe().step(fe, B.key, window.innerHeight - n(A).offsetTop, me);
    we && (B.preventDefault(), me = we.goal, we.at !== fe && Ee(we.at));
  }
  async function Ee(B) {
    Re(B), D.at(B).tile || await D.walkTo(B), D.focus(B);
  }
  function Re(B) {
    const { top: ne, height: fe, lead: we } = ce.rowOf(B), G = ne - we, ye = fe + we, Ye = d() ? 78 : 14, je = G + ye + n(A).offsetTop + Ye - window.innerHeight;
    window.scrollY > G ? window.scrollTo(0, G) : window.scrollY < je && window.scrollTo(0, je);
  }
  function Ce() {
    const B = xe().firstBelow(window.scrollY);
    B >= 0 && Ee(B);
  }
  function Se(B) {
    const ne = B.target.closest(".tile"), fe = ne && D.at(Number(ne.dataset.index)).item;
    if (!fe) return;
    const we = fe.d ? Fr(fe.d) : "No date";
    ne.setAttribute("role", "button"), ne.setAttribute("aria-label", fe.n > 1 ? `${we}, stack of ${fe.n}` : we);
  }
  function ie() {
    n(K).tabIndex = 0, n(K).addEventListener("focus", Ce), n(A).addEventListener("keydown", de), n(A).addEventListener("pointerdown", () => me = null), n(A).addEventListener("focusin", Se);
  }
  function pe(B) {
    const ne = document.createElement("span");
    ne.className = "tick", B.appendChild(ne);
  }
  function H(B, ne) {
    B.dataset.selected = n(P).has(ns(ne)) ? "on" : "off";
  }
  function _e() {
    const B = document.createElement("div");
    B.className = "day";
    const ne = document.createElement("div");
    ne.className = "day-month", ne.setAttribute("role", "heading"), ne.setAttribute("aria-level", "2");
    const fe = document.createElement("div");
    fe.className = "day-line";
    const we = document.createElement("div");
    we.setAttribute("role", "heading"), we.setAttribute("aria-level", "3");
    const G = document.createElement("button");
    G.type = "button", G.className = "day-name", G.tabIndex = -1;
    const ye = document.createElement("span");
    ye.className = "day-week";
    const Ye = document.createElement("button");
    return Ye.type = "button", Ye.className = "day-all", Ye.tabIndex = -1, we.append(G), fe.append(we, Ye, ye), B.append(ne, fe), B;
  }
  function Me(B, { day: ne, month: fe, short: we, brief: G }, ye) {
    const [Ye, je] = B.children, [Ae, Pe, Ue] = je.children, Ze = Ae.firstChild;
    Ye.hidden = !fe, Ye.textContent = fe && ne ? io(ne, G) : "";
    const et = Wo(ne);
    Ze.textContent = Wo(ne, we).name, Ze.title = d() || !ne ? "" : `See only ${et.name}`, Ue.textContent = et.weekday;
    const Ie = d() ? ye.filter((Be) => n(P).has(ns(Be))).length : 0, De = Ie ? Ie === ye.length ? "all" : "some" : "none";
    Pe.dataset.state = De, Pe.title = De === "all" ? "Deselect the whole day" : "Select the whole day", Pe.setAttribute("aria-label", `Select the whole day, ${et.name}`), Pe.setAttribute("aria-pressed", De === "some" ? "mixed" : String(De === "all"));
  }
  gn(() => (D = Yp(n(A), n(L), {
    fetchPage: (B) => t.fetchPage(B),
    thumbHash: Si,
    average: Zd,
    readAhead: !s(),
    extend: s() ? U : pe,
    fill: s() ? ae : H,
    look: on(() => o()),
    order: on(() => n(oe)),
    makeHead: _e,
    fillHead: Me,
    head: ({ day: B, at: ne }, fe) => {
      const we = fe.target.closest(".day-all") !== null;
      (we || fe.target.closest(".day-name")) && _()(B, ne, we);
    },
    laid: Q,
    menu: g() ? (B, ne, fe, we) => {
      ne.preventDefault(), g()(B, fe, we, ne.clientX, ne.clientY);
    } : null,
    onState: (B) => {
      $ = B.exhausted ?? $, Q(), k()(B);
    },
    sweepStart: (B, ne) => x()(B, ne),
    sweepMove: (B) => M()(B),
    sweepEnd: () => T()(),
    activate: async (B, ne, fe, we) => {
      if (ne.target.closest(".dirchip")) {
        m()(B);
        return;
      }
      if (!ne.target.closest(".chip")) {
        v()(B, fe, we, ne.shiftKey);
        return;
      }
      const G = Y[B.o ?? "null"];
      B.o = await y()(B, G), ae(fe, B);
    }
  }), F = r(), D.setSweeping(d()), D.setActive(l()), s() || ie(), () => D?.destroy())), At(() => {
    D?.setSweeping(d());
  }), At(() => {
    const B = r(), ne = a(), fe = l(), we = o(), G = n(oe);
    D && (D.setActive(fe), fe && (ve = !0, B !== F ? (F = B, b(le, []), D.setLook(we), D.reset(G)) : D.setLook(we, G), ne !== null && D.setTotal(ne)));
  });
  function We(B) {
    return D?.walkTo(B);
  }
  function qe() {
    return D?.refresh();
  }
  function Le(B) {
    return D?.at(B);
  }
  function Ne(B) {
    D?.focus(B);
  }
  async function Ge(B) {
    return await D?.indexOf(B) ?? -1;
  }
  function Qe(B) {
    D?.flash(B);
  }
  function $e(B, ne) {
    return D?.itemsBetween(B, ne) ?? [];
  }
  async function Xe(B) {
    return await D?.dayAround(B) ?? { from: B, day: null, items: [] };
  }
  let ft = "";
  At(() => {
    const B = u().join(`
`);
    !D || B === ft || (ft = B, D.refill());
  });
  let Lt = null, wt = !1;
  At(() => {
    const B = h(), ne = d();
    !D || B === Lt && ne === wt || (Lt = B, wt = ne, D.refill());
  });
  var it = {
    walkTo: We,
    refresh: qe,
    tileAt: Le,
    focusTile: Ne,
    indexOf: Ge,
    flash: Qe,
    itemsBetween: $e,
    dayAround: Xe
  }, ot = Zp();
  Pt("resize", Zt, () => ve = !0);
  var vt = Ve(ot);
  {
    var lt = (B) => {
      pp(B, {
        dayAt: Te,
        get quiet() {
          return n(ge);
        }
      });
    };
    V(vt, (B) => {
      i() && B(lt);
    });
  }
  var tt = p(vt, 2);
  {
    var st = (B) => {
      {
        let ne = /* @__PURE__ */ z(() => !l());
        Jp(B, {
          get months() {
            return n(le);
          },
          get hidden() {
            return n(ne);
          },
          get using() {
            return n(ge);
          },
          set using(fe) {
            b(ge, fe, !0);
          }
        });
      }
    };
    V(tt, (B) => {
      n(oe) && B(st);
    });
  }
  var N = p(tt, 2);
  cn(N, (B) => b(K, B), () => n(K));
  var j = p(N, 2);
  let be;
  var Fe = f(j);
  return cn(Fe, (B) => b(L, B), () => n(L)), cn(j, (B) => b(A, B), () => n(A)), I(() => {
    he(N, "hidden", !l()), be = ze(j, 1, "canvas", null, be, { selecting: d(), framed: o() === "framed" }), he(j, "hidden", !l());
  }), w(e, ot), _t(it);
}
var Qp = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), $p = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), eg = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), tg = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), ng = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), rg = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), ag = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), sg = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), og = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function lg(e, t) {
  bt(t, !0);
  let r = re(t, "rows", 19, () => []), a = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ z(() => t.screen.rule !== !1);
  function c(_) {
    const y = t.screen.id === 0 && a().find((m) => m.predicate === _.key)?.term;
    return y ? es(y) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ z(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : Ci(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Xn(), v = Ve(h);
  {
    var g = (_) => {
      var y = og(), m = f(y), k = f(m), x = f(k);
      {
        var M = (F) => {
          var P = Qp();
          w(F, P);
        };
        V(x, (F) => {
          n(i) && F(M);
        });
      }
      var T = p(x), A = f(T), L = p(T, 3);
      {
        var K = (F) => {
          var P = $p(), Y = f(P);
          I(() => O(Y, t.screen.heading[1])), w(F, P);
        };
        V(L, (F) => {
          t.screen.heading[1] && F(K);
        });
      }
      var D = p(m);
      ut(D, 21, r, rr, (F, P, Y) => {
        const C = /* @__PURE__ */ z(() => n(u).get(n(P).key));
        var U = sg();
        let ae;
        var oe = f(U);
        {
          var ce = (ie) => {
            const pe = /* @__PURE__ */ z(() => l().has(n(P).key));
            var H = tg(), _e = f(H);
            let Me;
            var We = f(_e);
            {
              var qe = (Le) => {
                var Ne = eg();
                w(Le, Ne);
              };
              V(We, (Le) => {
                n(pe) && Le(qe);
              });
            }
            I(
              (Le) => {
                Me = ze(_e, 1, "check svelte-1v3p82v", null, Me, { on: n(pe) }), he(_e, "aria-checked", n(pe)), he(_e, "aria-label", `Tick ${Le ?? ""}`);
              },
              [() => c(n(P))]
            ), Z("click", _e, (Le) => {
              Le.stopPropagation(), t.oncheck(n(P), Y, Le.shiftKey);
            }), w(ie, H);
          };
          V(oe, (ie) => {
            n(i) && ie(ce);
          });
        }
        var ve = p(oe), $ = f(ve), xe = f($);
        {
          var Te = (ie) => {
            var pe = ng(), H = f(pe);
            I(() => {
              he(pe, "aria-label", d[n(C)]), he(H, "d", n(C) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(ie, pe);
          };
          V(xe, (ie) => {
            n(C) && ie(Te);
          });
        }
        var le = p($, 2);
        {
          var ge = (ie) => {
            var pe = rg(), H = f(pe);
            I(
              (_e) => {
                he(pe, "aria-pressed", o() === n(P).key), O(H, _e);
              },
              [() => c(n(P))]
            ), w(ie, pe);
          }, Q = (ie) => {
            var pe = Qt();
            I((H) => O(pe, H), [() => c(n(P))]), w(ie, pe);
          };
          V(le, (ie) => {
            t.screen.sheet !== !1 ? ie(ge) : ie(Q, -1);
          });
        }
        var me = p(ve), de = f(me), Ee = p(me), Re = f(Ee), Ce = p(Ee);
        {
          var Se = (ie) => {
            var pe = ag(), H = f(pe);
            I(() => O(H, n(P).detail ?? "")), w(ie, pe);
          };
          V(Ce, (ie) => {
            t.screen.heading[1] && ie(Se);
          });
        }
        I(
          (ie, pe) => {
            ae = ze(U, 1, "svelte-1v3p82v", null, ae, {
              picked: o() === n(P).key,
              clickable: t.screen.sheet !== !1
            }), ze($, 1, `mark ${n(C) ?? "" ?? ""}`, "svelte-1v3p82v"), he($, "title", d[n(C)] ?? ""), O(de, ie), O(Re, pe);
          },
          [() => rt(n(P).paths), () => An(n(P).bytes)]
        ), Z("click", U, () => t.onpick(n(P))), w(F, U);
      }), I(() => O(A, t.screen.heading[0] ?? "")), w(_, y);
    };
    V(v, (_) => {
      r().length && _(g);
    });
  }
  w(e, h), _t();
}
Ct(["click"]);
var ig = /* @__PURE__ */ Rn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), cg = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), ug = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), dg = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function El(e, t) {
  bt(t, !0);
  let r = re(t, "error", 3, !1), a = re(t, "action", 3, null), s = re(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  gn(() => (c(), i));
  var u = dg();
  let d;
  var h = f(u);
  {
    var v = (M) => {
      var T = ig();
      w(M, T);
    };
    V(h, (M) => {
      r() && M(v);
    });
  }
  var g = p(h, 2), _ = f(g), y = p(g, 2);
  {
    var m = (M) => {
      var T = cg(), A = f(T);
      I(() => O(A, a().label)), Z("click", T, () => {
        a().run(), s()();
      }), w(M, T);
    };
    V(y, (M) => {
      a() && M(m);
    });
  }
  var k = p(y, 2);
  {
    var x = (M) => {
      var T = ug();
      Z("click", T, () => s()()), w(M, T);
    };
    V(k, (M) => {
      r() && M(x);
    });
  }
  Bt(u, (M) => Ht?.(M)), I(() => {
    d = ze(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), O(_, t.text);
  }), Pt("pointerenter", u, i), Pt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), Mr(1, u, () => $a, () => ({ duration: 180 })), Mr(2, u, () => $a, () => ({ duration: 120 })), w(e, u), _t();
}
Ct(["focusin", "focusout", "click"]);
var fg = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), vg = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), hg = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), pg = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), gg = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), mg = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), bg = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), _g = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), wg = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), yg = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), xg = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function kg(e, t) {
  bt(t, !0);
  let r = re(t, "version", 3, 0), a = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set()));
  async function d(k) {
    b(c, new Set(n(c)).add(k), !0);
    const x = await t.onload(k), M = new Map(n(l)), T = new Set(n(u));
    x ? (M.set(k, x), T.delete(k)) : T.add(k), b(l, M, !0), b(u, T, !0), b(c, new Set([...n(c)].filter((A) => A !== k)), !0);
  }
  function h(k) {
    if (n(i).has(k)) {
      b(i, new Set([...n(i)].filter((x) => x !== k)), !0);
      return;
    }
    b(i, new Set(n(i)).add(k), !0), n(l).has(k) || d(k);
  }
  let v = -1;
  At(() => {
    const k = r();
    if (k !== v) {
      v = k, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const x of n(i)) d(x);
    }
  });
  const g = /* @__PURE__ */ z(() => {
    const k = [], x = (L, K, D, F, P, Y) => {
      const C = n(l).get(L), U = n(i).has(L);
      if (k.push({
        key: L,
        name: K,
        depth: D,
        paths: F,
        bytes: P,
        deeper: Y,
        expanded: U,
        here: C?.here ?? null,
        truncated: !!C?.truncated,
        loading: n(c).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: fo(a(), L)
      }), !(!U || !C))
        for (const ae of C.children)
          x(ae.path, ae.name, D + 1, ae.paths, ae.bytes, ae.deeper);
    }, M = n(l).get(t.root), T = M ? M.children.reduce((L, K) => L + K.paths, 0) + M.here.paths : 0, A = M ? M.children.reduce((L, K) => L + K.bytes, 0) + M.here.bytes : 0;
    return x(t.root, t.root, 0, T, A, !0), k;
  }), _ = 8;
  var y = xg(), m = p(f(y), 2);
  ut(m, 17, () => n(g), (k) => k.key, (k, x) => {
    var M = yg(), T = Ve(M);
    let A;
    var L = f(T);
    let K;
    var D = p(L, 2);
    {
      var F = (Ee) => {
        var Re = vg(), Ce = f(Re);
        {
          var Se = (pe) => {
            var H = Qt("…");
            w(pe, H);
          }, ie = (pe) => {
            var H = fg(), _e = f(H);
            I(() => he(_e, "d", n(x).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(pe, H);
          };
          V(Ce, (pe) => {
            n(x).loading ? pe(Se) : pe(ie, -1);
          });
        }
        I(() => {
          he(Re, "aria-expanded", n(x).expanded), he(Re, "aria-label", `${n(x).expanded ? "Close" : "Open"} ${n(x).name ?? ""}`), he(Re, "title", n(x).expanded ? "Close" : "Open");
        }), Z("click", Re, () => h(n(x).key)), w(Ee, Re);
      }, P = (Ee) => {
        var Re = hg();
        w(Ee, Re);
      };
      V(D, (Ee) => {
        n(x).deeper ? Ee(F) : Ee(P, -1);
      });
    }
    var Y = p(D, 2);
    {
      var C = (Ee) => {
        var Re = pg(), Ce = f(Re);
        I(() => O(Ce, n(x).key)), w(Ee, Re);
      }, U = (Ee) => {
        var Re = gg(), Ce = f(Re);
        I(() => {
          he(Re, "title", `Show the kept files in ${n(x).key ?? ""}`), O(Ce, n(x).name);
        }), Z("click", Re, () => t.onpick(n(x))), w(Ee, Re);
      };
      V(Y, (Ee) => {
        n(x).depth === 0 ? Ee(C) : Ee(U, -1);
      });
    }
    var ae = p(Y, 2), oe = f(ae), ce = p(ae, 2), ve = f(ce), $ = p(ce, 2), xe = f($);
    {
      var Te = (Ee) => {
        var Re = mg();
        I(() => {
          Re.disabled = o() || n(x).excluded, he(Re, "aria-label", `Exclude ${n(x).name ?? ""}`), he(Re, "title", n(x).excluded ? "Already excluded" : `Exclude everything in ${n(x).key}, subfolders included. Saved at once.`);
        }), Z("click", Re, () => t.onexclude(n(x))), w(Ee, Re);
      };
      V(xe, (Ee) => {
        n(x).depth > 0 && Ee(Te);
      });
    }
    var le = p(T, 2);
    {
      var ge = (Ee) => {
        var Re = bg();
        let Ce;
        I((Se) => Ce = Rt(Re, "", Ce, Se), [
          () => ({
            "padding-left": `${Math.min(n(x).depth, _) * 11 + 24}px`
          })
        ]), w(Ee, Re);
      }, Q = (Ee) => {
        var Re = _g();
        let Ce;
        var Se = f(Re);
        I(
          (ie, pe, H) => {
            Ce = Rt(Re, "", Ce, ie), O(Se, `${pe ?? ""} files directly inside · ${H ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(x).depth, _) * 11 + 24}px`
            }),
            () => rt(n(x).here.paths),
            () => An(n(x).here.bytes)
          ]
        ), w(Ee, Re);
      };
      V(le, (Ee) => {
        n(x).expanded && n(x).failed ? Ee(ge) : n(x).expanded && n(x).here && n(x).here.paths > 0 && Ee(Q, 1);
      });
    }
    var me = p(le, 2);
    {
      var de = (Ee) => {
        var Re = wg();
        let Ce;
        I((Se) => Ce = Rt(Re, "", Ce, Se), [
          () => ({
            "padding-left": `${Math.min(n(x).depth, _) * 11 + 24}px`
          })
        ]), w(Ee, Re);
      };
      V(me, (Ee) => {
        n(x).truncated && Ee(de);
      });
    }
    I(
      (Ee, Re, Ce) => {
        A = ze(T, 1, "row svelte-pucy57", null, A, {
          picked: s() === n(x).key,
          gone: n(x).excluded
        }), K = Rt(L, "", K, Ee), O(oe, Re), O(ve, Ce);
      },
      [
        () => ({ width: `${Math.min(n(x).depth, _) * 11}px` }),
        () => rt(n(x).paths),
        () => An(n(x).bytes)
      ]
    ), w(k, M);
  }), w(e, y), _t();
}
Ct(["click"]);
var Sg = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), Eg = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Tg = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Mg = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Ag = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Rg = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), Pg = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Cg = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Lg(e, t) {
  bt(t, !0);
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
        ["headerSide", "Sides", 0, (C) => Math.floor(C / 2), 1],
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
  let i = /* @__PURE__ */ X(xt(hd())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(xt(Mi())), h = /* @__PURE__ */ X(xt(window.innerWidth));
  const v = (C) => n(d) === "light" ? C.light : C.dark, g = (C) => C in Cr ? Cr : vr, _ = (C) => `rgba(${C.r}, ${C.g}, ${C.b}, ${C.a})`, y = /* @__PURE__ */ z(() => JSON.stringify(n(i), null, 2));
  gn(() => {
    const C = localStorage.getItem(r);
    if (C)
      try {
        b(i, ps(JSON.parse(C)), !0);
        return;
      } catch {
      }
    co();
  });
  function m(C) {
    b(i, ps({ ...n(i), ...C }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function k(C) {
    b(i, ps(C), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function x(C) {
    m({ [C]: g(C)[C] });
  }
  function M() {
    b(d, Ai(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(y)), b(u, !0);
  }
  var A = Cg();
  let L;
  var K = f(A), D = p(f(K), 4), F = f(D), P = p(K, 2);
  {
    var Y = (C) => {
      var U = Pg();
      {
        const Me = (qe, Le = hn, Ne = hn, Ge = hn) => {
          var Qe = Sg();
          let $e;
          I(() => {
            $e = ze(Qe, 1, "undo svelte-1hh0fwb", null, $e, { idle: !Ne() }), he(Qe, "aria-label", `Reset ${Le() ?? ""}`);
          }), Z("click", Qe, function(...Xe) {
            Ge()?.apply(this, Xe);
          }), w(qe, Qe);
        };
        var ae = p(f(U), 2);
        ut(ae, 17, () => a, rr, (qe, Le) => {
          var Ne = Tg(), Ge = f(Ne), Qe = f(Ge), $e = p(Ge, 2), Xe = f($e), ft = p($e, 2);
          ut(ft, 17, () => n(Le).rows, rr, (Lt, wt) => {
            var it = /* @__PURE__ */ z(() => Or(n(wt), 5));
            let ot = () => n(it)[0], vt = () => n(it)[1], lt = () => n(it)[2], tt = () => n(it)[3], st = () => n(it)[4];
            const N = /* @__PURE__ */ z(() => n(i)[ot()] !== g(ot())[ot()]), j = /* @__PURE__ */ z(() => typeof tt() == "function" ? tt()(n(h)) : tt());
            var be = Eg();
            let Fe;
            var B = f(be), ne = f(B), fe = p(B, 2), we = p(fe, 2), G = p(we, 2);
            Me(G, vt, () => n(N), () => () => x(ot())), I(() => {
              Fe = ze(be, 1, "row svelte-1hh0fwb", null, Fe, { moved: n(N) }), O(ne, vt()), he(fe, "min", lt()), he(fe, "max", n(j)), he(fe, "step", st()), he(fe, "aria-label", vt()), Vr(fe, n(i)[ot()]), he(we, "min", lt()), he(we, "max", n(j)), he(we, "step", st()), he(we, "aria-label", `${vt() ?? ""} value`), Vr(we, n(i)[ot()]);
            }), Z("input", fe, (ye) => m({ [ot()]: Number(ye.currentTarget.value) })), Z("input", we, (ye) => m({ [ot()]: Number(ye.currentTarget.value) })), w(Lt, be);
          }), I(() => {
            O(Qe, n(Le).title), O(Xe, n(Le).note);
          }), w(qe, Ne);
        });
        var oe = p(ae, 2), ce = f(oe), ve = p(oe, 2), $ = f(ve), xe = p(ve, 2);
        ut(xe, 17, () => vd, rr, (qe, Le) => {
          const Ne = /* @__PURE__ */ z(() => v(n(Le))), Ge = /* @__PURE__ */ z(() => n(i)[n(Ne)]), Qe = /* @__PURE__ */ z(() => n(Le).base[n(Ne)]);
          var $e = Ag(), Xe = f($e), ft = f(Xe), Lt = p(ft), wt = f(Lt), it = p(Xe, 2), ot = f(it), vt = p(it, 2);
          ut(vt, 17, () => o, rr, (N, j) => {
            var be = /* @__PURE__ */ z(() => Or(n(j), 3));
            let Fe = () => n(be)[0], B = () => n(be)[1], ne = () => n(be)[2];
            const fe = /* @__PURE__ */ z(() => n(Ge)[Fe()] !== n(Qe)[Fe()]);
            var we = Mg();
            let G;
            var ye = f(we), Ye = f(ye), je = p(ye, 2), Ae = p(je, 2), Pe = p(Ae, 2);
            Me(Pe, B, () => n(fe), () => () => m({
              [n(Ne)]: { ...n(Ge), [Fe()]: n(Qe)[Fe()] }
            })), I(() => {
              G = ze(we, 1, "row svelte-1hh0fwb", null, G, { moved: n(fe) }), O(Ye, B()), he(je, "max", ne()), he(je, "step", ne() === 1 ? 0.01 : 1), he(je, "aria-label", `${n(d) ?? ""} ${s[n(Le).dark].title ?? ""} ${B() ?? ""}`), Vr(je, n(Ge)[Fe()]), he(Ae, "max", ne()), he(Ae, "step", ne() === 1 ? 0.01 : 1), he(Ae, "aria-label", `${n(d) ?? ""} ${s[n(Le).dark].title ?? ""} ${B() ?? ""} value`), Vr(Ae, n(Ge)[Fe()]);
            }), Z("input", je, (Ue) => m({
              [n(Ne)]: {
                ...n(Ge),
                [Fe()]: Number(Ue.currentTarget.value)
              }
            })), Z("input", Ae, (Ue) => m({
              [n(Ne)]: {
                ...n(Ge),
                [Fe()]: Number(Ue.currentTarget.value)
              }
            })), w(N, we);
          });
          var lt = p(vt, 2);
          let tt;
          var st = f(lt);
          I(
            (N, j) => {
              O(ft, `${s[n(Le).dark].title ?? ""} `), O(wt, n(d)), O(ot, s[n(Le).dark].note), tt = Rt(lt, "", tt, N), O(st, j);
            },
            [
              () => ({ background: _(n(Ge)) }),
              () => _(n(Ge))
            ]
          ), w(qe, $e);
        });
        var Te = p(xe, 2), le = p(f(Te), 4);
        let We;
        var ge = f(le), Q = f(ge), me = p(ge, 2);
        Me(me, () => "Blur at the edge", () => n(i).blurEdge !== Cr.blurEdge, () => () => x("blurEdge"));
        var de = p(Te, 2), Ee = p(f(de), 4);
        ut(Ee, 21, () => l, rr, (qe, Le) => {
          var Ne = /* @__PURE__ */ z(() => Or(n(Le), 2));
          let Ge = () => n(Ne)[0], Qe = () => n(Ne)[1];
          var $e = Rg(), Xe = f($e), ft = f(Xe), Lt = p(Xe);
          I(() => {
            O(ft, Ge()), O(Lt, ` — ${Qe() ?? ""}`);
          }), w(qe, $e);
        });
        var Re = p(de, 2), Ce = p(f(Re), 4), Se = f(Ce), ie = p(Se, 2), pe = p(ie, 2), H = f(pe), _e = p(Ce, 2);
        I(() => {
          O(ce, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), O($, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), We = ze(le, 1, "row toggle svelte-1hh0fwb", null, We, { moved: n(i).blurEdge !== Cr.blurEdge }), Vu(Q, n(i).blurEdge), O(H, n(u) ? "Copied" : "Copy"), Vr(_e, n(y));
        }), Z("click", ve, M), Z("change", Q, (qe) => m({ blurEdge: qe.currentTarget.checked })), Z("click", Se, () => k(vr)), Z("click", ie, () => k(Cr)), Z("click", pe, T);
      }
      w(C, U);
    };
    V(P, (C) => {
      n(c) && C(Y);
    });
  }
  I(() => {
    L = ze(A, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(c) }), he(D, "title", n(c) ? "Fold away" : "Open"), O(F, n(c) ? "–" : "+");
  }), pi("innerWidth", (C) => b(h, C, !0)), Z("click", D, () => b(c, !n(c))), w(e, A), _t();
}
Ct(["click", "input", "change"]);
function Ms(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Ng = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), Og = /* @__PURE__ */ R("<h2> </h2>"), Ig = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Dg = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), jg = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), zg = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), Fg = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), qg = /* @__PURE__ */ R("<!> <!> <!>", 1), Bg = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Hg = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Kg = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Yg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Ug = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Wg = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), Gg = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Xg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Vg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Jg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Zg = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), Qg = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function $g(e, t) {
  bt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(xt([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), y = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(!1), x = /* @__PURE__ */ X(!1), M = /* @__PURE__ */ X(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ X(null), A = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(0), K = /* @__PURE__ */ X(null), D = /* @__PURE__ */ X(xt({})), F = /* @__PURE__ */ X("newest");
  const P = /* @__PURE__ */ z(() => n(F) === "newest" || n(F) === "oldest");
  let Y = /* @__PURE__ */ X(xt(id())), C = /* @__PURE__ */ X(xt(_v())), U = /* @__PURE__ */ X(null), ae = /* @__PURE__ */ X(null), oe = /* @__PURE__ */ X(null), ce = /* @__PURE__ */ X(null), ve = /* @__PURE__ */ X(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const $ = /* @__PURE__ */ z(() => n(oe) ? n(ce) : n(ae)), xe = /* @__PURE__ */ z(() => n(oe) ? n(ve) : n(M));
  let Te = /* @__PURE__ */ X(null), le = /* @__PURE__ */ X(!1), ge = /* @__PURE__ */ X(xt([])), Q = /* @__PURE__ */ X(null), me = null;
  const de = /* @__PURE__ */ z(() => el[n(s)]), Ee = /* @__PURE__ */ z(() => n(de).table !== !1), Re = /* @__PURE__ */ z(() => n(Ee) || n(de).tree === !0), Ce = /* @__PURE__ */ z(() => n(de).sheet !== !1 && (n(c) !== null || !n(Re))), Se = /* @__PURE__ */ z(() => ({
    sort: n(F),
    ...al(n(C)),
    ...Object.fromEntries(Object.entries(n(D)).filter(([, S]) => S.length > 0))
  })), ie = /* @__PURE__ */ z(() => n(D).kind?.length ? { kind: n(D).kind } : {}), pe = /* @__PURE__ */ z(() => ({
    sort: "oldest",
    day: n(oe)?.day,
    ...al(n(C)),
    ...n(ie)
  })), H = /* @__PURE__ */ z(() => n(C).on ? n(C).look : "plain"), _e = /* @__PURE__ */ z(() => n(ge).map((S) => S.key)), Me = /* @__PURE__ */ z(() => cp(n(ge))), We = /* @__PURE__ */ z(() => zi(n(C)));
  At(() => {
    n(We), on(() => {
      b(ge, [], !0), n(
        A
        // it would bring back stacks that are gone
      )?.undo && b(A, null);
    });
  }), At(() => {
    n(Se), on(() => {
      b(Q, null);
    });
  });
  const qe = /* @__PURE__ */ z(() => n(a) === "grid" ? `grid:${JSON.stringify(n(Se))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Le = /* @__PURE__ */ z(() => n(de).rule === !1 || n(u).size === 0 ? [] : n(l).filter((S) => n(u).has(S.key)).map((S) => n(de).toRule(S, n(o))).filter((S) => S && Ci(n(h)?.rules ?? [], S) !== "exclude")), Ne = /* @__PURE__ */ z(() => (n(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ge = td();
  function Qe(S, J = null) {
    const { text: ke, again: Je } = Zv(S), gt = new Set(n(T)?.retries);
    J && Je && gt.add(J), b(T, { text: ke, retries: gt }, !0);
  }
  function $e() {
    const { retries: S } = n(T);
    b(T, null);
    for (const J of S) J();
  }
  async function Xe(S, J = null) {
    try {
      return n(T)?.retries.size || b(T, null), await S();
    } catch (ke) {
      return Qe(ke, J), null;
    }
  }
  function ft(S, { undo: J = null } = {}) {
    b(A, { text: S, undo: J }, !0);
  }
  const Lt = () => n($)?.refresh();
  async function wt(S) {
    const J = await S;
    return n(T)?.retries.has(Lt) && b(T, null), J;
  }
  function it({ error: S, ...J }) {
    return S && Qe(S, Lt), J;
  }
  const ot = nd(
    () => {
      b(m, !0), Xe(async () => {
        const S = n(c), J = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: ke, value: Je } = await Ge(() => Ot.counts(S, J));
        ke || (b(h, Je, !0), b(v, S, !0));
      }).finally(() => {
        b(m, !1);
      });
    },
    220
  );
  async function vt() {
    b(g, "loading");
    const S = await Xe(() => Ot.files());
    b(g, S, !0), b(y, !1), b(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function lt(S = !1) {
    if (n(a) !== "triage" || !n(Ee)) {
      b(l, [], !0);
      return;
    }
    b(x, !0);
    const J = n(de).name === "source_folder" && n(o) ? { root: n(o) } : {};
    S && (J.live = "1");
    const ke = await Xe(() => Ot.screen(n(de).name, J));
    b(l, ke?.rows ?? [], !0), b(x, !1);
  }
  let tt = !1;
  At(() => {
    n(s), n(a), on(() => {
      b(i, null), b(c, null), b(o, null), Fe(), n(a) === "triage" && (lt(), ot.now(), tt || (tt = !0, vt()));
    });
  }), At(() => {
    n(o), on(() => {
      n(a) === "triage" && (Fe(), lt());
    });
  });
  async function st() {
    await Xe(
      async () => {
        b(K, await Ot.facets(), !0);
      },
      st
    );
  }
  gn(st), At(() => {
    if (!n(K)) return;
    const S = n(K).stacking?.levels ?? [];
    on(() => {
      const J = wv(n(C), S);
      J !== n(C) && b(C, rl(J), !0);
    });
  });
  function N(S, J) {
    b(D, { ...n(D), [S]: J }, !0);
  }
  function j(S) {
    if (n(de).sheet !== !1) {
      if (n(de).drill && !n(o)) {
        b(i, S.key, !0), b(
          c,
          {
            ...n(de).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, S.key, !0), ot();
        return;
      }
      b(i, S.key, !0), b(
        c,
        {
          ...n(de).toRule(S, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ot();
    }
  }
  function be(S, J, ke) {
    const Je = new Set(n(u)), gt = !Je.has(S.key), sn = ke && n(d) !== null ? n(l).findIndex((Mt) => Mt.key === n(d)) : -1, [mn, It] = sn < 0 ? [J, J] : sn < J ? [sn, J] : [J, sn];
    for (let Mt = mn; Mt <= It; Mt++)
      gt ? Je.add(n(l)[Mt].key) : Je.delete(n(l)[Mt].key);
    b(u, Je, !0), b(d, S.key, !0);
  }
  function Fe() {
    b(u, /* @__PURE__ */ new Set(), !0), b(d, null);
  }
  function B(S) {
    b(c, S, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), ot();
  }
  function ne(S = !1) {
    b(c, null), b(i, null), S && b(o, null), ot.now();
  }
  async function fe() {
    b(
      y,
      !0
      // the distinct-content number now says so on its face
    ), fu(L), await lt(), ot.now();
  }
  async function we() {
    if (!n(c)) return;
    b(k, !0);
    const S = n(c).at === "end" ? void 0 : 0, J = await Xe(() => Ot.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(de).id} ${n(de).title}`
      },
      S
    ));
    b(k, !1), J && (b(c, null), b(i, null), await fe());
  }
  async function G() {
    const S = n(Le);
    if (!S.length) {
      Fe();
      return;
    }
    b(k, !0);
    for (const J of S)
      if (!await Xe(() => Ot.addRule({
        column: J.column,
        op: J.op,
        value: J.value,
        decision: "exclude",
        note: `screen ${n(de).id} ${n(de).title}`
      }))) break;
    b(k, !1), Fe(), b(c, null), b(i, null), await fe();
  }
  async function ye(S) {
    if (!S || fo(n(Ne), S)) return;
    b(k, !0);
    const J = await Xe(() => Ot.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${n(de).id} ${n(de).title}`
    }));
    b(k, !1), J && await fe();
  }
  const Ye = (S) => ye(Pi(S.p ?? "")), je = (S) => ye(S.key);
  async function Ae(S) {
    b(k, !0), await Xe(() => Ot.deleteRule(S.id)), b(k, !1), await fe();
  }
  async function Pe(S, J) {
    b(k, !0), await Xe(() => Ot.moveRule(S.id, J)), b(k, !1), await fe();
  }
  async function Ue() {
    await Xe(async () => {
      b(K, await Ot.facets(), !0);
    });
  }
  async function Ze(S, J) {
    const ke = await Xe(() => Ot.override(S.s, J));
    return ke ? (b(y, !0), ot(), ke.decision) : S.o ?? null;
  }
  async function et(S) {
    if (n(a) !== "grid") return Ot.page(n(c), S);
    const J = n(qe), ke = S ? 1e3 : 200, Je = await wt(Ot.photos({ limit: ke, ...n(Se), ...S || {} }));
    return n(ge).length && J === n(qe) && b(ge, lp(n(ge), Je.photos.map(Gr)), !0), Je;
  }
  const Ie = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function De(S, J, ke, Je = !1) {
    if (n(a) === "grid") {
      if (n(le) && !n(oe)) {
        if (Je && n(Q) !== null) {
          const gt = n(ae)?.itemsBetween(n(Q), ke) ?? [];
          b(ge, ks(n(ge), gt.map(Gr), !mt(S)), !0);
        } else
          b(ge, vl(n(ge), Gr(S)), !0);
        b(Q, ke, !0);
        return;
      }
      Be(S, J, ke);
      return;
    }
    Xe(() => Ot.revealOrigin(S.id));
  }
  function Be(S, J, ke) {
    b(
      U,
      {
        name: S.k ?? null,
        frames: Ie(S),
        cover: S.id,
        origin: J && Hp(J),
        prints: J ? Kp(J) : /* @__PURE__ */ new Map(),
        at: ke,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const mt = (S) => n(ge).some((J) => J.key === ns(S));
  function Et(S, J) {
    me = {
      from: n(ge),
      adding: S === null || !mt(S)
    }, J !== null && b(Q, J, !0);
  }
  function kt(S) {
    b(ge, ks(me.from, S.map(Gr), me.adding), !0);
  }
  function zt() {
    me = null;
  }
  function Xt() {
    b(ge, [], !0), b(Q, null);
  }
  function tn() {
    const S = n(ge);
    Xt(), !(S.length < 2) && ft("Selection cleared", {
      undo: () => {
        b(le, !0), b(ge, S, !0);
      }
    });
  }
  function yt(S, J) {
    b(le, !0), b(ge, vl(n(ge), Gr(S)), !0), b(Q, J, !0);
  }
  async function Kt(S, J = !1) {
    const ke = n(qe), { from: Je, items: gt } = await n(ae)?.dayAround(S) ?? { from: S, items: [] };
    !gt.length || ke !== n(qe) || (b(le, !0), b(ge, ks(n(ge), gt.map(Gr), J || !gt.every(mt)), !0), b(Q, Je, !0));
  }
  function St(S, J, ke) {
    ke || n(le) ? Kt(J) : S && En({ day: S }, J);
  }
  const Tt = /* @__PURE__ */ z(() => n(U) !== null && Ms(n(U).at, -1, n(xe).count, n(xe).exhausted) !== null), ee = /* @__PURE__ */ z(() => n(U) !== null && Ms(n(U).at, 1, n(xe).count, n(xe).exhausted) !== null), Oe = 120;
  let Ke = !1, dt = 0;
  async function Ft(S, J = !1) {
    const ke = performance.now();
    if (!n(U) || Ke || J && ke - dt < Oe) return;
    const Je = Ms(n(U).at, S, n(xe).count, n(xe).exhausted);
    if (Je !== null) {
      dt = ke, Ke = !0;
      try {
        const gt = await n($)?.walkTo(Je);
        if (!gt || !n(U)) return;
        Be(gt.item, gt.tile, Je), n(U).still = !0;
      } finally {
        Ke = !1;
      }
    }
  }
  At(() => {
    const S = n(U)?.at;
    if (S === void 0) return;
    const J = setTimeout(
      () => {
        for (const ke of [S + 1, S - 1]) {
          const Je = ke >= 0 && ke < n(xe).count ? n($)?.tileAt(ke)?.item : null;
          Je && (new Image().src = `/d/${Je.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(J);
  });
  async function nn() {
    const S = n(U)?.at ?? null;
    b(U, null), await Tr(), S !== null && n($)?.focusTile(S);
  }
  function kn(S) {
    Xe(() => Ot.revealPhoto(S.id));
  }
  let E = /* @__PURE__ */ X(!1);
  async function q(S) {
    if (n(E)) return !1;
    b(E, !0);
    try {
      return await Xe(async () => (await Ot.fixStack(S), !0)) ? (n(
        oe
        // hidden, so it waits until it is shown
      ) && n(ae)?.refresh(), await n($)?.refresh(), !0) : !1;
    } finally {
      b(E, !1);
    }
  }
  async function W(S, J) {
    const { frames: ke, cover: Je, taken: gt } = n(U), sn = S === "cover" ? nh(ke, J) : S === "remove" ? rh(J) : ah(ke, gt);
    if (!await q(sn) || (ft(S === "reset" && ke.length === 1 ? "Put back in its stack" : te[S]), !n(U))) return;
    const mn = S === "remove" ? ke.filter((Pn) => Pn.id !== J.id) : ke, It = S === "cover" ? J : mn.find((Pn) => Pn.id === Je) ?? mn[0], Mt = await n($)?.indexOf(It.id) ?? -1;
    if (!n(U)) return;
    if (Mt < 0) {
      b(U, null);
      return;
    }
    const { item: bn, tile: wr } = n($).tileAt(Mt);
    Be(bn, wr, Mt), n(U).still = !0, n(U).taken = S === "remove" ? [...gt, J.s] : S === "reset" ? [] : gt;
  }
  const te = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function ue() {
    const [S] = n(ge)[0].ids, { photos: J } = n(Me);
    if (!await q(th(n(ge)))) return;
    Xt(), ft(`Stacked ${rt(J)} photos`);
    const ke = await n(ae)?.indexOf(S) ?? -1;
    ke >= 0 && n(ae).flash(ke);
  }
  function se(S, J, ke, Je, gt) {
    b(Te, { item: S, tile: J, at: ke, x: Je, y: gt }, !0);
  }
  function He() {
    const S = n(Te)?.at ?? null;
    b(Te, null), S !== null && n($)?.focusTile(S);
  }
  function pt({ item: S, tile: J, at: ke }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Be(S, J, ke)
      },
      ...n(oe) ? [] : [
        {
          label: "Same day",
          run: () => En({ photo: S.id }, ke)
        }
      ],
      { label: "Show in folder", run: () => kn(S) },
      ...n(oe) ? [] : [
        {
          label: mt(S) ? "Deselect" : "Select",
          run: () => yt(S, ke)
        }
      ],
      ...!n(oe) && n(P) && n(Y) ? [{ label: "Select whole day", run: () => Kt(ke, !0) }] : []
    ];
  }
  const Yt = (S) => Ot.day({ photo: S, ...n(ie) }).catch(() => null), qt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Sn(S, J) {
    const ke = await Xe(() => Ot.day({ ...S, ...n(ie) }), J);
    return ke && !ke.day && ft("That photo has no date, so it is not in any day"), ke?.day ? ke : null;
  }
  let un = null;
  async function En(S, J) {
    const ke = await Sn(S, () => En(S, J));
    if (!ke || n(oe)) return;
    const Je = S.photo ?? null;
    b(U, null), un = J, history.pushState({ photo: Je, entered: !0 }, "", qt(ke.day)), b(oe, { ...ke, photo: Je }, !0);
  }
  async function _r(S) {
    const J = await Sn({ day: S }, () => _r(S));
    !J || !n(oe) || (history.replaceState({ ...history.state, photo: null }, "", qt(J.day)), b(oe, { ...J, photo: null }, !0));
  }
  function ht() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", qt(null)), Vt();
  }
  async function Vt() {
    b(U, null), b(Te, null), n(oe) && (b(oe, null), await Tr(), un !== null && n(ae)?.flash(un), un = null);
  }
  async function Yr() {
    const S = new URLSearchParams(location.search).get("day"), J = S ? await Sn({ day: S }, Yr) : null;
    if (!J) {
      Vt();
      return;
    }
    b(U, null), b(Te, null), b(oe, { ...J, photo: history.state?.photo ?? null }, !0);
  }
  gn(Yr), At(() => {
    const S = n(oe)?.photo, J = n(ce);
    !S || !J || on(async () => {
      const ke = await J.indexOf(S);
      ke < 0 || n(oe)?.photo !== S || (await J.walkTo(ke), J.flash(ke));
    });
  });
  const Ca = (S) => wt(Ot.photos({ limit: 500, ...n(pe), ...S || {} }));
  async function Bi() {
    const { photos: S } = n(Me);
    try {
      await navigator.clipboard.writeText(dp(
        {
          stacking: n(C),
          sort: n(F),
          filters: n(D)
        },
        n(ge)
      )), ft(`Copied the ${S === 1 ? "id" : "ids"} of ${rt(S)} ${S === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Hi(S) {
    S.key !== "Escape" || n(a) !== "grid" || n(U) || n(Te) || document.querySelector(".popover") || (n(oe) ? ht() : n(ge).length ? tn() : b(le, !1));
  }
  At(() => {
    document.title = n(oe) ? `${Fr(n(oe).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var mo = Qg();
  Pt("popstate", Zt, Yr), Pt("keydown", Zt, Hi, !0);
  var bo = Ve(mo);
  {
    var Ki = (S) => {
      {
        let J = /* @__PURE__ */ z(() => n(P) ? n(Y) : null), ke = /* @__PURE__ */ z(() => n(C).on && n(ge).length > 1 ? ue : null);
        Xv(S, {
          get facets() {
            return n(K);
          },
          get filters() {
            return n(D);
          },
          get sort() {
            return n(F);
          },
          get byDay() {
            return n(J);
          },
          get stacking() {
            return n(C);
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
            return n(oe);
          },
          onday: _r,
          onleaveday: ht,
          get selecting() {
            return n(le);
          },
          get selectedTally() {
            return n(Me);
          },
          onfilter: N,
          onsort: (Je) => b(F, Je, !0),
          onbyday: (Je) => b(Y, cd(Je), !0),
          onstack: (Je) => b(C, rl(Je), !0),
          onclear: () => b(D, {}, !0),
          onselecting: (Je) => {
            b(le, Je, !0), Je || tn();
          },
          oncopy: Bi,
          get onstackthese() {
            return n(ke);
          },
          get fixing() {
            return n(E);
          },
          ondeselect: tn,
          ontriage: () => b(a, "triage")
        });
      }
    };
    V(bo, (S) => {
      n(a) === "grid" && S(Ki);
    });
  }
  var _o = p(bo, 2);
  {
    var Yi = (S) => {
      Lg(S, {});
    };
    V(_o, (S) => {
      r && S(Yi);
    });
  }
  var is = p(_o, 2);
  let wo;
  var yo = f(is);
  {
    var Ui = (S) => {
      var J = Bg(), ke = f(J), Je = p(ke, 4);
      ut(Je, 21, () => el, rr, (rn, _n, Zn) => {
        var Nt = Ng();
        let wn;
        var qn = f(Nt), ir = f(qn), Jt = p(qn, 1, !0);
        I(() => {
          wn = ze(Nt, 1, "nav svelte-1n46o8q", null, wn, { on: Zn === n(s) }), he(Nt, "aria-current", Zn === n(s) ? "page" : void 0), O(ir, n(_n).id), O(Jt, n(_n).title);
        }), Z("click", Nt, () => b(s, Zn, !0)), w(rn, Nt);
      });
      var gt = p(Je, 2);
      {
        var sn = (rn) => {
          var _n = Og(), Zn = f(_n);
          I(() => O(Zn, n(de).picker)), w(rn, _n);
        };
        V(gt, (rn) => {
          n(de).picker && rn(sn);
        });
      }
      var mn = p(gt, 2);
      {
        var It = (rn) => {
          var _n = qg(), Zn = Ve(_n);
          {
            var Nt = (Jt) => {
              var dn = zg(), fn = f(dn);
              {
                var Bn = ($n) => {
                  var er = Ig(), vn = Ve(er), tr = /* @__PURE__ */ z(() => ne.bind(null, !0)), da = p(vn, 2), fa = f(da);
                  I(() => O(fa, `in ${n(o) ?? ""}`)), Z("click", vn, function(...va) {
                    n(tr)?.apply(this, va);
                  }), w($n, er);
                }, Qn = ($n) => {
                  var er = jg(), vn = Ve(er), tr = f(vn), da = p(vn, 2);
                  {
                    var fa = (va) => {
                      var rc = Dg();
                      w(va, rc);
                    };
                    V(da, (va) => {
                      n(l)[0]?.scope === "whole inventory" && va(fa);
                    });
                  }
                  I(() => O(tr, n(de).relive)), Z("click", vn, () => lt(!0)), w($n, er);
                };
                V(fn, ($n) => {
                  n(de).drill && n(o) ? $n(Bn) : $n(Qn, -1);
                });
              }
              w(Jt, dn);
            };
            V(Zn, (Jt) => {
              (n(de).drill && n(o) || n(de).relive) && Jt(Nt);
            });
          }
          var wn = p(Zn, 2);
          {
            var qn = (Jt) => {
              var dn = Fg();
              w(Jt, dn);
            };
            V(wn, (Jt) => {
              n(x) && Jt(qn);
            });
          }
          var ir = p(wn, 2);
          {
            let Jt = /* @__PURE__ */ z(() => n(h)?.rules ?? []);
            lg(ir, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(de);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Jt);
              },
              get picked() {
                return n(i);
              },
              onpick: j,
              oncheck: be
            });
          }
          w(rn, _n);
        };
        V(mn, (rn) => {
          n(Ee) && rn(It);
        });
      }
      var Mt = p(mn, 2);
      {
        var bn = (rn) => {
          kg(rn, {
            get root() {
              return la;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(k);
            },
            onload: (_n) => Xe(() => Ot.tree(_n)),
            onpick: j,
            onexclude: je
          });
        };
        V(Mt, (rn) => {
          n(de).tree && rn(bn);
        });
      }
      var wr = p(Mt, 2);
      {
        let rn = /* @__PURE__ */ z(() => n(h)?.rules ?? []), _n = /* @__PURE__ */ z(() => n(h)?.unmatched ?? null);
        op(wr, {
          get rules() {
            return n(rn);
          },
          get unmatched() {
            return n(_n);
          },
          get busy() {
            return n(k);
          },
          ondelete: Ae,
          onmove: Pe
        });
      }
      var Pn = p(wr, 2);
      Zh(Pn, { oncomplete: Ue }), Z("click", ke, () => b(a, "grid")), w(S, J);
    };
    V(yo, (S) => {
      n(a) === "triage" && S(Ui);
    });
  }
  var Wi = p(yo, 2), xo = f(Wi);
  {
    var Gi = (S) => {
      var J = Gg(), ke = Ve(J), Je = f(ke), gt = p(ke, 2), sn = f(gt), mn = p(gt, 2);
      ov(mn, {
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
          return n(y);
        },
        get busy() {
          return n(m);
        },
        onfiles: vt
      });
      var It = p(mn, 2);
      {
        var Mt = (Nt) => {
          qh(Nt, {});
        };
        V(It, (Nt) => {
          n(de).name === "dimensions" && Nt(Mt);
        });
      }
      var bn = p(It, 2);
      {
        var wr = (Nt) => {
          var wn = Hg(), qn = f(wn), ir = f(qn), Jt = p(qn, 2), dn = f(Jt);
          {
            var fn = (vn) => {
              var tr = Qt("Already excluded.");
              w(vn, tr);
            }, Bn = (vn) => {
              var tr = Qt();
              I(
                (da, fa) => O(tr, `Saves ${da ?? ""} exclude ${n(Le).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${fa ?? ""}`),
                [
                  () => rt(n(Le).length),
                  () => n(Le).length < n(u).size ? ` ${rt(n(u).size - n(Le).length)} already excluded.` : ""
                ]
              ), w(vn, tr);
            };
            V(dn, (vn) => {
              n(Le).length ? vn(Bn, -1) : vn(fn);
            });
          }
          var Qn = p(Jt, 2), $n = f(Qn), er = p(Qn, 2);
          I(
            (vn, tr) => {
              O(ir, `${vn ?? ""} ticked`), Qn.disabled = n(k) || !n(Le).length, O($n, tr), er.disabled = n(k);
            },
            [
              () => rt(n(u).size),
              () => n(k) ? "Saving…" : `Exclude ${rt(n(Le).length)}`
            ]
          ), Z("click", Qn, G), Z("click", er, Fe), w(Nt, wn);
        };
        V(bn, (Nt) => {
          n(u).size && Nt(wr);
        });
      }
      var Pn = p(bn, 2);
      {
        let Nt = /* @__PURE__ */ z(() => n(v) === n(c) ? n(h) : null);
        tp(Pn, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(de);
          },
          get saving() {
            return n(k);
          },
          get counts() {
            return n(Nt);
          },
          get busy() {
            return n(m);
          },
          onedit: B,
          onconfirm: we,
          onclear: ne
        });
      }
      var rn = p(Pn, 2);
      {
        var _n = (Nt) => {
          var wn = Kg(), qn = f(wn), ir = f(qn);
          {
            var Jt = (fn) => {
              var Bn = Qt("No kept files match.");
              w(fn, Bn);
            }, dn = (fn) => {
              var Bn = Qt();
              I((Qn) => O(Bn, `${Qn ?? ""} files${n(M).loading ? " · loading…" : ""}`), [() => rt(n(M).total ?? n(M).count)]), w(fn, Bn);
            };
            V(ir, (fn) => {
              n(M).exhausted && !n(M).count ? fn(Jt) : fn(dn, -1);
            });
          }
          w(Nt, wn);
        }, Zn = (Nt) => {
          var wn = Wg(), qn = f(wn);
          {
            var ir = (dn) => {
              var fn = Yg();
              w(dn, fn);
            }, Jt = (dn) => {
              var fn = Ug(), Bn = Ve(fn), Qn = f(Bn), $n = p(Bn, 2), er = f($n);
              I(() => {
                O(Qn, `${n(de).prompt ?? ""} on the left`), O(er, `Its files appear here${n(de).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w(dn, fn);
            };
            V(qn, (dn) => {
              n(de).sheet === !1 ? dn(ir) : dn(Jt, -1);
            });
          }
          w(Nt, wn);
        };
        V(rn, (Nt) => {
          n(Ce) ? Nt(_n) : Nt(Zn, -1);
        });
      }
      I(() => {
        O(Je, n(de).title), O(sn, n(de).blurb);
      }), w(S, J);
    };
    V(xo, (S) => {
      n(a) === "triage" && S(Gi);
    });
  }
  var ko = p(xo, 2);
  {
    var Xi = (S) => {
      var J = Xn(), ke = Ve(J);
      zs(ke, () => n(a), (Je) => {
        {
          let gt = /* @__PURE__ */ z(() => n(a) === "grid" ? null : n(h)?.page_paths ?? null), sn = /* @__PURE__ */ z(() => n(a) === "triage"), mn = /* @__PURE__ */ z(() => n(a) === "grid" && n(le)), It = /* @__PURE__ */ z(() => n(a) === "grid" ? n(H) : "plain"), Mt = /* @__PURE__ */ z(() => !n(oe)), bn = /* @__PURE__ */ z(() => n(a) === "grid" && n(P) ? n(F) : null), wr = /* @__PURE__ */ z(() => n(a) === "grid" ? se : null);
          cn(
            Sl(Je, {
              get key() {
                return n(qe);
              },
              fetchPage: et,
              get total() {
                return n(gt);
              },
              get triage() {
                return n(sn);
              },
              get excludedDirs() {
                return n(Ne);
              },
              get selecting() {
                return n(mn);
              },
              get selectedKeys() {
                return n(_e);
              },
              get look() {
                return n(It);
              },
              get active() {
                return n(Mt);
              },
              get dated() {
                return n(bn);
              },
              get byDay() {
                return n(Y);
              },
              onDay: St,
              get onMenu() {
                return n(wr);
              },
              onActivate: De,
              onOverride: Ze,
              onExcludeFolder: Ye,
              onSweepStart: Et,
              onSweepMove: kt,
              onSweepEnd: zt,
              onState: (Pn) => b(M, { ...n(M), ...it(Pn) }, !0)
            }),
            (Pn) => b(ae, Pn, !0),
            () => n(ae)
          );
        }
      }), w(S, J);
    };
    V(ko, (S) => {
      (n(Ce) || n(a) === "grid") && S(Xi);
    });
  }
  var So = p(ko, 2);
  {
    var Vi = (S) => {
      var J = Zg(), ke = f(J);
      {
        var Je = (It) => {
          var Mt = Xg(), bn = p(Ve(Mt), 2);
          Z("click", bn, ht), w(It, Mt);
        }, gt = (It) => {
          var Mt = Vg(), bn = p(Ve(Mt), 2);
          Z("click", bn, () => b(D, {}, !0)), w(It, Mt);
        }, sn = /* @__PURE__ */ z(() => Object.values(n(D)).some((It) => It.length)), mn = (It) => {
          var Mt = Jg(), bn = p(Ve(Mt), 2);
          Z("click", bn, () => location.assign("/add")), w(It, Mt);
        };
        V(ke, (It) => {
          n(oe) ? It(Je) : n(sn) ? It(gt, 1) : It(mn, -1);
        });
      }
      w(S, J);
    };
    V(So, (S) => {
      n(a) === "grid" && n(xe).total === 0 && !n(xe).loading && S(Vi);
    });
  }
  var Ji = p(So, 2);
  {
    var Zi = (S) => {
      {
        let J = /* @__PURE__ */ z(() => JSON.stringify(n(pe)));
        cn(
          Sl(S, {
            get key() {
              return n(J);
            },
            fetchPage: Ca,
            get look() {
              return n(H);
            },
            onMenu: se,
            onActivate: De,
            onState: (ke) => b(ve, { ...n(ve), ...it(ke) }, !0)
          }),
          (ke) => b(ce, ke, !0),
          () => n(ce)
        );
      }
    };
    V(Ji, (S) => {
      n(oe) && S(Zi);
    });
  }
  var Eo = p(is, 2);
  {
    var Qi = (S) => {
      {
        let J = /* @__PURE__ */ z(() => n(oe) ? null : (ke) => En({ photo: ke }, n(U).at));
        Ih(S, {
          get frames() {
            return n(U).frames;
          },
          get cover() {
            return n(U).cover;
          },
          get origin() {
            return n(U).origin;
          },
          get prints() {
            return n(U).prints;
          },
          get name() {
            return n(U).name;
          },
          get still() {
            return n(U).still;
          },
          get fixing() {
            return n(E);
          },
          onfix: W,
          caption: Yt,
          get onsameday() {
            return n(J);
          },
          get back() {
            return n(Tt);
          },
          get forward() {
            return n(ee);
          },
          onstep: Ft,
          onreveal: kn,
          onclose: nn
        });
      }
    };
    V(Eo, (S) => {
      n(U) && S(Qi);
    });
  }
  var To = p(Eo, 2);
  {
    var $i = (S) => {
      {
        let J = /* @__PURE__ */ z(() => pt(n(Te)));
        _i(S, {
          get x() {
            return n(Te).x;
          },
          get y() {
            return n(Te).y;
          },
          get items() {
            return n(J);
          },
          onclose: He
        });
      }
    };
    V(To, (S) => {
      n(Te) && S($i);
    });
  }
  var Mo = p(To, 2);
  let Ao;
  var Ro = f(Mo);
  {
    var ec = (S) => {
      {
        let J = /* @__PURE__ */ z(() => n(T)?.text), ke = /* @__PURE__ */ z(() => n(T)?.retries.size ? { label: "Try again", run: $e } : null);
        El(S, {
          error: !0,
          get text() {
            return n(J);
          },
          get action() {
            return n(ke);
          },
          onclose: () => b(T, null)
        });
      }
    };
    V(Ro, (S) => {
      n(T) && S(ec);
    });
  }
  var tc = p(Ro, 2);
  {
    var nc = (S) => {
      var J = Xn(), ke = Ve(J);
      zs(ke, () => n(A), (Je) => {
        {
          let gt = /* @__PURE__ */ z(() => n(A)?.text), sn = /* @__PURE__ */ z(() => n(A)?.undo ? { label: "Undo", run: n(A).undo } : null);
          El(Je, {
            get text() {
              return n(gt);
            },
            get action() {
              return n(sn);
            },
            onclose: () => b(A, null)
          });
        }
      }), w(S, J);
    };
    V(tc, (S) => {
      n(A) && S(nc);
    });
  }
  I(() => {
    wo = ze(is, 1, "shell", null, wo, { bare: n(a) === "grid" }), Ao = ze(Mo, 1, "status", null, Ao, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(U) || n(le) && !n(oe))
    });
  }), w(e, mo), _t();
}
Ct(["click"]);
nf();
co();
Cu(location.pathname === "/add" ? tv : $g, { target: document.getElementById("app") });
