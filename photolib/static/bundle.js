var to = Array.isArray, lc = Array.prototype.indexOf, Wa = Array.prototype.includes, as = Array.from, ic = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, cc = Object.getOwnPropertyDescriptors, uc = Object.prototype, dc = Array.prototype, Pl = Object.getPrototypeOf, Io = Object.isExtensible;
function fc(t) {
  return typeof t == "function";
}
const hn = () => {
};
function vc(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function Cl() {
  var t, n, r = new Promise((a, s) => {
    t = a, n = s;
  });
  return { promise: r, resolve: t, reject: n };
}
function hc(t, n, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function Dr(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === n) break;
  return r;
}
const tn = 2, ta = 4, ss = 8, Ll = 1 << 24, zn = 16, Bn = 32, mr = 64, Ls = 128, Fn = 512, Jt = 1024, Zt = 2048, Zn = 4096, pn = 8192, An = 16384, Yr = 32768, Ns = 1 << 25, Mr = 65536, Ua = 1 << 17, pc = 1 << 18, ca = 1 << 19, gc = 1 << 20, ar = 1 << 25, qr = 65536, Ga = 1 << 21, $r = 1 << 22, Sr = 1 << 23, jr = Symbol("$state"), mc = Symbol("legacy props"), _c = Symbol(""), Nl = Symbol("attributes"), Os = Symbol("class"), Is = Symbol("style"), Ds = Symbol("text"), Ba = Symbol("form reset"), Ta = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), bc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function wc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function yc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function xc(t, n, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function kc(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Sc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ec(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Mc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Tc(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Ac() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Rc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Pc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Cc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Lc = 1, Nc = 2, Ol = 4, Oc = 8, Ic = 16, Dc = 1, jc = 4, zc = 8, Fc = 16, Bc = 1, qc = 2, Hc = 4, Il = 1, Yc = 2, Vt = Symbol("uninitialized"), Kc = "http://www.w3.org/1999/xhtml";
function Wc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Uc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Gc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Dl(t) {
  return t === this.v;
}
function Xc(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function jl(t) {
  return !Xc(t, this.v);
}
let cn = null;
function na(t) {
  cn = t;
}
function St(t, n = !1, r) {
  cn = {
    p: cn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      ft
    ),
    l: null
  };
}
function Et(t) {
  var n = (
    /** @type {ComponentContext} */
    cn
  ), r = n.e;
  if (r !== null) {
    n.e = null;
    for (var a of r)
      ni(a);
  }
  return t !== void 0 && (n.x = t), n.i = !0, cn = n.p, t ?? /** @type {T} */
  {};
}
function zl() {
  return !0;
}
let Or = [];
function Fl() {
  var t = Or;
  Or = [], vc(t);
}
function Gn(t) {
  if (Or.length === 0 && !ka) {
    var n = Or;
    queueMicrotask(() => {
      n === Or && Fl();
    });
  }
  Or.push(t);
}
function Vc() {
  for (; Or.length > 0; )
    Fl();
}
function Bl(t) {
  var n = ft;
  if (n === null)
    return ht.f |= Sr, t;
  if ((n.f & Yr) === 0 && (n.f & ta) === 0)
    throw t;
  kr(t, n);
}
function kr(t, n) {
  if (!(n !== null && (n.f & An) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Ls) !== 0) {
        if ((n.f & Yr) === 0)
          throw t;
        try {
          n.b.error(t);
          return;
        } catch (r) {
          t = r;
        }
      }
      n = n.parent;
    }
    throw t;
  }
}
const Jc = -7169;
function zt(t, n) {
  t.f = t.f & Jc | n;
}
function no(t) {
  (t.f & Fn) !== 0 || t.deps === null ? zt(t, Jt) : zt(t, Zn);
}
function ql(t) {
  if (t !== null)
    for (const n of t)
      (n.f & tn) === 0 || (n.f & qr) === 0 || (n.f ^= qr, ql(
        /** @type {Derived} */
        n.deps
      ));
}
function Hl(t, n, r) {
  (t.f & Zt) !== 0 ? n.add(t) : (t.f & Zn) !== 0 && r.add(t), ql(t.deps), zt(t, Jt);
}
let Oa = !1;
function Zc(t) {
  var n = Oa;
  try {
    return Oa = !1, [t(), Oa];
  } finally {
    Oa = n;
  }
}
function Yl(t, n) {
  {
    const r = document.body;
    t.autofocus = !0, Gn(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let Do = !1;
function Qc() {
  Do || (Do = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Ba]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function $c(t, n, r, a = !0) {
  a && r();
  for (var s of n)
    t.addEventListener(s, r);
  Ra(() => {
    for (var o of n)
      t.removeEventListener(o, r);
  });
}
function cr(t) {
  var n = ht, r = ft;
  qn(null), or(null);
  try {
    return t();
  } finally {
    qn(n), or(r);
  }
}
function eu(t, n, r, a = r) {
  t.addEventListener(n, () => cr(r));
  const s = (
    /** @type {any} */
    t[Ba]
  );
  s ? t[Ba] = () => {
    s(), a(!0);
  } : t[Ba] = () => a(!0), Qc();
}
function tu(t) {
  let n = 0, r = Hr(0), a;
  return () => {
    lo() && (e(r), os(() => (n === 0 && (a = rn(() => t(() => Sa(r)))), n += 1, () => {
      Gn(() => {
        n -= 1, n === 0 && (a?.(), a = void 0, Sa(r));
      });
    })));
  };
}
var nu = Mr | ca;
function ru(t, n, r, a) {
  new au(t, n, r, a);
}
class au {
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
  #_ = tu(() => (this.#d = Hr(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(n, r, a, s) {
    this.#e = n, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        ft
      );
      l.b = this, l.f |= Ls, a(o);
    }, this.parent = /** @type {Effect} */
    ft.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Pa(() => {
      this.#v();
    }, nu);
  }
  #m() {
    try {
      this.#o = Dn(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(n);
    Gn(s), r && (this.#i = Dn(() => {
      r(
        this.#e,
        () => n,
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
  #b(n) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Gc();
        return;
      }
      r = !0, a && Cc(), this.#i !== null && Fr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(n, s), a = !1;
      } catch (l) {
        kr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#n = Dn(() => n(this.#e)), Gn(() => {
      var r = this.#s = document.createDocumentFragment(), a = gr();
      r.append(a), this.#o = this.#h(() => Dn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Fr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ut
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Dn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        co(this.#o, n);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Dn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ut
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(n) {
    this.is_pending = !1, n.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(n) {
    Hl(n, this.#f, this.#g);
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
  #h(n) {
    var r = ft, a = ht, s = cn;
    or(this.#a), qn(this.#a), na(this.#a.ctx);
    try {
      return Tr.ensure(), n();
    } catch (o) {
      return Bl(o), null;
    } finally {
      or(r), qn(a), na(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(n, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(n, r);
      return;
    }
    this.#c += n, this.#c === 0 && (this.#w(r), this.#n && Fr(this.#n, () => {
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
  update_pending_count(n, r) {
    this.#k(n, r), this.#p += n, !(!this.#d || this.#u) && (this.#u = !0, Gn(() => {
      this.#u = !1, this.#d && ra(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    ut?.is_fork ? (this.#o && ut.skip_effect(this.#o), this.#n && ut.skip_effect(this.#n), this.#i && ut.skip_effect(this.#i), ut.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Sn(this.#o), this.#o = null), this.#n && (Sn(this.#n), this.#n = null), this.#i && (Sn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Dn(() => {
            var i = (
              /** @type {Effect} */
              ft
            );
            i.b = this, i.f |= Ls, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return kr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Gn(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        kr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => kr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function su(t, n, r, a) {
  const s = Ea;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    ft
  ), c = ou(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & An) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (b) {
        kr(b, i);
      }
      Xa();
    }
  }
  var h = Kl();
  if (r.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ lu(g))).then(d).catch((g) => kr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Xa();
  }) : v();
}
function ou() {
  var t = (
    /** @type {Effect} */
    ft
  ), n = ht, r = cn, a = (
    /** @type {Batch} */
    ut
  );
  return function(o = !0) {
    or(t), qn(n), na(r), o && (t.f & An) === 0 && (a?.activate(), a?.apply());
  };
}
function Xa(t = !0) {
  or(null), qn(null), na(null), t && ut?.deactivate();
}
function Kl() {
  var t = (
    /** @type {Effect} */
    ft
  ), n = t.b, r = (
    /** @type {Batch} */
    ut
  ), a = !!n?.is_rendered();
  return n?.update_pending_count(1, r), r.increment(a, t), () => {
    n?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function Ea(t) {
  var n = tn | Zt;
  return ft !== null && (ft.f |= ca), {
    ctx: cn,
    deps: null,
    effects: null,
    equals: Dl,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Vt
    ),
    wv: 0,
    parent: ft,
    ac: null
  };
}
const _a = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function lu(t, n, r) {
  let a = (
    /** @type {Effect | null} */
    ft
  );
  a === null && yc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Hr(
    /** @type {V} */
    Vt
  ), l = !ht, i = /* @__PURE__ */ new Set();
  return ku(() => {
    var c = (
      /** @type {Effect} */
      ft
    ), u = Cl();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== Ta && u.reject(g);
      }).finally(Xa);
    } catch (g) {
      u.reject(g), Xa();
    }
    var d = (
      /** @type {Batch} */
      ut
    );
    if (l) {
      if ((c.f & Yr) !== 0)
        var h = Kl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(_a);
      else
        for (const g of i.values())
          g.reject(_a);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, b = void 0) => {
      h?.(), i.delete(u), b !== _a && (d.activate(), b ? (o.f |= Sr, ra(o, b)) : ((o.f & Sr) !== 0 && (o.f ^= Sr), ra(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Ra(() => {
    for (const c of i)
      c.reject(_a);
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
function I(t) {
  const n = /* @__PURE__ */ Ea(t);
  return li(n), n;
}
// @__NO_SIDE_EFFECTS__
function ro(t) {
  const n = /* @__PURE__ */ Ea(t);
  return n.equals = jl, n;
}
function iu(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var r = 0; r < n.length; r += 1)
      Sn(
        /** @type {Effect} */
        n[r]
      );
  }
}
function ao(t) {
  var n, r = ft, a = t.parent;
  if (!_r && a !== null && t.v !== Vt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (An | pn)) !== 0)
    return Wc(), t.v;
  or(a);
  try {
    t.f &= ~qr, iu(t), n = di(t);
  } finally {
    or(r);
  }
  return n;
}
function Wl(t) {
  var n = ao(t);
  if (!t.equals(n) && (t.wv = ci(), (!ut?.is_fork || t.deps === null) && (ut !== null ? (ut.capture(t, n, !0), js?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    zt(t, Jt);
    return;
  }
  _r || (Xn !== null ? (lo() || ut?.is_fork) && Xn.set(t, n) : no(t));
}
function cu(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && cr(() => {
        n.ac.abort(Ta), n.ac = null;
      }), n.fn !== null && (n.teardown = hn), Ma(n, 0), io(n));
}
function Ul(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && aa(n);
}
let fs = null, Kr = null, ut = null, js = null, Xn = null, zs = null, ka = !1, vs = !1, Vr = null, qa = null;
var jo = 0;
let uu = 1;
class Tr {
  id = uu++;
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
    Kr === null ? fs = Kr = this : (Kr.#t = this, this.#r = Kr), Kr = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
      for (var n = a, r = !1; n.parent !== null; ) {
        if (this.#f.has(n)) {
          r = !0;
          break;
        }
        n = n.parent;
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
  skip_effect(n) {
    this.#f.has(n) || this.#f.set(n, { d: [], m: [] }), this.#g.delete(n);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(n, r = (a) => this.schedule(a)) {
    var a = this.#f.get(n);
    if (a) {
      this.#f.delete(n);
      for (var s of a.d)
        zt(s, Zt), r(s);
      for (s of a.m)
        zt(s, Zn), r(s);
    }
    this.#g.add(n);
  }
  #m() {
    this.#e = !0, jo++ > 1e3 && (this.#h(), fu());
    for (const c of this.#c)
      this.#u.delete(c), zt(c, Zt), this.schedule(c);
    for (const c of this.#u)
      zt(c, Zn), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var r = Vr = [], a = [], s = qa = [];
    for (const c of n)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Vl(c), this.#_() || this.discard(), u;
      }
    if (ut = null, s.length > 0) {
      var o = Tr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Vr = null, qa = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Xl(c, u);
      s.length > 0 && /** @type {unknown} */
      ut.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), js = this, zo(a), zo(r), js = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ut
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
  #y(n, r, a) {
    n.f ^= Jt;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (Bn | mr)) !== 0, i = l && (o & Jt) !== 0, c = i || (o & pn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Jt : (o & ta) !== 0 ? r.push(s) : Ca(s) && ((o & zn) !== 0 && this.#u.add(s), aa(s));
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
    for (var n = this.#r; n !== null; ) {
      if (!n.is_fork) {
        for (const [r, [, a]] of this.current)
          if (n.current.has(r) && !a)
            return n;
      }
      n = n.#r;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(n) {
    for (const [a, s] of n.current)
      !this.previous.has(a) && n.previous.has(a) && this.previous.set(a, n.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of n.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    n.async_deriveds.clear(), this.transfer_effects(n.#c, n.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & tn) !== 0 && (a.f & (Zt | Zn)) === 0))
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
            o & ($r | zn) && !this.async_deriveds.has(l) && (this.#u.delete(l), zt(l, Zt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => n.discard()), n.#h(), ut = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var r = 0; r < n.length; r += 1)
      Hl(n[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, r, a = !1) {
    n.v !== Vt && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Sr) === 0 && (this.current.set(n, [r, a]), Xn?.set(n, r)), this.is_fork || (n.v = r);
  }
  activate() {
    ut = this;
  }
  deactivate() {
    ut = null, Xn = null;
  }
  flush() {
    try {
      vs = !0, ut = this, this.#m();
    } finally {
      jo = 0, zs = null, Vr = null, qa = null, vs = !1, ut = null, Xn = null, zr.clear();
    }
  }
  discard() {
    for (const n of this.#a) n(this);
    this.#a.clear();
    for (const n of this.async_deriveds.values())
      n.reject(_a);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#p.push(n);
  }
  #w() {
    for (let h = fs; h !== null; h = h.#t) {
      var n = h.id < this.id, r = [];
      for (const [v, [g, b]] of this.current) {
        if (h.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (n && g !== a)
            h.current.set(v, [g, b]);
          else
            continue;
        }
        r.push(v);
      }
      if (n)
        for (const [v, g] of this.async_deriveds) {
          const b = h.async_deriveds.get(v);
          b && g.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          n && h.discard();
        else if (r.length > 0) {
          if (n)
            for (const v of this.#g)
              h.unskip_effect(v, (g) => {
                (g.f & (zn | $r)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Gl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const b = this.current.get(v);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (An | pn | Ua)) === 0 && so(v, u, i) && ((v.f & ($r | zn)) !== 0 ? (zt(v, Zt), h.schedule(v)) : h.#c.add(v));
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
  increment(n, r) {
    if (this.#o += 1, n) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(n, r) {
    if (this.#o -= 1, n) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Gn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(n, r) {
    for (const a of n)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    n.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(n) {
    this.#l.add(n);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(n) {
    this.#a.add(n);
  }
  settled() {
    return (this.#i ??= Cl()).promise;
  }
  static ensure() {
    if (ut === null) {
      const n = ut = new Tr();
      !vs && !ka && Gn(() => {
        n.#e || n.flush();
      });
    }
    return ut;
  }
  apply() {
    {
      Xn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (zs = n, n.b?.is_pending && (n.f & (ta | ss | Ll)) !== 0 && (n.f & Yr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var r = n; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Vr !== null && r === ft && (ht === null || (ht.f & tn) === 0))
        return;
      if ((a & (mr | Bn)) !== 0) {
        if ((a & Jt) === 0)
          return;
        r.f ^= Jt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var n = this.#r, r = this.#t;
      n === null ? fs = r : n.#t = r, r === null ? Kr = n : r.#r = n, this.linked = !1;
    }
  }
}
function du(t) {
  var n = ka;
  ka = !0;
  try {
    for (var r; ; ) {
      if (Vc(), ut === null)
        return (
          /** @type {T} */
          r
        );
      ut.flush();
    }
  } finally {
    ka = n;
  }
}
function fu() {
  try {
    Mc();
  } catch (t) {
    kr(t, zs);
  }
}
let fr = null;
function zo(t) {
  var n = t.length;
  if (n !== 0) {
    for (var r = 0; r < n; ) {
      var a = t[r++];
      if ((a.f & (An | pn)) === 0 && Ca(a) && (fr = /* @__PURE__ */ new Set(), aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ai(a), fr?.size > 0)) {
        zr.clear();
        for (const s of fr) {
          if ((s.f & (An | pn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            fr.has(l) && (fr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (An | pn)) === 0 && aa(c);
          }
        }
        fr.clear();
      }
    }
    fr = null;
  }
}
function Gl(t, n, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & tn) !== 0 ? Gl(
        /** @type {Derived} */
        s,
        n,
        r,
        a
      ) : (o & ($r | zn)) !== 0 && (o & Zt) === 0 && so(s, n, a) && (zt(s, Zt), oo(
        /** @type {Effect} */
        s
      ));
    }
}
function so(t, n, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Wa.call(n, s))
        return !0;
      if ((s.f & tn) !== 0 && so(
        /** @type {Derived} */
        s,
        n,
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
function oo(t) {
  ut.schedule(t);
}
function Xl(t, n) {
  if (!((t.f & Bn) !== 0 && (t.f & Jt) !== 0)) {
    (t.f & Zt) !== 0 ? n.d.push(t) : (t.f & Zn) !== 0 && n.m.push(t), zt(t, Jt);
    for (var r = t.first; r !== null; )
      Xl(r, n), r = r.next;
  }
}
function Vl(t) {
  zt(t, Jt);
  for (var n = t.first; n !== null; )
    Vl(n), n = n.next;
}
let Va = /* @__PURE__ */ new Set();
const zr = /* @__PURE__ */ new Map();
let Jl = !1;
function Hr(t, n) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Dl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function G(t, n) {
  const r = Hr(t);
  return li(r), r;
}
// @__NO_SIDE_EFFECTS__
function vu(t, n = !1, r = !0) {
  const a = Hr(t);
  return n || (a.equals = jl), a;
}
function _(t, n, r = !1) {
  ht !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Vn || (ht.f & Ua) !== 0) && zl() && (ht.f & (tn | zn | $r | Ua)) !== 0 && (sr === null || !sr.has(t)) && Pc();
  let a = r ? Mt(n) : n;
  return ra(t, a, qa);
}
function ra(t, n, r = null) {
  if (!t.equals(n)) {
    zr.set(t, _r ? n : t.v);
    var a = Tr.ensure();
    if (a.capture(t, n), (t.f & tn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Zt) !== 0 && ao(s), Xn === null && no(s);
    }
    t.wv = ci(), Zl(t, Zt, r), ft !== null && (ft.f & Jt) !== 0 && (ft.f & (Bn | mr)) === 0 && (On === null ? Mu([t]) : On.push(t)), !a.is_fork && Va.size > 0 && !Jl && hu();
  }
  return n;
}
function hu() {
  Jl = !1;
  for (const t of Va) {
    (t.f & Jt) !== 0 && zt(t, Zn);
    let n;
    try {
      n = Ca(t);
    } catch {
      n = !0;
    }
    n && aa(t);
  }
  Va.clear();
}
function pu(t, n = 1) {
  var r = e(t), a = n === 1 ? r++ : r--;
  return _(t, r), a;
}
function Sa(t) {
  _(t, t.v + 1);
}
function Zl(t, n, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Zt) === 0;
      if (c && zt(l, n), (i & Ua) !== 0)
        Va.add(
          /** @type {Effect} */
          l
        );
      else if ((i & tn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Xn?.delete(u), (i & qr) === 0 && (i & Fn && (ft === null || (ft.f & Ga) === 0) && (l.f |= qr), Zl(u, Zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & zn) !== 0 && fr !== null && fr.add(d), r !== null ? r.push(d) : oo(d);
      }
    }
}
function Mt(t) {
  if (typeof t != "object" || t === null || jr in t)
    return t;
  const n = Pl(t);
  if (n !== uc && n !== dc)
    return t;
  var r = /* @__PURE__ */ new Map(), a = to(t), s = /* @__PURE__ */ G(0), o = Br, l = (i) => {
    if (Br === o)
      return i();
    var c = ht, u = Br;
    qn(null), qo(o);
    var d = i();
    return qn(c), qo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ G(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Ac();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ G(u.value);
          return r.set(c, h), h;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ G(Vt));
            r.set(c, d), Sa(s);
          }
        } else
          _(u, Vt), Sa(s);
        return !0;
      },
      get(i, c, u) {
        if (c === jr)
          return t;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || Qr(i, c)?.writable) && (d = l(() => {
          var g = Mt(h ? i[c] : Vt), b = /* @__PURE__ */ G(g);
          return b;
        }), r.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === Vt ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var h = r.get(c), v = h?.v;
          if (h !== void 0 && v !== Vt)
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
        if (c === jr)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Vt || Reflect.has(i, c);
        if (u !== void 0 || ft !== null && (!d || Qr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Mt(i[c]) : Vt, g = /* @__PURE__ */ G(v);
            return g;
          }), r.set(c, u));
          var h = e(u);
          if (h === Vt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = r.get(c), v = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var b = r.get(g + "");
            b !== void 0 ? _(b, Vt) : g in i && (b = l(() => /* @__PURE__ */ G(Vt)), r.set(g + "", b));
          }
        if (h === void 0)
          (!v || Qr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ G(void 0)), _(h, Mt(u)), r.set(c, h));
        else {
          v = h.v !== Vt;
          var y = l(() => Mt(u));
          _(h, y);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), x = Number(c);
            Number.isInteger(x) && x >= w.v && _(w, x + 1);
          }
          Sa(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== Vt;
        });
        for (var [u, d] of r)
          d.v !== Vt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Rc();
      }
    }
  );
}
function Fo(t) {
  try {
    if (t !== null && typeof t == "object" && jr in t)
      return t[jr];
  } catch {
  }
  return t;
}
function gu(t, n) {
  return Object.is(Fo(t), Fo(n));
}
var an, Ql, $l, ei;
function mu() {
  if (an === void 0) {
    an = window, Ql = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, r = Text.prototype;
    $l = Qr(n, "firstChild").get, ei = Qr(n, "nextSibling").get, Io(t) && (t[Os] = void 0, t[Nl] = null, t[Is] = void 0, t.__e = void 0), Io(r) && (r[Ds] = void 0);
  }
}
function gr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function vr(t) {
  return (
    /** @type {TemplateNode | null} */
    $l.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Aa(t) {
  return (
    /** @type {TemplateNode | null} */
    ei.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ vr(t);
}
function Qe(t, n = !1) {
  {
    var r = /* @__PURE__ */ vr(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Aa(r) : r;
  }
}
function p(t, n = 1, r = !1) {
  let a = t;
  for (; n--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Aa(a);
  return a;
}
function _u(t) {
  t.textContent = "";
}
function ti() {
  return !1;
}
function bu(t, n, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function wu(t) {
  ft === null && (ht === null && Ec(), Sc()), _r && kc();
}
function yu(t, n) {
  var r = n.last;
  r === null ? n.last = n.first = t : (r.next = t, t.prev = r, n.last = t);
}
function br(t, n) {
  var r = ft;
  r !== null && (r.f & pn) !== 0 && (t |= pn);
  var a = {
    ctx: cn,
    deps: null,
    nodes: null,
    f: t | Zt | Fn,
    first: null,
    fn: n,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  ut?.register_created_effect(a);
  var s = a;
  if ((t & ta) !== 0)
    Vr !== null ? Vr.push(a) : Tr.ensure().schedule(a);
  else if (n !== null) {
    try {
      aa(a);
    } catch (l) {
      throw Sn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ca) === 0 && (s = s.first, (t & zn) !== 0 && (t & Mr) !== 0 && s !== null && (s.f |= Mr));
  }
  if (s !== null && (s.parent = r, r !== null && yu(s, r), ht !== null && (ht.f & tn) !== 0 && (t & mr) === 0)) {
    var o = (
      /** @type {Derived} */
      ht
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function lo() {
  return ht !== null && !Vn;
}
function Ra(t) {
  const n = br(ss, null);
  return zt(n, Jt), n.teardown = t, n;
}
function Tt(t) {
  wu();
  var n = (
    /** @type {Effect} */
    ft.f
  ), r = !ht && (n & Bn) !== 0 && cn !== null && !cn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      cn
    );
    (a.e ??= []).push(t);
  } else
    return ni(t);
}
function ni(t) {
  return br(ta | gc, t);
}
function xu(t) {
  Tr.ensure();
  const n = br(mr | ca, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? Fr(n, () => {
      Sn(n), a(void 0);
    }) : (Sn(n), a(void 0));
  });
}
function ua(t) {
  return br(ta, t);
}
function ku(t) {
  return br($r | ca, t);
}
function os(t, n = 0) {
  return br(ss | n, t);
}
function z(t, n = [], r = [], a = []) {
  su(a, n, r, (s) => {
    br(ss, () => {
      t(...s.map(e));
    });
  });
}
function Pa(t, n = 0) {
  var r = br(zn | n, t);
  return r;
}
function Dn(t) {
  return br(Bn | ca, t);
}
function ri(t) {
  var n = t.teardown;
  if (n !== null) {
    const r = _r, a = ht;
    Bo(!0), qn(null);
    try {
      n.call(null);
    } finally {
      Bo(r), qn(a);
    }
  }
}
function io(t, n = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && cr(() => {
      s.abort(Ta);
    });
    var a = r.next;
    (r.f & mr) !== 0 ? r.parent = null : Sn(r, n), r = a;
  }
}
function Su(t) {
  for (var n = t.first; n !== null; ) {
    var r = n.next;
    (n.f & Bn) === 0 && Sn(n), n = r;
  }
}
function Sn(t, n = !0) {
  var r = !1;
  (n || (t.f & pc) !== 0) && t.nodes !== null && t.nodes.end !== null && (Eu(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= Ns, io(t, n && !r), Ma(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ri(t), t.f ^= Ns, t.f |= An;
  var s = t.parent;
  s !== null && s.first !== null && ai(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Eu(t, n) {
  for (; t !== null; ) {
    var r = t === n ? null : /* @__PURE__ */ Aa(t);
    t.remove(), t = r;
  }
}
function ai(t) {
  var n = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), n !== null && (n.first === t && (n.first = a), n.last === t && (n.last = r));
}
function Fr(t, n, r = !0) {
  var a = [];
  si(t, a, !0);
  var s = () => {
    r && Sn(t), n && n();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function si(t, n, r) {
  if ((t.f & pn) === 0) {
    t.f ^= pn;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & mr) === 0) {
        var l = (s.f & Mr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Bn) !== 0 && (t.f & zn) !== 0;
        si(s, n, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ja(t) {
  oi(t, !0);
}
function oi(t, n) {
  if ((t.f & pn) !== 0) {
    t.f ^= pn, (t.f & Jt) === 0 && (zt(t, Zt), Tr.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & Mr) !== 0 || (r.f & Bn) !== 0;
      oi(r, s ? n : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function co(t, n) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Aa(r);
      n.append(r), r = s;
    }
}
let Ha = !1, _r = !1;
function Bo(t) {
  _r = t;
}
let ht = null, Vn = !1;
function qn(t) {
  ht = t;
}
let ft = null;
function or(t) {
  ft = t;
}
let sr = null;
function li(t) {
  ht !== null && (sr ??= /* @__PURE__ */ new Set()).add(t);
}
let yn = null, Tn = 0, On = null;
function Mu(t) {
  On = t;
}
let ii = 1, Ir = 0, Br = Ir;
function qo(t) {
  Br = t;
}
function ci() {
  return ++ii;
}
function Ca(t) {
  var n = t.f;
  if ((n & Zt) !== 0)
    return !0;
  if (n & tn && (t.f &= ~qr), (n & Zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ca(
        /** @type {Derived} */
        o
      ) && Wl(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & Fn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Xn === null && zt(t, Jt);
  }
  return !1;
}
function ui(t, n, r = !0) {
  var a = t.reactions;
  if (a !== null && !(sr !== null && sr.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & tn) !== 0 ? ui(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (r ? zt(o, Zt) : (o.f & Jt) !== 0 && zt(o, Zn), oo(
        /** @type {Effect} */
        o
      ));
    }
}
function di(t) {
  var n = yn, r = Tn, a = On, s = ht, o = sr, l = cn, i = Vn, c = Br, u = t.f;
  yn = /** @type {null | Value[]} */
  null, Tn = 0, On = null, ht = (u & (Bn | mr)) === 0 ? t : null, sr = null, na(t.ctx), Vn = !1, Br = ++Ir, t.ac !== null && (cr(() => {
    t.ac.abort(Ta);
  }), t.ac = null);
  try {
    t.f |= Ga;
    var d = (
      /** @type {Function} */
      t.fn
    ), h = d();
    t.f |= Yr;
    var v = t.deps, g = ut?.is_fork;
    if (yn !== null) {
      var b;
      if (g || Ma(t, Tn), v !== null && Tn > 0)
        for (v.length = Tn + yn.length, b = 0; b < yn.length; b++)
          v[Tn + b] = yn[b];
      else
        t.deps = v = yn;
      if (lo() && (t.f & Fn) !== 0)
        for (b = Tn; b < v.length; b++)
          (v[b].reactions ??= []).push(t);
    } else !g && v !== null && Tn < v.length && (Ma(t, Tn), v.length = Tn);
    if (zl() && On !== null && !Vn && v !== null && (t.f & (tn | Zn | Zt)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      On.length; b++)
        ui(
          On[b],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (Ir++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = Ir;
      if (n !== null)
        for (const y of n)
          y.rv = Ir;
      On !== null && (a === null ? a = On : a.push(.../** @type {Source[]} */
      On));
    }
    return (t.f & Sr) !== 0 && (t.f ^= Sr), h;
  } catch (y) {
    return Bl(y);
  } finally {
    t.f ^= Ga, yn = n, Tn = r, On = a, ht = s, sr = o, na(l), Vn = i, Br = c;
  }
}
function Tu(t, n) {
  let r = n.reactions;
  if (r !== null) {
    var a = lc.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = n.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (n.f & tn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (yn === null || !Wa.call(yn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Fn) !== 0 && (o.f ^= Fn, o.f &= ~qr), o.v !== Vt && no(o), o.ac !== null && cr(() => {
      o.ac.abort(Ta), o.ac = null, zt(o, Zt);
    }), cu(o), Ma(o, 0);
  }
}
function Ma(t, n) {
  var r = t.deps;
  if (r !== null)
    for (var a = n; a < r.length; a++)
      Tu(t, r[a]);
}
function aa(t) {
  var n = t.f;
  if ((n & An) === 0) {
    zt(t, Jt);
    var r = ft, a = Ha;
    ft = t, Ha = (n & (Bn | mr)) === 0;
    try {
      (n & (zn | Ll)) !== 0 ? Su(t) : io(t), ri(t);
      var s = di(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = ii;
      var o;
    } finally {
      Ha = a, ft = r;
    }
  }
}
async function Ar() {
  await Promise.resolve(), du();
}
function e(t) {
  var n = t.f, r = (n & tn) !== 0;
  if (ht !== null && !Vn) {
    var a = ft !== null && (ft.f & An) !== 0;
    if (!a && (sr === null || !sr.has(t))) {
      var s = ht.deps;
      if ((ht.f & Ga) !== 0)
        t.rv < Ir && (t.rv = Ir, yn === null && s !== null && s[Tn] === t ? Tn++ : yn === null ? yn = [t] : yn.push(t));
      else {
        ht.deps ??= [], Wa.call(ht.deps, t) || ht.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [ht] : Wa.call(o, ht) || o.push(ht);
      }
    }
  }
  if (_r && zr.has(t))
    return zr.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (_r) {
      var i = l.v;
      return ((l.f & Jt) === 0 && l.reactions !== null || vi(l)) && (i = ao(l)), zr.set(l, i), i;
    }
    var c = (l.f & Fn) === 0 && !Vn && ht !== null && (Ha || (ht.f & Fn) !== 0), u = (l.f & Yr) === 0;
    Ca(l) && (c && (l.f |= Fn), Wl(l)), c && !u && (Ul(l), fi(l));
  }
  if (Xn?.has(t))
    return Xn.get(t);
  if ((t.f & Sr) !== 0)
    throw t.v;
  return t.v;
}
function fi(t) {
  if (t.f |= Fn, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & tn) !== 0 && (n.f & Fn) === 0 && (Ul(
        /** @type {Derived} */
        n
      ), fi(
        /** @type {Derived} */
        n
      ));
}
function vi(t) {
  if (t.v === Vt) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (zr.has(n) || (n.f & tn) !== 0 && vi(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function rn(t) {
  var n = Vn;
  try {
    return Vn = !0, t();
  } finally {
    Vn = n;
  }
}
const Au = ["touchstart", "touchmove"];
function Ru(t) {
  return Au.includes(t);
}
const ba = Symbol("events"), hi = /* @__PURE__ */ new Set(), Fs = /* @__PURE__ */ new Set();
function Pu(t, n, r, a = {}) {
  function s(o) {
    if (a.capture || Bs.call(n, o), !o.cancelBubble)
      return cr(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Gn(() => {
    n.addEventListener(t, s, a);
  }) : n.addEventListener(t, s, a), s;
}
function bt(t, n, r, a, s) {
  var o = { capture: a, passive: s }, l = Pu(t, n, r, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Ra(() => {
    n.removeEventListener(t, l, o);
  });
}
function J(t, n, r) {
  (n[ba] ??= {})[t] = r;
}
function Ct(t) {
  for (var n = 0; n < t.length; n++)
    hi.add(t[n]);
  for (var r of Fs)
    r(t);
}
let Ho = null;
function Bs(t) {
  var n = this, r = (
    /** @type {Node} */
    n.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  Ho = t;
  var l = 0, i = Ho === t && t[ba];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[ba] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    ic(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = ht, h = ft;
    qn(null), or(null);
    try {
      for (var v, g = []; o !== null && o !== n; ) {
        try {
          var b = o[ba]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && b.call(o, t);
        } catch (y) {
          v ? g.push(y) : v = y;
        }
        if (t.cancelBubble) break;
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
      t[ba] = n, delete t.currentTarget, qn(d), or(h);
    }
  }
}
const Cu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Lu(t) {
  return (
    /** @type {string} */
    Cu?.createHTML(t) ?? t
  );
}
function pi(t) {
  var n = bu("template");
  return n.innerHTML = Lu(t.replaceAll("<!>", "<!---->")), n.content;
}
function sa(t, n) {
  var r = (
    /** @type {Effect} */
    ft
  );
  r.nodes === null && (r.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, n) {
  var r = (n & Il) !== 0, a = (n & Yc) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = pi(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ vr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Ql ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(l)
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
function Nu(t, n, r = "svg") {
  var a = !t.startsWith("<!>"), s = (n & Il) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        pi(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ vr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ vr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ vr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ vr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      sa(d, h);
    } else
      sa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Pn(t, n) {
  return /* @__PURE__ */ Nu(t, n, "svg");
}
function $t(t = "") {
  {
    var n = gr(t + "");
    return sa(n, n), n;
  }
}
function Jn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), r = gr();
  return t.append(n, r), sa(n, r), t;
}
function k(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let qs = !0;
function C(t, n) {
  var r = n == null ? "" : typeof n == "object" ? `${n}` : n;
  r !== /** @type {any} */
  (t[Ds] ??= t.nodeValue) && (t[Ds] = r, t.nodeValue = `${r}`);
}
function Ou(t, n) {
  return Iu(t, n);
}
const Ia = /* @__PURE__ */ new Map();
function Iu(t, { target: n, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  mu();
  var c = void 0, u = xu(() => {
    var d = r ?? n.appendChild(gr());
    ru(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        St({});
        var b = (
          /** @type {ComponentContext} */
          cn
        );
        o && (b.c = o), s && (a.$$events = s), qs = l, c = t(g, a) || {}, qs = !0, Et();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var b = 0; b < g.length; b++) {
        var y = g[b];
        if (!h.has(y)) {
          h.add(y);
          var m = Ru(y);
          for (const T of [n, document]) {
            var w = Ia.get(T);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Ia.set(T, w));
            var x = w.get(y);
            x === void 0 ? (T.addEventListener(y, Bs, { passive: m }), w.set(y, 1)) : w.set(y, x + 1);
          }
        }
      }
    };
    return v(as(hi)), Fs.add(v), () => {
      for (var g of h)
        for (const m of [n, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Ia.get(m)
          ), y = (
            /** @type {number} */
            b.get(g)
          );
          --y == 0 ? (m.removeEventListener(g, Bs), b.delete(g), b.size === 0 && Ia.delete(m)) : b.set(g, y);
        }
      Fs.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Du.set(c, u), c;
}
let Du = /* @__PURE__ */ new WeakMap();
class uo {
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
  constructor(n, r = !0) {
    this.anchor = n, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (n) => {
    if (this.#e.has(n)) {
      var r = (
        /** @type {Key} */
        this.#e.get(n)
      ), a = this.#r.get(r);
      if (a)
        Ja(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ja(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Sn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            co(l, u), u.append(gr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Sn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Fr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (n) => {
    this.#e.delete(n);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Sn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, r) {
    var a = (
      /** @type {Batch} */
      ut
    ), s = ti();
    if (r && !this.#r.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = gr();
        o.append(l), this.#t.set(n, {
          effect: Dn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          n,
          Dn(() => r(this.anchor))
        );
    if (this.#e.set(a, n), s) {
      for (const [i, c] of this.#r)
        i === n ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === n ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function V(t, n, r = !1) {
  var a = new uo(t), s = r ? Mr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Pa(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const ju = Symbol("NaN");
function Hs(t, n, r) {
  var a = new uo(t);
  Pa(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    ju), a.ensure(s, r);
  });
}
function jn(t, n) {
  return n;
}
function zu(t, n, r) {
  for (var a = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let h = n[i];
    Fr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Ys(t, as(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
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
      _u(d), d.append(u), t.items.clear();
    }
    Ys(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ys(t, n, r = !0) {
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
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (a?.has(o)) {
      o.f |= ar;
      const l = document.createDocumentFragment();
      co(o, l);
    } else
      Sn(n[s], r);
  }
}
var Yo;
function ct(t, n, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & Ol) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(gr());
  }
  var d = null, h = /* @__PURE__ */ ro(() => {
    var T = r();
    return (
      /** @type {V[]} */
      to(T) ? T : T == null ? [] : as(T)
    );
  }), v, g = /* @__PURE__ */ new Map(), b = !0;
  function y(T) {
    (x.effect.f & An) === 0 && (x.pending.delete(T), x.fallback = d, Fu(x, v, l, n, a), d !== null && (v.length === 0 ? (d.f & ar) === 0 ? Ja(d) : (d.f ^= ar, wa(d, null, l)) : Fr(d, () => {
      d = null;
    })));
  }
  function m(T) {
    x.pending.delete(T);
  }
  var w = Pa(() => {
    v = /** @type {V[]} */
    e(h);
    for (var T = v.length, E = /* @__PURE__ */ new Set(), R = (
      /** @type {Batch} */
      ut
    ), N = ti(), q = 0; q < T; q += 1) {
      var D = v[q], H = a(D, q), j = b ? null : i.get(H);
      j ? (j.v && ra(j.v, D), j.i && ra(j.i, q), N && R.unskip_effect(j.e)) : (j = Bu(
        i,
        b ? l : Yo ??= gr(),
        D,
        H,
        q,
        s,
        n,
        r
      ), b || (j.e.f |= ar), i.set(H, j)), E.add(H);
    }
    if (T === 0 && o && !d && (b ? d = Dn(() => o(l)) : (d = Dn(() => o(Yo ??= gr())), d.f |= ar)), T > E.size && xc(), !b)
      if (g.set(R, E), N) {
        for (const [Q, O] of i)
          E.has(Q) || R.skip_effect(O.e);
        R.oncommit(y), R.ondiscard(m);
      } else
        y(R);
    e(h);
  }), x = { effect: w, items: i, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function pa(t) {
  for (; t !== null && (t.f & Bn) === 0; )
    t = t.next;
  return t;
}
function Fu(t, n, r, a, s) {
  var o = (a & Oc) !== 0, l = n.length, i = t.items, c = pa(t.effect.first), u, d = null, h, v = [], g = [], b, y, m, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = n[w], y = s(b, w), m = /** @type {EachItem} */
      i.get(y).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (w = 0; w < l; w += 1) {
    if (b = n[w], y = s(b, w), m = /** @type {EachItem} */
    i.get(y).e, t.outrogroups !== null)
      for (const j of t.outrogroups)
        j.pending.delete(m), j.done.delete(m);
    if ((m.f & pn) !== 0 && (Ja(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
      if (m.f ^= ar, m === c)
        wa(m, null, r);
      else {
        var x = d ? d.next : c;
        m === t.effect.last && (t.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), xr(t, d, m), xr(t, m, x), wa(m, x, r), d = m, v = [], g = [], c = pa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < g.length) {
          var T = g[0], E;
          d = T.prev;
          var R = v[0], N = v[v.length - 1];
          for (E = 0; E < v.length; E += 1)
            wa(v[E], T, r);
          for (E = 0; E < g.length; E += 1)
            u.delete(g[E]);
          xr(t, R.prev, N.next), xr(t, d, R), xr(t, N, T), c = T, d = N, w -= 1, v = [], g = [];
        } else
          u.delete(m), wa(m, c, r), xr(t, m.prev, m.next), xr(t, m, d === null ? t.effect.first : d.next), xr(t, d, m), d = m;
        continue;
      }
      for (v = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = pa(c.next);
      if (c === null)
        continue;
    }
    (m.f & ar) === 0 && v.push(m), d = m, c = pa(m.next);
  }
  if (t.outrogroups !== null) {
    for (const j of t.outrogroups)
      j.pending.size === 0 && (Ys(t, as(j.done)), t.outrogroups?.delete(j));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var q = [];
    if (u !== void 0)
      for (m of u)
        (m.f & pn) === 0 && q.push(m);
    for (; c !== null; )
      (c.f & pn) === 0 && c !== t.fallback && q.push(c), c = pa(c.next);
    var D = q.length;
    if (D > 0) {
      var H = (a & Ol) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < D; w += 1)
          q[w].nodes?.a?.measure();
        for (w = 0; w < D; w += 1)
          q[w].nodes?.a?.fix();
      }
      zu(t, q, H);
    }
  }
  o && Gn(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function Bu(t, n, r, a, s, o, l, i) {
  var c = (l & Lc) !== 0 ? (l & Ic) === 0 ? /* @__PURE__ */ vu(r, !1, !1) : Hr(r) : null, u = (l & Nc) !== 0 ? Hr(s) : null;
  return {
    v: c,
    i: u,
    e: Dn(() => (o(n, c ?? r, u ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function wa(t, n, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = n && (n.f & ar) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function xr(t, n, r) {
  n === null ? t.effect.first = r : n.next = r, r === null ? t.effect.last = n : r.prev = n;
}
function ls(t, n, ...r) {
  var a = new uo(t);
  Pa(() => {
    const s = n() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Mr);
}
const qu = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => qu(),
  tasks: /* @__PURE__ */ new Set()
};
function gi() {
  const t = hr.now();
  hr.tasks.forEach((n) => {
    n.c(t) || (hr.tasks.delete(n), n.f());
  }), hr.tasks.size !== 0 && hr.tick(gi);
}
function Hu(t) {
  let n;
  return hr.tasks.size === 0 && hr.tick(gi), {
    promise: new Promise((r) => {
      hr.tasks.add(n = { c: t, f: r });
    }),
    abort() {
      hr.tasks.delete(n);
    }
  };
}
function Da(t, n) {
  cr(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function Yu(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Ko(t) {
  const n = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Yu(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const Ku = (t) => t;
function Wu(t, n, r) {
  var a = (
    /** @type {Effect} */
    ft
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
        const u = n()(this.element, { from: o, to: l }, r?.());
        i = Za(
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
        var { position: u, width: d, height: h } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = h;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var b = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${b}` : b;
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
function lr(t, n, r, a) {
  var s = (t & Bc) !== 0, o = (t & qc) !== 0, l = s && o, i = (t & Hc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, h = n.style.overflow, v, g;
  function b() {
    return cr(() => u ??= r()(n, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var y = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = Za(
        n,
        b(),
        g,
        1,
        () => {
          Da(n, "introstart");
        },
        () => {
          Da(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = h;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      n.inert = !0, g = Za(
        n,
        b(),
        v,
        0,
        () => {
          Da(n, "outrostart");
        },
        () => {
          Da(n, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ft
  );
  if ((m.nodes.t ??= []).push(y), s && qs) {
    var w = i;
    if (!w) {
      for (var x = (
        /** @type {Effect | null} */
        m.parent
      ); x && (x.f & Mr) !== 0; )
        for (; (x = x.parent) && (x.f & zn) === 0; )
          ;
      w = !x || (x.f & Yr) !== 0;
    }
    w && ua(() => {
      rn(() => y.in());
    });
  }
}
function Za(t, n, r, a, s, o) {
  var l = a === 1;
  if (fc(n)) {
    var i, c = !1;
    return Gn(() => {
      if (!c) {
        var w = n({ direction: l ? "in" : "out" });
        i = Za(t, w, r, a, s, o);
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
  if (r?.deactivate(), !n?.duration && !n?.delay)
    return s(), o(), {
      abort: hn,
      deactivate: hn,
      reset: hn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: h, easing: v = Ku } = n;
  var g = [];
  if (l && r === void 0 && (h && h(0, 1), d)) {
    var b = Ko(d(0, 1));
    g.push(b, b);
  }
  var y = () => 1 - a, m = t.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var x = a - w, T = (
      /** @type {number} */
      n.duration * Math.abs(x)
    ), E = [];
    if (T > 0) {
      var R = !1;
      if (d)
        for (var N = Math.ceil(T / 16.666666666666668), q = 0; q <= N; q += 1) {
          var D = w + x * v(q / N), H = Ko(d(D, 1 - D));
          E.push(H), R ||= H.overflow === "hidden";
        }
      R && (t.style.overflow = "hidden"), y = () => {
        var j = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return w + x * v(j / T);
      }, h && Hu(() => {
        if (m.playState !== "running") return !1;
        var j = y();
        return h(j, 1 - j), !0;
      });
    }
    m = t.animate(E, { duration: T, fill: "forwards" }), m.onfinish = () => {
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
function Yt(t, n, r) {
  ua(() => {
    var a = rn(() => n(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function mi(t) {
  var n, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (r = mi(t[n])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function Uu() {
  for (var t, n, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (n = mi(t)) && (a && (a += " "), a += n);
  return a;
}
function fo(t) {
  return typeof t == "object" ? Uu(t) : t ?? "";
}
const Wo = [...` 	
\r\f \v\uFEFF`];
function Gu(t, n, r) {
  var a = t == null ? "" : "" + t;
  if (n && (a = a ? a + " " + n : n), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Wo.includes(a[l - 1])) && (i === a.length || Wo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Uo(t, n = !1) {
  var r = n ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Xu(t, n) {
  if (n) {
    var r = "", a, s;
    return Array.isArray(n) ? (a = n[0], s = n[1]) : a = n, a && (r += Uo(a)), s && (r += Uo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function Ie(t, n, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[Os]
  );
  if (l !== r || l === void 0) {
    var i = Gu(r, a, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[Os] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function hs(t, n = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    n[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function kt(t, n, r, a) {
  var s = (
    /** @type {any} */
    t[Is]
  );
  if (s !== n) {
    var o = Xu(n, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[Is] = n;
  } else a && (Array.isArray(a) ? (hs(t, r?.[0], a[0]), hs(t, r?.[1], a[1], "important")) : hs(t, r, a));
  return a;
}
function ya(t, n, r = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!to(n))
      return Uc();
    for (var a of t.options)
      a.selected = n.includes(Go(a));
    return;
  }
  for (a of t.options) {
    var s = Go(a);
    if (gu(s, n)) {
      a.selected = !0;
      return;
    }
  }
  (!r || n !== void 0) && (t.selectedIndex = -1);
}
function ja(t) {
  var n = new MutationObserver(() => {
    "__value" in t && ya(t, t.__value);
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
  }), Ra(() => {
    n.disconnect();
  });
}
function Go(t) {
  return "__value" in t ? t.__value : t.value;
}
const Vu = Symbol("is custom element"), Ju = Symbol("is html"), Zu = bc ? "progress" : "PROGRESS";
function Xr(t, n) {
  var r = vo(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== Zu) || (t.value = n ?? "");
}
function Qu(t, n) {
  var r = vo(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function pe(t, n, r, a) {
  var s = vo(t);
  s[n] !== (s[n] = r) && (n === "loading" && (t[_c] = r), r == null ? t.removeAttribute(n) : typeof r != "string" && $u(t).includes(n) ? t[n] = r : t.setAttribute(n, r));
}
function vo(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Nl] ??= {
      [Vu]: t.nodeName.includes("-"),
      [Ju]: t.namespaceURI === Kc
    }
  );
}
var Xo = /* @__PURE__ */ new Map();
function $u(t) {
  var n = t.getAttribute("is") || t.nodeName, r = Xo.get(n);
  if (r) return r;
  Xo.set(n, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = cc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Pl(s);
  }
  return r;
}
function _i(t, n, r = n) {
  var a = /* @__PURE__ */ new WeakSet();
  eu(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = ps(t) ? gs(o) : o, r(o), ut !== null && a.add(ut), await Ar(), o !== (o = n())) {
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
  rn(n) == null && t.value && (r(ps(t) ? gs(t.value) : t.value), ut !== null && a.add(ut)), os(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ut
      );
      if (a.has(o))
        return;
    }
    ps(t) && s === gs(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function ps(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function gs(t) {
  return t === "" ? null : +t;
}
class ho {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
  observe(n, r) {
    var a = this.#e.get(n) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(n, a), this.#l().observe(n, this.#t), () => {
      var s = this.#e.get(n);
      s.delete(r), s.size === 0 && (this.#e.delete(n), this.#r.unobserve(n));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (n) => {
        for (var r of n) {
          ho.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var ed = /* @__PURE__ */ new ho({
  box: "border-box"
});
function Rr(t, n, r) {
  var a = ed.observe(t, () => r(t[n]));
  ua(() => (rn(() => r(t[n])), a));
}
function ms(t, n) {
  return t === n || t?.[jr] === n;
}
function gn(t = {}, n, r, a) {
  var s = (
    /** @type {ComponentContext} */
    cn.r
  ), o = (
    /** @type {Effect} */
    ft
  );
  return ua(() => {
    var l, i;
    return os(() => {
      l = i, i = [], rn(() => {
        ms(r(...i), t) || (n(t, ...i), l && ms(r(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ns; )
        c = c.parent;
      const u = () => {
        i && ms(r(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function td(t, n, r = n) {
  var a = t === "x", s = () => cr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  os(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ua(s), Ra(() => {
    removeEventListener("scroll", s);
  });
}
function bi(t, n) {
  $c(window, ["resize"], () => cr(() => n(window[t])));
}
function se(t, n, r, a) {
  var s = !0, o = (r & zc) !== 0, l = (r & Fc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ea(
    /** @type {() => V} */
    a
  ), e(u)) : (c && (c = !1, i = l ? rn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = jr in t || mc in t;
    h = Qr(t, n)?.set ?? (v && n in t ? (E) => t[n] = E : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Zc(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && a !== void 0 && (g = d(), h && (Tc(), h(g)));
  var y;
  if (y = () => {
    var E = (
      /** @type {V} */
      t[n]
    );
    return E === void 0 ? d() : (c = !0, E);
  }, (r & jc) === 0)
    return y;
  if (h) {
    var m = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(E, R) {
        return arguments.length > 0 ? ((!R || m || b) && h(R ? y() : E), E) : y();
      })
    );
  }
  var w = !1, x = ((r & Dc) !== 0 ? Ea : ro)(() => (w = !1, y()));
  o && e(x);
  var T = (
    /** @type {Effect} */
    ft
  );
  return (
    /** @type {() => V} */
    (function(E, R) {
      if (arguments.length > 0) {
        const N = R ? e(x) : o ? Mt(E) : E;
        return _(x, N), w = !0, i !== void 0 && (i = N), E;
      }
      return _r && w || (T.f & An) !== 0 ? x.v : e(x);
    })
  );
}
function En(t) {
  cn === null && wc(), Tt(() => {
    const n = rn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
const nd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(nd);
function rd(t) {
  const n = new URLSearchParams();
  for (const [a, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(a, String(o));
      else
        n.set(a, String(s));
  const r = n.toString();
  return r ? "?" + r : "";
}
async function rr(t, n = {}) {
  const r = await fetch(t + rd(n));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Pr(t, n) {
  const r = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function Vo(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const It = {
  // --- reads
  photos: (t) => rr("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => rr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => rr("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => rr("/api/triage/counts", { ...Vo(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => rr("/api/triage/files"),
  screen: (t, n = {}) => rr("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => rr("/api/triage/tree", { path: t }),
  page: (t, n, r = 500) => rr("/api/triage/page", { ...Vo(t), limit: r, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => rr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => Pr("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => Pr("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => Pr("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => Pr("/api/triage/override", { sha256: t, decision: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Pr("/api/stack", t),
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Pr("/api/reveal", { id: t }),
  revealOrigin: (t) => Pr("/api/reveal", { origin: t }),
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
  rebuildStatus: () => rr("/api/triage/rebuild")
};
function ad() {
  let t = 0, n = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function sd(t, n) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), n);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const Jo = ["B", "KB", "MB", "GB", "TB"];
function Rn(t) {
  let n = Number(t) || 0, r = 0;
  for (; n >= 1e3 && r < Jo.length - 1; )
    n /= 1e3, r++;
  return `${n < 10 && r > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Jo[r]}`;
}
function dt(t) {
  return (Number(t) || 0).toLocaleString();
}
function Er(t, n = "long") {
  const [r, a, s] = t.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: n === "long" ? "long" : "short",
    day: "numeric",
    month: n === "long" ? "long" : "short",
    year: "numeric"
  });
}
const od = new Intl.DateTimeFormat(void 0, { month: "long" }), po = new Intl.DateTimeFormat(void 0, { month: "short" }), ld = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), wi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function go(t) {
  const [n, r, a] = t.split("-").map(Number);
  return new Date(n, r - 1, a);
}
function Zo(t) {
  return t ? { name: po.format(go(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function id(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = go(t);
  return {
    month: po.format(r),
    year: n ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: wi.format(r)
  };
}
function cd(t, n, r) {
  if (!t) return [["No date", ""]];
  const a = go(t), s = t.slice(0, 4), o = ld.format(a), l = wi.format(a);
  return n && r >= 164 ? [[(r >= 202 ? od : po).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const yi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], xi = "photos.days";
function ud() {
  const t = localStorage.getItem(xi);
  return yi.some(({ value: n }) => n === t) ? t : "above";
}
function dd(t) {
  return localStorage.setItem(xi, t), t;
}
async function dr(t, n) {
  let r;
  try {
    r = await fetch(`/api/import${t}`, n === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const Qo = 2e3, In = {
  status: () => dr(""),
  drives: () => dr("/drives"),
  shots: () => dr("/shots"),
  pick: () => dr("/pick", {}),
  scan: (t) => dr("/scan", t === void 0 ? {} : { source: t }),
  add: () => dr("/add", {}),
  stop: () => dr("/stop", {}),
  drop: () => dr("/drop", {}),
  choose: async (t, n) => {
    for (let r = 0; r < n.length; r += Qo)
      await dr("/choose", { [t]: n.slice(r, r + Qo) });
  }
}, Ks = (t) => `/api/import/t/${t.s}.webp`, fd = (t) => `/api/import/p/${t.s}.webp`, vd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Qa = (t) => vd[t.hint], ki = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Ws = (t) => t ? Er(t) : "No reliable date";
function hd(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function is(t, n = 46) {
  if (t.length <= n) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= n; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Us = (t, n, r = n + "s") => `${dt(t)} ${t === 1 ? n : r}`, Gs = (t, n) => [t && Us(t, "photo"), n && Us(n, "video")].filter(Boolean).join(" and "), Xs = "http://www.w3.org/2000/svg", Nr = {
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
}, pr = {
  ...Nr,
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
}, pd = [
  { dark: "tint", light: "tintLight", base: Nr },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], Vs = /* @__PURE__ */ new Set();
let Un = { ...pr };
function gd() {
  return Un;
}
function _s(t) {
  Un = bd(t), mo();
  for (const n of Vs) n(Un);
  return Un;
}
function md(t) {
  return Vs.add(t), () => Vs.delete(t);
}
function xa(t, n) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : n;
}
function _d(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: en(xa(t.r, n.r), 0, 255),
    g: en(xa(t.g, n.g), 0, 255),
    b: en(xa(t.b, n.b), 0, 255),
    a: en(xa(t.a, n.a), 0, 1)
  };
}
function bd(t) {
  const n = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(pr))
    typeof s == "boolean" ? r[a] = n[a] === void 0 ? s : !!n[a] : typeof s == "object" ? r[a] = _d(n[a], s) : r[a] = xa(n[a], s);
  return r;
}
function Nn({ r: t, g: n, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${jt(a, 3)})`;
}
function jt(t, n = 2) {
  const r = 10 ** n;
  return Math.round(t * r) / r;
}
function $o(t, n) {
  const r = 0.4 + en(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - en(n, 0, 100) / 100) };
}
function el(t, n) {
  const r = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? en(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return en(o ** (0.1 + en(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const wd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function yd(t, n, r) {
  const a = en(r.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const b = g / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const h = [], v = (g, b, y, m) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let x = Math.atan2(m, y);
    x < 0 && (x += Math.PI * 2);
    const T = jt(el(x, r), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${jt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, b, y] of wd)
    for (let m = 0; m <= u; m++) {
      const [w, x] = d[y ? u - m : m];
      v(g * (i + w), b * (c + x), g * w ** (a - 1), -b * x ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${jt(el(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function mo() {
  const t = Un, n = document.documentElement.style, r = $o(t.refFresnelRange, t.refFresnelHardness), a = $o(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${jt(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${jt(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Nn(t.tint)), n.setProperty("--glass-tint-light", Nn(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Nn(t.sheet)), n.setProperty("--glass-tint-sheet-light", Nn(t.sheetLight)), n.setProperty("--glass-ctl-dark", Nn(t.control)), n.setProperty("--glass-ctl-light", Nn(t.controlLight)), n.setProperty("--glass-text-dark", Nn(t.ink)), n.setProperty("--glass-text-light", Nn(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Nn(t.tally)), n.setProperty("--glass-tint-tally-light", Nn(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Nn(t.tallyInk)), n.setProperty("--glass-text-tally-light", Nn(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${jt(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${jt(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${jt(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${jt(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${jt(t.shadowX)}px ${jt(-t.shadowY)}px ${jt(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(jt(en(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${jt(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(jt(Math.log2(en(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${jt(r.width)}px`), n.setProperty("--glass-fresnel-blur", `${jt(r.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${jt(en(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${jt(a.width)}px`), n.setProperty("--glass-glare-blur", `${jt(a.blur)}px`);
}
function en(t, n, r) {
  return t < n ? n : t > r ? r : t;
}
function xd(t, n, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(n) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const kd = 0.75;
function Sd(t, n, r) {
  const a = t / 2, s = n / 2, o = en(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => xd(v - a, g - s, a, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, b = Math.asin(en(g * g, 0, 1)), y = Math.asin(en(Math.sin(b) / c, 0, 1));
    h[v] = Math.tan(b - y) * i;
  }
  return (v, g) => {
    const b = Math.max(-u(v, g), kd);
    if (b >= i) return null;
    const y = h[Math.round(b / i * d)];
    if (y === 0) return null;
    const m = 0.75, w = u(v + m, g) - u(v - m, g), x = u(v, g + m) - u(v, g - m), T = Math.hypot(w, x);
    if (T === 0) return null;
    const E = -y / T;
    return { dx: w * E, dy: x * E };
  };
}
function Ed(t, n, r, a) {
  const s = Math.round(t * r), o = Math.round(n * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let y = 0; y < o; y++)
    for (let m = 0; m < s; m++) {
      const w = a((m + 0.5) / r, (y + 0.5) / r);
      if (!w) continue;
      const x = y * s + m;
      h[x] = w.dx, v[x] = w.dy;
      const T = Math.hypot(w.dx, w.dy);
      T > g && (g = T);
    }
  const b = g > 0 ? 127 / g : 0;
  for (let y = 0; y < d; y++) {
    const m = y * 4;
    u[m] = 128 + en(Math.round(h[y] * b), -127, 127), u[m + 1] = 128 + en(Math.round(v[y] * b), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const bs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ws(t, n, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${jt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${r}"/>`;
}
const Md = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, Td = 0;
function Ad() {
  if (Wr) return Wr;
  const t = document.createElementNS(Xs, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), Wr = document.createElementNS(Xs, "defs"), t.appendChild(Wr), document.body.appendChild(t), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Md}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function Kt(t) {
  const n = `glass-refract-${++Td}`, r = document.createElementNS(Xs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ad().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    t.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), t.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function v() {
    const E = getComputedStyle(t).getPropertyValue("--glass-radius").trim();
    return E.endsWith("px") ? { ...Un, shapeRadius: Number.parseFloat(E) } : Un;
  }
  function g() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", yd(a, s, v()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const E = v(), R = Ed(a, s, o, Sd(a, s, E)), N = E.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + ws(R.scale * (1 + N), bs[0], "r") + ws(R.scale, bs[1], "g") + ws(R.scale * (1 - N), bs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${n}-${++l}`, d = `url(#${r.id})`, h();
    const q = getComputedStyle(t).backdropFilter.includes("url(");
    q || (d = "", h()), t.classList.toggle("bends", q), u = c.map((D) => Un[D]).join(" ");
  }
  function y() {
    i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const m = new ResizeObserver(([E]) => {
    const R = E.borderBoxSize?.[0], N = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(E.contentRect.width), h: Math.round(E.contentRect.height) };
    N.w === a && N.h === s || (a = N.w, s = N.h, g(), y());
  });
  m.observe(t);
  let w = null;
  function x() {
    w?.removeEventListener("change", x), o = devicePixelRatio, w = matchMedia(`(resolution: ${o}dppx)`), w.addEventListener("change", x), y();
  }
  x();
  const T = md(() => {
    g(), c.map((E) => Un[E]).join(" ") !== u ? y() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), T(), m.disconnect(), w.removeEventListener("change", x), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var Rd = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Pd = /* @__PURE__ */ A("<section><!> <!></section>");
function _o(t, n) {
  let r = se(n, "title", 3, ""), a = se(n, "middle", 3, !1);
  var s = Pd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Rd(), h = f(d);
      z(() => C(h, r())), k(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  ls(c, () => n.children), Yt(s, (u) => Kt?.(u)), z(() => o = Ie(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(t, s);
}
var Cd = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), Ld = /* @__PURE__ */ Pn('<path d="m15 25 6.5 6.5L34 18"></path>'), Nd = /* @__PURE__ */ Pn('<path d="M24 14v13M24 33.5v.1"></path>'), Od = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Id = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Dd = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), jd = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), zd = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Fd = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Bd = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function qd(t, n) {
  St(n, !0);
  const r = (i) => {
    var c = Cd(), u = f(c);
    z(
      (d) => {
        pe(c, "title", n.batch.source), C(u, d);
      },
      [() => is(n.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ I(() => n.batch.summary), s = /* @__PURE__ */ I(() => Object.values(e(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(e(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Gs(e(a).photos, e(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(a).bytes && Rn(e(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(a).discarded && dt(e(a).discarded)
    ],
    [
      "Already in the library",
      e(a).library && dt(e(a).library)
    ],
    [
      "Turned down before",
      e(a).turned_down && dt(e(a).turned_down)
    ],
    [
      "Repeats of another here",
      e(a).repeats && dt(e(a).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && dt(e(s))
    ]
  ].filter((i) => i[1]));
  _o(t, {
    middle: !0,
    children: (i, c) => {
      var u = Bd(), d = Qe(u);
      let h;
      var v = p(f(d));
      {
        var g = (D) => {
          var H = Ld();
          k(D, H);
        }, b = (D) => {
          var H = Nd();
          k(D, H);
        };
        V(v, (D) => {
          e(a).complete ? D(g) : D(b, -1);
        });
      }
      var y = p(d, 2);
      {
        var m = (D) => {
          var H = Od(), j = p(Qe(H), 2), Q = p(f(j));
          r(Q), k(D, H);
        }, w = (D) => {
          var H = Id(), j = p(Qe(H), 2), Q = f(j);
          r(Q), k(D, H);
        }, x = (D) => {
          var H = zd(), j = p(Qe(H), 2), Q = f(j), O = p(Q);
          r(O);
          var W = p(O), de = p(j, 2), ve = f(de);
          ct(ve, 17, () => e(a).problems, (ee) => ee.name + ee.why, (ee, we) => {
            var Se = Dd(), ce = f(Se), me = f(ce), $ = p(ce, 2), Ee = f($);
            z(() => {
              C(me, e(we).name), C(Ee, e(we).why);
            }), k(ee, Se);
          });
          var ge = p(ve, 2);
          {
            var re = (ee) => {
              var we = jd(), Se = f(we);
              z((ce) => C(Se, `and ${ce ?? ""} more`), [
                () => dt(e(a).problem_count - e(a).problems.length)
              ]), k(ee, we);
            };
            V(ge, (ee) => {
              e(a).problem_count > e(a).problems.length && ee(re);
            });
          }
          z(
            (ee) => {
              C(Q, `${ee ?? ""} in `), C(W, ` ${e(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Us(e(a).problem_count, "file")]
          ), k(D, H);
        };
        V(y, (D) => {
          e(a).complete ? D(m) : e(a).checked ? D(x, -1) : D(w, 1);
        });
      }
      var T = p(y, 2);
      ct(T, 21, () => e(l), ([D, H]) => D, (D, H) => {
        var j = /* @__PURE__ */ I(() => Dr(e(H), 2));
        let Q = () => e(j)[0], O = () => e(j)[1];
        var W = Fd(), de = f(W), ve = f(de), ge = p(de), re = f(ge);
        z(() => {
          C(ve, Q()), C(re, O());
        }), k(D, W);
      });
      var E = p(T, 2), R = f(E), N = p(R, 2), q = f(N);
      z(() => {
        h = Ie(d, 0, "mark svelte-7wjaef", null, h, { bad: !e(a).complete }), C(q, e(a).photos || e(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", R, function(...D) {
        n.onread?.apply(this, D);
      }), J("click", N, () => {
        n.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ct(["click"]);
const Hd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Si(t) {
  const n = (
    /** @type {HTMLElement} */
    t.target
  ), r = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (n instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = ga(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hd[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = ga(d)[ga(d).indexOf(n) + u];
    else if (d) {
      const h = ga(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...r.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], g = v ? ga(v) : [];
      i = g.find((b) => b.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function ga(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function oa(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function $a(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Yd = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Kd = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ei(t, n) {
  St(n, !0);
  let r = se(n, "items", 19, () => []), a = se(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ G(null), o = /* @__PURE__ */ G(0), l = /* @__PURE__ */ G(0);
  Tt(() => {
    _(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), En(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = Kd();
  bt("pointerdown", an, (d) => e(s) && !e(s).contains(d.target) && a()()), bt("scroll", an, () => a()()), bt("blur", an, () => a()()), bt("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ct(c, 21, r, (d) => d.label, (d, h) => {
    var v = Yd(), g = f(v), b = f(g);
    z(() => C(b, e(h).label)), J("click", v, () => i(e(h))), k(d, v);
  }), gn(c, (d) => _(s, d), () => e(s)), Yt(c, (d) => Kt?.(d)), z(() => u = kt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    Si?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), lr(1, c, () => oa, () => ({ duration: 140 })), lr(2, c, () => oa, () => ({ duration: 90 })), k(t, c), Et();
}
Ct(["keydown", "contextmenu", "click"]);
var Wd = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Ud = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ys(t, n) {
  St(n, !0);
  let r = se(n, "no", 3, "Keep reviewing"), a = se(n, "lasting", 3, !1), s = /* @__PURE__ */ G(void 0);
  Tt(() => {
    e(s).showModal(), e(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Ud(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  ls(u, () => n.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (m) => {
      var w = Wd(), x = f(w);
      z(() => C(x, r())), J("click", w, function(...T) {
        n.onno?.apply(this, T);
      }), k(m, w);
    };
    V(h, (m) => {
      r() && m(v);
    });
  }
  var g = p(h, 2);
  let b;
  var y = f(g);
  Yt(o, (m) => Kt?.(m)), gn(o, (m) => _(s, m), () => e(s)), z(() => {
    pe(o, "aria-label", n.title), C(c, n.title), b = Ie(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), C(y, n.yes);
  }), bt("cancel", o, (m) => {
    m.preventDefault(), n.onno();
  }), J("click", o, (m) => m.target === e(s) && n.onno()), J("keydown", o, (m) => m.stopPropagation()), J("click", g, function(...m) {
    n.onyes?.apply(this, m);
  }), k(t, o), Et();
}
Ct(["click", "keydown"]);
const Cr = 236, Gd = 300, Jr = 6, Ya = 8, Js = 12, Xd = 42, tl = 58, Mi = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function Ti(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    n.has(r.g) || n.set(r.g, { g: r.g, day: ki(r), items: [], twins: [] });
    const s = n.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...n.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Vd(t, n) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = nl(r, s, a, n)), s = [];
  }, l = Ti(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: tl, indices: u }), a += tl;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Lr([h], n) < Cr * 0.8) {
        o();
        const b = [[]];
        for (const m of d.items)
          Lr([{ unit: d, items: b.at(-1) }], n) <= Cr && b.push([]), b.at(-1).push(m);
        const y = Lr([{ unit: d, items: b[0] }], n);
        b.forEach((m, w) => {
          const x = w === b.length - 1;
          a = nl(r, [{ unit: d, items: m, first: !w, last: x }], a, n, y);
        });
        continue;
      }
      const v = Lr(s, n), g = Lr([...s, h], n);
      s.length && g < Cr && Cr / g > v / Cr && o(), s.push(h), Lr(s, n) <= Cr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ea = (t) => t.unit.items.length > 1;
function Ai(t, n) {
  return ea(t) || ea(n) ? Js : Jr;
}
function Lr(t, n) {
  let r = n, a = 0;
  return t.forEach((s, o) => {
    r -= Jr * (s.items.length - 1) + (ea(s) ? Ya * 2 : 0), o && (r -= Ai(t[o - 1], s));
    for (const l of s.items) a += Mi(l);
  }), a ? r / a : 1 / 0;
}
function nl(t, n, r, a, s = 0) {
  const o = Lr(n, a), l = s ? Math.min(o, s) : o <= Gd ? o : Cr, i = Math.round(l), c = n.some(ea), { first: u, last: d } = n[0], h = c && u ? Xd : 0, v = d ? Ya : Jr;
  c && t.at(-1)?.panels?.length === 0 && (r += Js - Jr);
  const g = [], b = [];
  let y = 0;
  n.forEach((w, x) => {
    x && (y += Ai(n[x - 1], w));
    const T = Math.round(y);
    if (ea(w) && (y += Ya), w.items.forEach((E, R) => {
      R && (y += Jr);
      const N = Math.round(y);
      y += Mi(E) * l, g.push({ index: E.index, twin: E.twin, x: N, y: h, w: Math.round(y) - N, h: i });
    }), ea(w)) {
      y += Ya;
      const { g: E, size: R } = w.unit, N = s ? a : Math.round(y) - T;
      b.push({ g: E, size: R, x: T, w: N, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return t.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? d ? Js : 0 : Jr);
}
function Jd(t, n, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === n));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === n) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? n;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return n;
  const l = a[s].find((c) => c.index === n), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Zd(t, n, r) {
  let a = n;
  for (; t[a]?.g === t[n].g; ) a += r;
  if (!t[a]) return n;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function xs(t) {
  return t.reduce((n, r) => (r.score ?? -1e9) > (n.score ?? -1e9) ? r : n);
}
const Ka = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function Ri(t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t)
    n.has(r.g) ? n.get(r.g).push(r) : n.set(r.g, [r]);
  return n;
}
const Qd = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function rl(t, n, r, a = Ri(n)) {
  const s = n.filter((l) => Ka[t].has(l, a, r)), o = Ti(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function $d(t) {
  try {
    const n = atob(t), r = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Pi(t) {
  try {
    const n = Uint8Array.from(atob(t), (O) => O.charCodeAt(0)), r = n[0] | n[1] << 8 | n[2] << 16, a = n[3] | n[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, y = 0;
    const m = (O, W, de) => {
      const ve = [];
      for (let ge = 0; ge < W; ge++)
        for (let re = ge ? 0 : 1; re * W < O * (W - ge); re++) {
          const ee = n[b + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          ve.push((ee / 7.5 - 1) * de);
        }
      return ve;
    }, w = m(v, g, i), x = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), E = v / g, R = Math.max(1, Math.round(E > 1 ? 32 : 32 * E)), N = Math.max(1, Math.round(E > 1 ? 32 / E : 32)), q = document.createElement("canvas");
    q.width = R, q.height = N;
    const D = q.getContext("2d", { willReadFrequently: !0 }), H = D.createImageData(R, N), j = [], Q = [];
    for (let O = 0, W = 0; O < N; O++)
      for (let de = 0; de < R; de++, W += 4) {
        let ve = s, ge = o, re = l;
        for (let ce = 0; ce < v; ce++) j[ce] = Math.cos(Math.PI / R * (de + 0.5) * ce);
        for (let ce = 0; ce < g; ce++) Q[ce] = Math.cos(Math.PI / N * (O + 0.5) * ce);
        for (let ce = 0, me = 0; ce < g; ce++)
          for (let $ = ce ? 0 : 1; $ * g < v * (g - ce); $++, me++)
            ve += w[me] * j[$] * Q[ce] * 2;
        for (let ce = 0, me = 0; ce < 3; ce++)
          for (let $ = ce ? 0 : 1; $ < 3 - ce; $++, me++) {
            const Ee = j[$] * Q[ce] * 2;
            ge += x[me] * Ee, re += T[me] * Ee;
          }
        const ee = ve - 2 / 3 * ge, we = (3 * ve - ee + re) / 2, Se = we - re;
        H.data[W] = Math.max(0, Math.min(255, Math.round(255 * we))), H.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * Se))), H.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), H.data[W + 3] = 255;
      }
    return D.putImageData(H, 0, 0), q.toDataURL();
  } catch {
    return null;
  }
}
var ef = /* @__PURE__ */ A("<span> </span>"), tf = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), nf = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function rf(t, n) {
  St(n, !0);
  const r = /* @__PURE__ */ I(() => [
    n.best && "Best",
    Qa(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = nf();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  ct(c, 20, () => e(r), (g) => g, (g, b) => {
    var y = ef();
    let m;
    var w = f(y);
    z(
      (x) => {
        m = Ie(y, 1, "svelte-1q5l86f", null, m, x), C(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Qa(n.shot) })
      ]
    ), k(g, y);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var b = $t("Discard");
      k(g, b);
    }, v = (g) => {
      var b = tf(), y = Qe(b), m = f(y);
      z(() => C(m, n.shot.old ? "Turned down before" : "Discarded")), k(g, b);
    };
    V(d, (g) => {
      n.kept ? g(h) : g(v, -1);
    });
  }
  z(
    (g, b) => {
      s = Ie(a, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), pe(a, "data-shot", n.shot.s), pe(a, "data-at", n.box.index), o = kt(a, "", o, g), pe(l, "aria-label", n.shot.files[0]), pe(i, "src", b), pe(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Pi(n.shot.th)})` : null
      }),
      () => Ks(n.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    n.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), k(t, a), Et();
}
Ct(["contextmenu", "click"]);
const Ci = "photos.theme", Li = "dark";
function Ni() {
  return document.documentElement.dataset.theme === "light" ? "light" : Li;
}
function af() {
  const t = localStorage.getItem(Ci), n = t === "dark" || t === "light" ? t : Li;
  return document.documentElement.dataset.theme = n, n;
}
function Oi(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(Ci, t), t;
}
var sf = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), of = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), lf = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Zs(t, n) {
  St(n, !0);
  let r = /* @__PURE__ */ G(Mt(Ni()));
  const a = /* @__PURE__ */ I(() => e(r) === "dark" ? "White background" : "Black background");
  var s = lf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = sf();
      k(u, d);
    }, c = (u) => {
      var d = of();
      k(u, d);
    };
    V(l, (u) => {
      e(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  z(() => {
    pe(s, "title", e(a)), pe(s, "aria-label", e(a));
  }), J("click", s, () => _(r, Oi(e(r) === "dark" ? "light" : "dark"), !0)), k(t, s), Et();
}
Ct(["click"]);
var cf = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), uf = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ii(t, n) {
  St(n, !0);
  let r = se(n, "children", 3, void 0), a = se(n, "wide", 3, !1), s = se(n, "height", 15, 0);
  var o = uf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (m) => {
      var w = Jn(), x = Qe(w);
      ls(x, r), k(m, w);
    }, g = (m) => {
      var w = cf();
      k(m, w);
    };
    V(h, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var b = p(d, 2), y = f(b);
  Zs(y, {}), Yt(i, (m) => Kt?.(m)), ua(() => Rr(i, "clientHeight", s)), z(() => l = Ie(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), k(t, o), Et();
}
Ct(["click"]);
var df = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), ff = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), vf = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), hf = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pf = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), gf = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), mf = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), _f = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), bf = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function wf(t, n) {
  St(n, !0);
  const r = 15, a = /* @__PURE__ */ I(() => n.members[n.index]), s = /* @__PURE__ */ I(() => e(a).twin ?? n.group.find((Y) => Y.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const Y = n.members.findIndex((Fe) => Fe.g === e(a).g), xe = n.members.filter((Fe) => Fe.g === e(a).g).length, Te = xe > r ? n.index : Y + Math.floor((xe - 1) / 2), Ke = Math.max(0, Math.min(Te - Math.floor(r / 2), n.members.length - r));
    return n.members.slice(Ke, Ke + r).map((Fe, Pe) => ({ item: Fe, at: Ke + Pe }));
  }), l = /* @__PURE__ */ I(() => n.members.map((Y, xe) => ({ item: Y, at: xe })).filter(({ item: Y, at: xe }) => Math.abs(xe - n.index) < 2 || Y.g === e(a).g && Math.abs(xe - n.index) < 12));
  let i = /* @__PURE__ */ G(0), c = /* @__PURE__ */ G(0);
  function u(Y) {
    if (!Y.w || !Y.h) return { w: e(i), h: e(c) };
    const xe = Math.min(e(i) / Y.w, e(c) / Y.h);
    return { w: Math.round(Y.w * xe), h: Math.round(Y.h * xe) };
  }
  let d = /* @__PURE__ */ G(null);
  Tt(() => {
    e(d).showModal(), e(d).focus();
  });
  let h = /* @__PURE__ */ G(null);
  Tt(() => {
    n.index, e(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = bf(), g = f(v), b = f(g), y = f(b), m = p(b, 2), w = f(m), x = p(m, 2);
  {
    var T = (Y) => {
      var xe = df(), Te = f(xe);
      z((Ke) => C(Te, Ke), [() => Qa(e(a))]), k(Y, xe);
    }, E = /* @__PURE__ */ I(() => Qa(e(a)));
    V(x, (Y) => {
      e(E) && Y(T);
    });
  }
  var R = p(x, 4), N = f(R), q = p(R, 2);
  Yt(q, (Y) => Kt?.(Y));
  var D = p(g, 2), H = f(D);
  Yt(H, (Y) => Kt?.(Y));
  var j = p(H, 2);
  let Q;
  var O = f(j);
  ct(O, 21, () => e(l), ({ item: Y, at: xe }) => Y.s, (Y, xe) => {
    let Te = () => e(xe).item, Ke = () => e(xe).at;
    const Fe = /* @__PURE__ */ I(() => u(Te()));
    var Pe = ff();
    let Oe, Je;
    z(
      ($e, at) => {
        pe(Pe, "src", $e), Oe = Ie(Pe, 1, "svelte-nogjv9", null, Oe, { now: Ke() === n.index }), Je = kt(Pe, "", Je, at);
      },
      [
        () => fd(Te()),
        () => ({
          width: `${e(Fe).w ?? ""}px`,
          height: `${e(Fe).h ?? ""}px`,
          "background-image": `url(${Ks(Te()) ?? ""})`
        })
      ]
    ), k(Y, Pe);
  });
  var W = p(O, 2);
  {
    var de = (Y) => {
      var xe = vf();
      k(Y, xe);
    };
    V(W, (Y) => {
      e(s) && Y(de);
    });
  }
  var ve = p(j, 2);
  {
    var ge = (Y) => {
      const xe = /* @__PURE__ */ I(() => u(e(s)));
      var Te = hf(), Ke = f(Te), Fe = f(Ke);
      let Pe;
      var Oe = p(Ke, 2), Je = f(Oe);
      z(
        ($e) => {
          pe(Fe, "src", `/d/${e(s).s ?? ""}.webp`), Pe = kt(Fe, "", Pe, {
            width: `${e(xe).w ?? ""}px`,
            height: `${e(xe).h ?? ""}px`
          }), C(Je, `Already in your library${$e ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Ws(e(s).t.slice(0, 10))}` : ""
        ]
      ), k(Y, Te);
    };
    V(ve, (Y) => {
      e(s) && Y(ge);
    });
  }
  var re = p(ve, 2);
  Yt(re, (Y) => Kt?.(Y));
  var ee = p(D, 2), we = f(ee);
  ct(we, 21, () => e(o), ({ item: Y, at: xe }) => Y.s, (Y, xe) => {
    let Te = () => e(xe).item, Ke = () => e(xe).at;
    var Fe = pf();
    let Pe;
    var Oe = f(Fe);
    z(
      (Je) => {
        Pe = Ie(Fe, 1, "small svelte-nogjv9", null, Pe, {
          now: Ke() === n.index,
          out: !n.kept[Te().s],
          linked: Ke() > 0 && n.members[Ke() - 1].g === Te().g
        }), pe(Fe, "aria-label", Te().files[0]), pe(Oe, "src", Je);
      },
      [() => Ks(Te())]
    ), J("click", Fe, () => n.ongo(Ke() - n.index)), k(Y, Fe);
  }), gn(we, (Y) => _(h, Y), () => e(h));
  var Se = p(we, 2), ce = f(Se);
  {
    var me = (Y) => {
      var xe = mf(), Te = f(xe);
      {
        var Ke = (Pe) => {
          var Oe = gf(), Je = p(Qe(Oe));
          z(() => C(Je, ` of ${n.group.length ?? ""}`)), k(Pe, Oe);
        }, Fe = (Pe) => {
          var Oe = $t();
          z((Je) => C(Oe, `${Je ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(a)) + 1]), k(Pe, Oe);
        };
        V(Te, (Pe) => {
          n.best ? Pe(Ke) : Pe(Fe, -1);
        });
      }
      k(Y, xe);
    };
    V(ce, (Y) => {
      n.group.length > 1 && Y(me);
    });
  }
  var $ = p(ce, 2);
  let Ee;
  var oe = f($), Re = p($, 2), Ne = f(Re), De = p(Ne), ye = f(De), le = p(Re, 2);
  {
    var he = (Y) => {
      var xe = _f();
      J("click", xe, function(...Te) {
        n.onbest?.apply(this, Te);
      }), k(Y, xe);
    };
    V(le, (Y) => {
      n.group.length > 1 && Y(he);
    });
  }
  Yt(Se, (Y) => Kt?.(Y)), gn(v, (Y) => _(d, Y), () => e(d)), z(
    (Y, xe, Te, Ke) => {
      pe(v, "aria-label", e(a).files[0]), C(y, Y), C(w, `${xe ?? ""}${Te ?? ""} · ${Ke ?? ""}`), C(N, `${n.index + 1} of ${n.members.length ?? ""}`), H.disabled = n.index === 0, Q = Ie(j, 1, "svelte-nogjv9", null, Q, { out: !n.kept[e(a).s] }), re.disabled = n.index === n.members.length - 1, Ee = Ie($, 1, "state svelte-nogjv9", null, Ee, { gone: !n.kept[e(a).s] }), C(oe, n.kept[e(a).s] ? "Keeping" : "Discarded"), C(Ne, `${n.kept[e(a).s] ? "Discard" : "Keep"} `), C(ye, n.kept[e(a).s] ? "X" : "K");
    },
    [
      () => Ws(ki(e(a))),
      () => e(a).sure ? e(a).t.slice(11, 16) + " · " : "",
      () => e(a).files.join(" + "),
      () => Rn(e(a).bytes)
    ]
  ), bt("cancel", v, (Y) => {
    Y.preventDefault(), n.onclose();
  }), bt("wheel", v, (Y) => Y.preventDefault()), J("click", q, function(...Y) {
    n.onclose?.apply(this, Y);
  }), J("click", H, () => n.ongo(-1)), Rr(O, "clientWidth", (Y) => _(i, Y)), Rr(O, "clientHeight", (Y) => _(c, Y)), J("click", re, () => n.ongo(1)), J("click", Re, function(...Y) {
    n.onflip?.apply(this, Y);
  }), k(t, v), Et();
}
Ct(["click"]);
var yf = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), xf = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), kf = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Sf = /* @__PURE__ */ A("<div><!></div>"), Ef = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Mf = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Tf = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Af = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Rf = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Pf = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), al = /* @__PURE__ */ A("<li> </li>"), Cf = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Lf = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Nf = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Of = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), If = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Df = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function jf(t, n) {
  St(n, !0);
  let r = se(n, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ G([]), o = /* @__PURE__ */ G(Mt({})), l = /* @__PURE__ */ G(!1), i = /* @__PURE__ */ G(""), c = /* @__PURE__ */ G("all"), u = /* @__PURE__ */ G([]), d = /* @__PURE__ */ G(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ G(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ G(!1), b = /* @__PURE__ */ G(
    ""
    // "add", "cancel" or "keys"
  ), y = /* @__PURE__ */ G([]), m = /* @__PURE__ */ G(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ G(0), x = /* @__PURE__ */ G(0), T = /* @__PURE__ */ G(800), E = /* @__PURE__ */ G(56);
  const R = /* @__PURE__ */ I(() => Ri(e(s))), N = /* @__PURE__ */ I(() => new Set([...e(R).values()].filter((L) => L.length > 1).map((L) => xs(L).s))), q = /* @__PURE__ */ I(() => Vd(e(u), e(w))), D = /* @__PURE__ */ I(() => e(q).rows.filter((L) => L.top + L.height > e(x) - a && L.top < e(x) + e(T) + a)), H = /* @__PURE__ */ I(() => {
    const L = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const F of e(s))
      e(o)[F.s] ? (L.keeping += 1, L.bytes += F.bytes, F.k === "video" && (L.videos += 1)) : F.old || (L.discarding += 1);
    return L;
  }), j = /* @__PURE__ */ I(() => Gs(e(H).keeping - e(H).videos, e(H).videos)), Q = /* @__PURE__ */ I(() => Object.keys(Ka).map((L) => [
    L,
    e(s).reduce((F, ie) => F + (Ka[L].has(ie, e(R), e(o)) ? 1 : 0), 0)
  ]));
  async function O() {
    try {
      _(s, Qd((await In.shots()).shots)), _(o, Object.fromEntries(e(s).map((L) => [L.s, L.keep])), !0), e(l) ? _(u, rl(e(c), e(s), e(o))) : await ge(de.view ?? e(c)), _(l, !0);
    } catch (L) {
      _(i, L.message, !0);
    }
  }
  const W = "photos.import.places";
  let de = {};
  const ve = () => {
    e(l) && (de = {
      ...de,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(de)));
  };
  En(() => {
    const L = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    L.of === n.batch.created_at && (de = L), O();
  });
  async function ge(L) {
    ve();
    const F = L === e(c) && e(l) ? 0 : de[L] ?? 0;
    _(c, L, !0), _(u, rl(L, e(s), e(o), e(R))), _(d, 0), _(h, v = !1, !0), await Ar(), scrollTo(0, F);
  }
  let re = Promise.resolve();
  function ee(L) {
    for (const [F, ie] of L) e(o)[F] = ie;
    re = re.then(async () => {
      try {
        for (const F of [!0, !1]) {
          const ie = L.filter((P) => P[1] === F).map((P) => P[0]);
          ie.length && await In.choose(F ? "keep" : "discard", ie);
        }
        _(i, "");
      } catch (F) {
        await O(), _(i, `That was not saved. ${F.message}`);
      }
    });
  }
  function we(L) {
    const F = L.filter(([ie, P]) => e(o)[ie.s] !== P).map(([ie, P]) => [ie.s, P]);
    return F.length ? (_(y, [
      ...e(y),
      F.map(([ie, P]) => [ie, !P])
    ]), ee(F), !0) : !1;
  }
  function Se() {
    const L = e(y).at(-1);
    if (!L) return;
    _(y, e(y).slice(0, -1)), ee(L);
    const F = e(u).findIndex((ie) => ie.s === L[0][0]);
    F >= 0 && oe(F);
  }
  const ce = (L, F) => we(e(R).get(L).map((ie) => [ie, F]));
  function me(L) {
    const F = xs(e(R).get(L));
    we(e(R).get(L).map((ie) => [ie, ie === F])), e(g) && e(u).includes(F) && oe(e(u).indexOf(F));
  }
  function $(L) {
    _(d, L, !0), v = _(g, !0);
  }
  function Ee(L) {
    const F = [
      { label: "Open", run: () => $(e(u).indexOf(L)) },
      {
        label: e(o)[L.s] ? "Discard" : "Keep",
        run: () => we([[L, !e(o)[L.s]]])
      }
    ];
    return e(R).get(L.g).length < 2 ? F : [
      ...F,
      {
        label: "Keep only the best alike",
        run: () => me(L.g)
      },
      { label: "Keep all alike", run: () => ce(L.g, !0) },
      { label: "Discard all alike", run: () => ce(L.g, !1) }
    ];
  }
  async function oe(L) {
    _(d, Math.min(Math.max(L, 0), e(u).length - 1), !0), _(h, v = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ar();
    const F = Re(e(d));
    if (!F) return;
    const ie = e(E) + 30;
    F.top < scrollY ? scrollTo({ top: F.top - 12 }) : F.top + F.height + ie > scrollY + innerHeight - 90 && scrollTo({ top: F.top + F.height + ie - innerHeight + 90 });
  }
  const Re = (L) => e(q).rows.find((F) => F.tiles?.some((ie) => ie.index === L));
  function Ne() {
    const L = Re(e(d)), F = L && L.top + e(E) + 30 - scrollY;
    return v && L && F + L.height > e(E) && F < innerHeight;
  }
  function De(L) {
    if (!L.movementX && !L.movementY) return;
    const F = L.target.closest("[data-shot]");
    F && (_(d, Number(F.dataset.at), !0), v = !0, _(h, !1));
  }
  function ye(L) {
    if (e(b) || e(m) || !e(u).length || L.altKey || L.metaKey) return;
    const F = L.key.length === 1 ? L.key.toLowerCase() : L.key, ie = e(u)[e(d)];
    if (L.ctrlKey) {
      if (F !== "z") return;
      Se();
    } else if (F === "Escape") _(g, !1);
    else if (F === "?") _(b, "keys");
    else if (F === "u") Se();
    else {
      if ((F === "Enter" || F === " ") && L.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (le.has(F)) {
        if (!e(g) && !Ne()) oe(Y());
        else if (e(g) && (F === "ArrowUp" || F === "ArrowDown"))
          oe(Zd(e(u), e(d), F === "ArrowDown" ? 1 : -1));
        else if (F.startsWith("Arrow")) oe(Jd(e(q).rows, e(d), F));
        else if (F === "Enter" || F === " ")
          _(g, !e(g)), _(h, !0);
        else if (F === "a") ce(ie.g, !0);
        else if (F === "b") me(ie.g);
        else if (F === "k") we([[ie, !0]]);
        else if ((F === "x" || F === "Delete") && L.shiftKey) ce(ie.g, !1);
        else if (F === "x" || F === "Delete") {
          const P = e(o)[ie.s];
          we([[ie, !P]]), P && e(g) && oe(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !L.ctrlKey && F.length === 1 && _(h, v, !0), L.preventDefault();
  }
  const le = /* @__PURE__ */ new Set([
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
  function he(L) {
    const F = L.filter((ie) => e(u)[ie].k === "video").length;
    return Gs(L.length - F, F);
  }
  function Y() {
    return e(q).rows.find((F) => F.tiles?.some((ie) => ie.index !== void 0) && F.top >= scrollY)?.tiles.find((F) => F.index !== void 0).index ?? 0;
  }
  function xe(L) {
    const F = e(R).get(L.g), ie = F.filter((te) => e(o)[te.s]), P = L.size < F.length ? `${L.size} of ${F.length} alike` : `${F.length} alike`;
    return {
      several: F.length > 1,
      says: F.length > 1 ? P : "Like one you have",
      twin: F.length > 1 && F.some((te) => te.twin) ? "and like one you have" : "",
      keeping: ie.length < F.length ? `keeping ${ie.length ? dt(ie.length) : "none"}` : "",
      best: ie.length === 1 && ie[0] === xs(F),
      all: ie.length === F.length,
      none: !ie.length
    };
  }
  var Te = Df();
  bt("keydown", an, ye), bt("pagehide", an, ve);
  var Ke = Qe(Te);
  Ii(Ke, {
    wide: !0,
    get height() {
      return e(E);
    },
    set height(L) {
      _(E, L, !0);
    },
    children: (L, F) => {
      var ie = Jn(), P = Qe(ie);
      ct(P, 17, () => e(Q), ([te, ue]) => te, (te, ue) => {
        var ae = /* @__PURE__ */ I(() => Dr(e(ue), 2));
        let Ce = () => e(ae)[0], U = () => e(ae)[1];
        var be = Jn(), Xe = Qe(be);
        {
          var Be = (Le) => {
            var je = yf();
            let We;
            var nt = f(je), st = p(nt), lt = f(st);
            z(
              (Me) => {
                We = Ie(je, 1, "menu", null, We, { on: e(c) === Ce() }), pe(je, "aria-pressed", e(c) === Ce()), C(nt, `${Ka[Ce()].label ?? ""} `), C(lt, Me);
              },
              [() => dt(U())]
            ), J("click", je, () => ge(Ce())), k(Le, je);
          };
          V(Xe, (Le) => {
            (U() || Ce() === "all" || Ce() === e(c)) && Le(Be);
          });
        }
        k(te, be);
      }), k(L, ie);
    },
    $$slots: { default: !0 }
  });
  var Fe = p(Ke, 2);
  let Pe;
  var Oe = f(Fe);
  let Je;
  ct(Oe, 21, () => e(D), (L) => L.top, (L, F) => {
    var ie = Jn(), P = Qe(ie);
    {
      var te = (ae) => {
        var Ce = Mf();
        let U;
        var be = f(Ce);
        ct(be, 17, () => e(F).panels, (Be) => Be.x, (Be, Le) => {
          var je = Sf();
          let We, nt;
          var st = f(je);
          {
            var lt = (Me) => {
              const Ge = /* @__PURE__ */ I(() => xe(e(Le)));
              var ot = kf(), wt = Qe(ot), _t = f(wt), Wt = f(_t), Ut = p(_t, 2);
              {
                var sn = (At) => {
                  var Rt = $t();
                  z((ne) => C(Rt, ne), [
                    () => [e(Ge).twin, e(Ge).keeping].filter(Boolean).join(", ")
                  ]), k(At, Rt);
                };
                V(Ut, (At) => {
                  e(Le).w > 480 && At(sn);
                });
              }
              var Lt = p(wt, 2);
              {
                var Ot = (At) => {
                  var Rt = xf(), ne = Qe(Rt), ze = p(ne, 2), He = p(ze, 2);
                  z(() => {
                    ne.disabled = e(Ge).best, ze.disabled = e(Ge).all, He.disabled = e(Ge).none;
                  }), J("click", ne, () => me(e(Le).g)), J("click", ze, () => ce(e(Le).g, !0)), J("click", He, () => ce(e(Le).g, !1)), k(At, Rt);
                };
                V(Lt, (At) => {
                  e(Ge).several && At(Ot);
                });
              }
              z(() => C(Wt, e(Ge).says)), k(Me, ot);
            };
            V(st, (Me) => {
              e(Le).label && Me(lt);
            });
          }
          z(() => {
            We = Ie(je, 1, "panel svelte-1bn1j5r", null, We, { first: e(Le).label, last: e(Le).last }), nt = kt(je, "", nt, {
              left: `${e(Le).x ?? ""}px`,
              width: `${e(Le).w ?? ""}px`,
              height: `${e(Le).h ?? ""}px`
            });
          }), k(Be, je);
        });
        var Xe = p(be, 2);
        ct(Xe, 17, () => e(F).tiles, (Be) => Be.twin ? `twin ${Be.x}` : e(u)[Be.index].s, (Be, Le) => {
          var je = Jn(), We = Qe(je);
          {
            var nt = (lt) => {
              var Me = Ef();
              let Ge;
              var ot = f(Me);
              z(() => {
                Ge = kt(Me, "", Ge, {
                  left: `${e(Le).x ?? ""}px`,
                  top: `${e(Le).y ?? ""}px`,
                  width: `${e(Le).w ?? ""}px`,
                  height: `${e(Le).h ?? ""}px`
                }), pe(ot, "src", `/t/${e(Le).twin.s ?? ""}.webp`);
              }), k(lt, Me);
            }, st = (lt) => {
              const Me = /* @__PURE__ */ I(() => e(u)[e(Le).index]);
              {
                let Ge = /* @__PURE__ */ I(() => e(N).has(e(Me).s)), ot = /* @__PURE__ */ I(() => e(h) && e(d) === e(Le).index);
                rf(lt, {
                  get shot() {
                    return e(Me);
                  },
                  get box() {
                    return e(Le);
                  },
                  get kept() {
                    return e(o)[e(Me).s];
                  },
                  get best() {
                    return e(Ge);
                  },
                  get focused() {
                    return e(ot);
                  },
                  onopen: () => $(e(Le).index),
                  onflip: () => we([[e(Me), !e(o)[e(Me).s]]]),
                  onmenu: (wt) => {
                    wt.preventDefault(), _(d, e(Le).index, !0), _(m, { x: wt.clientX, y: wt.clientY, shot: e(Me) });
                  }
                });
              }
            };
            V(We, (lt) => {
              e(Le).twin ? lt(nt) : lt(st, -1);
            });
          }
          k(Be, je);
        }), z(() => U = kt(Ce, "", U, {
          top: `${e(F).top ?? ""}px`,
          height: `${e(F).height ?? ""}px`
        })), k(ae, Ce);
      }, ue = (ae) => {
        var Ce = Tf();
        let U;
        var be = f(Ce), Xe = p(be), Be = f(Xe);
        z(
          (Le, je) => {
            U = kt(Ce, "", U, { top: `${e(F).top ?? ""}px` }), C(be, `${Le ?? ""} `), C(Be, je);
          },
          [
            () => Ws(e(F).day),
            () => he(e(F).indices)
          ]
        ), k(ae, Ce);
      };
      V(P, (ae) => {
        e(F).tiles ? ae(te) : ae(ue, -1);
      });
    }
    k(L, ie);
  });
  var $e = p(Oe, 2);
  {
    var at = (L) => {
      var F = Af(), ie = f(F);
      z(() => C(ie, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(L, F);
    };
    V($e, (L) => {
      e(l) && !e(u).length && L(at);
    });
  }
  var Ve = p(Fe, 2);
  {
    var vt = (L) => {
      var F = Pf(), ie = f(F);
      {
        var P = (lt) => {
          var Me = Rf(), Ge = f(Me);
          z(() => C(Ge, e(i) || r())), k(lt, Me);
        };
        V(ie, (lt) => {
          (e(i) || r()) && lt(P);
        });
      }
      var te = p(ie, 2), ue = f(te);
      let ae;
      var Ce = p(f(ue)), U = f(Ce), be = p(Ce, 4);
      let Xe;
      var Be = f(be), Le = p(ue, 2), je = p(Le, 2), We = p(je, 2), nt = p(We, 2), st = f(nt);
      Yt(te, (lt) => Kt?.(lt)), z(
        (lt, Me, Ge) => {
          ae = kt(ue, "", ae, lt), C(U, Me), Xe = Ie(be, 1, "svelte-1bn1j5r", null, Xe, { some: e(H).discarding }), C(Be, Ge), We.disabled = !e(y).length, nt.disabled = !e(l), C(st, e(j) ? `Add ${e(j)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(e(s).length).length ?? ""}ch` }),
          () => dt(e(H).keeping),
          () => dt(e(H).discarding)
        ]
      ), J("click", Le, () => _(b, "cancel")), J("click", je, () => _(b, "keys")), J("click", We, Se), J("click", nt, () => _(b, "add")), k(L, F);
    };
    V(Ve, (L) => {
      (e(l) || e(i)) && L(vt);
    });
  }
  var yt = p(Ve, 2);
  {
    var ke = (L) => {
      {
        let F = /* @__PURE__ */ I(() => Ee(e(m).shot));
        Ei(L, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(F);
          },
          onclose: () => _(m, null)
        });
      }
    };
    V(yt, (L) => {
      e(m) && L(ke);
    });
  }
  var Ye = p(yt, 2);
  {
    var qe = (L) => {
      const F = /* @__PURE__ */ I(() => e(R).get(e(u)[e(d)].g));
      {
        let ie = /* @__PURE__ */ I(() => e(N).has(e(u)[e(d)].s));
        wf(L, {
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
            return e(ie);
          },
          get group() {
            return e(F);
          },
          ongo: (P) => oe(e(d) + P),
          onflip: () => we([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => me(e(u)[e(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    V(Ye, (L) => {
      e(g) && e(u)[e(d)] && L(qe);
    });
  }
  var rt = p(Ye, 2);
  {
    var tt = (L) => {
      {
        let F = /* @__PURE__ */ I(() => e(j) ? `Add ${e(j)}?` : "Finish without adding any?"), ie = /* @__PURE__ */ I(() => e(j) ? `Add ${e(j)}` : "Finish");
        ys(L, {
          get title() {
            return e(F);
          },
          get yes() {
            return e(ie);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await re, n.onadd();
          },
          children: (P, te) => {
            var ue = Cf(), ae = f(ue);
            {
              var Ce = (je) => {
                var We = al(), nt = f(We);
                z((st) => C(nt, `${st ?? ""} will be copied into the library.`), [() => Rn(e(H).bytes)]), k(je, We);
              };
              V(ae, (je) => {
                e(j) && je(Ce);
              });
            }
            var U = p(ae, 2);
            {
              var be = (je) => {
                var We = al(), nt = f(We);
                z((st) => C(nt, `The ${st ?? ""} discarded will be remembered as turned down.`), [() => dt(e(H).discarding)]), k(je, We);
              };
              V(U, (je) => {
                e(H).discarding && je(be);
              });
            }
            var Xe = p(U, 2), Be = p(f(Xe)), Le = f(Be);
            z(
              (je) => {
                pe(Be, "title", n.batch.source), C(Le, je);
              },
              [() => is(n.batch.source)]
            ), k(P, ue);
          },
          $$slots: { default: !0 }
        });
      }
    }, it = (L) => {
      ys(L, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (F, ie) => {
          var P = Lf();
          k(F, P);
        },
        $$slots: { default: !0 }
      });
    }, Ze = (L) => {
      ys(L, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (F, ie) => {
          var P = If(), te = Qe(P);
          ct(
            te,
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
            ([ue, ae]) => ue,
            (ue, ae) => {
              var Ce = /* @__PURE__ */ I(() => Dr(ae, 2));
              let U = () => e(Ce)[0], be = () => e(Ce)[1];
              var Xe = Of(), Be = Qe(Xe);
              ct(Be, 20, () => U().split(" "), (We) => We, (We, nt) => {
                var st = Nf(), lt = f(st);
                z(() => C(lt, nt)), k(We, st);
              });
              var Le = p(Be, 2), je = f(Le);
              z(() => C(je, be())), k(ue, Xe);
            }
          ), k(F, P);
        },
        $$slots: { default: !0 }
      });
    };
    V(rt, (L) => {
      e(b) === "add" ? L(tt) : e(b) === "cancel" ? L(it, 1) : e(b) === "keys" && L(Ze, 2);
    });
  }
  z(() => {
    Pe = kt(Fe, "", Pe, { "padding-top": `${e(E) + 30}px` }), Je = kt(Oe, "", Je, { height: `${e(q).height ?? ""}px` });
  }), td("y", () => e(x), (L) => _(x, L, !0)), bi("innerHeight", (L) => _(T, L, !0)), J("pointermove", Oe, De), Rr(Oe, "clientWidth", (L) => _(w, L)), k(t, Te), Et();
}
Ct(["click", "pointermove"]);
var zf = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Ff = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Bf = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), qf = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Hf(t, n) {
  St(n, !0);
  let r = se(n, "error", 3, ""), a = /* @__PURE__ */ G(""), s = /* @__PURE__ */ G(
    null
    // until the first answer
  ), o = /* @__PURE__ */ G(!1), l = /* @__PURE__ */ G(""), i = /* @__PURE__ */ G(""), c = /* @__PURE__ */ G(void 0);
  async function u() {
    _(s, (await In.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  En(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const v = (await In.pick()).path;
      v && (_(a, v, !0), await Ar(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      _(i, v.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function h(v) {
    _(l, v, !0), _(i, ""), await n.onscan(v), _(l, "");
  }
  _o(t, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var b = qf(), y = p(Qe(b), 2);
      ct(
        y,
        17,
        () => e(s) ?? [],
        (j) => j.path,
        (j, Q) => {
          var O = zf(), W = p(f(O), 2), de = f(W), ve = f(de), ge = p(de, 2), re = f(ge), ee = p(W, 2), we = f(ee);
          z(
            (Se, ce) => {
              O.disabled = !!e(l), pe(O, "title", e(Q).path), C(ve, e(Q).label || "Card"), C(re, `${Se ?? ""} · ${ce ?? ""} on it`), C(we, e(l) === e(Q).path ? "Starting…" : "Find new photos");
            },
            [
              () => is(e(Q).path, 40),
              () => Rn(e(Q).used)
            ]
          ), J("click", O, () => h(e(Q).path)), k(j, O);
        },
        (j) => {
          var Q = Ff(), O = f(Q);
          z(() => C(O, e(s) ? "Put a card in and it will show up here." : "")), k(j, Q);
        }
      );
      var m = p(y, 2), w = p(f(m), 2), x = f(w);
      Yl(x);
      var T = p(x, 2), E = f(T), R = p(T, 2);
      let N;
      var q = f(R);
      gn(R, (j) => _(c, j), () => e(c));
      var D = p(m, 2);
      {
        var H = (j) => {
          var Q = Bf(), O = f(Q);
          z(() => C(O, e(i) || r())), k(j, Q);
        };
        V(D, (j) => {
          (e(i) || r()) && j(H);
        });
      }
      z(
        (j, Q) => {
          pe(x, "title", e(a)), T.disabled = e(o), C(E, e(o) ? "Choosing…" : "Choose…"), N = Ie(R, 1, "menu", null, N, j), R.disabled = Q, C(q, e(l) && e(l) === e(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(a).trim() }),
          () => !e(a).trim() || !!e(l)
        ]
      ), bt("submit", m, (j) => {
        j.preventDefault(), h(e(a));
      }), _i(x, () => e(a), (j) => _(a, j)), J("click", T, d), k(v, b);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ct(["click"]);
var Yf = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Kf = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Wf = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Uf = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Gf = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Xf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Vf = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Jf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Zf = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Qf = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function $f(t, n) {
  St(n, !0);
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
  ], s = /* @__PURE__ */ I(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ I(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ I(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (b) => e(c) ? Rn(b) : dt(b), d = /* @__PURE__ */ I(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), h = /* @__PURE__ */ I(() => e(d) > 0.05 ? hd(e(l).left) : ""), v = /* @__PURE__ */ I(() => a.filter(([b]) => b === "new" || n.batch?.counts[b])), g = /* @__PURE__ */ I(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ I(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    _o(t, {
      get title() {
        return e(b);
      },
      children: (y, m) => {
        var w = Qf(), x = Qe(w), T = f(x), E = p(x, 2);
        {
          var R = (N) => {
            var q = Zf(), D = Qe(q);
            Hs(D, () => e(i), (Se) => {
              var ce = Yf();
              let me;
              var $ = f(ce);
              let Ee;
              z(
                (oe) => {
                  me = Ie(ce, 1, "track svelte-1p70u5a", null, me, { unknown: n.running && !e(d) }), pe(ce, "aria-label", r[e(o)[e(i)]]), pe(ce, "aria-valuenow", oe), Ee = kt($, "", Ee, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), k(Se, ce);
            });
            var H = p(D, 2), j = f(H), Q = f(j), O = p(j, 2), W = f(O), de = p(H, 2);
            ct(de, 22, () => e(o), (Se) => Se, (Se, ce, me) => {
              var $ = Wf();
              let Ee;
              var oe = f($), Re = f(oe);
              {
                var Ne = (ye) => {
                  var le = Kf();
                  k(ye, le);
                };
                V(Re, (ye) => {
                  e(me) < e(i) && ye(Ne);
                });
              }
              var De = p(oe);
              z(() => {
                pe($, "aria-current", e(me) === e(i) ? "step" : void 0), Ee = Ie($, 1, "svelte-1p70u5a", null, Ee, {
                  done: e(me) < e(i),
                  now: e(me) === e(i),
                  still: !n.running
                }), C(De, ` ${r[ce] ?? ""}`);
              }), k(Se, $);
            });
            var ve = p(de, 2);
            {
              var ge = (Se) => {
                var ce = Gf(), me = f(ce), $ = f(me), Ee = f($), oe = p($), Re = f(oe), Ne = p(me, 2);
                ct(Ne, 17, () => e(v), ([De, ye]) => De, (De, ye) => {
                  var le = /* @__PURE__ */ I(() => Dr(e(ye), 2));
                  let he = () => e(le)[0], Y = () => e(le)[1];
                  var xe = Uf(), Te = f(xe), Ke = f(Te), Fe = p(Te), Pe = f(Fe);
                  z(
                    (Oe) => {
                      Ie(xe, 1, fo(he()), "svelte-1p70u5a"), C(Ke, Oe), C(Pe, Y());
                    },
                    [
                      () => n.batch?.files ? dt(n.batch.counts[he()] ?? 0) : "–"
                    ]
                  ), k(De, xe);
                }), z(
                  (De, ye) => {
                    C(Ee, De), C(Re, `found${ye ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? dt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${Rn(n.batch.bytes)}` : ""
                  ]
                ), k(Se, ce);
              };
              V(ve, (Se) => {
                e(s) || Se(ge);
              });
            }
            var re = p(ve, 2);
            {
              var ee = (Se) => {
                var ce = Xf(), me = p(f(ce), 2);
                J("click", me, function(...$) {
                  n.onstop?.apply(this, $);
                }), k(Se, ce);
              }, we = (Se) => {
                var ce = Jf(), me = f(ce);
                let $;
                var Ee = f(me), oe = p(me, 2);
                {
                  var Re = (De) => {
                    var ye = Vf();
                    J("click", ye, function(...le) {
                      n.oncancel?.apply(this, le);
                    }), k(De, ye);
                  };
                  V(oe, (De) => {
                    e(s) || De(Re);
                  });
                }
                var Ne = p(oe, 2);
                z(
                  (De) => {
                    $ = Ie(me, 1, "svelte-1p70u5a", null, $, De), C(Ee, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), J("click", Ne, function(...De) {
                  n.oncontinue?.apply(this, De);
                }), k(Se, ce);
              };
              V(re, (Se) => {
                n.running ? Se(ee) : Se(we, -1);
              });
            }
            z(
              (Se) => {
                C(Q, `${Se ?? ""} `), C(W, n.running ? e(h) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), k(N, q);
          };
          V(E, (N) => {
            n.running !== "drop" && N(R);
          });
        }
        z(
          (N) => {
            pe(x, "title", n.batch?.source), C(T, `${N ?? ""} `);
          },
          [
            () => n.batch ? is(n.batch.source, 72) : ""
          ]
        ), k(y, w);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Ct(["click"]);
var ev = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), tv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), nv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function rv(t, n) {
  St(n, !0);
  let r = /* @__PURE__ */ G(null), a = /* @__PURE__ */ G("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ G(Mt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => e(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(r, await In.status(), !0), _(a, "");
    } catch (y) {
      _(a, y.message, !0);
    }
  }
  async function u(y) {
    try {
      await y(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  Tt(() => {
    const y = { scan: "Looking for photos", add: "Adding photos" }[e(r)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = y ? `${y}…` : m ?? "Add photos";
  }), En(() => {
    let y = 0;
    const m = async () => {
      (e(r) === null || e(r).running || !e(a)) && await c(), y = setTimeout(m, e(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(y);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var h = Jn(), v = Qe(h);
  {
    var g = (y) => {
      {
        let m = /* @__PURE__ */ I(() => e(r).error || e(a));
        jf(y, {
          get batch() {
            return e(l);
          },
          onadd: () => u(In.add),
          oncancel: () => u(In.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, b = (y) => {
      var m = nv(), w = Qe(m);
      Ii(w, {});
      var x = p(w, 2), T = f(x);
      {
        var E = (H) => {
          var j = ev(), Q = f(j);
          z(() => C(Q, e(a) || "Loading…")), k(H, j);
        }, R = (H) => {
          var j = tv();
          k(H, j);
        }, N = (H) => {
          {
            let j = /* @__PURE__ */ I(() => e(a) || e(r).error);
            Hf(H, {
              onscan: (Q) => u(() => In.scan(Q)),
              get error() {
                return e(j);
              }
            });
          }
        }, q = (H) => {
          qd(H, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, D = (H) => {
          {
            let j = /* @__PURE__ */ I(() => e(i) === "start" ? null : e(l)), Q = /* @__PURE__ */ I(() => e(a) || e(r).error);
            $f(H, {
              get batch() {
                return e(j);
              },
              get running() {
                return e(r).running;
              },
              get error() {
                return e(Q);
              },
              onstop: () => u(In.stop),
              oncontinue: () => u(() => e(i) === "adding" ? In.add() : In.scan()),
              oncancel: () => u(In.drop)
            });
          }
        };
        V(T, (H) => {
          e(r) === null ? H(E) : e(r).ready ? e(i) === "start" && e(r).running !== "scan" ? H(N, 2) : e(i) === "done" && !e(r).running ? H(q, 3) : H(D, -1) : H(R, 1);
        });
      }
      k(y, m);
    };
    V(v, (y) => {
      e(i) === "review" && !e(r).running ? y(g) : y(b, -1);
    });
  }
  k(t, h), Et();
}
const la = "G:\\photos", sl = [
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
      value: n ? `${la}\\${n}\\${t.key}` : `${la}\\${t.key}`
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
function Di(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const r = t.slice(0, n), a = la.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function bo(t, n) {
  const r = n.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function av(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const ol = { width: "wide", height: "tall", long_edge: "on the long side" };
function es(t) {
  const { column: n, op: r, value: a } = t;
  if (n in ol)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${ol[n]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return n === "dir_segment" ? `Every folder named “${a}”` : n === "dir_under" ? `Everything in ${a}` : n === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function sv(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function ji(t, n) {
  if (!n) return null;
  const r = t.find(
    (a) => a.term && a.term.column === n.column && a.term.op === n.op && sv(a.term.value, n.value)
  );
  return r ? r.decision : null;
}
const za = (t, n = hn, r = hn, a = hn, s = hn) => {
  var o = ov(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  z(
    (g, b) => {
      Ie(l, 1, fo(n()), "svelte-1vgp6n7"), C(i, r()), C(d, g), C(v, b);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : Rn(s())
    ]
  ), k(t, o);
};
var ov = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), lv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function iv(t, n) {
  St(n, !0);
  let r = se(n, "counts", 3, null), a = se(n, "files", 3, null), s = se(n, "filesAt", 3, null), o = se(n, "stale", 3, !1), l = se(n, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = lv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  za(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  za(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = p(u, 2), y = p(f(b), 2), m = f(y);
  let w;
  var x = f(m);
  za(x, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var T = p(x, 2);
  za(T, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var E = p(m, 2), R = f(E), N = p(y, 2);
  let q;
  var D = f(N);
  {
    var H = (W) => {
      var de = $t("This can take half a minute.");
      k(W, de);
    }, j = (W) => {
      var de = $t("Rules changed since this count. Recounting can take half a minute.");
      k(W, de);
    }, Q = (W) => {
      var de = $t();
      z(() => C(de, `Saved rules only, counted at ${s() ?? ""}.`)), k(W, de);
    }, O = (W) => {
      var de = $t("Not counted yet.");
      k(W, de);
    };
    V(D, (W) => {
      e(i) ? W(H) : o() ? W(j, 1) : a() ? W(Q, 2) : W(O, -1);
    });
  }
  z(() => {
    d = Ie(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), w = Ie(m, 1, "svelte-1vgp6n7", null, w, { outdated: o() || e(i) }), E.disabled = e(i), C(R, e(i) ? "Counting…" : "Recount"), q = Ie(N, 1, "svelte-1vgp6n7", null, q, { stale: o() });
  }), J("click", E, function(...W) {
    n.onfiles?.apply(this, W);
  }), k(t, c), Et();
}
Ct(["click"]);
let ll = "";
var cv = /* @__PURE__ */ A('<span class="badge"> </span>'), uv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), dv = /* @__PURE__ */ A('<button class="link">Clear</button>'), fv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), vv = /* @__PURE__ */ A('<span class="n"> </span>'), hv = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), pv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), gv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), mv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function _v(t, n) {
  St(n, !0);
  let r = se(n, "dimensions", 19, () => []), a = se(n, "filters", 19, () => ({})), s = se(n, "onfilter", 3, () => {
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
  }, i = (R) => {
    const [N, q] = [
      l[r()[R - 1]?.name],
      l[r()[R].name]
    ];
    return N !== void 0 && q !== void 0 && N !== q;
  };
  let c = /* @__PURE__ */ G(Mt(ll)), u = /* @__PURE__ */ G("");
  const d = (R) => a()[R] ?? [], h = /* @__PURE__ */ I(() => r().find((R) => R.name === e(c)) ?? r().find((R) => d(R.name).length > 0) ?? r().find((R) => R.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ I(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (e(h)?.options ?? []).filter((R) => e(v).every((N) => R.label.toLowerCase().includes(N))));
  function b(R) {
    _(c, ll = R, !0), _(u, "");
  }
  function y(R) {
    R.key !== "Escape" || !e(u) || (R.preventDefault(), R.stopPropagation(), _(u, ""));
  }
  function m(R) {
    const N = d(e(h).name);
    s()(e(h).name, N.includes(R) ? N.filter((q) => q !== R) : [...N, R]);
  }
  var w = mv(), x = f(w);
  ct(x, 23, r, (R) => R.name, (R, N, q, D) => {
    const H = /* @__PURE__ */ I(() => d(e(N).name).length);
    var j = uv();
    let Q;
    var O = f(j), W = f(O), de = p(O, 2);
    {
      var ve = (ge) => {
        var re = cv(), ee = f(re);
        z(() => C(ee, e(H))), k(ge, re);
      };
      V(de, (ge) => {
        e(H) && ge(ve);
      });
    }
    z(
      (ge) => {
        Q = Ie(j, 1, "item kind svelte-19tg5h7", null, Q, ge), pe(j, "aria-selected", e(N) === e(h)), pe(j, "data-current", e(N) === e(h)), C(W, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(h),
          starts: i(e(q))
        })
      ]
    ), J("click", j, () => b(e(N).name)), k(R, j);
  });
  var T = p(x, 2);
  {
    var E = (R) => {
      var N = gv(), q = f(N), D = f(q), H = f(D), j = p(D, 2);
      {
        var Q = (ge) => {
          var re = dv();
          J("click", re, () => s()(e(h).name, [])), k(ge, re);
        }, O = /* @__PURE__ */ I(() => d(e(h).name).length);
        V(j, (ge) => {
          e(O) && ge(Q);
        });
      }
      var W = p(q, 2);
      {
        var de = (ge) => {
          var re = fv();
          z(() => pe(re, "aria-label", `Search ${e(h).title ?? ""}`)), J("keydown", re, y), _i(re, () => e(u), (ee) => _(u, ee)), k(ge, re);
        };
        V(W, (ge) => {
          e(h).options.length > o && ge(de);
        });
      }
      var ve = p(W, 2);
      ct(
        ve,
        21,
        () => e(g),
        (ge) => ge.value,
        (ge, re) => {
          const ee = /* @__PURE__ */ I(() => d(e(h).name).includes(e(re).value));
          var we = hv();
          let Se;
          var ce = p(f(we), 2), me = f(ce), $ = p(ce, 2);
          {
            var Ee = (oe) => {
              var Re = vv(), Ne = f(Re);
              z((De) => C(Ne, De), [() => dt(e(re).count)]), k(oe, Re);
            };
            V($, (oe) => {
              e(re).count !== null && oe(Ee);
            });
          }
          z(() => {
            Se = Ie(we, 1, "item", null, Se, { on: e(ee) }), pe(we, "aria-checked", e(ee)), pe(we, "title", e(re).label), C(me, e(re).label);
          }), J("click", we, () => m(e(re).value)), k(ge, we);
        },
        (ge) => {
          var re = pv(), ee = f(re);
          z((we) => C(ee, we), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), k(ge, re);
        }
      ), z(() => {
        pe(N, "aria-label", e(h).title), C(H, e(h).title);
      }), k(R, N);
    };
    V(T, (R) => {
      e(h) && R(E);
    });
  }
  k(t, w), Et();
}
Ct(["click", "keydown"]);
var bv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Fa(t, n) {
  St(n, !0);
  let r = se(n, "left", 3, 0), a = /* @__PURE__ */ G(null);
  En(() => {
    const i = e(a).querySelector('[data-item][data-current="true"]') ?? e(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = bv();
  let o;
  var l = f(s);
  ls(l, () => n.children), gn(s, (i) => _(a, i), () => e(a)), Yt(s, (i) => Kt?.(i)), z(() => {
    pe(s, "aria-label", n.label), o = kt(s, "", o, { left: `${r() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    Si?.apply(this, i);
  }), lr(1, s, () => oa, () => ({ duration: 180 })), lr(2, s, () => oa, () => ({ duration: 110 })), k(t, s), Et();
}
Ct(["keydown"]);
const zi = "photos.stack", wo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ks = { on: !0, look: wo[0].value, level: null };
function wv(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...ks };
  }
  return n === null || typeof n != "object" ? { ...ks } : {
    on: n.on !== !1,
    look: wo.some((r) => r.value === n.look) ? n.look : ks.look,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function yv() {
  return wv(localStorage.getItem(zi));
}
function il({ on: t, look: n, level: r }) {
  const a = { on: t, look: n, level: r };
  return localStorage.setItem(zi, JSON.stringify(a)), a;
}
function xv(t, n) {
  return t.level === null || n.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function cl(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var kv = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Sv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Ev = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Mv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Tv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Av = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Rv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Pv(t, n) {
  St(n, !0);
  let r = se(n, "offered", 3, null), a = se(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(n, "none", 3, !1), o = se(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => n.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ G(null);
  function u(T) {
    const E = { ...n.stacking, ...T };
    a().photos > 0 ? _(c, E, !0) : o()(E);
  }
  function d(T) {
    T !== e(i) && u({ level: T === r().default ? null : T });
  }
  var h = Rv(), v = f(h), g = p(f(v), 2);
  let b;
  var y = p(v, 2);
  {
    var m = (T) => {
      var E = Tv(), R = Qe(E), N = p(f(R), 2);
      ct(N, 21, () => wo, (Q) => Q.value, (Q, O) => {
        var W = kv();
        let de;
        var ve = f(W), ge = p(ve);
        z(() => {
          de = Ie(W, 1, "look svelte-qfl0n1", null, de, { on: n.stacking.look === e(O).value }), pe(W, "aria-checked", n.stacking.look === e(O).value), Ie(ve, 1, `mini ${e(O).value ?? ""}`, "svelte-qfl0n1"), C(ge, ` ${e(O).label ?? ""}`);
        }), J("click", W, () => o()({ ...n.stacking, look: e(O).value })), k(Q, W);
      });
      var q = p(R, 2);
      {
        var D = (Q) => {
          var O = Ev(), W = p(f(O), 2);
          ct(W, 21, () => e(l), (de) => de.value, (de, ve) => {
            var ge = Sv();
            let re;
            var ee = f(ge);
            z(() => {
              re = Ie(ge, 1, "segment", null, re, { on: e(ve).value === e(i) }), pe(ge, "aria-checked", e(ve).value === e(i)), C(ee, e(ve).label);
            }), J("click", ge, () => d(e(ve).value)), k(de, ge);
          }), k(Q, O);
        };
        V(q, (Q) => {
          e(l).length && Q(D);
        });
      }
      var H = p(q, 2);
      {
        var j = (Q) => {
          var O = Mv();
          k(Q, O);
        };
        V(H, (Q) => {
          s() && Q(j);
        });
      }
      k(T, E);
    };
    V(y, (T) => {
      n.stacking.on && T(m);
    });
  }
  var w = p(y, 2);
  {
    var x = (T) => {
      var E = Av(), R = f(E), N = f(R), q = p(R, 2), D = f(q), H = p(D, 2);
      z(
        (j) => C(N, `This clears your selection of ${j ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), J("click", D, () => _(c, null)), J("click", H, () => {
        const j = e(c);
        _(c, null), o()(j);
      }), k(T, E);
    };
    V(w, (T) => {
      e(c) && T(x);
    });
  }
  z(() => {
    pe(v, "aria-checked", n.stacking.on), b = Ie(g, 1, "switch", null, b, { on: n.stacking.on });
  }), J("click", v, () => u({ on: !n.stacking.on })), k(t, h), Et();
}
Ct(["click"]);
var Cv = /* @__PURE__ */ A('<span class="badge"> </span>'), Lv = /* @__PURE__ */ A("Filters<!>", 1), Nv = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Iv = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Dv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), jv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), zv = /* @__PURE__ */ A("<div><!> <!></div>"), Fv = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Hv = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Yv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Kv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Wv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Uv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Gv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Xv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Vv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Jv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Zv(t, n) {
  St(n, !0);
  const r = (U, be = hn, Xe) => {
    let Be = /* @__PURE__ */ ro(() => hc(Xe?.(), !1));
    var Le = Nv();
    let je;
    var We = f(Le);
    {
      var nt = (Me) => {
        var Ge = $t();
        z(() => C(Ge, e(ce))), k(Me, Ge);
      }, st = (Me) => {
        var Ge = Lv(), ot = p(Qe(Ge));
        {
          var wt = (_t) => {
            var Wt = Cv(), Ut = f(Wt);
            z(() => C(Ut, e(me))), k(_t, Wt);
          };
          V(ot, (_t) => {
            e(me) && _t(wt);
          });
        }
        k(Me, Ge);
      }, lt = (Me) => {
        var Ge = $t();
        z(() => C(Ge, i().on ? "Stacks" : "Stacks off")), k(Me, Ge);
      };
      V(We, (Me) => {
        be() === "sort" ? Me(nt) : be() === "filters" ? Me(st, 1) : Me(lt, -1);
      });
    }
    z(() => {
      je = Ie(Le, 1, "menu svelte-zne36e", null, je, { open: e(O) === be(), on: e(Be) }), pe(Le, "aria-expanded", e(O) === be());
    }), J("click", Le, (Me) => le(be(), Me)), k(U, Le);
  };
  let a = se(n, "facets", 3, null), s = se(n, "filters", 19, () => ({})), o = se(n, "sort", 3, "newest"), l = se(n, "dates", 3, null), i = se(n, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = se(n, "total", 3, null), u = se(n, "tiles", 3, null), d = se(n, "stacked", 3, null), h = se(n, "loading", 3, !1), v = se(n, "day", 3, null), g = se(n, "selecting", 3, !1), b = se(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), y = se(n, "onfilter", 3, () => {
  }), m = se(n, "onsort", 3, () => {
  }), w = se(n, "ondates", 3, () => {
  }), x = se(n, "onstack", 3, () => {
  }), T = se(n, "onclear", 3, () => {
  }), E = se(n, "onday", 3, () => {
  }), R = se(n, "onleaveday", 3, () => {
  }), N = se(n, "onselecting", 3, () => {
  }), q = se(n, "oncopy", 3, () => {
  }), D = se(n, "ondeselect", 3, () => {
  }), H = se(n, "onstackthese", 3, null), j = se(n, "fixing", 3, !1), Q = se(n, "ontriage", 3, () => {
  }), O = /* @__PURE__ */ G(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ G(null), de = /* @__PURE__ */ G(0), ve = /* @__PURE__ */ G(null);
  const ge = /* @__PURE__ */ I(() => u() ?? c()), re = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), ee = ({ options: U }) => U.length > 1 || U.length === 1 && U[0].count < a().total, we = /* @__PURE__ */ I(() => (a()?.dimensions ?? []).filter((U) => ee(U) || s()[U.name]?.length)), Se = /* @__PURE__ */ I(() => a()?.sorts ?? []), ce = /* @__PURE__ */ I(() => e(Se).find((U) => U.value === o())?.label ?? o()), me = /* @__PURE__ */ I(() => Object.values(s()).reduce((U, be) => U + be.length, 0)), $ = /* @__PURE__ */ I(() => e(we).flatMap((U) => (s()[U.name] ?? []).map((be) => ({
    dimension: U.name,
    value: be,
    title: U.title,
    label: U.options.find((Xe) => Xe.value === be)?.label ?? String(be)
  }))));
  function Ee(U) {
    y()(U.dimension, s()[U.dimension].filter((be) => be !== U.value));
  }
  let oe = /* @__PURE__ */ G(!1);
  const Re = /* @__PURE__ */ I(() => e(O) === "filters" ? e(oe) : e($).length > 0), Ne = { sort: 216, filters: 540, stacks: 304, more: 176 }, De = /* @__PURE__ */ I(() => Math.min(Ne[e(O)] ?? 0, e(de))), ye = /* @__PURE__ */ I(() => Math.max(0, Math.min((e(ve)?.offsetLeft ?? 0) - 13, e(de) - e(De))));
  function le(U, be) {
    _(ve, be.currentTarget, !0), _(oe, e($).length > 0), _(O, e(O) === U ? "" : U, !0);
  }
  function he() {
    _(O, ""), e(ve)?.focus({ preventScroll: !0 });
  }
  function Y(U) {
    U.key === "Escape" && e(O) && he();
  }
  function xe(U) {
    e(O) && !U.target.closest(".popover, [aria-haspopup]") && _(O, "");
  }
  function Te(U) {
    e(O) && !U.target.closest(".popover, [aria-haspopup]") && _(O, "");
  }
  Tt(() => {
    v()?.day, _(O, "");
  }), En(() => {
    const U = new ResizeObserver(([be]) => {
      const Xe = Math.round(be.borderBoxSize?.[0]?.blockSize ?? be.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Xe + "px");
    });
    return U.observe(e(W)), () => {
      U.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ke = Jv();
  bt("keydown", an, Y), bt("pointerdown", an, xe), bt("focusin", an, Te);
  var Fe = Qe(Ke), Pe = f(Fe), Oe = f(Pe);
  let Je;
  var $e = f(Oe), at = f($e), Ve = f(at), vt = p(at, 2), yt = f(vt), ke = p(vt, 2);
  {
    var Ye = (U) => {
      var be = Ov(), Xe = p(Qe(be), 2), Be = f(Xe), Le = p(Xe, 2), je = f(Le);
      z(
        (We) => {
          C(Be, We), C(je, e(re) === 1 ? "stack" : "stacks");
        },
        [() => dt(e(re))]
      ), k(U, be);
    };
    V(ke, (U) => {
      e(re) && U(Ye);
    });
  }
  Yt(Oe, (U) => Kt?.(U));
  var qe = p(Pe, 2), rt = f(qe);
  let tt;
  var it = f(rt);
  {
    var Ze = (U) => {
      var be = Iv(), Xe = Qe(be), Be = f(Xe), Le = p(Xe, 2), je = f(Le), We = p(je, 2), nt = f(We), st = p(We, 2), lt = p(Le, 2), Me = f(lt);
      r(Me, () => "stacks", () => !i().on);
      var Ge = p(Me, 2);
      Zs(Ge, {}), z(
        (ot, wt, _t) => {
          pe(je, "title", ot), je.disabled = !v().previous, C(nt, wt), pe(st, "title", _t), st.disabled = !v().next;
        },
        [
          () => v().previous ? Er(v().previous) : "No earlier photos",
          () => Er(v().day),
          () => v().next ? Er(v().next) : "No later photos"
        ]
      ), J("click", Be, () => R()()), J("click", je, () => E()(v().previous)), J("click", st, () => E()(v().next)), k(U, be);
    }, L = (U) => {
      var be = Fv(), Xe = Qe(be), Be = f(Xe);
      r(Be, () => "sort");
      var Le = p(Be, 2);
      r(Le, () => "filters", () => e(me) > 0);
      var je = p(Le, 2);
      r(je, () => "stacks", () => !i().on);
      var We = p(je, 2);
      let nt;
      var st = p(We, 2);
      {
        var lt = (_t) => {
          var Wt = zv();
          let Ut;
          var sn = f(Wt);
          ct(sn, 17, () => e($), (At) => At.dimension + " " + At.value, (At, Rt) => {
            var ne = Dv(), ze = f(ne), He = f(ze);
            z(() => {
              pe(ne, "title", `${e(Rt).title ?? ""}: ${e(Rt).label ?? ""}`), pe(ne, "aria-label", `Remove ${e(Rt).title ?? ""}: ${e(Rt).label ?? ""}`), C(He, e(Rt).label);
            }), J("click", ne, () => Ee(e(Rt))), k(At, ne);
          });
          var Lt = p(sn, 2);
          {
            var Ot = (At) => {
              var Rt = jv();
              J("click", Rt, () => T()()), k(At, Rt);
            };
            V(Lt, (At) => {
              e($).length > 1 && At(Ot);
            });
          }
          z(() => Ut = Ie(Wt, 1, "chips svelte-zne36e", null, Ut, { waiting: !e(Re) })), k(_t, Wt);
        };
        V(st, (_t) => {
          (e($).length || e(Re)) && _t(lt);
        });
      }
      var Me = p(Xe, 2), Ge = f(Me);
      Zs(Ge, {});
      var ot = p(Ge, 2);
      let wt;
      z(() => {
        nt = Ie(We, 1, "menu svelte-zne36e", null, nt, { on: g() }), pe(We, "aria-checked", g()), wt = Ie(ot, 1, "menu round svelte-zne36e", null, wt, { open: e(O) === "more" }), pe(ot, "aria-expanded", e(O) === "more");
      }), J("click", We, () => N()(!g())), J("click", ot, (_t) => le("more", _t)), k(U, be);
    };
    V(it, (U) => {
      v() ? U(Ze) : U(L, -1);
    });
  }
  Yt(rt, (U) => Kt?.(U));
  var F = p(rt, 2);
  {
    var ie = (U) => {
      Fa(U, {
        label: "Sort",
        get left() {
          return e(ye);
        },
        get width() {
          return e(De);
        },
        children: (be, Xe) => {
          var Be = Yv(), Le = Qe(Be);
          ct(Le, 23, () => e(Se), (nt) => nt.value, (nt, st, lt) => {
            var Me = Bv();
            let Ge;
            var ot = f(Me), wt = f(ot);
            z(() => {
              Ge = Ie(Me, 1, "item svelte-zne36e", null, Ge, {
                pair: e(lt) > 0 && e(lt) % 2 === 0,
                on: e(st).value === o()
              }), pe(Me, "aria-checked", e(st).value === o()), pe(Me, "data-current", e(st).value === o()), C(wt, e(st).label);
            }), J("click", Me, () => {
              m()(e(st).value), he();
            }), k(nt, Me);
          });
          var je = p(Le, 2);
          {
            var We = (nt) => {
              var st = Hv(), lt = p(f(st), 2);
              ct(lt, 21, () => yi, (Me) => Me.value, (Me, Ge) => {
                var ot = qv();
                let wt;
                var _t = f(ot);
                z(() => {
                  wt = Ie(ot, 1, "segment", null, wt, { on: e(Ge).value === l() }), pe(ot, "aria-checked", e(Ge).value === l()), C(_t, e(Ge).label);
                }), J("click", ot, () => w()(e(Ge).value)), k(Me, ot);
              }), k(nt, st);
            };
            V(je, (nt) => {
              l() !== null && nt(We);
            });
          }
          k(be, Be);
        },
        $$slots: { default: !0 }
      });
    }, P = (U) => {
      Fa(U, {
        label: "Filters",
        get left() {
          return e(ye);
        },
        get width() {
          return e(De);
        },
        children: (be, Xe) => {
          _v(be, {
            get dimensions() {
              return e(we);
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
    }, te = (U) => {
      Fa(U, {
        label: "Stacks",
        get left() {
          return e(ye);
        },
        get width() {
          return e(De);
        },
        children: (be, Xe) => {
          {
            let Be = /* @__PURE__ */ I(() => a()?.stacking), Le = /* @__PURE__ */ I(() => !h() && c() !== null && c() === u());
            Pv(be, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Be);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(Le);
              },
              get onstack() {
                return x();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ue = (U) => {
      Fa(U, {
        label: "More",
        get left() {
          return e(ye);
        },
        get width() {
          return e(De);
        },
        children: (be, Xe) => {
          var Be = Kv(), Le = f(Be), je = p(Le, 2);
          J("click", Le, () => location.assign("/add")), J("click", je, () => Q()()), k(be, Be);
        },
        $$slots: { default: !0 }
      });
    };
    V(F, (U) => {
      e(O) === "sort" ? U(ie) : e(O) === "filters" ? U(P, 1) : e(O) === "stacks" ? U(te, 2) : e(O) === "more" && U(ue, 3);
    });
  }
  gn(Fe, (U) => _(W, U), () => e(W));
  var ae = p(Fe, 2);
  {
    var Ce = (U) => {
      var be = Vv(), Xe = f(be);
      {
        var Be = (je) => {
          var We = Gv(), nt = Qe(We), st = f(nt), lt = f(st), Me = p(st, 2), Ge = f(Me), ot = p(Me, 2);
          {
            var wt = (Lt) => {
              var Ot = Wv(), At = p(Qe(Ot), 2), Rt = f(At), ne = p(At, 2), ze = f(ne);
              z(
                (He) => {
                  C(Rt, He), C(ze, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(b().stacks)]
              ), k(Lt, Ot);
            };
            V(ot, (Lt) => {
              b().stacks && Lt(wt);
            });
          }
          var _t = p(nt, 2);
          {
            var Wt = (Lt) => {
              var Ot = Uv();
              z(() => Ot.disabled = j()), J("click", Ot, () => H()()), k(Lt, Ot);
            };
            V(_t, (Lt) => {
              H() && Lt(Wt);
            });
          }
          var Ut = p(_t, 2), sn = p(Ut, 2);
          z(
            (Lt) => {
              C(lt, Lt), C(Ge, b().photos === 1 ? "photo" : "photos");
            },
            [() => dt(b().photos)]
          ), J("click", Ut, () => q()()), J("click", sn, () => D()()), k(je, We);
        }, Le = (je) => {
          var We = Xv(), nt = p(Qe(We), 2);
          J("click", nt, () => N()(!1)), k(je, We);
        };
        V(Xe, (je) => {
          b().photos ? je(Be) : je(Le, -1);
        });
      }
      Yt(be, (je) => Kt?.(je)), lr(1, be, () => $a, () => ({ duration: 180 })), lr(2, be, () => $a, () => ({ duration: 120 })), k(U, be);
    };
    V(ae, (U) => {
      g() && !v() && U(Ce);
    });
  }
  z(
    (U) => {
      Je = Ie(Oe, 1, "glass lifts tally svelte-zne36e", null, Je, { paired: i().on, loading: h() }), pe(Oe, "aria-busy", h()), C(Ve, U), C(yt, e(ge) === 1 ? "photo" : "photos"), tt = Ie(rt, 1, "glass lifts bar svelte-zne36e", null, tt, { chipped: e(Re) });
    },
    [() => e(ge) === null ? "…" : dt(e(ge))]
  ), Rr(qe, "clientWidth", (U) => _(de, U)), k(t, Ke), Et();
}
Ct(["click"]);
const Qv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], ul = "That photo is no longer in the library.", dl = "The file for that photo is not where it should be.", $v = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ul,
  "/api/reveal 404": ul,
  "/api/reveal 403": dl,
  "/api/reveal 409": dl
};
function eh(t) {
  const n = String(t), [, r, a] = n.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Qv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: $v[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(n) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function th(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function nh(t, { from: n, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (N) => Math.sqrt(N) * 120, easing: l = th } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var h = rh(t), v = t.clientWidth / r.width / h, g = t.clientHeight / r.height / h, b = n.left + n.width * u, y = n.top + n.height * d, m = r.left + r.width * u, w = r.top + r.height * d, x = (b - m) * v, T = (y - w) * g, E = n.width / r.width, R = n.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(x * x + T * T)) : o,
    easing: l,
    css: (N, q) => {
      var D = q * x, H = q * T, j = N + q * E, Q = N + q * R;
      return `transform: ${c} translate(${D}px, ${H}px) scale(${j}, ${Q});`;
    }
  };
}
function rh(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var n = t, r = 1; n !== null; )
    r *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return r;
}
function ah(t) {
  const n = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: n.key };
}
function sh(t, n) {
  const r = t.filter((a) => a.id !== n.id).map((a) => a.s);
  return { action: "cover", photos: [n.s], over: r };
}
function oh(t) {
  return { action: "remove", photos: [t.s] };
}
function lh(t, n = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...n] };
}
function ih(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Ft = 4, kn = 220, Qs = 340, ts = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, ch = 3;
function cs(t, n) {
  const r = (n.m?.length ?? 1) - 1;
  return (ts[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ir(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
function uh(t, n, r, a, s, o) {
  let l = n;
  for (; l < t.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < t.length && (c += ir(t[i]), u += ir(t[i]) * cs(o, t[i]), i++, d = (r - Ft * (i - l - 1) + u) / c, !(d <= kn)); )
      ;
    if (d > kn && !a) break;
    s(l, i, Math.round(d > Qs ? kn : d)), l = i;
  }
  return l;
}
const yo = 28, $s = 34, dh = 24, fh = 160, Fi = 300, vh = (t) => Math.min(fh, t * 0.3), hh = 4, fl = 64, us = 8;
function xn(t, n, r) {
  let a = t[n].d ?? "";
  for (let s = n + 1; r && s <= n + us && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ma(t, n, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = n; u < r; u++)
    l += ir(t[u]), i += ir(t[u]) * cs(o, t[u]);
  const c = Ft * (r - n - 1) + (yo - Ft) * (a - 1);
  return (s - c + i) / l;
}
function ph(t) {
  return t > Fi ? 2 + 2 * (1 - kn / t) : 0.1 + 3 * (t / kn - 1) ** 2;
}
function vl(t, n, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= t; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < n && l < o - 1) break;
      const c = a[l].cost + ph(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = t; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function gh(t, n, r, a, s, o, l) {
  const i = a ? t.length : t.length - us, c = (h, v, g) => {
    const b = g > Fi;
    s(h, v, Math.round(b ? kn : g), b);
  }, u = vh(r);
  let d = n;
  for (; d < i; ) {
    const h = [];
    let v = d, g = !0;
    for (; v < i && v - d < fl; ) {
      const x = xn(t, v, l), T = v > 0 && xn(t, v - 1, l) === x;
      let E = v + 1;
      for (; E < i && xn(t, E, l) === x; ) E++;
      if (T || ma(t, v, E, 1, r, o) < u) break;
      if (E === i && !a) {
        g = !1;
        break;
      }
      h.push({ from: v, to: E }), v = E;
    }
    if (h.length) {
      if (!g || v === i && !a) return d;
      const x = vl(h.length, u, (T, E) => ma(t, h[T].from, h[E - 1].to, E - T, r, o));
      v - d >= fl && v < i && x.length > 2 && (x.length -= 2);
      for (const T of x) c(h[T.from].from, h[T.to - 1].to, T.height);
      d = h[x[x.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const b = xn(t, d, l);
    let y = d + 1;
    for (; y < i && xn(t, y, l) === b; ) y++;
    let m = 0;
    for (let x = d; x < y; x++) m += ir(t[x]) * kn;
    for (; m > r * hh; ) {
      let x = d + 1;
      for (; x < y && ma(t, d, x, 1, r, o) > kn; ) x++;
      for (c(d, x, ma(t, d, x, 1, r, o)); d < x; d++) m -= ir(t[d]) * kn;
    }
    if (y === i && !a) return d;
    const w = d;
    for (const x of vl(y - w, u, (T, E) => ma(t, w + T, w + E, 1, r, o)))
      c(w + x.from, w + x.to, x.height);
    d = y;
  }
  return d;
}
const ns = 28, Bi = 14;
function mh(t, n, r, a, s, o, l) {
  const i = a ? t.length : t.length - us;
  let c = n;
  for (; c < i; ) {
    let u = c, d = 0, h = r + Ft, v = 1 / 0;
    for (; u < i; ) {
      const g = ir(t[u]);
      if (d += g, h += g * cs(o, t[u]) - Ft, (u === 0 || xn(t, u, l) !== xn(t, u - 1, l)) && (h -= ns + Ft + (u > c ? Bi : 0)), u++, v = h / d, v <= kn) break;
    }
    if (v > kn && !a) break;
    s(c, u, Math.round(v > Qs ? kn : v), v > Qs), c = u;
  }
  return c;
}
function qi(t, n, r, a, s, o, l = null, i = !1) {
  const c = t[t.length - 1];
  let u = c ? c.top + c.height + Ft : 0;
  return (l ? i ? mh : gh : uh)(n, r, a, s, (v, g, b, y = !1) => {
    const m = [];
    for (let x = v; l && x < g; x++) {
      const T = xn(n, x, l), E = x > 0 ? xn(n, x - 1, l) : void 0;
      T !== E && m.push({ at: x, day: T, month: E === void 0 || T?.slice(0, 7) !== E?.slice(0, 7) });
    }
    const w = m.length && !i ? $s + (v > 0 ? dh : 0) : 0;
    t.push({ top: u + w, height: b, from: v, to: g, lead: w, loose: y, days: m, beside: i }), u += w + b + Ft;
  }, o, l);
}
function ia(t, n, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += ns + Ft + (l > t.from ? Bi : 0) : l > t.from && (o += yo - Ft));
    const i = cs(a, n[l]), c = Math.round(ir(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ft;
  }
  return s;
}
function _h(t, n, r, a) {
  if (!t.days.length) return [];
  const s = ia(t, n, r, a);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - Ft - ns;
    return { ...o, beside: !0, leads: l === 0, x: i, w: ns, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - yo / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: t.top - $s, height: $s };
  });
}
function bh(t, n) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= n ? r : Array.from({ length: n }, (a, s) => r[Math.floor((s + 0.5) * r.length / n)]);
}
function eo(t, n) {
  return ts[t] ? bh(n, ts[t].steps.length) : [];
}
function Hi(t, n, r, a) {
  const { steps: s, lean: o } = ts[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + ch * (u + 1) / n) };
  });
}
function Ss(t, n, r, a, s) {
  const o = Wn(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ia(c, n, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Wn(t, n, r) {
  if (!t.length) return null;
  let a = 0, s = t.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    t[l].top + t[l].height < n ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = t.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    t[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const wh = 25;
function hl(t, n, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = ir(o) * r;
    s + Ft + l > n && (a.push([]), s = -Ft), a.at(-1).push(l), s += Ft + l;
  }
  return a;
}
function pl(t, n, r) {
  if (!t.length || n <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, n / Math.max(...t.map(ir)));
  const o = (d) => {
    const h = hl(t, n, d).length;
    return h * d + Ft * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < wh && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = hl(t, n, a), i = (d) => d.reduce((h, v) => h + v, 0) + Ft * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Ft * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((g) => {
      const b = {
        x: Math.round(v),
        y: Math.round(u + h * (a + Ft)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + Ft, b;
    });
  });
}
function gl(t, n) {
  if (!t || !n.w || !n.h) return null;
  const r = t.x + t.w / 2 - (n.x + n.w / 2), a = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function yh(t, n) {
  if (!n || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === n.id);
  return r >= 0 ? r : Math.min(n.at, t.length - 1);
}
const Es = (t) => {
  var n = xh();
  k(t, n);
};
var xh = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), kh = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Sh = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Eh = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Mh = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Th = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Ah = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Rh = /* @__PURE__ */ A("<div><!> <!></div>"), Ph = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ch = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Lh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Oh = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ih = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Dh(t, n) {
  St(n, !0);
  const r = (ne, ze = hn) => {
    var He = kh(), pt = Qe(He), Bt = p(pt, 2);
    let on;
    z(
      (Mn) => {
        pe(pt, "src", `/t/${ze().s ?? ""}.webp`), pe(Bt, "src", `/d/${ze().s ?? ""}.webp`), pe(Bt, "decoding", e(ee) >= 0 ? "sync" : "async"), on = Ie(Bt, 1, "svelte-5g1i2z", null, on, Mn);
      },
      [() => ({ loaded: e(W).has(ze().id) })]
    ), bt("load", Bt, () => _(W, new Set(e(W)).add(ze().id), !0)), k(ne, He);
  };
  let a = se(n, "frames", 19, () => []), s = se(n, "cover", 3, null), o = se(n, "origin", 3, null), l = se(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(n, "caption", 3, async () => null), c = se(n, "onsameday", 3, null), u = se(n, "name", 3, null), d = se(n, "onfix", 3, () => {
  }), h = se(n, "fixing", 3, !1), v = se(n, "still", 3, !1), g = se(n, "back", 3, !1), b = se(n, "forward", 3, !1), y = se(n, "onstep", 3, () => {
  }), m = se(n, "onreveal", 3, () => {
  }), w = se(n, "onclose", 3, () => {
  }), x = /* @__PURE__ */ G(Mt(document.documentElement.clientWidth)), T = /* @__PURE__ */ G(Mt(document.documentElement.clientHeight));
  const E = 84, R = 44, N = /* @__PURE__ */ I(() => e(x) < 640), q = /* @__PURE__ */ I(() => e(N) ? 64 : 28), D = /* @__PURE__ */ I(() => e(N) ? 12 : 72), H = /* @__PURE__ */ I(() => a().length > 1), j = /* @__PURE__ */ I(() => e(H) ? `${a().length} photos in this stack` : "One photo"), Q = /* @__PURE__ */ I(() => a().findIndex((ne) => ne.id === s()));
  let O = /* @__PURE__ */ G(null), W = /* @__PURE__ */ G(Mt(/* @__PURE__ */ new Set()));
  const de = /* @__PURE__ */ I(() => Math.max(0, e(x) - e(D) * 2)), ve = /* @__PURE__ */ I(() => Math.max(0, e(T) - e(q) - E)), ge = /* @__PURE__ */ I(() => pl(a(), e(de), e(ve)));
  let re = /* @__PURE__ */ G(null);
  const ee = /* @__PURE__ */ I(() => yh(a(), e(re))), we = /* @__PURE__ */ I(() => e(ge).map((ne, ze) => ze === e(ee) ? pl([a()[ze]], e(de), e(ve))[0] : ne)), Se = /* @__PURE__ */ I(() => e(ee) >= 0 ? `${e(ee) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ I(() => a()[e(ee) >= 0 ? e(ee) : Math.max(0, e(Q))]);
  function me(ne, ze, He) {
    const pt = ne.id === s() || He === e(ee) ? o() : l().get(ne.id);
    return pt ? gl(
      {
        x: pt.left - e(D),
        y: pt.top - e(Ee) - e(q),
        w: pt.width,
        h: pt.height
      },
      ze
    ) : null;
  }
  let $ = window.scrollY, Ee = /* @__PURE__ */ G(0);
  Tt(() => {
    o(), $ = window.scrollY;
  });
  let oe = /* @__PURE__ */ G(null);
  const Re = /* @__PURE__ */ I(() => e(ce)?.id);
  Tt(() => {
    const ne = e(Re);
    let ze = !0;
    const He = setTimeout(
      async () => {
        const pt = await i()(ne);
        ze && _(oe, pt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(He);
    };
  });
  const Ne = 220, De = 110, ye = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let le = /* @__PURE__ */ G(null), he = null, Y = 0;
  const xe = (ne) => e(O)?.querySelectorAll(".frame")[ne];
  function Te() {
    he?.cancel(), he = null, _(le, null);
  }
  async function Ke(ne, ze) {
    const He = e(O).querySelector(".frames").getBoundingClientRect(), pt = xe(ne).getBoundingClientRect();
    if (Te(), _(re, ze, !0), ye() || (_(le, a()[ne].id, !0), await Ar(), !e(
      O
      // closed meanwhile
    ))) return;
    const Bt = {
      x: pt.left - He.left,
      y: pt.top - He.top,
      w: pt.width,
      h: pt.height
    }, on = xe(ne)?.animate({ transform: [gl(Bt, e(we)[ne]) ?? "none", "none"] }, {
      duration: Ne,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!on) return Te();
    he = on, on.onfinish = () => he === on && Te();
  }
  let Fe = !1;
  function Pe(ne, ze) {
    e(ke) || (Fe = ze, Ke(ne, { id: a()[ne].id, at: ne }), e(O).focus({ preventScroll: !0 }));
  }
  async function Oe() {
    const ne = e(ee);
    await Ke(ne, null), Fe && e(O) && xe(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Je(ne) {
    const ze = e(ee) + ne;
    ze < 0 || ze >= a().length || (Te(), _(re, { id: a()[ze].id, at: ze }, !0));
  }
  Tt(() => {
    e(ee), a().length < 2 && _(re, null), Ar().then(() => {
      document.activeElement === document.body && e(O)?.focus({ preventScroll: !0 });
    });
  });
  const $e = 1600;
  let at = /* @__PURE__ */ G(!1), Ve = 0;
  function vt() {
    _(at, !1), clearTimeout(Ve), Ve = setTimeout(() => _(at, !0), $e);
  }
  const yt = 220;
  let ke = /* @__PURE__ */ G(!1), Ye = 0;
  function qe() {
    e(ke) || (Te(), _(Ee, window.scrollY - $), _(ke, !0), Ye = setTimeout(w(), yt));
  }
  function rt(ne, ze = !1) {
    if (e(ke)) return;
    if (e(ee) < 0) {
      y()(ne, ze);
      return;
    }
    const He = performance.now();
    ze && He - Y < De || (Y = He, Je(ne));
  }
  function tt(ne) {
    const ze = [...e(O).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), He = ze.indexOf(document.activeElement), pt = He >= 0 || document.activeElement === e(O);
    (ne.shiftKey ? He > 0 : pt && He < ze.length - 1) || (ne.preventDefault(), ze.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function it(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        tt(ne);
        return;
      }
      if (ne.key === "Escape") {
        e(ee) >= 0 && !e(ke) ? Oe() : qe();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === e(O)) {
        if (ne.preventDefault(), ne.repeat || !e(H)) return;
        e(ee) >= 0 ? Oe() : Pe(Math.max(0, e(Q)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), rt(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function Ze(ne) {
    ne.button !== 0 || !e(O).contains(ne.target) || ne.target.closest(".frame, .lane, .actions") || qe();
  }
  En(() => (e(O)?.focus(), vt(), () => {
    he?.cancel(), clearTimeout(Ve), clearTimeout(Ye);
  }));
  var L = Ih();
  bt("keydown", an, it), bt("pointerdown", an, Ze), bt("pointermove", an, vt);
  let F;
  kt(L, "", {}, { "--leave": "220ms" });
  var ie = f(L);
  let P, te;
  ct(ie, 31, a, (ne) => ne.id, (ne, ze, He) => {
    var pt = Rh();
    let Bt, on;
    var Mn = f(pt);
    {
      var Cn = (X) => {
        var fe = Sh(), _e = f(fe);
        r(_e, () => e(ze)), z(() => pe(fe, "aria-label", e(He) === e(ee) ? "Back to the whole stack" : `Enlarge photo ${e(He) + 1} of ${a().length}${e(He) === e(Q) ? ", the cover" : ""}`)), J("click", fe, (Ue) => e(He) === e(ee) ? Oe() : Pe(e(He), Ue.detail === 0)), k(X, fe);
      }, M = (X) => {
        var fe = Eh(), _e = f(fe);
        r(_e, () => e(ze)), k(X, fe);
      };
      V(Mn, (X) => {
        e(H) ? X(Cn) : X(M, -1);
      });
    }
    var B = p(Mn, 2);
    {
      var K = (X) => {
        var fe = Ah();
        let _e;
        var Ue = f(fe);
        {
          var xt = (Gt) => {
            var un = Mh(), wr = f(un);
            Es(wr), k(Gt, un);
          }, qt = (Gt) => {
            var un = Th(), wr = f(un);
            Es(wr), J("click", un, () => d()("cover", e(ze))), k(Gt, un);
          };
          V(Ue, (Gt) => {
            e(He) === e(Q) ? Gt(xt) : Gt(qt, -1);
          });
        }
        var Ht = p(Ue, 2);
        z(() => _e = Ie(fe, 1, "tools svelte-5g1i2z", null, _e, {
          small: e(we)[e(He)].w < 264,
          tiny: e(we)[e(He)].w < 130
        })), J("click", Ht, () => d()("remove", e(ze))), k(X, fe);
      };
      V(B, (X) => {
        e(H) && u() && X(K);
      });
    }
    z(
      (X, fe) => {
        Bt = Ie(pt, 1, "frame svelte-5g1i2z", null, Bt, X), on = kt(pt, "", on, fe);
      },
      [
        () => ({
          cover: e(He) === e(Q),
          large: e(He) === e(ee),
          top: e(ze).id === e(le),
          flies: e(He) === e(Q) || l().has(e(ze).id) || e(ke) && e(He) === e(ee)
        }),
        () => ({
          left: `${e(we)[e(He)].x ?? ""}px`,
          top: `${e(we)[e(He)].y ?? ""}px`,
          width: `${e(we)[e(He)].w ?? ""}px`,
          height: `${e(we)[e(He)].h ?? ""}px`,
          "--flight": me(e(ze), e(we)[e(He)], e(He))
        })
      ]
    ), Wu(pt, () => nh, () => ({ duration: e(ee) >= 0 || ye() ? 0 : 220 })), k(ne, pt);
  });
  var ue = p(ie, 2);
  let ae;
  var Ce = f(ue);
  {
    var U = (ne) => {
      var ze = Ph(), He = f(ze);
      z(() => C(He, e(Se))), k(ne, ze);
    };
    V(Ce, (ne) => {
      e(H) && ne(U);
    });
  }
  var be = p(Ce, 2), Xe = f(be), Be = p(be, 2);
  {
    var Le = (ne) => {
      var ze = Ch(), He = Qe(ze);
      let pt;
      var Bt = f(He);
      Es(Bt);
      var on = p(Bt, 1, !0), Mn = p(He, 2), Cn = f(Mn);
      z(() => {
        pt = Ie(He, 1, "crown svelte-5g1i2z", null, pt, { on: e(ee) === e(Q) }), pe(He, "aria-disabled", e(ee) === e(Q)), C(on, e(ee) === e(Q) ? "Cover" : "Make cover"), C(Cn, e(N) ? "Take out" : "Take out of stack");
      }), J("click", He, () => e(ee) !== e(Q) && d()("cover", e(ce))), J("click", Mn, () => d()("remove", e(ce))), k(ne, ze);
    }, je = (ne) => {
      var ze = Lh(), He = p(f(ze)), pt = f(He);
      z(
        (Bt) => {
          ze.disabled = !e(oe)?.day, C(pt, Bt);
        },
        [() => e(oe)?.day ? dt(e(oe).count) : ""]
      ), J("click", ze, () => c()(s())), k(ne, ze);
    };
    V(Be, (ne) => {
      e(ee) >= 0 && u() ? ne(Le) : c() && ne(je, 1);
    });
  }
  var We = p(Be, 2);
  {
    var nt = (ne) => {
      var ze = Nh();
      z(() => pe(ze, "title", e(H) && e(ee) < 0 ? "Show the cover in its folder" : null)), J("click", ze, () => m()(e(ce))), k(ne, ze);
    };
    V(We, (ne) => {
      e(N) && e(ee) >= 0 || ne(nt);
    });
  }
  var st = p(We, 2);
  {
    var lt = (ne) => {
      var ze = Oh(), He = f(ze);
      z(() => C(He, e(H) ? "Reset stack" : "Put back in stack")), J("click", ze, () => d()("reset")), k(ne, ze);
    }, Me = /* @__PURE__ */ I(() => e(ee) < 0 && u() && (e(H) || ih(u())));
    V(st, (ne) => {
      e(Me) && ne(lt);
    });
  }
  Yt(ue, (ne) => Kt?.(ne));
  var Ge = p(ue, 2);
  let ot, wt;
  var _t = f(Ge);
  Yt(_t, (ne) => Kt?.(ne));
  var Wt = p(Ge, 2);
  let Ut, sn;
  var Lt = f(Wt);
  Yt(Lt, (ne) => Kt?.(ne));
  var Ot = p(Wt, 2);
  let At;
  var Rt = f(Ot);
  Yt(Rt, (ne) => Kt?.(ne)), gn(L, (ne) => _(O, ne), () => e(O)), z(
    (ne) => {
      F = Ie(L, 1, "glass pane svelte-5g1i2z", null, F, {
        resting: e(at),
        leaving: e(ke),
        still: v(),
        fixing: h()
      }), pe(L, "aria-label", e(j)), P = Ie(ie, 1, "frames svelte-5g1i2z", null, P, { one: e(ee) >= 0, moving: e(le) !== null }), te = kt(ie, "", te, { inset: `${e(q) ?? ""}px ${e(D) ?? ""}px 84px` }), ae = Ie(ue, 1, "glass actions svelte-5g1i2z", null, ae, { narrow: e(N) }), C(Xe, ne), ot = Ie(Ge, 1, "lane svelte-5g1i2z", null, ot, { narrow: e(N) }), wt = kt(Ge, "", wt, {
        width: "44px",
        left: `${(e(N) ? e(D) : (e(D) - R) / 2) ?? ""}px`
      }), pe(_t, "title", `${e(ee) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), pe(_t, "aria-label", e(ee) >= 0 ? "Previous in this stack" : "Previous"), _t.disabled = e(ee) >= 0 ? e(ee) === 0 : !g(), Ut = Ie(Wt, 1, "lane svelte-5g1i2z", null, Ut, { narrow: e(N) }), sn = kt(Wt, "", sn, {
        width: "44px",
        right: `${(e(N) ? e(D) : (e(D) - R) / 2) ?? ""}px`
      }), pe(Lt, "title", `${e(ee) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), pe(Lt, "aria-label", e(ee) >= 0 ? "Next in this stack" : "Next"), Lt.disabled = e(ee) >= 0 ? e(ee) === a().length - 1 : !b(), At = kt(Ot, "", At, {
        width: "44px",
        right: `${(e(N) ? e(D) : (e(D) - R) / 2) ?? ""}px`
      }), pe(Rt, "title", e(ee) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(oe)?.day ? Er(e(oe).day, e(N) ? "short" : "long") : ""
    ]
  ), J("click", _t, () => rt(-1)), J("click", Lt, () => rt(1)), J("click", Rt, qe), Rr(L, "clientWidth", (ne) => _(x, ne)), Rr(L, "clientHeight", (ne) => _(T, ne)), k(t, L), Et();
}
Ct(["click"]);
var jh = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), zh = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Fh = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Bh = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function qh(t, n) {
  St(n, !0);
  let r = /* @__PURE__ */ G(null), a = /* @__PURE__ */ G(!1), s = /* @__PURE__ */ G(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await It.probe(), !0);
    } catch (v) {
      _(s, String(v), !0);
    } finally {
      _(a, !1);
    }
  }
  var l = Bh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = jh(), b = f(g);
      z(() => C(b, e(s))), k(v, g);
    }, h = (v) => {
      var g = Jn(), b = Qe(g);
      {
        var y = (w) => {
          var x = zh(), T = f(x);
          z(
            (E) => C(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${E ?? ""}.`),
            [() => e(r).formats.join(" ")]
          ), k(w, x);
        }, m = (w) => {
          var x = Fh(), T = f(x), E = f(T), R = p(T, 2), N = f(R);
          z(
            (q) => {
              C(E, q), C(N, e(r).command);
            },
            [() => dt(e(r).worklist)]
          ), k(w, x);
        };
        V(b, (w) => {
          e(r).worklist === 0 ? w(y) : w(m, -1);
        });
      }
      k(v, g);
    };
    V(u, (v) => {
      e(s) ? v(d) : e(r) && v(h, 1);
    });
  }
  z(() => {
    i.disabled = e(a), C(c, e(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), k(t, l), Et();
}
Ct(["click"]);
var Hh = /* @__PURE__ */ A("<button> </button>"), Yh = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Kh = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), Wh = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Uh = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Gh = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), Xh = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Vh = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Jh = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Zh = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Qh(t, n) {
  St(n, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ G(null), s = /* @__PURE__ */ G(!1), o = /* @__PURE__ */ G(null), l = /* @__PURE__ */ G(null), i = /* @__PURE__ */ G(null);
  const c = /* @__PURE__ */ I(() => e(a)?.state === "running"), u = /* @__PURE__ */ I(() => e(a)?.snapshot ? e(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => e(a)?.steps.find(($) => $.state === "failed"));
  Tt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function h() {
    try {
      const $ = await It.rebuildStatus();
      _(a, $, !0), _(o, null), $.state === "done" && $.started_at !== e(i) && (_(i, $.started_at, !0), n.oncomplete?.());
    } catch ($) {
      _(o, String($), !0);
    }
  }
  En(() => {
    h();
  }), Tt(() => {
    if (!e(c)) return;
    const $ = setInterval(h, 700);
    return () => clearInterval($);
  });
  async function v() {
    _(s, !0), _(o, null);
    try {
      _(a, await It.rebuild(), !0);
    } catch ($) {
      _(o, String($), !0);
    }
  }
  var g = Zh(), b = Qe(g), y = f(b), m = f(y), w = p(y, 2);
  {
    var x = ($) => {
      var Ee = Hh();
      let oe;
      var Re = f(Ee);
      z(() => {
        oe = Ie(Ee, 1, "link svelte-1xjbga", null, oe, { bad: e(a).state === "failed" }), C(Re, e(c) ? "Show progress" : e(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", Ee, () => _(s, !0)), k($, Ee);
    };
    V(w, ($) => {
      e(a) && e(a).state !== "idle" && $(x);
    });
  }
  var T = p(b, 2), E = f(T), R = f(E), N = f(R), q = p(R, 2);
  {
    var D = ($) => {
      var Ee = Yh(), oe = f(Ee);
      z(() => C(oe, e(o))), k($, Ee);
    };
    V(q, ($) => {
      e(o) && $(D);
    });
  }
  var H = p(q, 2), j = f(H);
  {
    var Q = ($) => {
      var Ee = $t();
      z(() => C(Ee, `${e(d) ? `Stopped at “${r[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k($, Ee);
    }, O = ($) => {
      var Ee = $t("The grid now matches your rules.");
      k($, Ee);
    }, W = ($) => {
      var Ee = $t("This can take a few minutes. You can close this and it carries on.");
      k($, Ee);
    };
    V(j, ($) => {
      e(a)?.state === "failed" ? $(Q) : e(a)?.state === "done" ? $(O, 1) : e(c) && $(W, 2);
    });
  }
  var de = p(H, 2);
  {
    var ve = ($) => {
      var Ee = Kh(), oe = f(Ee);
      z(() => C(oe, e(a).error)), k($, Ee);
    };
    V(de, ($) => {
      e(a)?.state === "failed" && $(ve);
    });
  }
  var ge = p(de, 2);
  ct(ge, 21, () => e(a)?.steps ?? [], jn, ($, Ee) => {
    var oe = Vh(), Re = f(oe), Ne = f(Re), De = f(Ne);
    {
      var ye = ($e) => {
        var at = Wh();
        k($e, at);
      }, le = ($e) => {
        var at = Uh();
        k($e, at);
      }, he = ($e) => {
        var at = Gh();
        z(() => pe(at, "r", e(Ee).state === "running" ? 4 : 2)), k($e, at);
      };
      V(De, ($e) => {
        e(Ee).state === "done" ? $e(ye) : e(Ee).state === "failed" ? $e(le, 1) : $e(he, -1);
      });
    }
    var Y = p(Re, 2), xe = f(Y), Te = p(xe), Ke = f(Te), Fe = p(Y, 2), Pe = f(Fe), Oe = p(Fe, 2);
    {
      var Je = ($e) => {
        var at = Xh(), Ve = p(f(at), 2), vt = f(Ve);
        z(
          (yt) => {
            at.open = e(Ee).state === "failed", C(vt, yt);
          },
          [() => e(Ee).log.join(`
`)]
        ), k($e, at);
      };
      V(Oe, ($e) => {
        e(Ee).log.length && $e(Je);
      });
    }
    z(() => {
      Ie(oe, 1, fo(e(Ee).state), "svelte-1xjbga"), C(xe, r[e(Ee).name] ?? e(Ee).name), C(Ke, `, ${e(Ee).state ?? ""}`), C(Pe, e(Ee).seconds === null ? "" : e(Ee).seconds + " s");
    }), k($, oe);
  });
  var re = p(ge, 2);
  {
    var ee = ($) => {
      var Ee = Jh(), oe = p(f(Ee), 6), Re = f(oe);
      z(() => C(Re, `python -m photolib.restore_state ${e(u) ?? ""}`)), k($, Ee);
    };
    V(re, ($) => {
      e(u) && $(ee);
    });
  }
  var we = p(re, 2), Se = f(we), ce = f(Se), me = p(Se, 2);
  Yl(me), gn(T, ($) => _(l, $), () => e(l)), z(() => {
    y.disabled = e(c), C(m, e(c) ? "Applying…" : "Apply to grid"), C(N, e(a)?.state === "done" ? "Applied" : e(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(ce, `${e(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", y, v), bt("close", T, () => _(s, !1)), J("click", T, ($) => $.target === e(l) && _(s, !1)), J("click", me, () => _(s, !1)), k(t, g), Et();
}
Ct(["click"]);
var $h = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ml = /* @__PURE__ */ A("<option> </option>"), ep = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), tp = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function np(t, n) {
  St(n, !0);
  let r = se(n, "candidate", 3, null), a = se(n, "saving", 3, !1), s = se(n, "counts", 3, null), o = se(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ I(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const E = s().candidate_excluded_paths - s().excluded_paths, R = Rn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!E) return "Changes nothing with your current rules.";
    const N = `${dt(Math.abs(E))} ${Math.abs(E) === 1 ? "file" : "files"} (${R})`;
    return E > 0 ? `Excludes ${N} more.` : `Brings back ${N}.`;
  });
  function y(E, R) {
    const N = { ...r(), [E]: R };
    if (E === "column") {
      const q = i[R] ?? ["="];
      q.includes(N.op) || (N.op = q[0]), N.value = d.has(R) ? 0 : "";
    }
    E === "op" && R === "is null" && (N.value = null), E === "value" && d.has(N.column) && (N.value = Number(R) || 0), n.onedit(N);
  }
  var m = Jn(), w = Qe(m);
  {
    var x = (E) => {
      var R = $h(), N = f(R), q = f(N), D = p(N, 2);
      z((H) => C(q, `Showing ${H ?? ""}.`), [() => es(r()).toLowerCase()]), J("click", D, function(...H) {
        n.onclear?.apply(this, H);
      }), k(E, R);
    }, T = (E) => {
      var R = tp(), N = f(R), q = f(N), D = f(q);
      D.value = D.__value = "exclude";
      var H = p(D);
      H.value = H.__value = "include";
      var j;
      ja(q);
      var Q = p(q, 2);
      ct(Q, 21, () => l, jn, (le, he) => {
        var Y = ml(), xe = f(Y), Te = {};
        z(() => {
          C(xe, c[e(he)]), Te !== (Te = e(he)) && (Y.value = (Y.__value = e(he)) ?? "");
        }), k(le, Y);
      });
      var O;
      ja(Q);
      var W = p(Q, 2);
      ct(W, 21, () => e(h), jn, (le, he) => {
        var Y = ml(), xe = f(Y), Te = {};
        z(() => {
          C(xe, u[e(he)]), Te !== (Te = e(he)) && (Y.value = (Y.__value = e(he)) ?? "");
        }), k(le, Y);
      });
      var de;
      ja(W);
      var ve = p(W, 2);
      {
        var ge = (le) => {
          var he = ep();
          z(() => Xr(he, r().value ?? "")), J("input", he, (Y) => y("value", Y.currentTarget.value)), k(le, he);
        };
        V(ve, (le) => {
          e(v) && le(ge);
        });
      }
      var re = p(ve, 2), ee = f(re);
      ee.value = ee.__value = "end";
      var we = p(ee);
      we.value = we.__value = "0";
      var Se;
      ja(re);
      var ce = p(N, 2), me = f(ce), $ = f(me), Ee = f($), oe = p($, 2), Re = f(oe), Ne = p(me, 2), De = f(Ne), ye = p(Ne, 2);
      z(
        (le, he, Y) => {
          j !== (j = r().decision ?? "exclude") && (q.value = (q.__value = r().decision ?? "exclude") ?? "", ya(q, r().decision ?? "exclude")), O !== (O = r().column) && (Q.value = (Q.__value = r().column) ?? "", ya(Q, r().column)), de !== (de = r().op) && (W.value = (W.__value = r().op) ?? "", ya(W, r().op)), Se !== (Se = le) && (re.value = (re.__value = le) ?? "", ya(re, le)), C(Ee, e(b)), pe(oe, "title", he), C(Re, Y), Ne.disabled = a(), C(De, a() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => av(r()),
          () => es(r())
        ]
      ), J("change", q, (le) => y("decision", le.currentTarget.value)), J("change", Q, (le) => y("column", le.currentTarget.value)), J("change", W, (le) => y("op", le.currentTarget.value)), J("change", re, (le) => y("at", le.currentTarget.value)), J("click", Ne, function(...le) {
        n.onconfirm?.apply(this, le);
      }), J("click", ye, function(...le) {
        n.onclear?.apply(this, le);
      }), k(E, R);
    };
    V(w, (E) => {
      r() && n.screen.rule === !1 ? E(x) : r() && E(T, 1);
    });
  }
  k(t, m), Et();
}
Ct(["click", "change", "input"]);
var rp = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), ap = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), sp = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), op = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function lp(t, n) {
  St(n, !0);
  let r = se(n, "rules", 19, () => []), a = se(n, "unmatched", 3, null), s = se(n, "busy", 3, !1);
  var o = op(), l = f(o), i = p(f(l));
  {
    var c = (y) => {
      var m = rp(), w = f(m);
      z(() => C(w, r().length)), k(y, m);
    };
    V(i, (y) => {
      r().length && y(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  ct(v, 19, r, (y) => y.id, (y, m, w) => {
    var x = ap(), T = f(x), E = f(T), R = p(T, 2), N = f(R), q = p(R, 2);
    let D;
    var H = f(q), j = p(q, 2), Q = f(j), O = p(j, 2), W = f(O), de = p(W, 2), ve = p(de, 2);
    z(
      (ge, re, ee) => {
        C(E, e(w) + 1), pe(R, "title", e(m).predicate), C(N, ge), D = Ie(q, 1, "dec svelte-aof9c2", null, D, { exclude: e(m).decision === "exclude" }), C(H, e(m).decision === "exclude" ? "Exclude" : "Keep"), C(Q, `${re ?? ""} files · ${ee ?? ""}`), W.disabled = s() || e(w) === 0, pe(W, "aria-label", `Move rule ${e(w) + 1} up`), de.disabled = s() || e(w) === r().length - 1, pe(de, "aria-label", `Move rule ${e(w) + 1} down`), ve.disabled = s(), pe(ve, "aria-label", `Delete rule ${e(w) + 1}`);
      },
      [
        () => es(e(m).term),
        () => dt(e(m).paths),
        () => Rn(e(m).bytes)
      ]
    ), J("click", W, () => n.onmove(e(m), e(w) - 1)), J("click", de, () => n.onmove(e(m), e(w) + 1)), J("click", ve, () => n.ondelete(e(m))), k(y, x);
  });
  var g = p(v, 2);
  {
    var b = (y) => {
      var m = sp(), w = p(f(m), 6), x = f(w);
      z((T, E) => C(x, `${T ?? ""} files · ${E ?? ""}`), [
        () => dt(a().paths),
        () => Rn(a().bytes)
      ]), k(y, m);
    };
    V(g, (y) => {
      a() && y(b);
    });
  }
  z(() => C(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(t, o), Et();
}
Ct(["click"]);
function rs(t) {
  return t.k ?? t.s;
}
function Ur(t) {
  const n = t.m ?? [t];
  return {
    key: rs(t),
    ids: n.map((r) => r.id),
    shas: n.map((r) => r.s)
  };
}
function ip(t, n) {
  const r = new Map(n.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || cp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function cp(t, n) {
  return t.length === n.length && t.every((r, a) => r === n[a]);
}
function _l(t, n) {
  const r = t.filter((a) => a.key !== n.key);
  return r.length === t.length ? [...t, n] : r;
}
function Ms(t, n, r) {
  if (!r) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !a.has(s.key))];
}
function up(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, r) => n + r.ids.length, 0)
  };
}
function dp(t) {
  const n = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Yi(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Yi(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function fp(t, n) {
  const r = n.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return dp(t) + `
` + r;
}
function vp() {
  let t = [], n = [], r = 0, a = 0, s = "plain", o = null, l = !1;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, c, u, d, h = null, v = !1) {
      (!(c === a && u === s && h === o && v === l) || i[0] !== t[0] || i.length < r) && (n = [], r = 0, a = c, s = u, o = h, l = v), t = i, !(a <= 0) && (r = qi(n, t, r, a, d, s, o, l));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const c = Wn(n, i, i);
      return c ? xn(t, n[c[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (i) => (i.days ?? []).filter((c) => c.month).map((c) => ({ day: c.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => n[Ki(n, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const c = Wn(n, i, i);
      if (!c) return -1;
      const u = n[c[0]];
      return (u.top < i ? n[c[0] + 1] ?? u : u).from;
    },
    step: (i, c, u, d) => hp({ rows: n, items: t, width: a, look: s }, i, c, u, d)
  };
}
function Ki(t, n) {
  let r = 0, a = t.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    t[s].to <= n ? r = s + 1 : a = s;
  }
  return r;
}
function hp({ rows: t, items: n, width: r, look: a }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ki(t, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, m(t[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, m(t[d].top + l));
  else return null;
  const v = ia(t[d], n, r, a)[s - t[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= t.length) return { at: s, goal: g };
  const b = (w) => Math.max(w.x - g, g - w.x - w.w, 0);
  return { at: ia(t[h], n, r, a).reduce(
    (w, x) => b(x) < b(w) ? x : w
  ).index, goal: g };
  function m(w) {
    return Wn(t, w, w)[0];
  }
}
function pp(t, n) {
  const r = t.map(({ day: i, top: c }, u) => ({ day: i, top: c, tall: Math.max(1, (t[u + 1]?.top ?? n) - c) })).filter((i) => i.day), a = r.map((i) => Math.log(i.tall)), s = Math.min(...a), o = Math.max(...a) - s || 1, l = [];
  return r.forEach(({ day: i, top: c }, u) => {
    const d = i.slice(0, 4);
    l.at(-1)?.year !== d && l.push({ year: d, months: Array(12).fill(null) }), l.at(-1).months[Number(i.slice(5, 7)) - 1] = { day: i, top: c, much: (a[u] - s) / o };
  }), l;
}
function gp(t, n) {
  const r = t.months.map((s, o) => ({ one: s, at: o })).filter(({ one: s }) => s), a = n < 0 ? ({ one: s }) => s.top : ({ at: s }) => Math.abs(s - n);
  return r.reduce((s, o) => a(o) < a(s) ? o : s).one;
}
function mp(t, n, r, a = null) {
  const s = [];
  if (t.forEach(({ day: y, top: m }, w) => {
    if (!y) return;
    const x = y.slice(0, 4);
    s.at(-1)?.year !== x && s.push({ year: x, held: [] }), s.at(-1).held.push({ day: y, top: m, end: Math.max(m, Math.min(n, t[w + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1 };
  const o = s.flatMap((y) => y.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const h = d ? s.find((y) => y.year === a) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - v) / 2));
  return { rungs: s.map((y) => {
    const m = { year: y.year, y: g, tall: u + (y === h ? 12 * c : 0), slots: Array(12).fill(null) }, w = y === h ? c : Math.max(0, u - c) / 12;
    for (const x of y.held) {
      const T = Number(x.day.slice(5, 7)) - 1, E = l ? 11 - T : T;
      m.slots[E] = { ...x, y: g + c + E * w, tall: w };
    }
    return g += m.tall, m;
  }), pitch: c, named: d };
}
function Ts({ rungs: t }, n) {
  const a = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var _p = /* @__PURE__ */ A("<b> </b>"), bp = /* @__PURE__ */ A('<em><i class="svelte-13u5rpl"> </i></em>'), wp = /* @__PURE__ */ A("<div><span> </span> <!> <!></div>"), yp = /* @__PURE__ */ A("<i></i>"), xp = /* @__PURE__ */ A('<div><span class="year svelte-13u5rpl"> </span> <!></div>'), kp = /* @__PURE__ */ A('<div class="glass popover menu svelte-13u5rpl" role="presentation"><div class="grid svelte-13u5rpl" role="presentation"></div></div>'), Sp = /* @__PURE__ */ A('<div class="dates svelte-13u5rpl" aria-hidden="true"><div role="presentation"></div> <div role="presentation"><strong class="svelte-13u5rpl"> </strong> <span class="muted svelte-13u5rpl"> </span></div> <!></div>');
function Ep(t, n) {
  St(n, !0);
  let r = se(n, "months", 19, () => []), a = se(n, "hidden", 3, !1);
  const s = 700, o = 260, l = 140, i = 24, c = 58, u = 12;
  let d = /* @__PURE__ */ G(
    null
    // the day it was when the month last changed; null is undated
  ), h = /* @__PURE__ */ G(!1), v = /* @__PURE__ */ G(!1), g = /* @__PURE__ */ G(null), b = /* @__PURE__ */ G(null), y = /* @__PURE__ */ G(
    0
    // the edge, in px
  ), m = /* @__PURE__ */ G(
    null
    // the pointer, down the edge
  ), w = /* @__PURE__ */ G(!1), x = /* @__PURE__ */ G(
    !1
    // the pointer is at the edge
  ), T = /* @__PURE__ */ G(
    null
    // the year that is open
  ), E = /* @__PURE__ */ G(
    !1
    // the edge is up already, so what changes on it moves
  );
  const R = /* @__PURE__ */ I(() => e(v) ? pp(r(), document.documentElement.scrollHeight) : []), N = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), q = /* @__PURE__ */ I(() => mp(r(), e(N), e(y), e(T))), D = /* @__PURE__ */ I(() => e(q).rungs), H = /* @__PURE__ */ I(() => e(m) === null || !e(D).length ? null : Ts(e(q), e(m))), j = /* @__PURE__ */ I(() => (e(h) || e(x)) && !e(v) && e(D).length > 1), Q = /* @__PURE__ */ I(() => {
    const ke = Array.from({ length: 12 }, (Ye, qe) => Zo(`2001-${String(qe + 1).padStart(2, "0")}-01`).name[0]);
    return e(D).length && e(D)[0].year > e(D).at(-1).year ? ke.reverse() : ke;
  });
  let O = 1;
  const W = /* @__PURE__ */ I(() => {
    const ke = e(D).find((qe) => qe.year === e(T)), Ye = e(d) && ke ? ke.slots.findIndex((qe) => qe?.day.startsWith(e(d).slice(0, 7))) : -1;
    return Ye < 0 ? O : O = Ye + 1;
  });
  Tt(() => {
    const ke = e(d)?.slice(0, 4);
    if (e(w) || !ke) return;
    const Ye = setTimeout(() => _(T, ke, !0), l);
    return () => clearTimeout(Ye);
  }), Tt(() => {
    if (!e(j)) return;
    const ke = requestAnimationFrame(() => _(E, !0));
    return () => {
      cancelAnimationFrame(ke), _(E, !1);
    };
  });
  const de = /* @__PURE__ */ I(() => e(g)?.day ?? e(H)?.day ?? e(d)), ve = /* @__PURE__ */ I(() => Zo(e(de))), ge = /* @__PURE__ */ I(() => e(de)?.slice(0, 7) ?? "none");
  let re = null;
  Tt(() => {
    r(), re = null;
  });
  function ee({ day: ke, top: Ye }) {
    window.scrollTo(0, Ye), re = { day: ke, y: window.scrollY }, we();
  }
  function we() {
    re?.y !== window.scrollY && (re = null);
    const ke = re ? re.day : n.dayAt(window.scrollY);
    return ke !== void 0 && ke?.slice(0, 7) !== e(d)?.slice(0, 7) && _(d, ke, !0), !e(j) && e(d) && _(T, e(d).slice(0, 4), !0), ke !== void 0;
  }
  En(() => {
    let ke = 0;
    const Ye = () => {
      clearTimeout(ke), window.scrollY > 0 && we() && _(h, !0);
    }, qe = () => {
      clearTimeout(ke), ke = setTimeout(() => _(h, !1), s);
    };
    return window.addEventListener("scroll", Ye, { passive: !0 }), window.addEventListener("scrollend", qe), () => {
      clearTimeout(ke), clearTimeout(Se), window.removeEventListener("scroll", Ye), window.removeEventListener("scrollend", qe);
    };
  });
  let Se = 0;
  function ce() {
    clearTimeout(Se), !(e(v) || r().length < 2) && (we(), _(v, !0));
  }
  function me() {
    e(w) || (clearTimeout(Se), _(g, null), Se = setTimeout(() => _(v, !1), o));
  }
  const $ = (ke) => Math.max(0, Math.min(e(y), ke.clientY - ke.currentTarget.getBoundingClientRect().top));
  function Ee(ke) {
    ke.button !== 0 || !e(D).length || (ke.preventDefault(), ke.currentTarget.setPointerCapture(ke.pointerId), _(w, !0), _(m, $(ke), !0), ee(Ts(e(q), e(m))));
  }
  function oe(ke) {
    const Ye = e(m);
    _(m, $(ke), !0), e(w) && e(m) !== Ye && ee(Ts(e(q), e(m)));
  }
  function Re(ke) {
    _(w, !1), _(m, null), ke.pointerType !== "mouse" && _(x, !1);
  }
  function Ne() {
    we(), _(x, !0);
  }
  function De() {
    e(w) || (_(x, !1), _(m, null));
  }
  function ye(ke) {
    if (!e(
      v
      // on its way out
    )) return;
    const Ye = e(b).getBoundingClientRect(), qe = Math.max(0, Math.min(e(R).length - 1, Math.floor((ke.clientY - Ye.top) / i))), rt = Math.floor((ke.clientX - Ye.left - c) / u);
    _(g, gp(e(R)[qe], rt), !0);
  }
  function le(ke) {
    ke.button === 0 && (ke.preventDefault(), ke.currentTarget.setPointerCapture(ke.pointerId), _(w, !0), ye(ke), e(g) && ee(e(g)));
  }
  function he(ke) {
    const Ye = e(g);
    ye(ke), e(w) && e(g) && e(g) !== Ye && ee(e(g));
  }
  function Y(ke) {
    _(w, !1), ke.pointerType !== "mouse" && me();
  }
  var xe = Sp(), Te = f(xe);
  let Ke, Fe;
  ct(Te, 21, () => e(D), (ke) => ke.year, (ke, Ye) => {
    const qe = /* @__PURE__ */ I(() => e(d)?.startsWith(e(Ye).year));
    var rt = wp();
    let tt, it;
    var Ze = f(rt);
    let L;
    var F = f(Ze), ie = p(Ze, 2);
    ct(ie, 17, () => e(Ye).slots, jn, (ue, ae, Ce) => {
      var U = _p();
      let be;
      kt(U, "", {}, { "--slot": Ce + 1 });
      var Xe = f(U);
      z(() => {
        be = Ie(U, 1, "svelte-13u5rpl", null, be, {
          none: !e(ae),
          aim: e(ae) && e(ae).day === e(H)?.day
        }), C(Xe, e(ae) ? e(Q)[Ce] : "");
      }), k(ue, U);
    });
    var P = p(ie, 2);
    {
      var te = (ue) => {
        var ae = bp();
        let Ce, U;
        var be = f(ae), Xe = f(be);
        z(
          (Be) => {
            Ce = Ie(ae, 1, "svelte-13u5rpl", null, Ce, { gone: !e(qe) }), U = kt(ae, "", U, { "--slot": e(W) }), C(Xe, Be);
          },
          [() => e(Q).join(`
`)]
        ), k(ue, ae);
      };
      V(P, (ue) => {
        e(q).named && e(Ye).year === e(T) && ue(te);
      });
    }
    z(
      (ue, ae) => {
        tt = Ie(rt, 1, "rung svelte-13u5rpl", null, tt, { open: e(q).named && e(Ye).year === e(T) }), it = kt(rt, "", it, { "--y": `${e(Ye).y ?? ""}px` }), L = Ie(Ze, 1, "svelte-13u5rpl", null, L, ue), C(F, ae);
      },
      [
        () => ({
          here: e(qe),
          aim: e(H)?.day.startsWith(e(Ye).year)
        }),
        () => e(Ye).year.slice(2)
      ]
    ), k(ke, rt);
  });
  var Pe = p(Te, 2);
  let Oe;
  var Je = f(Pe), $e = f(Je), at = p(Je, 2), Ve = f(at);
  Yt(Pe, (ke) => Kt?.(ke));
  var vt = p(Pe, 2);
  {
    var yt = (ke) => {
      var Ye = kp(), qe = f(Ye);
      ct(qe, 21, () => e(R), (rt) => rt.year, (rt, tt) => {
        var it = xp();
        let Ze;
        var L = f(it), F = f(L), ie = p(L, 2);
        ct(ie, 17, () => e(tt).months, jn, (P, te) => {
          var ue = yp();
          let ae, Ce;
          z(
            (U) => {
              ae = Ie(ue, 1, "svelte-13u5rpl", null, ae, U), Ce = kt(ue, "", Ce, { "--much": e(te)?.much ?? 0 });
            },
            [
              () => ({
                none: !e(te),
                here: e(te)?.day.startsWith(e(ge))
              })
            ]
          ), k(P, ue);
        }), z(
          (P) => {
            Ze = Ie(it, 1, "row svelte-13u5rpl", null, Ze, P), C(F, e(tt).year);
          },
          [() => ({ here: e(ge).startsWith(e(tt).year) })]
        ), k(rt, it);
      }), gn(qe, (rt) => _(b, rt), () => e(b)), Yt(Ye, (rt) => Kt?.(rt)), bt("pointerenter", Ye, ce), bt("pointerleave", Ye, me), J("pointerdown", qe, le), J("pointermove", qe, he), J("pointerup", qe, Y), bt("pointercancel", qe, Y), lr(1, Ye, () => oa, () => ({ duration: 180 })), lr(2, Ye, () => oa, () => ({ duration: 110 })), k(ke, Ye);
    };
    V(vt, (ke) => {
      e(v) && ke(yt);
    });
  }
  z(() => {
    pe(xe, "hidden", a()), Ke = Ie(Te, 1, "edge svelte-13u5rpl", null, Ke, {
      shown: e(j),
      lively: e(E),
      using: e(x)
    }), Fe = kt(Te, "", Fe, { "--pitch": `${e(q).pitch ?? ""}px` }), Oe = Ie(Pe, 1, "glass month svelte-13u5rpl", null, Oe, { shown: e(h) || e(v) || e(x) }), C($e, e(ve).name), C(Ve, e(ve).year);
  }), bt("pointerenter", Te, Ne), J("pointerdown", Te, Ee), J("pointermove", Te, oe), J("pointerup", Te, Re), bt("pointercancel", Te, Re), bt("pointerleave", Te, De), Rr(Te, "clientHeight", (ke) => _(y, ke)), bt("pointerenter", Pe, ce), bt("pointerleave", Pe, me), k(t, xe), Et();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const Zr = 256, bl = Zr * Zr / 2, Gr = 256, Mp = 128, Tp = 64, wl = 2, Ap = 2, Rp = 5e3, Pp = 8, Cp = 16, Lp = 4, Np = 5, yl = 1, As = 13, Op = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Ip = 3, Dp = 12, jp = `#version 300 es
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
}`, zp = `#version 300 es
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
function Fp(t, n, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = n / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Bp(t, n, r, a, s) {
  const o = s ? r - n * (1 + yl) : n * yl;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function qp(t) {
  const n = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, jp], [t.FRAGMENT_SHADER, zp]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function Hp(t, n) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? qp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, b = !1, y = !1;
  a.useProgram(o);
  const m = (ye) => a.getUniformLocation(o, ye), w = m("size"), x = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ye of [0, 1, 2, 3])
    a.enableVertexAttribArray(ye), a.vertexAttribDivisor(ye, 1);
  a.enable(a.BLEND);
  const T = [];
  let E = 0, R = !1, N = 0, q = 0;
  function D() {
    for (; !y && !b && !R && E < wl && E + T.length < wl + Ap; ) {
      const ye = n.next(Tp);
      if (!ye.length) break;
      for (const le of ye) d.add(le);
      j(ye);
    }
    y || E || T.length || (h.size && !b && !q && N < Pp && (q = setTimeout(H, Rp * 2 ** Math.min(N++, 4))), n.idle());
  }
  function H() {
    clearTimeout(q), q = 0, R = !1;
    for (const ye of h) d.delete(ye);
    h.clear(), D();
  }
  async function j(ye) {
    E++;
    try {
      const le = await fetch("/g?s=" + ye.join("."));
      if (!le.ok) throw new Error(String(le.status));
      const he = new Uint8Array(await le.arrayBuffer()), Y = ye.filter((xe, Te) => he[Te] === 1);
      Y.length && (T.push({ hashes: Y, data: he.subarray(ye.length) }), N = 0), ye.forEach((xe, Te) => he[Te] === 1 || h.add(xe));
    } catch {
      for (const le of ye) h.add(le);
      R = !0;
    }
    E--, !y && (T.length && W(), D());
  }
  const Q = [];
  let O = 0;
  function W() {
    !O && !y && (O = requestAnimationFrame(de));
  }
  function de() {
    if (O = 0, y) return;
    for (; Q.length && a.getSyncParameter(Q[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Q.shift());
    const ye = performance.now() + 2;
    let le = !1;
    for (; T.length && !b && Q.length < Lp && performance.now() < ye; ) {
      const he = T[0], Y = g % Gr;
      if (Y === 0 && !ve()) break;
      const xe = Math.min(Cp, he.hashes.length, Gr - Y);
      a.bindTexture(i, v[Math.floor(g / Gr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        Y,
        Zr,
        Zr,
        xe,
        l,
        he.data.subarray(0, xe * bl)
      );
      for (const Te of he.hashes.splice(0, xe))
        u.set(Te, g++), ce.has(Te) && (me = !0);
      he.data = he.data.subarray(xe * bl), he.hashes.length || T.shift(), Q.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), le = !0;
    }
    b && (T.length = 0), le && n.arrived(), T.length && W(), D();
  }
  function ve() {
    if (v.length >= Mp)
      return b = !0, !1;
    const ye = a.createTexture();
    return a.bindTexture(i, ye), a.texStorage3D(i, 1, l, Zr, Zr, Gr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ye), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(ye), !0);
  }
  let ge = 0, re = 0, ee = 0, we = 0, Se = !0;
  const ce = /* @__PURE__ */ new Set();
  let me = !1, $ = "", Ee = null;
  function oe(ye) {
    const le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (le === $ && Ee === (ye === "framed") && !Se) return !1;
    $ = le, Ee = ye === "framed";
    const { rim: he, ink: Y, drops: xe, shine: Te, dim: Ke } = Op[$];
    return a.uniform1f(m("px"), we), a.uniform4fv(m("rim"), he), a.uniform3fv(m("shadow"), Y), a.uniform3fv(m("drops"), xe), a.uniform1f(m("shine"), Te), a.uniform1f(m("dim"), Ke), a.uniform1f(m("frame"), Ee ? Ip * we : 0), !0;
  }
  function Re({ rows: ye, items: le, width: he, look: Y, top: xe, upward: Te, vh: Ke, whole: Fe, between: Pe }) {
    if (y || he <= 0) return;
    const Oe = window.devicePixelRatio || 1, Je = Math.min(Ke * Np, Math.ceil(Fe), Math.floor(c / Oe));
    if (r.hidden = Je <= 0, r.hidden) return;
    (Je !== re || he !== ee || Oe !== we) && (re = Je, ee = he, we = Oe, r.width = Math.round(he * Oe), r.height = Math.round(Je * Oe), r.style.width = he + "px", r.style.height = Je + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(w, r.width, r.height), Se = !0), oe(Y) && (Se = !0);
    const $e = Bp(xe, Ke, re, Fe, Te), at = xe - ge < Ke * (Te ? 2 : 0.25) && ge > 0 || ge + re - xe - Ke < Ke * (Te ? 0.25 : 2) && ge + re < Fe;
    if (!Se && (!at || $e === ge)) return;
    Se = !1, ge = $e, r.style.transform = "translateY(" + ge + "px)";
    const Ve = [];
    let vt = 0;
    ce.clear(), me = !1;
    const yt = (tt, it, Ze, L, F, ie, P, te, ue) => {
      let ae = u.get(tt.s);
      ae === void 0 && (ce.add(tt.s), ae = u.get(it.s), tt = it);
      const Ce = ae === void 0 ? 0 : Math.floor(ae / Gr), [U, be] = Fp(tt, ie, P), Xe = Ve[Math.max(0, ue)] ??= /* @__PURE__ */ new Map();
      let Be = Xe.get(Ce);
      Be || Xe.set(Ce, Be = []), Be.push(
        L * Oe,
        (F - ge) * Oe,
        ie * Oe,
        P * Oe,
        U,
        be,
        ae === void 0 ? -1 : ae % Gr,
        (ue < 0 ? 3 : 5) * Oe,
        Ze[0],
        Ze[1],
        Ze[2],
        ue,
        Math.min(te, P) * Oe
      ), vt++;
    }, ke = Pe(ge, ge + re);
    for (let tt = ke ? ke[0] : 0; ke && tt <= ke[1]; tt++) {
      const it = ye[tt];
      for (const Ze of ia(it, le, he, Y)) {
        const L = le[Ze.index], F = it.height - Ze.dy, ie = it.top + Ze.dy, P = u.has(L.s) ? [0, 0, 0] : n.colour(L);
        if (!P) {
          ce.add(L.s);
          continue;
        }
        const te = eo(Y, L);
        yt(L, L, P, Ze.x, ie, Ze.w, F, F, te.length ? 0 : -1), te.length && Hi(Y, te.length, Ze.w, F).forEach(({ rest: ue }, ae) => {
          const Ce = Ze.w * (1 - ue.s) / 2, U = -ue.y - F * (1 - ue.s) / 2;
          yt(te[ae], L, P, Ze.x + Ce, ie - U, Ze.w * ue.s, F * ue.s, U + 6, ae + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !vt) return;
    const Ye = new Float32Array(vt * As);
    let qe = 0;
    Ve.reverse();
    for (const tt of Ve)
      for (const it of tt?.values() ?? [])
        Ye.set(it, qe), qe += it.length;
    a.bufferData(a.ARRAY_BUFFER, Ye, a.STREAM_DRAW);
    let rt = 0;
    for (const tt of Ve)
      if (tt) {
        if (Ve.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(x, Dp * Oe);
          let it = 0;
          for (const Ze of tt.values()) it += Ze.length;
          Ne(rt, it);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(x, 0);
        for (const [it, Ze] of tt)
          a.bindTexture(i, v[it] ?? null), Ne(rt, Ze.length), rt += Ze.length;
      }
  }
  function Ne(ye, le) {
    let he = ye * 4;
    [4, 4, 3, 2].forEach((Y, xe) => {
      a.vertexAttribPointer(xe, Y, a.FLOAT, !1, As * 4, he), he += Y * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, le / As);
  }
  function De() {
    y = !0, clearTimeout(q), cancelAnimationFrame(O), T.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    y || (De(), n.lost());
  }), t.prepend(r), {
    paint: Re,
    /** Whether a photograph's picture is here to draw. */
    has: (ye) => u.has(ye),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ye) => d.has(ye),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, R ? H() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Se = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return me && (Se = !0), me;
    },
    destroy() {
      De(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const xl = 2500, Yp = 6e4, kl = 2, Kp = 200, Sl = 0.5, Wp = 2, Up = 2, Gp = 3e3, Xp = 4, El = 1, Rs = 2, Ml = 4, Vp = 3e7, Tl = 1.2, Ps = 110, Jp = 40, Zp = 2200, Kn = /* @__PURE__ */ new WeakMap();
function Qp(t) {
  return Kn.get(t).photo.getBoundingClientRect();
}
function $p(t) {
  const { cards: n } = Kn.get(t), r = /* @__PURE__ */ new Map();
  for (const a of n)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function eg(t, n, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", g = r.order ?? null, b = r.beside ?? !1, y = 0, m = null, w = null, x = null, T = null, E = !1, R = !1, N = 0, q = 0, D = 0, H = r.onState || (() => {
  }), j = !0, Q = 0, O = !1, W = !1;
  function de(M) {
    if (N <= 0) return;
    const B = s.length;
    if (h = qi(s, a, h, N, M, v, g, b), s.length > B) {
      const K = s[s.length - 1];
      y = K.top + K.height + Ft;
      for (const X of s.slice(B)) o.push(..._h(X, a, N, v));
    }
    ge();
  }
  function ve() {
    if (w === null || E || N <= 0 || h >= w) return 0;
    const M = s.length ? h / s.length : Math.max(1, N / kn), B = s.length ? y / s.length : kn + Ft, K = Math.round((w - h) / M * B);
    return Math.max(0, Math.min(K, Vp - y));
  }
  function ge() {
    t.style.height = y + ve() + "px", n.style.top = Math.max(0, y - 1) + "px";
  }
  function re() {
    return window.scrollY - t.offsetTop;
  }
  function ee(M) {
    for (const fe of [c, i])
      for (let _e = fe.length - 1; _e >= 0; _e--)
        if (fe[_e].classList.contains("stacked") === M) return fe.splice(_e, 1)[0];
    const B = document.createElement("div");
    B.className = M ? "tile stacked" : "tile", B.tabIndex = -1;
    const K = document.createElement("div");
    K.className = "tile-photo";
    const X = document.createElement("img");
    return X.decoding = "async", X.draggable = !1, X.addEventListener("load", () => B.classList.add("loaded")), X.addEventListener("error", () => B.classList.add("missing")), K.appendChild(X), B.appendChild(K), Kn.set(B, { img: X, photo: K, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(B), B;
  }
  function we(M, B, K = !1) {
    const X = Kn.get(B);
    for (const fe of [X.img, ...X.cards.map((_e) => _e.firstChild)])
      fe.complete || fe.removeAttribute("src");
    if (X.asked = !1, B.classList.remove("loaded", "missing", "error", "found"), X.photo.style.backgroundImage = "", l.delete(M), X.kept = K && !B.contains(document.activeElement), X.kept) {
      c.push(B);
      return;
    }
    B.remove(), i.push(B);
  }
  function Se(M) {
    const B = Kn.get(M);
    if (!B.asked) return;
    B.cards.slice(0, B.frames.length).every((X) => X.firstChild.complete) && M.classList.add("dealt");
  }
  function ce(M, B) {
    const K = Kn.get(M);
    for (; K.cards.length < B; ) {
      const X = document.createElement("div");
      X.className = "print", X.hidden = !0;
      const fe = document.createElement("img");
      fe.decoding = "async", fe.draggable = !1, fe.fetchPriority = "low", fe.addEventListener("load", () => {
        X.classList.add("in"), Se(M);
      }), fe.addEventListener("error", () => Se(M)), X.appendChild(fe), M.insertBefore(X, M.firstChild), X.style.setProperty("--deep", String(K.cards.length + 1)), K.cards.push(X);
    }
    K.tally || (K.tally = document.createElement("span"), K.tally.className = "tally-chip", K.tally.textContent = "0", K.photo.appendChild(K.tally));
  }
  function me(M, B, K, X, fe) {
    const _e = Kn.get(M);
    K.length && ce(M, K.length), M.classList.remove("dealt"), _e.frames = K, _e.w = X, _e.h = fe;
    for (const Ue of _e.cards)
      Ue.hidden || (Ue.hidden = !0, Ue.className = "print");
    _e.tally && (_e.tally.firstChild.data = String(B.n));
  }
  function $(M, B) {
    const K = Hi(v, M.frames.length, M.w, M.h);
    M.frames.forEach((X, fe) => {
      const _e = M.cards[fe];
      _e.dataset.id = String(X.id), _e.className = B ? "print" : "print prompt", _e.style.setProperty("--rest", Ee(K[fe].rest)), _e.style.setProperty("--open", Ee(K[fe].open)), _e.hidden = !1, _e.firstChild.src = "/t/" + X.s + ".webp";
    });
  }
  const Ee = ({ y: M, s: B }) => `translateY(${M.toFixed(2)}px) scale(${B.toFixed(4)})`;
  let oe = 0;
  function Re(M = re()) {
    if (clearTimeout(oe), oe = 0, v === "plain" || !j) return;
    const B = window.innerHeight, K = M - B / 2, X = Wn(s, K, K + B * 2);
    if (X)
      for (let fe = s[X[0]].from; fe < s[X[1]].to; fe++) {
        const _e = Kn.get(l.get(fe));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Ue = l.get(fe).classList.contains("backed");
        $(_e, ye === 0 && !_e.kept && !Ue && Ve.has(fe));
      }
  }
  let Ne = 0, De = 0, ye = 0;
  function le(M) {
    ye < Tl ? Re(M) : (clearTimeout(oe), oe = setTimeout(() => {
      ye = 0, Re();
    }, Ps));
  }
  function he(M, B, K, X, fe, _e) {
    let Ue = l.get(M);
    const xt = a[M];
    if (!Ue) {
      const qt = eo(v, xt);
      Ue = ee(qt.length > 0), Ue.dataset.index = String(M);
      const Ht = Kn.get(Ue).img;
      me(Ue, xt, qt, X, fe), Ht.fetchPriority = _e ? "high" : "low", Ue.classList.remove("loaded", "missing"), Ht.src = "/t/" + xt.s + ".webp";
      const Gt = d?.has(xt.s) ?? !1;
      Ue.classList.toggle("backed", Gt), Gt || u.push(M), r.fill && r.fill(Ue, xt), Ue.isConnected || t.appendChild(Ue), l.set(M, Ue);
    }
    Ue.style.width = X + "px", Ue.style.height = fe + "px", Ue.style.transform = "translate(" + B + "px," + K + "px)";
  }
  function Y(M) {
    return M.tint === void 0 && (M.tint = M.th ? r.average(M.th) : null), M.tint;
  }
  function xe(M, B) {
    B.th && (B.url === void 0 && (B.url = r.thumbHash(B.th)), B.url && (Kn.get(M).photo.style.backgroundImage = "url(" + B.url + ")"));
  }
  function Te() {
    D = 0;
    const M = performance.now() + Xp, B = [];
    for (const X of u) {
      const fe = l.get(X);
      fe && !fe.classList.contains("loaded") && B.push(X);
    }
    B.sort((X, fe) => Number(Ve.has(fe)) - Number(Ve.has(X)));
    let K = 0;
    for (; K < B.length && performance.now() < M; ) {
      const X = B[K++];
      xe(l.get(X), a[X]);
    }
    u.length = 0;
    for (const X of B.slice(K)) u.push(X);
    u.length && (D = requestAnimationFrame(Te));
  }
  const Ke = /* @__PURE__ */ new Map(), Fe = [];
  let Pe = "";
  function Oe(M, B) {
    const K = o.length ? Wn(o, M - B, M + B * 2) : null, X = K ? K.join() : "";
    if (X !== Pe) {
      Pe = X;
      for (const [fe, _e] of Ke)
        K && fe >= K[0] && fe <= K[1] || (Ke.delete(fe), _e.remove(), Fe.push(_e));
      for (let fe = K?.[0] ?? 0; K && fe <= K[1]; fe++) {
        if (Ke.has(fe)) continue;
        const _e = o[fe], Ue = Fe.pop() ?? r.makeHead();
        Ue.dataset.head = String(fe), Ue.style.width = _e.w + "px", Ue.style.height = _e.height + "px", Ue.style.transform = "translate(" + _e.x + "px," + _e.top + "px)", r.fillHead(Ue, _e, $e(_e.at)), t.appendChild(Ue), Ke.set(fe, Ue);
      }
    }
  }
  function Je() {
    for (const M of Ke.values())
      M.remove(), Fe.push(M);
    Ke.clear(), o.length = 0, Pe = "";
  }
  function $e(M) {
    const B = xn(a, M, g);
    let K = M + 1;
    for (; K < a.length && xn(a, K, g) === B; ) K++;
    return a.slice(M, K);
  }
  let at = 0;
  const Ve = /* @__PURE__ */ new Set();
  let vt = 0, yt = 0;
  function ke(M, B, K) {
    cancelAnimationFrame(vt), vt = 0;
    const X = K || !d ? 1 / 0 : performance.now() + Up, fe = s[M[0]].from, _e = s[M[1]].to, Ue = [];
    for (const gt of l.keys()) (gt < fe || gt >= _e) && Ue.push(gt);
    const xt = [];
    for (let gt = M[0]; gt <= M[1]; gt++) xt.push(gt);
    const qt = window.innerHeight, Ht = (gt) => gt.top < B + qt && gt.top + gt.height > B, Gt = (gt) => Ht(gt) ? 0 : gt.top < B === O ? 1 : 2;
    xt.sort((gt, Xt) => Gt(s[gt]) - Gt(s[Xt]) || (O ? Xt - gt : gt - Xt)), Ve.clear();
    for (const gt of xt) {
      if (!Ht(s[gt])) break;
      for (let Xt = s[gt].from; Xt < s[gt].to; Xt++) Ve.add(Xt);
    }
    let un = !1, wr = 0;
    const da = !rt(B, qt);
    for (const gt of xt) {
      const Xt = s[gt];
      if (!(l.has(Xt.from) && l.has(Xt.to - 1))) {
        if (!(da && Ht(Xt)) && X < 1 / 0 && (un = wr++ >= Wp || performance.now() > X))
          break;
        for (let La = Xt.from; La < Xt.to && Ue.length; La++) {
          const Na = Ue.pop();
          we(Na, l.get(Na), !0);
        }
        Ye(Xt, Ht(Xt));
      }
    }
    for (const gt of c) gt.remove();
    for (i.push(...c.splice(0)); Ue.length && !(un ||= performance.now() > X); ) {
      const gt = Ue.pop();
      we(gt, l.get(gt));
    }
    un && (vt = requestAnimationFrame(() => qe())), u.length && !D && (D = requestAnimationFrame(Te));
  }
  function Ye(M, B) {
    for (const K of ia(M, a, N, v))
      he(K.index, K.x, M.top + K.dy, K.w, M.height - K.dy, B);
  }
  function qe(M = !1) {
    if (!j) return;
    const B = window.innerHeight, K = window.scrollY, X = K - t.offsetTop, fe = performance.now();
    if (K !== Ne) {
      O = K > 0 && K < Ne;
      const Ht = Math.max(1, fe - De);
      ye += (Math.abs(K - Ne) / Ht - ye) * (1 - Math.exp(-Ht / Jp)), Ne = Q = K, De = fe;
    } else fe - De >= Ps && (ye = 0);
    d?.paint({
      rows: s,
      items: a,
      width: N,
      look: v,
      top: X,
      upward: O,
      vh: B,
      whole: y,
      between: (Ht, Gt) => Wn(s, Ht, Gt)
    }), Oe(X, B);
    const _e = rt(X, B), Ue = _e ? Sl : O ? Rs : El, xt = _e ? Sl : O ? El : Rs, qt = Wn(s, X - B * Ue, X + B * (1 + xt));
    if (qt) {
      if (K !== at && (at = K, Ce = O ? Math.max(0, s[qt[0]].from - Kp) : s[qt[0]].from), clearTimeout(yt), !M && ye >= Tl && _e) {
        clearTimeout(oe), yt = setTimeout(qe, Ps);
        return;
      }
      ke(qt, X, M), le(X);
    }
  }
  function rt(M, B) {
    const K = d && Wn(s, M, M + B);
    if (!K) return !1;
    const X = s[K[0]].from, fe = s[K[1]].to;
    let _e = 0;
    for (let Ue = X; Ue < fe; Ue++) d.has(a[Ue].s) || _e++;
    return _e <= (fe - X) * 0.1;
  }
  function tt(M = re()) {
    return N <= 0 || !j ? !1 : y - (M + window.innerHeight) < xl;
  }
  function it() {
    return r.readAhead && j && N > 0 && !E && a.length < Yp;
  }
  function Ze() {
    it() ? ie(!0) : d ? d.load() : L();
  }
  function L() {
    for (let M = 0; M < kl; M++) Be();
  }
  let F = Promise.resolve();
  function ie(M = !1) {
    return R || E || (R = !0, F = te(M)), F;
  }
  function P(M) {
    typeof M.stacks == "number" ? (w = M.stacks, x = typeof M.total == "number" ? M.total : null, T = M.stacked ?? null) : typeof M.total == "number" && (w = M.total);
  }
  async function te(M) {
    const B = q;
    let K = !1;
    H({ loading: !M, count: a.length, exhausted: E, total: w, tiles: x, stacked: T });
    try {
      do {
        const X = await r.fetchPage(m);
        if (B !== q) return;
        for (const fe of X.photos) a.push(fe);
        m = X.next, E = m === null, P(X), de(E), d?.spoil(), qe(), d?.load(), H({ loading: !M, count: a.length, exhausted: E, total: w, tiles: x, stacked: T });
      } while (!E && tt());
    } catch (X) {
      K = !0, B === q && H({ error: String(X) });
    } finally {
      B === q && (R = !1, H({ loading: !1, count: a.length, exhausted: E, total: w, tiles: x, stacked: T }), K || Ze());
    }
  }
  const ue = /* @__PURE__ */ new Set();
  let ae = 0, Ce = 0;
  function U(M) {
    for (let B = 0; B < a.length; B++) {
      Ce >= a.length && (Ce = 0);
      const K = M(a[Ce]);
      if (K) return K;
      Ce++;
    }
    return null;
  }
  const be = () => U(({ s: M }) => ue.has(M) || d?.has(M) ? null : M);
  function Xe(M) {
    const B = /* @__PURE__ */ new Set(), K = ({ s: _e }) => !B.has(_e) && !d.asked(_e), X = (_e) => K(_e) ? _e.s : null, fe = (_e) => eo(v, _e).find(K)?.s;
    for (const _e of [X, fe])
      for (let Ue; B.size < M && (Ue = U(_e)); ) B.add(Ue);
    return [...B];
  }
  async function Be() {
    if (!r.readAhead || ae >= kl) return;
    ae++;
    let M = 0;
    for (let B; j && !R && M < 3 && (B = be()) !== null; ) {
      ue.add(B);
      try {
        await (await fetch("/t/" + B + ".webp", { priority: "low" })).arrayBuffer(), M = 0;
      } catch {
        M++, ue.delete(B), await new Promise((K) => setTimeout(K, 1e3));
      }
    }
    ae--;
  }
  let Le = 0;
  function je() {
    j && (Q = window.scrollY, !Le && (Le = requestAnimationFrame(() => {
      Le = 0;
      const M = re();
      qe(), Me && Ut(), tt(M) && ie();
    })));
  }
  function We(M) {
    const B = Wn(s, re(), re() + window.innerHeight), K = [];
    if (B)
      for (const _e of s.slice(B[0], B[1] + 1))
        for (let Ue = _e.from; Ue < _e.to; Ue++)
          K.push({ id: a[Ue].id, at: Ue, offset: _e.top - re() });
    for (const [_e, Ue] of Array.from(l)) we(_e, Ue);
    s.length = 0, Je(), u.length = 0, h = 0, y = 0, d?.spoil();
    let X = K[0];
    if (M) {
      M();
      const _e = new Map(a.flatMap((xt, qt) => (xt.m ?? [xt]).map((Ht) => [Ht.id, qt]))), Ue = K.filter((xt) => _e.has(xt.id)).map((xt) => ({ ...xt, at: _e.get(xt.id), by: Math.abs(_e.get(xt.id) - xt.at) }));
      X = Ue.reduce((xt, qt) => qt.by < xt.by ? qt : xt, Ue[0]);
    }
    de(E);
    const fe = X && s.find((_e) => _e.to > X.at);
    fe && window.scrollY > 0 && window.scrollTo(0, fe.top + t.offsetTop - X.offset), qe(!0), r.laid?.(), tt() && ie();
  }
  async function nt() {
    const M = ++q;
    R = !0, H({ loading: !0 });
    const B = () => {
      if (!r.readAhead) return a.length;
      const _e = Wn(s, re(), re() + window.innerHeight * (1 + Rs));
      return _e ? s[_e[1]].to : 0;
    }, K = [];
    let X = null, fe = !1;
    try {
      do {
        const _e = await r.fetchPage(X);
        if (M !== q) return;
        K.push(..._e.photos), X = _e.next, P(_e);
      } while (X !== null && K.length < B());
      R = !1, m = X, E = X === null, We(() => {
        a.length = 0;
        for (const _e of K) a.push(_e);
      });
    } catch (_e) {
      fe = !0, M === q && H({ error: String(_e) });
    } finally {
      M === q && (fe && (R = !1), H({ loading: !1, count: a.length, exhausted: E, total: w, tiles: x, stacked: T }), fe || Ze());
    }
  }
  function st() {
    if (!j) return;
    const M = t.clientWidth;
    M === N || M <= 0 || (N = M, We());
  }
  let lt = !1, Me = null, Ge = 0, ot = null, wt = !1;
  function _t(M, B) {
    const K = t.getBoundingClientRect();
    return { x: M - K.left, y: B - K.top };
  }
  function Wt(M) {
    ot || (ot = document.createElement("div"), ot.className = "marquee", t.appendChild(ot)), ot.hidden = !1, ot.style.width = M.right - M.left + "px", ot.style.height = M.bottom - M.top + "px", ot.style.transform = "translate(" + M.left + "px," + M.top + "px)";
  }
  function Ut() {
    if (!Me) return;
    const { x: M, y: B } = _t(Me.cx, Me.cy);
    if (!Me.live) {
      if (Math.abs(M - Me.ax) < Ml && Math.abs(B - Me.ay) < Ml) return;
      Me.live = !0, r.sweepStart(Me.index === null ? null : a[Me.index], Me.index);
    }
    const K = {
      left: Math.min(Me.ax, M),
      right: Math.max(Me.ax, M),
      top: Math.min(Me.ay, B),
      bottom: Math.max(Me.ay, B)
    };
    Wt(K), r.sweepMove(Ss(s, a, N, K, v).map((X) => a[X]));
  }
  function sn(M) {
    if (wt = !1, !lt || M.button !== 0 || M.shiftKey) return;
    const { x: B, y: K } = _t(M.clientX, M.clientY), fe = Ss(s, a, N, { left: B, top: K, right: B, bottom: K }, v);
    Me = {
      ax: B,
      ay: K,
      cx: M.clientX,
      cy: M.clientY,
      index: fe.length ? fe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Lt), window.addEventListener("pointerup", Ot), window.addEventListener("pointercancel", Ot);
  }
  function Lt(M) {
    Me && (Me.cx = M.clientX, Me.cy = M.clientY, !Ge && (Ge = requestAnimationFrame(() => {
      Ge = 0, Ut();
    })));
  }
  function Ot(M) {
    if (!Me) return;
    window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Ot), window.removeEventListener("pointercancel", Ot), cancelAnimationFrame(Ge), Ge = 0, Me.cx = M.clientX, Me.cy = M.clientY, Ut();
    const B = Me.live;
    Me = null, ot && (ot.hidden = !0), B && (wt = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", sn);
  function At(M) {
    const B = M.target.closest(".tile");
    if (B || !d) return B;
    const { x: K, y: X } = _t(M.clientX, M.clientY), [fe] = Ss(s, a, N, { left: K, top: X, right: K, bottom: X }, v);
    return fe === void 0 ? null : (qe(!0), l.get(fe) ?? null);
  }
  function Rt(M) {
    if (wt) {
      wt = !1;
      return;
    }
    const B = M.target.closest(".day");
    if (B) {
      r.head(o[Number(B.dataset.head)], M);
      return;
    }
    const K = At(M);
    if (!K || !t.contains(K)) return;
    const X = Number(K.dataset.index), fe = a[X];
    fe && r.activate && r.activate(fe, M, K, X);
  }
  t.addEventListener("click", Rt);
  function ne(M) {
    const B = Kn.get(M.target.closest(".tile"));
    for (const K of B?.cards ?? []) K.classList.remove("prompt");
  }
  t.addEventListener("pointerover", ne);
  function ze(M) {
    const B = r.menu && At(M);
    if (!B) return;
    const K = Number(B.dataset.index);
    a[K] && r.menu(a[K], M, B, K);
  }
  t.addEventListener("contextmenu", ze), window.addEventListener("scroll", je, { passive: !0 });
  let He = 0;
  const pt = new ResizeObserver(() => {
    clearTimeout(He), He = setTimeout(st, 100);
  });
  pt.observe(t);
  const Bt = new IntersectionObserver(
    (M) => {
      j && M.some((B) => B.isIntersecting) && ie();
    },
    { rootMargin: "0px 0px " + xl + "px 0px" }
  );
  Bt.observe(n);
  let on = 3, Mn = 0;
  function Cn() {
    !r.readAhead || on-- <= 0 || (d = Hp(t, {
      next: (M) => j ? Xe(M) : [],
      colour: Y,
      arrived: () => {
        d.freshen() && qe();
      },
      idle: L,
      lost: () => {
        d = null, We(), Ze(), Mn = setTimeout(() => {
          Cn(), Ze();
        }, Gp);
      }
    }));
  }
  return N = t.clientWidth, ie(), Cn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(M = null, B = !1) {
      q++, g = M, b = B, R = !1;
      for (const [K, X] of Array.from(l)) we(K, X);
      a.length = 0, s.length = 0, Je(), u.length = 0, h = 0, y = 0, m = null, w = null, x = null, T = null, E = !1, t.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), qe(), ie();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(M) {
      const B = typeof M == "number" ? M : null;
      B !== w && (w = B, ge(), H({ total: w }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [M, B] of Ke) r.fillHead(B, o[M], $e(o[M].at));
      if (r.fill)
        for (const [M, B] of l) r.fill(B, a[M]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(M, B = g, K = b) {
      M === v && B === g && K === b || (v = M, g = B, b = K, N = t.clientWidth, We(), Ze());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(M) {
      M !== j && (j = M, clearTimeout(oe), M && (window.scrollTo(0, Q), st(), qe(!0), W ? this.refresh() : tt() ? ie() : Ze()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !j, W ? Promise.resolve() : (F = nt(), F);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(M) {
      return { item: a[M], tile: l.get(M) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(M) {
      const B = (X) => X.id === M || X.m?.some((fe) => fe.id === M);
      let K = 0;
      for (; ; ) {
        for (; K < a.length; K++) if (B(a[K])) return K;
        if (E) return -1;
        const X = a.length;
        if (await ie(), a.length === X) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(M) {
      const B = l.get(M);
      B && (B.classList.add("found"), setTimeout(() => B.classList.remove("found"), Zp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(M) {
      for (; M >= h && !E; ) {
        const fe = h;
        if (await ie(), h === fe) break;
      }
      const B = s.find((fe) => fe.to > M);
      if (!B) return null;
      const K = Math.max(0, (window.innerHeight - B.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + B.top - K)), qe(!0);
      const X = l.get(M);
      return X ? { item: a[M], tile: X } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(M) {
      l.get(M)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(M) {
      lt = M;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(M) {
      const B = q, K = xn(a, M, g);
      let X = M;
      for (; X > 0 && xn(a, X - 1, g) === K; ) X--;
      for (; ; ) {
        const fe = $e(X), _e = a.length;
        if (E || X + fe.length < _e - us) return { from: X, day: K, items: fe };
        if (await ie(), B !== q || a.length === _e) return { from: M, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(M, B) {
      return a.slice(Math.min(M, B), Math.max(M, B) + 1);
    },
    destroy() {
      q++, j = !1, t.removeEventListener("click", Rt), t.removeEventListener("pointerover", ne), t.removeEventListener("contextmenu", ze), clearTimeout(oe), t.removeEventListener("pointerdown", sn), window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Ot), window.removeEventListener("pointercancel", Ot), window.removeEventListener("scroll", je), pt.disconnect(), Bt.disconnect(), clearTimeout(He), clearTimeout(yt), clearTimeout(Mn), cancelAnimationFrame(vt), cancelAnimationFrame(D), d?.destroy(), cancelAnimationFrame(Ge), ot?.remove();
    }
  };
}
var tg = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Al(t, n) {
  St(n, !0);
  let r = se(n, "key", 3, ""), a = se(n, "total", 3, null), s = se(n, "triage", 3, !1), o = se(n, "look", 3, "plain"), l = se(n, "active", 3, !0), i = se(n, "dated", 3, null), c = se(n, "dates", 3, "above"), u = se(n, "excludedDirs", 19, () => []), d = se(n, "selecting", 3, !1), h = se(n, "selectedKeys", 19, () => []), v = se(n, "onActivate", 3, () => {
  }), g = se(n, "onMenu", 3, null), b = se(n, "onDay", 3, () => {
  }), y = se(n, "onOverride", 3, async () => null), m = se(n, "onExcludeFolder", 3, () => {
  }), w = se(n, "onState", 3, () => {
  }), x = se(n, "onSweepStart", 3, () => {
  }), T = se(n, "onSweepMove", 3, () => {
  }), E = se(n, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ G(null), N = /* @__PURE__ */ G(null), q = /* @__PURE__ */ G(null), D = null, H = "";
  const j = /* @__PURE__ */ I(() => new Set(h())), Q = { null: "exclude", exclude: "include", include: "clear" };
  function O(P) {
    const te = P.toLowerCase().startsWith(la.toLowerCase()) ? P.slice(la.length + 1) : P;
    return te.length > 64 ? "…" + te.slice(-64) : te;
  }
  function W(P) {
    const te = document.createElement("div");
    te.className = "tile-path", P.appendChild(te);
    const ue = document.createElement("button");
    ue.className = "chip", ue.type = "button", P.appendChild(ue);
    const ae = document.createElement("button");
    ae.className = "dirchip", ae.type = "button", ae.textContent = "Exclude folder", P.appendChild(ae);
  }
  function de(P, te) {
    const ue = P.querySelector(".tile-path");
    ue && (ue.textContent = te.p ? O(te.p) : "");
    const ae = P.querySelector(".dirchip");
    if (ae) {
      const U = Di(te.p ?? ""), be = U !== "" && bo(u(), U);
      ae.hidden = U === "", ae.disabled = be, ae.dataset.state = be ? "exclude" : "none", ae.title = be ? `Already excluded: ${U}` : `Exclude everything in ${U}, subfolders too`;
    }
    const Ce = P.querySelector(".chip");
    Ce && (Ce.dataset.state = te.o || "none", Ce.textContent = te.o === "exclude" ? "Excluded" : te.o === "include" ? "Kept" : "Exclude this file", Ce.title = te.o === "exclude" ? "You excluded this file. Click to keep it" : te.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ve = /* @__PURE__ */ I(() => c() === "off" ? null : i()), ge = /* @__PURE__ */ I(() => c() === "beside"), re = vp();
  let ee = !0, we = !1;
  function Se() {
    return ee && e(R).clientWidth > 0 && (re.update(D.itemsBetween(0, 1 / 0), e(R).clientWidth, o(), we, e(ve), e(ge)), ee = !1), re;
  }
  const ce = (P) => l() ? Se().dayAt(P) : void 0;
  let me = /* @__PURE__ */ G(
    []
    // for the date menu; none until the whole view has been read
  );
  function $() {
    ee = !0, e(ve) && requestIdleCallback(() => {
      e(R) && e(ve) && _(me, Se() && we ? re.months() : []);
    });
  }
  let Ee = null;
  function oe(P) {
    const te = P.target.closest(".tile");
    if (!te || P.ctrlKey || P.altKey || P.metaKey) return;
    const ue = Number(te.dataset.index);
    if (P.key === "Tab" && P.shiftKey) {
      e(q).tabIndex = -1, setTimeout(() => e(q).tabIndex = 0);
      return;
    }
    if (P.key === "Enter" || P.key === " " && d()) {
      P.preventDefault(), P.repeat || v()(D.at(ue).item, te, ue, P.shiftKey);
      return;
    }
    const ae = Se().step(ue, P.key, window.innerHeight - e(R).offsetTop, Ee);
    ae && (P.preventDefault(), Ee = ae.goal, ae.at !== ue && Re(ae.at));
  }
  async function Re(P) {
    Ne(P), D.at(P).tile || await D.walkTo(P), D.focus(P);
  }
  function Ne(P) {
    const { top: te, height: ue, lead: ae } = re.rowOf(P), Ce = te - ae, U = ue + ae, be = d() ? 78 : 14, Xe = Ce + U + e(R).offsetTop + be - window.innerHeight;
    window.scrollY > Ce ? window.scrollTo(0, Ce) : window.scrollY < Xe && window.scrollTo(0, Xe);
  }
  function De() {
    const P = Se().firstBelow(window.scrollY);
    P >= 0 && Re(P);
  }
  function ye(P) {
    const te = P.target.closest(".tile"), ue = te && D.at(Number(te.dataset.index)).item;
    if (!ue) return;
    const ae = ue.d ? Er(ue.d) : "No date";
    te.setAttribute("role", "button"), te.setAttribute("aria-label", ue.n > 1 ? `${ae}, stack of ${ue.n}` : ae);
  }
  function le() {
    e(q).tabIndex = 0, e(q).addEventListener("focus", De), e(R).addEventListener("keydown", oe), e(R).addEventListener("pointerdown", () => Ee = null), e(R).addEventListener("focusin", ye);
  }
  function he(P) {
    const te = document.createElement("span");
    te.className = "tick", P.appendChild(te);
  }
  function Y(P, te) {
    P.dataset.selected = e(j).has(rs(te)) ? "on" : "off";
  }
  function xe() {
    const P = document.createElement("div");
    P.className = "day", P.setAttribute("role", "heading"), P.setAttribute("aria-level", "2");
    const te = document.createElement("button");
    te.type = "button", te.className = "day-name", te.tabIndex = -1;
    const ue = document.createElement("button");
    return ue.type = "button", ue.className = "day-all", ue.tabIndex = -1, P.append(te, ue), P;
  }
  function Te(P, te, ue, ae) {
    const Ce = id(te, ue);
    P.replaceChildren(...["date", "weekday", "month", "year"].map((U) => {
      const be = document.createElement("span");
      return be.className = U, be.textContent = Ce[U], be;
    })), P.classList.toggle("first", ue), P.classList.toggle("leads", ae);
  }
  function Ke(P, { day: te, month: ue, w: ae, beside: Ce, leads: U }, be) {
    P.classList.toggle("beside", Ce === !0);
    const [Xe, Be] = P.children;
    Ce ? Te(Xe, te, ue, U) : Xe.replaceChildren(...cd(te, ue, ae).flatMap(([nt, st], lt) => {
      const Me = document.createElement("strong");
      return Me.textContent = nt, [lt ? " · " : "", Me, st && " " + st];
    }));
    const Le = te ? Er(te) : "No date";
    Xe.title = d() || !te ? "" : `See only ${Le}`;
    const je = d() ? be.filter((nt) => e(j).has(rs(nt))).length : 0, We = je ? je === be.length ? "all" : "some" : "none";
    Be.dataset.state = We, Be.title = We === "all" ? "Deselect the whole day" : "Select the whole day", Be.setAttribute("aria-label", `Select the whole day, ${Le}`), Be.setAttribute("aria-pressed", We === "some" ? "mixed" : String(We === "all"));
  }
  En(() => (D = eg(e(R), e(N), {
    fetchPage: (P) => n.fetchPage(P),
    thumbHash: Pi,
    average: $d,
    readAhead: !s(),
    extend: s() ? W : he,
    fill: s() ? de : Y,
    look: rn(() => o()),
    order: rn(() => e(ve)),
    beside: rn(() => e(ge)),
    makeHead: xe,
    fillHead: Ke,
    head: ({ day: P, at: te }, ue) => {
      const ae = ue.target.closest(".day-all") !== null;
      (ae || ue.target.closest(".day-name")) && b()(P, te, ae);
    },
    laid: $,
    menu: g() ? (P, te, ue, ae) => {
      te.preventDefault(), g()(P, ue, ae, te.clientX, te.clientY);
    } : null,
    onState: (P) => {
      we = P.exhausted ?? we, $(), w()(P);
    },
    sweepStart: (P, te) => x()(P, te),
    sweepMove: (P) => T()(P),
    sweepEnd: () => E()(),
    activate: async (P, te, ue, ae) => {
      if (te.target.closest(".dirchip")) {
        m()(P);
        return;
      }
      if (!te.target.closest(".chip")) {
        v()(P, ue, ae, te.shiftKey);
        return;
      }
      const Ce = Q[P.o ?? "null"];
      P.o = await y()(P, Ce), de(ue, P);
    }
  }), H = r(), D.setSweeping(d()), D.setActive(l()), s() || le(), () => D?.destroy())), Tt(() => {
    D?.setSweeping(d());
  }), Tt(() => {
    const P = r(), te = a(), ue = l(), ae = o(), Ce = e(ve), U = e(ge);
    D && (D.setActive(ue), ue && (ee = !0, P !== H ? (H = P, _(me, []), D.setLook(ae), D.reset(Ce, U)) : D.setLook(ae, Ce, U), te !== null && D.setTotal(te)));
  });
  function Fe(P) {
    return D?.walkTo(P);
  }
  function Pe() {
    return D?.refresh();
  }
  function Oe(P) {
    return D?.at(P);
  }
  function Je(P) {
    D?.focus(P);
  }
  async function $e(P) {
    return await D?.indexOf(P) ?? -1;
  }
  function at(P) {
    D?.flash(P);
  }
  function Ve(P, te) {
    return D?.itemsBetween(P, te) ?? [];
  }
  async function vt(P) {
    return await D?.dayAround(P) ?? { from: P, day: null, items: [] };
  }
  let yt = "";
  Tt(() => {
    const P = u().join(`
`);
    !D || P === yt || (yt = P, D.refill());
  });
  let ke = null, Ye = !1;
  Tt(() => {
    const P = h(), te = d();
    !D || P === ke && te === Ye || (ke = P, Ye = te, D.refill());
  });
  var qe = {
    walkTo: Fe,
    refresh: Pe,
    tileAt: Oe,
    focusTile: Je,
    indexOf: $e,
    flash: at,
    itemsBetween: Ve,
    dayAround: vt
  }, rt = tg();
  bt("resize", an, () => ee = !0);
  var tt = Qe(rt);
  {
    var it = (P) => {
      {
        let te = /* @__PURE__ */ I(() => !l());
        Ep(P, {
          dayAt: ce,
          get months() {
            return e(me);
          },
          get hidden() {
            return e(te);
          }
        });
      }
    };
    V(tt, (P) => {
      i() && P(it);
    });
  }
  var Ze = p(tt, 2);
  gn(Ze, (P) => _(q, P), () => e(q));
  var L = p(Ze, 2);
  let F;
  var ie = f(L);
  return gn(ie, (P) => _(N, P), () => e(N)), gn(L, (P) => _(R, P), () => e(R)), z(() => {
    pe(Ze, "hidden", !l()), F = Ie(L, 1, "canvas", null, F, { selecting: d(), framed: o() === "framed" }), pe(L, "hidden", !l());
  }), k(t, rt), Et(qe);
}
var ng = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), rg = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), ag = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), sg = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), og = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), lg = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), ig = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), cg = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ug = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function dg(t, n) {
  St(n, !0);
  let r = se(n, "rows", 19, () => []), a = se(n, "rules", 19, () => []), s = se(n, "root", 3, null), o = se(n, "picked", 3, null), l = se(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => n.screen.rule !== !1);
  function c(b) {
    const y = n.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return y ? es(y) : n.screen.label ? n.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((b) => [
    b.key,
    n.screen.rule === !1 ? null : ji(a(), n.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Jn(), v = Qe(h);
  {
    var g = (b) => {
      var y = ug(), m = f(y), w = f(m), x = f(w);
      {
        var T = (H) => {
          var j = ng();
          k(H, j);
        };
        V(x, (H) => {
          e(i) && H(T);
        });
      }
      var E = p(x), R = f(E), N = p(E, 3);
      {
        var q = (H) => {
          var j = rg(), Q = f(j);
          z(() => C(Q, n.screen.heading[1])), k(H, j);
        };
        V(N, (H) => {
          n.screen.heading[1] && H(q);
        });
      }
      var D = p(m);
      ct(D, 21, r, jn, (H, j, Q) => {
        const O = /* @__PURE__ */ I(() => e(u).get(e(j).key));
        var W = cg();
        let de;
        var ve = f(W);
        {
          var ge = (le) => {
            const he = /* @__PURE__ */ I(() => l().has(e(j).key));
            var Y = sg(), xe = f(Y);
            let Te;
            var Ke = f(xe);
            {
              var Fe = (Pe) => {
                var Oe = ag();
                k(Pe, Oe);
              };
              V(Ke, (Pe) => {
                e(he) && Pe(Fe);
              });
            }
            z(
              (Pe) => {
                Te = Ie(xe, 1, "check svelte-1v3p82v", null, Te, { on: e(he) }), pe(xe, "aria-checked", e(he)), pe(xe, "aria-label", `Tick ${Pe ?? ""}`);
              },
              [() => c(e(j))]
            ), J("click", xe, (Pe) => {
              Pe.stopPropagation(), n.oncheck(e(j), Q, Pe.shiftKey);
            }), k(le, Y);
          };
          V(ve, (le) => {
            e(i) && le(ge);
          });
        }
        var re = p(ve), ee = f(re), we = f(ee);
        {
          var Se = (le) => {
            var he = og(), Y = f(he);
            z(() => {
              pe(he, "aria-label", d[e(O)]), pe(Y, "d", e(O) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(le, he);
          };
          V(we, (le) => {
            e(O) && le(Se);
          });
        }
        var ce = p(ee, 2);
        {
          var me = (le) => {
            var he = lg(), Y = f(he);
            z(
              (xe) => {
                pe(he, "aria-pressed", o() === e(j).key), C(Y, xe);
              },
              [() => c(e(j))]
            ), k(le, he);
          }, $ = (le) => {
            var he = $t();
            z((Y) => C(he, Y), [() => c(e(j))]), k(le, he);
          };
          V(ce, (le) => {
            n.screen.sheet !== !1 ? le(me) : le($, -1);
          });
        }
        var Ee = p(re), oe = f(Ee), Re = p(Ee), Ne = f(Re), De = p(Re);
        {
          var ye = (le) => {
            var he = ig(), Y = f(he);
            z(() => C(Y, e(j).detail ?? "")), k(le, he);
          };
          V(De, (le) => {
            n.screen.heading[1] && le(ye);
          });
        }
        z(
          (le, he) => {
            de = Ie(W, 1, "svelte-1v3p82v", null, de, {
              picked: o() === e(j).key,
              clickable: n.screen.sheet !== !1
            }), Ie(ee, 1, `mark ${e(O) ?? "" ?? ""}`, "svelte-1v3p82v"), pe(ee, "title", d[e(O)] ?? ""), C(oe, le), C(Ne, he);
          },
          [() => dt(e(j).paths), () => Rn(e(j).bytes)]
        ), J("click", W, () => n.onpick(e(j))), k(H, W);
      }), z(() => C(R, n.screen.heading[0] ?? "")), k(b, y);
    };
    V(v, (b) => {
      r().length && b(g);
    });
  }
  k(t, h), Et();
}
Ct(["click"]);
var fg = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), vg = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), hg = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), pg = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Rl(t, n) {
  St(n, !0);
  let r = se(n, "error", 3, !1), a = se(n, "action", 3, null), s = se(n, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  En(() => (c(), i));
  var u = pg();
  let d;
  var h = f(u);
  {
    var v = (T) => {
      var E = fg();
      k(T, E);
    };
    V(h, (T) => {
      r() && T(v);
    });
  }
  var g = p(h, 2), b = f(g), y = p(g, 2);
  {
    var m = (T) => {
      var E = vg(), R = f(E);
      z(() => C(R, a().label)), J("click", E, () => {
        a().run(), s()();
      }), k(T, E);
    };
    V(y, (T) => {
      a() && T(m);
    });
  }
  var w = p(y, 2);
  {
    var x = (T) => {
      var E = hg();
      J("click", E, () => s()()), k(T, E);
    };
    V(w, (T) => {
      r() && T(x);
    });
  }
  Yt(u, (T) => Kt?.(T)), z(() => {
    d = Ie(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), C(b, n.text);
  }), bt("pointerenter", u, i), bt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), lr(1, u, () => $a, () => ({ duration: 180 })), lr(2, u, () => $a, () => ({ duration: 120 })), k(t, u), Et();
}
Ct(["focusin", "focusout", "click"]);
var gg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), mg = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), _g = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), bg = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), wg = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), yg = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), xg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), kg = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Sg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Eg = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Mg = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Tg(t, n) {
  St(n, !0);
  let r = se(n, "version", 3, 0), a = se(n, "excludedDirs", 19, () => []), s = se(n, "picked", 3, null), o = se(n, "busy", 3, !1), l = /* @__PURE__ */ G(Mt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ G(Mt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ G(Mt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ G(Mt(/* @__PURE__ */ new Set()));
  async function d(w) {
    _(c, new Set(e(c)).add(w), !0);
    const x = await n.onload(w), T = new Map(e(l)), E = new Set(e(u));
    x ? (T.set(w, x), E.delete(w)) : E.add(w), _(l, T, !0), _(u, E, !0), _(c, new Set([...e(c)].filter((R) => R !== w)), !0);
  }
  function h(w) {
    if (e(i).has(w)) {
      _(i, new Set([...e(i)].filter((x) => x !== w)), !0);
      return;
    }
    _(i, new Set(e(i)).add(w), !0), e(l).has(w) || d(w);
  }
  let v = -1;
  Tt(() => {
    const w = r();
    if (w !== v) {
      v = w, e(i).has(n.root) || _(i, new Set(e(i)).add(n.root), !0);
      for (const x of e(i)) d(x);
    }
  });
  const g = /* @__PURE__ */ I(() => {
    const w = [], x = (N, q, D, H, j, Q) => {
      const O = e(l).get(N), W = e(i).has(N);
      if (w.push({
        key: N,
        name: q,
        depth: D,
        paths: H,
        bytes: j,
        deeper: Q,
        expanded: W,
        here: O?.here ?? null,
        truncated: !!O?.truncated,
        loading: e(c).has(N),
        failed: e(u).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: bo(a(), N)
      }), !(!W || !O))
        for (const de of O.children)
          x(de.path, de.name, D + 1, de.paths, de.bytes, de.deeper);
    }, T = e(l).get(n.root), E = T ? T.children.reduce((N, q) => N + q.paths, 0) + T.here.paths : 0, R = T ? T.children.reduce((N, q) => N + q.bytes, 0) + T.here.bytes : 0;
    return x(n.root, n.root, 0, E, R, !0), w;
  }), b = 8;
  var y = Mg(), m = p(f(y), 2);
  ct(m, 17, () => e(g), (w) => w.key, (w, x) => {
    var T = Eg(), E = Qe(T);
    let R;
    var N = f(E);
    let q;
    var D = p(N, 2);
    {
      var H = (Re) => {
        var Ne = mg(), De = f(Ne);
        {
          var ye = (he) => {
            var Y = $t("…");
            k(he, Y);
          }, le = (he) => {
            var Y = gg(), xe = f(Y);
            z(() => pe(xe, "d", e(x).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(he, Y);
          };
          V(De, (he) => {
            e(x).loading ? he(ye) : he(le, -1);
          });
        }
        z(() => {
          pe(Ne, "aria-expanded", e(x).expanded), pe(Ne, "aria-label", `${e(x).expanded ? "Close" : "Open"} ${e(x).name ?? ""}`), pe(Ne, "title", e(x).expanded ? "Close" : "Open");
        }), J("click", Ne, () => h(e(x).key)), k(Re, Ne);
      }, j = (Re) => {
        var Ne = _g();
        k(Re, Ne);
      };
      V(D, (Re) => {
        e(x).deeper ? Re(H) : Re(j, -1);
      });
    }
    var Q = p(D, 2);
    {
      var O = (Re) => {
        var Ne = bg(), De = f(Ne);
        z(() => C(De, e(x).key)), k(Re, Ne);
      }, W = (Re) => {
        var Ne = wg(), De = f(Ne);
        z(() => {
          pe(Ne, "title", `Show the kept files in ${e(x).key ?? ""}`), C(De, e(x).name);
        }), J("click", Ne, () => n.onpick(e(x))), k(Re, Ne);
      };
      V(Q, (Re) => {
        e(x).depth === 0 ? Re(O) : Re(W, -1);
      });
    }
    var de = p(Q, 2), ve = f(de), ge = p(de, 2), re = f(ge), ee = p(ge, 2), we = f(ee);
    {
      var Se = (Re) => {
        var Ne = yg();
        z(() => {
          Ne.disabled = o() || e(x).excluded, pe(Ne, "aria-label", `Exclude ${e(x).name ?? ""}`), pe(Ne, "title", e(x).excluded ? "Already excluded" : `Exclude everything in ${e(x).key}, subfolders included. Saved at once.`);
        }), J("click", Ne, () => n.onexclude(e(x))), k(Re, Ne);
      };
      V(we, (Re) => {
        e(x).depth > 0 && Re(Se);
      });
    }
    var ce = p(E, 2);
    {
      var me = (Re) => {
        var Ne = xg();
        let De;
        z((ye) => De = kt(Ne, "", De, ye), [
          () => ({
            "padding-left": `${Math.min(e(x).depth, b) * 11 + 24}px`
          })
        ]), k(Re, Ne);
      }, $ = (Re) => {
        var Ne = kg();
        let De;
        var ye = f(Ne);
        z(
          (le, he, Y) => {
            De = kt(Ne, "", De, le), C(ye, `${he ?? ""} files directly inside · ${Y ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(x).depth, b) * 11 + 24}px`
            }),
            () => dt(e(x).here.paths),
            () => Rn(e(x).here.bytes)
          ]
        ), k(Re, Ne);
      };
      V(ce, (Re) => {
        e(x).expanded && e(x).failed ? Re(me) : e(x).expanded && e(x).here && e(x).here.paths > 0 && Re($, 1);
      });
    }
    var Ee = p(ce, 2);
    {
      var oe = (Re) => {
        var Ne = Sg();
        let De;
        z((ye) => De = kt(Ne, "", De, ye), [
          () => ({
            "padding-left": `${Math.min(e(x).depth, b) * 11 + 24}px`
          })
        ]), k(Re, Ne);
      };
      V(Ee, (Re) => {
        e(x).truncated && Re(oe);
      });
    }
    z(
      (Re, Ne, De) => {
        R = Ie(E, 1, "row svelte-pucy57", null, R, {
          picked: s() === e(x).key,
          gone: e(x).excluded
        }), q = kt(N, "", q, Re), C(ve, Ne), C(re, De);
      },
      [
        () => ({ width: `${Math.min(e(x).depth, b) * 11}px` }),
        () => dt(e(x).paths),
        () => Rn(e(x).bytes)
      ]
    ), k(w, T);
  }), k(t, y), Et();
}
Ct(["click"]);
var Ag = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Rg = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Pg = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Cg = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Lg = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Ng = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Og = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Ig = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Dg(t, n) {
  St(n, !0);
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
        ["headerSide", "Sides", 0, (O) => Math.floor(O / 2), 1],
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
  let i = /* @__PURE__ */ G(Mt(gd())), c = /* @__PURE__ */ G(!0), u = /* @__PURE__ */ G(!1), d = /* @__PURE__ */ G(Mt(Ni())), h = /* @__PURE__ */ G(Mt(window.innerWidth));
  const v = (O) => e(d) === "light" ? O.light : O.dark, g = (O) => O in Nr ? Nr : pr, b = (O) => `rgba(${O.r}, ${O.g}, ${O.b}, ${O.a})`, y = /* @__PURE__ */ I(() => JSON.stringify(e(i), null, 2));
  En(() => {
    const O = localStorage.getItem(r);
    if (O)
      try {
        _(i, _s(JSON.parse(O)), !0);
        return;
      } catch {
      }
    mo();
  });
  function m(O) {
    _(i, _s({ ...e(i), ...O }), !0), localStorage.setItem(r, JSON.stringify(e(i))), _(u, !1);
  }
  function w(O) {
    _(i, _s(O), !0), localStorage.setItem(r, JSON.stringify(e(i))), _(u, !1);
  }
  function x(O) {
    m({ [O]: g(O)[O] });
  }
  function T() {
    _(d, Oi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function E() {
    await navigator.clipboard.writeText(e(y)), _(u, !0);
  }
  var R = Ig();
  let N;
  var q = f(R), D = p(f(q), 4), H = f(D), j = p(q, 2);
  {
    var Q = (O) => {
      var W = Og();
      {
        const Te = (Fe, Pe = hn, Oe = hn, Je = hn) => {
          var $e = Ag();
          let at;
          z(() => {
            at = Ie($e, 1, "undo svelte-1hh0fwb", null, at, { idle: !Oe() }), pe($e, "aria-label", `Reset ${Pe() ?? ""}`);
          }), J("click", $e, function(...Ve) {
            Je()?.apply(this, Ve);
          }), k(Fe, $e);
        };
        var de = p(f(W), 2);
        ct(de, 17, () => a, jn, (Fe, Pe) => {
          var Oe = Pg(), Je = f(Oe), $e = f(Je), at = p(Je, 2), Ve = f(at), vt = p(at, 2);
          ct(vt, 17, () => e(Pe).rows, jn, (yt, ke) => {
            var Ye = /* @__PURE__ */ I(() => Dr(e(ke), 5));
            let qe = () => e(Ye)[0], rt = () => e(Ye)[1], tt = () => e(Ye)[2], it = () => e(Ye)[3], Ze = () => e(Ye)[4];
            const L = /* @__PURE__ */ I(() => e(i)[qe()] !== g(qe())[qe()]), F = /* @__PURE__ */ I(() => typeof it() == "function" ? it()(e(h)) : it());
            var ie = Rg();
            let P;
            var te = f(ie), ue = f(te), ae = p(te, 2), Ce = p(ae, 2), U = p(Ce, 2);
            Te(U, rt, () => e(L), () => () => x(qe())), z(() => {
              P = Ie(ie, 1, "row svelte-1hh0fwb", null, P, { moved: e(L) }), C(ue, rt()), pe(ae, "min", tt()), pe(ae, "max", e(F)), pe(ae, "step", Ze()), pe(ae, "aria-label", rt()), Xr(ae, e(i)[qe()]), pe(Ce, "min", tt()), pe(Ce, "max", e(F)), pe(Ce, "step", Ze()), pe(Ce, "aria-label", `${rt() ?? ""} value`), Xr(Ce, e(i)[qe()]);
            }), J("input", ae, (be) => m({ [qe()]: Number(be.currentTarget.value) })), J("input", Ce, (be) => m({ [qe()]: Number(be.currentTarget.value) })), k(yt, ie);
          }), z(() => {
            C($e, e(Pe).title), C(Ve, e(Pe).note);
          }), k(Fe, Oe);
        });
        var ve = p(de, 2), ge = f(ve), re = p(ve, 2), ee = f(re), we = p(re, 2);
        ct(we, 17, () => pd, jn, (Fe, Pe) => {
          const Oe = /* @__PURE__ */ I(() => v(e(Pe))), Je = /* @__PURE__ */ I(() => e(i)[e(Oe)]), $e = /* @__PURE__ */ I(() => e(Pe).base[e(Oe)]);
          var at = Lg(), Ve = f(at), vt = f(Ve), yt = p(vt), ke = f(yt), Ye = p(Ve, 2), qe = f(Ye), rt = p(Ye, 2);
          ct(rt, 17, () => o, jn, (L, F) => {
            var ie = /* @__PURE__ */ I(() => Dr(e(F), 3));
            let P = () => e(ie)[0], te = () => e(ie)[1], ue = () => e(ie)[2];
            const ae = /* @__PURE__ */ I(() => e(Je)[P()] !== e($e)[P()]);
            var Ce = Cg();
            let U;
            var be = f(Ce), Xe = f(be), Be = p(be, 2), Le = p(Be, 2), je = p(Le, 2);
            Te(je, te, () => e(ae), () => () => m({
              [e(Oe)]: { ...e(Je), [P()]: e($e)[P()] }
            })), z(() => {
              U = Ie(Ce, 1, "row svelte-1hh0fwb", null, U, { moved: e(ae) }), C(Xe, te()), pe(Be, "max", ue()), pe(Be, "step", ue() === 1 ? 0.01 : 1), pe(Be, "aria-label", `${e(d) ?? ""} ${s[e(Pe).dark].title ?? ""} ${te() ?? ""}`), Xr(Be, e(Je)[P()]), pe(Le, "max", ue()), pe(Le, "step", ue() === 1 ? 0.01 : 1), pe(Le, "aria-label", `${e(d) ?? ""} ${s[e(Pe).dark].title ?? ""} ${te() ?? ""} value`), Xr(Le, e(Je)[P()]);
            }), J("input", Be, (We) => m({
              [e(Oe)]: {
                ...e(Je),
                [P()]: Number(We.currentTarget.value)
              }
            })), J("input", Le, (We) => m({
              [e(Oe)]: {
                ...e(Je),
                [P()]: Number(We.currentTarget.value)
              }
            })), k(L, Ce);
          });
          var tt = p(rt, 2);
          let it;
          var Ze = f(tt);
          z(
            (L, F) => {
              C(vt, `${s[e(Pe).dark].title ?? ""} `), C(ke, e(d)), C(qe, s[e(Pe).dark].note), it = kt(tt, "", it, L), C(Ze, F);
            },
            [
              () => ({ background: b(e(Je)) }),
              () => b(e(Je))
            ]
          ), k(Fe, at);
        });
        var Se = p(we, 2), ce = p(f(Se), 4);
        let Ke;
        var me = f(ce), $ = f(me), Ee = p(me, 2);
        Te(Ee, () => "Blur at the edge", () => e(i).blurEdge !== Nr.blurEdge, () => () => x("blurEdge"));
        var oe = p(Se, 2), Re = p(f(oe), 4);
        ct(Re, 21, () => l, jn, (Fe, Pe) => {
          var Oe = /* @__PURE__ */ I(() => Dr(e(Pe), 2));
          let Je = () => e(Oe)[0], $e = () => e(Oe)[1];
          var at = Ng(), Ve = f(at), vt = f(Ve), yt = p(Ve);
          z(() => {
            C(vt, Je()), C(yt, ` — ${$e() ?? ""}`);
          }), k(Fe, at);
        });
        var Ne = p(oe, 2), De = p(f(Ne), 4), ye = f(De), le = p(ye, 2), he = p(le, 2), Y = f(he), xe = p(De, 2);
        z(() => {
          C(ge, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ke = Ie(ce, 1, "row toggle svelte-1hh0fwb", null, Ke, { moved: e(i).blurEdge !== Nr.blurEdge }), Qu($, e(i).blurEdge), C(Y, e(u) ? "Copied" : "Copy"), Xr(xe, e(y));
        }), J("click", re, T), J("change", $, (Fe) => m({ blurEdge: Fe.currentTarget.checked })), J("click", ye, () => w(pr)), J("click", le, () => w(Nr)), J("click", he, E);
      }
      k(O, W);
    };
    V(j, (O) => {
      e(c) && O(Q);
    });
  }
  z(() => {
    N = Ie(R, 1, "tuner svelte-1hh0fwb", null, N, { folded: !e(c) }), pe(D, "title", e(c) ? "Fold away" : "Open"), C(H, e(c) ? "–" : "+");
  }), bi("innerWidth", (O) => _(h, O, !0)), J("click", D, () => _(c, !e(c))), k(t, R), Et();
}
Ct(["click", "input", "change"]);
function Cs(t, n, r, a) {
  const s = t + n;
  return s < 0 || s >= r && a ? null : s;
}
var jg = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), zg = /* @__PURE__ */ A("<h2> </h2>"), Fg = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Bg = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), qg = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Hg = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), Yg = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Kg = /* @__PURE__ */ A("<!> <!> <!>", 1), Wg = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Ug = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Gg = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Xg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Vg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Jg = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), Zg = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Qg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), $g = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), e1 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), t1 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), n1 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function r1(t, n) {
  St(n, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ G("grid"), s = /* @__PURE__ */ G(0), o = /* @__PURE__ */ G(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ G(Mt([])), i = /* @__PURE__ */ G(null), c = /* @__PURE__ */ G(null), u = /* @__PURE__ */ G(Mt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ G(null), h = /* @__PURE__ */ G(null), v = /* @__PURE__ */ G(null), g = /* @__PURE__ */ G(null), b = /* @__PURE__ */ G(null), y = /* @__PURE__ */ G(!1), m = /* @__PURE__ */ G(!1), w = /* @__PURE__ */ G(!1), x = /* @__PURE__ */ G(!1), T = /* @__PURE__ */ G(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ G(null), R = /* @__PURE__ */ G(null), N = /* @__PURE__ */ G(0), q = /* @__PURE__ */ G(null), D = /* @__PURE__ */ G(Mt({})), H = /* @__PURE__ */ G("newest");
  const j = /* @__PURE__ */ I(() => e(H) === "newest" || e(H) === "oldest");
  let Q = /* @__PURE__ */ G(Mt(
    ud()
    // "above" their days, "beside" them, or "off"
  )), O = /* @__PURE__ */ G(Mt(yv())), W = /* @__PURE__ */ G(null), de = /* @__PURE__ */ G(null), ve = /* @__PURE__ */ G(null), ge = /* @__PURE__ */ G(null), re = /* @__PURE__ */ G(Mt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ee = /* @__PURE__ */ I(() => e(ve) ? e(ge) : e(de)), we = /* @__PURE__ */ I(() => e(ve) ? e(re) : e(T));
  let Se = /* @__PURE__ */ G(null), ce = /* @__PURE__ */ G(!1), me = /* @__PURE__ */ G(Mt([])), $ = /* @__PURE__ */ G(null), Ee = null;
  const oe = /* @__PURE__ */ I(() => sl[e(s)]), Re = /* @__PURE__ */ I(() => e(oe).table !== !1), Ne = /* @__PURE__ */ I(() => e(Re) || e(oe).tree === !0), De = /* @__PURE__ */ I(() => e(oe).sheet !== !1 && (e(c) !== null || !e(Ne))), ye = /* @__PURE__ */ I(() => ({
    sort: e(H),
    ...cl(e(O)),
    ...Object.fromEntries(Object.entries(e(D)).filter(([, S]) => S.length > 0))
  })), le = /* @__PURE__ */ I(() => e(D).kind?.length ? { kind: e(D).kind } : {}), he = /* @__PURE__ */ I(() => ({
    sort: "oldest",
    day: e(ve)?.day,
    ...cl(e(O)),
    ...e(le)
  })), Y = /* @__PURE__ */ I(() => e(O).on ? e(O).look : "plain"), xe = /* @__PURE__ */ I(() => e(me).map((S) => S.key)), Te = /* @__PURE__ */ I(() => up(e(me))), Ke = /* @__PURE__ */ I(() => Yi(e(O)));
  Tt(() => {
    e(Ke), rn(() => {
      _(me, [], !0), e(
        R
        // it would bring back stacks that are gone
      )?.undo && _(R, null);
    });
  }), Tt(() => {
    e(ye), rn(() => {
      _($, null);
    });
  });
  const Fe = /* @__PURE__ */ I(() => e(a) === "grid" ? `grid:${JSON.stringify(e(ye))}` : `triage:${e(s)}:${JSON.stringify(e(c))}`), Pe = /* @__PURE__ */ I(() => e(oe).rule === !1 || e(u).size === 0 ? [] : e(l).filter((S) => e(u).has(S.key)).map((S) => e(oe).toRule(S, e(o))).filter((S) => S && ji(e(h)?.rules ?? [], S) !== "exclude")), Oe = /* @__PURE__ */ I(() => (e(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Je = ad();
  function $e(S, Z = null) {
    const { text: Ae, again: et } = eh(S), mt = new Set(e(E)?.retries);
    Z && et && mt.add(Z), _(E, { text: Ae, retries: mt }, !0);
  }
  function at() {
    const { retries: S } = e(E);
    _(E, null);
    for (const Z of S) Z();
  }
  async function Ve(S, Z = null) {
    try {
      return e(E)?.retries.size || _(E, null), await S();
    } catch (Ae) {
      return $e(Ae, Z), null;
    }
  }
  function vt(S, { undo: Z = null } = {}) {
    _(R, { text: S, undo: Z }, !0);
  }
  const yt = () => e(ee)?.refresh();
  async function ke(S) {
    const Z = await S;
    return e(E)?.retries.has(yt) && _(E, null), Z;
  }
  function Ye({ error: S, ...Z }) {
    return S && $e(S, yt), Z;
  }
  const qe = sd(
    () => {
      _(m, !0), Ve(async () => {
        const S = e(c), Z = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: Ae, value: et } = await Je(() => It.counts(S, Z));
        Ae || (_(h, et, !0), _(v, S, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function rt() {
    _(g, "loading");
    const S = await Ve(() => It.files());
    _(g, S, !0), _(y, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function tt(S = !1) {
    if (e(a) !== "triage" || !e(Re)) {
      _(l, [], !0);
      return;
    }
    _(x, !0);
    const Z = e(oe).name === "source_folder" && e(o) ? { root: e(o) } : {};
    S && (Z.live = "1");
    const Ae = await Ve(() => It.screen(e(oe).name, Z));
    _(l, Ae?.rows ?? [], !0), _(x, !1);
  }
  let it = !1;
  Tt(() => {
    e(s), e(a), rn(() => {
      _(i, null), _(c, null), _(o, null), P(), e(a) === "triage" && (tt(), qe.now(), it || (it = !0, rt()));
    });
  }), Tt(() => {
    e(o), rn(() => {
      e(a) === "triage" && (P(), tt());
    });
  });
  async function Ze() {
    await Ve(
      async () => {
        _(q, await It.facets(), !0);
      },
      Ze
    );
  }
  En(Ze), Tt(() => {
    if (!e(q)) return;
    const S = e(q).stacking?.levels ?? [];
    rn(() => {
      const Z = xv(e(O), S);
      Z !== e(O) && _(O, il(Z), !0);
    });
  });
  function L(S, Z) {
    _(D, { ...e(D), [S]: Z }, !0);
  }
  function F(S) {
    if (e(oe).sheet !== !1) {
      if (e(oe).drill && !e(o)) {
        _(i, S.key, !0), _(
          c,
          {
            ...e(oe).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, S.key, !0), qe();
        return;
      }
      _(i, S.key, !0), _(
        c,
        {
          ...e(oe).toRule(S, e(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), qe();
    }
  }
  function ie(S, Z, Ae) {
    const et = new Set(e(u)), mt = !et.has(S.key), ln = Ae && e(d) !== null ? e(l).findIndex((Pt) => Pt.key === e(d)) : -1, [mn, Dt] = ln < 0 ? [Z, Z] : ln < Z ? [ln, Z] : [Z, ln];
    for (let Pt = mn; Pt <= Dt; Pt++)
      mt ? et.add(e(l)[Pt].key) : et.delete(e(l)[Pt].key);
    _(u, et, !0), _(d, S.key, !0);
  }
  function P() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function te(S) {
    _(c, S, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), qe();
  }
  function ue(S = !1) {
    _(c, null), _(i, null), S && _(o, null), qe.now();
  }
  async function ae() {
    _(
      y,
      !0
      // the distinct-content number now says so on its face
    ), pu(N), await tt(), qe.now();
  }
  async function Ce() {
    if (!e(c)) return;
    _(w, !0);
    const S = e(c).at === "end" ? void 0 : 0, Z = await Ve(() => It.addRule(
      {
        column: e(c).column,
        op: e(c).op,
        value: e(c).value,
        decision: e(c).decision ?? "exclude",
        note: `screen ${e(oe).id} ${e(oe).title}`
      },
      S
    ));
    _(w, !1), Z && (_(c, null), _(i, null), await ae());
  }
  async function U() {
    const S = e(Pe);
    if (!S.length) {
      P();
      return;
    }
    _(w, !0);
    for (const Z of S)
      if (!await Ve(() => It.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${e(oe).id} ${e(oe).title}`
      }))) break;
    _(w, !1), P(), _(c, null), _(i, null), await ae();
  }
  async function be(S) {
    if (!S || bo(e(Oe), S)) return;
    _(w, !0);
    const Z = await Ve(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${e(oe).id} ${e(oe).title}`
    }));
    _(w, !1), Z && await ae();
  }
  const Xe = (S) => be(Di(S.p ?? "")), Be = (S) => be(S.key);
  async function Le(S) {
    _(w, !0), await Ve(() => It.deleteRule(S.id)), _(w, !1), await ae();
  }
  async function je(S, Z) {
    _(w, !0), await Ve(() => It.moveRule(S.id, Z)), _(w, !1), await ae();
  }
  async function We() {
    await Ve(async () => {
      _(q, await It.facets(), !0);
    });
  }
  async function nt(S, Z) {
    const Ae = await Ve(() => It.override(S.s, Z));
    return Ae ? (_(y, !0), qe(), Ae.decision) : S.o ?? null;
  }
  async function st(S) {
    if (e(a) !== "grid") return It.page(e(c), S);
    const Z = e(Fe), Ae = S ? 1e3 : 200, et = await ke(It.photos({ limit: Ae, ...e(ye), ...S || {} }));
    return e(me).length && Z === e(Fe) && _(me, ip(e(me), et.photos.map(Ur)), !0), et;
  }
  const lt = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Me(S, Z, Ae, et = !1) {
    if (e(a) === "grid") {
      if (e(ce) && !e(ve)) {
        if (et && e($) !== null) {
          const mt = e(de)?.itemsBetween(e($), Ae) ?? [];
          _(me, Ms(e(me), mt.map(Ur), !ot(S)), !0);
        } else
          _(me, _l(e(me), Ur(S)), !0);
        _($, Ae, !0);
        return;
      }
      Ge(S, Z, Ae);
      return;
    }
    Ve(() => It.revealOrigin(S.id));
  }
  function Ge(S, Z, Ae) {
    _(
      W,
      {
        name: S.k ?? null,
        frames: lt(S),
        cover: S.id,
        origin: Z && Qp(Z),
        prints: Z ? $p(Z) : /* @__PURE__ */ new Map(),
        at: Ae,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ot = (S) => e(me).some((Z) => Z.key === rs(S));
  function wt(S, Z) {
    Ee = {
      from: e(me),
      adding: S === null || !ot(S)
    }, Z !== null && _($, Z, !0);
  }
  function _t(S) {
    _(me, Ms(Ee.from, S.map(Ur), Ee.adding), !0);
  }
  function Wt() {
    Ee = null;
  }
  function Ut() {
    _(me, [], !0), _($, null);
  }
  function sn() {
    const S = e(me);
    Ut(), !(S.length < 2) && vt("Selection cleared", {
      undo: () => {
        _(ce, !0), _(me, S, !0);
      }
    });
  }
  function Lt(S, Z) {
    _(ce, !0), _(me, _l(e(me), Ur(S)), !0), _($, Z, !0);
  }
  async function Ot(S, Z = !1) {
    const Ae = e(Fe), { from: et, items: mt } = await e(de)?.dayAround(S) ?? { from: S, items: [] };
    !mt.length || Ae !== e(Fe) || (_(ce, !0), _(me, Ms(e(me), mt.map(Ur), Z || !mt.every(ot)), !0), _($, et, !0));
  }
  function At(S, Z, Ae) {
    Ae || e(ce) ? Ot(Z) : S && un({ day: S }, Z);
  }
  const Rt = /* @__PURE__ */ I(() => e(W) !== null && Cs(e(W).at, -1, e(we).count, e(we).exhausted) !== null), ne = /* @__PURE__ */ I(() => e(W) !== null && Cs(e(W).at, 1, e(we).count, e(we).exhausted) !== null), ze = 120;
  let He = !1, pt = 0;
  async function Bt(S, Z = !1) {
    const Ae = performance.now();
    if (!e(W) || He || Z && Ae - pt < ze) return;
    const et = Cs(e(W).at, S, e(we).count, e(we).exhausted);
    if (et !== null) {
      pt = Ae, He = !0;
      try {
        const mt = await e(ee)?.walkTo(et);
        if (!mt || !e(W)) return;
        Ge(mt.item, mt.tile, et), e(W).still = !0;
      } finally {
        He = !1;
      }
    }
  }
  Tt(() => {
    const S = e(W)?.at;
    if (S === void 0) return;
    const Z = setTimeout(
      () => {
        for (const Ae of [S + 1, S - 1]) {
          const et = Ae >= 0 && Ae < e(we).count ? e(ee)?.tileAt(Ae)?.item : null;
          et && (new Image().src = `/d/${et.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Z);
  });
  async function on() {
    const S = e(W)?.at ?? null;
    _(W, null), await Ar(), S !== null && e(ee)?.focusTile(S);
  }
  function Mn(S) {
    Ve(() => It.revealPhoto(S.id));
  }
  let Cn = /* @__PURE__ */ G(!1);
  async function M(S) {
    if (e(Cn)) return !1;
    _(Cn, !0);
    try {
      return await Ve(async () => (await It.fixStack(S), !0)) ? (e(
        ve
        // hidden, so it waits until it is shown
      ) && e(de)?.refresh(), await e(ee)?.refresh(), !0) : !1;
    } finally {
      _(Cn, !1);
    }
  }
  async function B(S, Z) {
    const { frames: Ae, cover: et, taken: mt } = e(W), ln = S === "cover" ? sh(Ae, Z) : S === "remove" ? oh(Z) : lh(Ae, mt);
    if (!await M(ln) || (vt(S === "reset" && Ae.length === 1 ? "Put back in its stack" : K[S]), !e(W))) return;
    const mn = S === "remove" ? Ae.filter((Ln) => Ln.id !== Z.id) : Ae, Dt = S === "cover" ? Z : mn.find((Ln) => Ln.id === et) ?? mn[0], Pt = await e(ee)?.indexOf(Dt.id) ?? -1;
    if (!e(W)) return;
    if (Pt < 0) {
      _(W, null);
      return;
    }
    const { item: _n, tile: yr } = e(ee).tileAt(Pt);
    Ge(_n, yr, Pt), e(W).still = !0, e(W).taken = S === "remove" ? [...mt, Z.s] : S === "reset" ? [] : mt;
  }
  const K = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function X() {
    const [S] = e(me)[0].ids, { photos: Z } = e(Te);
    if (!await M(ah(e(me)))) return;
    Ut(), vt(`Stacked ${dt(Z)} photos`);
    const Ae = await e(de)?.indexOf(S) ?? -1;
    Ae >= 0 && e(de).flash(Ae);
  }
  function fe(S, Z, Ae, et, mt) {
    _(Se, { item: S, tile: Z, at: Ae, x: et, y: mt }, !0);
  }
  function _e() {
    const S = e(Se)?.at ?? null;
    _(Se, null), S !== null && e(ee)?.focusTile(S);
  }
  function Ue({ item: S, tile: Z, at: Ae }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ge(S, Z, Ae)
      },
      ...e(ve) ? [] : [
        {
          label: "Same day",
          run: () => un({ photo: S.id }, Ae)
        }
      ],
      { label: "Show in folder", run: () => Mn(S) },
      ...e(ve) ? [] : [
        {
          label: ot(S) ? "Deselect" : "Select",
          run: () => Lt(S, Ae)
        }
      ],
      ...!e(ve) && e(j) && e(Q) !== "off" ? [{ label: "Select whole day", run: () => Ot(Ae, !0) }] : []
    ];
  }
  const xt = (S) => It.day({ photo: S, ...e(le) }).catch(() => null), qt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Ht(S, Z) {
    const Ae = await Ve(() => It.day({ ...S, ...e(le) }), Z);
    return Ae && !Ae.day && vt("That photo has no date, so it is not in any day"), Ae?.day ? Ae : null;
  }
  let Gt = null;
  async function un(S, Z) {
    const Ae = await Ht(S, () => un(S, Z));
    if (!Ae || e(ve)) return;
    const et = S.photo ?? null;
    _(W, null), Gt = Z, history.pushState({ photo: et, entered: !0 }, "", qt(Ae.day)), _(ve, { ...Ae, photo: et }, !0);
  }
  async function wr(S) {
    const Z = await Ht({ day: S }, () => wr(S));
    !Z || !e(ve) || (history.replaceState({ ...history.state, photo: null }, "", qt(Z.day)), _(ve, { ...Z, photo: null }, !0));
  }
  function da() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", qt(null)), gt();
  }
  async function gt() {
    _(W, null), _(Se, null), e(ve) && (_(ve, null), await Ar(), Gt !== null && e(de)?.flash(Gt), Gt = null);
  }
  async function Xt() {
    const S = new URLSearchParams(location.search).get("day"), Z = S ? await Ht({ day: S }, Xt) : null;
    if (!Z) {
      gt();
      return;
    }
    _(W, null), _(Se, null), _(ve, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  En(Xt), Tt(() => {
    const S = e(ve)?.photo, Z = e(ge);
    !S || !Z || rn(async () => {
      const Ae = await Z.indexOf(S);
      Ae < 0 || e(ve)?.photo !== S || (await Z.walkTo(Ae), Z.flash(Ae));
    });
  });
  const La = (S) => ke(It.photos({ limit: 500, ...e(he), ...S || {} }));
  async function Na() {
    const { photos: S } = e(Te);
    try {
      await navigator.clipboard.writeText(fp(
        {
          stacking: e(O),
          sort: e(H),
          filters: e(D)
        },
        e(me)
      )), vt(`Copied the ${S === 1 ? "id" : "ids"} of ${dt(S)} ${S === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        E,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Wi(S) {
    S.key !== "Escape" || e(a) !== "grid" || e(W) || e(Se) || document.querySelector(".popover") || (e(ve) ? da() : e(me).length ? sn() : _(ce, !1));
  }
  Tt(() => {
    document.title = e(ve) ? `${Er(e(ve).day)} · Photos` : e(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var xo = n1();
  bt("popstate", an, Xt), bt("keydown", an, Wi, !0);
  var ko = Qe(xo);
  {
    var Ui = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => e(j) ? e(Q) : null), Ae = /* @__PURE__ */ I(() => e(O).on && e(me).length > 1 ? X : null);
        Zv(S, {
          get facets() {
            return e(q);
          },
          get filters() {
            return e(D);
          },
          get sort() {
            return e(H);
          },
          get dates() {
            return e(Z);
          },
          get stacking() {
            return e(O);
          },
          get total() {
            return e(we).total;
          },
          get tiles() {
            return e(we).tiles;
          },
          get stacked() {
            return e(we).stacked;
          },
          get loading() {
            return e(we).loading;
          },
          get day() {
            return e(ve);
          },
          onday: wr,
          onleaveday: da,
          get selecting() {
            return e(ce);
          },
          get selectedTally() {
            return e(Te);
          },
          onfilter: L,
          onsort: (et) => _(H, et, !0),
          ondates: (et) => _(Q, dd(et), !0),
          onstack: (et) => _(O, il(et), !0),
          onclear: () => _(D, {}, !0),
          onselecting: (et) => {
            _(ce, et, !0), et || sn();
          },
          oncopy: Na,
          get onstackthese() {
            return e(Ae);
          },
          get fixing() {
            return e(Cn);
          },
          ondeselect: sn,
          ontriage: () => _(a, "triage")
        });
      }
    };
    V(ko, (S) => {
      e(a) === "grid" && S(Ui);
    });
  }
  var So = p(ko, 2);
  {
    var Gi = (S) => {
      Dg(S, {});
    };
    V(So, (S) => {
      r && S(Gi);
    });
  }
  var ds = p(So, 2);
  let Eo;
  var Mo = f(ds);
  {
    var Xi = (S) => {
      var Z = Wg(), Ae = f(Z), et = p(Ae, 4);
      ct(et, 21, () => sl, jn, (nn, bn, Qn) => {
        var Nt = jg();
        let wn;
        var Hn = f(Nt), ur = f(Hn), Qt = p(Hn, 1, !0);
        z(() => {
          wn = Ie(Nt, 1, "nav svelte-1n46o8q", null, wn, { on: Qn === e(s) }), pe(Nt, "aria-current", Qn === e(s) ? "page" : void 0), C(ur, e(bn).id), C(Qt, e(bn).title);
        }), J("click", Nt, () => _(s, Qn, !0)), k(nn, Nt);
      });
      var mt = p(et, 2);
      {
        var ln = (nn) => {
          var bn = zg(), Qn = f(bn);
          z(() => C(Qn, e(oe).picker)), k(nn, bn);
        };
        V(mt, (nn) => {
          e(oe).picker && nn(ln);
        });
      }
      var mn = p(mt, 2);
      {
        var Dt = (nn) => {
          var bn = Kg(), Qn = Qe(bn);
          {
            var Nt = (Qt) => {
              var dn = Hg(), fn = f(dn);
              {
                var Yn = (er) => {
                  var tr = Fg(), vn = Qe(tr), nr = /* @__PURE__ */ I(() => ue.bind(null, !0)), fa = p(vn, 2), va = f(fa);
                  z(() => C(va, `in ${e(o) ?? ""}`)), J("click", vn, function(...ha) {
                    e(nr)?.apply(this, ha);
                  }), k(er, tr);
                }, $n = (er) => {
                  var tr = qg(), vn = Qe(tr), nr = f(vn), fa = p(vn, 2);
                  {
                    var va = (ha) => {
                      var oc = Bg();
                      k(ha, oc);
                    };
                    V(fa, (ha) => {
                      e(l)[0]?.scope === "whole inventory" && ha(va);
                    });
                  }
                  z(() => C(nr, e(oe).relive)), J("click", vn, () => tt(!0)), k(er, tr);
                };
                V(fn, (er) => {
                  e(oe).drill && e(o) ? er(Yn) : er($n, -1);
                });
              }
              k(Qt, dn);
            };
            V(Qn, (Qt) => {
              (e(oe).drill && e(o) || e(oe).relive) && Qt(Nt);
            });
          }
          var wn = p(Qn, 2);
          {
            var Hn = (Qt) => {
              var dn = Yg();
              k(Qt, dn);
            };
            V(wn, (Qt) => {
              e(x) && Qt(Hn);
            });
          }
          var ur = p(wn, 2);
          {
            let Qt = /* @__PURE__ */ I(() => e(h)?.rules ?? []);
            dg(ur, {
              get rows() {
                return e(l);
              },
              get screen() {
                return e(oe);
              },
              get root() {
                return e(o);
              },
              get checked() {
                return e(u);
              },
              get rules() {
                return e(Qt);
              },
              get picked() {
                return e(i);
              },
              onpick: F,
              oncheck: ie
            });
          }
          k(nn, bn);
        };
        V(mn, (nn) => {
          e(Re) && nn(Dt);
        });
      }
      var Pt = p(mn, 2);
      {
        var _n = (nn) => {
          Tg(nn, {
            get root() {
              return la;
            },
            get version() {
              return e(N);
            },
            get excludedDirs() {
              return e(Oe);
            },
            get picked() {
              return e(i);
            },
            get busy() {
              return e(w);
            },
            onload: (bn) => Ve(() => It.tree(bn)),
            onpick: F,
            onexclude: Be
          });
        };
        V(Pt, (nn) => {
          e(oe).tree && nn(_n);
        });
      }
      var yr = p(Pt, 2);
      {
        let nn = /* @__PURE__ */ I(() => e(h)?.rules ?? []), bn = /* @__PURE__ */ I(() => e(h)?.unmatched ?? null);
        lp(yr, {
          get rules() {
            return e(nn);
          },
          get unmatched() {
            return e(bn);
          },
          get busy() {
            return e(w);
          },
          ondelete: Le,
          onmove: je
        });
      }
      var Ln = p(yr, 2);
      Qh(Ln, { oncomplete: We }), J("click", Ae, () => _(a, "grid")), k(S, Z);
    };
    V(Mo, (S) => {
      e(a) === "triage" && S(Xi);
    });
  }
  var Vi = p(Mo, 2), To = f(Vi);
  {
    var Ji = (S) => {
      var Z = Zg(), Ae = Qe(Z), et = f(Ae), mt = p(Ae, 2), ln = f(mt), mn = p(mt, 2);
      iv(mn, {
        get counts() {
          return e(h);
        },
        get files() {
          return e(g);
        },
        get filesAt() {
          return e(b);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(m);
        },
        onfiles: rt
      });
      var Dt = p(mn, 2);
      {
        var Pt = (Nt) => {
          qh(Nt, {});
        };
        V(Dt, (Nt) => {
          e(oe).name === "dimensions" && Nt(Pt);
        });
      }
      var _n = p(Dt, 2);
      {
        var yr = (Nt) => {
          var wn = Ug(), Hn = f(wn), ur = f(Hn), Qt = p(Hn, 2), dn = f(Qt);
          {
            var fn = (vn) => {
              var nr = $t("Already excluded.");
              k(vn, nr);
            }, Yn = (vn) => {
              var nr = $t();
              z(
                (fa, va) => C(nr, `Saves ${fa ?? ""} exclude ${e(Pe).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${va ?? ""}`),
                [
                  () => dt(e(Pe).length),
                  () => e(Pe).length < e(u).size ? ` ${dt(e(u).size - e(Pe).length)} already excluded.` : ""
                ]
              ), k(vn, nr);
            };
            V(dn, (vn) => {
              e(Pe).length ? vn(Yn, -1) : vn(fn);
            });
          }
          var $n = p(Qt, 2), er = f($n), tr = p($n, 2);
          z(
            (vn, nr) => {
              C(ur, `${vn ?? ""} ticked`), $n.disabled = e(w) || !e(Pe).length, C(er, nr), tr.disabled = e(w);
            },
            [
              () => dt(e(u).size),
              () => e(w) ? "Saving…" : `Exclude ${dt(e(Pe).length)}`
            ]
          ), J("click", $n, U), J("click", tr, P), k(Nt, wn);
        };
        V(_n, (Nt) => {
          e(u).size && Nt(yr);
        });
      }
      var Ln = p(_n, 2);
      {
        let Nt = /* @__PURE__ */ I(() => e(v) === e(c) ? e(h) : null);
        np(Ln, {
          get candidate() {
            return e(c);
          },
          get screen() {
            return e(oe);
          },
          get saving() {
            return e(w);
          },
          get counts() {
            return e(Nt);
          },
          get busy() {
            return e(m);
          },
          onedit: te,
          onconfirm: Ce,
          onclear: ue
        });
      }
      var nn = p(Ln, 2);
      {
        var bn = (Nt) => {
          var wn = Gg(), Hn = f(wn), ur = f(Hn);
          {
            var Qt = (fn) => {
              var Yn = $t("No kept files match.");
              k(fn, Yn);
            }, dn = (fn) => {
              var Yn = $t();
              z(($n) => C(Yn, `${$n ?? ""} files${e(T).loading ? " · loading…" : ""}`), [() => dt(e(T).total ?? e(T).count)]), k(fn, Yn);
            };
            V(ur, (fn) => {
              e(T).exhausted && !e(T).count ? fn(Qt) : fn(dn, -1);
            });
          }
          k(Nt, wn);
        }, Qn = (Nt) => {
          var wn = Jg(), Hn = f(wn);
          {
            var ur = (dn) => {
              var fn = Xg();
              k(dn, fn);
            }, Qt = (dn) => {
              var fn = Vg(), Yn = Qe(fn), $n = f(Yn), er = p(Yn, 2), tr = f(er);
              z(() => {
                C($n, `${e(oe).prompt ?? ""} on the left`), C(tr, `Its files appear here${e(oe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(dn, fn);
            };
            V(Hn, (dn) => {
              e(oe).sheet === !1 ? dn(ur) : dn(Qt, -1);
            });
          }
          k(Nt, wn);
        };
        V(nn, (Nt) => {
          e(De) ? Nt(bn) : Nt(Qn, -1);
        });
      }
      z(() => {
        C(et, e(oe).title), C(ln, e(oe).blurb);
      }), k(S, Z);
    };
    V(To, (S) => {
      e(a) === "triage" && S(Ji);
    });
  }
  var Ao = p(To, 2);
  {
    var Zi = (S) => {
      var Z = Jn(), Ae = Qe(Z);
      Hs(Ae, () => e(a), (et) => {
        {
          let mt = /* @__PURE__ */ I(() => e(a) === "grid" ? null : e(h)?.page_paths ?? null), ln = /* @__PURE__ */ I(() => e(a) === "triage"), mn = /* @__PURE__ */ I(() => e(a) === "grid" && e(ce)), Dt = /* @__PURE__ */ I(() => e(a) === "grid" ? e(Y) : "plain"), Pt = /* @__PURE__ */ I(() => !e(ve)), _n = /* @__PURE__ */ I(() => e(a) === "grid" && e(j) ? e(H) : null), yr = /* @__PURE__ */ I(() => e(a) === "grid" ? fe : null);
          gn(
            Al(et, {
              get key() {
                return e(Fe);
              },
              fetchPage: st,
              get total() {
                return e(mt);
              },
              get triage() {
                return e(ln);
              },
              get excludedDirs() {
                return e(Oe);
              },
              get selecting() {
                return e(mn);
              },
              get selectedKeys() {
                return e(xe);
              },
              get look() {
                return e(Dt);
              },
              get active() {
                return e(Pt);
              },
              get dated() {
                return e(_n);
              },
              get dates() {
                return e(Q);
              },
              onDay: At,
              get onMenu() {
                return e(yr);
              },
              onActivate: Me,
              onOverride: nt,
              onExcludeFolder: Xe,
              onSweepStart: wt,
              onSweepMove: _t,
              onSweepEnd: Wt,
              onState: (Ln) => _(T, { ...e(T), ...Ye(Ln) }, !0)
            }),
            (Ln) => _(de, Ln, !0),
            () => e(de)
          );
        }
      }), k(S, Z);
    };
    V(Ao, (S) => {
      (e(De) || e(a) === "grid") && S(Zi);
    });
  }
  var Ro = p(Ao, 2);
  {
    var Qi = (S) => {
      var Z = t1(), Ae = f(Z);
      {
        var et = (Dt) => {
          var Pt = Qg(), _n = p(Qe(Pt), 2);
          J("click", _n, da), k(Dt, Pt);
        }, mt = (Dt) => {
          var Pt = $g(), _n = p(Qe(Pt), 2);
          J("click", _n, () => _(D, {}, !0)), k(Dt, Pt);
        }, ln = /* @__PURE__ */ I(() => Object.values(e(D)).some((Dt) => Dt.length)), mn = (Dt) => {
          var Pt = e1(), _n = p(Qe(Pt), 2);
          J("click", _n, () => location.assign("/add")), k(Dt, Pt);
        };
        V(Ae, (Dt) => {
          e(ve) ? Dt(et) : e(ln) ? Dt(mt, 1) : Dt(mn, -1);
        });
      }
      k(S, Z);
    };
    V(Ro, (S) => {
      e(a) === "grid" && e(we).total === 0 && !e(we).loading && S(Qi);
    });
  }
  var $i = p(Ro, 2);
  {
    var ec = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => JSON.stringify(e(he)));
        gn(
          Al(S, {
            get key() {
              return e(Z);
            },
            fetchPage: La,
            get look() {
              return e(Y);
            },
            onMenu: fe,
            onActivate: Me,
            onState: (Ae) => _(re, { ...e(re), ...Ye(Ae) }, !0)
          }),
          (Ae) => _(ge, Ae, !0),
          () => e(ge)
        );
      }
    };
    V($i, (S) => {
      e(ve) && S(ec);
    });
  }
  var Po = p(ds, 2);
  {
    var tc = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => e(ve) ? null : (Ae) => un({ photo: Ae }, e(W).at));
        Dh(S, {
          get frames() {
            return e(W).frames;
          },
          get cover() {
            return e(W).cover;
          },
          get origin() {
            return e(W).origin;
          },
          get prints() {
            return e(W).prints;
          },
          get name() {
            return e(W).name;
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(Cn);
          },
          onfix: B,
          caption: xt,
          get onsameday() {
            return e(Z);
          },
          get back() {
            return e(Rt);
          },
          get forward() {
            return e(ne);
          },
          onstep: Bt,
          onreveal: Mn,
          onclose: on
        });
      }
    };
    V(Po, (S) => {
      e(W) && S(tc);
    });
  }
  var Co = p(Po, 2);
  {
    var nc = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => Ue(e(Se)));
        Ei(S, {
          get x() {
            return e(Se).x;
          },
          get y() {
            return e(Se).y;
          },
          get items() {
            return e(Z);
          },
          onclose: _e
        });
      }
    };
    V(Co, (S) => {
      e(Se) && S(nc);
    });
  }
  var Lo = p(Co, 2);
  let No;
  var Oo = f(Lo);
  {
    var rc = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => e(E)?.text), Ae = /* @__PURE__ */ I(() => e(E)?.retries.size ? { label: "Try again", run: at } : null);
        Rl(S, {
          error: !0,
          get text() {
            return e(Z);
          },
          get action() {
            return e(Ae);
          },
          onclose: () => _(E, null)
        });
      }
    };
    V(Oo, (S) => {
      e(E) && S(rc);
    });
  }
  var ac = p(Oo, 2);
  {
    var sc = (S) => {
      var Z = Jn(), Ae = Qe(Z);
      Hs(Ae, () => e(R), (et) => {
        {
          let mt = /* @__PURE__ */ I(() => e(R)?.text), ln = /* @__PURE__ */ I(() => e(R)?.undo ? { label: "Undo", run: e(R).undo } : null);
          Rl(et, {
            get text() {
              return e(mt);
            },
            get action() {
              return e(ln);
            },
            onclose: () => _(R, null)
          });
        }
      }), k(S, Z);
    };
    V(ac, (S) => {
      e(R) && S(sc);
    });
  }
  z(() => {
    Eo = Ie(ds, 1, "shell", null, Eo, { bare: e(a) === "grid" }), No = Ie(Lo, 1, "status", null, No, {
      beside: e(a) === "triage",
      above: e(a) === "grid" && (e(W) || e(ce) && !e(ve))
    });
  }), k(t, xo), Et();
}
Ct(["click"]);
af();
mo();
Ou(location.pathname === "/add" ? rv : r1, { target: document.getElementById("app") });
