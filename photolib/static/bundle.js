var to = Array.isArray, oc = Array.prototype.indexOf, Ya = Array.prototype.includes, as = Array.from, lc = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, ic = Object.getOwnPropertyDescriptors, cc = Object.prototype, uc = Array.prototype, Rl = Object.getPrototypeOf, Io = Object.isExtensible;
function dc(e) {
  return typeof e == "function";
}
const hn = () => {
};
function fc(e) {
  for (var n = 0; n < e.length; n++)
    e[n]();
}
function Pl() {
  var e, n, r = new Promise((a, s) => {
    e = a, n = s;
  });
  return { promise: r, resolve: e, reject: n };
}
function vc(e, n, r = !1) {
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
const nn = 2, ta = 4, ss = 8, Cl = 1 << 24, jn = 16, Fn = 32, gr = 64, Ls = 128, zn = 512, Xt = 1024, Vt = 2048, Zn = 4096, pn = 8192, An = 16384, Kr = 32768, Ns = 1 << 25, Er = 65536, Ua = 1 << 17, hc = 1 << 18, ia = 1 << 19, pc = 1 << 20, ar = 1 << 25, qr = 65536, Wa = 1 << 21, $r = 1 << 22, kr = 1 << 23, jr = Symbol("$state"), gc = Symbol("legacy props"), mc = Symbol(""), Ll = Symbol("attributes"), Os = Symbol("class"), Is = Symbol("style"), Ds = Symbol("text"), Fa = Symbol("form reset"), Ma = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), bc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function _c(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function wc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function yc(e, n, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function xc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function kc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Sc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ec() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Mc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Tc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ac() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Rc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Pc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Cc = 1, Lc = 2, Nl = 4, Nc = 8, Oc = 16, Ic = 1, Dc = 4, jc = 8, zc = 16, Fc = 1, Bc = 2, qc = 4, Ol = 1, Hc = 2, Gt = Symbol("uninitialized"), Kc = "http://www.w3.org/1999/xhtml";
function Yc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Uc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Wc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Il(e) {
  return e === this.v;
}
function Gc(e, n) {
  return e != e ? n == n : e !== n || e !== null && typeof e == "object" || typeof e == "function";
}
function Dl(e) {
  return !Gc(e, this.v);
}
let cn = null;
function na(e) {
  cn = e;
}
function _t(e, n = !1, r) {
  cn = {
    p: cn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      lt
    ),
    l: null
  };
}
function wt(e) {
  var n = (
    /** @type {ComponentContext} */
    cn
  ), r = n.e;
  if (r !== null) {
    n.e = null;
    for (var a of r)
      ti(a);
  }
  return e !== void 0 && (n.x = e), n.i = !0, cn = n.p, e ?? /** @type {T} */
  {};
}
function jl() {
  return !0;
}
let Or = [];
function zl() {
  var e = Or;
  Or = [], fc(e);
}
function Gn(e) {
  if (Or.length === 0 && !xa) {
    var n = Or;
    queueMicrotask(() => {
      n === Or && zl();
    });
  }
  Or.push(e);
}
function Xc() {
  for (; Or.length > 0; )
    zl();
}
function Fl(e) {
  var n = lt;
  if (n === null)
    return ct.f |= kr, e;
  if ((n.f & Kr) === 0 && (n.f & ta) === 0)
    throw e;
  xr(e, n);
}
function xr(e, n) {
  if (!(n !== null && (n.f & An) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Ls) !== 0) {
        if ((n.f & Kr) === 0)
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
const Vc = -7169;
function zt(e, n) {
  e.f = e.f & Vc | n;
}
function no(e) {
  (e.f & zn) !== 0 || e.deps === null ? zt(e, Xt) : zt(e, Zn);
}
function Bl(e) {
  if (e !== null)
    for (const n of e)
      (n.f & nn) === 0 || (n.f & qr) === 0 || (n.f ^= qr, Bl(
        /** @type {Derived} */
        n.deps
      ));
}
function ql(e, n, r) {
  (e.f & Vt) !== 0 ? n.add(e) : (e.f & Zn) !== 0 && r.add(e), Bl(e.deps), zt(e, Xt);
}
let Na = !1;
function Jc(e) {
  var n = Na;
  try {
    return Na = !1, [e(), Na];
  } finally {
    Na = n;
  }
}
function Hl(e, n) {
  {
    const r = document.body;
    e.autofocus = !0, Gn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Do = !1;
function Zc() {
  Do || (Do = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            n[Fa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Qc(e, n, r, a = !0) {
  a && r();
  for (var s of n)
    e.addEventListener(s, r);
  Aa(() => {
    for (var o of n)
      e.removeEventListener(o, r);
  });
}
function ir(e) {
  var n = ct, r = lt;
  Bn(null), or(null);
  try {
    return e();
  } finally {
    Bn(n), or(r);
  }
}
function $c(e, n, r, a = r) {
  e.addEventListener(n, () => ir(r));
  const s = (
    /** @type {any} */
    e[Fa]
  );
  s ? e[Fa] = () => {
    s(), a(!0);
  } : e[Fa] = () => a(!0), Zc();
}
function eu(e) {
  let n = 0, r = Hr(0), a;
  return () => {
    lo() && (t(r), os(() => (n === 0 && (a = Zt(() => e(() => ka(r)))), n += 1, () => {
      Gn(() => {
        n -= 1, n === 0 && (a?.(), a = void 0, ka(r));
      });
    })));
  };
}
var tu = Er | ia;
function nu(e, n, r, a) {
  new ru(e, n, r, a);
}
class ru {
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
  #b = eu(() => (this.#d = Hr(this.#p), () => {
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
        lt
      );
      l.b = this, l.f |= Ls, a(o);
    }, this.parent = /** @type {Effect} */
    lt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ra(() => {
      this.#v();
    }, tu);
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
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(n);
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
  #_(n) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Wc();
        return;
      }
      r = !0, a && Pc(), this.#i !== null && Fr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(n, s), a = !1;
      } catch (l) {
        xr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#n = Dn(() => n(this.#e)), Gn(() => {
      var r = this.#s = document.createDocumentFragment(), a = pr();
      r.append(a), this.#o = this.#h(() => Dn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Fr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        st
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
          st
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
    ql(n, this.#f, this.#g);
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
    var r = lt, a = ct, s = cn;
    or(this.#a), Bn(this.#a), na(this.#a.ctx);
    try {
      return Mr.ensure(), n();
    } catch (o) {
      return Fl(o), null;
    } finally {
      or(r), Bn(a), na(s);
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
    return this.#b(), t(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    st?.is_fork ? (this.#o && st.skip_effect(this.#o), this.#n && st.skip_effect(this.#n), this.#i && st.skip_effect(this.#i), st.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (kn(this.#o), this.#o = null), this.#n && (kn(this.#n), this.#n = null), this.#i && (kn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Dn(() => {
            var i = (
              /** @type {Effect} */
              lt
            );
            i.b = this, i.f |= Ls, r(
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
    Gn(() => {
      var s;
      try {
        s = this.transform_error(n);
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
function au(e, n, r, a) {
  const s = Sa;
  var o = e.filter((g) => !g.settled), l = n.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    lt
  ), c = su(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & An) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (_) {
        xr(_, i);
      }
      Ga();
    }
  }
  var h = Kl();
  if (r.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ ou(g))).then(d).catch((g) => xr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Ga();
  }) : v();
}
function su() {
  var e = (
    /** @type {Effect} */
    lt
  ), n = ct, r = cn, a = (
    /** @type {Batch} */
    st
  );
  return function(o = !0) {
    or(e), Bn(n), na(r), o && (e.f & An) === 0 && (a?.activate(), a?.apply());
  };
}
function Ga(e = !0) {
  or(null), Bn(null), na(null), e && st?.deactivate();
}
function Kl() {
  var e = (
    /** @type {Effect} */
    lt
  ), n = e.b, r = (
    /** @type {Batch} */
    st
  ), a = !!n?.is_rendered();
  return n?.update_pending_count(1, r), r.increment(a, e), () => {
    n?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Sa(e) {
  var n = nn | Vt;
  return lt !== null && (lt.f |= ia), {
    ctx: cn,
    deps: null,
    effects: null,
    equals: Il,
    f: n,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Gt
    ),
    wv: 0,
    parent: lt,
    ac: null
  };
}
const ma = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ou(e, n, r) {
  let a = (
    /** @type {Effect | null} */
    lt
  );
  a === null && wc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Hr(
    /** @type {V} */
    Gt
  ), l = !ct, i = /* @__PURE__ */ new Set();
  return xu(() => {
    var c = (
      /** @type {Effect} */
      lt
    ), u = Pl();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ma && u.reject(g);
      }).finally(Ga);
    } catch (g) {
      u.reject(g), Ga();
    }
    var d = (
      /** @type {Batch} */
      st
    );
    if (l) {
      if ((c.f & Kr) !== 0)
        var h = Kl();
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
      h?.(), i.delete(u), _ !== ma && (d.activate(), _ ? (o.f |= kr, ra(o, _)) : ((o.f & kr) !== 0 && (o.f ^= kr), ra(o, g)), d.deactivate());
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
function j(e) {
  const n = /* @__PURE__ */ Sa(e);
  return oi(n), n;
}
// @__NO_SIDE_EFFECTS__
function ro(e) {
  const n = /* @__PURE__ */ Sa(e);
  return n.equals = Dl, n;
}
function lu(e) {
  var n = e.effects;
  if (n !== null) {
    e.effects = null;
    for (var r = 0; r < n.length; r += 1)
      kn(
        /** @type {Effect} */
        n[r]
      );
  }
}
function ao(e) {
  var n, r = lt, a = e.parent;
  if (!mr && a !== null && e.v !== Gt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (An | pn)) !== 0)
    return Yc(), e.v;
  or(a);
  try {
    e.f &= ~qr, lu(e), n = ui(e);
  } finally {
    or(r);
  }
  return n;
}
function Yl(e) {
  var n = ao(e);
  if (!e.equals(n) && (e.wv = ii(), (!st?.is_fork || e.deps === null) && (st !== null ? (st.capture(e, n, !0), js?.capture(e, n, !0)) : e.v = n, e.deps === null))) {
    zt(e, Xt);
    return;
  }
  mr || (Xn !== null ? (lo() || st?.is_fork) && Xn.set(e, n) : no(e));
}
function iu(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && ir(() => {
        n.ac.abort(Ma), n.ac = null;
      }), n.fn !== null && (n.teardown = hn), Ea(n, 0), io(n));
}
function Ul(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      n.teardown && n.fn !== null && aa(n);
}
let fs = null, Yr = null, st = null, js = null, Xn = null, zs = null, xa = !1, vs = !1, Vr = null, Ba = null;
var jo = 0;
let cu = 1;
class Mr {
  id = cu++;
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
    Yr === null ? fs = Yr = this : (Yr.#t = this, this.#r = Yr), Yr = this;
  }
  #b() {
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
        zt(s, Vt), r(s);
      for (s of a.m)
        zt(s, Zn), r(s);
    }
    this.#g.add(n);
  }
  #m() {
    this.#e = !0, jo++ > 1e3 && (this.#h(), du());
    for (const c of this.#c)
      this.#u.delete(c), zt(c, Vt), this.schedule(c);
    for (const c of this.#u)
      zt(c, Zn), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var r = Vr = [], a = [], s = Ba = [];
    for (const c of n)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Xl(c), this.#b() || this.discard(), u;
      }
    if (st = null, s.length > 0) {
      var o = Mr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Vr = null, Ba = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Gl(c, u);
      s.length > 0 && /** @type {unknown} */
      st.#m();
      return;
    }
    const l = this.#_();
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
      st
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
    n.f ^= Xt;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (Fn | gr)) !== 0, i = l && (o & Xt) !== 0, c = i || (o & pn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Xt : (o & ta) !== 0 ? r.push(s) : Pa(s) && ((o & jn) !== 0 && this.#u.add(s), aa(s));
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
      if (s !== null && !((a.f & nn) !== 0 && (a.f & (Vt | Zn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & nn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & ($r | jn) && !this.async_deriveds.has(l) && (this.#u.delete(l), zt(l, Vt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => n.discard()), n.#h(), st = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var r = 0; r < n.length; r += 1)
      ql(n[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, r, a = !1) {
    n.v !== Gt && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & kr) === 0 && (this.current.set(n, [r, a]), Xn?.set(n, r)), this.is_fork || (n.v = r);
  }
  activate() {
    st = this;
  }
  deactivate() {
    st = null, Xn = null;
  }
  flush() {
    try {
      vs = !0, st = this, this.#m();
    } finally {
      jo = 0, zs = null, Vr = null, Ba = null, vs = !1, st = null, Xn = null, zr.clear();
    }
  }
  discard() {
    for (const n of this.#a) n(this);
    this.#a.clear();
    for (const n of this.async_deriveds.values())
      n.reject(ma);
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
      for (const [v, [g, _]] of this.current) {
        if (h.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (n && g !== a)
            h.current.set(v, [g, _]);
          else
            continue;
        }
        r.push(v);
      }
      if (n)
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
            Wl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const _ = this.current.get(v);
            return _ ? _[0] !== g[0] || _[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (An | pn | Ua)) === 0 && so(v, u, i) && ((v.f & ($r | jn)) !== 0 ? (zt(v, Vt), h.schedule(v)) : h.#c.add(v));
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
    return (this.#i ??= Pl()).promise;
  }
  static ensure() {
    if (st === null) {
      const n = st = new Mr();
      !vs && !xa && Gn(() => {
        n.#e || n.flush();
      });
    }
    return st;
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
    if (zs = n, n.b?.is_pending && (n.f & (ta | ss | Cl)) !== 0 && (n.f & Kr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var r = n; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Vr !== null && r === lt && (ct === null || (ct.f & nn) === 0))
        return;
      if ((a & (gr | Fn)) !== 0) {
        if ((a & Xt) === 0)
          return;
        r.f ^= Xt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var n = this.#r, r = this.#t;
      n === null ? fs = r : n.#t = r, r === null ? Yr = n : r.#r = n, this.linked = !1;
    }
  }
}
function uu(e) {
  var n = xa;
  xa = !0;
  try {
    for (var r; ; ) {
      if (Xc(), st === null)
        return (
          /** @type {T} */
          r
        );
      st.flush();
    }
  } finally {
    xa = n;
  }
}
function du() {
  try {
    Ec();
  } catch (e) {
    xr(e, zs);
  }
}
let dr = null;
function zo(e) {
  var n = e.length;
  if (n !== 0) {
    for (var r = 0; r < n; ) {
      var a = e[r++];
      if ((a.f & (An | pn)) === 0 && Pa(a) && (dr = /* @__PURE__ */ new Set(), aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ri(a), dr?.size > 0)) {
        zr.clear();
        for (const s of dr) {
          if ((s.f & (An | pn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (An | pn)) === 0 && aa(c);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function Wl(e, n, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & nn) !== 0 ? Wl(
        /** @type {Derived} */
        s,
        n,
        r,
        a
      ) : (o & ($r | jn)) !== 0 && (o & Vt) === 0 && so(s, n, a) && (zt(s, Vt), oo(
        /** @type {Effect} */
        s
      ));
    }
}
function so(e, n, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ya.call(n, s))
        return !0;
      if ((s.f & nn) !== 0 && so(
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
function oo(e) {
  st.schedule(e);
}
function Gl(e, n) {
  if (!((e.f & Fn) !== 0 && (e.f & Xt) !== 0)) {
    (e.f & Vt) !== 0 ? n.d.push(e) : (e.f & Zn) !== 0 && n.m.push(e), zt(e, Xt);
    for (var r = e.first; r !== null; )
      Gl(r, n), r = r.next;
  }
}
function Xl(e) {
  zt(e, Xt);
  for (var n = e.first; n !== null; )
    Xl(n), n = n.next;
}
let Xa = /* @__PURE__ */ new Set();
const zr = /* @__PURE__ */ new Map();
let Vl = !1;
function Hr(e, n) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Il,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, n) {
  const r = Hr(e);
  return oi(r), r;
}
// @__NO_SIDE_EFFECTS__
function fu(e, n = !1, r = !0) {
  const a = Hr(e);
  return n || (a.equals = Dl), a;
}
function b(e, n, r = !1) {
  ct !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Vn || (ct.f & Ua) !== 0) && jl() && (ct.f & (nn | jn | $r | Ua)) !== 0 && (sr === null || !sr.has(e)) && Rc();
  let a = r ? xt(n) : n;
  return ra(e, a, Ba);
}
function ra(e, n, r = null) {
  if (!e.equals(n)) {
    zr.set(e, mr ? n : e.v);
    var a = Mr.ensure();
    if (a.capture(e, n), (e.f & nn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Vt) !== 0 && ao(s), Xn === null && no(s);
    }
    e.wv = ii(), Jl(e, Vt, r), lt !== null && (lt.f & Xt) !== 0 && (lt.f & (Fn | gr)) === 0 && (On === null ? Eu([e]) : On.push(e)), !a.is_fork && Xa.size > 0 && !Vl && vu();
  }
  return n;
}
function vu() {
  Vl = !1;
  for (const e of Xa) {
    (e.f & Xt) !== 0 && zt(e, Zn);
    let n;
    try {
      n = Pa(e);
    } catch {
      n = !0;
    }
    n && aa(e);
  }
  Xa.clear();
}
function hu(e, n = 1) {
  var r = t(e), a = n === 1 ? r++ : r--;
  return b(e, r), a;
}
function ka(e) {
  b(e, e.v + 1);
}
function Jl(e, n, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Vt) === 0;
      if (c && zt(l, n), (i & Ua) !== 0)
        Xa.add(
          /** @type {Effect} */
          l
        );
      else if ((i & nn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Xn?.delete(u), (i & qr) === 0 && (i & zn && (lt === null || (lt.f & Wa) === 0) && (l.f |= qr), Jl(u, Zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & jn) !== 0 && dr !== null && dr.add(d), r !== null ? r.push(d) : oo(d);
      }
    }
}
function xt(e) {
  if (typeof e != "object" || e === null || jr in e)
    return e;
  const n = Rl(e);
  if (n !== cc && n !== uc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = to(e), s = /* @__PURE__ */ X(0), o = Br, l = (i) => {
    if (Br === o)
      return i();
    var c = ct, u = Br;
    Bn(null), qo(o);
    var d = i();
    return Bn(c), qo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Tc();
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
            const d = l(() => /* @__PURE__ */ X(Gt));
            r.set(c, d), ka(s);
          }
        } else
          b(u, Gt), ka(s);
        return !0;
      },
      get(i, c, u) {
        if (c === jr)
          return e;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || Qr(i, c)?.writable) && (d = l(() => {
          var g = xt(h ? i[c] : Gt), _ = /* @__PURE__ */ X(g);
          return _;
        }), r.set(c, d)), d !== void 0) {
          var v = t(d);
          return v === Gt ? void 0 : v;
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
          if (h !== void 0 && v !== Gt)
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
        var u = r.get(c), d = u !== void 0 && u.v !== Gt || Reflect.has(i, c);
        if (u !== void 0 || lt !== null && (!d || Qr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? xt(i[c]) : Gt, g = /* @__PURE__ */ X(v);
            return g;
          }), r.set(c, u));
          var h = t(u);
          if (h === Gt)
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
            _ !== void 0 ? b(_, Gt) : g in i && (_ = l(() => /* @__PURE__ */ X(Gt)), r.set(g + "", _));
          }
        if (h === void 0)
          (!v || Qr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ X(void 0)), b(h, xt(u)), r.set(c, h));
        else {
          v = h.v !== Gt;
          var w = l(() => xt(u));
          b(h, w);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              r.get("length")
            ), x = Number(c);
            Number.isInteger(x) && x >= y.v && b(y, x + 1);
          }
          ka(s);
        }
        return !0;
      },
      ownKeys(i) {
        t(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = r.get(h);
          return v === void 0 || v.v !== Gt;
        });
        for (var [u, d] of r)
          d.v !== Gt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Ac();
      }
    }
  );
}
function Fo(e) {
  try {
    if (e !== null && typeof e == "object" && jr in e)
      return e[jr];
  } catch {
  }
  return e;
}
function pu(e, n) {
  return Object.is(Fo(e), Fo(n));
}
var an, Zl, Ql, $l;
function gu() {
  if (an === void 0) {
    an = window, Zl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, n = Node.prototype, r = Text.prototype;
    Ql = Qr(n, "firstChild").get, $l = Qr(n, "nextSibling").get, Io(e) && (e[Os] = void 0, e[Ll] = null, e[Is] = void 0, e.__e = void 0), Io(r) && (r[Ds] = void 0);
  }
}
function pr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ql.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ta(e) {
  return (
    /** @type {TemplateNode | null} */
    $l.call(e)
  );
}
function f(e, n) {
  return /* @__PURE__ */ fr(e);
}
function Ge(e, n = !1) {
  {
    var r = /* @__PURE__ */ fr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ta(r) : r;
  }
}
function p(e, n = 1, r = !1) {
  let a = e;
  for (; n--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ta(a);
  return a;
}
function mu(e) {
  e.textContent = "";
}
function ei() {
  return !1;
}
function bu(e, n, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function _u(e) {
  lt === null && (ct === null && Sc(), kc()), mr && xc();
}
function wu(e, n) {
  var r = n.last;
  r === null ? n.last = n.first = e : (r.next = e, e.prev = r, n.last = e);
}
function br(e, n) {
  var r = lt;
  r !== null && (r.f & pn) !== 0 && (e |= pn);
  var a = {
    ctx: cn,
    deps: null,
    nodes: null,
    f: e | Vt | zn,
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
  st?.register_created_effect(a);
  var s = a;
  if ((e & ta) !== 0)
    Vr !== null ? Vr.push(a) : Mr.ensure().schedule(a);
  else if (n !== null) {
    try {
      aa(a);
    } catch (l) {
      throw kn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ia) === 0 && (s = s.first, (e & jn) !== 0 && (e & Er) !== 0 && s !== null && (s.f |= Er));
  }
  if (s !== null && (s.parent = r, r !== null && wu(s, r), ct !== null && (ct.f & nn) !== 0 && (e & gr) === 0)) {
    var o = (
      /** @type {Derived} */
      ct
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function lo() {
  return ct !== null && !Vn;
}
function Aa(e) {
  const n = br(ss, null);
  return zt(n, Xt), n.teardown = e, n;
}
function kt(e) {
  _u();
  var n = (
    /** @type {Effect} */
    lt.f
  ), r = !ct && (n & Fn) !== 0 && cn !== null && !cn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      cn
    );
    (a.e ??= []).push(e);
  } else
    return ti(e);
}
function ti(e) {
  return br(ta | pc, e);
}
function yu(e) {
  Mr.ensure();
  const n = br(gr | ia, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Fr(n, () => {
      kn(n), a(void 0);
    }) : (kn(n), a(void 0));
  });
}
function ca(e) {
  return br(ta, e);
}
function xu(e) {
  return br($r | ia, e);
}
function os(e, n = 0) {
  return br(ss | n, e);
}
function z(e, n = [], r = [], a = []) {
  au(a, n, r, (s) => {
    br(ss, () => {
      e(...s.map(t));
    });
  });
}
function Ra(e, n = 0) {
  var r = br(jn | n, e);
  return r;
}
function Dn(e) {
  return br(Fn | ia, e);
}
function ni(e) {
  var n = e.teardown;
  if (n !== null) {
    const r = mr, a = ct;
    Bo(!0), Bn(null);
    try {
      n.call(null);
    } finally {
      Bo(r), Bn(a);
    }
  }
}
function io(e, n = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && ir(() => {
      s.abort(Ma);
    });
    var a = r.next;
    (r.f & gr) !== 0 ? r.parent = null : kn(r, n), r = a;
  }
}
function ku(e) {
  for (var n = e.first; n !== null; ) {
    var r = n.next;
    (n.f & Fn) === 0 && kn(n), n = r;
  }
}
function kn(e, n = !0) {
  var r = !1;
  (n || (e.f & hc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Su(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ns, io(e, n && !r), Ea(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ni(e), e.f ^= Ns, e.f |= An;
  var s = e.parent;
  s !== null && s.first !== null && ri(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Su(e, n) {
  for (; e !== null; ) {
    var r = e === n ? null : /* @__PURE__ */ Ta(e);
    e.remove(), e = r;
  }
}
function ri(e) {
  var n = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), n !== null && (n.first === e && (n.first = a), n.last === e && (n.last = r));
}
function Fr(e, n, r = !0) {
  var a = [];
  ai(e, a, !0);
  var s = () => {
    r && kn(e), n && n();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function ai(e, n, r) {
  if ((e.f & pn) === 0) {
    e.f ^= pn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && n.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & gr) === 0) {
        var l = (s.f & Er) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Fn) !== 0 && (e.f & jn) !== 0;
        ai(s, n, l ? r : !1);
      }
      s = o;
    }
  }
}
function Va(e) {
  si(e, !0);
}
function si(e, n) {
  if ((e.f & pn) !== 0) {
    e.f ^= pn, (e.f & Xt) === 0 && (zt(e, Vt), Mr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Er) !== 0 || (r.f & Fn) !== 0;
      si(r, s ? n : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function co(e, n) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ta(r);
      n.append(r), r = s;
    }
}
let qa = !1, mr = !1;
function Bo(e) {
  mr = e;
}
let ct = null, Vn = !1;
function Bn(e) {
  ct = e;
}
let lt = null;
function or(e) {
  lt = e;
}
let sr = null;
function oi(e) {
  ct !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let wn = null, Tn = 0, On = null;
function Eu(e) {
  On = e;
}
let li = 1, Ir = 0, Br = Ir;
function qo(e) {
  Br = e;
}
function ii() {
  return ++li;
}
function Pa(e) {
  var n = e.f;
  if ((n & Vt) !== 0)
    return !0;
  if (n & nn && (e.f &= ~qr), (n & Zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Pa(
        /** @type {Derived} */
        o
      ) && Yl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (n & zn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Xn === null && zt(e, Xt);
  }
  return !1;
}
function ci(e, n, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & nn) !== 0 ? ci(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (r ? zt(o, Vt) : (o.f & Xt) !== 0 && zt(o, Zn), oo(
        /** @type {Effect} */
        o
      ));
    }
}
function ui(e) {
  var n = wn, r = Tn, a = On, s = ct, o = sr, l = cn, i = Vn, c = Br, u = e.f;
  wn = /** @type {null | Value[]} */
  null, Tn = 0, On = null, ct = (u & (Fn | gr)) === 0 ? e : null, sr = null, na(e.ctx), Vn = !1, Br = ++Ir, e.ac !== null && (ir(() => {
    e.ac.abort(Ma);
  }), e.ac = null);
  try {
    e.f |= Wa;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= Kr;
    var v = e.deps, g = st?.is_fork;
    if (wn !== null) {
      var _;
      if (g || Ea(e, Tn), v !== null && Tn > 0)
        for (v.length = Tn + wn.length, _ = 0; _ < wn.length; _++)
          v[Tn + _] = wn[_];
      else
        e.deps = v = wn;
      if (lo() && (e.f & zn) !== 0)
        for (_ = Tn; _ < v.length; _++)
          (v[_].reactions ??= []).push(e);
    } else !g && v !== null && Tn < v.length && (Ea(e, Tn), v.length = Tn);
    if (jl() && On !== null && !Vn && v !== null && (e.f & (nn | Zn | Vt)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      On.length; _++)
        ci(
          On[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Ir++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Ir;
      if (n !== null)
        for (const w of n)
          w.rv = Ir;
      On !== null && (a === null ? a = On : a.push(.../** @type {Source[]} */
      On));
    }
    return (e.f & kr) !== 0 && (e.f ^= kr), h;
  } catch (w) {
    return Fl(w);
  } finally {
    e.f ^= Wa, wn = n, Tn = r, On = a, ct = s, sr = o, na(l), Vn = i, Br = c;
  }
}
function Mu(e, n) {
  let r = n.reactions;
  if (r !== null) {
    var a = oc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = n.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (n.f & nn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (wn === null || !Ya.call(wn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & zn) !== 0 && (o.f ^= zn, o.f &= ~qr), o.v !== Gt && no(o), o.ac !== null && ir(() => {
      o.ac.abort(Ma), o.ac = null, zt(o, Vt);
    }), iu(o), Ea(o, 0);
  }
}
function Ea(e, n) {
  var r = e.deps;
  if (r !== null)
    for (var a = n; a < r.length; a++)
      Mu(e, r[a]);
}
function aa(e) {
  var n = e.f;
  if ((n & An) === 0) {
    zt(e, Xt);
    var r = lt, a = qa;
    lt = e, qa = (n & (Fn | gr)) === 0;
    try {
      (n & (jn | Cl)) !== 0 ? ku(e) : io(e), ni(e);
      var s = ui(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = li;
      var o;
    } finally {
      qa = a, lt = r;
    }
  }
}
async function Tr() {
  await Promise.resolve(), uu();
}
function t(e) {
  var n = e.f, r = (n & nn) !== 0;
  if (ct !== null && !Vn) {
    var a = lt !== null && (lt.f & An) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = ct.deps;
      if ((ct.f & Wa) !== 0)
        e.rv < Ir && (e.rv = Ir, wn === null && s !== null && s[Tn] === e ? Tn++ : wn === null ? wn = [e] : wn.push(e));
      else {
        ct.deps ??= [], Ya.call(ct.deps, e) || ct.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [ct] : Ya.call(o, ct) || o.push(ct);
      }
    }
  }
  if (mr && zr.has(e))
    return zr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (mr) {
      var i = l.v;
      return ((l.f & Xt) === 0 && l.reactions !== null || fi(l)) && (i = ao(l)), zr.set(l, i), i;
    }
    var c = (l.f & zn) === 0 && !Vn && ct !== null && (qa || (ct.f & zn) !== 0), u = (l.f & Kr) === 0;
    Pa(l) && (c && (l.f |= zn), Yl(l)), c && !u && (Ul(l), di(l));
  }
  if (Xn?.has(e))
    return Xn.get(e);
  if ((e.f & kr) !== 0)
    throw e.v;
  return e.v;
}
function di(e) {
  if (e.f |= zn, e.deps !== null)
    for (const n of e.deps)
      (n.reactions ??= []).push(e), (n.f & nn) !== 0 && (n.f & zn) === 0 && (Ul(
        /** @type {Derived} */
        n
      ), di(
        /** @type {Derived} */
        n
      ));
}
function fi(e) {
  if (e.v === Gt) return !0;
  if (e.deps === null) return !1;
  for (const n of e.deps)
    if (zr.has(n) || (n.f & nn) !== 0 && fi(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function Zt(e) {
  var n = Vn;
  try {
    return Vn = !0, e();
  } finally {
    Vn = n;
  }
}
const Tu = ["touchstart", "touchmove"];
function Au(e) {
  return Tu.includes(e);
}
const ba = Symbol("events"), vi = /* @__PURE__ */ new Set(), Fs = /* @__PURE__ */ new Set();
function Ru(e, n, r, a = {}) {
  function s(o) {
    if (a.capture || Bs.call(n, o), !o.cancelBubble)
      return ir(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Gn(() => {
    n.addEventListener(e, s, a);
  }) : n.addEventListener(e, s, a), s;
}
function Pt(e, n, r, a, s) {
  var o = { capture: a, passive: s }, l = Ru(e, n, r, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Aa(() => {
    n.removeEventListener(e, l, o);
  });
}
function Q(e, n, r) {
  (n[ba] ??= {})[e] = r;
}
function Ct(e) {
  for (var n = 0; n < e.length; n++)
    vi.add(e[n]);
  for (var r of Fs)
    r(e);
}
let Ho = null;
function Bs(e) {
  var n = this, r = (
    /** @type {Node} */
    n.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ho = e;
  var l = 0, i = Ho === e && e[ba];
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
    lc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = ct, h = lt;
    Bn(null), or(null);
    try {
      for (var v, g = []; o !== null && o !== n; ) {
        try {
          var _ = o[ba]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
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
      e[ba] = n, delete e.currentTarget, Bn(d), or(h);
    }
  }
}
const Pu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Cu(e) {
  return (
    /** @type {string} */
    Pu?.createHTML(e) ?? e
  );
}
function hi(e) {
  var n = bu("template");
  return n.innerHTML = Cu(e.replaceAll("<!>", "<!---->")), n.content;
}
function sa(e, n) {
  var r = (
    /** @type {Effect} */
    lt
  );
  r.nodes === null && (r.nodes = { start: e, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, n) {
  var r = (n & Ol) !== 0, a = (n & Hc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = hi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Zl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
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
function Lu(e, n, r = "svg") {
  var a = !e.startsWith("<!>"), s = (n & Ol) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        hi(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ fr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ fr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ fr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ fr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(u)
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
  return /* @__PURE__ */ Lu(e, n, "svg");
}
function Qt(e = "") {
  {
    var n = pr(e + "");
    return sa(n, n), n;
  }
}
function Jn() {
  var e = document.createDocumentFragment(), n = document.createComment(""), r = pr();
  return e.append(n, r), sa(n, r), e;
}
function k(e, n) {
  e !== null && e.before(
    /** @type {Node} */
    n
  );
}
let qs = !0;
function N(e, n) {
  var r = n == null ? "" : typeof n == "object" ? `${n}` : n;
  r !== /** @type {any} */
  (e[Ds] ??= e.nodeValue) && (e[Ds] = r, e.nodeValue = `${r}`);
}
function Nu(e, n) {
  return Ou(e, n);
}
const Oa = /* @__PURE__ */ new Map();
function Ou(e, { target: n, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  gu();
  var c = void 0, u = yu(() => {
    var d = r ?? n.appendChild(pr());
    nu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        _t({});
        var _ = (
          /** @type {ComponentContext} */
          cn
        );
        o && (_.c = o), s && (a.$$events = s), qs = l, c = e(g, a) || {}, qs = !0, wt();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var _ = 0; _ < g.length; _++) {
        var w = g[_];
        if (!h.has(w)) {
          h.add(w);
          var m = Au(w);
          for (const T of [n, document]) {
            var y = Oa.get(T);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Oa.set(T, y));
            var x = y.get(w);
            x === void 0 ? (T.addEventListener(w, Bs, { passive: m }), y.set(w, 1)) : y.set(w, x + 1);
          }
        }
      }
    };
    return v(as(vi)), Fs.add(v), () => {
      for (var g of h)
        for (const m of [n, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            Oa.get(m)
          ), w = (
            /** @type {number} */
            _.get(g)
          );
          --w == 0 ? (m.removeEventListener(g, Bs), _.delete(g), _.size === 0 && Oa.delete(m)) : _.set(g, w);
        }
      Fs.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Iu.set(c, u), c;
}
let Iu = /* @__PURE__ */ new WeakMap();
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
        Va(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Va(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (kn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            co(l, u), u.append(pr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            kn(l);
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
      r.includes(a) || (kn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, r) {
    var a = (
      /** @type {Batch} */
      st
    ), s = ei();
    if (r && !this.#r.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = pr();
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
function V(e, n, r = !1) {
  var a = new uo(e), s = r ? Er : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ra(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Du = Symbol("NaN");
function Hs(e, n, r) {
  var a = new uo(e);
  Ra(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Du), a.ensure(s, r);
  });
}
function Wn(e, n) {
  return n;
}
function ju(e, n, r) {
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
            Ks(e, as(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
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
      mu(d), d.append(u), e.items.clear();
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
      co(o, l);
    } else
      kn(n[s], r);
  }
}
var Ko;
function it(e, n, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (n & Nl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(pr());
  }
  var d = null, h = /* @__PURE__ */ ro(() => {
    var T = r();
    return (
      /** @type {V[]} */
      to(T) ? T : T == null ? [] : as(T)
    );
  }), v, g = /* @__PURE__ */ new Map(), _ = !0;
  function w(T) {
    (x.effect.f & An) === 0 && (x.pending.delete(T), x.fallback = d, zu(x, v, l, n, a), d !== null && (v.length === 0 ? (d.f & ar) === 0 ? Va(d) : (d.f ^= ar, _a(d, null, l)) : Fr(d, () => {
      d = null;
    })));
  }
  function m(T) {
    x.pending.delete(T);
  }
  var y = Ra(() => {
    v = /** @type {V[]} */
    t(h);
    for (var T = v.length, M = /* @__PURE__ */ new Set(), R = (
      /** @type {Batch} */
      st
    ), L = ei(), K = 0; K < T; K += 1) {
      var I = v[K], q = a(I, K), D = _ ? null : i.get(q);
      D ? (D.v && ra(D.v, I), D.i && ra(D.i, K), L && R.unskip_effect(D.e)) : (D = Fu(
        i,
        _ ? l : Ko ??= pr(),
        I,
        q,
        K,
        s,
        n,
        r
      ), _ || (D.e.f |= ar), i.set(q, D)), M.add(q);
    }
    if (T === 0 && o && !d && (_ ? d = Dn(() => o(l)) : (d = Dn(() => o(Ko ??= pr())), d.f |= ar)), T > M.size && yc(), !_)
      if (g.set(R, M), L) {
        for (const [H, P] of i)
          M.has(H) || R.skip_effect(P.e);
        R.oncommit(w), R.ondiscard(m);
      } else
        w(R);
    t(h);
  }), x = { effect: y, items: i, pending: g, outrogroups: null, fallback: d };
  _ = !1;
}
function ha(e) {
  for (; e !== null && (e.f & Fn) === 0; )
    e = e.next;
  return e;
}
function zu(e, n, r, a, s) {
  var o = (a & Nc) !== 0, l = n.length, i = e.items, c = ha(e.effect.first), u, d = null, h, v = [], g = [], _, w, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      _ = n[y], w = s(_, y), m = /** @type {EachItem} */
      i.get(w).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (_ = n[y], w = s(_, y), m = /** @type {EachItem} */
    i.get(w).e, e.outrogroups !== null)
      for (const D of e.outrogroups)
        D.pending.delete(m), D.done.delete(m);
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
          var T = g[0], M;
          d = T.prev;
          var R = v[0], L = v[v.length - 1];
          for (M = 0; M < v.length; M += 1)
            _a(v[M], T, r);
          for (M = 0; M < g.length; M += 1)
            u.delete(g[M]);
          yr(e, R.prev, L.next), yr(e, d, R), yr(e, L, T), c = T, d = L, y -= 1, v = [], g = [];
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
    for (const D of e.outrogroups)
      D.pending.size === 0 && (Ks(e, as(D.done)), e.outrogroups?.delete(D));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (m of u)
        (m.f & pn) === 0 && K.push(m);
    for (; c !== null; )
      (c.f & pn) === 0 && c !== e.fallback && K.push(c), c = ha(c.next);
    var I = K.length;
    if (I > 0) {
      var q = (a & Nl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (y = 0; y < I; y += 1)
          K[y].nodes?.a?.measure();
        for (y = 0; y < I; y += 1)
          K[y].nodes?.a?.fix();
      }
      ju(e, K, q);
    }
  }
  o && Gn(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function Fu(e, n, r, a, s, o, l, i) {
  var c = (l & Cc) !== 0 ? (l & Oc) === 0 ? /* @__PURE__ */ fu(r, !1, !1) : Hr(r) : null, u = (l & Lc) !== 0 ? Hr(s) : null;
  return {
    v: c,
    i: u,
    e: Dn(() => (o(n, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function _a(e, n, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = n && (n.f & ar) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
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
function yr(e, n, r) {
  n === null ? e.effect.first = r : n.next = r, r === null ? e.effect.last = n : r.prev = n;
}
function ls(e, n, ...r) {
  var a = new uo(e);
  Ra(() => {
    const s = n() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Er);
}
const Bu = () => performance.now(), vr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Bu(),
  tasks: /* @__PURE__ */ new Set()
};
function pi() {
  const e = vr.now();
  vr.tasks.forEach((n) => {
    n.c(e) || (vr.tasks.delete(n), n.f());
  }), vr.tasks.size !== 0 && vr.tick(pi);
}
function qu(e) {
  let n;
  return vr.tasks.size === 0 && vr.tick(pi), {
    promise: new Promise((r) => {
      vr.tasks.add(n = { c: e, f: r });
    }),
    abort() {
      vr.tasks.delete(n);
    }
  };
}
function Ia(e, n) {
  ir(() => {
    e.dispatchEvent(new CustomEvent(n));
  });
}
function Hu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const n = e.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Yo(e) {
  const n = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Hu(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const Ku = (e) => e;
function Yu(e, n, r) {
  var a = (
    /** @type {Effect} */
    lt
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
function Ar(e, n, r, a) {
  var s = (e & Fc) !== 0, o = (e & Bc) !== 0, l = s && o, i = (e & qc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, h = n.style.overflow, v, g;
  function _() {
    return ir(() => u ??= r()(n, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = Ja(
        n,
        _(),
        g,
        1,
        () => {
          Ia(n, "introstart");
        },
        () => {
          Ia(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = h;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      n.inert = !0, g = Ja(
        n,
        _(),
        v,
        0,
        () => {
          Ia(n, "outrostart");
        },
        () => {
          Ia(n, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    lt
  );
  if ((m.nodes.t ??= []).push(w), s && qs) {
    var y = i;
    if (!y) {
      for (var x = (
        /** @type {Effect | null} */
        m.parent
      ); x && (x.f & Er) !== 0; )
        for (; (x = x.parent) && (x.f & jn) === 0; )
          ;
      y = !x || (x.f & Kr) !== 0;
    }
    y && ca(() => {
      Zt(() => w.in());
    });
  }
}
function Ja(e, n, r, a, s, o) {
  var l = a === 1;
  if (dc(n)) {
    var i, c = !1;
    return Gn(() => {
      if (!c) {
        var y = n({ direction: l ? "in" : "out" });
        i = Ja(e, y, r, a, s, o);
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
    var _ = Yo(d(0, 1));
    g.push(_, _);
  }
  var w = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = r?.t() ?? 1 - a;
    r?.abort();
    var x = a - y, T = (
      /** @type {number} */
      n.duration * Math.abs(x)
    ), M = [];
    if (T > 0) {
      var R = !1;
      if (d)
        for (var L = Math.ceil(T / 16.666666666666668), K = 0; K <= L; K += 1) {
          var I = y + x * v(K / L), q = Yo(d(I, 1 - I));
          M.push(q), R ||= q.overflow === "hidden";
        }
      R && (e.style.overflow = "hidden"), w = () => {
        var D = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + x * v(D / T);
      }, h && qu(() => {
        if (m.playState !== "running") return !1;
        var D = w();
        return h(D, 1 - D), !0;
      });
    }
    m = e.animate(M, { duration: T, fill: "forwards" }), m.onfinish = () => {
      w = () => a, h?.(a, 1 - a), o();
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
    t: () => w()
  };
}
function $t(e, n, r) {
  ca(() => {
    var a = Zt(() => n(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function gi(e) {
  var n, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (n = 0; n < s; n++) e[n] && (r = gi(e[n])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Uu() {
  for (var e, n, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (n = gi(e)) && (a && (a += " "), a += n);
  return a;
}
function fo(e) {
  return typeof e == "object" ? Uu(e) : e ?? "";
}
const Uo = [...` 	
\r\f \v\uFEFF`];
function Wu(e, n, r) {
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
function Wo(e, n = !1) {
  var r = n ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Gu(e, n) {
  if (n) {
    var r = "", a, s;
    return Array.isArray(n) ? (a = n[0], s = n[1]) : a = n, a && (r += Wo(a)), s && (r += Wo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, n, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Os]
  );
  if (l !== r || l === void 0) {
    var i = Wu(r, a, o);
    i == null ? e.removeAttribute("class") : n ? e.className = i : e.setAttribute("class", i), e[Os] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function hs(e, n = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    n[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Tt(e, n, r, a) {
  var s = (
    /** @type {any} */
    e[Is]
  );
  if (s !== n) {
    var o = Gu(n, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Is] = n;
  } else a && (Array.isArray(a) ? (hs(e, r?.[0], a[0]), hs(e, r?.[1], a[1], "important")) : hs(e, r, a));
  return a;
}
function wa(e, n, r = !1) {
  if (e.multiple) {
    if (n == null)
      return;
    if (!to(n))
      return Uc();
    for (var a of e.options)
      a.selected = n.includes(Go(a));
    return;
  }
  for (a of e.options) {
    var s = Go(a);
    if (pu(s, n)) {
      a.selected = !0;
      return;
    }
  }
  (!r || n !== void 0) && (e.selectedIndex = -1);
}
function Da(e) {
  var n = new MutationObserver(() => {
    "__value" in e && wa(e, e.__value);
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
  }), Aa(() => {
    n.disconnect();
  });
}
function Go(e) {
  return "__value" in e ? e.__value : e.value;
}
const Xu = Symbol("is custom element"), Vu = Symbol("is html"), Ju = bc ? "progress" : "PROGRESS";
function Xr(e, n) {
  var r = vo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === n && (n !== 0 || e.nodeName !== Ju) || (e.value = n ?? "");
}
function Zu(e, n) {
  var r = vo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (e.checked = n);
}
function ve(e, n, r, a) {
  var s = vo(e);
  s[n] !== (s[n] = r) && (n === "loading" && (e[mc] = r), r == null ? e.removeAttribute(n) : typeof r != "string" && Qu(e).includes(n) ? e[n] = r : e.setAttribute(n, r));
}
function vo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ll] ??= {
      [Xu]: e.nodeName.includes("-"),
      [Vu]: e.namespaceURI === Kc
    }
  );
}
var Xo = /* @__PURE__ */ new Map();
function Qu(e) {
  var n = e.getAttribute("is") || e.nodeName, r = Xo.get(n);
  if (r) return r;
  Xo.set(n, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = ic(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Rl(s);
  }
  return r;
}
function mi(e, n, r = n) {
  var a = /* @__PURE__ */ new WeakSet();
  $c(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = ps(e) ? gs(o) : o, r(o), st !== null && a.add(st), await Tr(), o !== (o = n())) {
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
  Zt(n) == null && e.value && (r(ps(e) ? gs(e.value) : e.value), st !== null && a.add(st)), os(() => {
    var s = n();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        st
      );
      if (a.has(o))
        return;
    }
    ps(e) && s === gs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ps(e) {
  var n = e.type;
  return n === "number" || n === "range";
}
function gs(e) {
  return e === "" ? null : +e;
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
var $u = /* @__PURE__ */ new ho({
  box: "border-box"
});
function Rr(e, n, r) {
  var a = $u.observe(e, () => r(e[n]));
  ca(() => (Zt(() => r(e[n])), a));
}
function ms(e, n) {
  return e === n || e?.[jr] === n;
}
function Sn(e = {}, n, r, a) {
  var s = (
    /** @type {ComponentContext} */
    cn.r
  ), o = (
    /** @type {Effect} */
    lt
  );
  return ca(() => {
    var l, i;
    return os(() => {
      l = i, i = [], Zt(() => {
        ms(r(...i), e) || (n(e, ...i), l && ms(r(...l), e) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ns; )
        c = c.parent;
      const u = () => {
        i && ms(r(...i), e) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function ed(e, n, r = n) {
  var a = e === "x", s = () => ir(() => {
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
  }), ca(s), Aa(() => {
    removeEventListener("scroll", s);
  });
}
function bi(e, n) {
  Qc(window, ["resize"], () => ir(() => n(window[e])));
}
function se(e, n, r, a) {
  var s = !0, o = (r & jc) !== 0, l = (r & zc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Sa(
    /** @type {() => V} */
    a
  ), t(u)) : (c && (c = !1, i = l ? Zt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var v = jr in e || gc in e;
    h = Qr(e, n)?.set ?? (v && n in e ? (M) => e[n] = M : void 0);
  }
  var g, _ = !1;
  o ? [g, _] = Jc(() => (
    /** @type {V} */
    e[n]
  )) : g = /** @type {V} */
  e[n], g === void 0 && a !== void 0 && (g = d(), h && (Mc(), h(g)));
  var w;
  if (w = () => {
    var M = (
      /** @type {V} */
      e[n]
    );
    return M === void 0 ? d() : (c = !0, M);
  }, (r & Dc) === 0)
    return w;
  if (h) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, R) {
        return arguments.length > 0 ? ((!R || m || _) && h(R ? w() : M), M) : w();
      })
    );
  }
  var y = !1, x = ((r & Ic) !== 0 ? Sa : ro)(() => (y = !1, w()));
  o && t(x);
  var T = (
    /** @type {Effect} */
    lt
  );
  return (
    /** @type {() => V} */
    (function(M, R) {
      if (arguments.length > 0) {
        const L = R ? t(x) : o ? xt(M) : M;
        return b(x, L), y = !0, i !== void 0 && (i = L), M;
      }
      return mr && y || (T.f & An) !== 0 ? x.v : t(x);
    })
  );
}
function En(e) {
  cn === null && _c(), kt(() => {
    const n = Zt(e);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
const td = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(td);
function nd(e) {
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
  const r = await fetch(e + nd(n));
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
function Vo(e) {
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
  counts: (e, n) => rr("/api/triage/counts", { ...Vo(e), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => rr("/api/triage/files"),
  screen: (e, n = {}) => rr("/api/triage/screen", { name: e, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => rr("/api/triage/tree", { path: e }),
  page: (e, n, r = 500) => rr("/api/triage/page", { ...Vo(e), limit: r, ...n || {} }),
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
function rd() {
  let e = 0, n = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function ad(e, n) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), n);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Jo = ["B", "KB", "MB", "GB", "TB"];
function Rn(e) {
  let n = Number(e) || 0, r = 0;
  for (; n >= 1e3 && r < Jo.length - 1; )
    n /= 1e3, r++;
  return `${n < 10 && r > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Jo[r]}`;
}
function ot(e) {
  return (Number(e) || 0).toLocaleString();
}
function Sr(e, n = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: n === "long" ? "long" : "short",
    day: "numeric",
    month: n === "long" ? "long" : "short",
    year: "numeric"
  });
}
const sd = new Intl.DateTimeFormat(void 0, { month: "long" }), po = new Intl.DateTimeFormat(void 0, { month: "short" }), od = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), _i = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function go(e) {
  const [n, r, a] = e.split("-").map(Number);
  return new Date(n, r - 1, a);
}
function ld(e) {
  return e ? { name: po.format(go(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function id(e, n) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = go(e);
  return {
    month: po.format(r),
    year: n ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: _i.format(r)
  };
}
function cd(e, n, r) {
  if (!e) return [["No date", ""]];
  const a = go(e), s = e.slice(0, 4), o = od.format(a), l = _i.format(a);
  return n && r >= 164 ? [[(r >= 202 ? sd : po).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const wi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], yi = "photos.days";
function ud() {
  const e = localStorage.getItem(yi);
  return wi.some(({ value: n }) => n === e) ? e : "above";
}
function dd(e) {
  return localStorage.setItem(yi, e), e;
}
async function ur(e, n) {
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
const Zo = 2e3, In = {
  status: () => ur(""),
  drives: () => ur("/drives"),
  shots: () => ur("/shots"),
  pick: () => ur("/pick", {}),
  scan: (e) => ur("/scan", e === void 0 ? {} : { source: e }),
  add: () => ur("/add", {}),
  stop: () => ur("/stop", {}),
  drop: () => ur("/drop", {}),
  choose: async (e, n) => {
    for (let r = 0; r < n.length; r += Zo)
      await ur("/choose", { [e]: n.slice(r, r + Zo) });
  }
}, Ys = (e) => `/api/import/t/${e.s}.webp`, fd = (e) => `/api/import/p/${e.s}.webp`, vd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Za = (e) => vd[e.hint], xi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Us = (e) => e ? Sr(e) : "No reliable date";
function hd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const n = Math.round(e / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function is(e, n = 46) {
  if (e.length <= n) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= n; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Ws = (e, n, r = n + "s") => `${ot(e)} ${e === 1 ? n : r}`, Gs = (e, n) => [e && Ws(e, "photo"), n && Ws(n, "video")].filter(Boolean).join(" and "), Xs = "http://www.w3.org/2000/svg", Nr = {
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
}, hr = {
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
  { dark: "sheet", light: "sheetLight", base: hr },
  { dark: "control", light: "controlLight", base: hr },
  { dark: "ink", light: "inkLight", base: hr },
  { dark: "tally", light: "tallyLight", base: hr },
  { dark: "tallyInk", light: "tallyInkLight", base: hr }
], Vs = /* @__PURE__ */ new Set();
let Un = { ...hr };
function gd() {
  return Un;
}
function bs(e) {
  Un = _d(e), mo();
  for (const n of Vs) n(Un);
  return Un;
}
function md(e) {
  return Vs.add(e), () => Vs.delete(e);
}
function ya(e, n) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : n;
}
function bd(e, n) {
  return !e || typeof e != "object" ? { ...n } : {
    r: en(ya(e.r, n.r), 0, 255),
    g: en(ya(e.g, n.g), 0, 255),
    b: en(ya(e.b, n.b), 0, 255),
    a: en(ya(e.a, n.a), 0, 1)
  };
}
function _d(e) {
  const n = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(hr))
    typeof s == "boolean" ? r[a] = n[a] === void 0 ? s : !!n[a] : typeof s == "object" ? r[a] = bd(n[a], s) : r[a] = ya(n[a], s);
  return r;
}
function Nn({ r: e, g: n, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(n)}, ${Math.round(r)}, ${jt(a, 3)})`;
}
function jt(e, n = 2) {
  const r = 10 ** n;
  return Math.round(e * r) / r;
}
function Qo(e, n) {
  const r = 0.4 + en(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - en(n, 0, 100) / 100) };
}
function $o(e, n) {
  const r = (e - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? en(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return en(o ** (0.1 + en(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const wd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function yd(e, n, r) {
  const a = en(r.shapeRoundness, 2, 7), s = e / 2, o = n / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const _ = g / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const h = [], v = (g, _, w, m) => {
    let y = Math.atan2(g, -_);
    y < 0 && (y += Math.PI * 2);
    let x = Math.atan2(m, w);
    x < 0 && (x += Math.PI * 2);
    const T = jt($o(x, r), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${jt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, _, w] of wd)
    for (let m = 0; m <= u; m++) {
      const [y, x] = d[w ? u - m : m];
      v(g * (i + y), _ * (c + x), g * y ** (a - 1), -_ * x ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${jt($o(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function mo() {
  const e = Un, n = document.documentElement.style, r = Qo(e.refFresnelRange, e.refFresnelHardness), a = Qo(e.glareRange, e.glareHardness);
  n.setProperty("--glass-blur", `${jt(e.blurRadius)}px`), n.setProperty("--glass-saturate", `${jt(Math.max(e.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Nn(e.tint)), n.setProperty("--glass-tint-light", Nn(e.tintLight)), n.setProperty("--glass-tint-sheet-dark", Nn(e.sheet)), n.setProperty("--glass-tint-sheet-light", Nn(e.sheetLight)), n.setProperty("--glass-ctl-dark", Nn(e.control)), n.setProperty("--glass-ctl-light", Nn(e.controlLight)), n.setProperty("--glass-text-dark", Nn(e.ink)), n.setProperty("--glass-text-light", Nn(e.inkLight)), n.setProperty("--glass-tint-tally-dark", Nn(e.tally)), n.setProperty("--glass-tint-tally-light", Nn(e.tallyLight)), n.setProperty("--glass-text-tally-dark", Nn(e.tallyInk)), n.setProperty("--glass-text-tally-light", Nn(e.tallyInkLight)), n.setProperty("--glass-tally-h", `${jt(Math.max(e.tallyHeight, 0))}px`), n.setProperty("--header-top", `${jt(Math.max(e.headerTop, 0))}px`), n.setProperty("--header-side", `${jt(Math.max(e.headerSide, 0))}px`), n.setProperty("--page-top", `${jt(Math.max(e.pageTop, 0))}px`), n.setProperty(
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
function xd(e, n, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(n) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const kd = 0.75;
function Sd(e, n, r) {
  const a = e / 2, s = n / 2, o = en(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, n) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, n) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => xd(v - a, g - s, a, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, _ = Math.asin(en(g * g, 0, 1)), w = Math.asin(en(Math.sin(_) / c, 0, 1));
    h[v] = Math.tan(_ - w) * i;
  }
  return (v, g) => {
    const _ = Math.max(-u(v, g), kd);
    if (_ >= i) return null;
    const w = h[Math.round(_ / i * d)];
    if (w === 0) return null;
    const m = 0.75, y = u(v + m, g) - u(v - m, g), x = u(v, g + m) - u(v, g - m), T = Math.hypot(y, x);
    if (T === 0) return null;
    const M = -w / T;
    return { dx: y * M, dy: x * M };
  };
}
function Ed(e, n, r, a) {
  const s = Math.round(e * r), o = Math.round(n * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let w = 0; w < o; w++)
    for (let m = 0; m < s; m++) {
      const y = a((m + 0.5) / r, (w + 0.5) / r);
      if (!y) continue;
      const x = w * s + m;
      h[x] = y.dx, v[x] = y.dy;
      const T = Math.hypot(y.dx, y.dy);
      T > g && (g = T);
    }
  const _ = g > 0 ? 127 / g : 0;
  for (let w = 0; w < d; w++) {
    const m = w * 4;
    u[m] = 128 + en(Math.round(h[w] * _), -127, 127), u[m + 1] = 128 + en(Math.round(v[w] * _), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const _s = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ws(e, n, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${jt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${r}"/>`;
}
const Md = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Ur = null, Td = 0;
function Ad() {
  if (Ur) return Ur;
  const e = document.createElementNS(Xs, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Ur = document.createElementNS(Xs, "defs"), e.appendChild(Ur), document.body.appendChild(e), Ur.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Md}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Ur;
}
function tn(e) {
  const n = `glass-refract-${++Td}`, r = document.createElementNS(Xs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ad().appendChild(r);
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
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", yd(a, s, v()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const M = v(), R = Ed(a, s, o, Sd(a, s, M)), L = M.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + ws(R.scale * (1 + L), _s[0], "r") + ws(R.scale, _s[1], "g") + ws(R.scale * (1 - L), _s[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${n}-${++l}`, d = `url(#${r.id})`, h();
    const K = getComputedStyle(e).backdropFilter.includes("url(");
    K || (d = "", h()), e.classList.toggle("bends", K), u = c.map((I) => Un[I]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const m = new ResizeObserver(([M]) => {
    const R = M.borderBoxSize?.[0], L = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(M.contentRect.width), h: Math.round(M.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), w());
  });
  m.observe(e);
  let y = null;
  function x() {
    y?.removeEventListener("change", x), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", x), w();
  }
  x();
  const T = md(() => {
    g(), c.map((M) => Un[M]).join(" ") !== u ? w() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), T(), m.disconnect(), y.removeEventListener("change", x), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Rd = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Pd = /* @__PURE__ */ A("<section><!> <!></section>");
function bo(e, n) {
  let r = se(n, "title", 3, ""), a = se(n, "middle", 3, !1);
  var s = Pd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Rd(), h = f(d);
      z(() => N(h, r())), k(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  ls(c, () => n.children), $t(s, (u) => tn?.(u)), z(() => o = je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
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
function qd(e, n) {
  _t(n, !0);
  const r = (i) => {
    var c = Cd(), u = f(c);
    z(
      (d) => {
        ve(c, "title", n.batch.source), N(u, d);
      },
      [() => is(n.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ j(() => n.batch.summary), s = /* @__PURE__ */ j(() => Object.values(t(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ j(() => Object.keys(t(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ j(() => [
    [
      "Added",
      Gs(t(a).photos, t(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      t(a).bytes && Rn(t(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      t(a).discarded && ot(t(a).discarded)
    ],
    [
      "Already in the library",
      t(a).library && ot(t(a).library)
    ],
    [
      "Turned down before",
      t(a).turned_down && ot(t(a).turned_down)
    ],
    [
      "Repeats of another here",
      t(a).repeats && ot(t(a).repeats)
    ],
    [
      `Not photos or videos (${t(o)})`,
      t(s) && ot(t(s))
    ]
  ].filter((i) => i[1]));
  bo(e, {
    middle: !0,
    children: (i, c) => {
      var u = Bd(), d = Ge(u);
      let h;
      var v = p(f(d));
      {
        var g = (I) => {
          var q = Ld();
          k(I, q);
        }, _ = (I) => {
          var q = Nd();
          k(I, q);
        };
        V(v, (I) => {
          t(a).complete ? I(g) : I(_, -1);
        });
      }
      var w = p(d, 2);
      {
        var m = (I) => {
          var q = Od(), D = p(Ge(q), 2), H = p(f(D));
          r(H), k(I, q);
        }, y = (I) => {
          var q = Id(), D = p(Ge(q), 2), H = f(D);
          r(H), k(I, q);
        }, x = (I) => {
          var q = zd(), D = p(Ge(q), 2), H = f(D), P = p(H);
          r(P);
          var W = p(P), oe = p(D, 2), ie = f(oe);
          it(ie, 17, () => t(a).problems, (ee) => ee.name + ee.why, (ee, _e) => {
            var Ee = Dd(), le = f(Ee), de = f(le), $ = p(le, 2), me = f($);
            z(() => {
              N(de, t(_e).name), N(me, t(_e).why);
            }), k(ee, Ee);
          });
          var he = p(ie, 2);
          {
            var re = (ee) => {
              var _e = jd(), Ee = f(_e);
              z((le) => N(Ee, `and ${le ?? ""} more`), [
                () => ot(t(a).problem_count - t(a).problems.length)
              ]), k(ee, _e);
            };
            V(he, (ee) => {
              t(a).problem_count > t(a).problems.length && ee(re);
            });
          }
          z(
            (ee) => {
              N(H, `${ee ?? ""} in `), N(W, ` ${t(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ws(t(a).problem_count, "file")]
          ), k(I, q);
        };
        V(w, (I) => {
          t(a).complete ? I(m) : t(a).checked ? I(x, -1) : I(y, 1);
        });
      }
      var T = p(w, 2);
      it(T, 21, () => t(l), ([I, q]) => I, (I, q) => {
        var D = /* @__PURE__ */ j(() => Dr(t(q), 2));
        let H = () => t(D)[0], P = () => t(D)[1];
        var W = Fd(), oe = f(W), ie = f(oe), he = p(oe), re = f(he);
        z(() => {
          N(ie, H()), N(re, P());
        }), k(I, W);
      });
      var M = p(T, 2), R = f(M), L = p(R, 2), K = f(L);
      z(() => {
        h = je(d, 0, "mark svelte-7wjaef", null, h, { bad: !t(a).complete }), N(K, t(a).photos || t(a).videos ? "See them in the library" : "Go to the library");
      }), Q("click", R, function(...I) {
        n.onread?.apply(this, I);
      }), Q("click", L, () => {
        n.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), wt();
}
Ct(["click"]);
const Hd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ki(e) {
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
  const o = pa(s), l = o.indexOf(n);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hd[e.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = pa(d)[pa(d).indexOf(n) + u];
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
function Qa(e, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function $a(e, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Kd = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Yd = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Si(e, n) {
  _t(n, !0);
  let r = se(n, "items", 19, () => []), a = se(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  kt(() => {
    b(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - t(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(n.y, window.innerHeight - t(s).offsetHeight - 8)), !0);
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
  var c = Yd();
  Pt("pointerdown", an, (d) => t(s) && !t(s).contains(d.target) && a()()), Pt("scroll", an, () => a()()), Pt("blur", an, () => a()()), Pt("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  it(c, 21, r, (d) => d.label, (d, h) => {
    var v = Kd(), g = f(v), _ = f(g);
    z(() => N(_, t(h).label)), Q("click", v, () => i(t(h))), k(d, v);
  }), Sn(c, (d) => b(s, d), () => t(s)), $t(c, (d) => tn?.(d)), z(() => u = Tt(c, "", u, { left: `${t(o) ?? ""}px`, top: `${t(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    ki?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), Ar(1, c, () => Qa, () => ({ duration: 140 })), Ar(2, c, () => Qa, () => ({ duration: 90 })), k(e, c), wt();
}
Ct(["keydown", "contextmenu", "click"]);
var Ud = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Wd = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ys(e, n) {
  _t(n, !0);
  let r = se(n, "no", 3, "Keep reviewing"), a = se(n, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  kt(() => {
    t(s).showModal(), t(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Wd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  ls(u, () => n.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (m) => {
      var y = Ud(), x = f(y);
      z(() => N(x, r())), Q("click", y, function(...T) {
        n.onno?.apply(this, T);
      }), k(m, y);
    };
    V(h, (m) => {
      r() && m(v);
    });
  }
  var g = p(h, 2);
  let _;
  var w = f(g);
  $t(o, (m) => tn?.(m)), Sn(o, (m) => b(s, m), () => t(s)), z(() => {
    ve(o, "aria-label", n.title), N(c, n.title), _ = je(g, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), N(w, n.yes);
  }), Pt("cancel", o, (m) => {
    m.preventDefault(), n.onno();
  }), Q("click", o, (m) => m.target === t(s) && n.onno()), Q("keydown", o, (m) => m.stopPropagation()), Q("click", g, function(...m) {
    n.onyes?.apply(this, m);
  }), k(e, o), wt();
}
Ct(["click", "keydown"]);
const Cr = 236, Gd = 300, Jr = 6, Ha = 8, Js = 12, Xd = 42, el = 58, Ei = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Mi(e) {
  const n = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    n.has(r.g) || n.set(r.g, { g: r.g, day: xi(r), items: [], twins: [] });
    const s = n.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...n.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Vd(e, n) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = tl(r, s, a, n)), s = [];
  }, l = Mi(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: el, indices: u }), a += el;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (Lr([h], n) < Cr * 0.8) {
        o();
        const _ = [[]];
        for (const m of d.items)
          Lr([{ unit: d, items: _.at(-1) }], n) <= Cr && _.push([]), _.at(-1).push(m);
        const w = Lr([{ unit: d, items: _[0] }], n);
        _.forEach((m, y) => {
          const x = y === _.length - 1;
          a = tl(r, [{ unit: d, items: m, first: !y, last: x }], a, n, w);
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
function Ti(e, n) {
  return ea(e) || ea(n) ? Js : Jr;
}
function Lr(e, n) {
  let r = n, a = 0;
  return e.forEach((s, o) => {
    r -= Jr * (s.items.length - 1) + (ea(s) ? Ha * 2 : 0), o && (r -= Ti(e[o - 1], s));
    for (const l of s.items) a += Ei(l);
  }), a ? r / a : 1 / 0;
}
function tl(e, n, r, a, s = 0) {
  const o = Lr(n, a), l = s ? Math.min(o, s) : o <= Gd ? o : Cr, i = Math.round(l), c = n.some(ea), { first: u, last: d } = n[0], h = c && u ? Xd : 0, v = d ? Ha : Jr;
  c && e.at(-1)?.panels?.length === 0 && (r += Js - Jr);
  const g = [], _ = [];
  let w = 0;
  n.forEach((y, x) => {
    x && (w += Ti(n[x - 1], y));
    const T = Math.round(w);
    if (ea(y) && (w += Ha), y.items.forEach((M, R) => {
      R && (w += Jr);
      const L = Math.round(w);
      w += Ei(M) * l, g.push({ index: M.index, twin: M.twin, x: L, y: h, w: Math.round(w) - L, h: i });
    }), ea(y)) {
      w += Ha;
      const { g: M, size: R } = y.unit, L = s ? a : Math.round(w) - T;
      _.push({ g: M, size: R, x: T, w: L, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return e.push({ top: r, height: m, tiles: g, panels: _ }), r + m + (c ? d ? Js : 0 : Jr);
}
function Jd(e, n, r) {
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
function Zd(e, n, r) {
  let a = n;
  for (; e[a]?.g === e[n].g; ) a += r;
  if (!e[a]) return n;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function xs(e) {
  return e.reduce((n, r) => (r.score ?? -1e9) > (n.score ?? -1e9) ? r : n);
}
const Ka = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, n) => !e.old && (n.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, n, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Ai(e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    n.has(r.g) ? n.get(r.g).push(r) : n.set(r.g, [r]);
  return n;
}
const Qd = (e) => e.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function nl(e, n, r, a = Ai(n)) {
  const s = n.filter((l) => Ka[e].has(l, a, r)), o = Mi(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function $d(e) {
  try {
    const n = atob(e), r = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ri(e) {
  try {
    const n = Uint8Array.from(atob(e), (P) => P.charCodeAt(0)), r = n[0] | n[1] << 8 | n[2] << 16, a = n[3] | n[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let _ = c ? 6 : 5, w = 0;
    const m = (P, W, oe) => {
      const ie = [];
      for (let he = 0; he < W; he++)
        for (let re = he ? 0 : 1; re * W < P * (W - he); re++) {
          const ee = n[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          ie.push((ee / 7.5 - 1) * oe);
        }
      return ie;
    }, y = m(v, g, i), x = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), M = v / g, R = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), L = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), K = document.createElement("canvas");
    K.width = R, K.height = L;
    const I = K.getContext("2d", { willReadFrequently: !0 }), q = I.createImageData(R, L), D = [], H = [];
    for (let P = 0, W = 0; P < L; P++)
      for (let oe = 0; oe < R; oe++, W += 4) {
        let ie = s, he = o, re = l;
        for (let le = 0; le < v; le++) D[le] = Math.cos(Math.PI / R * (oe + 0.5) * le);
        for (let le = 0; le < g; le++) H[le] = Math.cos(Math.PI / L * (P + 0.5) * le);
        for (let le = 0, de = 0; le < g; le++)
          for (let $ = le ? 0 : 1; $ * g < v * (g - le); $++, de++)
            ie += y[de] * D[$] * H[le] * 2;
        for (let le = 0, de = 0; le < 3; le++)
          for (let $ = le ? 0 : 1; $ < 3 - le; $++, de++) {
            const me = D[$] * H[le] * 2;
            he += x[de] * me, re += T[de] * me;
          }
        const ee = ie - 2 / 3 * he, _e = (3 * ie - ee + re) / 2, Ee = _e - re;
        q.data[W] = Math.max(0, Math.min(255, Math.round(255 * _e))), q.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * Ee))), q.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), q.data[W + 3] = 255;
      }
    return I.putImageData(q, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var ef = /* @__PURE__ */ A("<span> </span>"), tf = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), nf = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function rf(e, n) {
  _t(n, !0);
  const r = /* @__PURE__ */ j(() => [
    n.best && "Best",
    Za(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = nf();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  it(c, 20, () => t(r), (g) => g, (g, _) => {
    var w = ef();
    let m;
    var y = f(w);
    z(
      (x) => {
        m = je(w, 1, "svelte-1q5l86f", null, m, x), N(y, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Za(n.shot) })
      ]
    ), k(g, w);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var _ = Qt("Discard");
      k(g, _);
    }, v = (g) => {
      var _ = tf(), w = Ge(_), m = f(w);
      z(() => N(m, n.shot.old ? "Turned down before" : "Discarded")), k(g, _);
    };
    V(d, (g) => {
      n.kept ? g(h) : g(v, -1);
    });
  }
  z(
    (g, _) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), ve(a, "data-shot", n.shot.s), ve(a, "data-at", n.box.index), o = Tt(a, "", o, g), ve(l, "aria-label", n.shot.files[0]), ve(i, "src", _), ve(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Ri(n.shot.th)})` : null
      }),
      () => Ys(n.shot)
    ]
  ), Q("contextmenu", a, function(...g) {
    n.onmenu?.apply(this, g);
  }), Q("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), Q("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), k(e, a), wt();
}
Ct(["contextmenu", "click"]);
const Pi = "photos.theme", Ci = "dark";
function Li() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ci;
}
function af() {
  const e = localStorage.getItem(Pi), n = e === "dark" || e === "light" ? e : Ci;
  return document.documentElement.dataset.theme = n, n;
}
function Ni(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Pi, e), e;
}
var sf = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), of = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), lf = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Zs(e, n) {
  _t(n, !0);
  let r = /* @__PURE__ */ X(xt(Li()));
  const a = /* @__PURE__ */ j(() => t(r) === "dark" ? "White background" : "Black background");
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
      t(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  z(() => {
    ve(s, "title", t(a)), ve(s, "aria-label", t(a));
  }), Q("click", s, () => b(r, Ni(t(r) === "dark" ? "light" : "dark"), !0)), k(e, s), wt();
}
Ct(["click"]);
var cf = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), uf = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Oi(e, n) {
  _t(n, !0);
  let r = se(n, "children", 3, void 0), a = se(n, "wide", 3, !1), s = se(n, "height", 15, 0);
  var o = uf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (m) => {
      var y = Jn(), x = Ge(y);
      ls(x, r), k(m, y);
    }, g = (m) => {
      var y = cf();
      k(m, y);
    };
    V(h, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var _ = p(d, 2), w = f(_);
  Zs(w, {}), $t(i, (m) => tn?.(m)), ca(() => Rr(i, "clientHeight", s)), z(() => l = je(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Q("click", u, () => location.assign("/")), k(e, o), wt();
}
Ct(["click"]);
var df = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), ff = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), vf = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), hf = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pf = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), gf = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), mf = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), bf = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), _f = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function wf(e, n) {
  _t(n, !0);
  const r = 15, a = /* @__PURE__ */ j(() => n.members[n.index]), s = /* @__PURE__ */ j(() => t(a).twin ?? n.group.find((Y) => Y.twin)?.twin), o = /* @__PURE__ */ j(() => {
    const Y = n.members.findIndex((ze) => ze.g === t(a).g), xe = n.members.filter((ze) => ze.g === t(a).g).length, Ce = xe > r ? n.index : Y + Math.floor((xe - 1) / 2), Ke = Math.max(0, Math.min(Ce - Math.floor(r / 2), n.members.length - r));
    return n.members.slice(Ke, Ke + r).map((ze, Pe) => ({ item: ze, at: Ke + Pe }));
  }), l = /* @__PURE__ */ j(() => n.members.map((Y, xe) => ({ item: Y, at: xe })).filter(({ item: Y, at: xe }) => Math.abs(xe - n.index) < 2 || Y.g === t(a).g && Math.abs(xe - n.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(Y) {
    if (!Y.w || !Y.h) return { w: t(i), h: t(c) };
    const xe = Math.min(t(i) / Y.w, t(c) / Y.h);
    return { w: Math.round(Y.w * xe), h: Math.round(Y.h * xe) };
  }
  let d = /* @__PURE__ */ X(null);
  kt(() => {
    t(d).showModal(), t(d).focus();
  });
  let h = /* @__PURE__ */ X(null);
  kt(() => {
    n.index, t(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = _f(), g = f(v), _ = f(g), w = f(_), m = p(_, 2), y = f(m), x = p(m, 2);
  {
    var T = (Y) => {
      var xe = df(), Ce = f(xe);
      z((Ke) => N(Ce, Ke), [() => Za(t(a))]), k(Y, xe);
    }, M = /* @__PURE__ */ j(() => Za(t(a)));
    V(x, (Y) => {
      t(M) && Y(T);
    });
  }
  var R = p(x, 4), L = f(R), K = p(R, 2);
  $t(K, (Y) => tn?.(Y));
  var I = p(g, 2), q = f(I);
  $t(q, (Y) => tn?.(Y));
  var D = p(q, 2);
  let H;
  var P = f(D);
  it(P, 21, () => t(l), ({ item: Y, at: xe }) => Y.s, (Y, xe) => {
    let Ce = () => t(xe).item, Ke = () => t(xe).at;
    const ze = /* @__PURE__ */ j(() => u(Ce()));
    var Pe = ff();
    let Ne, Xe;
    z(
      (Je, nt) => {
        ve(Pe, "src", Je), Ne = je(Pe, 1, "svelte-nogjv9", null, Ne, { now: Ke() === n.index }), Xe = Tt(Pe, "", Xe, nt);
      },
      [
        () => fd(Ce()),
        () => ({
          width: `${t(ze).w ?? ""}px`,
          height: `${t(ze).h ?? ""}px`,
          "background-image": `url(${Ys(Ce()) ?? ""})`
        })
      ]
    ), k(Y, Pe);
  });
  var W = p(P, 2);
  {
    var oe = (Y) => {
      var xe = vf();
      k(Y, xe);
    };
    V(W, (Y) => {
      t(s) && Y(oe);
    });
  }
  var ie = p(D, 2);
  {
    var he = (Y) => {
      const xe = /* @__PURE__ */ j(() => u(t(s)));
      var Ce = hf(), Ke = f(Ce), ze = f(Ke);
      let Pe;
      var Ne = p(Ke, 2), Xe = f(Ne);
      z(
        (Je) => {
          ve(ze, "src", `/d/${t(s).s ?? ""}.webp`), Pe = Tt(ze, "", Pe, {
            width: `${t(xe).w ?? ""}px`,
            height: `${t(xe).h ?? ""}px`
          }), N(Xe, `Already in your library${Je ?? ""}`);
        },
        [
          () => t(s).t ? `, ${Us(t(s).t.slice(0, 10))}` : ""
        ]
      ), k(Y, Ce);
    };
    V(ie, (Y) => {
      t(s) && Y(he);
    });
  }
  var re = p(ie, 2);
  $t(re, (Y) => tn?.(Y));
  var ee = p(I, 2), _e = f(ee);
  it(_e, 21, () => t(o), ({ item: Y, at: xe }) => Y.s, (Y, xe) => {
    let Ce = () => t(xe).item, Ke = () => t(xe).at;
    var ze = pf();
    let Pe;
    var Ne = f(ze);
    z(
      (Xe) => {
        Pe = je(ze, 1, "small svelte-nogjv9", null, Pe, {
          now: Ke() === n.index,
          out: !n.kept[Ce().s],
          linked: Ke() > 0 && n.members[Ke() - 1].g === Ce().g
        }), ve(ze, "aria-label", Ce().files[0]), ve(Ne, "src", Xe);
      },
      [() => Ys(Ce())]
    ), Q("click", ze, () => n.ongo(Ke() - n.index)), k(Y, ze);
  }), Sn(_e, (Y) => b(h, Y), () => t(h));
  var Ee = p(_e, 2), le = f(Ee);
  {
    var de = (Y) => {
      var xe = mf(), Ce = f(xe);
      {
        var Ke = (Pe) => {
          var Ne = gf(), Xe = p(Ge(Ne));
          z(() => N(Xe, ` of ${n.group.length ?? ""}`)), k(Pe, Ne);
        }, ze = (Pe) => {
          var Ne = Qt();
          z((Xe) => N(Ne, `${Xe ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(t(a)) + 1]), k(Pe, Ne);
        };
        V(Ce, (Pe) => {
          n.best ? Pe(Ke) : Pe(ze, -1);
        });
      }
      k(Y, xe);
    };
    V(le, (Y) => {
      n.group.length > 1 && Y(de);
    });
  }
  var $ = p(le, 2);
  let me;
  var ae = f($), Te = p($, 2), Re = f(Te), De = p(Re), we = f(De), ce = p(Te, 2);
  {
    var pe = (Y) => {
      var xe = bf();
      Q("click", xe, function(...Ce) {
        n.onbest?.apply(this, Ce);
      }), k(Y, xe);
    };
    V(ce, (Y) => {
      n.group.length > 1 && Y(pe);
    });
  }
  $t(Ee, (Y) => tn?.(Y)), Sn(v, (Y) => b(d, Y), () => t(d)), z(
    (Y, xe, Ce, Ke) => {
      ve(v, "aria-label", t(a).files[0]), N(w, Y), N(y, `${xe ?? ""}${Ce ?? ""} · ${Ke ?? ""}`), N(L, `${n.index + 1} of ${n.members.length ?? ""}`), q.disabled = n.index === 0, H = je(D, 1, "svelte-nogjv9", null, H, { out: !n.kept[t(a).s] }), re.disabled = n.index === n.members.length - 1, me = je($, 1, "state svelte-nogjv9", null, me, { gone: !n.kept[t(a).s] }), N(ae, n.kept[t(a).s] ? "Keeping" : "Discarded"), N(Re, `${n.kept[t(a).s] ? "Discard" : "Keep"} `), N(we, n.kept[t(a).s] ? "X" : "K");
    },
    [
      () => Us(xi(t(a))),
      () => t(a).sure ? t(a).t.slice(11, 16) + " · " : "",
      () => t(a).files.join(" + "),
      () => Rn(t(a).bytes)
    ]
  ), Pt("cancel", v, (Y) => {
    Y.preventDefault(), n.onclose();
  }), Pt("wheel", v, (Y) => Y.preventDefault()), Q("click", K, function(...Y) {
    n.onclose?.apply(this, Y);
  }), Q("click", q, () => n.ongo(-1)), Rr(P, "clientWidth", (Y) => b(i, Y)), Rr(P, "clientHeight", (Y) => b(c, Y)), Q("click", re, () => n.ongo(1)), Q("click", Te, function(...Y) {
    n.onflip?.apply(this, Y);
  }), k(e, v), wt();
}
Ct(["click"]);
var yf = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), xf = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), kf = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Sf = /* @__PURE__ */ A("<div><!></div>"), Ef = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Mf = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Tf = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Af = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Rf = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Pf = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), rl = /* @__PURE__ */ A("<li> </li>"), Cf = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Lf = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Nf = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Of = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), If = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Df = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function jf(e, n) {
  _t(n, !0);
  let r = se(n, "error", 3, "");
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
  ), w = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ X(0), x = /* @__PURE__ */ X(0), T = /* @__PURE__ */ X(800), M = /* @__PURE__ */ X(56);
  const R = /* @__PURE__ */ j(() => Ai(t(s))), L = /* @__PURE__ */ j(() => new Set([...t(R).values()].filter((O) => O.length > 1).map((O) => xs(O).s))), K = /* @__PURE__ */ j(() => Vd(t(u), t(y))), I = /* @__PURE__ */ j(() => t(K).rows.filter((O) => O.top + O.height > t(x) - a && O.top < t(x) + t(T) + a)), q = /* @__PURE__ */ j(() => {
    const O = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const B of t(s))
      t(o)[B.s] ? (O.keeping += 1, O.bytes += B.bytes, B.k === "video" && (O.videos += 1)) : B.old || (O.discarding += 1);
    return O;
  }), D = /* @__PURE__ */ j(() => Gs(t(q).keeping - t(q).videos, t(q).videos)), H = /* @__PURE__ */ j(() => Object.keys(Ka).map((O) => [
    O,
    t(s).reduce((B, fe) => B + (Ka[O].has(fe, t(R), t(o)) ? 1 : 0), 0)
  ]));
  async function P() {
    try {
      b(s, Qd((await In.shots()).shots)), b(o, Object.fromEntries(t(s).map((O) => [O.s, O.keep])), !0), t(l) ? b(u, nl(t(c), t(s), t(o))) : await he(oe.view ?? t(c)), b(l, !0);
    } catch (O) {
      b(i, O.message, !0);
    }
  }
  const W = "photos.import.places";
  let oe = {};
  const ie = () => {
    t(l) && (oe = {
      ...oe,
      of: n.batch.created_at,
      view: t(c),
      [t(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(oe)));
  };
  En(() => {
    const O = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    O.of === n.batch.created_at && (oe = O), P();
  });
  async function he(O) {
    ie();
    const B = O === t(c) && t(l) ? 0 : oe[O] ?? 0;
    b(c, O, !0), b(u, nl(O, t(s), t(o), t(R))), b(d, 0), b(h, v = !1, !0), await Tr(), scrollTo(0, B);
  }
  let re = Promise.resolve();
  function ee(O) {
    for (const [B, fe] of O) t(o)[B] = fe;
    re = re.then(async () => {
      try {
        for (const B of [!0, !1]) {
          const fe = O.filter((C) => C[1] === B).map((C) => C[0]);
          fe.length && await In.choose(B ? "keep" : "discard", fe);
        }
        b(i, "");
      } catch (B) {
        await P(), b(i, `That was not saved. ${B.message}`);
      }
    });
  }
  function _e(O) {
    const B = O.filter(([fe, C]) => t(o)[fe.s] !== C).map(([fe, C]) => [fe.s, C]);
    return B.length ? (b(w, [
      ...t(w),
      B.map(([fe, C]) => [fe, !C])
    ]), ee(B), !0) : !1;
  }
  function Ee() {
    const O = t(w).at(-1);
    if (!O) return;
    b(w, t(w).slice(0, -1)), ee(O);
    const B = t(u).findIndex((fe) => fe.s === O[0][0]);
    B >= 0 && ae(B);
  }
  const le = (O, B) => _e(t(R).get(O).map((fe) => [fe, B]));
  function de(O) {
    const B = xs(t(R).get(O));
    _e(t(R).get(O).map((fe) => [fe, fe === B])), t(g) && t(u).includes(B) && ae(t(u).indexOf(B));
  }
  function $(O) {
    b(d, O, !0), v = b(g, !0);
  }
  function me(O) {
    const B = [
      { label: "Open", run: () => $(t(u).indexOf(O)) },
      {
        label: t(o)[O.s] ? "Discard" : "Keep",
        run: () => _e([[O, !t(o)[O.s]]])
      }
    ];
    return t(R).get(O.g).length < 2 ? B : [
      ...B,
      {
        label: "Keep only the best alike",
        run: () => de(O.g)
      },
      { label: "Keep all alike", run: () => le(O.g, !0) },
      { label: "Discard all alike", run: () => le(O.g, !1) }
    ];
  }
  async function ae(O) {
    b(d, Math.min(Math.max(O, 0), t(u).length - 1), !0), b(h, v = !0, !0), t(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Tr();
    const B = Te(t(d));
    if (!B) return;
    const fe = t(M) + 30;
    B.top < scrollY ? scrollTo({ top: B.top - 12 }) : B.top + B.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: B.top + B.height + fe - innerHeight + 90 });
  }
  const Te = (O) => t(K).rows.find((B) => B.tiles?.some((fe) => fe.index === O));
  function Re() {
    const O = Te(t(d)), B = O && O.top + t(M) + 30 - scrollY;
    return v && O && B + O.height > t(M) && B < innerHeight;
  }
  function De(O) {
    if (!O.movementX && !O.movementY) return;
    const B = O.target.closest("[data-shot]");
    B && (b(d, Number(B.dataset.at), !0), v = !0, b(h, !1));
  }
  function we(O) {
    if (t(_) || t(m) || !t(u).length || O.altKey || O.metaKey) return;
    const B = O.key.length === 1 ? O.key.toLowerCase() : O.key, fe = t(u)[t(d)];
    if (O.ctrlKey) {
      if (B !== "z") return;
      Ee();
    } else if (B === "Escape") b(g, !1);
    else if (B === "?") b(_, "keys");
    else if (B === "u") Ee();
    else {
      if ((B === "Enter" || B === " ") && O.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ce.has(B)) {
        if (!t(g) && !Re()) ae(Y());
        else if (t(g) && (B === "ArrowUp" || B === "ArrowDown"))
          ae(Zd(t(u), t(d), B === "ArrowDown" ? 1 : -1));
        else if (B.startsWith("Arrow")) ae(Jd(t(K).rows, t(d), B));
        else if (B === "Enter" || B === " ")
          b(g, !t(g)), b(h, !0);
        else if (B === "a") le(fe.g, !0);
        else if (B === "b") de(fe.g);
        else if (B === "k") _e([[fe, !0]]);
        else if ((B === "x" || B === "Delete") && O.shiftKey) le(fe.g, !1);
        else if (B === "x" || B === "Delete") {
          const C = t(o)[fe.s];
          _e([[fe, !C]]), C && t(g) && ae(t(d) + 1);
        }
      } else return;
    }
    !t(g) && !O.ctrlKey && B.length === 1 && b(h, v, !0), O.preventDefault();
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
  function pe(O) {
    const B = O.filter((fe) => t(u)[fe].k === "video").length;
    return Gs(O.length - B, B);
  }
  function Y() {
    return t(K).rows.find((B) => B.tiles?.some((fe) => fe.index !== void 0) && B.top >= scrollY)?.tiles.find((B) => B.index !== void 0).index ?? 0;
  }
  function xe(O) {
    const B = t(R).get(O.g), fe = B.filter((ne) => t(o)[ne.s]), C = O.size < B.length ? `${O.size} of ${B.length} alike` : `${B.length} alike`;
    return {
      several: B.length > 1,
      says: B.length > 1 ? C : "Like one you have",
      twin: B.length > 1 && B.some((ne) => ne.twin) ? "and like one you have" : "",
      keeping: fe.length < B.length ? `keeping ${fe.length ? ot(fe.length) : "none"}` : "",
      best: fe.length === 1 && fe[0] === xs(B),
      all: fe.length === B.length,
      none: !fe.length
    };
  }
  var Ce = Df();
  Pt("keydown", an, we), Pt("pagehide", an, ie);
  var Ke = Ge(Ce);
  Oi(Ke, {
    wide: !0,
    get height() {
      return t(M);
    },
    set height(O) {
      b(M, O, !0);
    },
    children: (O, B) => {
      var fe = Jn(), C = Ge(fe);
      it(C, 17, () => t(H), ([ne, ye]) => ne, (ne, ye) => {
        var be = /* @__PURE__ */ j(() => Dr(t(ye), 2));
        let Le = () => t(be)[0], J = () => t(be)[1];
        var ke = Jn(), Ue = Ge(ke);
        {
          var Fe = (Ae) => {
            var Oe = yf();
            let qe;
            var Ze = f(Oe), Qe = p(Ze), rt = f(Qe);
            z(
              (Se) => {
                qe = je(Oe, 1, "menu", null, qe, { on: t(c) === Le() }), ve(Oe, "aria-pressed", t(c) === Le()), N(Ze, `${Ka[Le()].label ?? ""} `), N(rt, Se);
              },
              [() => ot(J())]
            ), Q("click", Oe, () => he(Le())), k(Ae, Oe);
          };
          V(Ue, (Ae) => {
            (J() || Le() === "all" || Le() === t(c)) && Ae(Fe);
          });
        }
        k(ne, ke);
      }), k(O, fe);
    },
    $$slots: { default: !0 }
  });
  var ze = p(Ke, 2);
  let Pe;
  var Ne = f(ze);
  let Xe;
  it(Ne, 21, () => t(I), (O) => O.top, (O, B) => {
    var fe = Jn(), C = Ge(fe);
    {
      var ne = (be) => {
        var Le = Mf();
        let J;
        var ke = f(Le);
        it(ke, 17, () => t(B).panels, (Fe) => Fe.x, (Fe, Ae) => {
          var Oe = Sf();
          let qe, Ze;
          var Qe = f(Oe);
          {
            var rt = (Se) => {
              const Ye = /* @__PURE__ */ j(() => xe(t(Ae)));
              var $e = kf(), mt = Ge($e), gt = f(mt), Kt = f(gt), Yt = p(gt, 2);
              {
                var sn = (Mt) => {
                  var At = Qt();
                  z((te) => N(At, te), [
                    () => [t(Ye).twin, t(Ye).keeping].filter(Boolean).join(", ")
                  ]), k(Mt, At);
                };
                V(Yt, (Mt) => {
                  t(Ae).w > 480 && Mt(sn);
                });
              }
              var Lt = p(mt, 2);
              {
                var Ot = (Mt) => {
                  var At = xf(), te = Ge(At), Ie = p(te, 2), Be = p(Ie, 2);
                  z(() => {
                    te.disabled = t(Ye).best, Ie.disabled = t(Ye).all, Be.disabled = t(Ye).none;
                  }), Q("click", te, () => de(t(Ae).g)), Q("click", Ie, () => le(t(Ae).g, !0)), Q("click", Be, () => le(t(Ae).g, !1)), k(Mt, At);
                };
                V(Lt, (Mt) => {
                  t(Ye).several && Mt(Ot);
                });
              }
              z(() => N(Kt, t(Ye).says)), k(Se, $e);
            };
            V(Qe, (Se) => {
              t(Ae).label && Se(rt);
            });
          }
          z(() => {
            qe = je(Oe, 1, "panel svelte-1bn1j5r", null, qe, { first: t(Ae).label, last: t(Ae).last }), Ze = Tt(Oe, "", Ze, {
              left: `${t(Ae).x ?? ""}px`,
              width: `${t(Ae).w ?? ""}px`,
              height: `${t(Ae).h ?? ""}px`
            });
          }), k(Fe, Oe);
        });
        var Ue = p(ke, 2);
        it(Ue, 17, () => t(B).tiles, (Fe) => Fe.twin ? `twin ${Fe.x}` : t(u)[Fe.index].s, (Fe, Ae) => {
          var Oe = Jn(), qe = Ge(Oe);
          {
            var Ze = (rt) => {
              var Se = Ef();
              let Ye;
              var $e = f(Se);
              z(() => {
                Ye = Tt(Se, "", Ye, {
                  left: `${t(Ae).x ?? ""}px`,
                  top: `${t(Ae).y ?? ""}px`,
                  width: `${t(Ae).w ?? ""}px`,
                  height: `${t(Ae).h ?? ""}px`
                }), ve($e, "src", `/t/${t(Ae).twin.s ?? ""}.webp`);
              }), k(rt, Se);
            }, Qe = (rt) => {
              const Se = /* @__PURE__ */ j(() => t(u)[t(Ae).index]);
              {
                let Ye = /* @__PURE__ */ j(() => t(L).has(t(Se).s)), $e = /* @__PURE__ */ j(() => t(h) && t(d) === t(Ae).index);
                rf(rt, {
                  get shot() {
                    return t(Se);
                  },
                  get box() {
                    return t(Ae);
                  },
                  get kept() {
                    return t(o)[t(Se).s];
                  },
                  get best() {
                    return t(Ye);
                  },
                  get focused() {
                    return t($e);
                  },
                  onopen: () => $(t(Ae).index),
                  onflip: () => _e([[t(Se), !t(o)[t(Se).s]]]),
                  onmenu: (mt) => {
                    mt.preventDefault(), b(d, t(Ae).index, !0), b(m, { x: mt.clientX, y: mt.clientY, shot: t(Se) });
                  }
                });
              }
            };
            V(qe, (rt) => {
              t(Ae).twin ? rt(Ze) : rt(Qe, -1);
            });
          }
          k(Fe, Oe);
        }), z(() => J = Tt(Le, "", J, {
          top: `${t(B).top ?? ""}px`,
          height: `${t(B).height ?? ""}px`
        })), k(be, Le);
      }, ye = (be) => {
        var Le = Tf();
        let J;
        var ke = f(Le), Ue = p(ke), Fe = f(Ue);
        z(
          (Ae, Oe) => {
            J = Tt(Le, "", J, { top: `${t(B).top ?? ""}px` }), N(ke, `${Ae ?? ""} `), N(Fe, Oe);
          },
          [
            () => Us(t(B).day),
            () => pe(t(B).indices)
          ]
        ), k(be, Le);
      };
      V(C, (be) => {
        t(B).tiles ? be(ne) : be(ye, -1);
      });
    }
    k(O, fe);
  });
  var Je = p(Ne, 2);
  {
    var nt = (O) => {
      var B = Af(), fe = f(B);
      z(() => N(fe, t(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(O, B);
    };
    V(Je, (O) => {
      t(l) && !t(u).length && O(nt);
    });
  }
  var We = p(ze, 2);
  {
    var ft = (O) => {
      var B = Pf(), fe = f(B);
      {
        var C = (rt) => {
          var Se = Rf(), Ye = f(Se);
          z(() => N(Ye, t(i) || r())), k(rt, Se);
        };
        V(fe, (rt) => {
          (t(i) || r()) && rt(C);
        });
      }
      var ne = p(fe, 2), ye = f(ne);
      let be;
      var Le = p(f(ye)), J = f(Le), ke = p(Le, 4);
      let Ue;
      var Fe = f(ke), Ae = p(ye, 2), Oe = p(Ae, 2), qe = p(Oe, 2), Ze = p(qe, 2), Qe = f(Ze);
      $t(ne, (rt) => tn?.(rt)), z(
        (rt, Se, Ye) => {
          be = Tt(ye, "", be, rt), N(J, Se), Ue = je(ke, 1, "svelte-1bn1j5r", null, Ue, { some: t(q).discarding }), N(Fe, Ye), qe.disabled = !t(w).length, Ze.disabled = !t(l), N(Qe, t(D) ? `Add ${t(D)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ot(t(s).length).length ?? ""}ch` }),
          () => ot(t(q).keeping),
          () => ot(t(q).discarding)
        ]
      ), Q("click", Ae, () => b(_, "cancel")), Q("click", Oe, () => b(_, "keys")), Q("click", qe, Ee), Q("click", Ze, () => b(_, "add")), k(O, B);
    };
    V(We, (O) => {
      (t(l) || t(i)) && O(ft);
    });
  }
  var St = p(We, 2);
  {
    var yt = (O) => {
      {
        let B = /* @__PURE__ */ j(() => me(t(m).shot));
        Si(O, {
          get x() {
            return t(m).x;
          },
          get y() {
            return t(m).y;
          },
          get items() {
            return t(B);
          },
          onclose: () => b(m, null)
        });
      }
    };
    V(St, (O) => {
      t(m) && O(yt);
    });
  }
  var Et = p(St, 2);
  {
    var et = (O) => {
      const B = /* @__PURE__ */ j(() => t(R).get(t(u)[t(d)].g));
      {
        let fe = /* @__PURE__ */ j(() => t(L).has(t(u)[t(d)].s));
        wf(O, {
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
            return t(fe);
          },
          get group() {
            return t(B);
          },
          ongo: (C) => ae(t(d) + C),
          onflip: () => _e([
            [
              t(u)[t(d)],
              !t(o)[t(u)[t(d)].s]
            ]
          ]),
          onbest: () => de(t(u)[t(d)].g),
          onclose: () => b(g, !1)
        });
      }
    };
    V(Et, (O) => {
      t(g) && t(u)[t(d)] && O(et);
    });
  }
  var pt = p(Et, 2);
  {
    var at = (O) => {
      {
        let B = /* @__PURE__ */ j(() => t(D) ? `Add ${t(D)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ j(() => t(D) ? `Add ${t(D)}` : "Finish");
        ys(O, {
          get title() {
            return t(B);
          },
          get yes() {
            return t(fe);
          },
          onno: () => b(_, ""),
          onyes: async () => {
            b(_, ""), await re, n.onadd();
          },
          children: (C, ne) => {
            var ye = Cf(), be = f(ye);
            {
              var Le = (Oe) => {
                var qe = rl(), Ze = f(qe);
                z((Qe) => N(Ze, `${Qe ?? ""} will be copied into the library.`), [() => Rn(t(q).bytes)]), k(Oe, qe);
              };
              V(be, (Oe) => {
                t(D) && Oe(Le);
              });
            }
            var J = p(be, 2);
            {
              var ke = (Oe) => {
                var qe = rl(), Ze = f(qe);
                z((Qe) => N(Ze, `The ${Qe ?? ""} discarded will be remembered as turned down.`), [() => ot(t(q).discarding)]), k(Oe, qe);
              };
              V(J, (Oe) => {
                t(q).discarding && Oe(ke);
              });
            }
            var Ue = p(J, 2), Fe = p(f(Ue)), Ae = f(Fe);
            z(
              (Oe) => {
                ve(Fe, "title", n.batch.source), N(Ae, Oe);
              },
              [() => is(n.batch.source)]
            ), k(C, ye);
          },
          $$slots: { default: !0 }
        });
      }
    }, ut = (O) => {
      ys(O, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(_, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (B, fe) => {
          var C = Lf();
          k(B, C);
        },
        $$slots: { default: !0 }
      });
    }, tt = (O) => {
      ys(O, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(_, ""),
        onyes: () => b(_, ""),
        children: (B, fe) => {
          var C = If(), ne = Ge(C);
          it(
            ne,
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
            ([ye, be]) => ye,
            (ye, be) => {
              var Le = /* @__PURE__ */ j(() => Dr(be, 2));
              let J = () => t(Le)[0], ke = () => t(Le)[1];
              var Ue = Of(), Fe = Ge(Ue);
              it(Fe, 20, () => J().split(" "), (qe) => qe, (qe, Ze) => {
                var Qe = Nf(), rt = f(Qe);
                z(() => N(rt, Ze)), k(qe, Qe);
              });
              var Ae = p(Fe, 2), Oe = f(Ae);
              z(() => N(Oe, ke())), k(ye, Ue);
            }
          ), k(B, C);
        },
        $$slots: { default: !0 }
      });
    };
    V(pt, (O) => {
      t(_) === "add" ? O(at) : t(_) === "cancel" ? O(ut, 1) : t(_) === "keys" && O(tt, 2);
    });
  }
  z(() => {
    Pe = Tt(ze, "", Pe, { "padding-top": `${t(M) + 30}px` }), Xe = Tt(Ne, "", Xe, { height: `${t(K).height ?? ""}px` });
  }), ed("y", () => t(x), (O) => b(x, O, !0)), bi("innerHeight", (O) => b(T, O, !0)), Q("pointermove", Ne, De), Rr(Ne, "clientWidth", (O) => b(y, O)), k(e, Ce), wt();
}
Ct(["click", "pointermove"]);
var zf = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Ff = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Bf = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), qf = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Hf(e, n) {
  _t(n, !0);
  let r = se(n, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
  async function u() {
    b(s, (await In.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  En(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const v = (await In.pick()).path;
      v && (b(a, v, !0), await Tr(), t(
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
    b(l, v, !0), b(i, ""), await n.onscan(v), b(l, "");
  }
  bo(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var _ = qf(), w = p(Ge(_), 2);
      it(
        w,
        17,
        () => t(s) ?? [],
        (D) => D.path,
        (D, H) => {
          var P = zf(), W = p(f(P), 2), oe = f(W), ie = f(oe), he = p(oe, 2), re = f(he), ee = p(W, 2), _e = f(ee);
          z(
            (Ee, le) => {
              P.disabled = !!t(l), ve(P, "title", t(H).path), N(ie, t(H).label || "Card"), N(re, `${Ee ?? ""} · ${le ?? ""} on it`), N(_e, t(l) === t(H).path ? "Starting…" : "Find new photos");
            },
            [
              () => is(t(H).path, 40),
              () => Rn(t(H).used)
            ]
          ), Q("click", P, () => h(t(H).path)), k(D, P);
        },
        (D) => {
          var H = Ff(), P = f(H);
          z(() => N(P, t(s) ? "Put a card in and it will show up here." : "")), k(D, H);
        }
      );
      var m = p(w, 2), y = p(f(m), 2), x = f(y);
      Hl(x);
      var T = p(x, 2), M = f(T), R = p(T, 2);
      let L;
      var K = f(R);
      Sn(R, (D) => b(c, D), () => t(c));
      var I = p(m, 2);
      {
        var q = (D) => {
          var H = Bf(), P = f(H);
          z(() => N(P, t(i) || r())), k(D, H);
        };
        V(I, (D) => {
          (t(i) || r()) && D(q);
        });
      }
      z(
        (D, H) => {
          ve(x, "title", t(a)), T.disabled = t(o), N(M, t(o) ? "Choosing…" : "Choose…"), L = je(R, 1, "menu", null, L, D), R.disabled = H, N(K, t(l) && t(l) === t(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: t(a).trim() }),
          () => !t(a).trim() || !!t(l)
        ]
      ), Pt("submit", m, (D) => {
        D.preventDefault(), h(t(a));
      }), mi(x, () => t(a), (D) => b(a, D)), Q("click", T, d), k(v, _);
    },
    $$slots: { default: !0 }
  }), wt();
}
Ct(["click"]);
var Kf = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Yf = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Uf = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Wf = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Gf = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Xf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Vf = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Jf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Zf = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Qf = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function $f(e, n) {
  _t(n, !0);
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
  ], s = /* @__PURE__ */ j(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ j(() => t(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ j(() => t(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ j(() => t(l) ? t(o).indexOf(t(l).step) : 0), c = /* @__PURE__ */ j(() => t(l)?.step === "reading" || t(l)?.step === "copying"), u = (_) => t(c) ? Rn(_) : ot(_), d = /* @__PURE__ */ j(() => t(l)?.total ? Math.min(t(l).done / t(l).total, 1) : null), h = /* @__PURE__ */ j(() => t(d) > 0.05 ? hd(t(l).left) : ""), v = /* @__PURE__ */ j(() => a.filter(([_]) => _ === "new" || n.batch?.counts[_])), g = /* @__PURE__ */ j(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ j(() => n.running === "drop" ? "Cancelling the import…" : t(s) ? "Adding your photos" : "Looking for new photos");
    bo(e, {
      get title() {
        return t(_);
      },
      children: (w, m) => {
        var y = Qf(), x = Ge(y), T = f(x), M = p(x, 2);
        {
          var R = (L) => {
            var K = Zf(), I = Ge(K);
            Hs(I, () => t(i), (Ee) => {
              var le = Kf();
              let de;
              var $ = f(le);
              let me;
              z(
                (ae) => {
                  de = je(le, 1, "track svelte-1p70u5a", null, de, { unknown: n.running && !t(d) }), ve(le, "aria-label", r[t(o)[t(i)]]), ve(le, "aria-valuenow", ae), me = Tt($, "", me, {
                    width: `${(t(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => t(d) === null ? void 0 : Math.round(t(d) * 100)
                ]
              ), k(Ee, le);
            });
            var q = p(I, 2), D = f(q), H = f(D), P = p(D, 2), W = f(P), oe = p(q, 2);
            it(oe, 22, () => t(o), (Ee) => Ee, (Ee, le, de) => {
              var $ = Uf();
              let me;
              var ae = f($), Te = f(ae);
              {
                var Re = (we) => {
                  var ce = Yf();
                  k(we, ce);
                };
                V(Te, (we) => {
                  t(de) < t(i) && we(Re);
                });
              }
              var De = p(ae);
              z(() => {
                ve($, "aria-current", t(de) === t(i) ? "step" : void 0), me = je($, 1, "svelte-1p70u5a", null, me, {
                  done: t(de) < t(i),
                  now: t(de) === t(i),
                  still: !n.running
                }), N(De, ` ${r[le] ?? ""}`);
              }), k(Ee, $);
            });
            var ie = p(oe, 2);
            {
              var he = (Ee) => {
                var le = Gf(), de = f(le), $ = f(de), me = f($), ae = p($), Te = f(ae), Re = p(de, 2);
                it(Re, 17, () => t(v), ([De, we]) => De, (De, we) => {
                  var ce = /* @__PURE__ */ j(() => Dr(t(we), 2));
                  let pe = () => t(ce)[0], Y = () => t(ce)[1];
                  var xe = Wf(), Ce = f(xe), Ke = f(Ce), ze = p(Ce), Pe = f(ze);
                  z(
                    (Ne) => {
                      je(xe, 1, fo(pe()), "svelte-1p70u5a"), N(Ke, Ne), N(Pe, Y());
                    },
                    [
                      () => n.batch?.files ? ot(n.batch.counts[pe()] ?? 0) : "–"
                    ]
                  ), k(De, xe);
                }), z(
                  (De, we) => {
                    N(me, De), N(Te, `found${we ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? ot(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${Rn(n.batch.bytes)}` : ""
                  ]
                ), k(Ee, le);
              };
              V(ie, (Ee) => {
                t(s) || Ee(he);
              });
            }
            var re = p(ie, 2);
            {
              var ee = (Ee) => {
                var le = Xf(), de = p(f(le), 2);
                Q("click", de, function(...$) {
                  n.onstop?.apply(this, $);
                }), k(Ee, le);
              }, _e = (Ee) => {
                var le = Jf(), de = f(le);
                let $;
                var me = f(de), ae = p(de, 2);
                {
                  var Te = (De) => {
                    var we = Vf();
                    Q("click", we, function(...ce) {
                      n.oncancel?.apply(this, ce);
                    }), k(De, we);
                  };
                  V(ae, (De) => {
                    t(s) || De(Te);
                  });
                }
                var Re = p(ae, 2);
                z(
                  (De) => {
                    $ = je(de, 1, "svelte-1p70u5a", null, $, De), N(me, t(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(t(g)) })
                  ]
                ), Q("click", Re, function(...De) {
                  n.oncontinue?.apply(this, De);
                }), k(Ee, le);
              };
              V(re, (Ee) => {
                n.running ? Ee(ee) : Ee(_e, -1);
              });
            }
            z(
              (Ee) => {
                N(H, `${Ee ?? ""} `), N(W, n.running ? t(h) : "");
              },
              [
                () => t(l)?.total ? `${u(t(l).done)} of ${u(t(l).total)}` : ""
              ]
            ), k(L, K);
          };
          V(M, (L) => {
            n.running !== "drop" && L(R);
          });
        }
        z(
          (L) => {
            ve(x, "title", n.batch?.source), N(T, `${L ?? ""} `);
          },
          [
            () => n.batch ? is(n.batch.source, 72) : ""
          ]
        ), k(w, y);
      },
      $$slots: { default: !0 }
    });
  }
  wt();
}
Ct(["click"]);
var ev = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), tv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), nv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function rv(e, n) {
  _t(n, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(xt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ j(() => t(r)?.batch ?? null), i = /* @__PURE__ */ j(() => !t(l) || t(l).phase === "done" && t(o) === t(l).created_at ? "start" : t(l).phase);
  async function c() {
    try {
      b(r, await In.status(), !0), b(a, "");
    } catch (w) {
      b(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await c();
    } catch (m) {
      await c(), b(a, m.message, !0);
    }
  }
  kt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[t(r)?.running], m = { review: "Ready to review", done: "Photos added" }[t(i)];
    document.title = w ? `${w}…` : m ?? "Add photos";
  }), En(() => {
    let w = 0;
    const m = async () => {
      (t(r) === null || t(r).running || !t(a)) && await c(), w = setTimeout(m, t(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(w);
  });
  function d() {
    b(o, t(l).created_at, !0), localStorage.setItem(s, t(o));
  }
  var h = Jn(), v = Ge(h);
  {
    var g = (w) => {
      {
        let m = /* @__PURE__ */ j(() => t(r).error || t(a));
        jf(w, {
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
    }, _ = (w) => {
      var m = nv(), y = Ge(m);
      Oi(y, {});
      var x = p(y, 2), T = f(x);
      {
        var M = (q) => {
          var D = ev(), H = f(D);
          z(() => N(H, t(a) || "Loading…")), k(q, D);
        }, R = (q) => {
          var D = tv();
          k(q, D);
        }, L = (q) => {
          {
            let D = /* @__PURE__ */ j(() => t(a) || t(r).error);
            Hf(q, {
              onscan: (H) => u(() => In.scan(H)),
              get error() {
                return t(D);
              }
            });
          }
        }, K = (q) => {
          qd(q, {
            get batch() {
              return t(l);
            },
            onread: d
          });
        }, I = (q) => {
          {
            let D = /* @__PURE__ */ j(() => t(i) === "start" ? null : t(l)), H = /* @__PURE__ */ j(() => t(a) || t(r).error);
            $f(q, {
              get batch() {
                return t(D);
              },
              get running() {
                return t(r).running;
              },
              get error() {
                return t(H);
              },
              onstop: () => u(In.stop),
              oncontinue: () => u(() => t(i) === "adding" ? In.add() : In.scan()),
              oncancel: () => u(In.drop)
            });
          }
        };
        V(T, (q) => {
          t(r) === null ? q(M) : t(r).ready ? t(i) === "start" && t(r).running !== "scan" ? q(L, 2) : t(i) === "done" && !t(r).running ? q(K, 3) : q(I, -1) : q(R, 1);
        });
      }
      k(w, m);
    };
    V(v, (w) => {
      t(i) === "review" && !t(r).running ? w(g) : w(_, -1);
    });
  }
  k(e, h), wt();
}
const oa = "G:\\photos", al = [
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
      value: n ? `${oa}\\${n}\\${e.key}` : `${oa}\\${e.key}`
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
function Ii(e) {
  const n = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (n <= 0) return "";
  const r = e.slice(0, n), a = oa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function _o(e, n) {
  const r = n.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function av(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const sl = { width: "wide", height: "tall", long_edge: "on the long side" };
function es(e) {
  const { column: n, op: r, value: a } = e;
  if (n in sl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${sl[n]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return n === "dir_segment" ? `Every folder named “${a}”` : n === "dir_under" ? `Everything in ${a}` : n === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function sv(e, n) {
  return typeof e == "string" && typeof n == "string" ? e.toLowerCase() === n.toLowerCase() : e === n;
}
function Di(e, n) {
  if (!n) return null;
  const r = e.find(
    (a) => a.term && a.term.column === n.column && a.term.op === n.op && sv(a.term.value, n.value)
  );
  return r ? r.decision : null;
}
const ja = (e, n = hn, r = hn, a = hn, s = hn) => {
  var o = ov(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  z(
    (g, _) => {
      je(l, 1, fo(n()), "svelte-1vgp6n7"), N(i, r()), N(d, g), N(v, _);
    },
    [
      () => a() === void 0 ? "…" : ot(a()),
      () => a() === void 0 ? "" : Rn(s())
    ]
  ), k(e, o);
};
var ov = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), lv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function iv(e, n) {
  _t(n, !0);
  let r = se(n, "counts", 3, null), a = se(n, "files", 3, null), s = se(n, "filesAt", 3, null), o = se(n, "stale", 3, !1), l = se(n, "busy", 3, !1);
  const i = /* @__PURE__ */ j(() => a() === "loading");
  var c = lv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  ja(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  ja(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = p(u, 2), w = p(f(_), 2), m = f(w);
  let y;
  var x = f(m);
  ja(x, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var T = p(x, 2);
  ja(T, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var M = p(m, 2), R = f(M), L = p(w, 2);
  let K;
  var I = f(L);
  {
    var q = (W) => {
      var oe = Qt("This can take half a minute.");
      k(W, oe);
    }, D = (W) => {
      var oe = Qt("Rules changed since this count. Recounting can take half a minute.");
      k(W, oe);
    }, H = (W) => {
      var oe = Qt();
      z(() => N(oe, `Saved rules only, counted at ${s() ?? ""}.`)), k(W, oe);
    }, P = (W) => {
      var oe = Qt("Not counted yet.");
      k(W, oe);
    };
    V(I, (W) => {
      t(i) ? W(q) : o() ? W(D, 1) : a() ? W(H, 2) : W(P, -1);
    });
  }
  z(() => {
    d = je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = je(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || t(i) }), M.disabled = t(i), N(R, t(i) ? "Counting…" : "Recount"), K = je(L, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), Q("click", M, function(...W) {
    n.onfiles?.apply(this, W);
  }), k(e, c), wt();
}
Ct(["click"]);
let ol = "";
var cv = /* @__PURE__ */ A('<span class="badge"> </span>'), uv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), dv = /* @__PURE__ */ A('<button class="link">Clear</button>'), fv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), vv = /* @__PURE__ */ A('<span class="n"> </span>'), hv = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), pv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), gv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), mv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function bv(e, n) {
  _t(n, !0);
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
    const [L, K] = [
      l[r()[R - 1]?.name],
      l[r()[R].name]
    ];
    return L !== void 0 && K !== void 0 && L !== K;
  };
  let c = /* @__PURE__ */ X(xt(ol)), u = /* @__PURE__ */ X("");
  const d = (R) => a()[R] ?? [], h = /* @__PURE__ */ j(() => r().find((R) => R.name === t(c)) ?? r().find((R) => d(R.name).length > 0) ?? r().find((R) => R.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ j(() => t(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ j(() => (t(h)?.options ?? []).filter((R) => t(v).every((L) => R.label.toLowerCase().includes(L))));
  function _(R) {
    b(c, ol = R, !0), b(u, "");
  }
  function w(R) {
    R.key !== "Escape" || !t(u) || (R.preventDefault(), R.stopPropagation(), b(u, ""));
  }
  function m(R) {
    const L = d(t(h).name);
    s()(t(h).name, L.includes(R) ? L.filter((K) => K !== R) : [...L, R]);
  }
  var y = mv(), x = f(y);
  it(x, 23, r, (R) => R.name, (R, L, K, I) => {
    const q = /* @__PURE__ */ j(() => d(t(L).name).length);
    var D = uv();
    let H;
    var P = f(D), W = f(P), oe = p(P, 2);
    {
      var ie = (he) => {
        var re = cv(), ee = f(re);
        z(() => N(ee, t(q))), k(he, re);
      };
      V(oe, (he) => {
        t(q) && he(ie);
      });
    }
    z(
      (he) => {
        H = je(D, 1, "item kind svelte-19tg5h7", null, H, he), ve(D, "aria-selected", t(L) === t(h)), ve(D, "data-current", t(L) === t(h)), N(W, t(L).title);
      },
      [
        () => ({
          here: t(L) === t(h),
          starts: i(t(K))
        })
      ]
    ), Q("click", D, () => _(t(L).name)), k(R, D);
  });
  var T = p(x, 2);
  {
    var M = (R) => {
      var L = gv(), K = f(L), I = f(K), q = f(I), D = p(I, 2);
      {
        var H = (he) => {
          var re = dv();
          Q("click", re, () => s()(t(h).name, [])), k(he, re);
        }, P = /* @__PURE__ */ j(() => d(t(h).name).length);
        V(D, (he) => {
          t(P) && he(H);
        });
      }
      var W = p(K, 2);
      {
        var oe = (he) => {
          var re = fv();
          z(() => ve(re, "aria-label", `Search ${t(h).title ?? ""}`)), Q("keydown", re, w), mi(re, () => t(u), (ee) => b(u, ee)), k(he, re);
        };
        V(W, (he) => {
          t(h).options.length > o && he(oe);
        });
      }
      var ie = p(W, 2);
      it(
        ie,
        21,
        () => t(g),
        (he) => he.value,
        (he, re) => {
          const ee = /* @__PURE__ */ j(() => d(t(h).name).includes(t(re).value));
          var _e = hv();
          let Ee;
          var le = p(f(_e), 2), de = f(le), $ = p(le, 2);
          {
            var me = (ae) => {
              var Te = vv(), Re = f(Te);
              z((De) => N(Re, De), [() => ot(t(re).count)]), k(ae, Te);
            };
            V($, (ae) => {
              t(re).count !== null && ae(me);
            });
          }
          z(() => {
            Ee = je(_e, 1, "item", null, Ee, { on: t(ee) }), ve(_e, "aria-checked", t(ee)), ve(_e, "title", t(re).label), N(de, t(re).label);
          }), Q("click", _e, () => m(t(re).value)), k(he, _e);
        },
        (he) => {
          var re = pv(), ee = f(re);
          z((_e) => N(ee, _e), [
            () => t(u) ? `Nothing matches “${t(u).trim()}”` : "Nothing here"
          ]), k(he, re);
        }
      ), z(() => {
        ve(L, "aria-label", t(h).title), N(q, t(h).title);
      }), k(R, L);
    };
    V(T, (R) => {
      t(h) && R(M);
    });
  }
  k(e, y), wt();
}
Ct(["click", "keydown"]);
var _v = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function za(e, n) {
  _t(n, !0);
  let r = se(n, "left", 3, 0), a = /* @__PURE__ */ X(null);
  En(() => {
    const i = t(a).querySelector('[data-item][data-current="true"]') ?? t(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = _v();
  let o;
  var l = f(s);
  ls(l, () => n.children), Sn(s, (i) => b(a, i), () => t(a)), $t(s, (i) => tn?.(i)), z(() => {
    ve(s, "aria-label", n.label), o = Tt(s, "", o, { left: `${r() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    ki?.apply(this, i);
  }), Ar(1, s, () => Qa, () => ({ duration: 180 })), Ar(2, s, () => Qa, () => ({ duration: 110 })), k(e, s), wt();
}
Ct(["keydown"]);
const ji = "photos.stack", wo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ks = { on: !0, look: wo[0].value, level: null };
function wv(e) {
  let n = null;
  try {
    n = JSON.parse(e ?? "");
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
  return wv(localStorage.getItem(ji));
}
function ll({ on: e, look: n, level: r }) {
  const a = { on: e, look: n, level: r };
  return localStorage.setItem(ji, JSON.stringify(a)), a;
}
function xv(e, n) {
  return e.level === null || n.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function il(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var kv = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Sv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Ev = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Mv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Tv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Av = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Rv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Pv(e, n) {
  _t(n, !0);
  let r = se(n, "offered", 3, null), a = se(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(n, "none", 3, !1), o = se(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ j(() => r()?.levels ?? []), i = /* @__PURE__ */ j(() => n.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(T) {
    const M = { ...n.stacking, ...T };
    a().photos > 0 ? b(c, M, !0) : o()(M);
  }
  function d(T) {
    T !== t(i) && u({ level: T === r().default ? null : T });
  }
  var h = Rv(), v = f(h), g = p(f(v), 2);
  let _;
  var w = p(v, 2);
  {
    var m = (T) => {
      var M = Tv(), R = Ge(M), L = p(f(R), 2);
      it(L, 21, () => wo, (H) => H.value, (H, P) => {
        var W = kv();
        let oe;
        var ie = f(W), he = p(ie);
        z(() => {
          oe = je(W, 1, "look svelte-qfl0n1", null, oe, { on: n.stacking.look === t(P).value }), ve(W, "aria-checked", n.stacking.look === t(P).value), je(ie, 1, `mini ${t(P).value ?? ""}`, "svelte-qfl0n1"), N(he, ` ${t(P).label ?? ""}`);
        }), Q("click", W, () => o()({ ...n.stacking, look: t(P).value })), k(H, W);
      });
      var K = p(R, 2);
      {
        var I = (H) => {
          var P = Ev(), W = p(f(P), 2);
          it(W, 21, () => t(l), (oe) => oe.value, (oe, ie) => {
            var he = Sv();
            let re;
            var ee = f(he);
            z(() => {
              re = je(he, 1, "segment", null, re, { on: t(ie).value === t(i) }), ve(he, "aria-checked", t(ie).value === t(i)), N(ee, t(ie).label);
            }), Q("click", he, () => d(t(ie).value)), k(oe, he);
          }), k(H, P);
        };
        V(K, (H) => {
          t(l).length && H(I);
        });
      }
      var q = p(K, 2);
      {
        var D = (H) => {
          var P = Mv();
          k(H, P);
        };
        V(q, (H) => {
          s() && H(D);
        });
      }
      k(T, M);
    };
    V(w, (T) => {
      n.stacking.on && T(m);
    });
  }
  var y = p(w, 2);
  {
    var x = (T) => {
      var M = Av(), R = f(M), L = f(R), K = p(R, 2), I = f(K), q = p(I, 2);
      z(
        (D) => N(L, `This clears your selection of ${D ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ot(a().photos)]
      ), Q("click", I, () => b(c, null)), Q("click", q, () => {
        const D = t(c);
        b(c, null), o()(D);
      }), k(T, M);
    };
    V(y, (T) => {
      t(c) && T(x);
    });
  }
  z(() => {
    ve(v, "aria-checked", n.stacking.on), _ = je(g, 1, "switch", null, _, { on: n.stacking.on });
  }), Q("click", v, () => u({ on: !n.stacking.on })), k(e, h), wt();
}
Ct(["click"]);
var Cv = /* @__PURE__ */ A('<span class="badge"> </span>'), Lv = /* @__PURE__ */ A("Filters<!>", 1), Nv = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Iv = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Dv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), jv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), zv = /* @__PURE__ */ A("<div><!> <!></div>"), Fv = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Hv = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Kv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Yv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Uv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Gv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Xv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Vv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Jv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Zv(e, n) {
  _t(n, !0);
  const r = (J, ke = hn, Ue) => {
    let Fe = /* @__PURE__ */ ro(() => vc(Ue?.(), !1));
    var Ae = Nv();
    let Oe;
    var qe = f(Ae);
    {
      var Ze = (Se) => {
        var Ye = Qt();
        z(() => N(Ye, t(le))), k(Se, Ye);
      }, Qe = (Se) => {
        var Ye = Lv(), $e = p(Ge(Ye));
        {
          var mt = (gt) => {
            var Kt = Cv(), Yt = f(Kt);
            z(() => N(Yt, t(de))), k(gt, Kt);
          };
          V($e, (gt) => {
            t(de) && gt(mt);
          });
        }
        k(Se, Ye);
      }, rt = (Se) => {
        var Ye = Qt();
        z(() => N(Ye, i().on ? "Stacks" : "Stacks off")), k(Se, Ye);
      };
      V(qe, (Se) => {
        ke() === "sort" ? Se(Ze) : ke() === "filters" ? Se(Qe, 1) : Se(rt, -1);
      });
    }
    z(() => {
      Oe = je(Ae, 1, "menu svelte-zne36e", null, Oe, { open: t(P) === ke(), on: t(Fe) }), ve(Ae, "aria-expanded", t(P) === ke());
    }), Q("click", Ae, (Se) => ce(ke(), Se)), k(J, Ae);
  };
  let a = se(n, "facets", 3, null), s = se(n, "filters", 19, () => ({})), o = se(n, "sort", 3, "newest"), l = se(n, "dates", 3, null), i = se(n, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = se(n, "total", 3, null), u = se(n, "tiles", 3, null), d = se(n, "stacked", 3, null), h = se(n, "loading", 3, !1), v = se(n, "day", 3, null), g = se(n, "selecting", 3, !1), _ = se(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = se(n, "onfilter", 3, () => {
  }), m = se(n, "onsort", 3, () => {
  }), y = se(n, "ondates", 3, () => {
  }), x = se(n, "onstack", 3, () => {
  }), T = se(n, "onclear", 3, () => {
  }), M = se(n, "onday", 3, () => {
  }), R = se(n, "onleaveday", 3, () => {
  }), L = se(n, "onselecting", 3, () => {
  }), K = se(n, "oncopy", 3, () => {
  }), I = se(n, "ondeselect", 3, () => {
  }), q = se(n, "onstackthese", 3, null), D = se(n, "fixing", 3, !1), H = se(n, "ontriage", 3, () => {
  }), P = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ X(null), oe = /* @__PURE__ */ X(0), ie = /* @__PURE__ */ X(null);
  const he = /* @__PURE__ */ j(() => u() ?? c()), re = /* @__PURE__ */ j(() => i().on ? d() ?? 0 : 0), ee = ({ options: J }) => J.length > 1 || J.length === 1 && J[0].count < a().total, _e = /* @__PURE__ */ j(() => (a()?.dimensions ?? []).filter((J) => ee(J) || s()[J.name]?.length)), Ee = /* @__PURE__ */ j(() => a()?.sorts ?? []), le = /* @__PURE__ */ j(() => t(Ee).find((J) => J.value === o())?.label ?? o()), de = /* @__PURE__ */ j(() => Object.values(s()).reduce((J, ke) => J + ke.length, 0)), $ = /* @__PURE__ */ j(() => t(_e).flatMap((J) => (s()[J.name] ?? []).map((ke) => ({
    dimension: J.name,
    value: ke,
    title: J.title,
    label: J.options.find((Ue) => Ue.value === ke)?.label ?? String(ke)
  }))));
  function me(J) {
    w()(J.dimension, s()[J.dimension].filter((ke) => ke !== J.value));
  }
  let ae = /* @__PURE__ */ X(!1);
  const Te = /* @__PURE__ */ j(() => t(P) === "filters" ? t(ae) : t($).length > 0), Re = { sort: 216, filters: 540, stacks: 304, more: 176 }, De = /* @__PURE__ */ j(() => Math.min(Re[t(P)] ?? 0, t(oe))), we = /* @__PURE__ */ j(() => Math.max(0, Math.min((t(ie)?.offsetLeft ?? 0) - 13, t(oe) - t(De))));
  function ce(J, ke) {
    b(ie, ke.currentTarget, !0), b(ae, t($).length > 0), b(P, t(P) === J ? "" : J, !0);
  }
  function pe() {
    b(P, ""), t(ie)?.focus({ preventScroll: !0 });
  }
  function Y(J) {
    J.key === "Escape" && t(P) && pe();
  }
  function xe(J) {
    t(P) && !J.target.closest(".popover, [aria-haspopup]") && b(P, "");
  }
  function Ce(J) {
    t(P) && !J.target.closest(".popover, [aria-haspopup]") && b(P, "");
  }
  kt(() => {
    v()?.day, b(P, "");
  }), En(() => {
    const J = new ResizeObserver(([ke]) => {
      const Ue = Math.round(ke.borderBoxSize?.[0]?.blockSize ?? ke.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ue + "px");
    });
    return J.observe(t(W)), () => {
      J.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ke = Jv();
  Pt("keydown", an, Y), Pt("pointerdown", an, xe), Pt("focusin", an, Ce);
  var ze = Ge(Ke), Pe = f(ze), Ne = f(Pe);
  let Xe;
  var Je = f(Ne), nt = f(Je), We = f(nt), ft = p(nt, 2), St = f(ft), yt = p(ft, 2);
  {
    var Et = (J) => {
      var ke = Ov(), Ue = p(Ge(ke), 2), Fe = f(Ue), Ae = p(Ue, 2), Oe = f(Ae);
      z(
        (qe) => {
          N(Fe, qe), N(Oe, t(re) === 1 ? "stack" : "stacks");
        },
        [() => ot(t(re))]
      ), k(J, ke);
    };
    V(yt, (J) => {
      t(re) && J(Et);
    });
  }
  $t(Ne, (J) => tn?.(J));
  var et = p(Pe, 2), pt = f(et);
  let at;
  var ut = f(pt);
  {
    var tt = (J) => {
      var ke = Iv(), Ue = Ge(ke), Fe = f(Ue), Ae = p(Ue, 2), Oe = f(Ae), qe = p(Oe, 2), Ze = f(qe), Qe = p(qe, 2), rt = p(Ae, 2), Se = f(rt);
      r(Se, () => "stacks", () => !i().on);
      var Ye = p(Se, 2);
      Zs(Ye, {}), z(
        ($e, mt, gt) => {
          ve(Oe, "title", $e), Oe.disabled = !v().previous, N(Ze, mt), ve(Qe, "title", gt), Qe.disabled = !v().next;
        },
        [
          () => v().previous ? Sr(v().previous) : "No earlier photos",
          () => Sr(v().day),
          () => v().next ? Sr(v().next) : "No later photos"
        ]
      ), Q("click", Fe, () => R()()), Q("click", Oe, () => M()(v().previous)), Q("click", Qe, () => M()(v().next)), k(J, ke);
    }, O = (J) => {
      var ke = Fv(), Ue = Ge(ke), Fe = f(Ue);
      r(Fe, () => "sort");
      var Ae = p(Fe, 2);
      r(Ae, () => "filters", () => t(de) > 0);
      var Oe = p(Ae, 2);
      r(Oe, () => "stacks", () => !i().on);
      var qe = p(Oe, 2);
      let Ze;
      var Qe = p(qe, 2);
      {
        var rt = (gt) => {
          var Kt = zv();
          let Yt;
          var sn = f(Kt);
          it(sn, 17, () => t($), (Mt) => Mt.dimension + " " + Mt.value, (Mt, At) => {
            var te = Dv(), Ie = f(te), Be = f(Ie);
            z(() => {
              ve(te, "title", `${t(At).title ?? ""}: ${t(At).label ?? ""}`), ve(te, "aria-label", `Remove ${t(At).title ?? ""}: ${t(At).label ?? ""}`), N(Be, t(At).label);
            }), Q("click", te, () => me(t(At))), k(Mt, te);
          });
          var Lt = p(sn, 2);
          {
            var Ot = (Mt) => {
              var At = jv();
              Q("click", At, () => T()()), k(Mt, At);
            };
            V(Lt, (Mt) => {
              t($).length > 1 && Mt(Ot);
            });
          }
          z(() => Yt = je(Kt, 1, "chips svelte-zne36e", null, Yt, { waiting: !t(Te) })), k(gt, Kt);
        };
        V(Qe, (gt) => {
          (t($).length || t(Te)) && gt(rt);
        });
      }
      var Se = p(Ue, 2), Ye = f(Se);
      Zs(Ye, {});
      var $e = p(Ye, 2);
      let mt;
      z(() => {
        Ze = je(qe, 1, "menu svelte-zne36e", null, Ze, { on: g() }), ve(qe, "aria-checked", g()), mt = je($e, 1, "menu round svelte-zne36e", null, mt, { open: t(P) === "more" }), ve($e, "aria-expanded", t(P) === "more");
      }), Q("click", qe, () => L()(!g())), Q("click", $e, (gt) => ce("more", gt)), k(J, ke);
    };
    V(ut, (J) => {
      v() ? J(tt) : J(O, -1);
    });
  }
  $t(pt, (J) => tn?.(J));
  var B = p(pt, 2);
  {
    var fe = (J) => {
      za(J, {
        label: "Sort",
        get left() {
          return t(we);
        },
        get width() {
          return t(De);
        },
        children: (ke, Ue) => {
          var Fe = Kv(), Ae = Ge(Fe);
          it(Ae, 23, () => t(Ee), (Ze) => Ze.value, (Ze, Qe, rt) => {
            var Se = Bv();
            let Ye;
            var $e = f(Se), mt = f($e);
            z(() => {
              Ye = je(Se, 1, "item svelte-zne36e", null, Ye, {
                pair: t(rt) > 0 && t(rt) % 2 === 0,
                on: t(Qe).value === o()
              }), ve(Se, "aria-checked", t(Qe).value === o()), ve(Se, "data-current", t(Qe).value === o()), N(mt, t(Qe).label);
            }), Q("click", Se, () => {
              m()(t(Qe).value), pe();
            }), k(Ze, Se);
          });
          var Oe = p(Ae, 2);
          {
            var qe = (Ze) => {
              var Qe = Hv(), rt = p(f(Qe), 2);
              it(rt, 21, () => wi, (Se) => Se.value, (Se, Ye) => {
                var $e = qv();
                let mt;
                var gt = f($e);
                z(() => {
                  mt = je($e, 1, "segment", null, mt, { on: t(Ye).value === l() }), ve($e, "aria-checked", t(Ye).value === l()), N(gt, t(Ye).label);
                }), Q("click", $e, () => y()(t(Ye).value)), k(Se, $e);
              }), k(Ze, Qe);
            };
            V(Oe, (Ze) => {
              l() !== null && Ze(qe);
            });
          }
          k(ke, Fe);
        },
        $$slots: { default: !0 }
      });
    }, C = (J) => {
      za(J, {
        label: "Filters",
        get left() {
          return t(we);
        },
        get width() {
          return t(De);
        },
        children: (ke, Ue) => {
          bv(ke, {
            get dimensions() {
              return t(_e);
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
    }, ne = (J) => {
      za(J, {
        label: "Stacks",
        get left() {
          return t(we);
        },
        get width() {
          return t(De);
        },
        children: (ke, Ue) => {
          {
            let Fe = /* @__PURE__ */ j(() => a()?.stacking), Ae = /* @__PURE__ */ j(() => !h() && c() !== null && c() === u());
            Pv(ke, {
              get stacking() {
                return i();
              },
              get offered() {
                return t(Fe);
              },
              get selected() {
                return _();
              },
              get none() {
                return t(Ae);
              },
              get onstack() {
                return x();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ye = (J) => {
      za(J, {
        label: "More",
        get left() {
          return t(we);
        },
        get width() {
          return t(De);
        },
        children: (ke, Ue) => {
          var Fe = Yv(), Ae = f(Fe), Oe = p(Ae, 2);
          Q("click", Ae, () => location.assign("/add")), Q("click", Oe, () => H()()), k(ke, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    V(B, (J) => {
      t(P) === "sort" ? J(fe) : t(P) === "filters" ? J(C, 1) : t(P) === "stacks" ? J(ne, 2) : t(P) === "more" && J(ye, 3);
    });
  }
  Sn(ze, (J) => b(W, J), () => t(W));
  var be = p(ze, 2);
  {
    var Le = (J) => {
      var ke = Vv(), Ue = f(ke);
      {
        var Fe = (Oe) => {
          var qe = Gv(), Ze = Ge(qe), Qe = f(Ze), rt = f(Qe), Se = p(Qe, 2), Ye = f(Se), $e = p(Se, 2);
          {
            var mt = (Lt) => {
              var Ot = Uv(), Mt = p(Ge(Ot), 2), At = f(Mt), te = p(Mt, 2), Ie = f(te);
              z(
                (Be) => {
                  N(At, Be), N(Ie, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => ot(_().stacks)]
              ), k(Lt, Ot);
            };
            V($e, (Lt) => {
              _().stacks && Lt(mt);
            });
          }
          var gt = p(Ze, 2);
          {
            var Kt = (Lt) => {
              var Ot = Wv();
              z(() => Ot.disabled = D()), Q("click", Ot, () => q()()), k(Lt, Ot);
            };
            V(gt, (Lt) => {
              q() && Lt(Kt);
            });
          }
          var Yt = p(gt, 2), sn = p(Yt, 2);
          z(
            (Lt) => {
              N(rt, Lt), N(Ye, _().photos === 1 ? "photo" : "photos");
            },
            [() => ot(_().photos)]
          ), Q("click", Yt, () => K()()), Q("click", sn, () => I()()), k(Oe, qe);
        }, Ae = (Oe) => {
          var qe = Xv(), Ze = p(Ge(qe), 2);
          Q("click", Ze, () => L()(!1)), k(Oe, qe);
        };
        V(Ue, (Oe) => {
          _().photos ? Oe(Fe) : Oe(Ae, -1);
        });
      }
      $t(ke, (Oe) => tn?.(Oe)), Ar(1, ke, () => $a, () => ({ duration: 180 })), Ar(2, ke, () => $a, () => ({ duration: 120 })), k(J, ke);
    };
    V(be, (J) => {
      g() && !v() && J(Le);
    });
  }
  z(
    (J) => {
      Xe = je(Ne, 1, "glass lifts tally svelte-zne36e", null, Xe, { paired: i().on, loading: h() }), ve(Ne, "aria-busy", h()), N(We, J), N(St, t(he) === 1 ? "photo" : "photos"), at = je(pt, 1, "glass lifts bar svelte-zne36e", null, at, { chipped: t(Te) });
    },
    [() => t(he) === null ? "…" : ot(t(he))]
  ), Rr(et, "clientWidth", (J) => b(oe, J)), k(e, Ke), wt();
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
], cl = "That photo is no longer in the library.", ul = "The file for that photo is not where it should be.", $v = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": cl,
  "/api/reveal 404": cl,
  "/api/reveal 403": ul,
  "/api/reveal 409": ul
};
function eh(e) {
  const n = String(e), [, r, a] = n.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Qv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: $v[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(n) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function th(e) {
  const n = e - 1;
  return n * n * n + 1;
}
function nh(e, { from: n, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = th } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = rh(e), v = e.clientWidth / r.width / h, g = e.clientHeight / r.height / h, _ = n.left + n.width * u, w = n.top + n.height * d, m = r.left + r.width * u, y = r.top + r.height * d, x = (_ - m) * v, T = (w - y) * g, M = n.width / r.width, R = n.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(x * x + T * T)) : o,
    easing: l,
    css: (L, K) => {
      var I = K * x, q = K * T, D = L + K * M, H = L + K * R;
      return `transform: ${c} translate(${I}px, ${q}px) scale(${D}, ${H});`;
    }
  };
}
function rh(e) {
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
function ah(e) {
  const n = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: n.key };
}
function sh(e, n) {
  const r = e.filter((a) => a.id !== n.id).map((a) => a.s);
  return { action: "cover", photos: [n.s], over: r };
}
function oh(e) {
  return { action: "remove", photos: [e.s] };
}
function lh(e, n = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...n] };
}
function ih(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Ft = 4, xn = 220, Qs = 340, ts = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, ch = 3;
function cs(e, n) {
  const r = (n.m?.length ?? 1) - 1;
  return (ts[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function lr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function uh(e, n, r, a, s, o) {
  let l = n;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += lr(e[i]), u += lr(e[i]) * cs(o, e[i]), i++, d = (r - Ft * (i - l - 1) + u) / c, !(d <= xn)); )
      ;
    if (d > xn && !a) break;
    s(l, i, Math.round(d > Qs ? xn : d)), l = i;
  }
  return l;
}
const yo = 28, $s = 34, dh = 24, fh = 160, zi = 300, vh = (e) => Math.min(fh, e * 0.3), hh = 4, dl = 64, us = 8;
function yn(e, n, r) {
  let a = e[n].d ?? "";
  for (let s = n + 1; r && s <= n + us && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ga(e, n, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = n; u < r; u++)
    l += lr(e[u]), i += lr(e[u]) * cs(o, e[u]);
  const c = Ft * (r - n - 1) + (yo - Ft) * (a - 1);
  return (s - c + i) / l;
}
function ph(e) {
  return e > zi ? 2 + 2 * (1 - xn / e) : 0.1 + 3 * (e / xn - 1) ** 2;
}
function fl(e, n, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < n && l < o - 1) break;
      const c = a[l].cost + ph(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function gh(e, n, r, a, s, o, l) {
  const i = a ? e.length : e.length - us, c = (h, v, g) => {
    const _ = g > zi;
    s(h, v, Math.round(_ ? xn : g), _);
  }, u = vh(r);
  let d = n;
  for (; d < i; ) {
    const h = [];
    let v = d, g = !0;
    for (; v < i && v - d < dl; ) {
      const x = yn(e, v, l), T = v > 0 && yn(e, v - 1, l) === x;
      let M = v + 1;
      for (; M < i && yn(e, M, l) === x; ) M++;
      if (T || ga(e, v, M, 1, r, o) < u) break;
      if (M === i && !a) {
        g = !1;
        break;
      }
      h.push({ from: v, to: M }), v = M;
    }
    if (h.length) {
      if (!g || v === i && !a) return d;
      const x = fl(h.length, u, (T, M) => ga(e, h[T].from, h[M - 1].to, M - T, r, o));
      v - d >= dl && v < i && x.length > 2 && (x.length -= 2);
      for (const T of x) c(h[T.from].from, h[T.to - 1].to, T.height);
      d = h[x[x.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const _ = yn(e, d, l);
    let w = d + 1;
    for (; w < i && yn(e, w, l) === _; ) w++;
    let m = 0;
    for (let x = d; x < w; x++) m += lr(e[x]) * xn;
    for (; m > r * hh; ) {
      let x = d + 1;
      for (; x < w && ga(e, d, x, 1, r, o) > xn; ) x++;
      for (c(d, x, ga(e, d, x, 1, r, o)); d < x; d++) m -= lr(e[d]) * xn;
    }
    if (w === i && !a) return d;
    const y = d;
    for (const x of fl(w - y, u, (T, M) => ga(e, y + T, y + M, 1, r, o)))
      c(y + x.from, y + x.to, x.height);
    d = w;
  }
  return d;
}
const ns = 28, Fi = 14;
function mh(e, n, r, a, s, o, l) {
  const i = a ? e.length : e.length - us;
  let c = n;
  for (; c < i; ) {
    let u = c, d = 0, h = r + Ft, v = 1 / 0;
    for (; u < i; ) {
      const g = lr(e[u]);
      if (d += g, h += g * cs(o, e[u]) - Ft, (u === 0 || yn(e, u, l) !== yn(e, u - 1, l)) && (h -= ns + Ft + (u > c ? Fi : 0)), u++, v = h / d, v <= xn) break;
    }
    if (v > xn && !a) break;
    s(c, u, Math.round(v > Qs ? xn : v), v > Qs), c = u;
  }
  return c;
}
function Bi(e, n, r, a, s, o, l = null, i = !1) {
  const c = e[e.length - 1];
  let u = c ? c.top + c.height + Ft : 0;
  return (l ? i ? mh : gh : uh)(n, r, a, s, (v, g, _, w = !1) => {
    const m = [];
    for (let x = v; l && x < g; x++) {
      const T = yn(n, x, l), M = x > 0 ? yn(n, x - 1, l) : void 0;
      T !== M && m.push({ at: x, day: T, month: M === void 0 || T?.slice(0, 7) !== M?.slice(0, 7) });
    }
    const y = m.length && !i ? $s + (v > 0 ? dh : 0) : 0;
    e.push({ top: u + y, height: _, from: v, to: g, lead: y, loose: w, days: m, beside: i }), u += y + _ + Ft;
  }, o, l);
}
function la(e, n, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += ns + Ft + (l > e.from ? Fi : 0) : l > e.from && (o += yo - Ft));
    const i = cs(a, n[l]), c = Math.round(lr(n[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ft;
  }
  return s;
}
function bh(e, n, r, a) {
  if (!e.days.length) return [];
  const s = la(e, n, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - Ft - ns;
    return { ...o, beside: !0, leads: l === 0, x: i, w: ns, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - yo / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - $s, height: $s };
  });
}
function _h(e, n) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= n ? r : Array.from({ length: n }, (a, s) => r[Math.floor((s + 0.5) * r.length / n)]);
}
function eo(e, n) {
  return ts[e] ? _h(n, ts[e].steps.length) : [];
}
function qi(e, n, r, a) {
  const { steps: s, lean: o } = ts[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, h = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + ch * (u + 1) / n) };
  });
}
function Ss(e, n, r, a, s) {
  const o = Yn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of la(c, n, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Yn(e, n, r) {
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
const wh = 25;
function vl(e, n, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = lr(o) * r;
    s + Ft + l > n && (a.push([]), s = -Ft), a.at(-1).push(l), s += Ft + l;
  }
  return a;
}
function hl(e, n, r) {
  if (!e.length || n <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, n / Math.max(...e.map(lr)));
  const o = (d) => {
    const h = vl(e, n, d).length;
    return h * d + Ft * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < wh && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = vl(e, n, a), i = (d) => d.reduce((h, v) => h + v, 0) + Ft * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Ft * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((g) => {
      const _ = {
        x: Math.round(v),
        y: Math.round(u + h * (a + Ft)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + Ft, _;
    });
  });
}
function pl(e, n) {
  if (!e || !n.w || !n.h) return null;
  const r = e.x + e.w / 2 - (n.x + n.w / 2), a = e.y + e.h / 2 - (n.y + n.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / n.w}, ${e.h / n.h})`;
}
function yh(e, n) {
  if (!n || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === n.id);
  return r >= 0 ? r : Math.min(n.at, e.length - 1);
}
const Es = (e) => {
  var n = xh();
  k(e, n);
};
var xh = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), kh = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Sh = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Eh = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Mh = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Th = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Ah = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Rh = /* @__PURE__ */ A("<div><!> <!></div>"), Ph = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ch = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Lh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Oh = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ih = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Dh(e, n) {
  _t(n, !0);
  const r = (te, Ie = hn) => {
    var Be = kh(), dt = Ge(Be), Bt = p(dt, 2);
    let on;
    z(
      (Mn) => {
        ve(dt, "src", `/t/${Ie().s ?? ""}.webp`), ve(Bt, "src", `/d/${Ie().s ?? ""}.webp`), ve(Bt, "decoding", t(ee) >= 0 ? "sync" : "async"), on = je(Bt, 1, "svelte-5g1i2z", null, on, Mn);
      },
      [() => ({ loaded: t(W).has(Ie().id) })]
    ), Pt("load", Bt, () => b(W, new Set(t(W)).add(Ie().id), !0)), k(te, Be);
  };
  let a = se(n, "frames", 19, () => []), s = se(n, "cover", 3, null), o = se(n, "origin", 3, null), l = se(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(n, "caption", 3, async () => null), c = se(n, "onsameday", 3, null), u = se(n, "name", 3, null), d = se(n, "onfix", 3, () => {
  }), h = se(n, "fixing", 3, !1), v = se(n, "still", 3, !1), g = se(n, "back", 3, !1), _ = se(n, "forward", 3, !1), w = se(n, "onstep", 3, () => {
  }), m = se(n, "onreveal", 3, () => {
  }), y = se(n, "onclose", 3, () => {
  }), x = /* @__PURE__ */ X(xt(document.documentElement.clientWidth)), T = /* @__PURE__ */ X(xt(document.documentElement.clientHeight));
  const M = 84, R = 44, L = /* @__PURE__ */ j(() => t(x) < 640), K = /* @__PURE__ */ j(() => t(L) ? 64 : 28), I = /* @__PURE__ */ j(() => t(L) ? 12 : 72), q = /* @__PURE__ */ j(() => a().length > 1), D = /* @__PURE__ */ j(() => t(q) ? `${a().length} photos in this stack` : "One photo"), H = /* @__PURE__ */ j(() => a().findIndex((te) => te.id === s()));
  let P = /* @__PURE__ */ X(null), W = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set()));
  const oe = /* @__PURE__ */ j(() => Math.max(0, t(x) - t(I) * 2)), ie = /* @__PURE__ */ j(() => Math.max(0, t(T) - t(K) - M)), he = /* @__PURE__ */ j(() => hl(a(), t(oe), t(ie)));
  let re = /* @__PURE__ */ X(null);
  const ee = /* @__PURE__ */ j(() => yh(a(), t(re))), _e = /* @__PURE__ */ j(() => t(he).map((te, Ie) => Ie === t(ee) ? hl([a()[Ie]], t(oe), t(ie))[0] : te)), Ee = /* @__PURE__ */ j(() => t(ee) >= 0 ? `${t(ee) + 1} of ${a().length}` : `${a().length} photos`), le = /* @__PURE__ */ j(() => a()[t(ee) >= 0 ? t(ee) : Math.max(0, t(H))]);
  function de(te, Ie, Be) {
    const dt = te.id === s() || Be === t(ee) ? o() : l().get(te.id);
    return dt ? pl(
      {
        x: dt.left - t(I),
        y: dt.top - t(me) - t(K),
        w: dt.width,
        h: dt.height
      },
      Ie
    ) : null;
  }
  let $ = window.scrollY, me = /* @__PURE__ */ X(0);
  kt(() => {
    o(), $ = window.scrollY;
  });
  let ae = /* @__PURE__ */ X(null);
  const Te = /* @__PURE__ */ j(() => t(le)?.id);
  kt(() => {
    const te = t(Te);
    let Ie = !0;
    const Be = setTimeout(
      async () => {
        const dt = await i()(te);
        Ie && b(ae, dt, !0);
      },
      90
    );
    return () => {
      Ie = !1, clearTimeout(Be);
    };
  });
  const Re = 220, De = 110, we = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ce = /* @__PURE__ */ X(null), pe = null, Y = 0;
  const xe = (te) => t(P)?.querySelectorAll(".frame")[te];
  function Ce() {
    pe?.cancel(), pe = null, b(ce, null);
  }
  async function Ke(te, Ie) {
    const Be = t(P).querySelector(".frames").getBoundingClientRect(), dt = xe(te).getBoundingClientRect();
    if (Ce(), b(re, Ie, !0), we() || (b(ce, a()[te].id, !0), await Tr(), !t(
      P
      // closed meanwhile
    ))) return;
    const Bt = {
      x: dt.left - Be.left,
      y: dt.top - Be.top,
      w: dt.width,
      h: dt.height
    }, on = xe(te)?.animate({ transform: [pl(Bt, t(_e)[te]) ?? "none", "none"] }, {
      duration: Re,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!on) return Ce();
    pe = on, on.onfinish = () => pe === on && Ce();
  }
  let ze = !1;
  function Pe(te, Ie) {
    t(yt) || (ze = Ie, Ke(te, { id: a()[te].id, at: te }), t(P).focus({ preventScroll: !0 }));
  }
  async function Ne() {
    const te = t(ee);
    await Ke(te, null), ze && t(P) && xe(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Xe(te) {
    const Ie = t(ee) + te;
    Ie < 0 || Ie >= a().length || (Ce(), b(re, { id: a()[Ie].id, at: Ie }, !0));
  }
  kt(() => {
    t(ee), a().length < 2 && b(re, null), Tr().then(() => {
      document.activeElement === document.body && t(P)?.focus({ preventScroll: !0 });
    });
  });
  const Je = 1600;
  let nt = /* @__PURE__ */ X(!1), We = 0;
  function ft() {
    b(nt, !1), clearTimeout(We), We = setTimeout(() => b(nt, !0), Je);
  }
  const St = 220;
  let yt = /* @__PURE__ */ X(!1), Et = 0;
  function et() {
    t(yt) || (Ce(), b(me, window.scrollY - $), b(yt, !0), Et = setTimeout(y(), St));
  }
  function pt(te, Ie = !1) {
    if (t(yt)) return;
    if (t(ee) < 0) {
      w()(te, Ie);
      return;
    }
    const Be = performance.now();
    Ie && Be - Y < De || (Y = Be, Xe(te));
  }
  function at(te) {
    const Ie = [...t(P).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), Be = Ie.indexOf(document.activeElement), dt = Be >= 0 || document.activeElement === t(P);
    (te.shiftKey ? Be > 0 : dt && Be < Ie.length - 1) || (te.preventDefault(), Ie.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function ut(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        at(te);
        return;
      }
      if (te.key === "Escape") {
        t(ee) >= 0 && !t(yt) ? Ne() : et();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === t(P)) {
        if (te.preventDefault(), te.repeat || !t(q)) return;
        t(ee) >= 0 ? Ne() : Pe(Math.max(0, t(H)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), pt(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function tt(te) {
    te.button !== 0 || !t(P).contains(te.target) || te.target.closest(".frame, .lane, .actions") || et();
  }
  En(() => (t(P)?.focus(), ft(), () => {
    pe?.cancel(), clearTimeout(We), clearTimeout(Et);
  }));
  var O = Ih();
  Pt("keydown", an, ut), Pt("pointerdown", an, tt), Pt("pointermove", an, ft);
  let B;
  Tt(O, "", {}, { "--leave": "220ms" });
  var fe = f(O);
  let C, ne;
  it(fe, 31, a, (te) => te.id, (te, Ie, Be) => {
    var dt = Rh();
    let Bt, on;
    var Mn = f(dt);
    {
      var Cn = (G) => {
        var ue = Sh(), ge = f(ue);
        r(ge, () => t(Ie)), z(() => ve(ue, "aria-label", t(Be) === t(ee) ? "Back to the whole stack" : `Enlarge photo ${t(Be) + 1} of ${a().length}${t(Be) === t(H) ? ", the cover" : ""}`)), Q("click", ue, (He) => t(Be) === t(ee) ? Ne() : Pe(t(Be), He.detail === 0)), k(G, ue);
      }, E = (G) => {
        var ue = Eh(), ge = f(ue);
        r(ge, () => t(Ie)), k(G, ue);
      };
      V(Mn, (G) => {
        t(q) ? G(Cn) : G(E, -1);
      });
    }
    var F = p(Mn, 2);
    {
      var U = (G) => {
        var ue = Ah();
        let ge;
        var He = f(ue);
        {
          var bt = (Ut) => {
            var un = Mh(), _r = f(un);
            Es(_r), k(Ut, un);
          }, qt = (Ut) => {
            var un = Th(), _r = f(un);
            Es(_r), Q("click", un, () => d()("cover", t(Ie))), k(Ut, un);
          };
          V(He, (Ut) => {
            t(Be) === t(H) ? Ut(bt) : Ut(qt, -1);
          });
        }
        var Ht = p(He, 2);
        z(() => ge = je(ue, 1, "tools svelte-5g1i2z", null, ge, {
          small: t(_e)[t(Be)].w < 264,
          tiny: t(_e)[t(Be)].w < 130
        })), Q("click", Ht, () => d()("remove", t(Ie))), k(G, ue);
      };
      V(F, (G) => {
        t(q) && u() && G(U);
      });
    }
    z(
      (G, ue) => {
        Bt = je(dt, 1, "frame svelte-5g1i2z", null, Bt, G), on = Tt(dt, "", on, ue);
      },
      [
        () => ({
          cover: t(Be) === t(H),
          large: t(Be) === t(ee),
          top: t(Ie).id === t(ce),
          flies: t(Be) === t(H) || l().has(t(Ie).id) || t(yt) && t(Be) === t(ee)
        }),
        () => ({
          left: `${t(_e)[t(Be)].x ?? ""}px`,
          top: `${t(_e)[t(Be)].y ?? ""}px`,
          width: `${t(_e)[t(Be)].w ?? ""}px`,
          height: `${t(_e)[t(Be)].h ?? ""}px`,
          "--flight": de(t(Ie), t(_e)[t(Be)], t(Be))
        })
      ]
    ), Yu(dt, () => nh, () => ({ duration: t(ee) >= 0 || we() ? 0 : 220 })), k(te, dt);
  });
  var ye = p(fe, 2);
  let be;
  var Le = f(ye);
  {
    var J = (te) => {
      var Ie = Ph(), Be = f(Ie);
      z(() => N(Be, t(Ee))), k(te, Ie);
    };
    V(Le, (te) => {
      t(q) && te(J);
    });
  }
  var ke = p(Le, 2), Ue = f(ke), Fe = p(ke, 2);
  {
    var Ae = (te) => {
      var Ie = Ch(), Be = Ge(Ie);
      let dt;
      var Bt = f(Be);
      Es(Bt);
      var on = p(Bt, 1, !0), Mn = p(Be, 2), Cn = f(Mn);
      z(() => {
        dt = je(Be, 1, "crown svelte-5g1i2z", null, dt, { on: t(ee) === t(H) }), ve(Be, "aria-disabled", t(ee) === t(H)), N(on, t(ee) === t(H) ? "Cover" : "Make cover"), N(Cn, t(L) ? "Take out" : "Take out of stack");
      }), Q("click", Be, () => t(ee) !== t(H) && d()("cover", t(le))), Q("click", Mn, () => d()("remove", t(le))), k(te, Ie);
    }, Oe = (te) => {
      var Ie = Lh(), Be = p(f(Ie)), dt = f(Be);
      z(
        (Bt) => {
          Ie.disabled = !t(ae)?.day, N(dt, Bt);
        },
        [() => t(ae)?.day ? ot(t(ae).count) : ""]
      ), Q("click", Ie, () => c()(s())), k(te, Ie);
    };
    V(Fe, (te) => {
      t(ee) >= 0 && u() ? te(Ae) : c() && te(Oe, 1);
    });
  }
  var qe = p(Fe, 2);
  {
    var Ze = (te) => {
      var Ie = Nh();
      z(() => ve(Ie, "title", t(q) && t(ee) < 0 ? "Show the cover in its folder" : null)), Q("click", Ie, () => m()(t(le))), k(te, Ie);
    };
    V(qe, (te) => {
      t(L) && t(ee) >= 0 || te(Ze);
    });
  }
  var Qe = p(qe, 2);
  {
    var rt = (te) => {
      var Ie = Oh(), Be = f(Ie);
      z(() => N(Be, t(q) ? "Reset stack" : "Put back in stack")), Q("click", Ie, () => d()("reset")), k(te, Ie);
    }, Se = /* @__PURE__ */ j(() => t(ee) < 0 && u() && (t(q) || ih(u())));
    V(Qe, (te) => {
      t(Se) && te(rt);
    });
  }
  $t(ye, (te) => tn?.(te));
  var Ye = p(ye, 2);
  let $e, mt;
  var gt = f(Ye);
  $t(gt, (te) => tn?.(te));
  var Kt = p(Ye, 2);
  let Yt, sn;
  var Lt = f(Kt);
  $t(Lt, (te) => tn?.(te));
  var Ot = p(Kt, 2);
  let Mt;
  var At = f(Ot);
  $t(At, (te) => tn?.(te)), Sn(O, (te) => b(P, te), () => t(P)), z(
    (te) => {
      B = je(O, 1, "glass pane svelte-5g1i2z", null, B, {
        resting: t(nt),
        leaving: t(yt),
        still: v(),
        fixing: h()
      }), ve(O, "aria-label", t(D)), C = je(fe, 1, "frames svelte-5g1i2z", null, C, { one: t(ee) >= 0, moving: t(ce) !== null }), ne = Tt(fe, "", ne, { inset: `${t(K) ?? ""}px ${t(I) ?? ""}px 84px` }), be = je(ye, 1, "glass actions svelte-5g1i2z", null, be, { narrow: t(L) }), N(Ue, te), $e = je(Ye, 1, "lane svelte-5g1i2z", null, $e, { narrow: t(L) }), mt = Tt(Ye, "", mt, {
        width: "44px",
        left: `${(t(L) ? t(I) : (t(I) - R) / 2) ?? ""}px`
      }), ve(gt, "title", `${t(ee) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(gt, "aria-label", t(ee) >= 0 ? "Previous in this stack" : "Previous"), gt.disabled = t(ee) >= 0 ? t(ee) === 0 : !g(), Yt = je(Kt, 1, "lane svelte-5g1i2z", null, Yt, { narrow: t(L) }), sn = Tt(Kt, "", sn, {
        width: "44px",
        right: `${(t(L) ? t(I) : (t(I) - R) / 2) ?? ""}px`
      }), ve(Lt, "title", `${t(ee) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(Lt, "aria-label", t(ee) >= 0 ? "Next in this stack" : "Next"), Lt.disabled = t(ee) >= 0 ? t(ee) === a().length - 1 : !_(), Mt = Tt(Ot, "", Mt, {
        width: "44px",
        right: `${(t(L) ? t(I) : (t(I) - R) / 2) ?? ""}px`
      }), ve(At, "title", t(ee) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => t(ae)?.day ? Sr(t(ae).day, t(L) ? "short" : "long") : ""
    ]
  ), Q("click", gt, () => pt(-1)), Q("click", Lt, () => pt(1)), Q("click", At, et), Rr(O, "clientWidth", (te) => b(x, te)), Rr(O, "clientHeight", (te) => b(T, te)), k(e, O), wt();
}
Ct(["click"]);
var jh = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), zh = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Fh = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Bh = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function qh(e, n) {
  _t(n, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await It.probe(), !0);
    } catch (v) {
      b(s, String(v), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Bh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = jh(), _ = f(g);
      z(() => N(_, t(s))), k(v, g);
    }, h = (v) => {
      var g = Jn(), _ = Ge(g);
      {
        var w = (y) => {
          var x = zh(), T = f(x);
          z(
            (M) => N(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${M ?? ""}.`),
            [() => t(r).formats.join(" ")]
          ), k(y, x);
        }, m = (y) => {
          var x = Fh(), T = f(x), M = f(T), R = p(T, 2), L = f(R);
          z(
            (K) => {
              N(M, K), N(L, t(r).command);
            },
            [() => ot(t(r).worklist)]
          ), k(y, x);
        };
        V(_, (y) => {
          t(r).worklist === 0 ? y(w) : y(m, -1);
        });
      }
      k(v, g);
    };
    V(u, (v) => {
      t(s) ? v(d) : t(r) && v(h, 1);
    });
  }
  z(() => {
    i.disabled = t(a), N(c, t(a) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), k(e, l), wt();
}
Ct(["click"]);
var Hh = /* @__PURE__ */ A("<button> </button>"), Kh = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Yh = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), Uh = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Wh = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Gh = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), Xh = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Vh = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Jh = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Zh = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Qh(e, n) {
  _t(n, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ j(() => t(a)?.state === "running"), u = /* @__PURE__ */ j(() => t(a)?.snapshot ? t(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ j(() => t(a)?.steps.find(($) => $.state === "failed"));
  kt(() => {
    t(l) && (t(s) && !t(l).open ? t(l).showModal() : !t(s) && t(l).open && t(l).close());
  });
  async function h() {
    try {
      const $ = await It.rebuildStatus();
      b(a, $, !0), b(o, null), $.state === "done" && $.started_at !== t(i) && (b(i, $.started_at, !0), n.oncomplete?.());
    } catch ($) {
      b(o, String($), !0);
    }
  }
  En(() => {
    h();
  }), kt(() => {
    if (!t(c)) return;
    const $ = setInterval(h, 700);
    return () => clearInterval($);
  });
  async function v() {
    b(s, !0), b(o, null);
    try {
      b(a, await It.rebuild(), !0);
    } catch ($) {
      b(o, String($), !0);
    }
  }
  var g = Zh(), _ = Ge(g), w = f(_), m = f(w), y = p(w, 2);
  {
    var x = ($) => {
      var me = Hh();
      let ae;
      var Te = f(me);
      z(() => {
        ae = je(me, 1, "link svelte-1xjbga", null, ae, { bad: t(a).state === "failed" }), N(Te, t(c) ? "Show progress" : t(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", me, () => b(s, !0)), k($, me);
    };
    V(y, ($) => {
      t(a) && t(a).state !== "idle" && $(x);
    });
  }
  var T = p(_, 2), M = f(T), R = f(M), L = f(R), K = p(R, 2);
  {
    var I = ($) => {
      var me = Kh(), ae = f(me);
      z(() => N(ae, t(o))), k($, me);
    };
    V(K, ($) => {
      t(o) && $(I);
    });
  }
  var q = p(K, 2), D = f(q);
  {
    var H = ($) => {
      var me = Qt();
      z(() => N(me, `${t(d) ? `Stopped at “${r[t(d).name] ?? t(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k($, me);
    }, P = ($) => {
      var me = Qt("The grid now matches your rules.");
      k($, me);
    }, W = ($) => {
      var me = Qt("This can take a few minutes. You can close this and it carries on.");
      k($, me);
    };
    V(D, ($) => {
      t(a)?.state === "failed" ? $(H) : t(a)?.state === "done" ? $(P, 1) : t(c) && $(W, 2);
    });
  }
  var oe = p(q, 2);
  {
    var ie = ($) => {
      var me = Yh(), ae = f(me);
      z(() => N(ae, t(a).error)), k($, me);
    };
    V(oe, ($) => {
      t(a)?.state === "failed" && $(ie);
    });
  }
  var he = p(oe, 2);
  it(he, 21, () => t(a)?.steps ?? [], Wn, ($, me) => {
    var ae = Vh(), Te = f(ae), Re = f(Te), De = f(Re);
    {
      var we = (Je) => {
        var nt = Uh();
        k(Je, nt);
      }, ce = (Je) => {
        var nt = Wh();
        k(Je, nt);
      }, pe = (Je) => {
        var nt = Gh();
        z(() => ve(nt, "r", t(me).state === "running" ? 4 : 2)), k(Je, nt);
      };
      V(De, (Je) => {
        t(me).state === "done" ? Je(we) : t(me).state === "failed" ? Je(ce, 1) : Je(pe, -1);
      });
    }
    var Y = p(Te, 2), xe = f(Y), Ce = p(xe), Ke = f(Ce), ze = p(Y, 2), Pe = f(ze), Ne = p(ze, 2);
    {
      var Xe = (Je) => {
        var nt = Xh(), We = p(f(nt), 2), ft = f(We);
        z(
          (St) => {
            nt.open = t(me).state === "failed", N(ft, St);
          },
          [() => t(me).log.join(`
`)]
        ), k(Je, nt);
      };
      V(Ne, (Je) => {
        t(me).log.length && Je(Xe);
      });
    }
    z(() => {
      je(ae, 1, fo(t(me).state), "svelte-1xjbga"), N(xe, r[t(me).name] ?? t(me).name), N(Ke, `, ${t(me).state ?? ""}`), N(Pe, t(me).seconds === null ? "" : t(me).seconds + " s");
    }), k($, ae);
  });
  var re = p(he, 2);
  {
    var ee = ($) => {
      var me = Jh(), ae = p(f(me), 6), Te = f(ae);
      z(() => N(Te, `python -m photolib.restore_state ${t(u) ?? ""}`)), k($, me);
    };
    V(re, ($) => {
      t(u) && $(ee);
    });
  }
  var _e = p(re, 2), Ee = f(_e), le = f(Ee), de = p(Ee, 2);
  Hl(de), Sn(T, ($) => b(l, $), () => t(l)), z(() => {
    w.disabled = t(c), N(m, t(c) ? "Applying…" : "Apply to grid"), N(L, t(a)?.state === "done" ? "Applied" : t(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(le, `${t(a)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", w, v), Pt("close", T, () => b(s, !1)), Q("click", T, ($) => $.target === t(l) && b(s, !1)), Q("click", de, () => b(s, !1)), k(e, g), wt();
}
Ct(["click"]);
var $h = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), gl = /* @__PURE__ */ A("<option> </option>"), ep = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), tp = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function np(e, n) {
  _t(n, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ j(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ j(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ j(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ j(() => {
    if (!s())
      return o() ? "Counting…" : t(g) ? "Excludes these files." : "Keeps these files.";
    const M = s().candidate_excluded_paths - s().excluded_paths, R = Rn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!M) return "Changes nothing with your current rules.";
    const L = `${ot(Math.abs(M))} ${Math.abs(M) === 1 ? "file" : "files"} (${R})`;
    return M > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function w(M, R) {
    const L = { ...r(), [M]: R };
    if (M === "column") {
      const K = i[R] ?? ["="];
      K.includes(L.op) || (L.op = K[0]), L.value = d.has(R) ? 0 : "";
    }
    M === "op" && R === "is null" && (L.value = null), M === "value" && d.has(L.column) && (L.value = Number(R) || 0), n.onedit(L);
  }
  var m = Jn(), y = Ge(m);
  {
    var x = (M) => {
      var R = $h(), L = f(R), K = f(L), I = p(L, 2);
      z((q) => N(K, `Showing ${q ?? ""}.`), [() => es(r()).toLowerCase()]), Q("click", I, function(...q) {
        n.onclear?.apply(this, q);
      }), k(M, R);
    }, T = (M) => {
      var R = tp(), L = f(R), K = f(L), I = f(K);
      I.value = I.__value = "exclude";
      var q = p(I);
      q.value = q.__value = "include";
      var D;
      Da(K);
      var H = p(K, 2);
      it(H, 21, () => l, Wn, (ce, pe) => {
        var Y = gl(), xe = f(Y), Ce = {};
        z(() => {
          N(xe, c[t(pe)]), Ce !== (Ce = t(pe)) && (Y.value = (Y.__value = t(pe)) ?? "");
        }), k(ce, Y);
      });
      var P;
      Da(H);
      var W = p(H, 2);
      it(W, 21, () => t(h), Wn, (ce, pe) => {
        var Y = gl(), xe = f(Y), Ce = {};
        z(() => {
          N(xe, u[t(pe)]), Ce !== (Ce = t(pe)) && (Y.value = (Y.__value = t(pe)) ?? "");
        }), k(ce, Y);
      });
      var oe;
      Da(W);
      var ie = p(W, 2);
      {
        var he = (ce) => {
          var pe = ep();
          z(() => Xr(pe, r().value ?? "")), Q("input", pe, (Y) => w("value", Y.currentTarget.value)), k(ce, pe);
        };
        V(ie, (ce) => {
          t(v) && ce(he);
        });
      }
      var re = p(ie, 2), ee = f(re);
      ee.value = ee.__value = "end";
      var _e = p(ee);
      _e.value = _e.__value = "0";
      var Ee;
      Da(re);
      var le = p(L, 2), de = f(le), $ = f(de), me = f($), ae = p($, 2), Te = f(ae), Re = p(de, 2), De = f(Re), we = p(Re, 2);
      z(
        (ce, pe, Y) => {
          D !== (D = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", wa(K, r().decision ?? "exclude")), P !== (P = r().column) && (H.value = (H.__value = r().column) ?? "", wa(H, r().column)), oe !== (oe = r().op) && (W.value = (W.__value = r().op) ?? "", wa(W, r().op)), Ee !== (Ee = ce) && (re.value = (re.__value = ce) ?? "", wa(re, ce)), N(me, t(_)), ve(ae, "title", pe), N(Te, Y), Re.disabled = a(), N(De, a() ? "Saving…" : t(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => av(r()),
          () => es(r())
        ]
      ), Q("change", K, (ce) => w("decision", ce.currentTarget.value)), Q("change", H, (ce) => w("column", ce.currentTarget.value)), Q("change", W, (ce) => w("op", ce.currentTarget.value)), Q("change", re, (ce) => w("at", ce.currentTarget.value)), Q("click", Re, function(...ce) {
        n.onconfirm?.apply(this, ce);
      }), Q("click", we, function(...ce) {
        n.onclear?.apply(this, ce);
      }), k(M, R);
    };
    V(y, (M) => {
      r() && n.screen.rule === !1 ? M(x) : r() && M(T, 1);
    });
  }
  k(e, m), wt();
}
Ct(["click", "change", "input"]);
var rp = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), ap = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), sp = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), op = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function lp(e, n) {
  _t(n, !0);
  let r = se(n, "rules", 19, () => []), a = se(n, "unmatched", 3, null), s = se(n, "busy", 3, !1);
  var o = op(), l = f(o), i = p(f(l));
  {
    var c = (w) => {
      var m = rp(), y = f(m);
      z(() => N(y, r().length)), k(w, m);
    };
    V(i, (w) => {
      r().length && w(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  it(v, 19, r, (w) => w.id, (w, m, y) => {
    var x = ap(), T = f(x), M = f(T), R = p(T, 2), L = f(R), K = p(R, 2);
    let I;
    var q = f(K), D = p(K, 2), H = f(D), P = p(D, 2), W = f(P), oe = p(W, 2), ie = p(oe, 2);
    z(
      (he, re, ee) => {
        N(M, t(y) + 1), ve(R, "title", t(m).predicate), N(L, he), I = je(K, 1, "dec svelte-aof9c2", null, I, { exclude: t(m).decision === "exclude" }), N(q, t(m).decision === "exclude" ? "Exclude" : "Keep"), N(H, `${re ?? ""} files · ${ee ?? ""}`), W.disabled = s() || t(y) === 0, ve(W, "aria-label", `Move rule ${t(y) + 1} up`), oe.disabled = s() || t(y) === r().length - 1, ve(oe, "aria-label", `Move rule ${t(y) + 1} down`), ie.disabled = s(), ve(ie, "aria-label", `Delete rule ${t(y) + 1}`);
      },
      [
        () => es(t(m).term),
        () => ot(t(m).paths),
        () => Rn(t(m).bytes)
      ]
    ), Q("click", W, () => n.onmove(t(m), t(y) - 1)), Q("click", oe, () => n.onmove(t(m), t(y) + 1)), Q("click", ie, () => n.ondelete(t(m))), k(w, x);
  });
  var g = p(v, 2);
  {
    var _ = (w) => {
      var m = sp(), y = p(f(m), 6), x = f(y);
      z((T, M) => N(x, `${T ?? ""} files · ${M ?? ""}`), [
        () => ot(a().paths),
        () => Rn(a().bytes)
      ]), k(w, m);
    };
    V(g, (w) => {
      a() && w(_);
    });
  }
  z(() => N(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), wt();
}
Ct(["click"]);
function rs(e) {
  return e.k ?? e.s;
}
function Wr(e) {
  const n = e.m ?? [e];
  return {
    key: rs(e),
    ids: n.map((r) => r.id),
    shas: n.map((r) => r.s)
  };
}
function ip(e, n) {
  const r = new Map(n.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || cp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function cp(e, n) {
  return e.length === n.length && e.every((r, a) => r === n[a]);
}
function ml(e, n) {
  const r = e.filter((a) => a.key !== n.key);
  return r.length === e.length ? [...e, n] : r;
}
function Ms(e, n, r) {
  if (!r) {
    const s = new Set(n.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...n.filter((s) => !a.has(s.key))];
}
function up(e) {
  return {
    stacks: e.filter((n) => n.ids.length > 1).length,
    photos: e.reduce((n, r) => n + r.ids.length, 0)
  };
}
function dp(e) {
  const n = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Hi(e.stacking)} sort=${e.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Hi(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function fp(e, n) {
  const r = n.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return dp(e) + `
` + r;
}
function vp() {
  let e = [], n = [], r = 0, a = 0, s = "plain", o = null, l = !1;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, c, u, d, h = null, v = !1) {
      (!(c === a && u === s && h === o && v === l) || i[0] !== e[0] || i.length < r) && (n = [], r = 0, a = c, s = u, o = h, l = v), e = i, !(a <= 0) && (r = Bi(n, e, r, a, d, s, o, l));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const c = Yn(n, i, i);
      return c ? yn(e, n[c[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (i) => (i.days ?? []).filter((c) => c.month).map((c) => ({ day: c.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => n[Ki(n, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const c = Yn(n, i, i);
      if (!c) return -1;
      const u = n[c[0]];
      return (u.top < i ? n[c[0] + 1] ?? u : u).from;
    },
    step: (i, c, u, d) => hp({ rows: n, items: e, width: a, look: s }, i, c, u, d)
  };
}
function Ki(e, n) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= n ? r = s + 1 : a = s;
  }
  return r;
}
function hp({ rows: e, items: n, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ki(e, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const v = la(e[d], n, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: g };
  const _ = (y) => Math.max(y.x - g, g - y.x - y.w, 0);
  return { at: la(e[h], n, r, a).reduce(
    (y, x) => _(x) < _(y) ? x : y
  ).index, goal: g };
  function m(y) {
    return Yn(e, y, y)[0];
  }
}
function pp(e, n, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: m }, y) => {
    if (!w) return;
    const x = w.slice(0, 4);
    s.at(-1)?.year !== x && s.push({ year: x, held: [] }), s.at(-1).held.push({ day: w, top: m, end: Math.max(m, Math.min(n, e[y + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const h = d ? s.find((w) => w.year === a) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - v) / 2));
  return { rungs: s.map((w) => {
    const m = { year: w.year, y: g, tall: u + (w === h ? 12 * c : 0), slots: Array(12).fill(null) }, y = w === h ? c : Math.max(0, u - c) / 12;
    for (const x of w.held) {
      const T = Number(x.day.slice(5, 7)) - 1, M = l ? 11 - T : T;
      m.slots[M] = { ...x, y: g + c + M * y, tall: y };
    }
    return g += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function Ts({ rungs: e }, n) {
  const a = (e.filter((l) => l.y <= n).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var gp = /* @__PURE__ */ A("<b> </b>"), mp = /* @__PURE__ */ A("<div><span> </span> <!></div>"), bp = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function _p(e, n) {
  _t(n, !0);
  let r = se(n, "months", 19, () => []), a = se(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ X(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ X(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ X(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ X(!1), u = /* @__PURE__ */ X(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ X(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ j(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ j(() => pp(r(), t(h), t(l), t(d))), g = /* @__PURE__ */ j(() => t(v).rungs), _ = /* @__PURE__ */ j(() => t(i) === null || !t(g).length ? null : Ts(t(v), t(i))), w = /* @__PURE__ */ j(() => {
    const H = Array.from({ length: 12 }, (P, W) => ld(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return t(v).newest ? H.reverse() : H;
  });
  kt(() => {
    const H = t(o)?.slice(0, 4);
    if (t(c) || !H) return;
    const P = setTimeout(() => b(d, H, !0), s);
    return () => clearTimeout(P);
  });
  let m = null;
  kt(() => {
    a() || !r().length || (m = null, Zt(x));
  });
  function y({ day: H, top: P }) {
    window.scrollTo(0, P), m = { day: H, y: window.scrollY }, x();
  }
  function x() {
    m?.y !== window.scrollY && (m = null);
    const H = m ? m.day : n.dayAt(window.scrollY);
    H !== void 0 && H?.slice(0, 7) !== t(o)?.slice(0, 7) && b(o, H, !0), t(o) && b(d, t(d) ?? t(o).slice(0, 4), !0);
  }
  kt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), En(() => (window.addEventListener("scroll", x, { passive: !0 }), () => window.removeEventListener("scroll", x)));
  const T = (H) => Math.max(0, Math.min(t(l), H.clientY - H.currentTarget.getBoundingClientRect().top));
  function M(H) {
    H.button !== 0 || !t(g).length || (H.preventDefault(), H.currentTarget.setPointerCapture(H.pointerId), b(c, !0), b(i, T(H), !0), y(Ts(t(v), t(i))));
  }
  function R(H) {
    const P = t(i);
    b(i, T(H), !0), t(c) && t(i) !== P && y(Ts(t(v), t(i)));
  }
  function L(H) {
    b(c, !1), b(i, null), H.pointerType !== "mouse" && b(u, !1);
  }
  function K() {
    t(c) || (b(u, !1), b(i, null));
  }
  var I = bp();
  let q, D;
  it(I, 21, () => r().length > 1 ? t(g) : [], (H) => H.year, (H, P) => {
    const W = /* @__PURE__ */ j(() => t(o)?.startsWith(t(P).year));
    var oe = mp();
    let ie, he;
    var re = f(oe);
    let ee;
    var _e = f(re), Ee = p(re, 2);
    it(Ee, 17, () => t(P).slots, Wn, (le, de, $) => {
      var me = gp();
      let ae;
      Tt(me, "", {}, { "--slot": $ + 1 });
      var Te = f(me);
      z(
        (Re) => {
          ae = je(me, 1, "svelte-13u5rpl", null, ae, Re), N(Te, t(de) ? t(w)[$] : "");
        },
        [
          () => ({
            none: !t(de),
            here: t(W) && t(de)?.day.startsWith(t(o).slice(0, 7)),
            aim: t(de) && t(de).day === t(_)?.day
          })
        ]
      ), k(le, me);
    }), z(
      (le, de) => {
        ie = je(oe, 1, "rung svelte-13u5rpl", null, ie, { open: t(v).named && t(P).year === t(d) }), he = Tt(oe, "", he, { "--y": `${t(P).y ?? ""}px` }), ee = je(re, 1, "svelte-13u5rpl", null, ee, le), N(_e, de);
      },
      [
        () => ({
          here: t(W),
          aim: t(_)?.day.startsWith(t(P).year)
        }),
        () => t(P).year.slice(2)
      ]
    ), k(H, oe);
  }), z(() => {
    q = je(I, 1, "edge svelte-13u5rpl", null, q, { using: t(u) }), ve(I, "hidden", a()), D = Tt(I, "", D, { "--pitch": `${t(v).pitch ?? ""}px` });
  }), Pt("pointerenter", I, () => b(u, !0)), Q("pointerdown", I, M), Q("pointermove", I, R), Q("pointerup", I, L), Pt("pointercancel", I, L), Pt("pointerleave", I, K), Rr(I, "clientHeight", (H) => b(l, H)), k(e, I), wt();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const Zr = 256, bl = Zr * Zr / 2, Gr = 256, wp = 128, yp = 64, _l = 2, xp = 2, kp = 5e3, Sp = 8, Ep = 16, Mp = 4, Tp = 5, wl = 1, As = 13, Ap = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Rp = 3, Pp = 12, Cp = `#version 300 es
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
}`, Lp = `#version 300 es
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
function Np(e, n, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = n / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Op(e, n, r, a, s) {
  const o = s ? r - n * (1 + wl) : n * wl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Ip(e) {
  const n = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Cp], [e.FRAGMENT_SHADER, Lp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(n, s);
  }
  return e.linkProgram(n), e.getProgramParameter(n, e.LINK_STATUS) ? n : null;
}
function Dp(e, n) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Ip(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, _ = !1, w = !1;
  a.useProgram(o);
  const m = (we) => a.getUniformLocation(o, we), y = m("size"), x = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const we of [0, 1, 2, 3])
    a.enableVertexAttribArray(we), a.vertexAttribDivisor(we, 1);
  a.enable(a.BLEND);
  const T = [];
  let M = 0, R = !1, L = 0, K = 0;
  function I() {
    for (; !w && !_ && !R && M < _l && M + T.length < _l + xp; ) {
      const we = n.next(yp);
      if (!we.length) break;
      for (const ce of we) d.add(ce);
      D(we);
    }
    w || M || T.length || (h.size && !_ && !K && L < Sp && (K = setTimeout(q, kp * 2 ** Math.min(L++, 4))), n.idle());
  }
  function q() {
    clearTimeout(K), K = 0, R = !1;
    for (const we of h) d.delete(we);
    h.clear(), I();
  }
  async function D(we) {
    M++;
    try {
      const ce = await fetch("/g?s=" + we.join("."));
      if (!ce.ok) throw new Error(String(ce.status));
      const pe = new Uint8Array(await ce.arrayBuffer()), Y = we.filter((xe, Ce) => pe[Ce] === 1);
      Y.length && (T.push({ hashes: Y, data: pe.subarray(we.length) }), L = 0), we.forEach((xe, Ce) => pe[Ce] === 1 || h.add(xe));
    } catch {
      for (const ce of we) h.add(ce);
      R = !0;
    }
    M--, !w && (T.length && W(), I());
  }
  const H = [];
  let P = 0;
  function W() {
    !P && !w && (P = requestAnimationFrame(oe));
  }
  function oe() {
    if (P = 0, w) return;
    for (; H.length && a.getSyncParameter(H[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(H.shift());
    const we = performance.now() + 2;
    let ce = !1;
    for (; T.length && !_ && H.length < Mp && performance.now() < we; ) {
      const pe = T[0], Y = g % Gr;
      if (Y === 0 && !ie()) break;
      const xe = Math.min(Ep, pe.hashes.length, Gr - Y);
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
        pe.data.subarray(0, xe * bl)
      );
      for (const Ce of pe.hashes.splice(0, xe))
        u.set(Ce, g++), le.has(Ce) && (de = !0);
      pe.data = pe.data.subarray(xe * bl), pe.hashes.length || T.shift(), H.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), ce = !0;
    }
    _ && (T.length = 0), ce && n.arrived(), T.length && W(), I();
  }
  function ie() {
    if (v.length >= wp)
      return _ = !0, !1;
    const we = a.createTexture();
    return a.bindTexture(i, we), a.texStorage3D(i, 1, l, Zr, Zr, Gr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(we), _ = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(we), !0);
  }
  let he = 0, re = 0, ee = 0, _e = 0, Ee = !0;
  const le = /* @__PURE__ */ new Set();
  let de = !1, $ = "", me = null;
  function ae(we) {
    const ce = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ce === $ && me === (we === "framed") && !Ee) return !1;
    $ = ce, me = we === "framed";
    const { rim: pe, ink: Y, drops: xe, shine: Ce, dim: Ke } = Ap[$];
    return a.uniform1f(m("px"), _e), a.uniform4fv(m("rim"), pe), a.uniform3fv(m("shadow"), Y), a.uniform3fv(m("drops"), xe), a.uniform1f(m("shine"), Ce), a.uniform1f(m("dim"), Ke), a.uniform1f(m("frame"), me ? Rp * _e : 0), !0;
  }
  function Te({ rows: we, items: ce, width: pe, look: Y, top: xe, upward: Ce, vh: Ke, whole: ze, between: Pe }) {
    if (w || pe <= 0) return;
    const Ne = window.devicePixelRatio || 1, Xe = Math.min(Ke * Tp, Math.ceil(ze), Math.floor(c / Ne));
    if (r.hidden = Xe <= 0, r.hidden) return;
    (Xe !== re || pe !== ee || Ne !== _e) && (re = Xe, ee = pe, _e = Ne, r.width = Math.round(pe * Ne), r.height = Math.round(Xe * Ne), r.style.width = pe + "px", r.style.height = Xe + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(y, r.width, r.height), Ee = !0), ae(Y) && (Ee = !0);
    const Je = Op(xe, Ke, re, ze, Ce), nt = xe - he < Ke * (Ce ? 2 : 0.25) && he > 0 || he + re - xe - Ke < Ke * (Ce ? 0.25 : 2) && he + re < ze;
    if (!Ee && (!nt || Je === he)) return;
    Ee = !1, he = Je, r.style.transform = "translateY(" + he + "px)";
    const We = [];
    let ft = 0;
    le.clear(), de = !1;
    const St = (at, ut, tt, O, B, fe, C, ne, ye) => {
      let be = u.get(at.s);
      be === void 0 && (le.add(at.s), be = u.get(ut.s), at = ut);
      const Le = be === void 0 ? 0 : Math.floor(be / Gr), [J, ke] = Np(at, fe, C), Ue = We[Math.max(0, ye)] ??= /* @__PURE__ */ new Map();
      let Fe = Ue.get(Le);
      Fe || Ue.set(Le, Fe = []), Fe.push(
        O * Ne,
        (B - he) * Ne,
        fe * Ne,
        C * Ne,
        J,
        ke,
        be === void 0 ? -1 : be % Gr,
        (ye < 0 ? 3 : 5) * Ne,
        tt[0],
        tt[1],
        tt[2],
        ye,
        Math.min(ne, C) * Ne
      ), ft++;
    }, yt = Pe(he, he + re);
    for (let at = yt ? yt[0] : 0; yt && at <= yt[1]; at++) {
      const ut = we[at];
      for (const tt of la(ut, ce, pe, Y)) {
        const O = ce[tt.index], B = ut.height - tt.dy, fe = ut.top + tt.dy, C = u.has(O.s) ? [0, 0, 0] : n.colour(O);
        if (!C) {
          le.add(O.s);
          continue;
        }
        const ne = eo(Y, O);
        St(O, O, C, tt.x, fe, tt.w, B, B, ne.length ? 0 : -1), ne.length && qi(Y, ne.length, tt.w, B).forEach(({ rest: ye }, be) => {
          const Le = tt.w * (1 - ye.s) / 2, J = -ye.y - B * (1 - ye.s) / 2;
          St(ne[be], O, C, tt.x + Le, fe - J, tt.w * ye.s, B * ye.s, J + 6, be + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !ft) return;
    const Et = new Float32Array(ft * As);
    let et = 0;
    We.reverse();
    for (const at of We)
      for (const ut of at?.values() ?? [])
        Et.set(ut, et), et += ut.length;
    a.bufferData(a.ARRAY_BUFFER, Et, a.STREAM_DRAW);
    let pt = 0;
    for (const at of We)
      if (at) {
        if (We.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(x, Pp * Ne);
          let ut = 0;
          for (const tt of at.values()) ut += tt.length;
          Re(pt, ut);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(x, 0);
        for (const [ut, tt] of at)
          a.bindTexture(i, v[ut] ?? null), Re(pt, tt.length), pt += tt.length;
      }
  }
  function Re(we, ce) {
    let pe = we * 4;
    [4, 4, 3, 2].forEach((Y, xe) => {
      a.vertexAttribPointer(xe, Y, a.FLOAT, !1, As * 4, pe), pe += Y * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, ce / As);
  }
  function De() {
    w = !0, clearTimeout(K), cancelAnimationFrame(P), T.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (De(), n.lost());
  }), e.prepend(r), {
    paint: Te,
    /** Whether a photograph's picture is here to draw. */
    has: (we) => u.has(we),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (we) => d.has(we),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      L = 0, R ? q() : I();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Ee = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return de && (Ee = !0), de;
    },
    destroy() {
      De(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const yl = 2500, jp = 6e4, xl = 2, zp = 200, kl = 0.5, Fp = 2, Bp = 2, qp = 3e3, Hp = 4, Sl = 1, Rs = 2, El = 4, Kp = 3e7, Ml = 1.2, Ps = 110, Yp = 40, Up = 2200, Kn = /* @__PURE__ */ new WeakMap();
function Wp(e) {
  return Kn.get(e).photo.getBoundingClientRect();
}
function Gp(e) {
  const { cards: n } = Kn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of n)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Xp(e, n, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", g = r.order ?? null, _ = r.beside ?? !1, w = 0, m = null, y = null, x = null, T = null, M = !1, R = !1, L = 0, K = 0, I = 0, q = r.onState || (() => {
  }), D = !0, H = 0, P = !1, W = !1;
  function oe(E) {
    if (L <= 0) return;
    const F = s.length;
    if (h = Bi(s, a, h, L, E, v, g, _), s.length > F) {
      const U = s[s.length - 1];
      w = U.top + U.height + Ft;
      for (const G of s.slice(F)) o.push(...bh(G, a, L, v));
    }
    he();
  }
  function ie() {
    if (y === null || M || L <= 0 || h >= y) return 0;
    const E = s.length ? h / s.length : Math.max(1, L / xn), F = s.length ? w / s.length : xn + Ft, U = Math.round((y - h) / E * F);
    return Math.max(0, Math.min(U, Kp - w));
  }
  function he() {
    e.style.height = w + ie() + "px", n.style.top = Math.max(0, w - 1) + "px";
  }
  function re() {
    return window.scrollY - e.offsetTop;
  }
  function ee(E) {
    for (const ue of [c, i])
      for (let ge = ue.length - 1; ge >= 0; ge--)
        if (ue[ge].classList.contains("stacked") === E) return ue.splice(ge, 1)[0];
    const F = document.createElement("div");
    F.className = E ? "tile stacked" : "tile", F.tabIndex = -1;
    const U = document.createElement("div");
    U.className = "tile-photo";
    const G = document.createElement("img");
    return G.decoding = "async", G.draggable = !1, G.addEventListener("load", () => F.classList.add("loaded")), G.addEventListener("error", () => F.classList.add("missing")), U.appendChild(G), F.appendChild(U), Kn.set(F, { img: G, photo: U, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(F), F;
  }
  function _e(E, F, U = !1) {
    const G = Kn.get(F);
    for (const ue of [G.img, ...G.cards.map((ge) => ge.firstChild)])
      ue.complete || ue.removeAttribute("src");
    if (G.asked = !1, F.classList.remove("loaded", "missing", "error", "found"), G.photo.style.backgroundImage = "", l.delete(E), G.kept = U && !F.contains(document.activeElement), G.kept) {
      c.push(F);
      return;
    }
    F.remove(), i.push(F);
  }
  function Ee(E) {
    const F = Kn.get(E);
    if (!F.asked) return;
    F.cards.slice(0, F.frames.length).every((G) => G.firstChild.complete) && E.classList.add("dealt");
  }
  function le(E, F) {
    const U = Kn.get(E);
    for (; U.cards.length < F; ) {
      const G = document.createElement("div");
      G.className = "print", G.hidden = !0;
      const ue = document.createElement("img");
      ue.decoding = "async", ue.draggable = !1, ue.fetchPriority = "low", ue.addEventListener("load", () => {
        G.classList.add("in"), Ee(E);
      }), ue.addEventListener("error", () => Ee(E)), G.appendChild(ue), E.insertBefore(G, E.firstChild), G.style.setProperty("--deep", String(U.cards.length + 1)), U.cards.push(G);
    }
    U.tally || (U.tally = document.createElement("span"), U.tally.className = "tally-chip", U.tally.textContent = "0", U.photo.appendChild(U.tally));
  }
  function de(E, F, U, G, ue) {
    const ge = Kn.get(E);
    U.length && le(E, U.length), E.classList.remove("dealt"), ge.frames = U, ge.w = G, ge.h = ue;
    for (const He of ge.cards)
      He.hidden || (He.hidden = !0, He.className = "print");
    ge.tally && (ge.tally.firstChild.data = String(F.n));
  }
  function $(E, F) {
    const U = qi(v, E.frames.length, E.w, E.h);
    E.frames.forEach((G, ue) => {
      const ge = E.cards[ue];
      ge.dataset.id = String(G.id), ge.className = F ? "print" : "print prompt", ge.style.setProperty("--rest", me(U[ue].rest)), ge.style.setProperty("--open", me(U[ue].open)), ge.hidden = !1, ge.firstChild.src = "/t/" + G.s + ".webp";
    });
  }
  const me = ({ y: E, s: F }) => `translateY(${E.toFixed(2)}px) scale(${F.toFixed(4)})`;
  let ae = 0;
  function Te(E = re()) {
    if (clearTimeout(ae), ae = 0, v === "plain" || !D) return;
    const F = window.innerHeight, U = E - F / 2, G = Yn(s, U, U + F * 2);
    if (G)
      for (let ue = s[G[0]].from; ue < s[G[1]].to; ue++) {
        const ge = Kn.get(l.get(ue));
        if (!ge || ge.asked || (ge.asked = !0, !ge.frames.length)) continue;
        const He = l.get(ue).classList.contains("backed");
        $(ge, we === 0 && !ge.kept && !He && We.has(ue));
      }
  }
  let Re = 0, De = 0, we = 0;
  function ce(E) {
    we < Ml ? Te(E) : (clearTimeout(ae), ae = setTimeout(() => {
      we = 0, Te();
    }, Ps));
  }
  function pe(E, F, U, G, ue, ge) {
    let He = l.get(E);
    const bt = a[E];
    if (!He) {
      const qt = eo(v, bt);
      He = ee(qt.length > 0), He.dataset.index = String(E);
      const Ht = Kn.get(He).img;
      de(He, bt, qt, G, ue), Ht.fetchPriority = ge ? "high" : "low", He.classList.remove("loaded", "missing"), Ht.src = "/t/" + bt.s + ".webp";
      const Ut = d?.has(bt.s) ?? !1;
      He.classList.toggle("backed", Ut), Ut || u.push(E), r.fill && r.fill(He, bt), He.isConnected || e.appendChild(He), l.set(E, He);
    }
    He.style.width = G + "px", He.style.height = ue + "px", He.style.transform = "translate(" + F + "px," + U + "px)";
  }
  function Y(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function xe(E, F) {
    F.th && (F.url === void 0 && (F.url = r.thumbHash(F.th)), F.url && (Kn.get(E).photo.style.backgroundImage = "url(" + F.url + ")"));
  }
  function Ce() {
    I = 0;
    const E = performance.now() + Hp, F = [];
    for (const G of u) {
      const ue = l.get(G);
      ue && !ue.classList.contains("loaded") && F.push(G);
    }
    F.sort((G, ue) => Number(We.has(ue)) - Number(We.has(G)));
    let U = 0;
    for (; U < F.length && performance.now() < E; ) {
      const G = F[U++];
      xe(l.get(G), a[G]);
    }
    u.length = 0;
    for (const G of F.slice(U)) u.push(G);
    u.length && (I = requestAnimationFrame(Ce));
  }
  const Ke = /* @__PURE__ */ new Map(), ze = [];
  let Pe = "";
  function Ne(E, F) {
    const U = o.length ? Yn(o, E - F, E + F * 2) : null, G = U ? U.join() : "";
    if (G !== Pe) {
      Pe = G;
      for (const [ue, ge] of Ke)
        U && ue >= U[0] && ue <= U[1] || (Ke.delete(ue), ge.remove(), ze.push(ge));
      for (let ue = U?.[0] ?? 0; U && ue <= U[1]; ue++) {
        if (Ke.has(ue)) continue;
        const ge = o[ue], He = ze.pop() ?? r.makeHead();
        He.dataset.head = String(ue), He.style.width = ge.w + "px", He.style.height = ge.height + "px", He.style.transform = "translate(" + ge.x + "px," + ge.top + "px)", r.fillHead(He, ge, Je(ge.at)), e.appendChild(He), Ke.set(ue, He);
      }
    }
  }
  function Xe() {
    for (const E of Ke.values())
      E.remove(), ze.push(E);
    Ke.clear(), o.length = 0, Pe = "";
  }
  function Je(E) {
    const F = yn(a, E, g);
    let U = E + 1;
    for (; U < a.length && yn(a, U, g) === F; ) U++;
    return a.slice(E, U);
  }
  let nt = 0;
  const We = /* @__PURE__ */ new Set();
  let ft = 0, St = 0;
  function yt(E, F, U) {
    cancelAnimationFrame(ft), ft = 0;
    const G = U || !d ? 1 / 0 : performance.now() + Bp, ue = s[E[0]].from, ge = s[E[1]].to, He = [];
    for (const vt of l.keys()) (vt < ue || vt >= ge) && He.push(vt);
    const bt = [];
    for (let vt = E[0]; vt <= E[1]; vt++) bt.push(vt);
    const qt = window.innerHeight, Ht = (vt) => vt.top < F + qt && vt.top + vt.height > F, Ut = (vt) => Ht(vt) ? 0 : vt.top < F === P ? 1 : 2;
    bt.sort((vt, Wt) => Ut(s[vt]) - Ut(s[Wt]) || (P ? Wt - vt : vt - Wt)), We.clear();
    for (const vt of bt) {
      if (!Ht(s[vt])) break;
      for (let Wt = s[vt].from; Wt < s[vt].to; Wt++) We.add(Wt);
    }
    let un = !1, _r = 0;
    const ua = !pt(F, qt);
    for (const vt of bt) {
      const Wt = s[vt];
      if (!(l.has(Wt.from) && l.has(Wt.to - 1))) {
        if (!(ua && Ht(Wt)) && G < 1 / 0 && (un = _r++ >= Fp || performance.now() > G))
          break;
        for (let Ca = Wt.from; Ca < Wt.to && He.length; Ca++) {
          const La = He.pop();
          _e(La, l.get(La), !0);
        }
        Et(Wt, Ht(Wt));
      }
    }
    for (const vt of c) vt.remove();
    for (i.push(...c.splice(0)); He.length && !(un ||= performance.now() > G); ) {
      const vt = He.pop();
      _e(vt, l.get(vt));
    }
    un && (ft = requestAnimationFrame(() => et())), u.length && !I && (I = requestAnimationFrame(Ce));
  }
  function Et(E, F) {
    for (const U of la(E, a, L, v))
      pe(U.index, U.x, E.top + U.dy, U.w, E.height - U.dy, F);
  }
  function et(E = !1) {
    if (!D) return;
    const F = window.innerHeight, U = window.scrollY, G = U - e.offsetTop, ue = performance.now();
    if (U !== Re) {
      P = U > 0 && U < Re;
      const Ht = Math.max(1, ue - De);
      we += (Math.abs(U - Re) / Ht - we) * (1 - Math.exp(-Ht / Yp)), Re = H = U, De = ue;
    } else ue - De >= Ps && (we = 0);
    d?.paint({
      rows: s,
      items: a,
      width: L,
      look: v,
      top: G,
      upward: P,
      vh: F,
      whole: w,
      between: (Ht, Ut) => Yn(s, Ht, Ut)
    }), Ne(G, F);
    const ge = pt(G, F), He = ge ? kl : P ? Rs : Sl, bt = ge ? kl : P ? Sl : Rs, qt = Yn(s, G - F * He, G + F * (1 + bt));
    if (qt) {
      if (U !== nt && (nt = U, Le = P ? Math.max(0, s[qt[0]].from - zp) : s[qt[0]].from), clearTimeout(St), !E && we >= Ml && ge) {
        clearTimeout(ae), St = setTimeout(et, Ps);
        return;
      }
      yt(qt, G, E), ce(G);
    }
  }
  function pt(E, F) {
    const U = d && Yn(s, E, E + F);
    if (!U) return !1;
    const G = s[U[0]].from, ue = s[U[1]].to;
    let ge = 0;
    for (let He = G; He < ue; He++) d.has(a[He].s) || ge++;
    return ge <= (ue - G) * 0.1;
  }
  function at(E = re()) {
    return L <= 0 || !D ? !1 : w - (E + window.innerHeight) < yl;
  }
  function ut() {
    return r.readAhead && D && L > 0 && !M && a.length < jp;
  }
  function tt() {
    ut() ? fe(!0) : d ? d.load() : O();
  }
  function O() {
    for (let E = 0; E < xl; E++) Fe();
  }
  let B = Promise.resolve();
  function fe(E = !1) {
    return R || M || (R = !0, B = ne(E)), B;
  }
  function C(E) {
    typeof E.stacks == "number" ? (y = E.stacks, x = typeof E.total == "number" ? E.total : null, T = E.stacked ?? null) : typeof E.total == "number" && (y = E.total);
  }
  async function ne(E) {
    const F = K;
    let U = !1;
    q({ loading: !E, count: a.length, exhausted: M, total: y, tiles: x, stacked: T });
    try {
      do {
        const G = await r.fetchPage(m);
        if (F !== K) return;
        for (const ue of G.photos) a.push(ue);
        m = G.next, M = m === null, C(G), oe(M), d?.spoil(), et(), d?.load(), q({ loading: !E, count: a.length, exhausted: M, total: y, tiles: x, stacked: T });
      } while (!M && at());
    } catch (G) {
      U = !0, F === K && q({ error: String(G) });
    } finally {
      F === K && (R = !1, q({ loading: !1, count: a.length, exhausted: M, total: y, tiles: x, stacked: T }), U || tt());
    }
  }
  const ye = /* @__PURE__ */ new Set();
  let be = 0, Le = 0;
  function J(E) {
    for (let F = 0; F < a.length; F++) {
      Le >= a.length && (Le = 0);
      const U = E(a[Le]);
      if (U) return U;
      Le++;
    }
    return null;
  }
  const ke = () => J(({ s: E }) => ye.has(E) || d?.has(E) ? null : E);
  function Ue(E) {
    const F = /* @__PURE__ */ new Set(), U = ({ s: ge }) => !F.has(ge) && !d.asked(ge), G = (ge) => U(ge) ? ge.s : null, ue = (ge) => eo(v, ge).find(U)?.s;
    for (const ge of [G, ue])
      for (let He; F.size < E && (He = J(ge)); ) F.add(He);
    return [...F];
  }
  async function Fe() {
    if (!r.readAhead || be >= xl) return;
    be++;
    let E = 0;
    for (let F; D && !R && E < 3 && (F = ke()) !== null; ) {
      ye.add(F);
      try {
        await (await fetch("/t/" + F + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, ye.delete(F), await new Promise((U) => setTimeout(U, 1e3));
      }
    }
    be--;
  }
  let Ae = 0;
  function Oe() {
    D && (H = window.scrollY, !Ae && (Ae = requestAnimationFrame(() => {
      Ae = 0;
      const E = re();
      et(), Se && Yt(), at(E) && fe();
    })));
  }
  function qe(E) {
    const F = Yn(s, re(), re() + window.innerHeight), U = [];
    if (F)
      for (const ge of s.slice(F[0], F[1] + 1))
        for (let He = ge.from; He < ge.to; He++)
          U.push({ id: a[He].id, at: He, offset: ge.top - re() });
    for (const [ge, He] of Array.from(l)) _e(ge, He);
    s.length = 0, Xe(), u.length = 0, h = 0, w = 0, d?.spoil();
    let G = U[0];
    if (E) {
      E();
      const ge = new Map(a.flatMap((bt, qt) => (bt.m ?? [bt]).map((Ht) => [Ht.id, qt]))), He = U.filter((bt) => ge.has(bt.id)).map((bt) => ({ ...bt, at: ge.get(bt.id), by: Math.abs(ge.get(bt.id) - bt.at) }));
      G = He.reduce((bt, qt) => qt.by < bt.by ? qt : bt, He[0]);
    }
    oe(M);
    const ue = G && s.find((ge) => ge.to > G.at);
    ue && window.scrollY > 0 && window.scrollTo(0, ue.top + e.offsetTop - G.offset), et(!0), r.laid?.(), at() && fe();
  }
  async function Ze() {
    const E = ++K;
    R = !0, q({ loading: !0 });
    const F = () => {
      if (!r.readAhead) return a.length;
      const ge = Yn(s, re(), re() + window.innerHeight * (1 + Rs));
      return ge ? s[ge[1]].to : 0;
    }, U = [];
    let G = null, ue = !1;
    try {
      do {
        const ge = await r.fetchPage(G);
        if (E !== K) return;
        U.push(...ge.photos), G = ge.next, C(ge);
      } while (G !== null && U.length < F());
      R = !1, m = G, M = G === null, qe(() => {
        a.length = 0;
        for (const ge of U) a.push(ge);
      });
    } catch (ge) {
      ue = !0, E === K && q({ error: String(ge) });
    } finally {
      E === K && (ue && (R = !1), q({ loading: !1, count: a.length, exhausted: M, total: y, tiles: x, stacked: T }), ue || tt());
    }
  }
  function Qe() {
    if (!D) return;
    const E = e.clientWidth;
    E === L || E <= 0 || (L = E, qe());
  }
  let rt = !1, Se = null, Ye = 0, $e = null, mt = !1;
  function gt(E, F) {
    const U = e.getBoundingClientRect();
    return { x: E - U.left, y: F - U.top };
  }
  function Kt(E) {
    $e || ($e = document.createElement("div"), $e.className = "marquee", e.appendChild($e)), $e.hidden = !1, $e.style.width = E.right - E.left + "px", $e.style.height = E.bottom - E.top + "px", $e.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function Yt() {
    if (!Se) return;
    const { x: E, y: F } = gt(Se.cx, Se.cy);
    if (!Se.live) {
      if (Math.abs(E - Se.ax) < El && Math.abs(F - Se.ay) < El) return;
      Se.live = !0, r.sweepStart(Se.index === null ? null : a[Se.index], Se.index);
    }
    const U = {
      left: Math.min(Se.ax, E),
      right: Math.max(Se.ax, E),
      top: Math.min(Se.ay, F),
      bottom: Math.max(Se.ay, F)
    };
    Kt(U), r.sweepMove(Ss(s, a, L, U, v).map((G) => a[G]));
  }
  function sn(E) {
    if (mt = !1, !rt || E.button !== 0 || E.shiftKey) return;
    const { x: F, y: U } = gt(E.clientX, E.clientY), ue = Ss(s, a, L, { left: F, top: U, right: F, bottom: U }, v);
    Se = {
      ax: F,
      ay: U,
      cx: E.clientX,
      cy: E.clientY,
      index: ue.length ? ue[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Lt), window.addEventListener("pointerup", Ot), window.addEventListener("pointercancel", Ot);
  }
  function Lt(E) {
    Se && (Se.cx = E.clientX, Se.cy = E.clientY, !Ye && (Ye = requestAnimationFrame(() => {
      Ye = 0, Yt();
    })));
  }
  function Ot(E) {
    if (!Se) return;
    window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Ot), window.removeEventListener("pointercancel", Ot), cancelAnimationFrame(Ye), Ye = 0, Se.cx = E.clientX, Se.cy = E.clientY, Yt();
    const F = Se.live;
    Se = null, $e && ($e.hidden = !0), F && (mt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", sn);
  function Mt(E) {
    const F = E.target.closest(".tile");
    if (F || !d) return F;
    const { x: U, y: G } = gt(E.clientX, E.clientY), [ue] = Ss(s, a, L, { left: U, top: G, right: U, bottom: G }, v);
    return ue === void 0 ? null : (et(!0), l.get(ue) ?? null);
  }
  function At(E) {
    if (mt) {
      mt = !1;
      return;
    }
    const F = E.target.closest(".day");
    if (F) {
      r.head(o[Number(F.dataset.head)], E);
      return;
    }
    const U = Mt(E);
    if (!U || !e.contains(U)) return;
    const G = Number(U.dataset.index), ue = a[G];
    ue && r.activate && r.activate(ue, E, U, G);
  }
  e.addEventListener("click", At);
  function te(E) {
    const F = Kn.get(E.target.closest(".tile"));
    for (const U of F?.cards ?? []) U.classList.remove("prompt");
  }
  e.addEventListener("pointerover", te);
  function Ie(E) {
    const F = r.menu && Mt(E);
    if (!F) return;
    const U = Number(F.dataset.index);
    a[U] && r.menu(a[U], E, F, U);
  }
  e.addEventListener("contextmenu", Ie), window.addEventListener("scroll", Oe, { passive: !0 });
  let Be = 0;
  const dt = new ResizeObserver(() => {
    clearTimeout(Be), Be = setTimeout(Qe, 100);
  });
  dt.observe(e);
  const Bt = new IntersectionObserver(
    (E) => {
      D && E.some((F) => F.isIntersecting) && fe();
    },
    { rootMargin: "0px 0px " + yl + "px 0px" }
  );
  Bt.observe(n);
  let on = 3, Mn = 0;
  function Cn() {
    !r.readAhead || on-- <= 0 || (d = Dp(e, {
      next: (E) => D ? Ue(E) : [],
      colour: Y,
      arrived: () => {
        d.freshen() && et();
      },
      idle: O,
      lost: () => {
        d = null, qe(), tt(), Mn = setTimeout(() => {
          Cn(), tt();
        }, qp);
      }
    }));
  }
  return L = e.clientWidth, fe(), Cn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(E = null, F = !1) {
      K++, g = E, _ = F, R = !1;
      for (const [U, G] of Array.from(l)) _e(U, G);
      a.length = 0, s.length = 0, Xe(), u.length = 0, h = 0, w = 0, m = null, y = null, x = null, T = null, M = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), et(), fe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const F = typeof E == "number" ? E : null;
      F !== y && (y = F, he(), q({ total: y }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [E, F] of Ke) r.fillHead(F, o[E], Je(o[E].at));
      if (r.fill)
        for (const [E, F] of l) r.fill(F, a[E]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(E, F = g, U = _) {
      E === v && F === g && U === _ || (v = E, g = F, _ = U, L = e.clientWidth, qe(), tt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== D && (D = E, clearTimeout(ae), E && (window.scrollTo(0, H), Qe(), et(!0), W ? this.refresh() : at() ? fe() : tt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !D, W ? Promise.resolve() : (B = Ze(), B);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const F = (G) => G.id === E || G.m?.some((ue) => ue.id === E);
      let U = 0;
      for (; ; ) {
        for (; U < a.length; U++) if (F(a[U])) return U;
        if (M) return -1;
        const G = a.length;
        if (await fe(), a.length === G) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const F = l.get(E);
      F && (F.classList.add("found"), setTimeout(() => F.classList.remove("found"), Up));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= h && !M; ) {
        const ue = h;
        if (await fe(), h === ue) break;
      }
      const F = s.find((ue) => ue.to > E);
      if (!F) return null;
      const U = Math.max(0, (window.innerHeight - F.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + F.top - U)), et(!0);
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
      rt = E;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(E) {
      const F = K, U = yn(a, E, g);
      let G = E;
      for (; G > 0 && yn(a, G - 1, g) === U; ) G--;
      for (; ; ) {
        const ue = Je(G), ge = a.length;
        if (M || G + ue.length < ge - us) return { from: G, day: U, items: ue };
        if (await fe(), F !== K || a.length === ge) return { from: E, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, F) {
      return a.slice(Math.min(E, F), Math.max(E, F) + 1);
    },
    destroy() {
      K++, D = !1, e.removeEventListener("click", At), e.removeEventListener("pointerover", te), e.removeEventListener("contextmenu", Ie), clearTimeout(ae), e.removeEventListener("pointerdown", sn), window.removeEventListener("pointermove", Lt), window.removeEventListener("pointerup", Ot), window.removeEventListener("pointercancel", Ot), window.removeEventListener("scroll", Oe), dt.disconnect(), Bt.disconnect(), clearTimeout(Be), clearTimeout(St), clearTimeout(Mn), cancelAnimationFrame(ft), cancelAnimationFrame(I), d?.destroy(), cancelAnimationFrame(Ye), $e?.remove();
    }
  };
}
var Vp = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Tl(e, n) {
  _t(n, !0);
  let r = se(n, "key", 3, ""), a = se(n, "total", 3, null), s = se(n, "triage", 3, !1), o = se(n, "look", 3, "plain"), l = se(n, "active", 3, !0), i = se(n, "dated", 3, null), c = se(n, "dates", 3, "above"), u = se(n, "excludedDirs", 19, () => []), d = se(n, "selecting", 3, !1), h = se(n, "selectedKeys", 19, () => []), v = se(n, "onActivate", 3, () => {
  }), g = se(n, "onMenu", 3, null), _ = se(n, "onDay", 3, () => {
  }), w = se(n, "onOverride", 3, async () => null), m = se(n, "onExcludeFolder", 3, () => {
  }), y = se(n, "onState", 3, () => {
  }), x = se(n, "onSweepStart", 3, () => {
  }), T = se(n, "onSweepMove", 3, () => {
  }), M = se(n, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(null), K = /* @__PURE__ */ X(null), I = null, q = "";
  const D = /* @__PURE__ */ j(() => new Set(h())), H = { null: "exclude", exclude: "include", include: "clear" };
  function P(C) {
    const ne = C.toLowerCase().startsWith(oa.toLowerCase()) ? C.slice(oa.length + 1) : C;
    return ne.length > 64 ? "…" + ne.slice(-64) : ne;
  }
  function W(C) {
    const ne = document.createElement("div");
    ne.className = "tile-path", C.appendChild(ne);
    const ye = document.createElement("button");
    ye.className = "chip", ye.type = "button", C.appendChild(ye);
    const be = document.createElement("button");
    be.className = "dirchip", be.type = "button", be.textContent = "Exclude folder", C.appendChild(be);
  }
  function oe(C, ne) {
    const ye = C.querySelector(".tile-path");
    ye && (ye.textContent = ne.p ? P(ne.p) : "");
    const be = C.querySelector(".dirchip");
    if (be) {
      const J = Ii(ne.p ?? ""), ke = J !== "" && _o(u(), J);
      be.hidden = J === "", be.disabled = ke, be.dataset.state = ke ? "exclude" : "none", be.title = ke ? `Already excluded: ${J}` : `Exclude everything in ${J}, subfolders too`;
    }
    const Le = C.querySelector(".chip");
    Le && (Le.dataset.state = ne.o || "none", Le.textContent = ne.o === "exclude" ? "Excluded" : ne.o === "include" ? "Kept" : "Exclude this file", Le.title = ne.o === "exclude" ? "You excluded this file. Click to keep it" : ne.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ie = /* @__PURE__ */ j(() => c() === "off" ? null : i()), he = /* @__PURE__ */ j(() => c() === "beside"), re = vp();
  let ee = !0, _e = !1;
  function Ee() {
    return ee && t(R).clientWidth > 0 && (re.update(I.itemsBetween(0, 1 / 0), t(R).clientWidth, o(), _e, t(ie), t(he)), ee = !1), re;
  }
  const le = (C) => l() ? Ee().dayAt(C) : void 0;
  let de = /* @__PURE__ */ X(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function $() {
    ee = !0, t(ie) && requestIdleCallback(() => {
      t(R) && t(ie) && b(de, Ee() && _e ? re.months() : []);
    });
  }
  let me = null;
  function ae(C) {
    const ne = C.target.closest(".tile");
    if (!ne || C.ctrlKey || C.altKey || C.metaKey) return;
    const ye = Number(ne.dataset.index);
    if (C.key === "Tab" && C.shiftKey) {
      t(K).tabIndex = -1, setTimeout(() => t(K).tabIndex = 0);
      return;
    }
    if (C.key === "Enter" || C.key === " " && d()) {
      C.preventDefault(), C.repeat || v()(I.at(ye).item, ne, ye, C.shiftKey);
      return;
    }
    const be = Ee().step(ye, C.key, window.innerHeight - t(R).offsetTop, me);
    be && (C.preventDefault(), me = be.goal, be.at !== ye && Te(be.at));
  }
  async function Te(C) {
    Re(C), I.at(C).tile || await I.walkTo(C), I.focus(C);
  }
  function Re(C) {
    const { top: ne, height: ye, lead: be } = re.rowOf(C), Le = ne - be, J = ye + be, ke = d() ? 78 : 14, Ue = Le + J + t(R).offsetTop + ke - window.innerHeight;
    window.scrollY > Le ? window.scrollTo(0, Le) : window.scrollY < Ue && window.scrollTo(0, Ue);
  }
  function De() {
    const C = Ee().firstBelow(window.scrollY);
    C >= 0 && Te(C);
  }
  function we(C) {
    const ne = C.target.closest(".tile"), ye = ne && I.at(Number(ne.dataset.index)).item;
    if (!ye) return;
    const be = ye.d ? Sr(ye.d) : "No date";
    ne.setAttribute("role", "button"), ne.setAttribute("aria-label", ye.n > 1 ? `${be}, stack of ${ye.n}` : be);
  }
  function ce() {
    t(K).tabIndex = 0, t(K).addEventListener("focus", De), t(R).addEventListener("keydown", ae), t(R).addEventListener("pointerdown", () => me = null), t(R).addEventListener("focusin", we);
  }
  function pe(C) {
    const ne = document.createElement("span");
    ne.className = "tick", C.appendChild(ne);
  }
  function Y(C, ne) {
    C.dataset.selected = t(D).has(rs(ne)) ? "on" : "off";
  }
  function xe() {
    const C = document.createElement("div");
    C.className = "day", C.setAttribute("role", "heading"), C.setAttribute("aria-level", "2");
    const ne = document.createElement("button");
    ne.type = "button", ne.className = "day-name", ne.tabIndex = -1;
    const ye = document.createElement("button");
    return ye.type = "button", ye.className = "day-all", ye.tabIndex = -1, C.append(ne, ye), C;
  }
  function Ce(C, ne, ye, be) {
    const Le = id(ne, ye);
    C.replaceChildren(...["date", "weekday", "month", "year"].map((J) => {
      const ke = document.createElement("span");
      return ke.className = J, ke.textContent = Le[J], ke;
    })), C.classList.toggle("first", ye), C.classList.toggle("leads", be);
  }
  function Ke(C, { day: ne, month: ye, w: be, beside: Le, leads: J }, ke) {
    C.classList.toggle("beside", Le === !0);
    const [Ue, Fe] = C.children;
    Le ? Ce(Ue, ne, ye, J) : Ue.replaceChildren(...cd(ne, ye, be).flatMap(([Ze, Qe], rt) => {
      const Se = document.createElement("strong");
      return Se.textContent = Ze, [rt ? " · " : "", Se, Qe && " " + Qe];
    }));
    const Ae = ne ? Sr(ne) : "No date";
    Ue.title = d() || !ne ? "" : `See only ${Ae}`;
    const Oe = d() ? ke.filter((Ze) => t(D).has(rs(Ze))).length : 0, qe = Oe ? Oe === ke.length ? "all" : "some" : "none";
    Fe.dataset.state = qe, Fe.title = qe === "all" ? "Deselect the whole day" : "Select the whole day", Fe.setAttribute("aria-label", `Select the whole day, ${Ae}`), Fe.setAttribute("aria-pressed", qe === "some" ? "mixed" : String(qe === "all"));
  }
  En(() => (I = Xp(t(R), t(L), {
    fetchPage: (C) => n.fetchPage(C),
    thumbHash: Ri,
    average: $d,
    readAhead: !s(),
    extend: s() ? W : pe,
    fill: s() ? oe : Y,
    look: Zt(() => o()),
    order: Zt(() => t(ie)),
    beside: Zt(() => t(he)),
    makeHead: xe,
    fillHead: Ke,
    head: ({ day: C, at: ne }, ye) => {
      const be = ye.target.closest(".day-all") !== null;
      (be || ye.target.closest(".day-name")) && _()(C, ne, be);
    },
    laid: $,
    menu: g() ? (C, ne, ye, be) => {
      ne.preventDefault(), g()(C, ye, be, ne.clientX, ne.clientY);
    } : null,
    onState: (C) => {
      _e = C.exhausted ?? _e, $(), y()(C);
    },
    sweepStart: (C, ne) => x()(C, ne),
    sweepMove: (C) => T()(C),
    sweepEnd: () => M()(),
    activate: async (C, ne, ye, be) => {
      if (ne.target.closest(".dirchip")) {
        m()(C);
        return;
      }
      if (!ne.target.closest(".chip")) {
        v()(C, ye, be, ne.shiftKey);
        return;
      }
      const Le = H[C.o ?? "null"];
      C.o = await w()(C, Le), oe(ye, C);
    }
  }), q = r(), I.setSweeping(d()), I.setActive(l()), s() || ce(), () => I?.destroy())), kt(() => {
    I?.setSweeping(d());
  }), kt(() => {
    const C = r(), ne = a(), ye = l(), be = o(), Le = t(ie), J = t(he);
    I && (I.setActive(ye), ye && (ee = !0, C !== q ? (q = C, b(de, []), I.setLook(be), I.reset(Le, J)) : I.setLook(be, Le, J), ne !== null && I.setTotal(ne)));
  });
  function ze(C) {
    return I?.walkTo(C);
  }
  function Pe() {
    return I?.refresh();
  }
  function Ne(C) {
    return I?.at(C);
  }
  function Xe(C) {
    I?.focus(C);
  }
  async function Je(C) {
    return await I?.indexOf(C) ?? -1;
  }
  function nt(C) {
    I?.flash(C);
  }
  function We(C, ne) {
    return I?.itemsBetween(C, ne) ?? [];
  }
  async function ft(C) {
    return await I?.dayAround(C) ?? { from: C, day: null, items: [] };
  }
  let St = "";
  kt(() => {
    const C = u().join(`
`);
    !I || C === St || (St = C, I.refill());
  });
  let yt = null, Et = !1;
  kt(() => {
    const C = h(), ne = d();
    !I || C === yt && ne === Et || (yt = C, Et = ne, I.refill());
  });
  var et = {
    walkTo: ze,
    refresh: Pe,
    tileAt: Ne,
    focusTile: Xe,
    indexOf: Je,
    flash: nt,
    itemsBetween: We,
    dayAround: ft
  }, pt = Vp();
  Pt("resize", an, () => ee = !0);
  var at = Ge(pt);
  {
    var ut = (C) => {
      {
        let ne = /* @__PURE__ */ j(() => !l());
        _p(C, {
          dayAt: le,
          get months() {
            return t(de);
          },
          get hidden() {
            return t(ne);
          }
        });
      }
    };
    V(at, (C) => {
      t(ie) && C(ut);
    });
  }
  var tt = p(at, 2);
  Sn(tt, (C) => b(K, C), () => t(K));
  var O = p(tt, 2);
  let B;
  var fe = f(O);
  return Sn(fe, (C) => b(L, C), () => t(L)), Sn(O, (C) => b(R, C), () => t(R)), z(() => {
    ve(tt, "hidden", !l()), B = je(O, 1, "canvas", null, B, { selecting: d(), framed: o() === "framed" }), ve(O, "hidden", !l());
  }), k(e, pt), wt(et);
}
var Jp = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Zp = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Qp = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), $p = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), eg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), tg = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), ng = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), rg = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ag = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function sg(e, n) {
  _t(n, !0);
  let r = se(n, "rows", 19, () => []), a = se(n, "rules", 19, () => []), s = se(n, "root", 3, null), o = se(n, "picked", 3, null), l = se(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ j(() => n.screen.rule !== !1);
  function c(_) {
    const w = n.screen.id === 0 && a().find((m) => m.predicate === _.key)?.term;
    return w ? es(w) : n.screen.label ? n.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ j(() => new Map(r().map((_) => [
    _.key,
    n.screen.rule === !1 ? null : Di(a(), n.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Jn(), v = Ge(h);
  {
    var g = (_) => {
      var w = ag(), m = f(w), y = f(m), x = f(y);
      {
        var T = (q) => {
          var D = Jp();
          k(q, D);
        };
        V(x, (q) => {
          t(i) && q(T);
        });
      }
      var M = p(x), R = f(M), L = p(M, 3);
      {
        var K = (q) => {
          var D = Zp(), H = f(D);
          z(() => N(H, n.screen.heading[1])), k(q, D);
        };
        V(L, (q) => {
          n.screen.heading[1] && q(K);
        });
      }
      var I = p(m);
      it(I, 21, r, Wn, (q, D, H) => {
        const P = /* @__PURE__ */ j(() => t(u).get(t(D).key));
        var W = rg();
        let oe;
        var ie = f(W);
        {
          var he = (ce) => {
            const pe = /* @__PURE__ */ j(() => l().has(t(D).key));
            var Y = $p(), xe = f(Y);
            let Ce;
            var Ke = f(xe);
            {
              var ze = (Pe) => {
                var Ne = Qp();
                k(Pe, Ne);
              };
              V(Ke, (Pe) => {
                t(pe) && Pe(ze);
              });
            }
            z(
              (Pe) => {
                Ce = je(xe, 1, "check svelte-1v3p82v", null, Ce, { on: t(pe) }), ve(xe, "aria-checked", t(pe)), ve(xe, "aria-label", `Tick ${Pe ?? ""}`);
              },
              [() => c(t(D))]
            ), Q("click", xe, (Pe) => {
              Pe.stopPropagation(), n.oncheck(t(D), H, Pe.shiftKey);
            }), k(ce, Y);
          };
          V(ie, (ce) => {
            t(i) && ce(he);
          });
        }
        var re = p(ie), ee = f(re), _e = f(ee);
        {
          var Ee = (ce) => {
            var pe = eg(), Y = f(pe);
            z(() => {
              ve(pe, "aria-label", d[t(P)]), ve(Y, "d", t(P) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(ce, pe);
          };
          V(_e, (ce) => {
            t(P) && ce(Ee);
          });
        }
        var le = p(ee, 2);
        {
          var de = (ce) => {
            var pe = tg(), Y = f(pe);
            z(
              (xe) => {
                ve(pe, "aria-pressed", o() === t(D).key), N(Y, xe);
              },
              [() => c(t(D))]
            ), k(ce, pe);
          }, $ = (ce) => {
            var pe = Qt();
            z((Y) => N(pe, Y), [() => c(t(D))]), k(ce, pe);
          };
          V(le, (ce) => {
            n.screen.sheet !== !1 ? ce(de) : ce($, -1);
          });
        }
        var me = p(re), ae = f(me), Te = p(me), Re = f(Te), De = p(Te);
        {
          var we = (ce) => {
            var pe = ng(), Y = f(pe);
            z(() => N(Y, t(D).detail ?? "")), k(ce, pe);
          };
          V(De, (ce) => {
            n.screen.heading[1] && ce(we);
          });
        }
        z(
          (ce, pe) => {
            oe = je(W, 1, "svelte-1v3p82v", null, oe, {
              picked: o() === t(D).key,
              clickable: n.screen.sheet !== !1
            }), je(ee, 1, `mark ${t(P) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ee, "title", d[t(P)] ?? ""), N(ae, ce), N(Re, pe);
          },
          [() => ot(t(D).paths), () => Rn(t(D).bytes)]
        ), Q("click", W, () => n.onpick(t(D))), k(q, W);
      }), z(() => N(R, n.screen.heading[0] ?? "")), k(_, w);
    };
    V(v, (_) => {
      r().length && _(g);
    });
  }
  k(e, h), wt();
}
Ct(["click"]);
var og = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), lg = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), ig = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), cg = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Al(e, n) {
  _t(n, !0);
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
  var u = cg();
  let d;
  var h = f(u);
  {
    var v = (T) => {
      var M = og();
      k(T, M);
    };
    V(h, (T) => {
      r() && T(v);
    });
  }
  var g = p(h, 2), _ = f(g), w = p(g, 2);
  {
    var m = (T) => {
      var M = lg(), R = f(M);
      z(() => N(R, a().label)), Q("click", M, () => {
        a().run(), s()();
      }), k(T, M);
    };
    V(w, (T) => {
      a() && T(m);
    });
  }
  var y = p(w, 2);
  {
    var x = (T) => {
      var M = ig();
      Q("click", M, () => s()()), k(T, M);
    };
    V(y, (T) => {
      r() && T(x);
    });
  }
  $t(u, (T) => tn?.(T)), z(() => {
    d = je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), N(_, n.text);
  }), Pt("pointerenter", u, i), Pt("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), Ar(1, u, () => $a, () => ({ duration: 180 })), Ar(2, u, () => $a, () => ({ duration: 120 })), k(e, u), wt();
}
Ct(["focusin", "focusout", "click"]);
var ug = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), dg = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), fg = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), vg = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), hg = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), pg = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), gg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), mg = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), bg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), _g = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), wg = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function yg(e, n) {
  _t(n, !0);
  let r = se(n, "version", 3, 0), a = se(n, "excludedDirs", 19, () => []), s = se(n, "picked", 3, null), o = se(n, "busy", 3, !1), l = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set()));
  async function d(y) {
    b(c, new Set(t(c)).add(y), !0);
    const x = await n.onload(y), T = new Map(t(l)), M = new Set(t(u));
    x ? (T.set(y, x), M.delete(y)) : M.add(y), b(l, T, !0), b(u, M, !0), b(c, new Set([...t(c)].filter((R) => R !== y)), !0);
  }
  function h(y) {
    if (t(i).has(y)) {
      b(i, new Set([...t(i)].filter((x) => x !== y)), !0);
      return;
    }
    b(i, new Set(t(i)).add(y), !0), t(l).has(y) || d(y);
  }
  let v = -1;
  kt(() => {
    const y = r();
    if (y !== v) {
      v = y, t(i).has(n.root) || b(i, new Set(t(i)).add(n.root), !0);
      for (const x of t(i)) d(x);
    }
  });
  const g = /* @__PURE__ */ j(() => {
    const y = [], x = (L, K, I, q, D, H) => {
      const P = t(l).get(L), W = t(i).has(L);
      if (y.push({
        key: L,
        name: K,
        depth: I,
        paths: q,
        bytes: D,
        deeper: H,
        expanded: W,
        here: P?.here ?? null,
        truncated: !!P?.truncated,
        loading: t(c).has(L),
        failed: t(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _o(a(), L)
      }), !(!W || !P))
        for (const oe of P.children)
          x(oe.path, oe.name, I + 1, oe.paths, oe.bytes, oe.deeper);
    }, T = t(l).get(n.root), M = T ? T.children.reduce((L, K) => L + K.paths, 0) + T.here.paths : 0, R = T ? T.children.reduce((L, K) => L + K.bytes, 0) + T.here.bytes : 0;
    return x(n.root, n.root, 0, M, R, !0), y;
  }), _ = 8;
  var w = wg(), m = p(f(w), 2);
  it(m, 17, () => t(g), (y) => y.key, (y, x) => {
    var T = _g(), M = Ge(T);
    let R;
    var L = f(M);
    let K;
    var I = p(L, 2);
    {
      var q = (Te) => {
        var Re = dg(), De = f(Re);
        {
          var we = (pe) => {
            var Y = Qt("…");
            k(pe, Y);
          }, ce = (pe) => {
            var Y = ug(), xe = f(Y);
            z(() => ve(xe, "d", t(x).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(pe, Y);
          };
          V(De, (pe) => {
            t(x).loading ? pe(we) : pe(ce, -1);
          });
        }
        z(() => {
          ve(Re, "aria-expanded", t(x).expanded), ve(Re, "aria-label", `${t(x).expanded ? "Close" : "Open"} ${t(x).name ?? ""}`), ve(Re, "title", t(x).expanded ? "Close" : "Open");
        }), Q("click", Re, () => h(t(x).key)), k(Te, Re);
      }, D = (Te) => {
        var Re = fg();
        k(Te, Re);
      };
      V(I, (Te) => {
        t(x).deeper ? Te(q) : Te(D, -1);
      });
    }
    var H = p(I, 2);
    {
      var P = (Te) => {
        var Re = vg(), De = f(Re);
        z(() => N(De, t(x).key)), k(Te, Re);
      }, W = (Te) => {
        var Re = hg(), De = f(Re);
        z(() => {
          ve(Re, "title", `Show the kept files in ${t(x).key ?? ""}`), N(De, t(x).name);
        }), Q("click", Re, () => n.onpick(t(x))), k(Te, Re);
      };
      V(H, (Te) => {
        t(x).depth === 0 ? Te(P) : Te(W, -1);
      });
    }
    var oe = p(H, 2), ie = f(oe), he = p(oe, 2), re = f(he), ee = p(he, 2), _e = f(ee);
    {
      var Ee = (Te) => {
        var Re = pg();
        z(() => {
          Re.disabled = o() || t(x).excluded, ve(Re, "aria-label", `Exclude ${t(x).name ?? ""}`), ve(Re, "title", t(x).excluded ? "Already excluded" : `Exclude everything in ${t(x).key}, subfolders included. Saved at once.`);
        }), Q("click", Re, () => n.onexclude(t(x))), k(Te, Re);
      };
      V(_e, (Te) => {
        t(x).depth > 0 && Te(Ee);
      });
    }
    var le = p(M, 2);
    {
      var de = (Te) => {
        var Re = gg();
        let De;
        z((we) => De = Tt(Re, "", De, we), [
          () => ({
            "padding-left": `${Math.min(t(x).depth, _) * 11 + 24}px`
          })
        ]), k(Te, Re);
      }, $ = (Te) => {
        var Re = mg();
        let De;
        var we = f(Re);
        z(
          (ce, pe, Y) => {
            De = Tt(Re, "", De, ce), N(we, `${pe ?? ""} files directly inside · ${Y ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(t(x).depth, _) * 11 + 24}px`
            }),
            () => ot(t(x).here.paths),
            () => Rn(t(x).here.bytes)
          ]
        ), k(Te, Re);
      };
      V(le, (Te) => {
        t(x).expanded && t(x).failed ? Te(de) : t(x).expanded && t(x).here && t(x).here.paths > 0 && Te($, 1);
      });
    }
    var me = p(le, 2);
    {
      var ae = (Te) => {
        var Re = bg();
        let De;
        z((we) => De = Tt(Re, "", De, we), [
          () => ({
            "padding-left": `${Math.min(t(x).depth, _) * 11 + 24}px`
          })
        ]), k(Te, Re);
      };
      V(me, (Te) => {
        t(x).truncated && Te(ae);
      });
    }
    z(
      (Te, Re, De) => {
        R = je(M, 1, "row svelte-pucy57", null, R, {
          picked: s() === t(x).key,
          gone: t(x).excluded
        }), K = Tt(L, "", K, Te), N(ie, Re), N(re, De);
      },
      [
        () => ({ width: `${Math.min(t(x).depth, _) * 11}px` }),
        () => ot(t(x).paths),
        () => Rn(t(x).bytes)
      ]
    ), k(y, T);
  }), k(e, w), wt();
}
Ct(["click"]);
var xg = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), kg = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Sg = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Eg = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Mg = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Tg = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Ag = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Rg = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Pg(e, n) {
  _t(n, !0);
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
        ["headerSide", "Sides", 0, (P) => Math.floor(P / 2), 1],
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
  let i = /* @__PURE__ */ X(xt(gd())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(xt(Li())), h = /* @__PURE__ */ X(xt(window.innerWidth));
  const v = (P) => t(d) === "light" ? P.light : P.dark, g = (P) => P in Nr ? Nr : hr, _ = (P) => `rgba(${P.r}, ${P.g}, ${P.b}, ${P.a})`, w = /* @__PURE__ */ j(() => JSON.stringify(t(i), null, 2));
  En(() => {
    const P = localStorage.getItem(r);
    if (P)
      try {
        b(i, bs(JSON.parse(P)), !0);
        return;
      } catch {
      }
    mo();
  });
  function m(P) {
    b(i, bs({ ...t(i), ...P }), !0), localStorage.setItem(r, JSON.stringify(t(i))), b(u, !1);
  }
  function y(P) {
    b(i, bs(P), !0), localStorage.setItem(r, JSON.stringify(t(i))), b(u, !1);
  }
  function x(P) {
    m({ [P]: g(P)[P] });
  }
  function T() {
    b(d, Ni(t(d) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(t(w)), b(u, !0);
  }
  var R = Rg();
  let L;
  var K = f(R), I = p(f(K), 4), q = f(I), D = p(K, 2);
  {
    var H = (P) => {
      var W = Ag();
      {
        const Ce = (ze, Pe = hn, Ne = hn, Xe = hn) => {
          var Je = xg();
          let nt;
          z(() => {
            nt = je(Je, 1, "undo svelte-1hh0fwb", null, nt, { idle: !Ne() }), ve(Je, "aria-label", `Reset ${Pe() ?? ""}`);
          }), Q("click", Je, function(...We) {
            Xe()?.apply(this, We);
          }), k(ze, Je);
        };
        var oe = p(f(W), 2);
        it(oe, 17, () => a, Wn, (ze, Pe) => {
          var Ne = Sg(), Xe = f(Ne), Je = f(Xe), nt = p(Xe, 2), We = f(nt), ft = p(nt, 2);
          it(ft, 17, () => t(Pe).rows, Wn, (St, yt) => {
            var Et = /* @__PURE__ */ j(() => Dr(t(yt), 5));
            let et = () => t(Et)[0], pt = () => t(Et)[1], at = () => t(Et)[2], ut = () => t(Et)[3], tt = () => t(Et)[4];
            const O = /* @__PURE__ */ j(() => t(i)[et()] !== g(et())[et()]), B = /* @__PURE__ */ j(() => typeof ut() == "function" ? ut()(t(h)) : ut());
            var fe = kg();
            let C;
            var ne = f(fe), ye = f(ne), be = p(ne, 2), Le = p(be, 2), J = p(Le, 2);
            Ce(J, pt, () => t(O), () => () => x(et())), z(() => {
              C = je(fe, 1, "row svelte-1hh0fwb", null, C, { moved: t(O) }), N(ye, pt()), ve(be, "min", at()), ve(be, "max", t(B)), ve(be, "step", tt()), ve(be, "aria-label", pt()), Xr(be, t(i)[et()]), ve(Le, "min", at()), ve(Le, "max", t(B)), ve(Le, "step", tt()), ve(Le, "aria-label", `${pt() ?? ""} value`), Xr(Le, t(i)[et()]);
            }), Q("input", be, (ke) => m({ [et()]: Number(ke.currentTarget.value) })), Q("input", Le, (ke) => m({ [et()]: Number(ke.currentTarget.value) })), k(St, fe);
          }), z(() => {
            N(Je, t(Pe).title), N(We, t(Pe).note);
          }), k(ze, Ne);
        });
        var ie = p(oe, 2), he = f(ie), re = p(ie, 2), ee = f(re), _e = p(re, 2);
        it(_e, 17, () => pd, Wn, (ze, Pe) => {
          const Ne = /* @__PURE__ */ j(() => v(t(Pe))), Xe = /* @__PURE__ */ j(() => t(i)[t(Ne)]), Je = /* @__PURE__ */ j(() => t(Pe).base[t(Ne)]);
          var nt = Mg(), We = f(nt), ft = f(We), St = p(ft), yt = f(St), Et = p(We, 2), et = f(Et), pt = p(Et, 2);
          it(pt, 17, () => o, Wn, (O, B) => {
            var fe = /* @__PURE__ */ j(() => Dr(t(B), 3));
            let C = () => t(fe)[0], ne = () => t(fe)[1], ye = () => t(fe)[2];
            const be = /* @__PURE__ */ j(() => t(Xe)[C()] !== t(Je)[C()]);
            var Le = Eg();
            let J;
            var ke = f(Le), Ue = f(ke), Fe = p(ke, 2), Ae = p(Fe, 2), Oe = p(Ae, 2);
            Ce(Oe, ne, () => t(be), () => () => m({
              [t(Ne)]: { ...t(Xe), [C()]: t(Je)[C()] }
            })), z(() => {
              J = je(Le, 1, "row svelte-1hh0fwb", null, J, { moved: t(be) }), N(Ue, ne()), ve(Fe, "max", ye()), ve(Fe, "step", ye() === 1 ? 0.01 : 1), ve(Fe, "aria-label", `${t(d) ?? ""} ${s[t(Pe).dark].title ?? ""} ${ne() ?? ""}`), Xr(Fe, t(Xe)[C()]), ve(Ae, "max", ye()), ve(Ae, "step", ye() === 1 ? 0.01 : 1), ve(Ae, "aria-label", `${t(d) ?? ""} ${s[t(Pe).dark].title ?? ""} ${ne() ?? ""} value`), Xr(Ae, t(Xe)[C()]);
            }), Q("input", Fe, (qe) => m({
              [t(Ne)]: {
                ...t(Xe),
                [C()]: Number(qe.currentTarget.value)
              }
            })), Q("input", Ae, (qe) => m({
              [t(Ne)]: {
                ...t(Xe),
                [C()]: Number(qe.currentTarget.value)
              }
            })), k(O, Le);
          });
          var at = p(pt, 2);
          let ut;
          var tt = f(at);
          z(
            (O, B) => {
              N(ft, `${s[t(Pe).dark].title ?? ""} `), N(yt, t(d)), N(et, s[t(Pe).dark].note), ut = Tt(at, "", ut, O), N(tt, B);
            },
            [
              () => ({ background: _(t(Xe)) }),
              () => _(t(Xe))
            ]
          ), k(ze, nt);
        });
        var Ee = p(_e, 2), le = p(f(Ee), 4);
        let Ke;
        var de = f(le), $ = f(de), me = p(de, 2);
        Ce(me, () => "Blur at the edge", () => t(i).blurEdge !== Nr.blurEdge, () => () => x("blurEdge"));
        var ae = p(Ee, 2), Te = p(f(ae), 4);
        it(Te, 21, () => l, Wn, (ze, Pe) => {
          var Ne = /* @__PURE__ */ j(() => Dr(t(Pe), 2));
          let Xe = () => t(Ne)[0], Je = () => t(Ne)[1];
          var nt = Tg(), We = f(nt), ft = f(We), St = p(We);
          z(() => {
            N(ft, Xe()), N(St, ` — ${Je() ?? ""}`);
          }), k(ze, nt);
        });
        var Re = p(ae, 2), De = p(f(Re), 4), we = f(De), ce = p(we, 2), pe = p(ce, 2), Y = f(pe), xe = p(De, 2);
        z(() => {
          N(he, `The five colours below are per theme, and you are editing the ${t(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ee, `Edit the ${t(d) === "dark" ? "light" : "dark"} colours`), Ke = je(le, 1, "row toggle svelte-1hh0fwb", null, Ke, { moved: t(i).blurEdge !== Nr.blurEdge }), Zu($, t(i).blurEdge), N(Y, t(u) ? "Copied" : "Copy"), Xr(xe, t(w));
        }), Q("click", re, T), Q("change", $, (ze) => m({ blurEdge: ze.currentTarget.checked })), Q("click", we, () => y(hr)), Q("click", ce, () => y(Nr)), Q("click", pe, M);
      }
      k(P, W);
    };
    V(D, (P) => {
      t(c) && P(H);
    });
  }
  z(() => {
    L = je(R, 1, "tuner svelte-1hh0fwb", null, L, { folded: !t(c) }), ve(I, "title", t(c) ? "Fold away" : "Open"), N(q, t(c) ? "–" : "+");
  }), bi("innerWidth", (P) => b(h, P, !0)), Q("click", I, () => b(c, !t(c))), k(e, R), wt();
}
Ct(["click", "input", "change"]);
function Cs(e, n, r, a) {
  const s = e + n;
  return s < 0 || s >= r && a ? null : s;
}
var Cg = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), Lg = /* @__PURE__ */ A("<h2> </h2>"), Ng = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Og = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Ig = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Dg = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), jg = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), zg = /* @__PURE__ */ A("<!> <!> <!>", 1), Fg = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Bg = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), qg = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Hg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Kg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Yg = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), Ug = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Wg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Gg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Xg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Vg = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), Jg = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Zg(e, n) {
  _t(n, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(xt([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(xt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), w = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), y = /* @__PURE__ */ X(!1), x = /* @__PURE__ */ X(!1), T = /* @__PURE__ */ X(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), M = /* @__PURE__ */ X(null), R = /* @__PURE__ */ X(null), L = /* @__PURE__ */ X(0), K = /* @__PURE__ */ X(null), I = /* @__PURE__ */ X(xt({})), q = /* @__PURE__ */ X("newest");
  const D = /* @__PURE__ */ j(() => t(q) === "newest" || t(q) === "oldest");
  let H = /* @__PURE__ */ X(xt(
    ud()
    // "above" their days, "beside" them, or "off"
  )), P = /* @__PURE__ */ X(xt(yv())), W = /* @__PURE__ */ X(null), oe = /* @__PURE__ */ X(null), ie = /* @__PURE__ */ X(null), he = /* @__PURE__ */ X(null), re = /* @__PURE__ */ X(xt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ee = /* @__PURE__ */ j(() => t(ie) ? t(he) : t(oe)), _e = /* @__PURE__ */ j(() => t(ie) ? t(re) : t(T));
  let Ee = /* @__PURE__ */ X(null), le = /* @__PURE__ */ X(!1), de = /* @__PURE__ */ X(xt([])), $ = /* @__PURE__ */ X(null), me = null;
  const ae = /* @__PURE__ */ j(() => al[t(s)]), Te = /* @__PURE__ */ j(() => t(ae).table !== !1), Re = /* @__PURE__ */ j(() => t(Te) || t(ae).tree === !0), De = /* @__PURE__ */ j(() => t(ae).sheet !== !1 && (t(c) !== null || !t(Re))), we = /* @__PURE__ */ j(() => ({
    sort: t(q),
    ...il(t(P)),
    ...Object.fromEntries(Object.entries(t(I)).filter(([, S]) => S.length > 0))
  })), ce = /* @__PURE__ */ j(() => t(I).kind?.length ? { kind: t(I).kind } : {}), pe = /* @__PURE__ */ j(() => ({
    sort: "oldest",
    day: t(ie)?.day,
    ...il(t(P)),
    ...t(ce)
  })), Y = /* @__PURE__ */ j(() => t(P).on ? t(P).look : "plain"), xe = /* @__PURE__ */ j(() => t(de).map((S) => S.key)), Ce = /* @__PURE__ */ j(() => up(t(de))), Ke = /* @__PURE__ */ j(() => Hi(t(P)));
  kt(() => {
    t(Ke), Zt(() => {
      b(de, [], !0), t(
        R
        // it would bring back stacks that are gone
      )?.undo && b(R, null);
    });
  }), kt(() => {
    t(we), Zt(() => {
      b($, null);
    });
  });
  const ze = /* @__PURE__ */ j(() => t(a) === "grid" ? `grid:${JSON.stringify(t(we))}` : `triage:${t(s)}:${JSON.stringify(t(c))}`), Pe = /* @__PURE__ */ j(() => t(ae).rule === !1 || t(u).size === 0 ? [] : t(l).filter((S) => t(u).has(S.key)).map((S) => t(ae).toRule(S, t(o))).filter((S) => S && Di(t(h)?.rules ?? [], S) !== "exclude")), Ne = /* @__PURE__ */ j(() => (t(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Xe = rd();
  function Je(S, Z = null) {
    const { text: Me, again: Ve } = eh(S), ht = new Set(t(M)?.retries);
    Z && Ve && ht.add(Z), b(M, { text: Me, retries: ht }, !0);
  }
  function nt() {
    const { retries: S } = t(M);
    b(M, null);
    for (const Z of S) Z();
  }
  async function We(S, Z = null) {
    try {
      return t(M)?.retries.size || b(M, null), await S();
    } catch (Me) {
      return Je(Me, Z), null;
    }
  }
  function ft(S, { undo: Z = null } = {}) {
    b(R, { text: S, undo: Z }, !0);
  }
  const St = () => t(ee)?.refresh();
  async function yt(S) {
    const Z = await S;
    return t(M)?.retries.has(St) && b(M, null), Z;
  }
  function Et({ error: S, ...Z }) {
    return S && Je(S, St), Z;
  }
  const et = ad(
    () => {
      b(m, !0), We(async () => {
        const S = t(c), Z = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: Me, value: Ve } = await Xe(() => It.counts(S, Z));
        Me || (b(h, Ve, !0), b(v, S, !0));
      }).finally(() => {
        b(m, !1);
      });
    },
    220
  );
  async function pt() {
    b(g, "loading");
    const S = await We(() => It.files());
    b(g, S, !0), b(w, !1), b(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function at(S = !1) {
    if (t(a) !== "triage" || !t(Te)) {
      b(l, [], !0);
      return;
    }
    b(x, !0);
    const Z = t(ae).name === "source_folder" && t(o) ? { root: t(o) } : {};
    S && (Z.live = "1");
    const Me = await We(() => It.screen(t(ae).name, Z));
    b(l, Me?.rows ?? [], !0), b(x, !1);
  }
  let ut = !1;
  kt(() => {
    t(s), t(a), Zt(() => {
      b(i, null), b(c, null), b(o, null), C(), t(a) === "triage" && (at(), et.now(), ut || (ut = !0, pt()));
    });
  }), kt(() => {
    t(o), Zt(() => {
      t(a) === "triage" && (C(), at());
    });
  });
  async function tt() {
    await We(
      async () => {
        b(K, await It.facets(), !0);
      },
      tt
    );
  }
  En(tt), kt(() => {
    if (!t(K)) return;
    const S = t(K).stacking?.levels ?? [];
    Zt(() => {
      const Z = xv(t(P), S);
      Z !== t(P) && b(P, ll(Z), !0);
    });
  });
  function O(S, Z) {
    b(I, { ...t(I), [S]: Z }, !0);
  }
  function B(S) {
    if (t(ae).sheet !== !1) {
      if (t(ae).drill && !t(o)) {
        b(i, S.key, !0), b(
          c,
          {
            ...t(ae).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, S.key, !0), et();
        return;
      }
      b(i, S.key, !0), b(
        c,
        {
          ...t(ae).toRule(S, t(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), et();
    }
  }
  function fe(S, Z, Me) {
    const Ve = new Set(t(u)), ht = !Ve.has(S.key), ln = Me && t(d) !== null ? t(l).findIndex((Rt) => Rt.key === t(d)) : -1, [gn, Dt] = ln < 0 ? [Z, Z] : ln < Z ? [ln, Z] : [Z, ln];
    for (let Rt = gn; Rt <= Dt; Rt++)
      ht ? Ve.add(t(l)[Rt].key) : Ve.delete(t(l)[Rt].key);
    b(u, Ve, !0), b(d, S.key, !0);
  }
  function C() {
    b(u, /* @__PURE__ */ new Set(), !0), b(d, null);
  }
  function ne(S) {
    b(c, S, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), et();
  }
  function ye(S = !1) {
    b(c, null), b(i, null), S && b(o, null), et.now();
  }
  async function be() {
    b(
      w,
      !0
      // the distinct-content number now says so on its face
    ), hu(L), await at(), et.now();
  }
  async function Le() {
    if (!t(c)) return;
    b(y, !0);
    const S = t(c).at === "end" ? void 0 : 0, Z = await We(() => It.addRule(
      {
        column: t(c).column,
        op: t(c).op,
        value: t(c).value,
        decision: t(c).decision ?? "exclude",
        note: `screen ${t(ae).id} ${t(ae).title}`
      },
      S
    ));
    b(y, !1), Z && (b(c, null), b(i, null), await be());
  }
  async function J() {
    const S = t(Pe);
    if (!S.length) {
      C();
      return;
    }
    b(y, !0);
    for (const Z of S)
      if (!await We(() => It.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${t(ae).id} ${t(ae).title}`
      }))) break;
    b(y, !1), C(), b(c, null), b(i, null), await be();
  }
  async function ke(S) {
    if (!S || _o(t(Ne), S)) return;
    b(y, !0);
    const Z = await We(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${t(ae).id} ${t(ae).title}`
    }));
    b(y, !1), Z && await be();
  }
  const Ue = (S) => ke(Ii(S.p ?? "")), Fe = (S) => ke(S.key);
  async function Ae(S) {
    b(y, !0), await We(() => It.deleteRule(S.id)), b(y, !1), await be();
  }
  async function Oe(S, Z) {
    b(y, !0), await We(() => It.moveRule(S.id, Z)), b(y, !1), await be();
  }
  async function qe() {
    await We(async () => {
      b(K, await It.facets(), !0);
    });
  }
  async function Ze(S, Z) {
    const Me = await We(() => It.override(S.s, Z));
    return Me ? (b(w, !0), et(), Me.decision) : S.o ?? null;
  }
  async function Qe(S) {
    if (t(a) !== "grid") return It.page(t(c), S);
    const Z = t(ze), Me = S ? 1e3 : 200, Ve = await yt(It.photos({ limit: Me, ...t(we), ...S || {} }));
    return t(de).length && Z === t(ze) && b(de, ip(t(de), Ve.photos.map(Wr)), !0), Ve;
  }
  const rt = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Se(S, Z, Me, Ve = !1) {
    if (t(a) === "grid") {
      if (t(le) && !t(ie)) {
        if (Ve && t($) !== null) {
          const ht = t(oe)?.itemsBetween(t($), Me) ?? [];
          b(de, Ms(t(de), ht.map(Wr), !$e(S)), !0);
        } else
          b(de, ml(t(de), Wr(S)), !0);
        b($, Me, !0);
        return;
      }
      Ye(S, Z, Me);
      return;
    }
    We(() => It.revealOrigin(S.id));
  }
  function Ye(S, Z, Me) {
    b(
      W,
      {
        name: S.k ?? null,
        frames: rt(S),
        cover: S.id,
        origin: Z && Wp(Z),
        prints: Z ? Gp(Z) : /* @__PURE__ */ new Map(),
        at: Me,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const $e = (S) => t(de).some((Z) => Z.key === rs(S));
  function mt(S, Z) {
    me = {
      from: t(de),
      adding: S === null || !$e(S)
    }, Z !== null && b($, Z, !0);
  }
  function gt(S) {
    b(de, Ms(me.from, S.map(Wr), me.adding), !0);
  }
  function Kt() {
    me = null;
  }
  function Yt() {
    b(de, [], !0), b($, null);
  }
  function sn() {
    const S = t(de);
    Yt(), !(S.length < 2) && ft("Selection cleared", {
      undo: () => {
        b(le, !0), b(de, S, !0);
      }
    });
  }
  function Lt(S, Z) {
    b(le, !0), b(de, ml(t(de), Wr(S)), !0), b($, Z, !0);
  }
  async function Ot(S, Z = !1) {
    const Me = t(ze), { from: Ve, items: ht } = await t(oe)?.dayAround(S) ?? { from: S, items: [] };
    !ht.length || Me !== t(ze) || (b(le, !0), b(de, Ms(t(de), ht.map(Wr), Z || !ht.every($e)), !0), b($, Ve, !0));
  }
  function Mt(S, Z, Me) {
    Me || t(le) ? Ot(Z) : S && un({ day: S }, Z);
  }
  const At = /* @__PURE__ */ j(() => t(W) !== null && Cs(t(W).at, -1, t(_e).count, t(_e).exhausted) !== null), te = /* @__PURE__ */ j(() => t(W) !== null && Cs(t(W).at, 1, t(_e).count, t(_e).exhausted) !== null), Ie = 120;
  let Be = !1, dt = 0;
  async function Bt(S, Z = !1) {
    const Me = performance.now();
    if (!t(W) || Be || Z && Me - dt < Ie) return;
    const Ve = Cs(t(W).at, S, t(_e).count, t(_e).exhausted);
    if (Ve !== null) {
      dt = Me, Be = !0;
      try {
        const ht = await t(ee)?.walkTo(Ve);
        if (!ht || !t(W)) return;
        Ye(ht.item, ht.tile, Ve), t(W).still = !0;
      } finally {
        Be = !1;
      }
    }
  }
  kt(() => {
    const S = t(W)?.at;
    if (S === void 0) return;
    const Z = setTimeout(
      () => {
        for (const Me of [S + 1, S - 1]) {
          const Ve = Me >= 0 && Me < t(_e).count ? t(ee)?.tileAt(Me)?.item : null;
          Ve && (new Image().src = `/d/${Ve.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Z);
  });
  async function on() {
    const S = t(W)?.at ?? null;
    b(W, null), await Tr(), S !== null && t(ee)?.focusTile(S);
  }
  function Mn(S) {
    We(() => It.revealPhoto(S.id));
  }
  let Cn = /* @__PURE__ */ X(!1);
  async function E(S) {
    if (t(Cn)) return !1;
    b(Cn, !0);
    try {
      return await We(async () => (await It.fixStack(S), !0)) ? (t(
        ie
        // hidden, so it waits until it is shown
      ) && t(oe)?.refresh(), await t(ee)?.refresh(), !0) : !1;
    } finally {
      b(Cn, !1);
    }
  }
  async function F(S, Z) {
    const { frames: Me, cover: Ve, taken: ht } = t(W), ln = S === "cover" ? sh(Me, Z) : S === "remove" ? oh(Z) : lh(Me, ht);
    if (!await E(ln) || (ft(S === "reset" && Me.length === 1 ? "Put back in its stack" : U[S]), !t(W))) return;
    const gn = S === "remove" ? Me.filter((Ln) => Ln.id !== Z.id) : Me, Dt = S === "cover" ? Z : gn.find((Ln) => Ln.id === Ve) ?? gn[0], Rt = await t(ee)?.indexOf(Dt.id) ?? -1;
    if (!t(W)) return;
    if (Rt < 0) {
      b(W, null);
      return;
    }
    const { item: mn, tile: wr } = t(ee).tileAt(Rt);
    Ye(mn, wr, Rt), t(W).still = !0, t(W).taken = S === "remove" ? [...ht, Z.s] : S === "reset" ? [] : ht;
  }
  const U = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function G() {
    const [S] = t(de)[0].ids, { photos: Z } = t(Ce);
    if (!await E(ah(t(de)))) return;
    Yt(), ft(`Stacked ${ot(Z)} photos`);
    const Me = await t(oe)?.indexOf(S) ?? -1;
    Me >= 0 && t(oe).flash(Me);
  }
  function ue(S, Z, Me, Ve, ht) {
    b(Ee, { item: S, tile: Z, at: Me, x: Ve, y: ht }, !0);
  }
  function ge() {
    const S = t(Ee)?.at ?? null;
    b(Ee, null), S !== null && t(ee)?.focusTile(S);
  }
  function He({ item: S, tile: Z, at: Me }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ye(S, Z, Me)
      },
      ...t(ie) ? [] : [
        {
          label: "Same day",
          run: () => un({ photo: S.id }, Me)
        }
      ],
      { label: "Show in folder", run: () => Mn(S) },
      ...t(ie) ? [] : [
        {
          label: $e(S) ? "Deselect" : "Select",
          run: () => Lt(S, Me)
        }
      ],
      ...!t(ie) && t(D) && t(H) !== "off" ? [{ label: "Select whole day", run: () => Ot(Me, !0) }] : []
    ];
  }
  const bt = (S) => It.day({ photo: S, ...t(ce) }).catch(() => null), qt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Ht(S, Z) {
    const Me = await We(() => It.day({ ...S, ...t(ce) }), Z);
    return Me && !Me.day && ft("That photo has no date, so it is not in any day"), Me?.day ? Me : null;
  }
  let Ut = null;
  async function un(S, Z) {
    const Me = await Ht(S, () => un(S, Z));
    if (!Me || t(ie)) return;
    const Ve = S.photo ?? null;
    b(W, null), Ut = Z, history.pushState({ photo: Ve, entered: !0 }, "", qt(Me.day)), b(ie, { ...Me, photo: Ve }, !0);
  }
  async function _r(S) {
    const Z = await Ht({ day: S }, () => _r(S));
    !Z || !t(ie) || (history.replaceState({ ...history.state, photo: null }, "", qt(Z.day)), b(ie, { ...Z, photo: null }, !0));
  }
  function ua() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", qt(null)), vt();
  }
  async function vt() {
    b(W, null), b(Ee, null), t(ie) && (b(ie, null), await Tr(), Ut !== null && t(oe)?.flash(Ut), Ut = null);
  }
  async function Wt() {
    const S = new URLSearchParams(location.search).get("day"), Z = S ? await Ht({ day: S }, Wt) : null;
    if (!Z) {
      vt();
      return;
    }
    b(W, null), b(Ee, null), b(ie, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  En(Wt), kt(() => {
    const S = t(ie)?.photo, Z = t(he);
    !S || !Z || Zt(async () => {
      const Me = await Z.indexOf(S);
      Me < 0 || t(ie)?.photo !== S || (await Z.walkTo(Me), Z.flash(Me));
    });
  });
  const Ca = (S) => yt(It.photos({ limit: 500, ...t(pe), ...S || {} }));
  async function La() {
    const { photos: S } = t(Ce);
    try {
      await navigator.clipboard.writeText(fp(
        {
          stacking: t(P),
          sort: t(q),
          filters: t(I)
        },
        t(de)
      )), ft(`Copied the ${S === 1 ? "id" : "ids"} of ${ot(S)} ${S === 1 ? "photo" : "photos"}`);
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
  function Yi(S) {
    S.key !== "Escape" || t(a) !== "grid" || t(W) || t(Ee) || document.querySelector(".popover") || (t(ie) ? ua() : t(de).length ? sn() : b(le, !1));
  }
  kt(() => {
    document.title = t(ie) ? `${Sr(t(ie).day)} · Photos` : t(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var xo = Jg();
  Pt("popstate", an, Wt), Pt("keydown", an, Yi, !0);
  var ko = Ge(xo);
  {
    var Ui = (S) => {
      {
        let Z = /* @__PURE__ */ j(() => t(D) ? t(H) : null), Me = /* @__PURE__ */ j(() => t(P).on && t(de).length > 1 ? G : null);
        Zv(S, {
          get facets() {
            return t(K);
          },
          get filters() {
            return t(I);
          },
          get sort() {
            return t(q);
          },
          get dates() {
            return t(Z);
          },
          get stacking() {
            return t(P);
          },
          get total() {
            return t(_e).total;
          },
          get tiles() {
            return t(_e).tiles;
          },
          get stacked() {
            return t(_e).stacked;
          },
          get loading() {
            return t(_e).loading;
          },
          get day() {
            return t(ie);
          },
          onday: _r,
          onleaveday: ua,
          get selecting() {
            return t(le);
          },
          get selectedTally() {
            return t(Ce);
          },
          onfilter: O,
          onsort: (Ve) => b(q, Ve, !0),
          ondates: (Ve) => b(H, dd(Ve), !0),
          onstack: (Ve) => b(P, ll(Ve), !0),
          onclear: () => b(I, {}, !0),
          onselecting: (Ve) => {
            b(le, Ve, !0), Ve || sn();
          },
          oncopy: La,
          get onstackthese() {
            return t(Me);
          },
          get fixing() {
            return t(Cn);
          },
          ondeselect: sn,
          ontriage: () => b(a, "triage")
        });
      }
    };
    V(ko, (S) => {
      t(a) === "grid" && S(Ui);
    });
  }
  var So = p(ko, 2);
  {
    var Wi = (S) => {
      Pg(S, {});
    };
    V(So, (S) => {
      r && S(Wi);
    });
  }
  var ds = p(So, 2);
  let Eo;
  var Mo = f(ds);
  {
    var Gi = (S) => {
      var Z = Fg(), Me = f(Z), Ve = p(Me, 4);
      it(Ve, 21, () => al, Wn, (rn, bn, Qn) => {
        var Nt = Cg();
        let _n;
        var qn = f(Nt), cr = f(qn), Jt = p(qn, 1, !0);
        z(() => {
          _n = je(Nt, 1, "nav svelte-1n46o8q", null, _n, { on: Qn === t(s) }), ve(Nt, "aria-current", Qn === t(s) ? "page" : void 0), N(cr, t(bn).id), N(Jt, t(bn).title);
        }), Q("click", Nt, () => b(s, Qn, !0)), k(rn, Nt);
      });
      var ht = p(Ve, 2);
      {
        var ln = (rn) => {
          var bn = Lg(), Qn = f(bn);
          z(() => N(Qn, t(ae).picker)), k(rn, bn);
        };
        V(ht, (rn) => {
          t(ae).picker && rn(ln);
        });
      }
      var gn = p(ht, 2);
      {
        var Dt = (rn) => {
          var bn = zg(), Qn = Ge(bn);
          {
            var Nt = (Jt) => {
              var dn = Dg(), fn = f(dn);
              {
                var Hn = (er) => {
                  var tr = Ng(), vn = Ge(tr), nr = /* @__PURE__ */ j(() => ye.bind(null, !0)), da = p(vn, 2), fa = f(da);
                  z(() => N(fa, `in ${t(o) ?? ""}`)), Q("click", vn, function(...va) {
                    t(nr)?.apply(this, va);
                  }), k(er, tr);
                }, $n = (er) => {
                  var tr = Ig(), vn = Ge(tr), nr = f(vn), da = p(vn, 2);
                  {
                    var fa = (va) => {
                      var sc = Og();
                      k(va, sc);
                    };
                    V(da, (va) => {
                      t(l)[0]?.scope === "whole inventory" && va(fa);
                    });
                  }
                  z(() => N(nr, t(ae).relive)), Q("click", vn, () => at(!0)), k(er, tr);
                };
                V(fn, (er) => {
                  t(ae).drill && t(o) ? er(Hn) : er($n, -1);
                });
              }
              k(Jt, dn);
            };
            V(Qn, (Jt) => {
              (t(ae).drill && t(o) || t(ae).relive) && Jt(Nt);
            });
          }
          var _n = p(Qn, 2);
          {
            var qn = (Jt) => {
              var dn = jg();
              k(Jt, dn);
            };
            V(_n, (Jt) => {
              t(x) && Jt(qn);
            });
          }
          var cr = p(_n, 2);
          {
            let Jt = /* @__PURE__ */ j(() => t(h)?.rules ?? []);
            sg(cr, {
              get rows() {
                return t(l);
              },
              get screen() {
                return t(ae);
              },
              get root() {
                return t(o);
              },
              get checked() {
                return t(u);
              },
              get rules() {
                return t(Jt);
              },
              get picked() {
                return t(i);
              },
              onpick: B,
              oncheck: fe
            });
          }
          k(rn, bn);
        };
        V(gn, (rn) => {
          t(Te) && rn(Dt);
        });
      }
      var Rt = p(gn, 2);
      {
        var mn = (rn) => {
          yg(rn, {
            get root() {
              return oa;
            },
            get version() {
              return t(L);
            },
            get excludedDirs() {
              return t(Ne);
            },
            get picked() {
              return t(i);
            },
            get busy() {
              return t(y);
            },
            onload: (bn) => We(() => It.tree(bn)),
            onpick: B,
            onexclude: Fe
          });
        };
        V(Rt, (rn) => {
          t(ae).tree && rn(mn);
        });
      }
      var wr = p(Rt, 2);
      {
        let rn = /* @__PURE__ */ j(() => t(h)?.rules ?? []), bn = /* @__PURE__ */ j(() => t(h)?.unmatched ?? null);
        lp(wr, {
          get rules() {
            return t(rn);
          },
          get unmatched() {
            return t(bn);
          },
          get busy() {
            return t(y);
          },
          ondelete: Ae,
          onmove: Oe
        });
      }
      var Ln = p(wr, 2);
      Qh(Ln, { oncomplete: qe }), Q("click", Me, () => b(a, "grid")), k(S, Z);
    };
    V(Mo, (S) => {
      t(a) === "triage" && S(Gi);
    });
  }
  var Xi = p(Mo, 2), To = f(Xi);
  {
    var Vi = (S) => {
      var Z = Ug(), Me = Ge(Z), Ve = f(Me), ht = p(Me, 2), ln = f(ht), gn = p(ht, 2);
      iv(gn, {
        get counts() {
          return t(h);
        },
        get files() {
          return t(g);
        },
        get filesAt() {
          return t(_);
        },
        get stale() {
          return t(w);
        },
        get busy() {
          return t(m);
        },
        onfiles: pt
      });
      var Dt = p(gn, 2);
      {
        var Rt = (Nt) => {
          qh(Nt, {});
        };
        V(Dt, (Nt) => {
          t(ae).name === "dimensions" && Nt(Rt);
        });
      }
      var mn = p(Dt, 2);
      {
        var wr = (Nt) => {
          var _n = Bg(), qn = f(_n), cr = f(qn), Jt = p(qn, 2), dn = f(Jt);
          {
            var fn = (vn) => {
              var nr = Qt("Already excluded.");
              k(vn, nr);
            }, Hn = (vn) => {
              var nr = Qt();
              z(
                (da, fa) => N(nr, `Saves ${da ?? ""} exclude ${t(Pe).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${fa ?? ""}`),
                [
                  () => ot(t(Pe).length),
                  () => t(Pe).length < t(u).size ? ` ${ot(t(u).size - t(Pe).length)} already excluded.` : ""
                ]
              ), k(vn, nr);
            };
            V(dn, (vn) => {
              t(Pe).length ? vn(Hn, -1) : vn(fn);
            });
          }
          var $n = p(Jt, 2), er = f($n), tr = p($n, 2);
          z(
            (vn, nr) => {
              N(cr, `${vn ?? ""} ticked`), $n.disabled = t(y) || !t(Pe).length, N(er, nr), tr.disabled = t(y);
            },
            [
              () => ot(t(u).size),
              () => t(y) ? "Saving…" : `Exclude ${ot(t(Pe).length)}`
            ]
          ), Q("click", $n, J), Q("click", tr, C), k(Nt, _n);
        };
        V(mn, (Nt) => {
          t(u).size && Nt(wr);
        });
      }
      var Ln = p(mn, 2);
      {
        let Nt = /* @__PURE__ */ j(() => t(v) === t(c) ? t(h) : null);
        np(Ln, {
          get candidate() {
            return t(c);
          },
          get screen() {
            return t(ae);
          },
          get saving() {
            return t(y);
          },
          get counts() {
            return t(Nt);
          },
          get busy() {
            return t(m);
          },
          onedit: ne,
          onconfirm: Le,
          onclear: ye
        });
      }
      var rn = p(Ln, 2);
      {
        var bn = (Nt) => {
          var _n = qg(), qn = f(_n), cr = f(qn);
          {
            var Jt = (fn) => {
              var Hn = Qt("No kept files match.");
              k(fn, Hn);
            }, dn = (fn) => {
              var Hn = Qt();
              z(($n) => N(Hn, `${$n ?? ""} files${t(T).loading ? " · loading…" : ""}`), [() => ot(t(T).total ?? t(T).count)]), k(fn, Hn);
            };
            V(cr, (fn) => {
              t(T).exhausted && !t(T).count ? fn(Jt) : fn(dn, -1);
            });
          }
          k(Nt, _n);
        }, Qn = (Nt) => {
          var _n = Yg(), qn = f(_n);
          {
            var cr = (dn) => {
              var fn = Hg();
              k(dn, fn);
            }, Jt = (dn) => {
              var fn = Kg(), Hn = Ge(fn), $n = f(Hn), er = p(Hn, 2), tr = f(er);
              z(() => {
                N($n, `${t(ae).prompt ?? ""} on the left`), N(tr, `Its files appear here${t(ae).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(dn, fn);
            };
            V(qn, (dn) => {
              t(ae).sheet === !1 ? dn(cr) : dn(Jt, -1);
            });
          }
          k(Nt, _n);
        };
        V(rn, (Nt) => {
          t(De) ? Nt(bn) : Nt(Qn, -1);
        });
      }
      z(() => {
        N(Ve, t(ae).title), N(ln, t(ae).blurb);
      }), k(S, Z);
    };
    V(To, (S) => {
      t(a) === "triage" && S(Vi);
    });
  }
  var Ao = p(To, 2);
  {
    var Ji = (S) => {
      var Z = Jn(), Me = Ge(Z);
      Hs(Me, () => t(a), (Ve) => {
        {
          let ht = /* @__PURE__ */ j(() => t(a) === "grid" ? null : t(h)?.page_paths ?? null), ln = /* @__PURE__ */ j(() => t(a) === "triage"), gn = /* @__PURE__ */ j(() => t(a) === "grid" && t(le)), Dt = /* @__PURE__ */ j(() => t(a) === "grid" ? t(Y) : "plain"), Rt = /* @__PURE__ */ j(() => !t(ie)), mn = /* @__PURE__ */ j(() => t(a) === "grid" && t(D) ? t(q) : null), wr = /* @__PURE__ */ j(() => t(a) === "grid" ? ue : null);
          Sn(
            Tl(Ve, {
              get key() {
                return t(ze);
              },
              fetchPage: Qe,
              get total() {
                return t(ht);
              },
              get triage() {
                return t(ln);
              },
              get excludedDirs() {
                return t(Ne);
              },
              get selecting() {
                return t(gn);
              },
              get selectedKeys() {
                return t(xe);
              },
              get look() {
                return t(Dt);
              },
              get active() {
                return t(Rt);
              },
              get dated() {
                return t(mn);
              },
              get dates() {
                return t(H);
              },
              onDay: Mt,
              get onMenu() {
                return t(wr);
              },
              onActivate: Se,
              onOverride: Ze,
              onExcludeFolder: Ue,
              onSweepStart: mt,
              onSweepMove: gt,
              onSweepEnd: Kt,
              onState: (Ln) => b(T, { ...t(T), ...Et(Ln) }, !0)
            }),
            (Ln) => b(oe, Ln, !0),
            () => t(oe)
          );
        }
      }), k(S, Z);
    };
    V(Ao, (S) => {
      (t(De) || t(a) === "grid") && S(Ji);
    });
  }
  var Ro = p(Ao, 2);
  {
    var Zi = (S) => {
      var Z = Vg(), Me = f(Z);
      {
        var Ve = (Dt) => {
          var Rt = Wg(), mn = p(Ge(Rt), 2);
          Q("click", mn, ua), k(Dt, Rt);
        }, ht = (Dt) => {
          var Rt = Gg(), mn = p(Ge(Rt), 2);
          Q("click", mn, () => b(I, {}, !0)), k(Dt, Rt);
        }, ln = /* @__PURE__ */ j(() => Object.values(t(I)).some((Dt) => Dt.length)), gn = (Dt) => {
          var Rt = Xg(), mn = p(Ge(Rt), 2);
          Q("click", mn, () => location.assign("/add")), k(Dt, Rt);
        };
        V(Me, (Dt) => {
          t(ie) ? Dt(Ve) : t(ln) ? Dt(ht, 1) : Dt(gn, -1);
        });
      }
      k(S, Z);
    };
    V(Ro, (S) => {
      t(a) === "grid" && t(_e).total === 0 && !t(_e).loading && S(Zi);
    });
  }
  var Qi = p(Ro, 2);
  {
    var $i = (S) => {
      {
        let Z = /* @__PURE__ */ j(() => JSON.stringify(t(pe)));
        Sn(
          Tl(S, {
            get key() {
              return t(Z);
            },
            fetchPage: Ca,
            get look() {
              return t(Y);
            },
            onMenu: ue,
            onActivate: Se,
            onState: (Me) => b(re, { ...t(re), ...Et(Me) }, !0)
          }),
          (Me) => b(he, Me, !0),
          () => t(he)
        );
      }
    };
    V(Qi, (S) => {
      t(ie) && S($i);
    });
  }
  var Po = p(ds, 2);
  {
    var ec = (S) => {
      {
        let Z = /* @__PURE__ */ j(() => t(ie) ? null : (Me) => un({ photo: Me }, t(W).at));
        Dh(S, {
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
          onfix: F,
          caption: bt,
          get onsameday() {
            return t(Z);
          },
          get back() {
            return t(At);
          },
          get forward() {
            return t(te);
          },
          onstep: Bt,
          onreveal: Mn,
          onclose: on
        });
      }
    };
    V(Po, (S) => {
      t(W) && S(ec);
    });
  }
  var Co = p(Po, 2);
  {
    var tc = (S) => {
      {
        let Z = /* @__PURE__ */ j(() => He(t(Ee)));
        Si(S, {
          get x() {
            return t(Ee).x;
          },
          get y() {
            return t(Ee).y;
          },
          get items() {
            return t(Z);
          },
          onclose: ge
        });
      }
    };
    V(Co, (S) => {
      t(Ee) && S(tc);
    });
  }
  var Lo = p(Co, 2);
  let No;
  var Oo = f(Lo);
  {
    var nc = (S) => {
      {
        let Z = /* @__PURE__ */ j(() => t(M)?.text), Me = /* @__PURE__ */ j(() => t(M)?.retries.size ? { label: "Try again", run: nt } : null);
        Al(S, {
          error: !0,
          get text() {
            return t(Z);
          },
          get action() {
            return t(Me);
          },
          onclose: () => b(M, null)
        });
      }
    };
    V(Oo, (S) => {
      t(M) && S(nc);
    });
  }
  var rc = p(Oo, 2);
  {
    var ac = (S) => {
      var Z = Jn(), Me = Ge(Z);
      Hs(Me, () => t(R), (Ve) => {
        {
          let ht = /* @__PURE__ */ j(() => t(R)?.text), ln = /* @__PURE__ */ j(() => t(R)?.undo ? { label: "Undo", run: t(R).undo } : null);
          Al(Ve, {
            get text() {
              return t(ht);
            },
            get action() {
              return t(ln);
            },
            onclose: () => b(R, null)
          });
        }
      }), k(S, Z);
    };
    V(rc, (S) => {
      t(R) && S(ac);
    });
  }
  z(() => {
    Eo = je(ds, 1, "shell", null, Eo, { bare: t(a) === "grid" }), No = je(Lo, 1, "status", null, No, {
      beside: t(a) === "triage",
      above: t(a) === "grid" && (t(W) || t(le) && !t(ie))
    });
  }), k(e, xo), wt();
}
Ct(["click"]);
af();
mo();
Nu(location.pathname === "/add" ? rv : Zg, { target: document.getElementById("app") });
