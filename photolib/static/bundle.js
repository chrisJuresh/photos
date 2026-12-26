var eo = Array.isArray, oc = Array.prototype.indexOf, Ua = Array.prototype.includes, as = Array.from, lc = Object.defineProperty, Qr = Object.getOwnPropertyDescriptor, ic = Object.getOwnPropertyDescriptors, cc = Object.prototype, uc = Array.prototype, Rl = Object.getPrototypeOf, Oo = Object.isExtensible;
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
const tn = 2, ta = 4, ss = 8, Cl = 1 << 24, jn = 16, Fn = 32, mr = 64, Cs = 128, zn = 512, Jt = 1024, Zt = 2048, Zn = 4096, pn = 8192, An = 16384, Kr = 32768, Ls = 1 << 25, Mr = 65536, Wa = 1 << 17, hc = 1 << 18, ca = 1 << 19, pc = 1 << 20, ar = 1 << 25, qr = 65536, Ga = 1 << 21, $r = 1 << 22, Sr = 1 << 23, jr = Symbol("$state"), gc = Symbol("legacy props"), mc = Symbol(""), Ll = Symbol("attributes"), Ns = Symbol("class"), Os = Symbol("style"), Is = Symbol("text"), Ba = Symbol("form reset"), Ta = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), _c = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function bc(e) {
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
const Cc = 1, Lc = 2, Nl = 4, Nc = 8, Oc = 16, Ic = 1, Dc = 4, jc = 8, zc = 16, Fc = 1, Bc = 2, qc = 4, Ol = 1, Hc = 2, Vt = Symbol("uninitialized"), Kc = "http://www.w3.org/1999/xhtml";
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
function kt(e, n = !1, r) {
  cn = {
    p: cn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      it
    ),
    l: null
  };
}
function St(e) {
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
  if (Or.length === 0 && !ka) {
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
  var n = it;
  if (n === null)
    return ut.f |= Sr, e;
  if ((n.f & Kr) === 0 && (n.f & ta) === 0)
    throw e;
  kr(e, n);
}
function kr(e, n) {
  if (!(n !== null && (n.f & An) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Cs) !== 0) {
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
function to(e) {
  (e.f & zn) !== 0 || e.deps === null ? zt(e, Jt) : zt(e, Zn);
}
function Bl(e) {
  if (e !== null)
    for (const n of e)
      (n.f & tn) === 0 || (n.f & qr) === 0 || (n.f ^= qr, Bl(
        /** @type {Derived} */
        n.deps
      ));
}
function ql(e, n, r) {
  (e.f & Zt) !== 0 ? n.add(e) : (e.f & Zn) !== 0 && r.add(e), Bl(e.deps), zt(e, Jt);
}
let Oa = !1;
function Jc(e) {
  var n = Oa;
  try {
    return Oa = !1, [e(), Oa];
  } finally {
    Oa = n;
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
let Io = !1;
function Zc() {
  Io || (Io = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            n[Ba]?.();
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
  Ra(() => {
    for (var o of n)
      e.removeEventListener(o, r);
  });
}
function cr(e) {
  var n = ut, r = it;
  Bn(null), or(null);
  try {
    return e();
  } finally {
    Bn(n), or(r);
  }
}
function $c(e, n, r, a = r) {
  e.addEventListener(n, () => cr(r));
  const s = (
    /** @type {any} */
    e[Ba]
  );
  s ? e[Ba] = () => {
    s(), a(!0);
  } : e[Ba] = () => a(!0), Zc();
}
function eu(e) {
  let n = 0, r = Hr(0), a;
  return () => {
    oo() && (t(r), os(() => (n === 0 && (a = rn(() => e(() => Sa(r)))), n += 1, () => {
      Gn(() => {
        n -= 1, n === 0 && (a?.(), a = void 0, Sa(r));
      });
    })));
  };
}
var tu = Mr | ca;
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
  #_ = eu(() => (this.#d = Hr(this.#p), () => {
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
        it
      );
      l.b = this, l.f |= Cs, a(o);
    }, this.parent = /** @type {Effect} */
    it.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Pa(() => {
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
        io(this.#o, n);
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
    var r = it, a = ut, s = cn;
    or(this.#a), Bn(this.#a), na(this.#a.ctx);
    try {
      return Tr.ensure(), n();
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
    return this.#_(), t(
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
    this.#o && (Sn(this.#o), this.#o = null), this.#n && (Sn(this.#n), this.#n = null), this.#i && (Sn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Dn(() => {
            var i = (
              /** @type {Effect} */
              it
            );
            i.b = this, i.f |= Cs, r(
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
function au(e, n, r, a) {
  const s = Ea;
  var o = e.filter((g) => !g.settled), l = n.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    it
  ), c = su(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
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
    Promise.all(r.map((g) => /* @__PURE__ */ ou(g))).then(d).catch((g) => kr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), Xa();
  }) : v();
}
function su() {
  var e = (
    /** @type {Effect} */
    it
  ), n = ut, r = cn, a = (
    /** @type {Batch} */
    st
  );
  return function(o = !0) {
    or(e), Bn(n), na(r), o && (e.f & An) === 0 && (a?.activate(), a?.apply());
  };
}
function Xa(e = !0) {
  or(null), Bn(null), na(null), e && st?.deactivate();
}
function Kl() {
  var e = (
    /** @type {Effect} */
    it
  ), n = e.b, r = (
    /** @type {Batch} */
    st
  ), a = !!n?.is_rendered();
  return n?.update_pending_count(1, r), r.increment(a, e), () => {
    n?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ea(e) {
  var n = tn | Zt;
  return it !== null && (it.f |= ca), {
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
      Vt
    ),
    wv: 0,
    parent: it,
    ac: null
  };
}
const _a = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ou(e, n, r) {
  let a = (
    /** @type {Effect | null} */
    it
  );
  a === null && wc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Hr(
    /** @type {V} */
    Vt
  ), l = !ut, i = /* @__PURE__ */ new Set();
  return xu(() => {
    var c = (
      /** @type {Effect} */
      it
    ), u = Pl();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Ta && u.reject(g);
      }).finally(Xa);
    } catch (g) {
      u.reject(g), Xa();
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
function D(e) {
  const n = /* @__PURE__ */ Ea(e);
  return oi(n), n;
}
// @__NO_SIDE_EFFECTS__
function no(e) {
  const n = /* @__PURE__ */ Ea(e);
  return n.equals = Dl, n;
}
function lu(e) {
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
function ro(e) {
  var n, r = it, a = e.parent;
  if (!_r && a !== null && e.v !== Vt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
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
  var n = ro(e);
  if (!e.equals(n) && (e.wv = ii(), (!st?.is_fork || e.deps === null) && (st !== null ? (st.capture(e, n, !0), Ds?.capture(e, n, !0)) : e.v = n, e.deps === null))) {
    zt(e, Jt);
    return;
  }
  _r || (Xn !== null ? (oo() || st?.is_fork) && Xn.set(e, n) : to(e));
}
function iu(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && cr(() => {
        n.ac.abort(Ta), n.ac = null;
      }), n.fn !== null && (n.teardown = hn), Ma(n, 0), lo(n));
}
function Ul(e) {
  if (e.effects !== null)
    for (const n of e.effects)
      n.teardown && n.fn !== null && aa(n);
}
let fs = null, Yr = null, st = null, Ds = null, Xn = null, js = null, ka = !1, vs = !1, Vr = null, qa = null;
var Do = 0;
let cu = 1;
class Tr {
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
    this.#e = !0, Do++ > 1e3 && (this.#h(), du());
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
        throw Xl(c), this.#_() || this.discard(), u;
      }
    if (st = null, s.length > 0) {
      var o = Tr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Vr = null, qa = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Gl(c, u);
      s.length > 0 && /** @type {unknown} */
      st.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Ds = this, jo(a), jo(r), Ds = null, this.#i?.resolve();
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
    n.f ^= Jt;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (Fn | mr)) !== 0, i = l && (o & Jt) !== 0, c = i || (o & pn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Jt : (o & ta) !== 0 ? r.push(s) : Ca(s) && ((o & jn) !== 0 && this.#u.add(s), aa(s));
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
    n.v !== Vt && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Sr) === 0 && (this.current.set(n, [r, a]), Xn?.set(n, r)), this.is_fork || (n.v = r);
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
      Do = 0, js = null, Vr = null, qa = null, vs = !1, st = null, Xn = null, zr.clear();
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
                (g.f & (jn | $r)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Wl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const b = this.current.get(v);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (An | pn | Wa)) === 0 && ao(v, u, i) && ((v.f & ($r | jn)) !== 0 ? (zt(v, Zt), h.schedule(v)) : h.#c.add(v));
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
      const n = st = new Tr();
      !vs && !ka && Gn(() => {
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
    if (js = n, n.b?.is_pending && (n.f & (ta | ss | Cl)) !== 0 && (n.f & Kr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var r = n; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Vr !== null && r === it && (ut === null || (ut.f & tn) === 0))
        return;
      if ((a & (mr | Fn)) !== 0) {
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
      n === null ? fs = r : n.#t = r, r === null ? Yr = n : r.#r = n, this.linked = !1;
    }
  }
}
function uu(e) {
  var n = ka;
  ka = !0;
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
    ka = n;
  }
}
function du() {
  try {
    Ec();
  } catch (e) {
    kr(e, js);
  }
}
let fr = null;
function jo(e) {
  var n = e.length;
  if (n !== 0) {
    for (var r = 0; r < n; ) {
      var a = e[r++];
      if ((a.f & (An | pn)) === 0 && Ca(a) && (fr = /* @__PURE__ */ new Set(), aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ri(a), fr?.size > 0)) {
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
function Wl(e, n, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & tn) !== 0 ? Wl(
        /** @type {Derived} */
        s,
        n,
        r,
        a
      ) : (o & ($r | jn)) !== 0 && (o & Zt) === 0 && ao(s, n, a) && (zt(s, Zt), so(
        /** @type {Effect} */
        s
      ));
    }
}
function ao(e, n, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ua.call(n, s))
        return !0;
      if ((s.f & tn) !== 0 && ao(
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
function so(e) {
  st.schedule(e);
}
function Gl(e, n) {
  if (!((e.f & Fn) !== 0 && (e.f & Jt) !== 0)) {
    (e.f & Zt) !== 0 ? n.d.push(e) : (e.f & Zn) !== 0 && n.m.push(e), zt(e, Jt);
    for (var r = e.first; r !== null; )
      Gl(r, n), r = r.next;
  }
}
function Xl(e) {
  zt(e, Jt);
  for (var n = e.first; n !== null; )
    Xl(n), n = n.next;
}
let Va = /* @__PURE__ */ new Set();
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
function _(e, n, r = !1) {
  ut !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Vn || (ut.f & Wa) !== 0) && jl() && (ut.f & (tn | jn | $r | Wa)) !== 0 && (sr === null || !sr.has(e)) && Rc();
  let a = r ? Et(n) : n;
  return ra(e, a, qa);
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
      (e.f & Zt) !== 0 && ro(s), Xn === null && to(s);
    }
    e.wv = ii(), Jl(e, Zt, r), it !== null && (it.f & Jt) !== 0 && (it.f & (Fn | mr)) === 0 && (On === null ? Eu([e]) : On.push(e)), !a.is_fork && Va.size > 0 && !Vl && vu();
  }
  return n;
}
function vu() {
  Vl = !1;
  for (const e of Va) {
    (e.f & Jt) !== 0 && zt(e, Zn);
    let n;
    try {
      n = Ca(e);
    } catch {
      n = !0;
    }
    n && aa(e);
  }
  Va.clear();
}
function hu(e, n = 1) {
  var r = t(e), a = n === 1 ? r++ : r--;
  return _(e, r), a;
}
function Sa(e) {
  _(e, e.v + 1);
}
function Jl(e, n, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Zt) === 0;
      if (c && zt(l, n), (i & Wa) !== 0)
        Va.add(
          /** @type {Effect} */
          l
        );
      else if ((i & tn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Xn?.delete(u), (i & qr) === 0 && (i & zn && (it === null || (it.f & Ga) === 0) && (l.f |= qr), Jl(u, Zn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & jn) !== 0 && fr !== null && fr.add(d), r !== null ? r.push(d) : so(d);
      }
    }
}
function Et(e) {
  if (typeof e != "object" || e === null || jr in e)
    return e;
  const n = Rl(e);
  if (n !== cc && n !== uc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = eo(e), s = /* @__PURE__ */ X(0), o = Br, l = (i) => {
    if (Br === o)
      return i();
    var c = ut, u = Br;
    Bn(null), Bo(o);
    var d = i();
    return Bn(c), Bo(u), d;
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
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ X(Vt));
            r.set(c, d), Sa(s);
          }
        } else
          _(u, Vt), Sa(s);
        return !0;
      },
      get(i, c, u) {
        if (c === jr)
          return e;
        var d = r.get(c), h = c in i;
        if (d === void 0 && (!h || Qr(i, c)?.writable) && (d = l(() => {
          var g = Et(h ? i[c] : Vt), b = /* @__PURE__ */ X(g);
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
        if (u !== void 0 || it !== null && (!d || Qr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Et(i[c]) : Vt, g = /* @__PURE__ */ X(v);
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
            b !== void 0 ? _(b, Vt) : g in i && (b = l(() => /* @__PURE__ */ X(Vt)), r.set(g + "", b));
          }
        if (h === void 0)
          (!v || Qr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ X(void 0)), _(h, Et(u)), r.set(c, h));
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
          Sa(s);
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
        Ac();
      }
    }
  );
}
function zo(e) {
  try {
    if (e !== null && typeof e == "object" && jr in e)
      return e[jr];
  } catch {
  }
  return e;
}
function pu(e, n) {
  return Object.is(zo(e), zo(n));
}
var an, Zl, Ql, $l;
function gu() {
  if (an === void 0) {
    an = window, Zl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, n = Node.prototype, r = Text.prototype;
    Ql = Qr(n, "firstChild").get, $l = Qr(n, "nextSibling").get, Oo(e) && (e[Ns] = void 0, e[Ll] = null, e[Os] = void 0, e.__e = void 0), Oo(r) && (r[Is] = void 0);
  }
}
function gr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function vr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ql.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Aa(e) {
  return (
    /** @type {TemplateNode | null} */
    $l.call(e)
  );
}
function f(e, n) {
  return /* @__PURE__ */ vr(e);
}
function Ve(e, n = !1) {
  {
    var r = /* @__PURE__ */ vr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Aa(r) : r;
  }
}
function p(e, n = 1, r = !1) {
  let a = e;
  for (; n--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Aa(a);
  return a;
}
function mu(e) {
  e.textContent = "";
}
function ei() {
  return !1;
}
function _u(e, n, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function bu(e) {
  it === null && (ut === null && Sc(), kc()), _r && xc();
}
function wu(e, n) {
  var r = n.last;
  r === null ? n.last = n.first = e : (r.next = e, e.prev = r, n.last = e);
}
function br(e, n) {
  var r = it;
  r !== null && (r.f & pn) !== 0 && (e |= pn);
  var a = {
    ctx: cn,
    deps: null,
    nodes: null,
    f: e | Zt | zn,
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
  if (s !== null && (s.parent = r, r !== null && wu(s, r), ut !== null && (ut.f & tn) !== 0 && (e & mr) === 0)) {
    var o = (
      /** @type {Derived} */
      ut
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function oo() {
  return ut !== null && !Vn;
}
function Ra(e) {
  const n = br(ss, null);
  return zt(n, Jt), n.teardown = e, n;
}
function Lt(e) {
  bu();
  var n = (
    /** @type {Effect} */
    it.f
  ), r = !ut && (n & Fn) !== 0 && cn !== null && !cn.i;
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
function xu(e) {
  return br($r | ca, e);
}
function os(e, n = 0) {
  return br(ss | n, e);
}
function j(e, n = [], r = [], a = []) {
  au(a, n, r, (s) => {
    br(ss, () => {
      e(...s.map(t));
    });
  });
}
function Pa(e, n = 0) {
  var r = br(jn | n, e);
  return r;
}
function Dn(e) {
  return br(Fn | ca, e);
}
function ni(e) {
  var n = e.teardown;
  if (n !== null) {
    const r = _r, a = ut;
    Fo(!0), Bn(null);
    try {
      n.call(null);
    } finally {
      Fo(r), Bn(a);
    }
  }
}
function lo(e, n = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && cr(() => {
      s.abort(Ta);
    });
    var a = r.next;
    (r.f & mr) !== 0 ? r.parent = null : Sn(r, n), r = a;
  }
}
function ku(e) {
  for (var n = e.first; n !== null; ) {
    var r = n.next;
    (n.f & Fn) === 0 && Sn(n), n = r;
  }
}
function Sn(e, n = !0) {
  var r = !1;
  (n || (e.f & hc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Su(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ls, lo(e, n && !r), Ma(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  ni(e), e.f ^= Ls, e.f |= An;
  var s = e.parent;
  s !== null && s.first !== null && ri(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Su(e, n) {
  for (; e !== null; ) {
    var r = e === n ? null : /* @__PURE__ */ Aa(e);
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
    r && Sn(e), n && n();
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
      if ((s.f & mr) === 0) {
        var l = (s.f & Mr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Fn) !== 0 && (e.f & jn) !== 0;
        ai(s, n, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ja(e) {
  si(e, !0);
}
function si(e, n) {
  if ((e.f & pn) !== 0) {
    e.f ^= pn, (e.f & Jt) === 0 && (zt(e, Zt), Tr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Mr) !== 0 || (r.f & Fn) !== 0;
      si(r, s ? n : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function io(e, n) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Aa(r);
      n.append(r), r = s;
    }
}
let Ha = !1, _r = !1;
function Fo(e) {
  _r = e;
}
let ut = null, Vn = !1;
function Bn(e) {
  ut = e;
}
let it = null;
function or(e) {
  it = e;
}
let sr = null;
function oi(e) {
  ut !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let yn = null, Tn = 0, On = null;
function Eu(e) {
  On = e;
}
let li = 1, Ir = 0, Br = Ir;
function Bo(e) {
  Br = e;
}
function ii() {
  return ++li;
}
function Ca(e) {
  var n = e.f;
  if ((n & Zt) !== 0)
    return !0;
  if (n & tn && (e.f &= ~qr), (n & Zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ca(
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
    Xn === null && zt(e, Jt);
  }
  return !1;
}
function ci(e, n, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & tn) !== 0 ? ci(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (r ? zt(o, Zt) : (o.f & Jt) !== 0 && zt(o, Zn), so(
        /** @type {Effect} */
        o
      ));
    }
}
function ui(e) {
  var n = yn, r = Tn, a = On, s = ut, o = sr, l = cn, i = Vn, c = Br, u = e.f;
  yn = /** @type {null | Value[]} */
  null, Tn = 0, On = null, ut = (u & (Fn | mr)) === 0 ? e : null, sr = null, na(e.ctx), Vn = !1, Br = ++Ir, e.ac !== null && (cr(() => {
    e.ac.abort(Ta);
  }), e.ac = null);
  try {
    e.f |= Ga;
    var d = (
      /** @type {Function} */
      e.fn
    ), h = d();
    e.f |= Kr;
    var v = e.deps, g = st?.is_fork;
    if (yn !== null) {
      var b;
      if (g || Ma(e, Tn), v !== null && Tn > 0)
        for (v.length = Tn + yn.length, b = 0; b < yn.length; b++)
          v[Tn + b] = yn[b];
      else
        e.deps = v = yn;
      if (oo() && (e.f & zn) !== 0)
        for (b = Tn; b < v.length; b++)
          (v[b].reactions ??= []).push(e);
    } else !g && v !== null && Tn < v.length && (Ma(e, Tn), v.length = Tn);
    if (jl() && On !== null && !Vn && v !== null && (e.f & (tn | Zn | Zt)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      On.length; b++)
        ci(
          On[b],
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
      On !== null && (a === null ? a = On : a.push(.../** @type {Source[]} */
      On));
    }
    return (e.f & Sr) !== 0 && (e.f ^= Sr), h;
  } catch (x) {
    return Fl(x);
  } finally {
    e.f ^= Ga, yn = n, Tn = r, On = a, ut = s, sr = o, na(l), Vn = i, Br = c;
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
  if (r === null && (n.f & tn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (yn === null || !Ua.call(yn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & zn) !== 0 && (o.f ^= zn, o.f &= ~qr), o.v !== Vt && to(o), o.ac !== null && cr(() => {
      o.ac.abort(Ta), o.ac = null, zt(o, Zt);
    }), iu(o), Ma(o, 0);
  }
}
function Ma(e, n) {
  var r = e.deps;
  if (r !== null)
    for (var a = n; a < r.length; a++)
      Mu(e, r[a]);
}
function aa(e) {
  var n = e.f;
  if ((n & An) === 0) {
    zt(e, Jt);
    var r = it, a = Ha;
    it = e, Ha = (n & (Fn | mr)) === 0;
    try {
      (n & (jn | Cl)) !== 0 ? ku(e) : lo(e), ni(e);
      var s = ui(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = li;
      var o;
    } finally {
      Ha = a, it = r;
    }
  }
}
async function Ar() {
  await Promise.resolve(), uu();
}
function t(e) {
  var n = e.f, r = (n & tn) !== 0;
  if (ut !== null && !Vn) {
    var a = it !== null && (it.f & An) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = ut.deps;
      if ((ut.f & Ga) !== 0)
        e.rv < Ir && (e.rv = Ir, yn === null && s !== null && s[Tn] === e ? Tn++ : yn === null ? yn = [e] : yn.push(e));
      else {
        ut.deps ??= [], Ua.call(ut.deps, e) || ut.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [ut] : Ua.call(o, ut) || o.push(ut);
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
      return ((l.f & Jt) === 0 && l.reactions !== null || fi(l)) && (i = ro(l)), zr.set(l, i), i;
    }
    var c = (l.f & zn) === 0 && !Vn && ut !== null && (Ha || (ut.f & zn) !== 0), u = (l.f & Kr) === 0;
    Ca(l) && (c && (l.f |= zn), Yl(l)), c && !u && (Ul(l), di(l));
  }
  if (Xn?.has(e))
    return Xn.get(e);
  if ((e.f & Sr) !== 0)
    throw e.v;
  return e.v;
}
function di(e) {
  if (e.f |= zn, e.deps !== null)
    for (const n of e.deps)
      (n.reactions ??= []).push(e), (n.f & tn) !== 0 && (n.f & zn) === 0 && (Ul(
        /** @type {Derived} */
        n
      ), di(
        /** @type {Derived} */
        n
      ));
}
function fi(e) {
  if (e.v === Vt) return !0;
  if (e.deps === null) return !1;
  for (const n of e.deps)
    if (zr.has(n) || (n.f & tn) !== 0 && fi(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function rn(e) {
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
const ba = Symbol("events"), vi = /* @__PURE__ */ new Set(), zs = /* @__PURE__ */ new Set();
function Ru(e, n, r, a = {}) {
  function s(o) {
    if (a.capture || Fs.call(n, o), !o.cancelBubble)
      return cr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Gn(() => {
    n.addEventListener(e, s, a);
  }) : n.addEventListener(e, s, a), s;
}
function yt(e, n, r, a, s) {
  var o = { capture: a, passive: s }, l = Ru(e, n, r, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Ra(() => {
    n.removeEventListener(e, l, o);
  });
}
function J(e, n, r) {
  (n[ba] ??= {})[e] = r;
}
function Pt(e) {
  for (var n = 0; n < e.length; n++)
    vi.add(e[n]);
  for (var r of zs)
    r(e);
}
let qo = null;
function Fs(e) {
  var n = this, r = (
    /** @type {Node} */
    n.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  qo = e;
  var l = 0, i = qo === e && e[ba];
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
    var d = ut, h = it;
    Bn(null), or(null);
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
  var n = _u("template");
  return n.innerHTML = Cu(e.replaceAll("<!>", "<!---->")), n.content;
}
function sa(e, n) {
  var r = (
    /** @type {Effect} */
    it
  );
  r.nodes === null && (r.nodes = { start: e, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, n) {
  var r = (n & Ol) !== 0, a = (n & Hc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = hi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ vr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Zl ? document.importNode(s, !0) : s.cloneNode(!0)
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
function Lu(e, n, r = "svg") {
  var a = !e.startsWith("<!>"), s = (n & Ol) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        hi(o)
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
  return /* @__PURE__ */ Lu(e, n, "svg");
}
function $t(e = "") {
  {
    var n = gr(e + "");
    return sa(n, n), n;
  }
}
function Jn() {
  var e = document.createDocumentFragment(), n = document.createComment(""), r = gr();
  return e.append(n, r), sa(n, r), e;
}
function y(e, n) {
  e !== null && e.before(
    /** @type {Node} */
    n
  );
}
let Bs = !0;
function L(e, n) {
  var r = n == null ? "" : typeof n == "object" ? `${n}` : n;
  r !== /** @type {any} */
  (e[Is] ??= e.nodeValue) && (e[Is] = r, e.nodeValue = `${r}`);
}
function Nu(e, n) {
  return Ou(e, n);
}
const Ia = /* @__PURE__ */ new Map();
function Ou(e, { target: n, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  gu();
  var c = void 0, u = yu(() => {
    var d = r ?? n.appendChild(gr());
    nu(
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
          cn
        );
        o && (b.c = o), s && (a.$$events = s), Bs = l, c = e(g, a) || {}, Bs = !0, St();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var b = 0; b < g.length; b++) {
        var x = g[b];
        if (!h.has(x)) {
          h.add(x);
          var m = Au(x);
          for (const T of [n, document]) {
            var w = Ia.get(T);
            w === void 0 && (w = /* @__PURE__ */ new Map(), Ia.set(T, w));
            var k = w.get(x);
            k === void 0 ? (T.addEventListener(x, Fs, { passive: m }), w.set(x, 1)) : w.set(x, k + 1);
          }
        }
      }
    };
    return v(as(vi)), zs.add(v), () => {
      for (var g of h)
        for (const m of [n, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Ia.get(m)
          ), x = (
            /** @type {number} */
            b.get(g)
          );
          --x == 0 ? (m.removeEventListener(g, Fs), b.delete(g), b.size === 0 && Ia.delete(m)) : b.set(g, x);
        }
      zs.delete(v), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Iu.set(c, u), c;
}
let Iu = /* @__PURE__ */ new WeakMap();
class co {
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
            io(l, u), u.append(gr()), this.#t.set(o, { effect: l, fragment: u });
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
      st
    ), s = ei();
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
function V(e, n, r = !1) {
  var a = new co(e), s = r ? Mr : 0;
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
const Du = Symbol("NaN");
function qs(e, n, r) {
  var a = new co(e);
  Pa(() => {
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
            Hs(e, as(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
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
    Hs(e, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Hs(e, n, r = !0) {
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
      io(o, l);
    } else
      Sn(n[s], r);
  }
}
var Ho;
function lt(e, n, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (n & Nl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(gr());
  }
  var d = null, h = /* @__PURE__ */ no(() => {
    var T = r();
    return (
      /** @type {V[]} */
      eo(T) ? T : T == null ? [] : as(T)
    );
  }), v, g = /* @__PURE__ */ new Map(), b = !0;
  function x(T) {
    (k.effect.f & An) === 0 && (k.pending.delete(T), k.fallback = d, zu(k, v, l, n, a), d !== null && (v.length === 0 ? (d.f & ar) === 0 ? Ja(d) : (d.f ^= ar, wa(d, null, l)) : Fr(d, () => {
      d = null;
    })));
  }
  function m(T) {
    k.pending.delete(T);
  }
  var w = Pa(() => {
    v = /** @type {V[]} */
    t(h);
    for (var T = v.length, E = /* @__PURE__ */ new Set(), R = (
      /** @type {Batch} */
      st
    ), C = ei(), H = 0; H < T; H += 1) {
      var z = v[H], q = a(z, H), I = b ? null : i.get(q);
      I ? (I.v && ra(I.v, z), I.i && ra(I.i, H), C && R.unskip_effect(I.e)) : (I = Fu(
        i,
        b ? l : Ho ??= gr(),
        z,
        q,
        H,
        s,
        n,
        r
      ), b || (I.e.f |= ar), i.set(q, I)), E.add(q);
    }
    if (T === 0 && o && !d && (b ? d = Dn(() => o(l)) : (d = Dn(() => o(Ho ??= gr())), d.f |= ar)), T > E.size && yc(), !b)
      if (g.set(R, E), C) {
        for (const [$, N] of i)
          E.has($) || R.skip_effect(N.e);
        R.oncommit(x), R.ondiscard(m);
      } else
        x(R);
    t(h);
  }), k = { effect: w, items: i, pending: g, outrogroups: null, fallback: d };
  b = !1;
}
function pa(e) {
  for (; e !== null && (e.f & Fn) === 0; )
    e = e.next;
  return e;
}
function zu(e, n, r, a, s) {
  var o = (a & Nc) !== 0, l = n.length, i = e.items, c = pa(e.effect.first), u, d = null, h, v = [], g = [], b, x, m, w;
  if (o)
    for (w = 0; w < l; w += 1)
      b = n[w], x = s(b, w), m = /** @type {EachItem} */
      i.get(x).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (w = 0; w < l; w += 1) {
    if (b = n[w], x = s(b, w), m = /** @type {EachItem} */
    i.get(x).e, e.outrogroups !== null)
      for (const I of e.outrogroups)
        I.pending.delete(m), I.done.delete(m);
    if ((m.f & pn) !== 0 && (Ja(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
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
          var T = g[0], E;
          d = T.prev;
          var R = v[0], C = v[v.length - 1];
          for (E = 0; E < v.length; E += 1)
            wa(v[E], T, r);
          for (E = 0; E < g.length; E += 1)
            u.delete(g[E]);
          xr(e, R.prev, C.next), xr(e, d, R), xr(e, C, T), c = T, d = C, w -= 1, v = [], g = [];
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
    for (const I of e.outrogroups)
      I.pending.size === 0 && (Hs(e, as(I.done)), e.outrogroups?.delete(I));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var H = [];
    if (u !== void 0)
      for (m of u)
        (m.f & pn) === 0 && H.push(m);
    for (; c !== null; )
      (c.f & pn) === 0 && c !== e.fallback && H.push(c), c = pa(c.next);
    var z = H.length;
    if (z > 0) {
      var q = (a & Nl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < z; w += 1)
          H[w].nodes?.a?.measure();
        for (w = 0; w < z; w += 1)
          H[w].nodes?.a?.fix();
      }
      ju(e, H, q);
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
function wa(e, n, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = n && (n.f & ar) === 0 ? (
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
function xr(e, n, r) {
  n === null ? e.effect.first = r : n.next = r, r === null ? e.effect.last = n : r.prev = n;
}
function ls(e, n, ...r) {
  var a = new co(e);
  Pa(() => {
    const s = n() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Mr);
}
const Bu = () => performance.now(), hr = {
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
  const e = hr.now();
  hr.tasks.forEach((n) => {
    n.c(e) || (hr.tasks.delete(n), n.f());
  }), hr.tasks.size !== 0 && hr.tick(pi);
}
function qu(e) {
  let n;
  return hr.tasks.size === 0 && hr.tick(pi), {
    promise: new Promise((r) => {
      hr.tasks.add(n = { c: e, f: r });
    }),
    abort() {
      hr.tasks.delete(n);
    }
  };
}
function Da(e, n) {
  cr(() => {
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
function Ko(e) {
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
    it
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
  var s = (e & Fc) !== 0, o = (e & Bc) !== 0, l = s && o, i = (e & qc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, h = n.style.overflow, v, g;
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
    it
  );
  if ((m.nodes.t ??= []).push(x), s && Bs) {
    var w = i;
    if (!w) {
      for (var k = (
        /** @type {Effect | null} */
        m.parent
      ); k && (k.f & Mr) !== 0; )
        for (; (k = k.parent) && (k.f & jn) === 0; )
          ;
      w = !k || (k.f & Kr) !== 0;
    }
    w && ua(() => {
      rn(() => x.in());
    });
  }
}
function Za(e, n, r, a, s, o) {
  var l = a === 1;
  if (dc(n)) {
    var i, c = !1;
    return Gn(() => {
      if (!c) {
        var w = n({ direction: l ? "in" : "out" });
        i = Za(e, w, r, a, s, o);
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
  var x = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - w, T = (
      /** @type {number} */
      n.duration * Math.abs(k)
    ), E = [];
    if (T > 0) {
      var R = !1;
      if (d)
        for (var C = Math.ceil(T / 16.666666666666668), H = 0; H <= C; H += 1) {
          var z = w + k * v(H / C), q = Ko(d(z, 1 - z));
          E.push(q), R ||= q.overflow === "hidden";
        }
      R && (e.style.overflow = "hidden"), x = () => {
        var I = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return w + k * v(I / T);
      }, h && qu(() => {
        if (m.playState !== "running") return !1;
        var I = x();
        return h(I, 1 - I), !0;
      });
    }
    m = e.animate(E, { duration: T, fill: "forwards" }), m.onfinish = () => {
      x = () => a, h?.(a, 1 - a), o();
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
    t: () => x()
  };
}
function Kt(e, n, r) {
  ua(() => {
    var a = rn(() => n(e, r?.()) || {});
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
function uo(e) {
  return typeof e == "object" ? Uu(e) : e ?? "";
}
const Yo = [...` 	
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
          (l === 0 || Yo.includes(a[l - 1])) && (i === a.length || Yo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Uo(e, n = !1) {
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
    return Array.isArray(n) ? (a = n[0], s = n[1]) : a = n, a && (r += Uo(a)), s && (r += Uo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Fe(e, n, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Ns]
  );
  if (l !== r || l === void 0) {
    var i = Wu(r, a, o);
    i == null ? e.removeAttribute("class") : n ? e.className = i : e.setAttribute("class", i), e[Ns] = r;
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
function Rt(e, n, r, a) {
  var s = (
    /** @type {any} */
    e[Os]
  );
  if (s !== n) {
    var o = Gu(n, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Os] = n;
  } else a && (Array.isArray(a) ? (hs(e, r?.[0], a[0]), hs(e, r?.[1], a[1], "important")) : hs(e, r, a));
  return a;
}
function ya(e, n, r = !1) {
  if (e.multiple) {
    if (n == null)
      return;
    if (!eo(n))
      return Uc();
    for (var a of e.options)
      a.selected = n.includes(Wo(a));
    return;
  }
  for (a of e.options) {
    var s = Wo(a);
    if (pu(s, n)) {
      a.selected = !0;
      return;
    }
  }
  (!r || n !== void 0) && (e.selectedIndex = -1);
}
function ja(e) {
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
  }), Ra(() => {
    n.disconnect();
  });
}
function Wo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Xu = Symbol("is custom element"), Vu = Symbol("is html"), Ju = _c ? "progress" : "PROGRESS";
function Xr(e, n) {
  var r = fo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === n && (n !== 0 || e.nodeName !== Ju) || (e.value = n ?? "");
}
function Zu(e, n) {
  var r = fo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (e.checked = n);
}
function pe(e, n, r, a) {
  var s = fo(e);
  s[n] !== (s[n] = r) && (n === "loading" && (e[mc] = r), r == null ? e.removeAttribute(n) : typeof r != "string" && Qu(e).includes(n) ? e[n] = r : e.setAttribute(n, r));
}
function fo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ll] ??= {
      [Xu]: e.nodeName.includes("-"),
      [Vu]: e.namespaceURI === Kc
    }
  );
}
var Go = /* @__PURE__ */ new Map();
function Qu(e) {
  var n = e.getAttribute("is") || e.nodeName, r = Go.get(n);
  if (r) return r;
  Go.set(n, r = []);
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
    if (o = ps(e) ? gs(o) : o, r(o), st !== null && a.add(st), await Ar(), o !== (o = n())) {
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
  rn(n) == null && e.value && (r(ps(e) ? gs(e.value) : e.value), st !== null && a.add(st)), os(() => {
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
class vo {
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
          vo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var $u = /* @__PURE__ */ new vo({
  box: "border-box"
});
function Rr(e, n, r) {
  var a = $u.observe(e, () => r(e[n]));
  ua(() => (rn(() => r(e[n])), a));
}
function ms(e, n) {
  return e === n || e?.[jr] === n;
}
function gn(e = {}, n, r, a) {
  var s = (
    /** @type {ComponentContext} */
    cn.r
  ), o = (
    /** @type {Effect} */
    it
  );
  return ua(() => {
    var l, i;
    return os(() => {
      l = i, i = [], rn(() => {
        ms(r(...i), e) || (n(e, ...i), l && ms(r(...l), e) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ls; )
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
  var a = e === "x", s = () => cr(() => {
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
function _i(e, n) {
  Qc(window, ["resize"], () => cr(() => n(window[e])));
}
function oe(e, n, r, a) {
  var s = !0, o = (r & jc) !== 0, l = (r & zc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ea(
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
    var v = jr in e || gc in e;
    h = Qr(e, n)?.set ?? (v && n in e ? (E) => e[n] = E : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Jc(() => (
    /** @type {V} */
    e[n]
  )) : g = /** @type {V} */
  e[n], g === void 0 && a !== void 0 && (g = d(), h && (Mc(), h(g)));
  var x;
  if (x = () => {
    var E = (
      /** @type {V} */
      e[n]
    );
    return E === void 0 ? d() : (c = !0, E);
  }, (r & Dc) === 0)
    return x;
  if (h) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(E, R) {
        return arguments.length > 0 ? ((!R || m || b) && h(R ? x() : E), E) : x();
      })
    );
  }
  var w = !1, k = ((r & Ic) !== 0 ? Ea : no)(() => (w = !1, x()));
  o && t(k);
  var T = (
    /** @type {Effect} */
    it
  );
  return (
    /** @type {() => V} */
    (function(E, R) {
      if (arguments.length > 0) {
        const C = R ? t(k) : o ? Et(E) : E;
        return _(k, C), w = !0, i !== void 0 && (i = C), E;
      }
      return _r && w || (T.f & An) !== 0 ? k.v : t(k);
    })
  );
}
function En(e) {
  cn === null && bc(), Lt(() => {
    const n = rn(e);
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
function Xo(e) {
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
  counts: (e, n) => rr("/api/triage/counts", { ...Xo(e), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => rr("/api/triage/files"),
  screen: (e, n = {}) => rr("/api/triage/screen", { name: e, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => rr("/api/triage/tree", { path: e }),
  page: (e, n, r = 500) => rr("/api/triage/page", { ...Xo(e), limit: r, ...n || {} }),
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
const Vo = ["B", "KB", "MB", "GB", "TB"];
function Rn(e) {
  let n = Number(e) || 0, r = 0;
  for (; n >= 1e3 && r < Vo.length - 1; )
    n /= 1e3, r++;
  return `${n < 10 && r > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Vo[r]}`;
}
function ot(e) {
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
const sd = new Intl.DateTimeFormat(void 0, { month: "long" }), ho = new Intl.DateTimeFormat(void 0, { month: "short" }), od = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), bi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function po(e) {
  const [n, r, a] = e.split("-").map(Number);
  return new Date(n, r - 1, a);
}
function ld(e) {
  return e ? { name: ho.format(po(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function id(e, n) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = po(e);
  return {
    month: ho.format(r),
    year: n ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: bi.format(r)
  };
}
function cd(e, n, r) {
  if (!e) return [["No date", ""]];
  const a = po(e), s = e.slice(0, 4), o = od.format(a), l = bi.format(a);
  return n && r >= 164 ? [[(r >= 202 ? sd : ho).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, n ? s : l]];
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
const Jo = 2e3, In = {
  status: () => dr(""),
  drives: () => dr("/drives"),
  shots: () => dr("/shots"),
  pick: () => dr("/pick", {}),
  scan: (e) => dr("/scan", e === void 0 ? {} : { source: e }),
  add: () => dr("/add", {}),
  stop: () => dr("/stop", {}),
  drop: () => dr("/drop", {}),
  choose: async (e, n) => {
    for (let r = 0; r < n.length; r += Jo)
      await dr("/choose", { [e]: n.slice(r, r + Jo) });
  }
}, Ks = (e) => `/api/import/t/${e.s}.webp`, fd = (e) => `/api/import/p/${e.s}.webp`, vd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Qa = (e) => vd[e.hint], xi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ys = (e) => e ? Er(e) : "No reliable date";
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
const Us = (e, n, r = n + "s") => `${ot(e)} ${e === 1 ? n : r}`, Ws = (e, n) => [e && Us(e, "photo"), n && Us(n, "video")].filter(Boolean).join(" and "), Gs = "http://www.w3.org/2000/svg", Nr = {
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
], Xs = /* @__PURE__ */ new Set();
let Un = { ...pr };
function gd() {
  return Un;
}
function _s(e) {
  Un = bd(e), go();
  for (const n of Xs) n(Un);
  return Un;
}
function md(e) {
  return Xs.add(e), () => Xs.delete(e);
}
function xa(e, n) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : n;
}
function _d(e, n) {
  return !e || typeof e != "object" ? { ...n } : {
    r: en(xa(e.r, n.r), 0, 255),
    g: en(xa(e.g, n.g), 0, 255),
    b: en(xa(e.b, n.b), 0, 255),
    a: en(xa(e.a, n.a), 0, 1)
  };
}
function bd(e) {
  const n = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(pr))
    typeof s == "boolean" ? r[a] = n[a] === void 0 ? s : !!n[a] : typeof s == "object" ? r[a] = _d(n[a], s) : r[a] = xa(n[a], s);
  return r;
}
function Nn({ r: e, g: n, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(n)}, ${Math.round(r)}, ${jt(a, 3)})`;
}
function jt(e, n = 2) {
  const r = 10 ** n;
  return Math.round(e * r) / r;
}
function Zo(e, n) {
  const r = 0.4 + en(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - en(n, 0, 100) / 100) };
}
function Qo(e, n) {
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
    const b = g / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const h = [], v = (g, b, x, m) => {
    let w = Math.atan2(g, -b);
    w < 0 && (w += Math.PI * 2);
    let k = Math.atan2(m, x);
    k < 0 && (k += Math.PI * 2);
    const T = jt(Qo(k, r), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${jt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, b, x] of wd)
    for (let m = 0; m <= u; m++) {
      const [w, k] = d[x ? u - m : m];
      v(g * (i + w), b * (c + k), g * w ** (a - 1), -b * k ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${jt(Qo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function go() {
  const e = Un, n = document.documentElement.style, r = Zo(e.refFresnelRange, e.refFresnelHardness), a = Zo(e.glareRange, e.glareHardness);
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
    const g = 1 - v / d, b = Math.asin(en(g * g, 0, 1)), x = Math.asin(en(Math.sin(b) / c, 0, 1));
    h[v] = Math.tan(b - x) * i;
  }
  return (v, g) => {
    const b = Math.max(-u(v, g), kd);
    if (b >= i) return null;
    const x = h[Math.round(b / i * d)];
    if (x === 0) return null;
    const m = 0.75, w = u(v + m, g) - u(v - m, g), k = u(v, g + m) - u(v, g - m), T = Math.hypot(w, k);
    if (T === 0) return null;
    const E = -x / T;
    return { dx: w * E, dy: k * E };
  };
}
function Ed(e, n, r, a) {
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
const bs = [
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
  const e = document.createElementNS(Gs, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Ur = document.createElementNS(Gs, "defs"), e.appendChild(Ur), document.body.appendChild(e), Ur.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Md}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Ur;
}
function Yt(e) {
  const n = `glass-refract-${++Td}`, r = document.createElementNS(Gs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ad().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function h() {
    e.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), e.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function v() {
    const E = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return E.endsWith("px") ? { ...Un, shapeRadius: Number.parseFloat(E) } : Un;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", yd(a, s, v()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const E = v(), R = Ed(a, s, o, Sd(a, s, E)), C = E.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + ws(R.scale * (1 + C), bs[0], "r") + ws(R.scale, bs[1], "g") + ws(R.scale * (1 - C), bs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${n}-${++l}`, d = `url(#${r.id})`, h();
    const H = getComputedStyle(e).backdropFilter.includes("url(");
    H || (d = "", h()), e.classList.toggle("bends", H), u = c.map((z) => Un[z]).join(" ");
  }
  function x() {
    i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const m = new ResizeObserver(([E]) => {
    const R = E.borderBoxSize?.[0], C = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(E.contentRect.width), h: Math.round(E.contentRect.height) };
    C.w === a && C.h === s || (a = C.w, s = C.h, g(), x());
  });
  m.observe(e);
  let w = null;
  function k() {
    w?.removeEventListener("change", k), o = devicePixelRatio, w = matchMedia(`(resolution: ${o}dppx)`), w.addEventListener("change", k), x();
  }
  k();
  const T = md(() => {
    g(), c.map((E) => Un[E]).join(" ") !== u ? x() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), T(), m.disconnect(), w.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Rd = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Pd = /* @__PURE__ */ A("<section><!> <!></section>");
function mo(e, n) {
  let r = oe(n, "title", 3, ""), a = oe(n, "middle", 3, !1);
  var s = Pd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Rd(), h = f(d);
      j(() => L(h, r())), y(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  ls(c, () => n.children), Kt(s, (u) => Yt?.(u)), j(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(e, s);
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
  kt(n, !0);
  const r = (i) => {
    var c = Cd(), u = f(c);
    j(
      (d) => {
        pe(c, "title", n.batch.source), L(u, d);
      },
      [() => is(n.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ D(() => n.batch.summary), s = /* @__PURE__ */ D(() => Object.values(t(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ D(() => Object.keys(t(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ D(() => [
    [
      "Added",
      Ws(t(a).photos, t(a).videos) || "Nothing new"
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
  mo(e, {
    middle: !0,
    children: (i, c) => {
      var u = Bd(), d = Ve(u);
      let h;
      var v = p(f(d));
      {
        var g = (z) => {
          var q = Ld();
          y(z, q);
        }, b = (z) => {
          var q = Nd();
          y(z, q);
        };
        V(v, (z) => {
          t(a).complete ? z(g) : z(b, -1);
        });
      }
      var x = p(d, 2);
      {
        var m = (z) => {
          var q = Od(), I = p(Ve(q), 2), $ = p(f(I));
          r($), y(z, q);
        }, w = (z) => {
          var q = Id(), I = p(Ve(q), 2), $ = f(I);
          r($), y(z, q);
        }, k = (z) => {
          var q = zd(), I = p(Ve(q), 2), $ = f(I), N = p($);
          r(N);
          var U = p(N), ie = p(I, 2), de = f(ie);
          lt(de, 17, () => t(a).problems, (te) => te.name + te.why, (te, ye) => {
            var Ae = Dd(), ce = f(Ae), me = f(ce), ee = p(ce, 2), ve = f(ee);
            j(() => {
              L(me, t(ye).name), L(ve, t(ye).why);
            }), y(te, Ae);
          });
          var ge = p(de, 2);
          {
            var ae = (te) => {
              var ye = jd(), Ae = f(ye);
              j((ce) => L(Ae, `and ${ce ?? ""} more`), [
                () => ot(t(a).problem_count - t(a).problems.length)
              ]), y(te, ye);
            };
            V(ge, (te) => {
              t(a).problem_count > t(a).problems.length && te(ae);
            });
          }
          j(
            (te) => {
              L($, `${te ?? ""} in `), L(U, ` ${t(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Us(t(a).problem_count, "file")]
          ), y(z, q);
        };
        V(x, (z) => {
          t(a).complete ? z(m) : t(a).checked ? z(k, -1) : z(w, 1);
        });
      }
      var T = p(x, 2);
      lt(T, 21, () => t(l), ([z, q]) => z, (z, q) => {
        var I = /* @__PURE__ */ D(() => Dr(t(q), 2));
        let $ = () => t(I)[0], N = () => t(I)[1];
        var U = Fd(), ie = f(U), de = f(ie), ge = p(ie), ae = f(ge);
        j(() => {
          L(de, $()), L(ae, N());
        }), y(z, U);
      });
      var E = p(T, 2), R = f(E), C = p(R, 2), H = f(C);
      j(() => {
        h = Fe(d, 0, "mark svelte-7wjaef", null, h, { bad: !t(a).complete }), L(H, t(a).photos || t(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", R, function(...z) {
        n.onread?.apply(this, z);
      }), J("click", C, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Pt(["click"]);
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
  const o = ga(s), l = o.indexOf(n);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hd[e.key] ?? [];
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
function $a(e, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Kd = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Yd = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Si(e, n) {
  kt(n, !0);
  let r = oe(n, "items", 19, () => []), a = oe(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  Lt(() => {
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
  var c = Yd();
  yt("pointerdown", an, (d) => t(s) && !t(s).contains(d.target) && a()()), yt("scroll", an, () => a()()), yt("blur", an, () => a()()), yt("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  lt(c, 21, r, (d) => d.label, (d, h) => {
    var v = Kd(), g = f(v), b = f(g);
    j(() => L(b, t(h).label)), J("click", v, () => i(t(h))), y(d, v);
  }), gn(c, (d) => _(s, d), () => t(s)), Kt(c, (d) => Yt?.(d)), j(() => u = Rt(c, "", u, { left: `${t(o) ?? ""}px`, top: `${t(l) ?? ""}px` })), J("keydown", c, function(...d) {
    ki?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), lr(1, c, () => oa, () => ({ duration: 140 })), lr(2, c, () => oa, () => ({ duration: 90 })), y(e, c), St();
}
Pt(["keydown", "contextmenu", "click"]);
var Ud = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Wd = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ys(e, n) {
  kt(n, !0);
  let r = oe(n, "no", 3, "Keep reviewing"), a = oe(n, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  Lt(() => {
    t(s).showModal(), t(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Wd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  ls(u, () => n.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (m) => {
      var w = Ud(), k = f(w);
      j(() => L(k, r())), J("click", w, function(...T) {
        n.onno?.apply(this, T);
      }), y(m, w);
    };
    V(h, (m) => {
      r() && m(v);
    });
  }
  var g = p(h, 2);
  let b;
  var x = f(g);
  Kt(o, (m) => Yt?.(m)), gn(o, (m) => _(s, m), () => t(s)), j(() => {
    pe(o, "aria-label", n.title), L(c, n.title), b = Fe(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), L(x, n.yes);
  }), yt("cancel", o, (m) => {
    m.preventDefault(), n.onno();
  }), J("click", o, (m) => m.target === t(s) && n.onno()), J("keydown", o, (m) => m.stopPropagation()), J("click", g, function(...m) {
    n.onyes?.apply(this, m);
  }), y(e, o), St();
}
Pt(["click", "keydown"]);
const Cr = 236, Gd = 300, Jr = 6, Ka = 8, Vs = 12, Xd = 42, $o = 58, Ei = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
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
    s.length && (a = el(r, s, a, n)), s = [];
  }, l = Mi(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: $o, indices: u }), a += $o;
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
          a = el(r, [{ unit: d, items: m, first: !w, last: k }], a, n, x);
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
  return ea(e) || ea(n) ? Vs : Jr;
}
function Lr(e, n) {
  let r = n, a = 0;
  return e.forEach((s, o) => {
    r -= Jr * (s.items.length - 1) + (ea(s) ? Ka * 2 : 0), o && (r -= Ti(e[o - 1], s));
    for (const l of s.items) a += Ei(l);
  }), a ? r / a : 1 / 0;
}
function el(e, n, r, a, s = 0) {
  const o = Lr(n, a), l = s ? Math.min(o, s) : o <= Gd ? o : Cr, i = Math.round(l), c = n.some(ea), { first: u, last: d } = n[0], h = c && u ? Xd : 0, v = d ? Ka : Jr;
  c && e.at(-1)?.panels?.length === 0 && (r += Vs - Jr);
  const g = [], b = [];
  let x = 0;
  n.forEach((w, k) => {
    k && (x += Ti(n[k - 1], w));
    const T = Math.round(x);
    if (ea(w) && (x += Ka), w.items.forEach((E, R) => {
      R && (x += Jr);
      const C = Math.round(x);
      x += Ei(E) * l, g.push({ index: E.index, twin: E.twin, x: C, y: h, w: Math.round(x) - C, h: i });
    }), ea(w)) {
      x += Ka;
      const { g: E, size: R } = w.unit, C = s ? a : Math.round(x) - T;
      b.push({ g: E, size: R, x: T, w: C, h: h + i + v, label: u, last: d });
    }
  });
  const m = h + i + (c ? v : 0);
  return e.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? d ? Vs : 0 : Jr);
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
const Ya = {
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
function tl(e, n, r, a = Ai(n)) {
  const s = n.filter((l) => Ya[e].has(l, a, r)), o = Mi(s);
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
    const n = Uint8Array.from(atob(e), (N) => N.charCodeAt(0)), r = n[0] | n[1] << 8 | n[2] << 16, a = n[3] | n[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, h = a >> 15, v = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, x = 0;
    const m = (N, U, ie) => {
      const de = [];
      for (let ge = 0; ge < U; ge++)
        for (let ae = ge ? 0 : 1; ae * U < N * (U - ge); ae++) {
          const te = n[b + (x >> 1)] >> ((x++ & 1) << 2) & 15;
          de.push((te / 7.5 - 1) * ie);
        }
      return de;
    }, w = m(v, g, i), k = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), E = v / g, R = Math.max(1, Math.round(E > 1 ? 32 : 32 * E)), C = Math.max(1, Math.round(E > 1 ? 32 / E : 32)), H = document.createElement("canvas");
    H.width = R, H.height = C;
    const z = H.getContext("2d", { willReadFrequently: !0 }), q = z.createImageData(R, C), I = [], $ = [];
    for (let N = 0, U = 0; N < C; N++)
      for (let ie = 0; ie < R; ie++, U += 4) {
        let de = s, ge = o, ae = l;
        for (let ce = 0; ce < v; ce++) I[ce] = Math.cos(Math.PI / R * (ie + 0.5) * ce);
        for (let ce = 0; ce < g; ce++) $[ce] = Math.cos(Math.PI / C * (N + 0.5) * ce);
        for (let ce = 0, me = 0; ce < g; ce++)
          for (let ee = ce ? 0 : 1; ee * g < v * (g - ce); ee++, me++)
            de += w[me] * I[ee] * $[ce] * 2;
        for (let ce = 0, me = 0; ce < 3; ce++)
          for (let ee = ce ? 0 : 1; ee < 3 - ce; ee++, me++) {
            const ve = I[ee] * $[ce] * 2;
            ge += k[me] * ve, ae += T[me] * ve;
          }
        const te = de - 2 / 3 * ge, ye = (3 * de - te + ae) / 2, Ae = ye - ae;
        q.data[U] = Math.max(0, Math.min(255, Math.round(255 * ye))), q.data[U + 1] = Math.max(0, Math.min(255, Math.round(255 * Ae))), q.data[U + 2] = Math.max(0, Math.min(255, Math.round(255 * te))), q.data[U + 3] = 255;
      }
    return z.putImageData(q, 0, 0), H.toDataURL();
  } catch {
    return null;
  }
}
var ef = /* @__PURE__ */ A("<span> </span>"), tf = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), nf = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function rf(e, n) {
  kt(n, !0);
  const r = /* @__PURE__ */ D(() => [
    n.best && "Best",
    Qa(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = nf();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  lt(c, 20, () => t(r), (g) => g, (g, b) => {
    var x = ef();
    let m;
    var w = f(x);
    j(
      (k) => {
        m = Fe(x, 1, "svelte-1q5l86f", null, m, k), L(w, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Qa(n.shot) })
      ]
    ), y(g, x);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var b = $t("Discard");
      y(g, b);
    }, v = (g) => {
      var b = tf(), x = Ve(b), m = f(x);
      j(() => L(m, n.shot.old ? "Turned down before" : "Discarded")), y(g, b);
    };
    V(d, (g) => {
      n.kept ? g(h) : g(v, -1);
    });
  }
  j(
    (g, b) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), pe(a, "data-shot", n.shot.s), pe(a, "data-at", n.box.index), o = Rt(a, "", o, g), pe(l, "aria-label", n.shot.files[0]), pe(i, "src", b), pe(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Ri(n.shot.th)})` : null
      }),
      () => Ks(n.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    n.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), y(e, a), St();
}
Pt(["contextmenu", "click"]);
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
function Js(e, n) {
  kt(n, !0);
  let r = /* @__PURE__ */ X(Et(Li()));
  const a = /* @__PURE__ */ D(() => t(r) === "dark" ? "White background" : "Black background");
  var s = lf(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = sf();
      y(u, d);
    }, c = (u) => {
      var d = of();
      y(u, d);
    };
    V(l, (u) => {
      t(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    pe(s, "title", t(a)), pe(s, "aria-label", t(a));
  }), J("click", s, () => _(r, Ni(t(r) === "dark" ? "light" : "dark"), !0)), y(e, s), St();
}
Pt(["click"]);
var cf = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), uf = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Oi(e, n) {
  kt(n, !0);
  let r = oe(n, "children", 3, void 0), a = oe(n, "wide", 3, !1), s = oe(n, "height", 15, 0);
  var o = uf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), h = f(d);
  {
    var v = (m) => {
      var w = Jn(), k = Ve(w);
      ls(k, r), y(m, w);
    }, g = (m) => {
      var w = cf();
      y(m, w);
    };
    V(h, (m) => {
      r() ? m(v) : m(g, -1);
    });
  }
  var b = p(d, 2), x = f(b);
  Js(x, {}), Kt(i, (m) => Yt?.(m)), ua(() => Rr(i, "clientHeight", s)), j(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), y(e, o), St();
}
Pt(["click"]);
var df = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), ff = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), vf = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), hf = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pf = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), gf = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), mf = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), _f = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), bf = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function wf(e, n) {
  kt(n, !0);
  const r = 15, a = /* @__PURE__ */ D(() => n.members[n.index]), s = /* @__PURE__ */ D(() => t(a).twin ?? n.group.find((K) => K.twin)?.twin), o = /* @__PURE__ */ D(() => {
    const K = n.members.findIndex((Ce) => Ce.g === t(a).g), xe = n.members.filter((Ce) => Ce.g === t(a).g).length, W = xe > r ? n.index : K + Math.floor((xe - 1) / 2), Pe = Math.max(0, Math.min(W - Math.floor(r / 2), n.members.length - r));
    return n.members.slice(Pe, Pe + r).map((Ce, Ee) => ({ item: Ce, at: Pe + Ee }));
  }), l = /* @__PURE__ */ D(() => n.members.map((K, xe) => ({ item: K, at: xe })).filter(({ item: K, at: xe }) => Math.abs(xe - n.index) < 2 || K.g === t(a).g && Math.abs(xe - n.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(K) {
    if (!K.w || !K.h) return { w: t(i), h: t(c) };
    const xe = Math.min(t(i) / K.w, t(c) / K.h);
    return { w: Math.round(K.w * xe), h: Math.round(K.h * xe) };
  }
  let d = /* @__PURE__ */ X(null);
  Lt(() => {
    t(d).showModal(), t(d).focus();
  });
  let h = /* @__PURE__ */ X(null);
  Lt(() => {
    n.index, t(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = bf(), g = f(v), b = f(g), x = f(b), m = p(b, 2), w = f(m), k = p(m, 2);
  {
    var T = (K) => {
      var xe = df(), W = f(xe);
      j((Pe) => L(W, Pe), [() => Qa(t(a))]), y(K, xe);
    }, E = /* @__PURE__ */ D(() => Qa(t(a)));
    V(k, (K) => {
      t(E) && K(T);
    });
  }
  var R = p(k, 4), C = f(R), H = p(R, 2);
  Kt(H, (K) => Yt?.(K));
  var z = p(g, 2), q = f(z);
  Kt(q, (K) => Yt?.(K));
  var I = p(q, 2);
  let $;
  var N = f(I);
  lt(N, 21, () => t(l), ({ item: K, at: xe }) => K.s, (K, xe) => {
    let W = () => t(xe).item, Pe = () => t(xe).at;
    const Ce = /* @__PURE__ */ D(() => u(W()));
    var Ee = ff();
    let Oe, Ue;
    j(
      (Ge, Ze) => {
        pe(Ee, "src", Ge), Oe = Fe(Ee, 1, "svelte-nogjv9", null, Oe, { now: Pe() === n.index }), Ue = Rt(Ee, "", Ue, Ze);
      },
      [
        () => fd(W()),
        () => ({
          width: `${t(Ce).w ?? ""}px`,
          height: `${t(Ce).h ?? ""}px`,
          "background-image": `url(${Ks(W()) ?? ""})`
        })
      ]
    ), y(K, Ee);
  });
  var U = p(N, 2);
  {
    var ie = (K) => {
      var xe = vf();
      y(K, xe);
    };
    V(U, (K) => {
      t(s) && K(ie);
    });
  }
  var de = p(I, 2);
  {
    var ge = (K) => {
      const xe = /* @__PURE__ */ D(() => u(t(s)));
      var W = hf(), Pe = f(W), Ce = f(Pe);
      let Ee;
      var Oe = p(Pe, 2), Ue = f(Oe);
      j(
        (Ge) => {
          pe(Ce, "src", `/d/${t(s).s ?? ""}.webp`), Ee = Rt(Ce, "", Ee, {
            width: `${t(xe).w ?? ""}px`,
            height: `${t(xe).h ?? ""}px`
          }), L(Ue, `Already in your library${Ge ?? ""}`);
        },
        [
          () => t(s).t ? `, ${Ys(t(s).t.slice(0, 10))}` : ""
        ]
      ), y(K, W);
    };
    V(de, (K) => {
      t(s) && K(ge);
    });
  }
  var ae = p(de, 2);
  Kt(ae, (K) => Yt?.(K));
  var te = p(z, 2), ye = f(te);
  lt(ye, 21, () => t(o), ({ item: K, at: xe }) => K.s, (K, xe) => {
    let W = () => t(xe).item, Pe = () => t(xe).at;
    var Ce = pf();
    let Ee;
    var Oe = f(Ce);
    j(
      (Ue) => {
        Ee = Fe(Ce, 1, "small svelte-nogjv9", null, Ee, {
          now: Pe() === n.index,
          out: !n.kept[W().s],
          linked: Pe() > 0 && n.members[Pe() - 1].g === W().g
        }), pe(Ce, "aria-label", W().files[0]), pe(Oe, "src", Ue);
      },
      [() => Ks(W())]
    ), J("click", Ce, () => n.ongo(Pe() - n.index)), y(K, Ce);
  }), gn(ye, (K) => _(h, K), () => t(h));
  var Ae = p(ye, 2), ce = f(Ae);
  {
    var me = (K) => {
      var xe = mf(), W = f(xe);
      {
        var Pe = (Ee) => {
          var Oe = gf(), Ue = p(Ve(Oe));
          j(() => L(Ue, ` of ${n.group.length ?? ""}`)), y(Ee, Oe);
        }, Ce = (Ee) => {
          var Oe = $t();
          j((Ue) => L(Oe, `${Ue ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(t(a)) + 1]), y(Ee, Oe);
        };
        V(W, (Ee) => {
          n.best ? Ee(Pe) : Ee(Ce, -1);
        });
      }
      y(K, xe);
    };
    V(ce, (K) => {
      n.group.length > 1 && K(me);
    });
  }
  var ee = p(ce, 2);
  let ve;
  var se = f(ee), Me = p(ee, 2), Ne = f(Me), De = p(Ne), be = f(De), le = p(Me, 2);
  {
    var he = (K) => {
      var xe = _f();
      J("click", xe, function(...W) {
        n.onbest?.apply(this, W);
      }), y(K, xe);
    };
    V(le, (K) => {
      n.group.length > 1 && K(he);
    });
  }
  Kt(Ae, (K) => Yt?.(K)), gn(v, (K) => _(d, K), () => t(d)), j(
    (K, xe, W, Pe) => {
      pe(v, "aria-label", t(a).files[0]), L(x, K), L(w, `${xe ?? ""}${W ?? ""} · ${Pe ?? ""}`), L(C, `${n.index + 1} of ${n.members.length ?? ""}`), q.disabled = n.index === 0, $ = Fe(I, 1, "svelte-nogjv9", null, $, { out: !n.kept[t(a).s] }), ae.disabled = n.index === n.members.length - 1, ve = Fe(ee, 1, "state svelte-nogjv9", null, ve, { gone: !n.kept[t(a).s] }), L(se, n.kept[t(a).s] ? "Keeping" : "Discarded"), L(Ne, `${n.kept[t(a).s] ? "Discard" : "Keep"} `), L(be, n.kept[t(a).s] ? "X" : "K");
    },
    [
      () => Ys(xi(t(a))),
      () => t(a).sure ? t(a).t.slice(11, 16) + " · " : "",
      () => t(a).files.join(" + "),
      () => Rn(t(a).bytes)
    ]
  ), yt("cancel", v, (K) => {
    K.preventDefault(), n.onclose();
  }), yt("wheel", v, (K) => K.preventDefault()), J("click", H, function(...K) {
    n.onclose?.apply(this, K);
  }), J("click", q, () => n.ongo(-1)), Rr(N, "clientWidth", (K) => _(i, K)), Rr(N, "clientHeight", (K) => _(c, K)), J("click", ae, () => n.ongo(1)), J("click", Me, function(...K) {
    n.onflip?.apply(this, K);
  }), y(e, v), St();
}
Pt(["click"]);
var yf = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), xf = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), kf = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Sf = /* @__PURE__ */ A("<div><!></div>"), Ef = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Mf = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Tf = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Af = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Rf = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Pf = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), nl = /* @__PURE__ */ A("<li> </li>"), Cf = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Lf = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Nf = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Of = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), If = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Df = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function jf(e, n) {
  kt(n, !0);
  let r = oe(n, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(Et({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X("all"), u = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ X(!1), b = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), x = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), w = /* @__PURE__ */ X(0), k = /* @__PURE__ */ X(0), T = /* @__PURE__ */ X(800), E = /* @__PURE__ */ X(56);
  const R = /* @__PURE__ */ D(() => Ai(t(s))), C = /* @__PURE__ */ D(() => new Set([...t(R).values()].filter((O) => O.length > 1).map((O) => xs(O).s))), H = /* @__PURE__ */ D(() => Vd(t(u), t(w))), z = /* @__PURE__ */ D(() => t(H).rows.filter((O) => O.top + O.height > t(k) - a && O.top < t(k) + t(T) + a)), q = /* @__PURE__ */ D(() => {
    const O = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const B of t(s))
      t(o)[B.s] ? (O.keeping += 1, O.bytes += B.bytes, B.k === "video" && (O.videos += 1)) : B.old || (O.discarding += 1);
    return O;
  }), I = /* @__PURE__ */ D(() => Ws(t(q).keeping - t(q).videos, t(q).videos)), $ = /* @__PURE__ */ D(() => Object.keys(Ya).map((O) => [
    O,
    t(s).reduce((B, fe) => B + (Ya[O].has(fe, t(R), t(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      _(s, Qd((await In.shots()).shots)), _(o, Object.fromEntries(t(s).map((O) => [O.s, O.keep])), !0), t(l) ? _(u, tl(t(c), t(s), t(o))) : await ge(ie.view ?? t(c)), _(l, !0);
    } catch (O) {
      _(i, O.message, !0);
    }
  }
  const U = "photos.import.places";
  let ie = {};
  const de = () => {
    t(l) && (ie = {
      ...ie,
      of: n.batch.created_at,
      view: t(c),
      [t(c)]: scrollY
    }, sessionStorage.setItem(U, JSON.stringify(ie)));
  };
  En(() => {
    const O = JSON.parse(sessionStorage.getItem(U) ?? "{}");
    O.of === n.batch.created_at && (ie = O), N();
  });
  async function ge(O) {
    de();
    const B = O === t(c) && t(l) ? 0 : ie[O] ?? 0;
    _(c, O, !0), _(u, tl(O, t(s), t(o), t(R))), _(d, 0), _(h, v = !1, !0), await Ar(), scrollTo(0, B);
  }
  let ae = Promise.resolve();
  function te(O) {
    for (const [B, fe] of O) t(o)[B] = fe;
    ae = ae.then(async () => {
      try {
        for (const B of [!0, !1]) {
          const fe = O.filter((P) => P[1] === B).map((P) => P[0]);
          fe.length && await In.choose(B ? "keep" : "discard", fe);
        }
        _(i, "");
      } catch (B) {
        await N(), _(i, `That was not saved. ${B.message}`);
      }
    });
  }
  function ye(O) {
    const B = O.filter(([fe, P]) => t(o)[fe.s] !== P).map(([fe, P]) => [fe.s, P]);
    return B.length ? (_(x, [
      ...t(x),
      B.map(([fe, P]) => [fe, !P])
    ]), te(B), !0) : !1;
  }
  function Ae() {
    const O = t(x).at(-1);
    if (!O) return;
    _(x, t(x).slice(0, -1)), te(O);
    const B = t(u).findIndex((fe) => fe.s === O[0][0]);
    B >= 0 && se(B);
  }
  const ce = (O, B) => ye(t(R).get(O).map((fe) => [fe, B]));
  function me(O) {
    const B = xs(t(R).get(O));
    ye(t(R).get(O).map((fe) => [fe, fe === B])), t(g) && t(u).includes(B) && se(t(u).indexOf(B));
  }
  function ee(O) {
    _(d, O, !0), v = _(g, !0);
  }
  function ve(O) {
    const B = [
      { label: "Open", run: () => ee(t(u).indexOf(O)) },
      {
        label: t(o)[O.s] ? "Discard" : "Keep",
        run: () => ye([[O, !t(o)[O.s]]])
      }
    ];
    return t(R).get(O.g).length < 2 ? B : [
      ...B,
      {
        label: "Keep only the best alike",
        run: () => me(O.g)
      },
      { label: "Keep all alike", run: () => ce(O.g, !0) },
      { label: "Discard all alike", run: () => ce(O.g, !1) }
    ];
  }
  async function se(O) {
    _(d, Math.min(Math.max(O, 0), t(u).length - 1), !0), _(h, v = !0, !0), t(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ar();
    const B = Me(t(d));
    if (!B) return;
    const fe = t(E) + 30;
    B.top < scrollY ? scrollTo({ top: B.top - 12 }) : B.top + B.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: B.top + B.height + fe - innerHeight + 90 });
  }
  const Me = (O) => t(H).rows.find((B) => B.tiles?.some((fe) => fe.index === O));
  function Ne() {
    const O = Me(t(d)), B = O && O.top + t(E) + 30 - scrollY;
    return v && O && B + O.height > t(E) && B < innerHeight;
  }
  function De(O) {
    if (!O.movementX && !O.movementY) return;
    const B = O.target.closest("[data-shot]");
    B && (_(d, Number(B.dataset.at), !0), v = !0, _(h, !1));
  }
  function be(O) {
    if (t(b) || t(m) || !t(u).length || O.altKey || O.metaKey) return;
    const B = O.key.length === 1 ? O.key.toLowerCase() : O.key, fe = t(u)[t(d)];
    if (O.ctrlKey) {
      if (B !== "z") return;
      Ae();
    } else if (B === "Escape") _(g, !1);
    else if (B === "?") _(b, "keys");
    else if (B === "u") Ae();
    else {
      if ((B === "Enter" || B === " ") && O.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (le.has(B)) {
        if (!t(g) && !Ne()) se(K());
        else if (t(g) && (B === "ArrowUp" || B === "ArrowDown"))
          se(Zd(t(u), t(d), B === "ArrowDown" ? 1 : -1));
        else if (B.startsWith("Arrow")) se(Jd(t(H).rows, t(d), B));
        else if (B === "Enter" || B === " ")
          _(g, !t(g)), _(h, !0);
        else if (B === "a") ce(fe.g, !0);
        else if (B === "b") me(fe.g);
        else if (B === "k") ye([[fe, !0]]);
        else if ((B === "x" || B === "Delete") && O.shiftKey) ce(fe.g, !1);
        else if (B === "x" || B === "Delete") {
          const P = t(o)[fe.s];
          ye([[fe, !P]]), P && t(g) && se(t(d) + 1);
        }
      } else return;
    }
    !t(g) && !O.ctrlKey && B.length === 1 && _(h, v, !0), O.preventDefault();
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
  function he(O) {
    const B = O.filter((fe) => t(u)[fe].k === "video").length;
    return Ws(O.length - B, B);
  }
  function K() {
    return t(H).rows.find((B) => B.tiles?.some((fe) => fe.index !== void 0) && B.top >= scrollY)?.tiles.find((B) => B.index !== void 0).index ?? 0;
  }
  function xe(O) {
    const B = t(R).get(O.g), fe = B.filter((re) => t(o)[re.s]), P = O.size < B.length ? `${O.size} of ${B.length} alike` : `${B.length} alike`;
    return {
      several: B.length > 1,
      says: B.length > 1 ? P : "Like one you have",
      twin: B.length > 1 && B.some((re) => re.twin) ? "and like one you have" : "",
      keeping: fe.length < B.length ? `keeping ${fe.length ? ot(fe.length) : "none"}` : "",
      best: fe.length === 1 && fe[0] === xs(B),
      all: fe.length === B.length,
      none: !fe.length
    };
  }
  var W = Df();
  yt("keydown", an, be), yt("pagehide", an, de);
  var Pe = Ve(W);
  Oi(Pe, {
    wide: !0,
    get height() {
      return t(E);
    },
    set height(O) {
      _(E, O, !0);
    },
    children: (O, B) => {
      var fe = Jn(), P = Ve(fe);
      lt(P, 17, () => t($), ([re, ke]) => re, (re, ke) => {
        var we = /* @__PURE__ */ D(() => Dr(t(ke), 2));
        let Ie = () => t(we)[0], Z = () => t(we)[1];
        var Se = Jn(), Xe = Ve(Se);
        {
          var Be = (Le) => {
            var je = yf();
            let He;
            var Qe = f(je), et = p(Qe), at = f(et);
            j(
              (Te) => {
                He = Fe(je, 1, "menu", null, He, { on: t(c) === Ie() }), pe(je, "aria-pressed", t(c) === Ie()), L(Qe, `${Ya[Ie()].label ?? ""} `), L(at, Te);
              },
              [() => ot(Z())]
            ), J("click", je, () => ge(Ie())), y(Le, je);
          };
          V(Xe, (Le) => {
            (Z() || Ie() === "all" || Ie() === t(c)) && Le(Be);
          });
        }
        y(re, Se);
      }), y(O, fe);
    },
    $$slots: { default: !0 }
  });
  var Ce = p(Pe, 2);
  let Ee;
  var Oe = f(Ce);
  let Ue;
  lt(Oe, 21, () => t(z), (O) => O.top, (O, B) => {
    var fe = Jn(), P = Ve(fe);
    {
      var re = (we) => {
        var Ie = Mf();
        let Z;
        var Se = f(Ie);
        lt(Se, 17, () => t(B).panels, (Be) => Be.x, (Be, Le) => {
          var je = Sf();
          let He, Qe;
          var et = f(je);
          {
            var at = (Te) => {
              const Ye = /* @__PURE__ */ D(() => xe(t(Le)));
              var tt = kf(), wt = Ve(tt), bt = f(wt), Ut = f(bt), Wt = p(bt, 2);
              {
                var sn = (Mt) => {
                  var Tt = $t();
                  j((ne) => L(Tt, ne), [
                    () => [t(Ye).twin, t(Ye).keeping].filter(Boolean).join(", ")
                  ]), y(Mt, Tt);
                };
                V(Wt, (Mt) => {
                  t(Le).w > 480 && Mt(sn);
                });
              }
              var Ct = p(wt, 2);
              {
                var Ot = (Mt) => {
                  var Tt = xf(), ne = Ve(Tt), ze = p(ne, 2), qe = p(ze, 2);
                  j(() => {
                    ne.disabled = t(Ye).best, ze.disabled = t(Ye).all, qe.disabled = t(Ye).none;
                  }), J("click", ne, () => me(t(Le).g)), J("click", ze, () => ce(t(Le).g, !0)), J("click", qe, () => ce(t(Le).g, !1)), y(Mt, Tt);
                };
                V(Ct, (Mt) => {
                  t(Ye).several && Mt(Ot);
                });
              }
              j(() => L(Ut, t(Ye).says)), y(Te, tt);
            };
            V(et, (Te) => {
              t(Le).label && Te(at);
            });
          }
          j(() => {
            He = Fe(je, 1, "panel svelte-1bn1j5r", null, He, { first: t(Le).label, last: t(Le).last }), Qe = Rt(je, "", Qe, {
              left: `${t(Le).x ?? ""}px`,
              width: `${t(Le).w ?? ""}px`,
              height: `${t(Le).h ?? ""}px`
            });
          }), y(Be, je);
        });
        var Xe = p(Se, 2);
        lt(Xe, 17, () => t(B).tiles, (Be) => Be.twin ? `twin ${Be.x}` : t(u)[Be.index].s, (Be, Le) => {
          var je = Jn(), He = Ve(je);
          {
            var Qe = (at) => {
              var Te = Ef();
              let Ye;
              var tt = f(Te);
              j(() => {
                Ye = Rt(Te, "", Ye, {
                  left: `${t(Le).x ?? ""}px`,
                  top: `${t(Le).y ?? ""}px`,
                  width: `${t(Le).w ?? ""}px`,
                  height: `${t(Le).h ?? ""}px`
                }), pe(tt, "src", `/t/${t(Le).twin.s ?? ""}.webp`);
              }), y(at, Te);
            }, et = (at) => {
              const Te = /* @__PURE__ */ D(() => t(u)[t(Le).index]);
              {
                let Ye = /* @__PURE__ */ D(() => t(C).has(t(Te).s)), tt = /* @__PURE__ */ D(() => t(h) && t(d) === t(Le).index);
                rf(at, {
                  get shot() {
                    return t(Te);
                  },
                  get box() {
                    return t(Le);
                  },
                  get kept() {
                    return t(o)[t(Te).s];
                  },
                  get best() {
                    return t(Ye);
                  },
                  get focused() {
                    return t(tt);
                  },
                  onopen: () => ee(t(Le).index),
                  onflip: () => ye([[t(Te), !t(o)[t(Te).s]]]),
                  onmenu: (wt) => {
                    wt.preventDefault(), _(d, t(Le).index, !0), _(m, { x: wt.clientX, y: wt.clientY, shot: t(Te) });
                  }
                });
              }
            };
            V(He, (at) => {
              t(Le).twin ? at(Qe) : at(et, -1);
            });
          }
          y(Be, je);
        }), j(() => Z = Rt(Ie, "", Z, {
          top: `${t(B).top ?? ""}px`,
          height: `${t(B).height ?? ""}px`
        })), y(we, Ie);
      }, ke = (we) => {
        var Ie = Tf();
        let Z;
        var Se = f(Ie), Xe = p(Se), Be = f(Xe);
        j(
          (Le, je) => {
            Z = Rt(Ie, "", Z, { top: `${t(B).top ?? ""}px` }), L(Se, `${Le ?? ""} `), L(Be, je);
          },
          [
            () => Ys(t(B).day),
            () => he(t(B).indices)
          ]
        ), y(we, Ie);
      };
      V(P, (we) => {
        t(B).tiles ? we(re) : we(ke, -1);
      });
    }
    y(O, fe);
  });
  var Ge = p(Oe, 2);
  {
    var Ze = (O) => {
      var B = Af(), fe = f(B);
      j(() => L(fe, t(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(O, B);
    };
    V(Ge, (O) => {
      t(l) && !t(u).length && O(Ze);
    });
  }
  var We = p(Ce, 2);
  {
    var ct = (O) => {
      var B = Pf(), fe = f(B);
      {
        var P = (at) => {
          var Te = Rf(), Ye = f(Te);
          j(() => L(Ye, t(i) || r())), y(at, Te);
        };
        V(fe, (at) => {
          (t(i) || r()) && at(P);
        });
      }
      var re = p(fe, 2), ke = f(re);
      let we;
      var Ie = p(f(ke)), Z = f(Ie), Se = p(Ie, 4);
      let Xe;
      var Be = f(Se), Le = p(ke, 2), je = p(Le, 2), He = p(je, 2), Qe = p(He, 2), et = f(Qe);
      Kt(re, (at) => Yt?.(at)), j(
        (at, Te, Ye) => {
          we = Rt(ke, "", we, at), L(Z, Te), Xe = Fe(Se, 1, "svelte-1bn1j5r", null, Xe, { some: t(q).discarding }), L(Be, Ye), He.disabled = !t(x).length, Qe.disabled = !t(l), L(et, t(I) ? `Add ${t(I)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ot(t(s).length).length ?? ""}ch` }),
          () => ot(t(q).keeping),
          () => ot(t(q).discarding)
        ]
      ), J("click", Le, () => _(b, "cancel")), J("click", je, () => _(b, "keys")), J("click", He, Ae), J("click", Qe, () => _(b, "add")), y(O, B);
    };
    V(We, (O) => {
      (t(l) || t(i)) && O(ct);
    });
  }
  var mt = p(We, 2);
  {
    var ht = (O) => {
      {
        let B = /* @__PURE__ */ D(() => ve(t(m).shot));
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
          onclose: () => _(m, null)
        });
      }
    };
    V(mt, (O) => {
      t(m) && O(ht);
    });
  }
  var _t = p(mt, 2);
  {
    var $e = (O) => {
      const B = /* @__PURE__ */ D(() => t(R).get(t(u)[t(d)].g));
      {
        let fe = /* @__PURE__ */ D(() => t(C).has(t(u)[t(d)].s));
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
          ongo: (P) => se(t(d) + P),
          onflip: () => ye([
            [
              t(u)[t(d)],
              !t(o)[t(u)[t(d)].s]
            ]
          ]),
          onbest: () => me(t(u)[t(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    V(_t, (O) => {
      t(g) && t(u)[t(d)] && O($e);
    });
  }
  var dt = p(_t, 2);
  {
    var rt = (O) => {
      {
        let B = /* @__PURE__ */ D(() => t(I) ? `Add ${t(I)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ D(() => t(I) ? `Add ${t(I)}` : "Finish");
        ys(O, {
          get title() {
            return t(B);
          },
          get yes() {
            return t(fe);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await ae, n.onadd();
          },
          children: (P, re) => {
            var ke = Cf(), we = f(ke);
            {
              var Ie = (je) => {
                var He = nl(), Qe = f(He);
                j((et) => L(Qe, `${et ?? ""} will be copied into the library.`), [() => Rn(t(q).bytes)]), y(je, He);
              };
              V(we, (je) => {
                t(I) && je(Ie);
              });
            }
            var Z = p(we, 2);
            {
              var Se = (je) => {
                var He = nl(), Qe = f(He);
                j((et) => L(Qe, `The ${et ?? ""} discarded will be remembered as turned down.`), [() => ot(t(q).discarding)]), y(je, He);
              };
              V(Z, (je) => {
                t(q).discarding && je(Se);
              });
            }
            var Xe = p(Z, 2), Be = p(f(Xe)), Le = f(Be);
            j(
              (je) => {
                pe(Be, "title", n.batch.source), L(Le, je);
              },
              [() => is(n.batch.source)]
            ), y(P, ke);
          },
          $$slots: { default: !0 }
        });
      }
    }, ft = (O) => {
      ys(O, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (B, fe) => {
          var P = Lf();
          y(B, P);
        },
        $$slots: { default: !0 }
      });
    }, nt = (O) => {
      ys(O, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (B, fe) => {
          var P = If(), re = Ve(P);
          lt(
            re,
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
            ([ke, we]) => ke,
            (ke, we) => {
              var Ie = /* @__PURE__ */ D(() => Dr(we, 2));
              let Z = () => t(Ie)[0], Se = () => t(Ie)[1];
              var Xe = Of(), Be = Ve(Xe);
              lt(Be, 20, () => Z().split(" "), (He) => He, (He, Qe) => {
                var et = Nf(), at = f(et);
                j(() => L(at, Qe)), y(He, et);
              });
              var Le = p(Be, 2), je = f(Le);
              j(() => L(je, Se())), y(ke, Xe);
            }
          ), y(B, P);
        },
        $$slots: { default: !0 }
      });
    };
    V(dt, (O) => {
      t(b) === "add" ? O(rt) : t(b) === "cancel" ? O(ft, 1) : t(b) === "keys" && O(nt, 2);
    });
  }
  j(() => {
    Ee = Rt(Ce, "", Ee, { "padding-top": `${t(E) + 30}px` }), Ue = Rt(Oe, "", Ue, { height: `${t(H).height ?? ""}px` });
  }), ed("y", () => t(k), (O) => _(k, O, !0)), _i("innerHeight", (O) => _(T, O, !0)), J("pointermove", Oe, De), Rr(Oe, "clientWidth", (O) => _(w, O)), y(e, W), St();
}
Pt(["click", "pointermove"]);
var zf = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Ff = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Bf = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), qf = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Hf(e, n) {
  kt(n, !0);
  let r = oe(n, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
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
  mo(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var b = qf(), x = p(Ve(b), 2);
      lt(
        x,
        17,
        () => t(s) ?? [],
        (I) => I.path,
        (I, $) => {
          var N = zf(), U = p(f(N), 2), ie = f(U), de = f(ie), ge = p(ie, 2), ae = f(ge), te = p(U, 2), ye = f(te);
          j(
            (Ae, ce) => {
              N.disabled = !!t(l), pe(N, "title", t($).path), L(de, t($).label || "Card"), L(ae, `${Ae ?? ""} · ${ce ?? ""} on it`), L(ye, t(l) === t($).path ? "Starting…" : "Find new photos");
            },
            [
              () => is(t($).path, 40),
              () => Rn(t($).used)
            ]
          ), J("click", N, () => h(t($).path)), y(I, N);
        },
        (I) => {
          var $ = Ff(), N = f($);
          j(() => L(N, t(s) ? "Put a card in and it will show up here." : "")), y(I, $);
        }
      );
      var m = p(x, 2), w = p(f(m), 2), k = f(w);
      Hl(k);
      var T = p(k, 2), E = f(T), R = p(T, 2);
      let C;
      var H = f(R);
      gn(R, (I) => _(c, I), () => t(c));
      var z = p(m, 2);
      {
        var q = (I) => {
          var $ = Bf(), N = f($);
          j(() => L(N, t(i) || r())), y(I, $);
        };
        V(z, (I) => {
          (t(i) || r()) && I(q);
        });
      }
      j(
        (I, $) => {
          pe(k, "title", t(a)), T.disabled = t(o), L(E, t(o) ? "Choosing…" : "Choose…"), C = Fe(R, 1, "menu", null, C, I), R.disabled = $, L(H, t(l) && t(l) === t(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: t(a).trim() }),
          () => !t(a).trim() || !!t(l)
        ]
      ), yt("submit", m, (I) => {
        I.preventDefault(), h(t(a));
      }), mi(k, () => t(a), (I) => _(a, I)), J("click", T, d), y(v, b);
    },
    $$slots: { default: !0 }
  }), St();
}
Pt(["click"]);
var Kf = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Yf = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Uf = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Wf = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Gf = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Xf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Vf = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Jf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Zf = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Qf = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function $f(e, n) {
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
  ], s = /* @__PURE__ */ D(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ D(() => t(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ D(() => t(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ D(() => t(l) ? t(o).indexOf(t(l).step) : 0), c = /* @__PURE__ */ D(() => t(l)?.step === "reading" || t(l)?.step === "copying"), u = (b) => t(c) ? Rn(b) : ot(b), d = /* @__PURE__ */ D(() => t(l)?.total ? Math.min(t(l).done / t(l).total, 1) : null), h = /* @__PURE__ */ D(() => t(d) > 0.05 ? hd(t(l).left) : ""), v = /* @__PURE__ */ D(() => a.filter(([b]) => b === "new" || n.batch?.counts[b])), g = /* @__PURE__ */ D(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ D(() => n.running === "drop" ? "Cancelling the import…" : t(s) ? "Adding your photos" : "Looking for new photos");
    mo(e, {
      get title() {
        return t(b);
      },
      children: (x, m) => {
        var w = Qf(), k = Ve(w), T = f(k), E = p(k, 2);
        {
          var R = (C) => {
            var H = Zf(), z = Ve(H);
            qs(z, () => t(i), (Ae) => {
              var ce = Kf();
              let me;
              var ee = f(ce);
              let ve;
              j(
                (se) => {
                  me = Fe(ce, 1, "track svelte-1p70u5a", null, me, { unknown: n.running && !t(d) }), pe(ce, "aria-label", r[t(o)[t(i)]]), pe(ce, "aria-valuenow", se), ve = Rt(ee, "", ve, {
                    width: `${(t(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => t(d) === null ? void 0 : Math.round(t(d) * 100)
                ]
              ), y(Ae, ce);
            });
            var q = p(z, 2), I = f(q), $ = f(I), N = p(I, 2), U = f(N), ie = p(q, 2);
            lt(ie, 22, () => t(o), (Ae) => Ae, (Ae, ce, me) => {
              var ee = Uf();
              let ve;
              var se = f(ee), Me = f(se);
              {
                var Ne = (be) => {
                  var le = Yf();
                  y(be, le);
                };
                V(Me, (be) => {
                  t(me) < t(i) && be(Ne);
                });
              }
              var De = p(se);
              j(() => {
                pe(ee, "aria-current", t(me) === t(i) ? "step" : void 0), ve = Fe(ee, 1, "svelte-1p70u5a", null, ve, {
                  done: t(me) < t(i),
                  now: t(me) === t(i),
                  still: !n.running
                }), L(De, ` ${r[ce] ?? ""}`);
              }), y(Ae, ee);
            });
            var de = p(ie, 2);
            {
              var ge = (Ae) => {
                var ce = Gf(), me = f(ce), ee = f(me), ve = f(ee), se = p(ee), Me = f(se), Ne = p(me, 2);
                lt(Ne, 17, () => t(v), ([De, be]) => De, (De, be) => {
                  var le = /* @__PURE__ */ D(() => Dr(t(be), 2));
                  let he = () => t(le)[0], K = () => t(le)[1];
                  var xe = Wf(), W = f(xe), Pe = f(W), Ce = p(W), Ee = f(Ce);
                  j(
                    (Oe) => {
                      Fe(xe, 1, uo(he()), "svelte-1p70u5a"), L(Pe, Oe), L(Ee, K());
                    },
                    [
                      () => n.batch?.files ? ot(n.batch.counts[he()] ?? 0) : "–"
                    ]
                  ), y(De, xe);
                }), j(
                  (De, be) => {
                    L(ve, De), L(Me, `found${be ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? ot(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${Rn(n.batch.bytes)}` : ""
                  ]
                ), y(Ae, ce);
              };
              V(de, (Ae) => {
                t(s) || Ae(ge);
              });
            }
            var ae = p(de, 2);
            {
              var te = (Ae) => {
                var ce = Xf(), me = p(f(ce), 2);
                J("click", me, function(...ee) {
                  n.onstop?.apply(this, ee);
                }), y(Ae, ce);
              }, ye = (Ae) => {
                var ce = Jf(), me = f(ce);
                let ee;
                var ve = f(me), se = p(me, 2);
                {
                  var Me = (De) => {
                    var be = Vf();
                    J("click", be, function(...le) {
                      n.oncancel?.apply(this, le);
                    }), y(De, be);
                  };
                  V(se, (De) => {
                    t(s) || De(Me);
                  });
                }
                var Ne = p(se, 2);
                j(
                  (De) => {
                    ee = Fe(me, 1, "svelte-1p70u5a", null, ee, De), L(ve, t(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(t(g)) })
                  ]
                ), J("click", Ne, function(...De) {
                  n.oncontinue?.apply(this, De);
                }), y(Ae, ce);
              };
              V(ae, (Ae) => {
                n.running ? Ae(te) : Ae(ye, -1);
              });
            }
            j(
              (Ae) => {
                L($, `${Ae ?? ""} `), L(U, n.running ? t(h) : "");
              },
              [
                () => t(l)?.total ? `${u(t(l).done)} of ${u(t(l).total)}` : ""
              ]
            ), y(C, H);
          };
          V(E, (C) => {
            n.running !== "drop" && C(R);
          });
        }
        j(
          (C) => {
            pe(k, "title", n.batch?.source), L(T, `${C ?? ""} `);
          },
          [
            () => n.batch ? is(n.batch.source, 72) : ""
          ]
        ), y(x, w);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
Pt(["click"]);
var ev = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), tv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), nv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function rv(e, n) {
  kt(n, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(Et(localStorage.getItem(s)));
  const l = /* @__PURE__ */ D(() => t(r)?.batch ?? null), i = /* @__PURE__ */ D(() => !t(l) || t(l).phase === "done" && t(o) === t(l).created_at ? "start" : t(l).phase);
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
  Lt(() => {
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
  var h = Jn(), v = Ve(h);
  {
    var g = (x) => {
      {
        let m = /* @__PURE__ */ D(() => t(r).error || t(a));
        jf(x, {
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
      var m = nv(), w = Ve(m);
      Oi(w, {});
      var k = p(w, 2), T = f(k);
      {
        var E = (q) => {
          var I = ev(), $ = f(I);
          j(() => L($, t(a) || "Loading…")), y(q, I);
        }, R = (q) => {
          var I = tv();
          y(q, I);
        }, C = (q) => {
          {
            let I = /* @__PURE__ */ D(() => t(a) || t(r).error);
            Hf(q, {
              onscan: ($) => u(() => In.scan($)),
              get error() {
                return t(I);
              }
            });
          }
        }, H = (q) => {
          qd(q, {
            get batch() {
              return t(l);
            },
            onread: d
          });
        }, z = (q) => {
          {
            let I = /* @__PURE__ */ D(() => t(i) === "start" ? null : t(l)), $ = /* @__PURE__ */ D(() => t(a) || t(r).error);
            $f(q, {
              get batch() {
                return t(I);
              },
              get running() {
                return t(r).running;
              },
              get error() {
                return t($);
              },
              onstop: () => u(In.stop),
              oncontinue: () => u(() => t(i) === "adding" ? In.add() : In.scan()),
              oncancel: () => u(In.drop)
            });
          }
        };
        V(T, (q) => {
          t(r) === null ? q(E) : t(r).ready ? t(i) === "start" && t(r).running !== "scan" ? q(C, 2) : t(i) === "done" && !t(r).running ? q(H, 3) : q(z, -1) : q(R, 1);
        });
      }
      y(x, m);
    };
    V(v, (x) => {
      t(i) === "review" && !t(r).running ? x(g) : x(b, -1);
    });
  }
  y(e, h), St();
}
const la = "G:\\photos", rl = [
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
function Ii(e) {
  const n = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (n <= 0) return "";
  const r = e.slice(0, n), a = la.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function _o(e, n) {
  const r = n.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function av(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const al = { width: "wide", height: "tall", long_edge: "on the long side" };
function es(e) {
  const { column: n, op: r, value: a } = e;
  if (n in al)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${al[n]}`;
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
const za = (e, n = hn, r = hn, a = hn, s = hn) => {
  var o = ov(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  j(
    (g, b) => {
      Fe(l, 1, uo(n()), "svelte-1vgp6n7"), L(i, r()), L(d, g), L(v, b);
    },
    [
      () => a() === void 0 ? "…" : ot(a()),
      () => a() === void 0 ? "" : Rn(s())
    ]
  ), y(e, o);
};
var ov = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), lv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function iv(e, n) {
  kt(n, !0);
  let r = oe(n, "counts", 3, null), a = oe(n, "files", 3, null), s = oe(n, "filesAt", 3, null), o = oe(n, "stale", 3, !1), l = oe(n, "busy", 3, !1);
  const i = /* @__PURE__ */ D(() => a() === "loading");
  var c = lv(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  za(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(v, 2);
  za(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = p(u, 2), x = p(f(b), 2), m = f(x);
  let w;
  var k = f(m);
  za(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var T = p(k, 2);
  za(T, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var E = p(m, 2), R = f(E), C = p(x, 2);
  let H;
  var z = f(C);
  {
    var q = (U) => {
      var ie = $t("This can take half a minute.");
      y(U, ie);
    }, I = (U) => {
      var ie = $t("Rules changed since this count. Recounting can take half a minute.");
      y(U, ie);
    }, $ = (U) => {
      var ie = $t();
      j(() => L(ie, `Saved rules only, counted at ${s() ?? ""}.`)), y(U, ie);
    }, N = (U) => {
      var ie = $t("Not counted yet.");
      y(U, ie);
    };
    V(z, (U) => {
      t(i) ? U(q) : o() ? U(I, 1) : a() ? U($, 2) : U(N, -1);
    });
  }
  j(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), w = Fe(m, 1, "svelte-1vgp6n7", null, w, { outdated: o() || t(i) }), E.disabled = t(i), L(R, t(i) ? "Counting…" : "Recount"), H = Fe(C, 1, "svelte-1vgp6n7", null, H, { stale: o() });
  }), J("click", E, function(...U) {
    n.onfiles?.apply(this, U);
  }), y(e, c), St();
}
Pt(["click"]);
let sl = "";
var cv = /* @__PURE__ */ A('<span class="badge"> </span>'), uv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), dv = /* @__PURE__ */ A('<button class="link">Clear</button>'), fv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), vv = /* @__PURE__ */ A('<span class="n"> </span>'), hv = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), pv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), gv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), mv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function _v(e, n) {
  kt(n, !0);
  let r = oe(n, "dimensions", 19, () => []), a = oe(n, "filters", 19, () => ({})), s = oe(n, "onfilter", 3, () => {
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
    const [C, H] = [
      l[r()[R - 1]?.name],
      l[r()[R].name]
    ];
    return C !== void 0 && H !== void 0 && C !== H;
  };
  let c = /* @__PURE__ */ X(Et(sl)), u = /* @__PURE__ */ X("");
  const d = (R) => a()[R] ?? [], h = /* @__PURE__ */ D(() => r().find((R) => R.name === t(c)) ?? r().find((R) => d(R.name).length > 0) ?? r().find((R) => R.options.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ D(() => t(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ D(() => (t(h)?.options ?? []).filter((R) => t(v).every((C) => R.label.toLowerCase().includes(C))));
  function b(R) {
    _(c, sl = R, !0), _(u, "");
  }
  function x(R) {
    R.key !== "Escape" || !t(u) || (R.preventDefault(), R.stopPropagation(), _(u, ""));
  }
  function m(R) {
    const C = d(t(h).name);
    s()(t(h).name, C.includes(R) ? C.filter((H) => H !== R) : [...C, R]);
  }
  var w = mv(), k = f(w);
  lt(k, 23, r, (R) => R.name, (R, C, H, z) => {
    const q = /* @__PURE__ */ D(() => d(t(C).name).length);
    var I = uv();
    let $;
    var N = f(I), U = f(N), ie = p(N, 2);
    {
      var de = (ge) => {
        var ae = cv(), te = f(ae);
        j(() => L(te, t(q))), y(ge, ae);
      };
      V(ie, (ge) => {
        t(q) && ge(de);
      });
    }
    j(
      (ge) => {
        $ = Fe(I, 1, "item kind svelte-19tg5h7", null, $, ge), pe(I, "aria-selected", t(C) === t(h)), pe(I, "data-current", t(C) === t(h)), L(U, t(C).title);
      },
      [
        () => ({
          here: t(C) === t(h),
          starts: i(t(H))
        })
      ]
    ), J("click", I, () => b(t(C).name)), y(R, I);
  });
  var T = p(k, 2);
  {
    var E = (R) => {
      var C = gv(), H = f(C), z = f(H), q = f(z), I = p(z, 2);
      {
        var $ = (ge) => {
          var ae = dv();
          J("click", ae, () => s()(t(h).name, [])), y(ge, ae);
        }, N = /* @__PURE__ */ D(() => d(t(h).name).length);
        V(I, (ge) => {
          t(N) && ge($);
        });
      }
      var U = p(H, 2);
      {
        var ie = (ge) => {
          var ae = fv();
          j(() => pe(ae, "aria-label", `Search ${t(h).title ?? ""}`)), J("keydown", ae, x), mi(ae, () => t(u), (te) => _(u, te)), y(ge, ae);
        };
        V(U, (ge) => {
          t(h).options.length > o && ge(ie);
        });
      }
      var de = p(U, 2);
      lt(
        de,
        21,
        () => t(g),
        (ge) => ge.value,
        (ge, ae) => {
          const te = /* @__PURE__ */ D(() => d(t(h).name).includes(t(ae).value));
          var ye = hv();
          let Ae;
          var ce = p(f(ye), 2), me = f(ce), ee = p(ce, 2);
          {
            var ve = (se) => {
              var Me = vv(), Ne = f(Me);
              j((De) => L(Ne, De), [() => ot(t(ae).count)]), y(se, Me);
            };
            V(ee, (se) => {
              t(ae).count !== null && se(ve);
            });
          }
          j(() => {
            Ae = Fe(ye, 1, "item", null, Ae, { on: t(te) }), pe(ye, "aria-checked", t(te)), pe(ye, "title", t(ae).label), L(me, t(ae).label);
          }), J("click", ye, () => m(t(ae).value)), y(ge, ye);
        },
        (ge) => {
          var ae = pv(), te = f(ae);
          j((ye) => L(te, ye), [
            () => t(u) ? `Nothing matches “${t(u).trim()}”` : "Nothing here"
          ]), y(ge, ae);
        }
      ), j(() => {
        pe(C, "aria-label", t(h).title), L(q, t(h).title);
      }), y(R, C);
    };
    V(T, (R) => {
      t(h) && R(E);
    });
  }
  y(e, w), St();
}
Pt(["click", "keydown"]);
var bv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Fa(e, n) {
  kt(n, !0);
  let r = oe(n, "left", 3, 0), a = /* @__PURE__ */ X(null);
  En(() => {
    const i = t(a).querySelector('[data-item][data-current="true"]') ?? t(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = bv();
  let o;
  var l = f(s);
  ls(l, () => n.children), gn(s, (i) => _(a, i), () => t(a)), Kt(s, (i) => Yt?.(i)), j(() => {
    pe(s, "aria-label", n.label), o = Rt(s, "", o, { left: `${r() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    ki?.apply(this, i);
  }), lr(1, s, () => oa, () => ({ duration: 180 })), lr(2, s, () => oa, () => ({ duration: 110 })), y(e, s), St();
}
Pt(["keydown"]);
const ji = "photos.stack", bo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], ks = { on: !0, look: bo[0].value, level: null };
function wv(e) {
  let n = null;
  try {
    n = JSON.parse(e ?? "");
  } catch {
    return { ...ks };
  }
  return n === null || typeof n != "object" ? { ...ks } : {
    on: n.on !== !1,
    look: bo.some((r) => r.value === n.look) ? n.look : ks.look,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function yv() {
  return wv(localStorage.getItem(ji));
}
function ol({ on: e, look: n, level: r }) {
  const a = { on: e, look: n, level: r };
  return localStorage.setItem(ji, JSON.stringify(a)), a;
}
function xv(e, n) {
  return e.level === null || n.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ll(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var kv = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Sv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Ev = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Mv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Tv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Av = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Rv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Pv(e, n) {
  kt(n, !0);
  let r = oe(n, "offered", 3, null), a = oe(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(n, "none", 3, !1), o = oe(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ D(() => r()?.levels ?? []), i = /* @__PURE__ */ D(() => n.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(T) {
    const E = { ...n.stacking, ...T };
    a().photos > 0 ? _(c, E, !0) : o()(E);
  }
  function d(T) {
    T !== t(i) && u({ level: T === r().default ? null : T });
  }
  var h = Rv(), v = f(h), g = p(f(v), 2);
  let b;
  var x = p(v, 2);
  {
    var m = (T) => {
      var E = Tv(), R = Ve(E), C = p(f(R), 2);
      lt(C, 21, () => bo, ($) => $.value, ($, N) => {
        var U = kv();
        let ie;
        var de = f(U), ge = p(de);
        j(() => {
          ie = Fe(U, 1, "look svelte-qfl0n1", null, ie, { on: n.stacking.look === t(N).value }), pe(U, "aria-checked", n.stacking.look === t(N).value), Fe(de, 1, `mini ${t(N).value ?? ""}`, "svelte-qfl0n1"), L(ge, ` ${t(N).label ?? ""}`);
        }), J("click", U, () => o()({ ...n.stacking, look: t(N).value })), y($, U);
      });
      var H = p(R, 2);
      {
        var z = ($) => {
          var N = Ev(), U = p(f(N), 2);
          lt(U, 21, () => t(l), (ie) => ie.value, (ie, de) => {
            var ge = Sv();
            let ae;
            var te = f(ge);
            j(() => {
              ae = Fe(ge, 1, "segment", null, ae, { on: t(de).value === t(i) }), pe(ge, "aria-checked", t(de).value === t(i)), L(te, t(de).label);
            }), J("click", ge, () => d(t(de).value)), y(ie, ge);
          }), y($, N);
        };
        V(H, ($) => {
          t(l).length && $(z);
        });
      }
      var q = p(H, 2);
      {
        var I = ($) => {
          var N = Mv();
          y($, N);
        };
        V(q, ($) => {
          s() && $(I);
        });
      }
      y(T, E);
    };
    V(x, (T) => {
      n.stacking.on && T(m);
    });
  }
  var w = p(x, 2);
  {
    var k = (T) => {
      var E = Av(), R = f(E), C = f(R), H = p(R, 2), z = f(H), q = p(z, 2);
      j(
        (I) => L(C, `This clears your selection of ${I ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ot(a().photos)]
      ), J("click", z, () => _(c, null)), J("click", q, () => {
        const I = t(c);
        _(c, null), o()(I);
      }), y(T, E);
    };
    V(w, (T) => {
      t(c) && T(k);
    });
  }
  j(() => {
    pe(v, "aria-checked", n.stacking.on), b = Fe(g, 1, "switch", null, b, { on: n.stacking.on });
  }), J("click", v, () => u({ on: !n.stacking.on })), y(e, h), St();
}
Pt(["click"]);
var Cv = /* @__PURE__ */ A('<span class="badge"> </span>'), Lv = /* @__PURE__ */ A("Filters<!>", 1), Nv = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Iv = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Dv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), jv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), zv = /* @__PURE__ */ A("<div><!> <!></div>"), Fv = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Hv = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Kv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Yv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Uv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Gv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Xv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Vv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Jv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Zv(e, n) {
  kt(n, !0);
  const r = (Z, Se = hn, Xe) => {
    let Be = /* @__PURE__ */ no(() => vc(Xe?.(), !1));
    var Le = Nv();
    let je;
    var He = f(Le);
    {
      var Qe = (Te) => {
        var Ye = $t();
        j(() => L(Ye, t(ce))), y(Te, Ye);
      }, et = (Te) => {
        var Ye = Lv(), tt = p(Ve(Ye));
        {
          var wt = (bt) => {
            var Ut = Cv(), Wt = f(Ut);
            j(() => L(Wt, t(me))), y(bt, Ut);
          };
          V(tt, (bt) => {
            t(me) && bt(wt);
          });
        }
        y(Te, Ye);
      }, at = (Te) => {
        var Ye = $t();
        j(() => L(Ye, i().on ? "Stacks" : "Stacks off")), y(Te, Ye);
      };
      V(He, (Te) => {
        Se() === "sort" ? Te(Qe) : Se() === "filters" ? Te(et, 1) : Te(at, -1);
      });
    }
    j(() => {
      je = Fe(Le, 1, "menu svelte-zne36e", null, je, { open: t(N) === Se(), on: t(Be) }), pe(Le, "aria-expanded", t(N) === Se());
    }), J("click", Le, (Te) => le(Se(), Te)), y(Z, Le);
  };
  let a = oe(n, "facets", 3, null), s = oe(n, "filters", 19, () => ({})), o = oe(n, "sort", 3, "newest"), l = oe(n, "dates", 3, null), i = oe(n, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = oe(n, "total", 3, null), u = oe(n, "tiles", 3, null), d = oe(n, "stacked", 3, null), h = oe(n, "loading", 3, !1), v = oe(n, "day", 3, null), g = oe(n, "selecting", 3, !1), b = oe(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), x = oe(n, "onfilter", 3, () => {
  }), m = oe(n, "onsort", 3, () => {
  }), w = oe(n, "ondates", 3, () => {
  }), k = oe(n, "onstack", 3, () => {
  }), T = oe(n, "onclear", 3, () => {
  }), E = oe(n, "onday", 3, () => {
  }), R = oe(n, "onleaveday", 3, () => {
  }), C = oe(n, "onselecting", 3, () => {
  }), H = oe(n, "oncopy", 3, () => {
  }), z = oe(n, "ondeselect", 3, () => {
  }), q = oe(n, "onstackthese", 3, null), I = oe(n, "fixing", 3, !1), $ = oe(n, "ontriage", 3, () => {
  }), N = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ X(null), ie = /* @__PURE__ */ X(0), de = /* @__PURE__ */ X(null);
  const ge = /* @__PURE__ */ D(() => u() ?? c()), ae = /* @__PURE__ */ D(() => i().on ? d() ?? 0 : 0), te = ({ options: Z }) => Z.length > 1 || Z.length === 1 && Z[0].count < a().total, ye = /* @__PURE__ */ D(() => (a()?.dimensions ?? []).filter((Z) => te(Z) || s()[Z.name]?.length)), Ae = /* @__PURE__ */ D(() => a()?.sorts ?? []), ce = /* @__PURE__ */ D(() => t(Ae).find((Z) => Z.value === o())?.label ?? o()), me = /* @__PURE__ */ D(() => Object.values(s()).reduce((Z, Se) => Z + Se.length, 0)), ee = /* @__PURE__ */ D(() => t(ye).flatMap((Z) => (s()[Z.name] ?? []).map((Se) => ({
    dimension: Z.name,
    value: Se,
    title: Z.title,
    label: Z.options.find((Xe) => Xe.value === Se)?.label ?? String(Se)
  }))));
  function ve(Z) {
    x()(Z.dimension, s()[Z.dimension].filter((Se) => Se !== Z.value));
  }
  let se = /* @__PURE__ */ X(!1);
  const Me = /* @__PURE__ */ D(() => t(N) === "filters" ? t(se) : t(ee).length > 0), Ne = { sort: 216, filters: 540, stacks: 304, more: 176 }, De = /* @__PURE__ */ D(() => Math.min(Ne[t(N)] ?? 0, t(ie))), be = /* @__PURE__ */ D(() => Math.max(0, Math.min((t(de)?.offsetLeft ?? 0) - 13, t(ie) - t(De))));
  function le(Z, Se) {
    _(de, Se.currentTarget, !0), _(se, t(ee).length > 0), _(N, t(N) === Z ? "" : Z, !0);
  }
  function he() {
    _(N, ""), t(de)?.focus({ preventScroll: !0 });
  }
  function K(Z) {
    Z.key === "Escape" && t(N) && he();
  }
  function xe(Z) {
    t(N) && !Z.target.closest(".popover, [aria-haspopup]") && _(N, "");
  }
  function W(Z) {
    t(N) && !Z.target.closest(".popover, [aria-haspopup]") && _(N, "");
  }
  Lt(() => {
    v()?.day, _(N, "");
  }), En(() => {
    const Z = new ResizeObserver(([Se]) => {
      const Xe = Math.round(Se.borderBoxSize?.[0]?.blockSize ?? Se.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Xe + "px");
    });
    return Z.observe(t(U)), () => {
      Z.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Pe = Jv();
  yt("keydown", an, K), yt("pointerdown", an, xe), yt("focusin", an, W);
  var Ce = Ve(Pe), Ee = f(Ce), Oe = f(Ee);
  let Ue;
  var Ge = f(Oe), Ze = f(Ge), We = f(Ze), ct = p(Ze, 2), mt = f(ct), ht = p(ct, 2);
  {
    var _t = (Z) => {
      var Se = Ov(), Xe = p(Ve(Se), 2), Be = f(Xe), Le = p(Xe, 2), je = f(Le);
      j(
        (He) => {
          L(Be, He), L(je, t(ae) === 1 ? "stack" : "stacks");
        },
        [() => ot(t(ae))]
      ), y(Z, Se);
    };
    V(ht, (Z) => {
      t(ae) && Z(_t);
    });
  }
  Kt(Oe, (Z) => Yt?.(Z));
  var $e = p(Ee, 2), dt = f($e);
  let rt;
  var ft = f(dt);
  {
    var nt = (Z) => {
      var Se = Iv(), Xe = Ve(Se), Be = f(Xe), Le = p(Xe, 2), je = f(Le), He = p(je, 2), Qe = f(He), et = p(He, 2), at = p(Le, 2), Te = f(at);
      r(Te, () => "stacks", () => !i().on);
      var Ye = p(Te, 2);
      Js(Ye, {}), j(
        (tt, wt, bt) => {
          pe(je, "title", tt), je.disabled = !v().previous, L(Qe, wt), pe(et, "title", bt), et.disabled = !v().next;
        },
        [
          () => v().previous ? Er(v().previous) : "No earlier photos",
          () => Er(v().day),
          () => v().next ? Er(v().next) : "No later photos"
        ]
      ), J("click", Be, () => R()()), J("click", je, () => E()(v().previous)), J("click", et, () => E()(v().next)), y(Z, Se);
    }, O = (Z) => {
      var Se = Fv(), Xe = Ve(Se), Be = f(Xe);
      r(Be, () => "sort");
      var Le = p(Be, 2);
      r(Le, () => "filters", () => t(me) > 0);
      var je = p(Le, 2);
      r(je, () => "stacks", () => !i().on);
      var He = p(je, 2);
      let Qe;
      var et = p(He, 2);
      {
        var at = (bt) => {
          var Ut = zv();
          let Wt;
          var sn = f(Ut);
          lt(sn, 17, () => t(ee), (Mt) => Mt.dimension + " " + Mt.value, (Mt, Tt) => {
            var ne = Dv(), ze = f(ne), qe = f(ze);
            j(() => {
              pe(ne, "title", `${t(Tt).title ?? ""}: ${t(Tt).label ?? ""}`), pe(ne, "aria-label", `Remove ${t(Tt).title ?? ""}: ${t(Tt).label ?? ""}`), L(qe, t(Tt).label);
            }), J("click", ne, () => ve(t(Tt))), y(Mt, ne);
          });
          var Ct = p(sn, 2);
          {
            var Ot = (Mt) => {
              var Tt = jv();
              J("click", Tt, () => T()()), y(Mt, Tt);
            };
            V(Ct, (Mt) => {
              t(ee).length > 1 && Mt(Ot);
            });
          }
          j(() => Wt = Fe(Ut, 1, "chips svelte-zne36e", null, Wt, { waiting: !t(Me) })), y(bt, Ut);
        };
        V(et, (bt) => {
          (t(ee).length || t(Me)) && bt(at);
        });
      }
      var Te = p(Xe, 2), Ye = f(Te);
      Js(Ye, {});
      var tt = p(Ye, 2);
      let wt;
      j(() => {
        Qe = Fe(He, 1, "menu svelte-zne36e", null, Qe, { on: g() }), pe(He, "aria-checked", g()), wt = Fe(tt, 1, "menu round svelte-zne36e", null, wt, { open: t(N) === "more" }), pe(tt, "aria-expanded", t(N) === "more");
      }), J("click", He, () => C()(!g())), J("click", tt, (bt) => le("more", bt)), y(Z, Se);
    };
    V(ft, (Z) => {
      v() ? Z(nt) : Z(O, -1);
    });
  }
  Kt(dt, (Z) => Yt?.(Z));
  var B = p(dt, 2);
  {
    var fe = (Z) => {
      Fa(Z, {
        label: "Sort",
        get left() {
          return t(be);
        },
        get width() {
          return t(De);
        },
        children: (Se, Xe) => {
          var Be = Kv(), Le = Ve(Be);
          lt(Le, 23, () => t(Ae), (Qe) => Qe.value, (Qe, et, at) => {
            var Te = Bv();
            let Ye;
            var tt = f(Te), wt = f(tt);
            j(() => {
              Ye = Fe(Te, 1, "item svelte-zne36e", null, Ye, {
                pair: t(at) > 0 && t(at) % 2 === 0,
                on: t(et).value === o()
              }), pe(Te, "aria-checked", t(et).value === o()), pe(Te, "data-current", t(et).value === o()), L(wt, t(et).label);
            }), J("click", Te, () => {
              m()(t(et).value), he();
            }), y(Qe, Te);
          });
          var je = p(Le, 2);
          {
            var He = (Qe) => {
              var et = Hv(), at = p(f(et), 2);
              lt(at, 21, () => wi, (Te) => Te.value, (Te, Ye) => {
                var tt = qv();
                let wt;
                var bt = f(tt);
                j(() => {
                  wt = Fe(tt, 1, "segment", null, wt, { on: t(Ye).value === l() }), pe(tt, "aria-checked", t(Ye).value === l()), L(bt, t(Ye).label);
                }), J("click", tt, () => w()(t(Ye).value)), y(Te, tt);
              }), y(Qe, et);
            };
            V(je, (Qe) => {
              l() !== null && Qe(He);
            });
          }
          y(Se, Be);
        },
        $$slots: { default: !0 }
      });
    }, P = (Z) => {
      Fa(Z, {
        label: "Filters",
        get left() {
          return t(be);
        },
        get width() {
          return t(De);
        },
        children: (Se, Xe) => {
          _v(Se, {
            get dimensions() {
              return t(ye);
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
    }, re = (Z) => {
      Fa(Z, {
        label: "Stacks",
        get left() {
          return t(be);
        },
        get width() {
          return t(De);
        },
        children: (Se, Xe) => {
          {
            let Be = /* @__PURE__ */ D(() => a()?.stacking), Le = /* @__PURE__ */ D(() => !h() && c() !== null && c() === u());
            Pv(Se, {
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
                return t(Le);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ke = (Z) => {
      Fa(Z, {
        label: "More",
        get left() {
          return t(be);
        },
        get width() {
          return t(De);
        },
        children: (Se, Xe) => {
          var Be = Yv(), Le = f(Be), je = p(Le, 2);
          J("click", Le, () => location.assign("/add")), J("click", je, () => $()()), y(Se, Be);
        },
        $$slots: { default: !0 }
      });
    };
    V(B, (Z) => {
      t(N) === "sort" ? Z(fe) : t(N) === "filters" ? Z(P, 1) : t(N) === "stacks" ? Z(re, 2) : t(N) === "more" && Z(ke, 3);
    });
  }
  gn(Ce, (Z) => _(U, Z), () => t(U));
  var we = p(Ce, 2);
  {
    var Ie = (Z) => {
      var Se = Vv(), Xe = f(Se);
      {
        var Be = (je) => {
          var He = Gv(), Qe = Ve(He), et = f(Qe), at = f(et), Te = p(et, 2), Ye = f(Te), tt = p(Te, 2);
          {
            var wt = (Ct) => {
              var Ot = Uv(), Mt = p(Ve(Ot), 2), Tt = f(Mt), ne = p(Mt, 2), ze = f(ne);
              j(
                (qe) => {
                  L(Tt, qe), L(ze, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => ot(b().stacks)]
              ), y(Ct, Ot);
            };
            V(tt, (Ct) => {
              b().stacks && Ct(wt);
            });
          }
          var bt = p(Qe, 2);
          {
            var Ut = (Ct) => {
              var Ot = Wv();
              j(() => Ot.disabled = I()), J("click", Ot, () => q()()), y(Ct, Ot);
            };
            V(bt, (Ct) => {
              q() && Ct(Ut);
            });
          }
          var Wt = p(bt, 2), sn = p(Wt, 2);
          j(
            (Ct) => {
              L(at, Ct), L(Ye, b().photos === 1 ? "photo" : "photos");
            },
            [() => ot(b().photos)]
          ), J("click", Wt, () => H()()), J("click", sn, () => z()()), y(je, He);
        }, Le = (je) => {
          var He = Xv(), Qe = p(Ve(He), 2);
          J("click", Qe, () => C()(!1)), y(je, He);
        };
        V(Xe, (je) => {
          b().photos ? je(Be) : je(Le, -1);
        });
      }
      Kt(Se, (je) => Yt?.(je)), lr(1, Se, () => $a, () => ({ duration: 180 })), lr(2, Se, () => $a, () => ({ duration: 120 })), y(Z, Se);
    };
    V(we, (Z) => {
      g() && !v() && Z(Ie);
    });
  }
  j(
    (Z) => {
      Ue = Fe(Oe, 1, "glass lifts tally svelte-zne36e", null, Ue, { paired: i().on, loading: h() }), pe(Oe, "aria-busy", h()), L(We, Z), L(mt, t(ge) === 1 ? "photo" : "photos"), rt = Fe(dt, 1, "glass lifts bar svelte-zne36e", null, rt, { chipped: t(Me) });
    },
    [() => t(ge) === null ? "…" : ot(t(ge))]
  ), Rr($e, "clientWidth", (Z) => _(ie, Z)), y(e, Pe), St();
}
Pt(["click"]);
const Qv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], il = "That photo is no longer in the library.", cl = "The file for that photo is not where it should be.", $v = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": il,
  "/api/reveal 404": il,
  "/api/reveal 403": cl,
  "/api/reveal 409": cl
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
  var { delay: s = 0, duration: o = (C) => Math.sqrt(C) * 120, easing: l = th } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var h = rh(e), v = e.clientWidth / r.width / h, g = e.clientHeight / r.height / h, b = n.left + n.width * u, x = n.top + n.height * d, m = r.left + r.width * u, w = r.top + r.height * d, k = (b - m) * v, T = (x - w) * g, E = n.width / r.width, R = n.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + T * T)) : o,
    easing: l,
    css: (C, H) => {
      var z = H * k, q = H * T, I = C + H * E, $ = C + H * R;
      return `transform: ${c} translate(${z}px, ${q}px) scale(${I}, ${$});`;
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
const Ft = 4, kn = 220, Zs = 340, ts = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, ch = 3;
function cs(e, n) {
  const r = (n.m?.length ?? 1) - 1;
  return (ts[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ir(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function uh(e, n, r, a, s, o) {
  let l = n;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += ir(e[i]), u += ir(e[i]) * cs(o, e[i]), i++, d = (r - Ft * (i - l - 1) + u) / c, !(d <= kn)); )
      ;
    if (d > kn && !a) break;
    s(l, i, Math.round(d > Zs ? kn : d)), l = i;
  }
  return l;
}
const wo = 28, Qs = 34, dh = 24, fh = 160, zi = 300, vh = (e) => Math.min(fh, e * 0.3), hh = 4, ul = 64, us = 8;
function xn(e, n, r) {
  let a = e[n].d ?? "";
  for (let s = n + 1; r && s <= n + us && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ma(e, n, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = n; u < r; u++)
    l += ir(e[u]), i += ir(e[u]) * cs(o, e[u]);
  const c = Ft * (r - n - 1) + (wo - Ft) * (a - 1);
  return (s - c + i) / l;
}
function ph(e) {
  return e > zi ? 2 + 2 * (1 - kn / e) : 0.1 + 3 * (e / kn - 1) ** 2;
}
function dl(e, n, r) {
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
    const b = g > zi;
    s(h, v, Math.round(b ? kn : g), b);
  }, u = vh(r);
  let d = n;
  for (; d < i; ) {
    const h = [];
    let v = d, g = !0;
    for (; v < i && v - d < ul; ) {
      const k = xn(e, v, l), T = v > 0 && xn(e, v - 1, l) === k;
      let E = v + 1;
      for (; E < i && xn(e, E, l) === k; ) E++;
      if (T || ma(e, v, E, 1, r, o) < u) break;
      if (E === i && !a) {
        g = !1;
        break;
      }
      h.push({ from: v, to: E }), v = E;
    }
    if (h.length) {
      if (!g || v === i && !a) return d;
      const k = dl(h.length, u, (T, E) => ma(e, h[T].from, h[E - 1].to, E - T, r, o));
      v - d >= ul && v < i && k.length > 2 && (k.length -= 2);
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
    for (; m > r * hh; ) {
      let k = d + 1;
      for (; k < x && ma(e, d, k, 1, r, o) > kn; ) k++;
      for (c(d, k, ma(e, d, k, 1, r, o)); d < k; d++) m -= ir(e[d]) * kn;
    }
    if (x === i && !a) return d;
    const w = d;
    for (const k of dl(x - w, u, (T, E) => ma(e, w + T, w + E, 1, r, o)))
      c(w + k.from, w + k.to, k.height);
    d = x;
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
      const g = ir(e[u]);
      if (d += g, h += g * cs(o, e[u]) - Ft, (u === 0 || xn(e, u, l) !== xn(e, u - 1, l)) && (h -= ns + Ft + (u > c ? Fi : 0)), u++, v = h / d, v <= kn) break;
    }
    if (v > kn && !a) break;
    s(c, u, Math.round(v > Zs ? kn : v), v > Zs), c = u;
  }
  return c;
}
function Bi(e, n, r, a, s, o, l = null, i = !1) {
  const c = e[e.length - 1];
  let u = c ? c.top + c.height + Ft : 0;
  return (l ? i ? mh : gh : uh)(n, r, a, s, (v, g, b, x = !1) => {
    const m = [];
    for (let k = v; l && k < g; k++) {
      const T = xn(n, k, l), E = k > 0 ? xn(n, k - 1, l) : void 0;
      T !== E && m.push({ at: k, day: T, month: E === void 0 || T?.slice(0, 7) !== E?.slice(0, 7) });
    }
    const w = m.length && !i ? Qs + (v > 0 ? dh : 0) : 0;
    e.push({ top: u + w, height: b, from: v, to: g, lead: w, loose: x, days: m, beside: i }), u += w + b + Ft;
  }, o, l);
}
function ia(e, n, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += ns + Ft + (l > e.from ? Fi : 0) : l > e.from && (o += wo - Ft));
    const i = cs(a, n[l]), c = Math.round(ir(n[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ft;
  }
  return s;
}
function _h(e, n, r, a) {
  if (!e.days.length) return [];
  const s = ia(e, n, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - Ft - ns;
    return { ...o, beside: !0, leads: l === 0, x: i, w: ns, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - wo / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - Qs, height: Qs };
  });
}
function bh(e, n) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= n ? r : Array.from({ length: n }, (a, s) => r[Math.floor((s + 0.5) * r.length / n)]);
}
function $s(e, n) {
  return ts[e] ? bh(n, ts[e].steps.length) : [];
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
      for (const u of ia(c, n, r, s))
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
function fl(e, n, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ir(o) * r;
    s + Ft + l > n && (a.push([]), s = -Ft), a.at(-1).push(l), s += Ft + l;
  }
  return a;
}
function vl(e, n, r) {
  if (!e.length || n <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, n / Math.max(...e.map(ir)));
  const o = (d) => {
    const h = fl(e, n, d).length;
    return h * d + Ft * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < wh && a < s; d++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = fl(e, n, a), i = (d) => d.reduce((h, v) => h + v, 0) + Ft * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Ft * (l.length - 1)) / 2;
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
function hl(e, n) {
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
  y(e, n);
};
var xh = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), kh = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Sh = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Eh = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Mh = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Th = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Ah = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Rh = /* @__PURE__ */ A("<div><!> <!></div>"), Ph = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ch = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Lh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nh = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Oh = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Ih = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Dh(e, n) {
  kt(n, !0);
  const r = (ne, ze = hn) => {
    var qe = kh(), vt = Ve(qe), Bt = p(vt, 2);
    let on;
    j(
      (Mn) => {
        pe(vt, "src", `/t/${ze().s ?? ""}.webp`), pe(Bt, "src", `/d/${ze().s ?? ""}.webp`), pe(Bt, "decoding", t(te) >= 0 ? "sync" : "async"), on = Fe(Bt, 1, "svelte-5g1i2z", null, on, Mn);
      },
      [() => ({ loaded: t(U).has(ze().id) })]
    ), yt("load", Bt, () => _(U, new Set(t(U)).add(ze().id), !0)), y(ne, qe);
  };
  let a = oe(n, "frames", 19, () => []), s = oe(n, "cover", 3, null), o = oe(n, "origin", 3, null), l = oe(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(n, "caption", 3, async () => null), c = oe(n, "onsameday", 3, null), u = oe(n, "name", 3, null), d = oe(n, "onfix", 3, () => {
  }), h = oe(n, "fixing", 3, !1), v = oe(n, "still", 3, !1), g = oe(n, "back", 3, !1), b = oe(n, "forward", 3, !1), x = oe(n, "onstep", 3, () => {
  }), m = oe(n, "onreveal", 3, () => {
  }), w = oe(n, "onclose", 3, () => {
  }), k = /* @__PURE__ */ X(Et(document.documentElement.clientWidth)), T = /* @__PURE__ */ X(Et(document.documentElement.clientHeight));
  const E = 84, R = 44, C = /* @__PURE__ */ D(() => t(k) < 640), H = /* @__PURE__ */ D(() => t(C) ? 64 : 28), z = /* @__PURE__ */ D(() => t(C) ? 12 : 72), q = /* @__PURE__ */ D(() => a().length > 1), I = /* @__PURE__ */ D(() => t(q) ? `${a().length} photos in this stack` : "One photo"), $ = /* @__PURE__ */ D(() => a().findIndex((ne) => ne.id === s()));
  let N = /* @__PURE__ */ X(null), U = /* @__PURE__ */ X(Et(/* @__PURE__ */ new Set()));
  const ie = /* @__PURE__ */ D(() => Math.max(0, t(k) - t(z) * 2)), de = /* @__PURE__ */ D(() => Math.max(0, t(T) - t(H) - E)), ge = /* @__PURE__ */ D(() => vl(a(), t(ie), t(de)));
  let ae = /* @__PURE__ */ X(null);
  const te = /* @__PURE__ */ D(() => yh(a(), t(ae))), ye = /* @__PURE__ */ D(() => t(ge).map((ne, ze) => ze === t(te) ? vl([a()[ze]], t(ie), t(de))[0] : ne)), Ae = /* @__PURE__ */ D(() => t(te) >= 0 ? `${t(te) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ D(() => a()[t(te) >= 0 ? t(te) : Math.max(0, t($))]);
  function me(ne, ze, qe) {
    const vt = ne.id === s() || qe === t(te) ? o() : l().get(ne.id);
    return vt ? hl(
      {
        x: vt.left - t(z),
        y: vt.top - t(ve) - t(H),
        w: vt.width,
        h: vt.height
      },
      ze
    ) : null;
  }
  let ee = window.scrollY, ve = /* @__PURE__ */ X(0);
  Lt(() => {
    o(), ee = window.scrollY;
  });
  let se = /* @__PURE__ */ X(null);
  const Me = /* @__PURE__ */ D(() => t(ce)?.id);
  Lt(() => {
    const ne = t(Me);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const vt = await i()(ne);
        ze && _(se, vt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Ne = 220, De = 110, be = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let le = /* @__PURE__ */ X(null), he = null, K = 0;
  const xe = (ne) => t(N)?.querySelectorAll(".frame")[ne];
  function W() {
    he?.cancel(), he = null, _(le, null);
  }
  async function Pe(ne, ze) {
    const qe = t(N).querySelector(".frames").getBoundingClientRect(), vt = xe(ne).getBoundingClientRect();
    if (W(), _(ae, ze, !0), be() || (_(le, a()[ne].id, !0), await Ar(), !t(
      N
      // closed meanwhile
    ))) return;
    const Bt = {
      x: vt.left - qe.left,
      y: vt.top - qe.top,
      w: vt.width,
      h: vt.height
    }, on = xe(ne)?.animate({ transform: [hl(Bt, t(ye)[ne]) ?? "none", "none"] }, {
      duration: Ne,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!on) return W();
    he = on, on.onfinish = () => he === on && W();
  }
  let Ce = !1;
  function Ee(ne, ze) {
    t(ht) || (Ce = ze, Pe(ne, { id: a()[ne].id, at: ne }), t(N).focus({ preventScroll: !0 }));
  }
  async function Oe() {
    const ne = t(te);
    await Pe(ne, null), Ce && t(N) && xe(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ue(ne) {
    const ze = t(te) + ne;
    ze < 0 || ze >= a().length || (W(), _(ae, { id: a()[ze].id, at: ze }, !0));
  }
  Lt(() => {
    t(te), a().length < 2 && _(ae, null), Ar().then(() => {
      document.activeElement === document.body && t(N)?.focus({ preventScroll: !0 });
    });
  });
  const Ge = 1600;
  let Ze = /* @__PURE__ */ X(!1), We = 0;
  function ct() {
    _(Ze, !1), clearTimeout(We), We = setTimeout(() => _(Ze, !0), Ge);
  }
  const mt = 220;
  let ht = /* @__PURE__ */ X(!1), _t = 0;
  function $e() {
    t(ht) || (W(), _(ve, window.scrollY - ee), _(ht, !0), _t = setTimeout(w(), mt));
  }
  function dt(ne, ze = !1) {
    if (t(ht)) return;
    if (t(te) < 0) {
      x()(ne, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - K < De || (K = qe, Ue(ne));
  }
  function rt(ne) {
    const ze = [...t(N).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), vt = qe >= 0 || document.activeElement === t(N);
    (ne.shiftKey ? qe > 0 : vt && qe < ze.length - 1) || (ne.preventDefault(), ze.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function ft(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        rt(ne);
        return;
      }
      if (ne.key === "Escape") {
        t(te) >= 0 && !t(ht) ? Oe() : $e();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === t(N)) {
        if (ne.preventDefault(), ne.repeat || !t(q)) return;
        t(te) >= 0 ? Oe() : Ee(Math.max(0, t($)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), dt(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function nt(ne) {
    ne.button !== 0 || !t(N).contains(ne.target) || ne.target.closest(".frame, .lane, .actions") || $e();
  }
  En(() => (t(N)?.focus(), ct(), () => {
    he?.cancel(), clearTimeout(We), clearTimeout(_t);
  }));
  var O = Ih();
  yt("keydown", an, ft), yt("pointerdown", an, nt), yt("pointermove", an, ct);
  let B;
  Rt(O, "", {}, { "--leave": "220ms" });
  var fe = f(O);
  let P, re;
  lt(fe, 31, a, (ne) => ne.id, (ne, ze, qe) => {
    var vt = Rh();
    let Bt, on;
    var Mn = f(vt);
    {
      var Cn = (G) => {
        var ue = Sh(), _e = f(ue);
        r(_e, () => t(ze)), j(() => pe(ue, "aria-label", t(qe) === t(te) ? "Back to the whole stack" : `Enlarge photo ${t(qe) + 1} of ${a().length}${t(qe) === t($) ? ", the cover" : ""}`)), J("click", ue, (Ke) => t(qe) === t(te) ? Oe() : Ee(t(qe), Ke.detail === 0)), y(G, ue);
      }, M = (G) => {
        var ue = Eh(), _e = f(ue);
        r(_e, () => t(ze)), y(G, ue);
      };
      V(Mn, (G) => {
        t(q) ? G(Cn) : G(M, -1);
      });
    }
    var F = p(Mn, 2);
    {
      var Y = (G) => {
        var ue = Ah();
        let _e;
        var Ke = f(ue);
        {
          var xt = (Gt) => {
            var un = Mh(), wr = f(un);
            Es(wr), y(Gt, un);
          }, qt = (Gt) => {
            var un = Th(), wr = f(un);
            Es(wr), J("click", un, () => d()("cover", t(ze))), y(Gt, un);
          };
          V(Ke, (Gt) => {
            t(qe) === t($) ? Gt(xt) : Gt(qt, -1);
          });
        }
        var Ht = p(Ke, 2);
        j(() => _e = Fe(ue, 1, "tools svelte-5g1i2z", null, _e, {
          small: t(ye)[t(qe)].w < 264,
          tiny: t(ye)[t(qe)].w < 130
        })), J("click", Ht, () => d()("remove", t(ze))), y(G, ue);
      };
      V(F, (G) => {
        t(q) && u() && G(Y);
      });
    }
    j(
      (G, ue) => {
        Bt = Fe(vt, 1, "frame svelte-5g1i2z", null, Bt, G), on = Rt(vt, "", on, ue);
      },
      [
        () => ({
          cover: t(qe) === t($),
          large: t(qe) === t(te),
          top: t(ze).id === t(le),
          flies: t(qe) === t($) || l().has(t(ze).id) || t(ht) && t(qe) === t(te)
        }),
        () => ({
          left: `${t(ye)[t(qe)].x ?? ""}px`,
          top: `${t(ye)[t(qe)].y ?? ""}px`,
          width: `${t(ye)[t(qe)].w ?? ""}px`,
          height: `${t(ye)[t(qe)].h ?? ""}px`,
          "--flight": me(t(ze), t(ye)[t(qe)], t(qe))
        })
      ]
    ), Yu(vt, () => nh, () => ({ duration: t(te) >= 0 || be() ? 0 : 220 })), y(ne, vt);
  });
  var ke = p(fe, 2);
  let we;
  var Ie = f(ke);
  {
    var Z = (ne) => {
      var ze = Ph(), qe = f(ze);
      j(() => L(qe, t(Ae))), y(ne, ze);
    };
    V(Ie, (ne) => {
      t(q) && ne(Z);
    });
  }
  var Se = p(Ie, 2), Xe = f(Se), Be = p(Se, 2);
  {
    var Le = (ne) => {
      var ze = Ch(), qe = Ve(ze);
      let vt;
      var Bt = f(qe);
      Es(Bt);
      var on = p(Bt, 1, !0), Mn = p(qe, 2), Cn = f(Mn);
      j(() => {
        vt = Fe(qe, 1, "crown svelte-5g1i2z", null, vt, { on: t(te) === t($) }), pe(qe, "aria-disabled", t(te) === t($)), L(on, t(te) === t($) ? "Cover" : "Make cover"), L(Cn, t(C) ? "Take out" : "Take out of stack");
      }), J("click", qe, () => t(te) !== t($) && d()("cover", t(ce))), J("click", Mn, () => d()("remove", t(ce))), y(ne, ze);
    }, je = (ne) => {
      var ze = Lh(), qe = p(f(ze)), vt = f(qe);
      j(
        (Bt) => {
          ze.disabled = !t(se)?.day, L(vt, Bt);
        },
        [() => t(se)?.day ? ot(t(se).count) : ""]
      ), J("click", ze, () => c()(s())), y(ne, ze);
    };
    V(Be, (ne) => {
      t(te) >= 0 && u() ? ne(Le) : c() && ne(je, 1);
    });
  }
  var He = p(Be, 2);
  {
    var Qe = (ne) => {
      var ze = Nh();
      j(() => pe(ze, "title", t(q) && t(te) < 0 ? "Show the cover in its folder" : null)), J("click", ze, () => m()(t(ce))), y(ne, ze);
    };
    V(He, (ne) => {
      t(C) && t(te) >= 0 || ne(Qe);
    });
  }
  var et = p(He, 2);
  {
    var at = (ne) => {
      var ze = Oh(), qe = f(ze);
      j(() => L(qe, t(q) ? "Reset stack" : "Put back in stack")), J("click", ze, () => d()("reset")), y(ne, ze);
    }, Te = /* @__PURE__ */ D(() => t(te) < 0 && u() && (t(q) || ih(u())));
    V(et, (ne) => {
      t(Te) && ne(at);
    });
  }
  Kt(ke, (ne) => Yt?.(ne));
  var Ye = p(ke, 2);
  let tt, wt;
  var bt = f(Ye);
  Kt(bt, (ne) => Yt?.(ne));
  var Ut = p(Ye, 2);
  let Wt, sn;
  var Ct = f(Ut);
  Kt(Ct, (ne) => Yt?.(ne));
  var Ot = p(Ut, 2);
  let Mt;
  var Tt = f(Ot);
  Kt(Tt, (ne) => Yt?.(ne)), gn(O, (ne) => _(N, ne), () => t(N)), j(
    (ne) => {
      B = Fe(O, 1, "glass pane svelte-5g1i2z", null, B, {
        resting: t(Ze),
        leaving: t(ht),
        still: v(),
        fixing: h()
      }), pe(O, "aria-label", t(I)), P = Fe(fe, 1, "frames svelte-5g1i2z", null, P, { one: t(te) >= 0, moving: t(le) !== null }), re = Rt(fe, "", re, { inset: `${t(H) ?? ""}px ${t(z) ?? ""}px 84px` }), we = Fe(ke, 1, "glass actions svelte-5g1i2z", null, we, { narrow: t(C) }), L(Xe, ne), tt = Fe(Ye, 1, "lane svelte-5g1i2z", null, tt, { narrow: t(C) }), wt = Rt(Ye, "", wt, {
        width: "44px",
        left: `${(t(C) ? t(z) : (t(z) - R) / 2) ?? ""}px`
      }), pe(bt, "title", `${t(te) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), pe(bt, "aria-label", t(te) >= 0 ? "Previous in this stack" : "Previous"), bt.disabled = t(te) >= 0 ? t(te) === 0 : !g(), Wt = Fe(Ut, 1, "lane svelte-5g1i2z", null, Wt, { narrow: t(C) }), sn = Rt(Ut, "", sn, {
        width: "44px",
        right: `${(t(C) ? t(z) : (t(z) - R) / 2) ?? ""}px`
      }), pe(Ct, "title", `${t(te) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), pe(Ct, "aria-label", t(te) >= 0 ? "Next in this stack" : "Next"), Ct.disabled = t(te) >= 0 ? t(te) === a().length - 1 : !b(), Mt = Rt(Ot, "", Mt, {
        width: "44px",
        right: `${(t(C) ? t(z) : (t(z) - R) / 2) ?? ""}px`
      }), pe(Tt, "title", t(te) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => t(se)?.day ? Er(t(se).day, t(C) ? "short" : "long") : ""
    ]
  ), J("click", bt, () => dt(-1)), J("click", Ct, () => dt(1)), J("click", Tt, $e), Rr(O, "clientWidth", (ne) => _(k, ne)), Rr(O, "clientHeight", (ne) => _(T, ne)), y(e, O), St();
}
Pt(["click"]);
var jh = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), zh = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Fh = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Bh = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function qh(e, n) {
  kt(n, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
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
      j(() => L(b, t(s))), y(v, g);
    }, h = (v) => {
      var g = Jn(), b = Ve(g);
      {
        var x = (w) => {
          var k = zh(), T = f(k);
          j(
            (E) => L(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${E ?? ""}.`),
            [() => t(r).formats.join(" ")]
          ), y(w, k);
        }, m = (w) => {
          var k = Fh(), T = f(k), E = f(T), R = p(T, 2), C = f(R);
          j(
            (H) => {
              L(E, H), L(C, t(r).command);
            },
            [() => ot(t(r).worklist)]
          ), y(w, k);
        };
        V(b, (w) => {
          t(r).worklist === 0 ? w(x) : w(m, -1);
        });
      }
      y(v, g);
    };
    V(u, (v) => {
      t(s) ? v(d) : t(r) && v(h, 1);
    });
  }
  j(() => {
    i.disabled = t(a), L(c, t(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), y(e, l), St();
}
Pt(["click"]);
var Hh = /* @__PURE__ */ A("<button> </button>"), Kh = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Yh = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), Uh = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Wh = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Gh = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), Xh = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Vh = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Jh = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Zh = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Qh(e, n) {
  kt(n, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ D(() => t(a)?.state === "running"), u = /* @__PURE__ */ D(() => t(a)?.snapshot ? t(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ D(() => t(a)?.steps.find((ee) => ee.state === "failed"));
  Lt(() => {
    t(l) && (t(s) && !t(l).open ? t(l).showModal() : !t(s) && t(l).open && t(l).close());
  });
  async function h() {
    try {
      const ee = await It.rebuildStatus();
      _(a, ee, !0), _(o, null), ee.state === "done" && ee.started_at !== t(i) && (_(i, ee.started_at, !0), n.oncomplete?.());
    } catch (ee) {
      _(o, String(ee), !0);
    }
  }
  En(() => {
    h();
  }), Lt(() => {
    if (!t(c)) return;
    const ee = setInterval(h, 700);
    return () => clearInterval(ee);
  });
  async function v() {
    _(s, !0), _(o, null);
    try {
      _(a, await It.rebuild(), !0);
    } catch (ee) {
      _(o, String(ee), !0);
    }
  }
  var g = Zh(), b = Ve(g), x = f(b), m = f(x), w = p(x, 2);
  {
    var k = (ee) => {
      var ve = Hh();
      let se;
      var Me = f(ve);
      j(() => {
        se = Fe(ve, 1, "link svelte-1xjbga", null, se, { bad: t(a).state === "failed" }), L(Me, t(c) ? "Show progress" : t(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", ve, () => _(s, !0)), y(ee, ve);
    };
    V(w, (ee) => {
      t(a) && t(a).state !== "idle" && ee(k);
    });
  }
  var T = p(b, 2), E = f(T), R = f(E), C = f(R), H = p(R, 2);
  {
    var z = (ee) => {
      var ve = Kh(), se = f(ve);
      j(() => L(se, t(o))), y(ee, ve);
    };
    V(H, (ee) => {
      t(o) && ee(z);
    });
  }
  var q = p(H, 2), I = f(q);
  {
    var $ = (ee) => {
      var ve = $t();
      j(() => L(ve, `${t(d) ? `Stopped at “${r[t(d).name] ?? t(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(ee, ve);
    }, N = (ee) => {
      var ve = $t("The grid now matches your rules.");
      y(ee, ve);
    }, U = (ee) => {
      var ve = $t("This can take a few minutes. You can close this and it carries on.");
      y(ee, ve);
    };
    V(I, (ee) => {
      t(a)?.state === "failed" ? ee($) : t(a)?.state === "done" ? ee(N, 1) : t(c) && ee(U, 2);
    });
  }
  var ie = p(q, 2);
  {
    var de = (ee) => {
      var ve = Yh(), se = f(ve);
      j(() => L(se, t(a).error)), y(ee, ve);
    };
    V(ie, (ee) => {
      t(a)?.state === "failed" && ee(de);
    });
  }
  var ge = p(ie, 2);
  lt(ge, 21, () => t(a)?.steps ?? [], Wn, (ee, ve) => {
    var se = Vh(), Me = f(se), Ne = f(Me), De = f(Ne);
    {
      var be = (Ge) => {
        var Ze = Uh();
        y(Ge, Ze);
      }, le = (Ge) => {
        var Ze = Wh();
        y(Ge, Ze);
      }, he = (Ge) => {
        var Ze = Gh();
        j(() => pe(Ze, "r", t(ve).state === "running" ? 4 : 2)), y(Ge, Ze);
      };
      V(De, (Ge) => {
        t(ve).state === "done" ? Ge(be) : t(ve).state === "failed" ? Ge(le, 1) : Ge(he, -1);
      });
    }
    var K = p(Me, 2), xe = f(K), W = p(xe), Pe = f(W), Ce = p(K, 2), Ee = f(Ce), Oe = p(Ce, 2);
    {
      var Ue = (Ge) => {
        var Ze = Xh(), We = p(f(Ze), 2), ct = f(We);
        j(
          (mt) => {
            Ze.open = t(ve).state === "failed", L(ct, mt);
          },
          [() => t(ve).log.join(`
`)]
        ), y(Ge, Ze);
      };
      V(Oe, (Ge) => {
        t(ve).log.length && Ge(Ue);
      });
    }
    j(() => {
      Fe(se, 1, uo(t(ve).state), "svelte-1xjbga"), L(xe, r[t(ve).name] ?? t(ve).name), L(Pe, `, ${t(ve).state ?? ""}`), L(Ee, t(ve).seconds === null ? "" : t(ve).seconds + " s");
    }), y(ee, se);
  });
  var ae = p(ge, 2);
  {
    var te = (ee) => {
      var ve = Jh(), se = p(f(ve), 6), Me = f(se);
      j(() => L(Me, `python -m photolib.restore_state ${t(u) ?? ""}`)), y(ee, ve);
    };
    V(ae, (ee) => {
      t(u) && ee(te);
    });
  }
  var ye = p(ae, 2), Ae = f(ye), ce = f(Ae), me = p(Ae, 2);
  Hl(me), gn(T, (ee) => _(l, ee), () => t(l)), j(() => {
    x.disabled = t(c), L(m, t(c) ? "Applying…" : "Apply to grid"), L(C, t(a)?.state === "done" ? "Applied" : t(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(ce, `${t(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", x, v), yt("close", T, () => _(s, !1)), J("click", T, (ee) => ee.target === t(l) && _(s, !1)), J("click", me, () => _(s, !1)), y(e, g), St();
}
Pt(["click"]);
var $h = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), pl = /* @__PURE__ */ A("<option> </option>"), ep = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), tp = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function np(e, n) {
  kt(n, !0);
  let r = oe(n, "candidate", 3, null), a = oe(n, "saving", 3, !1), s = oe(n, "counts", 3, null), o = oe(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ D(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ D(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ D(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ D(() => {
    if (!s())
      return o() ? "Counting…" : t(g) ? "Excludes these files." : "Keeps these files.";
    const E = s().candidate_excluded_paths - s().excluded_paths, R = Rn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!E) return "Changes nothing with your current rules.";
    const C = `${ot(Math.abs(E))} ${Math.abs(E) === 1 ? "file" : "files"} (${R})`;
    return E > 0 ? `Excludes ${C} more.` : `Brings back ${C}.`;
  });
  function x(E, R) {
    const C = { ...r(), [E]: R };
    if (E === "column") {
      const H = i[R] ?? ["="];
      H.includes(C.op) || (C.op = H[0]), C.value = d.has(R) ? 0 : "";
    }
    E === "op" && R === "is null" && (C.value = null), E === "value" && d.has(C.column) && (C.value = Number(R) || 0), n.onedit(C);
  }
  var m = Jn(), w = Ve(m);
  {
    var k = (E) => {
      var R = $h(), C = f(R), H = f(C), z = p(C, 2);
      j((q) => L(H, `Showing ${q ?? ""}.`), [() => es(r()).toLowerCase()]), J("click", z, function(...q) {
        n.onclear?.apply(this, q);
      }), y(E, R);
    }, T = (E) => {
      var R = tp(), C = f(R), H = f(C), z = f(H);
      z.value = z.__value = "exclude";
      var q = p(z);
      q.value = q.__value = "include";
      var I;
      ja(H);
      var $ = p(H, 2);
      lt($, 21, () => l, Wn, (le, he) => {
        var K = pl(), xe = f(K), W = {};
        j(() => {
          L(xe, c[t(he)]), W !== (W = t(he)) && (K.value = (K.__value = t(he)) ?? "");
        }), y(le, K);
      });
      var N;
      ja($);
      var U = p($, 2);
      lt(U, 21, () => t(h), Wn, (le, he) => {
        var K = pl(), xe = f(K), W = {};
        j(() => {
          L(xe, u[t(he)]), W !== (W = t(he)) && (K.value = (K.__value = t(he)) ?? "");
        }), y(le, K);
      });
      var ie;
      ja(U);
      var de = p(U, 2);
      {
        var ge = (le) => {
          var he = ep();
          j(() => Xr(he, r().value ?? "")), J("input", he, (K) => x("value", K.currentTarget.value)), y(le, he);
        };
        V(de, (le) => {
          t(v) && le(ge);
        });
      }
      var ae = p(de, 2), te = f(ae);
      te.value = te.__value = "end";
      var ye = p(te);
      ye.value = ye.__value = "0";
      var Ae;
      ja(ae);
      var ce = p(C, 2), me = f(ce), ee = f(me), ve = f(ee), se = p(ee, 2), Me = f(se), Ne = p(me, 2), De = f(Ne), be = p(Ne, 2);
      j(
        (le, he, K) => {
          I !== (I = r().decision ?? "exclude") && (H.value = (H.__value = r().decision ?? "exclude") ?? "", ya(H, r().decision ?? "exclude")), N !== (N = r().column) && ($.value = ($.__value = r().column) ?? "", ya($, r().column)), ie !== (ie = r().op) && (U.value = (U.__value = r().op) ?? "", ya(U, r().op)), Ae !== (Ae = le) && (ae.value = (ae.__value = le) ?? "", ya(ae, le)), L(ve, t(b)), pe(se, "title", he), L(Me, K), Ne.disabled = a(), L(De, a() ? "Saving…" : t(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => av(r()),
          () => es(r())
        ]
      ), J("change", H, (le) => x("decision", le.currentTarget.value)), J("change", $, (le) => x("column", le.currentTarget.value)), J("change", U, (le) => x("op", le.currentTarget.value)), J("change", ae, (le) => x("at", le.currentTarget.value)), J("click", Ne, function(...le) {
        n.onconfirm?.apply(this, le);
      }), J("click", be, function(...le) {
        n.onclear?.apply(this, le);
      }), y(E, R);
    };
    V(w, (E) => {
      r() && n.screen.rule === !1 ? E(k) : r() && E(T, 1);
    });
  }
  y(e, m), St();
}
Pt(["click", "change", "input"]);
var rp = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), ap = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), sp = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), op = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function lp(e, n) {
  kt(n, !0);
  let r = oe(n, "rules", 19, () => []), a = oe(n, "unmatched", 3, null), s = oe(n, "busy", 3, !1);
  var o = op(), l = f(o), i = p(f(l));
  {
    var c = (x) => {
      var m = rp(), w = f(m);
      j(() => L(w, r().length)), y(x, m);
    };
    V(i, (x) => {
      r().length && x(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  lt(v, 19, r, (x) => x.id, (x, m, w) => {
    var k = ap(), T = f(k), E = f(T), R = p(T, 2), C = f(R), H = p(R, 2);
    let z;
    var q = f(H), I = p(H, 2), $ = f(I), N = p(I, 2), U = f(N), ie = p(U, 2), de = p(ie, 2);
    j(
      (ge, ae, te) => {
        L(E, t(w) + 1), pe(R, "title", t(m).predicate), L(C, ge), z = Fe(H, 1, "dec svelte-aof9c2", null, z, { exclude: t(m).decision === "exclude" }), L(q, t(m).decision === "exclude" ? "Exclude" : "Keep"), L($, `${ae ?? ""} files · ${te ?? ""}`), U.disabled = s() || t(w) === 0, pe(U, "aria-label", `Move rule ${t(w) + 1} up`), ie.disabled = s() || t(w) === r().length - 1, pe(ie, "aria-label", `Move rule ${t(w) + 1} down`), de.disabled = s(), pe(de, "aria-label", `Delete rule ${t(w) + 1}`);
      },
      [
        () => es(t(m).term),
        () => ot(t(m).paths),
        () => Rn(t(m).bytes)
      ]
    ), J("click", U, () => n.onmove(t(m), t(w) - 1)), J("click", ie, () => n.onmove(t(m), t(w) + 1)), J("click", de, () => n.ondelete(t(m))), y(x, k);
  });
  var g = p(v, 2);
  {
    var b = (x) => {
      var m = sp(), w = p(f(m), 6), k = f(w);
      j((T, E) => L(k, `${T ?? ""} files · ${E ?? ""}`), [
        () => ot(a().paths),
        () => Rn(a().bytes)
      ]), y(x, m);
    };
    V(g, (x) => {
      a() && x(b);
    });
  }
  j(() => L(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), St();
}
Pt(["click"]);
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
function gl(e, n) {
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
      return c ? xn(e, n[c[0]].from, o) : void 0;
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
  const v = ia(e[d], n, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= e.length) return { at: s, goal: g };
  const b = (w) => Math.max(w.x - g, g - w.x - w.w, 0);
  return { at: ia(e[h], n, r, a).reduce(
    (w, k) => b(k) < b(w) ? k : w
  ).index, goal: g };
  function m(w) {
    return Yn(e, w, w)[0];
  }
}
function pp(e, n) {
  const r = e.map(({ day: i, top: c }, u) => ({ day: i, top: c, tall: Math.max(1, (e[u + 1]?.top ?? n) - c) })).filter((i) => i.day), a = r.map((i) => Math.log(i.tall)), s = Math.min(...a), o = Math.max(...a) - s || 1, l = [];
  return r.forEach(({ day: i, top: c }, u) => {
    const d = i.slice(0, 4);
    l.at(-1)?.year !== d && l.push({ year: d, months: Array(12).fill(null) }), l.at(-1).months[Number(i.slice(5, 7)) - 1] = { day: i, top: c, much: (a[u] - s) / o };
  }), l;
}
function gp(e, n) {
  const r = e.months.map((s, o) => ({ one: s, at: o })).filter(({ one: s }) => s), a = n < 0 ? ({ one: s }) => s.top : ({ at: s }) => Math.abs(s - n);
  return r.reduce((s, o) => a(o) < a(s) ? o : s).one;
}
const mp = 20;
function _p(e, n, r) {
  const a = [];
  for (const { day: l, top: i } of e) {
    const c = l?.slice(0, 4);
    !c || a.at(-1)?.year === c || a.push({ year: c, top: i, y: Math.min(1, i / n) * r });
  }
  const s = Math.min(mp, r / Math.max(1, a.length - 1));
  for (let l = 1; l < a.length; l++) a[l].y = Math.max(a[l].y, a[l - 1].y + s);
  let o = r;
  for (let l = a.length - 1; l >= 0; l--, o -= s) a[l].y = Math.min(a[l].y, o);
  return a;
}
function ml(e, n, r, a) {
  const s = e.findIndex((i) => i.y > a), o = s < 0 ? e.at(-1) : e[s - 1] ?? { top: 0, y: 0 }, l = s < 0 ? { top: n, y: r } : e[s];
  return l.y <= o.y ? o.top : o.top + (l.top - o.top) * (a - o.y) / (l.y - o.y);
}
var bp = /* @__PURE__ */ A("<span> </span>"), wp = /* @__PURE__ */ A("<i></i>"), yp = /* @__PURE__ */ A('<div><span class="year svelte-13u5rpl"> </span> <!></div>'), xp = /* @__PURE__ */ A('<div class="glass popover menu svelte-13u5rpl" role="presentation"><div class="grid svelte-13u5rpl" role="presentation"></div></div>'), kp = /* @__PURE__ */ A('<div class="dates svelte-13u5rpl" aria-hidden="true"><div role="presentation"></div> <div role="presentation"><strong class="svelte-13u5rpl"> </strong> <span class="muted svelte-13u5rpl"> </span></div> <!></div>');
function Sp(e, n) {
  kt(n, !0);
  let r = oe(n, "months", 19, () => []), a = oe(n, "hidden", 3, !1);
  const s = 700, o = 260, l = 24, i = 58, c = 12, u = 16;
  let d = /* @__PURE__ */ X(
    null
    // the day it was when the month last changed; null is undated
  ), h = /* @__PURE__ */ X(!1), v = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X(null), b = /* @__PURE__ */ X(null), x = /* @__PURE__ */ X(
    0
    // the edge, in px
  ), m = /* @__PURE__ */ X(
    null
    // the pointer, down the edge
  ), w = !1;
  const k = /* @__PURE__ */ D(() => t(v) ? pp(r(), document.documentElement.scrollHeight) : []), T = /* @__PURE__ */ D(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), E = /* @__PURE__ */ D(() => t(x) > 0 ? _p(r(), t(T), t(x)) : []), R = /* @__PURE__ */ D(() => t(m) === null ? null : r().filter((W) => W.top <= U(t(m)) + 1).at(-1)), C = /* @__PURE__ */ D(() => t(g)?.day ?? t(R)?.day ?? t(d)), H = /* @__PURE__ */ D(() => ld(t(C))), z = /* @__PURE__ */ D(() => t(C)?.slice(0, 7) ?? "none");
  function q() {
    const W = n.dayAt(window.scrollY);
    return W !== void 0 && W?.slice(0, 7) !== t(d)?.slice(0, 7) && _(d, W, !0), W !== void 0;
  }
  En(() => {
    let W = 0;
    const Pe = () => {
      clearTimeout(W), window.scrollY > 0 && q() && _(h, !0);
    }, Ce = () => {
      clearTimeout(W), W = setTimeout(() => _(h, !1), s);
    };
    return window.addEventListener("scroll", Pe, { passive: !0 }), window.addEventListener("scrollend", Ce), () => {
      clearTimeout(W), clearTimeout(I), window.removeEventListener("scroll", Pe), window.removeEventListener("scrollend", Ce);
    };
  });
  let I = 0;
  function $() {
    clearTimeout(I), !(t(v) || r().length < 2) && (q(), _(v, !0));
  }
  function N() {
    w || (clearTimeout(I), _(g, null), I = setTimeout(() => _(v, !1), o));
  }
  function U(W) {
    const Pe = t(E).find((Ce) => Math.abs(Ce.y - W) <= u / 2);
    return Pe ? Pe.top : ml(t(E), t(T), t(x), W);
  }
  const ie = (W) => Math.max(0, Math.min(t(x), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function de(W) {
    W.button !== 0 || !t(E).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), w = !0, _(m, ie(W), !0), window.scrollTo(0, U(t(m))));
  }
  function ge(W) {
    const Pe = t(m);
    _(m, ie(W), !0), w && t(m) !== Pe && window.scrollTo(0, ml(t(E), t(T), t(x), t(m)));
  }
  function ae(W) {
    w = !1, W.pointerType !== "mouse" && _(m, null);
  }
  function te() {
    w || _(m, null);
  }
  function ye(W) {
    if (!t(
      v
      // on its way out
    )) return;
    const Pe = t(b).getBoundingClientRect(), Ce = Math.max(0, Math.min(t(k).length - 1, Math.floor((W.clientY - Pe.top) / l))), Ee = Math.floor((W.clientX - Pe.left - i) / c);
    _(g, gp(t(k)[Ce], Ee), !0);
  }
  function Ae(W) {
    W.button === 0 && (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), w = !0, ye(W), t(g) && window.scrollTo(0, t(g).top));
  }
  function ce(W) {
    const Pe = t(g);
    ye(W), w && t(g) && t(g) !== Pe && window.scrollTo(0, t(g).top);
  }
  function me(W) {
    w = !1, W.pointerType !== "mouse" && N();
  }
  var ee = kp(), ve = f(ee);
  let se;
  lt(ve, 21, () => t(E), (W) => W.year, (W, Pe) => {
    var Ce = bp();
    let Ee, Oe;
    var Ue = f(Ce);
    j(
      (Ge, Ze) => {
        Ee = Fe(Ce, 1, "svelte-13u5rpl", null, Ee, Ge), Oe = Rt(Ce, "", Oe, { top: `${t(Pe).y ?? ""}px` }), L(Ue, Ze);
      },
      [
        () => ({ here: t(z).startsWith(t(Pe).year) }),
        () => t(Pe).year.slice(2)
      ]
    ), y(W, Ce);
  });
  var Me = p(ve, 2);
  let Ne;
  var De = f(Me), be = f(De), le = p(De, 2), he = f(le);
  Kt(Me, (W) => Yt?.(W));
  var K = p(Me, 2);
  {
    var xe = (W) => {
      var Pe = xp(), Ce = f(Pe);
      lt(Ce, 21, () => t(k), (Ee) => Ee.year, (Ee, Oe) => {
        var Ue = yp();
        let Ge;
        var Ze = f(Ue), We = f(Ze), ct = p(Ze, 2);
        lt(ct, 17, () => t(Oe).months, Wn, (mt, ht) => {
          var _t = wp();
          let $e, dt;
          j(
            (rt) => {
              $e = Fe(_t, 1, "svelte-13u5rpl", null, $e, rt), dt = Rt(_t, "", dt, { "--much": t(ht)?.much ?? 0 });
            },
            [
              () => ({
                none: !t(ht),
                here: t(ht)?.day.startsWith(t(z))
              })
            ]
          ), y(mt, _t);
        }), j(
          (mt) => {
            Ge = Fe(Ue, 1, "row svelte-13u5rpl", null, Ge, mt), L(We, t(Oe).year);
          },
          [() => ({ here: t(z).startsWith(t(Oe).year) })]
        ), y(Ee, Ue);
      }), gn(Ce, (Ee) => _(b, Ee), () => t(b)), Kt(Pe, (Ee) => Yt?.(Ee)), yt("pointerenter", Pe, $), yt("pointerleave", Pe, N), J("pointerdown", Ce, Ae), J("pointermove", Ce, ce), J("pointerup", Ce, me), yt("pointercancel", Ce, me), lr(1, Pe, () => oa, () => ({ duration: 180 })), lr(2, Pe, () => oa, () => ({ duration: 110 })), y(W, Pe);
    };
    V(K, (W) => {
      t(v) && W(xe);
    });
  }
  j(() => {
    pe(ee, "hidden", a()), se = Fe(ve, 1, "edge svelte-13u5rpl", null, se, {
      shown: (t(h) || t(m) !== null) && !t(v) && t(E).length > 1,
      using: t(m) !== null
    }), Ne = Fe(Me, 1, "glass month svelte-13u5rpl", null, Ne, { shown: t(h) || t(v) || t(m) !== null }), L(be, t(H).name), L(he, t(H).year);
  }), J("pointerdown", ve, de), J("pointermove", ve, ge), J("pointerup", ve, ae), yt("pointercancel", ve, ae), yt("pointerleave", ve, te), Rr(ve, "clientHeight", (W) => _(x, W)), yt("pointerenter", Me, $), yt("pointerleave", Me, N), y(e, ee), St();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const Zr = 256, _l = Zr * Zr / 2, Gr = 256, Ep = 128, Mp = 64, bl = 2, Tp = 2, Ap = 5e3, Rp = 8, Pp = 16, Cp = 4, Lp = 5, wl = 1, Ts = 13, Np = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Op = 3, Ip = 12, Dp = `#version 300 es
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
}`, jp = `#version 300 es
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
function zp(e, n, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = n / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Fp(e, n, r, a, s) {
  const o = s ? r - n * (1 + wl) : n * wl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Bp(e) {
  const n = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Dp], [e.FRAGMENT_SHADER, jp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(n, s);
  }
  return e.linkProgram(n), e.getProgramParameter(n, e.LINK_STATUS) ? n : null;
}
function qp(e, n) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Bp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, b = !1, x = !1;
  a.useProgram(o);
  const m = (be) => a.getUniformLocation(o, be), w = m("size"), k = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const be of [0, 1, 2, 3])
    a.enableVertexAttribArray(be), a.vertexAttribDivisor(be, 1);
  a.enable(a.BLEND);
  const T = [];
  let E = 0, R = !1, C = 0, H = 0;
  function z() {
    for (; !x && !b && !R && E < bl && E + T.length < bl + Tp; ) {
      const be = n.next(Mp);
      if (!be.length) break;
      for (const le of be) d.add(le);
      I(be);
    }
    x || E || T.length || (h.size && !b && !H && C < Rp && (H = setTimeout(q, Ap * 2 ** Math.min(C++, 4))), n.idle());
  }
  function q() {
    clearTimeout(H), H = 0, R = !1;
    for (const be of h) d.delete(be);
    h.clear(), z();
  }
  async function I(be) {
    E++;
    try {
      const le = await fetch("/g?s=" + be.join("."));
      if (!le.ok) throw new Error(String(le.status));
      const he = new Uint8Array(await le.arrayBuffer()), K = be.filter((xe, W) => he[W] === 1);
      K.length && (T.push({ hashes: K, data: he.subarray(be.length) }), C = 0), be.forEach((xe, W) => he[W] === 1 || h.add(xe));
    } catch {
      for (const le of be) h.add(le);
      R = !0;
    }
    E--, !x && (T.length && U(), z());
  }
  const $ = [];
  let N = 0;
  function U() {
    !N && !x && (N = requestAnimationFrame(ie));
  }
  function ie() {
    if (N = 0, x) return;
    for (; $.length && a.getSyncParameter($[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync($.shift());
    const be = performance.now() + 2;
    let le = !1;
    for (; T.length && !b && $.length < Cp && performance.now() < be; ) {
      const he = T[0], K = g % Gr;
      if (K === 0 && !de()) break;
      const xe = Math.min(Pp, he.hashes.length, Gr - K);
      a.bindTexture(i, v[Math.floor(g / Gr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        K,
        Zr,
        Zr,
        xe,
        l,
        he.data.subarray(0, xe * _l)
      );
      for (const W of he.hashes.splice(0, xe))
        u.set(W, g++), ce.has(W) && (me = !0);
      he.data = he.data.subarray(xe * _l), he.hashes.length || T.shift(), $.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), le = !0;
    }
    b && (T.length = 0), le && n.arrived(), T.length && U(), z();
  }
  function de() {
    if (v.length >= Ep)
      return b = !0, !1;
    const be = a.createTexture();
    return a.bindTexture(i, be), a.texStorage3D(i, 1, l, Zr, Zr, Gr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(be), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(be), !0);
  }
  let ge = 0, ae = 0, te = 0, ye = 0, Ae = !0;
  const ce = /* @__PURE__ */ new Set();
  let me = !1, ee = "", ve = null;
  function se(be) {
    const le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (le === ee && ve === (be === "framed") && !Ae) return !1;
    ee = le, ve = be === "framed";
    const { rim: he, ink: K, drops: xe, shine: W, dim: Pe } = Np[ee];
    return a.uniform1f(m("px"), ye), a.uniform4fv(m("rim"), he), a.uniform3fv(m("shadow"), K), a.uniform3fv(m("drops"), xe), a.uniform1f(m("shine"), W), a.uniform1f(m("dim"), Pe), a.uniform1f(m("frame"), ve ? Op * ye : 0), !0;
  }
  function Me({ rows: be, items: le, width: he, look: K, top: xe, upward: W, vh: Pe, whole: Ce, between: Ee }) {
    if (x || he <= 0) return;
    const Oe = window.devicePixelRatio || 1, Ue = Math.min(Pe * Lp, Math.ceil(Ce), Math.floor(c / Oe));
    if (r.hidden = Ue <= 0, r.hidden) return;
    (Ue !== ae || he !== te || Oe !== ye) && (ae = Ue, te = he, ye = Oe, r.width = Math.round(he * Oe), r.height = Math.round(Ue * Oe), r.style.width = he + "px", r.style.height = Ue + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(w, r.width, r.height), Ae = !0), se(K) && (Ae = !0);
    const Ge = Fp(xe, Pe, ae, Ce, W), Ze = xe - ge < Pe * (W ? 2 : 0.25) && ge > 0 || ge + ae - xe - Pe < Pe * (W ? 0.25 : 2) && ge + ae < Ce;
    if (!Ae && (!Ze || Ge === ge)) return;
    Ae = !1, ge = Ge, r.style.transform = "translateY(" + ge + "px)";
    const We = [];
    let ct = 0;
    ce.clear(), me = !1;
    const mt = (rt, ft, nt, O, B, fe, P, re, ke) => {
      let we = u.get(rt.s);
      we === void 0 && (ce.add(rt.s), we = u.get(ft.s), rt = ft);
      const Ie = we === void 0 ? 0 : Math.floor(we / Gr), [Z, Se] = zp(rt, fe, P), Xe = We[Math.max(0, ke)] ??= /* @__PURE__ */ new Map();
      let Be = Xe.get(Ie);
      Be || Xe.set(Ie, Be = []), Be.push(
        O * Oe,
        (B - ge) * Oe,
        fe * Oe,
        P * Oe,
        Z,
        Se,
        we === void 0 ? -1 : we % Gr,
        (ke < 0 ? 3 : 5) * Oe,
        nt[0],
        nt[1],
        nt[2],
        ke,
        Math.min(re, P) * Oe
      ), ct++;
    }, ht = Ee(ge, ge + ae);
    for (let rt = ht ? ht[0] : 0; ht && rt <= ht[1]; rt++) {
      const ft = be[rt];
      for (const nt of ia(ft, le, he, K)) {
        const O = le[nt.index], B = ft.height - nt.dy, fe = ft.top + nt.dy, P = u.has(O.s) ? [0, 0, 0] : n.colour(O);
        if (!P) {
          ce.add(O.s);
          continue;
        }
        const re = $s(K, O);
        mt(O, O, P, nt.x, fe, nt.w, B, B, re.length ? 0 : -1), re.length && qi(K, re.length, nt.w, B).forEach(({ rest: ke }, we) => {
          const Ie = nt.w * (1 - ke.s) / 2, Z = -ke.y - B * (1 - ke.s) / 2;
          mt(re[we], O, P, nt.x + Ie, fe - Z, nt.w * ke.s, B * ke.s, Z + 6, we + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !ct) return;
    const _t = new Float32Array(ct * Ts);
    let $e = 0;
    We.reverse();
    for (const rt of We)
      for (const ft of rt?.values() ?? [])
        _t.set(ft, $e), $e += ft.length;
    a.bufferData(a.ARRAY_BUFFER, _t, a.STREAM_DRAW);
    let dt = 0;
    for (const rt of We)
      if (rt) {
        if (We.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, Ip * Oe);
          let ft = 0;
          for (const nt of rt.values()) ft += nt.length;
          Ne(dt, ft);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, 0);
        for (const [ft, nt] of rt)
          a.bindTexture(i, v[ft] ?? null), Ne(dt, nt.length), dt += nt.length;
      }
  }
  function Ne(be, le) {
    let he = be * 4;
    [4, 4, 3, 2].forEach((K, xe) => {
      a.vertexAttribPointer(xe, K, a.FLOAT, !1, Ts * 4, he), he += K * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, le / Ts);
  }
  function De() {
    x = !0, clearTimeout(H), cancelAnimationFrame(N), T.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    x || (De(), n.lost());
  }), e.prepend(r), {
    paint: Me,
    /** Whether a photograph's picture is here to draw. */
    has: (be) => u.has(be),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (be) => d.has(be),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, R ? q() : z();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Ae = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return me && (Ae = !0), me;
    },
    destroy() {
      De(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const yl = 2500, Hp = 6e4, xl = 2, Kp = 200, kl = 0.5, Yp = 2, Up = 2, Wp = 3e3, Gp = 4, Sl = 1, As = 2, El = 4, Xp = 3e7, Ml = 1.2, Rs = 110, Vp = 40, Jp = 2200, Kn = /* @__PURE__ */ new WeakMap();
function Zp(e) {
  return Kn.get(e).photo.getBoundingClientRect();
}
function Qp(e) {
  const { cards: n } = Kn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of n)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function $p(e, n, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, h = 0, v = r.look ?? "plain", g = r.order ?? null, b = r.beside ?? !1, x = 0, m = null, w = null, k = null, T = null, E = !1, R = !1, C = 0, H = 0, z = 0, q = r.onState || (() => {
  }), I = !0, $ = 0, N = !1, U = !1;
  function ie(M) {
    if (C <= 0) return;
    const F = s.length;
    if (h = Bi(s, a, h, C, M, v, g, b), s.length > F) {
      const Y = s[s.length - 1];
      x = Y.top + Y.height + Ft;
      for (const G of s.slice(F)) o.push(..._h(G, a, C, v));
    }
    ge();
  }
  function de() {
    if (w === null || E || C <= 0 || h >= w) return 0;
    const M = s.length ? h / s.length : Math.max(1, C / kn), F = s.length ? x / s.length : kn + Ft, Y = Math.round((w - h) / M * F);
    return Math.max(0, Math.min(Y, Xp - x));
  }
  function ge() {
    e.style.height = x + de() + "px", n.style.top = Math.max(0, x - 1) + "px";
  }
  function ae() {
    return window.scrollY - e.offsetTop;
  }
  function te(M) {
    for (const ue of [c, i])
      for (let _e = ue.length - 1; _e >= 0; _e--)
        if (ue[_e].classList.contains("stacked") === M) return ue.splice(_e, 1)[0];
    const F = document.createElement("div");
    F.className = M ? "tile stacked" : "tile", F.tabIndex = -1;
    const Y = document.createElement("div");
    Y.className = "tile-photo";
    const G = document.createElement("img");
    return G.decoding = "async", G.draggable = !1, G.addEventListener("load", () => F.classList.add("loaded")), G.addEventListener("error", () => F.classList.add("missing")), Y.appendChild(G), F.appendChild(Y), Kn.set(F, { img: G, photo: Y, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(F), F;
  }
  function ye(M, F, Y = !1) {
    const G = Kn.get(F);
    for (const ue of [G.img, ...G.cards.map((_e) => _e.firstChild)])
      ue.complete || ue.removeAttribute("src");
    if (G.asked = !1, F.classList.remove("loaded", "missing", "error", "found"), G.photo.style.backgroundImage = "", l.delete(M), G.kept = Y && !F.contains(document.activeElement), G.kept) {
      c.push(F);
      return;
    }
    F.remove(), i.push(F);
  }
  function Ae(M) {
    const F = Kn.get(M);
    if (!F.asked) return;
    F.cards.slice(0, F.frames.length).every((G) => G.firstChild.complete) && M.classList.add("dealt");
  }
  function ce(M, F) {
    const Y = Kn.get(M);
    for (; Y.cards.length < F; ) {
      const G = document.createElement("div");
      G.className = "print", G.hidden = !0;
      const ue = document.createElement("img");
      ue.decoding = "async", ue.draggable = !1, ue.fetchPriority = "low", ue.addEventListener("load", () => {
        G.classList.add("in"), Ae(M);
      }), ue.addEventListener("error", () => Ae(M)), G.appendChild(ue), M.insertBefore(G, M.firstChild), G.style.setProperty("--deep", String(Y.cards.length + 1)), Y.cards.push(G);
    }
    Y.tally || (Y.tally = document.createElement("span"), Y.tally.className = "tally-chip", Y.tally.textContent = "0", Y.photo.appendChild(Y.tally));
  }
  function me(M, F, Y, G, ue) {
    const _e = Kn.get(M);
    Y.length && ce(M, Y.length), M.classList.remove("dealt"), _e.frames = Y, _e.w = G, _e.h = ue;
    for (const Ke of _e.cards)
      Ke.hidden || (Ke.hidden = !0, Ke.className = "print");
    _e.tally && (_e.tally.firstChild.data = String(F.n));
  }
  function ee(M, F) {
    const Y = qi(v, M.frames.length, M.w, M.h);
    M.frames.forEach((G, ue) => {
      const _e = M.cards[ue];
      _e.dataset.id = String(G.id), _e.className = F ? "print" : "print prompt", _e.style.setProperty("--rest", ve(Y[ue].rest)), _e.style.setProperty("--open", ve(Y[ue].open)), _e.hidden = !1, _e.firstChild.src = "/t/" + G.s + ".webp";
    });
  }
  const ve = ({ y: M, s: F }) => `translateY(${M.toFixed(2)}px) scale(${F.toFixed(4)})`;
  let se = 0;
  function Me(M = ae()) {
    if (clearTimeout(se), se = 0, v === "plain" || !I) return;
    const F = window.innerHeight, Y = M - F / 2, G = Yn(s, Y, Y + F * 2);
    if (G)
      for (let ue = s[G[0]].from; ue < s[G[1]].to; ue++) {
        const _e = Kn.get(l.get(ue));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Ke = l.get(ue).classList.contains("backed");
        ee(_e, be === 0 && !_e.kept && !Ke && We.has(ue));
      }
  }
  let Ne = 0, De = 0, be = 0;
  function le(M) {
    be < Ml ? Me(M) : (clearTimeout(se), se = setTimeout(() => {
      be = 0, Me();
    }, Rs));
  }
  function he(M, F, Y, G, ue, _e) {
    let Ke = l.get(M);
    const xt = a[M];
    if (!Ke) {
      const qt = $s(v, xt);
      Ke = te(qt.length > 0), Ke.dataset.index = String(M);
      const Ht = Kn.get(Ke).img;
      me(Ke, xt, qt, G, ue), Ht.fetchPriority = _e ? "high" : "low", Ke.classList.remove("loaded", "missing"), Ht.src = "/t/" + xt.s + ".webp";
      const Gt = d?.has(xt.s) ?? !1;
      Ke.classList.toggle("backed", Gt), Gt || u.push(M), r.fill && r.fill(Ke, xt), Ke.isConnected || e.appendChild(Ke), l.set(M, Ke);
    }
    Ke.style.width = G + "px", Ke.style.height = ue + "px", Ke.style.transform = "translate(" + F + "px," + Y + "px)";
  }
  function K(M) {
    return M.tint === void 0 && (M.tint = M.th ? r.average(M.th) : null), M.tint;
  }
  function xe(M, F) {
    F.th && (F.url === void 0 && (F.url = r.thumbHash(F.th)), F.url && (Kn.get(M).photo.style.backgroundImage = "url(" + F.url + ")"));
  }
  function W() {
    z = 0;
    const M = performance.now() + Gp, F = [];
    for (const G of u) {
      const ue = l.get(G);
      ue && !ue.classList.contains("loaded") && F.push(G);
    }
    F.sort((G, ue) => Number(We.has(ue)) - Number(We.has(G)));
    let Y = 0;
    for (; Y < F.length && performance.now() < M; ) {
      const G = F[Y++];
      xe(l.get(G), a[G]);
    }
    u.length = 0;
    for (const G of F.slice(Y)) u.push(G);
    u.length && (z = requestAnimationFrame(W));
  }
  const Pe = /* @__PURE__ */ new Map(), Ce = [];
  let Ee = "";
  function Oe(M, F) {
    const Y = o.length ? Yn(o, M - F, M + F * 2) : null, G = Y ? Y.join() : "";
    if (G !== Ee) {
      Ee = G;
      for (const [ue, _e] of Pe)
        Y && ue >= Y[0] && ue <= Y[1] || (Pe.delete(ue), _e.remove(), Ce.push(_e));
      for (let ue = Y?.[0] ?? 0; Y && ue <= Y[1]; ue++) {
        if (Pe.has(ue)) continue;
        const _e = o[ue], Ke = Ce.pop() ?? r.makeHead();
        Ke.dataset.head = String(ue), Ke.style.width = _e.w + "px", Ke.style.height = _e.height + "px", Ke.style.transform = "translate(" + _e.x + "px," + _e.top + "px)", r.fillHead(Ke, _e, Ge(_e.at)), e.appendChild(Ke), Pe.set(ue, Ke);
      }
    }
  }
  function Ue() {
    for (const M of Pe.values())
      M.remove(), Ce.push(M);
    Pe.clear(), o.length = 0, Ee = "";
  }
  function Ge(M) {
    const F = xn(a, M, g);
    let Y = M + 1;
    for (; Y < a.length && xn(a, Y, g) === F; ) Y++;
    return a.slice(M, Y);
  }
  let Ze = 0;
  const We = /* @__PURE__ */ new Set();
  let ct = 0, mt = 0;
  function ht(M, F, Y) {
    cancelAnimationFrame(ct), ct = 0;
    const G = Y || !d ? 1 / 0 : performance.now() + Up, ue = s[M[0]].from, _e = s[M[1]].to, Ke = [];
    for (const pt of l.keys()) (pt < ue || pt >= _e) && Ke.push(pt);
    const xt = [];
    for (let pt = M[0]; pt <= M[1]; pt++) xt.push(pt);
    const qt = window.innerHeight, Ht = (pt) => pt.top < F + qt && pt.top + pt.height > F, Gt = (pt) => Ht(pt) ? 0 : pt.top < F === N ? 1 : 2;
    xt.sort((pt, Xt) => Gt(s[pt]) - Gt(s[Xt]) || (N ? Xt - pt : pt - Xt)), We.clear();
    for (const pt of xt) {
      if (!Ht(s[pt])) break;
      for (let Xt = s[pt].from; Xt < s[pt].to; Xt++) We.add(Xt);
    }
    let un = !1, wr = 0;
    const da = !dt(F, qt);
    for (const pt of xt) {
      const Xt = s[pt];
      if (!(l.has(Xt.from) && l.has(Xt.to - 1))) {
        if (!(da && Ht(Xt)) && G < 1 / 0 && (un = wr++ >= Yp || performance.now() > G))
          break;
        for (let La = Xt.from; La < Xt.to && Ke.length; La++) {
          const Na = Ke.pop();
          ye(Na, l.get(Na), !0);
        }
        _t(Xt, Ht(Xt));
      }
    }
    for (const pt of c) pt.remove();
    for (i.push(...c.splice(0)); Ke.length && !(un ||= performance.now() > G); ) {
      const pt = Ke.pop();
      ye(pt, l.get(pt));
    }
    un && (ct = requestAnimationFrame(() => $e())), u.length && !z && (z = requestAnimationFrame(W));
  }
  function _t(M, F) {
    for (const Y of ia(M, a, C, v))
      he(Y.index, Y.x, M.top + Y.dy, Y.w, M.height - Y.dy, F);
  }
  function $e(M = !1) {
    if (!I) return;
    const F = window.innerHeight, Y = window.scrollY, G = Y - e.offsetTop, ue = performance.now();
    if (Y !== Ne) {
      N = Y > 0 && Y < Ne;
      const Ht = Math.max(1, ue - De);
      be += (Math.abs(Y - Ne) / Ht - be) * (1 - Math.exp(-Ht / Vp)), Ne = $ = Y, De = ue;
    } else ue - De >= Rs && (be = 0);
    d?.paint({
      rows: s,
      items: a,
      width: C,
      look: v,
      top: G,
      upward: N,
      vh: F,
      whole: x,
      between: (Ht, Gt) => Yn(s, Ht, Gt)
    }), Oe(G, F);
    const _e = dt(G, F), Ke = _e ? kl : N ? As : Sl, xt = _e ? kl : N ? Sl : As, qt = Yn(s, G - F * Ke, G + F * (1 + xt));
    if (qt) {
      if (Y !== Ze && (Ze = Y, Ie = N ? Math.max(0, s[qt[0]].from - Kp) : s[qt[0]].from), clearTimeout(mt), !M && be >= Ml && _e) {
        clearTimeout(se), mt = setTimeout($e, Rs);
        return;
      }
      ht(qt, G, M), le(G);
    }
  }
  function dt(M, F) {
    const Y = d && Yn(s, M, M + F);
    if (!Y) return !1;
    const G = s[Y[0]].from, ue = s[Y[1]].to;
    let _e = 0;
    for (let Ke = G; Ke < ue; Ke++) d.has(a[Ke].s) || _e++;
    return _e <= (ue - G) * 0.1;
  }
  function rt(M = ae()) {
    return C <= 0 || !I ? !1 : x - (M + window.innerHeight) < yl;
  }
  function ft() {
    return r.readAhead && I && C > 0 && !E && a.length < Hp;
  }
  function nt() {
    ft() ? fe(!0) : d ? d.load() : O();
  }
  function O() {
    for (let M = 0; M < xl; M++) Be();
  }
  let B = Promise.resolve();
  function fe(M = !1) {
    return R || E || (R = !0, B = re(M)), B;
  }
  function P(M) {
    typeof M.stacks == "number" ? (w = M.stacks, k = typeof M.total == "number" ? M.total : null, T = M.stacked ?? null) : typeof M.total == "number" && (w = M.total);
  }
  async function re(M) {
    const F = H;
    let Y = !1;
    q({ loading: !M, count: a.length, exhausted: E, total: w, tiles: k, stacked: T });
    try {
      do {
        const G = await r.fetchPage(m);
        if (F !== H) return;
        for (const ue of G.photos) a.push(ue);
        m = G.next, E = m === null, P(G), ie(E), d?.spoil(), $e(), d?.load(), q({ loading: !M, count: a.length, exhausted: E, total: w, tiles: k, stacked: T });
      } while (!E && rt());
    } catch (G) {
      Y = !0, F === H && q({ error: String(G) });
    } finally {
      F === H && (R = !1, q({ loading: !1, count: a.length, exhausted: E, total: w, tiles: k, stacked: T }), Y || nt());
    }
  }
  const ke = /* @__PURE__ */ new Set();
  let we = 0, Ie = 0;
  function Z(M) {
    for (let F = 0; F < a.length; F++) {
      Ie >= a.length && (Ie = 0);
      const Y = M(a[Ie]);
      if (Y) return Y;
      Ie++;
    }
    return null;
  }
  const Se = () => Z(({ s: M }) => ke.has(M) || d?.has(M) ? null : M);
  function Xe(M) {
    const F = /* @__PURE__ */ new Set(), Y = ({ s: _e }) => !F.has(_e) && !d.asked(_e), G = (_e) => Y(_e) ? _e.s : null, ue = (_e) => $s(v, _e).find(Y)?.s;
    for (const _e of [G, ue])
      for (let Ke; F.size < M && (Ke = Z(_e)); ) F.add(Ke);
    return [...F];
  }
  async function Be() {
    if (!r.readAhead || we >= xl) return;
    we++;
    let M = 0;
    for (let F; I && !R && M < 3 && (F = Se()) !== null; ) {
      ke.add(F);
      try {
        await (await fetch("/t/" + F + ".webp", { priority: "low" })).arrayBuffer(), M = 0;
      } catch {
        M++, ke.delete(F), await new Promise((Y) => setTimeout(Y, 1e3));
      }
    }
    we--;
  }
  let Le = 0;
  function je() {
    I && ($ = window.scrollY, !Le && (Le = requestAnimationFrame(() => {
      Le = 0;
      const M = ae();
      $e(), Te && Wt(), rt(M) && fe();
    })));
  }
  function He(M) {
    const F = Yn(s, ae(), ae() + window.innerHeight), Y = [];
    if (F)
      for (const _e of s.slice(F[0], F[1] + 1))
        for (let Ke = _e.from; Ke < _e.to; Ke++)
          Y.push({ id: a[Ke].id, at: Ke, offset: _e.top - ae() });
    for (const [_e, Ke] of Array.from(l)) ye(_e, Ke);
    s.length = 0, Ue(), u.length = 0, h = 0, x = 0, d?.spoil();
    let G = Y[0];
    if (M) {
      M();
      const _e = new Map(a.flatMap((xt, qt) => (xt.m ?? [xt]).map((Ht) => [Ht.id, qt]))), Ke = Y.filter((xt) => _e.has(xt.id)).map((xt) => ({ ...xt, at: _e.get(xt.id), by: Math.abs(_e.get(xt.id) - xt.at) }));
      G = Ke.reduce((xt, qt) => qt.by < xt.by ? qt : xt, Ke[0]);
    }
    ie(E);
    const ue = G && s.find((_e) => _e.to > G.at);
    ue && window.scrollY > 0 && window.scrollTo(0, ue.top + e.offsetTop - G.offset), $e(!0), r.laid?.(), rt() && fe();
  }
  async function Qe() {
    const M = ++H;
    R = !0, q({ loading: !0 });
    const F = () => {
      if (!r.readAhead) return a.length;
      const _e = Yn(s, ae(), ae() + window.innerHeight * (1 + As));
      return _e ? s[_e[1]].to : 0;
    }, Y = [];
    let G = null, ue = !1;
    try {
      do {
        const _e = await r.fetchPage(G);
        if (M !== H) return;
        Y.push(..._e.photos), G = _e.next, P(_e);
      } while (G !== null && Y.length < F());
      R = !1, m = G, E = G === null, He(() => {
        a.length = 0;
        for (const _e of Y) a.push(_e);
      });
    } catch (_e) {
      ue = !0, M === H && q({ error: String(_e) });
    } finally {
      M === H && (ue && (R = !1), q({ loading: !1, count: a.length, exhausted: E, total: w, tiles: k, stacked: T }), ue || nt());
    }
  }
  function et() {
    if (!I) return;
    const M = e.clientWidth;
    M === C || M <= 0 || (C = M, He());
  }
  let at = !1, Te = null, Ye = 0, tt = null, wt = !1;
  function bt(M, F) {
    const Y = e.getBoundingClientRect();
    return { x: M - Y.left, y: F - Y.top };
  }
  function Ut(M) {
    tt || (tt = document.createElement("div"), tt.className = "marquee", e.appendChild(tt)), tt.hidden = !1, tt.style.width = M.right - M.left + "px", tt.style.height = M.bottom - M.top + "px", tt.style.transform = "translate(" + M.left + "px," + M.top + "px)";
  }
  function Wt() {
    if (!Te) return;
    const { x: M, y: F } = bt(Te.cx, Te.cy);
    if (!Te.live) {
      if (Math.abs(M - Te.ax) < El && Math.abs(F - Te.ay) < El) return;
      Te.live = !0, r.sweepStart(Te.index === null ? null : a[Te.index], Te.index);
    }
    const Y = {
      left: Math.min(Te.ax, M),
      right: Math.max(Te.ax, M),
      top: Math.min(Te.ay, F),
      bottom: Math.max(Te.ay, F)
    };
    Ut(Y), r.sweepMove(Ss(s, a, C, Y, v).map((G) => a[G]));
  }
  function sn(M) {
    if (wt = !1, !at || M.button !== 0 || M.shiftKey) return;
    const { x: F, y: Y } = bt(M.clientX, M.clientY), ue = Ss(s, a, C, { left: F, top: Y, right: F, bottom: Y }, v);
    Te = {
      ax: F,
      ay: Y,
      cx: M.clientX,
      cy: M.clientY,
      index: ue.length ? ue[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ct), window.addEventListener("pointerup", Ot), window.addEventListener("pointercancel", Ot);
  }
  function Ct(M) {
    Te && (Te.cx = M.clientX, Te.cy = M.clientY, !Ye && (Ye = requestAnimationFrame(() => {
      Ye = 0, Wt();
    })));
  }
  function Ot(M) {
    if (!Te) return;
    window.removeEventListener("pointermove", Ct), window.removeEventListener("pointerup", Ot), window.removeEventListener("pointercancel", Ot), cancelAnimationFrame(Ye), Ye = 0, Te.cx = M.clientX, Te.cy = M.clientY, Wt();
    const F = Te.live;
    Te = null, tt && (tt.hidden = !0), F && (wt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", sn);
  function Mt(M) {
    const F = M.target.closest(".tile");
    if (F || !d) return F;
    const { x: Y, y: G } = bt(M.clientX, M.clientY), [ue] = Ss(s, a, C, { left: Y, top: G, right: Y, bottom: G }, v);
    return ue === void 0 ? null : ($e(!0), l.get(ue) ?? null);
  }
  function Tt(M) {
    if (wt) {
      wt = !1;
      return;
    }
    const F = M.target.closest(".day");
    if (F) {
      r.head(o[Number(F.dataset.head)], M);
      return;
    }
    const Y = Mt(M);
    if (!Y || !e.contains(Y)) return;
    const G = Number(Y.dataset.index), ue = a[G];
    ue && r.activate && r.activate(ue, M, Y, G);
  }
  e.addEventListener("click", Tt);
  function ne(M) {
    const F = Kn.get(M.target.closest(".tile"));
    for (const Y of F?.cards ?? []) Y.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ne);
  function ze(M) {
    const F = r.menu && Mt(M);
    if (!F) return;
    const Y = Number(F.dataset.index);
    a[Y] && r.menu(a[Y], M, F, Y);
  }
  e.addEventListener("contextmenu", ze), window.addEventListener("scroll", je, { passive: !0 });
  let qe = 0;
  const vt = new ResizeObserver(() => {
    clearTimeout(qe), qe = setTimeout(et, 100);
  });
  vt.observe(e);
  const Bt = new IntersectionObserver(
    (M) => {
      I && M.some((F) => F.isIntersecting) && fe();
    },
    { rootMargin: "0px 0px " + yl + "px 0px" }
  );
  Bt.observe(n);
  let on = 3, Mn = 0;
  function Cn() {
    !r.readAhead || on-- <= 0 || (d = qp(e, {
      next: (M) => I ? Xe(M) : [],
      colour: K,
      arrived: () => {
        d.freshen() && $e();
      },
      idle: O,
      lost: () => {
        d = null, He(), nt(), Mn = setTimeout(() => {
          Cn(), nt();
        }, Wp);
      }
    }));
  }
  return C = e.clientWidth, fe(), Cn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(M = null, F = !1) {
      H++, g = M, b = F, R = !1;
      for (const [Y, G] of Array.from(l)) ye(Y, G);
      a.length = 0, s.length = 0, Ue(), u.length = 0, h = 0, x = 0, m = null, w = null, k = null, T = null, E = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), $e(), fe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(M) {
      const F = typeof M == "number" ? M : null;
      F !== w && (w = F, ge(), q({ total: w }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [M, F] of Pe) r.fillHead(F, o[M], Ge(o[M].at));
      if (r.fill)
        for (const [M, F] of l) r.fill(F, a[M]);
    },
    /** Draw the stacks another way or not at all, and lay the rows out by day or not. The
     * reader stays where they are. */
    setLook(M, F = g, Y = b) {
      M === v && F === g && Y === b || (v = M, g = F, b = Y, C = e.clientWidth, He(), nt());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(M) {
      M !== I && (I = M, clearTimeout(se), M && (window.scrollTo(0, $), et(), $e(!0), U ? this.refresh() : rt() ? fe() : nt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return U = !I, U ? Promise.resolve() : (B = Qe(), B);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(M) {
      return { item: a[M], tile: l.get(M) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(M) {
      const F = (G) => G.id === M || G.m?.some((ue) => ue.id === M);
      let Y = 0;
      for (; ; ) {
        for (; Y < a.length; Y++) if (F(a[Y])) return Y;
        if (E) return -1;
        const G = a.length;
        if (await fe(), a.length === G) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(M) {
      const F = l.get(M);
      F && (F.classList.add("found"), setTimeout(() => F.classList.remove("found"), Jp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(M) {
      for (; M >= h && !E; ) {
        const ue = h;
        if (await fe(), h === ue) break;
      }
      const F = s.find((ue) => ue.to > M);
      if (!F) return null;
      const Y = Math.max(0, (window.innerHeight - F.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + F.top - Y)), $e(!0);
      const G = l.get(M);
      return G ? { item: a[M], tile: G } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(M) {
      l.get(M)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(M) {
      at = M;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(M) {
      const F = H, Y = xn(a, M, g);
      let G = M;
      for (; G > 0 && xn(a, G - 1, g) === Y; ) G--;
      for (; ; ) {
        const ue = Ge(G), _e = a.length;
        if (E || G + ue.length < _e - us) return { from: G, day: Y, items: ue };
        if (await fe(), F !== H || a.length === _e) return { from: M, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(M, F) {
      return a.slice(Math.min(M, F), Math.max(M, F) + 1);
    },
    destroy() {
      H++, I = !1, e.removeEventListener("click", Tt), e.removeEventListener("pointerover", ne), e.removeEventListener("contextmenu", ze), clearTimeout(se), e.removeEventListener("pointerdown", sn), window.removeEventListener("pointermove", Ct), window.removeEventListener("pointerup", Ot), window.removeEventListener("pointercancel", Ot), window.removeEventListener("scroll", je), vt.disconnect(), Bt.disconnect(), clearTimeout(qe), clearTimeout(mt), clearTimeout(Mn), cancelAnimationFrame(ct), cancelAnimationFrame(z), d?.destroy(), cancelAnimationFrame(Ye), tt?.remove();
    }
  };
}
var eg = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Tl(e, n) {
  kt(n, !0);
  let r = oe(n, "key", 3, ""), a = oe(n, "total", 3, null), s = oe(n, "triage", 3, !1), o = oe(n, "look", 3, "plain"), l = oe(n, "active", 3, !0), i = oe(n, "dated", 3, null), c = oe(n, "dates", 3, "above"), u = oe(n, "excludedDirs", 19, () => []), d = oe(n, "selecting", 3, !1), h = oe(n, "selectedKeys", 19, () => []), v = oe(n, "onActivate", 3, () => {
  }), g = oe(n, "onMenu", 3, null), b = oe(n, "onDay", 3, () => {
  }), x = oe(n, "onOverride", 3, async () => null), m = oe(n, "onExcludeFolder", 3, () => {
  }), w = oe(n, "onState", 3, () => {
  }), k = oe(n, "onSweepStart", 3, () => {
  }), T = oe(n, "onSweepMove", 3, () => {
  }), E = oe(n, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(null), z = null, q = "";
  const I = /* @__PURE__ */ D(() => new Set(h())), $ = { null: "exclude", exclude: "include", include: "clear" };
  function N(P) {
    const re = P.toLowerCase().startsWith(la.toLowerCase()) ? P.slice(la.length + 1) : P;
    return re.length > 64 ? "…" + re.slice(-64) : re;
  }
  function U(P) {
    const re = document.createElement("div");
    re.className = "tile-path", P.appendChild(re);
    const ke = document.createElement("button");
    ke.className = "chip", ke.type = "button", P.appendChild(ke);
    const we = document.createElement("button");
    we.className = "dirchip", we.type = "button", we.textContent = "Exclude folder", P.appendChild(we);
  }
  function ie(P, re) {
    const ke = P.querySelector(".tile-path");
    ke && (ke.textContent = re.p ? N(re.p) : "");
    const we = P.querySelector(".dirchip");
    if (we) {
      const Z = Ii(re.p ?? ""), Se = Z !== "" && _o(u(), Z);
      we.hidden = Z === "", we.disabled = Se, we.dataset.state = Se ? "exclude" : "none", we.title = Se ? `Already excluded: ${Z}` : `Exclude everything in ${Z}, subfolders too`;
    }
    const Ie = P.querySelector(".chip");
    Ie && (Ie.dataset.state = re.o || "none", Ie.textContent = re.o === "exclude" ? "Excluded" : re.o === "include" ? "Kept" : "Exclude this file", Ie.title = re.o === "exclude" ? "You excluded this file. Click to keep it" : re.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const de = /* @__PURE__ */ D(() => c() === "off" ? null : i()), ge = /* @__PURE__ */ D(() => c() === "beside"), ae = vp();
  let te = !0, ye = !1;
  function Ae() {
    return te && t(R).clientWidth > 0 && (ae.update(z.itemsBetween(0, 1 / 0), t(R).clientWidth, o(), ye, t(de), t(ge)), te = !1), ae;
  }
  const ce = (P) => l() ? Ae().dayAt(P) : void 0;
  let me = /* @__PURE__ */ X(
    []
    // for the date menu; none until the whole view has been read
  );
  function ee() {
    te = !0, t(de) && requestIdleCallback(() => {
      t(R) && t(de) && _(me, Ae() && ye ? ae.months() : []);
    });
  }
  let ve = null;
  function se(P) {
    const re = P.target.closest(".tile");
    if (!re || P.ctrlKey || P.altKey || P.metaKey) return;
    const ke = Number(re.dataset.index);
    if (P.key === "Tab" && P.shiftKey) {
      t(H).tabIndex = -1, setTimeout(() => t(H).tabIndex = 0);
      return;
    }
    if (P.key === "Enter" || P.key === " " && d()) {
      P.preventDefault(), P.repeat || v()(z.at(ke).item, re, ke, P.shiftKey);
      return;
    }
    const we = Ae().step(ke, P.key, window.innerHeight - t(R).offsetTop, ve);
    we && (P.preventDefault(), ve = we.goal, we.at !== ke && Me(we.at));
  }
  async function Me(P) {
    Ne(P), z.at(P).tile || await z.walkTo(P), z.focus(P);
  }
  function Ne(P) {
    const { top: re, height: ke, lead: we } = ae.rowOf(P), Ie = re - we, Z = ke + we, Se = d() ? 78 : 14, Xe = Ie + Z + t(R).offsetTop + Se - window.innerHeight;
    window.scrollY > Ie ? window.scrollTo(0, Ie) : window.scrollY < Xe && window.scrollTo(0, Xe);
  }
  function De() {
    const P = Ae().firstBelow(window.scrollY);
    P >= 0 && Me(P);
  }
  function be(P) {
    const re = P.target.closest(".tile"), ke = re && z.at(Number(re.dataset.index)).item;
    if (!ke) return;
    const we = ke.d ? Er(ke.d) : "No date";
    re.setAttribute("role", "button"), re.setAttribute("aria-label", ke.n > 1 ? `${we}, stack of ${ke.n}` : we);
  }
  function le() {
    t(H).tabIndex = 0, t(H).addEventListener("focus", De), t(R).addEventListener("keydown", se), t(R).addEventListener("pointerdown", () => ve = null), t(R).addEventListener("focusin", be);
  }
  function he(P) {
    const re = document.createElement("span");
    re.className = "tick", P.appendChild(re);
  }
  function K(P, re) {
    P.dataset.selected = t(I).has(rs(re)) ? "on" : "off";
  }
  function xe() {
    const P = document.createElement("div");
    P.className = "day", P.setAttribute("role", "heading"), P.setAttribute("aria-level", "2");
    const re = document.createElement("button");
    re.type = "button", re.className = "day-name", re.tabIndex = -1;
    const ke = document.createElement("button");
    return ke.type = "button", ke.className = "day-all", ke.tabIndex = -1, P.append(re, ke), P;
  }
  function W(P, re, ke, we) {
    const Ie = id(re, ke);
    P.replaceChildren(...["date", "weekday", "month", "year"].map((Z) => {
      const Se = document.createElement("span");
      return Se.className = Z, Se.textContent = Ie[Z], Se;
    })), P.classList.toggle("first", ke), P.classList.toggle("leads", we);
  }
  function Pe(P, { day: re, month: ke, w: we, beside: Ie, leads: Z }, Se) {
    P.classList.toggle("beside", Ie === !0);
    const [Xe, Be] = P.children;
    Ie ? W(Xe, re, ke, Z) : Xe.replaceChildren(...cd(re, ke, we).flatMap(([Qe, et], at) => {
      const Te = document.createElement("strong");
      return Te.textContent = Qe, [at ? " · " : "", Te, et && " " + et];
    }));
    const Le = re ? Er(re) : "No date";
    Xe.title = d() || !re ? "" : `See only ${Le}`;
    const je = d() ? Se.filter((Qe) => t(I).has(rs(Qe))).length : 0, He = je ? je === Se.length ? "all" : "some" : "none";
    Be.dataset.state = He, Be.title = He === "all" ? "Deselect the whole day" : "Select the whole day", Be.setAttribute("aria-label", `Select the whole day, ${Le}`), Be.setAttribute("aria-pressed", He === "some" ? "mixed" : String(He === "all"));
  }
  En(() => (z = $p(t(R), t(C), {
    fetchPage: (P) => n.fetchPage(P),
    thumbHash: Ri,
    average: $d,
    readAhead: !s(),
    extend: s() ? U : he,
    fill: s() ? ie : K,
    look: rn(() => o()),
    order: rn(() => t(de)),
    beside: rn(() => t(ge)),
    makeHead: xe,
    fillHead: Pe,
    head: ({ day: P, at: re }, ke) => {
      const we = ke.target.closest(".day-all") !== null;
      (we || ke.target.closest(".day-name")) && b()(P, re, we);
    },
    laid: ee,
    menu: g() ? (P, re, ke, we) => {
      re.preventDefault(), g()(P, ke, we, re.clientX, re.clientY);
    } : null,
    onState: (P) => {
      ye = P.exhausted ?? ye, ee(), w()(P);
    },
    sweepStart: (P, re) => k()(P, re),
    sweepMove: (P) => T()(P),
    sweepEnd: () => E()(),
    activate: async (P, re, ke, we) => {
      if (re.target.closest(".dirchip")) {
        m()(P);
        return;
      }
      if (!re.target.closest(".chip")) {
        v()(P, ke, we, re.shiftKey);
        return;
      }
      const Ie = $[P.o ?? "null"];
      P.o = await x()(P, Ie), ie(ke, P);
    }
  }), q = r(), z.setSweeping(d()), z.setActive(l()), s() || le(), () => z?.destroy())), Lt(() => {
    z?.setSweeping(d());
  }), Lt(() => {
    const P = r(), re = a(), ke = l(), we = o(), Ie = t(de), Z = t(ge);
    z && (z.setActive(ke), ke && (te = !0, P !== q ? (q = P, _(me, []), z.setLook(we), z.reset(Ie, Z)) : z.setLook(we, Ie, Z), re !== null && z.setTotal(re)));
  });
  function Ce(P) {
    return z?.walkTo(P);
  }
  function Ee() {
    return z?.refresh();
  }
  function Oe(P) {
    return z?.at(P);
  }
  function Ue(P) {
    z?.focus(P);
  }
  async function Ge(P) {
    return await z?.indexOf(P) ?? -1;
  }
  function Ze(P) {
    z?.flash(P);
  }
  function We(P, re) {
    return z?.itemsBetween(P, re) ?? [];
  }
  async function ct(P) {
    return await z?.dayAround(P) ?? { from: P, day: null, items: [] };
  }
  let mt = "";
  Lt(() => {
    const P = u().join(`
`);
    !z || P === mt || (mt = P, z.refill());
  });
  let ht = null, _t = !1;
  Lt(() => {
    const P = h(), re = d();
    !z || P === ht && re === _t || (ht = P, _t = re, z.refill());
  });
  var $e = {
    walkTo: Ce,
    refresh: Ee,
    tileAt: Oe,
    focusTile: Ue,
    indexOf: Ge,
    flash: Ze,
    itemsBetween: We,
    dayAround: ct
  }, dt = eg();
  yt("resize", an, () => te = !0);
  var rt = Ve(dt);
  {
    var ft = (P) => {
      {
        let re = /* @__PURE__ */ D(() => !l());
        Sp(P, {
          dayAt: ce,
          get months() {
            return t(me);
          },
          get hidden() {
            return t(re);
          }
        });
      }
    };
    V(rt, (P) => {
      i() && P(ft);
    });
  }
  var nt = p(rt, 2);
  gn(nt, (P) => _(H, P), () => t(H));
  var O = p(nt, 2);
  let B;
  var fe = f(O);
  return gn(fe, (P) => _(C, P), () => t(C)), gn(O, (P) => _(R, P), () => t(R)), j(() => {
    pe(nt, "hidden", !l()), B = Fe(O, 1, "canvas", null, B, { selecting: d(), framed: o() === "framed" }), pe(O, "hidden", !l());
  }), y(e, dt), St($e);
}
var tg = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), ng = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), rg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), ag = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), sg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), og = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), lg = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), ig = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), cg = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ug(e, n) {
  kt(n, !0);
  let r = oe(n, "rows", 19, () => []), a = oe(n, "rules", 19, () => []), s = oe(n, "root", 3, null), o = oe(n, "picked", 3, null), l = oe(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ D(() => n.screen.rule !== !1);
  function c(b) {
    const x = n.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return x ? es(x) : n.screen.label ? n.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ D(() => new Map(r().map((b) => [
    b.key,
    n.screen.rule === !1 ? null : Di(a(), n.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Jn(), v = Ve(h);
  {
    var g = (b) => {
      var x = cg(), m = f(x), w = f(m), k = f(w);
      {
        var T = (q) => {
          var I = tg();
          y(q, I);
        };
        V(k, (q) => {
          t(i) && q(T);
        });
      }
      var E = p(k), R = f(E), C = p(E, 3);
      {
        var H = (q) => {
          var I = ng(), $ = f(I);
          j(() => L($, n.screen.heading[1])), y(q, I);
        };
        V(C, (q) => {
          n.screen.heading[1] && q(H);
        });
      }
      var z = p(m);
      lt(z, 21, r, Wn, (q, I, $) => {
        const N = /* @__PURE__ */ D(() => t(u).get(t(I).key));
        var U = ig();
        let ie;
        var de = f(U);
        {
          var ge = (le) => {
            const he = /* @__PURE__ */ D(() => l().has(t(I).key));
            var K = ag(), xe = f(K);
            let W;
            var Pe = f(xe);
            {
              var Ce = (Ee) => {
                var Oe = rg();
                y(Ee, Oe);
              };
              V(Pe, (Ee) => {
                t(he) && Ee(Ce);
              });
            }
            j(
              (Ee) => {
                W = Fe(xe, 1, "check svelte-1v3p82v", null, W, { on: t(he) }), pe(xe, "aria-checked", t(he)), pe(xe, "aria-label", `Tick ${Ee ?? ""}`);
              },
              [() => c(t(I))]
            ), J("click", xe, (Ee) => {
              Ee.stopPropagation(), n.oncheck(t(I), $, Ee.shiftKey);
            }), y(le, K);
          };
          V(de, (le) => {
            t(i) && le(ge);
          });
        }
        var ae = p(de), te = f(ae), ye = f(te);
        {
          var Ae = (le) => {
            var he = sg(), K = f(he);
            j(() => {
              pe(he, "aria-label", d[t(N)]), pe(K, "d", t(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(le, he);
          };
          V(ye, (le) => {
            t(N) && le(Ae);
          });
        }
        var ce = p(te, 2);
        {
          var me = (le) => {
            var he = og(), K = f(he);
            j(
              (xe) => {
                pe(he, "aria-pressed", o() === t(I).key), L(K, xe);
              },
              [() => c(t(I))]
            ), y(le, he);
          }, ee = (le) => {
            var he = $t();
            j((K) => L(he, K), [() => c(t(I))]), y(le, he);
          };
          V(ce, (le) => {
            n.screen.sheet !== !1 ? le(me) : le(ee, -1);
          });
        }
        var ve = p(ae), se = f(ve), Me = p(ve), Ne = f(Me), De = p(Me);
        {
          var be = (le) => {
            var he = lg(), K = f(he);
            j(() => L(K, t(I).detail ?? "")), y(le, he);
          };
          V(De, (le) => {
            n.screen.heading[1] && le(be);
          });
        }
        j(
          (le, he) => {
            ie = Fe(U, 1, "svelte-1v3p82v", null, ie, {
              picked: o() === t(I).key,
              clickable: n.screen.sheet !== !1
            }), Fe(te, 1, `mark ${t(N) ?? "" ?? ""}`, "svelte-1v3p82v"), pe(te, "title", d[t(N)] ?? ""), L(se, le), L(Ne, he);
          },
          [() => ot(t(I).paths), () => Rn(t(I).bytes)]
        ), J("click", U, () => n.onpick(t(I))), y(q, U);
      }), j(() => L(R, n.screen.heading[0] ?? "")), y(b, x);
    };
    V(v, (b) => {
      r().length && b(g);
    });
  }
  y(e, h), St();
}
Pt(["click"]);
var dg = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), fg = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), vg = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), hg = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Al(e, n) {
  kt(n, !0);
  let r = oe(n, "error", 3, !1), a = oe(n, "action", 3, null), s = oe(n, "onclose", 3, () => {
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
  var u = hg();
  let d;
  var h = f(u);
  {
    var v = (T) => {
      var E = dg();
      y(T, E);
    };
    V(h, (T) => {
      r() && T(v);
    });
  }
  var g = p(h, 2), b = f(g), x = p(g, 2);
  {
    var m = (T) => {
      var E = fg(), R = f(E);
      j(() => L(R, a().label)), J("click", E, () => {
        a().run(), s()();
      }), y(T, E);
    };
    V(x, (T) => {
      a() && T(m);
    });
  }
  var w = p(x, 2);
  {
    var k = (T) => {
      var E = vg();
      J("click", E, () => s()()), y(T, E);
    };
    V(w, (T) => {
      r() && T(k);
    });
  }
  Kt(u, (T) => Yt?.(T)), j(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), L(b, n.text);
  }), yt("pointerenter", u, i), yt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), lr(1, u, () => $a, () => ({ duration: 180 })), lr(2, u, () => $a, () => ({ duration: 120 })), y(e, u), St();
}
Pt(["focusin", "focusout", "click"]);
var pg = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), gg = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), mg = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), _g = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), bg = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), wg = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), yg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), xg = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), kg = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Sg = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Eg = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Mg(e, n) {
  kt(n, !0);
  let r = oe(n, "version", 3, 0), a = oe(n, "excludedDirs", 19, () => []), s = oe(n, "picked", 3, null), o = oe(n, "busy", 3, !1), l = /* @__PURE__ */ X(Et(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(Et(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(Et(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(Et(/* @__PURE__ */ new Set()));
  async function d(w) {
    _(c, new Set(t(c)).add(w), !0);
    const k = await n.onload(w), T = new Map(t(l)), E = new Set(t(u));
    k ? (T.set(w, k), E.delete(w)) : E.add(w), _(l, T, !0), _(u, E, !0), _(c, new Set([...t(c)].filter((R) => R !== w)), !0);
  }
  function h(w) {
    if (t(i).has(w)) {
      _(i, new Set([...t(i)].filter((k) => k !== w)), !0);
      return;
    }
    _(i, new Set(t(i)).add(w), !0), t(l).has(w) || d(w);
  }
  let v = -1;
  Lt(() => {
    const w = r();
    if (w !== v) {
      v = w, t(i).has(n.root) || _(i, new Set(t(i)).add(n.root), !0);
      for (const k of t(i)) d(k);
    }
  });
  const g = /* @__PURE__ */ D(() => {
    const w = [], k = (C, H, z, q, I, $) => {
      const N = t(l).get(C), U = t(i).has(C);
      if (w.push({
        key: C,
        name: H,
        depth: z,
        paths: q,
        bytes: I,
        deeper: $,
        expanded: U,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: t(c).has(C),
        failed: t(u).has(C),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _o(a(), C)
      }), !(!U || !N))
        for (const ie of N.children)
          k(ie.path, ie.name, z + 1, ie.paths, ie.bytes, ie.deeper);
    }, T = t(l).get(n.root), E = T ? T.children.reduce((C, H) => C + H.paths, 0) + T.here.paths : 0, R = T ? T.children.reduce((C, H) => C + H.bytes, 0) + T.here.bytes : 0;
    return k(n.root, n.root, 0, E, R, !0), w;
  }), b = 8;
  var x = Eg(), m = p(f(x), 2);
  lt(m, 17, () => t(g), (w) => w.key, (w, k) => {
    var T = Sg(), E = Ve(T);
    let R;
    var C = f(E);
    let H;
    var z = p(C, 2);
    {
      var q = (Me) => {
        var Ne = gg(), De = f(Ne);
        {
          var be = (he) => {
            var K = $t("…");
            y(he, K);
          }, le = (he) => {
            var K = pg(), xe = f(K);
            j(() => pe(xe, "d", t(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(he, K);
          };
          V(De, (he) => {
            t(k).loading ? he(be) : he(le, -1);
          });
        }
        j(() => {
          pe(Ne, "aria-expanded", t(k).expanded), pe(Ne, "aria-label", `${t(k).expanded ? "Close" : "Open"} ${t(k).name ?? ""}`), pe(Ne, "title", t(k).expanded ? "Close" : "Open");
        }), J("click", Ne, () => h(t(k).key)), y(Me, Ne);
      }, I = (Me) => {
        var Ne = mg();
        y(Me, Ne);
      };
      V(z, (Me) => {
        t(k).deeper ? Me(q) : Me(I, -1);
      });
    }
    var $ = p(z, 2);
    {
      var N = (Me) => {
        var Ne = _g(), De = f(Ne);
        j(() => L(De, t(k).key)), y(Me, Ne);
      }, U = (Me) => {
        var Ne = bg(), De = f(Ne);
        j(() => {
          pe(Ne, "title", `Show the kept files in ${t(k).key ?? ""}`), L(De, t(k).name);
        }), J("click", Ne, () => n.onpick(t(k))), y(Me, Ne);
      };
      V($, (Me) => {
        t(k).depth === 0 ? Me(N) : Me(U, -1);
      });
    }
    var ie = p($, 2), de = f(ie), ge = p(ie, 2), ae = f(ge), te = p(ge, 2), ye = f(te);
    {
      var Ae = (Me) => {
        var Ne = wg();
        j(() => {
          Ne.disabled = o() || t(k).excluded, pe(Ne, "aria-label", `Exclude ${t(k).name ?? ""}`), pe(Ne, "title", t(k).excluded ? "Already excluded" : `Exclude everything in ${t(k).key}, subfolders included. Saved at once.`);
        }), J("click", Ne, () => n.onexclude(t(k))), y(Me, Ne);
      };
      V(ye, (Me) => {
        t(k).depth > 0 && Me(Ae);
      });
    }
    var ce = p(E, 2);
    {
      var me = (Me) => {
        var Ne = yg();
        let De;
        j((be) => De = Rt(Ne, "", De, be), [
          () => ({
            "padding-left": `${Math.min(t(k).depth, b) * 11 + 24}px`
          })
        ]), y(Me, Ne);
      }, ee = (Me) => {
        var Ne = xg();
        let De;
        var be = f(Ne);
        j(
          (le, he, K) => {
            De = Rt(Ne, "", De, le), L(be, `${he ?? ""} files directly inside · ${K ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(t(k).depth, b) * 11 + 24}px`
            }),
            () => ot(t(k).here.paths),
            () => Rn(t(k).here.bytes)
          ]
        ), y(Me, Ne);
      };
      V(ce, (Me) => {
        t(k).expanded && t(k).failed ? Me(me) : t(k).expanded && t(k).here && t(k).here.paths > 0 && Me(ee, 1);
      });
    }
    var ve = p(ce, 2);
    {
      var se = (Me) => {
        var Ne = kg();
        let De;
        j((be) => De = Rt(Ne, "", De, be), [
          () => ({
            "padding-left": `${Math.min(t(k).depth, b) * 11 + 24}px`
          })
        ]), y(Me, Ne);
      };
      V(ve, (Me) => {
        t(k).truncated && Me(se);
      });
    }
    j(
      (Me, Ne, De) => {
        R = Fe(E, 1, "row svelte-pucy57", null, R, {
          picked: s() === t(k).key,
          gone: t(k).excluded
        }), H = Rt(C, "", H, Me), L(de, Ne), L(ae, De);
      },
      [
        () => ({ width: `${Math.min(t(k).depth, b) * 11}px` }),
        () => ot(t(k).paths),
        () => Rn(t(k).bytes)
      ]
    ), y(w, T);
  }), y(e, x), St();
}
Pt(["click"]);
var Tg = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Ag = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Rg = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Pg = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Cg = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Lg = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Ng = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Og = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ig(e, n) {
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
  let i = /* @__PURE__ */ X(Et(gd())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(Et(Li())), h = /* @__PURE__ */ X(Et(window.innerWidth));
  const v = (N) => t(d) === "light" ? N.light : N.dark, g = (N) => N in Nr ? Nr : pr, b = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, x = /* @__PURE__ */ D(() => JSON.stringify(t(i), null, 2));
  En(() => {
    const N = localStorage.getItem(r);
    if (N)
      try {
        _(i, _s(JSON.parse(N)), !0);
        return;
      } catch {
      }
    go();
  });
  function m(N) {
    _(i, _s({ ...t(i), ...N }), !0), localStorage.setItem(r, JSON.stringify(t(i))), _(u, !1);
  }
  function w(N) {
    _(i, _s(N), !0), localStorage.setItem(r, JSON.stringify(t(i))), _(u, !1);
  }
  function k(N) {
    m({ [N]: g(N)[N] });
  }
  function T() {
    _(d, Ni(t(d) === "dark" ? "light" : "dark"), !0);
  }
  async function E() {
    await navigator.clipboard.writeText(t(x)), _(u, !0);
  }
  var R = Og();
  let C;
  var H = f(R), z = p(f(H), 4), q = f(z), I = p(H, 2);
  {
    var $ = (N) => {
      var U = Ng();
      {
        const W = (Ce, Ee = hn, Oe = hn, Ue = hn) => {
          var Ge = Tg();
          let Ze;
          j(() => {
            Ze = Fe(Ge, 1, "undo svelte-1hh0fwb", null, Ze, { idle: !Oe() }), pe(Ge, "aria-label", `Reset ${Ee() ?? ""}`);
          }), J("click", Ge, function(...We) {
            Ue()?.apply(this, We);
          }), y(Ce, Ge);
        };
        var ie = p(f(U), 2);
        lt(ie, 17, () => a, Wn, (Ce, Ee) => {
          var Oe = Rg(), Ue = f(Oe), Ge = f(Ue), Ze = p(Ue, 2), We = f(Ze), ct = p(Ze, 2);
          lt(ct, 17, () => t(Ee).rows, Wn, (mt, ht) => {
            var _t = /* @__PURE__ */ D(() => Dr(t(ht), 5));
            let $e = () => t(_t)[0], dt = () => t(_t)[1], rt = () => t(_t)[2], ft = () => t(_t)[3], nt = () => t(_t)[4];
            const O = /* @__PURE__ */ D(() => t(i)[$e()] !== g($e())[$e()]), B = /* @__PURE__ */ D(() => typeof ft() == "function" ? ft()(t(h)) : ft());
            var fe = Ag();
            let P;
            var re = f(fe), ke = f(re), we = p(re, 2), Ie = p(we, 2), Z = p(Ie, 2);
            W(Z, dt, () => t(O), () => () => k($e())), j(() => {
              P = Fe(fe, 1, "row svelte-1hh0fwb", null, P, { moved: t(O) }), L(ke, dt()), pe(we, "min", rt()), pe(we, "max", t(B)), pe(we, "step", nt()), pe(we, "aria-label", dt()), Xr(we, t(i)[$e()]), pe(Ie, "min", rt()), pe(Ie, "max", t(B)), pe(Ie, "step", nt()), pe(Ie, "aria-label", `${dt() ?? ""} value`), Xr(Ie, t(i)[$e()]);
            }), J("input", we, (Se) => m({ [$e()]: Number(Se.currentTarget.value) })), J("input", Ie, (Se) => m({ [$e()]: Number(Se.currentTarget.value) })), y(mt, fe);
          }), j(() => {
            L(Ge, t(Ee).title), L(We, t(Ee).note);
          }), y(Ce, Oe);
        });
        var de = p(ie, 2), ge = f(de), ae = p(de, 2), te = f(ae), ye = p(ae, 2);
        lt(ye, 17, () => pd, Wn, (Ce, Ee) => {
          const Oe = /* @__PURE__ */ D(() => v(t(Ee))), Ue = /* @__PURE__ */ D(() => t(i)[t(Oe)]), Ge = /* @__PURE__ */ D(() => t(Ee).base[t(Oe)]);
          var Ze = Cg(), We = f(Ze), ct = f(We), mt = p(ct), ht = f(mt), _t = p(We, 2), $e = f(_t), dt = p(_t, 2);
          lt(dt, 17, () => o, Wn, (O, B) => {
            var fe = /* @__PURE__ */ D(() => Dr(t(B), 3));
            let P = () => t(fe)[0], re = () => t(fe)[1], ke = () => t(fe)[2];
            const we = /* @__PURE__ */ D(() => t(Ue)[P()] !== t(Ge)[P()]);
            var Ie = Pg();
            let Z;
            var Se = f(Ie), Xe = f(Se), Be = p(Se, 2), Le = p(Be, 2), je = p(Le, 2);
            W(je, re, () => t(we), () => () => m({
              [t(Oe)]: { ...t(Ue), [P()]: t(Ge)[P()] }
            })), j(() => {
              Z = Fe(Ie, 1, "row svelte-1hh0fwb", null, Z, { moved: t(we) }), L(Xe, re()), pe(Be, "max", ke()), pe(Be, "step", ke() === 1 ? 0.01 : 1), pe(Be, "aria-label", `${t(d) ?? ""} ${s[t(Ee).dark].title ?? ""} ${re() ?? ""}`), Xr(Be, t(Ue)[P()]), pe(Le, "max", ke()), pe(Le, "step", ke() === 1 ? 0.01 : 1), pe(Le, "aria-label", `${t(d) ?? ""} ${s[t(Ee).dark].title ?? ""} ${re() ?? ""} value`), Xr(Le, t(Ue)[P()]);
            }), J("input", Be, (He) => m({
              [t(Oe)]: {
                ...t(Ue),
                [P()]: Number(He.currentTarget.value)
              }
            })), J("input", Le, (He) => m({
              [t(Oe)]: {
                ...t(Ue),
                [P()]: Number(He.currentTarget.value)
              }
            })), y(O, Ie);
          });
          var rt = p(dt, 2);
          let ft;
          var nt = f(rt);
          j(
            (O, B) => {
              L(ct, `${s[t(Ee).dark].title ?? ""} `), L(ht, t(d)), L($e, s[t(Ee).dark].note), ft = Rt(rt, "", ft, O), L(nt, B);
            },
            [
              () => ({ background: b(t(Ue)) }),
              () => b(t(Ue))
            ]
          ), y(Ce, Ze);
        });
        var Ae = p(ye, 2), ce = p(f(Ae), 4);
        let Pe;
        var me = f(ce), ee = f(me), ve = p(me, 2);
        W(ve, () => "Blur at the edge", () => t(i).blurEdge !== Nr.blurEdge, () => () => k("blurEdge"));
        var se = p(Ae, 2), Me = p(f(se), 4);
        lt(Me, 21, () => l, Wn, (Ce, Ee) => {
          var Oe = /* @__PURE__ */ D(() => Dr(t(Ee), 2));
          let Ue = () => t(Oe)[0], Ge = () => t(Oe)[1];
          var Ze = Lg(), We = f(Ze), ct = f(We), mt = p(We);
          j(() => {
            L(ct, Ue()), L(mt, ` — ${Ge() ?? ""}`);
          }), y(Ce, Ze);
        });
        var Ne = p(se, 2), De = p(f(Ne), 4), be = f(De), le = p(be, 2), he = p(le, 2), K = f(he), xe = p(De, 2);
        j(() => {
          L(ge, `The five colours below are per theme, and you are editing the ${t(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(te, `Edit the ${t(d) === "dark" ? "light" : "dark"} colours`), Pe = Fe(ce, 1, "row toggle svelte-1hh0fwb", null, Pe, { moved: t(i).blurEdge !== Nr.blurEdge }), Zu(ee, t(i).blurEdge), L(K, t(u) ? "Copied" : "Copy"), Xr(xe, t(x));
        }), J("click", ae, T), J("change", ee, (Ce) => m({ blurEdge: Ce.currentTarget.checked })), J("click", be, () => w(pr)), J("click", le, () => w(Nr)), J("click", he, E);
      }
      y(N, U);
    };
    V(I, (N) => {
      t(c) && N($);
    });
  }
  j(() => {
    C = Fe(R, 1, "tuner svelte-1hh0fwb", null, C, { folded: !t(c) }), pe(z, "title", t(c) ? "Fold away" : "Open"), L(q, t(c) ? "–" : "+");
  }), _i("innerWidth", (N) => _(h, N, !0)), J("click", z, () => _(c, !t(c))), y(e, R), St();
}
Pt(["click", "input", "change"]);
function Ps(e, n, r, a) {
  const s = e + n;
  return s < 0 || s >= r && a ? null : s;
}
var Dg = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), jg = /* @__PURE__ */ A("<h2> </h2>"), zg = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Fg = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Bg = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), qg = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), Hg = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Kg = /* @__PURE__ */ A("<!> <!> <!>", 1), Yg = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Ug = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Wg = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Gg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Xg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Vg = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), Jg = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Zg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Qg = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), $g = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), e1 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), t1 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function n1(e, n) {
  kt(n, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(Et([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(Et(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), b = /* @__PURE__ */ X(null), x = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), w = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(!1), T = /* @__PURE__ */ X(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ X(null), R = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(0), H = /* @__PURE__ */ X(null), z = /* @__PURE__ */ X(Et({})), q = /* @__PURE__ */ X("newest");
  const I = /* @__PURE__ */ D(() => t(q) === "newest" || t(q) === "oldest");
  let $ = /* @__PURE__ */ X(Et(
    ud()
    // "above" their days, "beside" them, or "off"
  )), N = /* @__PURE__ */ X(Et(yv())), U = /* @__PURE__ */ X(null), ie = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(null), ge = /* @__PURE__ */ X(null), ae = /* @__PURE__ */ X(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const te = /* @__PURE__ */ D(() => t(de) ? t(ge) : t(ie)), ye = /* @__PURE__ */ D(() => t(de) ? t(ae) : t(T));
  let Ae = /* @__PURE__ */ X(null), ce = /* @__PURE__ */ X(!1), me = /* @__PURE__ */ X(Et([])), ee = /* @__PURE__ */ X(null), ve = null;
  const se = /* @__PURE__ */ D(() => rl[t(s)]), Me = /* @__PURE__ */ D(() => t(se).table !== !1), Ne = /* @__PURE__ */ D(() => t(Me) || t(se).tree === !0), De = /* @__PURE__ */ D(() => t(se).sheet !== !1 && (t(c) !== null || !t(Ne))), be = /* @__PURE__ */ D(() => ({
    sort: t(q),
    ...ll(t(N)),
    ...Object.fromEntries(Object.entries(t(z)).filter(([, S]) => S.length > 0))
  })), le = /* @__PURE__ */ D(() => t(z).kind?.length ? { kind: t(z).kind } : {}), he = /* @__PURE__ */ D(() => ({
    sort: "oldest",
    day: t(de)?.day,
    ...ll(t(N)),
    ...t(le)
  })), K = /* @__PURE__ */ D(() => t(N).on ? t(N).look : "plain"), xe = /* @__PURE__ */ D(() => t(me).map((S) => S.key)), W = /* @__PURE__ */ D(() => up(t(me))), Pe = /* @__PURE__ */ D(() => Hi(t(N)));
  Lt(() => {
    t(Pe), rn(() => {
      _(me, [], !0), t(
        R
        // it would bring back stacks that are gone
      )?.undo && _(R, null);
    });
  }), Lt(() => {
    t(be), rn(() => {
      _(ee, null);
    });
  });
  const Ce = /* @__PURE__ */ D(() => t(a) === "grid" ? `grid:${JSON.stringify(t(be))}` : `triage:${t(s)}:${JSON.stringify(t(c))}`), Ee = /* @__PURE__ */ D(() => t(se).rule === !1 || t(u).size === 0 ? [] : t(l).filter((S) => t(u).has(S.key)).map((S) => t(se).toRule(S, t(o))).filter((S) => S && Di(t(h)?.rules ?? [], S) !== "exclude")), Oe = /* @__PURE__ */ D(() => (t(h)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ue = rd();
  function Ge(S, Q = null) {
    const { text: Re, again: Je } = eh(S), gt = new Set(t(E)?.retries);
    Q && Je && gt.add(Q), _(E, { text: Re, retries: gt }, !0);
  }
  function Ze() {
    const { retries: S } = t(E);
    _(E, null);
    for (const Q of S) Q();
  }
  async function We(S, Q = null) {
    try {
      return t(E)?.retries.size || _(E, null), await S();
    } catch (Re) {
      return Ge(Re, Q), null;
    }
  }
  function ct(S, { undo: Q = null } = {}) {
    _(R, { text: S, undo: Q }, !0);
  }
  const mt = () => t(te)?.refresh();
  async function ht(S) {
    const Q = await S;
    return t(E)?.retries.has(mt) && _(E, null), Q;
  }
  function _t({ error: S, ...Q }) {
    return S && Ge(S, mt), Q;
  }
  const $e = ad(
    () => {
      _(m, !0), We(async () => {
        const S = t(c), Q = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: Re, value: Je } = await Ue(() => It.counts(S, Q));
        Re || (_(h, Je, !0), _(v, S, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function dt() {
    _(g, "loading");
    const S = await We(() => It.files());
    _(g, S, !0), _(x, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function rt(S = !1) {
    if (t(a) !== "triage" || !t(Me)) {
      _(l, [], !0);
      return;
    }
    _(k, !0);
    const Q = t(se).name === "source_folder" && t(o) ? { root: t(o) } : {};
    S && (Q.live = "1");
    const Re = await We(() => It.screen(t(se).name, Q));
    _(l, Re?.rows ?? [], !0), _(k, !1);
  }
  let ft = !1;
  Lt(() => {
    t(s), t(a), rn(() => {
      _(i, null), _(c, null), _(o, null), P(), t(a) === "triage" && (rt(), $e.now(), ft || (ft = !0, dt()));
    });
  }), Lt(() => {
    t(o), rn(() => {
      t(a) === "triage" && (P(), rt());
    });
  });
  async function nt() {
    await We(
      async () => {
        _(H, await It.facets(), !0);
      },
      nt
    );
  }
  En(nt), Lt(() => {
    if (!t(H)) return;
    const S = t(H).stacking?.levels ?? [];
    rn(() => {
      const Q = xv(t(N), S);
      Q !== t(N) && _(N, ol(Q), !0);
    });
  });
  function O(S, Q) {
    _(z, { ...t(z), [S]: Q }, !0);
  }
  function B(S) {
    if (t(se).sheet !== !1) {
      if (t(se).drill && !t(o)) {
        _(i, S.key, !0), _(
          c,
          {
            ...t(se).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, S.key, !0), $e();
        return;
      }
      _(i, S.key, !0), _(
        c,
        {
          ...t(se).toRule(S, t(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), $e();
    }
  }
  function fe(S, Q, Re) {
    const Je = new Set(t(u)), gt = !Je.has(S.key), ln = Re && t(d) !== null ? t(l).findIndex((At) => At.key === t(d)) : -1, [mn, Dt] = ln < 0 ? [Q, Q] : ln < Q ? [ln, Q] : [Q, ln];
    for (let At = mn; At <= Dt; At++)
      gt ? Je.add(t(l)[At].key) : Je.delete(t(l)[At].key);
    _(u, Je, !0), _(d, S.key, !0);
  }
  function P() {
    _(u, /* @__PURE__ */ new Set(), !0), _(d, null);
  }
  function re(S) {
    _(c, S, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), $e();
  }
  function ke(S = !1) {
    _(c, null), _(i, null), S && _(o, null), $e.now();
  }
  async function we() {
    _(
      x,
      !0
      // the distinct-content number now says so on its face
    ), hu(C), await rt(), $e.now();
  }
  async function Ie() {
    if (!t(c)) return;
    _(w, !0);
    const S = t(c).at === "end" ? void 0 : 0, Q = await We(() => It.addRule(
      {
        column: t(c).column,
        op: t(c).op,
        value: t(c).value,
        decision: t(c).decision ?? "exclude",
        note: `screen ${t(se).id} ${t(se).title}`
      },
      S
    ));
    _(w, !1), Q && (_(c, null), _(i, null), await we());
  }
  async function Z() {
    const S = t(Ee);
    if (!S.length) {
      P();
      return;
    }
    _(w, !0);
    for (const Q of S)
      if (!await We(() => It.addRule({
        column: Q.column,
        op: Q.op,
        value: Q.value,
        decision: "exclude",
        note: `screen ${t(se).id} ${t(se).title}`
      }))) break;
    _(w, !1), P(), _(c, null), _(i, null), await we();
  }
  async function Se(S) {
    if (!S || _o(t(Oe), S)) return;
    _(w, !0);
    const Q = await We(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${t(se).id} ${t(se).title}`
    }));
    _(w, !1), Q && await we();
  }
  const Xe = (S) => Se(Ii(S.p ?? "")), Be = (S) => Se(S.key);
  async function Le(S) {
    _(w, !0), await We(() => It.deleteRule(S.id)), _(w, !1), await we();
  }
  async function je(S, Q) {
    _(w, !0), await We(() => It.moveRule(S.id, Q)), _(w, !1), await we();
  }
  async function He() {
    await We(async () => {
      _(H, await It.facets(), !0);
    });
  }
  async function Qe(S, Q) {
    const Re = await We(() => It.override(S.s, Q));
    return Re ? (_(x, !0), $e(), Re.decision) : S.o ?? null;
  }
  async function et(S) {
    if (t(a) !== "grid") return It.page(t(c), S);
    const Q = t(Ce), Re = S ? 1e3 : 200, Je = await ht(It.photos({ limit: Re, ...t(be), ...S || {} }));
    return t(me).length && Q === t(Ce) && _(me, ip(t(me), Je.photos.map(Wr)), !0), Je;
  }
  const at = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Te(S, Q, Re, Je = !1) {
    if (t(a) === "grid") {
      if (t(ce) && !t(de)) {
        if (Je && t(ee) !== null) {
          const gt = t(ie)?.itemsBetween(t(ee), Re) ?? [];
          _(me, Ms(t(me), gt.map(Wr), !tt(S)), !0);
        } else
          _(me, gl(t(me), Wr(S)), !0);
        _(ee, Re, !0);
        return;
      }
      Ye(S, Q, Re);
      return;
    }
    We(() => It.revealOrigin(S.id));
  }
  function Ye(S, Q, Re) {
    _(
      U,
      {
        name: S.k ?? null,
        frames: at(S),
        cover: S.id,
        origin: Q && Zp(Q),
        prints: Q ? Qp(Q) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const tt = (S) => t(me).some((Q) => Q.key === rs(S));
  function wt(S, Q) {
    ve = {
      from: t(me),
      adding: S === null || !tt(S)
    }, Q !== null && _(ee, Q, !0);
  }
  function bt(S) {
    _(me, Ms(ve.from, S.map(Wr), ve.adding), !0);
  }
  function Ut() {
    ve = null;
  }
  function Wt() {
    _(me, [], !0), _(ee, null);
  }
  function sn() {
    const S = t(me);
    Wt(), !(S.length < 2) && ct("Selection cleared", {
      undo: () => {
        _(ce, !0), _(me, S, !0);
      }
    });
  }
  function Ct(S, Q) {
    _(ce, !0), _(me, gl(t(me), Wr(S)), !0), _(ee, Q, !0);
  }
  async function Ot(S, Q = !1) {
    const Re = t(Ce), { from: Je, items: gt } = await t(ie)?.dayAround(S) ?? { from: S, items: [] };
    !gt.length || Re !== t(Ce) || (_(ce, !0), _(me, Ms(t(me), gt.map(Wr), Q || !gt.every(tt)), !0), _(ee, Je, !0));
  }
  function Mt(S, Q, Re) {
    Re || t(ce) ? Ot(Q) : S && un({ day: S }, Q);
  }
  const Tt = /* @__PURE__ */ D(() => t(U) !== null && Ps(t(U).at, -1, t(ye).count, t(ye).exhausted) !== null), ne = /* @__PURE__ */ D(() => t(U) !== null && Ps(t(U).at, 1, t(ye).count, t(ye).exhausted) !== null), ze = 120;
  let qe = !1, vt = 0;
  async function Bt(S, Q = !1) {
    const Re = performance.now();
    if (!t(U) || qe || Q && Re - vt < ze) return;
    const Je = Ps(t(U).at, S, t(ye).count, t(ye).exhausted);
    if (Je !== null) {
      vt = Re, qe = !0;
      try {
        const gt = await t(te)?.walkTo(Je);
        if (!gt || !t(U)) return;
        Ye(gt.item, gt.tile, Je), t(U).still = !0;
      } finally {
        qe = !1;
      }
    }
  }
  Lt(() => {
    const S = t(U)?.at;
    if (S === void 0) return;
    const Q = setTimeout(
      () => {
        for (const Re of [S + 1, S - 1]) {
          const Je = Re >= 0 && Re < t(ye).count ? t(te)?.tileAt(Re)?.item : null;
          Je && (new Image().src = `/d/${Je.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Q);
  });
  async function on() {
    const S = t(U)?.at ?? null;
    _(U, null), await Ar(), S !== null && t(te)?.focusTile(S);
  }
  function Mn(S) {
    We(() => It.revealPhoto(S.id));
  }
  let Cn = /* @__PURE__ */ X(!1);
  async function M(S) {
    if (t(Cn)) return !1;
    _(Cn, !0);
    try {
      return await We(async () => (await It.fixStack(S), !0)) ? (t(
        de
        // hidden, so it waits until it is shown
      ) && t(ie)?.refresh(), await t(te)?.refresh(), !0) : !1;
    } finally {
      _(Cn, !1);
    }
  }
  async function F(S, Q) {
    const { frames: Re, cover: Je, taken: gt } = t(U), ln = S === "cover" ? sh(Re, Q) : S === "remove" ? oh(Q) : lh(Re, gt);
    if (!await M(ln) || (ct(S === "reset" && Re.length === 1 ? "Put back in its stack" : Y[S]), !t(U))) return;
    const mn = S === "remove" ? Re.filter((Ln) => Ln.id !== Q.id) : Re, Dt = S === "cover" ? Q : mn.find((Ln) => Ln.id === Je) ?? mn[0], At = await t(te)?.indexOf(Dt.id) ?? -1;
    if (!t(U)) return;
    if (At < 0) {
      _(U, null);
      return;
    }
    const { item: _n, tile: yr } = t(te).tileAt(At);
    Ye(_n, yr, At), t(U).still = !0, t(U).taken = S === "remove" ? [...gt, Q.s] : S === "reset" ? [] : gt;
  }
  const Y = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function G() {
    const [S] = t(me)[0].ids, { photos: Q } = t(W);
    if (!await M(ah(t(me)))) return;
    Wt(), ct(`Stacked ${ot(Q)} photos`);
    const Re = await t(ie)?.indexOf(S) ?? -1;
    Re >= 0 && t(ie).flash(Re);
  }
  function ue(S, Q, Re, Je, gt) {
    _(Ae, { item: S, tile: Q, at: Re, x: Je, y: gt }, !0);
  }
  function _e() {
    const S = t(Ae)?.at ?? null;
    _(Ae, null), S !== null && t(te)?.focusTile(S);
  }
  function Ke({ item: S, tile: Q, at: Re }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ye(S, Q, Re)
      },
      ...t(de) ? [] : [
        {
          label: "Same day",
          run: () => un({ photo: S.id }, Re)
        }
      ],
      { label: "Show in folder", run: () => Mn(S) },
      ...t(de) ? [] : [
        {
          label: tt(S) ? "Deselect" : "Select",
          run: () => Ct(S, Re)
        }
      ],
      ...!t(de) && t(I) && t($) !== "off" ? [{ label: "Select whole day", run: () => Ot(Re, !0) }] : []
    ];
  }
  const xt = (S) => It.day({ photo: S, ...t(le) }).catch(() => null), qt = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function Ht(S, Q) {
    const Re = await We(() => It.day({ ...S, ...t(le) }), Q);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let Gt = null;
  async function un(S, Q) {
    const Re = await Ht(S, () => un(S, Q));
    if (!Re || t(de)) return;
    const Je = S.photo ?? null;
    _(U, null), Gt = Q, history.pushState({ photo: Je, entered: !0 }, "", qt(Re.day)), _(de, { ...Re, photo: Je }, !0);
  }
  async function wr(S) {
    const Q = await Ht({ day: S }, () => wr(S));
    !Q || !t(de) || (history.replaceState({ ...history.state, photo: null }, "", qt(Q.day)), _(de, { ...Q, photo: null }, !0));
  }
  function da() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", qt(null)), pt();
  }
  async function pt() {
    _(U, null), _(Ae, null), t(de) && (_(de, null), await Ar(), Gt !== null && t(ie)?.flash(Gt), Gt = null);
  }
  async function Xt() {
    const S = new URLSearchParams(location.search).get("day"), Q = S ? await Ht({ day: S }, Xt) : null;
    if (!Q) {
      pt();
      return;
    }
    _(U, null), _(Ae, null), _(de, { ...Q, photo: history.state?.photo ?? null }, !0);
  }
  En(Xt), Lt(() => {
    const S = t(de)?.photo, Q = t(ge);
    !S || !Q || rn(async () => {
      const Re = await Q.indexOf(S);
      Re < 0 || t(de)?.photo !== S || (await Q.walkTo(Re), Q.flash(Re));
    });
  });
  const La = (S) => ht(It.photos({ limit: 500, ...t(he), ...S || {} }));
  async function Na() {
    const { photos: S } = t(W);
    try {
      await navigator.clipboard.writeText(fp(
        {
          stacking: t(N),
          sort: t(q),
          filters: t(z)
        },
        t(me)
      )), ct(`Copied the ${S === 1 ? "id" : "ids"} of ${ot(S)} ${S === 1 ? "photo" : "photos"}`);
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
  function Yi(S) {
    S.key !== "Escape" || t(a) !== "grid" || t(U) || t(Ae) || document.querySelector(".popover") || (t(de) ? da() : t(me).length ? sn() : _(ce, !1));
  }
  Lt(() => {
    document.title = t(de) ? `${Er(t(de).day)} · Photos` : t(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var yo = t1();
  yt("popstate", an, Xt), yt("keydown", an, Yi, !0);
  var xo = Ve(yo);
  {
    var Ui = (S) => {
      {
        let Q = /* @__PURE__ */ D(() => t(I) ? t($) : null), Re = /* @__PURE__ */ D(() => t(N).on && t(me).length > 1 ? G : null);
        Zv(S, {
          get facets() {
            return t(H);
          },
          get filters() {
            return t(z);
          },
          get sort() {
            return t(q);
          },
          get dates() {
            return t(Q);
          },
          get stacking() {
            return t(N);
          },
          get total() {
            return t(ye).total;
          },
          get tiles() {
            return t(ye).tiles;
          },
          get stacked() {
            return t(ye).stacked;
          },
          get loading() {
            return t(ye).loading;
          },
          get day() {
            return t(de);
          },
          onday: wr,
          onleaveday: da,
          get selecting() {
            return t(ce);
          },
          get selectedTally() {
            return t(W);
          },
          onfilter: O,
          onsort: (Je) => _(q, Je, !0),
          ondates: (Je) => _($, dd(Je), !0),
          onstack: (Je) => _(N, ol(Je), !0),
          onclear: () => _(z, {}, !0),
          onselecting: (Je) => {
            _(ce, Je, !0), Je || sn();
          },
          oncopy: Na,
          get onstackthese() {
            return t(Re);
          },
          get fixing() {
            return t(Cn);
          },
          ondeselect: sn,
          ontriage: () => _(a, "triage")
        });
      }
    };
    V(xo, (S) => {
      t(a) === "grid" && S(Ui);
    });
  }
  var ko = p(xo, 2);
  {
    var Wi = (S) => {
      Ig(S, {});
    };
    V(ko, (S) => {
      r && S(Wi);
    });
  }
  var ds = p(ko, 2);
  let So;
  var Eo = f(ds);
  {
    var Gi = (S) => {
      var Q = Yg(), Re = f(Q), Je = p(Re, 4);
      lt(Je, 21, () => rl, Wn, (nn, bn, Qn) => {
        var Nt = Dg();
        let wn;
        var qn = f(Nt), ur = f(qn), Qt = p(qn, 1, !0);
        j(() => {
          wn = Fe(Nt, 1, "nav svelte-1n46o8q", null, wn, { on: Qn === t(s) }), pe(Nt, "aria-current", Qn === t(s) ? "page" : void 0), L(ur, t(bn).id), L(Qt, t(bn).title);
        }), J("click", Nt, () => _(s, Qn, !0)), y(nn, Nt);
      });
      var gt = p(Je, 2);
      {
        var ln = (nn) => {
          var bn = jg(), Qn = f(bn);
          j(() => L(Qn, t(se).picker)), y(nn, bn);
        };
        V(gt, (nn) => {
          t(se).picker && nn(ln);
        });
      }
      var mn = p(gt, 2);
      {
        var Dt = (nn) => {
          var bn = Kg(), Qn = Ve(bn);
          {
            var Nt = (Qt) => {
              var dn = qg(), fn = f(dn);
              {
                var Hn = (er) => {
                  var tr = zg(), vn = Ve(tr), nr = /* @__PURE__ */ D(() => ke.bind(null, !0)), fa = p(vn, 2), va = f(fa);
                  j(() => L(va, `in ${t(o) ?? ""}`)), J("click", vn, function(...ha) {
                    t(nr)?.apply(this, ha);
                  }), y(er, tr);
                }, $n = (er) => {
                  var tr = Bg(), vn = Ve(tr), nr = f(vn), fa = p(vn, 2);
                  {
                    var va = (ha) => {
                      var sc = Fg();
                      y(ha, sc);
                    };
                    V(fa, (ha) => {
                      t(l)[0]?.scope === "whole inventory" && ha(va);
                    });
                  }
                  j(() => L(nr, t(se).relive)), J("click", vn, () => rt(!0)), y(er, tr);
                };
                V(fn, (er) => {
                  t(se).drill && t(o) ? er(Hn) : er($n, -1);
                });
              }
              y(Qt, dn);
            };
            V(Qn, (Qt) => {
              (t(se).drill && t(o) || t(se).relive) && Qt(Nt);
            });
          }
          var wn = p(Qn, 2);
          {
            var qn = (Qt) => {
              var dn = Hg();
              y(Qt, dn);
            };
            V(wn, (Qt) => {
              t(k) && Qt(qn);
            });
          }
          var ur = p(wn, 2);
          {
            let Qt = /* @__PURE__ */ D(() => t(h)?.rules ?? []);
            ug(ur, {
              get rows() {
                return t(l);
              },
              get screen() {
                return t(se);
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
              onpick: B,
              oncheck: fe
            });
          }
          y(nn, bn);
        };
        V(mn, (nn) => {
          t(Me) && nn(Dt);
        });
      }
      var At = p(mn, 2);
      {
        var _n = (nn) => {
          Mg(nn, {
            get root() {
              return la;
            },
            get version() {
              return t(C);
            },
            get excludedDirs() {
              return t(Oe);
            },
            get picked() {
              return t(i);
            },
            get busy() {
              return t(w);
            },
            onload: (bn) => We(() => It.tree(bn)),
            onpick: B,
            onexclude: Be
          });
        };
        V(At, (nn) => {
          t(se).tree && nn(_n);
        });
      }
      var yr = p(At, 2);
      {
        let nn = /* @__PURE__ */ D(() => t(h)?.rules ?? []), bn = /* @__PURE__ */ D(() => t(h)?.unmatched ?? null);
        lp(yr, {
          get rules() {
            return t(nn);
          },
          get unmatched() {
            return t(bn);
          },
          get busy() {
            return t(w);
          },
          ondelete: Le,
          onmove: je
        });
      }
      var Ln = p(yr, 2);
      Qh(Ln, { oncomplete: He }), J("click", Re, () => _(a, "grid")), y(S, Q);
    };
    V(Eo, (S) => {
      t(a) === "triage" && S(Gi);
    });
  }
  var Xi = p(Eo, 2), Mo = f(Xi);
  {
    var Vi = (S) => {
      var Q = Jg(), Re = Ve(Q), Je = f(Re), gt = p(Re, 2), ln = f(gt), mn = p(gt, 2);
      iv(mn, {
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
        onfiles: dt
      });
      var Dt = p(mn, 2);
      {
        var At = (Nt) => {
          qh(Nt, {});
        };
        V(Dt, (Nt) => {
          t(se).name === "dimensions" && Nt(At);
        });
      }
      var _n = p(Dt, 2);
      {
        var yr = (Nt) => {
          var wn = Ug(), qn = f(wn), ur = f(qn), Qt = p(qn, 2), dn = f(Qt);
          {
            var fn = (vn) => {
              var nr = $t("Already excluded.");
              y(vn, nr);
            }, Hn = (vn) => {
              var nr = $t();
              j(
                (fa, va) => L(nr, `Saves ${fa ?? ""} exclude ${t(Ee).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${va ?? ""}`),
                [
                  () => ot(t(Ee).length),
                  () => t(Ee).length < t(u).size ? ` ${ot(t(u).size - t(Ee).length)} already excluded.` : ""
                ]
              ), y(vn, nr);
            };
            V(dn, (vn) => {
              t(Ee).length ? vn(Hn, -1) : vn(fn);
            });
          }
          var $n = p(Qt, 2), er = f($n), tr = p($n, 2);
          j(
            (vn, nr) => {
              L(ur, `${vn ?? ""} ticked`), $n.disabled = t(w) || !t(Ee).length, L(er, nr), tr.disabled = t(w);
            },
            [
              () => ot(t(u).size),
              () => t(w) ? "Saving…" : `Exclude ${ot(t(Ee).length)}`
            ]
          ), J("click", $n, Z), J("click", tr, P), y(Nt, wn);
        };
        V(_n, (Nt) => {
          t(u).size && Nt(yr);
        });
      }
      var Ln = p(_n, 2);
      {
        let Nt = /* @__PURE__ */ D(() => t(v) === t(c) ? t(h) : null);
        np(Ln, {
          get candidate() {
            return t(c);
          },
          get screen() {
            return t(se);
          },
          get saving() {
            return t(w);
          },
          get counts() {
            return t(Nt);
          },
          get busy() {
            return t(m);
          },
          onedit: re,
          onconfirm: Ie,
          onclear: ke
        });
      }
      var nn = p(Ln, 2);
      {
        var bn = (Nt) => {
          var wn = Wg(), qn = f(wn), ur = f(qn);
          {
            var Qt = (fn) => {
              var Hn = $t("No kept files match.");
              y(fn, Hn);
            }, dn = (fn) => {
              var Hn = $t();
              j(($n) => L(Hn, `${$n ?? ""} files${t(T).loading ? " · loading…" : ""}`), [() => ot(t(T).total ?? t(T).count)]), y(fn, Hn);
            };
            V(ur, (fn) => {
              t(T).exhausted && !t(T).count ? fn(Qt) : fn(dn, -1);
            });
          }
          y(Nt, wn);
        }, Qn = (Nt) => {
          var wn = Vg(), qn = f(wn);
          {
            var ur = (dn) => {
              var fn = Gg();
              y(dn, fn);
            }, Qt = (dn) => {
              var fn = Xg(), Hn = Ve(fn), $n = f(Hn), er = p(Hn, 2), tr = f(er);
              j(() => {
                L($n, `${t(se).prompt ?? ""} on the left`), L(tr, `Its files appear here${t(se).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(dn, fn);
            };
            V(qn, (dn) => {
              t(se).sheet === !1 ? dn(ur) : dn(Qt, -1);
            });
          }
          y(Nt, wn);
        };
        V(nn, (Nt) => {
          t(De) ? Nt(bn) : Nt(Qn, -1);
        });
      }
      j(() => {
        L(Je, t(se).title), L(ln, t(se).blurb);
      }), y(S, Q);
    };
    V(Mo, (S) => {
      t(a) === "triage" && S(Vi);
    });
  }
  var To = p(Mo, 2);
  {
    var Ji = (S) => {
      var Q = Jn(), Re = Ve(Q);
      qs(Re, () => t(a), (Je) => {
        {
          let gt = /* @__PURE__ */ D(() => t(a) === "grid" ? null : t(h)?.page_paths ?? null), ln = /* @__PURE__ */ D(() => t(a) === "triage"), mn = /* @__PURE__ */ D(() => t(a) === "grid" && t(ce)), Dt = /* @__PURE__ */ D(() => t(a) === "grid" ? t(K) : "plain"), At = /* @__PURE__ */ D(() => !t(de)), _n = /* @__PURE__ */ D(() => t(a) === "grid" && t(I) ? t(q) : null), yr = /* @__PURE__ */ D(() => t(a) === "grid" ? ue : null);
          gn(
            Tl(Je, {
              get key() {
                return t(Ce);
              },
              fetchPage: et,
              get total() {
                return t(gt);
              },
              get triage() {
                return t(ln);
              },
              get excludedDirs() {
                return t(Oe);
              },
              get selecting() {
                return t(mn);
              },
              get selectedKeys() {
                return t(xe);
              },
              get look() {
                return t(Dt);
              },
              get active() {
                return t(At);
              },
              get dated() {
                return t(_n);
              },
              get dates() {
                return t($);
              },
              onDay: Mt,
              get onMenu() {
                return t(yr);
              },
              onActivate: Te,
              onOverride: Qe,
              onExcludeFolder: Xe,
              onSweepStart: wt,
              onSweepMove: bt,
              onSweepEnd: Ut,
              onState: (Ln) => _(T, { ...t(T), ..._t(Ln) }, !0)
            }),
            (Ln) => _(ie, Ln, !0),
            () => t(ie)
          );
        }
      }), y(S, Q);
    };
    V(To, (S) => {
      (t(De) || t(a) === "grid") && S(Ji);
    });
  }
  var Ao = p(To, 2);
  {
    var Zi = (S) => {
      var Q = e1(), Re = f(Q);
      {
        var Je = (Dt) => {
          var At = Zg(), _n = p(Ve(At), 2);
          J("click", _n, da), y(Dt, At);
        }, gt = (Dt) => {
          var At = Qg(), _n = p(Ve(At), 2);
          J("click", _n, () => _(z, {}, !0)), y(Dt, At);
        }, ln = /* @__PURE__ */ D(() => Object.values(t(z)).some((Dt) => Dt.length)), mn = (Dt) => {
          var At = $g(), _n = p(Ve(At), 2);
          J("click", _n, () => location.assign("/add")), y(Dt, At);
        };
        V(Re, (Dt) => {
          t(de) ? Dt(Je) : t(ln) ? Dt(gt, 1) : Dt(mn, -1);
        });
      }
      y(S, Q);
    };
    V(Ao, (S) => {
      t(a) === "grid" && t(ye).total === 0 && !t(ye).loading && S(Zi);
    });
  }
  var Qi = p(Ao, 2);
  {
    var $i = (S) => {
      {
        let Q = /* @__PURE__ */ D(() => JSON.stringify(t(he)));
        gn(
          Tl(S, {
            get key() {
              return t(Q);
            },
            fetchPage: La,
            get look() {
              return t(K);
            },
            onMenu: ue,
            onActivate: Te,
            onState: (Re) => _(ae, { ...t(ae), ..._t(Re) }, !0)
          }),
          (Re) => _(ge, Re, !0),
          () => t(ge)
        );
      }
    };
    V(Qi, (S) => {
      t(de) && S($i);
    });
  }
  var Ro = p(ds, 2);
  {
    var ec = (S) => {
      {
        let Q = /* @__PURE__ */ D(() => t(de) ? null : (Re) => un({ photo: Re }, t(U).at));
        Dh(S, {
          get frames() {
            return t(U).frames;
          },
          get cover() {
            return t(U).cover;
          },
          get origin() {
            return t(U).origin;
          },
          get prints() {
            return t(U).prints;
          },
          get name() {
            return t(U).name;
          },
          get still() {
            return t(U).still;
          },
          get fixing() {
            return t(Cn);
          },
          onfix: F,
          caption: xt,
          get onsameday() {
            return t(Q);
          },
          get back() {
            return t(Tt);
          },
          get forward() {
            return t(ne);
          },
          onstep: Bt,
          onreveal: Mn,
          onclose: on
        });
      }
    };
    V(Ro, (S) => {
      t(U) && S(ec);
    });
  }
  var Po = p(Ro, 2);
  {
    var tc = (S) => {
      {
        let Q = /* @__PURE__ */ D(() => Ke(t(Ae)));
        Si(S, {
          get x() {
            return t(Ae).x;
          },
          get y() {
            return t(Ae).y;
          },
          get items() {
            return t(Q);
          },
          onclose: _e
        });
      }
    };
    V(Po, (S) => {
      t(Ae) && S(tc);
    });
  }
  var Co = p(Po, 2);
  let Lo;
  var No = f(Co);
  {
    var nc = (S) => {
      {
        let Q = /* @__PURE__ */ D(() => t(E)?.text), Re = /* @__PURE__ */ D(() => t(E)?.retries.size ? { label: "Try again", run: Ze } : null);
        Al(S, {
          error: !0,
          get text() {
            return t(Q);
          },
          get action() {
            return t(Re);
          },
          onclose: () => _(E, null)
        });
      }
    };
    V(No, (S) => {
      t(E) && S(nc);
    });
  }
  var rc = p(No, 2);
  {
    var ac = (S) => {
      var Q = Jn(), Re = Ve(Q);
      qs(Re, () => t(R), (Je) => {
        {
          let gt = /* @__PURE__ */ D(() => t(R)?.text), ln = /* @__PURE__ */ D(() => t(R)?.undo ? { label: "Undo", run: t(R).undo } : null);
          Al(Je, {
            get text() {
              return t(gt);
            },
            get action() {
              return t(ln);
            },
            onclose: () => _(R, null)
          });
        }
      }), y(S, Q);
    };
    V(rc, (S) => {
      t(R) && S(ac);
    });
  }
  j(() => {
    So = Fe(ds, 1, "shell", null, So, { bare: t(a) === "grid" }), Lo = Fe(Co, 1, "status", null, Lo, {
      beside: t(a) === "triage",
      above: t(a) === "grid" && (t(U) || t(ce) && !t(de))
    });
  }), y(e, yo), St();
}
Pt(["click"]);
af();
go();
Nu(location.pathname === "/add" ? rv : n1, { target: document.getElementById("app") });
