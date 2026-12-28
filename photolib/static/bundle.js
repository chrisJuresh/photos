var Mo = Array.isArray, Ec = Array.prototype.indexOf, fs = Array.prototype.includes, Ms = Array.from, Mc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Tc = Object.getOwnPropertyDescriptors, Ac = Object.prototype, Rc = Array.prototype, ei = Object.getPrototypeOf, Zo = Object.isExtensible;
function Pc(e) {
  return typeof e == "function";
}
const Ht = () => {
};
function Cc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ti() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Lc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ea(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const dn = 2, ka = 4, Ts = 8, ni = 1 << 24, Dn = 16, qn = 32, Sr = 64, eo = 128, Bn = 512, tn = 1024, nn = 2048, er = 4096, wn = 8192, Cn = 16384, ia = 32768, to = 1 << 25, jr = 65536, hs = 1 << 17, Oc = 1 << 18, Ra = 1 << 19, zc = 1 << 20, fr = 1 << 25, sa = 65536, vs = 1 << 21, ya = 1 << 22, Nr = 1 << 23, ta = Symbol("$state"), Nc = Symbol("legacy props"), Ic = Symbol(""), ri = Symbol("attributes"), no = Symbol("class"), ro = Symbol("style"), ao = Symbol("text"), ls = Symbol("form reset"), Za = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), jc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Fc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Dc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Bc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function qc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Hc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Yc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Kc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Uc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Wc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Gc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Xc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Vc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Zc = 1, Jc = 2, ai = 4, Qc = 8, $c = 16, eu = 1, tu = 4, nu = 8, ru = 16, au = 1, su = 2, ou = 4, si = 1, lu = 2, $t = Symbol("uninitialized"), iu = "http://www.w3.org/1999/xhtml";
function cu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function uu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function du() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function oi(e) {
  return e === this.v;
}
function fu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function li(e) {
  return !fu(e, this.v);
}
let pn = null;
function Sa(e) {
  pn = e;
}
function St(e, t = !1, r) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      vt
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
      Mi(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, pn = t.p, e ?? /** @type {T} */
  {};
}
function ii() {
  return !0;
}
let Jr = [];
function ci() {
  var e = Jr;
  Jr = [], Cc(e);
}
function Vn(e) {
  if (Jr.length === 0 && !Ka) {
    var t = Jr;
    queueMicrotask(() => {
      t === Jr && ci();
    });
  }
  Jr.push(e);
}
function hu() {
  for (; Jr.length > 0; )
    ci();
}
function ui(e) {
  var t = vt;
  if (t === null)
    return _t.f |= Nr, e;
  if ((t.f & ia) === 0 && (t.f & ka) === 0)
    throw e;
  zr(e, t);
}
function zr(e, t) {
  if (!(t !== null && (t.f & Cn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & eo) !== 0) {
        if ((t.f & ia) === 0)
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
const vu = -7169;
function Wt(e, t) {
  e.f = e.f & vu | t;
}
function To(e) {
  (e.f & Bn) !== 0 || e.deps === null ? Wt(e, tn) : Wt(e, er);
}
function di(e) {
  if (e !== null)
    for (const t of e)
      (t.f & dn) === 0 || (t.f & sa) === 0 || (t.f ^= sa, di(
        /** @type {Derived} */
        t.deps
      ));
}
function fi(e, t, r) {
  (e.f & nn) !== 0 ? t.add(e) : (e.f & er) !== 0 && r.add(e), di(e.deps), Wt(e, tn);
}
let ts = !1;
function pu(e) {
  var t = ts;
  try {
    return ts = !1, [e(), ts];
  } finally {
    ts = t;
  }
}
function hi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Vn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Jo = !1;
function gu() {
  Jo || (Jo = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ls]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function mu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Qa(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function pr(e) {
  var t = _t, r = vt;
  Hn(null), vr(null);
  try {
    return e();
  } finally {
    Hn(t), vr(r);
  }
}
function bu(e, t, r, a = r) {
  e.addEventListener(t, () => pr(r));
  const s = (
    /** @type {any} */
    e[ls]
  );
  s ? e[ls] = () => {
    s(), a(!0);
  } : e[ls] = () => a(!0), gu();
}
function _u(e) {
  let t = 0, r = oa(0), a;
  return () => {
    Lo() && (n(r), As(() => (t === 0 && (a = en(() => e(() => Ua(r)))), t += 1, () => {
      Vn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Ua(r));
      });
    })));
  };
}
var wu = jr | Ra;
function yu(e, t, r, a) {
  new xu(e, t, r, a);
}
class xu {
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
  #b = _u(() => (this.#d = oa(this.#p), () => {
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
        vt
      );
      l.b = this, l.f |= eo, a(o);
    }, this.parent = /** @type {Effect} */
    vt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = $a(() => {
      this.#h();
    }, wu);
  }
  #m() {
    try {
      this.#o = jn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Vn(s), r && (this.#i = jn(() => {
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
        du();
        return;
      }
      r = !0, a && Vc(), this.#i !== null && ra(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        zr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = jn(() => t(this.#e)), Vn(() => {
      var r = this.#s = document.createDocumentFragment(), a = xr();
      r.append(a), this.#o = this.#v(() => jn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ra(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ft
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = jn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        zo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = jn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ft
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
    fi(t, this.#f, this.#g);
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
    var r = vt, a = _t, s = pn;
    vr(this.#a), Hn(this.#a), Sa(this.#a.ctx);
    try {
      return Fr.ensure(), t();
    } catch (o) {
      return ui(o), null;
    } finally {
      vr(r), Hn(a), Sa(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && ra(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Vn(() => {
      this.#u = !1, this.#d && Ea(this.#d, this.#p);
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
    ft?.is_fork ? (this.#o && ft.skip_effect(this.#o), this.#n && ft.skip_effect(this.#n), this.#i && ft.skip_effect(this.#i), ft.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Tn(this.#o), this.#o = null), this.#n && (Tn(this.#n), this.#n = null), this.#i && (Tn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return jn(() => {
            var c = (
              /** @type {Effect} */
              vt
            );
            c.b = this, c.f |= eo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return zr(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Vn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        zr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => zr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function ku(e, t, r, a) {
  const s = Wa;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    vt
  ), i = Su(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((c.f & Cn) === 0) {
      i();
      try {
        a([...l, ...g]);
      } catch (m) {
        zr(m, c);
      }
      ps();
    }
  }
  var v = vi();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ Eu(g))).then(d).catch((g) => zr(g, c)).finally(v);
  }
  u ? u.then(() => {
    i(), f(), ps();
  }) : f();
}
function Su() {
  var e = (
    /** @type {Effect} */
    vt
  ), t = _t, r = pn, a = (
    /** @type {Batch} */
    ft
  );
  return function(o = !0) {
    vr(e), Hn(t), Sa(r), o && (e.f & Cn) === 0 && (a?.activate(), a?.apply());
  };
}
function ps(e = !0) {
  vr(null), Hn(null), Sa(null), e && ft?.deactivate();
}
function vi() {
  var e = (
    /** @type {Effect} */
    vt
  ), t = e.b, r = (
    /** @type {Batch} */
    ft
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Wa(e) {
  var t = dn | nn;
  return vt !== null && (vt.f |= Ra), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: oi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      $t
    ),
    wv: 0,
    parent: vt,
    ac: null
  };
}
const Da = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Eu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    vt
  );
  a === null && Dc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = oa(
    /** @type {V} */
    $t
  ), l = !_t, c = /* @__PURE__ */ new Set();
  return qu(() => {
    var i = (
      /** @type {Effect} */
      vt
    ), u = ti();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Za && u.reject(g);
      }).finally(ps);
    } catch (g) {
      u.reject(g), ps();
    }
    var d = (
      /** @type {Batch} */
      ft
    );
    if (l) {
      if ((i.f & ia) !== 0)
        var v = vi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Da);
      else
        for (const g of c.values())
          g.reject(Da);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const f = (g, m = void 0) => {
      v?.(), c.delete(u), m !== Da && (d.activate(), m ? (o.f |= Nr, Ea(o, m)) : ((o.f & Nr) !== 0 && (o.f ^= Nr), Ea(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), Qa(() => {
    for (const i of c)
      i.reject(Da);
  }), new Promise((i) => {
    function u(d) {
      function v() {
        d === s ? i(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function F(e) {
  const t = /* @__PURE__ */ Wa(e);
  return Ci(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ao(e) {
  const t = /* @__PURE__ */ Wa(e);
  return t.equals = li, t;
}
function Mu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Tn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Ro(e) {
  var t, r = vt, a = e.parent;
  if (!Er && a !== null && e.v !== $t && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Cn | wn)) !== 0)
    return cu(), e.v;
  vr(a);
  try {
    e.f &= ~sa, Mu(e), t = Ni(e);
  } finally {
    vr(r);
  }
  return t;
}
function pi(e) {
  var t = Ro(e);
  if (!e.equals(t) && (e.wv = Oi(), (!ft?.is_fork || e.deps === null) && (ft !== null ? (ft.capture(e, t, !0), so?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Wt(e, tn);
    return;
  }
  Er || (Zn !== null ? (Lo() || ft?.is_fork) && Zn.set(e, t) : To(e));
}
function Tu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && pr(() => {
        t.ac.abort(Za), t.ac = null;
      }), t.fn !== null && (t.teardown = Ht), Ga(t, 0), Oo(t));
}
function gi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ma(t);
}
let zs = null, va = null, ft = null, so = null, Zn = null, oo = null, Ka = !1, Ns = !1, ba = null, is = null;
var Qo = 0;
let Au = 1;
class Fr {
  id = Au++;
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
    va === null ? zs = va = this : (va.#t = this, this.#r = va), va = this;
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
        Wt(s, nn), r(s);
      for (s of a.m)
        Wt(s, er), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Qo++ > 1e3 && (this.#v(), Pu());
    for (const i of this.#c)
      this.#u.delete(i), Wt(i, nn), this.schedule(i);
    for (const i of this.#u)
      Wt(i, er), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ba = [], a = [], s = is = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw _i(i), this.#b() || this.discard(), u;
      }
    if (ft = null, s.length > 0) {
      var o = Fr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ba = null, is = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        bi(i, u);
      s.length > 0 && /** @type {unknown} */
      ft.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), so = this, $o(a), $o(r), so = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ft
    );
    if (this.#o === 0 && (this.#s.length === 0 || c !== null) && this.#v(), this.#s.length > 0)
      if (c !== null) {
        const i = c;
        i.#s.push(...this.#s.filter((u) => !i.#s.includes(u)));
      } else
        c = this;
    c !== null && c.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= tn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (qn | Sr)) !== 0, c = l && (o & tn) !== 0, i = c || (o & wn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= tn : (o & ka) !== 0 ? r.push(s) : es(s) && ((o & Dn) !== 0 && this.#u.add(s), Ma(s));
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
      if (s !== null && !((a.f & dn) !== 0 && (a.f & (nn | er)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & dn) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (ya | Dn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Wt(l, nn), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), ft = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      fi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== $t && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Nr) === 0 && (this.current.set(t, [r, a]), Zn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ft = this;
  }
  deactivate() {
    ft = null, Zn = null;
  }
  flush() {
    try {
      Ns = !0, ft = this, this.#m();
    } finally {
      Qo = 0, oo = null, ba = null, is = null, Ns = !1, ft = null, Zn = null, na.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Da);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = zs; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [f, [g, m]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (t && g !== a)
            v.current.set(f, [g, m]);
          else
            continue;
        }
        r.push(f);
      }
      if (t)
        for (const [f, g] of this.async_deriveds) {
          const m = v.async_deriveds.get(f);
          m && g.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...v.current.keys()].filter(
        (f) => !/** @type {[any, boolean]} */
        v.current.get(f)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((f) => !this.current.has(f));
        if (o.length === 0)
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const f of this.#g)
              v.unskip_effect(f, (g) => {
                (g.f & (Dn | ya)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            mi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const m = this.current.get(f);
            return m ? m[0] !== g[0] || m[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#p)
              (f.f & (Cn | wn | hs)) === 0 && Po(f, u, c) && ((f.f & (ya | Dn)) !== 0 ? (Wt(f, nn), v.schedule(f)) : v.#c.add(f));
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
    this.#d || (this.#d = !0, Vn(() => {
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
    return (this.#i ??= ti()).promise;
  }
  static ensure() {
    if (ft === null) {
      const t = ft = new Fr();
      !Ns && !Ka && Vn(() => {
        t.#e || t.flush();
      });
    }
    return ft;
  }
  apply() {
    {
      Zn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (oo = t, t.b?.is_pending && (t.f & (ka | Ts | ni)) !== 0 && (t.f & ia) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ba !== null && r === vt && (_t === null || (_t.f & dn) === 0))
        return;
      if ((a & (Sr | qn)) !== 0) {
        if ((a & tn) === 0)
          return;
        r.f ^= tn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? zs = r : t.#t = r, r === null ? va = t : r.#r = t, this.linked = !1;
    }
  }
}
function Ru(e) {
  var t = Ka;
  Ka = !0;
  try {
    for (var r; ; ) {
      if (hu(), ft === null)
        return (
          /** @type {T} */
          r
        );
      ft.flush();
    }
  } finally {
    Ka = t;
  }
}
function Pu() {
  try {
    Kc();
  } catch (e) {
    zr(e, oo);
  }
}
let br = null;
function $o(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Cn | wn)) === 0 && es(a) && (br = /* @__PURE__ */ new Set(), Ma(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ai(a), br?.size > 0)) {
        na.clear();
        for (const s of br) {
          if ((s.f & (Cn | wn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            br.has(l) && (br.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Cn | wn)) === 0 && Ma(i);
          }
        }
        br.clear();
      }
    }
    br = null;
  }
}
function mi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & dn) !== 0 ? mi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ya | Dn)) !== 0 && (o & nn) === 0 && Po(s, t, a) && (Wt(s, nn), Co(
        /** @type {Effect} */
        s
      ));
    }
}
function Po(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (fs.call(t, s))
        return !0;
      if ((s.f & dn) !== 0 && Po(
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
function Co(e) {
  ft.schedule(e);
}
function bi(e, t) {
  if (!((e.f & qn) !== 0 && (e.f & tn) !== 0)) {
    (e.f & nn) !== 0 ? t.d.push(e) : (e.f & er) !== 0 && t.m.push(e), Wt(e, tn);
    for (var r = e.first; r !== null; )
      bi(r, t), r = r.next;
  }
}
function _i(e) {
  Wt(e, tn);
  for (var t = e.first; t !== null; )
    _i(t), t = t.next;
}
let gs = /* @__PURE__ */ new Set();
const na = /* @__PURE__ */ new Map();
let wi = !1;
function oa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: oi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
  const r = oa(e);
  return Ci(r), r;
}
// @__NO_SIDE_EFFECTS__
function Cu(e, t = !1, r = !0) {
  const a = oa(e);
  return t || (a.equals = li), a;
}
function w(e, t, r = !1) {
  _t !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Jn || (_t.f & hs) !== 0) && ii() && (_t.f & (dn | Dn | ya | hs)) !== 0 && (hr === null || !hr.has(e)) && Xc();
  let a = r ? Mt(t) : t;
  return Ea(e, a, is);
}
function Ea(e, t, r = null) {
  if (!e.equals(t)) {
    na.set(e, Er ? t : e.v);
    var a = Fr.ensure();
    if (a.capture(e, t), (e.f & dn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & nn) !== 0 && Ro(s), Zn === null && To(s);
    }
    e.wv = Oi(), yi(e, nn, r), vt !== null && (vt.f & tn) !== 0 && (vt.f & (qn | Sr)) === 0 && (Nn === null ? Ku([e]) : Nn.push(e)), !a.is_fork && gs.size > 0 && !wi && Lu();
  }
  return t;
}
function Lu() {
  wi = !1;
  for (const e of gs) {
    (e.f & tn) !== 0 && Wt(e, er);
    let t;
    try {
      t = es(e);
    } catch {
      t = !0;
    }
    t && Ma(e);
  }
  gs.clear();
}
function Ou(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Ua(e) {
  w(e, e.v + 1);
}
function yi(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & nn) === 0;
      if (i && Wt(l, t), (c & hs) !== 0)
        gs.add(
          /** @type {Effect} */
          l
        );
      else if ((c & dn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Zn?.delete(u), (c & sa) === 0 && (c & Bn && (vt === null || (vt.f & vs) === 0) && (l.f |= sa), yi(u, er, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Dn) !== 0 && br !== null && br.add(d), r !== null ? r.push(d) : Co(d);
      }
    }
}
function Mt(e) {
  if (typeof e != "object" || e === null || ta in e)
    return e;
  const t = ei(e);
  if (t !== Ac && t !== Rc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Mo(e), s = /* @__PURE__ */ V(0), o = aa, l = (c) => {
    if (aa === o)
      return c();
    var i = _t, u = aa;
    Hn(null), nl(o);
    var d = c();
    return Hn(i), nl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Wc();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ V(u.value);
          return r.set(i, v), v;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ V($t));
            r.set(i, d), Ua(s);
          }
        } else
          w(u, $t), Ua(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ta)
          return e;
        var d = r.get(i), v = i in c;
        if (d === void 0 && (!v || wa(c, i)?.writable) && (d = l(() => {
          var g = Mt(v ? c[i] : $t), m = /* @__PURE__ */ V(g);
          return m;
        }), r.set(i, d)), d !== void 0) {
          var f = n(d);
          return f === $t ? void 0 : f;
        }
        return Reflect.get(c, i, u);
      },
      getOwnPropertyDescriptor(c, i) {
        var u = Reflect.getOwnPropertyDescriptor(c, i);
        if (u && "value" in u) {
          var d = r.get(i);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(i), f = v?.v;
          if (v !== void 0 && f !== $t)
            return {
              enumerable: !0,
              configurable: !0,
              value: f,
              writable: !0
            };
        }
        return u;
      },
      has(c, i) {
        if (i === ta)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== $t || Reflect.has(c, i);
        if (u !== void 0 || vt !== null && (!d || wa(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Mt(c[i]) : $t, g = /* @__PURE__ */ V(f);
            return g;
          }), r.set(i, u));
          var v = n(u);
          if (v === $t)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var v = r.get(i), f = i in c;
        if (a && i === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var m = r.get(g + "");
            m !== void 0 ? w(m, $t) : g in c && (m = l(() => /* @__PURE__ */ V($t)), r.set(g + "", m));
          }
        if (v === void 0)
          (!f || wa(c, i)?.writable) && (v = l(() => /* @__PURE__ */ V(void 0)), w(v, Mt(u)), r.set(i, v));
        else {
          f = v.v !== $t;
          var _ = l(() => Mt(u));
          w(v, _);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, i);
        if (p?.set && p.set.call(d, u), !f) {
          if (a && typeof i == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(i);
            Number.isInteger(k) && k >= x.v && w(x, k + 1);
          }
          Ua(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== $t;
        });
        for (var [u, d] of r)
          d.v !== $t && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        Gc();
      }
    }
  );
}
function el(e) {
  try {
    if (e !== null && typeof e == "object" && ta in e)
      return e[ta];
  } catch {
  }
  return e;
}
function zu(e, t) {
  return Object.is(el(e), el(t));
}
var fn, xi, ki, Si;
function Nu() {
  if (fn === void 0) {
    fn = window, xi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ki = wa(t, "firstChild").get, Si = wa(t, "nextSibling").get, Zo(e) && (e[no] = void 0, e[ri] = null, e[ro] = void 0, e.__e = void 0), Zo(r) && (r[ao] = void 0);
  }
}
function xr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
  return (
    /** @type {TemplateNode | null} */
    ki.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ja(e) {
  return (
    /** @type {TemplateNode | null} */
    Si.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ _r(e);
}
function et(e, t = !1) {
  {
    var r = /* @__PURE__ */ _r(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ja(r) : r;
  }
}
function b(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ja(a);
  return a;
}
function Iu(e) {
  e.textContent = "";
}
function Ei() {
  return !1;
}
function ju(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Fu(e) {
  vt === null && (_t === null && Yc(), Hc()), Er && qc();
}
function Du(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Mr(e, t) {
  var r = vt;
  r !== null && (r.f & wn) !== 0 && (e |= wn);
  var a = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: e | nn | Bn,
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
  ft?.register_created_effect(a);
  var s = a;
  if ((e & ka) !== 0)
    ba !== null ? ba.push(a) : Fr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ma(a);
    } catch (l) {
      throw Tn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ra) === 0 && (s = s.first, (e & Dn) !== 0 && (e & jr) !== 0 && s !== null && (s.f |= jr));
  }
  if (s !== null && (s.parent = r, r !== null && Du(s, r), _t !== null && (_t.f & dn) !== 0 && (e & Sr) === 0)) {
    var o = (
      /** @type {Derived} */
      _t
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Lo() {
  return _t !== null && !Jn;
}
function Qa(e) {
  const t = Mr(Ts, null);
  return Wt(t, tn), t.teardown = e, t;
}
function At(e) {
  Fu();
  var t = (
    /** @type {Effect} */
    vt.f
  ), r = !_t && (t & qn) !== 0 && pn !== null && !pn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      pn
    );
    (a.e ??= []).push(e);
  } else
    return Mi(e);
}
function Mi(e) {
  return Mr(ka | zc, e);
}
function Bu(e) {
  Fr.ensure();
  const t = Mr(Sr | Ra, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ra(t, () => {
      Tn(t), a(void 0);
    }) : (Tn(t), a(void 0));
  });
}
function Pa(e) {
  return Mr(ka, e);
}
function qu(e) {
  return Mr(ya | Ra, e);
}
function As(e, t = 0) {
  return Mr(Ts | t, e);
}
function q(e, t = [], r = [], a = []) {
  ku(a, t, r, (s) => {
    Mr(Ts, () => {
      e(...s.map(n));
    });
  });
}
function $a(e, t = 0) {
  var r = Mr(Dn | t, e);
  return r;
}
function jn(e) {
  return Mr(qn | Ra, e);
}
function Ti(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Er, a = _t;
    tl(!0), Hn(null);
    try {
      t.call(null);
    } finally {
      tl(r), Hn(a);
    }
  }
}
function Oo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && pr(() => {
      s.abort(Za);
    });
    var a = r.next;
    (r.f & Sr) !== 0 ? r.parent = null : Tn(r, t), r = a;
  }
}
function Hu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & qn) === 0 && Tn(t), t = r;
  }
}
function Tn(e, t = !0) {
  var r = !1;
  (t || (e.f & Oc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Yu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= to, Oo(e, t && !r), Ga(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ti(e), e.f ^= to, e.f |= Cn;
  var s = e.parent;
  s !== null && s.first !== null && Ai(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Yu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ja(e);
    e.remove(), e = r;
  }
}
function Ai(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ra(e, t, r = !0) {
  var a = [];
  Ri(e, a, !0);
  var s = () => {
    r && Tn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Ri(e, t, r) {
  if ((e.f & wn) === 0) {
    e.f ^= wn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Sr) === 0) {
        var l = (s.f & jr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & qn) !== 0 && (e.f & Dn) !== 0;
        Ri(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function ms(e) {
  Pi(e, !0);
}
function Pi(e, t) {
  if ((e.f & wn) !== 0) {
    e.f ^= wn, (e.f & tn) === 0 && (Wt(e, nn), Fr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & jr) !== 0 || (r.f & qn) !== 0;
      Pi(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function zo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ja(r);
      t.append(r), r = s;
    }
}
let cs = !1, Er = !1;
function tl(e) {
  Er = e;
}
let _t = null, Jn = !1;
function Hn(e) {
  _t = e;
}
let vt = null;
function vr(e) {
  vt = e;
}
let hr = null;
function Ci(e) {
  _t !== null && (hr ??= /* @__PURE__ */ new Set()).add(e);
}
let En = null, Pn = 0, Nn = null;
function Ku(e) {
  Nn = e;
}
let Li = 1, Qr = 0, aa = Qr;
function nl(e) {
  aa = e;
}
function Oi() {
  return ++Li;
}
function es(e) {
  var t = e.f;
  if ((t & nn) !== 0)
    return !0;
  if (t & dn && (e.f &= ~sa), (t & er) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (es(
        /** @type {Derived} */
        o
      ) && pi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Bn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Zn === null && Wt(e, tn);
  }
  return !1;
}
function zi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hr !== null && hr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & dn) !== 0 ? zi(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Wt(o, nn) : (o.f & tn) !== 0 && Wt(o, er), Co(
        /** @type {Effect} */
        o
      ));
    }
}
function Ni(e) {
  var t = En, r = Pn, a = Nn, s = _t, o = hr, l = pn, c = Jn, i = aa, u = e.f;
  En = /** @type {null | Value[]} */
  null, Pn = 0, Nn = null, _t = (u & (qn | Sr)) === 0 ? e : null, hr = null, Sa(e.ctx), Jn = !1, aa = ++Qr, e.ac !== null && (pr(() => {
    e.ac.abort(Za);
  }), e.ac = null);
  try {
    e.f |= vs;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= ia;
    var f = e.deps, g = ft?.is_fork;
    if (En !== null) {
      var m;
      if (g || Ga(e, Pn), f !== null && Pn > 0)
        for (f.length = Pn + En.length, m = 0; m < En.length; m++)
          f[Pn + m] = En[m];
      else
        e.deps = f = En;
      if (Lo() && (e.f & Bn) !== 0)
        for (m = Pn; m < f.length; m++)
          (f[m].reactions ??= []).push(e);
    } else !g && f !== null && Pn < f.length && (Ga(e, Pn), f.length = Pn);
    if (ii() && Nn !== null && !Jn && f !== null && (e.f & (dn | er | nn)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      Nn.length; m++)
        zi(
          Nn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qr++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = Qr;
      if (t !== null)
        for (const _ of t)
          _.rv = Qr;
      Nn !== null && (a === null ? a = Nn : a.push(.../** @type {Source[]} */
      Nn));
    }
    return (e.f & Nr) !== 0 && (e.f ^= Nr), v;
  } catch (_) {
    return ui(_);
  } finally {
    e.f ^= vs, En = t, Pn = r, Nn = a, _t = s, hr = o, Sa(l), Jn = c, aa = i;
  }
}
function Uu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Ec.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & dn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !fs.call(En, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Bn) !== 0 && (o.f ^= Bn, o.f &= ~sa), o.v !== $t && To(o), o.ac !== null && pr(() => {
      o.ac.abort(Za), o.ac = null, Wt(o, nn);
    }), Tu(o), Ga(o, 0);
  }
}
function Ga(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Uu(e, r[a]);
}
function Ma(e) {
  var t = e.f;
  if ((t & Cn) === 0) {
    Wt(e, tn);
    var r = vt, a = cs;
    vt = e, cs = (t & (qn | Sr)) === 0;
    try {
      (t & (Dn | ni)) !== 0 ? Hu(e) : Oo(e), Ti(e);
      var s = Ni(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Li;
      var o;
    } finally {
      cs = a, vt = r;
    }
  }
}
async function Dr() {
  await Promise.resolve(), Ru();
}
function n(e) {
  var t = e.f, r = (t & dn) !== 0;
  if (_t !== null && !Jn) {
    var a = vt !== null && (vt.f & Cn) !== 0;
    if (!a && (hr === null || !hr.has(e))) {
      var s = _t.deps;
      if ((_t.f & vs) !== 0)
        e.rv < Qr && (e.rv = Qr, En === null && s !== null && s[Pn] === e ? Pn++ : En === null ? En = [e] : En.push(e));
      else {
        _t.deps ??= [], fs.call(_t.deps, e) || _t.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [_t] : fs.call(o, _t) || o.push(_t);
      }
    }
  }
  if (Er && na.has(e))
    return na.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Er) {
      var c = l.v;
      return ((l.f & tn) === 0 && l.reactions !== null || ji(l)) && (c = Ro(l)), na.set(l, c), c;
    }
    var i = (l.f & Bn) === 0 && !Jn && _t !== null && (cs || (_t.f & Bn) !== 0), u = (l.f & ia) === 0;
    es(l) && (i && (l.f |= Bn), pi(l)), i && !u && (gi(l), Ii(l));
  }
  if (Zn?.has(e))
    return Zn.get(e);
  if ((e.f & Nr) !== 0)
    throw e.v;
  return e.v;
}
function Ii(e) {
  if (e.f |= Bn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & dn) !== 0 && (t.f & Bn) === 0 && (gi(
        /** @type {Derived} */
        t
      ), Ii(
        /** @type {Derived} */
        t
      ));
}
function ji(e) {
  if (e.v === $t) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (na.has(t) || (t.f & dn) !== 0 && ji(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function en(e) {
  var t = Jn;
  try {
    return Jn = !0, e();
  } finally {
    Jn = t;
  }
}
const Wu = ["touchstart", "touchmove"];
function Gu(e) {
  return Wu.includes(e);
}
const Ba = Symbol("events"), Fi = /* @__PURE__ */ new Set(), lo = /* @__PURE__ */ new Set();
function Xu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || io.call(t, o), !o.cancelBubble)
      return pr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Vn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function zt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Xu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Qa(() => {
    t.removeEventListener(e, l, o);
  });
}
function J(e, t, r) {
  (t[Ba] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++)
    Fi.add(e[t]);
  for (var r of lo)
    r(e);
}
let rl = null;
function io(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  rl = e;
  var l = 0, c = rl === e && e[Ba];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Ba] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Mc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = _t, v = vt;
    Hn(null), vr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var m = o[Ba]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (_) {
          f ? g.push(_) : f = _;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let _ of g)
          queueMicrotask(() => {
            throw _;
          });
        throw f;
      }
    } finally {
      e[Ba] = t, delete e.currentTarget, Hn(d), vr(v);
    }
  }
}
const Vu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Zu(e) {
  return (
    /** @type {string} */
    Vu?.createHTML(e) ?? e
  );
}
function Di(e) {
  var t = ju("template");
  return t.innerHTML = Zu(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ta(e, t) {
  var r = (
    /** @type {Effect} */
    vt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function O(e, t) {
  var r = (t & si) !== 0, a = (t & lu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Di(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ _r(s)));
    var l = (
      /** @type {TemplateNode} */
      a || xi ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _r(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ta(c, i);
    } else
      Ta(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Ju(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & si) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Di(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ _r(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ _r(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ _r(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ _r(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _r(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ta(d, v);
    } else
      Ta(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function On(e, t) {
  return /* @__PURE__ */ Ju(e, t, "svg");
}
function on(e = "") {
  {
    var t = xr(e + "");
    return Ta(t, t), t;
  }
}
function Qn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = xr();
  return e.append(t, r), Ta(t, r), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let co = !0;
function I(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[ao] ??= e.nodeValue) && (e[ao] = r, e.nodeValue = `${r}`);
}
function Qu(e, t) {
  return $u(e, t);
}
const ns = /* @__PURE__ */ new Map();
function $u(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Nu();
  var i = void 0, u = Bu(() => {
    var d = r ?? t.appendChild(xr());
    yu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        St({});
        var m = (
          /** @type {ComponentContext} */
          pn
        );
        o && (m.c = o), s && (a.$$events = s), co = l, i = e(g, a) || {}, co = !0, Et();
      },
      c
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var m = 0; m < g.length; m++) {
        var _ = g[m];
        if (!v.has(_)) {
          v.add(_);
          var p = Gu(_);
          for (const R of [t, document]) {
            var x = ns.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), ns.set(R, x));
            var k = x.get(_);
            k === void 0 ? (R.addEventListener(_, io, { passive: p }), x.set(_, 1)) : x.set(_, k + 1);
          }
        }
      }
    };
    return f(Ms(Fi)), lo.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ns.get(p)
          ), _ = (
            /** @type {number} */
            m.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, io), m.delete(g), m.size === 0 && ns.delete(p)) : m.set(g, _);
        }
      lo.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return ed.set(i, u), i;
}
let ed = /* @__PURE__ */ new WeakMap();
class No {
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
        ms(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ms(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (Tn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            zo(l, u), u.append(xr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Tn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ra(l, c, !1)) : c();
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
      r.includes(a) || (Tn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ft
    ), s = Ei();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = xr();
        o.append(l), this.#t.set(t, {
          effect: jn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          jn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, i] of this.#r)
        c === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function $(e, t, r = !1) {
  var a = new No(e), s = r ? jr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  $a(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const td = Symbol("NaN");
function uo(e, t, r) {
  var a = new No(e);
  $a(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    td), a.ensure(s, r);
  });
}
function Xn(e, t) {
  return t;
}
function nd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let v = t[c];
    ra(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            fo(e, Ms(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var i = a.length === 0 && r !== null;
    if (i) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Iu(d), d.append(u), e.items.clear();
    }
    fo(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function fo(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const c of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(c).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= fr;
      const l = document.createDocumentFragment();
      zo(o, l);
    } else
      Tn(t[s], r);
  }
}
var al;
function pt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & ai) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(xr());
  }
  var d = null, v = /* @__PURE__ */ Ao(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Mo(R) ? R : R == null ? [] : Ms(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), m = !0;
  function _(R) {
    (k.effect.f & Cn) === 0 && (k.pending.delete(R), k.fallback = d, rd(k, f, l, t, a), d !== null && (f.length === 0 ? (d.f & fr) === 0 ? ms(d) : (d.f ^= fr, qa(d, null, l)) : ra(d, () => {
      d = null;
    })));
  }
  function p(R) {
    k.pending.delete(R);
  }
  var x = $a(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, T = /* @__PURE__ */ new Set(), E = (
      /** @type {Batch} */
      ft
    ), L = Ei(), P = 0; P < R; P += 1) {
      var H = f[P], j = a(H, P), C = m ? null : c.get(j);
      C ? (C.v && Ea(C.v, H), C.i && Ea(C.i, P), L && E.unskip_effect(C.e)) : (C = ad(
        c,
        m ? l : al ??= xr(),
        H,
        j,
        P,
        s,
        t,
        r
      ), m || (C.e.f |= fr), c.set(j, C)), T.add(j);
    }
    if (R === 0 && o && !d && (m ? d = jn(() => o(l)) : (d = jn(() => o(al ??= xr())), d.f |= fr)), R > T.size && Bc(), !m)
      if (g.set(E, T), L) {
        for (const [B, W] of c)
          T.has(B) || E.skip_effect(W.e);
        E.oncommit(_), E.ondiscard(p);
      } else
        _(E);
    n(v);
  }), k = { effect: x, items: c, pending: g, outrogroups: null, fallback: d };
  m = !1;
}
function ja(e) {
  for (; e !== null && (e.f & qn) === 0; )
    e = e.next;
  return e;
}
function rd(e, t, r, a, s) {
  var o = (a & Qc) !== 0, l = t.length, c = e.items, i = ja(e.effect.first), u, d = null, v, f = [], g = [], m, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      m = t[x], _ = s(m, x), p = /** @type {EachItem} */
      c.get(_).e, (p.f & fr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (m = t[x], _ = s(m, x), p = /** @type {EachItem} */
    c.get(_).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & wn) !== 0 && (ms(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & fr) !== 0)
      if (p.f ^= fr, p === i)
        qa(p, null, r);
      else {
        var k = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Or(e, d, p), Or(e, p, k), qa(p, k, r), d = p, f = [], g = [], i = ja(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var R = g[0], T;
          d = R.prev;
          var E = f[0], L = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            qa(f[T], R, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Or(e, E.prev, L.next), Or(e, d, E), Or(e, L, R), i = R, d = L, x -= 1, f = [], g = [];
        } else
          u.delete(p), qa(p, i, r), Or(e, p.prev, p.next), Or(e, p, d === null ? e.effect.first : d.next), Or(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), g.push(i), i = ja(i.next);
      if (i === null)
        continue;
    }
    (p.f & fr) === 0 && f.push(p), d = p, i = ja(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (fo(e, Ms(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (p of u)
        (p.f & wn) === 0 && P.push(p);
    for (; i !== null; )
      (i.f & wn) === 0 && i !== e.fallback && P.push(i), i = ja(i.next);
    var H = P.length;
    if (H > 0) {
      var j = (a & ai) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < H; x += 1)
          P[x].nodes?.a?.measure();
        for (x = 0; x < H; x += 1)
          P[x].nodes?.a?.fix();
      }
      nd(e, P, j);
    }
  }
  o && Vn(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function ad(e, t, r, a, s, o, l, c) {
  var i = (l & Zc) !== 0 ? (l & $c) === 0 ? /* @__PURE__ */ Cu(r, !1, !1) : oa(r) : null, u = (l & Jc) !== 0 ? oa(s) : null;
  return {
    v: i,
    i: u,
    e: jn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function qa(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & fr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ja(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Or(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Rs(e, t, ...r) {
  var a = new No(e);
  $a(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, jr);
}
const sd = () => performance.now(), wr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => sd(),
  tasks: /* @__PURE__ */ new Set()
};
function Bi() {
  const e = wr.now();
  wr.tasks.forEach((t) => {
    t.c(e) || (wr.tasks.delete(t), t.f());
  }), wr.tasks.size !== 0 && wr.tick(Bi);
}
function od(e) {
  let t;
  return wr.tasks.size === 0 && wr.tick(Bi), {
    promise: new Promise((r) => {
      wr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      wr.tasks.delete(t);
    }
  };
}
function rs(e, t) {
  pr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function ld(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function sl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = ld(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const id = (e) => e;
function cd(e, t, r) {
  var a = (
    /** @type {Effect} */
    vt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, c, i = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (c?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        c = bs(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            c?.abort(), c = void 0;
          }
        );
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var f = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          i = {
            position: f.position,
            width: f.width,
            height: f.height,
            transform: f.transform
          }, f.position = "absolute", f.width = d, f.height = v;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var m = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            f.transform = f.transform ? `${f.transform} ${m}` : m;
          }
        }
      }
    },
    unfix() {
      if (i) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = i.position, u.width = i.width, u.height = i.height, u.transform = i.transform;
      }
    }
  }, s.a.element = e;
}
function Br(e, t, r, a) {
  var s = (e & au) !== 0, o = (e & su) !== 0, l = s && o, c = (e & ou) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function m() {
    return pr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var _ = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = bs(
        t,
        m(),
        g,
        1,
        () => {
          rs(t, "introstart");
        },
        () => {
          rs(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = bs(
        t,
        m(),
        f,
        0,
        () => {
          rs(t, "outrostart");
        },
        () => {
          rs(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    vt
  );
  if ((p.nodes.t ??= []).push(_), s && co) {
    var x = c;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        p.parent
      ); k && (k.f & jr) !== 0; )
        for (; (k = k.parent) && (k.f & Dn) === 0; )
          ;
      x = !k || (k.f & ia) !== 0;
    }
    x && Pa(() => {
      en(() => _.in());
    });
  }
}
function bs(e, t, r, a, s, o) {
  var l = a === 1;
  if (Pc(t)) {
    var c, i = !1;
    return Vn(() => {
      if (!i) {
        var x = t({ direction: l ? "in" : "out" });
        c = bs(e, x, r, a, s, o);
      }
    }), {
      abort: () => {
        i = !0, c?.abort();
      },
      deactivate: () => c.deactivate(),
      reset: () => c.reset(),
      t: () => c.t()
    };
  }
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Ht,
      deactivate: Ht,
      reset: Ht,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = id } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var m = sl(d(0, 1));
    g.push(m, m);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), T = [];
    if (R > 0) {
      var E = !1;
      if (d)
        for (var L = Math.ceil(R / 16.666666666666668), P = 0; P <= L; P += 1) {
          var H = x + k * f(P / L), j = sl(d(H, 1 - H));
          T.push(j), E ||= j.overflow === "hidden";
        }
      E && (e.style.overflow = "hidden"), _ = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + k * f(C / R);
      }, v && od(() => {
        if (p.playState !== "running") return !1;
        var C = _();
        return v(C, 1 - C), !0;
      });
    }
    p = e.animate(T, { duration: R, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Ht);
    },
    deactivate: () => {
      o = Ht;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function ln(e, t, r) {
  Pa(() => {
    var a = en(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function qi(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = qi(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function ud() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = qi(e)) && (a && (a += " "), a += t);
  return a;
}
function Io(e) {
  return typeof e == "object" ? ud(e) : e ?? "";
}
const ol = [...` 	
\r\f \v\uFEFF`];
function dd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || ol.includes(a[l - 1])) && (c === a.length || ol.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function ll(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function fd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ll(a)), s && (r += ll(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[no]
  );
  if (l !== r || l === void 0) {
    var c = dd(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[no] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Is(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Rt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[ro]
  );
  if (s !== t) {
    var o = fd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[ro] = t;
  } else a && (Array.isArray(a) ? (Is(e, r?.[0], a[0]), Is(e, r?.[1], a[1], "important")) : Is(e, r, a));
  return a;
}
function Ha(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Mo(t))
      return uu();
    for (var a of e.options)
      a.selected = t.includes(il(a));
    return;
  }
  for (a of e.options) {
    var s = il(a);
    if (zu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function as(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ha(e, e.__value);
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
  }), Qa(() => {
    t.disconnect();
  });
}
function il(e) {
  return "__value" in e ? e.__value : e.value;
}
const hd = Symbol("is custom element"), vd = Symbol("is html"), pd = jc ? "progress" : "PROGRESS";
function Vr(e, t) {
  var r = jo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== pd) || (e.value = t ?? "");
}
function gd(e, t) {
  var r = jo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function he(e, t, r, a) {
  var s = jo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Ic] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && md(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function jo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ri] ??= {
      [hd]: e.nodeName.includes("-"),
      [vd]: e.namespaceURI === iu
    }
  );
}
var cl = /* @__PURE__ */ new Map();
function md(e) {
  var t = e.getAttribute("is") || e.nodeName, r = cl.get(t);
  if (r) return r;
  cl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Tc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ei(s);
  }
  return r;
}
function Hi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  bu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = js(e) ? Fs(o) : o, r(o), ft !== null && a.add(ft), await Dr(), o !== (o = t())) {
      var l = e.selectionStart, c = e.selectionEnd, i = e.value.length;
      if (e.value = o ?? "", c !== null) {
        var u = e.value.length;
        l === c && c === i && u > i ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(c, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  en(t) == null && e.value && (r(js(e) ? Fs(e.value) : e.value), ft !== null && a.add(ft)), As(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ft
      );
      if (a.has(o))
        return;
    }
    js(e) && s === Fs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function js(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Fs(e) {
  return e === "" ? null : +e;
}
class Fo {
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
          Fo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var bd = /* @__PURE__ */ new Fo({
  box: "border-box"
});
function qr(e, t, r) {
  var a = bd.observe(e, () => r(e[t]));
  Pa(() => (en(() => r(e[t])), a));
}
function Ds(e, t) {
  return e === t || e?.[ta] === t;
}
function yn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    vt
  );
  return Pa(() => {
    var l, c;
    return As(() => {
      l = c, c = [], en(() => {
        Ds(r(...c), e) || (t(e, ...c), l && Ds(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & to; )
        i = i.parent;
      const u = () => {
        c && Ds(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function _d(e, t, r = t) {
  var a = e === "x", s = () => pr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  As(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Pa(s), Qa(() => {
    removeEventListener("scroll", s);
  });
}
function Yi(e, t) {
  mu(window, ["resize"], () => pr(() => t(window[e])));
}
function ue(e, t, r, a) {
  var s = !0, o = (r & nu) !== 0, l = (r & ru) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Wa(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? en(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let v;
  if (o) {
    var f = ta in e || Nc in e;
    v = wa(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, m = !1;
  o ? [g, m] = pu(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (Uc(), v(g)));
  var _;
  if (_ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (i = !0, T);
  }, (r & tu) === 0)
    return _;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, E) {
        return arguments.length > 0 ? ((!E || p || m) && v(E ? _() : T), T) : _();
      })
    );
  }
  var x = !1, k = ((r & eu) !== 0 ? Wa : Ao)(() => (x = !1, _()));
  o && n(k);
  var R = (
    /** @type {Effect} */
    vt
  );
  return (
    /** @type {() => V} */
    (function(T, E) {
      if (arguments.length > 0) {
        const L = E ? n(k) : o ? Mt(T) : T;
        return w(k, L), x = !0, c !== void 0 && (c = L), T;
      }
      return Er && x || (R.f & Cn) !== 0 ? k.v : n(k);
    })
  );
}
function An(e) {
  pn === null && Fc(), At(() => {
    const t = en(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const wd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(wd);
function yd(e) {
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
async function dr(e, t = {}) {
  const r = await fetch(e + yd(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Wr(e, t) {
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
function ul(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const qt = {
  // --- reads
  photos: (e) => dr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => dr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => dr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => dr("/api/triage/counts", { ...ul(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => dr("/api/triage/files"),
  screen: (e, t = {}) => dr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => dr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => dr("/api/triage/page", { ...ul(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => dr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Wr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Wr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Wr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Wr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Wr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Wr("/api/reveal", { id: e }),
  revealOrigin: (e) => Wr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => dr("/api/triage/rebuild")
};
function xd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function kd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const dl = ["B", "KB", "MB", "GB", "TB"];
function Ln(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < dl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${dl[r]}`;
}
function ht(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Sd, Ed] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Ir(e, t = "long") {
  return (t === "long" ? Sd : Ed).format(Ps(e));
}
const Md = new Intl.DateTimeFormat(void 0, { month: "long" }), Do = new Intl.DateTimeFormat(void 0, { month: "short" }), Td = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Ki = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Ps(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Ad(e) {
  return e ? { name: Do.format(Ps(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Rd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Ps(e);
  return {
    month: Do.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Ki.format(r)
  };
}
function Pd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Ps(e), s = e.slice(0, 4), o = Td.format(a), l = Ki.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Md : Do).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Ui = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Wi = "photos.days";
function Cd() {
  const e = localStorage.getItem(Wi);
  return Ui.some(({ value: t }) => t === e) ? e : "above";
}
function Ld(e) {
  return localStorage.setItem(Wi, e), e;
}
async function mr(e, t) {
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
const fl = 2e3, In = {
  status: () => mr(""),
  drives: () => mr("/drives"),
  shots: () => mr("/shots"),
  pick: () => mr("/pick", {}),
  scan: (e) => mr("/scan", e === void 0 ? {} : { source: e }),
  add: () => mr("/add", {}),
  stop: () => mr("/stop", {}),
  drop: () => mr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += fl)
      await mr("/choose", { [e]: t.slice(r, r + fl) });
  }
}, ho = (e) => `/api/import/t/${e.s}.webp`, Od = (e) => `/api/import/p/${e.s}.webp`, zd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, _s = (e) => zd[e.hint], Gi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", vo = (e) => e ? Ir(e) : "No reliable date";
function Nd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Cs(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const po = (e, t, r = t + "s") => `${ht(e)} ${e === 1 ? t : r}`, go = (e, t) => [e && po(e, "photo"), t && po(t, "video")].filter(Boolean).join(" and "), mo = "http://www.w3.org/2000/svg", Zr = {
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
  ...Zr,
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
}, Id = [
  { dark: "tint", light: "tintLight", base: Zr },
  { dark: "sheet", light: "sheetLight", base: yr },
  { dark: "control", light: "controlLight", base: yr },
  { dark: "ink", light: "inkLight", base: yr },
  { dark: "tally", light: "tallyLight", base: yr },
  { dark: "tallyInk", light: "tallyInkLight", base: yr }
], bo = /* @__PURE__ */ new Set();
let Fn = { ...yr };
function jd() {
  return Fn;
}
function Bs(e) {
  Fn = Bd(e), Bo();
  for (const t of bo) t(Fn);
  return Fn;
}
function Fd(e) {
  return bo.add(e), () => bo.delete(e);
}
function Ya(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Dd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: cn(Ya(e.r, t.r), 0, 255),
    g: cn(Ya(e.g, t.g), 0, 255),
    b: cn(Ya(e.b, t.b), 0, 255),
    a: cn(Ya(e.a, t.a), 0, 1)
  };
}
function Bd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(yr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Dd(t[a], s) : r[a] = Ya(t[a], s);
  return r;
}
function zn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function hl(e, t) {
  const r = 0.4 + cn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - cn(t, 0, 100) / 100) };
}
function vl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? cn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return cn(o ** (0.1 + cn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const qd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Hd(e, t, r) {
  const a = cn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const m = g / u * (Math.PI / 2);
    d.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const v = [], f = (g, m, _, p) => {
    let x = Math.atan2(g, -m);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(p, _);
    k < 0 && (k += Math.PI * 2);
    const R = Ut(vl(k, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Ut(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, m, _] of qd)
    for (let p = 0; p <= u; p++) {
      const [x, k] = d[_ ? u - p : p];
      f(g * (c + x), m * (i + k), g * x ** (a - 1), -m * k ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ut(vl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Bo() {
  const e = Fn, t = document.documentElement.style, r = hl(e.refFresnelRange, e.refFresnelHardness), a = hl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", zn(e.tint)), t.setProperty("--glass-tint-light", zn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", zn(e.sheet)), t.setProperty("--glass-tint-sheet-light", zn(e.sheetLight)), t.setProperty("--glass-ctl-dark", zn(e.control)), t.setProperty("--glass-ctl-light", zn(e.controlLight)), t.setProperty("--glass-text-dark", zn(e.ink)), t.setProperty("--glass-text-light", zn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", zn(e.tally)), t.setProperty("--glass-tint-tally-light", zn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", zn(e.tallyInk)), t.setProperty("--glass-text-tally-light", zn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ut(e.shadowX)}px ${Ut(-e.shadowY)}px ${Ut(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ut(cn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ut(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ut(Math.log2(cn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ut(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ut(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ut(cn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ut(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ut(a.blur)}px`);
}
function cn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Yd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const Kd = 0.75;
function Ud(e, t, r) {
  const a = e / 2, s = t / 2, o = cn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (f, g) => Yd(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, m = Math.asin(cn(g * g, 0, 1)), _ = Math.asin(cn(Math.sin(m) / i, 0, 1));
    v[f] = Math.tan(m - _) * c;
  }
  return (f, g) => {
    const m = Math.max(-u(f, g), Kd);
    if (m >= c) return null;
    const _ = v[Math.round(m / c * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), k = u(f, g + p) - u(f, g - p), R = Math.hypot(x, k);
    if (R === 0) return null;
    const T = -_ / R;
    return { dx: x * T, dy: k * T };
  };
}
function Wd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let _ = 0; _ < o; _++)
    for (let p = 0; p < s; p++) {
      const x = a((p + 0.5) / r, (_ + 0.5) / r);
      if (!x) continue;
      const k = _ * s + p;
      v[k] = x.dx, f[k] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > g && (g = R);
    }
  const m = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + cn(Math.round(v[_] * m), -127, 127), u[p + 1] = 128 + cn(Math.round(f[_] * m), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const qs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Hs(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Gd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let pa = null, Xd = 0;
function Vd() {
  if (pa) return pa;
  const e = document.createElementNS(mo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), pa = document.createElementNS(mo, "defs"), e.appendChild(pa), document.body.appendChild(e), pa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Gd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, pa;
}
function un(e) {
  const t = `glass-refract-${++Xd}`, r = document.createElementNS(mo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Vd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Fn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Fn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e), E = T.borderTopLeftRadius, L = Number.parseFloat(T.getPropertyValue("--glass-roundness"));
    return {
      ...Fn,
      shapeRadius: E.endsWith("px") ? Number.parseFloat(E) : Fn.shapeRadius,
      shapeRoundness: L ? 2 ** L : Fn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Hd(a, s, f()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const T = f(), E = Wd(a, s, o, Ud(a, s, T)), L = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Hs(E.scale * (1 + L), qs[0], "r") + Hs(E.scale, qs[1], "g") + Hs(E.scale * (1 - L), qs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const P = getComputedStyle(e).backdropFilter.includes("url(");
    P || (d = "", v()), e.classList.toggle("bends", P), u = i.map((H) => Fn[H]).join(" ");
  }
  function _() {
    c || (c = requestAnimationFrame(() => {
      c = 0, m();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const E = T.borderBoxSize?.[0], L = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function k() {
    x?.removeEventListener("change", k), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", k), _();
  }
  k();
  const R = Fd(() => {
    g(), i.map((T) => Fn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), p.disconnect(), x.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Zd = /* @__PURE__ */ O('<h2 class="svelte-6fjrsh"> </h2>'), Jd = /* @__PURE__ */ O("<section><!> <!></section>");
function qo(e, t) {
  let r = ue(t, "title", 3, ""), a = ue(t, "middle", 3, !1);
  var s = Jd();
  let o;
  var l = h(s);
  {
    var c = (u) => {
      var d = Zd(), v = h(d);
      q(() => I(v, r())), S(u, d);
    };
    $(l, (u) => {
      r() && u(c);
    });
  }
  var i = b(l, 2);
  Rs(i, () => t.children), ln(s, (u) => un?.(u)), q(() => o = je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), S(e, s);
}
var Qd = /* @__PURE__ */ O('<span class="where svelte-7wjaef"> </span>'), $d = /* @__PURE__ */ On('<path d="m15 25 6.5 6.5L34 18"></path>'), ef = /* @__PURE__ */ On('<path d="M24 14v13M24 33.5v.1"></path>'), tf = /* @__PURE__ */ O(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), nf = /* @__PURE__ */ O(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), rf = /* @__PURE__ */ O('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), af = /* @__PURE__ */ O('<li class="dim svelte-7wjaef"> </li>'), sf = /* @__PURE__ */ O('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), of = /* @__PURE__ */ O('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), lf = /* @__PURE__ */ O('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function cf(e, t) {
  St(t, !0);
  const r = (c) => {
    var i = Qd(), u = h(i);
    q(
      (d) => {
        he(i, "title", t.batch.source), I(u, d);
      },
      [() => Cs(t.batch.source)]
    ), S(c, i);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      go(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Ln(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && ht(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && ht(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && ht(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && ht(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && ht(n(s))
    ]
  ].filter((c) => c[1]));
  qo(e, {
    middle: !0,
    children: (c, i) => {
      var u = lf(), d = et(u);
      let v;
      var f = b(h(d));
      {
        var g = (H) => {
          var j = $d();
          S(H, j);
        }, m = (H) => {
          var j = ef();
          S(H, j);
        };
        $(f, (H) => {
          n(a).complete ? H(g) : H(m, -1);
        });
      }
      var _ = b(d, 2);
      {
        var p = (H) => {
          var j = tf(), C = b(et(j), 2), B = b(h(C));
          r(B), S(H, j);
        }, x = (H) => {
          var j = nf(), C = b(et(j), 2), B = h(C);
          r(B), S(H, j);
        }, k = (H) => {
          var j = sf(), C = b(et(j), 2), B = h(C), W = b(B);
          r(W);
          var Q = b(W), Z = b(C, 2), xe = h(Z);
          pt(xe, 17, () => n(a).problems, (se) => se.name + se.why, (se, we) => {
            var ge = rf(), ne = h(ge), ke = h(ne), G = b(ne, 2), ve = h(G);
            q(() => {
              I(ke, n(we).name), I(ve, n(we).why);
            }), S(se, ge);
          });
          var ce = b(xe, 2);
          {
            var me = (se) => {
              var we = af(), ge = h(we);
              q((ne) => I(ge, `and ${ne ?? ""} more`), [
                () => ht(n(a).problem_count - n(a).problems.length)
              ]), S(se, we);
            };
            $(ce, (se) => {
              n(a).problem_count > n(a).problems.length && se(me);
            });
          }
          q(
            (se) => {
              I(B, `${se ?? ""} in `), I(Q, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => po(n(a).problem_count, "file")]
          ), S(H, j);
        };
        $(_, (H) => {
          n(a).complete ? H(p) : n(a).checked ? H(k, -1) : H(x, 1);
        });
      }
      var R = b(_, 2);
      pt(R, 21, () => n(l), ([H, j]) => H, (H, j) => {
        var C = /* @__PURE__ */ F(() => ea(n(j), 2));
        let B = () => n(C)[0], W = () => n(C)[1];
        var Q = of(), Z = h(Q), xe = h(Z), ce = b(Z), me = h(ce);
        q(() => {
          I(xe, B()), I(me, W());
        }), S(H, Q);
      });
      var T = b(R, 2), E = h(T), L = b(E, 2), P = h(L);
      q(() => {
        v = je(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), I(P, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", E, function(...H) {
        t.onread?.apply(this, H);
      }), J("click", L, () => {
        t.onread(), location.assign("/");
      }), S(c, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Lt(["click"]);
const uf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Xi(e) {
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
  const o = Fa(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = uf[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Fa(d)[Fa(d).indexOf(t) + u];
    else if (d) {
      const v = Fa(d);
      c = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? Fa(f) : [];
      c = g.find((m) => m.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Fa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ws(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ys(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var df = /* @__PURE__ */ O('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), ff = /* @__PURE__ */ O('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Vi(e, t) {
  St(t, !0);
  let r = ue(t, "items", 19, () => []), a = ue(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  At(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), An(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function c(d) {
    a()(), d.run();
  }
  var i = ff();
  zt("pointerdown", fn, (d) => n(s) && !n(s).contains(d.target) && a()()), zt("scroll", fn, () => a()()), zt("blur", fn, () => a()()), zt("keydown", fn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  pt(i, 21, r, (d) => d.label, (d, v) => {
    var f = df(), g = h(f), m = h(g);
    q(() => I(m, n(v).label)), J("click", f, () => c(n(v))), S(d, f);
  }), yn(i, (d) => w(s, d), () => n(s)), ln(i, (d) => un?.(d)), q(() => u = Rt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), J("keydown", i, function(...d) {
    Xi?.apply(this, d);
  }), J("contextmenu", i, (d) => d.preventDefault()), Br(1, i, () => ws, () => ({ duration: 140 })), Br(2, i, () => ws, () => ({ duration: 90 })), S(e, i), Et();
}
Lt(["keydown", "contextmenu", "click"]);
var hf = /* @__PURE__ */ O('<button class="menu svelte-boz1c"> </button>'), vf = /* @__PURE__ */ O('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ys(e, t) {
  St(t, !0);
  let r = ue(t, "no", 3, "Keep reviewing"), a = ue(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  At(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = vf(), l = h(o), c = h(l), i = h(c), u = b(c, 2);
  Rs(u, () => t.children);
  var d = b(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = hf(), k = h(x);
      q(() => I(k, r())), J("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), S(p, x);
    };
    $(v, (p) => {
      r() && p(f);
    });
  }
  var g = b(v, 2);
  let m;
  var _ = h(g);
  ln(o, (p) => un?.(p)), yn(o, (p) => w(s, p), () => n(s)), q(() => {
    he(o, "aria-label", t.title), I(i, t.title), m = je(g, 1, "menu svelte-boz1c", null, m, { go: !a(), lasting: a() }), I(_, t.yes);
  }), zt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), J("click", o, (p) => p.target === n(s) && t.onno()), J("keydown", o, (p) => p.stopPropagation()), J("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), S(e, o), Et();
}
Lt(["click", "keydown"]);
const Gr = 236, pf = 300, _a = 6, us = 8, _o = 12, gf = 42, pl = 58, Zi = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Ji(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Gi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function mf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = gl(r, s, a, t)), s = [];
  }, l = Ji(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: c, top: a, height: pl, indices: u }), a += pl;
    for (const d of i) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xr([v], t) < Gr * 0.8) {
        o();
        const m = [[]];
        for (const p of d.items)
          Xr([{ unit: d, items: m.at(-1) }], t) <= Gr && m.push([]), m.at(-1).push(p);
        const _ = Xr([{ unit: d, items: m[0] }], t);
        m.forEach((p, x) => {
          const k = x === m.length - 1;
          a = gl(r, [{ unit: d, items: p, first: !x, last: k }], a, t, _);
        });
        continue;
      }
      const f = Xr(s, t), g = Xr([...s, v], t);
      s.length && g < Gr && Gr / g > f / Gr && o(), s.push(v), Xr(s, t) <= Gr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const xa = (e) => e.unit.items.length > 1;
function Qi(e, t) {
  return xa(e) || xa(t) ? _o : _a;
}
function Xr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= _a * (s.items.length - 1) + (xa(s) ? us * 2 : 0), o && (r -= Qi(e[o - 1], s));
    for (const l of s.items) a += Zi(l);
  }), a ? r / a : 1 / 0;
}
function gl(e, t, r, a, s = 0) {
  const o = Xr(t, a), l = s ? Math.min(o, s) : o <= pf ? o : Gr, c = Math.round(l), i = t.some(xa), { first: u, last: d } = t[0], v = i && u ? gf : 0, f = d ? us : _a;
  i && e.at(-1)?.panels?.length === 0 && (r += _o - _a);
  const g = [], m = [];
  let _ = 0;
  t.forEach((x, k) => {
    k && (_ += Qi(t[k - 1], x));
    const R = Math.round(_);
    if (xa(x) && (_ += us), x.items.forEach((T, E) => {
      E && (_ += _a);
      const L = Math.round(_);
      _ += Zi(T) * l, g.push({ index: T.index, twin: T.twin, x: L, y: v, w: Math.round(_) - L, h: c });
    }), xa(x)) {
      _ += us;
      const { g: T, size: E } = x.unit, L = s ? a : Math.round(_) - R;
      m.push({ g: T, size: E, x: R, w: L, h: v + c + f, label: u, last: d });
    }
  });
  const p = v + c + (i ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: m }), r + p + (i ? d ? _o : 0 : _a);
}
function bf(e, t, r) {
  const a = e.filter((i) => i.tiles).map((i) => i.tiles.filter((u) => u.index !== void 0)).filter((i) => i.length), s = a.findIndex((i) => i.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const i = a.flat(), u = i.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return i[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((i) => i.index === t), c = (i) => i.x + i.w / 2;
  return o.reduce(
    (i, u) => Math.abs(c(u) - c(l)) < Math.abs(c(i) - c(l)) ? u : i
  ).index;
}
function _f(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Ks(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const ds = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function $i(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const wf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function ml(e, t, r, a = $i(t)) {
  const s = t.filter((l) => ds[e].has(l, a, r)), o = Ji(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function yf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function ec(e) {
  try {
    const t = Uint8Array.from(atob(e), (W) => W.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? i ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : i ? 5 : 7);
    let m = i ? 6 : 5, _ = 0;
    const p = (W, Q, Z) => {
      const xe = [];
      for (let ce = 0; ce < Q; ce++)
        for (let me = ce ? 0 : 1; me * Q < W * (Q - ce); me++) {
          const se = t[m + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          xe.push((se / 7.5 - 1) * Z);
        }
      return xe;
    }, x = p(f, g, c), k = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), T = f / g, E = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), L = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), P = document.createElement("canvas");
    P.width = E, P.height = L;
    const H = P.getContext("2d", { willReadFrequently: !0 }), j = H.createImageData(E, L), C = [], B = [];
    for (let W = 0, Q = 0; W < L; W++)
      for (let Z = 0; Z < E; Z++, Q += 4) {
        let xe = s, ce = o, me = l;
        for (let ne = 0; ne < f; ne++) C[ne] = Math.cos(Math.PI / E * (Z + 0.5) * ne);
        for (let ne = 0; ne < g; ne++) B[ne] = Math.cos(Math.PI / L * (W + 0.5) * ne);
        for (let ne = 0, ke = 0; ne < g; ne++)
          for (let G = ne ? 0 : 1; G * g < f * (g - ne); G++, ke++)
            xe += x[ke] * C[G] * B[ne] * 2;
        for (let ne = 0, ke = 0; ne < 3; ne++)
          for (let G = ne ? 0 : 1; G < 3 - ne; G++, ke++) {
            const ve = C[G] * B[ne] * 2;
            ce += k[ke] * ve, me += R[ke] * ve;
          }
        const se = xe - 2 / 3 * ce, we = (3 * xe - se + me) / 2, ge = we - me;
        j.data[Q] = Math.max(0, Math.min(255, Math.round(255 * we))), j.data[Q + 1] = Math.max(0, Math.min(255, Math.round(255 * ge))), j.data[Q + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), j.data[Q + 3] = 255;
      }
    return H.putImageData(j, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var xf = /* @__PURE__ */ O("<span> </span>"), kf = /* @__PURE__ */ O('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Sf = /* @__PURE__ */ O('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Ef(e, t) {
  St(t, !0);
  const r = /* @__PURE__ */ F(() => [
    t.best && "Best",
    _s(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Sf();
  let s, o;
  var l = h(a), c = h(l), i = b(l, 2);
  pt(i, 20, () => n(r), (g) => g, (g, m) => {
    var _ = xf();
    let p;
    var x = h(_);
    q(
      (k) => {
        p = je(_, 1, "svelte-1q5l86f", null, p, k), I(x, m);
      },
      [
        () => ({ best: m === "Best", hint: m === _s(t.shot) })
      ]
    ), S(g, _);
  });
  var u = b(i, 2), d = h(u);
  {
    var v = (g) => {
      var m = on("Discard");
      S(g, m);
    }, f = (g) => {
      var m = kf(), _ = et(m), p = h(_);
      q(() => I(p, t.shot.old ? "Turned down before" : "Discarded")), S(g, m);
    };
    $(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  q(
    (g, m) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(a, "data-shot", t.shot.s), he(a, "data-at", t.box.index), o = Rt(a, "", o, g), he(l, "aria-label", t.shot.files[0]), he(c, "src", m), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${ec(t.shot.th)})` : null
      }),
      () => ho(t.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), S(e, a), Et();
}
Lt(["contextmenu", "click"]);
const tc = "photos.theme", nc = "dark";
function rc() {
  return document.documentElement.dataset.theme === "light" ? "light" : nc;
}
function Mf() {
  const e = localStorage.getItem(tc), t = e === "dark" || e === "light" ? e : nc;
  return document.documentElement.dataset.theme = t, t;
}
function ac(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(tc, e), e;
}
var Tf = /* @__PURE__ */ On('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Af = /* @__PURE__ */ On('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Rf = /* @__PURE__ */ O('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function wo(e, t) {
  St(t, !0);
  let r = /* @__PURE__ */ V(Mt(rc()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Rf(), o = h(s), l = h(o);
  {
    var c = (u) => {
      var d = Tf();
      S(u, d);
    }, i = (u) => {
      var d = Af();
      S(u, d);
    };
    $(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  q(() => {
    he(s, "title", n(a)), he(s, "aria-label", n(a));
  }), J("click", s, () => w(r, ac(n(r) === "dark" ? "light" : "dark"), !0)), S(e, s), Et();
}
Lt(["click"]);
var Pf = /* @__PURE__ */ O('<h1 class="svelte-1i8pk67">Add photos</h1>'), Cf = /* @__PURE__ */ O('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function sc(e, t) {
  St(t, !0);
  let r = ue(t, "children", 3, void 0), a = ue(t, "wide", 3, !1), s = ue(t, "height", 15, 0);
  var o = Cf();
  let l;
  var c = h(o), i = h(c), u = h(i), d = b(i, 2), v = h(d);
  {
    var f = (p) => {
      var x = Qn(), k = et(x);
      Rs(k, r), S(p, x);
    }, g = (p) => {
      var x = Pf();
      S(p, x);
    };
    $(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var m = b(d, 2), _ = h(m);
  wo(_, {}), ln(c, (p) => un?.(p)), Pa(() => qr(c, "clientHeight", s)), q(() => l = je(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), S(e, o), Et();
}
Lt(["click"]);
var Lf = /* @__PURE__ */ O('<span class="hint svelte-nogjv9"> </span>'), Of = /* @__PURE__ */ O('<img alt="" decoding="sync" draggable="false"/>'), zf = /* @__PURE__ */ O('<figcaption class="svelte-nogjv9">New</figcaption>'), Nf = /* @__PURE__ */ O('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), If = /* @__PURE__ */ O('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), jf = /* @__PURE__ */ O('<span class="best svelte-nogjv9">Best</span> ', 1), Ff = /* @__PURE__ */ O('<span class="which svelte-nogjv9"><!> alike</span>'), Df = /* @__PURE__ */ O('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Bf = /* @__PURE__ */ O('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function qf(e, t) {
  St(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((X) => X.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const X = t.members.findIndex((Xe) => Xe.g === n(a).g), Oe = t.members.filter((Xe) => Xe.g === n(a).g).length, qe = Oe > r ? t.index : X + Math.floor((Oe - 1) / 2), tt = Math.max(0, Math.min(qe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(tt, tt + r).map((Xe, ze) => ({ item: Xe, at: tt + ze }));
  }), l = /* @__PURE__ */ F(() => t.members.map((X, Oe) => ({ item: X, at: Oe })).filter(({ item: X, at: Oe }) => Math.abs(Oe - t.index) < 2 || X.g === n(a).g && Math.abs(Oe - t.index) < 12));
  let c = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(0);
  function u(X) {
    if (!X.w || !X.h) return { w: n(c), h: n(i) };
    const Oe = Math.min(n(c) / X.w, n(i) / X.h);
    return { w: Math.round(X.w * Oe), h: Math.round(X.h * Oe) };
  }
  let d = /* @__PURE__ */ V(null);
  At(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ V(null);
  At(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = Bf(), g = h(f), m = h(g), _ = h(m), p = b(m, 2), x = h(p), k = b(p, 2);
  {
    var R = (X) => {
      var Oe = Lf(), qe = h(Oe);
      q((tt) => I(qe, tt), [() => _s(n(a))]), S(X, Oe);
    }, T = /* @__PURE__ */ F(() => _s(n(a)));
    $(k, (X) => {
      n(T) && X(R);
    });
  }
  var E = b(k, 4), L = h(E), P = b(E, 2);
  ln(P, (X) => un?.(X));
  var H = b(g, 2), j = h(H);
  ln(j, (X) => un?.(X));
  var C = b(j, 2);
  let B;
  var W = h(C);
  pt(W, 21, () => n(l), ({ item: X, at: Oe }) => X.s, (X, Oe) => {
    let qe = () => n(Oe).item, tt = () => n(Oe).at;
    const Xe = /* @__PURE__ */ F(() => u(qe()));
    var ze = Of();
    let He, pe;
    q(
      (Ne, Pe) => {
        he(ze, "src", Ne), He = je(ze, 1, "svelte-nogjv9", null, He, { now: tt() === t.index }), pe = Rt(ze, "", pe, Pe);
      },
      [
        () => Od(qe()),
        () => ({
          width: `${n(Xe).w ?? ""}px`,
          height: `${n(Xe).h ?? ""}px`,
          "background-image": `url(${ho(qe()) ?? ""})`
        })
      ]
    ), S(X, ze);
  });
  var Q = b(W, 2);
  {
    var Z = (X) => {
      var Oe = zf();
      S(X, Oe);
    };
    $(Q, (X) => {
      n(s) && X(Z);
    });
  }
  var xe = b(C, 2);
  {
    var ce = (X) => {
      const Oe = /* @__PURE__ */ F(() => u(n(s)));
      var qe = Nf(), tt = h(qe), Xe = h(tt);
      let ze;
      var He = b(tt, 2), pe = h(He);
      q(
        (Ne) => {
          he(Xe, "src", `/d/${n(s).s ?? ""}.webp`), ze = Rt(Xe, "", ze, {
            width: `${n(Oe).w ?? ""}px`,
            height: `${n(Oe).h ?? ""}px`
          }), I(pe, `Already in your library${Ne ?? ""}`);
        },
        [
          () => n(s).t ? `, ${vo(n(s).t.slice(0, 10))}` : ""
        ]
      ), S(X, qe);
    };
    $(xe, (X) => {
      n(s) && X(ce);
    });
  }
  var me = b(xe, 2);
  ln(me, (X) => un?.(X));
  var se = b(H, 2), we = h(se);
  pt(we, 21, () => n(o), ({ item: X, at: Oe }) => X.s, (X, Oe) => {
    let qe = () => n(Oe).item, tt = () => n(Oe).at;
    var Xe = If();
    let ze;
    var He = h(Xe);
    q(
      (pe) => {
        ze = je(Xe, 1, "small svelte-nogjv9", null, ze, {
          now: tt() === t.index,
          out: !t.kept[qe().s],
          linked: tt() > 0 && t.members[tt() - 1].g === qe().g
        }), he(Xe, "aria-label", qe().files[0]), he(He, "src", pe);
      },
      [() => ho(qe())]
    ), J("click", Xe, () => t.ongo(tt() - t.index)), S(X, Xe);
  }), yn(we, (X) => w(v, X), () => n(v));
  var ge = b(we, 2), ne = h(ge);
  {
    var ke = (X) => {
      var Oe = Ff(), qe = h(Oe);
      {
        var tt = (ze) => {
          var He = jf(), pe = b(et(He));
          q(() => I(pe, ` of ${t.group.length ?? ""}`)), S(ze, He);
        }, Xe = (ze) => {
          var He = on();
          q((pe) => I(He, `${pe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), S(ze, He);
        };
        $(qe, (ze) => {
          t.best ? ze(tt) : ze(Xe, -1);
        });
      }
      S(X, Oe);
    };
    $(ne, (X) => {
      t.group.length > 1 && X(ke);
    });
  }
  var G = b(ne, 2);
  let ve;
  var Le = h(G), ae = b(G, 2), be = h(ae), De = b(be), Ge = h(De), ye = b(ae, 2);
  {
    var Te = (X) => {
      var Oe = Df();
      J("click", Oe, function(...qe) {
        t.onbest?.apply(this, qe);
      }), S(X, Oe);
    };
    $(ye, (X) => {
      t.group.length > 1 && X(Te);
    });
  }
  ln(ge, (X) => un?.(X)), yn(f, (X) => w(d, X), () => n(d)), q(
    (X, Oe, qe, tt) => {
      he(f, "aria-label", n(a).files[0]), I(_, X), I(x, `${Oe ?? ""}${qe ?? ""} · ${tt ?? ""}`), I(L, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, B = je(C, 1, "svelte-nogjv9", null, B, { out: !t.kept[n(a).s] }), me.disabled = t.index === t.members.length - 1, ve = je(G, 1, "state svelte-nogjv9", null, ve, { gone: !t.kept[n(a).s] }), I(Le, t.kept[n(a).s] ? "Keeping" : "Discarded"), I(be, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), I(Ge, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => vo(Gi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Ln(n(a).bytes)
    ]
  ), zt("cancel", f, (X) => {
    X.preventDefault(), t.onclose();
  }), zt("wheel", f, (X) => X.preventDefault()), J("click", P, function(...X) {
    t.onclose?.apply(this, X);
  }), J("click", j, () => t.ongo(-1)), qr(W, "clientWidth", (X) => w(c, X)), qr(W, "clientHeight", (X) => w(i, X)), J("click", me, () => t.ongo(1)), J("click", ae, function(...X) {
    t.onflip?.apply(this, X);
  }), S(e, f), Et();
}
Lt(["click"]);
var Hf = /* @__PURE__ */ O('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Yf = /* @__PURE__ */ O('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Kf = /* @__PURE__ */ O('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Uf = /* @__PURE__ */ O("<div><!></div>"), Wf = /* @__PURE__ */ O('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Gf = /* @__PURE__ */ O('<div class="row svelte-1bn1j5r"><!> <!></div>'), Xf = /* @__PURE__ */ O('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Vf = /* @__PURE__ */ O('<p class="empty svelte-1bn1j5r"> </p>'), Zf = /* @__PURE__ */ O('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Jf = /* @__PURE__ */ O('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), bl = /* @__PURE__ */ O("<li> </li>"), Qf = /* @__PURE__ */ O('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), $f = /* @__PURE__ */ O("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), eh = /* @__PURE__ */ O('<kbd class="svelte-1bn1j5r"> </kbd>'), th = /* @__PURE__ */ O('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), nh = /* @__PURE__ */ O('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), rh = /* @__PURE__ */ O('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function ah(e, t) {
  St(t, !0);
  let r = ue(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Mt({})), l = /* @__PURE__ */ V(!1), c = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ V(!1), m = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ V([]), p = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ V(0), k = /* @__PURE__ */ V(0), R = /* @__PURE__ */ V(800), T = /* @__PURE__ */ V(56);
  const E = /* @__PURE__ */ F(() => $i(n(s))), L = /* @__PURE__ */ F(() => new Set([...n(E).values()].filter((z) => z.length > 1).map((z) => Ks(z).s))), P = /* @__PURE__ */ F(() => mf(n(u), n(x))), H = /* @__PURE__ */ F(() => n(P).rows.filter((z) => z.top + z.height > n(k) - a && z.top < n(k) + n(R) + a)), j = /* @__PURE__ */ F(() => {
    const z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const U of n(s))
      n(o)[U.s] ? (z.keeping += 1, z.bytes += U.bytes, U.k === "video" && (z.videos += 1)) : U.old || (z.discarding += 1);
    return z;
  }), C = /* @__PURE__ */ F(() => go(n(j).keeping - n(j).videos, n(j).videos)), B = /* @__PURE__ */ F(() => Object.keys(ds).map((z) => [
    z,
    n(s).reduce((U, le) => U + (ds[z].has(le, n(E), n(o)) ? 1 : 0), 0)
  ]));
  async function W() {
    try {
      w(s, wf((await In.shots()).shots)), w(o, Object.fromEntries(n(s).map((z) => [z.s, z.keep])), !0), n(l) ? w(u, ml(n(i), n(s), n(o))) : await ce(Z.view ?? n(i)), w(l, !0);
    } catch (z) {
      w(c, z.message, !0);
    }
  }
  const Q = "photos.import.places";
  let Z = {};
  const xe = () => {
    n(l) && (Z = {
      ...Z,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(Q, JSON.stringify(Z)));
  };
  An(() => {
    const z = JSON.parse(sessionStorage.getItem(Q) ?? "{}");
    z.of === t.batch.created_at && (Z = z), W();
  });
  async function ce(z) {
    xe();
    const U = z === n(i) && n(l) ? 0 : Z[z] ?? 0;
    w(i, z, !0), w(u, ml(z, n(s), n(o), n(E))), w(d, 0), w(v, f = !1, !0), await Dr(), scrollTo(0, U);
  }
  let me = Promise.resolve();
  function se(z) {
    for (const [U, le] of z) n(o)[U] = le;
    me = me.then(async () => {
      try {
        for (const U of [!0, !1]) {
          const le = z.filter((Re) => Re[1] === U).map((Re) => Re[0]);
          le.length && await In.choose(U ? "keep" : "discard", le);
        }
        w(c, "");
      } catch (U) {
        await W(), w(c, `That was not saved. ${U.message}`);
      }
    });
  }
  function we(z) {
    const U = z.filter(([le, Re]) => n(o)[le.s] !== Re).map(([le, Re]) => [le.s, Re]);
    return U.length ? (w(_, [
      ...n(_),
      U.map(([le, Re]) => [le, !Re])
    ]), se(U), !0) : !1;
  }
  function ge() {
    const z = n(_).at(-1);
    if (!z) return;
    w(_, n(_).slice(0, -1)), se(z);
    const U = n(u).findIndex((le) => le.s === z[0][0]);
    U >= 0 && Le(U);
  }
  const ne = (z, U) => we(n(E).get(z).map((le) => [le, U]));
  function ke(z) {
    const U = Ks(n(E).get(z));
    we(n(E).get(z).map((le) => [le, le === U])), n(g) && n(u).includes(U) && Le(n(u).indexOf(U));
  }
  function G(z) {
    w(d, z, !0), f = w(g, !0);
  }
  function ve(z) {
    const U = [
      { label: "Open", run: () => G(n(u).indexOf(z)) },
      {
        label: n(o)[z.s] ? "Discard" : "Keep",
        run: () => we([[z, !n(o)[z.s]]])
      }
    ];
    return n(E).get(z.g).length < 2 ? U : [
      ...U,
      {
        label: "Keep only the best alike",
        run: () => ke(z.g)
      },
      { label: "Keep all alike", run: () => ne(z.g, !0) },
      { label: "Discard all alike", run: () => ne(z.g, !1) }
    ];
  }
  async function Le(z) {
    w(d, Math.min(Math.max(z, 0), n(u).length - 1), !0), w(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const U = ae(n(d));
    if (!U) return;
    const le = n(T) + 30;
    U.top < scrollY ? scrollTo({ top: U.top - 12 }) : U.top + U.height + le > scrollY + innerHeight - 90 && scrollTo({ top: U.top + U.height + le - innerHeight + 90 });
  }
  const ae = (z) => n(P).rows.find((U) => U.tiles?.some((le) => le.index === z));
  function be() {
    const z = ae(n(d)), U = z && z.top + n(T) + 30 - scrollY;
    return f && z && U + z.height > n(T) && U < innerHeight;
  }
  function De(z) {
    if (!z.movementX && !z.movementY) return;
    const U = z.target.closest("[data-shot]");
    U && (w(d, Number(U.dataset.at), !0), f = !0, w(v, !1));
  }
  function Ge(z) {
    if (n(m) || n(p) || !n(u).length || z.altKey || z.metaKey) return;
    const U = z.key.length === 1 ? z.key.toLowerCase() : z.key, le = n(u)[n(d)];
    if (z.ctrlKey) {
      if (U !== "z") return;
      ge();
    } else if (U === "Escape") w(g, !1);
    else if (U === "?") w(m, "keys");
    else if (U === "u") ge();
    else {
      if ((U === "Enter" || U === " ") && z.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ye.has(U)) {
        if (!n(g) && !be()) Le(X());
        else if (n(g) && (U === "ArrowUp" || U === "ArrowDown"))
          Le(_f(n(u), n(d), U === "ArrowDown" ? 1 : -1));
        else if (U.startsWith("Arrow")) Le(bf(n(P).rows, n(d), U));
        else if (U === "Enter" || U === " ")
          w(g, !n(g)), w(v, !0);
        else if (U === "a") ne(le.g, !0);
        else if (U === "b") ke(le.g);
        else if (U === "k") we([[le, !0]]);
        else if ((U === "x" || U === "Delete") && z.shiftKey) ne(le.g, !1);
        else if (U === "x" || U === "Delete") {
          const Re = n(o)[le.s];
          we([[le, !Re]]), Re && n(g) && Le(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !z.ctrlKey && U.length === 1 && w(v, f, !0), z.preventDefault();
  }
  const ye = /* @__PURE__ */ new Set([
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
  function Te(z) {
    const U = z.filter((le) => n(u)[le].k === "video").length;
    return go(z.length - U, U);
  }
  function X() {
    return n(P).rows.find((U) => U.tiles?.some((le) => le.index !== void 0) && U.top >= scrollY)?.tiles.find((U) => U.index !== void 0).index ?? 0;
  }
  function Oe(z) {
    const U = n(E).get(z.g), le = U.filter((Je) => n(o)[Je.s]), Re = z.size < U.length ? `${z.size} of ${U.length} alike` : `${U.length} alike`;
    return {
      several: U.length > 1,
      says: U.length > 1 ? Re : "Like one you have",
      twin: U.length > 1 && U.some((Je) => Je.twin) ? "and like one you have" : "",
      keeping: le.length < U.length ? `keeping ${le.length ? ht(le.length) : "none"}` : "",
      best: le.length === 1 && le[0] === Ks(U),
      all: le.length === U.length,
      none: !le.length
    };
  }
  var qe = rh();
  zt("keydown", fn, Ge), zt("pagehide", fn, xe);
  var tt = et(qe);
  sc(tt, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(z) {
      w(T, z, !0);
    },
    children: (z, U) => {
      var le = Qn(), Re = et(le);
      pt(Re, 17, () => n(B), ([Je, Ue]) => Je, (Je, Ue) => {
        var Ze = /* @__PURE__ */ F(() => ea(n(Ue), 2));
        let D = () => n(Ze)[0], ie = () => n(Ze)[1];
        var Y = Qn(), de = et(Y);
        {
          var Se = (_e) => {
            var Ee = Hf();
            let Ie;
            var $e = h(Ee), ot = b($e), We = h(ot);
            q(
              (at) => {
                Ie = je(Ee, 1, "menu", null, Ie, { on: n(i) === D() }), he(Ee, "aria-pressed", n(i) === D()), I($e, `${ds[D()].label ?? ""} `), I(We, at);
              },
              [() => ht(ie())]
            ), J("click", Ee, () => ce(D())), S(_e, Ee);
          };
          $(de, (_e) => {
            (ie() || D() === "all" || D() === n(i)) && _e(Se);
          });
        }
        S(Je, Y);
      }), S(z, le);
    },
    $$slots: { default: !0 }
  });
  var Xe = b(tt, 2);
  let ze;
  var He = h(Xe);
  let pe;
  pt(He, 21, () => n(H), (z) => z.top, (z, U) => {
    var le = Qn(), Re = et(le);
    {
      var Je = (Ze) => {
        var D = Gf();
        let ie;
        var Y = h(D);
        pt(Y, 17, () => n(U).panels, (Se) => Se.x, (Se, _e) => {
          var Ee = Uf();
          let Ie, $e;
          var ot = h(Ee);
          {
            var We = (at) => {
              const Be = /* @__PURE__ */ F(() => Oe(n(_e)));
              var lt = Kf(), oe = et(lt), wt = h(oe), Nt = h(wt), Pt = b(wt, 2);
              {
                var Gt = (It) => {
                  var Xt = on();
                  q((te) => I(Xt, te), [
                    () => [n(Be).twin, n(Be).keeping].filter(Boolean).join(", ")
                  ]), S(It, Xt);
                };
                $(Pt, (It) => {
                  n(_e).w > 480 && It(Gt);
                });
              }
              var hn = b(oe, 2);
              {
                var Dt = (It) => {
                  var Xt = Yf(), te = et(Xt), Ce = b(te, 2), Fe = b(Ce, 2);
                  q(() => {
                    te.disabled = n(Be).best, Ce.disabled = n(Be).all, Fe.disabled = n(Be).none;
                  }), J("click", te, () => ke(n(_e).g)), J("click", Ce, () => ne(n(_e).g, !0)), J("click", Fe, () => ne(n(_e).g, !1)), S(It, Xt);
                };
                $(hn, (It) => {
                  n(Be).several && It(Dt);
                });
              }
              q(() => I(Nt, n(Be).says)), S(at, lt);
            };
            $(ot, (at) => {
              n(_e).label && at(We);
            });
          }
          q(() => {
            Ie = je(Ee, 1, "panel svelte-1bn1j5r", null, Ie, { first: n(_e).label, last: n(_e).last }), $e = Rt(Ee, "", $e, {
              left: `${n(_e).x ?? ""}px`,
              width: `${n(_e).w ?? ""}px`,
              height: `${n(_e).h ?? ""}px`
            });
          }), S(Se, Ee);
        });
        var de = b(Y, 2);
        pt(de, 17, () => n(U).tiles, (Se) => Se.twin ? `twin ${Se.x}` : n(u)[Se.index].s, (Se, _e) => {
          var Ee = Qn(), Ie = et(Ee);
          {
            var $e = (We) => {
              var at = Wf();
              let Be;
              var lt = h(at);
              q(() => {
                Be = Rt(at, "", Be, {
                  left: `${n(_e).x ?? ""}px`,
                  top: `${n(_e).y ?? ""}px`,
                  width: `${n(_e).w ?? ""}px`,
                  height: `${n(_e).h ?? ""}px`
                }), he(lt, "src", `/t/${n(_e).twin.s ?? ""}.webp`);
              }), S(We, at);
            }, ot = (We) => {
              const at = /* @__PURE__ */ F(() => n(u)[n(_e).index]);
              {
                let Be = /* @__PURE__ */ F(() => n(L).has(n(at).s)), lt = /* @__PURE__ */ F(() => n(v) && n(d) === n(_e).index);
                Ef(We, {
                  get shot() {
                    return n(at);
                  },
                  get box() {
                    return n(_e);
                  },
                  get kept() {
                    return n(o)[n(at).s];
                  },
                  get best() {
                    return n(Be);
                  },
                  get focused() {
                    return n(lt);
                  },
                  onopen: () => G(n(_e).index),
                  onflip: () => we([[n(at), !n(o)[n(at).s]]]),
                  onmenu: (oe) => {
                    oe.preventDefault(), w(d, n(_e).index, !0), w(p, { x: oe.clientX, y: oe.clientY, shot: n(at) });
                  }
                });
              }
            };
            $(Ie, (We) => {
              n(_e).twin ? We($e) : We(ot, -1);
            });
          }
          S(Se, Ee);
        }), q(() => ie = Rt(D, "", ie, {
          top: `${n(U).top ?? ""}px`,
          height: `${n(U).height ?? ""}px`
        })), S(Ze, D);
      }, Ue = (Ze) => {
        var D = Xf();
        let ie;
        var Y = h(D), de = b(Y), Se = h(de);
        q(
          (_e, Ee) => {
            ie = Rt(D, "", ie, { top: `${n(U).top ?? ""}px` }), I(Y, `${_e ?? ""} `), I(Se, Ee);
          },
          [
            () => vo(n(U).day),
            () => Te(n(U).indices)
          ]
        ), S(Ze, D);
      };
      $(Re, (Ze) => {
        n(U).tiles ? Ze(Je) : Ze(Ue, -1);
      });
    }
    S(z, le);
  });
  var Ne = b(He, 2);
  {
    var Pe = (z) => {
      var U = Vf(), le = h(U);
      q(() => I(le, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(z, U);
    };
    $(Ne, (z) => {
      n(l) && !n(u).length && z(Pe);
    });
  }
  var Ye = b(Xe, 2);
  {
    var Ve = (z) => {
      var U = Jf(), le = h(U);
      {
        var Re = (We) => {
          var at = Zf(), Be = h(at);
          q(() => I(Be, n(c) || r())), S(We, at);
        };
        $(le, (We) => {
          (n(c) || r()) && We(Re);
        });
      }
      var Je = b(le, 2), Ue = h(Je);
      let Ze;
      var D = b(h(Ue)), ie = h(D), Y = b(D, 4);
      let de;
      var Se = h(Y), _e = b(Ue, 2), Ee = b(_e, 2), Ie = b(Ee, 2), $e = b(Ie, 2), ot = h($e);
      ln(Je, (We) => un?.(We)), q(
        (We, at, Be) => {
          Ze = Rt(Ue, "", Ze, We), I(ie, at), de = je(Y, 1, "svelte-1bn1j5r", null, de, { some: n(j).discarding }), I(Se, Be), Ie.disabled = !n(_).length, $e.disabled = !n(l), I(ot, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ht(n(s).length).length ?? ""}ch` }),
          () => ht(n(j).keeping),
          () => ht(n(j).discarding)
        ]
      ), J("click", _e, () => w(m, "cancel")), J("click", Ee, () => w(m, "keys")), J("click", Ie, ge), J("click", $e, () => w(m, "add")), S(z, U);
    };
    $(Ye, (z) => {
      (n(l) || n(c)) && z(Ve);
    });
  }
  var Ke = b(Ye, 2);
  {
    var it = (z) => {
      {
        let U = /* @__PURE__ */ F(() => ve(n(p).shot));
        Vi(z, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(U);
          },
          onclose: () => w(p, null)
        });
      }
    };
    $(Ke, (z) => {
      n(p) && z(it);
    });
  }
  var gt = b(Ke, 2);
  {
    var nt = (z) => {
      const U = /* @__PURE__ */ F(() => n(E).get(n(u)[n(d)].g));
      {
        let le = /* @__PURE__ */ F(() => n(L).has(n(u)[n(d)].s));
        qf(z, {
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
            return n(le);
          },
          get group() {
            return n(U);
          },
          ongo: (Re) => Le(n(d) + Re),
          onflip: () => we([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ke(n(u)[n(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    $(gt, (z) => {
      n(g) && n(u)[n(d)] && z(nt);
    });
  }
  var mt = b(gt, 2);
  {
    var kt = (z) => {
      {
        let U = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), le = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}` : "Finish");
        Ys(z, {
          get title() {
            return n(U);
          },
          get yes() {
            return n(le);
          },
          onno: () => w(m, ""),
          onyes: async () => {
            w(m, ""), await me, t.onadd();
          },
          children: (Re, Je) => {
            var Ue = Qf(), Ze = h(Ue);
            {
              var D = (Ee) => {
                var Ie = bl(), $e = h(Ie);
                q((ot) => I($e, `${ot ?? ""} will be copied into the library.`), [() => Ln(n(j).bytes)]), S(Ee, Ie);
              };
              $(Ze, (Ee) => {
                n(C) && Ee(D);
              });
            }
            var ie = b(Ze, 2);
            {
              var Y = (Ee) => {
                var Ie = bl(), $e = h(Ie);
                q((ot) => I($e, `The ${ot ?? ""} discarded will be remembered as turned down.`), [() => ht(n(j).discarding)]), S(Ee, Ie);
              };
              $(ie, (Ee) => {
                n(j).discarding && Ee(Y);
              });
            }
            var de = b(ie, 2), Se = b(h(de)), _e = h(Se);
            q(
              (Ee) => {
                he(Se, "title", t.batch.source), I(_e, Ee);
              },
              [() => Cs(t.batch.source)]
            ), S(Re, Ue);
          },
          $$slots: { default: !0 }
        });
      }
    }, ut = (z) => {
      Ys(z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(m, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (U, le) => {
          var Re = $f();
          S(U, Re);
        },
        $$slots: { default: !0 }
      });
    }, bt = (z) => {
      Ys(z, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(m, ""),
        onyes: () => w(m, ""),
        children: (U, le) => {
          var Re = nh(), Je = et(Re);
          pt(
            Je,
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
            ([Ue, Ze]) => Ue,
            (Ue, Ze) => {
              var D = /* @__PURE__ */ F(() => ea(Ze, 2));
              let ie = () => n(D)[0], Y = () => n(D)[1];
              var de = th(), Se = et(de);
              pt(Se, 20, () => ie().split(" "), (Ie) => Ie, (Ie, $e) => {
                var ot = eh(), We = h(ot);
                q(() => I(We, $e)), S(Ie, ot);
              });
              var _e = b(Se, 2), Ee = h(_e);
              q(() => I(Ee, Y())), S(Ue, de);
            }
          ), S(U, Re);
        },
        $$slots: { default: !0 }
      });
    };
    $(mt, (z) => {
      n(m) === "add" ? z(kt) : n(m) === "cancel" ? z(ut, 1) : n(m) === "keys" && z(bt, 2);
    });
  }
  q(() => {
    ze = Rt(Xe, "", ze, { "padding-top": `${n(T) + 30}px` }), pe = Rt(He, "", pe, { height: `${n(P).height ?? ""}px` });
  }), _d("y", () => n(k), (z) => w(k, z, !0)), Yi("innerHeight", (z) => w(R, z, !0)), J("pointermove", He, De), qr(He, "clientWidth", (z) => w(x, z)), S(e, qe), Et();
}
Lt(["click", "pointermove"]);
var sh = /* @__PURE__ */ O('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), oh = /* @__PURE__ */ O('<div class="drive none svelte-n43wxv"> </div>'), lh = /* @__PURE__ */ O('<p class="error svelte-n43wxv" role="alert"> </p>'), ih = /* @__PURE__ */ O(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function ch(e, t) {
  St(t, !0);
  let r = ue(t, "error", 3, ""), a = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(void 0);
  async function u() {
    w(s, (await In.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  An(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    w(o, !0), w(c, "");
    try {
      const f = (await In.pick()).path;
      f && (w(a, f, !0), await Dr(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      w(c, f.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function v(f) {
    w(l, f, !0), w(c, ""), await t.onscan(f), w(l, "");
  }
  qo(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var m = ih(), _ = b(et(m), 2);
      pt(
        _,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, B) => {
          var W = sh(), Q = b(h(W), 2), Z = h(Q), xe = h(Z), ce = b(Z, 2), me = h(ce), se = b(Q, 2), we = h(se);
          q(
            (ge, ne) => {
              W.disabled = !!n(l), he(W, "title", n(B).path), I(xe, n(B).label || "Card"), I(me, `${ge ?? ""} · ${ne ?? ""} on it`), I(we, n(l) === n(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => Cs(n(B).path, 40),
              () => Ln(n(B).used)
            ]
          ), J("click", W, () => v(n(B).path)), S(C, W);
        },
        (C) => {
          var B = oh(), W = h(B);
          q(() => I(W, n(s) ? "Put a card in and it will show up here." : "")), S(C, B);
        }
      );
      var p = b(_, 2), x = b(h(p), 2), k = h(x);
      hi(k);
      var R = b(k, 2), T = h(R), E = b(R, 2);
      let L;
      var P = h(E);
      yn(E, (C) => w(i, C), () => n(i));
      var H = b(p, 2);
      {
        var j = (C) => {
          var B = lh(), W = h(B);
          q(() => I(W, n(c) || r())), S(C, B);
        };
        $(H, (C) => {
          (n(c) || r()) && C(j);
        });
      }
      q(
        (C, B) => {
          he(k, "title", n(a)), R.disabled = n(o), I(T, n(o) ? "Choosing…" : "Choose…"), L = je(E, 1, "menu", null, L, C), E.disabled = B, I(P, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), zt("submit", p, (C) => {
        C.preventDefault(), v(n(a));
      }), Hi(k, () => n(a), (C) => w(a, C)), J("click", R, d), S(f, m);
    },
    $$slots: { default: !0 }
  }), Et();
}
Lt(["click"]);
var uh = /* @__PURE__ */ O('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), dh = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), fh = /* @__PURE__ */ O('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), hh = /* @__PURE__ */ O('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), vh = /* @__PURE__ */ O('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), ph = /* @__PURE__ */ O('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), gh = /* @__PURE__ */ O('<button class="menu">Cancel import</button>'), mh = /* @__PURE__ */ O('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), bh = /* @__PURE__ */ O('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), _h = /* @__PURE__ */ O('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function wh(e, t) {
  St(t, !0);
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (m) => n(i) ? Ln(m) : ht(m), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ F(() => n(d) > 0.05 ? Nd(n(l).left) : ""), f = /* @__PURE__ */ F(() => a.filter(([m]) => m === "new" || t.batch?.counts[m])), g = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let m = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    qo(e, {
      get title() {
        return n(m);
      },
      children: (_, p) => {
        var x = _h(), k = et(x), R = h(k), T = b(k, 2);
        {
          var E = (L) => {
            var P = bh(), H = et(P);
            uo(H, () => n(c), (ge) => {
              var ne = uh();
              let ke;
              var G = h(ne);
              let ve;
              q(
                (Le) => {
                  ke = je(ne, 1, "track svelte-1p70u5a", null, ke, { unknown: t.running && !n(d) }), he(ne, "aria-label", r[n(o)[n(c)]]), he(ne, "aria-valuenow", Le), ve = Rt(G, "", ve, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), S(ge, ne);
            });
            var j = b(H, 2), C = h(j), B = h(C), W = b(C, 2), Q = h(W), Z = b(j, 2);
            pt(Z, 22, () => n(o), (ge) => ge, (ge, ne, ke) => {
              var G = fh();
              let ve;
              var Le = h(G), ae = h(Le);
              {
                var be = (Ge) => {
                  var ye = dh();
                  S(Ge, ye);
                };
                $(ae, (Ge) => {
                  n(ke) < n(c) && Ge(be);
                });
              }
              var De = b(Le);
              q(() => {
                he(G, "aria-current", n(ke) === n(c) ? "step" : void 0), ve = je(G, 1, "svelte-1p70u5a", null, ve, {
                  done: n(ke) < n(c),
                  now: n(ke) === n(c),
                  still: !t.running
                }), I(De, ` ${r[ne] ?? ""}`);
              }), S(ge, G);
            });
            var xe = b(Z, 2);
            {
              var ce = (ge) => {
                var ne = vh(), ke = h(ne), G = h(ke), ve = h(G), Le = b(G), ae = h(Le), be = b(ke, 2);
                pt(be, 17, () => n(f), ([De, Ge]) => De, (De, Ge) => {
                  var ye = /* @__PURE__ */ F(() => ea(n(Ge), 2));
                  let Te = () => n(ye)[0], X = () => n(ye)[1];
                  var Oe = hh(), qe = h(Oe), tt = h(qe), Xe = b(qe), ze = h(Xe);
                  q(
                    (He) => {
                      je(Oe, 1, Io(Te()), "svelte-1p70u5a"), I(tt, He), I(ze, X());
                    },
                    [
                      () => t.batch?.files ? ht(t.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), S(De, Oe);
                }), q(
                  (De, Ge) => {
                    I(ve, De), I(ae, `found${Ge ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ht(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Ln(t.batch.bytes)}` : ""
                  ]
                ), S(ge, ne);
              };
              $(xe, (ge) => {
                n(s) || ge(ce);
              });
            }
            var me = b(xe, 2);
            {
              var se = (ge) => {
                var ne = ph(), ke = b(h(ne), 2);
                J("click", ke, function(...G) {
                  t.onstop?.apply(this, G);
                }), S(ge, ne);
              }, we = (ge) => {
                var ne = mh(), ke = h(ne);
                let G;
                var ve = h(ke), Le = b(ke, 2);
                {
                  var ae = (De) => {
                    var Ge = gh();
                    J("click", Ge, function(...ye) {
                      t.oncancel?.apply(this, ye);
                    }), S(De, Ge);
                  };
                  $(Le, (De) => {
                    n(s) || De(ae);
                  });
                }
                var be = b(Le, 2);
                q(
                  (De) => {
                    G = je(ke, 1, "svelte-1p70u5a", null, G, De), I(ve, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), J("click", be, function(...De) {
                  t.oncontinue?.apply(this, De);
                }), S(ge, ne);
              };
              $(me, (ge) => {
                t.running ? ge(se) : ge(we, -1);
              });
            }
            q(
              (ge) => {
                I(B, `${ge ?? ""} `), I(Q, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), S(L, P);
          };
          $(T, (L) => {
            t.running !== "drop" && L(E);
          });
        }
        q(
          (L) => {
            he(k, "title", t.batch?.source), I(R, `${L ?? ""} `);
          },
          [
            () => t.batch ? Cs(t.batch.source, 72) : ""
          ]
        ), S(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Lt(["click"]);
var yh = /* @__PURE__ */ O('<p class="quiet svelte-1aecffl"> </p>'), xh = /* @__PURE__ */ O("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), kh = /* @__PURE__ */ O('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Sh(e, t) {
  St(t, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Mt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), c = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      w(r, await In.status(), !0), w(a, "");
    } catch (_) {
      w(a, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await i();
    } catch (p) {
      await i(), w(a, p.message, !0);
    }
  }
  At(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = _ ? `${_}…` : p ?? "Add photos";
  }), An(() => {
    let _ = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), _ = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Qn(), f = et(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ F(() => n(r).error || n(a));
        ah(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(In.add),
          oncancel: () => u(In.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, m = (_) => {
      var p = kh(), x = et(p);
      sc(x, {});
      var k = b(x, 2), R = h(k);
      {
        var T = (j) => {
          var C = yh(), B = h(C);
          q(() => I(B, n(a) || "Loading…")), S(j, C);
        }, E = (j) => {
          var C = xh();
          S(j, C);
        }, L = (j) => {
          {
            let C = /* @__PURE__ */ F(() => n(a) || n(r).error);
            ch(j, {
              onscan: (B) => u(() => In.scan(B)),
              get error() {
                return n(C);
              }
            });
          }
        }, P = (j) => {
          cf(j, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (j) => {
          {
            let C = /* @__PURE__ */ F(() => n(c) === "start" ? null : n(l)), B = /* @__PURE__ */ F(() => n(a) || n(r).error);
            wh(j, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(B);
              },
              onstop: () => u(In.stop),
              oncontinue: () => u(() => n(c) === "adding" ? In.add() : In.scan()),
              oncancel: () => u(In.drop)
            });
          }
        };
        $(R, (j) => {
          n(r) === null ? j(T) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? j(L, 2) : n(c) === "done" && !n(r).running ? j(P, 3) : j(H, -1) : j(E, 1);
        });
      }
      S(_, p);
    };
    $(f, (_) => {
      n(c) === "review" && !n(r).running ? _(g) : _(m, -1);
    });
  }
  S(e, v), Et();
}
const Aa = "G:\\photos", _l = [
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
      value: t ? `${Aa}\\${t}\\${e.key}` : `${Aa}\\${e.key}`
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
function oc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Aa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ho(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Eh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const wl = { width: "wide", height: "tall", long_edge: "on the long side" };
function xs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in wl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${wl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Mh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function lc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Mh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const ss = (e, t = Ht, r = Ht, a = Ht, s = Ht) => {
  var o = Th(), l = h(o), c = h(l), i = b(l, 2), u = h(i), d = h(u), v = b(u, 2), f = h(v);
  q(
    (g, m) => {
      je(l, 1, Io(t()), "svelte-1vgp6n7"), I(c, r()), I(d, g), I(f, m);
    },
    [
      () => a() === void 0 ? "…" : ht(a()),
      () => a() === void 0 ? "" : Ln(s())
    ]
  ), S(e, o);
};
var Th = /* @__PURE__ */ O('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Ah = /* @__PURE__ */ O('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Rh(e, t) {
  St(t, !0);
  let r = ue(t, "counts", 3, null), a = ue(t, "files", 3, null), s = ue(t, "filesAt", 3, null), o = ue(t, "stale", 3, !1), l = ue(t, "busy", 3, !1);
  const c = /* @__PURE__ */ F(() => a() === "loading");
  var i = Ah(), u = h(i);
  let d;
  var v = b(h(u), 2), f = h(v);
  ss(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = b(f, 2);
  ss(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var m = b(u, 2), _ = b(h(m), 2), p = h(_);
  let x;
  var k = h(p);
  ss(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = b(k, 2);
  ss(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = b(p, 2), E = h(T), L = b(_, 2);
  let P;
  var H = h(L);
  {
    var j = (Q) => {
      var Z = on("This can take half a minute.");
      S(Q, Z);
    }, C = (Q) => {
      var Z = on("Rules changed since this count. Recounting can take half a minute.");
      S(Q, Z);
    }, B = (Q) => {
      var Z = on();
      q(() => I(Z, `Saved rules only, counted at ${s() ?? ""}.`)), S(Q, Z);
    }, W = (Q) => {
      var Z = on("Not counted yet.");
      S(Q, Z);
    };
    $(H, (Q) => {
      n(c) ? Q(j) : o() ? Q(C, 1) : a() ? Q(B, 2) : Q(W, -1);
    });
  }
  q(() => {
    d = je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = je(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(c) }), T.disabled = n(c), I(E, n(c) ? "Counting…" : "Recount"), P = je(L, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), J("click", T, function(...Q) {
    t.onfiles?.apply(this, Q);
  }), S(e, i), Et();
}
Lt(["click"]);
let yl = "";
var Ph = /* @__PURE__ */ O('<span class="badge"> </span>'), Ch = /* @__PURE__ */ O('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Lh = /* @__PURE__ */ O('<button class="link">Clear</button>'), Oh = /* @__PURE__ */ O('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), zh = /* @__PURE__ */ O('<span class="n"> </span>'), Nh = /* @__PURE__ */ O('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Ih = /* @__PURE__ */ O('<p class="quiet svelte-19tg5h7"> </p>'), jh = /* @__PURE__ */ O('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Fh = /* @__PURE__ */ O('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Dh(e, t) {
  St(t, !0);
  let r = ue(t, "dimensions", 19, () => []), a = ue(t, "filters", 19, () => ({})), s = ue(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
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
  }, c = (E) => {
    const [L, P] = [
      l[r()[E - 1]?.name],
      l[r()[E].name]
    ];
    return L !== void 0 && P !== void 0 && L !== P;
  };
  let i = /* @__PURE__ */ V(Mt(yl)), u = /* @__PURE__ */ V("");
  const d = (E) => a()[E] ?? [], v = /* @__PURE__ */ F(() => r().find((E) => E.name === n(i)) ?? r().find((E) => d(E.name).length > 0) ?? r().find((E) => E.options.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ F(() => (n(v)?.options ?? []).filter((E) => n(f).every((L) => E.label.toLowerCase().includes(L))));
  function m(E) {
    w(i, yl = E, !0), w(u, "");
  }
  function _(E) {
    E.key !== "Escape" || !n(u) || (E.preventDefault(), E.stopPropagation(), w(u, ""));
  }
  function p(E) {
    const L = d(n(v).name);
    s()(n(v).name, L.includes(E) ? L.filter((P) => P !== E) : [...L, E]);
  }
  var x = Fh(), k = h(x);
  pt(k, 23, r, (E) => E.name, (E, L, P, H) => {
    const j = /* @__PURE__ */ F(() => d(n(L).name).length);
    var C = Ch();
    let B;
    var W = h(C), Q = h(W), Z = b(W, 2);
    {
      var xe = (ce) => {
        var me = Ph(), se = h(me);
        q(() => I(se, n(j))), S(ce, me);
      };
      $(Z, (ce) => {
        n(j) && ce(xe);
      });
    }
    q(
      (ce) => {
        B = je(C, 1, "item kind svelte-19tg5h7", null, B, ce), he(C, "aria-selected", n(L) === n(v)), he(C, "data-current", n(L) === n(v)), I(Q, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(v),
          starts: c(n(P))
        })
      ]
    ), J("click", C, () => m(n(L).name)), S(E, C);
  });
  var R = b(k, 2);
  {
    var T = (E) => {
      var L = jh(), P = h(L), H = h(P), j = h(H), C = b(H, 2);
      {
        var B = (ce) => {
          var me = Lh();
          J("click", me, () => s()(n(v).name, [])), S(ce, me);
        }, W = /* @__PURE__ */ F(() => d(n(v).name).length);
        $(C, (ce) => {
          n(W) && ce(B);
        });
      }
      var Q = b(P, 2);
      {
        var Z = (ce) => {
          var me = Oh();
          q(() => he(me, "aria-label", `Search ${n(v).title ?? ""}`)), J("keydown", me, _), Hi(me, () => n(u), (se) => w(u, se)), S(ce, me);
        };
        $(Q, (ce) => {
          n(v).options.length > o && ce(Z);
        });
      }
      var xe = b(Q, 2);
      pt(
        xe,
        21,
        () => n(g),
        (ce) => ce.value,
        (ce, me) => {
          const se = /* @__PURE__ */ F(() => d(n(v).name).includes(n(me).value));
          var we = Nh();
          let ge;
          var ne = b(h(we), 2), ke = h(ne), G = b(ne, 2);
          {
            var ve = (Le) => {
              var ae = zh(), be = h(ae);
              q((De) => I(be, De), [() => ht(n(me).count)]), S(Le, ae);
            };
            $(G, (Le) => {
              n(me).count !== null && Le(ve);
            });
          }
          q(() => {
            ge = je(we, 1, "item", null, ge, { on: n(se) }), he(we, "aria-checked", n(se)), he(we, "title", n(me).label), I(ke, n(me).label);
          }), J("click", we, () => p(n(me).value)), S(ce, we);
        },
        (ce) => {
          var me = Ih(), se = h(me);
          q((we) => I(se, we), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), S(ce, me);
        }
      ), q(() => {
        he(L, "aria-label", n(v).title), I(j, n(v).title);
      }), S(E, L);
    };
    $(R, (E) => {
      n(v) && E(T);
    });
  }
  S(e, x), Et();
}
Lt(["click", "keydown"]);
var Bh = /* @__PURE__ */ O('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function os(e, t) {
  St(t, !0);
  let r = ue(t, "left", 3, 0), a = /* @__PURE__ */ V(null);
  An(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Bh();
  let o;
  var l = h(s);
  Rs(l, () => t.children), yn(s, (c) => w(a, c), () => n(a)), ln(s, (c) => un?.(c)), q(() => {
    he(s, "aria-label", t.label), o = Rt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...c) {
    Xi?.apply(this, c);
  }), Br(1, s, () => ws, () => ({ duration: 180 })), Br(2, s, () => ws, () => ({ duration: 110 })), S(e, s), Et();
}
Lt(["keydown"]);
var qh = /* @__PURE__ */ O('<button role="radio" data-item=""> </button>'), Hh = /* @__PURE__ */ O('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Yh = /* @__PURE__ */ O('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Kh = /* @__PURE__ */ O("<!> <!>", 1), Uh = /* @__PURE__ */ O('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Wh = /* @__PURE__ */ O('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Gh(e, t) {
  St(t, !0);
  let r = ue(t, "offered", 3, null), a = ue(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ue(t, "none", 3, !1), o = ue(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), c = /* @__PURE__ */ F(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ V(null);
  function u(R) {
    const T = { ...t.stacking, ...R };
    a().photos > 0 ? w(i, T, !0) : o()(T);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var v = Wh(), f = h(v), g = b(h(f), 2);
  let m;
  var _ = b(f, 2);
  {
    var p = (R) => {
      var T = Kh(), E = et(T);
      {
        var L = (j) => {
          var C = Hh(), B = b(h(C), 2);
          pt(B, 21, () => n(l), (Z) => Z.value, (Z, xe) => {
            var ce = qh();
            let me;
            var se = h(ce);
            q(() => {
              me = je(ce, 1, "segment", null, me, { on: n(xe).value === n(c) }), he(ce, "aria-checked", n(xe).value === n(c)), I(se, n(xe).label);
            }), J("click", ce, () => d(n(xe).value)), S(Z, ce);
          });
          var W = b(B, 2), Q = h(W);
          q((Z) => I(Q, Z), [
            () => n(l).find((Z) => Z.value === n(c))?.hint ?? ""
          ]), S(j, C);
        };
        $(E, (j) => {
          n(l).length && j(L);
        });
      }
      var P = b(E, 2);
      {
        var H = (j) => {
          var C = Yh();
          S(j, C);
        };
        $(P, (j) => {
          s() && j(H);
        });
      }
      S(R, T);
    };
    $(_, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = b(_, 2);
  {
    var k = (R) => {
      var T = Uh(), E = h(T), L = h(E), P = b(E, 2), H = h(P), j = b(H, 2);
      q(
        (C) => I(L, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ht(a().photos)]
      ), J("click", H, () => w(i, null)), J("click", j, () => {
        const C = n(i);
        w(i, null), o()(C);
      }), S(R, T);
    };
    $(x, (R) => {
      n(i) && R(k);
    });
  }
  q(() => {
    he(f, "aria-checked", t.stacking.on), m = je(g, 1, "switch", null, m, { on: t.stacking.on });
  }), J("click", f, () => u({ on: !t.stacking.on })), S(e, v), Et();
}
Lt(["click"]);
const Yt = 4, tr = 220, ic = 340 / tr, ks = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Xh = 3;
function Ls(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (ks[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function la(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Vh(e, t, r, a, s, o, l = tr) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, v = 1 / 0;
    for (; i < e.length && (u += la(e[i]), d += la(e[i]) * Ls(o, e[i]), i++, v = (r - Yt * (i - c - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(c, i, Math.round(v > l * ic ? l : v)), c = i;
  }
  return c;
}
const Yo = 28, yo = 34, Zh = 24, Jh = 160 / tr, cc = 300 / tr, Qh = (e, t) => Math.min(t * Jh, e * 0.3), $h = 4, xl = 64, Os = 8;
function $n(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Os && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const kl = 2 ** 20;
function ev(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(la(e[i]) * kl) / kl;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Ls(a, e[i]), c.push($n(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const v = Yt * (u - i - 1) + (Yo - Yt) * (d - 1);
      return (r - v + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function tv(e, t) {
  return e > t * cc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Sl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + tv(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function nv(e, t, r, a, s, o, l, c = tr) {
  const i = a ? e.length : e.length - Os, u = (_, p, x) => {
    const k = x > c * cc;
    s(_, p, Math.round(k ? c : x), k);
  }, d = Qh(r, c), { day: v, wide: f, fill: g } = ev(e, t, r, o, l);
  let m = t;
  for (; m < i; ) {
    const _ = [];
    let p = m, x = !0;
    for (; p < i && p - m < xl; ) {
      const E = v(p), L = p > 0 && (p > t ? v(p - 1) : $n(e, p - 1, l)) === E;
      let P = p + 1;
      for (; P < i && v(P) === E; ) P++;
      if (L || g(p, P, 1) < d) break;
      if (P === i && !a) {
        x = !1;
        break;
      }
      _.push({ from: p, to: P }), p = P;
    }
    if (_.length) {
      if (!x || p === i && !a) return m;
      const E = Sl(_.length, d, c, (L, P) => g(_[L].from, _[P - 1].to, P - L));
      p - m >= xl && p < i && E.length > 2 && (E.length -= 2);
      for (const L of E) u(_[L.from].from, _[L.to - 1].to, L.height);
      m = _[E[E.length - 1].to - 1].to;
      continue;
    }
    if (!x) return m;
    const k = v(m);
    let R = m + 1;
    for (; R < i && v(R) === k; ) R++;
    for (; f(m, R) * c > r * $h; ) {
      let E = m + 1;
      for (; E < R && g(m, E, 1) > c; ) E++;
      u(m, E, g(m, E, 1)), m = E;
    }
    if (R === i && !a) return m;
    const T = m;
    for (const E of Sl(R - T, d, c, (L, P) => g(T + L, T + P, 1)))
      u(T + E.from, T + E.to, E.height);
    m = R;
  }
  return m;
}
const Ss = 28, uc = 14;
function rv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Os;
  let u = t;
  for (; u < i; ) {
    let d = u, v = 0, f = r + Yt, g = 1 / 0;
    for (; d < i; ) {
      const _ = la(e[d]);
      if (v += _, f += _ * Ls(o, e[d]) - Yt, (d === 0 || $n(e, d, l) !== $n(e, d - 1, l)) && (f -= Ss + Yt + (d > u ? uc : 0)), d++, g = f / v, g <= c) break;
    }
    if (g > c && !a) break;
    const m = g > c * ic;
    s(u, d, Math.round(m ? c : g), m), u = d;
  }
  return u;
}
function xo(e, t, r, a, s, o, l = null, c = !1, i = tr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Yt : 0;
  const v = (f, g, m, _ = !1) => {
    const p = [];
    for (let k = f; l && k < g; k++) {
      const R = $n(t, k, l), T = k > 0 ? $n(t, k - 1, l) : void 0;
      R !== T && p.push({ at: k, day: R, month: T === void 0 || R?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !c ? yo + (f > 0 ? Zh : 0) : 0;
    e.push({ top: d + x, height: m, from: f, to: g, lead: x, loose: _, days: p, beside: c }), d += x + m + Yt;
  };
  return l ? (c ? rv : nv)(t, r, a, s, v, o, l, i) : Vh(t, r, a, s, v, o, i);
}
function kr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Ss + Yt + (l > e.from ? uc : 0) : l > e.from && (o += Yo - Yt));
    const c = Ls(a, t[l]), i = Math.round(la(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Yt;
  }
  return s;
}
function El(e, t, r, a) {
  if (!e.days.length) return [];
  const s = kr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Yt - Ss;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Ss, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - Yo / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - yo, height: yo };
  });
}
function av(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function ko(e, t) {
  return ks[e] ? av(t, ks[e].steps.length) : [];
}
function dc(e, t, r, a) {
  const { steps: s, lean: o } = ks[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(c), open: v(c + Xh * (u + 1) / t) };
  });
}
function Us(e, t, r, a, s) {
  const o = Mn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of kr(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Mn(e, t, r) {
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
const Xa = [95, 125, 165, tr, 290, 380], Va = Xa[0], Ko = Xa[Xa.length - 1], fc = "photos.zoom";
function sv(e, t) {
  return (t > 0 ? Xa.find((r) => r > e) : Xa.filter((r) => r < e).at(-1)) ?? null;
}
function ov(e) {
  return 100 * Math.log(e / Va) / Math.log(Ko / Va);
}
function Ml(e) {
  return Math.round(Va * (Ko / Va) ** (e / 100));
}
function lv() {
  const e = Number(localStorage.getItem(fc));
  return e >= Va && e <= Ko ? e : tr;
}
function iv(e) {
  return localStorage.setItem(fc, String(e)), e;
}
var cv = /* @__PURE__ */ O('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), uv = /* @__PURE__ */ O('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/> <!></div>');
function Tl(e, t) {
  St(t, !0);
  const r = (_, p = Ht, x = Ht, k = Ht, R = Ht, T = Ht, E = Ht, L = Ht, P = Ht) => {
    const H = /* @__PURE__ */ F(() => sv(t.size, p()));
    var j = cv(), C = h(j), B = h(C);
    q(() => {
      he(j, "title", k()), he(j, "aria-label", x()), he(j, "aria-disabled", n(H) === null), he(B, "x", R()), he(B, "y", T()), he(B, "width", E()), he(B, "height", L()), he(B, "rx", P());
    }), J("pointerdown", j, c), J("pointermove", j, i), J("click", j, () => u(n(H))), S(_, j);
  }, a = /* @__PURE__ */ F(() => ov(t.size));
  let s = /* @__PURE__ */ V(null), o = 0, l = !1;
  function c(_) {
    o = _.clientX, l = !1, _.currentTarget.setPointerCapture(_.pointerId);
  }
  function i(_) {
    if (!_.buttons || !n(s).offsetWidth || !l && Math.abs(_.clientX - o) < 4) return;
    l = !0;
    const { left: p, width: x, height: k } = n(s).getBoundingClientRect(), R = (_.clientX - p - k / 2) / (x - k);
    t.onzoom(Ml(100 * Math.min(1, Math.max(0, R))));
  }
  function u(_) {
    !l && _ !== null && t.onzoom(_), l = !1;
  }
  var d = uv();
  let v;
  var f = h(d);
  r(f, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var g = b(f, 2);
  yn(g, (_) => w(s, _), () => n(s));
  var m = b(g, 2);
  r(m, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(() => {
    v = Rt(d, "", v, { "--at": n(a) / 100 }), he(g, "aria-valuetext", `${t.size ?? ""} pixels tall`), Vr(g, n(a));
  }), J("input", g, (_) => t.onzoom(Ml(_.currentTarget.valueAsNumber))), S(e, d), Et();
}
Lt(["pointerdown", "pointermove", "click", "input"]);
var dv = /* @__PURE__ */ O('<span class="badge"> </span>'), fv = /* @__PURE__ */ O("Filters<!>", 1), hv = /* @__PURE__ */ O('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), vv = /* @__PURE__ */ O('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), pv = /* @__PURE__ */ O('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), gv = /* @__PURE__ */ O('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), mv = /* @__PURE__ */ O('<button class="link svelte-zne36e">Clear all</button>'), bv = /* @__PURE__ */ O("<div><!> <!></div>"), _v = /* @__PURE__ */ O('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), wv = /* @__PURE__ */ O('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), yv = /* @__PURE__ */ O('<button role="radio" data-item=""> </button>'), xv = /* @__PURE__ */ O('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), kv = /* @__PURE__ */ O('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Sv = /* @__PURE__ */ O('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Ev = /* @__PURE__ */ O('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Mv = /* @__PURE__ */ O('<button class="menu go">Stack these</button>'), Tv = /* @__PURE__ */ O('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Av = /* @__PURE__ */ O('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Rv = /* @__PURE__ */ O('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Pv = /* @__PURE__ */ O('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Cv(e, t) {
  St(t, !0);
  const r = (Y, de = Ht, Se) => {
    let _e = /* @__PURE__ */ Ao(() => Lc(Se?.(), !1));
    var Ee = hv();
    let Ie;
    var $e = h(Ee);
    {
      var ot = (Be) => {
        var lt = on();
        q(() => I(lt, n(ke))), S(Be, lt);
      }, We = (Be) => {
        var lt = fv(), oe = b(et(lt));
        {
          var wt = (Nt) => {
            var Pt = dv(), Gt = h(Pt);
            q(() => I(Gt, n(G))), S(Nt, Pt);
          };
          $(oe, (Nt) => {
            n(G) && Nt(wt);
          });
        }
        S(Be, lt);
      }, at = (Be) => {
        var lt = on();
        q(() => I(lt, c().on ? "Stacks" : "Stacks off")), S(Be, lt);
      };
      $($e, (Be) => {
        de() === "sort" ? Be(ot) : de() === "filters" ? Be(We, 1) : Be(at, -1);
      });
    }
    q(() => {
      Ie = je(Ee, 1, "menu svelte-zne36e", null, Ie, { open: n(Q) === de(), on: n(_e) }), he(Ee, "aria-expanded", n(Q) === de());
    }), J("click", Ee, (Be) => Te(de(), Be)), S(Y, Ee);
  };
  let a = ue(t, "facets", 3, null), s = ue(t, "filters", 19, () => ({})), o = ue(t, "sort", 3, "newest"), l = ue(t, "dates", 3, null), c = ue(t, "stacking", 19, () => ({ on: !1, level: null })), i = ue(t, "total", 3, null), u = ue(t, "tiles", 3, null), d = ue(t, "stacked", 3, null), v = ue(t, "loading", 3, !1), f = ue(t, "day", 3, null), g = ue(t, "selecting", 3, !1), m = ue(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ue(t, "onfilter", 3, () => {
  }), p = ue(t, "onsort", 3, () => {
  }), x = ue(t, "ondates", 3, () => {
  }), k = ue(t, "onstack", 3, () => {
  }), R = ue(t, "onzoom", 3, () => {
  }), T = ue(t, "onclear", 3, () => {
  }), E = ue(t, "onday", 3, () => {
  }), L = ue(t, "onleaveday", 3, () => {
  }), P = ue(t, "onselecting", 3, () => {
  }), H = ue(t, "oncopy", 3, () => {
  }), j = ue(t, "ondeselect", 3, () => {
  }), C = ue(t, "onstackthese", 3, null), B = ue(t, "fixing", 3, !1), W = ue(t, "ontriage", 3, () => {
  }), Q = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Z = /* @__PURE__ */ V(null), xe = /* @__PURE__ */ V(0), ce = /* @__PURE__ */ V(null);
  const me = /* @__PURE__ */ F(() => u() ?? i()), se = /* @__PURE__ */ F(() => c().on ? d() ?? 0 : 0), we = ({ options: Y }) => Y.length > 1 || Y.length === 1 && Y[0].count < a().total, ge = /* @__PURE__ */ F(() => (a()?.dimensions ?? []).filter((Y) => we(Y) || s()[Y.name]?.length)), ne = /* @__PURE__ */ F(() => a()?.sorts ?? []), ke = /* @__PURE__ */ F(() => n(ne).find((Y) => Y.value === o())?.label ?? o()), G = /* @__PURE__ */ F(() => Object.values(s()).reduce((Y, de) => Y + de.length, 0)), ve = /* @__PURE__ */ F(() => n(ge).flatMap((Y) => (s()[Y.name] ?? []).map((de) => ({
    dimension: Y.name,
    value: de,
    title: Y.title,
    label: Y.options.find((Se) => Se.value === de)?.label ?? String(de)
  }))));
  function Le(Y) {
    _()(Y.dimension, s()[Y.dimension].filter((de) => de !== Y.value));
  }
  let ae = /* @__PURE__ */ V(!1);
  const be = /* @__PURE__ */ F(() => n(Q) === "filters" ? n(ae) : n(ve).length > 0), De = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ge = /* @__PURE__ */ F(() => Math.min(De[n(Q)] ?? 0, n(xe))), ye = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(ce)?.offsetLeft ?? 0) - 13, n(xe) - n(Ge))));
  function Te(Y, de) {
    w(ce, de.currentTarget, !0), w(ae, n(ve).length > 0), w(Q, n(Q) === Y ? "" : Y, !0);
  }
  function X() {
    w(Q, ""), n(ce)?.focus({ preventScroll: !0 });
  }
  function Oe(Y) {
    Y.key === "Escape" && n(Q) && X();
  }
  function qe(Y) {
    n(Q) && !Y.target.closest(".popover, [aria-haspopup]") && w(Q, "");
  }
  function tt(Y) {
    n(Q) && !Y.target.closest(".popover, [aria-haspopup]") && w(Q, "");
  }
  At(() => {
    f()?.day, w(Q, "");
  }), An(() => {
    const Y = new ResizeObserver(([de]) => {
      const Se = Math.round(de.borderBoxSize?.[0]?.blockSize ?? de.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Se + "px");
    });
    return Y.observe(n(Z)), () => {
      Y.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Xe = Pv();
  zt("keydown", fn, Oe), zt("pointerdown", fn, qe), zt("focusin", fn, tt);
  var ze = et(Xe), He = h(ze), pe = h(He);
  let Ne;
  var Pe = h(pe), Ye = h(Pe), Ve = h(Ye), Ke = b(Ye, 2), it = h(Ke), gt = b(Ke, 2);
  {
    var nt = (Y) => {
      var de = vv(), Se = b(et(de), 2), _e = h(Se), Ee = b(Se, 2), Ie = h(Ee);
      q(
        ($e) => {
          I(_e, $e), I(Ie, n(se) === 1 ? "stack" : "stacks");
        },
        [() => ht(n(se))]
      ), S(Y, de);
    };
    $(gt, (Y) => {
      n(se) && Y(nt);
    });
  }
  ln(pe, (Y) => un?.(Y));
  var mt = b(He, 2), kt = h(mt);
  let ut;
  var bt = h(kt);
  {
    var z = (Y) => {
      var de = pv(), Se = et(de), _e = h(Se), Ee = b(Se, 2), Ie = h(Ee), $e = b(Ie, 2), ot = h($e), We = b($e, 2), at = b(Ee, 2), Be = h(at);
      r(Be, () => "stacks", () => !c().on);
      var lt = b(Be, 2);
      Tl(lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var oe = b(lt, 2);
      wo(oe, {}), q(
        (wt, Nt, Pt) => {
          he(Ie, "title", wt), Ie.disabled = !f().previous, I(ot, Nt), he(We, "title", Pt), We.disabled = !f().next;
        },
        [
          () => f().previous ? Ir(f().previous) : "No earlier photos",
          () => Ir(f().day),
          () => f().next ? Ir(f().next) : "No later photos"
        ]
      ), J("click", _e, () => L()()), J("click", Ie, () => E()(f().previous)), J("click", We, () => E()(f().next)), S(Y, de);
    }, U = (Y) => {
      var de = _v(), Se = et(de), _e = h(Se);
      r(_e, () => "sort");
      var Ee = b(_e, 2);
      r(Ee, () => "filters", () => n(G) > 0);
      var Ie = b(Ee, 2);
      r(Ie, () => "stacks", () => !c().on);
      var $e = b(Ie, 2);
      let ot;
      var We = b($e, 2);
      {
        var at = (Pt) => {
          var Gt = bv();
          let hn;
          var Dt = h(Gt);
          pt(Dt, 17, () => n(ve), (te) => te.dimension + " " + te.value, (te, Ce) => {
            var Fe = gv(), ct = h(Fe), Bt = h(ct);
            q(() => {
              he(Fe, "title", `${n(Ce).title ?? ""}: ${n(Ce).label ?? ""}`), he(Fe, "aria-label", `Remove ${n(Ce).title ?? ""}: ${n(Ce).label ?? ""}`), I(Bt, n(Ce).label);
            }), J("click", Fe, () => Le(n(Ce))), S(te, Fe);
          });
          var It = b(Dt, 2);
          {
            var Xt = (te) => {
              var Ce = mv();
              J("click", Ce, () => T()()), S(te, Ce);
            };
            $(It, (te) => {
              n(ve).length > 1 && te(Xt);
            });
          }
          q(() => hn = je(Gt, 1, "chips svelte-zne36e", null, hn, { waiting: !n(be) })), S(Pt, Gt);
        };
        $(We, (Pt) => {
          (n(ve).length || n(be)) && Pt(at);
        });
      }
      var Be = b(Se, 2), lt = h(Be);
      Tl(lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var oe = b(lt, 2);
      wo(oe, {});
      var wt = b(oe, 2);
      let Nt;
      q(() => {
        ot = je($e, 1, "menu svelte-zne36e", null, ot, { on: g() }), he($e, "aria-checked", g()), Nt = je(wt, 1, "menu round svelte-zne36e", null, Nt, { open: n(Q) === "more" }), he(wt, "aria-expanded", n(Q) === "more");
      }), J("click", $e, () => P()(!g())), J("click", wt, (Pt) => Te("more", Pt)), S(Y, de);
    };
    $(bt, (Y) => {
      f() ? Y(z) : Y(U, -1);
    });
  }
  ln(kt, (Y) => un?.(Y));
  var le = b(kt, 2);
  {
    var Re = (Y) => {
      os(Y, {
        label: "Sort",
        get left() {
          return n(ye);
        },
        get width() {
          return n(Ge);
        },
        children: (de, Se) => {
          var _e = kv(), Ee = et(_e);
          pt(Ee, 23, () => n(ne), (ot) => ot.value, (ot, We, at) => {
            var Be = wv();
            let lt;
            var oe = h(Be), wt = h(oe);
            q(() => {
              lt = je(Be, 1, "item svelte-zne36e", null, lt, {
                pair: n(at) > 0 && n(at) % 2 === 0,
                on: n(We).value === o()
              }), he(Be, "aria-checked", n(We).value === o()), he(Be, "data-current", n(We).value === o()), I(wt, n(We).label);
            }), J("click", Be, () => {
              p()(n(We).value), X();
            }), S(ot, Be);
          });
          var Ie = b(Ee, 2);
          {
            var $e = (ot) => {
              var We = xv(), at = b(h(We), 2);
              pt(at, 21, () => Ui, (Be) => Be.value, (Be, lt) => {
                var oe = yv();
                let wt;
                var Nt = h(oe);
                q(() => {
                  wt = je(oe, 1, "segment", null, wt, { on: n(lt).value === l() }), he(oe, "aria-checked", n(lt).value === l()), I(Nt, n(lt).label);
                }), J("click", oe, () => x()(n(lt).value)), S(Be, oe);
              }), S(ot, We);
            };
            $(Ie, (ot) => {
              l() !== null && ot($e);
            });
          }
          S(de, _e);
        },
        $$slots: { default: !0 }
      });
    }, Je = (Y) => {
      os(Y, {
        label: "Filters",
        get left() {
          return n(ye);
        },
        get width() {
          return n(Ge);
        },
        children: (de, Se) => {
          Dh(de, {
            get dimensions() {
              return n(ge);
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
    }, Ue = (Y) => {
      os(Y, {
        label: "Stacks",
        get left() {
          return n(ye);
        },
        get width() {
          return n(Ge);
        },
        children: (de, Se) => {
          {
            let _e = /* @__PURE__ */ F(() => a()?.stacking), Ee = /* @__PURE__ */ F(() => !v() && i() !== null && i() === u());
            Gh(de, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(_e);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Ee);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ze = (Y) => {
      os(Y, {
        label: "More",
        get left() {
          return n(ye);
        },
        get width() {
          return n(Ge);
        },
        children: (de, Se) => {
          var _e = Sv(), Ee = h(_e), Ie = b(Ee, 2);
          J("click", Ee, () => location.assign("/add")), J("click", Ie, () => W()()), S(de, _e);
        },
        $$slots: { default: !0 }
      });
    };
    $(le, (Y) => {
      n(Q) === "sort" ? Y(Re) : n(Q) === "filters" ? Y(Je, 1) : n(Q) === "stacks" ? Y(Ue, 2) : n(Q) === "more" && Y(Ze, 3);
    });
  }
  yn(ze, (Y) => w(Z, Y), () => n(Z));
  var D = b(ze, 2);
  {
    var ie = (Y) => {
      var de = Rv(), Se = h(de);
      {
        var _e = (Ie) => {
          var $e = Tv(), ot = et($e), We = h(ot), at = h(We), Be = b(We, 2), lt = h(Be), oe = b(Be, 2);
          {
            var wt = (Dt) => {
              var It = Ev(), Xt = b(et(It), 2), te = h(Xt), Ce = b(Xt, 2), Fe = h(Ce);
              q(
                (ct) => {
                  I(te, ct), I(Fe, m().stacks === 1 ? "stack" : "stacks");
                },
                [() => ht(m().stacks)]
              ), S(Dt, It);
            };
            $(oe, (Dt) => {
              m().stacks && Dt(wt);
            });
          }
          var Nt = b(ot, 2);
          {
            var Pt = (Dt) => {
              var It = Mv();
              q(() => It.disabled = B()), J("click", It, () => C()()), S(Dt, It);
            };
            $(Nt, (Dt) => {
              C() && Dt(Pt);
            });
          }
          var Gt = b(Nt, 2), hn = b(Gt, 2);
          q(
            (Dt) => {
              I(at, Dt), I(lt, m().photos === 1 ? "photo" : "photos");
            },
            [() => ht(m().photos)]
          ), J("click", Gt, () => H()()), J("click", hn, () => j()()), S(Ie, $e);
        }, Ee = (Ie) => {
          var $e = Av(), ot = b(et($e), 2);
          J("click", ot, () => P()(!1)), S(Ie, $e);
        };
        $(Se, (Ie) => {
          m().photos ? Ie(_e) : Ie(Ee, -1);
        });
      }
      ln(de, (Ie) => un?.(Ie)), Br(1, de, () => ys, () => ({ duration: 180 })), Br(2, de, () => ys, () => ({ duration: 120 })), S(Y, de);
    };
    $(D, (Y) => {
      g() && !f() && Y(ie);
    });
  }
  q(
    (Y) => {
      Ne = je(pe, 1, "glass lifts tally svelte-zne36e", null, Ne, { paired: c().on, loading: v() }), he(pe, "aria-busy", v()), I(Ve, Y), I(it, n(me) === 1 ? "photo" : "photos"), ut = je(kt, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: n(be) });
    },
    [() => n(me) === null ? "…" : ht(n(me))]
  ), qr(mt, "clientWidth", (Y) => w(xe, Y)), S(e, Xe), Et();
}
Lt(["click"]);
const Lv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Al = "That photo is no longer in the library.", Rl = "The file for that photo is not where it should be.", Ov = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Al,
  "/api/reveal 404": Al,
  "/api/reveal 403": Rl,
  "/api/reveal 409": Rl
};
function zv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Lv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Ov[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Nv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Iv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Nv } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = jv(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, m = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, k = (m - p) * f, R = (_ - x) * g, T = t.width / r.width, E = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + R * R)) : o,
    easing: l,
    css: (L, P) => {
      var H = P * k, j = P * R, C = L + P * T, B = L + P * E;
      return `transform: ${i} translate(${H}px, ${j}px) scale(${C}, ${B});`;
    }
  };
}
function jv(e) {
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
function Fv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Dv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Bv(e) {
  return { action: "remove", photos: [e.s] };
}
function qv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Hv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Yv = 25;
function Pl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = la(o) * r;
    s + Yt + l > t && (a.push([]), s = -Yt), a.at(-1).push(l), s += Yt + l;
  }
  return a;
}
function Cl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(la)));
  const o = (d) => {
    const v = Pl(e, t, d).length;
    return v * d + Yt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Yv && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Pl(e, t, a), c = (d) => d.reduce((v, f) => v + f, 0) + Yt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Yt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = i;
    return d.map((g) => {
      const m = {
        x: Math.round(f),
        y: Math.round(u + v * (a + Yt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + Yt, m;
    });
  });
}
function Ll(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Kv(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Ws = (e) => {
  var t = Uv();
  S(e, t);
};
var Uv = /* @__PURE__ */ On('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Wv = /* @__PURE__ */ O('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Gv = /* @__PURE__ */ O('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Xv = /* @__PURE__ */ O('<div class="picture svelte-5g1i2z"><!></div>'), Vv = /* @__PURE__ */ O('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Zv = /* @__PURE__ */ O('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Jv = /* @__PURE__ */ O('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Qv = /* @__PURE__ */ O("<div><!> <!></div>"), $v = /* @__PURE__ */ O('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), ep = /* @__PURE__ */ O('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), tp = /* @__PURE__ */ O('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), np = /* @__PURE__ */ O('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), rp = /* @__PURE__ */ O('<button class="reset svelte-5g1i2z" type="button"> </button>'), ap = /* @__PURE__ */ O('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function sp(e, t) {
  St(t, !0);
  const r = (te, Ce = Ht) => {
    var Fe = Wv(), ct = et(Fe), Bt = b(ct, 2);
    let Vt;
    q(
      (Yn) => {
        he(ct, "src", `/t/${Ce().s ?? ""}.webp`), he(Bt, "src", `/d/${Ce().s ?? ""}.webp`), he(Bt, "decoding", n(se) >= 0 ? "sync" : "async"), Vt = je(Bt, 1, "svelte-5g1i2z", null, Vt, Yn);
      },
      [() => ({ loaded: n(Q).has(Ce().id) })]
    ), zt("load", Bt, () => w(Q, new Set(n(Q)).add(Ce().id), !0)), S(te, Fe);
  };
  let a = ue(t, "frames", 19, () => []), s = ue(t, "cover", 3, null), o = ue(t, "origin", 3, null), l = ue(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = ue(t, "caption", 3, async () => null), i = ue(t, "onsameday", 3, null), u = ue(t, "name", 3, null), d = ue(t, "onfix", 3, () => {
  }), v = ue(t, "fixing", 3, !1), f = ue(t, "still", 3, !1), g = ue(t, "back", 3, !1), m = ue(t, "forward", 3, !1), _ = ue(t, "onstep", 3, () => {
  }), p = ue(t, "onreveal", 3, () => {
  }), x = ue(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ V(Mt(document.documentElement.clientWidth)), R = /* @__PURE__ */ V(Mt(document.documentElement.clientHeight));
  const T = 84, E = 44, L = /* @__PURE__ */ F(() => n(k) < 640), P = /* @__PURE__ */ F(() => n(L) ? 64 : 28), H = /* @__PURE__ */ F(() => n(L) ? 12 : 72), j = /* @__PURE__ */ F(() => a().length > 1), C = /* @__PURE__ */ F(() => n(j) ? `${a().length} photos in this stack` : "One photo"), B = /* @__PURE__ */ F(() => a().findIndex((te) => te.id === s()));
  let W = /* @__PURE__ */ V(null), Q = /* @__PURE__ */ V(Mt(/* @__PURE__ */ new Set()));
  const Z = /* @__PURE__ */ F(() => Math.max(0, n(k) - n(H) * 2)), xe = /* @__PURE__ */ F(() => Math.max(0, n(R) - n(P) - T)), ce = /* @__PURE__ */ F(() => Cl(a(), n(Z), n(xe)));
  let me = /* @__PURE__ */ V(null);
  const se = /* @__PURE__ */ F(() => Kv(a(), n(me))), we = /* @__PURE__ */ F(() => n(ce).map((te, Ce) => Ce === n(se) ? Cl([a()[Ce]], n(Z), n(xe))[0] : te)), ge = /* @__PURE__ */ F(() => n(se) >= 0 ? `${n(se) + 1} of ${a().length}` : `${a().length} photos`), ne = /* @__PURE__ */ F(() => a()[n(se) >= 0 ? n(se) : Math.max(0, n(B))]);
  function ke(te, Ce, Fe) {
    const ct = te.id === s() || Fe === n(se) ? o() : l().get(te.id);
    return ct ? Ll(
      {
        x: ct.left - n(H),
        y: ct.top - n(ve) - n(P),
        w: ct.width,
        h: ct.height
      },
      Ce
    ) : null;
  }
  let G = window.scrollY, ve = /* @__PURE__ */ V(0);
  At(() => {
    o(), G = window.scrollY;
  });
  let Le = /* @__PURE__ */ V(null);
  const ae = /* @__PURE__ */ F(() => n(ne)?.id);
  At(() => {
    const te = n(ae);
    let Ce = !0;
    const Fe = setTimeout(
      async () => {
        const ct = await c()(te);
        Ce && w(Le, ct, !0);
      },
      90
    );
    return () => {
      Ce = !1, clearTimeout(Fe);
    };
  });
  const be = 220, De = 110, Ge = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ye = /* @__PURE__ */ V(null), Te = null, X = 0;
  const Oe = (te) => n(W)?.querySelectorAll(".frame")[te];
  function qe() {
    Te?.cancel(), Te = null, w(ye, null);
  }
  async function tt(te, Ce) {
    const Fe = n(W).querySelector(".frames").getBoundingClientRect(), ct = Oe(te).getBoundingClientRect();
    if (qe(), w(me, Ce, !0), Ge() || (w(ye, a()[te].id, !0), await Dr(), !n(
      W
      // closed meanwhile
    ))) return;
    const Bt = {
      x: ct.left - Fe.left,
      y: ct.top - Fe.top,
      w: ct.width,
      h: ct.height
    }, Vt = Oe(te)?.animate({ transform: [Ll(Bt, n(we)[te]) ?? "none", "none"] }, {
      duration: be,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return qe();
    Te = Vt, Vt.onfinish = () => Te === Vt && qe();
  }
  let Xe = !1;
  function ze(te, Ce) {
    n(it) || (Xe = Ce, tt(te, { id: a()[te].id, at: te }), n(W).focus({ preventScroll: !0 }));
  }
  async function He() {
    const te = n(se);
    await tt(te, null), Xe && n(W) && Oe(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function pe(te) {
    const Ce = n(se) + te;
    Ce < 0 || Ce >= a().length || (qe(), w(me, { id: a()[Ce].id, at: Ce }, !0));
  }
  At(() => {
    n(se), a().length < 2 && w(me, null), Dr().then(() => {
      document.activeElement === document.body && n(W)?.focus({ preventScroll: !0 });
    });
  });
  const Ne = 1600;
  let Pe = /* @__PURE__ */ V(!1), Ye = 0;
  function Ve() {
    w(Pe, !1), clearTimeout(Ye), Ye = setTimeout(() => w(Pe, !0), Ne);
  }
  const Ke = 220;
  let it = /* @__PURE__ */ V(!1), gt = 0;
  function nt() {
    n(it) || (qe(), w(ve, window.scrollY - G), w(it, !0), gt = setTimeout(x(), Ke));
  }
  function mt(te, Ce = !1) {
    if (n(it)) return;
    if (n(se) < 0) {
      _()(te, Ce);
      return;
    }
    const Fe = performance.now();
    Ce && Fe - X < De || (X = Fe, pe(te));
  }
  function kt(te) {
    const Ce = [...n(W).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), Fe = Ce.indexOf(document.activeElement), ct = Fe >= 0 || document.activeElement === n(W);
    (te.shiftKey ? Fe > 0 : ct && Fe < Ce.length - 1) || (te.preventDefault(), Ce.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function ut(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        kt(te);
        return;
      }
      if (te.key === "Escape") {
        n(se) >= 0 && !n(it) ? He() : nt();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === n(W)) {
        if (te.preventDefault(), te.repeat || !n(j)) return;
        n(se) >= 0 ? He() : ze(Math.max(0, n(B)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), mt(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function bt(te) {
    te.button !== 0 || !n(W).contains(te.target) || te.target.closest(".frame, .lane, .actions") || nt();
  }
  An(() => (n(W)?.focus(), Ve(), () => {
    Te?.cancel(), clearTimeout(Ye), clearTimeout(gt);
  }));
  var z = ap();
  zt("keydown", fn, ut), zt("pointerdown", fn, bt), zt("pointermove", fn, Ve);
  let U;
  Rt(z, "", {}, { "--leave": "220ms" });
  var le = h(z);
  let Re, Je;
  pt(le, 31, a, (te) => te.id, (te, Ce, Fe) => {
    var ct = Qv();
    let Bt, Vt;
    var Yn = h(ct);
    {
      var nr = (Ct) => {
        var jt = Gv(), Rn = h(jt);
        r(Rn, () => n(Ce)), q(() => he(jt, "aria-label", n(Fe) === n(se) ? "Back to the whole stack" : `Enlarge photo ${n(Fe) + 1} of ${a().length}${n(Fe) === n(B) ? ", the cover" : ""}`)), J("click", jt, (Tr) => n(Fe) === n(se) ? He() : ze(n(Fe), Tr.detail === 0)), S(Ct, jt);
      }, Hr = (Ct) => {
        var jt = Xv(), Rn = h(jt);
        r(Rn, () => n(Ce)), S(Ct, jt);
      };
      $(Yn, (Ct) => {
        n(j) ? Ct(nr) : Ct(Hr, -1);
      });
    }
    var Tt = b(Yn, 2);
    {
      var rr = (Ct) => {
        var jt = Jv();
        let Rn;
        var Tr = h(jt);
        {
          var Yr = (gn) => {
            var Kn = Vv(), Rr = h(Kn);
            Ws(Rr), S(gn, Kn);
          }, ca = (gn) => {
            var Kn = Zv(), Rr = h(Kn);
            Ws(Rr), J("click", Kn, () => d()("cover", n(Ce))), S(gn, Kn);
          };
          $(Tr, (gn) => {
            n(Fe) === n(B) ? gn(Yr) : gn(ca, -1);
          });
        }
        var Ar = b(Tr, 2);
        q(() => Rn = je(jt, 1, "tools svelte-5g1i2z", null, Rn, {
          small: n(we)[n(Fe)].w < 264,
          tiny: n(we)[n(Fe)].w < 130
        })), J("click", Ar, () => d()("remove", n(Ce))), S(Ct, jt);
      };
      $(Tt, (Ct) => {
        n(j) && u() && Ct(rr);
      });
    }
    q(
      (Ct, jt) => {
        Bt = je(ct, 1, "frame svelte-5g1i2z", null, Bt, Ct), Vt = Rt(ct, "", Vt, jt);
      },
      [
        () => ({
          cover: n(Fe) === n(B),
          large: n(Fe) === n(se),
          top: n(Ce).id === n(ye),
          flies: n(Fe) === n(B) || l().has(n(Ce).id) || n(it) && n(Fe) === n(se)
        }),
        () => ({
          left: `${n(we)[n(Fe)].x ?? ""}px`,
          top: `${n(we)[n(Fe)].y ?? ""}px`,
          width: `${n(we)[n(Fe)].w ?? ""}px`,
          height: `${n(we)[n(Fe)].h ?? ""}px`,
          "--flight": ke(n(Ce), n(we)[n(Fe)], n(Fe))
        })
      ]
    ), cd(ct, () => Iv, () => ({ duration: n(se) >= 0 || Ge() ? 0 : 220 })), S(te, ct);
  });
  var Ue = b(le, 2);
  let Ze;
  var D = h(Ue);
  {
    var ie = (te) => {
      var Ce = $v(), Fe = h(Ce);
      q(() => I(Fe, n(ge))), S(te, Ce);
    };
    $(D, (te) => {
      n(j) && te(ie);
    });
  }
  var Y = b(D, 2), de = h(Y), Se = b(Y, 2);
  {
    var _e = (te) => {
      var Ce = ep(), Fe = et(Ce);
      let ct;
      var Bt = h(Fe);
      Ws(Bt);
      var Vt = b(Bt, 1, !0), Yn = b(Fe, 2), nr = h(Yn);
      q(() => {
        ct = je(Fe, 1, "crown svelte-5g1i2z", null, ct, { on: n(se) === n(B) }), he(Fe, "aria-disabled", n(se) === n(B)), I(Vt, n(se) === n(B) ? "Cover" : "Make cover"), I(nr, n(L) ? "Take out" : "Take out of stack");
      }), J("click", Fe, () => n(se) !== n(B) && d()("cover", n(ne))), J("click", Yn, () => d()("remove", n(ne))), S(te, Ce);
    }, Ee = (te) => {
      var Ce = tp(), Fe = b(h(Ce)), ct = h(Fe);
      q(
        (Bt) => {
          Ce.disabled = !n(Le)?.day, I(ct, Bt);
        },
        [() => n(Le)?.day ? ht(n(Le).count) : ""]
      ), J("click", Ce, () => i()(s())), S(te, Ce);
    };
    $(Se, (te) => {
      n(se) >= 0 && u() ? te(_e) : i() && te(Ee, 1);
    });
  }
  var Ie = b(Se, 2);
  {
    var $e = (te) => {
      var Ce = np();
      q(() => he(Ce, "title", n(j) && n(se) < 0 ? "Show the cover in its folder" : null)), J("click", Ce, () => p()(n(ne))), S(te, Ce);
    };
    $(Ie, (te) => {
      n(L) && n(se) >= 0 || te($e);
    });
  }
  var ot = b(Ie, 2);
  {
    var We = (te) => {
      var Ce = rp(), Fe = h(Ce);
      q(() => I(Fe, n(j) ? "Reset stack" : "Put back in stack")), J("click", Ce, () => d()("reset")), S(te, Ce);
    }, at = /* @__PURE__ */ F(() => n(se) < 0 && u() && (n(j) || Hv(u())));
    $(ot, (te) => {
      n(at) && te(We);
    });
  }
  ln(Ue, (te) => un?.(te));
  var Be = b(Ue, 2);
  let lt, oe;
  var wt = h(Be);
  ln(wt, (te) => un?.(te));
  var Nt = b(Be, 2);
  let Pt, Gt;
  var hn = h(Nt);
  ln(hn, (te) => un?.(te));
  var Dt = b(Nt, 2);
  let It;
  var Xt = h(Dt);
  ln(Xt, (te) => un?.(te)), yn(z, (te) => w(W, te), () => n(W)), q(
    (te) => {
      U = je(z, 1, "glass pane svelte-5g1i2z", null, U, {
        resting: n(Pe),
        leaving: n(it),
        still: f(),
        fixing: v()
      }), he(z, "aria-label", n(C)), Re = je(le, 1, "frames svelte-5g1i2z", null, Re, { one: n(se) >= 0, moving: n(ye) !== null }), Je = Rt(le, "", Je, { inset: `${n(P) ?? ""}px ${n(H) ?? ""}px 84px` }), Ze = je(Ue, 1, "glass actions svelte-5g1i2z", null, Ze, { narrow: n(L) }), I(de, te), lt = je(Be, 1, "lane svelte-5g1i2z", null, lt, { narrow: n(L) }), oe = Rt(Be, "", oe, {
        width: "44px",
        left: `${(n(L) ? n(H) : (n(H) - E) / 2) ?? ""}px`
      }), he(wt, "title", `${n(se) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(wt, "aria-label", n(se) >= 0 ? "Previous in this stack" : "Previous"), wt.disabled = n(se) >= 0 ? n(se) === 0 : !g(), Pt = je(Nt, 1, "lane svelte-5g1i2z", null, Pt, { narrow: n(L) }), Gt = Rt(Nt, "", Gt, {
        width: "44px",
        right: `${(n(L) ? n(H) : (n(H) - E) / 2) ?? ""}px`
      }), he(hn, "title", `${n(se) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(hn, "aria-label", n(se) >= 0 ? "Next in this stack" : "Next"), hn.disabled = n(se) >= 0 ? n(se) === a().length - 1 : !m(), It = Rt(Dt, "", It, {
        width: "44px",
        right: `${(n(L) ? n(H) : (n(H) - E) / 2) ?? ""}px`
      }), he(Xt, "title", n(se) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Le)?.day ? Ir(n(Le).day, n(L) ? "short" : "long") : ""
    ]
  ), J("click", wt, () => mt(-1)), J("click", hn, () => mt(1)), J("click", Xt, nt), qr(z, "clientWidth", (te) => w(k, te)), qr(z, "clientHeight", (te) => w(R, te)), S(e, z), Et();
}
Lt(["click"]);
var op = /* @__PURE__ */ O('<span class="err svelte-uzy12d"> </span>'), lp = /* @__PURE__ */ O('<span class="muted svelte-uzy12d"> </span>'), ip = /* @__PURE__ */ O(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), cp = /* @__PURE__ */ O('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function up(e, t) {
  St(t, !0);
  let r = /* @__PURE__ */ V(null), a = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await qt.probe(), !0);
    } catch (f) {
      w(s, String(f), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = cp(), c = h(l), i = h(c), u = b(c, 2);
  {
    var d = (f) => {
      var g = op(), m = h(g);
      q(() => I(m, n(s))), S(f, g);
    }, v = (f) => {
      var g = Qn(), m = et(g);
      {
        var _ = (x) => {
          var k = lp(), R = h(k);
          q(
            (T) => I(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), S(x, k);
        }, p = (x) => {
          var k = ip(), R = h(k), T = h(R), E = b(R, 2), L = h(E);
          q(
            (P) => {
              I(T, P), I(L, n(r).command);
            },
            [() => ht(n(r).worklist)]
          ), S(x, k);
        };
        $(m, (x) => {
          n(r).worklist === 0 ? x(_) : x(p, -1);
        });
      }
      S(f, g);
    };
    $(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  q(() => {
    c.disabled = n(a), I(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", c, o), S(e, l), Et();
}
Lt(["click"]);
var dp = /* @__PURE__ */ O("<button> </button>"), fp = /* @__PURE__ */ O('<p class="bad svelte-1xjbga"> </p>'), hp = /* @__PURE__ */ O('<p class="muted svelte-1xjbga"> </p>'), vp = /* @__PURE__ */ On('<path d="m3 8.5 3.2 3L13 4.5"></path>'), pp = /* @__PURE__ */ On('<path d="m4 4 8 8M12 4l-8 8"></path>'), gp = /* @__PURE__ */ On('<circle cx="8" cy="8"></circle>'), mp = /* @__PURE__ */ O('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), bp = /* @__PURE__ */ O('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), _p = /* @__PURE__ */ O(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), wp = /* @__PURE__ */ O('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function yp(e, t) {
  St(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(null);
  const i = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((G) => G.state === "failed"));
  At(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const G = await qt.rebuildStatus();
      w(a, G, !0), w(o, null), G.state === "done" && G.started_at !== n(c) && (w(c, G.started_at, !0), t.oncomplete?.());
    } catch (G) {
      w(o, String(G), !0);
    }
  }
  An(() => {
    v();
  }), At(() => {
    if (!n(i)) return;
    const G = setInterval(v, 700);
    return () => clearInterval(G);
  });
  async function f() {
    w(s, !0), w(o, null);
    try {
      w(a, await qt.rebuild(), !0);
    } catch (G) {
      w(o, String(G), !0);
    }
  }
  var g = wp(), m = et(g), _ = h(m), p = h(_), x = b(_, 2);
  {
    var k = (G) => {
      var ve = dp();
      let Le;
      var ae = h(ve);
      q(() => {
        Le = je(ve, 1, "link svelte-1xjbga", null, Le, { bad: n(a).state === "failed" }), I(ae, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", ve, () => w(s, !0)), S(G, ve);
    };
    $(x, (G) => {
      n(a) && n(a).state !== "idle" && G(k);
    });
  }
  var R = b(m, 2), T = h(R), E = h(T), L = h(E), P = b(E, 2);
  {
    var H = (G) => {
      var ve = fp(), Le = h(ve);
      q(() => I(Le, n(o))), S(G, ve);
    };
    $(P, (G) => {
      n(o) && G(H);
    });
  }
  var j = b(P, 2), C = h(j);
  {
    var B = (G) => {
      var ve = on();
      q(() => I(ve, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), S(G, ve);
    }, W = (G) => {
      var ve = on("The grid now matches your rules.");
      S(G, ve);
    }, Q = (G) => {
      var ve = on("This can take a few minutes. You can close this and it carries on.");
      S(G, ve);
    };
    $(C, (G) => {
      n(a)?.state === "failed" ? G(B) : n(a)?.state === "done" ? G(W, 1) : n(i) && G(Q, 2);
    });
  }
  var Z = b(j, 2);
  {
    var xe = (G) => {
      var ve = hp(), Le = h(ve);
      q(() => I(Le, n(a).error)), S(G, ve);
    };
    $(Z, (G) => {
      n(a)?.state === "failed" && G(xe);
    });
  }
  var ce = b(Z, 2);
  pt(ce, 21, () => n(a)?.steps ?? [], Xn, (G, ve) => {
    var Le = bp(), ae = h(Le), be = h(ae), De = h(be);
    {
      var Ge = (Ne) => {
        var Pe = vp();
        S(Ne, Pe);
      }, ye = (Ne) => {
        var Pe = pp();
        S(Ne, Pe);
      }, Te = (Ne) => {
        var Pe = gp();
        q(() => he(Pe, "r", n(ve).state === "running" ? 4 : 2)), S(Ne, Pe);
      };
      $(De, (Ne) => {
        n(ve).state === "done" ? Ne(Ge) : n(ve).state === "failed" ? Ne(ye, 1) : Ne(Te, -1);
      });
    }
    var X = b(ae, 2), Oe = h(X), qe = b(Oe), tt = h(qe), Xe = b(X, 2), ze = h(Xe), He = b(Xe, 2);
    {
      var pe = (Ne) => {
        var Pe = mp(), Ye = b(h(Pe), 2), Ve = h(Ye);
        q(
          (Ke) => {
            Pe.open = n(ve).state === "failed", I(Ve, Ke);
          },
          [() => n(ve).log.join(`
`)]
        ), S(Ne, Pe);
      };
      $(He, (Ne) => {
        n(ve).log.length && Ne(pe);
      });
    }
    q(() => {
      je(Le, 1, Io(n(ve).state), "svelte-1xjbga"), I(Oe, r[n(ve).name] ?? n(ve).name), I(tt, `, ${n(ve).state ?? ""}`), I(ze, n(ve).seconds === null ? "" : n(ve).seconds + " s");
    }), S(G, Le);
  });
  var me = b(ce, 2);
  {
    var se = (G) => {
      var ve = _p(), Le = b(h(ve), 6), ae = h(Le);
      q(() => I(ae, `python -m photolib.restore_state ${n(u) ?? ""}`)), S(G, ve);
    };
    $(me, (G) => {
      n(u) && G(se);
    });
  }
  var we = b(me, 2), ge = h(we), ne = h(ge), ke = b(ge, 2);
  hi(ke), yn(R, (G) => w(l, G), () => n(l)), q(() => {
    _.disabled = n(i), I(p, n(i) ? "Applying…" : "Apply to grid"), I(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), I(ne, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", _, f), zt("close", R, () => w(s, !1)), J("click", R, (G) => G.target === n(l) && w(s, !1)), J("click", ke, () => w(s, !1)), S(e, g), Et();
}
Lt(["click"]);
var xp = /* @__PURE__ */ O('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ol = /* @__PURE__ */ O("<option> </option>"), kp = /* @__PURE__ */ O('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Sp = /* @__PURE__ */ O('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Ep(e, t) {
  St(t, !0);
  let r = ue(t, "candidate", 3, null), a = ue(t, "saving", 3, !1), s = ue(t, "counts", 3, null), o = ue(t, "busy", 3, !1);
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
  ], c = {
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
  }, i = {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ F(() => r() ? c[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), m = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, E = Ln(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const L = `${ht(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${E})`;
    return T > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function _(T, E) {
    const L = { ...r(), [T]: E };
    if (T === "column") {
      const P = c[E] ?? ["="];
      P.includes(L.op) || (L.op = P[0]), L.value = d.has(E) ? 0 : "";
    }
    T === "op" && E === "is null" && (L.value = null), T === "value" && d.has(L.column) && (L.value = Number(E) || 0), t.onedit(L);
  }
  var p = Qn(), x = et(p);
  {
    var k = (T) => {
      var E = xp(), L = h(E), P = h(L), H = b(L, 2);
      q((j) => I(P, `Showing ${j ?? ""}.`), [() => xs(r()).toLowerCase()]), J("click", H, function(...j) {
        t.onclear?.apply(this, j);
      }), S(T, E);
    }, R = (T) => {
      var E = Sp(), L = h(E), P = h(L), H = h(P);
      H.value = H.__value = "exclude";
      var j = b(H);
      j.value = j.__value = "include";
      var C;
      as(P);
      var B = b(P, 2);
      pt(B, 21, () => l, Xn, (ye, Te) => {
        var X = Ol(), Oe = h(X), qe = {};
        q(() => {
          I(Oe, i[n(Te)]), qe !== (qe = n(Te)) && (X.value = (X.__value = n(Te)) ?? "");
        }), S(ye, X);
      });
      var W;
      as(B);
      var Q = b(B, 2);
      pt(Q, 21, () => n(v), Xn, (ye, Te) => {
        var X = Ol(), Oe = h(X), qe = {};
        q(() => {
          I(Oe, u[n(Te)]), qe !== (qe = n(Te)) && (X.value = (X.__value = n(Te)) ?? "");
        }), S(ye, X);
      });
      var Z;
      as(Q);
      var xe = b(Q, 2);
      {
        var ce = (ye) => {
          var Te = kp();
          q(() => Vr(Te, r().value ?? "")), J("input", Te, (X) => _("value", X.currentTarget.value)), S(ye, Te);
        };
        $(xe, (ye) => {
          n(f) && ye(ce);
        });
      }
      var me = b(xe, 2), se = h(me);
      se.value = se.__value = "end";
      var we = b(se);
      we.value = we.__value = "0";
      var ge;
      as(me);
      var ne = b(L, 2), ke = h(ne), G = h(ke), ve = h(G), Le = b(G, 2), ae = h(Le), be = b(ke, 2), De = h(be), Ge = b(be, 2);
      q(
        (ye, Te, X) => {
          C !== (C = r().decision ?? "exclude") && (P.value = (P.__value = r().decision ?? "exclude") ?? "", Ha(P, r().decision ?? "exclude")), W !== (W = r().column) && (B.value = (B.__value = r().column) ?? "", Ha(B, r().column)), Z !== (Z = r().op) && (Q.value = (Q.__value = r().op) ?? "", Ha(Q, r().op)), ge !== (ge = ye) && (me.value = (me.__value = ye) ?? "", Ha(me, ye)), I(ve, n(m)), he(Le, "title", Te), I(ae, X), be.disabled = a(), I(De, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Eh(r()),
          () => xs(r())
        ]
      ), J("change", P, (ye) => _("decision", ye.currentTarget.value)), J("change", B, (ye) => _("column", ye.currentTarget.value)), J("change", Q, (ye) => _("op", ye.currentTarget.value)), J("change", me, (ye) => _("at", ye.currentTarget.value)), J("click", be, function(...ye) {
        t.onconfirm?.apply(this, ye);
      }), J("click", Ge, function(...ye) {
        t.onclear?.apply(this, ye);
      }), S(T, E);
    };
    $(x, (T) => {
      r() && t.screen.rule === !1 ? T(k) : r() && T(R, 1);
    });
  }
  S(e, p), Et();
}
Lt(["click", "change", "input"]);
var Mp = /* @__PURE__ */ O('<span class="svelte-aof9c2"> </span>'), Tp = /* @__PURE__ */ O('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Ap = /* @__PURE__ */ O('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Rp = /* @__PURE__ */ O('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Pp(e, t) {
  St(t, !0);
  let r = ue(t, "rules", 19, () => []), a = ue(t, "unmatched", 3, null), s = ue(t, "busy", 3, !1);
  var o = Rp(), l = h(o), c = b(h(l));
  {
    var i = (_) => {
      var p = Mp(), x = h(p);
      q(() => I(x, r().length)), S(_, p);
    };
    $(c, (_) => {
      r().length && _(i);
    });
  }
  var u = b(l, 2), d = h(u), v = b(u, 2), f = h(v);
  pt(f, 19, r, (_) => _.id, (_, p, x) => {
    var k = Tp(), R = h(k), T = h(R), E = b(R, 2), L = h(E), P = b(E, 2);
    let H;
    var j = h(P), C = b(P, 2), B = h(C), W = b(C, 2), Q = h(W), Z = b(Q, 2), xe = b(Z, 2);
    q(
      (ce, me, se) => {
        I(T, n(x) + 1), he(E, "title", n(p).predicate), I(L, ce), H = je(P, 1, "dec svelte-aof9c2", null, H, { exclude: n(p).decision === "exclude" }), I(j, n(p).decision === "exclude" ? "Exclude" : "Keep"), I(B, `${me ?? ""} files · ${se ?? ""}`), Q.disabled = s() || n(x) === 0, he(Q, "aria-label", `Move rule ${n(x) + 1} up`), Z.disabled = s() || n(x) === r().length - 1, he(Z, "aria-label", `Move rule ${n(x) + 1} down`), xe.disabled = s(), he(xe, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => xs(n(p).term),
        () => ht(n(p).paths),
        () => Ln(n(p).bytes)
      ]
    ), J("click", Q, () => t.onmove(n(p), n(x) - 1)), J("click", Z, () => t.onmove(n(p), n(x) + 1)), J("click", xe, () => t.ondelete(n(p))), S(_, k);
  });
  var g = b(f, 2);
  {
    var m = (_) => {
      var p = Ap(), x = b(h(p), 6), k = h(x);
      q((R, T) => I(k, `${R ?? ""} files · ${T ?? ""}`), [
        () => ht(a().paths),
        () => Ln(a().bytes)
      ]), S(_, p);
    };
    $(g, (_) => {
      a() && _(m);
    });
  }
  q(() => I(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), S(e, o), Et();
}
Lt(["click"]);
function Es(e) {
  return e.k ?? e.s;
}
function ga(e) {
  const t = e.m ?? [e];
  return {
    key: Es(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Cp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Lp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Lp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function zl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Gs(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Op(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function zp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${hc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function hc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Np(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return zp(e) + `
` + r;
}
function Ip() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, v, f = null, g = !1, m = tr) {
      (!(u === a && d === s && f === o && g === l && m === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, c = m), e = i, !(a <= 0) && (r = xo(t, e, r, a, v, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = Mn(t, i, i);
      return u ? $n(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[vc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = Mn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, v) => jp({ rows: t, items: e, width: a, look: s }, i, u, d, v)
  };
}
function vc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function jp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = vc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = kr(e[d], t, r, a)[s - e[d].from], g = c ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const m = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: kr(e[v], t, r, a).reduce(
    (x, k) => m(k) < m(x) ? k : x
  ).index, goal: g };
  function p(x) {
    return Mn(e, x, x)[0];
  }
}
function Fp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: _, top: p }, x) => {
    if (!_) return;
    const k = _.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: _, top: p, end: Math.max(p, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const v = d ? s.find((_) => _.year === a) ?? s[0] : null, f = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((_) => {
    const p = { year: _.year, y: g, tall: u + (_ === v ? 12 * i : 0), slots: Array(12).fill(null) }, x = _ === v ? i : Math.max(0, u - i) / 12;
    for (const k of _.held) {
      const R = Number(k.day.slice(5, 7)) - 1, T = l ? 11 - R : R;
      p.slots[T] = { ...k, y: g + i + T * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: i, named: d, newest: l };
}
function Xs({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Dp = /* @__PURE__ */ O("<b> </b>"), Bp = /* @__PURE__ */ O("<div><span> </span> <!></div>"), qp = /* @__PURE__ */ O('<div role="presentation" aria-hidden="true"></div>');
function Hp(e, t) {
  St(t, !0);
  let r = ue(t, "months", 19, () => []), a = ue(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ V(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ V(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ V(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ F(() => Fp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ F(() => n(f).rungs), m = /* @__PURE__ */ F(() => n(c) === null || !n(g).length ? null : Xs(n(f), n(c))), _ = /* @__PURE__ */ F(() => {
    const B = Array.from({ length: 12 }, (W, Q) => Ad(`2001-${String(Q + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? B.reverse() : B;
  });
  At(() => {
    const B = n(o)?.slice(0, 4);
    if (n(i) || !B) return;
    const W = setTimeout(() => w(d, B, !0), s);
    return () => clearTimeout(W);
  });
  let p = null;
  At(() => {
    a() || !r().length || (p = null, en(k));
  });
  function x({ day: B, top: W }) {
    window.scrollTo(0, W), p = { day: B, y: window.scrollY }, k();
  }
  function k() {
    p?.y !== window.scrollY && (p = null);
    const B = p ? p.day : t.dayAt(window.scrollY);
    B !== void 0 && B?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, B, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  At(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), An(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const R = (B) => Math.max(0, Math.min(n(l), B.clientY - B.currentTarget.getBoundingClientRect().top));
  function T(B) {
    B.button !== 0 || !n(g).length || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), w(i, !0), w(c, R(B), !0), x(Xs(n(f), n(c))));
  }
  function E(B) {
    const W = n(c);
    w(c, R(B), !0), n(i) && n(c) !== W && x(Xs(n(f), n(c)));
  }
  function L(B) {
    w(i, !1), w(c, null), B.pointerType !== "mouse" && w(u, !1);
  }
  function P() {
    n(i) || (w(u, !1), w(c, null));
  }
  var H = qp();
  let j, C;
  pt(H, 21, () => r().length > 1 ? n(g) : [], (B) => B.year, (B, W) => {
    const Q = /* @__PURE__ */ F(() => n(o)?.startsWith(n(W).year));
    var Z = Bp();
    let xe, ce;
    var me = h(Z);
    let se;
    var we = h(me), ge = b(me, 2);
    pt(ge, 17, () => n(W).slots, Xn, (ne, ke, G) => {
      var ve = Dp();
      let Le;
      Rt(ve, "", {}, { "--slot": G + 1 });
      var ae = h(ve);
      q(
        (be) => {
          Le = je(ve, 1, "svelte-13u5rpl", null, Le, be), I(ae, n(ke) ? n(_)[G] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n(Q) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(m)?.day
          })
        ]
      ), S(ne, ve);
    }), q(
      (ne, ke) => {
        xe = je(Z, 1, "rung svelte-13u5rpl", null, xe, { open: n(f).named && n(W).year === n(d) }), ce = Rt(Z, "", ce, { "--y": `${n(W).y ?? ""}px` }), se = je(me, 1, "svelte-13u5rpl", null, se, ne), I(we, ke);
      },
      [
        () => ({
          here: n(Q),
          aim: n(m)?.day.startsWith(n(W).year)
        }),
        () => n(W).year.slice(2)
      ]
    ), S(B, Z);
  }), q(() => {
    j = je(H, 1, "edge svelte-13u5rpl", null, j, { using: n(u) }), he(H, "hidden", a()), C = Rt(H, "", C, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), zt("pointerenter", H, () => w(u, !0)), J("pointerdown", H, T), J("pointermove", H, E), J("pointerup", H, L), zt("pointercancel", H, L), zt("pointerleave", H, P), qr(H, "clientHeight", (B) => w(l, B)), S(e, H), Et();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const Yp = 1.25, Kp = 0.985, Up = 1.18, Wp = 1.12, So = 260, Vs = 26;
function Gp({ size: e, speed: t }, r, a) {
  const s = a / 1e3, o = Math.log(e / r), l = (t + Vs * o) * s, c = Math.exp(-Vs * s), i = (o + l) * c, u = (t - Vs * l) * c;
  return Math.abs(i) < 4e-4 && Math.abs(u) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(i), speed: u };
}
function Xp({ size: e, speed: t, target: r, drawn: a, still: s, jumped: o }) {
  if (a === r) return null;
  if (s || o) return r;
  const l = e * Math.exp(t * So / 2e3), c = e * Math.exp(t * So / 1e3);
  return e > a * Yp ? Math.max(e, Math.min(r, c)) : l < a * Kp ? Math.min(e / Up, c / 1.08) : null;
}
const Vp = (e, t) => Math.max(e / t, t / e) > Wp;
function Zp(e) {
  const t = Math.min(1, Math.max(0, e / So));
  return t * t * (3 - 2 * t);
}
function Jp({ middle: e, y: t, scale: r, whole: a, head: s, foot: o, vh: l }) {
  return Math.min(s, Math.max(l - o - a * r, t - e * r));
}
function Qp(e, t, r, a) {
  const s = (m, _) => {
    const p = m.rows[_];
    return kr(p, m.items, m.width, m.look).map(({ index: x, x: k, w: R, dy: T }) => ({
      index: x,
      x: k,
      y: p.top + T,
      w: R,
      h: p.height - T,
      top: p.top
    }));
  }, o = Mn(e.rows, ...r), l = Mn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = $p(e.rows, t.rows, c, i), v = [], f = (m, [_, p]) => m.top + m.height >= _ && m.top <= p;
  for (const [m, _] of u) {
    if (!f(e.rows[m], r) && !f(t.rows[_], a)) continue;
    const p = s(e, m), x = s(t, _), k = Math.max(p[0].index, x[0].index), R = Math.min(p[p.length - 1].index, x[x.length - 1].index), T = (E, L) => E[L - E[0].index];
    for (const E of p) {
      const { index: L } = E, P = L >= k && L <= R, H = L < k ? k : R, j = P ? T(x, L) : Nl(E, T(p, H), T(x, H));
      v.push({ index: L, a: E, b: j, fade: P ? 0 : -1 });
    }
    for (const E of x) {
      const { index: L } = E;
      if (L >= k && L <= R) continue;
      const P = L < k ? k : R;
      v.push({ index: L, a: Nl(E, T(x, P), T(p, P)), b: E, fade: 1 });
    }
  }
  const g = (m, _, p, x, k) => {
    const [R, T] = Eo(m.rows, c, i);
    for (let E = R; E <= T; E++) {
      if (x.has(E) || !f(m.rows[E], p)) continue;
      const L = eg(m, _, x, E);
      for (const P of s(m, E)) {
        const H = L(P);
        v.push({ index: P.index, a: k < 0 ? P : H, b: k < 0 ? H : P, fade: k });
      }
    }
  };
  return g(e, t, r, u, -1), g(t, e, a, d, 1), v;
}
function Eo(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const c = o + l >> 1;
      e[c].to <= s ? o = c + 1 : l = c;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function $p(e, t, r, a) {
  const [s, o] = Eo(e, r, a), [l, c] = Eo(t, r, a), i = [];
  for (let v = s, f = l; v <= o && f <= c; ) {
    const g = Math.min(e[v].to, t[f].to) - Math.max(e[v].from, t[f].from);
    g > 0 && i.push({ i: v, j: f, both: g }), e[v].to < t[f].to ? v++ : f++;
  }
  i.sort((v, f) => f.both - v.both);
  const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const { i: v, j: f } of i)
    u.has(v) || d.has(f) || (u.set(v, f), d.set(f, v));
  return { ofA: u, ofB: d };
}
function Nl(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function eg(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, v = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (f) => ({
    x: t.centre + (f.x - e.centre) * s,
    y: v + (f.y - c) * s,
    w: f.w * s,
    h: f.h * s,
    top: v + (f.top - c) * s
  });
}
const $r = 256, Il = $r * $r / 2, ma = 256, tg = 128, ng = 64, jl = 2, rg = 2, ag = 5e3, sg = 8, og = 16, lg = 4, ig = 5, Fl = 1, Dl = [4, 4, 4, 4, 3, 2], Zs = 21, cg = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, ug = 12, dg = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform vec3 from; // how much larger than packed, and how far across and down
uniform vec3 to;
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
  vec4 box = mix(
    vec4(here.xy * from.x + from.yz, here.zw * from.x),
    vec4(there.xy * to.x + to.yz, there.zw * to.x), turn);
  float drawn = mix(parts.x * from.x, parts.y * to.x, turn);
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
  seen = look.w < 0.0 ? 1.0 - turn : look.w > 0.0 ? turn : 1.0;
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, fg = `#version 300 es
#define SIDE ${$r}.0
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
  highp float most = max(length(across), length(down)) * SIDE;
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
function Bl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function ql(e, t, { x: r, y: a, w: s, h: o }) {
  return dc(e, t, s, o).map(({ rest: l }) => {
    const c = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - c,
      w: s * l.s,
      h: o * l.s,
      shown: c + 6
    };
  });
}
function hg(e, t, r, a, s) {
  const o = s ? r - t * (1 + Fl) : t * Fl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function vg(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, dg], [e.FRAGMENT_SHADER, fg]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function pg(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? vg(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, m = !1, _ = !1;
  a.useProgram(o);
  const p = (pe) => a.getUniformLocation(o, pe), x = p("size"), k = p("from"), R = p("to"), T = p("turn"), E = p("spread");
  a.uniform3f(k, 1, 0, 0);
  const L = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, L);
  for (const pe of Dl.keys())
    a.enableVertexAttribArray(pe), a.vertexAttribDivisor(pe, 1);
  a.enable(a.BLEND);
  const P = [];
  let H = 0, j = !1, C = 0, B = 0;
  function W() {
    for (; !_ && !m && !j && H < jl && H + P.length < jl + rg; ) {
      const pe = t.next(ng);
      if (!pe.length) break;
      for (const Ne of pe) d.add(Ne);
      Z(pe);
    }
    _ || H || P.length || (v.size && !m && !B && C < sg && (B = setTimeout(Q, ag * 2 ** Math.min(C++, 4))), t.idle());
  }
  function Q() {
    clearTimeout(B), B = 0, j = !1;
    for (const pe of v) d.delete(pe);
    v.clear(), W();
  }
  async function Z(pe) {
    H++;
    try {
      const Ne = await fetch("/g?s=" + pe.join("."));
      if (!Ne.ok) throw new Error(String(Ne.status));
      const Pe = new Uint8Array(await Ne.arrayBuffer()), Ye = pe.filter((Ve, Ke) => Pe[Ke] === 1);
      Ye.length && (P.push({ hashes: Ye, data: Pe.subarray(pe.length) }), C = 0), pe.forEach((Ve, Ke) => Pe[Ke] === 1 || v.add(Ve));
    } catch {
      for (const Ne of pe) v.add(Ne);
      j = !0;
    }
    H--, !_ && (P.length && me(), W());
  }
  const xe = [];
  let ce = 0;
  function me() {
    !ce && !_ && (ce = requestAnimationFrame(se));
  }
  function se() {
    if (ce = 0, _) return;
    for (; xe.length && a.getSyncParameter(xe[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(xe.shift());
    const pe = performance.now() + 2;
    let Ne = !1;
    for (; P.length && !m && xe.length < lg && performance.now() < pe; ) {
      const Pe = P[0], Ye = g % ma;
      if (Ye === 0 && !we()) break;
      const Ve = Math.min(og, Pe.hashes.length, ma - Ye);
      a.bindTexture(c, f[Math.floor(g / ma)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        Ye,
        $r,
        $r,
        Ve,
        l,
        Pe.data.subarray(0, Ve * Il)
      );
      for (const Ke of Pe.hashes.splice(0, Ve))
        u.set(Ke, g++), Le.has(Ke) && (ae = !0);
      Pe.data = Pe.data.subarray(Ve * Il), Pe.hashes.length || P.shift(), xe.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ne = !0;
    }
    m && (P.length = 0), Ne && t.arrived(), P.length && me(), W();
  }
  function we() {
    if (f.length >= tg)
      return m = !0, !1;
    const pe = a.createTexture();
    return a.bindTexture(c, pe), a.texStorage3D(c, 1, l, $r, $r, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(pe), m = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(pe), !0);
  }
  let ge = 0, ne = 0, ke = 0, G = 0, ve = !0;
  const Le = /* @__PURE__ */ new Set();
  let ae = !1, be = "";
  function De() {
    const pe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (pe === be && !ve) return !1;
    be = pe;
    const { rim: Ne, ink: Pe, drops: Ye, shine: Ve, dim: Ke } = cg[be];
    return a.uniform1f(p("px"), G), a.uniform4fv(p("rim"), Ne), a.uniform3fv(p("shadow"), Pe), a.uniform3fv(p("drops"), Ye), a.uniform1f(p("shine"), Ve), a.uniform1f(p("dim"), Ke), !0;
  }
  function Ge(pe, Ne, Pe) {
    Ne === ne && pe === ke && Pe === G || (ne = Ne, ke = pe, G = Pe, r.width = Math.round(pe * Pe), r.height = Math.round(Ne * Pe), r.style.width = pe + "px", r.style.height = Ne + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), ve = !0);
  }
  function ye({ rows: pe, items: Ne, width: Pe, look: Ye, top: Ve, upward: Ke, vh: it, whole: gt, between: nt }) {
    if (_ || Pe <= 0) return;
    const mt = window.devicePixelRatio || 1, kt = Math.min(it * ig, Math.ceil(gt), Math.floor(i / mt));
    if (r.hidden = kt <= 0, r.hidden) return;
    Ge(Pe, kt, mt), De() && (ve = !0);
    const ut = hg(Ve, it, ne, gt, Ke), bt = Ve - ge < it * (Ke ? 2 : 0.25) && ge > 0 || ge + ne - Ve - it < it * (Ke ? 0.25 : 2) && ge + ne < gt;
    if (!ve && (!bt || ut === ge)) return;
    ve = !1, ge = ut, r.style.transform = "translateY(" + ge + "px)", Le.clear(), ae = !1;
    const z = [], U = nt(ge, ge + ne);
    for (let Re = U ? U[0] : 0; U && Re <= U[1]; Re++) {
      const { top: Je, height: Ue } = pe[Re];
      for (const { index: Ze, x: D, w: ie, dy: Y } of kr(pe[Re], Ne, Pe, Ye)) {
        const de = { x: D, y: Je + Y, w: ie, h: Ue - Y };
        z.push({ index: Ze, a: de, b: de, fade: 0 });
      }
    }
    const le = Te(z, Ne, Ye, ge, ge);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, L), a.bufferData(a.ARRAY_BUFFER, le.data, a.STREAM_DRAW), X(le);
  }
  function Te(pe, Ne, Pe, Ye, Ve) {
    const Ke = G, it = [[], []];
    let gt = 0;
    const nt = (bt, z, U, le, Re, Je, Ue) => {
      let Ze = u.get(bt.s);
      Ze === void 0 && (Le.add(bt.s), Ze = u.get(z.s), bt = z);
      const D = Ze === void 0 ? 0 : Math.floor(Ze / ma), [ie, Y] = Bl(bt, le.w, le.h), [de, Se] = le === Re ? [ie, Y] : Bl(bt, Re.w, Re.h), _e = it[Ue ? 0 : 1][Math.max(0, Je)] ??= /* @__PURE__ */ new Map();
      let Ee = _e.get(D);
      Ee || _e.set(D, Ee = []), Ee.push(
        le.x * Ke,
        (le.y - Ye) * Ke,
        le.w * Ke,
        le.h * Ke,
        Re.x * Ke,
        (Re.y - Ve) * Ke,
        Re.w * Ke,
        Re.h * Ke,
        ie,
        Y,
        de,
        Se,
        Ze === void 0 ? -1 : Ze % ma,
        (Je < 0 ? 3 : 5) * Ke,
        Je,
        Ue,
        U[0],
        U[1],
        U[2],
        Math.min(le.shown ?? le.h, le.h) * Ke,
        Math.min(Re.shown ?? Re.h, Re.h) * Ke
      ), gt++;
    };
    for (const { index: bt, a: z, b: U, fade: le } of pe) {
      const Re = Ne[bt], Je = u.has(Re.s) ? [0, 0, 0] : t.colour(Re);
      if (!Je) {
        Le.add(Re.s);
        continue;
      }
      const Ue = ko(Pe, Re);
      if (nt(Re, Re, Je, z, U, Ue.length ? 0 : -1, le), !Ue.length) continue;
      const Ze = ql(Pe, Ue.length, z), D = z === U ? Ze : ql(Pe, Ue.length, U);
      Ue.forEach((ie, Y) => nt(ie, Re, Je, Ze[Y], D[Y], Y + 1, le));
    }
    for (const bt of it) bt.reverse();
    const mt = new Float32Array(gt * Zs);
    let kt = 0;
    for (const bt of it.flat())
      for (const z of bt?.values() ?? [])
        mt.set(z, kt), kt += z.length;
    const ut = it.map(
      (bt) => bt.filter(Boolean).map(
        (z) => [...z].map(([U, le]) => ({ texture: U, floats: le.length }))
      )
    );
    return { data: mt, passes: ut };
  }
  function X({ passes: pe }) {
    let Ne = 0;
    for (const Pe of pe)
      for (const Ye of Pe) {
        Pe.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, ug * G), Oe(Ne, Ye.reduce((Ve, { floats: Ke }) => Ve + Ke, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, 0);
        for (const { texture: Ve, floats: Ke } of Ye)
          a.bindTexture(c, f[Ve] ?? null), Oe(Ne, Ke), Ne += Ke;
      }
  }
  function Oe(pe, Ne) {
    let Pe = pe * 4;
    Dl.forEach((Ye, Ve) => {
      a.vertexAttribPointer(Ve, Ye, a.FLOAT, !1, Zs * 4, Pe), Pe += Ye * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ne / Zs);
  }
  const qe = a.createBuffer();
  let tt = null;
  function Xe(pe, Ne, Pe, { width: Ye, top: Ve, vh: Ke }) {
    if (_) return;
    const it = window.devicePixelRatio || 1;
    r.hidden = !1, Ge(Ye, Math.max(ne, Ke), it), (Ve < ge || Ve + Ke > ge + ne) && (ge = Ve < ge ? Ve : Ve + Ke - ne, r.style.transform = "translateY(" + ge + "px)"), De(), ve = !0, a.bindBuffer(a.ARRAY_BUFFER, qe), (tt?.near !== pe.near || ae) && (Le.clear(), ae = !1, tt = { near: pe.near, set: Te(pe.near, pe.items, pe.look, ...pe.down) }, a.bufferData(a.ARRAY_BUFFER, tt.set.data, a.STATIC_DRAW)), [k, R].forEach((gt, nt) => {
      const { scale: mt, across: kt, pan: ut } = Ne[nt];
      a.uniform3f(gt, mt, kt * it, (ut + Ve - ge) * it);
    }), a.uniform1f(T, Pe), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ge + ne - Ve - Ke) * it), r.width, Math.ceil(Ke * it) + 1), X(tt.set), a.disable(a.SCISSOR_TEST);
  }
  function ze() {
    tt = null, a.uniform3f(k, 1, 0, 0), a.uniform1f(T, 0), ve = !0;
  }
  function He() {
    _ = !0, clearTimeout(B), cancelAnimationFrame(ce), P.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (He(), t.lost());
  }), e.prepend(r), {
    paint: ye,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ze,
    /** Whether a photograph's picture is here to draw. */
    has: (pe) => u.has(pe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (pe) => d.has(pe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, j ? Q() : W();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ve = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ae && (ve = !0), ae;
    },
    destroy() {
      He(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Hl = 2500, gg = 6e4, Yl = 2, mg = 200, Kl = 0.5, bg = 2, _g = 2, wg = 3e3, yg = 4, Ul = 1, Js = 2, Wl = 4, xg = 3e7, Gl = 1.2, Qs = 110, kg = 40, Sg = 2200, Xl = 120, Eg = 450, Gn = /* @__PURE__ */ new WeakMap();
function Mg(e) {
  return Gn.get(e).photo.getBoundingClientRect();
}
function Tg(e) {
  const { cards: t } = Gn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Ag(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, m = r.beside ?? !1, _ = r.tall ?? tr, p = 0, x = null, k = null, R = null, T = null, E = !1, L = !1, P = 0, H = 0, j = 0, C = r.onState || (() => {
  }), B = !0, W = 0, Q = !1, Z = !1, xe = !1;
  function ce(y) {
    if (P <= 0) return;
    const A = s.length, N = oe ? oe.began : _;
    if (v = xo(s, a, v, P, y, f, g, m, N), s.length > A) {
      const K = s[s.length - 1];
      p = K.top + K.height + Yt;
      for (const re of s.slice(A)) o.push(...El(re, a, P, f));
    }
    se();
  }
  function me() {
    if (k === null || E || P <= 0 || v >= k) return 0;
    const y = s.length ? v / s.length : Math.max(1, P / _), A = s.length ? p / s.length : _ + Yt, N = Math.round((k - v) / y * A);
    return Math.max(0, Math.min(N, xg - p));
  }
  function se() {
    e.style.height = p + me() + "px", t.style.top = Math.max(0, p - 1) + "px";
  }
  function we() {
    return window.scrollY - e.offsetTop;
  }
  function ge(y) {
    for (const re of [i, c])
      for (let fe = re.length - 1; fe >= 0; fe--)
        if (re[fe].classList.contains("stacked") === y) return re.splice(fe, 1)[0];
    const A = document.createElement("div");
    A.className = y ? "tile stacked" : "tile", A.tabIndex = -1;
    const N = document.createElement("div");
    N.className = "tile-photo";
    const K = document.createElement("img");
    return K.decoding = "async", K.draggable = !1, K.addEventListener("load", () => A.classList.add("loaded")), K.addEventListener("error", () => A.classList.add("missing")), N.appendChild(K), A.appendChild(N), Gn.set(A, { img: K, photo: N, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(A), A;
  }
  function ne(y, A, N = !1) {
    const K = Gn.get(A);
    for (const re of [K.img, ...K.cards.map((fe) => fe.firstChild)])
      re.complete || re.removeAttribute("src");
    if (K.asked = !1, A.classList.remove("loaded", "missing", "error", "found"), K.photo.style.backgroundImage = "", l.delete(y), K.kept = N && !A.contains(document.activeElement), K.kept) {
      i.push(A);
      return;
    }
    A.remove(), c.push(A);
  }
  function ke(y) {
    const A = Gn.get(y);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((K) => K.firstChild.complete) && y.classList.add("dealt");
  }
  function G(y, A) {
    const N = Gn.get(y);
    for (; N.cards.length < A; ) {
      const K = document.createElement("div");
      K.className = "print", K.hidden = !0;
      const re = document.createElement("img");
      re.decoding = "async", re.draggable = !1, re.fetchPriority = "low", re.addEventListener("load", () => {
        K.classList.add("in"), ke(y);
      }), re.addEventListener("error", () => ke(y)), K.appendChild(re), y.insertBefore(K, y.firstChild), K.style.setProperty("--deep", String(N.cards.length + 1)), N.cards.push(K);
    }
    N.tally || (N.tally = document.createElement("span"), N.tally.className = "tally-chip", N.tally.textContent = "0", N.photo.appendChild(N.tally));
  }
  function ve(y, A, N, K, re) {
    const fe = Gn.get(y);
    N.length && G(y, N.length), y.classList.remove("dealt"), fe.frames = N, fe.w = K, fe.h = re;
    for (const Me of fe.cards)
      Me.hidden || (Me.hidden = !0, Me.className = "print");
    fe.tally && (fe.tally.firstChild.data = String(A.n));
  }
  function Le(y, A) {
    const N = dc(f, y.frames.length, y.w, y.h);
    y.frames.forEach((K, re) => {
      const fe = y.cards[re];
      fe.dataset.id = String(K.id), fe.className = A ? "print" : "print prompt", fe.style.setProperty("--rest", ae(N[re].rest)), fe.style.setProperty("--open", ae(N[re].open)), fe.hidden = !1, fe.firstChild.src = "/t/" + K.s + ".webp";
    });
  }
  const ae = ({ y, s: A }) => `translateY(${y.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let be = 0;
  function De(y = we()) {
    if (clearTimeout(be), be = 0, f === "plain" || !B) return;
    const A = window.innerHeight, N = y - A / 2, K = Mn(s, N, N + A * 2);
    if (K)
      for (let re = s[K[0]].from; re < s[K[1]].to; re++) {
        const fe = Gn.get(l.get(re));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const Me = l.get(re).classList.contains("backed");
        Le(fe, Te === 0 && !fe.kept && !Me && it.has(re));
      }
  }
  let Ge = 0, ye = 0, Te = 0;
  function X(y) {
    Te < Gl ? De(y) : (clearTimeout(be), be = setTimeout(() => {
      Te = 0, De();
    }, Qs));
  }
  function Oe(y, A, N, K, re, fe) {
    let Me = l.get(y);
    const rt = a[y];
    if (!Me) {
      const st = ko(f, rt);
      Me = ge(st.length > 0), Me.dataset.index = String(y);
      const yt = Gn.get(Me).img;
      ve(Me, rt, st, K, re), yt.fetchPriority = fe ? "high" : "low", Me.classList.remove("loaded", "missing"), yt.src = "/t/" + rt.s + ".webp";
      const Jt = d?.has(rt.s) ?? !1;
      Me.classList.toggle("backed", Jt), Jt || u.push(y), r.fill && r.fill(Me, rt), Me.isConnected || e.appendChild(Me), l.set(y, Me);
    }
    Me.style.width = K + "px", Me.style.height = re + "px", Me.style.transform = "translate(" + A + "px," + N + "px)";
  }
  function qe(y) {
    return y.tint === void 0 && (y.tint = y.th ? r.average(y.th) : null), y.tint;
  }
  function tt(y, A) {
    A.th && (A.url === void 0 && (A.url = r.thumbHash(A.th)), A.url && (Gn.get(y).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Xe() {
    j = 0;
    const y = performance.now() + yg, A = [];
    for (const K of u) {
      const re = l.get(K);
      re && !re.classList.contains("loaded") && A.push(K);
    }
    A.sort((K, re) => Number(it.has(re)) - Number(it.has(K)));
    let N = 0;
    for (; N < A.length && performance.now() < y; ) {
      const K = A[N++];
      tt(l.get(K), a[K]);
    }
    u.length = 0;
    for (const K of A.slice(N)) u.push(K);
    u.length && (j = requestAnimationFrame(Xe));
  }
  const ze = /* @__PURE__ */ new Map(), He = [];
  let pe = "";
  function Ne(y, A) {
    const N = o.length ? Mn(o, y - A, y + A * 2) : null, K = N ? N.join() : "";
    if (K !== pe) {
      pe = K;
      for (const [re, fe] of ze)
        N && re >= N[0] && re <= N[1] || (ze.delete(re), fe.remove(), He.push(fe));
      for (let re = N?.[0] ?? 0; N && re <= N[1]; re++) {
        if (ze.has(re)) continue;
        const fe = o[re], Me = He.pop() ?? r.makeHead();
        Me.dataset.head = String(re), Pe(Me, fe), e.appendChild(Me), ze.set(re, Me);
      }
    }
  }
  function Pe(y, A) {
    y.style.width = A.w + "px", y.style.height = A.height + "px", y.style.transform = "translate(" + A.x + "px," + A.top + "px)", r.fillHead(y, A, Ve(A.at));
  }
  function Ye() {
    for (const y of ze.values())
      y.remove(), He.push(y);
    ze.clear(), o.length = 0, pe = "";
  }
  function Ve(y) {
    const A = $n(a, y, g);
    let N = y + 1;
    for (; N < a.length && $n(a, N, g) === A; ) N++;
    return a.slice(y, N);
  }
  let Ke = 0;
  const it = /* @__PURE__ */ new Set();
  let gt = 0, nt = 0;
  function mt(y, A, N) {
    cancelAnimationFrame(gt), gt = 0;
    const K = N || !d ? 1 / 0 : performance.now() + _g, re = s[y[0]].from, fe = s[y[1]].to, Me = [];
    for (const dt of l.keys()) (dt < re || dt >= fe) && Me.push(dt);
    const rt = [];
    for (let dt = y[0]; dt <= y[1]; dt++) rt.push(dt);
    const st = window.innerHeight, yt = (dt) => dt.top < A + st && dt.top + dt.height > A, Jt = (dt) => yt(dt) ? 0 : dt.top < A === Q ? 1 : 2;
    rt.sort((dt, Zt) => Jt(s[dt]) - Jt(s[Zt]) || (Q ? Zt - dt : dt - Zt)), it.clear();
    for (const dt of rt) {
      if (!yt(s[dt])) break;
      for (let Zt = s[dt].from; Zt < s[dt].to; Zt++) it.add(Zt);
    }
    let ar = !1, ha = 0;
    const rn = !bt(A, st);
    for (const dt of rt) {
      const Zt = s[dt];
      if (!(l.has(Zt.from) && l.has(Zt.to - 1))) {
        if (!(rn && yt(Zt)) && K < 1 / 0 && (ar = ha++ >= bg || performance.now() > K))
          break;
        for (let Ur = Zt.from; Ur < Zt.to && Me.length; Ur++) {
          const Cr = Me.pop();
          ne(Cr, l.get(Cr), !0);
        }
        kt(Zt, yt(Zt));
      }
    }
    for (const dt of i) dt.remove();
    for (c.push(...i.splice(0)); Me.length && !(ar ||= performance.now() > K); ) {
      const dt = Me.pop();
      ne(dt, l.get(dt));
    }
    ar && (gt = requestAnimationFrame(() => ut())), u.length && !j && (j = requestAnimationFrame(Xe));
  }
  function kt(y, A) {
    for (const N of kr(y, a, P, f))
      Oe(N.index, N.x, y.top + N.dy, N.w, y.height - N.dy, A);
  }
  function ut(y = !1) {
    if (!B || oe) return;
    const A = window.innerHeight, N = window.scrollY, K = N - e.offsetTop, re = performance.now();
    if (N !== Ge) {
      Q = N > 0 && N < Ge;
      const yt = Math.max(1, re - ye);
      Te += (Math.abs(N - Ge) / yt - Te) * (1 - Math.exp(-yt / kg)), Ge = W = N, ye = re;
    } else re - ye >= Qs && (Te = 0);
    d?.paint({
      rows: s,
      items: a,
      width: P,
      look: f,
      top: K,
      upward: Q,
      vh: A,
      whole: p,
      between: (yt, Jt) => Mn(s, yt, Jt)
    }), Ne(K, A);
    const fe = bt(K, A), Me = fe ? Kl : Q ? Js : Ul, rt = fe ? Kl : Q ? Ul : Js, st = Mn(s, K - A * Me, K + A * (1 + rt));
    if (st) {
      if (N !== Ke && (Ke = N, de = Q ? Math.max(0, s[st[0]].from - mg) : s[st[0]].from), clearTimeout(nt), !y && Te >= Gl && fe) {
        clearTimeout(be), nt = setTimeout(ut, Qs);
        return;
      }
      mt(st, K, y), X(K);
    }
  }
  function bt(y, A) {
    const N = d && Mn(s, y, y + A);
    if (!N) return !1;
    const K = s[N[0]].from, re = s[N[1]].to;
    let fe = 0;
    for (let Me = K; Me < re; Me++) d.has(a[Me].s) || fe++;
    return fe <= (re - K) * 0.1;
  }
  function z(y = we()) {
    return P <= 0 || !B ? !1 : p - (y + window.innerHeight) < Hl;
  }
  function U() {
    return r.readAhead && B && P > 0 && !E && a.length < gg;
  }
  function le() {
    U() ? Ue(!0) : d ? d.load() : Re();
  }
  function Re() {
    for (let y = 0; y < Yl; y++) Ie();
  }
  let Je = Promise.resolve();
  function Ue(y = !1) {
    return L || E || xe || (L = !0, Je = D(y)), Je;
  }
  function Ze(y) {
    typeof y.stacks == "number" ? (k = y.stacks, R = typeof y.total == "number" ? y.total : null, T = y.stacked ?? null) : typeof y.total == "number" && (k = y.total);
  }
  async function D(y) {
    const A = H;
    let N = !1;
    C({ loading: !y, count: a.length, exhausted: E, total: k, tiles: R, stacked: T });
    try {
      do {
        const K = await r.fetchPage(x);
        if (A !== H) return;
        for (const re of K.photos) a.push(re);
        x = K.next, E = x === null, Ze(K), ce(E), d?.spoil(), ut(), d?.load(), C({ loading: !y, count: a.length, exhausted: E, total: k, tiles: R, stacked: T });
      } while (!E && z());
    } catch (K) {
      N = !0, A === H && C({ error: String(K) });
    } finally {
      A === H && (L = !1, C({ loading: !1, count: a.length, exhausted: E, total: k, tiles: R, stacked: T }), N || le());
    }
  }
  const ie = /* @__PURE__ */ new Set();
  let Y = 0, de = 0;
  function Se(y) {
    for (let A = 0; A < a.length; A++) {
      de >= a.length && (de = 0);
      const N = y(a[de]);
      if (N) return N;
      de++;
    }
    return null;
  }
  const _e = () => Se(({ s: y }) => ie.has(y) || d?.has(y) ? null : y);
  function Ee(y) {
    const A = /* @__PURE__ */ new Set(), N = ({ s: fe }) => !A.has(fe) && !d.asked(fe), K = (fe) => N(fe) ? fe.s : null, re = (fe) => ko(f, fe).find(N)?.s;
    for (const fe of [K, re])
      for (let Me; A.size < y && (Me = Se(fe)); ) A.add(Me);
    return [...A];
  }
  async function Ie() {
    if (!r.readAhead || Y >= Yl) return;
    Y++;
    let y = 0;
    for (let A; B && !L && y < 3 && (A = _e()) !== null; ) {
      ie.add(A);
      try {
        await (await fetch("/t/" + A + ".webp", { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, ie.delete(A), await new Promise((N) => setTimeout(N, 1e3));
      }
    }
    Y--;
  }
  let $e = 0;
  function ot() {
    B && (W = window.scrollY, !$e && ($e = requestAnimationFrame(() => {
      $e = 0;
      const y = we();
      ut(), Tt && Yr(), z(y) && Ue();
    })));
  }
  let We = null;
  function at() {
    const y = Mn(s, we(), we() + window.innerHeight), A = [];
    if (y)
      for (const N of s.slice(y[0], y[1] + 1))
        for (let K = N.from; K < N.to; K++)
          A.push({ id: a[K].id, at: K, offset: N.top - we() });
    return A;
  }
  function Be() {
    if (We?.y === window.scrollY) return [We.anchor];
    const y = at(), A = y.filter((N) => N.offset >= e.offsetTop);
    return A.length ? A : y;
  }
  function lt(y, A = null) {
    ct(), wt = null;
    const N = A ?? at();
    for (const [Me, rt] of Array.from(l)) ne(Me, rt);
    s.length = 0, Ye(), u.length = 0, v = 0, p = 0, d?.spoil();
    const K = N.find((Me) => Me.offset >= e.offsetTop) ?? N[0];
    let re = We && We.y === window.scrollY ? We.anchor : K;
    if (y) {
      y();
      const Me = new Map(a.flatMap((st, yt) => (st.m ?? [st]).map((Jt) => [Jt.id, yt]))), rt = N.filter((st) => Me.has(st.id)).map((st) => ({ ...st, at: Me.get(st.id), by: Math.abs(Me.get(st.id) - st.at) }));
      re = rt.reduce((st, yt) => yt.by < st.by ? yt : st, rt[0]);
    }
    ce(E);
    const fe = re && s.find((Me) => Me.to > re.at);
    fe && window.scrollY > 0 ? (window.scrollTo(0, fe.top + e.offsetTop - re.offset), We = { anchor: re, y: window.scrollY }) : We = null, ut(!0), r.laid?.(), z() && Ue();
  }
  let oe = null, wt = null;
  const Nt = () => B && d !== null && bt(we(), window.innerHeight);
  function Pt(y, A, N = null) {
    const K = N ?? { rows: [], packed: 0 };
    N || (K.packed = xo(K.rows, a, 0, P, E, f, g, m, y));
    const re = K.rows[K.rows.length - 1];
    K.heads ??= K.rows.flatMap((rt) => El(rt, a, P, f));
    const fe = K.rows.find((rt) => rt.to > A.at) ?? re, Me = kr(fe, a, P, f).find((rt) => rt.index === Math.max(0, A.at));
    return Object.assign(K, {
      size: y,
      items: a,
      width: P,
      look: f,
      centre: !Me || Me.w >= P ? P / 2 : P * Me.x / (P - Me.w),
      middle: A.at < 0 ? 0 : fe.top + fe.height / 2,
      whole: re.top + re.height + Yt
    });
  }
  function Gt() {
    const y = window.scrollY;
    if (!oe && wt?.y === y) return wt.anchor;
    if (y <= 0) return { at: -1, y: e.offsetTop };
    const A = (e.offsetTop + window.innerHeight) / 2, [N] = Mn(s, we() + A, we() + A), K = (fe) => Math.abs(fe.x + fe.w / 2 - P / 2), { index: re } = kr(s[N], a, P, f).reduce((fe, Me) => K(Me) < K(fe) ? Me : fe);
    return { at: re, y: s[N].top + s[N].height / 2 - we() };
  }
  function hn(y) {
    const A = performance.now();
    if (!oe) {
      const N = Gt(), K = e.offsetTop;
      oe = {
        a: Pt(_, N, { rows: s, heads: o, packed: v }),
        b: null,
        next: null,
        set: 0,
        near: null,
        began: _,
        anchor: N,
        size: _,
        speed: 0,
        y: window.scrollY,
        since: 0,
        jumped: !1,
        then: A,
        head: K,
        foot: document.documentElement.scrollHeight - K - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(It)
      }, clearTimeout(nt), clearTimeout(be), cancelAnimationFrame(gt);
    }
    oe.jumped = A - oe.since > Xl && Vp(_, y), oe.since = A, _ = y;
  }
  function Dt(y) {
    const A = oe.size / y.size;
    return {
      scale: A,
      across: y.centre * (1 - A),
      pan: Jp({
        middle: y.middle,
        y: oe.anchor.y,
        scale: A,
        whole: y.whole,
        head: oe.head,
        foot: E ? oe.foot : 1 / 0,
        vh: window.innerHeight
      })
    };
  }
  function It() {
    const y = performance.now(), A = window.innerHeight, N = window.scrollY, { size: K, speed: re } = Gp(oe, _, Math.min(40, y - oe.then));
    if (Object.assign(oe, { size: K, speed: re, then: y }), Math.abs(N - oe.y) > A) {
      oe.anchor = Gt();
      for (const rn of [oe.a, oe.b, oe.next?.view]) rn && Pt(rn.size, oe.anchor, rn);
      oe.near = null, oe.next && (oe.next.near = null);
    } else N !== oe.y && (oe.anchor = { ...oe.anchor, y: oe.anchor.y - (N - oe.y) });
    oe.y = N;
    const fe = y - oe.since;
    let Me = oe.b ? Zp(y - oe.set) : 0;
    if (Me === 1 && (Object.assign(oe, { a: oe.b, b: null, near: null }), Me = 0), oe.next)
      oe.next.near ? (Object.assign(oe, { b: oe.next.view, near: oe.next.near, next: null, set: y }), te()) : oe.next.near = Xt([oe.a, oe.next.view], A);
    else if (!oe.b) {
      const rn = fe > Xl, dt = Xp({ size: K, speed: re, target: _, drawn: oe.a.size, still: rn, jumped: oe.jumped });
      dt !== null && (oe.next = { view: Pt(dt, oe.anchor), near: null });
    }
    const rt = [oe.a, oe.b ?? oe.a], st = rt.map(Dt), yt = oe.near?.spans.some(([rn, dt], Zt) => {
      const { scale: Ur, pan: Cr } = st[Zt];
      return -Cr / Ur < rn || (A - Cr) / Ur > dt;
    });
    (!oe.near || yt) && (oe.near = Xt(rt, A), te());
    const { near: Jt } = oe, ar = N - oe.head;
    e.classList.add("zooming"), d.glide(
      Jt,
      st.map((rn, dt) => ({ ...rn, pan: rn.pan + Jt.down[dt] * rn.scale })),
      Me,
      { width: P, top: ar, vh: A }
    ), Fe(st, Me, ar), !oe.b && !oe.next && K === _ && oe.a.size === _ && fe > Eg ? Bt() : oe.frame = requestAnimationFrame(It);
  }
  function Xt(y, A) {
    const N = y.map(Dt).map(({ scale: fe, pan: Me }) => {
      const rt = A / fe * 0.4;
      return [-Me / fe - rt, (A - Me) / fe + rt];
    }), K = Qp(y[0], y[1], N[0], N[1]), re = Ce(y[1], 1, K);
    return y[0] !== y[1] && re.push(...Ce(y[0], 0, K)), { near: K, items: a, look: f, down: N.map(([fe]) => fe), spans: N, signs: re };
  }
  function te() {
    for (const { el: y } of oe.signs) y.remove();
    oe.signs = oe.near.signs, e.append(...oe.signs.map(({ el: y }) => y));
  }
  function Ce(y, A, N) {
    const K = /* @__PURE__ */ new Map();
    for (const fe of N)
      (A ? fe.fade >= 0 : fe.fade < 0) && K.set(fe.index, fe);
    const re = [];
    for (const fe of y.heads) {
      const Me = K.get(fe.at);
      if (!Me) continue;
      const rt = r.makeHead();
      rt.classList.add("adrift"), Pe(rt, fe);
      const st = A ? Me.b : Me.a;
      re.push({ el: rt, box: Me, right: fe.x - st.x, down: fe.top - st.top });
    }
    return re;
  }
  function Fe(y, A, N) {
    const K = (re, { scale: fe, across: Me, pan: rt }) => [re.x * fe + Me, re.top * fe + rt];
    for (const { el: re, box: fe, right: Me, down: rt } of oe.signs) {
      const [st, yt] = K(fe.a, y[0]), [Jt, ar] = K(fe.b, y[1]), ha = st + (Jt - st) * A + Me, rn = yt + (ar - yt) * A + rt + N;
      re.style.transform = "translate(" + ha.toFixed(2) + "px," + rn.toFixed(2) + "px)", fe.fade && (re.style.opacity = (fe.fade < 0 ? 1 - A : A).toFixed(3));
    }
  }
  function ct() {
    if (oe) {
      cancelAnimationFrame(oe.frame);
      for (const { el: y } of oe.signs) y.remove();
      oe = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Bt() {
    const { a: y, anchor: A } = oe, N = Math.round(oe.head - Dt(y).pan);
    if (ct(), y.rows !== s) {
      for (const [K, re] of Array.from(l)) ne(K, re);
      Ye(), u.length = 0, s.length = 0;
      for (const K of y.rows) s.push(K);
      for (const K of y.heads) o.push(K);
      v = y.packed, p = y.whole, ce(E);
    }
    if (We = null, !B) {
      W = N;
      return;
    }
    window.scrollY !== N && window.scrollTo(0, N), Ge = W = window.scrollY, ye = performance.now(), Te = 0, wt = { anchor: A, y: window.scrollY }, ut(), r.laid?.(), z() && Ue();
  }
  function Vt() {
    oe && (oe.a.size !== _ && (oe.a = oe.b?.size === _ ? oe.b : Pt(_, oe.anchor)), oe.size = _, Bt());
  }
  async function Yn() {
    const y = ++H;
    L = !0, C({ loading: !0 });
    const A = () => {
      if (!r.readAhead) return a.length;
      const rt = Mn(s, we(), we() + window.innerHeight * (1 + Js));
      return rt ? s[rt[1]].to : 0;
    }, N = [], K = /* @__PURE__ */ new Map(), re = () => {
      if (!xe || window.scrollY <= 0) return N.length >= A();
      const rt = Be(), st = rt.filter((yt) => K.has(yt.id)).map((yt) => K.get(yt.id));
      return st.length * 2 > rt.length && N.length >= Math.max(...st) + 2 * at().length;
    };
    let fe = null, Me = !1;
    try {
      do {
        const st = await r.fetchPage(fe);
        if (y !== H) return;
        for (const yt of st.photos) {
          if (xe) for (const Jt of yt.m ?? [yt]) K.set(Jt.id, N.length);
          N.push(yt);
        }
        fe = st.next, Ze(st);
      } while (fe !== null && !re());
      const rt = xe ? Be() : null;
      xe = !1, L = !1, x = fe, E = fe === null, lt(() => {
        a.length = 0;
        for (const st of N) a.push(st);
      }, rt);
    } catch (rt) {
      Me = !0, y === H && C({ error: String(rt) });
    } finally {
      y === H && (Me && (L = !1), C({ loading: !1, count: a.length, exhausted: E, total: k, tiles: R, stacked: T }), Me || le());
    }
  }
  function nr() {
    if (!B) return;
    const y = e.clientWidth;
    y === P || y <= 0 || (P = y, lt());
  }
  let Hr = !1, Tt = null, rr = 0, Ct = null, jt = !1;
  function Rn(y, A) {
    const N = e.getBoundingClientRect();
    return { x: y - N.left, y: A - N.top };
  }
  function Tr(y) {
    Ct || (Ct = document.createElement("div"), Ct.className = "marquee", e.appendChild(Ct)), Ct.hidden = !1, Ct.style.width = y.right - y.left + "px", Ct.style.height = y.bottom - y.top + "px", Ct.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function Yr() {
    if (!Tt) return;
    const { x: y, y: A } = Rn(Tt.cx, Tt.cy);
    if (!Tt.live) {
      if (Math.abs(y - Tt.ax) < Wl && Math.abs(A - Tt.ay) < Wl) return;
      Tt.live = !0, r.sweepStart(Tt.index === null ? null : a[Tt.index], Tt.index);
    }
    const N = {
      left: Math.min(Tt.ax, y),
      right: Math.max(Tt.ax, y),
      top: Math.min(Tt.ay, A),
      bottom: Math.max(Tt.ay, A)
    };
    Tr(N), r.sweepMove(Us(s, a, P, N, f).map((K) => a[K]));
  }
  function ca(y) {
    if (Vt(), jt = !1, !Hr || y.button !== 0 || y.shiftKey) return;
    const { x: A, y: N } = Rn(y.clientX, y.clientY), re = Us(s, a, P, { left: A, top: N, right: A, bottom: N }, f);
    Tt = {
      ax: A,
      ay: N,
      cx: y.clientX,
      cy: y.clientY,
      index: re.length ? re[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ar), window.addEventListener("pointerup", gn), window.addEventListener("pointercancel", gn);
  }
  function Ar(y) {
    Tt && (Tt.cx = y.clientX, Tt.cy = y.clientY, !rr && (rr = requestAnimationFrame(() => {
      rr = 0, Yr();
    })));
  }
  function gn(y) {
    if (!Tt) return;
    window.removeEventListener("pointermove", Ar), window.removeEventListener("pointerup", gn), window.removeEventListener("pointercancel", gn), cancelAnimationFrame(rr), rr = 0, Tt.cx = y.clientX, Tt.cy = y.clientY, Yr();
    const A = Tt.live;
    Tt = null, Ct && (Ct.hidden = !0), A && (jt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ca);
  function Kn(y) {
    const A = y.target.closest(".tile");
    if (A || !d) return A;
    const { x: N, y: K } = Rn(y.clientX, y.clientY), [re] = Us(s, a, P, { left: N, top: K, right: N, bottom: K }, f);
    return re === void 0 ? null : (ut(!0), l.get(re) ?? null);
  }
  function Rr(y) {
    if (jt) {
      jt = !1;
      return;
    }
    const A = y.target.closest(".day");
    if (A) {
      r.head(o[Number(A.dataset.head)], y);
      return;
    }
    const N = Kn(y);
    if (!N || !e.contains(N)) return;
    const K = Number(N.dataset.index), re = a[K];
    re && r.activate && r.activate(re, y, N, K);
  }
  e.addEventListener("click", Rr);
  function ua(y) {
    const A = Gn.get(y.target.closest(".tile"));
    for (const N of A?.cards ?? []) N.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ua);
  function da(y) {
    const A = r.menu && Kn(y);
    if (!A) return;
    const N = Number(A.dataset.index);
    a[N] && r.menu(a[N], y, A, N);
  }
  e.addEventListener("contextmenu", da), window.addEventListener("scroll", ot, { passive: !0 });
  let Pr = 0;
  const Kr = new ResizeObserver(() => {
    clearTimeout(Pr), Pr = setTimeout(nr, 100);
  });
  Kr.observe(e);
  const Ca = new IntersectionObserver(
    (y) => {
      B && y.some((A) => A.isIntersecting) && Ue();
    },
    { rootMargin: "0px 0px " + Hl + "px 0px" }
  );
  Ca.observe(t);
  let La = 3, Oa = 0;
  function fa() {
    !r.readAhead || La-- <= 0 || (d = pg(e, {
      next: (y) => B ? Ee(y) : [],
      colour: qe,
      arrived: () => {
        d.freshen() && ut();
      },
      idle: Re,
      lost: () => {
        d = null, ct(), lt(), le(), Oa = setTimeout(() => {
          fa(), le();
        }, wg);
      }
    }));
  }
  return P = e.clientWidth, Ue(), fa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, A = !1) {
      H++, ct(), g = y, m = A, L = !1, xe = !1;
      for (const [N, K] of Array.from(l)) ne(N, K);
      a.length = 0, s.length = 0, Ye(), u.length = 0, v = 0, p = 0, We = wt = null, x = null, k = null, R = null, T = null, E = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ut(), Ue();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const A = typeof y == "number" ? y : null;
      A !== k && (k = A, se(), C({ total: k }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, A] of ze) r.fillHead(A, o[y], Ve(o[y].at));
      if (r.fill)
        for (const [y, A] of l) r.fill(A, a[y]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, A = _, N = g, K = m) {
      const re = y === f && N === g && K === m;
      if (!(re && A === _)) {
        if (re && (oe || Nt())) {
          hn(A);
          return;
        }
        f = y, _ = A, g = N, m = K, P = e.clientWidth, lt(), le();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== B && (B = y, Vt(), clearTimeout(be), y && (window.scrollTo(0, W), nr(), ut(!0), Z ? this.refresh() : z() ? Ue() : le()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Z = !B, Z ? Promise.resolve() : (Je = Yn(), Je);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return xe = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: a[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const A = (K) => K.id === y || K.m?.some((re) => re.id === y);
      let N = 0;
      for (; ; ) {
        for (; N < a.length; N++) if (A(a[N])) return N;
        if (E) return -1;
        const K = a.length;
        if (await Ue(), a.length === K) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      oe && (Vt(), ut(!0));
      const A = l.get(y);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Sg));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (Vt(); y >= v && !E; ) {
        const re = v;
        if (await Ue(), v === re) break;
      }
      const A = s.find((re) => re.to > y);
      if (!A) return null;
      const N = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + A.top - N)), ut(!0);
      const K = l.get(y);
      return K ? { item: a[y], tile: K } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Vt,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Hr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const A = H, N = $n(a, y, g);
      let K = y;
      for (; K > 0 && $n(a, K - 1, g) === N; ) K--;
      for (; ; ) {
        const re = Ve(K), fe = a.length;
        if (E || K + re.length < fe - Os) return { from: K, day: N, items: re };
        if (await Ue(), A !== H || a.length === fe) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, A) {
      return a.slice(Math.min(y, A), Math.max(y, A) + 1);
    },
    destroy() {
      H++, B = !1, e.removeEventListener("click", Rr), e.removeEventListener("pointerover", ua), e.removeEventListener("contextmenu", da), clearTimeout(be), e.removeEventListener("pointerdown", ca), window.removeEventListener("pointermove", Ar), window.removeEventListener("pointerup", gn), window.removeEventListener("pointercancel", gn), window.removeEventListener("scroll", ot), Kr.disconnect(), Ca.disconnect(), clearTimeout(Pr), clearTimeout(nt), clearTimeout(Oa), cancelAnimationFrame(gt), cancelAnimationFrame(j), ct(), d?.destroy(), cancelAnimationFrame(rr), Ct?.remove();
    }
  };
}
var Rg = /* @__PURE__ */ O('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Vl(e, t) {
  St(t, !0);
  let r = ue(t, "key", 3, ""), a = ue(t, "grouped", 3, ""), s = ue(t, "total", 3, null), o = ue(t, "triage", 3, !1), l = ue(t, "look", 3, "plain"), c = ue(t, "tall", 3, tr), i = ue(t, "active", 3, !0), u = ue(t, "dated", 3, null), d = ue(t, "dates", 3, "above"), v = ue(t, "excludedDirs", 19, () => []), f = ue(t, "selecting", 3, !1), g = ue(t, "selectedKeys", 19, () => []), m = ue(t, "onActivate", 3, () => {
  }), _ = ue(t, "onMenu", 3, null), p = ue(t, "onDay", 3, () => {
  }), x = ue(t, "onOverride", 3, async () => null), k = ue(t, "onExcludeFolder", 3, () => {
  }), R = ue(t, "onState", 3, () => {
  }), T = ue(t, "onSweepStart", 3, () => {
  }), E = ue(t, "onSweepMove", 3, () => {
  }), L = ue(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ V(null), H = /* @__PURE__ */ V(null), j = /* @__PURE__ */ V(null), C = null, B = "", W = "";
  const Q = /* @__PURE__ */ F(() => new Set(g())), Z = { null: "exclude", exclude: "include", include: "clear" };
  function xe(D) {
    const ie = D.toLowerCase().startsWith(Aa.toLowerCase()) ? D.slice(Aa.length + 1) : D;
    return ie.length > 64 ? "…" + ie.slice(-64) : ie;
  }
  function ce(D) {
    const ie = document.createElement("div");
    ie.className = "tile-path", D.appendChild(ie);
    const Y = document.createElement("button");
    Y.className = "chip", Y.type = "button", D.appendChild(Y);
    const de = document.createElement("button");
    de.className = "dirchip", de.type = "button", de.textContent = "Exclude folder", D.appendChild(de);
  }
  function me(D, ie) {
    const Y = D.querySelector(".tile-path");
    Y && (Y.textContent = ie.p ? xe(ie.p) : "");
    const de = D.querySelector(".dirchip");
    if (de) {
      const _e = oc(ie.p ?? ""), Ee = _e !== "" && Ho(v(), _e);
      de.hidden = _e === "", de.disabled = Ee, de.dataset.state = Ee ? "exclude" : "none", de.title = Ee ? `Already excluded: ${_e}` : `Exclude everything in ${_e}, subfolders too`;
    }
    const Se = D.querySelector(".chip");
    Se && (Se.dataset.state = ie.o || "none", Se.textContent = ie.o === "exclude" ? "Excluded" : ie.o === "include" ? "Kept" : "Exclude this file", Se.title = ie.o === "exclude" ? "You excluded this file. Click to keep it" : ie.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ F(() => d() === "off" ? null : u()), we = /* @__PURE__ */ F(() => d() === "beside"), ge = Ip();
  let ne = !0, ke = !1;
  function G() {
    return ne && n(P).clientWidth > 0 && (ge.update(C.itemsBetween(0, 1 / 0), n(P).clientWidth, l(), ke, n(se), n(we), c()), ne = !1), ge;
  }
  const ve = (D) => i() ? G().dayAt(D) : void 0;
  let Le = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ae() {
    ne = !0, n(se) && requestIdleCallback(() => {
      n(P) && n(se) && w(Le, G() && ke ? ge.months() : []);
    });
  }
  let be = null;
  function De(D) {
    const ie = D.target.closest(".tile");
    if (!ie || D.ctrlKey || D.altKey || D.metaKey) return;
    const Y = Number(ie.dataset.index);
    if (D.key === "Tab" && D.shiftKey) {
      n(j).tabIndex = -1, setTimeout(() => n(j).tabIndex = 0);
      return;
    }
    if (D.key === "Enter" || D.key === " " && f()) {
      D.preventDefault(), D.repeat || m()(C.at(Y).item, ie, Y, D.shiftKey);
      return;
    }
    const de = G().step(Y, D.key, window.innerHeight - n(P).offsetTop, be);
    de && (D.preventDefault(), be = de.goal, de.at !== Y && Ge(de.at));
  }
  async function Ge(D) {
    ye(D), C.at(D).tile || await C.walkTo(D), C.focus(D);
  }
  function ye(D) {
    const { top: ie, height: Y, lead: de } = ge.rowOf(D), Se = ie - de, _e = Y + de, Ee = f() ? 78 : 14, Ie = Se + _e + n(P).offsetTop + Ee - window.innerHeight;
    window.scrollY > Se ? window.scrollTo(0, Se) : window.scrollY < Ie && window.scrollTo(0, Ie);
  }
  function Te() {
    C.finishZoom();
    const D = G().firstBelow(window.scrollY);
    D >= 0 && Ge(D);
  }
  function X(D) {
    const ie = D.target.closest(".tile"), Y = ie && C.at(Number(ie.dataset.index)).item;
    if (!Y) return;
    const de = Y.d ? Ir(Y.d) : "No date";
    ie.setAttribute("role", "button"), ie.setAttribute("aria-label", Y.n > 1 ? `${de}, stack of ${Y.n}` : de);
  }
  function Oe() {
    n(j).tabIndex = 0, n(j).addEventListener("focus", Te), n(P).addEventListener("keydown", De), n(P).addEventListener("pointerdown", () => be = null), n(P).addEventListener("focusin", X);
  }
  function qe(D) {
    const ie = document.createElement("span");
    ie.className = "tick", D.appendChild(ie);
  }
  function tt(D, ie) {
    D.dataset.selected = n(Q).has(Es(ie)) ? "on" : "off";
  }
  function Xe() {
    const D = document.createElement("div");
    D.className = "day", D.setAttribute("role", "heading"), D.setAttribute("aria-level", "2");
    const ie = document.createElement("button");
    ie.type = "button", ie.className = "day-name", ie.tabIndex = -1;
    const Y = document.createElement("button");
    return Y.type = "button", Y.className = "day-all", Y.tabIndex = -1, D.append(ie, Y), D;
  }
  function ze(D, ie, Y, de) {
    const Se = Rd(ie, Y);
    D.replaceChildren(...["date", "weekday", "month", "year"].map((_e) => {
      const Ee = document.createElement("span");
      return Ee.className = _e, Ee.textContent = Se[_e], Ee;
    })), D.classList.toggle("first", Y), D.classList.toggle("leads", de);
  }
  function He(D, { day: ie, month: Y, w: de, beside: Se, leads: _e }, Ee) {
    D.classList.toggle("beside", Se === !0);
    const [Ie, $e] = D.children;
    Se ? ze(Ie, ie, Y, _e) : Ie.replaceChildren(...Pd(ie, Y, de).flatMap(([Be, lt], oe) => {
      const wt = document.createElement("strong");
      return wt.textContent = Be, [oe ? " · " : "", wt, lt && " " + lt];
    }));
    const ot = ie ? Ir(ie) : "No date";
    Ie.title = f() || !ie ? "" : `See only ${ot}`;
    const We = f() ? Ee.filter((Be) => n(Q).has(Es(Be))).length : 0, at = We ? We === Ee.length ? "all" : "some" : "none";
    $e.dataset.state = at, $e.title = at === "all" ? "Deselect the whole day" : "Select the whole day", $e.setAttribute("aria-label", `Select the whole day, ${ot}`), $e.setAttribute("aria-pressed", at === "some" ? "mixed" : String(at === "all"));
  }
  An(() => (C = Ag(n(P), n(H), {
    fetchPage: (D) => t.fetchPage(D),
    thumbHash: ec,
    average: yf,
    readAhead: !o(),
    extend: o() ? ce : qe,
    fill: o() ? me : tt,
    look: en(() => l()),
    tall: en(() => c()),
    order: en(() => n(se)),
    beside: en(() => n(we)),
    makeHead: Xe,
    fillHead: He,
    head: ({ day: D, at: ie }, Y) => {
      Y.target.closest(".day-all, .day-name") && p()(D, ie);
    },
    laid: ae,
    menu: _() ? (D, ie, Y, de) => {
      ie.preventDefault(), _()(D, Y, de, ie.clientX, ie.clientY);
    } : null,
    onState: (D) => {
      ke = D.exhausted ?? ke, ae(), R()(D);
    },
    sweepStart: (D, ie) => T()(D, ie),
    sweepMove: (D) => E()(D),
    sweepEnd: () => L()(),
    activate: async (D, ie, Y, de) => {
      if (ie.target.closest(".dirchip")) {
        k()(D);
        return;
      }
      if (!ie.target.closest(".chip")) {
        m()(D, Y, de, ie.shiftKey);
        return;
      }
      const Se = Z[D.o ?? "null"];
      D.o = await x()(D, Se), me(Y, D);
    }
  }), B = r(), W = a(), C.setSweeping(f()), C.setActive(i()), o() || Oe(), () => C?.destroy())), At(() => {
    C?.setSweeping(f());
  }), At(() => {
    const D = r(), ie = a(), Y = s(), de = i(), Se = l(), _e = c(), Ee = n(se), Ie = n(we);
    C && (C.setActive(de), de && (ne = !0, D !== B ? (B = D, w(Le, []), C.setLook(Se, _e), C.reset(Ee, Ie)) : (C.setLook(Se, _e, Ee, Ie), ie !== W && C.regroup()), W = ie, Y !== null && C.setTotal(Y)));
  });
  function pe() {
    C?.finishZoom();
  }
  function Ne(D) {
    return C?.walkTo(D);
  }
  function Pe() {
    return C?.refresh();
  }
  function Ye(D) {
    return C?.at(D);
  }
  function Ve(D) {
    C?.focus(D);
  }
  async function Ke(D) {
    return await C?.indexOf(D) ?? -1;
  }
  function it(D) {
    C?.flash(D);
  }
  function gt(D, ie) {
    return C?.itemsBetween(D, ie) ?? [];
  }
  async function nt(D) {
    return await C?.dayAround(D) ?? { from: D, day: null, items: [] };
  }
  let mt = "";
  At(() => {
    const D = v().join(`
`);
    !C || D === mt || (mt = D, C.refill());
  });
  let kt = null, ut = !1;
  At(() => {
    const D = g(), ie = f();
    !C || D === kt && ie === ut || (kt = D, ut = ie, C.refill());
  });
  var bt = {
    finishZoom: pe,
    walkTo: Ne,
    refresh: Pe,
    tileAt: Ye,
    focusTile: Ve,
    indexOf: Ke,
    flash: it,
    itemsBetween: gt,
    dayAround: nt
  }, z = Rg();
  zt("resize", fn, () => ne = !0);
  var U = et(z);
  {
    var le = (D) => {
      {
        let ie = /* @__PURE__ */ F(() => !i());
        Hp(D, {
          dayAt: ve,
          get months() {
            return n(Le);
          },
          get hidden() {
            return n(ie);
          }
        });
      }
    };
    $(U, (D) => {
      n(se) && D(le);
    });
  }
  var Re = b(U, 2);
  yn(Re, (D) => w(j, D), () => n(j));
  var Je = b(Re, 2);
  let Ue;
  var Ze = h(Je);
  return yn(Ze, (D) => w(H, D), () => n(H)), yn(Je, (D) => w(P, D), () => n(P)), q(() => {
    he(Re, "hidden", !i()), Ue = je(Je, 1, "canvas", null, Ue, { selecting: f() }), he(Je, "hidden", !i());
  }), S(e, z), Et(bt);
}
const pc = "photos.stack", Zl = { on: !0, level: null };
function Pg(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Zl };
  }
  return t === null || typeof t != "object" ? { ...Zl } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Cg() {
  return Pg(localStorage.getItem(pc));
}
function Jl({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(pc, JSON.stringify(r)), r;
}
function Lg(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ql(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Og = /* @__PURE__ */ O('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), zg = /* @__PURE__ */ O('<th class="num svelte-1v3p82v"> </th>'), Ng = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ig = /* @__PURE__ */ O('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), jg = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Fg = /* @__PURE__ */ O('<button type="button" class="pick svelte-1v3p82v"> </button>'), Dg = /* @__PURE__ */ O('<td class="num svelte-1v3p82v"> </td>'), Bg = /* @__PURE__ */ O('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), qg = /* @__PURE__ */ O('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Hg(e, t) {
  St(t, !0);
  let r = ue(t, "rows", 19, () => []), a = ue(t, "rules", 19, () => []), s = ue(t, "root", 3, null), o = ue(t, "picked", 3, null), l = ue(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function i(m) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === m.key)?.term;
    return _ ? xs(_) : t.screen.label ? t.screen.label(m) : m.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((m) => [
    m.key,
    t.screen.rule === !1 ? null : lc(a(), t.screen.toRule(m, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Qn(), f = et(v);
  {
    var g = (m) => {
      var _ = qg(), p = h(_), x = h(p), k = h(x);
      {
        var R = (j) => {
          var C = Og();
          S(j, C);
        };
        $(k, (j) => {
          n(c) && j(R);
        });
      }
      var T = b(k), E = h(T), L = b(T, 3);
      {
        var P = (j) => {
          var C = zg(), B = h(C);
          q(() => I(B, t.screen.heading[1])), S(j, C);
        };
        $(L, (j) => {
          t.screen.heading[1] && j(P);
        });
      }
      var H = b(p);
      pt(H, 21, r, Xn, (j, C, B) => {
        const W = /* @__PURE__ */ F(() => n(u).get(n(C).key));
        var Q = Bg();
        let Z;
        var xe = h(Q);
        {
          var ce = (ye) => {
            const Te = /* @__PURE__ */ F(() => l().has(n(C).key));
            var X = Ig(), Oe = h(X);
            let qe;
            var tt = h(Oe);
            {
              var Xe = (ze) => {
                var He = Ng();
                S(ze, He);
              };
              $(tt, (ze) => {
                n(Te) && ze(Xe);
              });
            }
            q(
              (ze) => {
                qe = je(Oe, 1, "check svelte-1v3p82v", null, qe, { on: n(Te) }), he(Oe, "aria-checked", n(Te)), he(Oe, "aria-label", `Tick ${ze ?? ""}`);
              },
              [() => i(n(C))]
            ), J("click", Oe, (ze) => {
              ze.stopPropagation(), t.oncheck(n(C), B, ze.shiftKey);
            }), S(ye, X);
          };
          $(xe, (ye) => {
            n(c) && ye(ce);
          });
        }
        var me = b(xe), se = h(me), we = h(se);
        {
          var ge = (ye) => {
            var Te = jg(), X = h(Te);
            q(() => {
              he(Te, "aria-label", d[n(W)]), he(X, "d", n(W) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), S(ye, Te);
          };
          $(we, (ye) => {
            n(W) && ye(ge);
          });
        }
        var ne = b(se, 2);
        {
          var ke = (ye) => {
            var Te = Fg(), X = h(Te);
            q(
              (Oe) => {
                he(Te, "aria-pressed", o() === n(C).key), I(X, Oe);
              },
              [() => i(n(C))]
            ), S(ye, Te);
          }, G = (ye) => {
            var Te = on();
            q((X) => I(Te, X), [() => i(n(C))]), S(ye, Te);
          };
          $(ne, (ye) => {
            t.screen.sheet !== !1 ? ye(ke) : ye(G, -1);
          });
        }
        var ve = b(me), Le = h(ve), ae = b(ve), be = h(ae), De = b(ae);
        {
          var Ge = (ye) => {
            var Te = Dg(), X = h(Te);
            q(() => I(X, n(C).detail ?? "")), S(ye, Te);
          };
          $(De, (ye) => {
            t.screen.heading[1] && ye(Ge);
          });
        }
        q(
          (ye, Te) => {
            Z = je(Q, 1, "svelte-1v3p82v", null, Z, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), je(se, 1, `mark ${n(W) ?? "" ?? ""}`, "svelte-1v3p82v"), he(se, "title", d[n(W)] ?? ""), I(Le, ye), I(be, Te);
          },
          [() => ht(n(C).paths), () => Ln(n(C).bytes)]
        ), J("click", Q, () => t.onpick(n(C))), S(j, Q);
      }), q(() => I(E, t.screen.heading[0] ?? "")), S(m, _);
    };
    $(f, (m) => {
      r().length && m(g);
    });
  }
  S(e, v), Et();
}
Lt(["click"]);
var Yg = /* @__PURE__ */ On('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Kg = /* @__PURE__ */ O('<button class="menu svelte-1q6vvua"> </button>'), Ug = /* @__PURE__ */ O('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Wg = /* @__PURE__ */ O('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function $l(e, t) {
  St(t, !0);
  let r = ue(t, "error", 3, !1), a = ue(t, "action", 3, null), s = ue(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  An(() => (i(), c));
  var u = Wg();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var T = Yg();
      S(R, T);
    };
    $(v, (R) => {
      r() && R(f);
    });
  }
  var g = b(v, 2), m = h(g), _ = b(g, 2);
  {
    var p = (R) => {
      var T = Kg(), E = h(T);
      q(() => I(E, a().label)), J("click", T, () => {
        a().run(), s()();
      }), S(R, T);
    };
    $(_, (R) => {
      a() && R(p);
    });
  }
  var x = b(_, 2);
  {
    var k = (R) => {
      var T = Ug();
      J("click", T, () => s()()), S(R, T);
    };
    $(x, (R) => {
      r() && R(k);
    });
  }
  ln(u, (R) => un?.(R)), q(() => {
    d = je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), I(m, t.text);
  }), zt("pointerenter", u, c), zt("pointerleave", u, i), J("focusin", u, c), J("focusout", u, i), Br(1, u, () => ys, () => ({ duration: 180 })), Br(2, u, () => ys, () => ({ duration: 120 })), S(e, u), Et();
}
Lt(["focusin", "focusout", "click"]);
var Gg = /* @__PURE__ */ On('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Xg = /* @__PURE__ */ O('<button class="twisty svelte-pucy57"><!></button>'), Vg = /* @__PURE__ */ O('<span class="twisty svelte-pucy57"></span>'), Zg = /* @__PURE__ */ O('<span class="name root svelte-pucy57"> </span>'), Jg = /* @__PURE__ */ O('<button class="name svelte-pucy57"> </button>'), Qg = /* @__PURE__ */ O('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), $g = /* @__PURE__ */ O('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), e1 = /* @__PURE__ */ O('<div class="note svelte-pucy57"> </div>'), t1 = /* @__PURE__ */ O('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), n1 = /* @__PURE__ */ O('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), r1 = /* @__PURE__ */ O('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function a1(e, t) {
  St(t, !0);
  let r = ue(t, "version", 3, 0), a = ue(t, "excludedDirs", 19, () => []), s = ue(t, "picked", 3, null), o = ue(t, "busy", 3, !1), l = /* @__PURE__ */ V(Mt(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ V(Mt(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ V(Mt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Mt(/* @__PURE__ */ new Set()));
  async function d(x) {
    w(i, new Set(n(i)).add(x), !0);
    const k = await t.onload(x), R = new Map(n(l)), T = new Set(n(u));
    k ? (R.set(x, k), T.delete(x)) : T.add(x), w(l, R, !0), w(u, T, !0), w(i, new Set([...n(i)].filter((E) => E !== x)), !0);
  }
  function v(x) {
    if (n(c).has(x)) {
      w(c, new Set([...n(c)].filter((k) => k !== x)), !0);
      return;
    }
    w(c, new Set(n(c)).add(x), !0), n(l).has(x) || d(x);
  }
  let f = -1;
  At(() => {
    const x = r();
    if (x !== f) {
      f = x, n(c).has(t.root) || w(c, new Set(n(c)).add(t.root), !0);
      for (const k of n(c)) d(k);
    }
  });
  const g = /* @__PURE__ */ F(() => {
    const x = [], k = (L, P, H, j, C, B) => {
      const W = n(l).get(L), Q = n(c).has(L);
      if (x.push({
        key: L,
        name: P,
        depth: H,
        paths: j,
        bytes: C,
        deeper: B,
        expanded: Q,
        here: W?.here ?? null,
        truncated: !!W?.truncated,
        loading: n(i).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ho(a(), L)
      }), !(!Q || !W))
        for (const Z of W.children)
          k(Z.path, Z.name, H + 1, Z.paths, Z.bytes, Z.deeper);
    }, R = n(l).get(t.root), T = R ? R.children.reduce((L, P) => L + P.paths, 0) + R.here.paths : 0, E = R ? R.children.reduce((L, P) => L + P.bytes, 0) + R.here.bytes : 0;
    return k(t.root, t.root, 0, T, E, !0), x;
  }), m = 8;
  var _ = r1(), p = b(h(_), 2);
  pt(p, 17, () => n(g), (x) => x.key, (x, k) => {
    var R = n1(), T = et(R);
    let E;
    var L = h(T);
    let P;
    var H = b(L, 2);
    {
      var j = (ae) => {
        var be = Xg(), De = h(be);
        {
          var Ge = (Te) => {
            var X = on("…");
            S(Te, X);
          }, ye = (Te) => {
            var X = Gg(), Oe = h(X);
            q(() => he(Oe, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), S(Te, X);
          };
          $(De, (Te) => {
            n(k).loading ? Te(Ge) : Te(ye, -1);
          });
        }
        q(() => {
          he(be, "aria-expanded", n(k).expanded), he(be, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), he(be, "title", n(k).expanded ? "Close" : "Open");
        }), J("click", be, () => v(n(k).key)), S(ae, be);
      }, C = (ae) => {
        var be = Vg();
        S(ae, be);
      };
      $(H, (ae) => {
        n(k).deeper ? ae(j) : ae(C, -1);
      });
    }
    var B = b(H, 2);
    {
      var W = (ae) => {
        var be = Zg(), De = h(be);
        q(() => I(De, n(k).key)), S(ae, be);
      }, Q = (ae) => {
        var be = Jg(), De = h(be);
        q(() => {
          he(be, "title", `Show the kept files in ${n(k).key ?? ""}`), I(De, n(k).name);
        }), J("click", be, () => t.onpick(n(k))), S(ae, be);
      };
      $(B, (ae) => {
        n(k).depth === 0 ? ae(W) : ae(Q, -1);
      });
    }
    var Z = b(B, 2), xe = h(Z), ce = b(Z, 2), me = h(ce), se = b(ce, 2), we = h(se);
    {
      var ge = (ae) => {
        var be = Qg();
        q(() => {
          be.disabled = o() || n(k).excluded, he(be, "aria-label", `Exclude ${n(k).name ?? ""}`), he(be, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), J("click", be, () => t.onexclude(n(k))), S(ae, be);
      };
      $(we, (ae) => {
        n(k).depth > 0 && ae(ge);
      });
    }
    var ne = b(T, 2);
    {
      var ke = (ae) => {
        var be = $g();
        let De;
        q((Ge) => De = Rt(be, "", De, Ge), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
          })
        ]), S(ae, be);
      }, G = (ae) => {
        var be = e1();
        let De;
        var Ge = h(be);
        q(
          (ye, Te, X) => {
            De = Rt(be, "", De, ye), I(Ge, `${Te ?? ""} files directly inside · ${X ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
            }),
            () => ht(n(k).here.paths),
            () => Ln(n(k).here.bytes)
          ]
        ), S(ae, be);
      };
      $(ne, (ae) => {
        n(k).expanded && n(k).failed ? ae(ke) : n(k).expanded && n(k).here && n(k).here.paths > 0 && ae(G, 1);
      });
    }
    var ve = b(ne, 2);
    {
      var Le = (ae) => {
        var be = t1();
        let De;
        q((Ge) => De = Rt(be, "", De, Ge), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, m) * 11 + 24}px`
          })
        ]), S(ae, be);
      };
      $(ve, (ae) => {
        n(k).truncated && ae(Le);
      });
    }
    q(
      (ae, be, De) => {
        E = je(T, 1, "row svelte-pucy57", null, E, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), P = Rt(L, "", P, ae), I(xe, be), I(me, De);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, m) * 11}px` }),
        () => ht(n(k).paths),
        () => Ln(n(k).bytes)
      ]
    ), S(x, R);
  }), S(e, _), Et();
}
Lt(["click"]);
var s1 = /* @__PURE__ */ O('<button title="Back to its default">↺</button>'), o1 = /* @__PURE__ */ O('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), l1 = /* @__PURE__ */ O('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), i1 = /* @__PURE__ */ O('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), c1 = /* @__PURE__ */ O('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), u1 = /* @__PURE__ */ O('<li><code class="svelte-1hh0fwb"> </code> </li>'), d1 = /* @__PURE__ */ O(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), f1 = /* @__PURE__ */ O('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function h1(e, t) {
  St(t, !0);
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
        ["headerSide", "Sides", 0, (W) => Math.floor(W / 2), 1],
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
  let c = /* @__PURE__ */ V(Mt(jd())), i = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Mt(rc())), v = /* @__PURE__ */ V(Mt(window.innerWidth));
  const f = (W) => n(d) === "light" ? W.light : W.dark, g = (W) => W in Zr ? Zr : yr, m = (W) => `rgba(${W.r}, ${W.g}, ${W.b}, ${W.a})`, _ = /* @__PURE__ */ F(() => JSON.stringify(n(c), null, 2));
  An(() => {
    const W = localStorage.getItem(r);
    if (W)
      try {
        w(c, Bs(JSON.parse(W)), !0);
        return;
      } catch {
      }
    Bo();
  });
  function p(W) {
    w(c, Bs({ ...n(c), ...W }), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function x(W) {
    w(c, Bs(W), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function k(W) {
    p({ [W]: g(W)[W] });
  }
  function R() {
    w(d, ac(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), w(u, !0);
  }
  var E = f1();
  let L;
  var P = h(E), H = b(h(P), 4), j = h(H), C = b(P, 2);
  {
    var B = (W) => {
      var Q = d1();
      {
        const qe = (Xe, ze = Ht, He = Ht, pe = Ht) => {
          var Ne = s1();
          let Pe;
          q(() => {
            Pe = je(Ne, 1, "undo svelte-1hh0fwb", null, Pe, { idle: !He() }), he(Ne, "aria-label", `Reset ${ze() ?? ""}`);
          }), J("click", Ne, function(...Ye) {
            pe()?.apply(this, Ye);
          }), S(Xe, Ne);
        };
        var Z = b(h(Q), 2);
        pt(Z, 17, () => a, Xn, (Xe, ze) => {
          var He = l1(), pe = h(He), Ne = h(pe), Pe = b(pe, 2), Ye = h(Pe), Ve = b(Pe, 2);
          pt(Ve, 17, () => n(ze).rows, Xn, (Ke, it) => {
            var gt = /* @__PURE__ */ F(() => ea(n(it), 5));
            let nt = () => n(gt)[0], mt = () => n(gt)[1], kt = () => n(gt)[2], ut = () => n(gt)[3], bt = () => n(gt)[4];
            const z = /* @__PURE__ */ F(() => n(c)[nt()] !== g(nt())[nt()]), U = /* @__PURE__ */ F(() => typeof ut() == "function" ? ut()(n(v)) : ut());
            var le = o1();
            let Re;
            var Je = h(le), Ue = h(Je), Ze = b(Je, 2), D = b(Ze, 2), ie = b(D, 2);
            qe(ie, mt, () => n(z), () => () => k(nt())), q(() => {
              Re = je(le, 1, "row svelte-1hh0fwb", null, Re, { moved: n(z) }), I(Ue, mt()), he(Ze, "min", kt()), he(Ze, "max", n(U)), he(Ze, "step", bt()), he(Ze, "aria-label", mt()), Vr(Ze, n(c)[nt()]), he(D, "min", kt()), he(D, "max", n(U)), he(D, "step", bt()), he(D, "aria-label", `${mt() ?? ""} value`), Vr(D, n(c)[nt()]);
            }), J("input", Ze, (Y) => p({ [nt()]: Number(Y.currentTarget.value) })), J("input", D, (Y) => p({ [nt()]: Number(Y.currentTarget.value) })), S(Ke, le);
          }), q(() => {
            I(Ne, n(ze).title), I(Ye, n(ze).note);
          }), S(Xe, He);
        });
        var xe = b(Z, 2), ce = h(xe), me = b(xe, 2), se = h(me), we = b(me, 2);
        pt(we, 17, () => Id, Xn, (Xe, ze) => {
          const He = /* @__PURE__ */ F(() => f(n(ze))), pe = /* @__PURE__ */ F(() => n(c)[n(He)]), Ne = /* @__PURE__ */ F(() => n(ze).base[n(He)]);
          var Pe = c1(), Ye = h(Pe), Ve = h(Ye), Ke = b(Ve), it = h(Ke), gt = b(Ye, 2), nt = h(gt), mt = b(gt, 2);
          pt(mt, 17, () => o, Xn, (z, U) => {
            var le = /* @__PURE__ */ F(() => ea(n(U), 3));
            let Re = () => n(le)[0], Je = () => n(le)[1], Ue = () => n(le)[2];
            const Ze = /* @__PURE__ */ F(() => n(pe)[Re()] !== n(Ne)[Re()]);
            var D = i1();
            let ie;
            var Y = h(D), de = h(Y), Se = b(Y, 2), _e = b(Se, 2), Ee = b(_e, 2);
            qe(Ee, Je, () => n(Ze), () => () => p({
              [n(He)]: { ...n(pe), [Re()]: n(Ne)[Re()] }
            })), q(() => {
              ie = je(D, 1, "row svelte-1hh0fwb", null, ie, { moved: n(Ze) }), I(de, Je()), he(Se, "max", Ue()), he(Se, "step", Ue() === 1 ? 0.01 : 1), he(Se, "aria-label", `${n(d) ?? ""} ${s[n(ze).dark].title ?? ""} ${Je() ?? ""}`), Vr(Se, n(pe)[Re()]), he(_e, "max", Ue()), he(_e, "step", Ue() === 1 ? 0.01 : 1), he(_e, "aria-label", `${n(d) ?? ""} ${s[n(ze).dark].title ?? ""} ${Je() ?? ""} value`), Vr(_e, n(pe)[Re()]);
            }), J("input", Se, (Ie) => p({
              [n(He)]: {
                ...n(pe),
                [Re()]: Number(Ie.currentTarget.value)
              }
            })), J("input", _e, (Ie) => p({
              [n(He)]: {
                ...n(pe),
                [Re()]: Number(Ie.currentTarget.value)
              }
            })), S(z, D);
          });
          var kt = b(mt, 2);
          let ut;
          var bt = h(kt);
          q(
            (z, U) => {
              I(Ve, `${s[n(ze).dark].title ?? ""} `), I(it, n(d)), I(nt, s[n(ze).dark].note), ut = Rt(kt, "", ut, z), I(bt, U);
            },
            [
              () => ({ background: m(n(pe)) }),
              () => m(n(pe))
            ]
          ), S(Xe, Pe);
        });
        var ge = b(we, 2), ne = b(h(ge), 4);
        let tt;
        var ke = h(ne), G = h(ke), ve = b(ke, 2);
        qe(ve, () => "Blur at the edge", () => n(c).blurEdge !== Zr.blurEdge, () => () => k("blurEdge"));
        var Le = b(ge, 2), ae = b(h(Le), 4);
        pt(ae, 21, () => l, Xn, (Xe, ze) => {
          var He = /* @__PURE__ */ F(() => ea(n(ze), 2));
          let pe = () => n(He)[0], Ne = () => n(He)[1];
          var Pe = u1(), Ye = h(Pe), Ve = h(Ye), Ke = b(Ye);
          q(() => {
            I(Ve, pe()), I(Ke, ` — ${Ne() ?? ""}`);
          }), S(Xe, Pe);
        });
        var be = b(Le, 2), De = b(h(be), 4), Ge = h(De), ye = b(Ge, 2), Te = b(ye, 2), X = h(Te), Oe = b(De, 2);
        q(() => {
          I(ce, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), I(se, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), tt = je(ne, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: n(c).blurEdge !== Zr.blurEdge }), gd(G, n(c).blurEdge), I(X, n(u) ? "Copied" : "Copy"), Vr(Oe, n(_));
        }), J("click", me, R), J("change", G, (Xe) => p({ blurEdge: Xe.currentTarget.checked })), J("click", Ge, () => x(yr)), J("click", ye, () => x(Zr)), J("click", Te, T);
      }
      S(W, Q);
    };
    $(C, (W) => {
      n(i) && W(B);
    });
  }
  q(() => {
    L = je(E, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(i) }), he(H, "title", n(i) ? "Fold away" : "Open"), I(j, n(i) ? "–" : "+");
  }), Yi("innerWidth", (W) => w(v, W, !0)), J("click", H, () => w(i, !n(i))), S(e, E), Et();
}
Lt(["click", "input", "change"]);
function $s(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var v1 = /* @__PURE__ */ O('<button><span class="n svelte-1n46o8q"> </span> </button>'), p1 = /* @__PURE__ */ O("<h2> </h2>"), g1 = /* @__PURE__ */ O('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), m1 = /* @__PURE__ */ O('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), b1 = /* @__PURE__ */ O('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), _1 = /* @__PURE__ */ O('<div class="tablehead svelte-1n46o8q"><!></div>'), w1 = /* @__PURE__ */ O('<div class="muted pad svelte-1n46o8q">Loading…</div>'), y1 = /* @__PURE__ */ O("<!> <!> <!>", 1), x1 = /* @__PURE__ */ O('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), k1 = /* @__PURE__ */ O('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), S1 = /* @__PURE__ */ O(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), E1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), M1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), T1 = /* @__PURE__ */ O('<div class="empty svelte-1n46o8q"><!></div>'), A1 = /* @__PURE__ */ O('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), R1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), P1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), C1 = /* @__PURE__ */ O('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), L1 = /* @__PURE__ */ O('<div class="nothing svelte-1n46o8q"><!></div>'), O1 = /* @__PURE__ */ O('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function z1(e, t) {
  St(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ V("grid"), s = /* @__PURE__ */ V(0), o = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ V(Mt([])), c = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), u = /* @__PURE__ */ V(Mt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ V(null), v = /* @__PURE__ */ V(null), f = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), _ = /* @__PURE__ */ V(!1), p = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V(!1), R = /* @__PURE__ */ V(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ V(null), E = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(0), P = /* @__PURE__ */ V(null), H = /* @__PURE__ */ V(Mt({})), j = /* @__PURE__ */ V("newest");
  const C = /* @__PURE__ */ F(() => n(j) === "newest" || n(j) === "oldest");
  let B = /* @__PURE__ */ V(Mt(
    Cd()
    // "above" their days, "beside" them, or "off"
  )), W = /* @__PURE__ */ V(Mt(Cg())), Q = /* @__PURE__ */ V(Mt(
    lv()
    // how large the photographs are drawn, remembered too
  )), Z = /* @__PURE__ */ V(null), xe = /* @__PURE__ */ V(null), ce = /* @__PURE__ */ V(null), me = /* @__PURE__ */ V(null), se = /* @__PURE__ */ V(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const we = /* @__PURE__ */ F(() => n(ce) ? n(me) : n(xe)), ge = /* @__PURE__ */ F(() => n(ce) ? n(se) : n(R));
  let ne = /* @__PURE__ */ V(null), ke = /* @__PURE__ */ V(!1), G = /* @__PURE__ */ V(Mt([])), ve = /* @__PURE__ */ V(null), Le = null;
  const ae = /* @__PURE__ */ F(() => _l[n(s)]), be = /* @__PURE__ */ F(() => n(ae).table !== !1), De = /* @__PURE__ */ F(() => n(be) || n(ae).tree === !0), Ge = /* @__PURE__ */ F(() => n(ae).sheet !== !1 && (n(i) !== null || !n(De))), ye = /* @__PURE__ */ F(() => ({
    sort: n(j),
    ...Object.fromEntries(Object.entries(n(H)).filter(([, M]) => M.length > 0))
  })), Te = /* @__PURE__ */ F(() => ({ ...n(ye), ...Ql(n(W)) })), X = /* @__PURE__ */ F(() => n(H).kind?.length ? { kind: n(H).kind } : {}), Oe = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(ce)?.day, ...n(X) })), qe = /* @__PURE__ */ F(() => ({ ...n(Oe), ...Ql(n(W)) })), tt = /* @__PURE__ */ F(() => n(W).on ? "deck" : "plain"), Xe = /* @__PURE__ */ F(() => n(G).map((M) => M.key)), ze = /* @__PURE__ */ F(() => Op(n(G))), He = /* @__PURE__ */ F(() => hc(n(W)));
  At(() => {
    n(He), en(() => {
      w(G, [], !0), n(
        E
        // it would bring back stacks that are gone
      )?.undo && w(E, null);
    });
  }), At(() => {
    n(Te), en(() => {
      w(ve, null);
    });
  });
  const pe = (M) => n(a) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(s)}:${JSON.stringify(n(i))}`, Ne = /* @__PURE__ */ F(() => pe(n(ye))), Pe = /* @__PURE__ */ F(() => pe(n(Te))), Ye = /* @__PURE__ */ F(() => n(ae).rule === !1 || n(u).size === 0 ? [] : n(l).filter((M) => n(u).has(M.key)).map((M) => n(ae).toRule(M, n(o))).filter((M) => M && lc(n(v)?.rules ?? [], M) !== "exclude")), Ve = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ke = xd();
  function it(M, ee = null) {
    const { text: Ae, again: Qe } = zv(M), xt = new Set(n(T)?.retries);
    ee && Qe && xt.add(ee), w(T, { text: Ae, retries: xt }, !0);
  }
  function gt() {
    const { retries: M } = n(T);
    w(T, null);
    for (const ee of M) ee();
  }
  async function nt(M, ee = null) {
    try {
      return n(T)?.retries.size || w(T, null), await M();
    } catch (Ae) {
      return it(Ae, ee), null;
    }
  }
  function mt(M, { undo: ee = null } = {}) {
    w(E, { text: M, undo: ee }, !0);
  }
  const kt = () => n(we)?.refresh();
  async function ut(M) {
    const ee = await M;
    return n(T)?.retries.has(kt) && w(T, null), ee;
  }
  function bt({ error: M, ...ee }) {
    return M && it(M, kt), ee;
  }
  const z = kd(
    () => {
      w(p, !0), nt(async () => {
        const M = n(i), ee = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Ae, value: Qe } = await Ke(() => qt.counts(M, ee));
        Ae || (w(v, Qe, !0), w(f, M, !0));
      }).finally(() => {
        w(p, !1);
      });
    },
    220
  );
  async function U() {
    w(g, "loading");
    const M = await nt(() => qt.files());
    w(g, M, !0), w(_, !1), w(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function le(M = !1) {
    if (n(a) !== "triage" || !n(be)) {
      w(l, [], !0);
      return;
    }
    w(k, !0);
    const ee = n(ae).name === "source_folder" && n(o) ? { root: n(o) } : {};
    M && (ee.live = "1");
    const Ae = await nt(() => qt.screen(n(ae).name, ee));
    w(l, Ae?.rows ?? [], !0), w(k, !1);
  }
  let Re = !1;
  At(() => {
    n(s), n(a), en(() => {
      w(c, null), w(i, null), w(o, null), ie(), n(a) === "triage" && (le(), z.now(), Re || (Re = !0, U()));
    });
  }), At(() => {
    n(o), en(() => {
      n(a) === "triage" && (ie(), le());
    });
  });
  async function Je() {
    await nt(
      async () => {
        w(P, await qt.facets(), !0);
      },
      Je
    );
  }
  An(Je), At(() => {
    if (!n(P)) return;
    const M = n(P).stacking?.levels ?? [];
    en(() => {
      const ee = Lg(n(W), M);
      ee !== n(W) && w(W, Jl(ee), !0);
    });
  });
  function Ue(M, ee) {
    w(H, { ...n(H), [M]: ee }, !0);
  }
  function Ze(M) {
    if (n(ae).sheet !== !1) {
      if (n(ae).drill && !n(o)) {
        w(c, M.key, !0), w(
          i,
          {
            ...n(ae).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(o, M.key, !0), z();
        return;
      }
      w(c, M.key, !0), w(
        i,
        {
          ...n(ae).toRule(M, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), z();
    }
  }
  function D(M, ee, Ae) {
    const Qe = new Set(n(u)), xt = !Qe.has(M.key), vn = Ae && n(d) !== null ? n(l).findIndex((Ot) => Ot.key === n(d)) : -1, [xn, Kt] = vn < 0 ? [ee, ee] : vn < ee ? [vn, ee] : [ee, vn];
    for (let Ot = xn; Ot <= Kt; Ot++)
      xt ? Qe.add(n(l)[Ot].key) : Qe.delete(n(l)[Ot].key);
    w(u, Qe, !0), w(d, M.key, !0);
  }
  function ie() {
    w(u, /* @__PURE__ */ new Set(), !0), w(d, null);
  }
  function Y(M) {
    w(i, M, !0), w(
      c,
      null
      // it no longer corresponds to a row
    ), z();
  }
  function de(M = !1) {
    w(i, null), w(c, null), M && w(o, null), z.now();
  }
  async function Se() {
    w(
      _,
      !0
      // the distinct-content number now says so on its face
    ), Ou(L), await le(), z.now();
  }
  async function _e() {
    if (!n(i)) return;
    w(x, !0);
    const M = n(i).at === "end" ? void 0 : 0, ee = await nt(() => qt.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      },
      M
    ));
    w(x, !1), ee && (w(i, null), w(c, null), await Se());
  }
  async function Ee() {
    const M = n(Ye);
    if (!M.length) {
      ie();
      return;
    }
    w(x, !0);
    for (const ee of M)
      if (!await nt(() => qt.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      }))) break;
    w(x, !1), ie(), w(i, null), w(c, null), await Se();
  }
  async function Ie(M) {
    if (!M || Ho(n(Ve), M)) return;
    w(x, !0);
    const ee = await nt(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(ae).id} ${n(ae).title}`
    }));
    w(x, !1), ee && await Se();
  }
  const $e = (M) => Ie(oc(M.p ?? "")), ot = (M) => Ie(M.key);
  async function We(M) {
    w(x, !0), await nt(() => qt.deleteRule(M.id)), w(x, !1), await Se();
  }
  async function at(M, ee) {
    w(x, !0), await nt(() => qt.moveRule(M.id, ee)), w(x, !1), await Se();
  }
  async function Be() {
    await nt(async () => {
      w(P, await qt.facets(), !0);
    });
  }
  async function lt(M, ee) {
    const Ae = await nt(() => qt.override(M.s, ee));
    return Ae ? (w(_, !0), z(), Ae.decision) : M.o ?? null;
  }
  async function oe(M) {
    if (n(a) !== "grid") return qt.page(n(i), M);
    const ee = n(Pe), Ae = M ? 1e3 : 200, Qe = await ut(qt.photos({ limit: Ae, ...n(Te), ...M || {} }));
    return n(G).length && ee === n(Pe) && w(G, Cp(n(G), Qe.photos.map(ga)), !0), Qe;
  }
  const wt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Nt(M, ee, Ae, Qe = !1) {
    if (n(a) === "grid") {
      if (n(ke) && !n(ce)) {
        if (Qe && n(ve) !== null) {
          const xt = n(xe)?.itemsBetween(n(ve), Ae) ?? [];
          w(G, Gs(n(G), xt.map(ga), !Gt(M)), !0);
        } else
          w(G, zl(n(G), ga(M)), !0);
        w(ve, Ae, !0);
        return;
      }
      Pt(M, ee, Ae);
      return;
    }
    nt(() => qt.revealOrigin(M.id));
  }
  function Pt(M, ee, Ae) {
    w(
      Z,
      {
        name: M.k ?? null,
        frames: wt(M),
        cover: M.id,
        origin: ee && Mg(ee),
        prints: ee ? Tg(ee) : /* @__PURE__ */ new Map(),
        at: Ae,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Gt = (M) => n(G).some((ee) => ee.key === Es(M));
  function hn(M, ee) {
    Le = {
      from: n(G),
      adding: M === null || !Gt(M)
    }, ee !== null && w(ve, ee, !0);
  }
  function Dt(M) {
    w(G, Gs(Le.from, M.map(ga), Le.adding), !0);
  }
  function It() {
    Le = null;
  }
  function Xt() {
    w(G, [], !0), w(ve, null);
  }
  function te() {
    const M = n(G);
    Xt(), !(M.length < 2) && mt("Selection cleared", {
      undo: () => {
        w(ke, !0), w(G, M, !0);
      }
    });
  }
  function Ce(M, ee) {
    w(ke, !0), w(G, zl(n(G), ga(M)), !0), w(ve, ee, !0);
  }
  async function Fe(M, ee = !1) {
    const Ae = n(Pe), { from: Qe, items: xt } = await n(xe)?.dayAround(M) ?? { from: M, items: [] };
    !xt.length || Ae !== n(Pe) || (w(ke, !0), w(G, Gs(n(G), xt.map(ga), ee || !xt.every(Gt)), !0), w(ve, Qe, !0));
  }
  function ct(M, ee) {
    n(ke) ? Fe(ee) : M && Kr({ day: M }, ee);
  }
  const Bt = /* @__PURE__ */ F(() => n(Z) !== null && $s(n(Z).at, -1, n(ge).count, n(ge).exhausted) !== null), Vt = /* @__PURE__ */ F(() => n(Z) !== null && $s(n(Z).at, 1, n(ge).count, n(ge).exhausted) !== null), Yn = 120;
  let nr = !1, Hr = 0;
  async function Tt(M, ee = !1) {
    const Ae = performance.now();
    if (!n(Z) || nr || ee && Ae - Hr < Yn) return;
    const Qe = $s(n(Z).at, M, n(ge).count, n(ge).exhausted);
    if (Qe !== null) {
      Hr = Ae, nr = !0;
      try {
        const xt = await n(we)?.walkTo(Qe);
        if (!xt || !n(Z)) return;
        Pt(xt.item, xt.tile, Qe), n(Z).still = !0;
      } finally {
        nr = !1;
      }
    }
  }
  At(() => {
    const M = n(Z)?.at;
    if (M === void 0) return;
    const ee = setTimeout(
      () => {
        for (const Ae of [M + 1, M - 1]) {
          const Qe = Ae >= 0 && Ae < n(ge).count ? n(we)?.tileAt(Ae)?.item : null;
          Qe && (new Image().src = `/d/${Qe.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ee);
  });
  async function rr() {
    const M = n(Z)?.at ?? null;
    w(Z, null), await Dr(), M !== null && n(we)?.focusTile(M);
  }
  function Ct(M) {
    nt(() => qt.revealPhoto(M.id));
  }
  let jt = /* @__PURE__ */ V(!1);
  async function Rn(M) {
    if (n(jt)) return !1;
    w(jt, !0);
    try {
      return await nt(async () => (await qt.fixStack(M), !0)) ? (n(
        ce
        // hidden, so it waits until it is shown
      ) && n(xe)?.refresh(), await n(we)?.refresh(), !0) : !1;
    } finally {
      w(jt, !1);
    }
  }
  async function Tr(M, ee) {
    const { frames: Ae, cover: Qe, taken: xt } = n(Z), vn = M === "cover" ? Dv(Ae, ee) : M === "remove" ? Bv(ee) : qv(Ae, xt);
    if (!await Rn(vn) || (mt(M === "reset" && Ae.length === 1 ? "Put back in its stack" : Yr[M]), !n(Z))) return;
    const xn = M === "remove" ? Ae.filter((sr) => sr.id !== ee.id) : Ae, Kt = M === "cover" ? ee : xn.find((sr) => sr.id === Qe) ?? xn[0], Ot = await n(we)?.indexOf(Kt.id) ?? -1;
    if (!n(Z)) return;
    if (Ot < 0) {
      w(Z, null);
      return;
    }
    const { item: kn, tile: Lr } = n(we).tileAt(Ot);
    Pt(kn, Lr, Ot), n(Z).still = !0, n(Z).taken = M === "remove" ? [...xt, ee.s] : M === "reset" ? [] : xt;
  }
  const Yr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function ca() {
    const [M] = n(G)[0].ids, { photos: ee } = n(ze);
    if (!await Rn(Fv(n(G)))) return;
    Xt(), mt(`Stacked ${ht(ee)} photos`);
    const Ae = await n(xe)?.indexOf(M) ?? -1;
    Ae >= 0 && n(xe).flash(Ae);
  }
  function Ar(M, ee, Ae, Qe, xt) {
    w(ne, { item: M, tile: ee, at: Ae, x: Qe, y: xt }, !0);
  }
  function gn() {
    const M = n(ne)?.at ?? null;
    w(ne, null), M !== null && n(we)?.focusTile(M);
  }
  function Kn({ item: M, tile: ee, at: Ae }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Pt(M, ee, Ae)
      },
      ...n(ce) ? [] : [
        {
          label: "Same day",
          run: () => Kr({ photo: M.id }, Ae)
        }
      ],
      { label: "Show in folder", run: () => Ct(M) },
      ...n(ce) ? [] : [
        {
          label: Gt(M) ? "Deselect" : "Select",
          run: () => Ce(M, Ae)
        }
      ],
      ...n(ke) && !n(ce) && n(C) && n(B) !== "off" ? [{ label: "Select whole day", run: () => Fe(Ae, !0) }] : []
    ];
  }
  const Rr = (M) => qt.day({ photo: M, ...n(X) }).catch(() => null), ua = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function da(M, ee) {
    const Ae = await nt(() => qt.day({ ...M, ...n(X) }), ee);
    return Ae && !Ae.day && mt("That photo has no date, so it is not in any day"), Ae?.day ? Ae : null;
  }
  let Pr = null;
  async function Kr(M, ee) {
    const Ae = await da(M, () => Kr(M, ee));
    if (!Ae || n(ce)) return;
    const Qe = M.photo ?? null;
    w(Z, null), Pr = ee, n(
      xe
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Qe, entered: !0 }, "", ua(Ae.day)), w(ce, { ...Ae, photo: Qe }, !0);
  }
  async function Ca(M) {
    const ee = await da({ day: M }, () => Ca(M));
    !ee || !n(ce) || (history.replaceState({ ...history.state, photo: null }, "", ua(ee.day)), w(ce, { ...ee, photo: null }, !0));
  }
  function La() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ua(null)), Oa();
  }
  async function Oa() {
    w(Z, null), w(ne, null), n(ce) && (w(ce, null), await Dr(), Pr !== null && n(xe)?.flash(Pr), Pr = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), ee = M ? await da({ day: M }, fa) : null;
    if (!ee) {
      Oa();
      return;
    }
    w(Z, null), w(ne, null), w(ce, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  An(fa), At(() => {
    const M = n(ce)?.photo, ee = n(me);
    !M || !ee || en(async () => {
      const Ae = await ee.indexOf(M);
      Ae < 0 || n(ce)?.photo !== M || (await ee.walkTo(Ae), ee.flash(Ae));
    });
  });
  const y = (M) => ut(qt.photos({ limit: 500, ...n(qe), ...M || {} }));
  async function A() {
    const { photos: M } = n(ze);
    try {
      await navigator.clipboard.writeText(Np(
        {
          stacking: n(W),
          sort: n(j),
          filters: n(H)
        },
        n(G)
      )), mt(`Copied the ${M === 1 ? "id" : "ids"} of ${ht(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function N(M) {
    M.key !== "Escape" || n(a) !== "grid" || n(Z) || n(ne) || document.querySelector(".popover") || (n(ce) ? La() : n(G).length ? te() : w(ke, !1));
  }
  At(() => {
    document.title = n(ce) ? `${Ir(n(ce).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var K = O1();
  zt("popstate", fn, fa), zt("keydown", fn, N, !0);
  var re = et(K);
  {
    var fe = (M) => {
      {
        let ee = /* @__PURE__ */ F(() => n(C) ? n(B) : null), Ae = /* @__PURE__ */ F(() => n(W).on && n(G).length > 1 ? ca : null);
        Cv(M, {
          get facets() {
            return n(P);
          },
          get filters() {
            return n(H);
          },
          get sort() {
            return n(j);
          },
          get dates() {
            return n(ee);
          },
          get stacking() {
            return n(W);
          },
          get total() {
            return n(ge).total;
          },
          get tiles() {
            return n(ge).tiles;
          },
          get stacked() {
            return n(ge).stacked;
          },
          get loading() {
            return n(ge).loading;
          },
          get day() {
            return n(ce);
          },
          onday: Ca,
          onleaveday: La,
          get selecting() {
            return n(ke);
          },
          get selectedTally() {
            return n(ze);
          },
          onfilter: Ue,
          onsort: (Qe) => w(j, Qe, !0),
          ondates: (Qe) => w(B, Ld(Qe), !0),
          onstack: (Qe) => w(W, Jl(Qe), !0),
          get size() {
            return n(Q);
          },
          onzoom: (Qe) => w(Q, iv(Qe), !0),
          onclear: () => w(H, {}, !0),
          onselecting: (Qe) => {
            w(ke, Qe, !0), Qe || te();
          },
          oncopy: A,
          get onstackthese() {
            return n(Ae);
          },
          get fixing() {
            return n(jt);
          },
          ondeselect: te,
          ontriage: () => w(a, "triage")
        });
      }
    };
    $(re, (M) => {
      n(a) === "grid" && M(fe);
    });
  }
  var Me = b(re, 2);
  {
    var rt = (M) => {
      h1(M, {});
    };
    $(Me, (M) => {
      r && M(rt);
    });
  }
  var st = b(Me, 2);
  let yt;
  var Jt = h(st);
  {
    var ar = (M) => {
      var ee = x1(), Ae = h(ee), Qe = b(Ae, 4);
      pt(Qe, 21, () => _l, Xn, (Qt, an, or) => {
        var Ft = v1();
        let Sn;
        var Un = h(Ft), gr = h(Un), sn = b(Un, 1, !0);
        q(() => {
          Sn = je(Ft, 1, "nav svelte-1n46o8q", null, Sn, { on: or === n(s) }), he(Ft, "aria-current", or === n(s) ? "page" : void 0), I(gr, n(an).id), I(sn, n(an).title);
        }), J("click", Ft, () => w(s, or, !0)), S(Qt, Ft);
      });
      var xt = b(Qe, 2);
      {
        var vn = (Qt) => {
          var an = p1(), or = h(an);
          q(() => I(or, n(ae).picker)), S(Qt, an);
        };
        $(xt, (Qt) => {
          n(ae).picker && Qt(vn);
        });
      }
      var xn = b(xt, 2);
      {
        var Kt = (Qt) => {
          var an = y1(), or = et(an);
          {
            var Ft = (sn) => {
              var mn = _1(), bn = h(mn);
              {
                var Wn = (ir) => {
                  var cr = g1(), _n = et(cr), ur = /* @__PURE__ */ F(() => de.bind(null, !0)), za = b(_n, 2), Na = h(za);
                  q(() => I(Na, `in ${n(o) ?? ""}`)), J("click", _n, function(...Ia) {
                    n(ur)?.apply(this, Ia);
                  }), S(ir, cr);
                }, lr = (ir) => {
                  var cr = b1(), _n = et(cr), ur = h(_n), za = b(_n, 2);
                  {
                    var Na = (Ia) => {
                      var Sc = m1();
                      S(Ia, Sc);
                    };
                    $(za, (Ia) => {
                      n(l)[0]?.scope === "whole inventory" && Ia(Na);
                    });
                  }
                  q(() => I(ur, n(ae).relive)), J("click", _n, () => le(!0)), S(ir, cr);
                };
                $(bn, (ir) => {
                  n(ae).drill && n(o) ? ir(Wn) : ir(lr, -1);
                });
              }
              S(sn, mn);
            };
            $(or, (sn) => {
              (n(ae).drill && n(o) || n(ae).relive) && sn(Ft);
            });
          }
          var Sn = b(or, 2);
          {
            var Un = (sn) => {
              var mn = w1();
              S(sn, mn);
            };
            $(Sn, (sn) => {
              n(k) && sn(Un);
            });
          }
          var gr = b(Sn, 2);
          {
            let sn = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            Hg(gr, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(ae);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(sn);
              },
              get picked() {
                return n(c);
              },
              onpick: Ze,
              oncheck: D
            });
          }
          S(Qt, an);
        };
        $(xn, (Qt) => {
          n(be) && Qt(Kt);
        });
      }
      var Ot = b(xn, 2);
      {
        var kn = (Qt) => {
          a1(Qt, {
            get root() {
              return Aa;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(Ve);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(x);
            },
            onload: (an) => nt(() => qt.tree(an)),
            onpick: Ze,
            onexclude: ot
          });
        };
        $(Ot, (Qt) => {
          n(ae).tree && Qt(kn);
        });
      }
      var Lr = b(Ot, 2);
      {
        let Qt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), an = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        Pp(Lr, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(an);
          },
          get busy() {
            return n(x);
          },
          ondelete: We,
          onmove: at
        });
      }
      var sr = b(Lr, 2);
      yp(sr, { oncomplete: Be }), J("click", Ae, () => w(a, "grid")), S(M, ee);
    };
    $(Jt, (M) => {
      n(a) === "triage" && M(ar);
    });
  }
  var ha = b(Jt, 2), rn = h(ha);
  {
    var dt = (M) => {
      var ee = A1(), Ae = et(ee), Qe = h(Ae), xt = b(Ae, 2), vn = h(xt), xn = b(xt, 2);
      Rh(xn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(m);
        },
        get stale() {
          return n(_);
        },
        get busy() {
          return n(p);
        },
        onfiles: U
      });
      var Kt = b(xn, 2);
      {
        var Ot = (Ft) => {
          up(Ft, {});
        };
        $(Kt, (Ft) => {
          n(ae).name === "dimensions" && Ft(Ot);
        });
      }
      var kn = b(Kt, 2);
      {
        var Lr = (Ft) => {
          var Sn = k1(), Un = h(Sn), gr = h(Un), sn = b(Un, 2), mn = h(sn);
          {
            var bn = (_n) => {
              var ur = on("Already excluded.");
              S(_n, ur);
            }, Wn = (_n) => {
              var ur = on();
              q(
                (za, Na) => I(ur, `Saves ${za ?? ""} exclude ${n(Ye).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Na ?? ""}`),
                [
                  () => ht(n(Ye).length),
                  () => n(Ye).length < n(u).size ? ` ${ht(n(u).size - n(Ye).length)} already excluded.` : ""
                ]
              ), S(_n, ur);
            };
            $(mn, (_n) => {
              n(Ye).length ? _n(Wn, -1) : _n(bn);
            });
          }
          var lr = b(sn, 2), ir = h(lr), cr = b(lr, 2);
          q(
            (_n, ur) => {
              I(gr, `${_n ?? ""} ticked`), lr.disabled = n(x) || !n(Ye).length, I(ir, ur), cr.disabled = n(x);
            },
            [
              () => ht(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${ht(n(Ye).length)}`
            ]
          ), J("click", lr, Ee), J("click", cr, ie), S(Ft, Sn);
        };
        $(kn, (Ft) => {
          n(u).size && Ft(Lr);
        });
      }
      var sr = b(kn, 2);
      {
        let Ft = /* @__PURE__ */ F(() => n(f) === n(i) ? n(v) : null);
        Ep(sr, {
          get candidate() {
            return n(i);
          },
          get screen() {
            return n(ae);
          },
          get saving() {
            return n(x);
          },
          get counts() {
            return n(Ft);
          },
          get busy() {
            return n(p);
          },
          onedit: Y,
          onconfirm: _e,
          onclear: de
        });
      }
      var Qt = b(sr, 2);
      {
        var an = (Ft) => {
          var Sn = S1(), Un = h(Sn), gr = h(Un);
          {
            var sn = (bn) => {
              var Wn = on("No kept files match.");
              S(bn, Wn);
            }, mn = (bn) => {
              var Wn = on();
              q((lr) => I(Wn, `${lr ?? ""} files${n(R).loading ? " · loading…" : ""}`), [() => ht(n(R).total ?? n(R).count)]), S(bn, Wn);
            };
            $(gr, (bn) => {
              n(R).exhausted && !n(R).count ? bn(sn) : bn(mn, -1);
            });
          }
          S(Ft, Sn);
        }, or = (Ft) => {
          var Sn = T1(), Un = h(Sn);
          {
            var gr = (mn) => {
              var bn = E1();
              S(mn, bn);
            }, sn = (mn) => {
              var bn = M1(), Wn = et(bn), lr = h(Wn), ir = b(Wn, 2), cr = h(ir);
              q(() => {
                I(lr, `${n(ae).prompt ?? ""} on the left`), I(cr, `Its files appear here${n(ae).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), S(mn, bn);
            };
            $(Un, (mn) => {
              n(ae).sheet === !1 ? mn(gr) : mn(sn, -1);
            });
          }
          S(Ft, Sn);
        };
        $(Qt, (Ft) => {
          n(Ge) ? Ft(an) : Ft(or, -1);
        });
      }
      q(() => {
        I(Qe, n(ae).title), I(vn, n(ae).blurb);
      }), S(M, ee);
    };
    $(rn, (M) => {
      n(a) === "triage" && M(dt);
    });
  }
  var Zt = b(rn, 2);
  {
    var Ur = (M) => {
      var ee = Qn(), Ae = et(ee);
      uo(Ae, () => n(a), (Qe) => {
        {
          let xt = /* @__PURE__ */ F(() => n(a) === "grid" ? n(He) : ""), vn = /* @__PURE__ */ F(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), xn = /* @__PURE__ */ F(() => n(a) === "triage"), Kt = /* @__PURE__ */ F(() => n(a) === "grid" && n(ke)), Ot = /* @__PURE__ */ F(() => n(a) === "grid" ? n(tt) : "plain"), kn = /* @__PURE__ */ F(() => n(a) === "grid" ? n(Q) : void 0), Lr = /* @__PURE__ */ F(() => !n(ce)), sr = /* @__PURE__ */ F(() => n(a) === "grid" && n(C) ? n(j) : null), Qt = /* @__PURE__ */ F(() => n(a) === "grid" ? Ar : null);
          yn(
            Vl(Qe, {
              get key() {
                return n(Ne);
              },
              get grouped() {
                return n(xt);
              },
              fetchPage: oe,
              get total() {
                return n(vn);
              },
              get triage() {
                return n(xn);
              },
              get excludedDirs() {
                return n(Ve);
              },
              get selecting() {
                return n(Kt);
              },
              get selectedKeys() {
                return n(Xe);
              },
              get look() {
                return n(Ot);
              },
              get tall() {
                return n(kn);
              },
              get active() {
                return n(Lr);
              },
              get dated() {
                return n(sr);
              },
              get dates() {
                return n(B);
              },
              onDay: ct,
              get onMenu() {
                return n(Qt);
              },
              onActivate: Nt,
              onOverride: lt,
              onExcludeFolder: $e,
              onSweepStart: hn,
              onSweepMove: Dt,
              onSweepEnd: It,
              onState: (an) => w(R, { ...n(R), ...bt(an) }, !0)
            }),
            (an) => w(xe, an, !0),
            () => n(xe)
          );
        }
      }), S(M, ee);
    };
    $(Zt, (M) => {
      (n(Ge) || n(a) === "grid") && M(Ur);
    });
  }
  var Cr = b(Zt, 2);
  {
    var gc = (M) => {
      var ee = L1(), Ae = h(ee);
      {
        var Qe = (Kt) => {
          var Ot = R1(), kn = b(et(Ot), 2);
          J("click", kn, La), S(Kt, Ot);
        }, xt = (Kt) => {
          var Ot = P1(), kn = b(et(Ot), 2);
          J("click", kn, () => w(H, {}, !0)), S(Kt, Ot);
        }, vn = /* @__PURE__ */ F(() => Object.values(n(H)).some((Kt) => Kt.length)), xn = (Kt) => {
          var Ot = C1(), kn = b(et(Ot), 2);
          J("click", kn, () => location.assign("/add")), S(Kt, Ot);
        };
        $(Ae, (Kt) => {
          n(ce) ? Kt(Qe) : n(vn) ? Kt(xt, 1) : Kt(xn, -1);
        });
      }
      S(M, ee);
    };
    $(Cr, (M) => {
      n(a) === "grid" && n(ge).total === 0 && !n(ge).loading && M(gc);
    });
  }
  var mc = b(Cr, 2);
  {
    var bc = (M) => {
      {
        let ee = /* @__PURE__ */ F(() => JSON.stringify(n(Oe)));
        yn(
          Vl(M, {
            get key() {
              return n(ee);
            },
            get grouped() {
              return n(He);
            },
            fetchPage: y,
            get look() {
              return n(tt);
            },
            get tall() {
              return n(Q);
            },
            onMenu: Ar,
            onActivate: Nt,
            onState: (Ae) => w(se, { ...n(se), ...bt(Ae) }, !0)
          }),
          (Ae) => w(me, Ae, !0),
          () => n(me)
        );
      }
    };
    $(mc, (M) => {
      n(ce) && M(bc);
    });
  }
  var Uo = b(st, 2);
  {
    var _c = (M) => {
      {
        let ee = /* @__PURE__ */ F(() => n(ce) ? null : (Ae) => Kr({ photo: Ae }, n(Z).at));
        sp(M, {
          get frames() {
            return n(Z).frames;
          },
          get cover() {
            return n(Z).cover;
          },
          get origin() {
            return n(Z).origin;
          },
          get prints() {
            return n(Z).prints;
          },
          get name() {
            return n(Z).name;
          },
          get still() {
            return n(Z).still;
          },
          get fixing() {
            return n(jt);
          },
          onfix: Tr,
          caption: Rr,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(Bt);
          },
          get forward() {
            return n(Vt);
          },
          onstep: Tt,
          onreveal: Ct,
          onclose: rr
        });
      }
    };
    $(Uo, (M) => {
      n(Z) && M(_c);
    });
  }
  var Wo = b(Uo, 2);
  {
    var wc = (M) => {
      {
        let ee = /* @__PURE__ */ F(() => Kn(n(ne)));
        Vi(M, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(ee);
          },
          onclose: gn
        });
      }
    };
    $(Wo, (M) => {
      n(ne) && M(wc);
    });
  }
  var Go = b(Wo, 2);
  let Xo;
  var Vo = h(Go);
  {
    var yc = (M) => {
      {
        let ee = /* @__PURE__ */ F(() => n(T)?.text), Ae = /* @__PURE__ */ F(() => n(T)?.retries.size ? { label: "Try again", run: gt } : null);
        $l(M, {
          error: !0,
          get text() {
            return n(ee);
          },
          get action() {
            return n(Ae);
          },
          onclose: () => w(T, null)
        });
      }
    };
    $(Vo, (M) => {
      n(T) && M(yc);
    });
  }
  var xc = b(Vo, 2);
  {
    var kc = (M) => {
      var ee = Qn(), Ae = et(ee);
      uo(Ae, () => n(E), (Qe) => {
        {
          let xt = /* @__PURE__ */ F(() => n(E)?.text), vn = /* @__PURE__ */ F(() => n(E)?.undo ? { label: "Undo", run: n(E).undo } : null);
          $l(Qe, {
            get text() {
              return n(xt);
            },
            get action() {
              return n(vn);
            },
            onclose: () => w(E, null)
          });
        }
      }), S(M, ee);
    };
    $(xc, (M) => {
      n(E) && M(kc);
    });
  }
  q(() => {
    yt = je(st, 1, "shell", null, yt, { bare: n(a) === "grid" }), Xo = je(Go, 1, "status", null, Xo, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(Z) || n(ke) && !n(ce))
    });
  }), S(e, K), Et();
}
Lt(["click"]);
Mf();
Bo();
Qu(location.pathname === "/add" ? Sh : z1, { target: document.getElementById("app") });
