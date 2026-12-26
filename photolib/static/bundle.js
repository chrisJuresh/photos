var no = Array.isArray, ic = Array.prototype.indexOf, Ua = Array.prototype.includes, ss = Array.from, cc = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, uc = Object.getOwnPropertyDescriptors, dc = Object.prototype, fc = Array.prototype, Cl = Object.getPrototypeOf, Do = Object.isExtensible;
function vc(e) {
  return typeof e == "function";
}
const pn = () => {
};
function hc(e) {
  for (var n = 0; n < e.length; n++)
    e[n]();
}
function Ll() {
  var e, n, r = new Promise((a, s) => {
    e = a, n = s;
  });
  return { promise: r, resolve: e, reject: n };
}
function pc(e, n, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : e;
}
function Dr(e, n) {
  if (Array.isArray(e))
    return e;
  if (n === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === n) break;
  return r;
}
const tn = 2, ta = 4, os = 8, Ol = 1 << 24, jn = 16, Bn = 32, mr = 64, Os = 128, Fn = 512, Jt = 1024, Zt = 2048, Zn = 4096, gn = 8192, An = 16384, Yr = 32768, Ns = 1 << 25, Mr = 65536, Ga = 1 << 17, gc = 1 << 18, ca = 1 << 19, mc = 1 << 20, ar = 1 << 25, qr = 65536, Xa = 1 << 21, $r = 1 << 22, Sr = 1 << 23, jr = Symbol("$state"), _c = Symbol("legacy props"), bc = Symbol(""), Nl = Symbol("attributes"), Is = Symbol("class"), Ds = Symbol("style"), js = Symbol("text"), qa = Symbol("form reset"), Aa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), wc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function yc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function xc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function kc(e, n, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Sc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ec() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Mc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Tc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ac(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Rc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Pc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Cc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Lc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Oc = 1, Nc = 2, Il = 4, Ic = 8, Dc = 16, jc = 1, zc = 4, Fc = 8, Bc = 16, qc = 1, Hc = 2, Yc = 4, Dl = 1, Kc = 2, Vt = Symbol("uninitialized"), Wc = "http://www.w3.org/1999/xhtml";
function Uc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Gc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Xc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function jl(e) {
  return e === this.v;
}
function Vc(e, n) {
  return e != e ? n == n : e !== n || e !== null && typeof e == "object" || typeof e == "function";
}
function zl(e) {
  return !Vc(e, this.v);
}
let un = null;
function na(e) {
  un = e;
}
function kt(e, n = !1, r) {
  un = {
    p: un,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ft
    ),
    l: null
  };
}
function St(e) {
  var n = (
    /** @type {ComponentContext} */
    un
  ), r = n.e;
  if (r !== null) {
    n.e = null;
    for (var a of r)
      ri(a);
  }
  return e !== void 0 && (n.x = e), n.i = !0, un = n.p, e ?? /** @type {T} */
  {};
}
function Fl() {
  return !0;
}
let Nr = [];
function Bl() {
  var e = Nr;
  Nr = [], hc(e);
}
function Xn(e) {
  if (Nr.length === 0 && !Sa) {
    var n = Nr;
    queueMicrotask(() => {
      n === Nr && Bl();
    });
  }
  Nr.push(e);
}
function Jc() {
  for (; Nr.length > 0; )
    Bl();
}
function ql(e) {
  var n = ft;
  if (n === null)
    return pt.f |= Sr, e;
  if ((n.f & Yr) === 0 && (n.f & ta) === 0)
    throw e;
  kr(e, n);
}
function kr(e, n) {
  if (!(n !== null && (n.f & An) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Os) !== 0) {
        if ((n.f & Yr) === 0)
          throw e;
        try {
          n.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      n = n.parent;
    }
    throw e;
  }
}
const Zc = -7169;
function zt(e, n) {
  e.f = e.f & Zc | n;
}
function ro(e) {
  (e.f & Fn) !== 0 || e.deps === null ? zt(e, Jt) : zt(e, Zn);
}
function Hl(e) {
  if (e !== null)
    for (const n of e)
      (n.f & tn) === 0 || (n.f & qr) === 0 || (n.f ^= qr, Hl(
        /** @type {Derived} */
        n.deps
      ));
}
function Yl(e, n, r) {
  (e.f & Zt) !== 0 ? n.add(e) : (e.f & Zn) !== 0 && r.add(e), Hl(e.deps), zt(e, Jt);
}
let Ia = !1;
function Qc(e) {
  var n = Ia;
  try {
    return Ia = !1, [e(), Ia];
  } finally {
    Ia = n;
  }
}
function Kl(e, n) {
  {
    const r = document.body;
    e.autofocus = !0, Xn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let jo = !1;
function $c() {
  jo || (jo = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            n[qa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function eu(e, n, r, a = !0) {
  a && r();
  for (var s of n)
    e.addEventListener(s, r);
  Pa(() => {
    for (var o of n)
      e.removeEventListener(o, r);
  });
}
function cr(e) {
  var n = pt, r = ft;
  qn(null), or(null);
  try {
    return e();
  } finally {
    qn(n), or(r);
  }
}
function tu(e, n, r, a = r) {
  e.addEventListener(n, () => cr(r));
  const s = (
    /** @type {any} */
    e[qa]
  );
  s ? e[qa] = () => {
    s(), a(!0);
  } : e[qa] = () => a(!0), $c();
}
function nu(e) {
  let n = 0, r = Hr(0), a;
  return () => {
    io() && (t(r), ls(() => (n === 0 && (a = rn(() => e(() => Ea(r)))), n += 1, () => {
      Xn(() => {
        n -= 1, n === 0 && (a?.(), a = void 0, Ea(r));
      });
    })));
  };
}
var ru = Mr | ca;
function au(e, n, r, a) {
  new su(e, n, r, a);
}
class su {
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
  #_ = nu(() => (this.#d = Hr(this.#p), () => {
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
      l.b = this, l.f |= Os, a(o);
    }, this.parent = /** @type {Effect} */
    ft.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ca(() => {
      this.#v();
    }, ru);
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
    Xn(s), r && (this.#i = Dn(() => {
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
        Xc();
        return;
      }
      r = !0, a && Lc(), this.#i !== null && Fr(this.#i, () => {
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
    n && (this.is_pending = !0, this.#n = Dn(() => n(this.#e)), Xn(() => {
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
        uo(this.#o, n);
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
    Yl(n, this.#f, this.#g);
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
    var r = ft, a = pt, s = un;
    or(this.#a), qn(this.#a), na(this.#a.ctx);
    try {
      return Tr.ensure(), n();
    } catch (o) {
      return ql(o), null;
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
    this.#k(n, r), this.#p += n, !(!this.#d || this.#u) && (this.#u = !0, Xn(() => {
      this.#u = !1, this.#d && ra(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#_(), t(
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
            i.b = this, i.f |= Os, r(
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
    Xn(() => {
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
function ou(e, n, r, a) {
  const s = Ma;
  var o = e.filter((g) => !g.settled), l = n.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    ft
  ), c = lu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & An) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (b) {
        kr(b, i);
      }
      Va();
    }
  }
  var h = Wl();
  if (r.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ iu(g))).then(d).catch((g) => kr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Va();
  }) : v();
}
function lu() {
  var e = (
    /** @type {Effect} */
    ft
  ), n = pt, r = un, a = (
    /** @type {Batch} */
    ut
  );
  return function(o = !0) {
    or(e), qn(n), na(r), o && (e.f & An) === 0 && (a?.activate(), a?.apply());
  };
}
function Va(e = !0) {
  or(null), qn(null), na(null), e && ut?.deactivate();
}
function Wl() {
  var e = (
    /** @type {Effect} */
    ft
  ), n = e.b, r = (
    /** @type {Batch} */
    ut
  ), a = !!n?.is_rendered();
  return n?.update_pending_count(1, r), r.increment(a, e), () => {
    n?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ma(e) {
  var n = tn | Zt;
  return ft !== null && (ft.f |= ca), {
    ctx: un,
    deps: null,
    effects: null,
    equals: jl,
    f: n,
    fn: e,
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
function iu(e, n, r) {
  let a = (
    /** @type {Effect | null} */
    ft
  );
  a === null && xc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Hr(
    /** @type {V} */
    Vt
  ), l = !pt, i = /* @__PURE__ */ new Set();
  return Su(() => {
    var c = (
      /** @type {Effect} */
      ft
    ), u = Ll();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Aa && u.reject(g);
      }).finally(Va);
    } catch (g) {
      u.reject(g), Va();
    }
    var d = (
      /** @type {Batch} */
      ut
    );
    if (l) {
      if ((c.f & Yr) !== 0)
        var h = Wl();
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
  }), Pa(() => {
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
function I(e) {
  const n = /* @__PURE__ */ Ma(e);
  return ii(n), n;
}
// @__NO_SIDE_EFFECTS__
function ao(e) {
  const n = /* @__PURE__ */ Ma(e);
  return n.equals = zl, n;
}
function cu(e) {
  var n = e.effects;
  if (n !== null) {
    e.effects = null;
    for (var r = 0; r < n.length; r += 1)
      Sn(
        /** @type {Effect} */
        n[r]
      );
  }
}
function so(e) {
  var n, r = ft, a = e.parent;
  if (!_r && a !== null && e.v !== Vt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (An | gn)) !== 0)
    return Uc(), e.v;
  or(a);
  try {
    e.f &= ~qr, cu(e), n = fi(e);
  } finally {
    or(r);
  }
  return n;
}
function Ul(e) {
  var n = so(e);
  if (!e.equals(n) && (e.wv = ui(), (!ut?.is_fork || e.deps === null) && (ut !== null ? (ut.capture(e, n, !0), zs?.capture(e, n, !0)) : e.v = n, e.deps === null))) {
    zt(e, Jt);
    return;
  }
  _r || (Vn !== null ? (io() || ut?.is_fork) && Vn.set(e, n) : ro(e));
}
function uu(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && cr(() => {
        n.ac.abort(Aa), n.ac = null;
      }), n.fn !== null && (n.teardown = pn), Ta(n, 0), co(n));
}
function Gl(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      n.teardown && n.fn !== null && aa(n);
}
let vs = null, Kr = null, ut = null, zs = null, Vn = null, Fs = null, Sa = !1, hs = !1, Vr = null, Ha = null;
var zo = 0;
let du = 1;
class Tr {
  id = du++;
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
    Kr === null ? vs = Kr = this : (Kr.#t = this, this.#r = Kr), Kr = this;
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
    this.#e = !0, zo++ > 1e3 && (this.#h(), vu());
    for (const c of this.#c)
      this.#u.delete(c), zt(c, Zt), this.schedule(c);
    for (const c of this.#u)
      zt(c, Zn), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var r = Vr = [], a = [], s = Ha = [];
    for (const c of n)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Jl(c), this.#_() || this.discard(), u;
      }
    if (ut = null, s.length > 0) {
      var o = Tr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Vr = null, Ha = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Vl(c, u);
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
    this.#l.clear(), zs = this, Fo(a), Fo(r), zs = null, this.#i?.resolve();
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
      var o = s.f, l = (o & (Bn | mr)) !== 0, i = l && (o & Jt) !== 0, c = i || (o & gn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Jt : (o & ta) !== 0 ? r.push(s) : La(s) && ((o & jn) !== 0 && this.#u.add(s), aa(s));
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
            o & ($r | jn) && !this.async_deriveds.has(l) && (this.#u.delete(l), zt(l, Zt), this.schedule(l));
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
      Yl(n[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, r, a = !1) {
    n.v !== Vt && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Sr) === 0 && (this.current.set(n, [r, a]), Vn?.set(n, r)), this.is_fork || (n.v = r);
  }
  activate() {
    ut = this;
  }
  deactivate() {
    ut = null, Vn = null;
  }
  flush() {
    try {
      hs = !0, ut = this, this.#m();
    } finally {
      zo = 0, Fs = null, Vr = null, Ha = null, hs = !1, ut = null, Vn = null, zr.clear();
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
    for (let h = vs; h !== null; h = h.#t) {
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
                (g.f & (jn | $r)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Xl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const b = this.current.get(v);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (An | gn | Ga)) === 0 && oo(v, u, i) && ((v.f & ($r | jn)) !== 0 ? (zt(v, Zt), h.schedule(v)) : h.#c.add(v));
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
    this.#d || (this.#d = !0, Xn(() => {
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
    return (this.#i ??= Ll()).promise;
  }
  static ensure() {
    if (ut === null) {
      const n = ut = new Tr();
      !hs && !Sa && Xn(() => {
        n.#e || n.flush();
      });
    }
    return ut;
  }
  apply() {
    {
      Vn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (Fs = n, n.b?.is_pending && (n.f & (ta | os | Ol)) !== 0 && (n.f & Yr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var r = n; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Vr !== null && r === ft && (pt === null || (pt.f & tn) === 0))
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
      n === null ? vs = r : n.#t = r, r === null ? Kr = n : r.#r = n, this.linked = !1;
    }
  }
}
function fu(e) {
  var n = Sa;
  Sa = !0;
  try {
    for (var r; ; ) {
      if (Jc(), ut === null)
        return (
          /** @type {T} */
          r
        );
      ut.flush();
    }
  } finally {
    Sa = n;
  }
}
function vu() {
  try {
    Tc();
  } catch (e) {
    kr(e, Fs);
  }
}
let fr = null;
function Fo(e) {
  var n = e.length;
  if (n !== 0) {
    for (var r = 0; r < n; ) {
      var a = e[r++];
      if ((a.f & (An | gn)) === 0 && La(a) && (fr = /* @__PURE__ */ new Set(), aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && si(a), fr?.size > 0)) {
        zr.clear();
        for (const s of fr) {
          if ((s.f & (An | gn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            fr.has(l) && (fr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (An | gn)) === 0 && aa(c);
          }
        }
        fr.clear();
      }
    }
    fr = null;
  }
}
function Xl(e, n, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & tn) !== 0 ? Xl(
        /** @type {Derived} */
        s,
        n,
        r,
        a
      ) : (o & ($r | jn)) !== 0 && (o & Zt) === 0 && oo(s, n, a) && (zt(s, Zt), lo(
        /** @type {Effect} */
        s
      ));
    }
}
function oo(e, n, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ua.call(n, s))
        return !0;
      if ((s.f & tn) !== 0 && oo(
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
  return r.set(e, !1), !1;
}
function lo(e) {
  ut.schedule(e);
}
function Vl(e, n) {
  if (!((e.f & Bn) !== 0 && (e.f & Jt) !== 0)) {
    (e.f & Zt) !== 0 ? n.d.push(e) : (e.f & Zn) !== 0 && n.m.push(e), zt(e, Jt);
    for (var r = e.first; r !== null; )
      Vl(r, n), r = r.next;
  }
}
function Jl(e) {
  zt(e, Jt);
  for (var n = e.first; n !== null; )
    Jl(n), n = n.next;
}
let Ja = /* @__PURE__ */ new Set();
const zr = /* @__PURE__ */ new Map();
let Zl = !1;
function Hr(e, n) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: jl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function U(e, n) {
  const r = Hr(e);
  return ii(r), r;
}
// @__NO_SIDE_EFFECTS__
function hu(e, n = !1, r = !0) {
  const a = Hr(e);
  return n || (a.equals = zl), a;
}
function _(e, n, r = !1) {
  pt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Jn || (pt.f & Ga) !== 0) && Fl() && (pt.f & (tn | jn | $r | Ga)) !== 0 && (sr === null || !sr.has(e)) && Cc();
  let a = r ? Et(n) : n;
  return ra(e, a, Ha);
}
function ra(e, n, r = null) {
  if (!e.equals(n)) {
    zr.set(e, _r ? n : e.v);
    var a = Tr.ensure();
    if (a.capture(e, n), (e.f & tn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Zt) !== 0 && so(s), Vn === null && ro(s);
    }
    e.wv = ui(), Ql(e, Zt, r), ft !== null && (ft.f & Jt) !== 0 && (ft.f & (Bn | mr)) === 0 && (Nn === null ? Tu([e]) : Nn.push(e)), !a.is_fork && Ja.size > 0 && !Zl && pu();
  }
  return n;
}
function pu() {
  Zl = !1;
  for (const e of Ja) {
    (e.f & Jt) !== 0 && zt(e, Zn);
    let n;
    try {
      n = La(e);
    } catch {
      n = !0;
    }
    n && aa(e);
  }
  Ja.clear();
}
function gu(e, n = 1) {
  var r = t(e), a = n === 1 ? r++ : r--;
  return _(e, r), a;
}
function Ea(e) {
  _(e, e.v + 1);
}
function Ql(e, n, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Zt) === 0;
      if (c && zt(l, n), (i & Ga) !== 0)
        Ja.add(
          /** @type {Effect} */
          l
        );
      else if ((i & tn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Vn?.delete(u), (i & qr) === 0 && (i & Fn && (ft === null || (ft.f & Xa) === 0) && (l.f |= qr), Ql(u, Zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & jn) !== 0 && fr !== null && fr.add(d), r !== null ? r.push(d) : lo(d);
      }
    }
}
function Et(e) {
  if (typeof e != "object" || e === null || jr in e)
    return e;
  const n = Cl(e);
  if (n !== dc && n !== fc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = no(e), s = /* @__PURE__ */ U(0), o = Br, l = (i) => {
    if (Br === o)
      return i();
    var c = pt, u = Br;
    qn(null), Ho(o);
    var d = i();
    return qn(c), Ho(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ U(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Rc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ U(u.value);
          return r.set(c, h), h;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ U(Vt));
            r.set(c, d), Ea(s);
          }
        } else
          _(u, Vt), Ea(s);
        return !0;
      },
      get(i, c, u) {
        if (c === jr)
          return e;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || Qr(i, c)?.writable) && (d = l(() => {
          var g = Et(h ? i[c] : Vt), b = /* @__PURE__ */ U(g);
          return b;
        }), r.set(c, d)), d !== void 0) {
          var v = t(d);
          return v === Vt ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = t(d));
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
            var v = d ? Et(i[c]) : Vt, g = /* @__PURE__ */ U(v);
            return g;
          }), r.set(c, u));
          var h = t(u);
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
            b !== void 0 ? _(b, Vt) : g in i && (b = l(() => /* @__PURE__ */ U(Vt)), r.set(g + "", b));
          }
        if (h === void 0)
          (!v || Qr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ U(void 0)), _(h, Et(u)), r.set(c, h));
        else {
          v = h.v !== Vt;
          var x = l(() => Et(u));
          _(h, x);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= w.v && _(w, k + 1);
          }
          Ea(s);
        }
        return !0;
      },
      ownKeys(i) {
        t(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== Vt;
        });
        for (var [u, d] of r)
          d.v !== Vt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Pc();
      }
    }
  );
}
function Bo(e) {
  try {
    if (e !== null && typeof e == "object" && jr in e)
      return e[jr];
  } catch {
  }
  return e;
}
function mu(e, n) {
  return Object.is(Bo(e), Bo(n));
}
var an, $l, ei, ti;
function _u() {
  if (an === void 0) {
    an = window, $l = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, n = Node.prototype, r = Text.prototype;
    ei = Qr(n, "firstChild").get, ti = Qr(n, "nextSibling").get, Do(e) && (e[Is] = void 0, e[Nl] = null, e[Ds] = void 0, e.__e = void 0), Do(r) && (r[js] = void 0);
  }
}
function gr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function vr(e) {
  return (
    /** @type {TemplateNode | null} */
    ei.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ra(e) {
  return (
    /** @type {TemplateNode | null} */
    ti.call(e)
  );
}
function f(e, n) {
  return /* @__PURE__ */ vr(e);
}
function Xe(e, n = !1) {
  {
    var r = /* @__PURE__ */ vr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ra(r) : r;
  }
}
function p(e, n = 1, r = !1) {
  let a = e;
  for (; n--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ra(a);
  return a;
}
function bu(e) {
  e.textContent = "";
}
function ni() {
  return !1;
}
function wu(e, n, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function yu(e) {
  ft === null && (pt === null && Mc(), Ec()), _r && Sc();
}
function xu(e, n) {
  var r = n.last;
  r === null ? n.last = n.first = e : (r.next = e, e.prev = r, n.last = e);
}
function br(e, n) {
  var r = ft;
  r !== null && (r.f & gn) !== 0 && (e |= gn);
  var a = {
    ctx: un,
    deps: null,
    nodes: null,
    f: e | Zt | Fn,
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
  if ((e & ta) !== 0)
    Vr !== null ? Vr.push(a) : Tr.ensure().schedule(a);
  else if (n !== null) {
    try {
      aa(a);
    } catch (l) {
      throw Sn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ca) === 0 && (s = s.first, (e & jn) !== 0 && (e & Mr) !== 0 && s !== null && (s.f |= Mr));
  }
  if (s !== null && (s.parent = r, r !== null && xu(s, r), pt !== null && (pt.f & tn) !== 0 && (e & mr) === 0)) {
    var o = (
      /** @type {Derived} */
      pt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function io() {
  return pt !== null && !Jn;
}
function Pa(e) {
  const n = br(os, null);
  return zt(n, Jt), n.teardown = e, n;
}
function At(e) {
  yu();
  var n = (
    /** @type {Effect} */
    ft.f
  ), r = !pt && (n & Bn) !== 0 && un !== null && !un.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      un
    );
    (a.e ??= []).push(e);
  } else
    return ri(e);
}
function ri(e) {
  return br(ta | mc, e);
}
function ku(e) {
  Tr.ensure();
  const n = br(mr | ca, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Fr(n, () => {
      Sn(n), a(void 0);
    }) : (Sn(n), a(void 0));
  });
}
function ua(e) {
  return br(ta, e);
}
function Su(e) {
  return br($r | ca, e);
}
function ls(e, n = 0) {
  return br(os | n, e);
}
function D(e, n = [], r = [], a = []) {
  ou(a, n, r, (s) => {
    br(os, () => {
      e(...s.map(t));
    });
  });
}
function Ca(e, n = 0) {
  var r = br(jn | n, e);
  return r;
}
function Dn(e) {
  return br(Bn | ca, e);
}
function ai(e) {
  var n = e.teardown;
  if (n !== null) {
    const r = _r, a = pt;
    qo(!0), qn(null);
    try {
      n.call(null);
    } finally {
      qo(r), qn(a);
    }
  }
}
function co(e, n = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && cr(() => {
      s.abort(Aa);
    });
    var a = r.next;
    (r.f & mr) !== 0 ? r.parent = null : Sn(r, n), r = a;
  }
}
function Eu(e) {
  for (var n = e.first; n !== null; ) {
    var r = n.next;
    (n.f & Bn) === 0 && Sn(n), n = r;
  }
}
function Sn(e, n = !0) {
  var r = !1;
  (n || (e.f & gc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Mu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ns, co(e, n && !r), Ta(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ai(e), e.f ^= Ns, e.f |= An;
  var s = e.parent;
  s !== null && s.first !== null && si(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Mu(e, n) {
  for (; e !== null; ) {
    var r = e === n ? null : /* @__PURE__ */ Ra(e);
    e.remove(), e = r;
  }
}
function si(e) {
  var n = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), n !== null && (n.first === e && (n.first = a), n.last === e && (n.last = r));
}
function Fr(e, n, r = !0) {
  var a = [];
  oi(e, a, !0);
  var s = () => {
    r && Sn(e), n && n();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function oi(e, n, r) {
  if ((e.f & gn) === 0) {
    e.f ^= gn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && n.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & mr) === 0) {
        var l = (s.f & Mr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Bn) !== 0 && (e.f & jn) !== 0;
        oi(s, n, l ? r : !1);
      }
      s = o;
    }
  }
}
function Za(e) {
  li(e, !0);
}
function li(e, n) {
  if ((e.f & gn) !== 0) {
    e.f ^= gn, (e.f & Jt) === 0 && (zt(e, Zt), Tr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Mr) !== 0 || (r.f & Bn) !== 0;
      li(r, s ? n : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function uo(e, n) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ra(r);
      n.append(r), r = s;
    }
}
let Ya = !1, _r = !1;
function qo(e) {
  _r = e;
}
let pt = null, Jn = !1;
function qn(e) {
  pt = e;
}
let ft = null;
function or(e) {
  ft = e;
}
let sr = null;
function ii(e) {
  pt !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let yn = null, Tn = 0, Nn = null;
function Tu(e) {
  Nn = e;
}
let ci = 1, Ir = 0, Br = Ir;
function Ho(e) {
  Br = e;
}
function ui() {
  return ++ci;
}
function La(e) {
  var n = e.f;
  if ((n & Zt) !== 0)
    return !0;
  if (n & tn && (e.f &= ~qr), (n & Zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (La(
        /** @type {Derived} */
        o
      ) && Ul(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (n & Fn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Vn === null && zt(e, Jt);
  }
  return !1;
}
function di(e, n, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & tn) !== 0 ? di(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (r ? zt(o, Zt) : (o.f & Jt) !== 0 && zt(o, Zn), lo(
        /** @type {Effect} */
        o
      ));
    }
}
function fi(e) {
  var n = yn, r = Tn, a = Nn, s = pt, o = sr, l = un, i = Jn, c = Br, u = e.f;
  yn = /** @type {null | Value[]} */
  null, Tn = 0, Nn = null, pt = (u & (Bn | mr)) === 0 ? e : null, sr = null, na(e.ctx), Jn = !1, Br = ++Ir, e.ac !== null && (cr(() => {
    e.ac.abort(Aa);
  }), e.ac = null);
  try {
    e.f |= Xa;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= Yr;
    var v = e.deps, g = ut?.is_fork;
    if (yn !== null) {
      var b;
      if (g || Ta(e, Tn), v !== null && Tn > 0)
        for (v.length = Tn + yn.length, b = 0; b < yn.length; b++)
          v[Tn + b] = yn[b];
      else
        e.deps = v = yn;
      if (io() && (e.f & Fn) !== 0)
        for (b = Tn; b < v.length; b++)
          (v[b].reactions ??= []).push(e);
    } else !g && v !== null && Tn < v.length && (Ta(e, Tn), v.length = Tn);
    if (Fl() && Nn !== null && !Jn && v !== null && (e.f & (tn | Zn | Zt)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      Nn.length; b++)
        di(
          Nn[b],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Ir++, s.deps !== null)
        for (let x = 0; x < r; x += 1)
          s.deps[x].rv = Ir;
      if (n !== null)
        for (const x of n)
          x.rv = Ir;
      Nn !== null && (a === null ? a = Nn : a.push(.../** @type {Source[]} */
      Nn));
    }
    return (e.f & Sr) !== 0 && (e.f ^= Sr), h;
  } catch (x) {
    return ql(x);
  } finally {
    e.f ^= Xa, yn = n, Tn = r, Nn = a, pt = s, sr = o, na(l), Jn = i, Br = c;
  }
}
function Au(e, n) {
  let r = n.reactions;
  if (r !== null) {
    var a = ic.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = n.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (n.f & tn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (yn === null || !Ua.call(yn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Fn) !== 0 && (o.f ^= Fn, o.f &= ~qr), o.v !== Vt && ro(o), o.ac !== null && cr(() => {
      o.ac.abort(Aa), o.ac = null, zt(o, Zt);
    }), uu(o), Ta(o, 0);
  }
}
function Ta(e, n) {
  var r = e.deps;
  if (r !== null)
    for (var a = n; a < r.length; a++)
      Au(e, r[a]);
}
function aa(e) {
  var n = e.f;
  if ((n & An) === 0) {
    zt(e, Jt);
    var r = ft, a = Ya;
    ft = e, Ya = (n & (Bn | mr)) === 0;
    try {
      (n & (jn | Ol)) !== 0 ? Eu(e) : co(e), ai(e);
      var s = fi(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ci;
      var o;
    } finally {
      Ya = a, ft = r;
    }
  }
}
async function Ar() {
  await Promise.resolve(), fu();
}
function t(e) {
  var n = e.f, r = (n & tn) !== 0;
  if (pt !== null && !Jn) {
    var a = ft !== null && (ft.f & An) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = pt.deps;
      if ((pt.f & Xa) !== 0)
        e.rv < Ir && (e.rv = Ir, yn === null && s !== null && s[Tn] === e ? Tn++ : yn === null ? yn = [e] : yn.push(e));
      else {
        pt.deps ??= [], Ua.call(pt.deps, e) || pt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [pt] : Ua.call(o, pt) || o.push(pt);
      }
    }
  }
  if (_r && zr.has(e))
    return zr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (_r) {
      var i = l.v;
      return ((l.f & Jt) === 0 && l.reactions !== null || hi(l)) && (i = so(l)), zr.set(l, i), i;
    }
    var c = (l.f & Fn) === 0 && !Jn && pt !== null && (Ya || (pt.f & Fn) !== 0), u = (l.f & Yr) === 0;
    La(l) && (c && (l.f |= Fn), Ul(l)), c && !u && (Gl(l), vi(l));
  }
  if (Vn?.has(e))
    return Vn.get(e);
  if ((e.f & Sr) !== 0)
    throw e.v;
  return e.v;
}
function vi(e) {
  if (e.f |= Fn, e.deps !== null)
    for (const n of e.deps)
      (n.reactions ??= []).push(e), (n.f & tn) !== 0 && (n.f & Fn) === 0 && (Gl(
        /** @type {Derived} */
        n
      ), vi(
        /** @type {Derived} */
        n
      ));
}
function hi(e) {
  if (e.v === Vt) return !0;
  if (e.deps === null) return !1;
  for (const n of e.deps)
    if (zr.has(n) || (n.f & tn) !== 0 && hi(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function rn(e) {
  var n = Jn;
  try {
    return Jn = !0, e();
  } finally {
    Jn = n;
  }
}
const Ru = ["touchstart", "touchmove"];
function Pu(e) {
  return Ru.includes(e);
}
const ba = Symbol("events"), pi = /* @__PURE__ */ new Set(), Bs = /* @__PURE__ */ new Set();
function Cu(e, n, r, a = {}) {
  function s(o) {
    if (a.capture || qs.call(n, o), !o.cancelBubble)
      return cr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Xn(() => {
    n.addEventListener(e, s, a);
  }) : n.addEventListener(e, s, a), s;
}
function yt(e, n, r, a, s) {
  var o = { capture: a, passive: s }, l = Cu(e, n, r, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Pa(() => {
    n.removeEventListener(e, l, o);
  });
}
function V(e, n, r) {
  (n[ba] ??= {})[e] = r;
}
function Ct(e) {
  for (var n = 0; n < e.length; n++)
    pi.add(e[n]);
  for (var r of Bs)
    r(e);
}
let Yo = null;
function qs(e) {
  var n = this, r = (
    /** @type {Node} */
    n.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Yo = e;
  var l = 0, i = Yo === e && e[ba];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      e[ba] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== n) {
    cc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = pt, h = ft;
    qn(null), or(null);
    try {
      for (var v, g = []; o !== null && o !== n; ) {
        try {
          var b = o[ba]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && b.call(o, e);
        } catch (x) {
          v ? g.push(x) : v = x;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let x of g)
          queueMicrotask(() => {
            throw x;
          });
        throw v;
      }
    } finally {
      e[ba] = n, delete e.currentTarget, qn(d), or(h);
    }
  }
}
const Lu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Ou(e) {
  return (
    /** @type {string} */
    Lu?.createHTML(e) ?? e
  );
}
function gi(e) {
  var n = wu("template");
  return n.innerHTML = Ou(e.replaceAll("<!>", "<!---->")), n.content;
}
function sa(e, n) {
  var r = (
    /** @type {Effect} */
    ft
  );
  r.nodes === null && (r.nodes = { start: e, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, n) {
  var r = (n & Dl) !== 0, a = (n & Kc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = gi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ vr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || $l ? document.importNode(s, !0) : s.cloneNode(!0)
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
function Nu(e, n, r = "svg") {
  var a = !e.startsWith("<!>"), s = (n & Dl) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        gi(o)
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
function Pn(e, n) {
  return /* @__PURE__ */ Nu(e, n, "svg");
}
function $t(e = "") {
  {
    var n = gr(e + "");
    return sa(n, n), n;
  }
}
function zn() {
  var e = document.createDocumentFragment(), n = document.createComment(""), r = gr();
  return e.append(n, r), sa(n, r), e;
}
function y(e, n) {
  e !== null && e.before(
    /** @type {Node} */
    n
  );
}
let Hs = !0;
function L(e, n) {
  var r = n == null ? "" : typeof n == "object" ? `${n}` : n;
  r !== /** @type {any} */
  (e[js] ??= e.nodeValue) && (e[js] = r, e.nodeValue = `${r}`);
}
function Iu(e, n) {
  return Du(e, n);
}
const Da = /* @__PURE__ */ new Map();
function Du(e, { target: n, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  _u();
  var c = void 0, u = ku(() => {
    var d = r ?? n.appendChild(gr());
    au(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        kt({});
        var b = (
          /** @type {ComponentContext} */
          un
        );
        o && (b.c = o), s && (a.$$events = s), Hs = l, c = e(g, a) || {}, Hs = !0, St();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var b = 0; b < g.length; b++) {
        var x = g[b];
        if (!h.has(x)) {
          h.add(x);
          var m = Pu(x);
          for (const T of [n, document]) {
            var w = Da.get(T);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Da.set(T, w));
            var k = w.get(x);
            k === void 0 ? (T.addEventListener(x, qs, { passive: m }), w.set(x, 1)) : w.set(x, k + 1);
          }
        }
      }
    };
    return v(ss(pi)), Bs.add(v), () => {
      for (var g of h)
        for (const m of [n, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Da.get(m)
          ), x = (
            /** @type {number} */
            b.get(g)
          );
          --x == 0 ? (m.removeEventListener(g, qs), b.delete(g), b.size === 0 && Da.delete(m)) : b.set(g, x);
        }
      Bs.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return ju.set(c, u), c;
}
let ju = /* @__PURE__ */ new WeakMap();
class fo {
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
        Za(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Za(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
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
            uo(l, u), u.append(gr()), this.#t.set(o, { effect: l, fragment: u });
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
    ), s = ni();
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
function X(e, n, r = !1) {
  var a = new fo(e), s = r ? Mr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ca(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const zu = Symbol("NaN");
function Ys(e, n, r) {
  var a = new fo(e);
  Ca(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    zu), a.ensure(s, r);
  });
}
function Gn(e, n) {
  return n;
}
function Fu(e, n, r) {
  for (var a = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let h = n[i];
    Fr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Ks(e, ss(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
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
      bu(d), d.append(u), e.items.clear();
    }
    Ks(e, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ks(e, n, r = !0) {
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
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (a?.has(o)) {
      o.f |= ar;
      const l = document.createDocumentFragment();
      uo(o, l);
    } else
      Sn(n[s], r);
  }
}
var Ko;
function it(e, n, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (n & Il) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(gr());
  }
  var d = null, h = /* @__PURE__ */ ao(() => {
    var T = r();
    return (
      /** @type {V[]} */
      no(T) ? T : T == null ? [] : ss(T)
    );
  }), v, g = /* @__PURE__ */ new Map(), b = !0;
  function x(T) {
    (k.effect.f & An) === 0 && (k.pending.delete(T), k.fallback = d, Bu(k, v, l, n, a), d !== null && (v.length === 0 ? (d.f & ar) === 0 ? Za(d) : (d.f ^= ar, wa(d, null, l)) : Fr(d, () => {
      d = null;
    })));
  }
  function m(T) {
    k.pending.delete(T);
  }
  var w = Ca(() => {
    v = /** @type {V[]} */
    t(h);
    for (var T = v.length, M = /* @__PURE__ */ new Set(), R = (
      /** @type {Batch} */
      ut
    ), O = ni(), B = 0; B < T; B += 1) {
      var F = v[B], q = a(F, B), j = b ? null : i.get(q);
      j ? (j.v && ra(j.v, F), j.i && ra(j.i, B), O && R.unskip_effect(j.e)) : (j = qu(
        i,
        b ? l : Ko ??= gr(),
        F,
        q,
        B,
        s,
        n,
        r
      ), b || (j.e.f |= ar), i.set(q, j)), M.add(q);
    }
    if (T === 0 && o && !d && (b ? d = Dn(() => o(l)) : (d = Dn(() => o(Ko ??= gr())), d.f |= ar)), T > M.size && kc(), !b)
      if (g.set(R, M), O) {
        for (const [Q, N] of i)
          M.has(Q) || R.skip_effect(N.e);
        R.oncommit(x), R.ondiscard(m);
      } else
        x(R);
    t(h);
  }), k = { effect: w, items: i, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function pa(e) {
  for (; e !== null && (e.f & Bn) === 0; )
    e = e.next;
  return e;
}
function Bu(e, n, r, a, s) {
  var o = (a & Ic) !== 0, l = n.length, i = e.items, c = pa(e.effect.first), u, d = null, h, v = [], g = [], b, x, m, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = n[w], x = s(b, w), m = /** @type {EachItem} */
      i.get(x).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (w = 0; w < l; w += 1) {
    if (b = n[w], x = s(b, w), m = /** @type {EachItem} */
    i.get(x).e, e.outrogroups !== null)
      for (const j of e.outrogroups)
        j.pending.delete(m), j.done.delete(m);
    if ((m.f & gn) !== 0 && (Za(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
      if (m.f ^= ar, m === c)
        wa(m, null, r);
      else {
        var k = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), xr(e, d, m), xr(e, m, k), wa(m, k, r), d = m, v = [], g = [], c = pa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (v.length < g.length) {
          var T = g[0], M;
          d = T.prev;
          var R = v[0], O = v[v.length - 1];
          for (M = 0; M < v.length; M += 1)
            wa(v[M], T, r);
          for (M = 0; M < g.length; M += 1)
            u.delete(g[M]);
          xr(e, R.prev, O.next), xr(e, d, R), xr(e, O, T), c = T, d = O, w -= 1, v = [], g = [];
        } else
          u.delete(m), wa(m, c, r), xr(e, m.prev, m.next), xr(e, m, d === null ? e.effect.first : d.next), xr(e, d, m), d = m;
        continue;
      }
      for (v = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = pa(c.next);
      if (c === null)
        continue;
    }
    (m.f & ar) === 0 && v.push(m), d = m, c = pa(m.next);
  }
  if (e.outrogroups !== null) {
    for (const j of e.outrogroups)
      j.pending.size === 0 && (Ks(e, ss(j.done)), e.outrogroups?.delete(j));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var B = [];
    if (u !== void 0)
      for (m of u)
        (m.f & gn) === 0 && B.push(m);
    for (; c !== null; )
      (c.f & gn) === 0 && c !== e.fallback && B.push(c), c = pa(c.next);
    var F = B.length;
    if (F > 0) {
      var q = (a & Il) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < F; w += 1)
          B[w].nodes?.a?.measure();
        for (w = 0; w < F; w += 1)
          B[w].nodes?.a?.fix();
      }
      Fu(e, B, q);
    }
  }
  o && Xn(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function qu(e, n, r, a, s, o, l, i) {
  var c = (l & Oc) !== 0 ? (l & Dc) === 0 ? /* @__PURE__ */ hu(r, !1, !1) : Hr(r) : null, u = (l & Nc) !== 0 ? Hr(s) : null;
  return {
    v: c,
    i: u,
    e: Dn(() => (o(n, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function wa(e, n, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = n && (n.f & ar) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ra(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function xr(e, n, r) {
  n === null ? e.effect.first = r : n.next = r, r === null ? e.effect.last = n : r.prev = n;
}
function is(e, n, ...r) {
  var a = new fo(e);
  Ca(() => {
    const s = n() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Mr);
}
const Hu = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Hu(),
  tasks: /* @__PURE__ */ new Set()
};
function mi() {
  const e = hr.now();
  hr.tasks.forEach((n) => {
    n.c(e) || (hr.tasks.delete(n), n.f());
  }), hr.tasks.size !== 0 && hr.tick(mi);
}
function Yu(e) {
  let n;
  return hr.tasks.size === 0 && hr.tick(mi), {
    promise: new Promise((r) => {
      hr.tasks.add(n = { c: e, f: r });
    }),
    abort() {
      hr.tasks.delete(n);
    }
  };
}
function ja(e, n) {
  cr(() => {
    e.dispatchEvent(new CustomEvent(n));
  });
}
function Ku(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const n = e.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Wo(e) {
  const n = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Ku(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const Wu = (e) => e;
function Uu(e, n, r) {
  var a = (
    /** @type {Effect} */
    ft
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
        const u = n()(this.element, { from: o, to: l }, r?.());
        i = Qa(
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
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function lr(e, n, r, a) {
  var s = (e & qc) !== 0, o = (e & Hc) !== 0, l = s && o, i = (e & Yc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, h = n.style.overflow, v, g;
  function b() {
    return cr(() => u ??= r()(n, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var x = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = Qa(
        n,
        b(),
        g,
        1,
        () => {
          ja(n, "introstart");
        },
        () => {
          ja(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = h;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      n.inert = !0, g = Qa(
        n,
        b(),
        v,
        0,
        () => {
          ja(n, "outrostart");
        },
        () => {
          ja(n, "outroend"), T?.();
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
  if ((m.nodes.t ??= []).push(x), s && Hs) {
    var w = i;
    if (!w) {
      for (var k = (
        /** @type {Effect | null} */
        m.parent
      ); k && (k.f & Mr) !== 0; )
        for (; (k = k.parent) && (k.f & jn) === 0; )
          ;
      w = !k || (k.f & Yr) !== 0;
    }
    w && ua(() => {
      rn(() => x.in());
    });
  }
}
function Qa(e, n, r, a, s, o) {
  var l = a === 1;
  if (vc(n)) {
    var i, c = !1;
    return Xn(() => {
      if (!c) {
        var w = n({ direction: l ? "in" : "out" });
        i = Qa(e, w, r, a, s, o);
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
      abort: pn,
      deactivate: pn,
      reset: pn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: h, easing: v = Wu } = n;
  var g = [];
  if (l && r === void 0 && (h && h(0, 1), d)) {
    var b = Wo(d(0, 1));
    g.push(b, b);
  }
  var x = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - w, T = (
      /** @type {number} */
      n.duration * Math.abs(k)
    ), M = [];
    if (T > 0) {
      var R = !1;
      if (d)
        for (var O = Math.ceil(T / 16.666666666666668), B = 0; B <= O; B += 1) {
          var F = w + k * v(B / O), q = Wo(d(F, 1 - F));
          M.push(q), R ||= q.overflow === "hidden";
        }
      R && (e.style.overflow = "hidden"), x = () => {
        var j = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return w + k * v(j / T);
      }, h && Yu(() => {
        if (m.playState !== "running") return !1;
        var j = x();
        return h(j, 1 - j), !0;
      });
    }
    m = e.animate(M, { duration: T, fill: "forwards" }), m.onfinish = () => {
      x = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = pn);
    },
    deactivate: () => {
      o = pn;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => x()
  };
}
function Yt(e, n, r) {
  ua(() => {
    var a = rn(() => n(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function _i(e) {
  var n, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (n = 0; n < s; n++) e[n] && (r = _i(e[n])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Gu() {
  for (var e, n, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (n = _i(e)) && (a && (a += " "), a += n);
  return a;
}
function vo(e) {
  return typeof e == "object" ? Gu(e) : e ?? "";
}
const Uo = [...` 	
\r\f \v\uFEFF`];
function Xu(e, n, r) {
  var a = e == null ? "" : "" + e;
  if (n && (a = a ? a + " " + n : n), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Uo.includes(a[l - 1])) && (i === a.length || Uo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Go(e, n = !1) {
  var r = n ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Vu(e, n) {
  if (n) {
    var r = "", a, s;
    return Array.isArray(n) ? (a = n[0], s = n[1]) : a = n, a && (r += Go(a)), s && (r += Go(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function ze(e, n, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Is]
  );
  if (l !== r || l === void 0) {
    var i = Xu(r, a, o);
    i == null ? e.removeAttribute("class") : n ? e.className = i : e.setAttribute("class", i), e[Is] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function ps(e, n = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    n[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Mt(e, n, r, a) {
  var s = (
    /** @type {any} */
    e[Ds]
  );
  if (s !== n) {
    var o = Vu(n, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Ds] = n;
  } else a && (Array.isArray(a) ? (ps(e, r?.[0], a[0]), ps(e, r?.[1], a[1], "important")) : ps(e, r, a));
  return a;
}
function ya(e, n, r = !1) {
  if (e.multiple) {
    if (n == null)
      return;
    if (!no(n))
      return Gc();
    for (var a of e.options)
      a.selected = n.includes(Xo(a));
    return;
  }
  for (a of e.options) {
    var s = Xo(a);
    if (mu(s, n)) {
      a.selected = !0;
      return;
    }
  }
  (!r || n !== void 0) && (e.selectedIndex = -1);
}
function za(e) {
  var n = new MutationObserver(() => {
    "__value" in e && ya(e, e.__value);
  });
  n.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Pa(() => {
    n.disconnect();
  });
}
function Xo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ju = Symbol("is custom element"), Zu = Symbol("is html"), Qu = wc ? "progress" : "PROGRESS";
function Xr(e, n) {
  var r = ho(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === n && (n !== 0 || e.nodeName !== Qu) || (e.value = n ?? "");
}
function $u(e, n) {
  var r = ho(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (e.checked = n);
}
function pe(e, n, r, a) {
  var s = ho(e);
  s[n] !== (s[n] = r) && (n === "loading" && (e[bc] = r), r == null ? e.removeAttribute(n) : typeof r != "string" && ed(e).includes(n) ? e[n] = r : e.setAttribute(n, r));
}
function ho(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Nl] ??= {
      [Ju]: e.nodeName.includes("-"),
      [Zu]: e.namespaceURI === Wc
    }
  );
}
var Vo = /* @__PURE__ */ new Map();
function ed(e) {
  var n = e.getAttribute("is") || e.nodeName, r = Vo.get(n);
  if (r) return r;
  Vo.set(n, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = uc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Cl(s);
  }
  return r;
}
function bi(e, n, r = n) {
  var a = /* @__PURE__ */ new WeakSet();
  tu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = gs(e) ? ms(o) : o, r(o), ut !== null && a.add(ut), await Ar(), o !== (o = n())) {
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
  rn(n) == null && e.value && (r(gs(e) ? ms(e.value) : e.value), ut !== null && a.add(ut)), ls(() => {
    var s = n();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ut
      );
      if (a.has(o))
        return;
    }
    gs(e) && s === ms(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function gs(e) {
  var n = e.type;
  return n === "number" || n === "range";
}
function ms(e) {
  return e === "" ? null : +e;
}
class po {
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
          po.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var td = /* @__PURE__ */ new po({
  box: "border-box"
});
function Rr(e, n, r) {
  var a = td.observe(e, () => r(e[n]));
  ua(() => (rn(() => r(e[n])), a));
}
function _s(e, n) {
  return e === n || e?.[jr] === n;
}
function sn(e = {}, n, r, a) {
  var s = (
    /** @type {ComponentContext} */
    un.r
  ), o = (
    /** @type {Effect} */
    ft
  );
  return ua(() => {
    var l, i;
    return ls(() => {
      l = i, i = [], rn(() => {
        _s(r(...i), e) || (n(e, ...i), l && _s(r(...l), e) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ns; )
        c = c.parent;
      const u = () => {
        i && _s(r(...i), e) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function nd(e, n, r = n) {
  var a = e === "x", s = () => cr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ls(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ua(s), Pa(() => {
    removeEventListener("scroll", s);
  });
}
function wi(e, n) {
  eu(window, ["resize"], () => cr(() => n(window[e])));
}
function se(e, n, r, a) {
  var s = !0, o = (r & Fc) !== 0, l = (r & Bc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ma(
    /** @type {() => V} */
    a
  ), t(u)) : (c && (c = !1, i = l ? rn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = jr in e || _c in e;
    h = Qr(e, n)?.set ?? (v && n in e ? (M) => e[n] = M : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Qc(() => (
    /** @type {V} */
    e[n]
  )) : g = /** @type {V} */
  e[n], g === void 0 && a !== void 0 && (g = d(), h && (Ac(), h(g)));
  var x;
  if (x = () => {
    var M = (
      /** @type {V} */
      e[n]
    );
    return M === void 0 ? d() : (c = !0, M);
  }, (r & zc) === 0)
    return x;
  if (h) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, R) {
        return arguments.length > 0 ? ((!R || m || b) && h(R ? x() : M), M) : x();
      })
    );
  }
  var w = !1, k = ((r & jc) !== 0 ? Ma : ao)(() => (w = !1, x()));
  o && t(k);
  var T = (
    /** @type {Effect} */
    ft
  );
  return (
    /** @type {() => V} */
    (function(M, R) {
      if (arguments.length > 0) {
        const O = R ? t(k) : o ? Et(M) : M;
        return _(k, O), w = !0, i !== void 0 && (i = O), M;
      }
      return _r && w || (T.f & An) !== 0 ? k.v : t(k);
    })
  );
}
function En(e) {
  un === null && yc(), At(() => {
    const n = rn(e);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
const rd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(rd);
function ad(e) {
  const n = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(a, String(o));
      else
        n.set(a, String(s));
  const r = n.toString();
  return r ? "?" + r : "";
}
async function rr(e, n = {}) {
  const r = await fetch(e + ad(n));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Pr(e, n) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function Jo(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const It = {
  // --- reads
  photos: (e) => rr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => rr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => rr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, n) => rr("/api/triage/counts", { ...Jo(e), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => rr("/api/triage/files"),
  screen: (e, n = {}) => rr("/api/triage/screen", { name: e, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => rr("/api/triage/tree", { path: e }),
  page: (e, n, r = 500) => rr("/api/triage/page", { ...Jo(e), limit: r, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => rr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, n) => Pr("/api/triage/rules/add", { ...e, at: n }),
  deleteRule: (e) => Pr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, n) => Pr("/api/triage/rules/move", { id: e, at: n }),
  override: (e, n) => Pr("/api/triage/override", { sha256: e, decision: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Pr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Pr("/api/reveal", { id: e }),
  revealOrigin: (e) => Pr("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), n = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return n;
  },
  rebuildStatus: () => rr("/api/triage/rebuild")
};
function sd() {
  let e = 0, n = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function od(e, n) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), n);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Zo = ["B", "KB", "MB", "GB", "TB"];
function Rn(e) {
  let n = Number(e) || 0, r = 0;
  for (; n >= 1e3 && r < Zo.length - 1; )
    n /= 1e3, r++;
  return `${n < 10 && r > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Zo[r]}`;
}
function dt(e) {
  return (Number(e) || 0).toLocaleString();
}
function Er(e, n = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: n === "long" ? "long" : "short",
    day: "numeric",
    month: n === "long" ? "long" : "short",
    year: "numeric"
  });
}
const ld = new Intl.DateTimeFormat(void 0, { month: "long" }), go = new Intl.DateTimeFormat(void 0, { month: "short" }), id = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), yi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function mo(e) {
  const [n, r, a] = e.split("-").map(Number);
  return new Date(n, r - 1, a);
}
function Qo(e) {
  return e ? { name: go.format(mo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function cd(e, n) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = mo(e);
  return {
    month: go.format(r),
    year: n ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: yi.format(r)
  };
}
function ud(e, n, r) {
  if (!e) return [["No date", ""]];
  const a = mo(e), s = e.slice(0, 4), o = id.format(a), l = yi.format(a);
  return n && r >= 164 ? [[(r >= 202 ? ld : go).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const xi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], ki = "photos.days";
function dd() {
  const e = localStorage.getItem(ki);
  return xi.some(({ value: n }) => n === e) ? e : "above";
}
function fd(e) {
  return localStorage.setItem(ki, e), e;
}
async function dr(e, n) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, n === void 0 ? {} : {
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
const $o = 2e3, In = {
  status: () => dr(""),
  drives: () => dr("/drives"),
  shots: () => dr("/shots"),
  pick: () => dr("/pick", {}),
  scan: (e) => dr("/scan", e === void 0 ? {} : { source: e }),
  add: () => dr("/add", {}),
  stop: () => dr("/stop", {}),
  drop: () => dr("/drop", {}),
  choose: async (e, n) => {
    for (let r = 0; r < n.length; r += $o)
      await dr("/choose", { [e]: n.slice(r, r + $o) });
  }
}, Ws = (e) => `/api/import/t/${e.s}.webp`, vd = (e) => `/api/import/p/${e.s}.webp`, hd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $a = (e) => hd[e.hint], Si = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Us = (e) => e ? Er(e) : "No reliable date";
function pd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const n = Math.round(e / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function cs(e, n = 46) {
  if (e.length <= n) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= n; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Gs = (e, n, r = n + "s") => `${dt(e)} ${e === 1 ? n : r}`, Xs = (e, n) => [e && Gs(e, "photo"), n && Gs(n, "video")].filter(Boolean).join(" and "), Vs = "http://www.w3.org/2000/svg", Or = {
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
  ...Or,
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
}, gd = [
  { dark: "tint", light: "tintLight", base: Or },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], Js = /* @__PURE__ */ new Set();
let Un = { ...pr };
function md() {
  return Un;
}
function bs(e) {
  Un = wd(e), _o();
  for (const n of Js) n(Un);
  return Un;
}
function _d(e) {
  return Js.add(e), () => Js.delete(e);
}
function xa(e, n) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : n;
}
function bd(e, n) {
  return !e || typeof e != "object" ? { ...n } : {
    r: en(xa(e.r, n.r), 0, 255),
    g: en(xa(e.g, n.g), 0, 255),
    b: en(xa(e.b, n.b), 0, 255),
    a: en(xa(e.a, n.a), 0, 1)
  };
}
function wd(e) {
  const n = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(pr))
    typeof s == "boolean" ? r[a] = n[a] === void 0 ? s : !!n[a] : typeof s == "object" ? r[a] = bd(n[a], s) : r[a] = xa(n[a], s);
  return r;
}
function On({ r: e, g: n, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(n)}, ${Math.round(r)}, ${jt(a, 3)})`;
}
function jt(e, n = 2) {
  const r = 10 ** n;
  return Math.round(e * r) / r;
}
function el(e, n) {
  const r = 0.4 + en(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - en(n, 0, 100) / 100) };
}
function tl(e, n) {
  const r = (e - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? en(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return en(o ** (0.1 + en(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const yd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function xd(e, n, r) {
  const a = en(r.shapeRoundness, 2, 7), s = e / 2, o = n / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const b = g / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const h = [], v = (g, b, x, m) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let k = Math.atan2(m, x);
    k < 0 && (k += Math.PI * 2);
    const T = jt(tl(k, r), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${jt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, b, x] of yd)
    for (let m = 0; m <= u; m++) {
      const [w, k] = d[x ? u - m : m];
      v(g * (i + w), b * (c + k), g * w ** (a - 1), -b * k ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${jt(tl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function _o() {
  const e = Un, n = document.documentElement.style, r = el(e.refFresnelRange, e.refFresnelHardness), a = el(e.glareRange, e.glareHardness);
  n.setProperty("--glass-blur", `${jt(e.blurRadius)}px`), n.setProperty("--glass-saturate", `${jt(Math.max(e.saturation, 0))}%`), n.setProperty("--glass-tint-dark", On(e.tint)), n.setProperty("--glass-tint-light", On(e.tintLight)), n.setProperty("--glass-tint-sheet-dark", On(e.sheet)), n.setProperty("--glass-tint-sheet-light", On(e.sheetLight)), n.setProperty("--glass-ctl-dark", On(e.control)), n.setProperty("--glass-ctl-light", On(e.controlLight)), n.setProperty("--glass-text-dark", On(e.ink)), n.setProperty("--glass-text-light", On(e.inkLight)), n.setProperty("--glass-tint-tally-dark", On(e.tally)), n.setProperty("--glass-tint-tally-light", On(e.tallyLight)), n.setProperty("--glass-text-tally-dark", On(e.tallyInk)), n.setProperty("--glass-text-tally-light", On(e.tallyInkLight)), n.setProperty("--glass-tally-h", `${jt(Math.max(e.tallyHeight, 0))}px`), n.setProperty("--header-top", `${jt(Math.max(e.headerTop, 0))}px`), n.setProperty("--header-side", `${jt(Math.max(e.headerSide, 0))}px`), n.setProperty("--page-top", `${jt(Math.max(e.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${jt(e.shadowX)}px ${jt(-e.shadowY)}px ${jt(e.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(jt(en(e.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${jt(e.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(jt(Math.log2(en(e.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${jt(r.width)}px`), n.setProperty("--glass-fresnel-blur", `${jt(r.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${jt(en(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${jt(a.width)}px`), n.setProperty("--glass-glare-blur", `${jt(a.blur)}px`);
}
function en(e, n, r) {
  return e < n ? n : e > r ? r : e;
}
function kd(e, n, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(n) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Sd = 0.75;
function Ed(e, n, r) {
  const a = e / 2, s = n / 2, o = en(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, n) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, n) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => kd(v - a, g - s, a, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, b = Math.asin(en(g * g, 0, 1)), x = Math.asin(en(Math.sin(b) / c, 0, 1));
    h[v] = Math.tan(b - x) * i;
  }
  return (v, g) => {
    const b = Math.max(-u(v, g), Sd);
    if (b >= i) return null;
    const x = h[Math.round(b / i * d)];
    if (x === 0) return null;
    const m = 0.75, w = u(v + m, g) - u(v - m, g), k = u(v, g + m) - u(v, g - m), T = Math.hypot(w, k);
    if (T === 0) return null;
    const M = -x / T;
    return { dx: w * M, dy: k * M };
  };
}
function Md(e, n, r, a) {
  const s = Math.round(e * r), o = Math.round(n * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let x = 0; x < o; x++)
    for (let m = 0; m < s; m++) {
      const w = a((m + 0.5) / r, (x + 0.5) / r);
      if (!w) continue;
      const k = x * s + m;
      h[k] = w.dx, v[k] = w.dy;
      const T = Math.hypot(w.dx, w.dy);
      T > g && (g = T);
    }
  const b = g > 0 ? 127 / g : 0;
  for (let x = 0; x < d; x++) {
    const m = x * 4;
    u[m] = 128 + en(Math.round(h[x] * b), -127, 127), u[m + 1] = 128 + en(Math.round(v[x] * b), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const ws = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ys(e, n, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${jt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${r}"/>`;
}
const Td = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, Ad = 0;
function Rd() {
  if (Wr) return Wr;
  const e = document.createElementNS(Vs, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Wr = document.createElementNS(Vs, "defs"), e.appendChild(Wr), document.body.appendChild(e), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Td}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function Kt(e) {
  const n = `glass-refract-${++Ad}`, r = document.createElementNS(Vs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Rd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    e.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), e.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function v() {
    const M = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return M.endsWith("px") ? { ...Un, shapeRadius: Number.parseFloat(M) } : Un;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", xd(a, s, v()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const M = v(), R = Md(a, s, o, Ed(a, s, M)), O = M.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + ys(R.scale * (1 + O), ws[0], "r") + ys(R.scale, ws[1], "g") + ys(R.scale * (1 - O), ws[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${n}-${++l}`, d = `url(#${r.id})`, h();
    const B = getComputedStyle(e).backdropFilter.includes("url(");
    B || (d = "", h()), e.classList.toggle("bends", B), u = c.map((F) => Un[F]).join(" ");
  }
  function x() {
    i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const m = new ResizeObserver(([M]) => {
    const R = M.borderBoxSize?.[0], O = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(M.contentRect.width), h: Math.round(M.contentRect.height) };
    O.w === a && O.h === s || (a = O.w, s = O.h, g(), x());
  });
  m.observe(e);
  let w = null;
  function k() {
    w?.removeEventListener("change", k), o = devicePixelRatio, w = matchMedia(`(resolution: ${o}dppx)`), w.addEventListener("change", k), x();
  }
  k();
  const T = _d(() => {
    g(), c.map((M) => Un[M]).join(" ") !== u ? x() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), T(), m.disconnect(), w.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Pd = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Cd = /* @__PURE__ */ A("<section><!> <!></section>");
function bo(e, n) {
  let r = se(n, "title", 3, ""), a = se(n, "middle", 3, !1);
  var s = Cd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Pd(), h = f(d);
      D(() => L(h, r())), y(u, d);
    };
    X(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  is(c, () => n.children), Yt(s, (u) => Kt?.(u)), D(() => o = ze(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(e, s);
}
var Ld = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), Od = /* @__PURE__ */ Pn('<path d="m15 25 6.5 6.5L34 18"></path>'), Nd = /* @__PURE__ */ Pn('<path d="M24 14v13M24 33.5v.1"></path>'), Id = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Dd = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), jd = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), zd = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Fd = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Bd = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), qd = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Hd(e, n) {
  kt(n, !0);
  const r = (i) => {
    var c = Ld(), u = f(c);
    D(
      (d) => {
        pe(c, "title", n.batch.source), L(u, d);
      },
      [() => cs(n.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ I(() => n.batch.summary), s = /* @__PURE__ */ I(() => Object.values(t(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(t(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Xs(t(a).photos, t(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      t(a).bytes && Rn(t(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      t(a).discarded && dt(t(a).discarded)
    ],
    [
      "Already in the library",
      t(a).library && dt(t(a).library)
    ],
    [
      "Turned down before",
      t(a).turned_down && dt(t(a).turned_down)
    ],
    [
      "Repeats of another here",
      t(a).repeats && dt(t(a).repeats)
    ],
    [
      `Not photos or videos (${t(o)})`,
      t(s) && dt(t(s))
    ]
  ].filter((i) => i[1]));
  bo(e, {
    middle: !0,
    children: (i, c) => {
      var u = qd(), d = Xe(u);
      let h;
      var v = p(f(d));
      {
        var g = (F) => {
          var q = Od();
          y(F, q);
        }, b = (F) => {
          var q = Nd();
          y(F, q);
        };
        X(v, (F) => {
          t(a).complete ? F(g) : F(b, -1);
        });
      }
      var x = p(d, 2);
      {
        var m = (F) => {
          var q = Id(), j = p(Xe(q), 2), Q = p(f(j));
          r(Q), y(F, q);
        }, w = (F) => {
          var q = Dd(), j = p(Xe(q), 2), Q = f(j);
          r(Q), y(F, q);
        }, k = (F) => {
          var q = Fd(), j = p(Xe(q), 2), Q = f(j), N = p(Q);
          r(N);
          var W = p(N), de = p(j, 2), ce = f(de);
          it(ce, 17, () => t(a).problems, (te) => te.name + te.why, (te, ke) => {
            var Me = jd(), ue = f(Me), be = f(ue), $ = p(ue, 2), Se = f($);
            D(() => {
              L(be, t(ke).name), L(Se, t(ke).why);
            }), y(te, Me);
          });
          var ge = p(ce, 2);
          {
            var ae = (te) => {
              var ke = zd(), Me = f(ke);
              D((ue) => L(Me, `and ${ue ?? ""} more`), [
                () => dt(t(a).problem_count - t(a).problems.length)
              ]), y(te, ke);
            };
            X(ge, (te) => {
              t(a).problem_count > t(a).problems.length && te(ae);
            });
          }
          D(
            (te) => {
              L(Q, `${te ?? ""} in `), L(W, ` ${t(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Gs(t(a).problem_count, "file")]
          ), y(F, q);
        };
        X(x, (F) => {
          t(a).complete ? F(m) : t(a).checked ? F(k, -1) : F(w, 1);
        });
      }
      var T = p(x, 2);
      it(T, 21, () => t(l), ([F, q]) => F, (F, q) => {
        var j = /* @__PURE__ */ I(() => Dr(t(q), 2));
        let Q = () => t(j)[0], N = () => t(j)[1];
        var W = Bd(), de = f(W), ce = f(de), ge = p(de), ae = f(ge);
        D(() => {
          L(ce, Q()), L(ae, N());
        }), y(F, W);
      });
      var M = p(T, 2), R = f(M), O = p(R, 2), B = f(O);
      D(() => {
        h = ze(d, 0, "mark svelte-7wjaef", null, h, { bad: !t(a).complete }), L(B, t(a).photos || t(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", R, function(...F) {
        n.onread?.apply(this, F);
      }), V("click", O, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Ct(["click"]);
const Yd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Ei(e) {
  const n = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (n instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = ga(s), l = o.indexOf(n);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Yd[e.key] ?? [];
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
  e.preventDefault(), i?.focus();
}
function ga(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function oa(e, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function es(e, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Kd = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Wd = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Mi(e, n) {
  kt(n, !0);
  let r = se(n, "items", 19, () => []), a = se(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ U(null), o = /* @__PURE__ */ U(0), l = /* @__PURE__ */ U(0);
  At(() => {
    _(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - t(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(n.y, window.innerHeight - t(s).offsetHeight - 8)), !0);
  }), En(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return t(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      t(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = Wd();
  yt("pointerdown", an, (d) => t(s) && !t(s).contains(d.target) && a()()), yt("scroll", an, () => a()()), yt("blur", an, () => a()()), yt("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  it(c, 21, r, (d) => d.label, (d, h) => {
    var v = Kd(), g = f(v), b = f(g);
    D(() => L(b, t(h).label)), V("click", v, () => i(t(h))), y(d, v);
  }), sn(c, (d) => _(s, d), () => t(s)), Yt(c, (d) => Kt?.(d)), D(() => u = Mt(c, "", u, { left: `${t(o) ?? ""}px`, top: `${t(l) ?? ""}px` })), V("keydown", c, function(...d) {
    Ei?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), lr(1, c, () => oa, () => ({ duration: 140 })), lr(2, c, () => oa, () => ({ duration: 90 })), y(e, c), St();
}
Ct(["keydown", "contextmenu", "click"]);
var Ud = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Gd = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function xs(e, n) {
  kt(n, !0);
  let r = se(n, "no", 3, "Keep reviewing"), a = se(n, "lasting", 3, !1), s = /* @__PURE__ */ U(void 0);
  At(() => {
    t(s).showModal(), t(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Gd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  is(u, () => n.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (m) => {
      var w = Ud(), k = f(w);
      D(() => L(k, r())), V("click", w, function(...T) {
        n.onno?.apply(this, T);
      }), y(m, w);
    };
    X(h, (m) => {
      r() && m(v);
    });
  }
  var g = p(h, 2);
  let b;
  var x = f(g);
  Yt(o, (m) => Kt?.(m)), sn(o, (m) => _(s, m), () => t(s)), D(() => {
    pe(o, "aria-label", n.title), L(c, n.title), b = ze(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), L(x, n.yes);
  }), yt("cancel", o, (m) => {
    m.preventDefault(), n.onno();
  }), V("click", o, (m) => m.target === t(s) && n.onno()), V("keydown", o, (m) => m.stopPropagation()), V("click", g, function(...m) {
    n.onyes?.apply(this, m);
  }), y(e, o), St();
}
Ct(["click", "keydown"]);
const Cr = 236, Xd = 300, Jr = 6, Ka = 8, Zs = 12, Vd = 42, nl = 58, Ti = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Ai(e) {
  const n = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    n.has(r.g) || n.set(r.g, { g: r.g, day: Si(r), items: [], twins: [] });
    const s = n.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...n.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Jd(e, n) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = rl(r, s, a, n)), s = [];
  }, l = Ai(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: nl, indices: u }), a += nl;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Lr([h], n) < Cr * 0.8) {
        o();
        const b = [[]];
        for (const m of d.items)
          Lr([{ unit: d, items: b.at(-1) }], n) <= Cr && b.push([]), b.at(-1).push(m);
        const x = Lr([{ unit: d, items: b[0] }], n);
        b.forEach((m, w) => {
          const k = w === b.length - 1;
          a = rl(r, [{ unit: d, items: m, first: !w, last: k }], a, n, x);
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
const ea = (e) => e.unit.items.length > 1;
function Ri(e, n) {
  return ea(e) || ea(n) ? Zs : Jr;
}
function Lr(e, n) {
  let r = n, a = 0;
  return e.forEach((s, o) => {
    r -= Jr * (s.items.length - 1) + (ea(s) ? Ka * 2 : 0), o && (r -= Ri(e[o - 1], s));
    for (const l of s.items) a += Ti(l);
  }), a ? r / a : 1 / 0;
}
function rl(e, n, r, a, s = 0) {
  const o = Lr(n, a), l = s ? Math.min(o, s) : o <= Xd ? o : Cr, i = Math.round(l), c = n.some(ea), { first: u, last: d } = n[0], h = c && u ? Vd : 0, v = d ? Ka : Jr;
  c && e.at(-1)?.panels?.length === 0 && (r += Zs - Jr);
  const g = [], b = [];
  let x = 0;
  n.forEach((w, k) => {
    k && (x += Ri(n[k - 1], w));
    const T = Math.round(x);
    if (ea(w) && (x += Ka), w.items.forEach((M, R) => {
      R && (x += Jr);
      const O = Math.round(x);
      x += Ti(M) * l, g.push({ index: M.index, twin: M.twin, x: O, y: h, w: Math.round(x) - O, h: i });
    }), ea(w)) {
      x += Ka;
      const { g: M, size: R } = w.unit, O = s ? a : Math.round(x) - T;
      b.push({ g: M, size: R, x: T, w: O, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return e.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? d ? Zs : 0 : Jr);
}
function Zd(e, n, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === n));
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
function Qd(e, n, r) {
  let a = n;
  for (; e[a]?.g === e[n].g; ) a += r;
  if (!e[a]) return n;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function ks(e) {
  return e.reduce((n, r) => (r.score ?? -1e9) > (n.score ?? -1e9) ? r : n);
}
const Wa = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, n) => !e.old && (n.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, n, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Pi(e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    n.has(r.g) ? n.get(r.g).push(r) : n.set(r.g, [r]);
  return n;
}
const $d = (e) => e.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function al(e, n, r, a = Pi(n)) {
  const s = n.filter((l) => Wa[e].has(l, a, r)), o = Ai(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function ef(e) {
  try {
    const n = atob(e), r = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ci(e) {
  try {
    const n = Uint8Array.from(atob(e), (N) => N.charCodeAt(0)), r = n[0] | n[1] << 8 | n[2] << 16, a = n[3] | n[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, x = 0;
    const m = (N, W, de) => {
      const ce = [];
      for (let ge = 0; ge < W; ge++)
        for (let ae = ge ? 0 : 1; ae * W < N * (W - ge); ae++) {
          const te = n[b + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          ce.push((te / 7.5 - 1) * de);
        }
      return ce;
    }, w = m(v, g, i), k = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), M = v / g, R = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), O = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), B = document.createElement("canvas");
    B.width = R, B.height = O;
    const F = B.getContext("2d", { willReadFrequently: !0 }), q = F.createImageData(R, O), j = [], Q = [];
    for (let N = 0, W = 0; N < O; N++)
      for (let de = 0; de < R; de++, W += 4) {
        let ce = s, ge = o, ae = l;
        for (let ue = 0; ue < v; ue++) j[ue] = Math.cos(Math.PI / R * (de + 0.5) * ue);
        for (let ue = 0; ue < g; ue++) Q[ue] = Math.cos(Math.PI / O * (N + 0.5) * ue);
        for (let ue = 0, be = 0; ue < g; ue++)
          for (let $ = ue ? 0 : 1; $ * g < v * (g - ue); $++, be++)
            ce += w[be] * j[$] * Q[ue] * 2;
        for (let ue = 0, be = 0; ue < 3; ue++)
          for (let $ = ue ? 0 : 1; $ < 3 - ue; $++, be++) {
            const Se = j[$] * Q[ue] * 2;
            ge += k[be] * Se, ae += T[be] * Se;
          }
        const te = ce - 2 / 3 * ge, ke = (3 * ce - te + ae) / 2, Me = ke - ae;
        q.data[W] = Math.max(0, Math.min(255, Math.round(255 * ke))), q.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * Me))), q.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * te))), q.data[W + 3] = 255;
      }
    return F.putImageData(q, 0, 0), B.toDataURL();
  } catch {
    return null;
  }
}
var tf = /* @__PURE__ */ A("<span> </span>"), nf = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), rf = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function af(e, n) {
  kt(n, !0);
  const r = /* @__PURE__ */ I(() => [
    n.best && "Best",
    $a(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = rf();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  it(c, 20, () => t(r), (g) => g, (g, b) => {
    var x = tf();
    let m;
    var w = f(x);
    D(
      (k) => {
        m = ze(x, 1, "svelte-1q5l86f", null, m, k), L(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === $a(n.shot) })
      ]
    ), y(g, x);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var b = $t("Discard");
      y(g, b);
    }, v = (g) => {
      var b = nf(), x = Xe(b), m = f(x);
      D(() => L(m, n.shot.old ? "Turned down before" : "Discarded")), y(g, b);
    };
    X(d, (g) => {
      n.kept ? g(h) : g(v, -1);
    });
  }
  D(
    (g, b) => {
      s = ze(a, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), pe(a, "data-shot", n.shot.s), pe(a, "data-at", n.box.index), o = Mt(a, "", o, g), pe(l, "aria-label", n.shot.files[0]), pe(i, "src", b), pe(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Ci(n.shot.th)})` : null
      }),
      () => Ws(n.shot)
    ]
  ), V("contextmenu", a, function(...g) {
    n.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), y(e, a), St();
}
Ct(["contextmenu", "click"]);
const Li = "photos.theme", Oi = "dark";
function Ni() {
  return document.documentElement.dataset.theme === "light" ? "light" : Oi;
}
function sf() {
  const e = localStorage.getItem(Li), n = e === "dark" || e === "light" ? e : Oi;
  return document.documentElement.dataset.theme = n, n;
}
function Ii(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Li, e), e;
}
var of = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), lf = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), cf = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Qs(e, n) {
  kt(n, !0);
  let r = /* @__PURE__ */ U(Et(Ni()));
  const a = /* @__PURE__ */ I(() => t(r) === "dark" ? "White background" : "Black background");
  var s = cf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = of();
      y(u, d);
    }, c = (u) => {
      var d = lf();
      y(u, d);
    };
    X(l, (u) => {
      t(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    pe(s, "title", t(a)), pe(s, "aria-label", t(a));
  }), V("click", s, () => _(r, Ii(t(r) === "dark" ? "light" : "dark"), !0)), y(e, s), St();
}
Ct(["click"]);
var uf = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), df = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Di(e, n) {
  kt(n, !0);
  let r = se(n, "children", 3, void 0), a = se(n, "wide", 3, !1), s = se(n, "height", 15, 0);
  var o = df();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (m) => {
      var w = zn(), k = Xe(w);
      is(k, r), y(m, w);
    }, g = (m) => {
      var w = uf();
      y(m, w);
    };
    X(h, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var b = p(d, 2), x = f(b);
  Qs(x, {}), Yt(i, (m) => Kt?.(m)), ua(() => Rr(i, "clientHeight", s)), D(() => l = ze(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), y(e, o), St();
}
Ct(["click"]);
var ff = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), vf = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), hf = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), pf = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), gf = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), mf = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), _f = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), bf = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), wf = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function yf(e, n) {
  kt(n, !0);
  const r = 15, a = /* @__PURE__ */ I(() => n.members[n.index]), s = /* @__PURE__ */ I(() => t(a).twin ?? n.group.find((Y) => Y.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const Y = n.members.findIndex((Fe) => Fe.g === t(a).g), ye = n.members.filter((Fe) => Fe.g === t(a).g).length, Re = ye > r ? n.index : Y + Math.floor((ye - 1) / 2), Ye = Math.max(0, Math.min(Re - Math.floor(r / 2), n.members.length - r));
    return n.members.slice(Ye, Ye + r).map((Fe, Oe) => ({ item: Fe, at: Ye + Oe }));
  }), l = /* @__PURE__ */ I(() => n.members.map((Y, ye) => ({ item: Y, at: ye })).filter(({ item: Y, at: ye }) => Math.abs(ye - n.index) < 2 || Y.g === t(a).g && Math.abs(ye - n.index) < 12));
  let i = /* @__PURE__ */ U(0), c = /* @__PURE__ */ U(0);
  function u(Y) {
    if (!Y.w || !Y.h) return { w: t(i), h: t(c) };
    const ye = Math.min(t(i) / Y.w, t(c) / Y.h);
    return { w: Math.round(Y.w * ye), h: Math.round(Y.h * ye) };
  }
  let d = /* @__PURE__ */ U(null);
  At(() => {
    t(d).showModal(), t(d).focus();
  });
  let h = /* @__PURE__ */ U(null);
  At(() => {
    n.index, t(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = wf(), g = f(v), b = f(g), x = f(b), m = p(b, 2), w = f(m), k = p(m, 2);
  {
    var T = (Y) => {
      var ye = ff(), Re = f(ye);
      D((Ye) => L(Re, Ye), [() => $a(t(a))]), y(Y, ye);
    }, M = /* @__PURE__ */ I(() => $a(t(a)));
    X(k, (Y) => {
      t(M) && Y(T);
    });
  }
  var R = p(k, 4), O = f(R), B = p(R, 2);
  Yt(B, (Y) => Kt?.(Y));
  var F = p(g, 2), q = f(F);
  Yt(q, (Y) => Kt?.(Y));
  var j = p(q, 2);
  let Q;
  var N = f(j);
  it(N, 21, () => t(l), ({ item: Y, at: ye }) => Y.s, (Y, ye) => {
    let Re = () => t(ye).item, Ye = () => t(ye).at;
    const Fe = /* @__PURE__ */ I(() => u(Re()));
    var Oe = vf();
    let Ie, Ve;
    D(
      (Qe, at) => {
        pe(Oe, "src", Qe), Ie = ze(Oe, 1, "svelte-nogjv9", null, Ie, { now: Ye() === n.index }), Ve = Mt(Oe, "", Ve, at);
      },
      [
        () => vd(Re()),
        () => ({
          width: `${t(Fe).w ?? ""}px`,
          height: `${t(Fe).h ?? ""}px`,
          "background-image": `url(${Ws(Re()) ?? ""})`
        })
      ]
    ), y(Y, Oe);
  });
  var W = p(N, 2);
  {
    var de = (Y) => {
      var ye = hf();
      y(Y, ye);
    };
    X(W, (Y) => {
      t(s) && Y(de);
    });
  }
  var ce = p(j, 2);
  {
    var ge = (Y) => {
      const ye = /* @__PURE__ */ I(() => u(t(s)));
      var Re = pf(), Ye = f(Re), Fe = f(Ye);
      let Oe;
      var Ie = p(Ye, 2), Ve = f(Ie);
      D(
        (Qe) => {
          pe(Fe, "src", `/d/${t(s).s ?? ""}.webp`), Oe = Mt(Fe, "", Oe, {
            width: `${t(ye).w ?? ""}px`,
            height: `${t(ye).h ?? ""}px`
          }), L(Ve, `Already in your library${Qe ?? ""}`);
        },
        [
          () => t(s).t ? `, ${Us(t(s).t.slice(0, 10))}` : ""
        ]
      ), y(Y, Re);
    };
    X(ce, (Y) => {
      t(s) && Y(ge);
    });
  }
  var ae = p(ce, 2);
  Yt(ae, (Y) => Kt?.(Y));
  var te = p(F, 2), ke = f(te);
  it(ke, 21, () => t(o), ({ item: Y, at: ye }) => Y.s, (Y, ye) => {
    let Re = () => t(ye).item, Ye = () => t(ye).at;
    var Fe = gf();
    let Oe;
    var Ie = f(Fe);
    D(
      (Ve) => {
        Oe = ze(Fe, 1, "small svelte-nogjv9", null, Oe, {
          now: Ye() === n.index,
          out: !n.kept[Re().s],
          linked: Ye() > 0 && n.members[Ye() - 1].g === Re().g
        }), pe(Fe, "aria-label", Re().files[0]), pe(Ie, "src", Ve);
      },
      [() => Ws(Re())]
    ), V("click", Fe, () => n.ongo(Ye() - n.index)), y(Y, Fe);
  }), sn(ke, (Y) => _(h, Y), () => t(h));
  var Me = p(ke, 2), ue = f(Me);
  {
    var be = (Y) => {
      var ye = _f(), Re = f(ye);
      {
        var Ye = (Oe) => {
          var Ie = mf(), Ve = p(Xe(Ie));
          D(() => L(Ve, ` of ${n.group.length ?? ""}`)), y(Oe, Ie);
        }, Fe = (Oe) => {
          var Ie = $t();
          D((Ve) => L(Ie, `${Ve ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(t(a)) + 1]), y(Oe, Ie);
        };
        X(Re, (Oe) => {
          n.best ? Oe(Ye) : Oe(Fe, -1);
        });
      }
      y(Y, ye);
    };
    X(ue, (Y) => {
      n.group.length > 1 && Y(be);
    });
  }
  var $ = p(ue, 2);
  let Se;
  var oe = f($), Ae = p($, 2), Pe = f(Ae), Le = p(Pe), we = f(Le), le = p(Ae, 2);
  {
    var ve = (Y) => {
      var ye = bf();
      V("click", ye, function(...Re) {
        n.onbest?.apply(this, Re);
      }), y(Y, ye);
    };
    X(le, (Y) => {
      n.group.length > 1 && Y(ve);
    });
  }
  Yt(Me, (Y) => Kt?.(Y)), sn(v, (Y) => _(d, Y), () => t(d)), D(
    (Y, ye, Re, Ye) => {
      pe(v, "aria-label", t(a).files[0]), L(x, Y), L(w, `${ye ?? ""}${Re ?? ""} · ${Ye ?? ""}`), L(O, `${n.index + 1} of ${n.members.length ?? ""}`), q.disabled = n.index === 0, Q = ze(j, 1, "svelte-nogjv9", null, Q, { out: !n.kept[t(a).s] }), ae.disabled = n.index === n.members.length - 1, Se = ze($, 1, "state svelte-nogjv9", null, Se, { gone: !n.kept[t(a).s] }), L(oe, n.kept[t(a).s] ? "Keeping" : "Discarded"), L(Pe, `${n.kept[t(a).s] ? "Discard" : "Keep"} `), L(we, n.kept[t(a).s] ? "X" : "K");
    },
    [
      () => Us(Si(t(a))),
      () => t(a).sure ? t(a).t.slice(11, 16) + " · " : "",
      () => t(a).files.join(" + "),
      () => Rn(t(a).bytes)
    ]
  ), yt("cancel", v, (Y) => {
    Y.preventDefault(), n.onclose();
  }), yt("wheel", v, (Y) => Y.preventDefault()), V("click", B, function(...Y) {
    n.onclose?.apply(this, Y);
  }), V("click", q, () => n.ongo(-1)), Rr(N, "clientWidth", (Y) => _(i, Y)), Rr(N, "clientHeight", (Y) => _(c, Y)), V("click", ae, () => n.ongo(1)), V("click", Ae, function(...Y) {
    n.onflip?.apply(this, Y);
  }), y(e, v), St();
}
Ct(["click"]);
var xf = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), kf = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Sf = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ef = /* @__PURE__ */ A("<div><!></div>"), Mf = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Tf = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Af = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Rf = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Pf = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Cf = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), sl = /* @__PURE__ */ A("<li> </li>"), Lf = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Of = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Nf = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), If = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Df = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), jf = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function zf(e, n) {
  kt(n, !0);
  let r = se(n, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ U([]), o = /* @__PURE__ */ U(Et({})), l = /* @__PURE__ */ U(!1), i = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U("all"), u = /* @__PURE__ */ U([]), d = /* @__PURE__ */ U(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ U(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ U(!1), b = /* @__PURE__ */ U(
    ""
    // "add", "cancel" or "keys"
  ), x = /* @__PURE__ */ U([]), m = /* @__PURE__ */ U(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ U(0), k = /* @__PURE__ */ U(0), T = /* @__PURE__ */ U(800), M = /* @__PURE__ */ U(56);
  const R = /* @__PURE__ */ I(() => Pi(t(s))), O = /* @__PURE__ */ I(() => new Set([...t(R).values()].filter((C) => C.length > 1).map((C) => ks(C).s))), B = /* @__PURE__ */ I(() => Jd(t(u), t(w))), F = /* @__PURE__ */ I(() => t(B).rows.filter((C) => C.top + C.height > t(k) - a && C.top < t(k) + t(T) + a)), q = /* @__PURE__ */ I(() => {
    const C = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const z of t(s))
      t(o)[z.s] ? (C.keeping += 1, C.bytes += z.bytes, z.k === "video" && (C.videos += 1)) : z.old || (C.discarding += 1);
    return C;
  }), j = /* @__PURE__ */ I(() => Xs(t(q).keeping - t(q).videos, t(q).videos)), Q = /* @__PURE__ */ I(() => Object.keys(Wa).map((C) => [
    C,
    t(s).reduce((z, ie) => z + (Wa[C].has(ie, t(R), t(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      _(s, $d((await In.shots()).shots)), _(o, Object.fromEntries(t(s).map((C) => [C.s, C.keep])), !0), t(l) ? _(u, al(t(c), t(s), t(o))) : await ge(de.view ?? t(c)), _(l, !0);
    } catch (C) {
      _(i, C.message, !0);
    }
  }
  const W = "photos.import.places";
  let de = {};
  const ce = () => {
    t(l) && (de = {
      ...de,
      of: n.batch.created_at,
      view: t(c),
      [t(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(de)));
  };
  En(() => {
    const C = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    C.of === n.batch.created_at && (de = C), N();
  });
  async function ge(C) {
    ce();
    const z = C === t(c) && t(l) ? 0 : de[C] ?? 0;
    _(c, C, !0), _(u, al(C, t(s), t(o), t(R))), _(d, 0), _(h, v = !1, !0), await Ar(), scrollTo(0, z);
  }
  let ae = Promise.resolve();
  function te(C) {
    for (const [z, ie] of C) t(o)[z] = ie;
    ae = ae.then(async () => {
      try {
        for (const z of [!0, !1]) {
          const ie = C.filter((P) => P[1] === z).map((P) => P[0]);
          ie.length && await In.choose(z ? "keep" : "discard", ie);
        }
        _(i, "");
      } catch (z) {
        await N(), _(i, `That was not saved. ${z.message}`);
      }
    });
  }
  function ke(C) {
    const z = C.filter(([ie, P]) => t(o)[ie.s] !== P).map(([ie, P]) => [ie.s, P]);
    return z.length ? (_(x, [
      ...t(x),
      z.map(([ie, P]) => [ie, !P])
    ]), te(z), !0) : !1;
  }
  function Me() {
    const C = t(x).at(-1);
    if (!C) return;
    _(x, t(x).slice(0, -1)), te(C);
    const z = t(u).findIndex((ie) => ie.s === C[0][0]);
    z >= 0 && oe(z);
  }
  const ue = (C, z) => ke(t(R).get(C).map((ie) => [ie, z]));
  function be(C) {
    const z = ks(t(R).get(C));
    ke(t(R).get(C).map((ie) => [ie, ie === z])), t(g) && t(u).includes(z) && oe(t(u).indexOf(z));
  }
  function $(C) {
    _(d, C, !0), v = _(g, !0);
  }
  function Se(C) {
    const z = [
      { label: "Open", run: () => $(t(u).indexOf(C)) },
      {
        label: t(o)[C.s] ? "Discard" : "Keep",
        run: () => ke([[C, !t(o)[C.s]]])
      }
    ];
    return t(R).get(C.g).length < 2 ? z : [
      ...z,
      {
        label: "Keep only the best alike",
        run: () => be(C.g)
      },
      { label: "Keep all alike", run: () => ue(C.g, !0) },
      { label: "Discard all alike", run: () => ue(C.g, !1) }
    ];
  }
  async function oe(C) {
    _(d, Math.min(Math.max(C, 0), t(u).length - 1), !0), _(h, v = !0, !0), t(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ar();
    const z = Ae(t(d));
    if (!z) return;
    const ie = t(M) + 30;
    z.top < scrollY ? scrollTo({ top: z.top - 12 }) : z.top + z.height + ie > scrollY + innerHeight - 90 && scrollTo({ top: z.top + z.height + ie - innerHeight + 90 });
  }
  const Ae = (C) => t(B).rows.find((z) => z.tiles?.some((ie) => ie.index === C));
  function Pe() {
    const C = Ae(t(d)), z = C && C.top + t(M) + 30 - scrollY;
    return v && C && z + C.height > t(M) && z < innerHeight;
  }
  function Le(C) {
    if (!C.movementX && !C.movementY) return;
    const z = C.target.closest("[data-shot]");
    z && (_(d, Number(z.dataset.at), !0), v = !0, _(h, !1));
  }
  function we(C) {
    if (t(b) || t(m) || !t(u).length || C.altKey || C.metaKey) return;
    const z = C.key.length === 1 ? C.key.toLowerCase() : C.key, ie = t(u)[t(d)];
    if (C.ctrlKey) {
      if (z !== "z") return;
      Me();
    } else if (z === "Escape") _(g, !1);
    else if (z === "?") _(b, "keys");
    else if (z === "u") Me();
    else {
      if ((z === "Enter" || z === " ") && C.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (le.has(z)) {
        if (!t(g) && !Pe()) oe(Y());
        else if (t(g) && (z === "ArrowUp" || z === "ArrowDown"))
          oe(Qd(t(u), t(d), z === "ArrowDown" ? 1 : -1));
        else if (z.startsWith("Arrow")) oe(Zd(t(B).rows, t(d), z));
        else if (z === "Enter" || z === " ")
          _(g, !t(g)), _(h, !0);
        else if (z === "a") ue(ie.g, !0);
        else if (z === "b") be(ie.g);
        else if (z === "k") ke([[ie, !0]]);
        else if ((z === "x" || z === "Delete") && C.shiftKey) ue(ie.g, !1);
        else if (z === "x" || z === "Delete") {
          const P = t(o)[ie.s];
          ke([[ie, !P]]), P && t(g) && oe(t(d) + 1);
        }
      } else return;
    }
    !t(g) && !C.ctrlKey && z.length === 1 && _(h, v, !0), C.preventDefault();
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
  function ve(C) {
    const z = C.filter((ie) => t(u)[ie].k === "video").length;
    return Xs(C.length - z, z);
  }
  function Y() {
    return t(B).rows.find((z) => z.tiles?.some((ie) => ie.index !== void 0) && z.top >= scrollY)?.tiles.find((z) => z.index !== void 0).index ?? 0;
  }
  function ye(C) {
    const z = t(R).get(C.g), ie = z.filter((ee) => t(o)[ee.s]), P = C.size < z.length ? `${C.size} of ${z.length} alike` : `${z.length} alike`;
    return {
      several: z.length > 1,
      says: z.length > 1 ? P : "Like one you have",
      twin: z.length > 1 && z.some((ee) => ee.twin) ? "and like one you have" : "",
      keeping: ie.length < z.length ? `keeping ${ie.length ? dt(ie.length) : "none"}` : "",
      best: ie.length === 1 && ie[0] === ks(z),
      all: ie.length === z.length,
      none: !ie.length
    };
  }
  var Re = jf();
  yt("keydown", an, we), yt("pagehide", an, ce);
  var Ye = Xe(Re);
  Di(Ye, {
    wide: !0,
    get height() {
      return t(M);
    },
    set height(C) {
      _(M, C, !0);
    },
    children: (C, z) => {
      var ie = zn(), P = Xe(ie);
      it(P, 17, () => t(Q), ([ee, me]) => ee, (ee, me) => {
        var he = /* @__PURE__ */ I(() => Dr(t(me), 2));
        let Ne = () => t(he)[0], J = () => t(he)[1];
        var xe = zn(), Ge = Xe(xe);
        {
          var Be = (Ce) => {
            var De = xf();
            let Ke;
            var et = f(De), st = p(et), lt = f(st);
            D(
              (Ee) => {
                Ke = ze(De, 1, "menu", null, Ke, { on: t(c) === Ne() }), pe(De, "aria-pressed", t(c) === Ne()), L(et, `${Wa[Ne()].label ?? ""} `), L(lt, Ee);
              },
              [() => dt(J())]
            ), V("click", De, () => ge(Ne())), y(Ce, De);
          };
          X(Ge, (Ce) => {
            (J() || Ne() === "all" || Ne() === t(c)) && Ce(Be);
          });
        }
        y(ee, xe);
      }), y(C, ie);
    },
    $$slots: { default: !0 }
  });
  var Fe = p(Ye, 2);
  let Oe;
  var Ie = f(Fe);
  let Ve;
  it(Ie, 21, () => t(F), (C) => C.top, (C, z) => {
    var ie = zn(), P = Xe(ie);
    {
      var ee = (he) => {
        var Ne = Tf();
        let J;
        var xe = f(Ne);
        it(xe, 17, () => t(z).panels, (Be) => Be.x, (Be, Ce) => {
          var De = Ef();
          let Ke, et;
          var st = f(De);
          {
            var lt = (Ee) => {
              const Ue = /* @__PURE__ */ I(() => ye(t(Ce)));
              var ot = Sf(), wt = Xe(ot), bt = f(wt), Wt = f(bt), Ut = p(bt, 2);
              {
                var on = (Tt) => {
                  var Rt = $t();
                  D((re) => L(Rt, re), [
                    () => [t(Ue).twin, t(Ue).keeping].filter(Boolean).join(", ")
                  ]), y(Tt, Rt);
                };
                X(Ut, (Tt) => {
                  t(Ce).w > 480 && Tt(on);
                });
              }
              var Lt = p(wt, 2);
              {
                var Nt = (Tt) => {
                  var Rt = kf(), re = Xe(Rt), je = p(re, 2), qe = p(je, 2);
                  D(() => {
                    re.disabled = t(Ue).best, je.disabled = t(Ue).all, qe.disabled = t(Ue).none;
                  }), V("click", re, () => be(t(Ce).g)), V("click", je, () => ue(t(Ce).g, !0)), V("click", qe, () => ue(t(Ce).g, !1)), y(Tt, Rt);
                };
                X(Lt, (Tt) => {
                  t(Ue).several && Tt(Nt);
                });
              }
              D(() => L(Wt, t(Ue).says)), y(Ee, ot);
            };
            X(st, (Ee) => {
              t(Ce).label && Ee(lt);
            });
          }
          D(() => {
            Ke = ze(De, 1, "panel svelte-1bn1j5r", null, Ke, { first: t(Ce).label, last: t(Ce).last }), et = Mt(De, "", et, {
              left: `${t(Ce).x ?? ""}px`,
              width: `${t(Ce).w ?? ""}px`,
              height: `${t(Ce).h ?? ""}px`
            });
          }), y(Be, De);
        });
        var Ge = p(xe, 2);
        it(Ge, 17, () => t(z).tiles, (Be) => Be.twin ? `twin ${Be.x}` : t(u)[Be.index].s, (Be, Ce) => {
          var De = zn(), Ke = Xe(De);
          {
            var et = (lt) => {
              var Ee = Mf();
              let Ue;
              var ot = f(Ee);
              D(() => {
                Ue = Mt(Ee, "", Ue, {
                  left: `${t(Ce).x ?? ""}px`,
                  top: `${t(Ce).y ?? ""}px`,
                  width: `${t(Ce).w ?? ""}px`,
                  height: `${t(Ce).h ?? ""}px`
                }), pe(ot, "src", `/t/${t(Ce).twin.s ?? ""}.webp`);
              }), y(lt, Ee);
            }, st = (lt) => {
              const Ee = /* @__PURE__ */ I(() => t(u)[t(Ce).index]);
              {
                let Ue = /* @__PURE__ */ I(() => t(O).has(t(Ee).s)), ot = /* @__PURE__ */ I(() => t(h) && t(d) === t(Ce).index);
                af(lt, {
                  get shot() {
                    return t(Ee);
                  },
                  get box() {
                    return t(Ce);
                  },
                  get kept() {
                    return t(o)[t(Ee).s];
                  },
                  get best() {
                    return t(Ue);
                  },
                  get focused() {
                    return t(ot);
                  },
                  onopen: () => $(t(Ce).index),
                  onflip: () => ke([[t(Ee), !t(o)[t(Ee).s]]]),
                  onmenu: (wt) => {
                    wt.preventDefault(), _(d, t(Ce).index, !0), _(m, { x: wt.clientX, y: wt.clientY, shot: t(Ee) });
                  }
                });
              }
            };
            X(Ke, (lt) => {
              t(Ce).twin ? lt(et) : lt(st, -1);
            });
          }
          y(Be, De);
        }), D(() => J = Mt(Ne, "", J, {
          top: `${t(z).top ?? ""}px`,
          height: `${t(z).height ?? ""}px`
        })), y(he, Ne);
      }, me = (he) => {
        var Ne = Af();
        let J;
        var xe = f(Ne), Ge = p(xe), Be = f(Ge);
        D(
          (Ce, De) => {
            J = Mt(Ne, "", J, { top: `${t(z).top ?? ""}px` }), L(xe, `${Ce ?? ""} `), L(Be, De);
          },
          [
            () => Us(t(z).day),
            () => ve(t(z).indices)
          ]
        ), y(he, Ne);
      };
      X(P, (he) => {
        t(z).tiles ? he(ee) : he(me, -1);
      });
    }
    y(C, ie);
  });
  var Qe = p(Ie, 2);
  {
    var at = (C) => {
      var z = Rf(), ie = f(z);
      D(() => L(ie, t(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(C, z);
    };
    X(Qe, (C) => {
      t(l) && !t(u).length && C(at);
    });
  }
  var ne = p(Fe, 2);
  {
    var He = (C) => {
      var z = Cf(), ie = f(z);
      {
        var P = (lt) => {
          var Ee = Pf(), Ue = f(Ee);
          D(() => L(Ue, t(i) || r())), y(lt, Ee);
        };
        X(ie, (lt) => {
          (t(i) || r()) && lt(P);
        });
      }
      var ee = p(ie, 2), me = f(ee);
      let he;
      var Ne = p(f(me)), J = f(Ne), xe = p(Ne, 4);
      let Ge;
      var Be = f(xe), Ce = p(me, 2), De = p(Ce, 2), Ke = p(De, 2), et = p(Ke, 2), st = f(et);
      Yt(ee, (lt) => Kt?.(lt)), D(
        (lt, Ee, Ue) => {
          he = Mt(me, "", he, lt), L(J, Ee), Ge = ze(xe, 1, "svelte-1bn1j5r", null, Ge, { some: t(q).discarding }), L(Be, Ue), Ke.disabled = !t(x).length, et.disabled = !t(l), L(st, t(j) ? `Add ${t(j)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(t(s).length).length ?? ""}ch` }),
          () => dt(t(q).keeping),
          () => dt(t(q).discarding)
        ]
      ), V("click", Ce, () => _(b, "cancel")), V("click", De, () => _(b, "keys")), V("click", Ke, Me), V("click", et, () => _(b, "add")), y(C, z);
    };
    X(ne, (C) => {
      (t(l) || t(i)) && C(He);
    });
  }
  var tt = p(ne, 2);
  {
    var nt = (C) => {
      {
        let z = /* @__PURE__ */ I(() => Se(t(m).shot));
        Mi(C, {
          get x() {
            return t(m).x;
          },
          get y() {
            return t(m).y;
          },
          get items() {
            return t(z);
          },
          onclose: () => _(m, null)
        });
      }
    };
    X(tt, (C) => {
      t(m) && C(nt);
    });
  }
  var vt = p(tt, 2);
  {
    var Ze = (C) => {
      const z = /* @__PURE__ */ I(() => t(R).get(t(u)[t(d)].g));
      {
        let ie = /* @__PURE__ */ I(() => t(O).has(t(u)[t(d)].s));
        yf(C, {
          get members() {
            return t(u);
          },
          get index() {
            return t(d);
          },
          get kept() {
            return t(o);
          },
          get best() {
            return t(ie);
          },
          get group() {
            return t(z);
          },
          ongo: (P) => oe(t(d) + P),
          onflip: () => ke([
            [
              t(u)[t(d)],
              !t(o)[t(u)[t(d)].s]
            ]
          ]),
          onbest: () => be(t(u)[t(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    X(vt, (C) => {
      t(g) && t(u)[t(d)] && C(Ze);
    });
  }
  var ht = p(vt, 2);
  {
    var rt = (C) => {
      {
        let z = /* @__PURE__ */ I(() => t(j) ? `Add ${t(j)}?` : "Finish without adding any?"), ie = /* @__PURE__ */ I(() => t(j) ? `Add ${t(j)}` : "Finish");
        xs(C, {
          get title() {
            return t(z);
          },
          get yes() {
            return t(ie);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await ae, n.onadd();
          },
          children: (P, ee) => {
            var me = Lf(), he = f(me);
            {
              var Ne = (De) => {
                var Ke = sl(), et = f(Ke);
                D((st) => L(et, `${st ?? ""} will be copied into the library.`), [() => Rn(t(q).bytes)]), y(De, Ke);
              };
              X(he, (De) => {
                t(j) && De(Ne);
              });
            }
            var J = p(he, 2);
            {
              var xe = (De) => {
                var Ke = sl(), et = f(Ke);
                D((st) => L(et, `The ${st ?? ""} discarded will be remembered as turned down.`), [() => dt(t(q).discarding)]), y(De, Ke);
              };
              X(J, (De) => {
                t(q).discarding && De(xe);
              });
            }
            var Ge = p(J, 2), Be = p(f(Ge)), Ce = f(Be);
            D(
              (De) => {
                pe(Be, "title", n.batch.source), L(Ce, De);
              },
              [() => cs(n.batch.source)]
            ), y(P, me);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (C) => {
      xs(C, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (z, ie) => {
          var P = Of();
          y(z, P);
        },
        $$slots: { default: !0 }
      });
    }, Je = (C) => {
      xs(C, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (z, ie) => {
          var P = Df(), ee = Xe(P);
          it(
            ee,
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
            ([me, he]) => me,
            (me, he) => {
              var Ne = /* @__PURE__ */ I(() => Dr(he, 2));
              let J = () => t(Ne)[0], xe = () => t(Ne)[1];
              var Ge = If(), Be = Xe(Ge);
              it(Be, 20, () => J().split(" "), (Ke) => Ke, (Ke, et) => {
                var st = Nf(), lt = f(st);
                D(() => L(lt, et)), y(Ke, st);
              });
              var Ce = p(Be, 2), De = f(Ce);
              D(() => L(De, xe())), y(me, Ge);
            }
          ), y(z, P);
        },
        $$slots: { default: !0 }
      });
    };
    X(ht, (C) => {
      t(b) === "add" ? C(rt) : t(b) === "cancel" ? C(ct, 1) : t(b) === "keys" && C(Je, 2);
    });
  }
  D(() => {
    Oe = Mt(Fe, "", Oe, { "padding-top": `${t(M) + 30}px` }), Ve = Mt(Ie, "", Ve, { height: `${t(B).height ?? ""}px` });
  }), nd("y", () => t(k), (C) => _(k, C, !0)), wi("innerHeight", (C) => _(T, C, !0)), V("pointermove", Ie, Le), Rr(Ie, "clientWidth", (C) => _(w, C)), y(e, Re), St();
}
Ct(["click", "pointermove"]);
var Ff = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Bf = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), qf = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Hf = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Yf(e, n) {
  kt(n, !0);
  let r = se(n, "error", 3, ""), a = /* @__PURE__ */ U(""), s = /* @__PURE__ */ U(
    null
    // until the first answer
  ), o = /* @__PURE__ */ U(!1), l = /* @__PURE__ */ U(""), i = /* @__PURE__ */ U(""), c = /* @__PURE__ */ U(void 0);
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
      v && (_(a, v, !0), await Ar(), t(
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
  bo(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var b = Hf(), x = p(Xe(b), 2);
      it(
        x,
        17,
        () => t(s) ?? [],
        (j) => j.path,
        (j, Q) => {
          var N = Ff(), W = p(f(N), 2), de = f(W), ce = f(de), ge = p(de, 2), ae = f(ge), te = p(W, 2), ke = f(te);
          D(
            (Me, ue) => {
              N.disabled = !!t(l), pe(N, "title", t(Q).path), L(ce, t(Q).label || "Card"), L(ae, `${Me ?? ""} · ${ue ?? ""} on it`), L(ke, t(l) === t(Q).path ? "Starting…" : "Find new photos");
            },
            [
              () => cs(t(Q).path, 40),
              () => Rn(t(Q).used)
            ]
          ), V("click", N, () => h(t(Q).path)), y(j, N);
        },
        (j) => {
          var Q = Bf(), N = f(Q);
          D(() => L(N, t(s) ? "Put a card in and it will show up here." : "")), y(j, Q);
        }
      );
      var m = p(x, 2), w = p(f(m), 2), k = f(w);
      Kl(k);
      var T = p(k, 2), M = f(T), R = p(T, 2);
      let O;
      var B = f(R);
      sn(R, (j) => _(c, j), () => t(c));
      var F = p(m, 2);
      {
        var q = (j) => {
          var Q = qf(), N = f(Q);
          D(() => L(N, t(i) || r())), y(j, Q);
        };
        X(F, (j) => {
          (t(i) || r()) && j(q);
        });
      }
      D(
        (j, Q) => {
          pe(k, "title", t(a)), T.disabled = t(o), L(M, t(o) ? "Choosing…" : "Choose…"), O = ze(R, 1, "menu", null, O, j), R.disabled = Q, L(B, t(l) && t(l) === t(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: t(a).trim() }),
          () => !t(a).trim() || !!t(l)
        ]
      ), yt("submit", m, (j) => {
        j.preventDefault(), h(t(a));
      }), bi(k, () => t(a), (j) => _(a, j)), V("click", T, d), y(v, b);
    },
    $$slots: { default: !0 }
  }), St();
}
Ct(["click"]);
var Kf = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Wf = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Uf = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Gf = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Xf = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Vf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Jf = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Zf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Qf = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), $f = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function ev(e, n) {
  kt(n, !0);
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
  ], s = /* @__PURE__ */ I(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => t(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => t(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ I(() => t(l) ? t(o).indexOf(t(l).step) : 0), c = /* @__PURE__ */ I(() => t(l)?.step === "reading" || t(l)?.step === "copying"), u = (b) => t(c) ? Rn(b) : dt(b), d = /* @__PURE__ */ I(() => t(l)?.total ? Math.min(t(l).done / t(l).total, 1) : null), h = /* @__PURE__ */ I(() => t(d) > 0.05 ? pd(t(l).left) : ""), v = /* @__PURE__ */ I(() => a.filter(([b]) => b === "new" || n.batch?.counts[b])), g = /* @__PURE__ */ I(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ I(() => n.running === "drop" ? "Cancelling the import…" : t(s) ? "Adding your photos" : "Looking for new photos");
    bo(e, {
      get title() {
        return t(b);
      },
      children: (x, m) => {
        var w = $f(), k = Xe(w), T = f(k), M = p(k, 2);
        {
          var R = (O) => {
            var B = Qf(), F = Xe(B);
            Ys(F, () => t(i), (Me) => {
              var ue = Kf();
              let be;
              var $ = f(ue);
              let Se;
              D(
                (oe) => {
                  be = ze(ue, 1, "track svelte-1p70u5a", null, be, { unknown: n.running && !t(d) }), pe(ue, "aria-label", r[t(o)[t(i)]]), pe(ue, "aria-valuenow", oe), Se = Mt($, "", Se, {
                    width: `${(t(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => t(d) === null ? void 0 : Math.round(t(d) * 100)
                ]
              ), y(Me, ue);
            });
            var q = p(F, 2), j = f(q), Q = f(j), N = p(j, 2), W = f(N), de = p(q, 2);
            it(de, 22, () => t(o), (Me) => Me, (Me, ue, be) => {
              var $ = Uf();
              let Se;
              var oe = f($), Ae = f(oe);
              {
                var Pe = (we) => {
                  var le = Wf();
                  y(we, le);
                };
                X(Ae, (we) => {
                  t(be) < t(i) && we(Pe);
                });
              }
              var Le = p(oe);
              D(() => {
                pe($, "aria-current", t(be) === t(i) ? "step" : void 0), Se = ze($, 1, "svelte-1p70u5a", null, Se, {
                  done: t(be) < t(i),
                  now: t(be) === t(i),
                  still: !n.running
                }), L(Le, ` ${r[ue] ?? ""}`);
              }), y(Me, $);
            });
            var ce = p(de, 2);
            {
              var ge = (Me) => {
                var ue = Xf(), be = f(ue), $ = f(be), Se = f($), oe = p($), Ae = f(oe), Pe = p(be, 2);
                it(Pe, 17, () => t(v), ([Le, we]) => Le, (Le, we) => {
                  var le = /* @__PURE__ */ I(() => Dr(t(we), 2));
                  let ve = () => t(le)[0], Y = () => t(le)[1];
                  var ye = Gf(), Re = f(ye), Ye = f(Re), Fe = p(Re), Oe = f(Fe);
                  D(
                    (Ie) => {
                      ze(ye, 1, vo(ve()), "svelte-1p70u5a"), L(Ye, Ie), L(Oe, Y());
                    },
                    [
                      () => n.batch?.files ? dt(n.batch.counts[ve()] ?? 0) : "–"
                    ]
                  ), y(Le, ye);
                }), D(
                  (Le, we) => {
                    L(Se, Le), L(Ae, `found${we ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? dt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${Rn(n.batch.bytes)}` : ""
                  ]
                ), y(Me, ue);
              };
              X(ce, (Me) => {
                t(s) || Me(ge);
              });
            }
            var ae = p(ce, 2);
            {
              var te = (Me) => {
                var ue = Vf(), be = p(f(ue), 2);
                V("click", be, function(...$) {
                  n.onstop?.apply(this, $);
                }), y(Me, ue);
              }, ke = (Me) => {
                var ue = Zf(), be = f(ue);
                let $;
                var Se = f(be), oe = p(be, 2);
                {
                  var Ae = (Le) => {
                    var we = Jf();
                    V("click", we, function(...le) {
                      n.oncancel?.apply(this, le);
                    }), y(Le, we);
                  };
                  X(oe, (Le) => {
                    t(s) || Le(Ae);
                  });
                }
                var Pe = p(oe, 2);
                D(
                  (Le) => {
                    $ = ze(be, 1, "svelte-1p70u5a", null, $, Le), L(Se, t(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(t(g)) })
                  ]
                ), V("click", Pe, function(...Le) {
                  n.oncontinue?.apply(this, Le);
                }), y(Me, ue);
              };
              X(ae, (Me) => {
                n.running ? Me(te) : Me(ke, -1);
              });
            }
            D(
              (Me) => {
                L(Q, `${Me ?? ""} `), L(W, n.running ? t(h) : "");
              },
              [
                () => t(l)?.total ? `${u(t(l).done)} of ${u(t(l).total)}` : ""
              ]
            ), y(O, B);
          };
          X(M, (O) => {
            n.running !== "drop" && O(R);
          });
        }
        D(
          (O) => {
            pe(k, "title", n.batch?.source), L(T, `${O ?? ""} `);
          },
          [
            () => n.batch ? cs(n.batch.source, 72) : ""
          ]
        ), y(x, w);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
Ct(["click"]);
var tv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), nv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), rv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function av(e, n) {
  kt(n, !0);
  let r = /* @__PURE__ */ U(null), a = /* @__PURE__ */ U("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ U(Et(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => t(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !t(l) || t(l).phase === "done" && t(o) === t(l).created_at ? "start" : t(l).phase);
  async function c() {
    try {
      _(r, await In.status(), !0), _(a, "");
    } catch (x) {
      _(a, x.message, !0);
    }
  }
  async function u(x) {
    try {
      await x(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  At(() => {
    const x = { scan: "Looking for photos", add: "Adding photos" }[t(r)?.running], m = { review: "Ready to review", done: "Photos added" }[t(i)];
    document.title = x ? `${x}…` : m ?? "Add photos";
  }), En(() => {
    let x = 0;
    const m = async () => {
      (t(r) === null || t(r).running || !t(a)) && await c(), x = setTimeout(m, t(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(x);
  });
  function d() {
    _(o, t(l).created_at, !0), localStorage.setItem(s, t(o));
  }
  var h = zn(), v = Xe(h);
  {
    var g = (x) => {
      {
        let m = /* @__PURE__ */ I(() => t(r).error || t(a));
        zf(x, {
          get batch() {
            return t(l);
          },
          onadd: () => u(In.add),
          oncancel: () => u(In.drop),
          get error() {
            return t(m);
          }
        });
      }
    }, b = (x) => {
      var m = rv(), w = Xe(m);
      Di(w, {});
      var k = p(w, 2), T = f(k);
      {
        var M = (q) => {
          var j = tv(), Q = f(j);
          D(() => L(Q, t(a) || "Loading…")), y(q, j);
        }, R = (q) => {
          var j = nv();
          y(q, j);
        }, O = (q) => {
          {
            let j = /* @__PURE__ */ I(() => t(a) || t(r).error);
            Yf(q, {
              onscan: (Q) => u(() => In.scan(Q)),
              get error() {
                return t(j);
              }
            });
          }
        }, B = (q) => {
          Hd(q, {
            get batch() {
              return t(l);
            },
            onread: d
          });
        }, F = (q) => {
          {
            let j = /* @__PURE__ */ I(() => t(i) === "start" ? null : t(l)), Q = /* @__PURE__ */ I(() => t(a) || t(r).error);
            ev(q, {
              get batch() {
                return t(j);
              },
              get running() {
                return t(r).running;
              },
              get error() {
                return t(Q);
              },
              onstop: () => u(In.stop),
              oncontinue: () => u(() => t(i) === "adding" ? In.add() : In.scan()),
              oncancel: () => u(In.drop)
            });
          }
        };
        X(T, (q) => {
          t(r) === null ? q(M) : t(r).ready ? t(i) === "start" && t(r).running !== "scan" ? q(O, 2) : t(i) === "done" && !t(r).running ? q(B, 3) : q(F, -1) : q(R, 1);
        });
      }
      y(x, m);
    };
    X(v, (x) => {
      t(i) === "review" && !t(r).running ? x(g) : x(b, -1);
    });
  }
  y(e, h), St();
}
const la = "G:\\photos", ol = [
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
    toRule: (e, n) => ({
      column: "dir_under",
      op: "=",
      value: n ? `${la}\\${n}\\${e.key}` : `${la}\\${e.key}`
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
function ji(e) {
  const n = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (n <= 0) return "";
  const r = e.slice(0, n), a = la.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function wo(e, n) {
  const r = n.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function sv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const ll = { width: "wide", height: "tall", long_edge: "on the long side" };
function ts(e) {
  const { column: n, op: r, value: a } = e;
  if (n in ll)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${ll[n]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return n === "dir_segment" ? `Every folder named “${a}”` : n === "dir_under" ? `Everything in ${a}` : n === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function ov(e, n) {
  return typeof e == "string" && typeof n == "string" ? e.toLowerCase() === n.toLowerCase() : e === n;
}
function zi(e, n) {
  if (!n) return null;
  const r = e.find(
    (a) => a.term && a.term.column === n.column && a.term.op === n.op && ov(a.term.value, n.value)
  );
  return r ? r.decision : null;
}
const Fa = (e, n = pn, r = pn, a = pn, s = pn) => {
  var o = lv(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  D(
    (g, b) => {
      ze(l, 1, vo(n()), "svelte-1vgp6n7"), L(i, r()), L(d, g), L(v, b);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : Rn(s())
    ]
  ), y(e, o);
};
var lv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), iv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function cv(e, n) {
  kt(n, !0);
  let r = se(n, "counts", 3, null), a = se(n, "files", 3, null), s = se(n, "filesAt", 3, null), o = se(n, "stale", 3, !1), l = se(n, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = iv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  Fa(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  Fa(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = p(u, 2), x = p(f(b), 2), m = f(x);
  let w;
  var k = f(m);
  Fa(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var T = p(k, 2);
  Fa(T, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var M = p(m, 2), R = f(M), O = p(x, 2);
  let B;
  var F = f(O);
  {
    var q = (W) => {
      var de = $t("This can take half a minute.");
      y(W, de);
    }, j = (W) => {
      var de = $t("Rules changed since this count. Recounting can take half a minute.");
      y(W, de);
    }, Q = (W) => {
      var de = $t();
      D(() => L(de, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, de);
    }, N = (W) => {
      var de = $t("Not counted yet.");
      y(W, de);
    };
    X(F, (W) => {
      t(i) ? W(q) : o() ? W(j, 1) : a() ? W(Q, 2) : W(N, -1);
    });
  }
  D(() => {
    d = ze(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), w = ze(m, 1, "svelte-1vgp6n7", null, w, { outdated: o() || t(i) }), M.disabled = t(i), L(R, t(i) ? "Counting…" : "Recount"), B = ze(O, 1, "svelte-1vgp6n7", null, B, { stale: o() });
  }), V("click", M, function(...W) {
    n.onfiles?.apply(this, W);
  }), y(e, c), St();
}
Ct(["click"]);
let il = "";
var uv = /* @__PURE__ */ A('<span class="badge"> </span>'), dv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), fv = /* @__PURE__ */ A('<button class="link">Clear</button>'), vv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), hv = /* @__PURE__ */ A('<span class="n"> </span>'), pv = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), gv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), mv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), _v = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function bv(e, n) {
  kt(n, !0);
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
    const [O, B] = [
      l[r()[R - 1]?.name],
      l[r()[R].name]
    ];
    return O !== void 0 && B !== void 0 && O !== B;
  };
  let c = /* @__PURE__ */ U(Et(il)), u = /* @__PURE__ */ U("");
  const d = (R) => a()[R] ?? [], h = /* @__PURE__ */ I(() => r().find((R) => R.name === t(c)) ?? r().find((R) => d(R.name).length > 0) ?? r().find((R) => R.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ I(() => t(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (t(h)?.options ?? []).filter((R) => t(v).every((O) => R.label.toLowerCase().includes(O))));
  function b(R) {
    _(c, il = R, !0), _(u, "");
  }
  function x(R) {
    R.key !== "Escape" || !t(u) || (R.preventDefault(), R.stopPropagation(), _(u, ""));
  }
  function m(R) {
    const O = d(t(h).name);
    s()(t(h).name, O.includes(R) ? O.filter((B) => B !== R) : [...O, R]);
  }
  var w = _v(), k = f(w);
  it(k, 23, r, (R) => R.name, (R, O, B, F) => {
    const q = /* @__PURE__ */ I(() => d(t(O).name).length);
    var j = dv();
    let Q;
    var N = f(j), W = f(N), de = p(N, 2);
    {
      var ce = (ge) => {
        var ae = uv(), te = f(ae);
        D(() => L(te, t(q))), y(ge, ae);
      };
      X(de, (ge) => {
        t(q) && ge(ce);
      });
    }
    D(
      (ge) => {
        Q = ze(j, 1, "item kind svelte-19tg5h7", null, Q, ge), pe(j, "aria-selected", t(O) === t(h)), pe(j, "data-current", t(O) === t(h)), L(W, t(O).title);
      },
      [
        () => ({
          here: t(O) === t(h),
          starts: i(t(B))
        })
      ]
    ), V("click", j, () => b(t(O).name)), y(R, j);
  });
  var T = p(k, 2);
  {
    var M = (R) => {
      var O = mv(), B = f(O), F = f(B), q = f(F), j = p(F, 2);
      {
        var Q = (ge) => {
          var ae = fv();
          V("click", ae, () => s()(t(h).name, [])), y(ge, ae);
        }, N = /* @__PURE__ */ I(() => d(t(h).name).length);
        X(j, (ge) => {
          t(N) && ge(Q);
        });
      }
      var W = p(B, 2);
      {
        var de = (ge) => {
          var ae = vv();
          D(() => pe(ae, "aria-label", `Search ${t(h).title ?? ""}`)), V("keydown", ae, x), bi(ae, () => t(u), (te) => _(u, te)), y(ge, ae);
        };
        X(W, (ge) => {
          t(h).options.length > o && ge(de);
        });
      }
      var ce = p(W, 2);
      it(
        ce,
        21,
        () => t(g),
        (ge) => ge.value,
        (ge, ae) => {
          const te = /* @__PURE__ */ I(() => d(t(h).name).includes(t(ae).value));
          var ke = pv();
          let Me;
          var ue = p(f(ke), 2), be = f(ue), $ = p(ue, 2);
          {
            var Se = (oe) => {
              var Ae = hv(), Pe = f(Ae);
              D((Le) => L(Pe, Le), [() => dt(t(ae).count)]), y(oe, Ae);
            };
            X($, (oe) => {
              t(ae).count !== null && oe(Se);
            });
          }
          D(() => {
            Me = ze(ke, 1, "item", null, Me, { on: t(te) }), pe(ke, "aria-checked", t(te)), pe(ke, "title", t(ae).label), L(be, t(ae).label);
          }), V("click", ke, () => m(t(ae).value)), y(ge, ke);
        },
        (ge) => {
          var ae = gv(), te = f(ae);
          D((ke) => L(te, ke), [
            () => t(u) ? `Nothing matches “${t(u).trim()}”` : "Nothing here"
          ]), y(ge, ae);
        }
      ), D(() => {
        pe(O, "aria-label", t(h).title), L(q, t(h).title);
      }), y(R, O);
    };
    X(T, (R) => {
      t(h) && R(M);
    });
  }
  y(e, w), St();
}
Ct(["click", "keydown"]);
var wv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ba(e, n) {
  kt(n, !0);
  let r = se(n, "left", 3, 0), a = /* @__PURE__ */ U(null);
  En(() => {
    const i = t(a).querySelector('[data-item][data-current="true"]') ?? t(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = wv();
  let o;
  var l = f(s);
  is(l, () => n.children), sn(s, (i) => _(a, i), () => t(a)), Yt(s, (i) => Kt?.(i)), D(() => {
    pe(s, "aria-label", n.label), o = Mt(s, "", o, { left: `${r() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    Ei?.apply(this, i);
  }), lr(1, s, () => oa, () => ({ duration: 180 })), lr(2, s, () => oa, () => ({ duration: 110 })), y(e, s), St();
}
Ct(["keydown"]);
const Fi = "photos.stack", yo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Ss = { on: !0, look: yo[0].value, level: null };
function yv(e) {
  let n = null;
  try {
    n = JSON.parse(e ?? "");
  } catch {
    return { ...Ss };
  }
  return n === null || typeof n != "object" ? { ...Ss } : {
    on: n.on !== !1,
    look: yo.some((r) => r.value === n.look) ? n.look : Ss.look,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function xv() {
  return yv(localStorage.getItem(Fi));
}
function cl({ on: e, look: n, level: r }) {
  const a = { on: e, look: n, level: r };
  return localStorage.setItem(Fi, JSON.stringify(a)), a;
}
function kv(e, n) {
  return e.level === null || n.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ul(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Sv = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Ev = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Mv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Tv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Av = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Rv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Pv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Cv(e, n) {
  kt(n, !0);
  let r = se(n, "offered", 3, null), a = se(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(n, "none", 3, !1), o = se(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => n.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ U(null);
  function u(T) {
    const M = { ...n.stacking, ...T };
    a().photos > 0 ? _(c, M, !0) : o()(M);
  }
  function d(T) {
    T !== t(i) && u({ level: T === r().default ? null : T });
  }
  var h = Pv(), v = f(h), g = p(f(v), 2);
  let b;
  var x = p(v, 2);
  {
    var m = (T) => {
      var M = Av(), R = Xe(M), O = p(f(R), 2);
      it(O, 21, () => yo, (Q) => Q.value, (Q, N) => {
        var W = Sv();
        let de;
        var ce = f(W), ge = p(ce);
        D(() => {
          de = ze(W, 1, "look svelte-qfl0n1", null, de, { on: n.stacking.look === t(N).value }), pe(W, "aria-checked", n.stacking.look === t(N).value), ze(ce, 1, `mini ${t(N).value ?? ""}`, "svelte-qfl0n1"), L(ge, ` ${t(N).label ?? ""}`);
        }), V("click", W, () => o()({ ...n.stacking, look: t(N).value })), y(Q, W);
      });
      var B = p(R, 2);
      {
        var F = (Q) => {
          var N = Mv(), W = p(f(N), 2);
          it(W, 21, () => t(l), (de) => de.value, (de, ce) => {
            var ge = Ev();
            let ae;
            var te = f(ge);
            D(() => {
              ae = ze(ge, 1, "segment", null, ae, { on: t(ce).value === t(i) }), pe(ge, "aria-checked", t(ce).value === t(i)), L(te, t(ce).label);
            }), V("click", ge, () => d(t(ce).value)), y(de, ge);
          }), y(Q, N);
        };
        X(B, (Q) => {
          t(l).length && Q(F);
        });
      }
      var q = p(B, 2);
      {
        var j = (Q) => {
          var N = Tv();
          y(Q, N);
        };
        X(q, (Q) => {
          s() && Q(j);
        });
      }
      y(T, M);
    };
    X(x, (T) => {
      n.stacking.on && T(m);
    });
  }
  var w = p(x, 2);
  {
    var k = (T) => {
      var M = Rv(), R = f(M), O = f(R), B = p(R, 2), F = f(B), q = p(F, 2);
      D(
        (j) => L(O, `This clears your selection of ${j ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), V("click", F, () => _(c, null)), V("click", q, () => {
        const j = t(c);
        _(c, null), o()(j);
      }), y(T, M);
    };
    X(w, (T) => {
      t(c) && T(k);
    });
  }
  D(() => {
    pe(v, "aria-checked", n.stacking.on), b = ze(g, 1, "switch", null, b, { on: n.stacking.on });
  }), V("click", v, () => u({ on: !n.stacking.on })), y(e, h), St();
}
Ct(["click"]);
var Lv = /* @__PURE__ */ A('<span class="badge"> </span>'), Ov = /* @__PURE__ */ A("Filters<!>", 1), Nv = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Iv = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Dv = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), jv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), zv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Fv = /* @__PURE__ */ A("<div><!> <!></div>"), Bv = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), qv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Hv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Yv = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Kv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Wv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Uv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Gv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Xv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Vv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Zv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Qv(e, n) {
  kt(n, !0);
  const r = (J, xe = pn, Ge) => {
    let Be = /* @__PURE__ */ ao(() => pc(Ge?.(), !1));
    var Ce = Nv();
    let De;
    var Ke = f(Ce);
    {
      var et = (Ee) => {
        var Ue = $t();
        D(() => L(Ue, t(ue))), y(Ee, Ue);
      }, st = (Ee) => {
        var Ue = Ov(), ot = p(Xe(Ue));
        {
          var wt = (bt) => {
            var Wt = Lv(), Ut = f(Wt);
            D(() => L(Ut, t(be))), y(bt, Wt);
          };
          X(ot, (bt) => {
            t(be) && bt(wt);
          });
        }
        y(Ee, Ue);
      }, lt = (Ee) => {
        var Ue = $t();
        D(() => L(Ue, i().on ? "Stacks" : "Stacks off")), y(Ee, Ue);
      };
      X(Ke, (Ee) => {
        xe() === "sort" ? Ee(et) : xe() === "filters" ? Ee(st, 1) : Ee(lt, -1);
      });
    }
    D(() => {
      De = ze(Ce, 1, "menu svelte-zne36e", null, De, { open: t(N) === xe(), on: t(Be) }), pe(Ce, "aria-expanded", t(N) === xe());
    }), V("click", Ce, (Ee) => le(xe(), Ee)), y(J, Ce);
  };
  let a = se(n, "facets", 3, null), s = se(n, "filters", 19, () => ({})), o = se(n, "sort", 3, "newest"), l = se(n, "dates", 3, null), i = se(n, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = se(n, "total", 3, null), u = se(n, "tiles", 3, null), d = se(n, "stacked", 3, null), h = se(n, "loading", 3, !1), v = se(n, "day", 3, null), g = se(n, "selecting", 3, !1), b = se(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), x = se(n, "onfilter", 3, () => {
  }), m = se(n, "onsort", 3, () => {
  }), w = se(n, "ondates", 3, () => {
  }), k = se(n, "onstack", 3, () => {
  }), T = se(n, "onclear", 3, () => {
  }), M = se(n, "onday", 3, () => {
  }), R = se(n, "onleaveday", 3, () => {
  }), O = se(n, "onselecting", 3, () => {
  }), B = se(n, "oncopy", 3, () => {
  }), F = se(n, "ondeselect", 3, () => {
  }), q = se(n, "onstackthese", 3, null), j = se(n, "fixing", 3, !1), Q = se(n, "ontriage", 3, () => {
  }), N = /* @__PURE__ */ U(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ U(null), de = /* @__PURE__ */ U(0), ce = /* @__PURE__ */ U(null);
  const ge = /* @__PURE__ */ I(() => u() ?? c()), ae = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), te = ({ options: J }) => J.length > 1 || J.length === 1 && J[0].count < a().total, ke = /* @__PURE__ */ I(() => (a()?.dimensions ?? []).filter((J) => te(J) || s()[J.name]?.length)), Me = /* @__PURE__ */ I(() => a()?.sorts ?? []), ue = /* @__PURE__ */ I(() => t(Me).find((J) => J.value === o())?.label ?? o()), be = /* @__PURE__ */ I(() => Object.values(s()).reduce((J, xe) => J + xe.length, 0)), $ = /* @__PURE__ */ I(() => t(ke).flatMap((J) => (s()[J.name] ?? []).map((xe) => ({
    dimension: J.name,
    value: xe,
    title: J.title,
    label: J.options.find((Ge) => Ge.value === xe)?.label ?? String(xe)
  }))));
  function Se(J) {
    x()(J.dimension, s()[J.dimension].filter((xe) => xe !== J.value));
  }
  let oe = /* @__PURE__ */ U(!1);
  const Ae = /* @__PURE__ */ I(() => t(N) === "filters" ? t(oe) : t($).length > 0), Pe = { sort: 216, filters: 540, stacks: 304, more: 176 }, Le = /* @__PURE__ */ I(() => Math.min(Pe[t(N)] ?? 0, t(de))), we = /* @__PURE__ */ I(() => Math.max(0, Math.min((t(ce)?.offsetLeft ?? 0) - 13, t(de) - t(Le))));
  function le(J, xe) {
    _(ce, xe.currentTarget, !0), _(oe, t($).length > 0), _(N, t(N) === J ? "" : J, !0);
  }
  function ve() {
    _(N, ""), t(ce)?.focus({ preventScroll: !0 });
  }
  function Y(J) {
    J.key === "Escape" && t(N) && ve();
  }
  function ye(J) {
    t(N) && !J.target.closest(".popover, [aria-haspopup]") && _(N, "");
  }
  function Re(J) {
    t(N) && !J.target.closest(".popover, [aria-haspopup]") && _(N, "");
  }
  At(() => {
    v()?.day, _(N, "");
  }), En(() => {
    const J = new ResizeObserver(([xe]) => {
      const Ge = Math.round(xe.borderBoxSize?.[0]?.blockSize ?? xe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ge + "px");
    });
    return J.observe(t(W)), () => {
      J.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ye = Zv();
  yt("keydown", an, Y), yt("pointerdown", an, ye), yt("focusin", an, Re);
  var Fe = Xe(Ye), Oe = f(Fe), Ie = f(Oe);
  let Ve;
  var Qe = f(Ie), at = f(Qe), ne = f(at), He = p(at, 2), tt = f(He), nt = p(He, 2);
  {
    var vt = (J) => {
      var xe = Iv(), Ge = p(Xe(xe), 2), Be = f(Ge), Ce = p(Ge, 2), De = f(Ce);
      D(
        (Ke) => {
          L(Be, Ke), L(De, t(ae) === 1 ? "stack" : "stacks");
        },
        [() => dt(t(ae))]
      ), y(J, xe);
    };
    X(nt, (J) => {
      t(ae) && J(vt);
    });
  }
  Yt(Ie, (J) => Kt?.(J));
  var Ze = p(Oe, 2), ht = f(Ze);
  let rt;
  var ct = f(ht);
  {
    var Je = (J) => {
      var xe = Dv(), Ge = Xe(xe), Be = f(Ge), Ce = p(Ge, 2), De = f(Ce), Ke = p(De, 2), et = f(Ke), st = p(Ke, 2), lt = p(Ce, 2), Ee = f(lt);
      r(Ee, () => "stacks", () => !i().on);
      var Ue = p(Ee, 2);
      Qs(Ue, {}), D(
        (ot, wt, bt) => {
          pe(De, "title", ot), De.disabled = !v().previous, L(et, wt), pe(st, "title", bt), st.disabled = !v().next;
        },
        [
          () => v().previous ? Er(v().previous) : "No earlier photos",
          () => Er(v().day),
          () => v().next ? Er(v().next) : "No later photos"
        ]
      ), V("click", Be, () => R()()), V("click", De, () => M()(v().previous)), V("click", st, () => M()(v().next)), y(J, xe);
    }, C = (J) => {
      var xe = Bv(), Ge = Xe(xe), Be = f(Ge);
      r(Be, () => "sort");
      var Ce = p(Be, 2);
      r(Ce, () => "filters", () => t(be) > 0);
      var De = p(Ce, 2);
      r(De, () => "stacks", () => !i().on);
      var Ke = p(De, 2);
      let et;
      var st = p(Ke, 2);
      {
        var lt = (bt) => {
          var Wt = Fv();
          let Ut;
          var on = f(Wt);
          it(on, 17, () => t($), (Tt) => Tt.dimension + " " + Tt.value, (Tt, Rt) => {
            var re = jv(), je = f(re), qe = f(je);
            D(() => {
              pe(re, "title", `${t(Rt).title ?? ""}: ${t(Rt).label ?? ""}`), pe(re, "aria-label", `Remove ${t(Rt).title ?? ""}: ${t(Rt).label ?? ""}`), L(qe, t(Rt).label);
            }), V("click", re, () => Se(t(Rt))), y(Tt, re);
          });
          var Lt = p(on, 2);
          {
            var Nt = (Tt) => {
              var Rt = zv();
              V("click", Rt, () => T()()), y(Tt, Rt);
            };
            X(Lt, (Tt) => {
              t($).length > 1 && Tt(Nt);
            });
          }
          D(() => Ut = ze(Wt, 1, "chips svelte-zne36e", null, Ut, { waiting: !t(Ae) })), y(bt, Wt);
        };
        X(st, (bt) => {
          (t($).length || t(Ae)) && bt(lt);
        });
      }
      var Ee = p(Ge, 2), Ue = f(Ee);
      Qs(Ue, {});
      var ot = p(Ue, 2);
      let wt;
      D(() => {
        et = ze(Ke, 1, "menu svelte-zne36e", null, et, { on: g() }), pe(Ke, "aria-checked", g()), wt = ze(ot, 1, "menu round svelte-zne36e", null, wt, { open: t(N) === "more" }), pe(ot, "aria-expanded", t(N) === "more");
      }), V("click", Ke, () => O()(!g())), V("click", ot, (bt) => le("more", bt)), y(J, xe);
    };
    X(ct, (J) => {
      v() ? J(Je) : J(C, -1);
    });
  }
  Yt(ht, (J) => Kt?.(J));
  var z = p(ht, 2);
  {
    var ie = (J) => {
      Ba(J, {
        label: "Sort",
        get left() {
          return t(we);
        },
        get width() {
          return t(Le);
        },
        children: (xe, Ge) => {
          var Be = Kv(), Ce = Xe(Be);
          it(Ce, 23, () => t(Me), (et) => et.value, (et, st, lt) => {
            var Ee = qv();
            let Ue;
            var ot = f(Ee), wt = f(ot);
            D(() => {
              Ue = ze(Ee, 1, "item svelte-zne36e", null, Ue, {
                pair: t(lt) > 0 && t(lt) % 2 === 0,
                on: t(st).value === o()
              }), pe(Ee, "aria-checked", t(st).value === o()), pe(Ee, "data-current", t(st).value === o()), L(wt, t(st).label);
            }), V("click", Ee, () => {
              m()(t(st).value), ve();
            }), y(et, Ee);
          });
          var De = p(Ce, 2);
          {
            var Ke = (et) => {
              var st = Yv(), lt = p(f(st), 2);
              it(lt, 21, () => xi, (Ee) => Ee.value, (Ee, Ue) => {
                var ot = Hv();
                let wt;
                var bt = f(ot);
                D(() => {
                  wt = ze(ot, 1, "segment", null, wt, { on: t(Ue).value === l() }), pe(ot, "aria-checked", t(Ue).value === l()), L(bt, t(Ue).label);
                }), V("click", ot, () => w()(t(Ue).value)), y(Ee, ot);
              }), y(et, st);
            };
            X(De, (et) => {
              l() !== null && et(Ke);
            });
          }
          y(xe, Be);
        },
        $$slots: { default: !0 }
      });
    }, P = (J) => {
      Ba(J, {
        label: "Filters",
        get left() {
          return t(we);
        },
        get width() {
          return t(Le);
        },
        children: (xe, Ge) => {
          bv(xe, {
            get dimensions() {
              return t(ke);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return x();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, ee = (J) => {
      Ba(J, {
        label: "Stacks",
        get left() {
          return t(we);
        },
        get width() {
          return t(Le);
        },
        children: (xe, Ge) => {
          {
            let Be = /* @__PURE__ */ I(() => a()?.stacking), Ce = /* @__PURE__ */ I(() => !h() && c() !== null && c() === u());
            Cv(xe, {
              get stacking() {
                return i();
              },
              get offered() {
                return t(Be);
              },
              get selected() {
                return b();
              },
              get none() {
                return t(Ce);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, me = (J) => {
      Ba(J, {
        label: "More",
        get left() {
          return t(we);
        },
        get width() {
          return t(Le);
        },
        children: (xe, Ge) => {
          var Be = Wv(), Ce = f(Be), De = p(Ce, 2);
          V("click", Ce, () => location.assign("/add")), V("click", De, () => Q()()), y(xe, Be);
        },
        $$slots: { default: !0 }
      });
    };
    X(z, (J) => {
      t(N) === "sort" ? J(ie) : t(N) === "filters" ? J(P, 1) : t(N) === "stacks" ? J(ee, 2) : t(N) === "more" && J(me, 3);
    });
  }
  sn(Fe, (J) => _(W, J), () => t(W));
  var he = p(Fe, 2);
  {
    var Ne = (J) => {
      var xe = Jv(), Ge = f(xe);
      {
        var Be = (De) => {
          var Ke = Xv(), et = Xe(Ke), st = f(et), lt = f(st), Ee = p(st, 2), Ue = f(Ee), ot = p(Ee, 2);
          {
            var wt = (Lt) => {
              var Nt = Uv(), Tt = p(Xe(Nt), 2), Rt = f(Tt), re = p(Tt, 2), je = f(re);
              D(
                (qe) => {
                  L(Rt, qe), L(je, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(b().stacks)]
              ), y(Lt, Nt);
            };
            X(ot, (Lt) => {
              b().stacks && Lt(wt);
            });
          }
          var bt = p(et, 2);
          {
            var Wt = (Lt) => {
              var Nt = Gv();
              D(() => Nt.disabled = j()), V("click", Nt, () => q()()), y(Lt, Nt);
            };
            X(bt, (Lt) => {
              q() && Lt(Wt);
            });
          }
          var Ut = p(bt, 2), on = p(Ut, 2);
          D(
            (Lt) => {
              L(lt, Lt), L(Ue, b().photos === 1 ? "photo" : "photos");
            },
            [() => dt(b().photos)]
          ), V("click", Ut, () => B()()), V("click", on, () => F()()), y(De, Ke);
        }, Ce = (De) => {
          var Ke = Vv(), et = p(Xe(Ke), 2);
          V("click", et, () => O()(!1)), y(De, Ke);
        };
        X(Ge, (De) => {
          b().photos ? De(Be) : De(Ce, -1);
        });
      }
      Yt(xe, (De) => Kt?.(De)), lr(1, xe, () => es, () => ({ duration: 180 })), lr(2, xe, () => es, () => ({ duration: 120 })), y(J, xe);
    };
    X(he, (J) => {
      g() && !v() && J(Ne);
    });
  }
  D(
    (J) => {
      Ve = ze(Ie, 1, "glass lifts tally svelte-zne36e", null, Ve, { paired: i().on, loading: h() }), pe(Ie, "aria-busy", h()), L(ne, J), L(tt, t(ge) === 1 ? "photo" : "photos"), rt = ze(ht, 1, "glass lifts bar svelte-zne36e", null, rt, { chipped: t(Ae) });
    },
    [() => t(ge) === null ? "…" : dt(t(ge))]
  ), Rr(Ze, "clientWidth", (J) => _(de, J)), y(e, Ye), St();
}
Ct(["click"]);
const $v = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], dl = "That photo is no longer in the library.", fl = "The file for that photo is not where it should be.", eh = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": dl,
  "/api/reveal 404": dl,
  "/api/reveal 403": fl,
  "/api/reveal 409": fl
};
function th(e) {
  const n = String(e), [, r, a] = n.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = $v.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: eh[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(n) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function nh(e) {
  const n = e - 1;
  return n * n * n + 1;
}
function rh(e, { from: n, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (O) => Math.sqrt(O) * 120, easing: l = nh } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = ah(e), v = e.clientWidth / r.width / h, g = e.clientHeight / r.height / h, b = n.left + n.width * u, x = n.top + n.height * d, m = r.left + r.width * u, w = r.top + r.height * d, k = (b - m) * v, T = (x - w) * g, M = n.width / r.width, R = n.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + T * T)) : o,
    easing: l,
    css: (O, B) => {
      var F = B * k, q = B * T, j = O + B * M, Q = O + B * R;
      return `transform: ${c} translate(${F}px, ${q}px) scale(${j}, ${Q});`;
    }
  };
}
function ah(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var n = e, r = 1; n !== null; )
    r *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return r;
}
function sh(e) {
  const n = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: n.key };
}
function oh(e, n) {
  const r = e.filter((a) => a.id !== n.id).map((a) => a.s);
  return { action: "cover", photos: [n.s], over: r };
}
function lh(e) {
  return { action: "remove", photos: [e.s] };
}
function ih(e, n = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...n] };
}
function ch(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Ft = 4, kn = 220, $s = 340, ns = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, uh = 3;
function us(e, n) {
  const r = (n.m?.length ?? 1) - 1;
  return (ns[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ir(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function dh(e, n, r, a, s, o) {
  let l = n;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += ir(e[i]), u += ir(e[i]) * us(o, e[i]), i++, d = (r - Ft * (i - l - 1) + u) / c, !(d <= kn)); )
      ;
    if (d > kn && !a) break;
    s(l, i, Math.round(d > $s ? kn : d)), l = i;
  }
  return l;
}
const xo = 28, eo = 34, fh = 24, vh = 160, Bi = 300, hh = (e) => Math.min(vh, e * 0.3), ph = 4, vl = 64, ds = 8;
function xn(e, n, r) {
  let a = e[n].d ?? "";
  for (let s = n + 1; r && s <= n + ds && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ma(e, n, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = n; u < r; u++)
    l += ir(e[u]), i += ir(e[u]) * us(o, e[u]);
  const c = Ft * (r - n - 1) + (xo - Ft) * (a - 1);
  return (s - c + i) / l;
}
function gh(e) {
  return e > Bi ? 2 + 2 * (1 - kn / e) : 0.1 + 3 * (e / kn - 1) ** 2;
}
function hl(e, n, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < n && l < o - 1) break;
      const c = a[l].cost + gh(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function mh(e, n, r, a, s, o, l) {
  const i = a ? e.length : e.length - ds, c = (h, v, g) => {
    const b = g > Bi;
    s(h, v, Math.round(b ? kn : g), b);
  }, u = hh(r);
  let d = n;
  for (; d < i; ) {
    const h = [];
    let v = d, g = !0;
    for (; v < i && v - d < vl; ) {
      const k = xn(e, v, l), T = v > 0 && xn(e, v - 1, l) === k;
      let M = v + 1;
      for (; M < i && xn(e, M, l) === k; ) M++;
      if (T || ma(e, v, M, 1, r, o) < u) break;
      if (M === i && !a) {
        g = !1;
        break;
      }
      h.push({ from: v, to: M }), v = M;
    }
    if (h.length) {
      if (!g || v === i && !a) return d;
      const k = hl(h.length, u, (T, M) => ma(e, h[T].from, h[M - 1].to, M - T, r, o));
      v - d >= vl && v < i && k.length > 2 && (k.length -= 2);
      for (const T of k) c(h[T.from].from, h[T.to - 1].to, T.height);
      d = h[k[k.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const b = xn(e, d, l);
    let x = d + 1;
    for (; x < i && xn(e, x, l) === b; ) x++;
    let m = 0;
    for (let k = d; k < x; k++) m += ir(e[k]) * kn;
    for (; m > r * ph; ) {
      let k = d + 1;
      for (; k < x && ma(e, d, k, 1, r, o) > kn; ) k++;
      for (c(d, k, ma(e, d, k, 1, r, o)); d < k; d++) m -= ir(e[d]) * kn;
    }
    if (x === i && !a) return d;
    const w = d;
    for (const k of hl(x - w, u, (T, M) => ma(e, w + T, w + M, 1, r, o)))
      c(w + k.from, w + k.to, k.height);
    d = x;
  }
  return d;
}
const rs = 28, qi = 14;
function _h(e, n, r, a, s, o, l) {
  const i = a ? e.length : e.length - ds;
  let c = n;
  for (; c < i; ) {
    let u = c, d = 0, h = r + Ft, v = 1 / 0;
    for (; u < i; ) {
      const g = ir(e[u]);
      if (d += g, h += g * us(o, e[u]) - Ft, (u === 0 || xn(e, u, l) !== xn(e, u - 1, l)) && (h -= rs + Ft + (u > c ? qi : 0)), u++, v = h / d, v <= kn) break;
    }
    if (v > kn && !a) break;
    s(c, u, Math.round(v > $s ? kn : v), v > $s), c = u;
  }
  return c;
}
function Hi(e, n, r, a, s, o, l = null, i = !1) {
  const c = e[e.length - 1];
  let u = c ? c.top + c.height + Ft : 0;
  return (l ? i ? _h : mh : dh)(n, r, a, s, (v, g, b, x = !1) => {
    const m = [];
    for (let k = v; l && k < g; k++) {
      const T = xn(n, k, l), M = k > 0 ? xn(n, k - 1, l) : void 0;
      T !== M && m.push({ at: k, day: T, month: M === void 0 || T?.slice(0, 7) !== M?.slice(0, 7) });
    }
    const w = m.length && !i ? eo + (v > 0 ? fh : 0) : 0;
    e.push({ top: u + w, height: b, from: v, to: g, lead: w, loose: x, days: m, beside: i }), u += w + b + Ft;
  }, o, l);
}
function ia(e, n, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += rs + Ft + (l > e.from ? qi : 0) : l > e.from && (o += xo - Ft));
    const i = us(a, n[l]), c = Math.round(ir(n[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ft;
  }
  return s;
}
function bh(e, n, r, a) {
  if (!e.days.length) return [];
  const s = ia(e, n, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - Ft - rs;
    return { ...o, beside: !0, leads: l === 0, x: i, w: rs, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - xo / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - eo, height: eo };
  });
}
function wh(e, n) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= n ? r : Array.from({ length: n }, (a, s) => r[Math.floor((s + 0.5) * r.length / n)]);
}
function to(e, n) {
  return ns[e] ? wh(n, ns[e].steps.length) : [];
}
function Yi(e, n, r, a) {
  const { steps: s, lean: o } = ns[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + uh * (u + 1) / n) };
  });
}
function Es(e, n, r, a, s) {
  const o = Wn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ia(c, n, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Wn(e, n, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < n ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const yh = 25;
function pl(e, n, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ir(o) * r;
    s + Ft + l > n && (a.push([]), s = -Ft), a.at(-1).push(l), s += Ft + l;
  }
  return a;
}
function gl(e, n, r) {
  if (!e.length || n <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, n / Math.max(...e.map(ir)));
  const o = (d) => {
    const h = pl(e, n, d).length;
    return h * d + Ft * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < yh && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = pl(e, n, a), i = (d) => d.reduce((h, v) => h + v, 0) + Ft * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Ft * (l.length - 1)) / 2;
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
function ml(e, n) {
  if (!e || !n.w || !n.h) return null;
  const r = e.x + e.w / 2 - (n.x + n.w / 2), a = e.y + e.h / 2 - (n.y + n.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / n.w}, ${e.h / n.h})`;
}
function xh(e, n) {
  if (!n || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === n.id);
  return r >= 0 ? r : Math.min(n.at, e.length - 1);
}
const Ms = (e) => {
  var n = kh();
  y(e, n);
};
var kh = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Sh = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Eh = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Mh = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Th = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Ah = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Rh = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Ph = /* @__PURE__ */ A("<div><!> <!></div>"), Ch = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Lh = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Oh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Ih = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Dh = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function jh(e, n) {
  kt(n, !0);
  const r = (re, je = pn) => {
    var qe = Sh(), gt = Xe(qe), Bt = p(gt, 2);
    let ln;
    D(
      (Mn) => {
        pe(gt, "src", `/t/${je().s ?? ""}.webp`), pe(Bt, "src", `/d/${je().s ?? ""}.webp`), pe(Bt, "decoding", t(te) >= 0 ? "sync" : "async"), ln = ze(Bt, 1, "svelte-5g1i2z", null, ln, Mn);
      },
      [() => ({ loaded: t(W).has(je().id) })]
    ), yt("load", Bt, () => _(W, new Set(t(W)).add(je().id), !0)), y(re, qe);
  };
  let a = se(n, "frames", 19, () => []), s = se(n, "cover", 3, null), o = se(n, "origin", 3, null), l = se(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(n, "caption", 3, async () => null), c = se(n, "onsameday", 3, null), u = se(n, "name", 3, null), d = se(n, "onfix", 3, () => {
  }), h = se(n, "fixing", 3, !1), v = se(n, "still", 3, !1), g = se(n, "back", 3, !1), b = se(n, "forward", 3, !1), x = se(n, "onstep", 3, () => {
  }), m = se(n, "onreveal", 3, () => {
  }), w = se(n, "onclose", 3, () => {
  }), k = /* @__PURE__ */ U(Et(document.documentElement.clientWidth)), T = /* @__PURE__ */ U(Et(document.documentElement.clientHeight));
  const M = 84, R = 44, O = /* @__PURE__ */ I(() => t(k) < 640), B = /* @__PURE__ */ I(() => t(O) ? 64 : 28), F = /* @__PURE__ */ I(() => t(O) ? 12 : 72), q = /* @__PURE__ */ I(() => a().length > 1), j = /* @__PURE__ */ I(() => t(q) ? `${a().length} photos in this stack` : "One photo"), Q = /* @__PURE__ */ I(() => a().findIndex((re) => re.id === s()));
  let N = /* @__PURE__ */ U(null), W = /* @__PURE__ */ U(Et(/* @__PURE__ */ new Set()));
  const de = /* @__PURE__ */ I(() => Math.max(0, t(k) - t(F) * 2)), ce = /* @__PURE__ */ I(() => Math.max(0, t(T) - t(B) - M)), ge = /* @__PURE__ */ I(() => gl(a(), t(de), t(ce)));
  let ae = /* @__PURE__ */ U(null);
  const te = /* @__PURE__ */ I(() => xh(a(), t(ae))), ke = /* @__PURE__ */ I(() => t(ge).map((re, je) => je === t(te) ? gl([a()[je]], t(de), t(ce))[0] : re)), Me = /* @__PURE__ */ I(() => t(te) >= 0 ? `${t(te) + 1} of ${a().length}` : `${a().length} photos`), ue = /* @__PURE__ */ I(() => a()[t(te) >= 0 ? t(te) : Math.max(0, t(Q))]);
  function be(re, je, qe) {
    const gt = re.id === s() || qe === t(te) ? o() : l().get(re.id);
    return gt ? ml(
      {
        x: gt.left - t(F),
        y: gt.top - t(Se) - t(B),
        w: gt.width,
        h: gt.height
      },
      je
    ) : null;
  }
  let $ = window.scrollY, Se = /* @__PURE__ */ U(0);
  At(() => {
    o(), $ = window.scrollY;
  });
  let oe = /* @__PURE__ */ U(null);
  const Ae = /* @__PURE__ */ I(() => t(ue)?.id);
  At(() => {
    const re = t(Ae);
    let je = !0;
    const qe = setTimeout(
      async () => {
        const gt = await i()(re);
        je && _(oe, gt, !0);
      },
      90
    );
    return () => {
      je = !1, clearTimeout(qe);
    };
  });
  const Pe = 220, Le = 110, we = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let le = /* @__PURE__ */ U(null), ve = null, Y = 0;
  const ye = (re) => t(N)?.querySelectorAll(".frame")[re];
  function Re() {
    ve?.cancel(), ve = null, _(le, null);
  }
  async function Ye(re, je) {
    const qe = t(N).querySelector(".frames").getBoundingClientRect(), gt = ye(re).getBoundingClientRect();
    if (Re(), _(ae, je, !0), we() || (_(le, a()[re].id, !0), await Ar(), !t(
      N
      // closed meanwhile
    ))) return;
    const Bt = {
      x: gt.left - qe.left,
      y: gt.top - qe.top,
      w: gt.width,
      h: gt.height
    }, ln = ye(re)?.animate({ transform: [ml(Bt, t(ke)[re]) ?? "none", "none"] }, {
      duration: Pe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!ln) return Re();
    ve = ln, ln.onfinish = () => ve === ln && Re();
  }
  let Fe = !1;
  function Oe(re, je) {
    t(nt) || (Fe = je, Ye(re, { id: a()[re].id, at: re }), t(N).focus({ preventScroll: !0 }));
  }
  async function Ie() {
    const re = t(te);
    await Ye(re, null), Fe && t(N) && ye(re)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ve(re) {
    const je = t(te) + re;
    je < 0 || je >= a().length || (Re(), _(ae, { id: a()[je].id, at: je }, !0));
  }
  At(() => {
    t(te), a().length < 2 && _(ae, null), Ar().then(() => {
      document.activeElement === document.body && t(N)?.focus({ preventScroll: !0 });
    });
  });
  const Qe = 1600;
  let at = /* @__PURE__ */ U(!1), ne = 0;
  function He() {
    _(at, !1), clearTimeout(ne), ne = setTimeout(() => _(at, !0), Qe);
  }
  const tt = 220;
  let nt = /* @__PURE__ */ U(!1), vt = 0;
  function Ze() {
    t(nt) || (Re(), _(Se, window.scrollY - $), _(nt, !0), vt = setTimeout(w(), tt));
  }
  function ht(re, je = !1) {
    if (t(nt)) return;
    if (t(te) < 0) {
      x()(re, je);
      return;
    }
    const qe = performance.now();
    je && qe - Y < Le || (Y = qe, Ve(re));
  }
  function rt(re) {
    const je = [...t(N).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), qe = je.indexOf(document.activeElement), gt = qe >= 0 || document.activeElement === t(N);
    (re.shiftKey ? qe > 0 : gt && qe < je.length - 1) || (re.preventDefault(), je.at(re.shiftKey ? -1 : 0)?.focus());
  }
  function ct(re) {
    if (!(re.altKey || re.ctrlKey || re.metaKey)) {
      if (re.key === "Tab") {
        rt(re);
        return;
      }
      if (re.key === "Escape") {
        t(te) >= 0 && !t(nt) ? Ie() : Ze();
        return;
      }
      if ((re.key === "Enter" || re.key === " ") && re.target === t(N)) {
        if (re.preventDefault(), re.repeat || !t(q)) return;
        t(te) >= 0 ? Ie() : Oe(Math.max(0, t(Q)), !1);
        return;
      }
      re.key !== "ArrowLeft" && re.key !== "ArrowRight" || (re.preventDefault(), ht(re.key === "ArrowLeft" ? -1 : 1, re.repeat));
    }
  }
  function Je(re) {
    re.button !== 0 || !t(N).contains(re.target) || re.target.closest(".frame, .lane, .actions") || Ze();
  }
  En(() => (t(N)?.focus(), He(), () => {
    ve?.cancel(), clearTimeout(ne), clearTimeout(vt);
  }));
  var C = Dh();
  yt("keydown", an, ct), yt("pointerdown", an, Je), yt("pointermove", an, He);
  let z;
  Mt(C, "", {}, { "--leave": "220ms" });
  var ie = f(C);
  let P, ee;
  it(ie, 31, a, (re) => re.id, (re, je, qe) => {
    var gt = Ph();
    let Bt, ln;
    var Mn = f(gt);
    {
      var Cn = (G) => {
        var fe = Eh(), _e = f(fe);
        r(_e, () => t(je)), D(() => pe(fe, "aria-label", t(qe) === t(te) ? "Back to the whole stack" : `Enlarge photo ${t(qe) + 1} of ${a().length}${t(qe) === t(Q) ? ", the cover" : ""}`)), V("click", fe, (We) => t(qe) === t(te) ? Ie() : Oe(t(qe), We.detail === 0)), y(G, fe);
      }, E = (G) => {
        var fe = Mh(), _e = f(fe);
        r(_e, () => t(je)), y(G, fe);
      };
      X(Mn, (G) => {
        t(q) ? G(Cn) : G(E, -1);
      });
    }
    var H = p(Mn, 2);
    {
      var K = (G) => {
        var fe = Rh();
        let _e;
        var We = f(fe);
        {
          var xt = (Gt) => {
            var dn = Th(), wr = f(dn);
            Ms(wr), y(Gt, dn);
          }, qt = (Gt) => {
            var dn = Ah(), wr = f(dn);
            Ms(wr), V("click", dn, () => d()("cover", t(je))), y(Gt, dn);
          };
          X(We, (Gt) => {
            t(qe) === t(Q) ? Gt(xt) : Gt(qt, -1);
          });
        }
        var Ht = p(We, 2);
        D(() => _e = ze(fe, 1, "tools svelte-5g1i2z", null, _e, {
          small: t(ke)[t(qe)].w < 264,
          tiny: t(ke)[t(qe)].w < 130
        })), V("click", Ht, () => d()("remove", t(je))), y(G, fe);
      };
      X(H, (G) => {
        t(q) && u() && G(K);
      });
    }
    D(
      (G, fe) => {
        Bt = ze(gt, 1, "frame svelte-5g1i2z", null, Bt, G), ln = Mt(gt, "", ln, fe);
      },
      [
        () => ({
          cover: t(qe) === t(Q),
          large: t(qe) === t(te),
          top: t(je).id === t(le),
          flies: t(qe) === t(Q) || l().has(t(je).id) || t(nt) && t(qe) === t(te)
        }),
        () => ({
          left: `${t(ke)[t(qe)].x ?? ""}px`,
          top: `${t(ke)[t(qe)].y ?? ""}px`,
          width: `${t(ke)[t(qe)].w ?? ""}px`,
          height: `${t(ke)[t(qe)].h ?? ""}px`,
          "--flight": be(t(je), t(ke)[t(qe)], t(qe))
        })
      ]
    ), Uu(gt, () => rh, () => ({ duration: t(te) >= 0 || we() ? 0 : 220 })), y(re, gt);
  });
  var me = p(ie, 2);
  let he;
  var Ne = f(me);
  {
    var J = (re) => {
      var je = Ch(), qe = f(je);
      D(() => L(qe, t(Me))), y(re, je);
    };
    X(Ne, (re) => {
      t(q) && re(J);
    });
  }
  var xe = p(Ne, 2), Ge = f(xe), Be = p(xe, 2);
  {
    var Ce = (re) => {
      var je = Lh(), qe = Xe(je);
      let gt;
      var Bt = f(qe);
      Ms(Bt);
      var ln = p(Bt, 1, !0), Mn = p(qe, 2), Cn = f(Mn);
      D(() => {
        gt = ze(qe, 1, "crown svelte-5g1i2z", null, gt, { on: t(te) === t(Q) }), pe(qe, "aria-disabled", t(te) === t(Q)), L(ln, t(te) === t(Q) ? "Cover" : "Make cover"), L(Cn, t(O) ? "Take out" : "Take out of stack");
      }), V("click", qe, () => t(te) !== t(Q) && d()("cover", t(ue))), V("click", Mn, () => d()("remove", t(ue))), y(re, je);
    }, De = (re) => {
      var je = Oh(), qe = p(f(je)), gt = f(qe);
      D(
        (Bt) => {
          je.disabled = !t(oe)?.day, L(gt, Bt);
        },
        [() => t(oe)?.day ? dt(t(oe).count) : ""]
      ), V("click", je, () => c()(s())), y(re, je);
    };
    X(Be, (re) => {
      t(te) >= 0 && u() ? re(Ce) : c() && re(De, 1);
    });
  }
  var Ke = p(Be, 2);
  {
    var et = (re) => {
      var je = Nh();
      D(() => pe(je, "title", t(q) && t(te) < 0 ? "Show the cover in its folder" : null)), V("click", je, () => m()(t(ue))), y(re, je);
    };
    X(Ke, (re) => {
      t(O) && t(te) >= 0 || re(et);
    });
  }
  var st = p(Ke, 2);
  {
    var lt = (re) => {
      var je = Ih(), qe = f(je);
      D(() => L(qe, t(q) ? "Reset stack" : "Put back in stack")), V("click", je, () => d()("reset")), y(re, je);
    }, Ee = /* @__PURE__ */ I(() => t(te) < 0 && u() && (t(q) || ch(u())));
    X(st, (re) => {
      t(Ee) && re(lt);
    });
  }
  Yt(me, (re) => Kt?.(re));
  var Ue = p(me, 2);
  let ot, wt;
  var bt = f(Ue);
  Yt(bt, (re) => Kt?.(re));
  var Wt = p(Ue, 2);
  let Ut, on;
  var Lt = f(Wt);
  Yt(Lt, (re) => Kt?.(re));
  var Nt = p(Wt, 2);
  let Tt;
  var Rt = f(Nt);
  Yt(Rt, (re) => Kt?.(re)), sn(C, (re) => _(N, re), () => t(N)), D(
    (re) => {
      z = ze(C, 1, "glass pane svelte-5g1i2z", null, z, {
        resting: t(at),
        leaving: t(nt),
        still: v(),
        fixing: h()
      }), pe(C, "aria-label", t(j)), P = ze(ie, 1, "frames svelte-5g1i2z", null, P, { one: t(te) >= 0, moving: t(le) !== null }), ee = Mt(ie, "", ee, { inset: `${t(B) ?? ""}px ${t(F) ?? ""}px 84px` }), he = ze(me, 1, "glass actions svelte-5g1i2z", null, he, { narrow: t(O) }), L(Ge, re), ot = ze(Ue, 1, "lane svelte-5g1i2z", null, ot, { narrow: t(O) }), wt = Mt(Ue, "", wt, {
        width: "44px",
        left: `${(t(O) ? t(F) : (t(F) - R) / 2) ?? ""}px`
      }), pe(bt, "title", `${t(te) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), pe(bt, "aria-label", t(te) >= 0 ? "Previous in this stack" : "Previous"), bt.disabled = t(te) >= 0 ? t(te) === 0 : !g(), Ut = ze(Wt, 1, "lane svelte-5g1i2z", null, Ut, { narrow: t(O) }), on = Mt(Wt, "", on, {
        width: "44px",
        right: `${(t(O) ? t(F) : (t(F) - R) / 2) ?? ""}px`
      }), pe(Lt, "title", `${t(te) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), pe(Lt, "aria-label", t(te) >= 0 ? "Next in this stack" : "Next"), Lt.disabled = t(te) >= 0 ? t(te) === a().length - 1 : !b(), Tt = Mt(Nt, "", Tt, {
        width: "44px",
        right: `${(t(O) ? t(F) : (t(F) - R) / 2) ?? ""}px`
      }), pe(Rt, "title", t(te) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => t(oe)?.day ? Er(t(oe).day, t(O) ? "short" : "long") : ""
    ]
  ), V("click", bt, () => ht(-1)), V("click", Lt, () => ht(1)), V("click", Rt, Ze), Rr(C, "clientWidth", (re) => _(k, re)), Rr(C, "clientHeight", (re) => _(T, re)), y(e, C), St();
}
Ct(["click"]);
var zh = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Fh = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Bh = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), qh = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Hh(e, n) {
  kt(n, !0);
  let r = /* @__PURE__ */ U(null), a = /* @__PURE__ */ U(!1), s = /* @__PURE__ */ U(null);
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
  var l = qh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = zh(), b = f(g);
      D(() => L(b, t(s))), y(v, g);
    }, h = (v) => {
      var g = zn(), b = Xe(g);
      {
        var x = (w) => {
          var k = Fh(), T = f(k);
          D(
            (M) => L(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${M ?? ""}.`),
            [() => t(r).formats.join(" ")]
          ), y(w, k);
        }, m = (w) => {
          var k = Bh(), T = f(k), M = f(T), R = p(T, 2), O = f(R);
          D(
            (B) => {
              L(M, B), L(O, t(r).command);
            },
            [() => dt(t(r).worklist)]
          ), y(w, k);
        };
        X(b, (w) => {
          t(r).worklist === 0 ? w(x) : w(m, -1);
        });
      }
      y(v, g);
    };
    X(u, (v) => {
      t(s) ? v(d) : t(r) && v(h, 1);
    });
  }
  D(() => {
    i.disabled = t(a), L(c, t(a) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), y(e, l), St();
}
Ct(["click"]);
var Yh = /* @__PURE__ */ A("<button> </button>"), Kh = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Wh = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), Uh = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Gh = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Xh = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), Vh = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Jh = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Zh = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Qh = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function $h(e, n) {
  kt(n, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ U(null), s = /* @__PURE__ */ U(!1), o = /* @__PURE__ */ U(null), l = /* @__PURE__ */ U(null), i = /* @__PURE__ */ U(null);
  const c = /* @__PURE__ */ I(() => t(a)?.state === "running"), u = /* @__PURE__ */ I(() => t(a)?.snapshot ? t(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => t(a)?.steps.find(($) => $.state === "failed"));
  At(() => {
    t(l) && (t(s) && !t(l).open ? t(l).showModal() : !t(s) && t(l).open && t(l).close());
  });
  async function h() {
    try {
      const $ = await It.rebuildStatus();
      _(a, $, !0), _(o, null), $.state === "done" && $.started_at !== t(i) && (_(i, $.started_at, !0), n.oncomplete?.());
    } catch ($) {
      _(o, String($), !0);
    }
  }
  En(() => {
    h();
  }), At(() => {
    if (!t(c)) return;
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
  var g = Qh(), b = Xe(g), x = f(b), m = f(x), w = p(x, 2);
  {
    var k = ($) => {
      var Se = Yh();
      let oe;
      var Ae = f(Se);
      D(() => {
        oe = ze(Se, 1, "link svelte-1xjbga", null, oe, { bad: t(a).state === "failed" }), L(Ae, t(c) ? "Show progress" : t(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", Se, () => _(s, !0)), y($, Se);
    };
    X(w, ($) => {
      t(a) && t(a).state !== "idle" && $(k);
    });
  }
  var T = p(b, 2), M = f(T), R = f(M), O = f(R), B = p(R, 2);
  {
    var F = ($) => {
      var Se = Kh(), oe = f(Se);
      D(() => L(oe, t(o))), y($, Se);
    };
    X(B, ($) => {
      t(o) && $(F);
    });
  }
  var q = p(B, 2), j = f(q);
  {
    var Q = ($) => {
      var Se = $t();
      D(() => L(Se, `${t(d) ? `Stopped at “${r[t(d).name] ?? t(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y($, Se);
    }, N = ($) => {
      var Se = $t("The grid now matches your rules.");
      y($, Se);
    }, W = ($) => {
      var Se = $t("This can take a few minutes. You can close this and it carries on.");
      y($, Se);
    };
    X(j, ($) => {
      t(a)?.state === "failed" ? $(Q) : t(a)?.state === "done" ? $(N, 1) : t(c) && $(W, 2);
    });
  }
  var de = p(q, 2);
  {
    var ce = ($) => {
      var Se = Wh(), oe = f(Se);
      D(() => L(oe, t(a).error)), y($, Se);
    };
    X(de, ($) => {
      t(a)?.state === "failed" && $(ce);
    });
  }
  var ge = p(de, 2);
  it(ge, 21, () => t(a)?.steps ?? [], Gn, ($, Se) => {
    var oe = Jh(), Ae = f(oe), Pe = f(Ae), Le = f(Pe);
    {
      var we = (Qe) => {
        var at = Uh();
        y(Qe, at);
      }, le = (Qe) => {
        var at = Gh();
        y(Qe, at);
      }, ve = (Qe) => {
        var at = Xh();
        D(() => pe(at, "r", t(Se).state === "running" ? 4 : 2)), y(Qe, at);
      };
      X(Le, (Qe) => {
        t(Se).state === "done" ? Qe(we) : t(Se).state === "failed" ? Qe(le, 1) : Qe(ve, -1);
      });
    }
    var Y = p(Ae, 2), ye = f(Y), Re = p(ye), Ye = f(Re), Fe = p(Y, 2), Oe = f(Fe), Ie = p(Fe, 2);
    {
      var Ve = (Qe) => {
        var at = Vh(), ne = p(f(at), 2), He = f(ne);
        D(
          (tt) => {
            at.open = t(Se).state === "failed", L(He, tt);
          },
          [() => t(Se).log.join(`
`)]
        ), y(Qe, at);
      };
      X(Ie, (Qe) => {
        t(Se).log.length && Qe(Ve);
      });
    }
    D(() => {
      ze(oe, 1, vo(t(Se).state), "svelte-1xjbga"), L(ye, r[t(Se).name] ?? t(Se).name), L(Ye, `, ${t(Se).state ?? ""}`), L(Oe, t(Se).seconds === null ? "" : t(Se).seconds + " s");
    }), y($, oe);
  });
  var ae = p(ge, 2);
  {
    var te = ($) => {
      var Se = Zh(), oe = p(f(Se), 6), Ae = f(oe);
      D(() => L(Ae, `python -m photolib.restore_state ${t(u) ?? ""}`)), y($, Se);
    };
    X(ae, ($) => {
      t(u) && $(te);
    });
  }
  var ke = p(ae, 2), Me = f(ke), ue = f(Me), be = p(Me, 2);
  Kl(be), sn(T, ($) => _(l, $), () => t(l)), D(() => {
    x.disabled = t(c), L(m, t(c) ? "Applying…" : "Apply to grid"), L(O, t(a)?.state === "done" ? "Applied" : t(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(ue, `${t(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", x, v), yt("close", T, () => _(s, !1)), V("click", T, ($) => $.target === t(l) && _(s, !1)), V("click", be, () => _(s, !1)), y(e, g), St();
}
Ct(["click"]);
var ep = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), _l = /* @__PURE__ */ A("<option> </option>"), tp = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), np = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function rp(e, n) {
  kt(n, !0);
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
      return o() ? "Counting…" : t(g) ? "Excludes these files." : "Keeps these files.";
    const M = s().candidate_excluded_paths - s().excluded_paths, R = Rn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!M) return "Changes nothing with your current rules.";
    const O = `${dt(Math.abs(M))} ${Math.abs(M) === 1 ? "file" : "files"} (${R})`;
    return M > 0 ? `Excludes ${O} more.` : `Brings back ${O}.`;
  });
  function x(M, R) {
    const O = { ...r(), [M]: R };
    if (M === "column") {
      const B = i[R] ?? ["="];
      B.includes(O.op) || (O.op = B[0]), O.value = d.has(R) ? 0 : "";
    }
    M === "op" && R === "is null" && (O.value = null), M === "value" && d.has(O.column) && (O.value = Number(R) || 0), n.onedit(O);
  }
  var m = zn(), w = Xe(m);
  {
    var k = (M) => {
      var R = ep(), O = f(R), B = f(O), F = p(O, 2);
      D((q) => L(B, `Showing ${q ?? ""}.`), [() => ts(r()).toLowerCase()]), V("click", F, function(...q) {
        n.onclear?.apply(this, q);
      }), y(M, R);
    }, T = (M) => {
      var R = np(), O = f(R), B = f(O), F = f(B);
      F.value = F.__value = "exclude";
      var q = p(F);
      q.value = q.__value = "include";
      var j;
      za(B);
      var Q = p(B, 2);
      it(Q, 21, () => l, Gn, (le, ve) => {
        var Y = _l(), ye = f(Y), Re = {};
        D(() => {
          L(ye, c[t(ve)]), Re !== (Re = t(ve)) && (Y.value = (Y.__value = t(ve)) ?? "");
        }), y(le, Y);
      });
      var N;
      za(Q);
      var W = p(Q, 2);
      it(W, 21, () => t(h), Gn, (le, ve) => {
        var Y = _l(), ye = f(Y), Re = {};
        D(() => {
          L(ye, u[t(ve)]), Re !== (Re = t(ve)) && (Y.value = (Y.__value = t(ve)) ?? "");
        }), y(le, Y);
      });
      var de;
      za(W);
      var ce = p(W, 2);
      {
        var ge = (le) => {
          var ve = tp();
          D(() => Xr(ve, r().value ?? "")), V("input", ve, (Y) => x("value", Y.currentTarget.value)), y(le, ve);
        };
        X(ce, (le) => {
          t(v) && le(ge);
        });
      }
      var ae = p(ce, 2), te = f(ae);
      te.value = te.__value = "end";
      var ke = p(te);
      ke.value = ke.__value = "0";
      var Me;
      za(ae);
      var ue = p(O, 2), be = f(ue), $ = f(be), Se = f($), oe = p($, 2), Ae = f(oe), Pe = p(be, 2), Le = f(Pe), we = p(Pe, 2);
      D(
        (le, ve, Y) => {
          j !== (j = r().decision ?? "exclude") && (B.value = (B.__value = r().decision ?? "exclude") ?? "", ya(B, r().decision ?? "exclude")), N !== (N = r().column) && (Q.value = (Q.__value = r().column) ?? "", ya(Q, r().column)), de !== (de = r().op) && (W.value = (W.__value = r().op) ?? "", ya(W, r().op)), Me !== (Me = le) && (ae.value = (ae.__value = le) ?? "", ya(ae, le)), L(Se, t(b)), pe(oe, "title", ve), L(Ae, Y), Pe.disabled = a(), L(Le, a() ? "Saving…" : t(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => sv(r()),
          () => ts(r())
        ]
      ), V("change", B, (le) => x("decision", le.currentTarget.value)), V("change", Q, (le) => x("column", le.currentTarget.value)), V("change", W, (le) => x("op", le.currentTarget.value)), V("change", ae, (le) => x("at", le.currentTarget.value)), V("click", Pe, function(...le) {
        n.onconfirm?.apply(this, le);
      }), V("click", we, function(...le) {
        n.onclear?.apply(this, le);
      }), y(M, R);
    };
    X(w, (M) => {
      r() && n.screen.rule === !1 ? M(k) : r() && M(T, 1);
    });
  }
  y(e, m), St();
}
Ct(["click", "change", "input"]);
var ap = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), sp = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), op = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), lp = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function ip(e, n) {
  kt(n, !0);
  let r = se(n, "rules", 19, () => []), a = se(n, "unmatched", 3, null), s = se(n, "busy", 3, !1);
  var o = lp(), l = f(o), i = p(f(l));
  {
    var c = (x) => {
      var m = ap(), w = f(m);
      D(() => L(w, r().length)), y(x, m);
    };
    X(i, (x) => {
      r().length && x(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  it(v, 19, r, (x) => x.id, (x, m, w) => {
    var k = sp(), T = f(k), M = f(T), R = p(T, 2), O = f(R), B = p(R, 2);
    let F;
    var q = f(B), j = p(B, 2), Q = f(j), N = p(j, 2), W = f(N), de = p(W, 2), ce = p(de, 2);
    D(
      (ge, ae, te) => {
        L(M, t(w) + 1), pe(R, "title", t(m).predicate), L(O, ge), F = ze(B, 1, "dec svelte-aof9c2", null, F, { exclude: t(m).decision === "exclude" }), L(q, t(m).decision === "exclude" ? "Exclude" : "Keep"), L(Q, `${ae ?? ""} files · ${te ?? ""}`), W.disabled = s() || t(w) === 0, pe(W, "aria-label", `Move rule ${t(w) + 1} up`), de.disabled = s() || t(w) === r().length - 1, pe(de, "aria-label", `Move rule ${t(w) + 1} down`), ce.disabled = s(), pe(ce, "aria-label", `Delete rule ${t(w) + 1}`);
      },
      [
        () => ts(t(m).term),
        () => dt(t(m).paths),
        () => Rn(t(m).bytes)
      ]
    ), V("click", W, () => n.onmove(t(m), t(w) - 1)), V("click", de, () => n.onmove(t(m), t(w) + 1)), V("click", ce, () => n.ondelete(t(m))), y(x, k);
  });
  var g = p(v, 2);
  {
    var b = (x) => {
      var m = op(), w = p(f(m), 6), k = f(w);
      D((T, M) => L(k, `${T ?? ""} files · ${M ?? ""}`), [
        () => dt(a().paths),
        () => Rn(a().bytes)
      ]), y(x, m);
    };
    X(g, (x) => {
      a() && x(b);
    });
  }
  D(() => L(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), St();
}
Ct(["click"]);
function as(e) {
  return e.k ?? e.s;
}
function Ur(e) {
  const n = e.m ?? [e];
  return {
    key: as(e),
    ids: n.map((r) => r.id),
    shas: n.map((r) => r.s)
  };
}
function cp(e, n) {
  const r = new Map(n.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || up(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function up(e, n) {
  return e.length === n.length && e.every((r, a) => r === n[a]);
}
function bl(e, n) {
  const r = e.filter((a) => a.key !== n.key);
  return r.length === e.length ? [...e, n] : r;
}
function Ts(e, n, r) {
  if (!r) {
    const s = new Set(n.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...n.filter((s) => !a.has(s.key))];
}
function dp(e) {
  return {
    stacks: e.filter((n) => n.ids.length > 1).length,
    photos: e.reduce((n, r) => n + r.ids.length, 0)
  };
}
function fp(e) {
  const n = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Ki(e.stacking)} sort=${e.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Ki(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function vp(e, n) {
  const r = n.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return fp(e) + `
` + r;
}
function hp() {
  let e = [], n = [], r = 0, a = 0, s = "plain", o = null, l = !1;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, c, u, d, h = null, v = !1) {
      (!(c === a && u === s && h === o && v === l) || i[0] !== e[0] || i.length < r) && (n = [], r = 0, a = c, s = u, o = h, l = v), e = i, !(a <= 0) && (r = Hi(n, e, r, a, d, s, o, l));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const c = Wn(n, i, i);
      return c ? xn(e, n[c[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (i) => (i.days ?? []).filter((c) => c.month).map((c) => ({ day: c.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => n[Wi(n, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const c = Wn(n, i, i);
      if (!c) return -1;
      const u = n[c[0]];
      return (u.top < i ? n[c[0] + 1] ?? u : u).from;
    },
    step: (i, c, u, d) => pp({ rows: n, items: e, width: a, look: s }, i, c, u, d)
  };
}
function Wi(e, n) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= n ? r = s + 1 : a = s;
  }
  return r;
}
function pp({ rows: e, items: n, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Wi(e, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const v = ia(e[d], n, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: g };
  const b = (w) => Math.max(w.x - g, g - w.x - w.w, 0);
  return { at: ia(e[h], n, r, a).reduce(
    (w, k) => b(k) < b(w) ? k : w
  ).index, goal: g };
  function m(w) {
    return Wn(e, w, w)[0];
  }
}
function gp(e, n) {
  const r = e.map(({ day: i, top: c }, u) => ({ day: i, top: c, tall: Math.max(1, (e[u + 1]?.top ?? n) - c) })).filter((i) => i.day), a = r.map((i) => Math.log(i.tall)), s = Math.min(...a), o = Math.max(...a) - s || 1, l = [];
  return r.forEach(({ day: i, top: c }, u) => {
    const d = i.slice(0, 4);
    l.at(-1)?.year !== d && l.push({ year: d, months: Array(12).fill(null) }), l.at(-1).months[Number(i.slice(5, 7)) - 1] = { day: i, top: c, much: (a[u] - s) / o };
  }), l;
}
function mp(e, n) {
  const r = e.months.map((s, o) => ({ one: s, at: o })).filter(({ one: s }) => s), a = n < 0 ? ({ one: s }) => s.top : ({ at: s }) => Math.abs(s - n);
  return r.reduce((s, o) => a(o) < a(s) ? o : s).one;
}
const ka = 16, _p = 13;
function bp(e, n, r, a = null) {
  const s = [];
  if (e.forEach(({ day: d, top: h }, v) => {
    if (!d) return;
    const g = d.slice(0, 4);
    s.at(-1)?.year !== g && s.push({ year: g, months: [] }), s.at(-1).months.push({ day: d, top: h, end: Math.max(h, Math.min(n, e[v + 1]?.top ?? n)) });
  }), !s.length) return s;
  const o = s.flatMap((d) => d.months), l = o[0].day > o.at(-1).day, i = s.length - 1, c = s.some((d) => d.year === a) ? Math.max(r / s.length, Math.min(ka + 12 * _p, r - i * ka)) : r / s.length;
  let u = 0;
  for (const d of s) {
    d.y = u, d.tall = a === null || d.year === a || !i ? c : (r - c) / i, u += d.tall;
    const h = Math.max(0, d.tall - ka) / 12;
    for (const v of d.months) {
      const g = Number(v.day.slice(5, 7)) - 1;
      v.y = d.y + ka + (l ? 11 - g : g) * h, v.tall = h;
    }
  }
  return s;
}
function wp(e, n, r) {
  const s = e.find((l) => r?.startsWith(l.year))?.months.find((l) => l.day.slice(0, 7) === r.slice(0, 7));
  if (!s) return null;
  const o = (n - s.top) / Math.max(1, s.end - s.top);
  return s.y + s.tall * Math.max(0, Math.min(1, o));
}
function As(e, n) {
  const r = e.filter((o) => o.y <= n).at(-1) ?? e[0], a = r.months.filter((o) => o.y <= n).at(-1);
  if (!a || n < r.y + ka) return { day: r.months[0].day, top: r.months[0].top };
  const s = a.tall ? Math.min(1, (n - a.y) / a.tall) : 0;
  return { day: a.day, top: a.top + (a.end - a.top) * s };
}
var yp = /* @__PURE__ */ A("<b> </b>"), xp = /* @__PURE__ */ A("<span> </span> <!>", 1), kp = /* @__PURE__ */ A('<u class="svelte-13u5rpl"><s class="svelte-13u5rpl"></s></u>'), Sp = /* @__PURE__ */ A("<i></i>"), Ep = /* @__PURE__ */ A('<div><span class="year svelte-13u5rpl"> </span> <!></div>'), Mp = /* @__PURE__ */ A('<div class="glass popover menu svelte-13u5rpl" role="presentation"><div class="grid svelte-13u5rpl" role="presentation"></div></div>'), Tp = /* @__PURE__ */ A('<div class="dates svelte-13u5rpl" aria-hidden="true"><div role="presentation"><!> <!> <em class="svelte-13u5rpl"></em></div> <div role="presentation"><strong class="svelte-13u5rpl"> </strong> <span class="muted svelte-13u5rpl"> </span></div> <!></div>');
function Ap(e, n) {
  kt(n, !0);
  const r = new URLSearchParams(location.search).get("years") ?? "line";
  let a = se(n, "months", 19, () => []), s = se(n, "hidden", 3, !1);
  const o = 700, l = 260, i = 24, c = 58, u = 12;
  let d = /* @__PURE__ */ U(
    null
    // the day it was when the month last changed; null is undated
  ), h = /* @__PURE__ */ U(!1), v = /* @__PURE__ */ U(!1), g = /* @__PURE__ */ U(null), b = /* @__PURE__ */ U(null), x = /* @__PURE__ */ U(
    0
    // the edge, in px
  ), m = /* @__PURE__ */ U(
    null
    // the pointer, down the edge
  ), w = /* @__PURE__ */ U(!1), k = /* @__PURE__ */ U(
    null
    // where the page is, down the edge
  ), T = /* @__PURE__ */ U(
    null
    // and the line behind it, from the start of the year
  ), M = /* @__PURE__ */ U(
    null
    // the year that is open; it waits while the edge is held
  );
  const R = /* @__PURE__ */ I(() => t(v) ? gp(a(), document.documentElement.scrollHeight) : []), O = /* @__PURE__ */ I(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), B = /* @__PURE__ */ I(() => t(x) > 0 ? bp(a(), t(O), t(x), r === "letters" ? t(M) : null) : []), F = /* @__PURE__ */ I(() => t(m) === null || !t(B).length ? null : As(t(B), t(m))), q = /* @__PURE__ */ I(() => t(B).find((ne) => t(d)?.startsWith(ne.year)));
  At(() => {
    !t(w) && t(d) && _(M, t(d).slice(0, 4), !0);
  });
  function j() {
    if (!t(k)) return;
    const ne = wp(t(B), window.scrollY, t(d));
    t(k).hidden = ne === null, ne !== null && (t(k).style.transform = `translateY(${ne}px)`, t(T) && (t(T).style.transform = `translateY(${ne - t(q).y - t(q).tall}px)`));
  }
  At(j);
  const Q = /* @__PURE__ */ I(() => t(g)?.day ?? t(F)?.day ?? t(d)), N = /* @__PURE__ */ I(() => Qo(t(Q))), W = /* @__PURE__ */ I(() => t(Q)?.slice(0, 7) ?? "none");
  function de() {
    const ne = n.dayAt(window.scrollY);
    return ne !== void 0 && ne?.slice(0, 7) !== t(d)?.slice(0, 7) && _(d, ne, !0), ne !== void 0;
  }
  En(() => {
    let ne = 0;
    const He = () => {
      clearTimeout(ne), window.scrollY > 0 && de() && _(h, !0), j();
    }, tt = () => {
      clearTimeout(ne), ne = setTimeout(() => _(h, !1), o);
    };
    return window.addEventListener("scroll", He, { passive: !0 }), window.addEventListener("scrollend", tt), () => {
      clearTimeout(ne), clearTimeout(ce), window.removeEventListener("scroll", He), window.removeEventListener("scrollend", tt);
    };
  });
  let ce = 0;
  function ge() {
    clearTimeout(ce), !(t(v) || a().length < 2) && (de(), _(v, !0));
  }
  function ae() {
    t(w) || (clearTimeout(ce), _(g, null), ce = setTimeout(() => _(v, !1), l));
  }
  const te = (ne) => Math.max(0, Math.min(t(x), ne.clientY - ne.currentTarget.getBoundingClientRect().top));
  function ke(ne) {
    ne.button !== 0 || !t(B).length || (ne.preventDefault(), ne.currentTarget.setPointerCapture(ne.pointerId), _(w, !0), _(m, te(ne), !0), window.scrollTo(0, As(t(B), t(m)).top));
  }
  function Me(ne) {
    const He = t(m);
    _(m, te(ne), !0), t(w) && t(m) !== He && window.scrollTo(0, As(t(B), t(m)).top);
  }
  function ue(ne) {
    _(w, !1), (ne.pointerType !== "mouse" || r === "letters") && _(m, null);
  }
  function be() {
    t(w) || _(m, null);
  }
  function $(ne) {
    if (!t(
      v
      // on its way out
    )) return;
    const He = t(b).getBoundingClientRect(), tt = Math.max(0, Math.min(t(R).length - 1, Math.floor((ne.clientY - He.top) / i))), nt = Math.floor((ne.clientX - He.left - c) / u);
    _(g, mp(t(R)[tt], nt), !0);
  }
  function Se(ne) {
    ne.button === 0 && (ne.preventDefault(), ne.currentTarget.setPointerCapture(ne.pointerId), _(w, !0), $(ne), t(g) && window.scrollTo(0, t(g).top));
  }
  function oe(ne) {
    const He = t(g);
    $(ne), t(w) && t(g) && t(g) !== He && window.scrollTo(0, t(g).top);
  }
  function Ae(ne) {
    _(w, !1), ne.pointerType !== "mouse" && ae();
  }
  var Pe = Tp(), Le = f(Pe);
  let we;
  var le = f(Le);
  it(le, 17, () => t(B), (ne) => ne.year, (ne, He) => {
    var tt = xp(), nt = Xe(tt);
    let vt, Ze;
    var ht = f(nt), rt = p(nt, 2);
    {
      var ct = (Je) => {
        var C = zn(), z = Xe(C);
        it(z, 17, () => t(He).months, (ie) => ie.day, (ie, P) => {
          var ee = yp();
          let me, he;
          var Ne = f(ee);
          D(
            (J, xe) => {
              me = ze(ee, 1, "svelte-13u5rpl", null, me, J), he = Mt(ee, "", he, { top: `${t(P).y + t(P).tall / 2}px` }), L(Ne, xe);
            },
            [
              () => ({ here: t(P).day.startsWith(t(W)) }),
              () => r === "letters" ? Qo(t(P).day).name[0] : ""
            ]
          ), y(ie, ee);
        }), y(Je, C);
      };
      X(rt, (Je) => {
        (r === "ticks" || r === "letters" && t(He).year === t(M)) && Je(ct);
      });
    }
    D(
      (Je, C) => {
        vt = ze(nt, 1, "svelte-13u5rpl", null, vt, Je), Ze = Mt(nt, "", Ze, { top: `${t(He).y ?? ""}px` }), L(ht, C);
      },
      [
        () => ({ here: t(W).startsWith(t(He).year) }),
        () => t(He).year.slice(2)
      ]
    ), y(ne, tt);
  });
  var ve = p(le, 2);
  {
    var Y = (ne) => {
      var He = kp();
      let tt;
      var nt = f(He);
      sn(nt, (vt) => _(T, vt), () => t(T)), D(() => tt = Mt(He, "", tt, {
        top: `${t(q).y + 16}px`,
        height: `${t(q).tall - 16}px`
      })), y(ne, He);
    };
    X(ve, (ne) => {
      r === "line" && t(q) && ne(Y);
    });
  }
  var ye = p(ve, 2);
  sn(ye, (ne) => _(k, ne), () => t(k));
  var Re = p(Le, 2);
  let Ye;
  var Fe = f(Re), Oe = f(Fe), Ie = p(Fe, 2), Ve = f(Ie);
  Yt(Re, (ne) => Kt?.(ne));
  var Qe = p(Re, 2);
  {
    var at = (ne) => {
      var He = Mp(), tt = f(He);
      it(tt, 21, () => t(R), (nt) => nt.year, (nt, vt) => {
        var Ze = Ep();
        let ht;
        var rt = f(Ze), ct = f(rt), Je = p(rt, 2);
        it(Je, 17, () => t(vt).months, Gn, (C, z, ie, P) => {
          var ee = Sp();
          let me, he;
          D(
            (Ne) => {
              me = ze(ee, 1, "svelte-13u5rpl", null, me, Ne), he = Mt(ee, "", he, { "--much": t(z)?.much ?? 0 });
            },
            [
              () => ({
                none: !t(z),
                here: t(z)?.day.startsWith(t(W))
              })
            ]
          ), y(C, ee);
        }), D(
          (C) => {
            ht = ze(Ze, 1, "row svelte-13u5rpl", null, ht, C), L(ct, t(vt).year);
          },
          [() => ({ here: t(W).startsWith(t(vt).year) })]
        ), y(nt, Ze);
      }), sn(tt, (nt) => _(b, nt), () => t(b)), Yt(He, (nt) => Kt?.(nt)), yt("pointerenter", He, ge), yt("pointerleave", He, ae), V("pointerdown", tt, Se), V("pointermove", tt, oe), V("pointerup", tt, Ae), yt("pointercancel", tt, Ae), lr(1, He, () => oa, () => ({ duration: 180 })), lr(2, He, () => oa, () => ({ duration: 110 })), y(ne, He);
    };
    X(Qe, (ne) => {
      t(v) && ne(at);
    });
  }
  D(() => {
    pe(Pe, "hidden", s()), we = ze(Le, 1, `edge ${r ?? ""}`, "svelte-13u5rpl", we, {
      shown: (t(h) || t(m) !== null) && !t(v) && t(B).length > 1,
      using: t(m) !== null
    }), Ye = ze(Re, 1, "glass month svelte-13u5rpl", null, Ye, { shown: t(h) || t(v) || t(m) !== null }), L(Oe, t(N).name), L(Ve, t(N).year);
  }), V("pointerdown", Le, ke), V("pointermove", Le, Me), V("pointerup", Le, ue), yt("pointercancel", Le, ue), yt("pointerleave", Le, be), Rr(Le, "clientHeight", (ne) => _(x, ne)), yt("pointerenter", Re, ge), yt("pointerleave", Re, ae), y(e, Pe), St();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const Zr = 256, wl = Zr * Zr / 2, Gr = 256, Rp = 128, Pp = 64, yl = 2, Cp = 2, Lp = 5e3, Op = 8, Np = 16, Ip = 4, Dp = 5, xl = 1, Rs = 13, jp = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, zp = 3, Fp = 12, Bp = `#version 300 es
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
}`, qp = `#version 300 es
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
function Hp(e, n, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = n / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Yp(e, n, r, a, s) {
  const o = s ? r - n * (1 + xl) : n * xl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Kp(e) {
  const n = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Bp], [e.FRAGMENT_SHADER, qp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(n, s);
  }
  return e.linkProgram(n), e.getProgramParameter(n, e.LINK_STATUS) ? n : null;
}
function Wp(e, n) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Kp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, b = !1, x = !1;
  a.useProgram(o);
  const m = (we) => a.getUniformLocation(o, we), w = m("size"), k = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const we of [0, 1, 2, 3])
    a.enableVertexAttribArray(we), a.vertexAttribDivisor(we, 1);
  a.enable(a.BLEND);
  const T = [];
  let M = 0, R = !1, O = 0, B = 0;
  function F() {
    for (; !x && !b && !R && M < yl && M + T.length < yl + Cp; ) {
      const we = n.next(Pp);
      if (!we.length) break;
      for (const le of we) d.add(le);
      j(we);
    }
    x || M || T.length || (h.size && !b && !B && O < Op && (B = setTimeout(q, Lp * 2 ** Math.min(O++, 4))), n.idle());
  }
  function q() {
    clearTimeout(B), B = 0, R = !1;
    for (const we of h) d.delete(we);
    h.clear(), F();
  }
  async function j(we) {
    M++;
    try {
      const le = await fetch("/g?s=" + we.join("."));
      if (!le.ok) throw new Error(String(le.status));
      const ve = new Uint8Array(await le.arrayBuffer()), Y = we.filter((ye, Re) => ve[Re] === 1);
      Y.length && (T.push({ hashes: Y, data: ve.subarray(we.length) }), O = 0), we.forEach((ye, Re) => ve[Re] === 1 || h.add(ye));
    } catch {
      for (const le of we) h.add(le);
      R = !0;
    }
    M--, !x && (T.length && W(), F());
  }
  const Q = [];
  let N = 0;
  function W() {
    !N && !x && (N = requestAnimationFrame(de));
  }
  function de() {
    if (N = 0, x) return;
    for (; Q.length && a.getSyncParameter(Q[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Q.shift());
    const we = performance.now() + 2;
    let le = !1;
    for (; T.length && !b && Q.length < Ip && performance.now() < we; ) {
      const ve = T[0], Y = g % Gr;
      if (Y === 0 && !ce()) break;
      const ye = Math.min(Np, ve.hashes.length, Gr - Y);
      a.bindTexture(i, v[Math.floor(g / Gr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        Y,
        Zr,
        Zr,
        ye,
        l,
        ve.data.subarray(0, ye * wl)
      );
      for (const Re of ve.hashes.splice(0, ye))
        u.set(Re, g++), ue.has(Re) && (be = !0);
      ve.data = ve.data.subarray(ye * wl), ve.hashes.length || T.shift(), Q.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), le = !0;
    }
    b && (T.length = 0), le && n.arrived(), T.length && W(), F();
  }
  function ce() {
    if (v.length >= Rp)
      return b = !0, !1;
    const we = a.createTexture();
    return a.bindTexture(i, we), a.texStorage3D(i, 1, l, Zr, Zr, Gr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(we), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(we), !0);
  }
  let ge = 0, ae = 0, te = 0, ke = 0, Me = !0;
  const ue = /* @__PURE__ */ new Set();
  let be = !1, $ = "", Se = null;
  function oe(we) {
    const le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (le === $ && Se === (we === "framed") && !Me) return !1;
    $ = le, Se = we === "framed";
    const { rim: ve, ink: Y, drops: ye, shine: Re, dim: Ye } = jp[$];
    return a.uniform1f(m("px"), ke), a.uniform4fv(m("rim"), ve), a.uniform3fv(m("shadow"), Y), a.uniform3fv(m("drops"), ye), a.uniform1f(m("shine"), Re), a.uniform1f(m("dim"), Ye), a.uniform1f(m("frame"), Se ? zp * ke : 0), !0;
  }
  function Ae({ rows: we, items: le, width: ve, look: Y, top: ye, upward: Re, vh: Ye, whole: Fe, between: Oe }) {
    if (x || ve <= 0) return;
    const Ie = window.devicePixelRatio || 1, Ve = Math.min(Ye * Dp, Math.ceil(Fe), Math.floor(c / Ie));
    if (r.hidden = Ve <= 0, r.hidden) return;
    (Ve !== ae || ve !== te || Ie !== ke) && (ae = Ve, te = ve, ke = Ie, r.width = Math.round(ve * Ie), r.height = Math.round(Ve * Ie), r.style.width = ve + "px", r.style.height = Ve + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(w, r.width, r.height), Me = !0), oe(Y) && (Me = !0);
    const Qe = Yp(ye, Ye, ae, Fe, Re), at = ye - ge < Ye * (Re ? 2 : 0.25) && ge > 0 || ge + ae - ye - Ye < Ye * (Re ? 0.25 : 2) && ge + ae < Fe;
    if (!Me && (!at || Qe === ge)) return;
    Me = !1, ge = Qe, r.style.transform = "translateY(" + ge + "px)";
    const ne = [];
    let He = 0;
    ue.clear(), be = !1;
    const tt = (rt, ct, Je, C, z, ie, P, ee, me) => {
      let he = u.get(rt.s);
      he === void 0 && (ue.add(rt.s), he = u.get(ct.s), rt = ct);
      const Ne = he === void 0 ? 0 : Math.floor(he / Gr), [J, xe] = Hp(rt, ie, P), Ge = ne[Math.max(0, me)] ??= /* @__PURE__ */ new Map();
      let Be = Ge.get(Ne);
      Be || Ge.set(Ne, Be = []), Be.push(
        C * Ie,
        (z - ge) * Ie,
        ie * Ie,
        P * Ie,
        J,
        xe,
        he === void 0 ? -1 : he % Gr,
        (me < 0 ? 3 : 5) * Ie,
        Je[0],
        Je[1],
        Je[2],
        me,
        Math.min(ee, P) * Ie
      ), He++;
    }, nt = Oe(ge, ge + ae);
    for (let rt = nt ? nt[0] : 0; nt && rt <= nt[1]; rt++) {
      const ct = we[rt];
      for (const Je of ia(ct, le, ve, Y)) {
        const C = le[Je.index], z = ct.height - Je.dy, ie = ct.top + Je.dy, P = u.has(C.s) ? [0, 0, 0] : n.colour(C);
        if (!P) {
          ue.add(C.s);
          continue;
        }
        const ee = to(Y, C);
        tt(C, C, P, Je.x, ie, Je.w, z, z, ee.length ? 0 : -1), ee.length && Yi(Y, ee.length, Je.w, z).forEach(({ rest: me }, he) => {
          const Ne = Je.w * (1 - me.s) / 2, J = -me.y - z * (1 - me.s) / 2;
          tt(ee[he], C, P, Je.x + Ne, ie - J, Je.w * me.s, z * me.s, J + 6, he + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !He) return;
    const vt = new Float32Array(He * Rs);
    let Ze = 0;
    ne.reverse();
    for (const rt of ne)
      for (const ct of rt?.values() ?? [])
        vt.set(ct, Ze), Ze += ct.length;
    a.bufferData(a.ARRAY_BUFFER, vt, a.STREAM_DRAW);
    let ht = 0;
    for (const rt of ne)
      if (rt) {
        if (ne.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, Fp * Ie);
          let ct = 0;
          for (const Je of rt.values()) ct += Je.length;
          Pe(ht, ct);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, 0);
        for (const [ct, Je] of rt)
          a.bindTexture(i, v[ct] ?? null), Pe(ht, Je.length), ht += Je.length;
      }
  }
  function Pe(we, le) {
    let ve = we * 4;
    [4, 4, 3, 2].forEach((Y, ye) => {
      a.vertexAttribPointer(ye, Y, a.FLOAT, !1, Rs * 4, ve), ve += Y * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, le / Rs);
  }
  function Le() {
    x = !0, clearTimeout(B), cancelAnimationFrame(N), T.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (Le(), n.lost());
  }), e.prepend(r), {
    paint: Ae,
    /** Whether a photograph's picture is here to draw. */
    has: (we) => u.has(we),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (we) => d.has(we),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      O = 0, R ? q() : F();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Me = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return be && (Me = !0), be;
    },
    destroy() {
      Le(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const kl = 2500, Up = 6e4, Sl = 2, Gp = 200, El = 0.5, Xp = 2, Vp = 2, Jp = 3e3, Zp = 4, Ml = 1, Ps = 2, Tl = 4, Qp = 3e7, Al = 1.2, Cs = 110, $p = 40, eg = 2200, Kn = /* @__PURE__ */ new WeakMap();
function tg(e) {
  return Kn.get(e).photo.getBoundingClientRect();
}
function ng(e) {
  const { cards: n } = Kn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of n)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function rg(e, n, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", g = r.order ?? null, b = r.beside ?? !1, x = 0, m = null, w = null, k = null, T = null, M = !1, R = !1, O = 0, B = 0, F = 0, q = r.onState || (() => {
  }), j = !0, Q = 0, N = !1, W = !1;
  function de(E) {
    if (O <= 0) return;
    const H = s.length;
    if (h = Hi(s, a, h, O, E, v, g, b), s.length > H) {
      const K = s[s.length - 1];
      x = K.top + K.height + Ft;
      for (const G of s.slice(H)) o.push(...bh(G, a, O, v));
    }
    ge();
  }
  function ce() {
    if (w === null || M || O <= 0 || h >= w) return 0;
    const E = s.length ? h / s.length : Math.max(1, O / kn), H = s.length ? x / s.length : kn + Ft, K = Math.round((w - h) / E * H);
    return Math.max(0, Math.min(K, Qp - x));
  }
  function ge() {
    e.style.height = x + ce() + "px", n.style.top = Math.max(0, x - 1) + "px";
  }
  function ae() {
    return window.scrollY - e.offsetTop;
  }
  function te(E) {
    for (const fe of [c, i])
      for (let _e = fe.length - 1; _e >= 0; _e--)
        if (fe[_e].classList.contains("stacked") === E) return fe.splice(_e, 1)[0];
    const H = document.createElement("div");
    H.className = E ? "tile stacked" : "tile", H.tabIndex = -1;
    const K = document.createElement("div");
    K.className = "tile-photo";
    const G = document.createElement("img");
    return G.decoding = "async", G.draggable = !1, G.addEventListener("load", () => H.classList.add("loaded")), G.addEventListener("error", () => H.classList.add("missing")), K.appendChild(G), H.appendChild(K), Kn.set(H, { img: G, photo: K, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(H), H;
  }
  function ke(E, H, K = !1) {
    const G = Kn.get(H);
    for (const fe of [G.img, ...G.cards.map((_e) => _e.firstChild)])
      fe.complete || fe.removeAttribute("src");
    if (G.asked = !1, H.classList.remove("loaded", "missing", "error", "found"), G.photo.style.backgroundImage = "", l.delete(E), G.kept = K && !H.contains(document.activeElement), G.kept) {
      c.push(H);
      return;
    }
    H.remove(), i.push(H);
  }
  function Me(E) {
    const H = Kn.get(E);
    if (!H.asked) return;
    H.cards.slice(0, H.frames.length).every((G) => G.firstChild.complete) && E.classList.add("dealt");
  }
  function ue(E, H) {
    const K = Kn.get(E);
    for (; K.cards.length < H; ) {
      const G = document.createElement("div");
      G.className = "print", G.hidden = !0;
      const fe = document.createElement("img");
      fe.decoding = "async", fe.draggable = !1, fe.fetchPriority = "low", fe.addEventListener("load", () => {
        G.classList.add("in"), Me(E);
      }), fe.addEventListener("error", () => Me(E)), G.appendChild(fe), E.insertBefore(G, E.firstChild), G.style.setProperty("--deep", String(K.cards.length + 1)), K.cards.push(G);
    }
    K.tally || (K.tally = document.createElement("span"), K.tally.className = "tally-chip", K.tally.textContent = "0", K.photo.appendChild(K.tally));
  }
  function be(E, H, K, G, fe) {
    const _e = Kn.get(E);
    K.length && ue(E, K.length), E.classList.remove("dealt"), _e.frames = K, _e.w = G, _e.h = fe;
    for (const We of _e.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    _e.tally && (_e.tally.firstChild.data = String(H.n));
  }
  function $(E, H) {
    const K = Yi(v, E.frames.length, E.w, E.h);
    E.frames.forEach((G, fe) => {
      const _e = E.cards[fe];
      _e.dataset.id = String(G.id), _e.className = H ? "print" : "print prompt", _e.style.setProperty("--rest", Se(K[fe].rest)), _e.style.setProperty("--open", Se(K[fe].open)), _e.hidden = !1, _e.firstChild.src = "/t/" + G.s + ".webp";
    });
  }
  const Se = ({ y: E, s: H }) => `translateY(${E.toFixed(2)}px) scale(${H.toFixed(4)})`;
  let oe = 0;
  function Ae(E = ae()) {
    if (clearTimeout(oe), oe = 0, v === "plain" || !j) return;
    const H = window.innerHeight, K = E - H / 2, G = Wn(s, K, K + H * 2);
    if (G)
      for (let fe = s[G[0]].from; fe < s[G[1]].to; fe++) {
        const _e = Kn.get(l.get(fe));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const We = l.get(fe).classList.contains("backed");
        $(_e, we === 0 && !_e.kept && !We && ne.has(fe));
      }
  }
  let Pe = 0, Le = 0, we = 0;
  function le(E) {
    we < Al ? Ae(E) : (clearTimeout(oe), oe = setTimeout(() => {
      we = 0, Ae();
    }, Cs));
  }
  function ve(E, H, K, G, fe, _e) {
    let We = l.get(E);
    const xt = a[E];
    if (!We) {
      const qt = to(v, xt);
      We = te(qt.length > 0), We.dataset.index = String(E);
      const Ht = Kn.get(We).img;
      be(We, xt, qt, G, fe), Ht.fetchPriority = _e ? "high" : "low", We.classList.remove("loaded", "missing"), Ht.src = "/t/" + xt.s + ".webp";
      const Gt = d?.has(xt.s) ?? !1;
      We.classList.toggle("backed", Gt), Gt || u.push(E), r.fill && r.fill(We, xt), We.isConnected || e.appendChild(We), l.set(E, We);
    }
    We.style.width = G + "px", We.style.height = fe + "px", We.style.transform = "translate(" + H + "px," + K + "px)";
  }
  function Y(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function ye(E, H) {
    H.th && (H.url === void 0 && (H.url = r.thumbHash(H.th)), H.url && (Kn.get(E).photo.style.backgroundImage = "url(" + H.url + ")"));
  }
  function Re() {
    F = 0;
    const E = performance.now() + Zp, H = [];
    for (const G of u) {
      const fe = l.get(G);
      fe && !fe.classList.contains("loaded") && H.push(G);
    }
    H.sort((G, fe) => Number(ne.has(fe)) - Number(ne.has(G)));
    let K = 0;
    for (; K < H.length && performance.now() < E; ) {
      const G = H[K++];
      ye(l.get(G), a[G]);
    }
    u.length = 0;
    for (const G of H.slice(K)) u.push(G);
    u.length && (F = requestAnimationFrame(Re));
  }
  const Ye = /* @__PURE__ */ new Map(), Fe = [];
  let Oe = "";
  function Ie(E, H) {
    const K = o.length ? Wn(o, E - H, E + H * 2) : null, G = K ? K.join() : "";
    if (G !== Oe) {
      Oe = G;
      for (const [fe, _e] of Ye)
        K && fe >= K[0] && fe <= K[1] || (Ye.delete(fe), _e.remove(), Fe.push(_e));
      for (let fe = K?.[0] ?? 0; K && fe <= K[1]; fe++) {
        if (Ye.has(fe)) continue;
        const _e = o[fe], We = Fe.pop() ?? r.makeHead();
        We.dataset.head = String(fe), We.style.width = _e.w + "px", We.style.height = _e.height + "px", We.style.transform = "translate(" + _e.x + "px," + _e.top + "px)", r.fillHead(We, _e, Qe(_e.at)), e.appendChild(We), Ye.set(fe, We);
      }
    }
  }
  function Ve() {
    for (const E of Ye.values())
      E.remove(), Fe.push(E);
    Ye.clear(), o.length = 0, Oe = "";
  }
  function Qe(E) {
    const H = xn(a, E, g);
    let K = E + 1;
    for (; K < a.length && xn(a, K, g) === H; ) K++;
    return a.slice(E, K);
  }
  let at = 0;
  const ne = /* @__PURE__ */ new Set();
  let He = 0, tt = 0;
  function nt(E, H, K) {
    cancelAnimationFrame(He), He = 0;
    const G = K || !d ? 1 / 0 : performance.now() + Vp, fe = s[E[0]].from, _e = s[E[1]].to, We = [];
    for (const mt of l.keys()) (mt < fe || mt >= _e) && We.push(mt);
    const xt = [];
    for (let mt = E[0]; mt <= E[1]; mt++) xt.push(mt);
    const qt = window.innerHeight, Ht = (mt) => mt.top < H + qt && mt.top + mt.height > H, Gt = (mt) => Ht(mt) ? 0 : mt.top < H === N ? 1 : 2;
    xt.sort((mt, Xt) => Gt(s[mt]) - Gt(s[Xt]) || (N ? Xt - mt : mt - Xt)), ne.clear();
    for (const mt of xt) {
      if (!Ht(s[mt])) break;
      for (let Xt = s[mt].from; Xt < s[mt].to; Xt++) ne.add(Xt);
    }
    let dn = !1, wr = 0;
    const da = !ht(H, qt);
    for (const mt of xt) {
      const Xt = s[mt];
      if (!(l.has(Xt.from) && l.has(Xt.to - 1))) {
        if (!(da && Ht(Xt)) && G < 1 / 0 && (dn = wr++ >= Xp || performance.now() > G))
          break;
        for (let Oa = Xt.from; Oa < Xt.to && We.length; Oa++) {
          const Na = We.pop();
          ke(Na, l.get(Na), !0);
        }
        vt(Xt, Ht(Xt));
      }
    }
    for (const mt of c) mt.remove();
    for (i.push(...c.splice(0)); We.length && !(dn ||= performance.now() > G); ) {
      const mt = We.pop();
      ke(mt, l.get(mt));
    }
    dn && (He = requestAnimationFrame(() => Ze())), u.length && !F && (F = requestAnimationFrame(Re));
  }
  function vt(E, H) {
    for (const K of ia(E, a, O, v))
      ve(K.index, K.x, E.top + K.dy, K.w, E.height - K.dy, H);
  }
  function Ze(E = !1) {
    if (!j) return;
    const H = window.innerHeight, K = window.scrollY, G = K - e.offsetTop, fe = performance.now();
    if (K !== Pe) {
      N = K > 0 && K < Pe;
      const Ht = Math.max(1, fe - Le);
      we += (Math.abs(K - Pe) / Ht - we) * (1 - Math.exp(-Ht / $p)), Pe = Q = K, Le = fe;
    } else fe - Le >= Cs && (we = 0);
    d?.paint({
      rows: s,
      items: a,
      width: O,
      look: v,
      top: G,
      upward: N,
      vh: H,
      whole: x,
      between: (Ht, Gt) => Wn(s, Ht, Gt)
    }), Ie(G, H);
    const _e = ht(G, H), We = _e ? El : N ? Ps : Ml, xt = _e ? El : N ? Ml : Ps, qt = Wn(s, G - H * We, G + H * (1 + xt));
    if (qt) {
      if (K !== at && (at = K, Ne = N ? Math.max(0, s[qt[0]].from - Gp) : s[qt[0]].from), clearTimeout(tt), !E && we >= Al && _e) {
        clearTimeout(oe), tt = setTimeout(Ze, Cs);
        return;
      }
      nt(qt, G, E), le(G);
    }
  }
  function ht(E, H) {
    const K = d && Wn(s, E, E + H);
    if (!K) return !1;
    const G = s[K[0]].from, fe = s[K[1]].to;
    let _e = 0;
    for (let We = G; We < fe; We++) d.has(a[We].s) || _e++;
    return _e <= (fe - G) * 0.1;
  }
  function rt(E = ae()) {
    return O <= 0 || !j ? !1 : x - (E + window.innerHeight) < kl;
  }
  function ct() {
    return r.readAhead && j && O > 0 && !M && a.length < Up;
  }
  function Je() {
    ct() ? ie(!0) : d ? d.load() : C();
  }
  function C() {
    for (let E = 0; E < Sl; E++) Be();
  }
  let z = Promise.resolve();
  function ie(E = !1) {
    return R || M || (R = !0, z = ee(E)), z;
  }
  function P(E) {
    typeof E.stacks == "number" ? (w = E.stacks, k = typeof E.total == "number" ? E.total : null, T = E.stacked ?? null) : typeof E.total == "number" && (w = E.total);
  }
  async function ee(E) {
    const H = B;
    let K = !1;
    q({ loading: !E, count: a.length, exhausted: M, total: w, tiles: k, stacked: T });
    try {
      do {
        const G = await r.fetchPage(m);
        if (H !== B) return;
        for (const fe of G.photos) a.push(fe);
        m = G.next, M = m === null, P(G), de(M), d?.spoil(), Ze(), d?.load(), q({ loading: !E, count: a.length, exhausted: M, total: w, tiles: k, stacked: T });
      } while (!M && rt());
    } catch (G) {
      K = !0, H === B && q({ error: String(G) });
    } finally {
      H === B && (R = !1, q({ loading: !1, count: a.length, exhausted: M, total: w, tiles: k, stacked: T }), K || Je());
    }
  }
  const me = /* @__PURE__ */ new Set();
  let he = 0, Ne = 0;
  function J(E) {
    for (let H = 0; H < a.length; H++) {
      Ne >= a.length && (Ne = 0);
      const K = E(a[Ne]);
      if (K) return K;
      Ne++;
    }
    return null;
  }
  const xe = () => J(({ s: E }) => me.has(E) || d?.has(E) ? null : E);
  function Ge(E) {
    const H = /* @__PURE__ */ new Set(), K = ({ s: _e }) => !H.has(_e) && !d.asked(_e), G = (_e) => K(_e) ? _e.s : null, fe = (_e) => to(v, _e).find(K)?.s;
    for (const _e of [G, fe])
      for (let We; H.size < E && (We = J(_e)); ) H.add(We);
    return [...H];
  }
  async function Be() {
    if (!r.readAhead || he >= Sl) return;
    he++;
    let E = 0;
    for (let H; j && !R && E < 3 && (H = xe()) !== null; ) {
      me.add(H);
      try {
        await (await fetch("/t/" + H + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, me.delete(H), await new Promise((K) => setTimeout(K, 1e3));
      }
    }
    he--;
  }
  let Ce = 0;
  function De() {
    j && (Q = window.scrollY, !Ce && (Ce = requestAnimationFrame(() => {
      Ce = 0;
      const E = ae();
      Ze(), Ee && Ut(), rt(E) && ie();
    })));
  }
  function Ke(E) {
    const H = Wn(s, ae(), ae() + window.innerHeight), K = [];
    if (H)
      for (const _e of s.slice(H[0], H[1] + 1))
        for (let We = _e.from; We < _e.to; We++)
          K.push({ id: a[We].id, at: We, offset: _e.top - ae() });
    for (const [_e, We] of Array.from(l)) ke(_e, We);
    s.length = 0, Ve(), u.length = 0, h = 0, x = 0, d?.spoil();
    let G = K[0];
    if (E) {
      E();
      const _e = new Map(a.flatMap((xt, qt) => (xt.m ?? [xt]).map((Ht) => [Ht.id, qt]))), We = K.filter((xt) => _e.has(xt.id)).map((xt) => ({ ...xt, at: _e.get(xt.id), by: Math.abs(_e.get(xt.id) - xt.at) }));
      G = We.reduce((xt, qt) => qt.by < xt.by ? qt : xt, We[0]);
    }
    de(M);
    const fe = G && s.find((_e) => _e.to > G.at);
    fe && window.scrollY > 0 && window.scrollTo(0, fe.top + e.offsetTop - G.offset), Ze(!0), r.laid?.(), rt() && ie();
  }
  async function et() {
    const E = ++B;
    R = !0, q({ loading: !0 });
    const H = () => {
      if (!r.readAhead) return a.length;
      const _e = Wn(s, ae(), ae() + window.innerHeight * (1 + Ps));
      return _e ? s[_e[1]].to : 0;
    }, K = [];
    let G = null, fe = !1;
    try {
      do {
        const _e = await r.fetchPage(G);
        if (E !== B) return;
        K.push(..._e.photos), G = _e.next, P(_e);
      } while (G !== null && K.length < H());
      R = !1, m = G, M = G === null, Ke(() => {
        a.length = 0;
        for (const _e of K) a.push(_e);
      });
    } catch (_e) {
      fe = !0, E === B && q({ error: String(_e) });
    } finally {
      E === B && (fe && (R = !1), q({ loading: !1, count: a.length, exhausted: M, total: w, tiles: k, stacked: T }), fe || Je());
    }
  }
  function st() {
    if (!j) return;
    const E = e.clientWidth;
    E === O || E <= 0 || (O = E, Ke());
  }
  let lt = !1, Ee = null, Ue = 0, ot = null, wt = !1;
  function bt(E, H) {
    const K = e.getBoundingClientRect();
    return { x: E - K.left, y: H - K.top };
  }
  function Wt(E) {
    ot || (ot = document.createElement("div"), ot.className = "marquee", e.appendChild(ot)), ot.hidden = !1, ot.style.width = E.right - E.left + "px", ot.style.height = E.bottom - E.top + "px", ot.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function Ut() {
    if (!Ee) return;
    const { x: E, y: H } = bt(Ee.cx, Ee.cy);
    if (!Ee.live) {
      if (Math.abs(E - Ee.ax) < Tl && Math.abs(H - Ee.ay) < Tl) return;
      Ee.live = !0, r.sweepStart(Ee.index === null ? null : a[Ee.index], Ee.index);
    }
    const K = {
      left: Math.min(Ee.ax, E),
      right: Math.max(Ee.ax, E),
      top: Math.min(Ee.ay, H),
      bottom: Math.max(Ee.ay, H)
    };
    Wt(K), r.sweepMove(Es(s, a, O, K, v).map((G) => a[G]));
  }
  function on(E) {
    if (wt = !1, !lt || E.button !== 0 || E.shiftKey) return;
    const { x: H, y: K } = bt(E.clientX, E.clientY), fe = Es(s, a, O, { left: H, top: K, right: H, bottom: K }, v);
    Ee = {
      ax: H,
      ay: K,
      cx: E.clientX,
      cy: E.clientY,
      index: fe.length ? fe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Lt), window.addEventListener("pointerup", Nt), window.addEventListener("pointercancel", Nt);
  }
  function Lt(E) {
    Ee && (Ee.cx = E.clientX, Ee.cy = E.clientY, !Ue && (Ue = requestAnimationFrame(() => {
      Ue = 0, Ut();
    })));
  }
  function Nt(E) {
    if (!Ee) return;
    window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Nt), window.removeEventListener("pointercancel", Nt), cancelAnimationFrame(Ue), Ue = 0, Ee.cx = E.clientX, Ee.cy = E.clientY, Ut();
    const H = Ee.live;
    Ee = null, ot && (ot.hidden = !0), H && (wt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", on);
  function Tt(E) {
    const H = E.target.closest(".tile");
    if (H || !d) return H;
    const { x: K, y: G } = bt(E.clientX, E.clientY), [fe] = Es(s, a, O, { left: K, top: G, right: K, bottom: G }, v);
    return fe === void 0 ? null : (Ze(!0), l.get(fe) ?? null);
  }
  function Rt(E) {
    if (wt) {
      wt = !1;
      return;
    }
    const H = E.target.closest(".day");
    if (H) {
      r.head(o[Number(H.dataset.head)], E);
      return;
    }
    const K = Tt(E);
    if (!K || !e.contains(K)) return;
    const G = Number(K.dataset.index), fe = a[G];
    fe && r.activate && r.activate(fe, E, K, G);
  }
  e.addEventListener("click", Rt);
  function re(E) {
    const H = Kn.get(E.target.closest(".tile"));
    for (const K of H?.cards ?? []) K.classList.remove("prompt");
  }
  e.addEventListener("pointerover", re);
  function je(E) {
    const H = r.menu && Tt(E);
    if (!H) return;
    const K = Number(H.dataset.index);
    a[K] && r.menu(a[K], E, H, K);
  }
  e.addEventListener("contextmenu", je), window.addEventListener("scroll", De, { passive: !0 });
  let qe = 0;
  const gt = new ResizeObserver(() => {
    clearTimeout(qe), qe = setTimeout(st, 100);
  });
  gt.observe(e);
  const Bt = new IntersectionObserver(
    (E) => {
      j && E.some((H) => H.isIntersecting) && ie();
    },
    { rootMargin: "0px 0px " + kl + "px 0px" }
  );
  Bt.observe(n);
  let ln = 3, Mn = 0;
  function Cn() {
    !r.readAhead || ln-- <= 0 || (d = Wp(e, {
      next: (E) => j ? Ge(E) : [],
      colour: Y,
      arrived: () => {
        d.freshen() && Ze();
      },
      idle: C,
      lost: () => {
        d = null, Ke(), Je(), Mn = setTimeout(() => {
          Cn(), Je();
        }, Jp);
      }
    }));
  }
  return O = e.clientWidth, ie(), Cn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(E = null, H = !1) {
      B++, g = E, b = H, R = !1;
      for (const [K, G] of Array.from(l)) ke(K, G);
      a.length = 0, s.length = 0, Ve(), u.length = 0, h = 0, x = 0, m = null, w = null, k = null, T = null, M = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), Ze(), ie();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const H = typeof E == "number" ? E : null;
      H !== w && (w = H, ge(), q({ total: w }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [E, H] of Ye) r.fillHead(H, o[E], Qe(o[E].at));
      if (r.fill)
        for (const [E, H] of l) r.fill(H, a[E]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(E, H = g, K = b) {
      E === v && H === g && K === b || (v = E, g = H, b = K, O = e.clientWidth, Ke(), Je());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== j && (j = E, clearTimeout(oe), E && (window.scrollTo(0, Q), st(), Ze(!0), W ? this.refresh() : rt() ? ie() : Je()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !j, W ? Promise.resolve() : (z = et(), z);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const H = (G) => G.id === E || G.m?.some((fe) => fe.id === E);
      let K = 0;
      for (; ; ) {
        for (; K < a.length; K++) if (H(a[K])) return K;
        if (M) return -1;
        const G = a.length;
        if (await ie(), a.length === G) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const H = l.get(E);
      H && (H.classList.add("found"), setTimeout(() => H.classList.remove("found"), eg));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= h && !M; ) {
        const fe = h;
        if (await ie(), h === fe) break;
      }
      const H = s.find((fe) => fe.to > E);
      if (!H) return null;
      const K = Math.max(0, (window.innerHeight - H.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + H.top - K)), Ze(!0);
      const G = l.get(E);
      return G ? { item: a[E], tile: G } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      l.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      lt = E;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(E) {
      const H = B, K = xn(a, E, g);
      let G = E;
      for (; G > 0 && xn(a, G - 1, g) === K; ) G--;
      for (; ; ) {
        const fe = Qe(G), _e = a.length;
        if (M || G + fe.length < _e - ds) return { from: G, day: K, items: fe };
        if (await ie(), H !== B || a.length === _e) return { from: E, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, H) {
      return a.slice(Math.min(E, H), Math.max(E, H) + 1);
    },
    destroy() {
      B++, j = !1, e.removeEventListener("click", Rt), e.removeEventListener("pointerover", re), e.removeEventListener("contextmenu", je), clearTimeout(oe), e.removeEventListener("pointerdown", on), window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Nt), window.removeEventListener("pointercancel", Nt), window.removeEventListener("scroll", De), gt.disconnect(), Bt.disconnect(), clearTimeout(qe), clearTimeout(tt), clearTimeout(Mn), cancelAnimationFrame(He), cancelAnimationFrame(F), d?.destroy(), cancelAnimationFrame(Ue), ot?.remove();
    }
  };
}
var ag = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Rl(e, n) {
  kt(n, !0);
  let r = se(n, "key", 3, ""), a = se(n, "total", 3, null), s = se(n, "triage", 3, !1), o = se(n, "look", 3, "plain"), l = se(n, "active", 3, !0), i = se(n, "dated", 3, null), c = se(n, "dates", 3, "above"), u = se(n, "excludedDirs", 19, () => []), d = se(n, "selecting", 3, !1), h = se(n, "selectedKeys", 19, () => []), v = se(n, "onActivate", 3, () => {
  }), g = se(n, "onMenu", 3, null), b = se(n, "onDay", 3, () => {
  }), x = se(n, "onOverride", 3, async () => null), m = se(n, "onExcludeFolder", 3, () => {
  }), w = se(n, "onState", 3, () => {
  }), k = se(n, "onSweepStart", 3, () => {
  }), T = se(n, "onSweepMove", 3, () => {
  }), M = se(n, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ U(null), O = /* @__PURE__ */ U(null), B = /* @__PURE__ */ U(null), F = null, q = "";
  const j = /* @__PURE__ */ I(() => new Set(h())), Q = { null: "exclude", exclude: "include", include: "clear" };
  function N(P) {
    const ee = P.toLowerCase().startsWith(la.toLowerCase()) ? P.slice(la.length + 1) : P;
    return ee.length > 64 ? "…" + ee.slice(-64) : ee;
  }
  function W(P) {
    const ee = document.createElement("div");
    ee.className = "tile-path", P.appendChild(ee);
    const me = document.createElement("button");
    me.className = "chip", me.type = "button", P.appendChild(me);
    const he = document.createElement("button");
    he.className = "dirchip", he.type = "button", he.textContent = "Exclude folder", P.appendChild(he);
  }
  function de(P, ee) {
    const me = P.querySelector(".tile-path");
    me && (me.textContent = ee.p ? N(ee.p) : "");
    const he = P.querySelector(".dirchip");
    if (he) {
      const J = ji(ee.p ?? ""), xe = J !== "" && wo(u(), J);
      he.hidden = J === "", he.disabled = xe, he.dataset.state = xe ? "exclude" : "none", he.title = xe ? `Already excluded: ${J}` : `Exclude everything in ${J}, subfolders too`;
    }
    const Ne = P.querySelector(".chip");
    Ne && (Ne.dataset.state = ee.o || "none", Ne.textContent = ee.o === "exclude" ? "Excluded" : ee.o === "include" ? "Kept" : "Exclude this file", Ne.title = ee.o === "exclude" ? "You excluded this file. Click to keep it" : ee.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ce = /* @__PURE__ */ I(() => c() === "off" ? null : i()), ge = /* @__PURE__ */ I(() => c() === "beside"), ae = hp();
  let te = !0, ke = !1;
  function Me() {
    return te && t(R).clientWidth > 0 && (ae.update(F.itemsBetween(0, 1 / 0), t(R).clientWidth, o(), ke, t(ce), t(ge)), te = !1), ae;
  }
  const ue = (P) => l() ? Me().dayAt(P) : void 0;
  let be = /* @__PURE__ */ U(
    []
    // for the date menu; none until the whole view has been read
  );
  function $() {
    te = !0, t(ce) && requestIdleCallback(() => {
      t(R) && t(ce) && _(be, Me() && ke ? ae.months() : []);
    });
  }
  let Se = null;
  function oe(P) {
    const ee = P.target.closest(".tile");
    if (!ee || P.ctrlKey || P.altKey || P.metaKey) return;
    const me = Number(ee.dataset.index);
    if (P.key === "Tab" && P.shiftKey) {
      t(B).tabIndex = -1, setTimeout(() => t(B).tabIndex = 0);
      return;
    }
    if (P.key === "Enter" || P.key === " " && d()) {
      P.preventDefault(), P.repeat || v()(F.at(me).item, ee, me, P.shiftKey);
      return;
    }
    const he = Me().step(me, P.key, window.innerHeight - t(R).offsetTop, Se);
    he && (P.preventDefault(), Se = he.goal, he.at !== me && Ae(he.at));
  }
  async function Ae(P) {
    Pe(P), F.at(P).tile || await F.walkTo(P), F.focus(P);
  }
  function Pe(P) {
    const { top: ee, height: me, lead: he } = ae.rowOf(P), Ne = ee - he, J = me + he, xe = d() ? 78 : 14, Ge = Ne + J + t(R).offsetTop + xe - window.innerHeight;
    window.scrollY > Ne ? window.scrollTo(0, Ne) : window.scrollY < Ge && window.scrollTo(0, Ge);
  }
  function Le() {
    const P = Me().firstBelow(window.scrollY);
    P >= 0 && Ae(P);
  }
  function we(P) {
    const ee = P.target.closest(".tile"), me = ee && F.at(Number(ee.dataset.index)).item;
    if (!me) return;
    const he = me.d ? Er(me.d) : "No date";
    ee.setAttribute("role", "button"), ee.setAttribute("aria-label", me.n > 1 ? `${he}, stack of ${me.n}` : he);
  }
  function le() {
    t(B).tabIndex = 0, t(B).addEventListener("focus", Le), t(R).addEventListener("keydown", oe), t(R).addEventListener("pointerdown", () => Se = null), t(R).addEventListener("focusin", we);
  }
  function ve(P) {
    const ee = document.createElement("span");
    ee.className = "tick", P.appendChild(ee);
  }
  function Y(P, ee) {
    P.dataset.selected = t(j).has(as(ee)) ? "on" : "off";
  }
  function ye() {
    const P = document.createElement("div");
    P.className = "day", P.setAttribute("role", "heading"), P.setAttribute("aria-level", "2");
    const ee = document.createElement("button");
    ee.type = "button", ee.className = "day-name", ee.tabIndex = -1;
    const me = document.createElement("button");
    return me.type = "button", me.className = "day-all", me.tabIndex = -1, P.append(ee, me), P;
  }
  function Re(P, ee, me, he) {
    const Ne = cd(ee, me);
    P.replaceChildren(...["date", "weekday", "month", "year"].map((J) => {
      const xe = document.createElement("span");
      return xe.className = J, xe.textContent = Ne[J], xe;
    })), P.classList.toggle("first", me), P.classList.toggle("leads", he);
  }
  function Ye(P, { day: ee, month: me, w: he, beside: Ne, leads: J }, xe) {
    P.classList.toggle("beside", Ne === !0);
    const [Ge, Be] = P.children;
    Ne ? Re(Ge, ee, me, J) : Ge.replaceChildren(...ud(ee, me, he).flatMap(([et, st], lt) => {
      const Ee = document.createElement("strong");
      return Ee.textContent = et, [lt ? " · " : "", Ee, st && " " + st];
    }));
    const Ce = ee ? Er(ee) : "No date";
    Ge.title = d() || !ee ? "" : `See only ${Ce}`;
    const De = d() ? xe.filter((et) => t(j).has(as(et))).length : 0, Ke = De ? De === xe.length ? "all" : "some" : "none";
    Be.dataset.state = Ke, Be.title = Ke === "all" ? "Deselect the whole day" : "Select the whole day", Be.setAttribute("aria-label", `Select the whole day, ${Ce}`), Be.setAttribute("aria-pressed", Ke === "some" ? "mixed" : String(Ke === "all"));
  }
  En(() => (F = rg(t(R), t(O), {
    fetchPage: (P) => n.fetchPage(P),
    thumbHash: Ci,
    average: ef,
    readAhead: !s(),
    extend: s() ? W : ve,
    fill: s() ? de : Y,
    look: rn(() => o()),
    order: rn(() => t(ce)),
    beside: rn(() => t(ge)),
    makeHead: ye,
    fillHead: Ye,
    head: ({ day: P, at: ee }, me) => {
      const he = me.target.closest(".day-all") !== null;
      (he || me.target.closest(".day-name")) && b()(P, ee, he);
    },
    laid: $,
    menu: g() ? (P, ee, me, he) => {
      ee.preventDefault(), g()(P, me, he, ee.clientX, ee.clientY);
    } : null,
    onState: (P) => {
      ke = P.exhausted ?? ke, $(), w()(P);
    },
    sweepStart: (P, ee) => k()(P, ee),
    sweepMove: (P) => T()(P),
    sweepEnd: () => M()(),
    activate: async (P, ee, me, he) => {
      if (ee.target.closest(".dirchip")) {
        m()(P);
        return;
      }
      if (!ee.target.closest(".chip")) {
        v()(P, me, he, ee.shiftKey);
        return;
      }
      const Ne = Q[P.o ?? "null"];
      P.o = await x()(P, Ne), de(me, P);
    }
  }), q = r(), F.setSweeping(d()), F.setActive(l()), s() || le(), () => F?.destroy())), At(() => {
    F?.setSweeping(d());
  }), At(() => {
    const P = r(), ee = a(), me = l(), he = o(), Ne = t(ce), J = t(ge);
    F && (F.setActive(me), me && (te = !0, P !== q ? (q = P, _(be, []), F.setLook(he), F.reset(Ne, J)) : F.setLook(he, Ne, J), ee !== null && F.setTotal(ee)));
  });
  function Fe(P) {
    return F?.walkTo(P);
  }
  function Oe() {
    return F?.refresh();
  }
  function Ie(P) {
    return F?.at(P);
  }
  function Ve(P) {
    F?.focus(P);
  }
  async function Qe(P) {
    return await F?.indexOf(P) ?? -1;
  }
  function at(P) {
    F?.flash(P);
  }
  function ne(P, ee) {
    return F?.itemsBetween(P, ee) ?? [];
  }
  async function He(P) {
    return await F?.dayAround(P) ?? { from: P, day: null, items: [] };
  }
  let tt = "";
  At(() => {
    const P = u().join(`
`);
    !F || P === tt || (tt = P, F.refill());
  });
  let nt = null, vt = !1;
  At(() => {
    const P = h(), ee = d();
    !F || P === nt && ee === vt || (nt = P, vt = ee, F.refill());
  });
  var Ze = {
    walkTo: Fe,
    refresh: Oe,
    tileAt: Ie,
    focusTile: Ve,
    indexOf: Qe,
    flash: at,
    itemsBetween: ne,
    dayAround: He
  }, ht = ag();
  yt("resize", an, () => te = !0);
  var rt = Xe(ht);
  {
    var ct = (P) => {
      {
        let ee = /* @__PURE__ */ I(() => !l());
        Ap(P, {
          dayAt: ue,
          get months() {
            return t(be);
          },
          get hidden() {
            return t(ee);
          }
        });
      }
    };
    X(rt, (P) => {
      i() && P(ct);
    });
  }
  var Je = p(rt, 2);
  sn(Je, (P) => _(B, P), () => t(B));
  var C = p(Je, 2);
  let z;
  var ie = f(C);
  return sn(ie, (P) => _(O, P), () => t(O)), sn(C, (P) => _(R, P), () => t(R)), D(() => {
    pe(Je, "hidden", !l()), z = ze(C, 1, "canvas", null, z, { selecting: d(), framed: o() === "framed" }), pe(C, "hidden", !l());
  }), y(e, ht), St(Ze);
}
var sg = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), og = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), lg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), ig = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), cg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), ug = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), dg = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), fg = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), vg = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function hg(e, n) {
  kt(n, !0);
  let r = se(n, "rows", 19, () => []), a = se(n, "rules", 19, () => []), s = se(n, "root", 3, null), o = se(n, "picked", 3, null), l = se(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => n.screen.rule !== !1);
  function c(b) {
    const x = n.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return x ? ts(x) : n.screen.label ? n.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((b) => [
    b.key,
    n.screen.rule === !1 ? null : zi(a(), n.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = zn(), v = Xe(h);
  {
    var g = (b) => {
      var x = vg(), m = f(x), w = f(m), k = f(w);
      {
        var T = (q) => {
          var j = sg();
          y(q, j);
        };
        X(k, (q) => {
          t(i) && q(T);
        });
      }
      var M = p(k), R = f(M), O = p(M, 3);
      {
        var B = (q) => {
          var j = og(), Q = f(j);
          D(() => L(Q, n.screen.heading[1])), y(q, j);
        };
        X(O, (q) => {
          n.screen.heading[1] && q(B);
        });
      }
      var F = p(m);
      it(F, 21, r, Gn, (q, j, Q) => {
        const N = /* @__PURE__ */ I(() => t(u).get(t(j).key));
        var W = fg();
        let de;
        var ce = f(W);
        {
          var ge = (le) => {
            const ve = /* @__PURE__ */ I(() => l().has(t(j).key));
            var Y = ig(), ye = f(Y);
            let Re;
            var Ye = f(ye);
            {
              var Fe = (Oe) => {
                var Ie = lg();
                y(Oe, Ie);
              };
              X(Ye, (Oe) => {
                t(ve) && Oe(Fe);
              });
            }
            D(
              (Oe) => {
                Re = ze(ye, 1, "check svelte-1v3p82v", null, Re, { on: t(ve) }), pe(ye, "aria-checked", t(ve)), pe(ye, "aria-label", `Tick ${Oe ?? ""}`);
              },
              [() => c(t(j))]
            ), V("click", ye, (Oe) => {
              Oe.stopPropagation(), n.oncheck(t(j), Q, Oe.shiftKey);
            }), y(le, Y);
          };
          X(ce, (le) => {
            t(i) && le(ge);
          });
        }
        var ae = p(ce), te = f(ae), ke = f(te);
        {
          var Me = (le) => {
            var ve = cg(), Y = f(ve);
            D(() => {
              pe(ve, "aria-label", d[t(N)]), pe(Y, "d", t(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(le, ve);
          };
          X(ke, (le) => {
            t(N) && le(Me);
          });
        }
        var ue = p(te, 2);
        {
          var be = (le) => {
            var ve = ug(), Y = f(ve);
            D(
              (ye) => {
                pe(ve, "aria-pressed", o() === t(j).key), L(Y, ye);
              },
              [() => c(t(j))]
            ), y(le, ve);
          }, $ = (le) => {
            var ve = $t();
            D((Y) => L(ve, Y), [() => c(t(j))]), y(le, ve);
          };
          X(ue, (le) => {
            n.screen.sheet !== !1 ? le(be) : le($, -1);
          });
        }
        var Se = p(ae), oe = f(Se), Ae = p(Se), Pe = f(Ae), Le = p(Ae);
        {
          var we = (le) => {
            var ve = dg(), Y = f(ve);
            D(() => L(Y, t(j).detail ?? "")), y(le, ve);
          };
          X(Le, (le) => {
            n.screen.heading[1] && le(we);
          });
        }
        D(
          (le, ve) => {
            de = ze(W, 1, "svelte-1v3p82v", null, de, {
              picked: o() === t(j).key,
              clickable: n.screen.sheet !== !1
            }), ze(te, 1, `mark ${t(N) ?? "" ?? ""}`, "svelte-1v3p82v"), pe(te, "title", d[t(N)] ?? ""), L(oe, le), L(Pe, ve);
          },
          [() => dt(t(j).paths), () => Rn(t(j).bytes)]
        ), V("click", W, () => n.onpick(t(j))), y(q, W);
      }), D(() => L(R, n.screen.heading[0] ?? "")), y(b, x);
    };
    X(v, (b) => {
      r().length && b(g);
    });
  }
  y(e, h), St();
}
Ct(["click"]);
var pg = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), gg = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), mg = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), _g = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Pl(e, n) {
  kt(n, !0);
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
  var u = _g();
  let d;
  var h = f(u);
  {
    var v = (T) => {
      var M = pg();
      y(T, M);
    };
    X(h, (T) => {
      r() && T(v);
    });
  }
  var g = p(h, 2), b = f(g), x = p(g, 2);
  {
    var m = (T) => {
      var M = gg(), R = f(M);
      D(() => L(R, a().label)), V("click", M, () => {
        a().run(), s()();
      }), y(T, M);
    };
    X(x, (T) => {
      a() && T(m);
    });
  }
  var w = p(x, 2);
  {
    var k = (T) => {
      var M = mg();
      V("click", M, () => s()()), y(T, M);
    };
    X(w, (T) => {
      r() && T(k);
    });
  }
  Yt(u, (T) => Kt?.(T)), D(() => {
    d = ze(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), L(b, n.text);
  }), yt("pointerenter", u, i), yt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), lr(1, u, () => es, () => ({ duration: 180 })), lr(2, u, () => es, () => ({ duration: 120 })), y(e, u), St();
}
Ct(["focusin", "focusout", "click"]);
var bg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), wg = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), yg = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), xg = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), kg = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Sg = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Eg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Mg = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Tg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Ag = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Rg = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Pg(e, n) {
  kt(n, !0);
  let r = se(n, "version", 3, 0), a = se(n, "excludedDirs", 19, () => []), s = se(n, "picked", 3, null), o = se(n, "busy", 3, !1), l = /* @__PURE__ */ U(Et(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ U(Et(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ U(Et(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ U(Et(/* @__PURE__ */ new Set()));
  async function d(w) {
    _(c, new Set(t(c)).add(w), !0);
    const k = await n.onload(w), T = new Map(t(l)), M = new Set(t(u));
    k ? (T.set(w, k), M.delete(w)) : M.add(w), _(l, T, !0), _(u, M, !0), _(c, new Set([...t(c)].filter((R) => R !== w)), !0);
  }
  function h(w) {
    if (t(i).has(w)) {
      _(i, new Set([...t(i)].filter((k) => k !== w)), !0);
      return;
    }
    _(i, new Set(t(i)).add(w), !0), t(l).has(w) || d(w);
  }
  let v = -1;
  At(() => {
    const w = r();
    if (w !== v) {
      v = w, t(i).has(n.root) || _(i, new Set(t(i)).add(n.root), !0);
      for (const k of t(i)) d(k);
    }
  });
  const g = /* @__PURE__ */ I(() => {
    const w = [], k = (O, B, F, q, j, Q) => {
      const N = t(l).get(O), W = t(i).has(O);
      if (w.push({
        key: O,
        name: B,
        depth: F,
        paths: q,
        bytes: j,
        deeper: Q,
        expanded: W,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: t(c).has(O),
        failed: t(u).has(O),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: wo(a(), O)
      }), !(!W || !N))
        for (const de of N.children)
          k(de.path, de.name, F + 1, de.paths, de.bytes, de.deeper);
    }, T = t(l).get(n.root), M = T ? T.children.reduce((O, B) => O + B.paths, 0) + T.here.paths : 0, R = T ? T.children.reduce((O, B) => O + B.bytes, 0) + T.here.bytes : 0;
    return k(n.root, n.root, 0, M, R, !0), w;
  }), b = 8;
  var x = Rg(), m = p(f(x), 2);
  it(m, 17, () => t(g), (w) => w.key, (w, k) => {
    var T = Ag(), M = Xe(T);
    let R;
    var O = f(M);
    let B;
    var F = p(O, 2);
    {
      var q = (Ae) => {
        var Pe = wg(), Le = f(Pe);
        {
          var we = (ve) => {
            var Y = $t("…");
            y(ve, Y);
          }, le = (ve) => {
            var Y = bg(), ye = f(Y);
            D(() => pe(ye, "d", t(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(ve, Y);
          };
          X(Le, (ve) => {
            t(k).loading ? ve(we) : ve(le, -1);
          });
        }
        D(() => {
          pe(Pe, "aria-expanded", t(k).expanded), pe(Pe, "aria-label", `${t(k).expanded ? "Close" : "Open"} ${t(k).name ?? ""}`), pe(Pe, "title", t(k).expanded ? "Close" : "Open");
        }), V("click", Pe, () => h(t(k).key)), y(Ae, Pe);
      }, j = (Ae) => {
        var Pe = yg();
        y(Ae, Pe);
      };
      X(F, (Ae) => {
        t(k).deeper ? Ae(q) : Ae(j, -1);
      });
    }
    var Q = p(F, 2);
    {
      var N = (Ae) => {
        var Pe = xg(), Le = f(Pe);
        D(() => L(Le, t(k).key)), y(Ae, Pe);
      }, W = (Ae) => {
        var Pe = kg(), Le = f(Pe);
        D(() => {
          pe(Pe, "title", `Show the kept files in ${t(k).key ?? ""}`), L(Le, t(k).name);
        }), V("click", Pe, () => n.onpick(t(k))), y(Ae, Pe);
      };
      X(Q, (Ae) => {
        t(k).depth === 0 ? Ae(N) : Ae(W, -1);
      });
    }
    var de = p(Q, 2), ce = f(de), ge = p(de, 2), ae = f(ge), te = p(ge, 2), ke = f(te);
    {
      var Me = (Ae) => {
        var Pe = Sg();
        D(() => {
          Pe.disabled = o() || t(k).excluded, pe(Pe, "aria-label", `Exclude ${t(k).name ?? ""}`), pe(Pe, "title", t(k).excluded ? "Already excluded" : `Exclude everything in ${t(k).key}, subfolders included. Saved at once.`);
        }), V("click", Pe, () => n.onexclude(t(k))), y(Ae, Pe);
      };
      X(ke, (Ae) => {
        t(k).depth > 0 && Ae(Me);
      });
    }
    var ue = p(M, 2);
    {
      var be = (Ae) => {
        var Pe = Eg();
        let Le;
        D((we) => Le = Mt(Pe, "", Le, we), [
          () => ({
            "padding-left": `${Math.min(t(k).depth, b) * 11 + 24}px`
          })
        ]), y(Ae, Pe);
      }, $ = (Ae) => {
        var Pe = Mg();
        let Le;
        var we = f(Pe);
        D(
          (le, ve, Y) => {
            Le = Mt(Pe, "", Le, le), L(we, `${ve ?? ""} files directly inside · ${Y ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(t(k).depth, b) * 11 + 24}px`
            }),
            () => dt(t(k).here.paths),
            () => Rn(t(k).here.bytes)
          ]
        ), y(Ae, Pe);
      };
      X(ue, (Ae) => {
        t(k).expanded && t(k).failed ? Ae(be) : t(k).expanded && t(k).here && t(k).here.paths > 0 && Ae($, 1);
      });
    }
    var Se = p(ue, 2);
    {
      var oe = (Ae) => {
        var Pe = Tg();
        let Le;
        D((we) => Le = Mt(Pe, "", Le, we), [
          () => ({
            "padding-left": `${Math.min(t(k).depth, b) * 11 + 24}px`
          })
        ]), y(Ae, Pe);
      };
      X(Se, (Ae) => {
        t(k).truncated && Ae(oe);
      });
    }
    D(
      (Ae, Pe, Le) => {
        R = ze(M, 1, "row svelte-pucy57", null, R, {
          picked: s() === t(k).key,
          gone: t(k).excluded
        }), B = Mt(O, "", B, Ae), L(ce, Pe), L(ae, Le);
      },
      [
        () => ({ width: `${Math.min(t(k).depth, b) * 11}px` }),
        () => dt(t(k).paths),
        () => Rn(t(k).bytes)
      ]
    ), y(w, T);
  }), y(e, x), St();
}
Ct(["click"]);
var Cg = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Lg = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Og = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ng = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Ig = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Dg = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), jg = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), zg = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Fg(e, n) {
  kt(n, !0);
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
  let i = /* @__PURE__ */ U(Et(md())), c = /* @__PURE__ */ U(!0), u = /* @__PURE__ */ U(!1), d = /* @__PURE__ */ U(Et(Ni())), h = /* @__PURE__ */ U(Et(window.innerWidth));
  const v = (N) => t(d) === "light" ? N.light : N.dark, g = (N) => N in Or ? Or : pr, b = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, x = /* @__PURE__ */ I(() => JSON.stringify(t(i), null, 2));
  En(() => {
    const N = localStorage.getItem(r);
    if (N)
      try {
        _(i, bs(JSON.parse(N)), !0);
        return;
      } catch {
      }
    _o();
  });
  function m(N) {
    _(i, bs({ ...t(i), ...N }), !0), localStorage.setItem(r, JSON.stringify(t(i))), _(u, !1);
  }
  function w(N) {
    _(i, bs(N), !0), localStorage.setItem(r, JSON.stringify(t(i))), _(u, !1);
  }
  function k(N) {
    m({ [N]: g(N)[N] });
  }
  function T() {
    _(d, Ii(t(d) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(t(x)), _(u, !0);
  }
  var R = zg();
  let O;
  var B = f(R), F = p(f(B), 4), q = f(F), j = p(B, 2);
  {
    var Q = (N) => {
      var W = jg();
      {
        const Re = (Fe, Oe = pn, Ie = pn, Ve = pn) => {
          var Qe = Cg();
          let at;
          D(() => {
            at = ze(Qe, 1, "undo svelte-1hh0fwb", null, at, { idle: !Ie() }), pe(Qe, "aria-label", `Reset ${Oe() ?? ""}`);
          }), V("click", Qe, function(...ne) {
            Ve()?.apply(this, ne);
          }), y(Fe, Qe);
        };
        var de = p(f(W), 2);
        it(de, 17, () => a, Gn, (Fe, Oe) => {
          var Ie = Og(), Ve = f(Ie), Qe = f(Ve), at = p(Ve, 2), ne = f(at), He = p(at, 2);
          it(He, 17, () => t(Oe).rows, Gn, (tt, nt) => {
            var vt = /* @__PURE__ */ I(() => Dr(t(nt), 5));
            let Ze = () => t(vt)[0], ht = () => t(vt)[1], rt = () => t(vt)[2], ct = () => t(vt)[3], Je = () => t(vt)[4];
            const C = /* @__PURE__ */ I(() => t(i)[Ze()] !== g(Ze())[Ze()]), z = /* @__PURE__ */ I(() => typeof ct() == "function" ? ct()(t(h)) : ct());
            var ie = Lg();
            let P;
            var ee = f(ie), me = f(ee), he = p(ee, 2), Ne = p(he, 2), J = p(Ne, 2);
            Re(J, ht, () => t(C), () => () => k(Ze())), D(() => {
              P = ze(ie, 1, "row svelte-1hh0fwb", null, P, { moved: t(C) }), L(me, ht()), pe(he, "min", rt()), pe(he, "max", t(z)), pe(he, "step", Je()), pe(he, "aria-label", ht()), Xr(he, t(i)[Ze()]), pe(Ne, "min", rt()), pe(Ne, "max", t(z)), pe(Ne, "step", Je()), pe(Ne, "aria-label", `${ht() ?? ""} value`), Xr(Ne, t(i)[Ze()]);
            }), V("input", he, (xe) => m({ [Ze()]: Number(xe.currentTarget.value) })), V("input", Ne, (xe) => m({ [Ze()]: Number(xe.currentTarget.value) })), y(tt, ie);
          }), D(() => {
            L(Qe, t(Oe).title), L(ne, t(Oe).note);
          }), y(Fe, Ie);
        });
        var ce = p(de, 2), ge = f(ce), ae = p(ce, 2), te = f(ae), ke = p(ae, 2);
        it(ke, 17, () => gd, Gn, (Fe, Oe) => {
          const Ie = /* @__PURE__ */ I(() => v(t(Oe))), Ve = /* @__PURE__ */ I(() => t(i)[t(Ie)]), Qe = /* @__PURE__ */ I(() => t(Oe).base[t(Ie)]);
          var at = Ig(), ne = f(at), He = f(ne), tt = p(He), nt = f(tt), vt = p(ne, 2), Ze = f(vt), ht = p(vt, 2);
          it(ht, 17, () => o, Gn, (C, z) => {
            var ie = /* @__PURE__ */ I(() => Dr(t(z), 3));
            let P = () => t(ie)[0], ee = () => t(ie)[1], me = () => t(ie)[2];
            const he = /* @__PURE__ */ I(() => t(Ve)[P()] !== t(Qe)[P()]);
            var Ne = Ng();
            let J;
            var xe = f(Ne), Ge = f(xe), Be = p(xe, 2), Ce = p(Be, 2), De = p(Ce, 2);
            Re(De, ee, () => t(he), () => () => m({
              [t(Ie)]: { ...t(Ve), [P()]: t(Qe)[P()] }
            })), D(() => {
              J = ze(Ne, 1, "row svelte-1hh0fwb", null, J, { moved: t(he) }), L(Ge, ee()), pe(Be, "max", me()), pe(Be, "step", me() === 1 ? 0.01 : 1), pe(Be, "aria-label", `${t(d) ?? ""} ${s[t(Oe).dark].title ?? ""} ${ee() ?? ""}`), Xr(Be, t(Ve)[P()]), pe(Ce, "max", me()), pe(Ce, "step", me() === 1 ? 0.01 : 1), pe(Ce, "aria-label", `${t(d) ?? ""} ${s[t(Oe).dark].title ?? ""} ${ee() ?? ""} value`), Xr(Ce, t(Ve)[P()]);
            }), V("input", Be, (Ke) => m({
              [t(Ie)]: {
                ...t(Ve),
                [P()]: Number(Ke.currentTarget.value)
              }
            })), V("input", Ce, (Ke) => m({
              [t(Ie)]: {
                ...t(Ve),
                [P()]: Number(Ke.currentTarget.value)
              }
            })), y(C, Ne);
          });
          var rt = p(ht, 2);
          let ct;
          var Je = f(rt);
          D(
            (C, z) => {
              L(He, `${s[t(Oe).dark].title ?? ""} `), L(nt, t(d)), L(Ze, s[t(Oe).dark].note), ct = Mt(rt, "", ct, C), L(Je, z);
            },
            [
              () => ({ background: b(t(Ve)) }),
              () => b(t(Ve))
            ]
          ), y(Fe, at);
        });
        var Me = p(ke, 2), ue = p(f(Me), 4);
        let Ye;
        var be = f(ue), $ = f(be), Se = p(be, 2);
        Re(Se, () => "Blur at the edge", () => t(i).blurEdge !== Or.blurEdge, () => () => k("blurEdge"));
        var oe = p(Me, 2), Ae = p(f(oe), 4);
        it(Ae, 21, () => l, Gn, (Fe, Oe) => {
          var Ie = /* @__PURE__ */ I(() => Dr(t(Oe), 2));
          let Ve = () => t(Ie)[0], Qe = () => t(Ie)[1];
          var at = Dg(), ne = f(at), He = f(ne), tt = p(ne);
          D(() => {
            L(He, Ve()), L(tt, ` — ${Qe() ?? ""}`);
          }), y(Fe, at);
        });
        var Pe = p(oe, 2), Le = p(f(Pe), 4), we = f(Le), le = p(we, 2), ve = p(le, 2), Y = f(ve), ye = p(Le, 2);
        D(() => {
          L(ge, `The five colours below are per theme, and you are editing the ${t(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(te, `Edit the ${t(d) === "dark" ? "light" : "dark"} colours`), Ye = ze(ue, 1, "row toggle svelte-1hh0fwb", null, Ye, { moved: t(i).blurEdge !== Or.blurEdge }), $u($, t(i).blurEdge), L(Y, t(u) ? "Copied" : "Copy"), Xr(ye, t(x));
        }), V("click", ae, T), V("change", $, (Fe) => m({ blurEdge: Fe.currentTarget.checked })), V("click", we, () => w(pr)), V("click", le, () => w(Or)), V("click", ve, M);
      }
      y(N, W);
    };
    X(j, (N) => {
      t(c) && N(Q);
    });
  }
  D(() => {
    O = ze(R, 1, "tuner svelte-1hh0fwb", null, O, { folded: !t(c) }), pe(F, "title", t(c) ? "Fold away" : "Open"), L(q, t(c) ? "–" : "+");
  }), wi("innerWidth", (N) => _(h, N, !0)), V("click", F, () => _(c, !t(c))), y(e, R), St();
}
Ct(["click", "input", "change"]);
function Ls(e, n, r, a) {
  const s = e + n;
  return s < 0 || s >= r && a ? null : s;
}
var Bg = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), qg = /* @__PURE__ */ A("<h2> </h2>"), Hg = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Yg = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Kg = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Wg = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), Ug = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Gg = /* @__PURE__ */ A("<!> <!> <!>", 1), Xg = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Vg = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Jg = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Zg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Qg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), $g = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), e1 = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), t1 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), n1 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), r1 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), a1 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), s1 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function o1(e, n) {
  kt(n, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ U("grid"), s = /* @__PURE__ */ U(0), o = /* @__PURE__ */ U(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ U(Et([])), i = /* @__PURE__ */ U(null), c = /* @__PURE__ */ U(null), u = /* @__PURE__ */ U(Et(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ U(null), h = /* @__PURE__ */ U(null), v = /* @__PURE__ */ U(null), g = /* @__PURE__ */ U(null), b = /* @__PURE__ */ U(null), x = /* @__PURE__ */ U(!1), m = /* @__PURE__ */ U(!1), w = /* @__PURE__ */ U(!1), k = /* @__PURE__ */ U(!1), T = /* @__PURE__ */ U(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), M = /* @__PURE__ */ U(null), R = /* @__PURE__ */ U(null), O = /* @__PURE__ */ U(0), B = /* @__PURE__ */ U(null), F = /* @__PURE__ */ U(Et({})), q = /* @__PURE__ */ U("newest");
  const j = /* @__PURE__ */ I(() => t(q) === "newest" || t(q) === "oldest");
  let Q = /* @__PURE__ */ U(Et(
    dd()
    // "above" their days, "beside" them, or "off"
  )), N = /* @__PURE__ */ U(Et(xv())), W = /* @__PURE__ */ U(null), de = /* @__PURE__ */ U(null), ce = /* @__PURE__ */ U(null), ge = /* @__PURE__ */ U(null), ae = /* @__PURE__ */ U(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const te = /* @__PURE__ */ I(() => t(ce) ? t(ge) : t(de)), ke = /* @__PURE__ */ I(() => t(ce) ? t(ae) : t(T));
  let Me = /* @__PURE__ */ U(null), ue = /* @__PURE__ */ U(!1), be = /* @__PURE__ */ U(Et([])), $ = /* @__PURE__ */ U(null), Se = null;
  const oe = /* @__PURE__ */ I(() => ol[t(s)]), Ae = /* @__PURE__ */ I(() => t(oe).table !== !1), Pe = /* @__PURE__ */ I(() => t(Ae) || t(oe).tree === !0), Le = /* @__PURE__ */ I(() => t(oe).sheet !== !1 && (t(c) !== null || !t(Pe))), we = /* @__PURE__ */ I(() => ({
    sort: t(q),
    ...ul(t(N)),
    ...Object.fromEntries(Object.entries(t(F)).filter(([, S]) => S.length > 0))
  })), le = /* @__PURE__ */ I(() => t(F).kind?.length ? { kind: t(F).kind } : {}), ve = /* @__PURE__ */ I(() => ({
    sort: "oldest",
    day: t(ce)?.day,
    ...ul(t(N)),
    ...t(le)
  })), Y = /* @__PURE__ */ I(() => t(N).on ? t(N).look : "plain"), ye = /* @__PURE__ */ I(() => t(be).map((S) => S.key)), Re = /* @__PURE__ */ I(() => dp(t(be))), Ye = /* @__PURE__ */ I(() => Ki(t(N)));
  At(() => {
    t(Ye), rn(() => {
      _(be, [], !0), t(
        R
        // it would bring back stacks that are gone
      )?.undo && _(R, null);
    });
  }), At(() => {
    t(we), rn(() => {
      _($, null);
    });
  });
  const Fe = /* @__PURE__ */ I(() => t(a) === "grid" ? `grid:${JSON.stringify(t(we))}` : `triage:${t(s)}:${JSON.stringify(t(c))}`), Oe = /* @__PURE__ */ I(() => t(oe).rule === !1 || t(u).size === 0 ? [] : t(l).filter((S) => t(u).has(S.key)).map((S) => t(oe).toRule(S, t(o))).filter((S) => S && zi(t(h)?.rules ?? [], S) !== "exclude")), Ie = /* @__PURE__ */ I(() => (t(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ve = sd();
  function Qe(S, Z = null) {
    const { text: Te, again: $e } = th(S), _t = new Set(t(M)?.retries);
    Z && $e && _t.add(Z), _(M, { text: Te, retries: _t }, !0);
  }
  function at() {
    const { retries: S } = t(M);
    _(M, null);
    for (const Z of S) Z();
  }
  async function ne(S, Z = null) {
    try {
      return t(M)?.retries.size || _(M, null), await S();
    } catch (Te) {
      return Qe(Te, Z), null;
    }
  }
  function He(S, { undo: Z = null } = {}) {
    _(R, { text: S, undo: Z }, !0);
  }
  const tt = () => t(te)?.refresh();
  async function nt(S) {
    const Z = await S;
    return t(M)?.retries.has(tt) && _(M, null), Z;
  }
  function vt({ error: S, ...Z }) {
    return S && Qe(S, tt), Z;
  }
  const Ze = od(
    () => {
      _(m, !0), ne(async () => {
        const S = t(c), Z = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: Te, value: $e } = await Ve(() => It.counts(S, Z));
        Te || (_(h, $e, !0), _(v, S, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function ht() {
    _(g, "loading");
    const S = await ne(() => It.files());
    _(g, S, !0), _(x, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function rt(S = !1) {
    if (t(a) !== "triage" || !t(Ae)) {
      _(l, [], !0);
      return;
    }
    _(k, !0);
    const Z = t(oe).name === "source_folder" && t(o) ? { root: t(o) } : {};
    S && (Z.live = "1");
    const Te = await ne(() => It.screen(t(oe).name, Z));
    _(l, Te?.rows ?? [], !0), _(k, !1);
  }
  let ct = !1;
  At(() => {
    t(s), t(a), rn(() => {
      _(i, null), _(c, null), _(o, null), P(), t(a) === "triage" && (rt(), Ze.now(), ct || (ct = !0, ht()));
    });
  }), At(() => {
    t(o), rn(() => {
      t(a) === "triage" && (P(), rt());
    });
  });
  async function Je() {
    await ne(
      async () => {
        _(B, await It.facets(), !0);
      },
      Je
    );
  }
  En(Je), At(() => {
    if (!t(B)) return;
    const S = t(B).stacking?.levels ?? [];
    rn(() => {
      const Z = kv(t(N), S);
      Z !== t(N) && _(N, cl(Z), !0);
    });
  });
  function C(S, Z) {
    _(F, { ...t(F), [S]: Z }, !0);
  }
  function z(S) {
    if (t(oe).sheet !== !1) {
      if (t(oe).drill && !t(o)) {
        _(i, S.key, !0), _(
          c,
          {
            ...t(oe).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, S.key, !0), Ze();
        return;
      }
      _(i, S.key, !0), _(
        c,
        {
          ...t(oe).toRule(S, t(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ze();
    }
  }
  function ie(S, Z, Te) {
    const $e = new Set(t(u)), _t = !$e.has(S.key), cn = Te && t(d) !== null ? t(l).findIndex((Pt) => Pt.key === t(d)) : -1, [mn, Dt] = cn < 0 ? [Z, Z] : cn < Z ? [cn, Z] : [Z, cn];
    for (let Pt = mn; Pt <= Dt; Pt++)
      _t ? $e.add(t(l)[Pt].key) : $e.delete(t(l)[Pt].key);
    _(u, $e, !0), _(d, S.key, !0);
  }
  function P() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function ee(S) {
    _(c, S, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), Ze();
  }
  function me(S = !1) {
    _(c, null), _(i, null), S && _(o, null), Ze.now();
  }
  async function he() {
    _(
      x,
      !0
      // the distinct-content number now says so on its face
    ), gu(O), await rt(), Ze.now();
  }
  async function Ne() {
    if (!t(c)) return;
    _(w, !0);
    const S = t(c).at === "end" ? void 0 : 0, Z = await ne(() => It.addRule(
      {
        column: t(c).column,
        op: t(c).op,
        value: t(c).value,
        decision: t(c).decision ?? "exclude",
        note: `screen ${t(oe).id} ${t(oe).title}`
      },
      S
    ));
    _(w, !1), Z && (_(c, null), _(i, null), await he());
  }
  async function J() {
    const S = t(Oe);
    if (!S.length) {
      P();
      return;
    }
    _(w, !0);
    for (const Z of S)
      if (!await ne(() => It.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${t(oe).id} ${t(oe).title}`
      }))) break;
    _(w, !1), P(), _(c, null), _(i, null), await he();
  }
  async function xe(S) {
    if (!S || wo(t(Ie), S)) return;
    _(w, !0);
    const Z = await ne(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${t(oe).id} ${t(oe).title}`
    }));
    _(w, !1), Z && await he();
  }
  const Ge = (S) => xe(ji(S.p ?? "")), Be = (S) => xe(S.key);
  async function Ce(S) {
    _(w, !0), await ne(() => It.deleteRule(S.id)), _(w, !1), await he();
  }
  async function De(S, Z) {
    _(w, !0), await ne(() => It.moveRule(S.id, Z)), _(w, !1), await he();
  }
  async function Ke() {
    await ne(async () => {
      _(B, await It.facets(), !0);
    });
  }
  async function et(S, Z) {
    const Te = await ne(() => It.override(S.s, Z));
    return Te ? (_(x, !0), Ze(), Te.decision) : S.o ?? null;
  }
  async function st(S) {
    if (t(a) !== "grid") return It.page(t(c), S);
    const Z = t(Fe), Te = S ? 1e3 : 200, $e = await nt(It.photos({ limit: Te, ...t(we), ...S || {} }));
    return t(be).length && Z === t(Fe) && _(be, cp(t(be), $e.photos.map(Ur)), !0), $e;
  }
  const lt = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Ee(S, Z, Te, $e = !1) {
    if (t(a) === "grid") {
      if (t(ue) && !t(ce)) {
        if ($e && t($) !== null) {
          const _t = t(de)?.itemsBetween(t($), Te) ?? [];
          _(be, Ts(t(be), _t.map(Ur), !ot(S)), !0);
        } else
          _(be, bl(t(be), Ur(S)), !0);
        _($, Te, !0);
        return;
      }
      Ue(S, Z, Te);
      return;
    }
    ne(() => It.revealOrigin(S.id));
  }
  function Ue(S, Z, Te) {
    _(
      W,
      {
        name: S.k ?? null,
        frames: lt(S),
        cover: S.id,
        origin: Z && tg(Z),
        prints: Z ? ng(Z) : /* @__PURE__ */ new Map(),
        at: Te,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ot = (S) => t(be).some((Z) => Z.key === as(S));
  function wt(S, Z) {
    Se = {
      from: t(be),
      adding: S === null || !ot(S)
    }, Z !== null && _($, Z, !0);
  }
  function bt(S) {
    _(be, Ts(Se.from, S.map(Ur), Se.adding), !0);
  }
  function Wt() {
    Se = null;
  }
  function Ut() {
    _(be, [], !0), _($, null);
  }
  function on() {
    const S = t(be);
    Ut(), !(S.length < 2) && He("Selection cleared", {
      undo: () => {
        _(ue, !0), _(be, S, !0);
      }
    });
  }
  function Lt(S, Z) {
    _(ue, !0), _(be, bl(t(be), Ur(S)), !0), _($, Z, !0);
  }
  async function Nt(S, Z = !1) {
    const Te = t(Fe), { from: $e, items: _t } = await t(de)?.dayAround(S) ?? { from: S, items: [] };
    !_t.length || Te !== t(Fe) || (_(ue, !0), _(be, Ts(t(be), _t.map(Ur), Z || !_t.every(ot)), !0), _($, $e, !0));
  }
  function Tt(S, Z, Te) {
    Te || t(ue) ? Nt(Z) : S && dn({ day: S }, Z);
  }
  const Rt = /* @__PURE__ */ I(() => t(W) !== null && Ls(t(W).at, -1, t(ke).count, t(ke).exhausted) !== null), re = /* @__PURE__ */ I(() => t(W) !== null && Ls(t(W).at, 1, t(ke).count, t(ke).exhausted) !== null), je = 120;
  let qe = !1, gt = 0;
  async function Bt(S, Z = !1) {
    const Te = performance.now();
    if (!t(W) || qe || Z && Te - gt < je) return;
    const $e = Ls(t(W).at, S, t(ke).count, t(ke).exhausted);
    if ($e !== null) {
      gt = Te, qe = !0;
      try {
        const _t = await t(te)?.walkTo($e);
        if (!_t || !t(W)) return;
        Ue(_t.item, _t.tile, $e), t(W).still = !0;
      } finally {
        qe = !1;
      }
    }
  }
  At(() => {
    const S = t(W)?.at;
    if (S === void 0) return;
    const Z = setTimeout(
      () => {
        for (const Te of [S + 1, S - 1]) {
          const $e = Te >= 0 && Te < t(ke).count ? t(te)?.tileAt(Te)?.item : null;
          $e && (new Image().src = `/d/${$e.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Z);
  });
  async function ln() {
    const S = t(W)?.at ?? null;
    _(W, null), await Ar(), S !== null && t(te)?.focusTile(S);
  }
  function Mn(S) {
    ne(() => It.revealPhoto(S.id));
  }
  let Cn = /* @__PURE__ */ U(!1);
  async function E(S) {
    if (t(Cn)) return !1;
    _(Cn, !0);
    try {
      return await ne(async () => (await It.fixStack(S), !0)) ? (t(
        ce
        // hidden, so it waits until it is shown
      ) && t(de)?.refresh(), await t(te)?.refresh(), !0) : !1;
    } finally {
      _(Cn, !1);
    }
  }
  async function H(S, Z) {
    const { frames: Te, cover: $e, taken: _t } = t(W), cn = S === "cover" ? oh(Te, Z) : S === "remove" ? lh(Z) : ih(Te, _t);
    if (!await E(cn) || (He(S === "reset" && Te.length === 1 ? "Put back in its stack" : K[S]), !t(W))) return;
    const mn = S === "remove" ? Te.filter((Ln) => Ln.id !== Z.id) : Te, Dt = S === "cover" ? Z : mn.find((Ln) => Ln.id === $e) ?? mn[0], Pt = await t(te)?.indexOf(Dt.id) ?? -1;
    if (!t(W)) return;
    if (Pt < 0) {
      _(W, null);
      return;
    }
    const { item: _n, tile: yr } = t(te).tileAt(Pt);
    Ue(_n, yr, Pt), t(W).still = !0, t(W).taken = S === "remove" ? [..._t, Z.s] : S === "reset" ? [] : _t;
  }
  const K = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function G() {
    const [S] = t(be)[0].ids, { photos: Z } = t(Re);
    if (!await E(sh(t(be)))) return;
    Ut(), He(`Stacked ${dt(Z)} photos`);
    const Te = await t(de)?.indexOf(S) ?? -1;
    Te >= 0 && t(de).flash(Te);
  }
  function fe(S, Z, Te, $e, _t) {
    _(Me, { item: S, tile: Z, at: Te, x: $e, y: _t }, !0);
  }
  function _e() {
    const S = t(Me)?.at ?? null;
    _(Me, null), S !== null && t(te)?.focusTile(S);
  }
  function We({ item: S, tile: Z, at: Te }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ue(S, Z, Te)
      },
      ...t(ce) ? [] : [
        {
          label: "Same day",
          run: () => dn({ photo: S.id }, Te)
        }
      ],
      { label: "Show in folder", run: () => Mn(S) },
      ...t(ce) ? [] : [
        {
          label: ot(S) ? "Deselect" : "Select",
          run: () => Lt(S, Te)
        }
      ],
      ...!t(ce) && t(j) && t(Q) !== "off" ? [{ label: "Select whole day", run: () => Nt(Te, !0) }] : []
    ];
  }
  const xt = (S) => It.day({ photo: S, ...t(le) }).catch(() => null), qt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Ht(S, Z) {
    const Te = await ne(() => It.day({ ...S, ...t(le) }), Z);
    return Te && !Te.day && He("That photo has no date, so it is not in any day"), Te?.day ? Te : null;
  }
  let Gt = null;
  async function dn(S, Z) {
    const Te = await Ht(S, () => dn(S, Z));
    if (!Te || t(ce)) return;
    const $e = S.photo ?? null;
    _(W, null), Gt = Z, history.pushState({ photo: $e, entered: !0 }, "", qt(Te.day)), _(ce, { ...Te, photo: $e }, !0);
  }
  async function wr(S) {
    const Z = await Ht({ day: S }, () => wr(S));
    !Z || !t(ce) || (history.replaceState({ ...history.state, photo: null }, "", qt(Z.day)), _(ce, { ...Z, photo: null }, !0));
  }
  function da() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", qt(null)), mt();
  }
  async function mt() {
    _(W, null), _(Me, null), t(ce) && (_(ce, null), await Ar(), Gt !== null && t(de)?.flash(Gt), Gt = null);
  }
  async function Xt() {
    const S = new URLSearchParams(location.search).get("day"), Z = S ? await Ht({ day: S }, Xt) : null;
    if (!Z) {
      mt();
      return;
    }
    _(W, null), _(Me, null), _(ce, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  En(Xt), At(() => {
    const S = t(ce)?.photo, Z = t(ge);
    !S || !Z || rn(async () => {
      const Te = await Z.indexOf(S);
      Te < 0 || t(ce)?.photo !== S || (await Z.walkTo(Te), Z.flash(Te));
    });
  });
  const Oa = (S) => nt(It.photos({ limit: 500, ...t(ve), ...S || {} }));
  async function Na() {
    const { photos: S } = t(Re);
    try {
      await navigator.clipboard.writeText(vp(
        {
          stacking: t(N),
          sort: t(q),
          filters: t(F)
        },
        t(be)
      )), He(`Copied the ${S === 1 ? "id" : "ids"} of ${dt(S)} ${S === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        M,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ui(S) {
    S.key !== "Escape" || t(a) !== "grid" || t(W) || t(Me) || document.querySelector(".popover") || (t(ce) ? da() : t(be).length ? on() : _(ue, !1));
  }
  At(() => {
    document.title = t(ce) ? `${Er(t(ce).day)} · Photos` : t(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var ko = s1();
  yt("popstate", an, Xt), yt("keydown", an, Ui, !0);
  var So = Xe(ko);
  {
    var Gi = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => t(j) ? t(Q) : null), Te = /* @__PURE__ */ I(() => t(N).on && t(be).length > 1 ? G : null);
        Qv(S, {
          get facets() {
            return t(B);
          },
          get filters() {
            return t(F);
          },
          get sort() {
            return t(q);
          },
          get dates() {
            return t(Z);
          },
          get stacking() {
            return t(N);
          },
          get total() {
            return t(ke).total;
          },
          get tiles() {
            return t(ke).tiles;
          },
          get stacked() {
            return t(ke).stacked;
          },
          get loading() {
            return t(ke).loading;
          },
          get day() {
            return t(ce);
          },
          onday: wr,
          onleaveday: da,
          get selecting() {
            return t(ue);
          },
          get selectedTally() {
            return t(Re);
          },
          onfilter: C,
          onsort: ($e) => _(q, $e, !0),
          ondates: ($e) => _(Q, fd($e), !0),
          onstack: ($e) => _(N, cl($e), !0),
          onclear: () => _(F, {}, !0),
          onselecting: ($e) => {
            _(ue, $e, !0), $e || on();
          },
          oncopy: Na,
          get onstackthese() {
            return t(Te);
          },
          get fixing() {
            return t(Cn);
          },
          ondeselect: on,
          ontriage: () => _(a, "triage")
        });
      }
    };
    X(So, (S) => {
      t(a) === "grid" && S(Gi);
    });
  }
  var Eo = p(So, 2);
  {
    var Xi = (S) => {
      Fg(S, {});
    };
    X(Eo, (S) => {
      r && S(Xi);
    });
  }
  var fs = p(Eo, 2);
  let Mo;
  var To = f(fs);
  {
    var Vi = (S) => {
      var Z = Xg(), Te = f(Z), $e = p(Te, 4);
      it($e, 21, () => ol, Gn, (nn, bn, Qn) => {
        var Ot = Bg();
        let wn;
        var Hn = f(Ot), ur = f(Hn), Qt = p(Hn, 1, !0);
        D(() => {
          wn = ze(Ot, 1, "nav svelte-1n46o8q", null, wn, { on: Qn === t(s) }), pe(Ot, "aria-current", Qn === t(s) ? "page" : void 0), L(ur, t(bn).id), L(Qt, t(bn).title);
        }), V("click", Ot, () => _(s, Qn, !0)), y(nn, Ot);
      });
      var _t = p($e, 2);
      {
        var cn = (nn) => {
          var bn = qg(), Qn = f(bn);
          D(() => L(Qn, t(oe).picker)), y(nn, bn);
        };
        X(_t, (nn) => {
          t(oe).picker && nn(cn);
        });
      }
      var mn = p(_t, 2);
      {
        var Dt = (nn) => {
          var bn = Gg(), Qn = Xe(bn);
          {
            var Ot = (Qt) => {
              var fn = Wg(), vn = f(fn);
              {
                var Yn = (er) => {
                  var tr = Hg(), hn = Xe(tr), nr = /* @__PURE__ */ I(() => me.bind(null, !0)), fa = p(hn, 2), va = f(fa);
                  D(() => L(va, `in ${t(o) ?? ""}`)), V("click", hn, function(...ha) {
                    t(nr)?.apply(this, ha);
                  }), y(er, tr);
                }, $n = (er) => {
                  var tr = Kg(), hn = Xe(tr), nr = f(hn), fa = p(hn, 2);
                  {
                    var va = (ha) => {
                      var lc = Yg();
                      y(ha, lc);
                    };
                    X(fa, (ha) => {
                      t(l)[0]?.scope === "whole inventory" && ha(va);
                    });
                  }
                  D(() => L(nr, t(oe).relive)), V("click", hn, () => rt(!0)), y(er, tr);
                };
                X(vn, (er) => {
                  t(oe).drill && t(o) ? er(Yn) : er($n, -1);
                });
              }
              y(Qt, fn);
            };
            X(Qn, (Qt) => {
              (t(oe).drill && t(o) || t(oe).relive) && Qt(Ot);
            });
          }
          var wn = p(Qn, 2);
          {
            var Hn = (Qt) => {
              var fn = Ug();
              y(Qt, fn);
            };
            X(wn, (Qt) => {
              t(k) && Qt(Hn);
            });
          }
          var ur = p(wn, 2);
          {
            let Qt = /* @__PURE__ */ I(() => t(h)?.rules ?? []);
            hg(ur, {
              get rows() {
                return t(l);
              },
              get screen() {
                return t(oe);
              },
              get root() {
                return t(o);
              },
              get checked() {
                return t(u);
              },
              get rules() {
                return t(Qt);
              },
              get picked() {
                return t(i);
              },
              onpick: z,
              oncheck: ie
            });
          }
          y(nn, bn);
        };
        X(mn, (nn) => {
          t(Ae) && nn(Dt);
        });
      }
      var Pt = p(mn, 2);
      {
        var _n = (nn) => {
          Pg(nn, {
            get root() {
              return la;
            },
            get version() {
              return t(O);
            },
            get excludedDirs() {
              return t(Ie);
            },
            get picked() {
              return t(i);
            },
            get busy() {
              return t(w);
            },
            onload: (bn) => ne(() => It.tree(bn)),
            onpick: z,
            onexclude: Be
          });
        };
        X(Pt, (nn) => {
          t(oe).tree && nn(_n);
        });
      }
      var yr = p(Pt, 2);
      {
        let nn = /* @__PURE__ */ I(() => t(h)?.rules ?? []), bn = /* @__PURE__ */ I(() => t(h)?.unmatched ?? null);
        ip(yr, {
          get rules() {
            return t(nn);
          },
          get unmatched() {
            return t(bn);
          },
          get busy() {
            return t(w);
          },
          ondelete: Ce,
          onmove: De
        });
      }
      var Ln = p(yr, 2);
      $h(Ln, { oncomplete: Ke }), V("click", Te, () => _(a, "grid")), y(S, Z);
    };
    X(To, (S) => {
      t(a) === "triage" && S(Vi);
    });
  }
  var Ji = p(To, 2), Ao = f(Ji);
  {
    var Zi = (S) => {
      var Z = e1(), Te = Xe(Z), $e = f(Te), _t = p(Te, 2), cn = f(_t), mn = p(_t, 2);
      cv(mn, {
        get counts() {
          return t(h);
        },
        get files() {
          return t(g);
        },
        get filesAt() {
          return t(b);
        },
        get stale() {
          return t(x);
        },
        get busy() {
          return t(m);
        },
        onfiles: ht
      });
      var Dt = p(mn, 2);
      {
        var Pt = (Ot) => {
          Hh(Ot, {});
        };
        X(Dt, (Ot) => {
          t(oe).name === "dimensions" && Ot(Pt);
        });
      }
      var _n = p(Dt, 2);
      {
        var yr = (Ot) => {
          var wn = Vg(), Hn = f(wn), ur = f(Hn), Qt = p(Hn, 2), fn = f(Qt);
          {
            var vn = (hn) => {
              var nr = $t("Already excluded.");
              y(hn, nr);
            }, Yn = (hn) => {
              var nr = $t();
              D(
                (fa, va) => L(nr, `Saves ${fa ?? ""} exclude ${t(Oe).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${va ?? ""}`),
                [
                  () => dt(t(Oe).length),
                  () => t(Oe).length < t(u).size ? ` ${dt(t(u).size - t(Oe).length)} already excluded.` : ""
                ]
              ), y(hn, nr);
            };
            X(fn, (hn) => {
              t(Oe).length ? hn(Yn, -1) : hn(vn);
            });
          }
          var $n = p(Qt, 2), er = f($n), tr = p($n, 2);
          D(
            (hn, nr) => {
              L(ur, `${hn ?? ""} ticked`), $n.disabled = t(w) || !t(Oe).length, L(er, nr), tr.disabled = t(w);
            },
            [
              () => dt(t(u).size),
              () => t(w) ? "Saving…" : `Exclude ${dt(t(Oe).length)}`
            ]
          ), V("click", $n, J), V("click", tr, P), y(Ot, wn);
        };
        X(_n, (Ot) => {
          t(u).size && Ot(yr);
        });
      }
      var Ln = p(_n, 2);
      {
        let Ot = /* @__PURE__ */ I(() => t(v) === t(c) ? t(h) : null);
        rp(Ln, {
          get candidate() {
            return t(c);
          },
          get screen() {
            return t(oe);
          },
          get saving() {
            return t(w);
          },
          get counts() {
            return t(Ot);
          },
          get busy() {
            return t(m);
          },
          onedit: ee,
          onconfirm: Ne,
          onclear: me
        });
      }
      var nn = p(Ln, 2);
      {
        var bn = (Ot) => {
          var wn = Jg(), Hn = f(wn), ur = f(Hn);
          {
            var Qt = (vn) => {
              var Yn = $t("No kept files match.");
              y(vn, Yn);
            }, fn = (vn) => {
              var Yn = $t();
              D(($n) => L(Yn, `${$n ?? ""} files${t(T).loading ? " · loading…" : ""}`), [() => dt(t(T).total ?? t(T).count)]), y(vn, Yn);
            };
            X(ur, (vn) => {
              t(T).exhausted && !t(T).count ? vn(Qt) : vn(fn, -1);
            });
          }
          y(Ot, wn);
        }, Qn = (Ot) => {
          var wn = $g(), Hn = f(wn);
          {
            var ur = (fn) => {
              var vn = Zg();
              y(fn, vn);
            }, Qt = (fn) => {
              var vn = Qg(), Yn = Xe(vn), $n = f(Yn), er = p(Yn, 2), tr = f(er);
              D(() => {
                L($n, `${t(oe).prompt ?? ""} on the left`), L(tr, `Its files appear here${t(oe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(fn, vn);
            };
            X(Hn, (fn) => {
              t(oe).sheet === !1 ? fn(ur) : fn(Qt, -1);
            });
          }
          y(Ot, wn);
        };
        X(nn, (Ot) => {
          t(Le) ? Ot(bn) : Ot(Qn, -1);
        });
      }
      D(() => {
        L($e, t(oe).title), L(cn, t(oe).blurb);
      }), y(S, Z);
    };
    X(Ao, (S) => {
      t(a) === "triage" && S(Zi);
    });
  }
  var Ro = p(Ao, 2);
  {
    var Qi = (S) => {
      var Z = zn(), Te = Xe(Z);
      Ys(Te, () => t(a), ($e) => {
        {
          let _t = /* @__PURE__ */ I(() => t(a) === "grid" ? null : t(h)?.page_paths ?? null), cn = /* @__PURE__ */ I(() => t(a) === "triage"), mn = /* @__PURE__ */ I(() => t(a) === "grid" && t(ue)), Dt = /* @__PURE__ */ I(() => t(a) === "grid" ? t(Y) : "plain"), Pt = /* @__PURE__ */ I(() => !t(ce)), _n = /* @__PURE__ */ I(() => t(a) === "grid" && t(j) ? t(q) : null), yr = /* @__PURE__ */ I(() => t(a) === "grid" ? fe : null);
          sn(
            Rl($e, {
              get key() {
                return t(Fe);
              },
              fetchPage: st,
              get total() {
                return t(_t);
              },
              get triage() {
                return t(cn);
              },
              get excludedDirs() {
                return t(Ie);
              },
              get selecting() {
                return t(mn);
              },
              get selectedKeys() {
                return t(ye);
              },
              get look() {
                return t(Dt);
              },
              get active() {
                return t(Pt);
              },
              get dated() {
                return t(_n);
              },
              get dates() {
                return t(Q);
              },
              onDay: Tt,
              get onMenu() {
                return t(yr);
              },
              onActivate: Ee,
              onOverride: et,
              onExcludeFolder: Ge,
              onSweepStart: wt,
              onSweepMove: bt,
              onSweepEnd: Wt,
              onState: (Ln) => _(T, { ...t(T), ...vt(Ln) }, !0)
            }),
            (Ln) => _(de, Ln, !0),
            () => t(de)
          );
        }
      }), y(S, Z);
    };
    X(Ro, (S) => {
      (t(Le) || t(a) === "grid") && S(Qi);
    });
  }
  var Po = p(Ro, 2);
  {
    var $i = (S) => {
      var Z = a1(), Te = f(Z);
      {
        var $e = (Dt) => {
          var Pt = t1(), _n = p(Xe(Pt), 2);
          V("click", _n, da), y(Dt, Pt);
        }, _t = (Dt) => {
          var Pt = n1(), _n = p(Xe(Pt), 2);
          V("click", _n, () => _(F, {}, !0)), y(Dt, Pt);
        }, cn = /* @__PURE__ */ I(() => Object.values(t(F)).some((Dt) => Dt.length)), mn = (Dt) => {
          var Pt = r1(), _n = p(Xe(Pt), 2);
          V("click", _n, () => location.assign("/add")), y(Dt, Pt);
        };
        X(Te, (Dt) => {
          t(ce) ? Dt($e) : t(cn) ? Dt(_t, 1) : Dt(mn, -1);
        });
      }
      y(S, Z);
    };
    X(Po, (S) => {
      t(a) === "grid" && t(ke).total === 0 && !t(ke).loading && S($i);
    });
  }
  var ec = p(Po, 2);
  {
    var tc = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => JSON.stringify(t(ve)));
        sn(
          Rl(S, {
            get key() {
              return t(Z);
            },
            fetchPage: Oa,
            get look() {
              return t(Y);
            },
            onMenu: fe,
            onActivate: Ee,
            onState: (Te) => _(ae, { ...t(ae), ...vt(Te) }, !0)
          }),
          (Te) => _(ge, Te, !0),
          () => t(ge)
        );
      }
    };
    X(ec, (S) => {
      t(ce) && S(tc);
    });
  }
  var Co = p(fs, 2);
  {
    var nc = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => t(ce) ? null : (Te) => dn({ photo: Te }, t(W).at));
        jh(S, {
          get frames() {
            return t(W).frames;
          },
          get cover() {
            return t(W).cover;
          },
          get origin() {
            return t(W).origin;
          },
          get prints() {
            return t(W).prints;
          },
          get name() {
            return t(W).name;
          },
          get still() {
            return t(W).still;
          },
          get fixing() {
            return t(Cn);
          },
          onfix: H,
          caption: xt,
          get onsameday() {
            return t(Z);
          },
          get back() {
            return t(Rt);
          },
          get forward() {
            return t(re);
          },
          onstep: Bt,
          onreveal: Mn,
          onclose: ln
        });
      }
    };
    X(Co, (S) => {
      t(W) && S(nc);
    });
  }
  var Lo = p(Co, 2);
  {
    var rc = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => We(t(Me)));
        Mi(S, {
          get x() {
            return t(Me).x;
          },
          get y() {
            return t(Me).y;
          },
          get items() {
            return t(Z);
          },
          onclose: _e
        });
      }
    };
    X(Lo, (S) => {
      t(Me) && S(rc);
    });
  }
  var Oo = p(Lo, 2);
  let No;
  var Io = f(Oo);
  {
    var ac = (S) => {
      {
        let Z = /* @__PURE__ */ I(() => t(M)?.text), Te = /* @__PURE__ */ I(() => t(M)?.retries.size ? { label: "Try again", run: at } : null);
        Pl(S, {
          error: !0,
          get text() {
            return t(Z);
          },
          get action() {
            return t(Te);
          },
          onclose: () => _(M, null)
        });
      }
    };
    X(Io, (S) => {
      t(M) && S(ac);
    });
  }
  var sc = p(Io, 2);
  {
    var oc = (S) => {
      var Z = zn(), Te = Xe(Z);
      Ys(Te, () => t(R), ($e) => {
        {
          let _t = /* @__PURE__ */ I(() => t(R)?.text), cn = /* @__PURE__ */ I(() => t(R)?.undo ? { label: "Undo", run: t(R).undo } : null);
          Pl($e, {
            get text() {
              return t(_t);
            },
            get action() {
              return t(cn);
            },
            onclose: () => _(R, null)
          });
        }
      }), y(S, Z);
    };
    X(sc, (S) => {
      t(R) && S(oc);
    });
  }
  D(() => {
    Mo = ze(fs, 1, "shell", null, Mo, { bare: t(a) === "grid" }), No = ze(Oo, 1, "status", null, No, {
      beside: t(a) === "triage",
      above: t(a) === "grid" && (t(W) || t(ue) && !t(ce))
    });
  }), y(e, ko), St();
}
Ct(["click"]);
sf();
_o();
Iu(location.pathname === "/add" ? av : o1, { target: document.getElementById("app") });
