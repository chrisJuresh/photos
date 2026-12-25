var Vs = Array.isArray, tc = Array.prototype.indexOf, Ya = Array.prototype.includes, rs = Array.from, nc = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, rc = Object.getOwnPropertyDescriptors, ac = Object.prototype, sc = Array.prototype, Tl = Object.getPrototypeOf, Po = Object.isExtensible;
function oc(e) {
  return typeof e == "function";
}
const vn = () => {
};
function lc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ml() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function ic(e, t, r = !1) {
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
const tn = 2, ta = 4, as = 8, Al = 1 << 24, Dn = 16, zn = 32, pr = 64, As = 128, jn = 512, Xt = 1024, Vt = 2048, Jn = 4096, hn = 8192, Tn = 16384, Kr = 32768, Rs = 1 << 25, Sr = 65536, Ua = 1 << 17, cc = 1 << 18, ia = 1 << 19, uc = 1 << 20, ar = 1 << 25, qr = 65536, Wa = 1 << 21, $r = 1 << 22, kr = 1 << 23, Ir = Symbol("$state"), dc = Symbol("legacy props"), fc = Symbol(""), Rl = Symbol("attributes"), Ps = Symbol("class"), Cs = Symbol("style"), Ls = Symbol("text"), za = Symbol("form reset"), Ea = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), vc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function hc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function pc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function gc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function mc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function _c() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function bc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function wc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function yc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function xc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function kc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Sc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ec() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Tc = 1, Mc = 2, Pl = 4, Ac = 8, Rc = 16, Pc = 1, Cc = 4, Lc = 8, Nc = 16, Oc = 1, Ic = 2, Dc = 4, Cl = 1, jc = 2, Gt = Symbol("uninitialized"), zc = "http://www.w3.org/1999/xhtml";
function Fc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function qc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Bc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ll(e) {
  return e === this.v;
}
function Hc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Nl(e) {
  return !Hc(e, this.v);
}
let ln = null;
function na(e) {
  ln = e;
}
function _t(e, t = !1, r) {
  ln = {
    p: ln,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      rt
    ),
    l: null
  };
}
function bt(e) {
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
  Lr = [], lc(e);
}
function Un(e) {
  if (Lr.length === 0 && !ya) {
    var t = Lr;
    queueMicrotask(() => {
      t === Lr && Il();
    });
  }
  Lr.push(e);
}
function Kc() {
  for (; Lr.length > 0; )
    Il();
}
function Dl(e) {
  var t = rt;
  if (t === null)
    return it.f |= kr, e;
  if ((t.f & Kr) === 0 && (t.f & ta) === 0)
    throw e;
  xr(e, t);
}
function xr(e, t) {
  if (!(t !== null && (t.f & Tn) !== 0)) {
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
const Yc = -7169;
function It(e, t) {
  e.f = e.f & Yc | t;
}
function Js(e) {
  (e.f & jn) !== 0 || e.deps === null ? It(e, Xt) : It(e, Jn);
}
function jl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & tn) === 0 || (t.f & qr) === 0 || (t.f ^= qr, jl(
        /** @type {Derived} */
        t.deps
      ));
}
function zl(e, t, r) {
  (e.f & Vt) !== 0 ? t.add(e) : (e.f & Jn) !== 0 && r.add(e), jl(e.deps), It(e, Xt);
}
let La = !1;
function Uc(e) {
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
function Wc() {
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
function Gc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ma(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function lr(e) {
  var t = it, r = rt;
  Fn(null), or(null);
  try {
    return e();
  } finally {
    Fn(t), or(r);
  }
}
function Xc(e, t, r, a = r) {
  e.addEventListener(t, () => lr(r));
  const s = (
    /** @type {any} */
    e[za]
  );
  s ? e[za] = () => {
    s(), a(!0);
  } : e[za] = () => a(!0), Wc();
}
function Vc(e) {
  let t = 0, r = Br(0), a;
  return () => {
    to() && (n(r), ss(() => (t === 0 && (a = on(() => e(() => xa(r)))), t += 1, () => {
      Un(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, xa(r));
      });
    })));
  };
}
var Jc = Sr | ia;
function Zc(e, t, r, a) {
  new Qc(e, t, r, a);
}
class Qc {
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
  #_ = Vc(() => (this.#d = Br(this.#p), () => {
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
        rt
      );
      l.b = this, l.f |= As, a(o);
    }, this.parent = /** @type {Effect} */
    rt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Aa(() => {
      this.#v();
    }, Jc);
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
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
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
  #b(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Bc();
        return;
      }
      r = !0, a && Ec(), this.#i !== null && jr(this.#i, () => {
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
        tt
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
          tt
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
    var r = rt, a = it, s = ln;
    or(this.#a), Fn(this.#a), na(this.#a.ctx);
    try {
      return Er.ensure(), t();
    } catch (o) {
      return Dl(o), null;
    } finally {
      or(r), Fn(a), na(s);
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
      this.#u = !1, this.#d && ra(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#_(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    tt?.is_fork ? (this.#o && tt.skip_effect(this.#o), this.#n && tt.skip_effect(this.#n), this.#i && tt.skip_effect(this.#i), tt.oncommit(() => {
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
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return On(() => {
            var i = (
              /** @type {Effect} */
              rt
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
function $c(e, t, r, a) {
  const s = ka;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    rt
  ), c = eu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Tn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        xr(w, i);
      }
      Ga();
    }
  }
  var v = ql();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((g) => /* @__PURE__ */ tu(g))).then(d).catch((g) => xr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), Ga();
  }) : h();
}
function eu() {
  var e = (
    /** @type {Effect} */
    rt
  ), t = it, r = ln, a = (
    /** @type {Batch} */
    tt
  );
  return function(o = !0) {
    or(e), Fn(t), na(r), o && (e.f & Tn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ga(e = !0) {
  or(null), Fn(null), na(null), e && tt?.deactivate();
}
function ql() {
  var e = (
    /** @type {Effect} */
    rt
  ), t = e.b, r = (
    /** @type {Batch} */
    tt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function ka(e) {
  var t = tn | Vt;
  return rt !== null && (rt.f |= ia), {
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
      Gt
    ),
    wv: 0,
    parent: rt,
    ac: null
  };
}
const ga = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function tu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    rt
  );
  a === null && pc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Br(
    /** @type {V} */
    Gt
  ), l = !it, i = /* @__PURE__ */ new Set();
  return mu(() => {
    var c = (
      /** @type {Effect} */
      rt
    ), u = Ml();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ea && u.reject(g);
      }).finally(Ga);
    } catch (g) {
      u.reject(g), Ga();
    }
    var d = (
      /** @type {Batch} */
      tt
    );
    if (l) {
      if ((c.f & Kr) !== 0)
        var v = ql();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ga);
      else
        for (const g of i.values())
          g.reject(ga);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, w = void 0) => {
      v?.(), i.delete(u), w !== ga && (d.activate(), w ? (o.f |= kr, ra(o, w)) : ((o.f & kr) !== 0 && (o.f ^= kr), ra(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), Ma(() => {
    for (const c of i)
      c.reject(ga);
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
function q(e) {
  const t = /* @__PURE__ */ ka(e);
  return ri(t), t;
}
// @__NO_SIDE_EFFECTS__
function Zs(e) {
  const t = /* @__PURE__ */ ka(e);
  return t.equals = Nl, t;
}
function nu(e) {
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
  var t, r = rt, a = e.parent;
  if (!gr && a !== null && e.v !== Gt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Tn | hn)) !== 0)
    return Fc(), e.v;
  or(a);
  try {
    e.f &= ~qr, nu(e), t = li(e);
  } finally {
    or(r);
  }
  return t;
}
function Bl(e) {
  var t = Qs(e);
  if (!e.equals(t) && (e.wv = si(), (!tt?.is_fork || e.deps === null) && (tt !== null ? (tt.capture(e, t, !0), Ns?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    It(e, Xt);
    return;
  }
  gr || (Wn !== null ? (to() || tt?.is_fork) && Wn.set(e, t) : Js(e));
}
function ru(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && lr(() => {
        t.ac.abort(Ea), t.ac = null;
      }), t.fn !== null && (t.teardown = vn), Sa(t, 0), no(t));
}
function Hl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && aa(t);
}
let cs = null, Yr = null, tt = null, Ns = null, Wn = null, Os = null, ya = !1, us = !1, Vr = null, Fa = null;
var Lo = 0;
let au = 1;
class Er {
  id = au++;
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
    Yr === null ? cs = Yr = this : (Yr.#t = this, this.#r = Yr), Yr = this;
  }
  #_() {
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
        It(s, Vt), r(s);
      for (s of a.m)
        It(s, Jn), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Lo++ > 1e3 && (this.#h(), ou());
    for (const c of this.#c)
      this.#u.delete(c), It(c, Vt), this.schedule(c);
    for (const c of this.#u)
      It(c, Jn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Vr = [], a = [], s = Fa = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Ul(c), this.#_() || this.discard(), u;
      }
    if (tt = null, s.length > 0) {
      var o = Er.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Vr = null, Fa = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Yl(c, u);
      s.length > 0 && /** @type {unknown} */
      tt.#m();
      return;
    }
    const l = this.#b();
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
      tt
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
    t.f ^= Xt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (zn | pr)) !== 0, i = l && (o & Xt) !== 0, c = i || (o & hn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Xt : (o & ta) !== 0 ? r.push(s) : Ra(s) && ((o & Dn) !== 0 && this.#u.add(s), aa(s));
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
      if (s !== null && !((a.f & tn) !== 0 && (a.f & (Vt | Jn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & tn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & ($r | Dn) && !this.async_deriveds.has(l) && (this.#u.delete(l), It(l, Vt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), tt = this, this.#m();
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
    t.v !== Gt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & kr) === 0 && (this.current.set(t, [r, a]), Wn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    tt = this;
  }
  deactivate() {
    tt = null, Wn = null;
  }
  flush() {
    try {
      us = !0, tt = this, this.#m();
    } finally {
      Lo = 0, Os = null, Vr = null, Fa = null, us = !1, tt = null, Wn = null, Dr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ga);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = cs; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [h, [g, w]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (t && g !== a)
            v.current.set(h, [g, w]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, g] of this.async_deriveds) {
          const w = v.async_deriveds.get(h);
          w && g.promise.then(w.resolve).catch(w.reject);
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
            for (const h of this.#g)
              v.unskip_effect(h, (g) => {
                (g.f & (Dn | $r)) !== 0 ? v.schedule(g) : v.#v([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Kl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const w = this.current.get(h);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#p)
              (h.f & (Tn | hn | Ua)) === 0 && $s(h, u, i) && ((h.f & ($r | Dn)) !== 0 ? (It(h, Vt), v.schedule(h)) : v.#c.add(h));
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
    if (tt === null) {
      const t = tt = new Er();
      !us && !ya && Un(() => {
        t.#e || t.flush();
      });
    }
    return tt;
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
    if (Os = t, t.b?.is_pending && (t.f & (ta | as | Al)) !== 0 && (t.f & Kr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Vr !== null && r === rt && (it === null || (it.f & tn) === 0))
        return;
      if ((a & (pr | zn)) !== 0) {
        if ((a & Xt) === 0)
          return;
        r.f ^= Xt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? cs = r : t.#t = r, r === null ? Yr = t : r.#r = t, this.linked = !1;
    }
  }
}
function su(e) {
  var t = ya;
  ya = !0;
  try {
    for (var r; ; ) {
      if (Kc(), tt === null)
        return (
          /** @type {T} */
          r
        );
      tt.flush();
    }
  } finally {
    ya = t;
  }
}
function ou() {
  try {
    wc();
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
      if ((a.f & (Tn | hn)) === 0 && Ra(a) && (ur = /* @__PURE__ */ new Set(), aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ei(a), ur?.size > 0)) {
        Dr.clear();
        for (const s of ur) {
          if ((s.f & (Tn | hn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Tn | hn)) === 0 && aa(c);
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
      (o & tn) !== 0 ? Kl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & ($r | Dn)) !== 0 && (o & Vt) === 0 && $s(s, t, a) && (It(s, Vt), eo(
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
      if ((s.f & tn) !== 0 && $s(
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
  tt.schedule(e);
}
function Yl(e, t) {
  if (!((e.f & zn) !== 0 && (e.f & Xt) !== 0)) {
    (e.f & Vt) !== 0 ? t.d.push(e) : (e.f & Jn) !== 0 && t.m.push(e), It(e, Xt);
    for (var r = e.first; r !== null; )
      Yl(r, t), r = r.next;
  }
}
function Ul(e) {
  It(e, Xt);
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
function V(e, t) {
  const r = Br(e);
  return ri(r), r;
}
// @__NO_SIDE_EFFECTS__
function lu(e, t = !1, r = !0) {
  const a = Br(e);
  return t || (a.equals = Nl), a;
}
function b(e, t, r = !1) {
  it !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Gn || (it.f & Ua) !== 0) && Ol() && (it.f & (tn | Dn | $r | Ua)) !== 0 && (sr === null || !sr.has(e)) && Sc();
  let a = r ? xt(t) : t;
  return ra(e, a, Fa);
}
function ra(e, t, r = null) {
  if (!e.equals(t)) {
    Dr.set(e, gr ? t : e.v);
    var a = Er.ensure();
    if (a.capture(e, t), (e.f & tn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Vt) !== 0 && Qs(s), Wn === null && Js(s);
    }
    e.wv = si(), Gl(e, Vt, r), rt !== null && (rt.f & Xt) !== 0 && (rt.f & (zn | pr)) === 0 && (Ln === null ? wu([e]) : Ln.push(e)), !a.is_fork && Xa.size > 0 && !Wl && iu();
  }
  return t;
}
function iu() {
  Wl = !1;
  for (const e of Xa) {
    (e.f & Xt) !== 0 && It(e, Jn);
    let t;
    try {
      t = Ra(e);
    } catch {
      t = !0;
    }
    t && aa(e);
  }
  Xa.clear();
}
function cu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function xa(e) {
  b(e, e.v + 1);
}
function Gl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Vt) === 0;
      if (c && It(l, t), (i & Ua) !== 0)
        Xa.add(
          /** @type {Effect} */
          l
        );
      else if ((i & tn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Wn?.delete(u), (i & qr) === 0 && (i & jn && (rt === null || (rt.f & Wa) === 0) && (l.f |= qr), Gl(u, Jn, r));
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
  if (t !== ac && t !== sc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Vs(e), s = /* @__PURE__ */ V(0), o = zr, l = (i) => {
    if (zr === o)
      return i();
    var c = it, u = zr;
    Fn(null), Do(o);
    var d = i();
    return Fn(c), Do(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && xc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ V(u.value);
          return r.set(c, v), v;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Gt));
            r.set(c, d), xa(s);
          }
        } else
          b(u, Gt), xa(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Ir)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Qr(i, c)?.writable) && (d = l(() => {
          var g = xt(v ? i[c] : Gt), w = /* @__PURE__ */ V(g);
          return w;
        }), r.set(c, d)), d !== void 0) {
          var h = n(d);
          return h === Gt ? void 0 : h;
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
          if (v !== void 0 && h !== Gt)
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
        if (c === Ir)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Gt || Reflect.has(i, c);
        if (u !== void 0 || rt !== null && (!d || Qr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? xt(i[c]) : Gt, g = /* @__PURE__ */ V(h);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === Gt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), h = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var w = r.get(g + "");
            w !== void 0 ? b(w, Gt) : g in i && (w = l(() => /* @__PURE__ */ V(Gt)), r.set(g + "", w));
          }
        if (v === void 0)
          (!h || Qr(i, c)?.writable) && (v = l(() => /* @__PURE__ */ V(void 0)), b(v, xt(u)), r.set(c, v));
        else {
          h = v.v !== Gt;
          var x = l(() => xt(u));
          b(v, x);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !h) {
          if (a && typeof c == "string") {
            var S = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= S.v && b(S, k + 1);
          }
          xa(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = r.get(v);
          return h === void 0 || h.v !== Gt;
        });
        for (var [u, d] of r)
          d.v !== Gt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        kc();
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
function uu(e, t) {
  return Object.is(Oo(e), Oo(t));
}
var Qt, Xl, Vl, Jl;
function du() {
  if (Qt === void 0) {
    Qt = window, Xl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Vl = Qr(t, "firstChild").get, Jl = Qr(t, "nextSibling").get, Po(e) && (e[Ps] = void 0, e[Rl] = null, e[Cs] = void 0, e.__e = void 0), Po(r) && (r[Ls] = void 0);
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
function Ta(e) {
  return (
    /** @type {TemplateNode | null} */
    Jl.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ dr(e);
}
function Xe(e, t = !1) {
  {
    var r = /* @__PURE__ */ dr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ta(r) : r;
  }
}
function p(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ta(a);
  return a;
}
function fu(e) {
  e.textContent = "";
}
function Zl() {
  return !1;
}
function vu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function hu(e) {
  rt === null && (it === null && bc(), _c()), gr && mc();
}
function pu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function _r(e, t) {
  var r = rt;
  r !== null && (r.f & hn) !== 0 && (e |= hn);
  var a = {
    ctx: ln,
    deps: null,
    nodes: null,
    f: e | Vt | jn,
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
  tt?.register_created_effect(a);
  var s = a;
  if ((e & ta) !== 0)
    Vr !== null ? Vr.push(a) : Er.ensure().schedule(a);
  else if (t !== null) {
    try {
      aa(a);
    } catch (l) {
      throw xn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ia) === 0 && (s = s.first, (e & Dn) !== 0 && (e & Sr) !== 0 && s !== null && (s.f |= Sr));
  }
  if (s !== null && (s.parent = r, r !== null && pu(s, r), it !== null && (it.f & tn) !== 0 && (e & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      it
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function to() {
  return it !== null && !Gn;
}
function Ma(e) {
  const t = _r(as, null);
  return It(t, Xt), t.teardown = e, t;
}
function St(e) {
  hu();
  var t = (
    /** @type {Effect} */
    rt.f
  ), r = !it && (t & zn) !== 0 && ln !== null && !ln.i;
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
  return _r(ta | uc, e);
}
function gu(e) {
  Er.ensure();
  const t = _r(pr | ia, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? jr(t, () => {
      xn(t), a(void 0);
    }) : (xn(t), a(void 0));
  });
}
function ca(e) {
  return _r(ta, e);
}
function mu(e) {
  return _r($r | ia, e);
}
function ss(e, t = 0) {
  return _r(as | t, e);
}
function j(e, t = [], r = [], a = []) {
  $c(a, t, r, (s) => {
    _r(as, () => {
      e(...s.map(n));
    });
  });
}
function Aa(e, t = 0) {
  var r = _r(Dn | t, e);
  return r;
}
function On(e) {
  return _r(zn | ia, e);
}
function $l(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = gr, a = it;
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
      s.abort(Ea);
    });
    var a = r.next;
    (r.f & pr) !== 0 ? r.parent = null : xn(r, t), r = a;
  }
}
function _u(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & zn) === 0 && xn(t), t = r;
  }
}
function xn(e, t = !0) {
  var r = !1;
  (t || (e.f & cc) !== 0) && e.nodes !== null && e.nodes.end !== null && (bu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Rs, no(e, t && !r), Sa(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  $l(e), e.f ^= Rs, e.f |= Tn;
  var s = e.parent;
  s !== null && s.first !== null && ei(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function bu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ta(e);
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
  if ((e.f & hn) === 0) {
    e.f ^= hn;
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
  if ((e.f & hn) !== 0) {
    e.f ^= hn, (e.f & Xt) === 0 && (It(e, Vt), Er.ensure().schedule(e));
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
      var s = r === a ? null : /* @__PURE__ */ Ta(r);
      t.append(r), r = s;
    }
}
let qa = !1, gr = !1;
function Io(e) {
  gr = e;
}
let it = null, Gn = !1;
function Fn(e) {
  it = e;
}
let rt = null;
function or(e) {
  rt = e;
}
let sr = null;
function ri(e) {
  it !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let yn = null, En = 0, Ln = null;
function wu(e) {
  Ln = e;
}
let ai = 1, Nr = 0, zr = Nr;
function Do(e) {
  zr = e;
}
function si() {
  return ++ai;
}
function Ra(e) {
  var t = e.f;
  if ((t & Vt) !== 0)
    return !0;
  if (t & tn && (e.f &= ~qr), (t & Jn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ra(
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
    Wn === null && It(e, Xt);
  }
  return !1;
}
function oi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & tn) !== 0 ? oi(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? It(o, Vt) : (o.f & Xt) !== 0 && It(o, Jn), eo(
        /** @type {Effect} */
        o
      ));
    }
}
function li(e) {
  var t = yn, r = En, a = Ln, s = it, o = sr, l = ln, i = Gn, c = zr, u = e.f;
  yn = /** @type {null | Value[]} */
  null, En = 0, Ln = null, it = (u & (zn | pr)) === 0 ? e : null, sr = null, na(e.ctx), Gn = !1, zr = ++Nr, e.ac !== null && (lr(() => {
    e.ac.abort(Ea);
  }), e.ac = null);
  try {
    e.f |= Wa;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= Kr;
    var h = e.deps, g = tt?.is_fork;
    if (yn !== null) {
      var w;
      if (g || Sa(e, En), h !== null && En > 0)
        for (h.length = En + yn.length, w = 0; w < yn.length; w++)
          h[En + w] = yn[w];
      else
        e.deps = h = yn;
      if (to() && (e.f & jn) !== 0)
        for (w = En; w < h.length; w++)
          (h[w].reactions ??= []).push(e);
    } else !g && h !== null && En < h.length && (Sa(e, En), h.length = En);
    if (Ol() && Ln !== null && !Gn && h !== null && (e.f & (tn | Jn | Vt)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Ln.length; w++)
        oi(
          Ln[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Nr++, s.deps !== null)
        for (let x = 0; x < r; x += 1)
          s.deps[x].rv = Nr;
      if (t !== null)
        for (const x of t)
          x.rv = Nr;
      Ln !== null && (a === null ? a = Ln : a.push(.../** @type {Source[]} */
      Ln));
    }
    return (e.f & kr) !== 0 && (e.f ^= kr), v;
  } catch (x) {
    return Dl(x);
  } finally {
    e.f ^= Wa, yn = t, En = r, Ln = a, it = s, sr = o, na(l), Gn = i, zr = c;
  }
}
function yu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = tc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & tn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (yn === null || !Ya.call(yn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & jn) !== 0 && (o.f ^= jn, o.f &= ~qr), o.v !== Gt && Js(o), o.ac !== null && lr(() => {
      o.ac.abort(Ea), o.ac = null, It(o, Vt);
    }), ru(o), Sa(o, 0);
  }
}
function Sa(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      yu(e, r[a]);
}
function aa(e) {
  var t = e.f;
  if ((t & Tn) === 0) {
    It(e, Xt);
    var r = rt, a = qa;
    rt = e, qa = (t & (zn | pr)) === 0;
    try {
      (t & (Dn | Al)) !== 0 ? _u(e) : no(e), $l(e);
      var s = li(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ai;
      var o;
    } finally {
      qa = a, rt = r;
    }
  }
}
async function Tr() {
  await Promise.resolve(), su();
}
function n(e) {
  var t = e.f, r = (t & tn) !== 0;
  if (it !== null && !Gn) {
    var a = rt !== null && (rt.f & Tn) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = it.deps;
      if ((it.f & Wa) !== 0)
        e.rv < Nr && (e.rv = Nr, yn === null && s !== null && s[En] === e ? En++ : yn === null ? yn = [e] : yn.push(e));
      else {
        it.deps ??= [], Ya.call(it.deps, e) || it.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [it] : Ya.call(o, it) || o.push(it);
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
      return ((l.f & Xt) === 0 && l.reactions !== null || ci(l)) && (i = Qs(l)), Dr.set(l, i), i;
    }
    var c = (l.f & jn) === 0 && !Gn && it !== null && (qa || (it.f & jn) !== 0), u = (l.f & Kr) === 0;
    Ra(l) && (c && (l.f |= jn), Bl(l)), c && !u && (Hl(l), ii(l));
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
      (t.reactions ??= []).push(e), (t.f & tn) !== 0 && (t.f & jn) === 0 && (Hl(
        /** @type {Derived} */
        t
      ), ii(
        /** @type {Derived} */
        t
      ));
}
function ci(e) {
  if (e.v === Gt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Dr.has(t) || (t.f & tn) !== 0 && ci(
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
const xu = ["touchstart", "touchmove"];
function ku(e) {
  return xu.includes(e);
}
const ma = Symbol("events"), ui = /* @__PURE__ */ new Set(), Is = /* @__PURE__ */ new Set();
function Su(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Ds.call(t, o), !o.cancelBubble)
      return lr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Un(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Tt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Su(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ma(() => {
    t.removeEventListener(e, l, o);
  });
}
function Q(e, t, r) {
  (t[ma] ??= {})[e] = r;
}
function Mt(e) {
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
  var l = 0, i = jo === e && e[ma];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ma] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    nc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = it, v = rt;
    Fn(null), or(null);
    try {
      for (var h, g = []; o !== null && o !== t; ) {
        try {
          var w = o[ma]?.[a];
          w != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && w.call(o, e);
        } catch (x) {
          h ? g.push(x) : h = x;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let x of g)
          queueMicrotask(() => {
            throw x;
          });
        throw h;
      }
    } finally {
      e[ma] = t, delete e.currentTarget, Fn(d), or(v);
    }
  }
}
const Eu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Tu(e) {
  return (
    /** @type {string} */
    Eu?.createHTML(e) ?? e
  );
}
function di(e) {
  var t = vu("template");
  return t.innerHTML = Tu(e.replaceAll("<!>", "<!---->")), t.content;
}
function sa(e, t) {
  var r = (
    /** @type {Effect} */
    rt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function C(e, t) {
  var r = (t & Cl) !== 0, a = (t & jc) !== 0, s, o = !e.startsWith("<!>");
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
      sa(i, c);
    } else
      sa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Mu(e, t, r = "svg") {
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
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      sa(d, v);
    } else
      sa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function An(e, t) {
  return /* @__PURE__ */ Mu(e, t, "svg");
}
function $t(e = "") {
  {
    var t = hr(e + "");
    return sa(t, t), t;
  }
}
function Xn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = hr();
  return e.append(t, r), sa(t, r), e;
}
function y(e, t) {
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
function Au(e, t) {
  return Ru(e, t);
}
const Na = /* @__PURE__ */ new Map();
function Ru(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  du();
  var c = void 0, u = gu(() => {
    var d = r ?? t.appendChild(hr());
    Zc(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        _t({});
        var w = (
          /** @type {ComponentContext} */
          ln
        );
        o && (w.c = o), s && (a.$$events = s), js = l, c = e(g, a) || {}, js = !0, bt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var w = 0; w < g.length; w++) {
        var x = g[w];
        if (!v.has(x)) {
          v.add(x);
          var m = ku(x);
          for (const P of [t, document]) {
            var S = Na.get(P);
            S === void 0 && (S = /* @__PURE__ */ new Map(), Na.set(P, S));
            var k = S.get(x);
            k === void 0 ? (P.addEventListener(x, Ds, { passive: m }), S.set(x, 1)) : S.set(x, k + 1);
          }
        }
      }
    };
    return h(rs(ui)), Is.add(h), () => {
      for (var g of v)
        for (const m of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Na.get(m)
          ), x = (
            /** @type {number} */
            w.get(g)
          );
          --x == 0 ? (m.removeEventListener(g, Ds), w.delete(g), w.size === 0 && Na.delete(m)) : w.set(g, x);
        }
      Is.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Pu.set(c, u), c;
}
let Pu = /* @__PURE__ */ new WeakMap();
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
      tt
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
function J(e, t, r = !1) {
  var a = new ao(e), s = r ? Sr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Aa(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Cu = Symbol("NaN");
function zs(e, t, r) {
  var a = new ao(e);
  Aa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Cu), a.ensure(s, r);
  });
}
function rr(e, t) {
  return t;
}
function Lu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    jr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Fs(e, rs(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      fu(d), d.append(u), e.items.clear();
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
function ct(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Pl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(hr());
  }
  var d = null, v = /* @__PURE__ */ Zs(() => {
    var P = r();
    return (
      /** @type {V[]} */
      Vs(P) ? P : P == null ? [] : rs(P)
    );
  }), h, g = /* @__PURE__ */ new Map(), w = !0;
  function x(P) {
    (k.effect.f & Tn) === 0 && (k.pending.delete(P), k.fallback = d, Nu(k, h, l, t, a), d !== null && (h.length === 0 ? (d.f & ar) === 0 ? Va(d) : (d.f ^= ar, _a(d, null, l)) : jr(d, () => {
      d = null;
    })));
  }
  function m(P) {
    k.pending.delete(P);
  }
  var S = Aa(() => {
    h = /** @type {V[]} */
    n(v);
    for (var P = h.length, M = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      tt
    ), N = Zl(), D = 0; D < P; D += 1) {
      var W = h[D], z = a(W, D), R = w ? null : i.get(z);
      R ? (R.v && ra(R.v, W), R.i && ra(R.i, D), N && L.unskip_effect(R.e)) : (R = Ou(
        i,
        w ? l : zo ??= hr(),
        W,
        z,
        D,
        s,
        t,
        r
      ), w || (R.e.f |= ar), i.set(z, R)), M.add(z);
    }
    if (P === 0 && o && !d && (w ? d = On(() => o(l)) : (d = On(() => o(zo ??= hr())), d.f |= ar)), P > M.size && gc(), !w)
      if (g.set(L, M), N) {
        for (const [I, F] of i)
          M.has(I) || L.skip_effect(F.e);
        L.oncommit(x), L.ondiscard(m);
      } else
        x(L);
    n(v);
  }), k = { effect: S, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function va(e) {
  for (; e !== null && (e.f & zn) === 0; )
    e = e.next;
  return e;
}
function Nu(e, t, r, a, s) {
  var o = (a & Ac) !== 0, l = t.length, i = e.items, c = va(e.effect.first), u, d = null, v, h = [], g = [], w, x, m, S;
  if (o)
    for (S = 0; S < l; S += 1)
      w = t[S], x = s(w, S), m = /** @type {EachItem} */
      i.get(x).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(m));
  for (S = 0; S < l; S += 1) {
    if (w = t[S], x = s(w, S), m = /** @type {EachItem} */
    i.get(x).e, e.outrogroups !== null)
      for (const R of e.outrogroups)
        R.pending.delete(m), R.done.delete(m);
    if ((m.f & hn) !== 0 && (Va(m), o && (m.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
      if (m.f ^= ar, m === c)
        _a(m, null, r);
      else {
        var k = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), yr(e, d, m), yr(e, m, k), _a(m, k, r), d = m, h = [], g = [], c = va(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < g.length) {
          var P = g[0], M;
          d = P.prev;
          var L = h[0], N = h[h.length - 1];
          for (M = 0; M < h.length; M += 1)
            _a(h[M], P, r);
          for (M = 0; M < g.length; M += 1)
            u.delete(g[M]);
          yr(e, L.prev, N.next), yr(e, d, L), yr(e, N, P), c = P, d = N, S -= 1, h = [], g = [];
        } else
          u.delete(m), _a(m, c, r), yr(e, m.prev, m.next), yr(e, m, d === null ? e.effect.first : d.next), yr(e, d, m), d = m;
        continue;
      }
      for (h = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = va(c.next);
      if (c === null)
        continue;
    }
    (m.f & ar) === 0 && h.push(m), d = m, c = va(m.next);
  }
  if (e.outrogroups !== null) {
    for (const R of e.outrogroups)
      R.pending.size === 0 && (Fs(e, rs(R.done)), e.outrogroups?.delete(R));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var D = [];
    if (u !== void 0)
      for (m of u)
        (m.f & hn) === 0 && D.push(m);
    for (; c !== null; )
      (c.f & hn) === 0 && c !== e.fallback && D.push(c), c = va(c.next);
    var W = D.length;
    if (W > 0) {
      var z = (a & Pl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (S = 0; S < W; S += 1)
          D[S].nodes?.a?.measure();
        for (S = 0; S < W; S += 1)
          D[S].nodes?.a?.fix();
      }
      Lu(e, D, z);
    }
  }
  o && Un(() => {
    if (v !== void 0)
      for (m of v)
        m.nodes?.a?.apply();
  });
}
function Ou(e, t, r, a, s, o, l, i) {
  var c = (l & Tc) !== 0 ? (l & Rc) === 0 ? /* @__PURE__ */ lu(r, !1, !1) : Br(r) : null, u = (l & Mc) !== 0 ? Br(s) : null;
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
        /* @__PURE__ */ Ta(a)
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
  Aa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Sr);
}
const Iu = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Iu(),
  tasks: /* @__PURE__ */ new Set()
};
function fi() {
  const e = fr.now();
  fr.tasks.forEach((t) => {
    t.c(e) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(fi);
}
function Du(e) {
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
function ju(e) {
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
    const l = ju(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const zu = (e) => e;
function Fu(e, t, r) {
  var a = (
    /** @type {Effect} */
    rt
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
            var w = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            h.transform = h.transform ? `${h.transform} ${w}` : w;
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
  var s = (e & Oc) !== 0, o = (e & Ic) !== 0, l = s && o, i = (e & Dc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, h, g;
  function w() {
    return lr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var x = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = Ja(
        t,
        w(),
        g,
        1,
        () => {
          Oa(t, "introstart");
        },
        () => {
          Oa(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(P) {
      if (!o) {
        P?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Ja(
        t,
        w(),
        h,
        0,
        () => {
          Oa(t, "outrostart");
        },
        () => {
          Oa(t, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    rt
  );
  if ((m.nodes.t ??= []).push(x), s && js) {
    var S = i;
    if (!S) {
      for (var k = (
        /** @type {Effect | null} */
        m.parent
      ); k && (k.f & Sr) !== 0; )
        for (; (k = k.parent) && (k.f & Dn) === 0; )
          ;
      S = !k || (k.f & Kr) !== 0;
    }
    S && ca(() => {
      on(() => x.in());
    });
  }
}
function Ja(e, t, r, a, s, o) {
  var l = a === 1;
  if (oc(t)) {
    var i, c = !1;
    return Un(() => {
      if (!c) {
        var S = t({ direction: l ? "in" : "out" });
        i = Ja(e, S, r, a, s, o);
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
      abort: vn,
      deactivate: vn,
      reset: vn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = zu } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var w = Fo(d(0, 1));
    g.push(w, w);
  }
  var x = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var S = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - S, P = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), M = [];
    if (P > 0) {
      var L = !1;
      if (d)
        for (var N = Math.ceil(P / 16.666666666666668), D = 0; D <= N; D += 1) {
          var W = S + k * h(D / N), z = Fo(d(W, 1 - W));
          M.push(z), L ||= z.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), x = () => {
        var R = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return S + k * h(R / P);
      }, v && Du(() => {
        if (m.playState !== "running") return !1;
        var R = x();
        return v(R, 1 - R), !0;
      });
    }
    m = e.animate(M, { duration: P, fill: "forwards" }), m.onfinish = () => {
      x = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = vn);
    },
    deactivate: () => {
      o = vn;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => x()
  };
}
function Yt(e, t, r) {
  ca(() => {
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
function qu() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = vi(e)) && (a && (a += " "), a += t);
  return a;
}
function so(e) {
  return typeof e == "object" ? qu(e) : e ?? "";
}
const qo = [...` 	
\r\f \v\uFEFF`];
function Bu(e, t, r) {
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
function Hu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Bo(a)), s && (r += Bo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Oe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Ps]
  );
  if (l !== r || l === void 0) {
    var i = Bu(r, a, o);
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
function Et(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Cs]
  );
  if (s !== t) {
    var o = Hu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Cs] = t;
  } else a && (Array.isArray(a) ? (ds(e, r?.[0], a[0]), ds(e, r?.[1], a[1], "important")) : ds(e, r, a));
  return a;
}
function ba(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Vs(t))
      return qc();
    for (var a of e.options)
      a.selected = t.includes(Ho(a));
    return;
  }
  for (a of e.options) {
    var s = Ho(a);
    if (uu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Ia(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ba(e, e.__value);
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
  }), Ma(() => {
    t.disconnect();
  });
}
function Ho(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ku = Symbol("is custom element"), Yu = Symbol("is html"), Uu = vc ? "progress" : "PROGRESS";
function Xr(e, t) {
  var r = oo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Uu) || (e.value = t ?? "");
}
function Wu(e, t) {
  var r = oo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ve(e, t, r, a) {
  var s = oo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[fc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Gu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function oo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Rl] ??= {
      [Ku]: e.nodeName.includes("-"),
      [Yu]: e.namespaceURI === zc
    }
  );
}
var Ko = /* @__PURE__ */ new Map();
function Gu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ko.get(t);
  if (r) return r;
  Ko.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = rc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Tl(s);
  }
  return r;
}
function hi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Xc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = fs(e) ? vs(o) : o, r(o), tt !== null && a.add(tt), await Tr(), o !== (o = t())) {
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
  on(t) == null && e.value && (r(fs(e) ? vs(e.value) : e.value), tt !== null && a.add(tt)), ss(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        tt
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
var Xu = /* @__PURE__ */ new lo({
  box: "border-box"
});
function Hr(e, t, r) {
  var a = Xu.observe(e, () => r(e[t]));
  ca(() => (on(() => r(e[t])), a));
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
    rt
  );
  return ca(() => {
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
function Vu(e, t, r = t) {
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
  }), ca(s), Ma(() => {
    removeEventListener("scroll", s);
  });
}
function pi(e, t) {
  Gc(window, ["resize"], () => lr(() => t(window[e])));
}
function re(e, t, r, a) {
  var s = !0, o = (r & Lc) !== 0, l = (r & Nc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ka(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var h = Ir in e || dc in e;
    v = Qr(e, t)?.set ?? (h && t in e ? (M) => e[t] = M : void 0);
  }
  var g, w = !1;
  o ? [g, w] = Uc(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (yc(), v(g)));
  var x;
  if (x = () => {
    var M = (
      /** @type {V} */
      e[t]
    );
    return M === void 0 ? d() : (c = !0, M);
  }, (r & Cc) === 0)
    return x;
  if (v) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, L) {
        return arguments.length > 0 ? ((!L || m || w) && v(L ? x() : M), M) : x();
      })
    );
  }
  var S = !1, k = ((r & Pc) !== 0 ? ka : Zs)(() => (S = !1, x()));
  o && n(k);
  var P = (
    /** @type {Effect} */
    rt
  );
  return (
    /** @type {() => V} */
    (function(M, L) {
      if (arguments.length > 0) {
        const N = L ? n(k) : o ? xt(M) : M;
        return b(k, N), S = !0, i !== void 0 && (i = N), M;
      }
      return gr && S || (P.f & Tn) !== 0 ? k.v : n(k);
    })
  );
}
function pn(e) {
  ln === null && hc(), St(() => {
    const t = on(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Ju = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ju);
function Zu(e) {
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
  const r = await fetch(e + Zu(t));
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
const Lt = {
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
function Qu() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function $u(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Uo = ["B", "KB", "MB", "GB", "TB"];
function Mn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Uo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Uo[r]}`;
}
function nt(e) {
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
const ed = new Intl.DateTimeFormat(void 0, { month: "long", year: "numeric" }), td = new Intl.DateTimeFormat(void 0, { month: "short", year: "numeric" });
function io(e, t = !1) {
  if (!e) return "No date";
  const [r, a] = e.split("-").map(Number);
  return (t ? td : ed).format(new Date(r, a - 1));
}
const nd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "long" }), rd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ad = new Intl.DateTimeFormat(void 0, { weekday: "long" });
function Wo(e, t = !1) {
  if (!e) return { name: "No date", weekday: "" };
  const [r, a, s] = e.split("-").map(Number), o = new Date(r, a - 1, s);
  return { name: (t ? rd : nd).format(o), weekday: ad.format(o) };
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
}, qs = (e) => `/api/import/t/${e.s}.webp`, sd = (e) => `/api/import/p/${e.s}.webp`, od = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Za = (e) => od[e.hint], gi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Bs = (e) => e ? Fr(e) : "No reliable date";
function ld(e) {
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
const Hs = (e, t, r = t + "s") => `${nt(e)} ${e === 1 ? t : r}`, Ks = (e, t) => [e && Hs(e, "photo"), t && Hs(t, "video")].filter(Boolean).join(" and "), Ys = "http://www.w3.org/2000/svg", Cr = {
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
}, id = [
  { dark: "tint", light: "tintLight", base: Cr },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], Us = /* @__PURE__ */ new Set();
let Yn = { ...vr };
function cd() {
  return Yn;
}
function ps(e) {
  Yn = fd(e), co();
  for (const t of Us) t(Yn);
  return Yn;
}
function ud(e) {
  return Us.add(e), () => Us.delete(e);
}
function wa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function dd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: en(wa(e.r, t.r), 0, 255),
    g: en(wa(e.g, t.g), 0, 255),
    b: en(wa(e.b, t.b), 0, 255),
    a: en(wa(e.a, t.a), 0, 1)
  };
}
function fd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(vr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = dd(t[a], s) : r[a] = wa(t[a], s);
  return r;
}
function Cn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ot(a, 3)})`;
}
function Ot(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Xo(e, t) {
  const r = 0.4 + en(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - en(t, 0, 100) / 100) };
}
function Vo(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? en(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return en(o ** (0.1 + en(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const vd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function hd(e, t, r) {
  const a = en(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const w = g / u * (Math.PI / 2);
    d.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const v = [], h = (g, w, x, m) => {
    let S = Math.atan2(g, -w);
    S < 0 && (S += Math.PI * 2);
    let k = Math.atan2(m, x);
    k < 0 && (k += Math.PI * 2);
    const P = Ot(Vo(k, r), 3);
    v.push(`rgba(255, 255, 255, ${P}) ${Ot(S / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, w, x] of vd)
    for (let m = 0; m <= u; m++) {
      const [S, k] = d[x ? u - m : m];
      h(g * (i + S), w * (c + k), g * S ** (a - 1), -w * k ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ot(Vo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function co() {
  const e = Yn, t = document.documentElement.style, r = Xo(e.refFresnelRange, e.refFresnelHardness), a = Xo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ot(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ot(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Cn(e.tint)), t.setProperty("--glass-tint-light", Cn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Cn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Cn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Cn(e.control)), t.setProperty("--glass-ctl-light", Cn(e.controlLight)), t.setProperty("--glass-text-dark", Cn(e.ink)), t.setProperty("--glass-text-light", Cn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Cn(e.tally)), t.setProperty("--glass-tint-tally-light", Cn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Cn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Cn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ot(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ot(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ot(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ot(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ot(e.shadowX)}px ${Ot(-e.shadowY)}px ${Ot(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ot(en(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ot(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ot(Math.log2(en(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ot(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ot(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ot(en(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ot(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ot(a.blur)}px`);
}
function en(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function pd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const gd = 0.75;
function md(e, t, r) {
  const a = e / 2, s = t / 2, o = en(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (h, g) => pd(h - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, w = Math.asin(en(g * g, 0, 1)), x = Math.asin(en(Math.sin(w) / c, 0, 1));
    v[h] = Math.tan(w - x) * i;
  }
  return (h, g) => {
    const w = Math.max(-u(h, g), gd);
    if (w >= i) return null;
    const x = v[Math.round(w / i * d)];
    if (x === 0) return null;
    const m = 0.75, S = u(h + m, g) - u(h - m, g), k = u(h, g + m) - u(h, g - m), P = Math.hypot(S, k);
    if (P === 0) return null;
    const M = -x / P;
    return { dx: S * M, dy: k * M };
  };
}
function _d(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let x = 0; x < o; x++)
    for (let m = 0; m < s; m++) {
      const S = a((m + 0.5) / r, (x + 0.5) / r);
      if (!S) continue;
      const k = x * s + m;
      v[k] = S.dx, h[k] = S.dy;
      const P = Math.hypot(S.dx, S.dy);
      P > g && (g = P);
    }
  const w = g > 0 ? 127 / g : 0;
  for (let x = 0; x < d; x++) {
    const m = x * 4;
    u[m] = 128 + en(Math.round(v[x] * w), -127, 127), u[m + 1] = 128 + en(Math.round(h[x] * w), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const gs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ms(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ot(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const bd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Ur = null, wd = 0;
function yd() {
  if (Ur) return Ur;
  const e = document.createElementNS(Ys, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Ur = document.createElementNS(Ys, "defs"), e.appendChild(Ur), document.body.appendChild(e), Ur.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${bd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Ur;
}
function Ut(e) {
  const t = `glass-refract-${++wd}`, r = document.createElementNS(Ys, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), yd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Yn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Yn.blurEdge ? d : "");
  }
  function h() {
    const M = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return M.endsWith("px") ? { ...Yn, shapeRadius: Number.parseFloat(M) } : Yn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", hd(a, s, h()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const M = h(), L = _d(a, s, o, md(a, s, M)), N = M.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + ms(L.scale * (1 + N), gs[0], "r") + ms(L.scale, gs[1], "g") + ms(L.scale * (1 - N), gs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const D = getComputedStyle(e).backdropFilter.includes("url(");
    D || (d = "", v()), e.classList.toggle("bends", D), u = c.map((W) => Yn[W]).join(" ");
  }
  function x() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const m = new ResizeObserver(([M]) => {
    const L = M.borderBoxSize?.[0], N = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(M.contentRect.width), h: Math.round(M.contentRect.height) };
    N.w === a && N.h === s || (a = N.w, s = N.h, g(), x());
  });
  m.observe(e);
  let S = null;
  function k() {
    S?.removeEventListener("change", k), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", k), x();
  }
  k();
  const P = ud(() => {
    g(), c.map((M) => Yn[M]).join(" ") !== u ? x() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), m.disconnect(), S.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var xd = /* @__PURE__ */ C('<h2 class="svelte-6fjrsh"> </h2>'), kd = /* @__PURE__ */ C("<section><!> <!></section>");
function uo(e, t) {
  let r = re(t, "title", 3, ""), a = re(t, "middle", 3, !1);
  var s = kd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = xd(), v = f(d);
      j(() => O(v, r())), y(u, d);
    };
    J(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  os(c, () => t.children), Yt(s, (u) => Ut?.(u)), j(() => o = Oe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(e, s);
}
var Sd = /* @__PURE__ */ C('<span class="where svelte-7wjaef"> </span>'), Ed = /* @__PURE__ */ An('<path d="m15 25 6.5 6.5L34 18"></path>'), Td = /* @__PURE__ */ An('<path d="M24 14v13M24 33.5v.1"></path>'), Md = /* @__PURE__ */ C(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Ad = /* @__PURE__ */ C(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Rd = /* @__PURE__ */ C('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Pd = /* @__PURE__ */ C('<li class="dim svelte-7wjaef"> </li>'), Cd = /* @__PURE__ */ C('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Ld = /* @__PURE__ */ C('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Nd = /* @__PURE__ */ C('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Od(e, t) {
  _t(t, !0);
  const r = (i) => {
    var c = Sd(), u = f(c);
    j(
      (d) => {
        ve(c, "title", t.batch.source), O(u, d);
      },
      [() => ls(t.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      Ks(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Mn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && nt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && nt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && nt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && nt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && nt(n(s))
    ]
  ].filter((i) => i[1]));
  uo(e, {
    middle: !0,
    children: (i, c) => {
      var u = Nd(), d = Xe(u);
      let v;
      var h = p(f(d));
      {
        var g = (W) => {
          var z = Ed();
          y(W, z);
        }, w = (W) => {
          var z = Td();
          y(W, z);
        };
        J(h, (W) => {
          n(a).complete ? W(g) : W(w, -1);
        });
      }
      var x = p(d, 2);
      {
        var m = (W) => {
          var z = Md(), R = p(Xe(z), 2), I = p(f(R));
          r(I), y(W, z);
        }, S = (W) => {
          var z = Ad(), R = p(Xe(z), 2), I = f(R);
          r(I), y(W, z);
        }, k = (W) => {
          var z = Cd(), R = p(Xe(z), 2), I = f(R), F = p(I);
          r(F);
          var G = p(F), le = p(R, 2), ke = f(le);
          ct(ke, 17, () => n(a).problems, ($) => $.name + $.why, ($, we) => {
            var de = Rd(), se = f(de), Ae = f(se), K = p(se, 2), pe = f(K);
            j(() => {
              O(Ae, n(we).name), O(pe, n(we).why);
            }), y($, de);
          });
          var ae = p(ke, 2);
          {
            var ne = ($) => {
              var we = Pd(), de = f(we);
              j((se) => O(de, `and ${se ?? ""} more`), [
                () => nt(n(a).problem_count - n(a).problems.length)
              ]), y($, we);
            };
            J(ae, ($) => {
              n(a).problem_count > n(a).problems.length && $(ne);
            });
          }
          j(
            ($) => {
              O(I, `${$ ?? ""} in `), O(G, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Hs(n(a).problem_count, "file")]
          ), y(W, z);
        };
        J(x, (W) => {
          n(a).complete ? W(m) : n(a).checked ? W(k, -1) : W(S, 1);
        });
      }
      var P = p(x, 2);
      ct(P, 21, () => n(l), ([W, z]) => W, (W, z) => {
        var R = /* @__PURE__ */ q(() => Or(n(z), 2));
        let I = () => n(R)[0], F = () => n(R)[1];
        var G = Ld(), le = f(G), ke = f(le), ae = p(le), ne = f(ae);
        j(() => {
          O(ke, I()), O(ne, F());
        }), y(W, G);
      });
      var M = p(P, 2), L = f(M), N = p(L, 2), D = f(N);
      j(() => {
        v = Oe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), O(D, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Q("click", L, function(...W) {
        t.onread?.apply(this, W);
      }), Q("click", N, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), bt();
}
Mt(["click"]);
const Id = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function mi(e) {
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
  const o = ha(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Id[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ha(d)[ha(d).indexOf(t) + u];
    else if (d) {
      const v = ha(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? ha(h) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ha(e) {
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
var Dd = /* @__PURE__ */ C('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), jd = /* @__PURE__ */ C('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function _i(e, t) {
  _t(t, !0);
  let r = re(t, "items", 19, () => []), a = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  St(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), pn(() => {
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
  var c = jd();
  Tt("pointerdown", Qt, (d) => n(s) && !n(s).contains(d.target) && a()()), Tt("scroll", Qt, () => a()()), Tt("blur", Qt, () => a()()), Tt("keydown", Qt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ct(c, 21, r, (d) => d.label, (d, v) => {
    var h = Dd(), g = f(h), w = f(g);
    j(() => O(w, n(v).label)), Q("click", h, () => i(n(v))), y(d, h);
  }), cn(c, (d) => b(s, d), () => n(s)), Yt(c, (d) => Ut?.(d)), j(() => u = Et(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    mi?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), Mr(1, c, () => Qa, () => ({ duration: 140 })), Mr(2, c, () => Qa, () => ({ duration: 90 })), y(e, c), bt();
}
Mt(["keydown", "contextmenu", "click"]);
var zd = /* @__PURE__ */ C('<button class="menu svelte-boz1c"> </button>'), Fd = /* @__PURE__ */ C('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function _s(e, t) {
  _t(t, !0);
  let r = re(t, "no", 3, "Keep reviewing"), a = re(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  St(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Fd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  os(u, () => t.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (m) => {
      var S = zd(), k = f(S);
      j(() => O(k, r())), Q("click", S, function(...P) {
        t.onno?.apply(this, P);
      }), y(m, S);
    };
    J(v, (m) => {
      r() && m(h);
    });
  }
  var g = p(v, 2);
  let w;
  var x = f(g);
  Yt(o, (m) => Ut?.(m)), cn(o, (m) => b(s, m), () => n(s)), j(() => {
    ve(o, "aria-label", t.title), O(c, t.title), w = Oe(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), O(x, t.yes);
  }), Tt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), Q("click", o, (m) => m.target === n(s) && t.onno()), Q("keydown", o, (m) => m.stopPropagation()), Q("click", g, function(...m) {
    t.onyes?.apply(this, m);
  }), y(e, o), bt();
}
Mt(["click", "keydown"]);
const Rr = 236, qd = 300, Jr = 6, Ba = 8, Ws = 12, Bd = 42, Jo = 58, bi = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function wi(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: gi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Hd(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Zo(r, s, a, t)), s = [];
  }, l = wi(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Jo, indices: u }), a += Jo;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Pr([v], t) < Rr * 0.8) {
        o();
        const w = [[]];
        for (const m of d.items)
          Pr([{ unit: d, items: w.at(-1) }], t) <= Rr && w.push([]), w.at(-1).push(m);
        const x = Pr([{ unit: d, items: w[0] }], t);
        w.forEach((m, S) => {
          const k = S === w.length - 1;
          a = Zo(r, [{ unit: d, items: m, first: !S, last: k }], a, t, x);
        });
        continue;
      }
      const h = Pr(s, t), g = Pr([...s, v], t);
      s.length && g < Rr && Rr / g > h / Rr && o(), s.push(v), Pr(s, t) <= Rr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ea = (e) => e.unit.items.length > 1;
function yi(e, t) {
  return ea(e) || ea(t) ? Ws : Jr;
}
function Pr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Jr * (s.items.length - 1) + (ea(s) ? Ba * 2 : 0), o && (r -= yi(e[o - 1], s));
    for (const l of s.items) a += bi(l);
  }), a ? r / a : 1 / 0;
}
function Zo(e, t, r, a, s = 0) {
  const o = Pr(t, a), l = s ? Math.min(o, s) : o <= qd ? o : Rr, i = Math.round(l), c = t.some(ea), { first: u, last: d } = t[0], v = c && u ? Bd : 0, h = d ? Ba : Jr;
  c && e.at(-1)?.panels?.length === 0 && (r += Ws - Jr);
  const g = [], w = [];
  let x = 0;
  t.forEach((S, k) => {
    k && (x += yi(t[k - 1], S));
    const P = Math.round(x);
    if (ea(S) && (x += Ba), S.items.forEach((M, L) => {
      L && (x += Jr);
      const N = Math.round(x);
      x += bi(M) * l, g.push({ index: M.index, twin: M.twin, x: N, y: v, w: Math.round(x) - N, h: i });
    }), ea(S)) {
      x += Ba;
      const { g: M, size: L } = S.unit, N = s ? a : Math.round(x) - P;
      w.push({ g: M, size: L, x: P, w: N, h: v + i + h, label: u, last: d });
    }
  });
  const m = v + i + (c ? h : 0);
  return e.push({ top: r, height: m, tiles: g, panels: w }), r + m + (c ? d ? Ws : 0 : Jr);
}
function Kd(e, t, r) {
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
function Yd(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function bs(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ha = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function xi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Ud = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Qo(e, t, r, a = xi(t)) {
  const s = t.filter((l) => Ha[e].has(l, a, r)), o = wi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Wd(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ki(e) {
  try {
    const t = Uint8Array.from(atob(e), (F) => F.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, x = 0;
    const m = (F, G, le) => {
      const ke = [];
      for (let ae = 0; ae < G; ae++)
        for (let ne = ae ? 0 : 1; ne * G < F * (G - ae); ne++) {
          const $ = t[w + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          ke.push(($ / 7.5 - 1) * le);
        }
      return ke;
    }, S = m(h, g, i), k = m(3, 3, u * 1.25), P = m(3, 3, d * 1.25), M = h / g, L = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), N = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), D = document.createElement("canvas");
    D.width = L, D.height = N;
    const W = D.getContext("2d", { willReadFrequently: !0 }), z = W.createImageData(L, N), R = [], I = [];
    for (let F = 0, G = 0; F < N; F++)
      for (let le = 0; le < L; le++, G += 4) {
        let ke = s, ae = o, ne = l;
        for (let se = 0; se < h; se++) R[se] = Math.cos(Math.PI / L * (le + 0.5) * se);
        for (let se = 0; se < g; se++) I[se] = Math.cos(Math.PI / N * (F + 0.5) * se);
        for (let se = 0, Ae = 0; se < g; se++)
          for (let K = se ? 0 : 1; K * g < h * (g - se); K++, Ae++)
            ke += S[Ae] * R[K] * I[se] * 2;
        for (let se = 0, Ae = 0; se < 3; se++)
          for (let K = se ? 0 : 1; K < 3 - se; K++, Ae++) {
            const pe = R[K] * I[se] * 2;
            ae += k[Ae] * pe, ne += P[Ae] * pe;
          }
        const $ = ke - 2 / 3 * ae, we = (3 * ke - $ + ne) / 2, de = we - ne;
        z.data[G] = Math.max(0, Math.min(255, Math.round(255 * we))), z.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * de))), z.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * $))), z.data[G + 3] = 255;
      }
    return W.putImageData(z, 0, 0), D.toDataURL();
  } catch {
    return null;
  }
}
var Gd = /* @__PURE__ */ C("<span> </span>"), Xd = /* @__PURE__ */ C('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Vd = /* @__PURE__ */ C('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Jd(e, t) {
  _t(t, !0);
  const r = /* @__PURE__ */ q(() => [
    t.best && "Best",
    Za(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Vd();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  ct(c, 20, () => n(r), (g) => g, (g, w) => {
    var x = Gd();
    let m;
    var S = f(x);
    j(
      (k) => {
        m = Oe(x, 1, "svelte-1q5l86f", null, m, k), O(S, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Za(t.shot) })
      ]
    ), y(g, x);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var w = $t("Discard");
      y(g, w);
    }, h = (g) => {
      var w = Xd(), x = Xe(w), m = f(x);
      j(() => O(m, t.shot.old ? "Turned down before" : "Discarded")), y(g, w);
    };
    J(d, (g) => {
      t.kept ? g(v) : g(h, -1);
    });
  }
  j(
    (g, w) => {
      s = Oe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(a, "data-shot", t.shot.s), ve(a, "data-at", t.box.index), o = Et(a, "", o, g), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", w), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${ki(t.shot.th)})` : null
      }),
      () => qs(t.shot)
    ]
  ), Q("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Q("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Q("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(e, a), bt();
}
Mt(["contextmenu", "click"]);
const Si = "photos.theme", Ei = "dark";
function Ti() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ei;
}
function Zd() {
  const e = localStorage.getItem(Si), t = e === "dark" || e === "light" ? e : Ei;
  return document.documentElement.dataset.theme = t, t;
}
function Mi(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Si, e), e;
}
var Qd = /* @__PURE__ */ An('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), $d = /* @__PURE__ */ An('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), ef = /* @__PURE__ */ C('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gs(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ V(xt(Ti()));
  const a = /* @__PURE__ */ q(() => n(r) === "dark" ? "White background" : "Black background");
  var s = ef(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Qd();
      y(u, d);
    }, c = (u) => {
      var d = $d();
      y(u, d);
    };
    J(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    ve(s, "title", n(a)), ve(s, "aria-label", n(a));
  }), Q("click", s, () => b(r, Mi(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), bt();
}
Mt(["click"]);
var tf = /* @__PURE__ */ C('<h1 class="svelte-1i8pk67">Add photos</h1>'), nf = /* @__PURE__ */ C('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ai(e, t) {
  _t(t, !0);
  let r = re(t, "children", 3, void 0), a = re(t, "wide", 3, !1), s = re(t, "height", 15, 0);
  var o = nf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), v = f(d);
  {
    var h = (m) => {
      var S = Xn(), k = Xe(S);
      os(k, r), y(m, S);
    }, g = (m) => {
      var S = tf();
      y(m, S);
    };
    J(v, (m) => {
      r() ? m(h) : m(g, -1);
    });
  }
  var w = p(d, 2), x = f(w);
  Gs(x, {}), Yt(i, (m) => Ut?.(m)), ca(() => Hr(i, "clientHeight", s)), j(() => l = Oe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Q("click", u, () => location.assign("/")), y(e, o), bt();
}
Mt(["click"]);
var rf = /* @__PURE__ */ C('<span class="hint svelte-nogjv9"> </span>'), af = /* @__PURE__ */ C('<img alt="" decoding="sync" draggable="false"/>'), sf = /* @__PURE__ */ C('<figcaption class="svelte-nogjv9">New</figcaption>'), of = /* @__PURE__ */ C('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), lf = /* @__PURE__ */ C('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), cf = /* @__PURE__ */ C('<span class="best svelte-nogjv9">Best</span> ', 1), uf = /* @__PURE__ */ C('<span class="which svelte-nogjv9"><!> alike</span>'), df = /* @__PURE__ */ C('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ff = /* @__PURE__ */ C('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function vf(e, t) {
  _t(t, !0);
  const r = 15, a = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => n(a).twin ?? t.group.find((H) => H.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const H = t.members.findIndex((De) => De.g === n(a).g), ge = t.members.filter((De) => De.g === n(a).g).length, _e = ge > r ? t.index : H + Math.floor((ge - 1) / 2), Fe = Math.max(0, Math.min(_e - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Fe, Fe + r).map((De, Ne) => ({ item: De, at: Fe + Ne }));
  }), l = /* @__PURE__ */ q(() => t.members.map((H, ge) => ({ item: H, at: ge })).filter(({ item: H, at: ge }) => Math.abs(ge - t.index) < 2 || H.g === n(a).g && Math.abs(ge - t.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(H) {
    if (!H.w || !H.h) return { w: n(i), h: n(c) };
    const ge = Math.min(n(i) / H.w, n(c) / H.h);
    return { w: Math.round(H.w * ge), h: Math.round(H.h * ge) };
  }
  let d = /* @__PURE__ */ V(null);
  St(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ V(null);
  St(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = ff(), g = f(h), w = f(g), x = f(w), m = p(w, 2), S = f(m), k = p(m, 2);
  {
    var P = (H) => {
      var ge = rf(), _e = f(ge);
      j((Fe) => O(_e, Fe), [() => Za(n(a))]), y(H, ge);
    }, M = /* @__PURE__ */ q(() => Za(n(a)));
    J(k, (H) => {
      n(M) && H(P);
    });
  }
  var L = p(k, 4), N = f(L), D = p(L, 2);
  Yt(D, (H) => Ut?.(H));
  var W = p(g, 2), z = f(W);
  Yt(z, (H) => Ut?.(H));
  var R = p(z, 2);
  let I;
  var F = f(R);
  ct(F, 21, () => n(l), ({ item: H, at: ge }) => H.s, (H, ge) => {
    let _e = () => n(ge).item, Fe = () => n(ge).at;
    const De = /* @__PURE__ */ q(() => u(_e()));
    var Ne = af();
    let Ce, We;
    j(
      (qe, Ge) => {
        ve(Ne, "src", qe), Ce = Oe(Ne, 1, "svelte-nogjv9", null, Ce, { now: Fe() === t.index }), We = Et(Ne, "", We, Ge);
      },
      [
        () => sd(_e()),
        () => ({
          width: `${n(De).w ?? ""}px`,
          height: `${n(De).h ?? ""}px`,
          "background-image": `url(${qs(_e()) ?? ""})`
        })
      ]
    ), y(H, Ne);
  });
  var G = p(F, 2);
  {
    var le = (H) => {
      var ge = sf();
      y(H, ge);
    };
    J(G, (H) => {
      n(s) && H(le);
    });
  }
  var ke = p(R, 2);
  {
    var ae = (H) => {
      const ge = /* @__PURE__ */ q(() => u(n(s)));
      var _e = of(), Fe = f(_e), De = f(Fe);
      let Ne;
      var Ce = p(Fe, 2), We = f(Ce);
      j(
        (qe) => {
          ve(De, "src", `/d/${n(s).s ?? ""}.webp`), Ne = Et(De, "", Ne, {
            width: `${n(ge).w ?? ""}px`,
            height: `${n(ge).h ?? ""}px`
          }), O(We, `Already in your library${qe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Bs(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(H, _e);
    };
    J(ke, (H) => {
      n(s) && H(ae);
    });
  }
  var ne = p(ke, 2);
  Yt(ne, (H) => Ut?.(H));
  var $ = p(W, 2), we = f($);
  ct(we, 21, () => n(o), ({ item: H, at: ge }) => H.s, (H, ge) => {
    let _e = () => n(ge).item, Fe = () => n(ge).at;
    var De = lf();
    let Ne;
    var Ce = f(De);
    j(
      (We) => {
        Ne = Oe(De, 1, "small svelte-nogjv9", null, Ne, {
          now: Fe() === t.index,
          out: !t.kept[_e().s],
          linked: Fe() > 0 && t.members[Fe() - 1].g === _e().g
        }), ve(De, "aria-label", _e().files[0]), ve(Ce, "src", We);
      },
      [() => qs(_e())]
    ), Q("click", De, () => t.ongo(Fe() - t.index)), y(H, De);
  }), cn(we, (H) => b(v, H), () => n(v));
  var de = p(we, 2), se = f(de);
  {
    var Ae = (H) => {
      var ge = uf(), _e = f(ge);
      {
        var Fe = (Ne) => {
          var Ce = cf(), We = p(Xe(Ce));
          j(() => O(We, ` of ${t.group.length ?? ""}`)), y(Ne, Ce);
        }, De = (Ne) => {
          var Ce = $t();
          j((We) => O(Ce, `${We ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), y(Ne, Ce);
        };
        J(_e, (Ne) => {
          t.best ? Ne(Fe) : Ne(De, -1);
        });
      }
      y(H, ge);
    };
    J(se, (H) => {
      t.group.length > 1 && H(Ae);
    });
  }
  var K = p(se, 2);
  let pe;
  var Le = f(K), be = p(K, 2), xe = f(be), Te = p(xe), ye = f(Te), ce = p(be, 2);
  {
    var he = (H) => {
      var ge = df();
      Q("click", ge, function(..._e) {
        t.onbest?.apply(this, _e);
      }), y(H, ge);
    };
    J(ce, (H) => {
      t.group.length > 1 && H(he);
    });
  }
  Yt(de, (H) => Ut?.(H)), cn(h, (H) => b(d, H), () => n(d)), j(
    (H, ge, _e, Fe) => {
      ve(h, "aria-label", n(a).files[0]), O(x, H), O(S, `${ge ?? ""}${_e ?? ""} · ${Fe ?? ""}`), O(N, `${t.index + 1} of ${t.members.length ?? ""}`), z.disabled = t.index === 0, I = Oe(R, 1, "svelte-nogjv9", null, I, { out: !t.kept[n(a).s] }), ne.disabled = t.index === t.members.length - 1, pe = Oe(K, 1, "state svelte-nogjv9", null, pe, { gone: !t.kept[n(a).s] }), O(Le, t.kept[n(a).s] ? "Keeping" : "Discarded"), O(xe, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), O(ye, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Bs(gi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Mn(n(a).bytes)
    ]
  ), Tt("cancel", h, (H) => {
    H.preventDefault(), t.onclose();
  }), Tt("wheel", h, (H) => H.preventDefault()), Q("click", D, function(...H) {
    t.onclose?.apply(this, H);
  }), Q("click", z, () => t.ongo(-1)), Hr(F, "clientWidth", (H) => b(i, H)), Hr(F, "clientHeight", (H) => b(c, H)), Q("click", ne, () => t.ongo(1)), Q("click", be, function(...H) {
    t.onflip?.apply(this, H);
  }), y(e, h), bt();
}
Mt(["click"]);
var hf = /* @__PURE__ */ C('<button> <span class="size svelte-1bn1j5r"> </span></button>'), pf = /* @__PURE__ */ C('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), gf = /* @__PURE__ */ C('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), mf = /* @__PURE__ */ C("<div><!></div>"), _f = /* @__PURE__ */ C('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), bf = /* @__PURE__ */ C('<div class="row svelte-1bn1j5r"><!> <!></div>'), wf = /* @__PURE__ */ C('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), yf = /* @__PURE__ */ C('<p class="empty svelte-1bn1j5r"> </p>'), xf = /* @__PURE__ */ C('<p class="error svelte-1bn1j5r" role="alert"> </p>'), kf = /* @__PURE__ */ C('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), $o = /* @__PURE__ */ C("<li> </li>"), Sf = /* @__PURE__ */ C('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Ef = /* @__PURE__ */ C("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Tf = /* @__PURE__ */ C('<kbd class="svelte-1bn1j5r"> </kbd>'), Mf = /* @__PURE__ */ C('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Af = /* @__PURE__ */ C('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Rf = /* @__PURE__ */ C('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Pf(e, t) {
  _t(t, !0);
  let r = re(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(xt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ V(!1), w = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), x = /* @__PURE__ */ V([]), m = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ V(0), k = /* @__PURE__ */ V(0), P = /* @__PURE__ */ V(800), M = /* @__PURE__ */ V(56);
  const L = /* @__PURE__ */ q(() => xi(n(s))), N = /* @__PURE__ */ q(() => new Set([...n(L).values()].filter((_) => _.length > 1).map((_) => bs(_).s))), D = /* @__PURE__ */ q(() => Hd(n(u), n(S))), W = /* @__PURE__ */ q(() => n(D).rows.filter((_) => _.top + _.height > n(k) - a && _.top < n(k) + n(P) + a)), z = /* @__PURE__ */ q(() => {
    const _ = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const T of n(s))
      n(o)[T.s] ? (_.keeping += 1, _.bytes += T.bytes, T.k === "video" && (_.videos += 1)) : T.old || (_.discarding += 1);
    return _;
  }), R = /* @__PURE__ */ q(() => Ks(n(z).keeping - n(z).videos, n(z).videos)), I = /* @__PURE__ */ q(() => Object.keys(Ha).map((_) => [
    _,
    n(s).reduce((T, X) => T + (Ha[_].has(X, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function F() {
    try {
      b(s, Ud((await Nn.shots()).shots)), b(o, Object.fromEntries(n(s).map((_) => [_.s, _.keep])), !0), n(l) ? b(u, Qo(n(c), n(s), n(o))) : await ae(le.view ?? n(c)), b(l, !0);
    } catch (_) {
      b(i, _.message, !0);
    }
  }
  const G = "photos.import.places";
  let le = {};
  const ke = () => {
    n(l) && (le = {
      ...le,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(le)));
  };
  pn(() => {
    const _ = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    _.of === t.batch.created_at && (le = _), F();
  });
  async function ae(_) {
    ke();
    const T = _ === n(c) && n(l) ? 0 : le[_] ?? 0;
    b(c, _, !0), b(u, Qo(_, n(s), n(o), n(L))), b(d, 0), b(v, h = !1, !0), await Tr(), scrollTo(0, T);
  }
  let ne = Promise.resolve();
  function $(_) {
    for (const [T, X] of _) n(o)[T] = X;
    ne = ne.then(async () => {
      try {
        for (const T of [!0, !1]) {
          const X = _.filter((ie) => ie[1] === T).map((ie) => ie[0]);
          X.length && await Nn.choose(T ? "keep" : "discard", X);
        }
        b(i, "");
      } catch (T) {
        await F(), b(i, `That was not saved. ${T.message}`);
      }
    });
  }
  function we(_) {
    const T = _.filter(([X, ie]) => n(o)[X.s] !== ie).map(([X, ie]) => [X.s, ie]);
    return T.length ? (b(x, [
      ...n(x),
      T.map(([X, ie]) => [X, !ie])
    ]), $(T), !0) : !1;
  }
  function de() {
    const _ = n(x).at(-1);
    if (!_) return;
    b(x, n(x).slice(0, -1)), $(_);
    const T = n(u).findIndex((X) => X.s === _[0][0]);
    T >= 0 && Le(T);
  }
  const se = (_, T) => we(n(L).get(_).map((X) => [X, T]));
  function Ae(_) {
    const T = bs(n(L).get(_));
    we(n(L).get(_).map((X) => [X, X === T])), n(g) && n(u).includes(T) && Le(n(u).indexOf(T));
  }
  function K(_) {
    b(d, _, !0), h = b(g, !0);
  }
  function pe(_) {
    const T = [
      { label: "Open", run: () => K(n(u).indexOf(_)) },
      {
        label: n(o)[_.s] ? "Discard" : "Keep",
        run: () => we([[_, !n(o)[_.s]]])
      }
    ];
    return n(L).get(_.g).length < 2 ? T : [
      ...T,
      {
        label: "Keep only the best alike",
        run: () => Ae(_.g)
      },
      { label: "Keep all alike", run: () => se(_.g, !0) },
      { label: "Discard all alike", run: () => se(_.g, !1) }
    ];
  }
  async function Le(_) {
    b(d, Math.min(Math.max(_, 0), n(u).length - 1), !0), b(v, h = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Tr();
    const T = be(n(d));
    if (!T) return;
    const X = n(M) + 30;
    T.top < scrollY ? scrollTo({ top: T.top - 12 }) : T.top + T.height + X > scrollY + innerHeight - 90 && scrollTo({ top: T.top + T.height + X - innerHeight + 90 });
  }
  const be = (_) => n(D).rows.find((T) => T.tiles?.some((X) => X.index === _));
  function xe() {
    const _ = be(n(d)), T = _ && _.top + n(M) + 30 - scrollY;
    return h && _ && T + _.height > n(M) && T < innerHeight;
  }
  function Te(_) {
    if (!_.movementX && !_.movementY) return;
    const T = _.target.closest("[data-shot]");
    T && (b(d, Number(T.dataset.at), !0), h = !0, b(v, !1));
  }
  function ye(_) {
    if (n(w) || n(m) || !n(u).length || _.altKey || _.metaKey) return;
    const T = _.key.length === 1 ? _.key.toLowerCase() : _.key, X = n(u)[n(d)];
    if (_.ctrlKey) {
      if (T !== "z") return;
      de();
    } else if (T === "Escape") b(g, !1);
    else if (T === "?") b(w, "keys");
    else if (T === "u") de();
    else {
      if ((T === "Enter" || T === " ") && _.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ce.has(T)) {
        if (!n(g) && !xe()) Le(H());
        else if (n(g) && (T === "ArrowUp" || T === "ArrowDown"))
          Le(Yd(n(u), n(d), T === "ArrowDown" ? 1 : -1));
        else if (T.startsWith("Arrow")) Le(Kd(n(D).rows, n(d), T));
        else if (T === "Enter" || T === " ")
          b(g, !n(g)), b(v, !0);
        else if (T === "a") se(X.g, !0);
        else if (T === "b") Ae(X.g);
        else if (T === "k") we([[X, !0]]);
        else if ((T === "x" || T === "Delete") && _.shiftKey) se(X.g, !1);
        else if (T === "x" || T === "Delete") {
          const ie = n(o)[X.s];
          we([[X, !ie]]), ie && n(g) && Le(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !_.ctrlKey && T.length === 1 && b(v, h, !0), _.preventDefault();
  }
  const ce = /* @__PURE__ */ new Set([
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
  function he(_) {
    const T = _.filter((X) => n(u)[X].k === "video").length;
    return Ks(_.length - T, T);
  }
  function H() {
    return n(D).rows.find((T) => T.tiles?.some((X) => X.index !== void 0) && T.top >= scrollY)?.tiles.find((T) => T.index !== void 0).index ?? 0;
  }
  function ge(_) {
    const T = n(L).get(_.g), X = T.filter((Re) => n(o)[Re.s]), ie = _.size < T.length ? `${_.size} of ${T.length} alike` : `${T.length} alike`;
    return {
      several: T.length > 1,
      says: T.length > 1 ? ie : "Like one you have",
      twin: T.length > 1 && T.some((Re) => Re.twin) ? "and like one you have" : "",
      keeping: X.length < T.length ? `keeping ${X.length ? nt(X.length) : "none"}` : "",
      best: X.length === 1 && X[0] === bs(T),
      all: X.length === T.length,
      none: !X.length
    };
  }
  var _e = Rf();
  Tt("keydown", Qt, ye), Tt("pagehide", Qt, ke);
  var Fe = Xe(_e);
  Ai(Fe, {
    wide: !0,
    get height() {
      return n(M);
    },
    set height(_) {
      b(M, _, !0);
    },
    children: (_, T) => {
      var X = Xn(), ie = Xe(X);
      ct(ie, 17, () => n(I), ([Re, ze]) => Re, (Re, ze) => {
        var Y = /* @__PURE__ */ q(() => Or(n(ze), 2));
        let fe = () => n(Y)[0], Ke = () => n(Y)[1];
        var Be = Xn(), Ye = Xe(Be);
        {
          var Ee = (Se) => {
            var Ie = hf();
            let Ue;
            var lt = f(Ie), Je = p(lt), Me = f(Je);
            j(
              (Ve) => {
                Ue = Oe(Ie, 1, "menu", null, Ue, { on: n(c) === fe() }), ve(Ie, "aria-pressed", n(c) === fe()), O(lt, `${Ha[fe()].label ?? ""} `), O(Me, Ve);
              },
              [() => nt(Ke())]
            ), Q("click", Ie, () => ae(fe())), y(Se, Ie);
          };
          J(Ye, (Se) => {
            (Ke() || fe() === "all" || fe() === n(c)) && Se(Ee);
          });
        }
        y(Re, Be);
      }), y(_, X);
    },
    $$slots: { default: !0 }
  });
  var De = p(Fe, 2);
  let Ne;
  var Ce = f(De);
  let We;
  ct(Ce, 21, () => n(W), (_) => _.top, (_, T) => {
    var X = Xn(), ie = Xe(X);
    {
      var Re = (Y) => {
        var fe = bf();
        let Ke;
        var Be = f(fe);
        ct(Be, 17, () => n(T).panels, (Ee) => Ee.x, (Ee, Se) => {
          var Ie = mf();
          let Ue, lt;
          var Je = f(Ie);
          {
            var Me = (Ve) => {
              const Ze = /* @__PURE__ */ q(() => ge(n(Se)));
              var mt = gf(), Rt = Xe(mt), Dt = f(Rt), Wt = f(Dt), jt = p(Dt, 2);
              {
                var Kt = (Ct) => {
                  var Jt = $t();
                  j((te) => O(Jt, te), [
                    () => [n(Ze).twin, n(Ze).keeping].filter(Boolean).join(", ")
                  ]), y(Ct, Jt);
                };
                J(jt, (Ct) => {
                  n(Se).w > 480 && Ct(Kt);
                });
              }
              var yt = p(Rt, 2);
              {
                var zt = (Ct) => {
                  var Jt = pf(), te = Xe(Jt), Pe = p(te, 2), He = p(Pe, 2);
                  j(() => {
                    te.disabled = n(Ze).best, Pe.disabled = n(Ze).all, He.disabled = n(Ze).none;
                  }), Q("click", te, () => Ae(n(Se).g)), Q("click", Pe, () => se(n(Se).g, !0)), Q("click", He, () => se(n(Se).g, !1)), y(Ct, Jt);
                };
                J(yt, (Ct) => {
                  n(Ze).several && Ct(zt);
                });
              }
              j(() => O(Wt, n(Ze).says)), y(Ve, mt);
            };
            J(Je, (Ve) => {
              n(Se).label && Ve(Me);
            });
          }
          j(() => {
            Ue = Oe(Ie, 1, "panel svelte-1bn1j5r", null, Ue, { first: n(Se).label, last: n(Se).last }), lt = Et(Ie, "", lt, {
              left: `${n(Se).x ?? ""}px`,
              width: `${n(Se).w ?? ""}px`,
              height: `${n(Se).h ?? ""}px`
            });
          }), y(Ee, Ie);
        });
        var Ye = p(Be, 2);
        ct(Ye, 17, () => n(T).tiles, (Ee) => Ee.twin ? `twin ${Ee.x}` : n(u)[Ee.index].s, (Ee, Se) => {
          var Ie = Xn(), Ue = Xe(Ie);
          {
            var lt = (Me) => {
              var Ve = _f();
              let Ze;
              var mt = f(Ve);
              j(() => {
                Ze = Et(Ve, "", Ze, {
                  left: `${n(Se).x ?? ""}px`,
                  top: `${n(Se).y ?? ""}px`,
                  width: `${n(Se).w ?? ""}px`,
                  height: `${n(Se).h ?? ""}px`
                }), ve(mt, "src", `/t/${n(Se).twin.s ?? ""}.webp`);
              }), y(Me, Ve);
            }, Je = (Me) => {
              const Ve = /* @__PURE__ */ q(() => n(u)[n(Se).index]);
              {
                let Ze = /* @__PURE__ */ q(() => n(N).has(n(Ve).s)), mt = /* @__PURE__ */ q(() => n(v) && n(d) === n(Se).index);
                Jd(Me, {
                  get shot() {
                    return n(Ve);
                  },
                  get box() {
                    return n(Se);
                  },
                  get kept() {
                    return n(o)[n(Ve).s];
                  },
                  get best() {
                    return n(Ze);
                  },
                  get focused() {
                    return n(mt);
                  },
                  onopen: () => K(n(Se).index),
                  onflip: () => we([[n(Ve), !n(o)[n(Ve).s]]]),
                  onmenu: (Rt) => {
                    Rt.preventDefault(), b(d, n(Se).index, !0), b(m, { x: Rt.clientX, y: Rt.clientY, shot: n(Ve) });
                  }
                });
              }
            };
            J(Ue, (Me) => {
              n(Se).twin ? Me(lt) : Me(Je, -1);
            });
          }
          y(Ee, Ie);
        }), j(() => Ke = Et(fe, "", Ke, {
          top: `${n(T).top ?? ""}px`,
          height: `${n(T).height ?? ""}px`
        })), y(Y, fe);
      }, ze = (Y) => {
        var fe = wf();
        let Ke;
        var Be = f(fe), Ye = p(Be), Ee = f(Ye);
        j(
          (Se, Ie) => {
            Ke = Et(fe, "", Ke, { top: `${n(T).top ?? ""}px` }), O(Be, `${Se ?? ""} `), O(Ee, Ie);
          },
          [
            () => Bs(n(T).day),
            () => he(n(T).indices)
          ]
        ), y(Y, fe);
      };
      J(ie, (Y) => {
        n(T).tiles ? Y(Re) : Y(ze, -1);
      });
    }
    y(_, X);
  });
  var qe = p(Ce, 2);
  {
    var Ge = (_) => {
      var T = yf(), X = f(T);
      j(() => O(X, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(_, T);
    };
    J(qe, (_) => {
      n(l) && !n(u).length && _(Ge);
    });
  }
  var at = p(De, 2);
  {
    var wt = (_) => {
      var T = kf(), X = f(T);
      {
        var ie = (Me) => {
          var Ve = xf(), Ze = f(Ve);
          j(() => O(Ze, n(i) || r())), y(Me, Ve);
        };
        J(X, (Me) => {
          (n(i) || r()) && Me(ie);
        });
      }
      var Re = p(X, 2), ze = f(Re);
      let Y;
      var fe = p(f(ze)), Ke = f(fe), Be = p(fe, 4);
      let Ye;
      var Ee = f(Be), Se = p(ze, 2), Ie = p(Se, 2), Ue = p(Ie, 2), lt = p(Ue, 2), Je = f(lt);
      Yt(Re, (Me) => Ut?.(Me)), j(
        (Me, Ve, Ze) => {
          Y = Et(ze, "", Y, Me), O(Ke, Ve), Ye = Oe(Be, 1, "svelte-1bn1j5r", null, Ye, { some: n(z).discarding }), O(Ee, Ze), Ue.disabled = !n(x).length, lt.disabled = !n(l), O(Je, n(R) ? `Add ${n(R)}` : "Finish");
        },
        [
          () => ({ "--digits": `${nt(n(s).length).length ?? ""}ch` }),
          () => nt(n(z).keeping),
          () => nt(n(z).discarding)
        ]
      ), Q("click", Se, () => b(w, "cancel")), Q("click", Ie, () => b(w, "keys")), Q("click", Ue, de), Q("click", lt, () => b(w, "add")), y(_, T);
    };
    J(at, (_) => {
      (n(l) || n(i)) && _(wt);
    });
  }
  var At = p(at, 2);
  {
    var ut = (_) => {
      {
        let T = /* @__PURE__ */ q(() => pe(n(m).shot));
        _i(_, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(T);
          },
          onclose: () => b(m, null)
        });
      }
    };
    J(At, (_) => {
      n(m) && _(ut);
    });
  }
  var $e = p(At, 2);
  {
    var ht = (_) => {
      const T = /* @__PURE__ */ q(() => n(L).get(n(u)[n(d)].g));
      {
        let X = /* @__PURE__ */ q(() => n(N).has(n(u)[n(d)].s));
        vf(_, {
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
            return n(X);
          },
          get group() {
            return n(T);
          },
          ongo: (ie) => Le(n(d) + ie),
          onflip: () => we([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Ae(n(u)[n(d)].g),
          onclose: () => b(g, !1)
        });
      }
    };
    J($e, (_) => {
      n(g) && n(u)[n(d)] && _(ht);
    });
  }
  var gt = p($e, 2);
  {
    var ot = (_) => {
      {
        let T = /* @__PURE__ */ q(() => n(R) ? `Add ${n(R)}?` : "Finish without adding any?"), X = /* @__PURE__ */ q(() => n(R) ? `Add ${n(R)}` : "Finish");
        _s(_, {
          get title() {
            return n(T);
          },
          get yes() {
            return n(X);
          },
          onno: () => b(w, ""),
          onyes: async () => {
            b(w, ""), await ne, t.onadd();
          },
          children: (ie, Re) => {
            var ze = Sf(), Y = f(ze);
            {
              var fe = (Ie) => {
                var Ue = $o(), lt = f(Ue);
                j((Je) => O(lt, `${Je ?? ""} will be copied into the library.`), [() => Mn(n(z).bytes)]), y(Ie, Ue);
              };
              J(Y, (Ie) => {
                n(R) && Ie(fe);
              });
            }
            var Ke = p(Y, 2);
            {
              var Be = (Ie) => {
                var Ue = $o(), lt = f(Ue);
                j((Je) => O(lt, `The ${Je ?? ""} discarded will be remembered as turned down.`), [() => nt(n(z).discarding)]), y(Ie, Ue);
              };
              J(Ke, (Ie) => {
                n(z).discarding && Ie(Be);
              });
            }
            var Ye = p(Ke, 2), Ee = p(f(Ye)), Se = f(Ee);
            j(
              (Ie) => {
                ve(Ee, "title", t.batch.source), O(Se, Ie);
              },
              [() => ls(t.batch.source)]
            ), y(ie, ze);
          },
          $$slots: { default: !0 }
        });
      }
    }, et = (_) => {
      _s(_, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (T, X) => {
          var ie = Ef();
          y(T, ie);
        },
        $$slots: { default: !0 }
      });
    }, st = (_) => {
      _s(_, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(w, ""),
        onyes: () => b(w, ""),
        children: (T, X) => {
          var ie = Af(), Re = Xe(ie);
          ct(
            Re,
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
            ([ze, Y]) => ze,
            (ze, Y) => {
              var fe = /* @__PURE__ */ q(() => Or(Y, 2));
              let Ke = () => n(fe)[0], Be = () => n(fe)[1];
              var Ye = Mf(), Ee = Xe(Ye);
              ct(Ee, 20, () => Ke().split(" "), (Ue) => Ue, (Ue, lt) => {
                var Je = Tf(), Me = f(Je);
                j(() => O(Me, lt)), y(Ue, Je);
              });
              var Se = p(Ee, 2), Ie = f(Se);
              j(() => O(Ie, Be())), y(ze, Ye);
            }
          ), y(T, ie);
        },
        $$slots: { default: !0 }
      });
    };
    J(gt, (_) => {
      n(w) === "add" ? _(ot) : n(w) === "cancel" ? _(et, 1) : n(w) === "keys" && _(st, 2);
    });
  }
  j(() => {
    Ne = Et(De, "", Ne, { "padding-top": `${n(M) + 30}px` }), We = Et(Ce, "", We, { height: `${n(D).height ?? ""}px` });
  }), Vu("y", () => n(k), (_) => b(k, _, !0)), pi("innerHeight", (_) => b(P, _, !0)), Q("pointermove", Ce, Te), Hr(Ce, "clientWidth", (_) => b(S, _)), y(e, _e), bt();
}
Mt(["click", "pointermove"]);
var Cf = /* @__PURE__ */ C('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Lf = /* @__PURE__ */ C('<div class="drive none svelte-n43wxv"> </div>'), Nf = /* @__PURE__ */ C('<p class="error svelte-n43wxv" role="alert"> </p>'), Of = /* @__PURE__ */ C(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function If(e, t) {
  _t(t, !0);
  let r = re(t, "error", 3, ""), a = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    b(s, (await Nn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const h = (await Nn.pick()).path;
      h && (b(a, h, !0), await Tr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      b(i, h.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function v(h) {
    b(l, h, !0), b(i, ""), await t.onscan(h), b(l, "");
  }
  uo(e, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var w = Of(), x = p(Xe(w), 2);
      ct(
        x,
        17,
        () => n(s) ?? [],
        (R) => R.path,
        (R, I) => {
          var F = Cf(), G = p(f(F), 2), le = f(G), ke = f(le), ae = p(le, 2), ne = f(ae), $ = p(G, 2), we = f($);
          j(
            (de, se) => {
              F.disabled = !!n(l), ve(F, "title", n(I).path), O(ke, n(I).label || "Card"), O(ne, `${de ?? ""} · ${se ?? ""} on it`), O(we, n(l) === n(I).path ? "Starting…" : "Find new photos");
            },
            [
              () => ls(n(I).path, 40),
              () => Mn(n(I).used)
            ]
          ), Q("click", F, () => v(n(I).path)), y(R, F);
        },
        (R) => {
          var I = Lf(), F = f(I);
          j(() => O(F, n(s) ? "Put a card in and it will show up here." : "")), y(R, I);
        }
      );
      var m = p(x, 2), S = p(f(m), 2), k = f(S);
      Fl(k);
      var P = p(k, 2), M = f(P), L = p(P, 2);
      let N;
      var D = f(L);
      cn(L, (R) => b(c, R), () => n(c));
      var W = p(m, 2);
      {
        var z = (R) => {
          var I = Nf(), F = f(I);
          j(() => O(F, n(i) || r())), y(R, I);
        };
        J(W, (R) => {
          (n(i) || r()) && R(z);
        });
      }
      j(
        (R, I) => {
          ve(k, "title", n(a)), P.disabled = n(o), O(M, n(o) ? "Choosing…" : "Choose…"), N = Oe(L, 1, "menu", null, N, R), L.disabled = I, O(D, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Tt("submit", m, (R) => {
        R.preventDefault(), v(n(a));
      }), hi(k, () => n(a), (R) => b(a, R)), Q("click", P, d), y(h, w);
    },
    $$slots: { default: !0 }
  }), bt();
}
Mt(["click"]);
var Df = /* @__PURE__ */ C('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), jf = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), zf = /* @__PURE__ */ C('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ff = /* @__PURE__ */ C('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), qf = /* @__PURE__ */ C('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Bf = /* @__PURE__ */ C('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Hf = /* @__PURE__ */ C('<button class="menu">Cancel import</button>'), Kf = /* @__PURE__ */ C('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Yf = /* @__PURE__ */ C('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Uf = /* @__PURE__ */ C('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Wf(e, t) {
  _t(t, !0);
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ q(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? Mn(w) : nt(w), d = /* @__PURE__ */ q(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ q(() => n(d) > 0.05 ? ld(n(l).left) : ""), h = /* @__PURE__ */ q(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    uo(e, {
      get title() {
        return n(w);
      },
      children: (x, m) => {
        var S = Uf(), k = Xe(S), P = f(k), M = p(k, 2);
        {
          var L = (N) => {
            var D = Yf(), W = Xe(D);
            zs(W, () => n(i), (de) => {
              var se = Df();
              let Ae;
              var K = f(se);
              let pe;
              j(
                (Le) => {
                  Ae = Oe(se, 1, "track svelte-1p70u5a", null, Ae, { unknown: t.running && !n(d) }), ve(se, "aria-label", r[n(o)[n(i)]]), ve(se, "aria-valuenow", Le), pe = Et(K, "", pe, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(de, se);
            });
            var z = p(W, 2), R = f(z), I = f(R), F = p(R, 2), G = f(F), le = p(z, 2);
            ct(le, 22, () => n(o), (de) => de, (de, se, Ae) => {
              var K = zf();
              let pe;
              var Le = f(K), be = f(Le);
              {
                var xe = (ye) => {
                  var ce = jf();
                  y(ye, ce);
                };
                J(be, (ye) => {
                  n(Ae) < n(i) && ye(xe);
                });
              }
              var Te = p(Le);
              j(() => {
                ve(K, "aria-current", n(Ae) === n(i) ? "step" : void 0), pe = Oe(K, 1, "svelte-1p70u5a", null, pe, {
                  done: n(Ae) < n(i),
                  now: n(Ae) === n(i),
                  still: !t.running
                }), O(Te, ` ${r[se] ?? ""}`);
              }), y(de, K);
            });
            var ke = p(le, 2);
            {
              var ae = (de) => {
                var se = qf(), Ae = f(se), K = f(Ae), pe = f(K), Le = p(K), be = f(Le), xe = p(Ae, 2);
                ct(xe, 17, () => n(h), ([Te, ye]) => Te, (Te, ye) => {
                  var ce = /* @__PURE__ */ q(() => Or(n(ye), 2));
                  let he = () => n(ce)[0], H = () => n(ce)[1];
                  var ge = Ff(), _e = f(ge), Fe = f(_e), De = p(_e), Ne = f(De);
                  j(
                    (Ce) => {
                      Oe(ge, 1, so(he()), "svelte-1p70u5a"), O(Fe, Ce), O(Ne, H());
                    },
                    [
                      () => t.batch?.files ? nt(t.batch.counts[he()] ?? 0) : "–"
                    ]
                  ), y(Te, ge);
                }), j(
                  (Te, ye) => {
                    O(pe, Te), O(be, `found${ye ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? nt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Mn(t.batch.bytes)}` : ""
                  ]
                ), y(de, se);
              };
              J(ke, (de) => {
                n(s) || de(ae);
              });
            }
            var ne = p(ke, 2);
            {
              var $ = (de) => {
                var se = Bf(), Ae = p(f(se), 2);
                Q("click", Ae, function(...K) {
                  t.onstop?.apply(this, K);
                }), y(de, se);
              }, we = (de) => {
                var se = Kf(), Ae = f(se);
                let K;
                var pe = f(Ae), Le = p(Ae, 2);
                {
                  var be = (Te) => {
                    var ye = Hf();
                    Q("click", ye, function(...ce) {
                      t.oncancel?.apply(this, ce);
                    }), y(Te, ye);
                  };
                  J(Le, (Te) => {
                    n(s) || Te(be);
                  });
                }
                var xe = p(Le, 2);
                j(
                  (Te) => {
                    K = Oe(Ae, 1, "svelte-1p70u5a", null, K, Te), O(pe, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Q("click", xe, function(...Te) {
                  t.oncontinue?.apply(this, Te);
                }), y(de, se);
              };
              J(ne, (de) => {
                t.running ? de($) : de(we, -1);
              });
            }
            j(
              (de) => {
                O(I, `${de ?? ""} `), O(G, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(N, D);
          };
          J(M, (N) => {
            t.running !== "drop" && N(L);
          });
        }
        j(
          (N) => {
            ve(k, "title", t.batch?.source), O(P, `${N ?? ""} `);
          },
          [
            () => t.batch ? ls(t.batch.source, 72) : ""
          ]
        ), y(x, S);
      },
      $$slots: { default: !0 }
    });
  }
  bt();
}
Mt(["click"]);
var Gf = /* @__PURE__ */ C('<p class="quiet svelte-1aecffl"> </p>'), Xf = /* @__PURE__ */ C("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Vf = /* @__PURE__ */ C('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Jf(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(xt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => n(r)?.batch ?? null), i = /* @__PURE__ */ q(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      b(r, await Nn.status(), !0), b(a, "");
    } catch (x) {
      b(a, x.message, !0);
    }
  }
  async function u(x) {
    try {
      await x(), await c();
    } catch (m) {
      await c(), b(a, m.message, !0);
    }
  }
  St(() => {
    const x = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = x ? `${x}…` : m ?? "Add photos";
  }), pn(() => {
    let x = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), x = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(x);
  });
  function d() {
    b(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Xn(), h = Xe(v);
  {
    var g = (x) => {
      {
        let m = /* @__PURE__ */ q(() => n(r).error || n(a));
        Pf(x, {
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
    }, w = (x) => {
      var m = Vf(), S = Xe(m);
      Ai(S, {});
      var k = p(S, 2), P = f(k);
      {
        var M = (z) => {
          var R = Gf(), I = f(R);
          j(() => O(I, n(a) || "Loading…")), y(z, R);
        }, L = (z) => {
          var R = Xf();
          y(z, R);
        }, N = (z) => {
          {
            let R = /* @__PURE__ */ q(() => n(a) || n(r).error);
            If(z, {
              onscan: (I) => u(() => Nn.scan(I)),
              get error() {
                return n(R);
              }
            });
          }
        }, D = (z) => {
          Od(z, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, W = (z) => {
          {
            let R = /* @__PURE__ */ q(() => n(i) === "start" ? null : n(l)), I = /* @__PURE__ */ q(() => n(a) || n(r).error);
            Wf(z, {
              get batch() {
                return n(R);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(I);
              },
              onstop: () => u(Nn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Nn.add() : Nn.scan()),
              oncancel: () => u(Nn.drop)
            });
          }
        };
        J(P, (z) => {
          n(r) === null ? z(M) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? z(N, 2) : n(i) === "done" && !n(r).running ? z(D, 3) : z(W, -1) : z(L, 1);
        });
      }
      y(x, m);
    };
    J(h, (x) => {
      n(i) === "review" && !n(r).running ? x(g) : x(w, -1);
    });
  }
  y(e, v), bt();
}
const oa = "G:\\photos", el = [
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
      value: t ? `${oa}\\${t}\\${e.key}` : `${oa}\\${e.key}`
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
function Ri(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = oa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function fo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Zf(e) {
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
function Qf(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Pi(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Qf(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Da = (e, t = vn, r = vn, a = vn, s = vn) => {
  var o = $f(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  j(
    (g, w) => {
      Oe(l, 1, so(t()), "svelte-1vgp6n7"), O(i, r()), O(d, g), O(h, w);
    },
    [
      () => a() === void 0 ? "…" : nt(a()),
      () => a() === void 0 ? "" : Mn(s())
    ]
  ), y(e, o);
};
var $f = /* @__PURE__ */ C('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), ev = /* @__PURE__ */ C('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function tv(e, t) {
  _t(t, !0);
  let r = re(t, "counts", 3, null), a = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => a() === "loading");
  var c = ev(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  Da(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(h, 2);
  Da(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = p(u, 2), x = p(f(w), 2), m = f(x);
  let S;
  var k = f(m);
  Da(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var P = p(k, 2);
  Da(P, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var M = p(m, 2), L = f(M), N = p(x, 2);
  let D;
  var W = f(N);
  {
    var z = (G) => {
      var le = $t("This can take half a minute.");
      y(G, le);
    }, R = (G) => {
      var le = $t("Rules changed since this count. Recounting can take half a minute.");
      y(G, le);
    }, I = (G) => {
      var le = $t();
      j(() => O(le, `Saved rules only, counted at ${s() ?? ""}.`)), y(G, le);
    }, F = (G) => {
      var le = $t("Not counted yet.");
      y(G, le);
    };
    J(W, (G) => {
      n(i) ? G(z) : o() ? G(R, 1) : a() ? G(I, 2) : G(F, -1);
    });
  }
  j(() => {
    d = Oe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = Oe(m, 1, "svelte-1vgp6n7", null, S, { outdated: o() || n(i) }), M.disabled = n(i), O(L, n(i) ? "Counting…" : "Recount"), D = Oe(N, 1, "svelte-1vgp6n7", null, D, { stale: o() });
  }), Q("click", M, function(...G) {
    t.onfiles?.apply(this, G);
  }), y(e, c), bt();
}
Mt(["click"]);
let nl = "";
var nv = /* @__PURE__ */ C('<span class="badge"> </span>'), rv = /* @__PURE__ */ C('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), av = /* @__PURE__ */ C('<button class="link">Clear</button>'), sv = /* @__PURE__ */ C('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), ov = /* @__PURE__ */ C('<span class="n"> </span>'), lv = /* @__PURE__ */ C('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), iv = /* @__PURE__ */ C('<p class="quiet svelte-19tg5h7"> </p>'), cv = /* @__PURE__ */ C('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), uv = /* @__PURE__ */ C('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function dv(e, t) {
  _t(t, !0);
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
  }, i = (L) => {
    const [N, D] = [
      l[r()[L - 1]?.name],
      l[r()[L].name]
    ];
    return N !== void 0 && D !== void 0 && N !== D;
  };
  let c = /* @__PURE__ */ V(xt(nl)), u = /* @__PURE__ */ V("");
  const d = (L) => a()[L] ?? [], v = /* @__PURE__ */ q(() => r().find((L) => L.name === n(c)) ?? r().find((L) => d(L.name).length > 0) ?? r().find((L) => L.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ q(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ q(() => (n(v)?.options ?? []).filter((L) => n(h).every((N) => L.label.toLowerCase().includes(N))));
  function w(L) {
    b(c, nl = L, !0), b(u, "");
  }
  function x(L) {
    L.key !== "Escape" || !n(u) || (L.preventDefault(), L.stopPropagation(), b(u, ""));
  }
  function m(L) {
    const N = d(n(v).name);
    s()(n(v).name, N.includes(L) ? N.filter((D) => D !== L) : [...N, L]);
  }
  var S = uv(), k = f(S);
  ct(k, 23, r, (L) => L.name, (L, N, D, W) => {
    const z = /* @__PURE__ */ q(() => d(n(N).name).length);
    var R = rv();
    let I;
    var F = f(R), G = f(F), le = p(F, 2);
    {
      var ke = (ae) => {
        var ne = nv(), $ = f(ne);
        j(() => O($, n(z))), y(ae, ne);
      };
      J(le, (ae) => {
        n(z) && ae(ke);
      });
    }
    j(
      (ae) => {
        I = Oe(R, 1, "item kind svelte-19tg5h7", null, I, ae), ve(R, "aria-selected", n(N) === n(v)), ve(R, "data-current", n(N) === n(v)), O(G, n(N).title);
      },
      [
        () => ({
          here: n(N) === n(v),
          starts: i(n(D))
        })
      ]
    ), Q("click", R, () => w(n(N).name)), y(L, R);
  });
  var P = p(k, 2);
  {
    var M = (L) => {
      var N = cv(), D = f(N), W = f(D), z = f(W), R = p(W, 2);
      {
        var I = (ae) => {
          var ne = av();
          Q("click", ne, () => s()(n(v).name, [])), y(ae, ne);
        }, F = /* @__PURE__ */ q(() => d(n(v).name).length);
        J(R, (ae) => {
          n(F) && ae(I);
        });
      }
      var G = p(D, 2);
      {
        var le = (ae) => {
          var ne = sv();
          j(() => ve(ne, "aria-label", `Search ${n(v).title ?? ""}`)), Q("keydown", ne, x), hi(ne, () => n(u), ($) => b(u, $)), y(ae, ne);
        };
        J(G, (ae) => {
          n(v).options.length > o && ae(le);
        });
      }
      var ke = p(G, 2);
      ct(
        ke,
        21,
        () => n(g),
        (ae) => ae.value,
        (ae, ne) => {
          const $ = /* @__PURE__ */ q(() => d(n(v).name).includes(n(ne).value));
          var we = lv();
          let de;
          var se = p(f(we), 2), Ae = f(se), K = p(se, 2);
          {
            var pe = (Le) => {
              var be = ov(), xe = f(be);
              j((Te) => O(xe, Te), [() => nt(n(ne).count)]), y(Le, be);
            };
            J(K, (Le) => {
              n(ne).count !== null && Le(pe);
            });
          }
          j(() => {
            de = Oe(we, 1, "item", null, de, { on: n($) }), ve(we, "aria-checked", n($)), ve(we, "title", n(ne).label), O(Ae, n(ne).label);
          }), Q("click", we, () => m(n(ne).value)), y(ae, we);
        },
        (ae) => {
          var ne = iv(), $ = f(ne);
          j((we) => O($, we), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(ae, ne);
        }
      ), j(() => {
        ve(N, "aria-label", n(v).title), O(z, n(v).title);
      }), y(L, N);
    };
    J(P, (L) => {
      n(v) && L(M);
    });
  }
  y(e, S), bt();
}
Mt(["click", "keydown"]);
var fv = /* @__PURE__ */ C('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ja(e, t) {
  _t(t, !0);
  let r = re(t, "left", 3, 0), a = /* @__PURE__ */ V(null);
  pn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = fv();
  let o;
  var l = f(s);
  os(l, () => t.children), cn(s, (i) => b(a, i), () => n(a)), Yt(s, (i) => Ut?.(i)), j(() => {
    ve(s, "aria-label", t.label), o = Et(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    mi?.apply(this, i);
  }), Mr(1, s, () => Qa, () => ({ duration: 180 })), Mr(2, s, () => Qa, () => ({ duration: 110 })), y(e, s), bt();
}
Mt(["keydown"]);
const Ci = "photos.stack", vo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ws = { on: !0, look: vo[0].value, level: null };
function vv(e) {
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
function hv() {
  return vv(localStorage.getItem(Ci));
}
function rl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Ci, JSON.stringify(a)), a;
}
function pv(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function al(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var gv = /* @__PURE__ */ C('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), mv = /* @__PURE__ */ C('<button role="radio" data-item=""> </button>'), _v = /* @__PURE__ */ C('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), bv = /* @__PURE__ */ C('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), wv = /* @__PURE__ */ C('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), yv = /* @__PURE__ */ C('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), xv = /* @__PURE__ */ C('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function kv(e, t) {
  _t(t, !0);
  let r = re(t, "offered", 3, null), a = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => r()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(P) {
    const M = { ...t.stacking, ...P };
    a().photos > 0 ? b(c, M, !0) : o()(M);
  }
  function d(P) {
    P !== n(i) && u({ level: P === r().default ? null : P });
  }
  var v = xv(), h = f(v), g = p(f(h), 2);
  let w;
  var x = p(h, 2);
  {
    var m = (P) => {
      var M = wv(), L = Xe(M), N = p(f(L), 2);
      ct(N, 21, () => vo, (I) => I.value, (I, F) => {
        var G = gv();
        let le;
        var ke = f(G), ae = p(ke);
        j(() => {
          le = Oe(G, 1, "look svelte-qfl0n1", null, le, { on: t.stacking.look === n(F).value }), ve(G, "aria-checked", t.stacking.look === n(F).value), Oe(ke, 1, `mini ${n(F).value ?? ""}`, "svelte-qfl0n1"), O(ae, ` ${n(F).label ?? ""}`);
        }), Q("click", G, () => o()({ ...t.stacking, look: n(F).value })), y(I, G);
      });
      var D = p(L, 2);
      {
        var W = (I) => {
          var F = _v(), G = p(f(F), 2);
          ct(G, 21, () => n(l), (le) => le.value, (le, ke) => {
            var ae = mv();
            let ne;
            var $ = f(ae);
            j(() => {
              ne = Oe(ae, 1, "segment svelte-qfl0n1", null, ne, { on: n(ke).value === n(i) }), ve(ae, "aria-checked", n(ke).value === n(i)), O($, n(ke).label);
            }), Q("click", ae, () => d(n(ke).value)), y(le, ae);
          }), y(I, F);
        };
        J(D, (I) => {
          n(l).length && I(W);
        });
      }
      var z = p(D, 2);
      {
        var R = (I) => {
          var F = bv();
          y(I, F);
        };
        J(z, (I) => {
          s() && I(R);
        });
      }
      y(P, M);
    };
    J(x, (P) => {
      t.stacking.on && P(m);
    });
  }
  var S = p(x, 2);
  {
    var k = (P) => {
      var M = yv(), L = f(M), N = f(L), D = p(L, 2), W = f(D), z = p(W, 2);
      j(
        (R) => O(N, `This clears your selection of ${R ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => nt(a().photos)]
      ), Q("click", W, () => b(c, null)), Q("click", z, () => {
        const R = n(c);
        b(c, null), o()(R);
      }), y(P, M);
    };
    J(S, (P) => {
      n(c) && P(k);
    });
  }
  j(() => {
    ve(h, "aria-checked", t.stacking.on), w = Oe(g, 1, "switch svelte-qfl0n1", null, w, { on: t.stacking.on });
  }), Q("click", h, () => u({ on: !t.stacking.on })), y(e, v), bt();
}
Mt(["click"]);
var Sv = /* @__PURE__ */ C('<span class="badge"> </span>'), Ev = /* @__PURE__ */ C("Filters<!>", 1), Tv = /* @__PURE__ */ C('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Mv = /* @__PURE__ */ C('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Av = /* @__PURE__ */ C('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Rv = /* @__PURE__ */ C('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Pv = /* @__PURE__ */ C('<button class="link svelte-zne36e">Clear all</button>'), Cv = /* @__PURE__ */ C("<div><!> <!></div>"), Lv = /* @__PURE__ */ C('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Nv = /* @__PURE__ */ C('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Ov = /* @__PURE__ */ C('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Iv = /* @__PURE__ */ C('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Dv = /* @__PURE__ */ C('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), jv = /* @__PURE__ */ C('<button class="menu go">Stack these</button>'), zv = /* @__PURE__ */ C('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Fv = /* @__PURE__ */ C('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), qv = /* @__PURE__ */ C('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Bv = /* @__PURE__ */ C('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Hv(e, t) {
  _t(t, !0);
  const r = (Y, fe = vn, Ke) => {
    let Be = /* @__PURE__ */ Zs(() => ic(Ke?.(), !1));
    var Ye = Tv();
    let Ee;
    var Se = f(Ye);
    {
      var Ie = (Je) => {
        var Me = $t();
        j(() => O(Me, n(we))), y(Je, Me);
      }, Ue = (Je) => {
        var Me = Ev(), Ve = p(Xe(Me));
        {
          var Ze = (mt) => {
            var Rt = Sv(), Dt = f(Rt);
            j(() => O(Dt, n(de))), y(mt, Rt);
          };
          J(Ve, (mt) => {
            n(de) && mt(Ze);
          });
        }
        y(Je, Me);
      }, lt = (Je) => {
        var Me = $t();
        j(() => O(Me, l().on ? "Stacks" : "Stacks off")), y(Je, Me);
      };
      J(Se, (Je) => {
        fe() === "sort" ? Je(Ie) : fe() === "filters" ? Je(Ue, 1) : Je(lt, -1);
      });
    }
    j(() => {
      Ee = Oe(Ye, 1, "menu svelte-zne36e", null, Ee, { open: n(R) === fe(), on: n(Be) }), ve(Ye, "aria-expanded", n(R) === fe());
    }), Q("click", Ye, (Je) => Te(fe(), Je)), y(Y, Ye);
  };
  let a = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = re(t, "total", 3, null), c = re(t, "tiles", 3, null), u = re(t, "stacked", 3, null), d = re(t, "loading", 3, !1), v = re(t, "day", 3, null), h = re(t, "selecting", 3, !1), g = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = re(t, "onfilter", 3, () => {
  }), x = re(t, "onsort", 3, () => {
  }), m = re(t, "onstack", 3, () => {
  }), S = re(t, "onclear", 3, () => {
  }), k = re(t, "onday", 3, () => {
  }), P = re(t, "onleaveday", 3, () => {
  }), M = re(t, "onselecting", 3, () => {
  }), L = re(t, "oncopy", 3, () => {
  }), N = re(t, "ondeselect", 3, () => {
  }), D = re(t, "onstackthese", 3, null), W = re(t, "fixing", 3, !1), z = re(t, "ontriage", 3, () => {
  }), R = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), I = /* @__PURE__ */ V(null), F = /* @__PURE__ */ V(0), G = /* @__PURE__ */ V(null);
  const le = /* @__PURE__ */ q(() => c() ?? i()), ke = /* @__PURE__ */ q(() => l().on ? u() ?? 0 : 0), ae = ({ options: Y }) => Y.length > 1 || Y.length === 1 && Y[0].count < a().total, ne = /* @__PURE__ */ q(() => (a()?.dimensions ?? []).filter((Y) => ae(Y) || s()[Y.name]?.length)), $ = /* @__PURE__ */ q(() => a()?.sorts ?? []), we = /* @__PURE__ */ q(() => n($).find((Y) => Y.value === o())?.label ?? o()), de = /* @__PURE__ */ q(() => Object.values(s()).reduce((Y, fe) => Y + fe.length, 0)), se = /* @__PURE__ */ q(() => n(ne).flatMap((Y) => (s()[Y.name] ?? []).map((fe) => ({
    dimension: Y.name,
    value: fe,
    title: Y.title,
    label: Y.options.find((Ke) => Ke.value === fe)?.label ?? String(fe)
  }))));
  function Ae(Y) {
    w()(Y.dimension, s()[Y.dimension].filter((fe) => fe !== Y.value));
  }
  let K = /* @__PURE__ */ V(!1);
  const pe = /* @__PURE__ */ q(() => n(R) === "filters" ? n(K) : n(se).length > 0), Le = { sort: 216, filters: 540, stacks: 304, more: 176 }, be = /* @__PURE__ */ q(() => Math.min(Le[n(R)] ?? 0, n(F))), xe = /* @__PURE__ */ q(() => Math.max(0, Math.min((n(G)?.offsetLeft ?? 0) - 13, n(F) - n(be))));
  function Te(Y, fe) {
    b(G, fe.currentTarget, !0), b(K, n(se).length > 0), b(R, n(R) === Y ? "" : Y, !0);
  }
  function ye() {
    b(R, ""), n(G)?.focus({ preventScroll: !0 });
  }
  function ce(Y) {
    Y.key === "Escape" && n(R) && ye();
  }
  function he(Y) {
    n(R) && !Y.target.closest(".popover, [aria-haspopup]") && b(R, "");
  }
  function H(Y) {
    n(R) && !Y.target.closest(".popover, [aria-haspopup]") && b(R, "");
  }
  St(() => {
    v()?.day, b(R, "");
  }), pn(() => {
    const Y = new ResizeObserver(([fe]) => {
      const Ke = Math.round(fe.borderBoxSize?.[0]?.blockSize ?? fe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ke + "px");
    });
    return Y.observe(n(I)), () => {
      Y.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ge = Bv();
  Tt("keydown", Qt, ce), Tt("pointerdown", Qt, he), Tt("focusin", Qt, H);
  var _e = Xe(ge), Fe = f(_e), De = f(Fe);
  let Ne;
  var Ce = f(De), We = f(Ce), qe = f(We), Ge = p(We, 2), at = f(Ge), wt = p(Ge, 2);
  {
    var At = (Y) => {
      var fe = Mv(), Ke = p(Xe(fe), 2), Be = f(Ke), Ye = p(Ke, 2), Ee = f(Ye);
      j(
        (Se) => {
          O(Be, Se), O(Ee, n(ke) === 1 ? "stack" : "stacks");
        },
        [() => nt(n(ke))]
      ), y(Y, fe);
    };
    J(wt, (Y) => {
      n(ke) && Y(At);
    });
  }
  Yt(De, (Y) => Ut?.(Y));
  var ut = p(Fe, 2), $e = f(ut);
  let ht;
  var gt = f($e);
  {
    var ot = (Y) => {
      var fe = Av(), Ke = Xe(fe), Be = f(Ke), Ye = p(Ke, 2), Ee = f(Ye), Se = p(Ee, 2), Ie = f(Se), Ue = p(Se, 2), lt = p(Ye, 2), Je = f(lt);
      r(Je, () => "stacks", () => !l().on);
      var Me = p(Je, 2);
      Gs(Me, {}), j(
        (Ve, Ze, mt) => {
          ve(Ee, "title", Ve), Ee.disabled = !v().previous, O(Ie, Ze), ve(Ue, "title", mt), Ue.disabled = !v().next;
        },
        [
          () => v().previous ? Fr(v().previous) : "No earlier photos",
          () => Fr(v().day),
          () => v().next ? Fr(v().next) : "No later photos"
        ]
      ), Q("click", Be, () => P()()), Q("click", Ee, () => k()(v().previous)), Q("click", Ue, () => k()(v().next)), y(Y, fe);
    }, et = (Y) => {
      var fe = Lv(), Ke = Xe(fe), Be = f(Ke);
      r(Be, () => "sort");
      var Ye = p(Be, 2);
      r(Ye, () => "filters", () => n(de) > 0);
      var Ee = p(Ye, 2);
      r(Ee, () => "stacks", () => !l().on);
      var Se = p(Ee, 2);
      let Ie;
      var Ue = p(Se, 2);
      {
        var lt = (mt) => {
          var Rt = Cv();
          let Dt;
          var Wt = f(Rt);
          ct(Wt, 17, () => n(se), (yt) => yt.dimension + " " + yt.value, (yt, zt) => {
            var Ct = Rv(), Jt = f(Ct), te = f(Jt);
            j(() => {
              ve(Ct, "title", `${n(zt).title ?? ""}: ${n(zt).label ?? ""}`), ve(Ct, "aria-label", `Remove ${n(zt).title ?? ""}: ${n(zt).label ?? ""}`), O(te, n(zt).label);
            }), Q("click", Ct, () => Ae(n(zt))), y(yt, Ct);
          });
          var jt = p(Wt, 2);
          {
            var Kt = (yt) => {
              var zt = Pv();
              Q("click", zt, () => S()()), y(yt, zt);
            };
            J(jt, (yt) => {
              n(se).length > 1 && yt(Kt);
            });
          }
          j(() => Dt = Oe(Rt, 1, "chips svelte-zne36e", null, Dt, { waiting: !n(pe) })), y(mt, Rt);
        };
        J(Ue, (mt) => {
          (n(se).length || n(pe)) && mt(lt);
        });
      }
      var Je = p(Ke, 2), Me = f(Je);
      Gs(Me, {});
      var Ve = p(Me, 2);
      let Ze;
      j(() => {
        Ie = Oe(Se, 1, "menu svelte-zne36e", null, Ie, { on: h() }), ve(Se, "aria-checked", h()), Ze = Oe(Ve, 1, "menu round svelte-zne36e", null, Ze, { open: n(R) === "more" }), ve(Ve, "aria-expanded", n(R) === "more");
      }), Q("click", Se, () => M()(!h())), Q("click", Ve, (mt) => Te("more", mt)), y(Y, fe);
    };
    J(gt, (Y) => {
      v() ? Y(ot) : Y(et, -1);
    });
  }
  Yt($e, (Y) => Ut?.(Y));
  var st = p($e, 2);
  {
    var _ = (Y) => {
      ja(Y, {
        label: "Sort",
        get left() {
          return n(xe);
        },
        get width() {
          return n(be);
        },
        children: (fe, Ke) => {
          var Be = Ov();
          ct(Be, 23, () => n($), (Ye) => Ye.value, (Ye, Ee, Se) => {
            var Ie = Nv();
            let Ue;
            var lt = f(Ie), Je = f(lt);
            j(() => {
              Ue = Oe(Ie, 1, "item svelte-zne36e", null, Ue, {
                pair: n(Se) > 0 && n(Se) % 2 === 0,
                on: n(Ee).value === o()
              }), ve(Ie, "aria-checked", n(Ee).value === o()), ve(Ie, "data-current", n(Ee).value === o()), O(Je, n(Ee).label);
            }), Q("click", Ie, () => {
              x()(n(Ee).value), ye();
            }), y(Ye, Ie);
          }), y(fe, Be);
        },
        $$slots: { default: !0 }
      });
    }, T = (Y) => {
      ja(Y, {
        label: "Filters",
        get left() {
          return n(xe);
        },
        get width() {
          return n(be);
        },
        children: (fe, Ke) => {
          dv(fe, {
            get dimensions() {
              return n(ne);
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
    }, X = (Y) => {
      ja(Y, {
        label: "Stacks",
        get left() {
          return n(xe);
        },
        get width() {
          return n(be);
        },
        children: (fe, Ke) => {
          {
            let Be = /* @__PURE__ */ q(() => a()?.stacking), Ye = /* @__PURE__ */ q(() => !d() && i() !== null && i() === c());
            kv(fe, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(Be);
              },
              get selected() {
                return g();
              },
              get none() {
                return n(Ye);
              },
              get onstack() {
                return m();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ie = (Y) => {
      ja(Y, {
        label: "More",
        get left() {
          return n(xe);
        },
        get width() {
          return n(be);
        },
        children: (fe, Ke) => {
          var Be = Iv(), Ye = f(Be), Ee = p(Ye, 2);
          Q("click", Ye, () => location.assign("/add")), Q("click", Ee, () => z()()), y(fe, Be);
        },
        $$slots: { default: !0 }
      });
    };
    J(st, (Y) => {
      n(R) === "sort" ? Y(_) : n(R) === "filters" ? Y(T, 1) : n(R) === "stacks" ? Y(X, 2) : n(R) === "more" && Y(ie, 3);
    });
  }
  cn(_e, (Y) => b(I, Y), () => n(I));
  var Re = p(_e, 2);
  {
    var ze = (Y) => {
      var fe = qv(), Ke = f(fe);
      {
        var Be = (Ee) => {
          var Se = zv(), Ie = Xe(Se), Ue = f(Ie), lt = f(Ue), Je = p(Ue, 2), Me = f(Je), Ve = p(Je, 2);
          {
            var Ze = (jt) => {
              var Kt = Dv(), yt = p(Xe(Kt), 2), zt = f(yt), Ct = p(yt, 2), Jt = f(Ct);
              j(
                (te) => {
                  O(zt, te), O(Jt, g().stacks === 1 ? "stack" : "stacks");
                },
                [() => nt(g().stacks)]
              ), y(jt, Kt);
            };
            J(Ve, (jt) => {
              g().stacks && jt(Ze);
            });
          }
          var mt = p(Ie, 2);
          {
            var Rt = (jt) => {
              var Kt = jv();
              j(() => Kt.disabled = W()), Q("click", Kt, () => D()()), y(jt, Kt);
            };
            J(mt, (jt) => {
              D() && jt(Rt);
            });
          }
          var Dt = p(mt, 2), Wt = p(Dt, 2);
          j(
            (jt) => {
              O(lt, jt), O(Me, g().photos === 1 ? "photo" : "photos");
            },
            [() => nt(g().photos)]
          ), Q("click", Dt, () => L()()), Q("click", Wt, () => N()()), y(Ee, Se);
        }, Ye = (Ee) => {
          var Se = Fv(), Ie = p(Xe(Se), 2);
          Q("click", Ie, () => M()(!1)), y(Ee, Se);
        };
        J(Ke, (Ee) => {
          g().photos ? Ee(Be) : Ee(Ye, -1);
        });
      }
      Yt(fe, (Ee) => Ut?.(Ee)), Mr(1, fe, () => $a, () => ({ duration: 180 })), Mr(2, fe, () => $a, () => ({ duration: 120 })), y(Y, fe);
    };
    J(Re, (Y) => {
      h() && !v() && Y(ze);
    });
  }
  j(
    (Y) => {
      Ne = Oe(De, 1, "glass lifts tally svelte-zne36e", null, Ne, { paired: l().on, loading: d() }), ve(De, "aria-busy", d()), O(qe, Y), O(at, n(le) === 1 ? "photo" : "photos"), ht = Oe($e, 1, "glass lifts bar svelte-zne36e", null, ht, { chipped: n(pe) });
    },
    [() => n(le) === null ? "…" : nt(n(le))]
  ), Hr(ut, "clientWidth", (Y) => b(F, Y)), y(e, ge), bt();
}
Mt(["click"]);
const Kv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], sl = "That photo is no longer in the library.", ol = "The file for that photo is not where it should be.", Yv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": sl,
  "/api/reveal 404": sl,
  "/api/reveal 403": ol,
  "/api/reveal 409": ol
};
function Uv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Kv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Yv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Wv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Gv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (N) => Math.sqrt(N) * 120, easing: l = Wv } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Xv(e), h = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, w = t.left + t.width * u, x = t.top + t.height * d, m = r.left + r.width * u, S = r.top + r.height * d, k = (w - m) * h, P = (x - S) * g, M = t.width / r.width, L = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + P * P)) : o,
    easing: l,
    css: (N, D) => {
      var W = D * k, z = D * P, R = N + D * M, I = N + D * L;
      return `transform: ${c} translate(${W}px, ${z}px) scale(${R}, ${I});`;
    }
  };
}
function Xv(e) {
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
function Vv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Jv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Zv(e) {
  return { action: "remove", photos: [e.s] };
}
function Qv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function $v(e) {
  return e?.endsWith("-alone") ?? !1;
}
const an = 4, Vn = 220, eh = 340, ts = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, th = 3;
function ho(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (ts[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function mr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function nh(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += mr(e[i]), u += mr(e[i]) * ho(o, e[i]), i++, d = (r - an * (i - l - 1) + u) / c, !(d <= Vn)); )
      ;
    if (d > Vn && !a) break;
    s(l, i, Math.round(d > eh ? Vn : d)), l = i;
  }
  return l;
}
const po = 28, Li = 30, Ni = 44, rh = 22, ah = 160, Oi = 300, sh = (e) => Math.min(ah, e * 0.3), oh = 4, ll = 64, go = 8;
function In(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; s <= t + go && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function pa(e, t, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = t; u < r; u++)
    l += mr(e[u]), i += mr(e[u]) * ho(o, e[u]);
  const c = an * (r - t - 1) + (po - an) * (a - 1);
  return (s - c + i) / l;
}
function lh(e) {
  return e > Oi ? 2 + 2 * (1 - Vn / e) : 0.1 + 3 * (e / Vn - 1) ** 2;
}
function il(e, t, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < t && l < o - 1) break;
      const c = a[l].cost + lh(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function ih(e, t, r, a, s, o, l) {
  const i = a ? e.length : e.length - go, c = (v, h, g) => {
    const w = g > Oi;
    s(v, h, Math.round(w ? Vn : g), w);
  }, u = sh(r);
  let d = t;
  for (; d < i; ) {
    const v = [];
    let h = d, g = !0;
    for (; h < i && h - d < ll; ) {
      const k = In(e, h, l), P = h > 0 && In(e, h - 1, l) === k;
      let M = h + 1;
      for (; M < i && In(e, M, l) === k; ) M++;
      if (P || pa(e, h, M, 1, r, o) < u) break;
      if (M === i && !a) {
        g = !1;
        break;
      }
      v.push({ from: h, to: M }), h = M;
    }
    if (v.length) {
      if (!g || h === i && !a) return d;
      const k = il(v.length, u, (P, M) => pa(e, v[P].from, v[M - 1].to, M - P, r, o));
      h - d >= ll && h < i && k.length > 2 && (k.length -= 2);
      for (const P of k) c(v[P.from].from, v[P.to - 1].to, P.height);
      d = v[k[k.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const w = In(e, d, l);
    let x = d + 1;
    for (; x < i && In(e, x, l) === w; ) x++;
    let m = 0;
    for (let k = d; k < x; k++) m += mr(e[k]) * Vn;
    for (; m > r * oh; ) {
      let k = d + 1;
      for (; k < x && pa(e, d, k, 1, r, o) > Vn; ) k++;
      for (c(d, k, pa(e, d, k, 1, r, o)); d < k; d++) m -= mr(e[d]) * Vn;
    }
    if (x === i && !a) return d;
    const S = d;
    for (const k of il(x - S, u, (P, M) => pa(e, S + P, S + M, 1, r, o)))
      c(S + k.from, S + k.to, k.height);
    d = x;
  }
  return d;
}
function Ii(e, t, r, a, s, o, l = null) {
  const i = e[e.length - 1];
  let c = i ? i.top + i.height + an : 0;
  return (l ? ih : nh)(t, r, a, s, (d, v, h, g = !1) => {
    const w = [];
    for (let m = d; l && m < v; m++) {
      const S = In(t, m, l), k = m > 0 ? In(t, m - 1, l) : void 0;
      S !== k && w.push({ at: m, day: S, month: k === void 0 || S?.slice(0, 7) !== k?.slice(0, 7) });
    }
    const x = w.length ? Li + (w.some((m) => m.month) ? Ni : 0) + (d > 0 ? rh : 0) : 0;
    e.push({ top: c + x, height: h, from: d, to: v, lead: x, loose: g, days: w }), c += x + h + an;
  }, o, l);
}
function la(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    l > e.from && e.days?.some((d) => d.at === l) && (o += po - an);
    const i = ho(a, t[l]), c = Math.round(mr(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + an;
  }
  return s;
}
const ch = 160, uh = 210;
function dh(e, t, r, a) {
  if (!e.days.length) return [];
  const s = la(e, t, r, a), o = e.days.map((c, u) => {
    const d = s[c.at - e.from], v = e.days[u + 1], h = v ? s[v.at - e.from].x - po : r, g = Li + (c.month ? Ni : 0);
    return { ...c, x: d.x, w: h - d.x, top: e.top - g, height: g };
  }), l = o.some((c) => c.w < ch), i = o.some((c) => c.month && c.w < uh);
  return o.map((c) => ({ ...c, short: l, brief: i }));
}
function fh(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Xs(e, t) {
  return ts[e] ? fh(t, ts[e].steps.length) : [];
}
function Di(e, t, r, a) {
  const { steps: s, lean: o } = ts[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + th * (u + 1) / t) };
  });
}
function ys(e, t, r, a, s) {
  const o = Kn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of la(c, t, r, s))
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
const vh = 25;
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
    const v = cl(e, t, d).length;
    return v * d + an * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < vh && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = cl(e, t, a), i = (d) => d.reduce((v, h) => v + h, 0) + an * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - an * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((g) => {
      const w = {
        x: Math.round(h),
        y: Math.round(u + v * (a + an)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return h += g + an, w;
    });
  });
}
function dl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function hh(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const xs = (e) => {
  var t = ph();
  y(e, t);
};
var ph = /* @__PURE__ */ An('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), gh = /* @__PURE__ */ C('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), mh = /* @__PURE__ */ C('<button class="picture svelte-5g1i2z" type="button"><!></button>'), _h = /* @__PURE__ */ C('<div class="picture svelte-5g1i2z"><!></div>'), bh = /* @__PURE__ */ C('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), wh = /* @__PURE__ */ C('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), yh = /* @__PURE__ */ C('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), xh = /* @__PURE__ */ C("<div><!> <!></div>"), kh = /* @__PURE__ */ C('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Sh = /* @__PURE__ */ C('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Eh = /* @__PURE__ */ C('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Th = /* @__PURE__ */ C('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Mh = /* @__PURE__ */ C('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ah = /* @__PURE__ */ C('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Rh(e, t) {
  _t(t, !0);
  const r = (te, Pe = vn) => {
    var He = gh(), ft = Xe(He), Ft = p(ft, 2);
    let qt;
    j(
      (kn) => {
        ve(ft, "src", `/t/${Pe().s ?? ""}.webp`), ve(Ft, "src", `/d/${Pe().s ?? ""}.webp`), ve(Ft, "decoding", n($) >= 0 ? "sync" : "async"), qt = Oe(Ft, 1, "svelte-5g1i2z", null, qt, kn);
      },
      [() => ({ loaded: n(G).has(Pe().id) })]
    ), Tt("load", Ft, () => b(G, new Set(n(G)).add(Pe().id), !0)), y(te, He);
  };
  let a = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), v = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), g = re(t, "back", 3, !1), w = re(t, "forward", 3, !1), x = re(t, "onstep", 3, () => {
  }), m = re(t, "onreveal", 3, () => {
  }), S = re(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ V(xt(document.documentElement.clientWidth)), P = /* @__PURE__ */ V(xt(document.documentElement.clientHeight));
  const M = 84, L = 44, N = /* @__PURE__ */ q(() => n(k) < 640), D = /* @__PURE__ */ q(() => n(N) ? 64 : 28), W = /* @__PURE__ */ q(() => n(N) ? 12 : 72), z = /* @__PURE__ */ q(() => a().length > 1), R = /* @__PURE__ */ q(() => n(z) ? `${a().length} photos in this stack` : "One photo"), I = /* @__PURE__ */ q(() => a().findIndex((te) => te.id === s()));
  let F = /* @__PURE__ */ V(null), G = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ q(() => Math.max(0, n(k) - n(W) * 2)), ke = /* @__PURE__ */ q(() => Math.max(0, n(P) - n(D) - M)), ae = /* @__PURE__ */ q(() => ul(a(), n(le), n(ke)));
  let ne = /* @__PURE__ */ V(null);
  const $ = /* @__PURE__ */ q(() => hh(a(), n(ne))), we = /* @__PURE__ */ q(() => n(ae).map((te, Pe) => Pe === n($) ? ul([a()[Pe]], n(le), n(ke))[0] : te)), de = /* @__PURE__ */ q(() => n($) >= 0 ? `${n($) + 1} of ${a().length}` : `${a().length} photos`), se = /* @__PURE__ */ q(() => a()[n($) >= 0 ? n($) : Math.max(0, n(I))]);
  function Ae(te, Pe, He) {
    const ft = te.id === s() || He === n($) ? o() : l().get(te.id);
    return ft ? dl(
      {
        x: ft.left - n(W),
        y: ft.top - n(pe) - n(D),
        w: ft.width,
        h: ft.height
      },
      Pe
    ) : null;
  }
  let K = window.scrollY, pe = /* @__PURE__ */ V(0);
  St(() => {
    o(), K = window.scrollY;
  });
  let Le = /* @__PURE__ */ V(null);
  const be = /* @__PURE__ */ q(() => n(se)?.id);
  St(() => {
    const te = n(be);
    let Pe = !0;
    const He = setTimeout(
      async () => {
        const ft = await i()(te);
        Pe && b(Le, ft, !0);
      },
      90
    );
    return () => {
      Pe = !1, clearTimeout(He);
    };
  });
  const xe = 220, Te = 110, ye = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ce = /* @__PURE__ */ V(null), he = null, H = 0;
  const ge = (te) => n(F)?.querySelectorAll(".frame")[te];
  function _e() {
    he?.cancel(), he = null, b(ce, null);
  }
  async function Fe(te, Pe) {
    const He = n(F).querySelector(".frames").getBoundingClientRect(), ft = ge(te).getBoundingClientRect();
    if (_e(), b(ne, Pe, !0), ye() || (b(ce, a()[te].id, !0), await Tr(), !n(
      F
      // closed meanwhile
    ))) return;
    const Ft = {
      x: ft.left - He.left,
      y: ft.top - He.top,
      w: ft.width,
      h: ft.height
    }, qt = ge(te)?.animate({ transform: [dl(Ft, n(we)[te]) ?? "none", "none"] }, {
      duration: xe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!qt) return _e();
    he = qt, qt.onfinish = () => he === qt && _e();
  }
  let De = !1;
  function Ne(te, Pe) {
    n(ut) || (De = Pe, Fe(te, { id: a()[te].id, at: te }), n(F).focus({ preventScroll: !0 }));
  }
  async function Ce() {
    const te = n($);
    await Fe(te, null), De && n(F) && ge(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function We(te) {
    const Pe = n($) + te;
    Pe < 0 || Pe >= a().length || (_e(), b(ne, { id: a()[Pe].id, at: Pe }, !0));
  }
  St(() => {
    n($), a().length < 2 && b(ne, null), Tr().then(() => {
      document.activeElement === document.body && n(F)?.focus({ preventScroll: !0 });
    });
  });
  const qe = 1600;
  let Ge = /* @__PURE__ */ V(!1), at = 0;
  function wt() {
    b(Ge, !1), clearTimeout(at), at = setTimeout(() => b(Ge, !0), qe);
  }
  const At = 220;
  let ut = /* @__PURE__ */ V(!1), $e = 0;
  function ht() {
    n(ut) || (_e(), b(pe, window.scrollY - K), b(ut, !0), $e = setTimeout(S(), At));
  }
  function gt(te, Pe = !1) {
    if (n(ut)) return;
    if (n($) < 0) {
      x()(te, Pe);
      return;
    }
    const He = performance.now();
    Pe && He - H < Te || (H = He, We(te));
  }
  function ot(te) {
    const Pe = [...n(F).querySelectorAll("button:not(:disabled)")].filter((Ft) => Ft.checkVisibility({ visibilityProperty: !0 })), He = Pe.indexOf(document.activeElement), ft = He >= 0 || document.activeElement === n(F);
    (te.shiftKey ? He > 0 : ft && He < Pe.length - 1) || (te.preventDefault(), Pe.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function et(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        ot(te);
        return;
      }
      if (te.key === "Escape") {
        n($) >= 0 && !n(ut) ? Ce() : ht();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === n(F)) {
        if (te.preventDefault(), te.repeat || !n(z)) return;
        n($) >= 0 ? Ce() : Ne(Math.max(0, n(I)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), gt(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function st(te) {
    te.button !== 0 || !n(F).contains(te.target) || te.target.closest(".frame, .lane, .actions") || ht();
  }
  pn(() => (n(F)?.focus(), wt(), () => {
    he?.cancel(), clearTimeout(at), clearTimeout($e);
  }));
  var _ = Ah();
  Tt("keydown", Qt, et), Tt("pointerdown", Qt, st), Tt("pointermove", Qt, wt);
  let T;
  Et(_, "", {}, { "--leave": "220ms" });
  var X = f(_);
  let ie, Re;
  ct(X, 31, a, (te) => te.id, (te, Pe, He) => {
    var ft = xh();
    let Ft, qt;
    var kn = f(ft);
    {
      var A = (ue) => {
        var oe = mh(), je = f(oe);
        r(je, () => n(Pe)), j(() => ve(oe, "aria-label", n(He) === n($) ? "Back to the whole stack" : `Enlarge photo ${n(He) + 1} of ${a().length}${n(He) === n(I) ? ", the cover" : ""}`)), Q("click", oe, (dt) => n(He) === n($) ? Ce() : Ne(n(He), dt.detail === 0)), y(ue, oe);
      }, B = (ue) => {
        var oe = _h(), je = f(oe);
        r(je, () => n(Pe)), y(ue, oe);
      };
      J(kn, (ue) => {
        n(z) ? ue(A) : ue(B, -1);
      });
    }
    var U = p(kn, 2);
    {
      var ee = (ue) => {
        var oe = yh();
        let je;
        var dt = f(oe);
        {
          var Bt = (Sn) => {
            var Rn = bh(), br = f(Rn);
            xs(br), y(Sn, Rn);
          }, Ht = (Sn) => {
            var Rn = wh(), br = f(Rn);
            xs(br), Q("click", Rn, () => d()("cover", n(Pe))), y(Sn, Rn);
          };
          J(dt, (Sn) => {
            n(He) === n(I) ? Sn(Bt) : Sn(Ht, -1);
          });
        }
        var gn = p(dt, 2);
        j(() => je = Oe(oe, 1, "tools svelte-5g1i2z", null, je, {
          small: n(we)[n(He)].w < 264,
          tiny: n(we)[n(He)].w < 130
        })), Q("click", gn, () => d()("remove", n(Pe))), y(ue, oe);
      };
      J(U, (ue) => {
        n(z) && u() && ue(ee);
      });
    }
    j(
      (ue, oe) => {
        Ft = Oe(ft, 1, "frame svelte-5g1i2z", null, Ft, ue), qt = Et(ft, "", qt, oe);
      },
      [
        () => ({
          cover: n(He) === n(I),
          large: n(He) === n($),
          top: n(Pe).id === n(ce),
          flies: n(He) === n(I) || l().has(n(Pe).id) || n(ut) && n(He) === n($)
        }),
        () => ({
          left: `${n(we)[n(He)].x ?? ""}px`,
          top: `${n(we)[n(He)].y ?? ""}px`,
          width: `${n(we)[n(He)].w ?? ""}px`,
          height: `${n(we)[n(He)].h ?? ""}px`,
          "--flight": Ae(n(Pe), n(we)[n(He)], n(He))
        })
      ]
    ), Fu(ft, () => Gv, () => ({ duration: n($) >= 0 || ye() ? 0 : 220 })), y(te, ft);
  });
  var ze = p(X, 2);
  let Y;
  var fe = f(ze);
  {
    var Ke = (te) => {
      var Pe = kh(), He = f(Pe);
      j(() => O(He, n(de))), y(te, Pe);
    };
    J(fe, (te) => {
      n(z) && te(Ke);
    });
  }
  var Be = p(fe, 2), Ye = f(Be), Ee = p(Be, 2);
  {
    var Se = (te) => {
      var Pe = Sh(), He = Xe(Pe);
      let ft;
      var Ft = f(He);
      xs(Ft);
      var qt = p(Ft, 1, !0), kn = p(He, 2), A = f(kn);
      j(() => {
        ft = Oe(He, 1, "crown svelte-5g1i2z", null, ft, { on: n($) === n(I) }), ve(He, "aria-disabled", n($) === n(I)), O(qt, n($) === n(I) ? "Cover" : "Make cover"), O(A, n(N) ? "Take out" : "Take out of stack");
      }), Q("click", He, () => n($) !== n(I) && d()("cover", n(se))), Q("click", kn, () => d()("remove", n(se))), y(te, Pe);
    }, Ie = (te) => {
      var Pe = Eh(), He = p(f(Pe)), ft = f(He);
      j(
        (Ft) => {
          Pe.disabled = !n(Le)?.day, O(ft, Ft);
        },
        [() => n(Le)?.day ? nt(n(Le).count) : ""]
      ), Q("click", Pe, () => c()(s())), y(te, Pe);
    };
    J(Ee, (te) => {
      n($) >= 0 && u() ? te(Se) : c() && te(Ie, 1);
    });
  }
  var Ue = p(Ee, 2);
  {
    var lt = (te) => {
      var Pe = Th();
      j(() => ve(Pe, "title", n(z) && n($) < 0 ? "Show the cover in its folder" : null)), Q("click", Pe, () => m()(n(se))), y(te, Pe);
    };
    J(Ue, (te) => {
      n(N) && n($) >= 0 || te(lt);
    });
  }
  var Je = p(Ue, 2);
  {
    var Me = (te) => {
      var Pe = Mh(), He = f(Pe);
      j(() => O(He, n(z) ? "Reset stack" : "Put back in stack")), Q("click", Pe, () => d()("reset")), y(te, Pe);
    }, Ve = /* @__PURE__ */ q(() => n($) < 0 && u() && (n(z) || $v(u())));
    J(Je, (te) => {
      n(Ve) && te(Me);
    });
  }
  Yt(ze, (te) => Ut?.(te));
  var Ze = p(ze, 2);
  let mt, Rt;
  var Dt = f(Ze);
  Yt(Dt, (te) => Ut?.(te));
  var Wt = p(Ze, 2);
  let jt, Kt;
  var yt = f(Wt);
  Yt(yt, (te) => Ut?.(te));
  var zt = p(Wt, 2);
  let Ct;
  var Jt = f(zt);
  Yt(Jt, (te) => Ut?.(te)), cn(_, (te) => b(F, te), () => n(F)), j(
    (te) => {
      T = Oe(_, 1, "glass pane svelte-5g1i2z", null, T, {
        resting: n(Ge),
        leaving: n(ut),
        still: h(),
        fixing: v()
      }), ve(_, "aria-label", n(R)), ie = Oe(X, 1, "frames svelte-5g1i2z", null, ie, { one: n($) >= 0, moving: n(ce) !== null }), Re = Et(X, "", Re, { inset: `${n(D) ?? ""}px ${n(W) ?? ""}px 84px` }), Y = Oe(ze, 1, "glass actions svelte-5g1i2z", null, Y, { narrow: n(N) }), O(Ye, te), mt = Oe(Ze, 1, "lane svelte-5g1i2z", null, mt, { narrow: n(N) }), Rt = Et(Ze, "", Rt, {
        width: "44px",
        left: `${(n(N) ? n(W) : (n(W) - L) / 2) ?? ""}px`
      }), ve(Dt, "title", `${n($) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(Dt, "aria-label", n($) >= 0 ? "Previous in this stack" : "Previous"), Dt.disabled = n($) >= 0 ? n($) === 0 : !g(), jt = Oe(Wt, 1, "lane svelte-5g1i2z", null, jt, { narrow: n(N) }), Kt = Et(Wt, "", Kt, {
        width: "44px",
        right: `${(n(N) ? n(W) : (n(W) - L) / 2) ?? ""}px`
      }), ve(yt, "title", `${n($) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(yt, "aria-label", n($) >= 0 ? "Next in this stack" : "Next"), yt.disabled = n($) >= 0 ? n($) === a().length - 1 : !w(), Ct = Et(zt, "", Ct, {
        width: "44px",
        right: `${(n(N) ? n(W) : (n(W) - L) / 2) ?? ""}px`
      }), ve(Jt, "title", n($) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Le)?.day ? Fr(n(Le).day, n(N) ? "short" : "long") : ""
    ]
  ), Q("click", Dt, () => gt(-1)), Q("click", yt, () => gt(1)), Q("click", Jt, ht), Hr(_, "clientWidth", (te) => b(k, te)), Hr(_, "clientHeight", (te) => b(P, te)), y(e, _), bt();
}
Mt(["click"]);
var Ph = /* @__PURE__ */ C('<span class="err svelte-uzy12d"> </span>'), Ch = /* @__PURE__ */ C('<span class="muted svelte-uzy12d"> </span>'), Lh = /* @__PURE__ */ C(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Nh = /* @__PURE__ */ C('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Oh(e, t) {
  _t(t, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await Lt.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Nh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = Ph(), w = f(g);
      j(() => O(w, n(s))), y(h, g);
    }, v = (h) => {
      var g = Xn(), w = Xe(g);
      {
        var x = (S) => {
          var k = Ch(), P = f(k);
          j(
            (M) => O(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${M ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), y(S, k);
        }, m = (S) => {
          var k = Lh(), P = f(k), M = f(P), L = p(P, 2), N = f(L);
          j(
            (D) => {
              O(M, D), O(N, n(r).command);
            },
            [() => nt(n(r).worklist)]
          ), y(S, k);
        };
        J(w, (S) => {
          n(r).worklist === 0 ? S(x) : S(m, -1);
        });
      }
      y(h, g);
    };
    J(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  j(() => {
    i.disabled = n(a), O(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), y(e, l), bt();
}
Mt(["click"]);
var Ih = /* @__PURE__ */ C("<button> </button>"), Dh = /* @__PURE__ */ C('<p class="bad svelte-1xjbga"> </p>'), jh = /* @__PURE__ */ C('<p class="muted svelte-1xjbga"> </p>'), zh = /* @__PURE__ */ An('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Fh = /* @__PURE__ */ An('<path d="m4 4 8 8M12 4l-8 8"></path>'), qh = /* @__PURE__ */ An('<circle cx="8" cy="8"></circle>'), Bh = /* @__PURE__ */ C('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Hh = /* @__PURE__ */ C('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Kh = /* @__PURE__ */ C(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Yh = /* @__PURE__ */ C('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Uh(e, t) {
  _t(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ q(() => n(a)?.state === "running"), u = /* @__PURE__ */ q(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => n(a)?.steps.find((K) => K.state === "failed"));
  St(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const K = await Lt.rebuildStatus();
      b(a, K, !0), b(o, null), K.state === "done" && K.started_at !== n(i) && (b(i, K.started_at, !0), t.oncomplete?.());
    } catch (K) {
      b(o, String(K), !0);
    }
  }
  pn(() => {
    v();
  }), St(() => {
    if (!n(c)) return;
    const K = setInterval(v, 700);
    return () => clearInterval(K);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(a, await Lt.rebuild(), !0);
    } catch (K) {
      b(o, String(K), !0);
    }
  }
  var g = Yh(), w = Xe(g), x = f(w), m = f(x), S = p(x, 2);
  {
    var k = (K) => {
      var pe = Ih();
      let Le;
      var be = f(pe);
      j(() => {
        Le = Oe(pe, 1, "link svelte-1xjbga", null, Le, { bad: n(a).state === "failed" }), O(be, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", pe, () => b(s, !0)), y(K, pe);
    };
    J(S, (K) => {
      n(a) && n(a).state !== "idle" && K(k);
    });
  }
  var P = p(w, 2), M = f(P), L = f(M), N = f(L), D = p(L, 2);
  {
    var W = (K) => {
      var pe = Dh(), Le = f(pe);
      j(() => O(Le, n(o))), y(K, pe);
    };
    J(D, (K) => {
      n(o) && K(W);
    });
  }
  var z = p(D, 2), R = f(z);
  {
    var I = (K) => {
      var pe = $t();
      j(() => O(pe, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(K, pe);
    }, F = (K) => {
      var pe = $t("The grid now matches your rules.");
      y(K, pe);
    }, G = (K) => {
      var pe = $t("This can take a few minutes. You can close this and it carries on.");
      y(K, pe);
    };
    J(R, (K) => {
      n(a)?.state === "failed" ? K(I) : n(a)?.state === "done" ? K(F, 1) : n(c) && K(G, 2);
    });
  }
  var le = p(z, 2);
  {
    var ke = (K) => {
      var pe = jh(), Le = f(pe);
      j(() => O(Le, n(a).error)), y(K, pe);
    };
    J(le, (K) => {
      n(a)?.state === "failed" && K(ke);
    });
  }
  var ae = p(le, 2);
  ct(ae, 21, () => n(a)?.steps ?? [], rr, (K, pe) => {
    var Le = Hh(), be = f(Le), xe = f(be), Te = f(xe);
    {
      var ye = (qe) => {
        var Ge = zh();
        y(qe, Ge);
      }, ce = (qe) => {
        var Ge = Fh();
        y(qe, Ge);
      }, he = (qe) => {
        var Ge = qh();
        j(() => ve(Ge, "r", n(pe).state === "running" ? 4 : 2)), y(qe, Ge);
      };
      J(Te, (qe) => {
        n(pe).state === "done" ? qe(ye) : n(pe).state === "failed" ? qe(ce, 1) : qe(he, -1);
      });
    }
    var H = p(be, 2), ge = f(H), _e = p(ge), Fe = f(_e), De = p(H, 2), Ne = f(De), Ce = p(De, 2);
    {
      var We = (qe) => {
        var Ge = Bh(), at = p(f(Ge), 2), wt = f(at);
        j(
          (At) => {
            Ge.open = n(pe).state === "failed", O(wt, At);
          },
          [() => n(pe).log.join(`
`)]
        ), y(qe, Ge);
      };
      J(Ce, (qe) => {
        n(pe).log.length && qe(We);
      });
    }
    j(() => {
      Oe(Le, 1, so(n(pe).state), "svelte-1xjbga"), O(ge, r[n(pe).name] ?? n(pe).name), O(Fe, `, ${n(pe).state ?? ""}`), O(Ne, n(pe).seconds === null ? "" : n(pe).seconds + " s");
    }), y(K, Le);
  });
  var ne = p(ae, 2);
  {
    var $ = (K) => {
      var pe = Kh(), Le = p(f(pe), 6), be = f(Le);
      j(() => O(be, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(K, pe);
    };
    J(ne, (K) => {
      n(u) && K($);
    });
  }
  var we = p(ne, 2), de = f(we), se = f(de), Ae = p(de, 2);
  Fl(Ae), cn(P, (K) => b(l, K), () => n(l)), j(() => {
    x.disabled = n(c), O(m, n(c) ? "Applying…" : "Apply to grid"), O(N, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), O(se, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", x, h), Tt("close", P, () => b(s, !1)), Q("click", P, (K) => K.target === n(l) && b(s, !1)), Q("click", Ae, () => b(s, !1)), y(e, g), bt();
}
Mt(["click"]);
var Wh = /* @__PURE__ */ C('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), fl = /* @__PURE__ */ C("<option> </option>"), Gh = /* @__PURE__ */ C('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Xh = /* @__PURE__ */ C('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Vh(e, t) {
  _t(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ q(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ q(() => (r()?.decision ?? "exclude") === "exclude"), w = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const M = s().candidate_excluded_paths - s().excluded_paths, L = Mn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!M) return "Changes nothing with your current rules.";
    const N = `${nt(Math.abs(M))} ${Math.abs(M) === 1 ? "file" : "files"} (${L})`;
    return M > 0 ? `Excludes ${N} more.` : `Brings back ${N}.`;
  });
  function x(M, L) {
    const N = { ...r(), [M]: L };
    if (M === "column") {
      const D = i[L] ?? ["="];
      D.includes(N.op) || (N.op = D[0]), N.value = d.has(L) ? 0 : "";
    }
    M === "op" && L === "is null" && (N.value = null), M === "value" && d.has(N.column) && (N.value = Number(L) || 0), t.onedit(N);
  }
  var m = Xn(), S = Xe(m);
  {
    var k = (M) => {
      var L = Wh(), N = f(L), D = f(N), W = p(N, 2);
      j((z) => O(D, `Showing ${z ?? ""}.`), [() => es(r()).toLowerCase()]), Q("click", W, function(...z) {
        t.onclear?.apply(this, z);
      }), y(M, L);
    }, P = (M) => {
      var L = Xh(), N = f(L), D = f(N), W = f(D);
      W.value = W.__value = "exclude";
      var z = p(W);
      z.value = z.__value = "include";
      var R;
      Ia(D);
      var I = p(D, 2);
      ct(I, 21, () => l, rr, (ce, he) => {
        var H = fl(), ge = f(H), _e = {};
        j(() => {
          O(ge, c[n(he)]), _e !== (_e = n(he)) && (H.value = (H.__value = n(he)) ?? "");
        }), y(ce, H);
      });
      var F;
      Ia(I);
      var G = p(I, 2);
      ct(G, 21, () => n(v), rr, (ce, he) => {
        var H = fl(), ge = f(H), _e = {};
        j(() => {
          O(ge, u[n(he)]), _e !== (_e = n(he)) && (H.value = (H.__value = n(he)) ?? "");
        }), y(ce, H);
      });
      var le;
      Ia(G);
      var ke = p(G, 2);
      {
        var ae = (ce) => {
          var he = Gh();
          j(() => Xr(he, r().value ?? "")), Q("input", he, (H) => x("value", H.currentTarget.value)), y(ce, he);
        };
        J(ke, (ce) => {
          n(h) && ce(ae);
        });
      }
      var ne = p(ke, 2), $ = f(ne);
      $.value = $.__value = "end";
      var we = p($);
      we.value = we.__value = "0";
      var de;
      Ia(ne);
      var se = p(N, 2), Ae = f(se), K = f(Ae), pe = f(K), Le = p(K, 2), be = f(Le), xe = p(Ae, 2), Te = f(xe), ye = p(xe, 2);
      j(
        (ce, he, H) => {
          R !== (R = r().decision ?? "exclude") && (D.value = (D.__value = r().decision ?? "exclude") ?? "", ba(D, r().decision ?? "exclude")), F !== (F = r().column) && (I.value = (I.__value = r().column) ?? "", ba(I, r().column)), le !== (le = r().op) && (G.value = (G.__value = r().op) ?? "", ba(G, r().op)), de !== (de = ce) && (ne.value = (ne.__value = ce) ?? "", ba(ne, ce)), O(pe, n(w)), ve(Le, "title", he), O(be, H), xe.disabled = a(), O(Te, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Zf(r()),
          () => es(r())
        ]
      ), Q("change", D, (ce) => x("decision", ce.currentTarget.value)), Q("change", I, (ce) => x("column", ce.currentTarget.value)), Q("change", G, (ce) => x("op", ce.currentTarget.value)), Q("change", ne, (ce) => x("at", ce.currentTarget.value)), Q("click", xe, function(...ce) {
        t.onconfirm?.apply(this, ce);
      }), Q("click", ye, function(...ce) {
        t.onclear?.apply(this, ce);
      }), y(M, L);
    };
    J(S, (M) => {
      r() && t.screen.rule === !1 ? M(k) : r() && M(P, 1);
    });
  }
  y(e, m), bt();
}
Mt(["click", "change", "input"]);
var Jh = /* @__PURE__ */ C('<span class="svelte-aof9c2"> </span>'), Zh = /* @__PURE__ */ C('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Qh = /* @__PURE__ */ C('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), $h = /* @__PURE__ */ C('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function ep(e, t) {
  _t(t, !0);
  let r = re(t, "rules", 19, () => []), a = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = $h(), l = f(o), i = p(f(l));
  {
    var c = (x) => {
      var m = Jh(), S = f(m);
      j(() => O(S, r().length)), y(x, m);
    };
    J(i, (x) => {
      r().length && x(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  ct(h, 19, r, (x) => x.id, (x, m, S) => {
    var k = Zh(), P = f(k), M = f(P), L = p(P, 2), N = f(L), D = p(L, 2);
    let W;
    var z = f(D), R = p(D, 2), I = f(R), F = p(R, 2), G = f(F), le = p(G, 2), ke = p(le, 2);
    j(
      (ae, ne, $) => {
        O(M, n(S) + 1), ve(L, "title", n(m).predicate), O(N, ae), W = Oe(D, 1, "dec svelte-aof9c2", null, W, { exclude: n(m).decision === "exclude" }), O(z, n(m).decision === "exclude" ? "Exclude" : "Keep"), O(I, `${ne ?? ""} files · ${$ ?? ""}`), G.disabled = s() || n(S) === 0, ve(G, "aria-label", `Move rule ${n(S) + 1} up`), le.disabled = s() || n(S) === r().length - 1, ve(le, "aria-label", `Move rule ${n(S) + 1} down`), ke.disabled = s(), ve(ke, "aria-label", `Delete rule ${n(S) + 1}`);
      },
      [
        () => es(n(m).term),
        () => nt(n(m).paths),
        () => Mn(n(m).bytes)
      ]
    ), Q("click", G, () => t.onmove(n(m), n(S) - 1)), Q("click", le, () => t.onmove(n(m), n(S) + 1)), Q("click", ke, () => t.ondelete(n(m))), y(x, k);
  });
  var g = p(h, 2);
  {
    var w = (x) => {
      var m = Qh(), S = p(f(m), 6), k = f(S);
      j((P, M) => O(k, `${P ?? ""} files · ${M ?? ""}`), [
        () => nt(a().paths),
        () => Mn(a().bytes)
      ]), y(x, m);
    };
    J(g, (x) => {
      a() && x(w);
    });
  }
  j(() => O(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), bt();
}
Mt(["click"]);
function ns(e) {
  return e.k ?? e.s;
}
function Wr(e) {
  const t = e.m ?? [e];
  return {
    key: ns(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function tp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || np(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function np(e, t) {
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
function rp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function ap(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${ji(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ji(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function sp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return ap(e) + `
` + r;
}
function op() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(l, i, c, u, d = null) {
      (l[0] !== e[0] || l.length < r || i !== a || c !== s || d !== o) && (t = [], r = 0, a = i, s = c, o = d), e = l, !(a <= 0) && (r = Ii(t, e, r, a, u, s, o));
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
    rowOf: (l) => t[zi(t, l)],
    /** The first item whose whole row is below `y`. */
    firstBelow(l) {
      const i = Kn(t, l, l);
      if (!i) return -1;
      const c = t[i[0]];
      return (c.top < l ? t[i[0] + 1] ?? c : c).from;
    },
    step: (l, i, c, u) => lp({ rows: t, items: e, width: a, look: s }, l, i, c, u)
  };
}
function zi(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function lp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = zi(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const h = la(e[d], t, r, a)[s - e[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const w = (S) => Math.max(S.x - g, g - S.x - S.w, 0);
  return { at: la(e[v], t, r, a).reduce(
    (S, k) => w(k) < w(S) ? k : S
  ).index, goal: g };
  function m(S) {
    return Kn(e, S, S)[0];
  }
}
var ip = /* @__PURE__ */ C('<div aria-hidden="true">&nbsp;</div>');
function cp(e, t) {
  _t(t, !0);
  let r = re(t, "quiet", 3, !1);
  const a = 700;
  let s = /* @__PURE__ */ V(null);
  pn(() => {
    const i = n(s).firstChild;
    let c = "", u = !1, d = 0;
    function v() {
      const g = window.scrollY;
      clearTimeout(d);
      const w = g > 0 ? t.dayAt(g) : void 0;
      if (w === void 0) return;
      const x = w ? w.slice(0, 7) : "none";
      x !== c && (c = x, i.data = io(w)), u || n(s).classList.toggle("shown", u = !0);
    }
    function h() {
      clearTimeout(d), d = setTimeout(() => n(s).classList.toggle("shown", u = !1), a);
    }
    return window.addEventListener("scroll", v, { passive: !0 }), window.addEventListener("scrollend", h), () => {
      clearTimeout(d), window.removeEventListener("scroll", v), window.removeEventListener("scrollend", h);
    };
  });
  var o = ip();
  let l;
  cn(o, (i) => b(s, i), () => n(s)), Yt(o, (i) => Ut?.(i)), j(() => l = Oe(o, 1, "glass date svelte-1y04kqt", null, l, { quiet: r() })), y(e, o), bt();
}
const Zr = 256, hl = Zr * Zr / 2, Gr = 256, up = 128, dp = 64, pl = 2, fp = 2, vp = 5e3, hp = 8, pp = 16, gp = 4, mp = 5, gl = 1, Ss = 13, _p = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, bp = 3, wp = 12, yp = `#version 300 es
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
}`, xp = `#version 300 es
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
function kp(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Sp(e, t, r, a, s) {
  const o = s ? r - t * (1 + gl) : t * gl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Ep(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, yp], [e.FRAGMENT_SHADER, xp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Tp(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Ep(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, w = !1, x = !1;
  a.useProgram(o);
  const m = (ye) => a.getUniformLocation(o, ye), S = m("size"), k = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ye of [0, 1, 2, 3])
    a.enableVertexAttribArray(ye), a.vertexAttribDivisor(ye, 1);
  a.enable(a.BLEND);
  const P = [];
  let M = 0, L = !1, N = 0, D = 0;
  function W() {
    for (; !x && !w && !L && M < pl && M + P.length < pl + fp; ) {
      const ye = t.next(dp);
      if (!ye.length) break;
      for (const ce of ye) d.add(ce);
      R(ye);
    }
    x || M || P.length || (v.size && !w && !D && N < hp && (D = setTimeout(z, vp * 2 ** Math.min(N++, 4))), t.idle());
  }
  function z() {
    clearTimeout(D), D = 0, L = !1;
    for (const ye of v) d.delete(ye);
    v.clear(), W();
  }
  async function R(ye) {
    M++;
    try {
      const ce = await fetch("/g?s=" + ye.join("."));
      if (!ce.ok) throw new Error(String(ce.status));
      const he = new Uint8Array(await ce.arrayBuffer()), H = ye.filter((ge, _e) => he[_e] === 1);
      H.length && (P.push({ hashes: H, data: he.subarray(ye.length) }), N = 0), ye.forEach((ge, _e) => he[_e] === 1 || v.add(ge));
    } catch {
      for (const ce of ye) v.add(ce);
      L = !0;
    }
    M--, !x && (P.length && G(), W());
  }
  const I = [];
  let F = 0;
  function G() {
    !F && !x && (F = requestAnimationFrame(le));
  }
  function le() {
    if (F = 0, x) return;
    for (; I.length && a.getSyncParameter(I[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(I.shift());
    const ye = performance.now() + 2;
    let ce = !1;
    for (; P.length && !w && I.length < gp && performance.now() < ye; ) {
      const he = P[0], H = g % Gr;
      if (H === 0 && !ke()) break;
      const ge = Math.min(pp, he.hashes.length, Gr - H);
      a.bindTexture(i, h[Math.floor(g / Gr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        H,
        Zr,
        Zr,
        ge,
        l,
        he.data.subarray(0, ge * hl)
      );
      for (const _e of he.hashes.splice(0, ge))
        u.set(_e, g++), se.has(_e) && (Ae = !0);
      he.data = he.data.subarray(ge * hl), he.hashes.length || P.shift(), I.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), ce = !0;
    }
    w && (P.length = 0), ce && t.arrived(), P.length && G(), W();
  }
  function ke() {
    if (h.length >= up)
      return w = !0, !1;
    const ye = a.createTexture();
    return a.bindTexture(i, ye), a.texStorage3D(i, 1, l, Zr, Zr, Gr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ye), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(ye), !0);
  }
  let ae = 0, ne = 0, $ = 0, we = 0, de = !0;
  const se = /* @__PURE__ */ new Set();
  let Ae = !1, K = "", pe = null;
  function Le(ye) {
    const ce = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ce === K && pe === (ye === "framed") && !de) return !1;
    K = ce, pe = ye === "framed";
    const { rim: he, ink: H, drops: ge, shine: _e, dim: Fe } = _p[K];
    return a.uniform1f(m("px"), we), a.uniform4fv(m("rim"), he), a.uniform3fv(m("shadow"), H), a.uniform3fv(m("drops"), ge), a.uniform1f(m("shine"), _e), a.uniform1f(m("dim"), Fe), a.uniform1f(m("frame"), pe ? bp * we : 0), !0;
  }
  function be({ rows: ye, items: ce, width: he, look: H, top: ge, upward: _e, vh: Fe, whole: De, between: Ne }) {
    if (x || he <= 0) return;
    const Ce = window.devicePixelRatio || 1, We = Math.min(Fe * mp, Math.ceil(De), Math.floor(c / Ce));
    if (r.hidden = We <= 0, r.hidden) return;
    (We !== ne || he !== $ || Ce !== we) && (ne = We, $ = he, we = Ce, r.width = Math.round(he * Ce), r.height = Math.round(We * Ce), r.style.width = he + "px", r.style.height = We + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(S, r.width, r.height), de = !0), Le(H) && (de = !0);
    const qe = Sp(ge, Fe, ne, De, _e), Ge = ge - ae < Fe * (_e ? 2 : 0.25) && ae > 0 || ae + ne - ge - Fe < Fe * (_e ? 0.25 : 2) && ae + ne < De;
    if (!de && (!Ge || qe === ae)) return;
    de = !1, ae = qe, r.style.transform = "translateY(" + ae + "px)";
    const at = [];
    let wt = 0;
    se.clear(), Ae = !1;
    const At = (ot, et, st, _, T, X, ie, Re, ze) => {
      let Y = u.get(ot.s);
      Y === void 0 && (se.add(ot.s), Y = u.get(et.s), ot = et);
      const fe = Y === void 0 ? 0 : Math.floor(Y / Gr), [Ke, Be] = kp(ot, X, ie), Ye = at[Math.max(0, ze)] ??= /* @__PURE__ */ new Map();
      let Ee = Ye.get(fe);
      Ee || Ye.set(fe, Ee = []), Ee.push(
        _ * Ce,
        (T - ae) * Ce,
        X * Ce,
        ie * Ce,
        Ke,
        Be,
        Y === void 0 ? -1 : Y % Gr,
        (ze < 0 ? 3 : 5) * Ce,
        st[0],
        st[1],
        st[2],
        ze,
        Math.min(Re, ie) * Ce
      ), wt++;
    }, ut = Ne(ae, ae + ne);
    for (let ot = ut ? ut[0] : 0; ut && ot <= ut[1]; ot++) {
      const et = ye[ot];
      for (const st of la(et, ce, he, H)) {
        const _ = ce[st.index], T = et.height - st.dy, X = et.top + st.dy, ie = u.has(_.s) ? [0, 0, 0] : t.colour(_);
        if (!ie) {
          se.add(_.s);
          continue;
        }
        const Re = Xs(H, _);
        At(_, _, ie, st.x, X, st.w, T, T, Re.length ? 0 : -1), Re.length && Di(H, Re.length, st.w, T).forEach(({ rest: ze }, Y) => {
          const fe = st.w * (1 - ze.s) / 2, Ke = -ze.y - T * (1 - ze.s) / 2;
          At(Re[Y], _, ie, st.x + fe, X - Ke, st.w * ze.s, T * ze.s, Ke + 6, Y + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !wt) return;
    const $e = new Float32Array(wt * Ss);
    let ht = 0;
    at.reverse();
    for (const ot of at)
      for (const et of ot?.values() ?? [])
        $e.set(et, ht), ht += et.length;
    a.bufferData(a.ARRAY_BUFFER, $e, a.STREAM_DRAW);
    let gt = 0;
    for (const ot of at)
      if (ot) {
        if (at.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, wp * Ce);
          let et = 0;
          for (const st of ot.values()) et += st.length;
          xe(gt, et);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, 0);
        for (const [et, st] of ot)
          a.bindTexture(i, h[et] ?? null), xe(gt, st.length), gt += st.length;
      }
  }
  function xe(ye, ce) {
    let he = ye * 4;
    [4, 4, 3, 2].forEach((H, ge) => {
      a.vertexAttribPointer(ge, H, a.FLOAT, !1, Ss * 4, he), he += H * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, ce / Ss);
  }
  function Te() {
    x = !0, clearTimeout(D), cancelAnimationFrame(F), P.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (Te(), t.lost());
  }), e.prepend(r), {
    paint: be,
    /** Whether a photograph's picture is here to draw. */
    has: (ye) => u.has(ye),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ye) => d.has(ye),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, L ? z() : W();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Ae && (de = !0), Ae;
    },
    destroy() {
      Te(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const ml = 2500, Mp = 6e4, _l = 2, Ap = 200, bl = 0.5, Rp = 2, Pp = 2, Cp = 3e3, Lp = 4, wl = 1, Es = 2, yl = 4, Np = 3e7, xl = 1.2, Ts = 110, Op = 40, Ip = 2200, Hn = /* @__PURE__ */ new WeakMap();
function Dp(e) {
  return Hn.get(e).photo.getBoundingClientRect();
}
function jp(e) {
  const { cards: t } = Hn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function zp(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, h = r.look ?? "plain", g = r.order ?? null, w = 0, x = null, m = null, S = null, k = null, P = !1, M = !1, L = 0, N = 0, D = 0, W = r.onState || (() => {
  }), z = !0, R = 0, I = !1, F = !1;
  function G(A) {
    if (L <= 0) return;
    const B = s.length;
    if (v = Ii(s, a, v, L, A, h, g), s.length > B) {
      const U = s[s.length - 1];
      w = U.top + U.height + an;
      for (const ee of s.slice(B)) o.push(...dh(ee, a, L, h));
    }
    ke();
  }
  function le() {
    if (m === null || P || L <= 0 || v >= m) return 0;
    const A = s.length ? v / s.length : Math.max(1, L / Vn), B = s.length ? w / s.length : Vn + an, U = Math.round((m - v) / A * B);
    return Math.max(0, Math.min(U, Np - w));
  }
  function ke() {
    e.style.height = w + le() + "px", t.style.top = Math.max(0, w - 1) + "px";
  }
  function ae() {
    return window.scrollY - e.offsetTop;
  }
  function ne(A) {
    for (const ue of [c, i])
      for (let oe = ue.length - 1; oe >= 0; oe--)
        if (ue[oe].classList.contains("stacked") === A) return ue.splice(oe, 1)[0];
    const B = document.createElement("div");
    B.className = A ? "tile stacked" : "tile", B.tabIndex = -1;
    const U = document.createElement("div");
    U.className = "tile-photo";
    const ee = document.createElement("img");
    return ee.decoding = "async", ee.draggable = !1, ee.addEventListener("load", () => B.classList.add("loaded")), ee.addEventListener("error", () => B.classList.add("missing")), U.appendChild(ee), B.appendChild(U), Hn.set(B, { img: ee, photo: U, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(B), B;
  }
  function $(A, B, U = !1) {
    const ee = Hn.get(B);
    for (const ue of [ee.img, ...ee.cards.map((oe) => oe.firstChild)])
      ue.complete || ue.removeAttribute("src");
    if (ee.asked = !1, B.classList.remove("loaded", "missing", "error", "found"), ee.photo.style.backgroundImage = "", l.delete(A), ee.kept = U && !B.contains(document.activeElement), ee.kept) {
      c.push(B);
      return;
    }
    B.remove(), i.push(B);
  }
  function we(A) {
    const B = Hn.get(A);
    if (!B.asked) return;
    B.cards.slice(0, B.frames.length).every((ee) => ee.firstChild.complete) && A.classList.add("dealt");
  }
  function de(A, B) {
    const U = Hn.get(A);
    for (; U.cards.length < B; ) {
      const ee = document.createElement("div");
      ee.className = "print", ee.hidden = !0;
      const ue = document.createElement("img");
      ue.decoding = "async", ue.draggable = !1, ue.fetchPriority = "low", ue.addEventListener("load", () => {
        ee.classList.add("in"), we(A);
      }), ue.addEventListener("error", () => we(A)), ee.appendChild(ue), A.insertBefore(ee, A.firstChild), ee.style.setProperty("--deep", String(U.cards.length + 1)), U.cards.push(ee);
    }
    U.tally || (U.tally = document.createElement("span"), U.tally.className = "tally-chip", U.tally.textContent = "0", U.photo.appendChild(U.tally));
  }
  function se(A, B, U, ee, ue) {
    const oe = Hn.get(A);
    U.length && de(A, U.length), A.classList.remove("dealt"), oe.frames = U, oe.w = ee, oe.h = ue;
    for (const je of oe.cards)
      je.hidden || (je.hidden = !0, je.className = "print");
    oe.tally && (oe.tally.firstChild.data = String(B.n));
  }
  function Ae(A, B) {
    const U = Di(h, A.frames.length, A.w, A.h);
    A.frames.forEach((ee, ue) => {
      const oe = A.cards[ue];
      oe.dataset.id = String(ee.id), oe.className = B ? "print" : "print prompt", oe.style.setProperty("--rest", K(U[ue].rest)), oe.style.setProperty("--open", K(U[ue].open)), oe.hidden = !1, oe.firstChild.src = "/t/" + ee.s + ".webp";
    });
  }
  const K = ({ y: A, s: B }) => `translateY(${A.toFixed(2)}px) scale(${B.toFixed(4)})`;
  let pe = 0;
  function Le(A = ae()) {
    if (clearTimeout(pe), pe = 0, h === "plain" || !z) return;
    const B = window.innerHeight, U = A - B / 2, ee = Kn(s, U, U + B * 2);
    if (ee)
      for (let ue = s[ee[0]].from; ue < s[ee[1]].to; ue++) {
        const oe = Hn.get(l.get(ue));
        if (!oe || oe.asked || (oe.asked = !0, !oe.frames.length)) continue;
        const je = l.get(ue).classList.contains("backed");
        Ae(oe, Te === 0 && !oe.kept && !je && Ge.has(ue));
      }
  }
  let be = 0, xe = 0, Te = 0;
  function ye(A) {
    Te < xl ? Le(A) : (clearTimeout(pe), pe = setTimeout(() => {
      Te = 0, Le();
    }, Ts));
  }
  function ce(A, B, U, ee, ue, oe) {
    let je = l.get(A);
    const dt = a[A];
    if (!je) {
      const Bt = Xs(h, dt);
      je = ne(Bt.length > 0), je.dataset.index = String(A);
      const Ht = Hn.get(je).img;
      se(je, dt, Bt, ee, ue), Ht.fetchPriority = oe ? "high" : "low", je.classList.remove("loaded", "missing"), Ht.src = "/t/" + dt.s + ".webp";
      const gn = d?.has(dt.s) ?? !1;
      je.classList.toggle("backed", gn), gn || u.push(A), r.fill && r.fill(je, dt), je.isConnected || e.appendChild(je), l.set(A, je);
    }
    je.style.width = ee + "px", je.style.height = ue + "px", je.style.transform = "translate(" + B + "px," + U + "px)";
  }
  function he(A) {
    return A.tint === void 0 && (A.tint = A.th ? r.average(A.th) : null), A.tint;
  }
  function H(A, B) {
    B.th && (B.url === void 0 && (B.url = r.thumbHash(B.th)), B.url && (Hn.get(A).photo.style.backgroundImage = "url(" + B.url + ")"));
  }
  function ge() {
    D = 0;
    const A = performance.now() + Lp, B = [];
    for (const ee of u) {
      const ue = l.get(ee);
      ue && !ue.classList.contains("loaded") && B.push(ee);
    }
    B.sort((ee, ue) => Number(Ge.has(ue)) - Number(Ge.has(ee)));
    let U = 0;
    for (; U < B.length && performance.now() < A; ) {
      const ee = B[U++];
      H(l.get(ee), a[ee]);
    }
    u.length = 0;
    for (const ee of B.slice(U)) u.push(ee);
    u.length && (D = requestAnimationFrame(ge));
  }
  const _e = /* @__PURE__ */ new Map(), Fe = [];
  let De = "";
  function Ne(A, B) {
    const U = o.length ? Kn(o, A - B, A + B * 2) : null, ee = U ? U.join() : "";
    if (ee !== De) {
      De = ee;
      for (const [ue, oe] of _e)
        U && ue >= U[0] && ue <= U[1] || (_e.delete(ue), oe.remove(), Fe.push(oe));
      for (let ue = U?.[0] ?? 0; U && ue <= U[1]; ue++) {
        if (_e.has(ue)) continue;
        const oe = o[ue], je = Fe.pop() ?? r.makeHead();
        je.dataset.head = String(ue), je.style.width = oe.w + "px", je.style.height = oe.height + "px", je.style.transform = "translate(" + oe.x + "px," + oe.top + "px)", r.fillHead(je, oe, We(oe.at)), e.appendChild(je), _e.set(ue, je);
      }
    }
  }
  function Ce() {
    for (const A of _e.values())
      A.remove(), Fe.push(A);
    _e.clear(), o.length = 0, De = "";
  }
  function We(A) {
    const B = In(a, A, g);
    let U = A + 1;
    for (; U < a.length && In(a, U, g) === B; ) U++;
    return a.slice(A, U);
  }
  let qe = 0;
  const Ge = /* @__PURE__ */ new Set();
  let at = 0, wt = 0;
  function At(A, B, U) {
    cancelAnimationFrame(at), at = 0;
    const ee = U || !d ? 1 / 0 : performance.now() + Pp, ue = s[A[0]].from, oe = s[A[1]].to, je = [];
    for (const vt of l.keys()) (vt < ue || vt >= oe) && je.push(vt);
    const dt = [];
    for (let vt = A[0]; vt <= A[1]; vt++) dt.push(vt);
    const Bt = window.innerHeight, Ht = (vt) => vt.top < B + Bt && vt.top + vt.height > B, gn = (vt) => Ht(vt) ? 0 : vt.top < B === I ? 1 : 2;
    dt.sort((vt, nn) => gn(s[vt]) - gn(s[nn]) || (I ? nn - vt : vt - nn)), Ge.clear();
    for (const vt of dt) {
      if (!Ht(s[vt])) break;
      for (let nn = s[vt].from; nn < s[vt].to; nn++) Ge.add(nn);
    }
    let Sn = !1, Rn = 0;
    const br = !ht(B, Bt);
    for (const vt of dt) {
      const nn = s[vt];
      if (!(l.has(nn.from) && l.has(nn.to - 1))) {
        if (!(br && Ht(nn)) && ee < 1 / 0 && (Sn = Rn++ >= Rp || performance.now() > ee))
          break;
        for (let Pa = nn.from; Pa < nn.to && je.length; Pa++) {
          const Ca = je.pop();
          $(Ca, l.get(Ca), !0);
        }
        ut(nn, Ht(nn));
      }
    }
    for (const vt of c) vt.remove();
    for (i.push(...c.splice(0)); je.length && !(Sn ||= performance.now() > ee); ) {
      const vt = je.pop();
      $(vt, l.get(vt));
    }
    Sn && (at = requestAnimationFrame(() => $e())), u.length && !D && (D = requestAnimationFrame(ge));
  }
  function ut(A, B) {
    for (const U of la(A, a, L, h))
      ce(U.index, U.x, A.top + U.dy, U.w, A.height - U.dy, B);
  }
  function $e(A = !1) {
    if (!z) return;
    const B = window.innerHeight, U = window.scrollY, ee = U - e.offsetTop, ue = performance.now();
    if (U !== be) {
      I = U > 0 && U < be;
      const Ht = Math.max(1, ue - xe);
      Te += (Math.abs(U - be) / Ht - Te) * (1 - Math.exp(-Ht / Op)), be = R = U, xe = ue;
    } else ue - xe >= Ts && (Te = 0);
    d?.paint({
      rows: s,
      items: a,
      width: L,
      look: h,
      top: ee,
      upward: I,
      vh: B,
      whole: w,
      between: (Ht, gn) => Kn(s, Ht, gn)
    }), Ne(ee, B);
    const oe = ht(ee, B), je = oe ? bl : I ? Es : wl, dt = oe ? bl : I ? wl : Es, Bt = Kn(s, ee - B * je, ee + B * (1 + dt));
    if (Bt) {
      if (U !== qe && (qe = U, Y = I ? Math.max(0, s[Bt[0]].from - Ap) : s[Bt[0]].from), clearTimeout(wt), !A && Te >= xl && oe) {
        clearTimeout(pe), wt = setTimeout($e, Ts);
        return;
      }
      At(Bt, ee, A), ye(ee);
    }
  }
  function ht(A, B) {
    const U = d && Kn(s, A, A + B);
    if (!U) return !1;
    const ee = s[U[0]].from, ue = s[U[1]].to;
    let oe = 0;
    for (let je = ee; je < ue; je++) d.has(a[je].s) || oe++;
    return oe <= (ue - ee) * 0.1;
  }
  function gt(A = ae()) {
    return L <= 0 || !z ? !1 : w - (A + window.innerHeight) < ml;
  }
  function ot() {
    return r.readAhead && z && L > 0 && !P && a.length < Mp;
  }
  function et() {
    ot() ? T(!0) : d ? d.load() : st();
  }
  function st() {
    for (let A = 0; A < _l; A++) Ye();
  }
  let _ = Promise.resolve();
  function T(A = !1) {
    return M || P || (M = !0, _ = ie(A)), _;
  }
  function X(A) {
    typeof A.stacks == "number" ? (m = A.stacks, S = typeof A.total == "number" ? A.total : null, k = A.stacked ?? null) : typeof A.total == "number" && (m = A.total);
  }
  async function ie(A) {
    const B = N;
    let U = !1;
    W({ loading: !A, count: a.length, exhausted: P, total: m, tiles: S, stacked: k });
    try {
      do {
        const ee = await r.fetchPage(x);
        if (B !== N) return;
        for (const ue of ee.photos) a.push(ue);
        x = ee.next, P = x === null, X(ee), G(P), d?.spoil(), $e(), d?.load(), W({ loading: !A, count: a.length, exhausted: P, total: m, tiles: S, stacked: k });
      } while (!P && gt());
    } catch (ee) {
      U = !0, B === N && W({ error: String(ee) });
    } finally {
      B === N && (M = !1, W({ loading: !1, count: a.length, exhausted: P, total: m, tiles: S, stacked: k }), U || et());
    }
  }
  const Re = /* @__PURE__ */ new Set();
  let ze = 0, Y = 0;
  function fe(A) {
    for (let B = 0; B < a.length; B++) {
      Y >= a.length && (Y = 0);
      const U = A(a[Y]);
      if (U) return U;
      Y++;
    }
    return null;
  }
  const Ke = () => fe(({ s: A }) => Re.has(A) || d?.has(A) ? null : A);
  function Be(A) {
    const B = /* @__PURE__ */ new Set(), U = ({ s: oe }) => !B.has(oe) && !d.asked(oe), ee = (oe) => U(oe) ? oe.s : null, ue = (oe) => Xs(h, oe).find(U)?.s;
    for (const oe of [ee, ue])
      for (let je; B.size < A && (je = fe(oe)); ) B.add(je);
    return [...B];
  }
  async function Ye() {
    if (!r.readAhead || ze >= _l) return;
    ze++;
    let A = 0;
    for (let B; z && !M && A < 3 && (B = Ke()) !== null; ) {
      Re.add(B);
      try {
        await (await fetch("/t/" + B + ".webp", { priority: "low" })).arrayBuffer(), A = 0;
      } catch {
        A++, Re.delete(B), await new Promise((U) => setTimeout(U, 1e3));
      }
    }
    ze--;
  }
  let Ee = 0;
  function Se() {
    z && (R = window.scrollY, !Ee && (Ee = requestAnimationFrame(() => {
      Ee = 0;
      const A = ae();
      $e(), Me && Wt(), gt(A) && T();
    })));
  }
  function Ie(A) {
    const B = Kn(s, ae(), ae() + window.innerHeight), U = [];
    if (B)
      for (const oe of s.slice(B[0], B[1] + 1))
        for (let je = oe.from; je < oe.to; je++)
          U.push({ id: a[je].id, at: je, offset: oe.top - ae() });
    for (const [oe, je] of Array.from(l)) $(oe, je);
    s.length = 0, Ce(), u.length = 0, v = 0, w = 0, d?.spoil();
    let ee = U[0];
    if (A) {
      A();
      const oe = new Map(a.flatMap((dt, Bt) => (dt.m ?? [dt]).map((Ht) => [Ht.id, Bt]))), je = U.filter((dt) => oe.has(dt.id)).map((dt) => ({ ...dt, at: oe.get(dt.id), by: Math.abs(oe.get(dt.id) - dt.at) }));
      ee = je.reduce((dt, Bt) => Bt.by < dt.by ? Bt : dt, je[0]);
    }
    G(P);
    const ue = ee && s.find((oe) => oe.to > ee.at);
    ue && window.scrollY > 0 && window.scrollTo(0, ue.top + e.offsetTop - ee.offset), $e(!0), r.laid?.(), gt() && T();
  }
  async function Ue() {
    const A = ++N;
    M = !0, W({ loading: !0 });
    const B = () => {
      if (!r.readAhead) return a.length;
      const oe = Kn(s, ae(), ae() + window.innerHeight * (1 + Es));
      return oe ? s[oe[1]].to : 0;
    }, U = [];
    let ee = null, ue = !1;
    try {
      do {
        const oe = await r.fetchPage(ee);
        if (A !== N) return;
        U.push(...oe.photos), ee = oe.next, X(oe);
      } while (ee !== null && U.length < B());
      M = !1, x = ee, P = ee === null, Ie(() => {
        a.length = 0;
        for (const oe of U) a.push(oe);
      });
    } catch (oe) {
      ue = !0, A === N && W({ error: String(oe) });
    } finally {
      A === N && (ue && (M = !1), W({ loading: !1, count: a.length, exhausted: P, total: m, tiles: S, stacked: k }), ue || et());
    }
  }
  function lt() {
    if (!z) return;
    const A = e.clientWidth;
    A === L || A <= 0 || (L = A, Ie());
  }
  let Je = !1, Me = null, Ve = 0, Ze = null, mt = !1;
  function Rt(A, B) {
    const U = e.getBoundingClientRect();
    return { x: A - U.left, y: B - U.top };
  }
  function Dt(A) {
    Ze || (Ze = document.createElement("div"), Ze.className = "marquee", e.appendChild(Ze)), Ze.hidden = !1, Ze.style.width = A.right - A.left + "px", Ze.style.height = A.bottom - A.top + "px", Ze.style.transform = "translate(" + A.left + "px," + A.top + "px)";
  }
  function Wt() {
    if (!Me) return;
    const { x: A, y: B } = Rt(Me.cx, Me.cy);
    if (!Me.live) {
      if (Math.abs(A - Me.ax) < yl && Math.abs(B - Me.ay) < yl) return;
      Me.live = !0, r.sweepStart(Me.index === null ? null : a[Me.index], Me.index);
    }
    const U = {
      left: Math.min(Me.ax, A),
      right: Math.max(Me.ax, A),
      top: Math.min(Me.ay, B),
      bottom: Math.max(Me.ay, B)
    };
    Dt(U), r.sweepMove(ys(s, a, L, U, h).map((ee) => a[ee]));
  }
  function jt(A) {
    if (mt = !1, !Je || A.button !== 0 || A.shiftKey) return;
    const { x: B, y: U } = Rt(A.clientX, A.clientY), ue = ys(s, a, L, { left: B, top: U, right: B, bottom: U }, h);
    Me = {
      ax: B,
      ay: U,
      cx: A.clientX,
      cy: A.clientY,
      index: ue.length ? ue[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Kt), window.addEventListener("pointerup", yt), window.addEventListener("pointercancel", yt);
  }
  function Kt(A) {
    Me && (Me.cx = A.clientX, Me.cy = A.clientY, !Ve && (Ve = requestAnimationFrame(() => {
      Ve = 0, Wt();
    })));
  }
  function yt(A) {
    if (!Me) return;
    window.removeEventListener("pointermove", Kt), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), cancelAnimationFrame(Ve), Ve = 0, Me.cx = A.clientX, Me.cy = A.clientY, Wt();
    const B = Me.live;
    Me = null, Ze && (Ze.hidden = !0), B && (mt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", jt);
  function zt(A) {
    const B = A.target.closest(".tile");
    if (B || !d) return B;
    const { x: U, y: ee } = Rt(A.clientX, A.clientY), [ue] = ys(s, a, L, { left: U, top: ee, right: U, bottom: ee }, h);
    return ue === void 0 ? null : ($e(!0), l.get(ue) ?? null);
  }
  function Ct(A) {
    if (mt) {
      mt = !1;
      return;
    }
    const B = A.target.closest(".day");
    if (B) {
      r.head(o[Number(B.dataset.head)], A);
      return;
    }
    const U = zt(A);
    if (!U || !e.contains(U)) return;
    const ee = Number(U.dataset.index), ue = a[ee];
    ue && r.activate && r.activate(ue, A, U, ee);
  }
  e.addEventListener("click", Ct);
  function Jt(A) {
    const B = Hn.get(A.target.closest(".tile"));
    for (const U of B?.cards ?? []) U.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Jt);
  function te(A) {
    const B = r.menu && zt(A);
    if (!B) return;
    const U = Number(B.dataset.index);
    a[U] && r.menu(a[U], A, B, U);
  }
  e.addEventListener("contextmenu", te), window.addEventListener("scroll", Se, { passive: !0 });
  let Pe = 0;
  const He = new ResizeObserver(() => {
    clearTimeout(Pe), Pe = setTimeout(lt, 100);
  });
  He.observe(e);
  const ft = new IntersectionObserver(
    (A) => {
      z && A.some((B) => B.isIntersecting) && T();
    },
    { rootMargin: "0px 0px " + ml + "px 0px" }
  );
  ft.observe(t);
  let Ft = 3, qt = 0;
  function kn() {
    !r.readAhead || Ft-- <= 0 || (d = Tp(e, {
      next: (A) => z ? Be(A) : [],
      colour: he,
      arrived: () => {
        d.freshen() && $e();
      },
      idle: st,
      lost: () => {
        d = null, Ie(), et(), qt = setTimeout(() => {
          kn(), et();
        }, Cp);
      }
    }));
  }
  return L = e.clientWidth, T(), kn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(A = null) {
      N++, g = A, M = !1;
      for (const [B, U] of Array.from(l)) $(B, U);
      a.length = 0, s.length = 0, Ce(), u.length = 0, v = 0, w = 0, x = null, m = null, S = null, k = null, P = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), $e(), T();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(A) {
      const B = typeof A == "number" ? A : null;
      B !== m && (m = B, ke(), W({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [A, B] of _e) r.fillHead(B, o[A], We(o[A].at));
      if (r.fill)
        for (const [A, B] of l) r.fill(B, a[A]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(A) {
      A !== h && (h = A, L = e.clientWidth, Ie(), et());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(A) {
      A !== z && (z = A, clearTimeout(pe), A && (window.scrollTo(0, R), lt(), $e(!0), F ? this.refresh() : gt() ? T() : et()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return F = !z, F ? Promise.resolve() : (_ = Ue(), _);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(A) {
      return { item: a[A], tile: l.get(A) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(A) {
      const B = (ee) => ee.id === A || ee.m?.some((ue) => ue.id === A);
      let U = 0;
      for (; ; ) {
        for (; U < a.length; U++) if (B(a[U])) return U;
        if (P) return -1;
        const ee = a.length;
        if (await T(), a.length === ee) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(A) {
      const B = l.get(A);
      B && (B.classList.add("found"), setTimeout(() => B.classList.remove("found"), Ip));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(A) {
      for (; A >= v && !P; ) {
        const ue = v;
        if (await T(), v === ue) break;
      }
      const B = s.find((ue) => ue.to > A);
      if (!B) return null;
      const U = Math.max(0, (window.innerHeight - B.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + B.top - U)), $e(!0);
      const ee = l.get(A);
      return ee ? { item: a[A], tile: ee } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(A) {
      l.get(A)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(A) {
      Je = A;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(A) {
      const B = N, U = In(a, A, g);
      let ee = A;
      for (; ee > 0 && In(a, ee - 1, g) === U; ) ee--;
      for (; ; ) {
        const ue = We(ee), oe = a.length;
        if (P || ee + ue.length < oe - go) return { from: ee, day: U, items: ue };
        if (await T(), B !== N || a.length === oe) return { from: A, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(A, B) {
      return a.slice(Math.min(A, B), Math.max(A, B) + 1);
    },
    destroy() {
      N++, z = !1, e.removeEventListener("click", Ct), e.removeEventListener("pointerover", Jt), e.removeEventListener("contextmenu", te), clearTimeout(pe), e.removeEventListener("pointerdown", jt), window.removeEventListener("pointermove", Kt), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), window.removeEventListener("scroll", Se), He.disconnect(), ft.disconnect(), clearTimeout(Pe), clearTimeout(wt), clearTimeout(qt), cancelAnimationFrame(at), cancelAnimationFrame(D), d?.destroy(), cancelAnimationFrame(Ve), Ze?.remove();
    }
  };
}
const Ka = 18, Fp = 8, Fi = (e, t, r) => Math.min(1, e / t) * r;
function qp(e, t, r) {
  if (r <= 0) return [];
  const a = [];
  let s = -1 / 0, o = -1 / 0, l = "";
  for (const { day: i, top: c } of e) {
    if (!i) continue;
    const u = Fi(c, t, r), d = i.slice(0, 4);
    if (d !== l && u - s >= Ka) {
      for (; a.length && a.at(-1).year === null && u - a.at(-1).y < Ka / 2; ) a.pop();
      a.push({ day: i, top: c, y: u, year: d }), s = o = u, l = d;
    } else u - o >= Fp && u - s >= Ka / 2 + 2 && (a.push({ day: i, top: c, y: u, year: null }), o = u);
  }
  return a;
}
function kl(e, t, r, a, s) {
  const o = t.find((i) => i.year !== null && Math.abs(i.y - s) <= Ka / 2);
  if (o) return { day: o.day, top: o.top };
  let l = e[0] ?? null;
  for (const i of e) {
    if (Fi(i.top, r, a) > s) break;
    l = i;
  }
  return l;
}
var Bp = /* @__PURE__ */ C("<span> </span>"), Hp = /* @__PURE__ */ C('<div class="glass month svelte-x2htv8"> </div>'), Kp = /* @__PURE__ */ C('<div aria-hidden="true"><div class="face svelte-x2htv8"><!> <i class="svelte-x2htv8"></i></div> <!></div>');
function Yp(e, t) {
  _t(t, !0);
  let r = re(t, "hidden", 3, !1), a = re(t, "using", 15, !1);
  const s = 900, o = 4;
  let l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(
    0
    // the track, in px
  ), c = /* @__PURE__ */ V(
    1
    // how far the page scrolls
  ), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(
    0
    // the pointer, down the track
  ), v = null;
  const h = /* @__PURE__ */ q(() => qp(t.months, n(c), n(i))), g = /* @__PURE__ */ q(() => a() ? kl(t.months, n(h), n(c), n(i), n(d)) : null);
  St(() => {
    t.months, r() || w();
  });
  function w() {
    b(i, n(l)?.clientHeight ?? 0, !0), b(c, Math.max(1, document.documentElement.scrollHeight - window.innerHeight), !0);
  }
  pn(() => {
    let R = 0;
    const I = () => {
      clearTimeout(R), !n(u) && window.scrollY > 0 && b(u, !0);
    }, F = () => {
      clearTimeout(R), R = setTimeout(() => b(u, !1), s);
    };
    return window.addEventListener("scroll", I, { passive: !0 }), window.addEventListener("scrollend", F), () => {
      clearTimeout(R), window.removeEventListener("scroll", I), window.removeEventListener("scrollend", F);
    };
  });
  function x(R) {
    b(d, Math.max(0, Math.min(n(i), R.clientY - n(l).getBoundingClientRect().top)), !0);
  }
  function m(R) {
    if (R.button !== 0) return;
    R.preventDefault(), w(), x(R), a(!0), n(l).setPointerCapture(R.pointerId), v = { from: n(d), live: !1 };
    const I = kl(t.months, n(h), n(c), n(i), n(d));
    I && window.scrollTo(0, I.top);
  }
  function S(R) {
    x(R), a(!0), !(!v || !v.live && Math.abs(n(d) - v.from) < o) && (v.live = !0, window.scrollTo(0, n(d) / n(i) * n(c)));
  }
  function k(R) {
    v = null, R.pointerType !== "mouse" && a(!1);
  }
  function P() {
    v || a(!1);
  }
  var M = Kp();
  Tt("resize", Qt, w);
  let L;
  var N = f(M), D = f(N);
  ct(D, 17, () => n(h), (R) => R.day, (R, I) => {
    var F = Bp();
    let G, le;
    var ke = f(F);
    j(() => {
      G = Oe(F, 1, "svelte-x2htv8", null, G, { year: n(I).year }), le = Et(F, "", le, { top: `${n(I).y ?? ""}px` }), O(ke, n(I).year ?? "");
    }), y(R, F);
  });
  var W = p(N, 2);
  {
    var z = (R) => {
      var I = Hp();
      let F;
      var G = f(I);
      Yt(I, (le) => Ut?.(le)), j(
        (le) => {
          F = Et(I, "", F, { top: `${n(d) ?? ""}px` }), O(G, le);
        },
        [() => io(n(g).day)]
      ), y(R, I);
    };
    J(W, (R) => {
      n(g) && R(z);
    });
  }
  cn(M, (R) => b(l, R), () => n(l)), j(() => {
    L = Oe(M, 1, "scale svelte-x2htv8", null, L, {
      shown: n(u) || a(),
      using: a(),
      empty: n(h).length < 2
    }), ve(M, "hidden", r());
  }), Q("pointerdown", M, m), Q("pointermove", M, S), Q("pointerup", M, k), Tt("pointercancel", M, k), Tt("pointerleave", M, P), y(e, M), bt();
}
Mt(["pointerdown", "pointermove", "pointerup"]);
var Up = /* @__PURE__ */ C("<!> <!>", 1), Wp = /* @__PURE__ */ C('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Sl(e, t) {
  _t(t, !0);
  let r = re(t, "key", 3, ""), a = re(t, "total", 3, null), s = re(t, "triage", 3, !1), o = re(t, "look", 3, "plain"), l = re(t, "active", 3, !0), i = re(t, "dated", 3, null), c = re(t, "excludedDirs", 19, () => []), u = re(t, "selecting", 3, !1), d = re(t, "selectedKeys", 19, () => []), v = re(t, "onActivate", 3, () => {
  }), h = re(t, "onMenu", 3, null), g = re(t, "onDay", 3, () => {
  }), w = re(t, "onOverride", 3, async () => null), x = re(t, "onExcludeFolder", 3, () => {
  }), m = re(t, "onState", 3, () => {
  }), S = re(t, "onSweepStart", 3, () => {
  }), k = re(t, "onSweepMove", 3, () => {
  }), P = re(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(null), N = /* @__PURE__ */ V(null), D = null, W = "";
  const z = /* @__PURE__ */ q(() => new Set(d())), R = { null: "exclude", exclude: "include", include: "clear" };
  function I(_) {
    const T = _.toLowerCase().startsWith(oa.toLowerCase()) ? _.slice(oa.length + 1) : _;
    return T.length > 64 ? "…" + T.slice(-64) : T;
  }
  function F(_) {
    const T = document.createElement("div");
    T.className = "tile-path", _.appendChild(T);
    const X = document.createElement("button");
    X.className = "chip", X.type = "button", _.appendChild(X);
    const ie = document.createElement("button");
    ie.className = "dirchip", ie.type = "button", ie.textContent = "Exclude folder", _.appendChild(ie);
  }
  function G(_, T) {
    const X = _.querySelector(".tile-path");
    X && (X.textContent = T.p ? I(T.p) : "");
    const ie = _.querySelector(".dirchip");
    if (ie) {
      const ze = Ri(T.p ?? ""), Y = ze !== "" && fo(c(), ze);
      ie.hidden = ze === "", ie.disabled = Y, ie.dataset.state = Y ? "exclude" : "none", ie.title = Y ? `Already excluded: ${ze}` : `Exclude everything in ${ze}, subfolders too`;
    }
    const Re = _.querySelector(".chip");
    Re && (Re.dataset.state = T.o || "none", Re.textContent = T.o === "exclude" ? "Excluded" : T.o === "include" ? "Kept" : "Exclude this file", Re.title = T.o === "exclude" ? "You excluded this file. Click to keep it" : T.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const le = op();
  let ke = !0, ae = !1;
  function ne() {
    return ke && n(M).clientWidth > 0 && (le.update(D.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), ae, i()), ke = !1), le;
  }
  const $ = (_) => l() ? ne().dayAt(_) : void 0;
  let we = /* @__PURE__ */ V(
    []
    // for the scale; none until the whole view has been read
  ), de = /* @__PURE__ */ V(
    !1
    // the pointer is on it
  );
  function se() {
    ke = !0, i() && requestIdleCallback(() => {
      n(M) && i() && b(we, ne() && ae ? le.months() : []);
    });
  }
  let Ae = null;
  function K(_) {
    const T = _.target.closest(".tile");
    if (!T || _.ctrlKey || _.altKey || _.metaKey) return;
    const X = Number(T.dataset.index);
    if (_.key === "Tab" && _.shiftKey) {
      n(N).tabIndex = -1, setTimeout(() => n(N).tabIndex = 0);
      return;
    }
    if (_.key === "Enter" || _.key === " " && u()) {
      _.preventDefault(), _.repeat || v()(D.at(X).item, T, X, _.shiftKey);
      return;
    }
    const ie = ne().step(X, _.key, window.innerHeight - n(M).offsetTop, Ae);
    ie && (_.preventDefault(), Ae = ie.goal, ie.at !== X && pe(ie.at));
  }
  async function pe(_) {
    Le(_), D.at(_).tile || await D.walkTo(_), D.focus(_);
  }
  function Le(_) {
    const { top: T, height: X, lead: ie } = le.rowOf(_), Re = T - ie, ze = X + ie, Y = u() ? 78 : 14, fe = Re + ze + n(M).offsetTop + Y - window.innerHeight;
    window.scrollY > Re ? window.scrollTo(0, Re) : window.scrollY < fe && window.scrollTo(0, fe);
  }
  function be() {
    const _ = ne().firstBelow(window.scrollY);
    _ >= 0 && pe(_);
  }
  function xe(_) {
    const T = _.target.closest(".tile"), X = T && D.at(Number(T.dataset.index)).item;
    if (!X) return;
    const ie = X.d ? Fr(X.d) : "No date";
    T.setAttribute("role", "button"), T.setAttribute("aria-label", X.n > 1 ? `${ie}, stack of ${X.n}` : ie);
  }
  function Te() {
    n(N).tabIndex = 0, n(N).addEventListener("focus", be), n(M).addEventListener("keydown", K), n(M).addEventListener("pointerdown", () => Ae = null), n(M).addEventListener("focusin", xe);
  }
  function ye(_) {
    const T = document.createElement("span");
    T.className = "tick", _.appendChild(T);
  }
  function ce(_, T) {
    _.dataset.selected = n(z).has(ns(T)) ? "on" : "off";
  }
  function he() {
    const _ = document.createElement("div");
    _.className = "day";
    const T = document.createElement("div");
    T.className = "day-month", T.setAttribute("role", "heading"), T.setAttribute("aria-level", "2");
    const X = document.createElement("div");
    X.className = "day-line";
    const ie = document.createElement("div");
    ie.setAttribute("role", "heading"), ie.setAttribute("aria-level", "3");
    const Re = document.createElement("button");
    Re.type = "button", Re.className = "day-name", Re.tabIndex = -1;
    const ze = document.createElement("span");
    ze.className = "day-week";
    const Y = document.createElement("button");
    return Y.type = "button", Y.className = "day-all", Y.tabIndex = -1, ie.append(Re), X.append(ie, Y, ze), _.append(T, X), _;
  }
  function H(_, { day: T, month: X, short: ie, brief: Re }, ze) {
    const [Y, fe] = _.children, [Ke, Be, Ye] = fe.children, Ee = Ke.firstChild;
    Y.hidden = !X, Y.textContent = X && T ? io(T, Re) : "";
    const Se = Wo(T);
    Ee.textContent = Wo(T, ie).name, Ee.title = u() || !T ? "" : `See only ${Se.name}`, Ye.textContent = Se.weekday;
    const Ie = u() ? ze.filter((lt) => n(z).has(ns(lt))).length : 0, Ue = Ie ? Ie === ze.length ? "all" : "some" : "none";
    Be.dataset.state = Ue, Be.title = Ue === "all" ? "Deselect the whole day" : "Select the whole day", Be.setAttribute("aria-label", `Select the whole day, ${Se.name}`), Be.setAttribute("aria-pressed", Ue === "some" ? "mixed" : String(Ue === "all"));
  }
  pn(() => (D = zp(n(M), n(L), {
    fetchPage: (_) => t.fetchPage(_),
    thumbHash: ki,
    average: Wd,
    readAhead: !s(),
    extend: s() ? F : ye,
    fill: s() ? G : ce,
    look: on(() => o()),
    order: on(() => i()),
    makeHead: he,
    fillHead: H,
    head: ({ day: _, at: T }, X) => {
      const ie = X.target.closest(".day-all") !== null;
      (ie || X.target.closest(".day-name")) && g()(_, T, ie);
    },
    laid: se,
    menu: h() ? (_, T, X, ie) => {
      T.preventDefault(), h()(_, X, ie, T.clientX, T.clientY);
    } : null,
    onState: (_) => {
      ae = _.exhausted ?? ae, se(), m()(_);
    },
    sweepStart: (_, T) => S()(_, T),
    sweepMove: (_) => k()(_),
    sweepEnd: () => P()(),
    activate: async (_, T, X, ie) => {
      if (T.target.closest(".dirchip")) {
        x()(_);
        return;
      }
      if (!T.target.closest(".chip")) {
        v()(_, X, ie, T.shiftKey);
        return;
      }
      const Re = R[_.o ?? "null"];
      _.o = await w()(_, Re), G(X, _);
    }
  }), W = r(), D.setSweeping(u()), D.setActive(l()), s() || Te(), () => D?.destroy())), St(() => {
    D?.setSweeping(u());
  }), St(() => {
    const _ = r(), T = a(), X = l(), ie = o(), Re = i();
    D && (D.setActive(X), X && (D.setLook(ie), ke = !0, _ !== W && (W = _, b(we, []), D.reset(Re)), T !== null && D.setTotal(T)));
  });
  function ge(_) {
    return D?.walkTo(_);
  }
  function _e() {
    return D?.refresh();
  }
  function Fe(_) {
    return D?.at(_);
  }
  function De(_) {
    D?.focus(_);
  }
  async function Ne(_) {
    return await D?.indexOf(_) ?? -1;
  }
  function Ce(_) {
    D?.flash(_);
  }
  function We(_, T) {
    return D?.itemsBetween(_, T) ?? [];
  }
  async function qe(_) {
    return await D?.dayAround(_) ?? { from: _, day: null, items: [] };
  }
  let Ge = "";
  St(() => {
    const _ = c().join(`
`);
    !D || _ === Ge || (Ge = _, D.refill());
  });
  let at = null, wt = !1;
  St(() => {
    const _ = d(), T = u();
    !D || _ === at && T === wt || (at = _, wt = T, D.refill());
  });
  var At = {
    walkTo: ge,
    refresh: _e,
    tileAt: Fe,
    focusTile: De,
    indexOf: Ne,
    flash: Ce,
    itemsBetween: We,
    dayAround: qe
  }, ut = Wp();
  Tt("resize", Qt, () => ke = !0);
  var $e = Xe(ut);
  {
    var ht = (_) => {
      var T = Up(), X = Xe(T);
      cp(X, {
        dayAt: $,
        get quiet() {
          return n(de);
        }
      });
      var ie = p(X, 2);
      {
        let Re = /* @__PURE__ */ q(() => !l());
        Yp(ie, {
          get months() {
            return n(we);
          },
          get hidden() {
            return n(Re);
          },
          get using() {
            return n(de);
          },
          set using(ze) {
            b(de, ze, !0);
          }
        });
      }
      y(_, T);
    };
    J($e, (_) => {
      i() && _(ht);
    });
  }
  var gt = p($e, 2);
  cn(gt, (_) => b(N, _), () => n(N));
  var ot = p(gt, 2);
  let et;
  var st = f(ot);
  return cn(st, (_) => b(L, _), () => n(L)), cn(ot, (_) => b(M, _), () => n(M)), j(() => {
    ve(gt, "hidden", !l()), et = Oe(ot, 1, "canvas", null, et, { selecting: u(), framed: o() === "framed" }), ve(ot, "hidden", !l());
  }), y(e, ut), bt(At);
}
var Gp = /* @__PURE__ */ C('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Xp = /* @__PURE__ */ C('<th class="num svelte-1v3p82v"> </th>'), Vp = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Jp = /* @__PURE__ */ C('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Zp = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Qp = /* @__PURE__ */ C('<button type="button" class="pick svelte-1v3p82v"> </button>'), $p = /* @__PURE__ */ C('<td class="num svelte-1v3p82v"> </td>'), eg = /* @__PURE__ */ C('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), tg = /* @__PURE__ */ C('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ng(e, t) {
  _t(t, !0);
  let r = re(t, "rows", 19, () => []), a = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(w) {
    const x = t.screen.id === 0 && a().find((m) => m.predicate === w.key)?.term;
    return x ? es(x) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Pi(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Xn(), h = Xe(v);
  {
    var g = (w) => {
      var x = tg(), m = f(x), S = f(m), k = f(S);
      {
        var P = (z) => {
          var R = Gp();
          y(z, R);
        };
        J(k, (z) => {
          n(i) && z(P);
        });
      }
      var M = p(k), L = f(M), N = p(M, 3);
      {
        var D = (z) => {
          var R = Xp(), I = f(R);
          j(() => O(I, t.screen.heading[1])), y(z, R);
        };
        J(N, (z) => {
          t.screen.heading[1] && z(D);
        });
      }
      var W = p(m);
      ct(W, 21, r, rr, (z, R, I) => {
        const F = /* @__PURE__ */ q(() => n(u).get(n(R).key));
        var G = eg();
        let le;
        var ke = f(G);
        {
          var ae = (ce) => {
            const he = /* @__PURE__ */ q(() => l().has(n(R).key));
            var H = Jp(), ge = f(H);
            let _e;
            var Fe = f(ge);
            {
              var De = (Ne) => {
                var Ce = Vp();
                y(Ne, Ce);
              };
              J(Fe, (Ne) => {
                n(he) && Ne(De);
              });
            }
            j(
              (Ne) => {
                _e = Oe(ge, 1, "check svelte-1v3p82v", null, _e, { on: n(he) }), ve(ge, "aria-checked", n(he)), ve(ge, "aria-label", `Tick ${Ne ?? ""}`);
              },
              [() => c(n(R))]
            ), Q("click", ge, (Ne) => {
              Ne.stopPropagation(), t.oncheck(n(R), I, Ne.shiftKey);
            }), y(ce, H);
          };
          J(ke, (ce) => {
            n(i) && ce(ae);
          });
        }
        var ne = p(ke), $ = f(ne), we = f($);
        {
          var de = (ce) => {
            var he = Zp(), H = f(he);
            j(() => {
              ve(he, "aria-label", d[n(F)]), ve(H, "d", n(F) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ce, he);
          };
          J(we, (ce) => {
            n(F) && ce(de);
          });
        }
        var se = p($, 2);
        {
          var Ae = (ce) => {
            var he = Qp(), H = f(he);
            j(
              (ge) => {
                ve(he, "aria-pressed", o() === n(R).key), O(H, ge);
              },
              [() => c(n(R))]
            ), y(ce, he);
          }, K = (ce) => {
            var he = $t();
            j((H) => O(he, H), [() => c(n(R))]), y(ce, he);
          };
          J(se, (ce) => {
            t.screen.sheet !== !1 ? ce(Ae) : ce(K, -1);
          });
        }
        var pe = p(ne), Le = f(pe), be = p(pe), xe = f(be), Te = p(be);
        {
          var ye = (ce) => {
            var he = $p(), H = f(he);
            j(() => O(H, n(R).detail ?? "")), y(ce, he);
          };
          J(Te, (ce) => {
            t.screen.heading[1] && ce(ye);
          });
        }
        j(
          (ce, he) => {
            le = Oe(G, 1, "svelte-1v3p82v", null, le, {
              picked: o() === n(R).key,
              clickable: t.screen.sheet !== !1
            }), Oe($, 1, `mark ${n(F) ?? "" ?? ""}`, "svelte-1v3p82v"), ve($, "title", d[n(F)] ?? ""), O(Le, ce), O(xe, he);
          },
          [() => nt(n(R).paths), () => Mn(n(R).bytes)]
        ), Q("click", G, () => t.onpick(n(R))), y(z, G);
      }), j(() => O(L, t.screen.heading[0] ?? "")), y(w, x);
    };
    J(h, (w) => {
      r().length && w(g);
    });
  }
  y(e, v), bt();
}
Mt(["click"]);
var rg = /* @__PURE__ */ An('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ag = /* @__PURE__ */ C('<button class="menu svelte-1q6vvua"> </button>'), sg = /* @__PURE__ */ C('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), og = /* @__PURE__ */ C('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function El(e, t) {
  _t(t, !0);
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
  pn(() => (c(), i));
  var u = og();
  let d;
  var v = f(u);
  {
    var h = (P) => {
      var M = rg();
      y(P, M);
    };
    J(v, (P) => {
      r() && P(h);
    });
  }
  var g = p(v, 2), w = f(g), x = p(g, 2);
  {
    var m = (P) => {
      var M = ag(), L = f(M);
      j(() => O(L, a().label)), Q("click", M, () => {
        a().run(), s()();
      }), y(P, M);
    };
    J(x, (P) => {
      a() && P(m);
    });
  }
  var S = p(x, 2);
  {
    var k = (P) => {
      var M = sg();
      Q("click", M, () => s()()), y(P, M);
    };
    J(S, (P) => {
      r() && P(k);
    });
  }
  Yt(u, (P) => Ut?.(P)), j(() => {
    d = Oe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), O(w, t.text);
  }), Tt("pointerenter", u, i), Tt("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), Mr(1, u, () => $a, () => ({ duration: 180 })), Mr(2, u, () => $a, () => ({ duration: 120 })), y(e, u), bt();
}
Mt(["focusin", "focusout", "click"]);
var lg = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), ig = /* @__PURE__ */ C('<button class="twisty svelte-pucy57"><!></button>'), cg = /* @__PURE__ */ C('<span class="twisty svelte-pucy57"></span>'), ug = /* @__PURE__ */ C('<span class="name root svelte-pucy57"> </span>'), dg = /* @__PURE__ */ C('<button class="name svelte-pucy57"> </button>'), fg = /* @__PURE__ */ C('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), vg = /* @__PURE__ */ C('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), hg = /* @__PURE__ */ C('<div class="note svelte-pucy57"> </div>'), pg = /* @__PURE__ */ C('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), gg = /* @__PURE__ */ C('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), mg = /* @__PURE__ */ C('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function _g(e, t) {
  _t(t, !0);
  let r = re(t, "version", 3, 0), a = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set()));
  async function d(S) {
    b(c, new Set(n(c)).add(S), !0);
    const k = await t.onload(S), P = new Map(n(l)), M = new Set(n(u));
    k ? (P.set(S, k), M.delete(S)) : M.add(S), b(l, P, !0), b(u, M, !0), b(c, new Set([...n(c)].filter((L) => L !== S)), !0);
  }
  function v(S) {
    if (n(i).has(S)) {
      b(i, new Set([...n(i)].filter((k) => k !== S)), !0);
      return;
    }
    b(i, new Set(n(i)).add(S), !0), n(l).has(S) || d(S);
  }
  let h = -1;
  St(() => {
    const S = r();
    if (S !== h) {
      h = S, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const k of n(i)) d(k);
    }
  });
  const g = /* @__PURE__ */ q(() => {
    const S = [], k = (N, D, W, z, R, I) => {
      const F = n(l).get(N), G = n(i).has(N);
      if (S.push({
        key: N,
        name: D,
        depth: W,
        paths: z,
        bytes: R,
        deeper: I,
        expanded: G,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(c).has(N),
        failed: n(u).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: fo(a(), N)
      }), !(!G || !F))
        for (const le of F.children)
          k(le.path, le.name, W + 1, le.paths, le.bytes, le.deeper);
    }, P = n(l).get(t.root), M = P ? P.children.reduce((N, D) => N + D.paths, 0) + P.here.paths : 0, L = P ? P.children.reduce((N, D) => N + D.bytes, 0) + P.here.bytes : 0;
    return k(t.root, t.root, 0, M, L, !0), S;
  }), w = 8;
  var x = mg(), m = p(f(x), 2);
  ct(m, 17, () => n(g), (S) => S.key, (S, k) => {
    var P = gg(), M = Xe(P);
    let L;
    var N = f(M);
    let D;
    var W = p(N, 2);
    {
      var z = (be) => {
        var xe = ig(), Te = f(xe);
        {
          var ye = (he) => {
            var H = $t("…");
            y(he, H);
          }, ce = (he) => {
            var H = lg(), ge = f(H);
            j(() => ve(ge, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(he, H);
          };
          J(Te, (he) => {
            n(k).loading ? he(ye) : he(ce, -1);
          });
        }
        j(() => {
          ve(xe, "aria-expanded", n(k).expanded), ve(xe, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), ve(xe, "title", n(k).expanded ? "Close" : "Open");
        }), Q("click", xe, () => v(n(k).key)), y(be, xe);
      }, R = (be) => {
        var xe = cg();
        y(be, xe);
      };
      J(W, (be) => {
        n(k).deeper ? be(z) : be(R, -1);
      });
    }
    var I = p(W, 2);
    {
      var F = (be) => {
        var xe = ug(), Te = f(xe);
        j(() => O(Te, n(k).key)), y(be, xe);
      }, G = (be) => {
        var xe = dg(), Te = f(xe);
        j(() => {
          ve(xe, "title", `Show the kept files in ${n(k).key ?? ""}`), O(Te, n(k).name);
        }), Q("click", xe, () => t.onpick(n(k))), y(be, xe);
      };
      J(I, (be) => {
        n(k).depth === 0 ? be(F) : be(G, -1);
      });
    }
    var le = p(I, 2), ke = f(le), ae = p(le, 2), ne = f(ae), $ = p(ae, 2), we = f($);
    {
      var de = (be) => {
        var xe = fg();
        j(() => {
          xe.disabled = o() || n(k).excluded, ve(xe, "aria-label", `Exclude ${n(k).name ?? ""}`), ve(xe, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), Q("click", xe, () => t.onexclude(n(k))), y(be, xe);
      };
      J(we, (be) => {
        n(k).depth > 0 && be(de);
      });
    }
    var se = p(M, 2);
    {
      var Ae = (be) => {
        var xe = vg();
        let Te;
        j((ye) => Te = Et(xe, "", Te, ye), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, w) * 11 + 24}px`
          })
        ]), y(be, xe);
      }, K = (be) => {
        var xe = hg();
        let Te;
        var ye = f(xe);
        j(
          (ce, he, H) => {
            Te = Et(xe, "", Te, ce), O(ye, `${he ?? ""} files directly inside · ${H ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, w) * 11 + 24}px`
            }),
            () => nt(n(k).here.paths),
            () => Mn(n(k).here.bytes)
          ]
        ), y(be, xe);
      };
      J(se, (be) => {
        n(k).expanded && n(k).failed ? be(Ae) : n(k).expanded && n(k).here && n(k).here.paths > 0 && be(K, 1);
      });
    }
    var pe = p(se, 2);
    {
      var Le = (be) => {
        var xe = pg();
        let Te;
        j((ye) => Te = Et(xe, "", Te, ye), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, w) * 11 + 24}px`
          })
        ]), y(be, xe);
      };
      J(pe, (be) => {
        n(k).truncated && be(Le);
      });
    }
    j(
      (be, xe, Te) => {
        L = Oe(M, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), D = Et(N, "", D, be), O(ke, xe), O(ne, Te);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, w) * 11}px` }),
        () => nt(n(k).paths),
        () => Mn(n(k).bytes)
      ]
    ), y(S, P);
  }), y(e, x), bt();
}
Mt(["click"]);
var bg = /* @__PURE__ */ C('<button title="Back to its default">↺</button>'), wg = /* @__PURE__ */ C('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), yg = /* @__PURE__ */ C('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), xg = /* @__PURE__ */ C('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), kg = /* @__PURE__ */ C('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Sg = /* @__PURE__ */ C('<li><code class="svelte-1hh0fwb"> </code> </li>'), Eg = /* @__PURE__ */ C(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Tg = /* @__PURE__ */ C('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Mg(e, t) {
  _t(t, !0);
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
  let i = /* @__PURE__ */ V(xt(cd())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(xt(Ti())), v = /* @__PURE__ */ V(xt(window.innerWidth));
  const h = (F) => n(d) === "light" ? F.light : F.dark, g = (F) => F in Cr ? Cr : vr, w = (F) => `rgba(${F.r}, ${F.g}, ${F.b}, ${F.a})`, x = /* @__PURE__ */ q(() => JSON.stringify(n(i), null, 2));
  pn(() => {
    const F = localStorage.getItem(r);
    if (F)
      try {
        b(i, ps(JSON.parse(F)), !0);
        return;
      } catch {
      }
    co();
  });
  function m(F) {
    b(i, ps({ ...n(i), ...F }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function S(F) {
    b(i, ps(F), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function k(F) {
    m({ [F]: g(F)[F] });
  }
  function P() {
    b(d, Mi(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(n(x)), b(u, !0);
  }
  var L = Tg();
  let N;
  var D = f(L), W = p(f(D), 4), z = f(W), R = p(D, 2);
  {
    var I = (F) => {
      var G = Eg();
      {
        const _e = (De, Ne = vn, Ce = vn, We = vn) => {
          var qe = bg();
          let Ge;
          j(() => {
            Ge = Oe(qe, 1, "undo svelte-1hh0fwb", null, Ge, { idle: !Ce() }), ve(qe, "aria-label", `Reset ${Ne() ?? ""}`);
          }), Q("click", qe, function(...at) {
            We()?.apply(this, at);
          }), y(De, qe);
        };
        var le = p(f(G), 2);
        ct(le, 17, () => a, rr, (De, Ne) => {
          var Ce = yg(), We = f(Ce), qe = f(We), Ge = p(We, 2), at = f(Ge), wt = p(Ge, 2);
          ct(wt, 17, () => n(Ne).rows, rr, (At, ut) => {
            var $e = /* @__PURE__ */ q(() => Or(n(ut), 5));
            let ht = () => n($e)[0], gt = () => n($e)[1], ot = () => n($e)[2], et = () => n($e)[3], st = () => n($e)[4];
            const _ = /* @__PURE__ */ q(() => n(i)[ht()] !== g(ht())[ht()]), T = /* @__PURE__ */ q(() => typeof et() == "function" ? et()(n(v)) : et());
            var X = wg();
            let ie;
            var Re = f(X), ze = f(Re), Y = p(Re, 2), fe = p(Y, 2), Ke = p(fe, 2);
            _e(Ke, gt, () => n(_), () => () => k(ht())), j(() => {
              ie = Oe(X, 1, "row svelte-1hh0fwb", null, ie, { moved: n(_) }), O(ze, gt()), ve(Y, "min", ot()), ve(Y, "max", n(T)), ve(Y, "step", st()), ve(Y, "aria-label", gt()), Xr(Y, n(i)[ht()]), ve(fe, "min", ot()), ve(fe, "max", n(T)), ve(fe, "step", st()), ve(fe, "aria-label", `${gt() ?? ""} value`), Xr(fe, n(i)[ht()]);
            }), Q("input", Y, (Be) => m({ [ht()]: Number(Be.currentTarget.value) })), Q("input", fe, (Be) => m({ [ht()]: Number(Be.currentTarget.value) })), y(At, X);
          }), j(() => {
            O(qe, n(Ne).title), O(at, n(Ne).note);
          }), y(De, Ce);
        });
        var ke = p(le, 2), ae = f(ke), ne = p(ke, 2), $ = f(ne), we = p(ne, 2);
        ct(we, 17, () => id, rr, (De, Ne) => {
          const Ce = /* @__PURE__ */ q(() => h(n(Ne))), We = /* @__PURE__ */ q(() => n(i)[n(Ce)]), qe = /* @__PURE__ */ q(() => n(Ne).base[n(Ce)]);
          var Ge = kg(), at = f(Ge), wt = f(at), At = p(wt), ut = f(At), $e = p(at, 2), ht = f($e), gt = p($e, 2);
          ct(gt, 17, () => o, rr, (_, T) => {
            var X = /* @__PURE__ */ q(() => Or(n(T), 3));
            let ie = () => n(X)[0], Re = () => n(X)[1], ze = () => n(X)[2];
            const Y = /* @__PURE__ */ q(() => n(We)[ie()] !== n(qe)[ie()]);
            var fe = xg();
            let Ke;
            var Be = f(fe), Ye = f(Be), Ee = p(Be, 2), Se = p(Ee, 2), Ie = p(Se, 2);
            _e(Ie, Re, () => n(Y), () => () => m({
              [n(Ce)]: { ...n(We), [ie()]: n(qe)[ie()] }
            })), j(() => {
              Ke = Oe(fe, 1, "row svelte-1hh0fwb", null, Ke, { moved: n(Y) }), O(Ye, Re()), ve(Ee, "max", ze()), ve(Ee, "step", ze() === 1 ? 0.01 : 1), ve(Ee, "aria-label", `${n(d) ?? ""} ${s[n(Ne).dark].title ?? ""} ${Re() ?? ""}`), Xr(Ee, n(We)[ie()]), ve(Se, "max", ze()), ve(Se, "step", ze() === 1 ? 0.01 : 1), ve(Se, "aria-label", `${n(d) ?? ""} ${s[n(Ne).dark].title ?? ""} ${Re() ?? ""} value`), Xr(Se, n(We)[ie()]);
            }), Q("input", Ee, (Ue) => m({
              [n(Ce)]: {
                ...n(We),
                [ie()]: Number(Ue.currentTarget.value)
              }
            })), Q("input", Se, (Ue) => m({
              [n(Ce)]: {
                ...n(We),
                [ie()]: Number(Ue.currentTarget.value)
              }
            })), y(_, fe);
          });
          var ot = p(gt, 2);
          let et;
          var st = f(ot);
          j(
            (_, T) => {
              O(wt, `${s[n(Ne).dark].title ?? ""} `), O(ut, n(d)), O(ht, s[n(Ne).dark].note), et = Et(ot, "", et, _), O(st, T);
            },
            [
              () => ({ background: w(n(We)) }),
              () => w(n(We))
            ]
          ), y(De, Ge);
        });
        var de = p(we, 2), se = p(f(de), 4);
        let Fe;
        var Ae = f(se), K = f(Ae), pe = p(Ae, 2);
        _e(pe, () => "Blur at the edge", () => n(i).blurEdge !== Cr.blurEdge, () => () => k("blurEdge"));
        var Le = p(de, 2), be = p(f(Le), 4);
        ct(be, 21, () => l, rr, (De, Ne) => {
          var Ce = /* @__PURE__ */ q(() => Or(n(Ne), 2));
          let We = () => n(Ce)[0], qe = () => n(Ce)[1];
          var Ge = Sg(), at = f(Ge), wt = f(at), At = p(at);
          j(() => {
            O(wt, We()), O(At, ` — ${qe() ?? ""}`);
          }), y(De, Ge);
        });
        var xe = p(Le, 2), Te = p(f(xe), 4), ye = f(Te), ce = p(ye, 2), he = p(ce, 2), H = f(he), ge = p(Te, 2);
        j(() => {
          O(ae, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), O($, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Fe = Oe(se, 1, "row toggle svelte-1hh0fwb", null, Fe, { moved: n(i).blurEdge !== Cr.blurEdge }), Wu(K, n(i).blurEdge), O(H, n(u) ? "Copied" : "Copy"), Xr(ge, n(x));
        }), Q("click", ne, P), Q("change", K, (De) => m({ blurEdge: De.currentTarget.checked })), Q("click", ye, () => S(vr)), Q("click", ce, () => S(Cr)), Q("click", he, M);
      }
      y(F, G);
    };
    J(R, (F) => {
      n(c) && F(I);
    });
  }
  j(() => {
    N = Oe(L, 1, "tuner svelte-1hh0fwb", null, N, { folded: !n(c) }), ve(W, "title", n(c) ? "Fold away" : "Open"), O(z, n(c) ? "–" : "+");
  }), pi("innerWidth", (F) => b(v, F, !0)), Q("click", W, () => b(c, !n(c))), y(e, L), bt();
}
Mt(["click", "input", "change"]);
function Ms(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Ag = /* @__PURE__ */ C('<button><span class="n svelte-1n46o8q"> </span> </button>'), Rg = /* @__PURE__ */ C("<h2> </h2>"), Pg = /* @__PURE__ */ C('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Cg = /* @__PURE__ */ C('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Lg = /* @__PURE__ */ C('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Ng = /* @__PURE__ */ C('<div class="tablehead svelte-1n46o8q"><!></div>'), Og = /* @__PURE__ */ C('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Ig = /* @__PURE__ */ C("<!> <!> <!>", 1), Dg = /* @__PURE__ */ C('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), jg = /* @__PURE__ */ C('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), zg = /* @__PURE__ */ C(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Fg = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), qg = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Bg = /* @__PURE__ */ C('<div class="empty svelte-1n46o8q"><!></div>'), Hg = /* @__PURE__ */ C('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Kg = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Yg = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Ug = /* @__PURE__ */ C('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Wg = /* @__PURE__ */ C('<div class="nothing svelte-1n46o8q"><!></div>'), Gg = /* @__PURE__ */ C('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Xg(e, t) {
  _t(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ V("grid"), s = /* @__PURE__ */ V(0), o = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ V(xt([])), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(null), u = /* @__PURE__ */ V(xt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ V(null), v = /* @__PURE__ */ V(null), h = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V(!1), P = /* @__PURE__ */ V(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), M = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(null), N = /* @__PURE__ */ V(0), D = /* @__PURE__ */ V(null), W = /* @__PURE__ */ V(xt({})), z = /* @__PURE__ */ V("newest"), R = /* @__PURE__ */ V(xt(hv())), I = /* @__PURE__ */ V(null), F = /* @__PURE__ */ V(null), G = /* @__PURE__ */ V(null), le = /* @__PURE__ */ V(null), ke = /* @__PURE__ */ V(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ae = /* @__PURE__ */ q(() => n(G) ? n(le) : n(F)), ne = /* @__PURE__ */ q(() => n(G) ? n(ke) : n(P));
  let $ = /* @__PURE__ */ V(null), we = /* @__PURE__ */ V(!1), de = /* @__PURE__ */ V(xt([])), se = /* @__PURE__ */ V(null), Ae = null;
  const K = /* @__PURE__ */ q(() => el[n(s)]), pe = /* @__PURE__ */ q(() => n(K).table !== !1), Le = /* @__PURE__ */ q(() => n(pe) || n(K).tree === !0), be = /* @__PURE__ */ q(() => n(K).sheet !== !1 && (n(c) !== null || !n(Le))), xe = /* @__PURE__ */ q(() => ({
    sort: n(z),
    ...al(n(R)),
    ...Object.fromEntries(Object.entries(n(W)).filter(([, E]) => E.length > 0))
  })), Te = /* @__PURE__ */ q(() => n(W).kind?.length ? { kind: n(W).kind } : {}), ye = /* @__PURE__ */ q(() => ({
    sort: "oldest",
    day: n(G)?.day,
    ...al(n(R)),
    ...n(Te)
  })), ce = /* @__PURE__ */ q(() => n(R).on ? n(R).look : "plain"), he = /* @__PURE__ */ q(() => n(de).map((E) => E.key)), H = /* @__PURE__ */ q(() => rp(n(de))), ge = /* @__PURE__ */ q(() => ji(n(R)));
  St(() => {
    n(ge), on(() => {
      b(de, [], !0), n(
        L
        // it would bring back stacks that are gone
      )?.undo && b(L, null);
    });
  }), St(() => {
    n(xe), on(() => {
      b(se, null);
    });
  });
  const _e = /* @__PURE__ */ q(() => n(a) === "grid" ? `grid:${JSON.stringify(n(xe))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Fe = /* @__PURE__ */ q(() => n(K).rule === !1 || n(u).size === 0 ? [] : n(l).filter((E) => n(u).has(E.key)).map((E) => n(K).toRule(E, n(o))).filter((E) => E && Pi(n(v)?.rules ?? [], E) !== "exclude")), De = /* @__PURE__ */ q(() => (n(v)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ne = Qu();
  function Ce(E, Z = null) {
    const { text: me, again: Qe } = Uv(E), pt = new Set(n(M)?.retries);
    Z && Qe && pt.add(Z), b(M, { text: me, retries: pt }, !0);
  }
  function We() {
    const { retries: E } = n(M);
    b(M, null);
    for (const Z of E) Z();
  }
  async function qe(E, Z = null) {
    try {
      return n(M)?.retries.size || b(M, null), await E();
    } catch (me) {
      return Ce(me, Z), null;
    }
  }
  function Ge(E, { undo: Z = null } = {}) {
    b(L, { text: E, undo: Z }, !0);
  }
  const at = () => n(ae)?.refresh();
  async function wt(E) {
    const Z = await E;
    return n(M)?.retries.has(at) && b(M, null), Z;
  }
  function At({ error: E, ...Z }) {
    return E && Ce(E, at), Z;
  }
  const ut = $u(
    () => {
      b(m, !0), qe(async () => {
        const E = n(c), Z = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: me, value: Qe } = await Ne(() => Lt.counts(E, Z));
        me || (b(v, Qe, !0), b(h, E, !0));
      }).finally(() => {
        b(m, !1);
      });
    },
    220
  );
  async function $e() {
    b(g, "loading");
    const E = await qe(() => Lt.files());
    b(g, E, !0), b(x, !1), b(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ht(E = !1) {
    if (n(a) !== "triage" || !n(pe)) {
      b(l, [], !0);
      return;
    }
    b(k, !0);
    const Z = n(K).name === "source_folder" && n(o) ? { root: n(o) } : {};
    E && (Z.live = "1");
    const me = await qe(() => Lt.screen(n(K).name, Z));
    b(l, me?.rows ?? [], !0), b(k, !1);
  }
  let gt = !1;
  St(() => {
    n(s), n(a), on(() => {
      b(i, null), b(c, null), b(o, null), T(), n(a) === "triage" && (ht(), ut.now(), gt || (gt = !0, $e()));
    });
  }), St(() => {
    n(o), on(() => {
      n(a) === "triage" && (T(), ht());
    });
  });
  async function ot() {
    await qe(
      async () => {
        b(D, await Lt.facets(), !0);
      },
      ot
    );
  }
  pn(ot), St(() => {
    if (!n(D)) return;
    const E = n(D).stacking?.levels ?? [];
    on(() => {
      const Z = pv(n(R), E);
      Z !== n(R) && b(R, rl(Z), !0);
    });
  });
  function et(E, Z) {
    b(W, { ...n(W), [E]: Z }, !0);
  }
  function st(E) {
    if (n(K).sheet !== !1) {
      if (n(K).drill && !n(o)) {
        b(i, E.key, !0), b(
          c,
          {
            ...n(K).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, E.key, !0), ut();
        return;
      }
      b(i, E.key, !0), b(
        c,
        {
          ...n(K).toRule(E, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function _(E, Z, me) {
    const Qe = new Set(n(u)), pt = !Qe.has(E.key), sn = me && n(d) !== null ? n(l).findIndex((kt) => kt.key === n(d)) : -1, [mn, Nt] = sn < 0 ? [Z, Z] : sn < Z ? [sn, Z] : [Z, sn];
    for (let kt = mn; kt <= Nt; kt++)
      pt ? Qe.add(n(l)[kt].key) : Qe.delete(n(l)[kt].key);
    b(u, Qe, !0), b(d, E.key, !0);
  }
  function T() {
    b(u, /* @__PURE__ */ new Set(), !0), b(d, null);
  }
  function X(E) {
    b(c, E, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function ie(E = !1) {
    b(c, null), b(i, null), E && b(o, null), ut.now();
  }
  async function Re() {
    b(
      x,
      !0
      // the distinct-content number now says so on its face
    ), cu(N), await ht(), ut.now();
  }
  async function ze() {
    if (!n(c)) return;
    b(S, !0);
    const E = n(c).at === "end" ? void 0 : 0, Z = await qe(() => Lt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      },
      E
    ));
    b(S, !1), Z && (b(c, null), b(i, null), await Re());
  }
  async function Y() {
    const E = n(Fe);
    if (!E.length) {
      T();
      return;
    }
    b(S, !0);
    for (const Z of E)
      if (!await qe(() => Lt.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      }))) break;
    b(S, !1), T(), b(c, null), b(i, null), await Re();
  }
  async function fe(E) {
    if (!E || fo(n(De), E)) return;
    b(S, !0);
    const Z = await qe(() => Lt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(K).id} ${n(K).title}`
    }));
    b(S, !1), Z && await Re();
  }
  const Ke = (E) => fe(Ri(E.p ?? "")), Be = (E) => fe(E.key);
  async function Ye(E) {
    b(S, !0), await qe(() => Lt.deleteRule(E.id)), b(S, !1), await Re();
  }
  async function Ee(E, Z) {
    b(S, !0), await qe(() => Lt.moveRule(E.id, Z)), b(S, !1), await Re();
  }
  async function Se() {
    await qe(async () => {
      b(D, await Lt.facets(), !0);
    });
  }
  async function Ie(E, Z) {
    const me = await qe(() => Lt.override(E.s, Z));
    return me ? (b(x, !0), ut(), me.decision) : E.o ?? null;
  }
  async function Ue(E) {
    if (n(a) !== "grid") return Lt.page(n(c), E);
    const Z = n(_e), me = E ? 1e3 : 200, Qe = await wt(Lt.photos({ limit: me, ...n(xe), ...E || {} }));
    return n(de).length && Z === n(_e) && b(de, tp(n(de), Qe.photos.map(Wr)), !0), Qe;
  }
  const lt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Je(E, Z, me, Qe = !1) {
    if (n(a) === "grid") {
      if (n(we) && !n(G)) {
        if (Qe && n(se) !== null) {
          const pt = n(F)?.itemsBetween(n(se), me) ?? [];
          b(de, ks(n(de), pt.map(Wr), !Ve(E)), !0);
        } else
          b(de, vl(n(de), Wr(E)), !0);
        b(se, me, !0);
        return;
      }
      Me(E, Z, me);
      return;
    }
    qe(() => Lt.revealOrigin(E.id));
  }
  function Me(E, Z, me) {
    b(
      I,
      {
        name: E.k ?? null,
        frames: lt(E),
        cover: E.id,
        origin: Z && Dp(Z),
        prints: Z ? jp(Z) : /* @__PURE__ */ new Map(),
        at: me,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ve = (E) => n(de).some((Z) => Z.key === ns(E));
  function Ze(E, Z) {
    Ae = {
      from: n(de),
      adding: E === null || !Ve(E)
    }, Z !== null && b(se, Z, !0);
  }
  function mt(E) {
    b(de, ks(Ae.from, E.map(Wr), Ae.adding), !0);
  }
  function Rt() {
    Ae = null;
  }
  function Dt() {
    b(de, [], !0), b(se, null);
  }
  function Wt() {
    const E = n(de);
    Dt(), !(E.length < 2) && Ge("Selection cleared", {
      undo: () => {
        b(we, !0), b(de, E, !0);
      }
    });
  }
  function jt(E, Z) {
    b(we, !0), b(de, vl(n(de), Wr(E)), !0), b(se, Z, !0);
  }
  async function Kt(E, Z = !1) {
    const me = n(_e), { from: Qe, items: pt } = await n(F)?.dayAround(E) ?? { from: E, items: [] };
    !pt.length || me !== n(_e) || (b(we, !0), b(de, ks(n(de), pt.map(Wr), Z || !pt.every(Ve)), !0), b(se, Qe, !0));
  }
  function yt(E, Z, me) {
    me || n(we) ? Kt(Z) : E && gn({ day: E }, Z);
  }
  const zt = /* @__PURE__ */ q(() => n(I) !== null && Ms(n(I).at, -1, n(ne).count, n(ne).exhausted) !== null), Ct = /* @__PURE__ */ q(() => n(I) !== null && Ms(n(I).at, 1, n(ne).count, n(ne).exhausted) !== null), Jt = 120;
  let te = !1, Pe = 0;
  async function He(E, Z = !1) {
    const me = performance.now();
    if (!n(I) || te || Z && me - Pe < Jt) return;
    const Qe = Ms(n(I).at, E, n(ne).count, n(ne).exhausted);
    if (Qe !== null) {
      Pe = me, te = !0;
      try {
        const pt = await n(ae)?.walkTo(Qe);
        if (!pt || !n(I)) return;
        Me(pt.item, pt.tile, Qe), n(I).still = !0;
      } finally {
        te = !1;
      }
    }
  }
  St(() => {
    const E = n(I)?.at;
    if (E === void 0) return;
    const Z = setTimeout(
      () => {
        for (const me of [E + 1, E - 1]) {
          const Qe = me >= 0 && me < n(ne).count ? n(ae)?.tileAt(me)?.item : null;
          Qe && (new Image().src = `/d/${Qe.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Z);
  });
  async function ft() {
    const E = n(I)?.at ?? null;
    b(I, null), await Tr(), E !== null && n(ae)?.focusTile(E);
  }
  function Ft(E) {
    qe(() => Lt.revealPhoto(E.id));
  }
  let qt = /* @__PURE__ */ V(!1);
  async function kn(E) {
    if (n(qt)) return !1;
    b(qt, !0);
    try {
      return await qe(async () => (await Lt.fixStack(E), !0)) ? (n(
        G
        // hidden, so it waits until it is shown
      ) && n(F)?.refresh(), await n(ae)?.refresh(), !0) : !1;
    } finally {
      b(qt, !1);
    }
  }
  async function A(E, Z) {
    const { frames: me, cover: Qe, taken: pt } = n(I), sn = E === "cover" ? Jv(me, Z) : E === "remove" ? Zv(Z) : Qv(me, pt);
    if (!await kn(sn) || (Ge(E === "reset" && me.length === 1 ? "Put back in its stack" : B[E]), !n(I))) return;
    const mn = E === "remove" ? me.filter((Pn) => Pn.id !== Z.id) : me, Nt = E === "cover" ? Z : mn.find((Pn) => Pn.id === Qe) ?? mn[0], kt = await n(ae)?.indexOf(Nt.id) ?? -1;
    if (!n(I)) return;
    if (kt < 0) {
      b(I, null);
      return;
    }
    const { item: _n, tile: wr } = n(ae).tileAt(kt);
    Me(_n, wr, kt), n(I).still = !0, n(I).taken = E === "remove" ? [...pt, Z.s] : E === "reset" ? [] : pt;
  }
  const B = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function U() {
    const [E] = n(de)[0].ids, { photos: Z } = n(H);
    if (!await kn(Vv(n(de)))) return;
    Dt(), Ge(`Stacked ${nt(Z)} photos`);
    const me = await n(F)?.indexOf(E) ?? -1;
    me >= 0 && n(F).flash(me);
  }
  function ee(E, Z, me, Qe, pt) {
    b($, { item: E, tile: Z, at: me, x: Qe, y: pt }, !0);
  }
  function ue() {
    const E = n($)?.at ?? null;
    b($, null), E !== null && n(ae)?.focusTile(E);
  }
  function oe({ item: E, tile: Z, at: me }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Me(E, Z, me)
      },
      ...n(G) ? [] : [
        {
          label: "Same day",
          run: () => gn({ photo: E.id }, me)
        }
      ],
      { label: "Show in folder", run: () => Ft(E) },
      ...n(G) ? [] : [
        {
          label: Ve(E) ? "Deselect" : "Select",
          run: () => jt(E, me)
        }
      ],
      ...!n(G) && (n(z) === "newest" || n(z) === "oldest") ? [{ label: "Select whole day", run: () => Kt(me, !0) }] : []
    ];
  }
  const je = (E) => Lt.day({ photo: E, ...n(Te) }).catch(() => null), dt = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Bt(E, Z) {
    const me = await qe(() => Lt.day({ ...E, ...n(Te) }), Z);
    return me && !me.day && Ge("That photo has no date, so it is not in any day"), me?.day ? me : null;
  }
  let Ht = null;
  async function gn(E, Z) {
    const me = await Bt(E, () => gn(E, Z));
    if (!me || n(G)) return;
    const Qe = E.photo ?? null;
    b(I, null), Ht = Z, history.pushState({ photo: Qe, entered: !0 }, "", dt(me.day)), b(G, { ...me, photo: Qe }, !0);
  }
  async function Sn(E) {
    const Z = await Bt({ day: E }, () => Sn(E));
    !Z || !n(G) || (history.replaceState({ ...history.state, photo: null }, "", dt(Z.day)), b(G, { ...Z, photo: null }, !0));
  }
  function Rn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", dt(null)), br();
  }
  async function br() {
    b(I, null), b($, null), n(G) && (b(G, null), await Tr(), Ht !== null && n(F)?.flash(Ht), Ht = null);
  }
  async function vt() {
    const E = new URLSearchParams(location.search).get("day"), Z = E ? await Bt({ day: E }, vt) : null;
    if (!Z) {
      br();
      return;
    }
    b(I, null), b($, null), b(G, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  pn(vt), St(() => {
    const E = n(G)?.photo, Z = n(le);
    !E || !Z || on(async () => {
      const me = await Z.indexOf(E);
      me < 0 || n(G)?.photo !== E || (await Z.walkTo(me), Z.flash(me));
    });
  });
  const nn = (E) => wt(Lt.photos({ limit: 500, ...n(ye), ...E || {} }));
  async function Pa() {
    const { photos: E } = n(H);
    try {
      await navigator.clipboard.writeText(sp(
        {
          stacking: n(R),
          sort: n(z),
          filters: n(W)
        },
        n(de)
      )), Ge(`Copied the ${E === 1 ? "id" : "ids"} of ${nt(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        M,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ca(E) {
    E.key !== "Escape" || n(a) !== "grid" || n(I) || n($) || document.querySelector(".popover") || (n(G) ? Rn() : n(de).length ? Wt() : b(we, !1));
  }
  St(() => {
    document.title = n(G) ? `${Fr(n(G).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var mo = Gg();
  Tt("popstate", Qt, vt), Tt("keydown", Qt, Ca, !0);
  var _o = Xe(mo);
  {
    var qi = (E) => {
      {
        let Z = /* @__PURE__ */ q(() => n(R).on && n(de).length > 1 ? U : null);
        Hv(E, {
          get facets() {
            return n(D);
          },
          get filters() {
            return n(W);
          },
          get sort() {
            return n(z);
          },
          get stacking() {
            return n(R);
          },
          get total() {
            return n(ne).total;
          },
          get tiles() {
            return n(ne).tiles;
          },
          get stacked() {
            return n(ne).stacked;
          },
          get loading() {
            return n(ne).loading;
          },
          get day() {
            return n(G);
          },
          onday: Sn,
          onleaveday: Rn,
          get selecting() {
            return n(we);
          },
          get selectedTally() {
            return n(H);
          },
          onfilter: et,
          onsort: (me) => b(z, me, !0),
          onstack: (me) => b(R, rl(me), !0),
          onclear: () => b(W, {}, !0),
          onselecting: (me) => {
            b(we, me, !0), me || Wt();
          },
          oncopy: Pa,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(qt);
          },
          ondeselect: Wt,
          ontriage: () => b(a, "triage")
        });
      }
    };
    J(_o, (E) => {
      n(a) === "grid" && E(qi);
    });
  }
  var bo = p(_o, 2);
  {
    var Bi = (E) => {
      Mg(E, {});
    };
    J(bo, (E) => {
      r && E(Bi);
    });
  }
  var is = p(bo, 2);
  let wo;
  var yo = f(is);
  {
    var Hi = (E) => {
      var Z = Dg(), me = f(Z), Qe = p(me, 4);
      ct(Qe, 21, () => el, rr, (rn, bn, Zn) => {
        var Pt = Ag();
        let wn;
        var qn = f(Pt), ir = f(qn), Zt = p(qn, 1, !0);
        j(() => {
          wn = Oe(Pt, 1, "nav svelte-1n46o8q", null, wn, { on: Zn === n(s) }), ve(Pt, "aria-current", Zn === n(s) ? "page" : void 0), O(ir, n(bn).id), O(Zt, n(bn).title);
        }), Q("click", Pt, () => b(s, Zn, !0)), y(rn, Pt);
      });
      var pt = p(Qe, 2);
      {
        var sn = (rn) => {
          var bn = Rg(), Zn = f(bn);
          j(() => O(Zn, n(K).picker)), y(rn, bn);
        };
        J(pt, (rn) => {
          n(K).picker && rn(sn);
        });
      }
      var mn = p(pt, 2);
      {
        var Nt = (rn) => {
          var bn = Ig(), Zn = Xe(bn);
          {
            var Pt = (Zt) => {
              var un = Ng(), dn = f(un);
              {
                var Bn = ($n) => {
                  var er = Pg(), fn = Xe(er), tr = /* @__PURE__ */ q(() => ie.bind(null, !0)), ua = p(fn, 2), da = f(ua);
                  j(() => O(da, `in ${n(o) ?? ""}`)), Q("click", fn, function(...fa) {
                    n(tr)?.apply(this, fa);
                  }), y($n, er);
                }, Qn = ($n) => {
                  var er = Lg(), fn = Xe(er), tr = f(fn), ua = p(fn, 2);
                  {
                    var da = (fa) => {
                      var ec = Cg();
                      y(fa, ec);
                    };
                    J(ua, (fa) => {
                      n(l)[0]?.scope === "whole inventory" && fa(da);
                    });
                  }
                  j(() => O(tr, n(K).relive)), Q("click", fn, () => ht(!0)), y($n, er);
                };
                J(dn, ($n) => {
                  n(K).drill && n(o) ? $n(Bn) : $n(Qn, -1);
                });
              }
              y(Zt, un);
            };
            J(Zn, (Zt) => {
              (n(K).drill && n(o) || n(K).relive) && Zt(Pt);
            });
          }
          var wn = p(Zn, 2);
          {
            var qn = (Zt) => {
              var un = Og();
              y(Zt, un);
            };
            J(wn, (Zt) => {
              n(k) && Zt(qn);
            });
          }
          var ir = p(wn, 2);
          {
            let Zt = /* @__PURE__ */ q(() => n(v)?.rules ?? []);
            ng(ir, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(K);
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
              onpick: st,
              oncheck: _
            });
          }
          y(rn, bn);
        };
        J(mn, (rn) => {
          n(pe) && rn(Nt);
        });
      }
      var kt = p(mn, 2);
      {
        var _n = (rn) => {
          _g(rn, {
            get root() {
              return oa;
            },
            get version() {
              return n(N);
            },
            get excludedDirs() {
              return n(De);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(S);
            },
            onload: (bn) => qe(() => Lt.tree(bn)),
            onpick: st,
            onexclude: Be
          });
        };
        J(kt, (rn) => {
          n(K).tree && rn(_n);
        });
      }
      var wr = p(kt, 2);
      {
        let rn = /* @__PURE__ */ q(() => n(v)?.rules ?? []), bn = /* @__PURE__ */ q(() => n(v)?.unmatched ?? null);
        ep(wr, {
          get rules() {
            return n(rn);
          },
          get unmatched() {
            return n(bn);
          },
          get busy() {
            return n(S);
          },
          ondelete: Ye,
          onmove: Ee
        });
      }
      var Pn = p(wr, 2);
      Uh(Pn, { oncomplete: Se }), Q("click", me, () => b(a, "grid")), y(E, Z);
    };
    J(yo, (E) => {
      n(a) === "triage" && E(Hi);
    });
  }
  var Ki = p(yo, 2), xo = f(Ki);
  {
    var Yi = (E) => {
      var Z = Hg(), me = Xe(Z), Qe = f(me), pt = p(me, 2), sn = f(pt), mn = p(pt, 2);
      tv(mn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(w);
        },
        get stale() {
          return n(x);
        },
        get busy() {
          return n(m);
        },
        onfiles: $e
      });
      var Nt = p(mn, 2);
      {
        var kt = (Pt) => {
          Oh(Pt, {});
        };
        J(Nt, (Pt) => {
          n(K).name === "dimensions" && Pt(kt);
        });
      }
      var _n = p(Nt, 2);
      {
        var wr = (Pt) => {
          var wn = jg(), qn = f(wn), ir = f(qn), Zt = p(qn, 2), un = f(Zt);
          {
            var dn = (fn) => {
              var tr = $t("Already excluded.");
              y(fn, tr);
            }, Bn = (fn) => {
              var tr = $t();
              j(
                (ua, da) => O(tr, `Saves ${ua ?? ""} exclude ${n(Fe).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${da ?? ""}`),
                [
                  () => nt(n(Fe).length),
                  () => n(Fe).length < n(u).size ? ` ${nt(n(u).size - n(Fe).length)} already excluded.` : ""
                ]
              ), y(fn, tr);
            };
            J(un, (fn) => {
              n(Fe).length ? fn(Bn, -1) : fn(dn);
            });
          }
          var Qn = p(Zt, 2), $n = f(Qn), er = p(Qn, 2);
          j(
            (fn, tr) => {
              O(ir, `${fn ?? ""} ticked`), Qn.disabled = n(S) || !n(Fe).length, O($n, tr), er.disabled = n(S);
            },
            [
              () => nt(n(u).size),
              () => n(S) ? "Saving…" : `Exclude ${nt(n(Fe).length)}`
            ]
          ), Q("click", Qn, Y), Q("click", er, T), y(Pt, wn);
        };
        J(_n, (Pt) => {
          n(u).size && Pt(wr);
        });
      }
      var Pn = p(_n, 2);
      {
        let Pt = /* @__PURE__ */ q(() => n(h) === n(c) ? n(v) : null);
        Vh(Pn, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(K);
          },
          get saving() {
            return n(S);
          },
          get counts() {
            return n(Pt);
          },
          get busy() {
            return n(m);
          },
          onedit: X,
          onconfirm: ze,
          onclear: ie
        });
      }
      var rn = p(Pn, 2);
      {
        var bn = (Pt) => {
          var wn = zg(), qn = f(wn), ir = f(qn);
          {
            var Zt = (dn) => {
              var Bn = $t("No kept files match.");
              y(dn, Bn);
            }, un = (dn) => {
              var Bn = $t();
              j((Qn) => O(Bn, `${Qn ?? ""} files${n(P).loading ? " · loading…" : ""}`), [() => nt(n(P).total ?? n(P).count)]), y(dn, Bn);
            };
            J(ir, (dn) => {
              n(P).exhausted && !n(P).count ? dn(Zt) : dn(un, -1);
            });
          }
          y(Pt, wn);
        }, Zn = (Pt) => {
          var wn = Bg(), qn = f(wn);
          {
            var ir = (un) => {
              var dn = Fg();
              y(un, dn);
            }, Zt = (un) => {
              var dn = qg(), Bn = Xe(dn), Qn = f(Bn), $n = p(Bn, 2), er = f($n);
              j(() => {
                O(Qn, `${n(K).prompt ?? ""} on the left`), O(er, `Its files appear here${n(K).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(un, dn);
            };
            J(qn, (un) => {
              n(K).sheet === !1 ? un(ir) : un(Zt, -1);
            });
          }
          y(Pt, wn);
        };
        J(rn, (Pt) => {
          n(be) ? Pt(bn) : Pt(Zn, -1);
        });
      }
      j(() => {
        O(Qe, n(K).title), O(sn, n(K).blurb);
      }), y(E, Z);
    };
    J(xo, (E) => {
      n(a) === "triage" && E(Yi);
    });
  }
  var ko = p(xo, 2);
  {
    var Ui = (E) => {
      var Z = Xn(), me = Xe(Z);
      zs(me, () => n(a), (Qe) => {
        {
          let pt = /* @__PURE__ */ q(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), sn = /* @__PURE__ */ q(() => n(a) === "triage"), mn = /* @__PURE__ */ q(() => n(a) === "grid" && n(we)), Nt = /* @__PURE__ */ q(() => n(a) === "grid" ? n(ce) : "plain"), kt = /* @__PURE__ */ q(() => !n(G)), _n = /* @__PURE__ */ q(() => n(a) === "grid" && (n(z) === "newest" || n(z) === "oldest") ? n(z) : null), wr = /* @__PURE__ */ q(() => n(a) === "grid" ? ee : null);
          cn(
            Sl(Qe, {
              get key() {
                return n(_e);
              },
              fetchPage: Ue,
              get total() {
                return n(pt);
              },
              get triage() {
                return n(sn);
              },
              get excludedDirs() {
                return n(De);
              },
              get selecting() {
                return n(mn);
              },
              get selectedKeys() {
                return n(he);
              },
              get look() {
                return n(Nt);
              },
              get active() {
                return n(kt);
              },
              get dated() {
                return n(_n);
              },
              onDay: yt,
              get onMenu() {
                return n(wr);
              },
              onActivate: Je,
              onOverride: Ie,
              onExcludeFolder: Ke,
              onSweepStart: Ze,
              onSweepMove: mt,
              onSweepEnd: Rt,
              onState: (Pn) => b(P, { ...n(P), ...At(Pn) }, !0)
            }),
            (Pn) => b(F, Pn, !0),
            () => n(F)
          );
        }
      }), y(E, Z);
    };
    J(ko, (E) => {
      (n(be) || n(a) === "grid") && E(Ui);
    });
  }
  var So = p(ko, 2);
  {
    var Wi = (E) => {
      var Z = Wg(), me = f(Z);
      {
        var Qe = (Nt) => {
          var kt = Kg(), _n = p(Xe(kt), 2);
          Q("click", _n, Rn), y(Nt, kt);
        }, pt = (Nt) => {
          var kt = Yg(), _n = p(Xe(kt), 2);
          Q("click", _n, () => b(W, {}, !0)), y(Nt, kt);
        }, sn = /* @__PURE__ */ q(() => Object.values(n(W)).some((Nt) => Nt.length)), mn = (Nt) => {
          var kt = Ug(), _n = p(Xe(kt), 2);
          Q("click", _n, () => location.assign("/add")), y(Nt, kt);
        };
        J(me, (Nt) => {
          n(G) ? Nt(Qe) : n(sn) ? Nt(pt, 1) : Nt(mn, -1);
        });
      }
      y(E, Z);
    };
    J(So, (E) => {
      n(a) === "grid" && n(ne).total === 0 && !n(ne).loading && E(Wi);
    });
  }
  var Gi = p(So, 2);
  {
    var Xi = (E) => {
      {
        let Z = /* @__PURE__ */ q(() => JSON.stringify(n(ye)));
        cn(
          Sl(E, {
            get key() {
              return n(Z);
            },
            fetchPage: nn,
            get look() {
              return n(ce);
            },
            onMenu: ee,
            onActivate: Je,
            onState: (me) => b(ke, { ...n(ke), ...At(me) }, !0)
          }),
          (me) => b(le, me, !0),
          () => n(le)
        );
      }
    };
    J(Gi, (E) => {
      n(G) && E(Xi);
    });
  }
  var Eo = p(is, 2);
  {
    var Vi = (E) => {
      {
        let Z = /* @__PURE__ */ q(() => n(G) ? null : (me) => gn({ photo: me }, n(I).at));
        Rh(E, {
          get frames() {
            return n(I).frames;
          },
          get cover() {
            return n(I).cover;
          },
          get origin() {
            return n(I).origin;
          },
          get prints() {
            return n(I).prints;
          },
          get name() {
            return n(I).name;
          },
          get still() {
            return n(I).still;
          },
          get fixing() {
            return n(qt);
          },
          onfix: A,
          caption: je,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(zt);
          },
          get forward() {
            return n(Ct);
          },
          onstep: He,
          onreveal: Ft,
          onclose: ft
        });
      }
    };
    J(Eo, (E) => {
      n(I) && E(Vi);
    });
  }
  var To = p(Eo, 2);
  {
    var Ji = (E) => {
      {
        let Z = /* @__PURE__ */ q(() => oe(n($)));
        _i(E, {
          get x() {
            return n($).x;
          },
          get y() {
            return n($).y;
          },
          get items() {
            return n(Z);
          },
          onclose: ue
        });
      }
    };
    J(To, (E) => {
      n($) && E(Ji);
    });
  }
  var Mo = p(To, 2);
  let Ao;
  var Ro = f(Mo);
  {
    var Zi = (E) => {
      {
        let Z = /* @__PURE__ */ q(() => n(M)?.text), me = /* @__PURE__ */ q(() => n(M)?.retries.size ? { label: "Try again", run: We } : null);
        El(E, {
          error: !0,
          get text() {
            return n(Z);
          },
          get action() {
            return n(me);
          },
          onclose: () => b(M, null)
        });
      }
    };
    J(Ro, (E) => {
      n(M) && E(Zi);
    });
  }
  var Qi = p(Ro, 2);
  {
    var $i = (E) => {
      var Z = Xn(), me = Xe(Z);
      zs(me, () => n(L), (Qe) => {
        {
          let pt = /* @__PURE__ */ q(() => n(L)?.text), sn = /* @__PURE__ */ q(() => n(L)?.undo ? { label: "Undo", run: n(L).undo } : null);
          El(Qe, {
            get text() {
              return n(pt);
            },
            get action() {
              return n(sn);
            },
            onclose: () => b(L, null)
          });
        }
      }), y(E, Z);
    };
    J(Qi, (E) => {
      n(L) && E($i);
    });
  }
  j(() => {
    wo = Oe(is, 1, "shell", null, wo, { bare: n(a) === "grid" }), Ao = Oe(Mo, 1, "status", null, Ao, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(I) || n(we) && !n(G))
    });
  }), y(e, mo), bt();
}
Mt(["click"]);
Zd();
co();
Au(location.pathname === "/add" ? Jf : Xg, { target: document.getElementById("app") });
