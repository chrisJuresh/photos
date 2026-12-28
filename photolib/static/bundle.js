var Wo = Array.isArray, Wc = Array.prototype.indexOf, Ts = Array.prototype.includes, Ys = Array.from, Gc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Vc = Object.getOwnPropertyDescriptors, Xc = Object.prototype, Zc = Array.prototype, ki = Object.getPrototypeOf, _l = Object.isExtensible;
function Jc(e) {
  return typeof e == "function";
}
const yt = () => {
};
function Qc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Si() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Go(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function $r(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const dn = 2, Sa = 4, Us = 8, Mi = 1 << 24, Kn = 16, Vn = 32, Rr = 64, yo = 128, Gn = 512, en = 1024, tn = 2048, rr = 4096, kn = 8192, Nn = 16384, oa = 32768, xo = 1 << 25, zr = 65536, As = 1 << 17, $c = 1 << 18, Pa = 1 << 19, eu = 1 << 20, gr = 1 << 25, aa = 65536, Rs = 1 << 21, ya = 1 << 22, Dr = 1 << 23, ea = Symbol("$state"), tu = Symbol("legacy props"), nu = Symbol(""), Ei = Symbol("attributes"), ko = Symbol("class"), So = Symbol("style"), Mo = Symbol("text"), xs = Symbol("form reset"), ss = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ru = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function au(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function su() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ou(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function lu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function iu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function cu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function uu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function du(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function fu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function hu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function vu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function gu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const pu = 1, mu = 2, Ti = 4, _u = 8, bu = 16, wu = 1, yu = 4, xu = 8, ku = 16, Su = 1, Mu = 2, Eu = 4, Ai = 1, Tu = 2, Qt = Symbol("uninitialized"), Au = "http://www.w3.org/1999/xhtml";
function Ru() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function zu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Pu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ri(e) {
  return e === this.v;
}
function Cu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function zi(e) {
  return !Cu(e, this.v);
}
let gn = null;
function Ma(e) {
  gn = e;
}
function Mt(e, t = !1, r) {
  gn = {
    p: gn,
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
    gn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Zi(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, gn = t.p, e ?? /** @type {T} */
  {};
}
function Pi() {
  return !0;
}
let Zr = [];
function Ci() {
  var e = Zr;
  Zr = [], Qc(e);
}
function er(e) {
  if (Zr.length === 0 && !$a) {
    var t = Zr;
    queueMicrotask(() => {
      t === Zr && Ci();
    });
  }
  Zr.push(e);
}
function Ou() {
  for (; Zr.length > 0; )
    Ci();
}
function Oi(e) {
  var t = vt;
  if (t === null)
    return bt.f |= Dr, e;
  if ((t.f & oa) === 0 && (t.f & Sa) === 0)
    throw e;
  Fr(e, t);
}
function Fr(e, t) {
  if (!(t !== null && (t.f & Nn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & yo) !== 0) {
        if ((t.f & oa) === 0)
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
const Lu = -7169;
function Kt(e, t) {
  e.f = e.f & Lu | t;
}
function Vo(e) {
  (e.f & Gn) !== 0 || e.deps === null ? Kt(e, en) : Kt(e, rr);
}
function Li(e) {
  if (e !== null)
    for (const t of e)
      (t.f & dn) === 0 || (t.f & aa) === 0 || (t.f ^= aa, Li(
        /** @type {Derived} */
        t.deps
      ));
}
function Ni(e, t, r) {
  (e.f & tn) !== 0 ? t.add(e) : (e.f & rr) !== 0 && r.add(e), Li(e.deps), Kt(e, en);
}
let gs = !1;
function Nu(e) {
  var t = gs;
  try {
    return gs = !1, [e(), gs];
  } finally {
    gs = t;
  }
}
function Ii(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, er(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let bl = !1;
function Iu() {
  bl || (bl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[xs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Fu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  is(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function _r(e) {
  var t = bt, r = vt;
  Xn(null), mr(null);
  try {
    return e();
  } finally {
    Xn(t), mr(r);
  }
}
function Du(e, t, r, a = r) {
  e.addEventListener(t, () => _r(r));
  const s = (
    /** @type {any} */
    e[xs]
  );
  s ? e[xs] = () => {
    s(), a(!0);
  } : e[xs] = () => a(!0), Iu();
}
function Fi(e) {
  let t = 0, r = sa(0), a;
  return () => {
    Qo() && (n(r), Ks(() => (t === 0 && (a = $t(() => e(() => es(r)))), t += 1, () => {
      er(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, es(r));
      });
    })));
  };
}
var ju = zr | Pa;
function Bu(e, t, r, a) {
  new qu(e, t, r, a);
}
class qu {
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
  #_ = Fi(() => (this.#d = sa(this.#g), () => {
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
      l.b = this, l.f |= yo, a(o);
    }, this.parent = /** @type {Effect} */
    vt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Oa(() => {
      this.#h();
    }, ju);
  }
  #m() {
    try {
      this.#o = Yn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    er(s), r && (this.#i = Yn(() => {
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
        Pu();
        return;
      }
      r = !0, a && gu(), this.#i !== null && na(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Fr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Yn(() => t(this.#e)), er(() => {
      var r = this.#s = document.createDocumentFragment(), a = Tr();
      r.append(a), this.#o = this.#v(() => Yn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, na(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ht
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Yn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        el(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Yn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          ht
        );
    } catch (r) {
      this.error(r);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Ni(t, this.#f, this.#p);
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
    var r = vt, a = bt, s = gn;
    mr(this.#a), Xn(this.#a), Ma(this.#a.ctx);
    try {
      return jr.ensure(), t();
    } catch (o) {
      return Oi(o), null;
    } finally {
      mr(r), Xn(a), Ma(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && na(this.#r, () => {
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
  update_pending_count(t, r) {
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, er(() => {
      this.#u = !1, this.#d && Ea(this.#d, this.#g);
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
    ht?.is_fork ? (this.#o && ht.skip_effect(this.#o), this.#r && ht.skip_effect(this.#r), this.#i && ht.skip_effect(this.#i), ht.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Rn(this.#o), this.#o = null), this.#r && (Rn(this.#r), this.#r = null), this.#i && (Rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Yn(() => {
            var i = (
              /** @type {Effect} */
              vt
            );
            i.b = this, i.f |= yo, r(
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
    er(() => {
      var s;
      try {
        s = this.transform_error(t);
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
function Hu(e, t, r, a) {
  const s = ns;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    vt
  ), c = Yu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (_) {
        Fr(_, i);
      }
      zs();
    }
  }
  var v = Di();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ Uu(g))).then(d).catch((g) => Fr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), f(), zs();
  }) : f();
}
function Yu() {
  var e = (
    /** @type {Effect} */
    vt
  ), t = bt, r = gn, a = (
    /** @type {Batch} */
    ht
  );
  return function(o = !0) {
    mr(e), Xn(t), Ma(r), o && (e.f & Nn) === 0 && (a?.activate(), a?.apply());
  };
}
function zs(e = !0) {
  mr(null), Xn(null), Ma(null), e && ht?.deactivate();
}
function Di() {
  var e = (
    /** @type {Effect} */
    vt
  ), t = e.b, r = (
    /** @type {Batch} */
    ht
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function ns(e) {
  var t = dn | tn;
  return vt !== null && (vt.f |= Pa), {
    ctx: gn,
    deps: null,
    effects: null,
    equals: Ri,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Qt
    ),
    wv: 0,
    parent: vt,
    ac: null
  };
}
const Va = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Uu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    vt
  );
  a === null && su();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = sa(
    /** @type {V} */
    Qt
  ), l = !bt, i = /* @__PURE__ */ new Set();
  return od(() => {
    var c = (
      /** @type {Effect} */
      vt
    ), u = Si();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== ss && u.reject(g);
      }).finally(zs);
    } catch (g) {
      u.reject(g), zs();
    }
    var d = (
      /** @type {Batch} */
      ht
    );
    if (l) {
      if ((c.f & oa) !== 0)
        var v = Di();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Va);
      else
        for (const g of i.values())
          g.reject(Va);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const f = (g, _ = void 0) => {
      v?.(), i.delete(u), _ !== Va && (d.activate(), _ ? (o.f |= Dr, Ea(o, _)) : ((o.f & Dr) !== 0 && (o.f ^= Dr), Ea(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), is(() => {
    for (const c of i)
      c.reject(Va);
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
function N(e) {
  const t = /* @__PURE__ */ ns(e);
  return tc(t), t;
}
// @__NO_SIDE_EFFECTS__
function os(e) {
  const t = /* @__PURE__ */ ns(e);
  return t.equals = zi, t;
}
function Ku(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Rn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Xo(e) {
  var t, r = vt, a = e.parent;
  if (!Pr && a !== null && e.v !== Qt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Nn | kn)) !== 0)
    return Ru(), e.v;
  mr(a);
  try {
    e.f &= ~aa, Ku(e), t = sc(e);
  } finally {
    mr(r);
  }
  return t;
}
function ji(e) {
  var t = Xo(e);
  if (!e.equals(t) && (e.wv = rc(), (!ht?.is_fork || e.deps === null) && (ht !== null ? (ht.capture(e, t, !0), Eo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Kt(e, en);
    return;
  }
  Pr || (tr !== null ? (Qo() || ht?.is_fork) && tr.set(e, t) : Vo(e));
}
function Wu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && _r(() => {
        t.ac.abort(ss), t.ac = null;
      }), t.fn !== null && (t.teardown = yt), rs(t, 0), $o(t));
}
function Bi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ta(t);
}
let Qs = null, ha = null, ht = null, Eo = null, tr = null, To = null, $a = !1, $s = !1, _a = null, ks = null;
var wl = 0;
let Gu = 1;
class jr {
  id = Gu++;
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
    ha === null ? Qs = ha = this : (ha.#t = this, this.#n = ha), ha = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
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
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#p.delete(t);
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
        Kt(s, tn), r(s);
      for (s of a.m)
        Kt(s, rr), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, wl++ > 1e3 && (this.#v(), Xu());
    for (const c of this.#c)
      this.#u.delete(c), Kt(c, tn), this.schedule(c);
    for (const c of this.#u)
      Kt(c, rr), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = _a = [], a = [], s = ks = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Yi(c), this.#_() || this.discard(), u;
      }
    if (ht = null, s.length > 0) {
      var o = jr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (_a = null, ks = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        Hi(c, u);
      s.length > 0 && /** @type {unknown} */
      ht.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Eo = this, yl(a), yl(r), Eo = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ht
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
  #y(t, r, a) {
    t.f ^= en;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Vn | Rr)) !== 0, i = l && (o & en) !== 0, c = i || (o & kn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= en : (o & Sa) !== 0 ? r.push(s) : cs(s) && ((o & Kn) !== 0 && this.#u.add(s), Ta(s));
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
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#n;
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
      if (s !== null && !((a.f & dn) !== 0 && (a.f & (tn | rr)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & dn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ya | Kn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Kt(l, tn), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), ht = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      Ni(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Qt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Dr) === 0 && (this.current.set(t, [r, a]), tr?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ht = this;
  }
  deactivate() {
    ht = null, tr = null;
  }
  flush() {
    try {
      $s = !0, ht = this, this.#m();
    } finally {
      wl = 0, To = null, _a = null, ks = null, $s = !1, ht = null, tr = null, ta.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Va);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let v = Qs; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [f, [g, _]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (t && g !== a)
            v.current.set(f, [g, _]);
          else
            continue;
        }
        r.push(f);
      }
      if (t)
        for (const [f, g] of this.async_deriveds) {
          const _ = v.async_deriveds.get(f);
          _ && g.promise.then(_.resolve).catch(_.reject);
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
            for (const f of this.#p)
              v.unskip_effect(f, (g) => {
                (g.f & (Kn | ya)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            qi(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const _ = this.current.get(f);
            return _ ? _[0] !== g[0] || _[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (Nn | kn | As)) === 0 && Zo(f, u, i) && ((f.f & (ya | Kn)) !== 0 ? (Kt(f, tn), v.schedule(f)) : v.#c.add(f));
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
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#r.get(r) ?? 0;
      a === 1 ? this.#r.delete(r) : this.#r.set(r, a - 1);
    }
    this.#d || (this.#d = !0, er(() => {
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
    return (this.#i ??= Si()).promise;
  }
  static ensure() {
    if (ht === null) {
      const t = ht = new jr();
      !$s && !$a && er(() => {
        t.#e || t.flush();
      });
    }
    return ht;
  }
  apply() {
    {
      tr = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (To = t, t.b?.is_pending && (t.f & (Sa | Us | Mi)) !== 0 && (t.f & oa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (_a !== null && r === vt && (bt === null || (bt.f & dn) === 0))
        return;
      if ((a & (Rr | Vn)) !== 0) {
        if ((a & en) === 0)
          return;
        r.f ^= en;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? Qs = r : t.#t = r, r === null ? ha = t : r.#n = t, this.linked = !1;
    }
  }
}
function Vu(e) {
  var t = $a;
  $a = !0;
  try {
    for (var r; ; ) {
      if (Ou(), ht === null)
        return (
          /** @type {T} */
          r
        );
      ht.flush();
    }
  } finally {
    $a = t;
  }
}
function Xu() {
  try {
    uu();
  } catch (e) {
    Fr(e, To);
  }
}
let xr = null;
function yl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Nn | kn)) === 0 && cs(a) && (xr = /* @__PURE__ */ new Set(), Ta(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Qi(a), xr?.size > 0)) {
        ta.clear();
        for (const s of xr) {
          if ((s.f & (Nn | kn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            xr.has(l) && (xr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Nn | kn)) === 0 && Ta(c);
          }
        }
        xr.clear();
      }
    }
    xr = null;
  }
}
function qi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & dn) !== 0 ? qi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ya | Kn)) !== 0 && (o & tn) === 0 && Zo(s, t, a) && (Kt(s, tn), Jo(
        /** @type {Effect} */
        s
      ));
    }
}
function Zo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ts.call(t, s))
        return !0;
      if ((s.f & dn) !== 0 && Zo(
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
function Jo(e) {
  ht.schedule(e);
}
function Hi(e, t) {
  if (!((e.f & Vn) !== 0 && (e.f & en) !== 0)) {
    (e.f & tn) !== 0 ? t.d.push(e) : (e.f & rr) !== 0 && t.m.push(e), Kt(e, en);
    for (var r = e.first; r !== null; )
      Hi(r, t), r = r.next;
  }
}
function Yi(e) {
  Kt(e, en);
  for (var t = e.first; t !== null; )
    Yi(t), t = t.next;
}
let Ps = /* @__PURE__ */ new Set();
const ta = /* @__PURE__ */ new Map();
let Ui = !1;
function sa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Ri,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function te(e, t) {
  const r = sa(e);
  return tc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Zu(e, t = !1, r = !0) {
  const a = sa(e);
  return t || (a.equals = zi), a;
}
function y(e, t, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!nr || (bt.f & As) !== 0) && Pi() && (bt.f & (dn | Kn | ya | As)) !== 0 && (pr === null || !pr.has(e)) && vu();
  let a = r ? Pt(t) : t;
  return Ea(e, a, ks);
}
function Ea(e, t, r = null) {
  if (!e.equals(t)) {
    ta.set(e, Pr ? t : e.v);
    var a = jr.ensure();
    if (a.capture(e, t), (e.f & dn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & tn) !== 0 && Xo(s), tr === null && Vo(s);
    }
    e.wv = rc(), Ki(e, tn, r), vt !== null && (vt.f & en) !== 0 && (vt.f & (Vn | Rr)) === 0 && (qn === null ? cd([e]) : qn.push(e)), !a.is_fork && Ps.size > 0 && !Ui && Ju();
  }
  return t;
}
function Ju() {
  Ui = !1;
  for (const e of Ps) {
    (e.f & en) !== 0 && Kt(e, rr);
    let t;
    try {
      t = cs(e);
    } catch {
      t = !0;
    }
    t && Ta(e);
  }
  Ps.clear();
}
function Qu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function es(e) {
  y(e, e.v + 1);
}
function Ki(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & tn) === 0;
      if (c && Kt(l, t), (i & As) !== 0)
        Ps.add(
          /** @type {Effect} */
          l
        );
      else if ((i & dn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        tr?.delete(u), (i & aa) === 0 && (i & Gn && (vt === null || (vt.f & Rs) === 0) && (l.f |= aa), Ki(u, rr, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Kn) !== 0 && xr !== null && xr.add(d), r !== null ? r.push(d) : Jo(d);
      }
    }
}
function Pt(e) {
  if (typeof e != "object" || e === null || ea in e)
    return e;
  const t = ki(e);
  if (t !== Xc && t !== Zc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Wo(e), s = /* @__PURE__ */ te(0), o = ra, l = (i) => {
    if (ra === o)
      return i();
    var c = bt, u = ra;
    Xn(null), Sl(o);
    var d = i();
    return Xn(c), Sl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ te(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && fu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ te(u.value);
          return r.set(c, v), v;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ te(Qt));
            r.set(c, d), es(s);
          }
        } else
          y(u, Qt), es(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ea)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || wa(i, c)?.writable) && (d = l(() => {
          var g = Pt(v ? i[c] : Qt), _ = /* @__PURE__ */ te(g);
          return _;
        }), r.set(c, d)), d !== void 0) {
          var f = n(d);
          return f === Qt ? void 0 : f;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), f = v?.v;
          if (v !== void 0 && f !== Qt)
            return {
              enumerable: !0,
              configurable: !0,
              value: f,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === ea)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Qt || Reflect.has(i, c);
        if (u !== void 0 || vt !== null && (!d || wa(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Pt(i[c]) : Qt, g = /* @__PURE__ */ te(f);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === Qt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), f = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var _ = r.get(g + "");
            _ !== void 0 ? y(_, Qt) : g in i && (_ = l(() => /* @__PURE__ */ te(Qt)), r.set(g + "", _));
          }
        if (v === void 0)
          (!f || wa(i, c)?.writable) && (v = l(() => /* @__PURE__ */ te(void 0)), y(v, Pt(u)), r.set(c, v));
        else {
          f = v.v !== Qt;
          var w = l(() => Pt(u));
          y(v, w);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !f) {
          if (a && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && y(k, S + 1);
          }
          es(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== Qt;
        });
        for (var [u, d] of r)
          d.v !== Qt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        hu();
      }
    }
  );
}
function xl(e) {
  try {
    if (e !== null && typeof e == "object" && ea in e)
      return e[ea];
  } catch {
  }
  return e;
}
function $u(e, t) {
  return Object.is(xl(e), xl(t));
}
var nn, Wi, Gi, Vi;
function ed() {
  if (nn === void 0) {
    nn = window, Wi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Gi = wa(t, "firstChild").get, Vi = wa(t, "nextSibling").get, _l(e) && (e[ko] = void 0, e[Ei] = null, e[So] = void 0, e.__e = void 0), _l(r) && (r[Mo] = void 0);
  }
}
function Tr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function kr(e) {
  return (
    /** @type {TemplateNode | null} */
    Gi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ls(e) {
  return (
    /** @type {TemplateNode | null} */
    Vi.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ kr(e);
}
function Je(e, t = !1) {
  {
    var r = /* @__PURE__ */ kr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ls(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ls(a);
  return a;
}
function td(e) {
  e.textContent = "";
}
function Xi() {
  return !1;
}
function nd(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function rd(e) {
  vt === null && (bt === null && cu(), iu()), Pr && lu();
}
function ad(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Cr(e, t) {
  var r = vt;
  r !== null && (r.f & kn) !== 0 && (e |= kn);
  var a = {
    ctx: gn,
    deps: null,
    nodes: null,
    f: e | tn | Gn,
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
  ht?.register_created_effect(a);
  var s = a;
  if ((e & Sa) !== 0)
    _a !== null ? _a.push(a) : jr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Pa) === 0 && (s = s.first, (e & Kn) !== 0 && (e & zr) !== 0 && s !== null && (s.f |= zr));
  }
  if (s !== null && (s.parent = r, r !== null && ad(s, r), bt !== null && (bt.f & dn) !== 0 && (e & Rr) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Qo() {
  return bt !== null && !nr;
}
function is(e) {
  const t = Cr(Us, null);
  return Kt(t, en), t.teardown = e, t;
}
function Ct(e) {
  rd();
  var t = (
    /** @type {Effect} */
    vt.f
  ), r = !bt && (t & Vn) !== 0 && gn !== null && !gn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      gn
    );
    (a.e ??= []).push(e);
  } else
    return Zi(e);
}
function Zi(e) {
  return Cr(Sa | eu, e);
}
function sd(e) {
  jr.ensure();
  const t = Cr(Rr | Pa, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? na(t, () => {
      Rn(t), a(void 0);
    }) : (Rn(t), a(void 0));
  });
}
function Ca(e) {
  return Cr(Sa, e);
}
function od(e) {
  return Cr(ya | Pa, e);
}
function Ks(e, t = 0) {
  return Cr(Us | t, e);
}
function B(e, t = [], r = [], a = []) {
  Hu(a, t, r, (s) => {
    Cr(Us, () => {
      e(...s.map(n));
    });
  });
}
function Oa(e, t = 0) {
  var r = Cr(Kn | t, e);
  return r;
}
function Yn(e) {
  return Cr(Vn | Pa, e);
}
function Ji(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Pr, a = bt;
    kl(!0), Xn(null);
    try {
      t.call(null);
    } finally {
      kl(r), Xn(a);
    }
  }
}
function $o(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && _r(() => {
      s.abort(ss);
    });
    var a = r.next;
    (r.f & Rr) !== 0 ? r.parent = null : Rn(r, t), r = a;
  }
}
function ld(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Vn) === 0 && Rn(t), t = r;
  }
}
function Rn(e, t = !0) {
  var r = !1;
  (t || (e.f & $c) !== 0) && e.nodes !== null && e.nodes.end !== null && (id(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= xo, $o(e, t && !r), rs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ji(e), e.f ^= xo, e.f |= Nn;
  var s = e.parent;
  s !== null && s.first !== null && Qi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function id(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ls(e);
    e.remove(), e = r;
  }
}
function Qi(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function na(e, t, r = !0) {
  var a = [];
  $i(e, a, !0);
  var s = () => {
    r && Rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function $i(e, t, r) {
  if ((e.f & kn) === 0) {
    e.f ^= kn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Rr) === 0) {
        var l = (s.f & zr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Vn) !== 0 && (e.f & Kn) !== 0;
        $i(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Cs(e) {
  ec(e, !0);
}
function ec(e, t) {
  if ((e.f & kn) !== 0) {
    e.f ^= kn, (e.f & en) === 0 && (Kt(e, tn), jr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & zr) !== 0 || (r.f & Vn) !== 0;
      ec(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function el(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ls(r);
      t.append(r), r = s;
    }
}
let Ss = !1, Pr = !1;
function kl(e) {
  Pr = e;
}
let bt = null, nr = !1;
function Xn(e) {
  bt = e;
}
let vt = null;
function mr(e) {
  vt = e;
}
let pr = null;
function tc(e) {
  bt !== null && (pr ??= /* @__PURE__ */ new Set()).add(e);
}
let An = null, On = 0, qn = null;
function cd(e) {
  qn = e;
}
let nc = 1, Jr = 0, ra = Jr;
function Sl(e) {
  ra = e;
}
function rc() {
  return ++nc;
}
function cs(e) {
  var t = e.f;
  if ((t & tn) !== 0)
    return !0;
  if (t & dn && (e.f &= ~aa), (t & rr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (cs(
        /** @type {Derived} */
        o
      ) && ji(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Gn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    tr === null && Kt(e, en);
  }
  return !1;
}
function ac(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(pr !== null && pr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & dn) !== 0 ? ac(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Kt(o, tn) : (o.f & en) !== 0 && Kt(o, rr), Jo(
        /** @type {Effect} */
        o
      ));
    }
}
function sc(e) {
  var t = An, r = On, a = qn, s = bt, o = pr, l = gn, i = nr, c = ra, u = e.f;
  An = /** @type {null | Value[]} */
  null, On = 0, qn = null, bt = (u & (Vn | Rr)) === 0 ? e : null, pr = null, Ma(e.ctx), nr = !1, ra = ++Jr, e.ac !== null && (_r(() => {
    e.ac.abort(ss);
  }), e.ac = null);
  try {
    e.f |= Rs;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= oa;
    var f = e.deps, g = ht?.is_fork;
    if (An !== null) {
      var _;
      if (g || rs(e, On), f !== null && On > 0)
        for (f.length = On + An.length, _ = 0; _ < An.length; _++)
          f[On + _] = An[_];
      else
        e.deps = f = An;
      if (Qo() && (e.f & Gn) !== 0)
        for (_ = On; _ < f.length; _++)
          (f[_].reactions ??= []).push(e);
    } else !g && f !== null && On < f.length && (rs(e, On), f.length = On);
    if (Pi() && qn !== null && !nr && f !== null && (e.f & (dn | rr | tn)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      qn.length; _++)
        ac(
          qn[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Jr++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Jr;
      if (t !== null)
        for (const w of t)
          w.rv = Jr;
      qn !== null && (a === null ? a = qn : a.push(.../** @type {Source[]} */
      qn));
    }
    return (e.f & Dr) !== 0 && (e.f ^= Dr), v;
  } catch (w) {
    return Oi(w);
  } finally {
    e.f ^= Rs, An = t, On = r, qn = a, bt = s, pr = o, Ma(l), nr = i, ra = c;
  }
}
function ud(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Wc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & dn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !Ts.call(An, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Gn) !== 0 && (o.f ^= Gn, o.f &= ~aa), o.v !== Qt && Vo(o), o.ac !== null && _r(() => {
      o.ac.abort(ss), o.ac = null, Kt(o, tn);
    }), Wu(o), rs(o, 0);
  }
}
function rs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      ud(e, r[a]);
}
function Ta(e) {
  var t = e.f;
  if ((t & Nn) === 0) {
    Kt(e, en);
    var r = vt, a = Ss;
    vt = e, Ss = (t & (Vn | Rr)) === 0;
    try {
      (t & (Kn | Mi)) !== 0 ? ld(e) : $o(e), Ji(e);
      var s = sc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = nc;
      var o;
    } finally {
      Ss = a, vt = r;
    }
  }
}
async function Br() {
  await Promise.resolve(), Vu();
}
function n(e) {
  var t = e.f, r = (t & dn) !== 0;
  if (bt !== null && !nr) {
    var a = vt !== null && (vt.f & Nn) !== 0;
    if (!a && (pr === null || !pr.has(e))) {
      var s = bt.deps;
      if ((bt.f & Rs) !== 0)
        e.rv < Jr && (e.rv = Jr, An === null && s !== null && s[On] === e ? On++ : An === null ? An = [e] : An.push(e));
      else {
        bt.deps ??= [], Ts.call(bt.deps, e) || bt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [bt] : Ts.call(o, bt) || o.push(bt);
      }
    }
  }
  if (Pr && ta.has(e))
    return ta.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Pr) {
      var i = l.v;
      return ((l.f & en) === 0 && l.reactions !== null || lc(l)) && (i = Xo(l)), ta.set(l, i), i;
    }
    var c = (l.f & Gn) === 0 && !nr && bt !== null && (Ss || (bt.f & Gn) !== 0), u = (l.f & oa) === 0;
    cs(l) && (c && (l.f |= Gn), ji(l)), c && !u && (Bi(l), oc(l));
  }
  if (tr?.has(e))
    return tr.get(e);
  if ((e.f & Dr) !== 0)
    throw e.v;
  return e.v;
}
function oc(e) {
  if (e.f |= Gn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & dn) !== 0 && (t.f & Gn) === 0 && (Bi(
        /** @type {Derived} */
        t
      ), oc(
        /** @type {Derived} */
        t
      ));
}
function lc(e) {
  if (e.v === Qt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ta.has(t) || (t.f & dn) !== 0 && lc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function $t(e) {
  var t = nr;
  try {
    return nr = !0, e();
  } finally {
    nr = t;
  }
}
const dd = ["touchstart", "touchmove"];
function fd(e) {
  return dd.includes(e);
}
const Xa = Symbol("events"), ic = /* @__PURE__ */ new Set(), Ao = /* @__PURE__ */ new Set();
function cc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Ro.call(t, o), !o.cancelBubble)
      return _r(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? er(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function hd(e, t, r, a = {}) {
  var s = cc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Nt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = cc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && is(() => {
    t.removeEventListener(e, l, o);
  });
}
function X(e, t, r) {
  (t[Xa] ??= {})[e] = r;
}
function Ot(e) {
  for (var t = 0; t < e.length; t++)
    ic.add(e[t]);
  for (var r of Ao)
    r(e);
}
let Ml = null;
function Ro(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ml = e;
  var l = 0, i = Ml === e && e[Xa];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Xa] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Gc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = bt, v = vt;
    Xn(null), mr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var _ = o[Xa]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (w) {
          f ? g.push(w) : f = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let w of g)
          queueMicrotask(() => {
            throw w;
          });
        throw f;
      }
    } finally {
      e[Xa] = t, delete e.currentTarget, Xn(d), mr(v);
    }
  }
}
const vd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function gd(e) {
  return (
    /** @type {string} */
    vd?.createHTML(e) ?? e
  );
}
function uc(e) {
  var t = nd("template");
  return t.innerHTML = gd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Aa(e, t) {
  var r = (
    /** @type {Effect} */
    vt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
  var r = (t & Ai) !== 0, a = (t & Tu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = uc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ kr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Wi ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Aa(i, c);
    } else
      Aa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function pd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Ai) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        uc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ kr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ kr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ kr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ kr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Aa(d, v);
    } else
      Aa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(e, t) {
  return /* @__PURE__ */ pd(e, t, "svg");
}
function cn(e = "") {
  {
    var t = Tr(e + "");
    return Aa(t, t), t;
  }
}
function Wn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Tr();
  return e.append(t, r), Aa(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let zo = !0;
function I(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Mo] ??= e.nodeValue) && (e[Mo] = r, e.nodeValue = `${r}`);
}
function md(e, t) {
  return _d(e, t);
}
const ps = /* @__PURE__ */ new Map();
function _d(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  ed();
  var c = void 0, u = sd(() => {
    var d = r ?? t.appendChild(Tr());
    Bu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Mt({});
        var _ = (
          /** @type {ComponentContext} */
          gn
        );
        o && (_.c = o), s && (a.$$events = s), zo = l, c = e(g, a) || {}, zo = !0, Et();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var _ = 0; _ < g.length; _++) {
        var w = g[_];
        if (!v.has(w)) {
          v.add(w);
          var p = fd(w);
          for (const R of [t, document]) {
            var k = ps.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ps.set(R, k));
            var S = k.get(w);
            S === void 0 ? (R.addEventListener(w, Ro, { passive: p }), k.set(w, 1)) : k.set(w, S + 1);
          }
        }
      }
    };
    return f(Ys(ic)), Ao.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            ps.get(p)
          ), w = (
            /** @type {number} */
            _.get(g)
          );
          --w == 0 ? (p.removeEventListener(g, Ro), _.delete(g), _.size === 0 && ps.delete(p)) : _.set(g, w);
        }
      Ao.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return bd.set(c, u), c;
}
let bd = /* @__PURE__ */ new WeakMap();
class Ws {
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
      ), a = this.#n.get(r);
      if (a)
        Cs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Cs(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            el(l, u), u.append(Tr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Rn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), na(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      ht
    ), s = Xi();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Tr();
        o.append(l), this.#t.set(t, {
          effect: Yn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Yn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#n)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function Z(e, t, r = !1) {
  var a = new Ws(e), s = r ? zr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Oa(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const wd = Symbol("NaN");
function Po(e, t, r) {
  var a = new Ws(e);
  Oa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    wd), a.ensure(s, r);
  });
}
function $n(e, t) {
  return t;
}
function yd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    na(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Co(e, Ys(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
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
      td(d), d.append(u), e.items.clear();
    }
    Co(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Co(e, t, r = !0) {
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
      o.f |= gr;
      const l = document.createDocumentFragment();
      el(o, l);
    } else
      Rn(t[s], r);
  }
}
var El;
function ft(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Ti) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Tr());
  }
  var d = null, v = /* @__PURE__ */ os(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Wo(R) ? R : R == null ? [] : Ys(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), _ = !0;
  function w(R) {
    (S.effect.f & Nn) === 0 && (S.pending.delete(R), S.fallback = d, xd(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & gr) === 0 ? Cs(d) : (d.f ^= gr, Za(d, null, l)) : na(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var k = Oa(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, A = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      ht
    ), z = Xi(), q = 0; q < R; q += 1) {
      var H = f[q], D = a(H, q), P = _ ? null : i.get(D);
      P ? (P.v && Ea(P.v, H), P.i && Ea(P.i, q), z && L.unskip_effect(P.e)) : (P = kd(
        i,
        _ ? l : El ??= Tr(),
        H,
        D,
        q,
        s,
        t,
        r
      ), _ || (P.e.f |= gr), i.set(D, P)), A.add(D);
    }
    if (R === 0 && o && !d && (_ ? d = Yn(() => o(l)) : (d = Yn(() => o(El ??= Tr())), d.f |= gr)), R > A.size && ou(), !_)
      if (g.set(L, A), z) {
        for (const [W, K] of i)
          A.has(W) || L.skip_effect(K.e);
        L.oncommit(w), L.ondiscard(p);
      } else
        w(L);
    n(v);
  }), S = { effect: k, items: i, pending: g, outrogroups: null, fallback: d };
  _ = !1;
}
function Wa(e) {
  for (; e !== null && (e.f & Vn) === 0; )
    e = e.next;
  return e;
}
function xd(e, t, r, a, s) {
  var o = (a & _u) !== 0, l = t.length, i = e.items, c = Wa(e.effect.first), u, d = null, v, f = [], g = [], _, w, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      _ = t[k], w = s(_, k), p = /** @type {EachItem} */
      i.get(w).e, (p.f & gr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (_ = t[k], w = s(_, k), p = /** @type {EachItem} */
    i.get(w).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(p), P.done.delete(p);
    if ((p.f & kn) !== 0 && (Cs(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & gr) !== 0)
      if (p.f ^= gr, p === c)
        Za(p, null, r);
      else {
        var S = d ? d.next : c;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Nr(e, d, p), Nr(e, p, S), Za(p, S, r), d = p, f = [], g = [], c = Wa(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var R = g[0], A;
          d = R.prev;
          var L = f[0], z = f[f.length - 1];
          for (A = 0; A < f.length; A += 1)
            Za(f[A], R, r);
          for (A = 0; A < g.length; A += 1)
            u.delete(g[A]);
          Nr(e, L.prev, z.next), Nr(e, d, L), Nr(e, z, R), c = R, d = z, k -= 1, f = [], g = [];
        } else
          u.delete(p), Za(p, c, r), Nr(e, p.prev, p.next), Nr(e, p, d === null ? e.effect.first : d.next), Nr(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Wa(c.next);
      if (c === null)
        continue;
    }
    (p.f & gr) === 0 && f.push(p), d = p, c = Wa(p.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Co(e, Ys(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var q = [];
    if (u !== void 0)
      for (p of u)
        (p.f & kn) === 0 && q.push(p);
    for (; c !== null; )
      (c.f & kn) === 0 && c !== e.fallback && q.push(c), c = Wa(c.next);
    var H = q.length;
    if (H > 0) {
      var D = (a & Ti) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < H; k += 1)
          q[k].nodes?.a?.measure();
        for (k = 0; k < H; k += 1)
          q[k].nodes?.a?.fix();
      }
      yd(e, q, D);
    }
  }
  o && er(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function kd(e, t, r, a, s, o, l, i) {
  var c = (l & pu) !== 0 ? (l & bu) === 0 ? /* @__PURE__ */ Zu(r, !1, !1) : sa(r) : null, u = (l & mu) !== 0 ? sa(s) : null;
  return {
    v: c,
    i: u,
    e: Yn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function Za(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & gr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ls(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Nr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function us(e, t, ...r) {
  var a = new Ws(e);
  Oa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, zr);
}
function Sd(e, t, r) {
  var a = new Ws(e);
  Oa(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, zr);
}
const Md = () => performance.now(), Sr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Md(),
  tasks: /* @__PURE__ */ new Set()
};
function dc() {
  const e = Sr.now();
  Sr.tasks.forEach((t) => {
    t.c(e) || (Sr.tasks.delete(t), t.f());
  }), Sr.tasks.size !== 0 && Sr.tick(dc);
}
function Ed(e) {
  let t;
  return Sr.tasks.size === 0 && Sr.tick(dc), {
    promise: new Promise((r) => {
      Sr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Sr.tasks.delete(t);
    }
  };
}
function ms(e, t) {
  _r(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Td(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Tl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Td(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Ad = (e) => e;
function Rd(e, t, r) {
  var a = (
    /** @type {Effect} */
    vt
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
        i = Os(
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
          var f = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: f.position,
            width: f.width,
            height: f.height,
            transform: f.transform
          }, f.position = "absolute", f.width = d, f.height = v;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var _ = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            f.transform = f.transform ? `${f.transform} ${_}` : _;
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
function ar(e, t, r, a) {
  var s = (e & Su) !== 0, o = (e & Mu) !== 0, l = s && o, i = (e & Eu) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function _() {
    return _r(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = Os(
        t,
        _(),
        g,
        1,
        () => {
          ms(t, "introstart");
        },
        () => {
          ms(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Os(
        t,
        _(),
        f,
        0,
        () => {
          ms(t, "outrostart");
        },
        () => {
          ms(t, "outroend"), R?.();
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
  if ((p.nodes.t ??= []).push(w), s && zo) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & zr) !== 0; )
        for (; (S = S.parent) && (S.f & Kn) === 0; )
          ;
      k = !S || (S.f & oa) !== 0;
    }
    k && Ca(() => {
      $t(() => w.in());
    });
  }
}
function Os(e, t, r, a, s, o) {
  var l = a === 1;
  if (Jc(t)) {
    var i, c = !1;
    return er(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Os(e, k, r, a, s, o);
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
      abort: yt,
      deactivate: yt,
      reset: yt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Ad } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var _ = Tl(d(0, 1));
    g.push(_, _);
  }
  var w = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), A = [];
    if (R > 0) {
      var L = !1;
      if (d)
        for (var z = Math.ceil(R / 16.666666666666668), q = 0; q <= z; q += 1) {
          var H = k + S * f(q / z), D = Tl(d(H, 1 - H));
          A.push(D), L ||= D.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), w = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + S * f(P / R);
      }, v && Ed(() => {
        if (p.playState !== "running") return !1;
        var P = w();
        return v(P, 1 - P), !0;
      });
    }
    p = e.animate(A, { duration: R, fill: "forwards" }), p.onfinish = () => {
      w = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = yt);
    },
    deactivate: () => {
      o = yt;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => w()
  };
}
function Xt(e, t, r) {
  Ca(() => {
    var a = $t(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function fc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = fc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function zd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = fc(e)) && (a && (a += " "), a += t);
  return a;
}
function Gs(e) {
  return typeof e == "object" ? zd(e) : e ?? "";
}
const Al = [...` 	
\r\f \v\uFEFF`];
function Pd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Al.includes(a[l - 1])) && (i === a.length || Al.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Rl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Cd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Rl(a)), s && (r += Rl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ue(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[ko]
  );
  if (l !== r || l === void 0) {
    var i = Pd(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[ko] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function eo(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Lt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[So]
  );
  if (s !== t) {
    var o = Cd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[So] = t;
  } else a && (Array.isArray(a) ? (eo(e, r?.[0], a[0]), eo(e, r?.[1], a[1], "important")) : eo(e, r, a));
  return a;
}
function Ja(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Wo(t))
      return zu();
    for (var a of e.options)
      a.selected = t.includes(zl(a));
    return;
  }
  for (a of e.options) {
    var s = zl(a);
    if ($u(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function _s(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ja(e, e.__value);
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
  }), is(() => {
    t.disconnect();
  });
}
function zl(e) {
  return "__value" in e ? e.__value : e.value;
}
const Od = Symbol("is custom element"), Ld = Symbol("is html"), Nd = ru ? "progress" : "PROGRESS";
function Ir(e, t) {
  var r = tl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Nd) || (e.value = t ?? "");
}
function Id(e, t) {
  var r = tl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ce(e, t, r, a) {
  var s = tl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[nu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Fd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function tl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ei] ??= {
      [Od]: e.nodeName.includes("-"),
      [Ld]: e.namespaceURI === Au
    }
  );
}
var Pl = /* @__PURE__ */ new Map();
function Fd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Pl.get(t);
  if (r) return r;
  Pl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Vc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ki(s);
  }
  return r;
}
function hc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Du(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = to(e) ? no(o) : o, r(o), ht !== null && a.add(ht), await Br(), o !== (o = t())) {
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
  $t(t) == null && e.value && (r(to(e) ? no(e.value) : e.value), ht !== null && a.add(ht)), Ks(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ht
      );
      if (a.has(o))
        return;
    }
    to(e) && s === no(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function to(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function no(e) {
  return e === "" ? null : +e;
}
class nl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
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
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          nl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Dd = /* @__PURE__ */ new nl({
  box: "border-box"
});
function qr(e, t, r) {
  var a = Dd.observe(e, () => r(e[t]));
  Ca(() => ($t(() => r(e[t])), a));
}
function ro(e, t) {
  return e === t || e?.[ea] === t;
}
function pn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    gn.r
  ), o = (
    /** @type {Effect} */
    vt
  );
  return Ca(() => {
    var l, i;
    return Ks(() => {
      l = i, i = [], $t(() => {
        ro(r(...i), e) || (t(e, ...i), l && ro(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & xo; )
        c = c.parent;
      const u = () => {
        i && ro(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function jd(e, t, r = t) {
  var a = e === "x", s = () => _r(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Ks(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ca(s), is(() => {
    removeEventListener("scroll", s);
  });
}
function vc(e, t) {
  Fu(window, ["resize"], () => _r(() => t(window[e])));
}
function J(e, t, r, a) {
  var s = !0, o = (r & xu) !== 0, l = (r & ku) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ns(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? $t(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var f = ea in e || tu in e;
    v = wa(e, t)?.set ?? (f && t in e ? (A) => e[t] = A : void 0);
  }
  var g, _ = !1;
  o ? [g, _] = Nu(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (du(), v(g)));
  var w;
  if (w = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (r & yu) === 0)
    return w;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, L) {
        return arguments.length > 0 ? ((!L || p || _) && v(L ? w() : A), A) : w();
      })
    );
  }
  var k = !1, S = ((r & wu) !== 0 ? ns : os)(() => (k = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    vt
  );
  return (
    /** @type {() => V} */
    (function(A, L) {
      if (arguments.length > 0) {
        const z = L ? n(S) : o ? Pt(A) : A;
        return y(S, z), k = !0, i !== void 0 && (i = z), A;
      }
      return Pr && k || (R.f & Nn) !== 0 ? S.v : n(S);
    })
  );
}
function mn(e) {
  gn === null && au(), Ct(() => {
    const t = $t(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Bd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Bd);
function qd(e) {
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
async function vr(e, t = {}) {
  const r = await fetch(e + qd(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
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
function Cl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (e) => vr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => vr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => vr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => vr("/api/triage/counts", { ...Cl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => vr("/api/triage/files"),
  screen: (e, t = {}) => vr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => vr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => vr("/api/triage/page", { ...Cl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => vr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Wr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Wr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Wr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Wr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Wr("/api/stack", e),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const e = document.documentElement;
    e.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw e.classList.remove("leaving"), t;
    }
  },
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
  rebuildStatus: () => vr("/api/triage/rebuild")
};
function Hd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Yd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Ol = ["B", "KB", "MB", "GB", "TB"];
function In(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Ol.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Ol[r]}`;
}
function dt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Ud, Kd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Ar(e, t = "long") {
  return (t === "long" ? Ud : Kd).format(Vs(e));
}
const Wd = new Intl.DateTimeFormat(void 0, { month: "long" }), rl = new Intl.DateTimeFormat(void 0, { month: "short" }), Gd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), gc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Vs(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Vd(e) {
  return e ? { name: rl.format(Vs(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Xd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Vs(e);
  return {
    month: rl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: gc.format(r)
  };
}
function Zd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Vs(e), s = e.slice(0, 4), o = Gd.format(a), l = gc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Wd : rl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const al = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], pc = "photos.days";
function Jd() {
  const e = localStorage.getItem(pc);
  return al.some(({ value: t }) => t === e) ? e : "above";
}
function Qd(e) {
  return localStorage.setItem(pc, e), e;
}
async function yr(e, t) {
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
const Ll = 2e3, Hn = {
  status: () => yr(""),
  drives: () => yr("/drives"),
  shots: () => yr("/shots"),
  pick: () => yr("/pick", {}),
  scan: (e) => yr("/scan", e === void 0 ? {} : { source: e }),
  add: () => yr("/add", {}),
  stop: () => yr("/stop", {}),
  drop: () => yr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Ll)
      await yr("/choose", { [e]: t.slice(r, r + Ll) });
  }
}, Oo = (e) => `/api/import/t/${e.s}.webp`, $d = (e) => `/api/import/p/${e.s}.webp`, ef = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ls = (e) => ef[e.hint], mc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Lo = (e) => e ? Ar(e) : "No reliable date";
function tf(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Xs(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const No = (e, t, r = t + "s") => `${dt(e)} ${e === 1 ? t : r}`, Io = (e, t) => [e && No(e, "photo"), t && No(t, "video")].filter(Boolean).join(" and "), Fo = "http://www.w3.org/2000/svg", Xr = {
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
}, Mr = {
  ...Xr,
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
}, nf = [
  { dark: "tint", light: "tintLight", base: Xr },
  { dark: "sheet", light: "sheetLight", base: Mr },
  { dark: "control", light: "controlLight", base: Mr },
  { dark: "ink", light: "inkLight", base: Mr },
  { dark: "tally", light: "tallyLight", base: Mr },
  { dark: "tallyInk", light: "tallyInkLight", base: Mr }
], Do = /* @__PURE__ */ new Set();
let Un = { ...Mr };
function rf() {
  return Un;
}
function ao(e) {
  Un = of(e), sl();
  for (const t of Do) t(Un);
  return Un;
}
function af(e) {
  return Do.add(e), () => Do.delete(e);
}
function Qa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function sf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: un(Qa(e.r, t.r), 0, 255),
    g: un(Qa(e.g, t.g), 0, 255),
    b: un(Qa(e.b, t.b), 0, 255),
    a: un(Qa(e.a, t.a), 0, 1)
  };
}
function of(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Mr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = sf(t[a], s) : r[a] = Qa(t[a], s);
  return r;
}
function Bn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Nl(e, t) {
  const r = 0.4 + un(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - un(t, 0, 100) / 100) };
}
function Il(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? un(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return un(o ** (0.1 + un(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const lf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function cf(e, t, r) {
  const a = un(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const _ = g / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const v = [], f = (g, _, w, p) => {
    let k = Math.atan2(g, -_);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(p, w);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(Il(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Ut(k / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, _, w] of lf)
    for (let p = 0; p <= u; p++) {
      const [k, S] = d[w ? u - p : p];
      f(g * (i + k), _ * (c + S), g * k ** (a - 1), -_ * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ut(Il(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function sl() {
  const e = Un, t = document.documentElement.style, r = Nl(e.refFresnelRange, e.refFresnelHardness), a = Nl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Bn(e.tint)), t.setProperty("--glass-tint-light", Bn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Bn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Bn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Bn(e.control)), t.setProperty("--glass-ctl-light", Bn(e.controlLight)), t.setProperty("--glass-text-dark", Bn(e.ink)), t.setProperty("--glass-text-light", Bn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Bn(e.tally)), t.setProperty("--glass-tint-tally-light", Bn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Bn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Bn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ut(e.shadowX)}px ${Ut(-e.shadowY)}px ${Ut(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ut(un(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ut(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ut(Math.log2(un(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ut(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ut(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ut(un(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ut(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ut(a.blur)}px`);
}
function un(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function uf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const df = 0.75;
function ff(e, t, r) {
  const a = e / 2, s = t / 2, o = un(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => uf(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, _ = Math.asin(un(g * g, 0, 1)), w = Math.asin(un(Math.sin(_) / c, 0, 1));
    v[f] = Math.tan(_ - w) * i;
  }
  return (f, g) => {
    const _ = Math.max(-u(f, g), df);
    if (_ >= i) return null;
    const w = v[Math.round(_ / i * d)];
    if (w === 0) return null;
    const p = 0.75, k = u(f + p, g) - u(f - p, g), S = u(f, g + p) - u(f, g - p), R = Math.hypot(k, S);
    if (R === 0) return null;
    const A = -w / R;
    return { dx: k * A, dy: S * A };
  };
}
function hf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let w = 0; w < o; w++)
    for (let p = 0; p < s; p++) {
      const k = a((p + 0.5) / r, (w + 0.5) / r);
      if (!k) continue;
      const S = w * s + p;
      v[S] = k.dx, f[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > g && (g = R);
    }
  const _ = g > 0 ? 127 / g : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    u[p] = 128 + un(Math.round(v[w] * _), -127, 127), u[p + 1] = 128 + un(Math.round(f[w] * _), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const so = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function oo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const vf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, gf = 0;
function pf() {
  if (va) return va;
  const e = document.createElementNS(Fo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), va = document.createElementNS(Fo, "defs"), e.appendChild(va), document.body.appendChild(e), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${vf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function Zt(e) {
  const t = `glass-refract-${++gf}`, r = document.createElementNS(Fo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), pf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), e.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function f() {
    const A = getComputedStyle(e), L = A.borderTopLeftRadius, z = Number.parseFloat(A.getPropertyValue("--glass-roundness"));
    return {
      ...Un,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : Un.shapeRadius,
      shapeRoundness: z ? 2 ** z : Un.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", cf(a, s, f()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const A = f(), L = hf(a, s, o, ff(a, s, A)), z = A.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + oo(L.scale * (1 + z), so[0], "r") + oo(L.scale, so[1], "g") + oo(L.scale * (1 - z), so[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const q = getComputedStyle(e).backdropFilter.includes("url(");
    q || (d = "", v()), e.classList.toggle("bends", q), u = c.map((H) => Un[H]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const p = new ResizeObserver(([A]) => {
    const L = A.borderBoxSize?.[0], z = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(A.contentRect.width), h: Math.round(A.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, g(), w());
  });
  p.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), w();
  }
  S();
  const R = af(() => {
    g(), c.map((A) => Un[A]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), p.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var mf = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), _f = /* @__PURE__ */ T("<section><!> <!></section>");
function ol(e, t) {
  let r = J(t, "title", 3, ""), a = J(t, "middle", 3, !1);
  var s = _f();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = mf(), v = h(d);
      B(() => I(v, r())), x(u, d);
    };
    Z(l, (u) => {
      r() && u(i);
    });
  }
  var c = m(l, 2);
  us(c, () => t.children), Xt(s, (u) => Zt?.(u)), B(() => o = Ue(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var bf = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), wf = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), yf = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), xf = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), kf = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Sf = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Mf = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), Ef = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Tf = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Af = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Rf(e, t) {
  Mt(t, !0);
  const r = (i) => {
    var c = bf(), u = h(c);
    B(
      (d) => {
        ce(c, "title", t.batch.source), I(u, d);
      },
      [() => Xs(t.batch.source)]
    ), x(i, c);
  }, a = /* @__PURE__ */ N(() => t.batch.summary), s = /* @__PURE__ */ N(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ N(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ N(() => [
    [
      "Added",
      Io(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && In(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && dt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && dt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && dt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && dt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && dt(n(s))
    ]
  ].filter((i) => i[1]));
  ol(e, {
    middle: !0,
    children: (i, c) => {
      var u = Af(), d = Je(u);
      let v;
      var f = m(h(d));
      {
        var g = (H) => {
          var D = wf();
          x(H, D);
        }, _ = (H) => {
          var D = yf();
          x(H, D);
        };
        Z(f, (H) => {
          n(a).complete ? H(g) : H(_, -1);
        });
      }
      var w = m(d, 2);
      {
        var p = (H) => {
          var D = xf(), P = m(Je(D), 2), W = m(h(P));
          r(W), x(H, D);
        }, k = (H) => {
          var D = kf(), P = m(Je(D), 2), W = h(P);
          r(W), x(H, D);
        }, S = (H) => {
          var D = Ef(), P = m(Je(D), 2), W = h(P), K = m(W);
          r(K);
          var le = m(K), Q = m(P, 2), ye = h(Q);
          ft(ye, 17, () => n(a).problems, (G) => G.name + G.why, (G, Ye) => {
            var ge = Sf(), ue = h(ge), Ee = h(ue), ee = m(ue, 2), he = h(ee);
            B(() => {
              I(Ee, n(Ye).name), I(he, n(Ye).why);
            }), x(G, ge);
          });
          var ae = m(ye, 2);
          {
            var Se = (G) => {
              var Ye = Mf(), ge = h(Ye);
              B((ue) => I(ge, `and ${ue ?? ""} more`), [
                () => dt(n(a).problem_count - n(a).problems.length)
              ]), x(G, Ye);
            };
            Z(ae, (G) => {
              n(a).problem_count > n(a).problems.length && G(Se);
            });
          }
          B(
            (G) => {
              I(W, `${G ?? ""} in `), I(le, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => No(n(a).problem_count, "file")]
          ), x(H, D);
        };
        Z(w, (H) => {
          n(a).complete ? H(p) : n(a).checked ? H(S, -1) : H(k, 1);
        });
      }
      var R = m(w, 2);
      ft(R, 21, () => n(l), ([H, D]) => H, (H, D) => {
        var P = /* @__PURE__ */ N(() => $r(n(D), 2));
        let W = () => n(P)[0], K = () => n(P)[1];
        var le = Tf(), Q = h(le), ye = h(Q), ae = m(Q), Se = h(ae);
        B(() => {
          I(ye, W()), I(Se, K());
        }), x(H, le);
      });
      var A = m(R, 2), L = h(A), z = m(L, 2), q = h(z);
      B(() => {
        v = Ue(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), I(q, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), X("click", L, function(...H) {
        t.onread?.apply(this, H);
      }), X("click", z, () => {
        t.onread(), location.assign("/");
      }), x(i, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ot(["click"]);
const zf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ll(e) {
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
  const o = Ga(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = zf[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Ga(d)[Ga(d).indexOf(t) + u];
    else if (d) {
      const v = Ga(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? Ga(f) : [];
      i = g.find((_) => _.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function Ga(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ns(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Is(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Pf = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Cf = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function _c(e, t) {
  Mt(t, !0);
  let r = J(t, "items", 19, () => []), a = J(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ te(null), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(0);
  Ct(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), mn(() => {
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
  var c = Cf();
  Nt("pointerdown", nn, (d) => n(s) && !n(s).contains(d.target) && a()()), Nt("scroll", nn, () => a()()), Nt("blur", nn, () => a()()), Nt("keydown", nn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ft(c, 21, r, (d) => d.label, (d, v) => {
    var f = Pf(), g = h(f), _ = h(g);
    B(() => I(_, n(v).label)), X("click", f, () => i(n(v))), x(d, f);
  }), pn(c, (d) => y(s, d), () => n(s)), Xt(c, (d) => Zt?.(d)), B(() => u = Lt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", c, function(...d) {
    ll?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ar(1, c, () => Ns, () => ({ duration: 140 })), ar(2, c, () => Ns, () => ({ duration: 90 })), x(e, c), Et();
}
Ot(["keydown", "contextmenu", "click"]);
var Of = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Lf = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function lo(e, t) {
  Mt(t, !0);
  let r = J(t, "no", 3, "Keep reviewing"), a = J(t, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Ct(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Lf(), l = h(o), i = h(l), c = h(i), u = m(i, 2);
  us(u, () => t.children);
  var d = m(u, 2), v = h(d);
  {
    var f = (p) => {
      var k = Of(), S = h(k);
      B(() => I(S, r())), X("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), x(p, k);
    };
    Z(v, (p) => {
      r() && p(f);
    });
  }
  var g = m(v, 2);
  let _;
  var w = h(g);
  Xt(o, (p) => Zt?.(p)), pn(o, (p) => y(s, p), () => n(s)), B(() => {
    ce(o, "aria-label", t.title), I(c, t.title), _ = Ue(g, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), I(w, t.yes);
  }), Nt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === n(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), x(e, o), Et();
}
Ot(["click", "keydown"]);
const Gr = 236, Nf = 300, ba = 6, Ms = 8, jo = 12, If = 42, Fl = 58, bc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function wc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: mc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Ff(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Dl(r, s, a, t)), s = [];
  }, l = wc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Fl, indices: u }), a += Fl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Vr([v], t) < Gr * 0.8) {
        o();
        const _ = [[]];
        for (const p of d.items)
          Vr([{ unit: d, items: _.at(-1) }], t) <= Gr && _.push([]), _.at(-1).push(p);
        const w = Vr([{ unit: d, items: _[0] }], t);
        _.forEach((p, k) => {
          const S = k === _.length - 1;
          a = Dl(r, [{ unit: d, items: p, first: !k, last: S }], a, t, w);
        });
        continue;
      }
      const f = Vr(s, t), g = Vr([...s, v], t);
      s.length && g < Gr && Gr / g > f / Gr && o(), s.push(v), Vr(s, t) <= Gr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const xa = (e) => e.unit.items.length > 1;
function yc(e, t) {
  return xa(e) || xa(t) ? jo : ba;
}
function Vr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ba * (s.items.length - 1) + (xa(s) ? Ms * 2 : 0), o && (r -= yc(e[o - 1], s));
    for (const l of s.items) a += bc(l);
  }), a ? r / a : 1 / 0;
}
function Dl(e, t, r, a, s = 0) {
  const o = Vr(t, a), l = s ? Math.min(o, s) : o <= Nf ? o : Gr, i = Math.round(l), c = t.some(xa), { first: u, last: d } = t[0], v = c && u ? If : 0, f = d ? Ms : ba;
  c && e.at(-1)?.panels?.length === 0 && (r += jo - ba);
  const g = [], _ = [];
  let w = 0;
  t.forEach((k, S) => {
    S && (w += yc(t[S - 1], k));
    const R = Math.round(w);
    if (xa(k) && (w += Ms), k.items.forEach((A, L) => {
      L && (w += ba);
      const z = Math.round(w);
      w += bc(A) * l, g.push({ index: A.index, twin: A.twin, x: z, y: v, w: Math.round(w) - z, h: i });
    }), xa(k)) {
      w += Ms;
      const { g: A, size: L } = k.unit, z = s ? a : Math.round(w) - R;
      _.push({ g: A, size: L, x: R, w: z, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: _ }), r + p + (c ? d ? jo : 0 : ba);
}
function Df(e, t, r) {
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
function jf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function io(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Es = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function xc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Bf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function jl(e, t, r, a = xc(t)) {
  const s = t.filter((l) => Es[e].has(l, a, r)), o = wc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function qf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function kc(e) {
  try {
    const t = Uint8Array.from(atob(e), (K) => K.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let _ = c ? 6 : 5, w = 0;
    const p = (K, le, Q) => {
      const ye = [];
      for (let ae = 0; ae < le; ae++)
        for (let Se = ae ? 0 : 1; Se * le < K * (le - ae); Se++) {
          const G = t[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          ye.push((G / 7.5 - 1) * Q);
        }
      return ye;
    }, k = p(f, g, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), A = f / g, L = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), z = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), q = document.createElement("canvas");
    q.width = L, q.height = z;
    const H = q.getContext("2d", { willReadFrequently: !0 }), D = H.createImageData(L, z), P = [], W = [];
    for (let K = 0, le = 0; K < z; K++)
      for (let Q = 0; Q < L; Q++, le += 4) {
        let ye = s, ae = o, Se = l;
        for (let ue = 0; ue < f; ue++) P[ue] = Math.cos(Math.PI / L * (Q + 0.5) * ue);
        for (let ue = 0; ue < g; ue++) W[ue] = Math.cos(Math.PI / z * (K + 0.5) * ue);
        for (let ue = 0, Ee = 0; ue < g; ue++)
          for (let ee = ue ? 0 : 1; ee * g < f * (g - ue); ee++, Ee++)
            ye += k[Ee] * P[ee] * W[ue] * 2;
        for (let ue = 0, Ee = 0; ue < 3; ue++)
          for (let ee = ue ? 0 : 1; ee < 3 - ue; ee++, Ee++) {
            const he = P[ee] * W[ue] * 2;
            ae += S[Ee] * he, Se += R[Ee] * he;
          }
        const G = ye - 2 / 3 * ae, Ye = (3 * ye - G + Se) / 2, ge = Ye - Se;
        D.data[le] = Math.max(0, Math.min(255, Math.round(255 * Ye))), D.data[le + 1] = Math.max(0, Math.min(255, Math.round(255 * ge))), D.data[le + 2] = Math.max(0, Math.min(255, Math.round(255 * G))), D.data[le + 3] = 255;
      }
    return H.putImageData(D, 0, 0), q.toDataURL();
  } catch {
    return null;
  }
}
var Hf = /* @__PURE__ */ T("<span> </span>"), Yf = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Uf = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Kf(e, t) {
  Mt(t, !0);
  const r = /* @__PURE__ */ N(() => [
    t.best && "Best",
    Ls(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Uf();
  let s, o;
  var l = h(a), i = h(l), c = m(l, 2);
  ft(c, 20, () => n(r), (g) => g, (g, _) => {
    var w = Hf();
    let p;
    var k = h(w);
    B(
      (S) => {
        p = Ue(w, 1, "svelte-1q5l86f", null, p, S), I(k, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Ls(t.shot) })
      ]
    ), x(g, w);
  });
  var u = m(c, 2), d = h(u);
  {
    var v = (g) => {
      var _ = cn("Discard");
      x(g, _);
    }, f = (g) => {
      var _ = Yf(), w = Je(_), p = h(w);
      B(() => I(p, t.shot.old ? "Turned down before" : "Discarded")), x(g, _);
    };
    Z(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  B(
    (g, _) => {
      s = Ue(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(a, "data-shot", t.shot.s), ce(a, "data-at", t.box.index), o = Lt(a, "", o, g), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", _), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${kc(t.shot.th)})` : null
      }),
      () => Oo(t.shot)
    ]
  ), X("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), X("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), X("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), x(e, a), Et();
}
Ot(["contextmenu", "click"]);
const Sc = "photos.theme", Mc = "dark";
function il() {
  return document.documentElement.dataset.theme === "light" ? "light" : Mc;
}
function Wf() {
  const e = localStorage.getItem(Sc), t = e === "dark" || e === "light" ? e : Mc;
  return document.documentElement.dataset.theme = t, t;
}
function cl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Sc, e), e;
}
var Gf = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Vf = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Xf = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Bo(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ te(Pt(il()));
  const a = /* @__PURE__ */ N(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Xf(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = Gf();
      x(u, d);
    }, c = (u) => {
      var d = Vf();
      x(u, d);
    };
    Z(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  B(() => {
    ce(s, "title", n(a)), ce(s, "aria-label", n(a));
  }), X("click", s, () => y(r, cl(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), Et();
}
Ot(["click"]);
var Zf = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), Jf = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ec(e, t) {
  Mt(t, !0);
  let r = J(t, "children", 3, void 0), a = J(t, "wide", 3, !1), s = J(t, "height", 15, 0);
  var o = Jf();
  let l;
  var i = h(o), c = h(i), u = h(c), d = m(c, 2), v = h(d);
  {
    var f = (p) => {
      var k = Wn(), S = Je(k);
      us(S, r), x(p, k);
    }, g = (p) => {
      var k = Zf();
      x(p, k);
    };
    Z(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var _ = m(d, 2), w = h(_);
  Bo(w, {}), Xt(i, (p) => Zt?.(p)), Ca(() => qr(i, "clientHeight", s)), B(() => l = Ue(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), X("click", u, () => location.assign("/")), x(e, o), Et();
}
Ot(["click"]);
var Qf = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), $f = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), eh = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), th = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), nh = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), rh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), ah = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), sh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), oh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function lh(e, t) {
  Mt(t, !0);
  const r = 15, a = /* @__PURE__ */ N(() => t.members[t.index]), s = /* @__PURE__ */ N(() => n(a).twin ?? t.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ N(() => {
    const re = t.members.findIndex((Ze) => Ze.g === n(a).g), Re = t.members.filter((Ze) => Ze.g === n(a).g).length, Ve = Re > r ? t.index : re + Math.floor((Re - 1) / 2), et = Math.max(0, Math.min(Ve - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(et, et + r).map((Ze, je) => ({ item: Ze, at: et + je }));
  }), l = /* @__PURE__ */ N(() => t.members.map((re, Re) => ({ item: re, at: Re })).filter(({ item: re, at: Re }) => Math.abs(Re - t.index) < 2 || re.g === n(a).g && Math.abs(Re - t.index) < 12));
  let i = /* @__PURE__ */ te(0), c = /* @__PURE__ */ te(0);
  function u(re) {
    if (!re.w || !re.h) return { w: n(i), h: n(c) };
    const Re = Math.min(n(i) / re.w, n(c) / re.h);
    return { w: Math.round(re.w * Re), h: Math.round(re.h * Re) };
  }
  let d = /* @__PURE__ */ te(null);
  Ct(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ te(null);
  Ct(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = oh(), g = h(f), _ = h(g), w = h(_), p = m(_, 2), k = h(p), S = m(p, 2);
  {
    var R = (re) => {
      var Re = Qf(), Ve = h(Re);
      B((et) => I(Ve, et), [() => Ls(n(a))]), x(re, Re);
    }, A = /* @__PURE__ */ N(() => Ls(n(a)));
    Z(S, (re) => {
      n(A) && re(R);
    });
  }
  var L = m(S, 4), z = h(L), q = m(L, 2);
  Xt(q, (re) => Zt?.(re));
  var H = m(g, 2), D = h(H);
  Xt(D, (re) => Zt?.(re));
  var P = m(D, 2);
  let W;
  var K = h(P);
  ft(K, 21, () => n(l), ({ item: re, at: Re }) => re.s, (re, Re) => {
    let Ve = () => n(Re).item, et = () => n(Re).at;
    const Ze = /* @__PURE__ */ N(() => u(Ve()));
    var je = $f();
    let tt, _e;
    B(
      (Ie, Be) => {
        ce(je, "src", Ie), tt = Ue(je, 1, "svelte-nogjv9", null, tt, { now: et() === t.index }), _e = Lt(je, "", _e, Be);
      },
      [
        () => $d(Ve()),
        () => ({
          width: `${n(Ze).w ?? ""}px`,
          height: `${n(Ze).h ?? ""}px`,
          "background-image": `url(${Oo(Ve()) ?? ""})`
        })
      ]
    ), x(re, je);
  });
  var le = m(K, 2);
  {
    var Q = (re) => {
      var Re = eh();
      x(re, Re);
    };
    Z(le, (re) => {
      n(s) && re(Q);
    });
  }
  var ye = m(P, 2);
  {
    var ae = (re) => {
      const Re = /* @__PURE__ */ N(() => u(n(s)));
      var Ve = th(), et = h(Ve), Ze = h(et);
      let je;
      var tt = m(et, 2), _e = h(tt);
      B(
        (Ie) => {
          ce(Ze, "src", `/d/${n(s).s ?? ""}.webp`), je = Lt(Ze, "", je, {
            width: `${n(Re).w ?? ""}px`,
            height: `${n(Re).h ?? ""}px`
          }), I(_e, `Already in your library${Ie ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Lo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(re, Ve);
    };
    Z(ye, (re) => {
      n(s) && re(ae);
    });
  }
  var Se = m(ye, 2);
  Xt(Se, (re) => Zt?.(re));
  var G = m(H, 2), Ye = h(G);
  ft(Ye, 21, () => n(o), ({ item: re, at: Re }) => re.s, (re, Re) => {
    let Ve = () => n(Re).item, et = () => n(Re).at;
    var Ze = nh();
    let je;
    var tt = h(Ze);
    B(
      (_e) => {
        je = Ue(Ze, 1, "small svelte-nogjv9", null, je, {
          now: et() === t.index,
          out: !t.kept[Ve().s],
          linked: et() > 0 && t.members[et() - 1].g === Ve().g
        }), ce(Ze, "aria-label", Ve().files[0]), ce(tt, "src", _e);
      },
      [() => Oo(Ve())]
    ), X("click", Ze, () => t.ongo(et() - t.index)), x(re, Ze);
  }), pn(Ye, (re) => y(v, re), () => n(v));
  var ge = m(Ye, 2), ue = h(ge);
  {
    var Ee = (re) => {
      var Re = ah(), Ve = h(Re);
      {
        var et = (je) => {
          var tt = rh(), _e = m(Je(tt));
          B(() => I(_e, ` of ${t.group.length ?? ""}`)), x(je, tt);
        }, Ze = (je) => {
          var tt = cn();
          B((_e) => I(tt, `${_e ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(je, tt);
        };
        Z(Ve, (je) => {
          t.best ? je(et) : je(Ze, -1);
        });
      }
      x(re, Re);
    };
    Z(ue, (re) => {
      t.group.length > 1 && re(Ee);
    });
  }
  var ee = m(ue, 2);
  let he;
  var me = h(ee), Te = m(ee, 2), Ae = h(Te), xe = m(Ae), $e = h(xe), Pe = m(Te, 2);
  {
    var De = (re) => {
      var Re = sh();
      X("click", Re, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), x(re, Re);
    };
    Z(Pe, (re) => {
      t.group.length > 1 && re(De);
    });
  }
  Xt(ge, (re) => Zt?.(re)), pn(f, (re) => y(d, re), () => n(d)), B(
    (re, Re, Ve, et) => {
      ce(f, "aria-label", n(a).files[0]), I(w, re), I(k, `${Re ?? ""}${Ve ?? ""} · ${et ?? ""}`), I(z, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, W = Ue(P, 1, "svelte-nogjv9", null, W, { out: !t.kept[n(a).s] }), Se.disabled = t.index === t.members.length - 1, he = Ue(ee, 1, "state svelte-nogjv9", null, he, { gone: !t.kept[n(a).s] }), I(me, t.kept[n(a).s] ? "Keeping" : "Discarded"), I(Ae, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), I($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Lo(mc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), Nt("cancel", f, (re) => {
    re.preventDefault(), t.onclose();
  }), Nt("wheel", f, (re) => re.preventDefault()), X("click", q, function(...re) {
    t.onclose?.apply(this, re);
  }), X("click", D, () => t.ongo(-1)), qr(K, "clientWidth", (re) => y(i, re)), qr(K, "clientHeight", (re) => y(c, re)), X("click", Se, () => t.ongo(1)), X("click", Te, function(...re) {
    t.onflip?.apply(this, re);
  }), x(e, f), Et();
}
Ot(["click"]);
var ih = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ch = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), uh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), dh = /* @__PURE__ */ T("<div><!></div>"), fh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), hh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), vh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), gh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), ph = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), mh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Bl = /* @__PURE__ */ T("<li> </li>"), _h = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), bh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), wh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), yh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), xh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), kh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Sh(e, t) {
  Mt(t, !0);
  let r = J(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ te([]), o = /* @__PURE__ */ te(Pt({})), l = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te("all"), u = /* @__PURE__ */ te([]), d = /* @__PURE__ */ te(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ te(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ te(!1), _ = /* @__PURE__ */ te(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ te([]), p = /* @__PURE__ */ te(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ te(0), S = /* @__PURE__ */ te(0), R = /* @__PURE__ */ te(800), A = /* @__PURE__ */ te(56);
  const L = /* @__PURE__ */ N(() => xc(n(s))), z = /* @__PURE__ */ N(() => new Set([...n(L).values()].filter((j) => j.length > 1).map((j) => io(j).s))), q = /* @__PURE__ */ N(() => Ff(n(u), n(k))), H = /* @__PURE__ */ N(() => n(q).rows.filter((j) => j.top + j.height > n(S) - a && j.top < n(S) + n(R) + a)), D = /* @__PURE__ */ N(() => {
    const j = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const U of n(s))
      n(o)[U.s] ? (j.keeping += 1, j.bytes += U.bytes, U.k === "video" && (j.videos += 1)) : U.old || (j.discarding += 1);
    return j;
  }), P = /* @__PURE__ */ N(() => Io(n(D).keeping - n(D).videos, n(D).videos)), W = /* @__PURE__ */ N(() => Object.keys(Es).map((j) => [
    j,
    n(s).reduce((U, fe) => U + (Es[j].has(fe, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function K() {
    try {
      y(s, Bf((await Hn.shots()).shots)), y(o, Object.fromEntries(n(s).map((j) => [j.s, j.keep])), !0), n(l) ? y(u, jl(n(c), n(s), n(o))) : await ae(Q.view ?? n(c)), y(l, !0);
    } catch (j) {
      y(i, j.message, !0);
    }
  }
  const le = "photos.import.places";
  let Q = {};
  const ye = () => {
    n(l) && (Q = {
      ...Q,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(le, JSON.stringify(Q)));
  };
  mn(() => {
    const j = JSON.parse(sessionStorage.getItem(le) ?? "{}");
    j.of === t.batch.created_at && (Q = j), K();
  });
  async function ae(j) {
    ye();
    const U = j === n(c) && n(l) ? 0 : Q[j] ?? 0;
    y(c, j, !0), y(u, jl(j, n(s), n(o), n(L))), y(d, 0), y(v, f = !1, !0), await Br(), scrollTo(0, U);
  }
  let Se = Promise.resolve();
  function G(j) {
    for (const [U, fe] of j) n(o)[U] = fe;
    Se = Se.then(async () => {
      try {
        for (const U of [!0, !1]) {
          const fe = j.filter((Ce) => Ce[1] === U).map((Ce) => Ce[0]);
          fe.length && await Hn.choose(U ? "keep" : "discard", fe);
        }
        y(i, "");
      } catch (U) {
        await K(), y(i, `That was not saved. ${U.message}`);
      }
    });
  }
  function Ye(j) {
    const U = j.filter(([fe, Ce]) => n(o)[fe.s] !== Ce).map(([fe, Ce]) => [fe.s, Ce]);
    return U.length ? (y(w, [
      ...n(w),
      U.map(([fe, Ce]) => [fe, !Ce])
    ]), G(U), !0) : !1;
  }
  function ge() {
    const j = n(w).at(-1);
    if (!j) return;
    y(w, n(w).slice(0, -1)), G(j);
    const U = n(u).findIndex((fe) => fe.s === j[0][0]);
    U >= 0 && me(U);
  }
  const ue = (j, U) => Ye(n(L).get(j).map((fe) => [fe, U]));
  function Ee(j) {
    const U = io(n(L).get(j));
    Ye(n(L).get(j).map((fe) => [fe, fe === U])), n(g) && n(u).includes(U) && me(n(u).indexOf(U));
  }
  function ee(j) {
    y(d, j, !0), f = y(g, !0);
  }
  function he(j) {
    const U = [
      { label: "Open", run: () => ee(n(u).indexOf(j)) },
      {
        label: n(o)[j.s] ? "Discard" : "Keep",
        run: () => Ye([[j, !n(o)[j.s]]])
      }
    ];
    return n(L).get(j.g).length < 2 ? U : [
      ...U,
      {
        label: "Keep only the best alike",
        run: () => Ee(j.g)
      },
      { label: "Keep all alike", run: () => ue(j.g, !0) },
      { label: "Discard all alike", run: () => ue(j.g, !1) }
    ];
  }
  async function me(j) {
    y(d, Math.min(Math.max(j, 0), n(u).length - 1), !0), y(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Br();
    const U = Te(n(d));
    if (!U) return;
    const fe = n(A) + 30;
    U.top < scrollY ? scrollTo({ top: U.top - 12 }) : U.top + U.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: U.top + U.height + fe - innerHeight + 90 });
  }
  const Te = (j) => n(q).rows.find((U) => U.tiles?.some((fe) => fe.index === j));
  function Ae() {
    const j = Te(n(d)), U = j && j.top + n(A) + 30 - scrollY;
    return f && j && U + j.height > n(A) && U < innerHeight;
  }
  function xe(j) {
    if (!j.movementX && !j.movementY) return;
    const U = j.target.closest("[data-shot]");
    U && (y(d, Number(U.dataset.at), !0), f = !0, y(v, !1));
  }
  function $e(j) {
    if (n(_) || n(p) || !n(u).length || j.altKey || j.metaKey) return;
    const U = j.key.length === 1 ? j.key.toLowerCase() : j.key, fe = n(u)[n(d)];
    if (j.ctrlKey) {
      if (U !== "z") return;
      ge();
    } else if (U === "Escape") y(g, !1);
    else if (U === "?") y(_, "keys");
    else if (U === "u") ge();
    else {
      if ((U === "Enter" || U === " ") && j.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Pe.has(U)) {
        if (!n(g) && !Ae()) me(re());
        else if (n(g) && (U === "ArrowUp" || U === "ArrowDown"))
          me(jf(n(u), n(d), U === "ArrowDown" ? 1 : -1));
        else if (U.startsWith("Arrow")) me(Df(n(q).rows, n(d), U));
        else if (U === "Enter" || U === " ")
          y(g, !n(g)), y(v, !0);
        else if (U === "a") ue(fe.g, !0);
        else if (U === "b") Ee(fe.g);
        else if (U === "k") Ye([[fe, !0]]);
        else if ((U === "x" || U === "Delete") && j.shiftKey) ue(fe.g, !1);
        else if (U === "x" || U === "Delete") {
          const Ce = n(o)[fe.s];
          Ye([[fe, !Ce]]), Ce && n(g) && me(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !j.ctrlKey && U.length === 1 && y(v, f, !0), j.preventDefault();
  }
  const Pe = /* @__PURE__ */ new Set([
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
  function De(j) {
    const U = j.filter((fe) => n(u)[fe].k === "video").length;
    return Io(j.length - U, U);
  }
  function re() {
    return n(q).rows.find((U) => U.tiles?.some((fe) => fe.index !== void 0) && U.top >= scrollY)?.tiles.find((U) => U.index !== void 0).index ?? 0;
  }
  function Re(j) {
    const U = n(L).get(j.g), fe = U.filter((ne) => n(o)[ne.s]), Ce = j.size < U.length ? `${j.size} of ${U.length} alike` : `${U.length} alike`;
    return {
      several: U.length > 1,
      says: U.length > 1 ? Ce : "Like one you have",
      twin: U.length > 1 && U.some((ne) => ne.twin) ? "and like one you have" : "",
      keeping: fe.length < U.length ? `keeping ${fe.length ? dt(fe.length) : "none"}` : "",
      best: fe.length === 1 && fe[0] === io(U),
      all: fe.length === U.length,
      none: !fe.length
    };
  }
  var Ve = kh();
  Nt("keydown", nn, $e), Nt("pagehide", nn, ye);
  var et = Je(Ve);
  Ec(et, {
    wide: !0,
    get height() {
      return n(A);
    },
    set height(j) {
      y(A, j, !0);
    },
    children: (j, U) => {
      var fe = Wn(), Ce = Je(fe);
      ft(Ce, 17, () => n(W), ([ne, be]) => ne, (ne, be) => {
        var ze = /* @__PURE__ */ N(() => $r(n(be), 2));
        let C = () => n(ze)[0], $ = () => n(ze)[1];
        var Y = Wn(), se = Je(Y);
        {
          var Me = (we) => {
            var ve = ih();
            let ke;
            var Ne = h(ve), qe = m(Ne), Ge = h(qe);
            B(
              (Qe) => {
                ke = Ue(ve, 1, "menu", null, ke, { on: n(c) === C() }), ce(ve, "aria-pressed", n(c) === C()), I(Ne, `${Es[C()].label ?? ""} `), I(Ge, Qe);
              },
              [() => dt($())]
            ), X("click", ve, () => ae(C())), x(we, ve);
          };
          Z(se, (we) => {
            ($() || C() === "all" || C() === n(c)) && we(Me);
          });
        }
        x(ne, Y);
      }), x(j, fe);
    },
    $$slots: { default: !0 }
  });
  var Ze = m(et, 2);
  let je;
  var tt = h(Ze);
  let _e;
  ft(tt, 21, () => n(H), (j) => j.top, (j, U) => {
    var fe = Wn(), Ce = Je(fe);
    {
      var ne = (ze) => {
        var C = hh();
        let $;
        var Y = h(C);
        ft(Y, 17, () => n(U).panels, (Me) => Me.x, (Me, we) => {
          var ve = dh();
          let ke, Ne;
          var qe = h(ve);
          {
            var Ge = (Qe) => {
              const He = /* @__PURE__ */ N(() => Re(n(we)));
              var it = uh(), mt = Je(it), St = h(mt), Rt = h(St), qt = m(St, 2);
              {
                var Jt = (It) => {
                  var rn = cn();
                  B((de) => I(rn, de), [
                    () => [n(He).twin, n(He).keeping].filter(Boolean).join(", ")
                  ]), x(It, rn);
                };
                Z(qt, (It) => {
                  n(we).w > 480 && It(Jt);
                });
              }
              var Ht = m(mt, 2);
              {
                var pe = (It) => {
                  var rn = ch(), de = Je(rn), Fe = m(de, 2), Ke = m(Fe, 2);
                  B(() => {
                    de.disabled = n(He).best, Fe.disabled = n(He).all, Ke.disabled = n(He).none;
                  }), X("click", de, () => Ee(n(we).g)), X("click", Fe, () => ue(n(we).g, !0)), X("click", Ke, () => ue(n(we).g, !1)), x(It, rn);
                };
                Z(Ht, (It) => {
                  n(He).several && It(pe);
                });
              }
              B(() => I(Rt, n(He).says)), x(Qe, it);
            };
            Z(qe, (Qe) => {
              n(we).label && Qe(Ge);
            });
          }
          B(() => {
            ke = Ue(ve, 1, "panel svelte-1bn1j5r", null, ke, { first: n(we).label, last: n(we).last }), Ne = Lt(ve, "", Ne, {
              left: `${n(we).x ?? ""}px`,
              width: `${n(we).w ?? ""}px`,
              height: `${n(we).h ?? ""}px`
            });
          }), x(Me, ve);
        });
        var se = m(Y, 2);
        ft(se, 17, () => n(U).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, we) => {
          var ve = Wn(), ke = Je(ve);
          {
            var Ne = (Ge) => {
              var Qe = fh();
              let He;
              var it = h(Qe);
              B(() => {
                He = Lt(Qe, "", He, {
                  left: `${n(we).x ?? ""}px`,
                  top: `${n(we).y ?? ""}px`,
                  width: `${n(we).w ?? ""}px`,
                  height: `${n(we).h ?? ""}px`
                }), ce(it, "src", `/t/${n(we).twin.s ?? ""}.webp`);
              }), x(Ge, Qe);
            }, qe = (Ge) => {
              const Qe = /* @__PURE__ */ N(() => n(u)[n(we).index]);
              {
                let He = /* @__PURE__ */ N(() => n(z).has(n(Qe).s)), it = /* @__PURE__ */ N(() => n(v) && n(d) === n(we).index);
                Kf(Ge, {
                  get shot() {
                    return n(Qe);
                  },
                  get box() {
                    return n(we);
                  },
                  get kept() {
                    return n(o)[n(Qe).s];
                  },
                  get best() {
                    return n(He);
                  },
                  get focused() {
                    return n(it);
                  },
                  onopen: () => ee(n(we).index),
                  onflip: () => Ye([[n(Qe), !n(o)[n(Qe).s]]]),
                  onmenu: (mt) => {
                    mt.preventDefault(), y(d, n(we).index, !0), y(p, { x: mt.clientX, y: mt.clientY, shot: n(Qe) });
                  }
                });
              }
            };
            Z(ke, (Ge) => {
              n(we).twin ? Ge(Ne) : Ge(qe, -1);
            });
          }
          x(Me, ve);
        }), B(() => $ = Lt(C, "", $, {
          top: `${n(U).top ?? ""}px`,
          height: `${n(U).height ?? ""}px`
        })), x(ze, C);
      }, be = (ze) => {
        var C = vh();
        let $;
        var Y = h(C), se = m(Y), Me = h(se);
        B(
          (we, ve) => {
            $ = Lt(C, "", $, { top: `${n(U).top ?? ""}px` }), I(Y, `${we ?? ""} `), I(Me, ve);
          },
          [
            () => Lo(n(U).day),
            () => De(n(U).indices)
          ]
        ), x(ze, C);
      };
      Z(Ce, (ze) => {
        n(U).tiles ? ze(ne) : ze(be, -1);
      });
    }
    x(j, fe);
  });
  var Ie = m(tt, 2);
  {
    var Be = (j) => {
      var U = gh(), fe = h(U);
      B(() => I(fe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(j, U);
    };
    Z(Ie, (j) => {
      n(l) && !n(u).length && j(Be);
    });
  }
  var at = m(Ze, 2);
  {
    var Xe = (j) => {
      var U = mh(), fe = h(U);
      {
        var Ce = (Ge) => {
          var Qe = ph(), He = h(Qe);
          B(() => I(He, n(i) || r())), x(Ge, Qe);
        };
        Z(fe, (Ge) => {
          (n(i) || r()) && Ge(Ce);
        });
      }
      var ne = m(fe, 2), be = h(ne);
      let ze;
      var C = m(h(be)), $ = h(C), Y = m(C, 4);
      let se;
      var Me = h(Y), we = m(be, 2), ve = m(we, 2), ke = m(ve, 2), Ne = m(ke, 2), qe = h(Ne);
      Xt(ne, (Ge) => Zt?.(Ge)), B(
        (Ge, Qe, He) => {
          ze = Lt(be, "", ze, Ge), I($, Qe), se = Ue(Y, 1, "svelte-1bn1j5r", null, se, { some: n(D).discarding }), I(Me, He), ke.disabled = !n(w).length, Ne.disabled = !n(l), I(qe, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(D).keeping),
          () => dt(n(D).discarding)
        ]
      ), X("click", we, () => y(_, "cancel")), X("click", ve, () => y(_, "keys")), X("click", ke, ge), X("click", Ne, () => y(_, "add")), x(j, U);
    };
    Z(at, (j) => {
      (n(l) || n(i)) && j(Xe);
    });
  }
  var We = m(at, 2);
  {
    var st = (j) => {
      {
        let U = /* @__PURE__ */ N(() => he(n(p).shot));
        _c(j, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(U);
          },
          onclose: () => y(p, null)
        });
      }
    };
    Z(We, (j) => {
      n(p) && j(st);
    });
  }
  var Tt = m(We, 2);
  {
    var xt = (j) => {
      const U = /* @__PURE__ */ N(() => n(L).get(n(u)[n(d)].g));
      {
        let fe = /* @__PURE__ */ N(() => n(z).has(n(u)[n(d)].s));
        lh(j, {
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
            return n(fe);
          },
          get group() {
            return n(U);
          },
          ongo: (Ce) => me(n(d) + Ce),
          onflip: () => Ye([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Ee(n(u)[n(d)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    Z(Tt, (j) => {
      n(g) && n(u)[n(d)] && j(xt);
    });
  }
  var kt = m(Tt, 2);
  {
    var ot = (j) => {
      {
        let U = /* @__PURE__ */ N(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ N(() => n(P) ? `Add ${n(P)}` : "Finish");
        lo(j, {
          get title() {
            return n(U);
          },
          get yes() {
            return n(fe);
          },
          onno: () => y(_, ""),
          onyes: async () => {
            y(_, ""), await Se, t.onadd();
          },
          children: (Ce, ne) => {
            var be = _h(), ze = h(be);
            {
              var C = (ve) => {
                var ke = Bl(), Ne = h(ke);
                B((qe) => I(Ne, `${qe ?? ""} will be copied into the library.`), [() => In(n(D).bytes)]), x(ve, ke);
              };
              Z(ze, (ve) => {
                n(P) && ve(C);
              });
            }
            var $ = m(ze, 2);
            {
              var Y = (ve) => {
                var ke = Bl(), Ne = h(ke);
                B((qe) => I(Ne, `The ${qe ?? ""} discarded will be remembered as turned down.`), [() => dt(n(D).discarding)]), x(ve, ke);
              };
              Z($, (ve) => {
                n(D).discarding && ve(Y);
              });
            }
            var se = m($, 2), Me = m(h(se)), we = h(Me);
            B(
              (ve) => {
                ce(Me, "title", t.batch.source), I(we, ve);
              },
              [() => Xs(t.batch.source)]
            ), x(Ce, be);
          },
          $$slots: { default: !0 }
        });
      }
    }, At = (j) => {
      lo(j, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (U, fe) => {
          var Ce = bh();
          x(U, Ce);
        },
        $$slots: { default: !0 }
      });
    }, ut = (j) => {
      lo(j, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(_, ""),
        onyes: () => y(_, ""),
        children: (U, fe) => {
          var Ce = xh(), ne = Je(Ce);
          ft(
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
            ([be, ze]) => be,
            (be, ze) => {
              var C = /* @__PURE__ */ N(() => $r(ze, 2));
              let $ = () => n(C)[0], Y = () => n(C)[1];
              var se = yh(), Me = Je(se);
              ft(Me, 20, () => $().split(" "), (ke) => ke, (ke, Ne) => {
                var qe = wh(), Ge = h(qe);
                B(() => I(Ge, Ne)), x(ke, qe);
              });
              var we = m(Me, 2), ve = h(we);
              B(() => I(ve, Y())), x(be, se);
            }
          ), x(U, Ce);
        },
        $$slots: { default: !0 }
      });
    };
    Z(kt, (j) => {
      n(_) === "add" ? j(ot) : n(_) === "cancel" ? j(At, 1) : n(_) === "keys" && j(ut, 2);
    });
  }
  B(() => {
    je = Lt(Ze, "", je, { "padding-top": `${n(A) + 30}px` }), _e = Lt(tt, "", _e, { height: `${n(q).height ?? ""}px` });
  }), jd("y", () => n(S), (j) => y(S, j, !0)), vc("innerHeight", (j) => y(R, j, !0)), X("pointermove", tt, xe), qr(tt, "clientWidth", (j) => y(k, j)), x(e, Ve), Et();
}
Ot(["click", "pointermove"]);
var Mh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Eh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Th = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Ah = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Rh(e, t) {
  Mt(t, !0);
  let r = J(t, "error", 3, ""), a = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // until the first answer
  ), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te(void 0);
  async function u() {
    y(s, (await Hn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    y(o, !0), y(i, "");
    try {
      const f = (await Hn.pick()).path;
      f && (y(a, f, !0), await Br(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      y(i, f.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function v(f) {
    y(l, f, !0), y(i, ""), await t.onscan(f), y(l, "");
  }
  ol(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var _ = Ah(), w = m(Je(_), 2);
      ft(
        w,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, W) => {
          var K = Mh(), le = m(h(K), 2), Q = h(le), ye = h(Q), ae = m(Q, 2), Se = h(ae), G = m(le, 2), Ye = h(G);
          B(
            (ge, ue) => {
              K.disabled = !!n(l), ce(K, "title", n(W).path), I(ye, n(W).label || "Card"), I(Se, `${ge ?? ""} · ${ue ?? ""} on it`), I(Ye, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => Xs(n(W).path, 40),
              () => In(n(W).used)
            ]
          ), X("click", K, () => v(n(W).path)), x(P, K);
        },
        (P) => {
          var W = Eh(), K = h(W);
          B(() => I(K, n(s) ? "Put a card in and it will show up here." : "")), x(P, W);
        }
      );
      var p = m(w, 2), k = m(h(p), 2), S = h(k);
      Ii(S);
      var R = m(S, 2), A = h(R), L = m(R, 2);
      let z;
      var q = h(L);
      pn(L, (P) => y(c, P), () => n(c));
      var H = m(p, 2);
      {
        var D = (P) => {
          var W = Th(), K = h(W);
          B(() => I(K, n(i) || r())), x(P, W);
        };
        Z(H, (P) => {
          (n(i) || r()) && P(D);
        });
      }
      B(
        (P, W) => {
          ce(S, "title", n(a)), R.disabled = n(o), I(A, n(o) ? "Choosing…" : "Choose…"), z = Ue(L, 1, "menu", null, z, P), L.disabled = W, I(q, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Nt("submit", p, (P) => {
        P.preventDefault(), v(n(a));
      }), hc(S, () => n(a), (P) => y(a, P)), X("click", R, d), x(f, _);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ot(["click"]);
var zh = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ph = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ch = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Oh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Lh = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Nh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ih = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), Fh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Dh = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), jh = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Bh(e, t) {
  Mt(t, !0);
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
  ], s = /* @__PURE__ */ N(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ N(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ N(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ N(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ N(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(c) ? In(_) : dt(_), d = /* @__PURE__ */ N(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ N(() => n(d) > 0.05 ? tf(n(l).left) : ""), f = /* @__PURE__ */ N(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), g = /* @__PURE__ */ N(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ N(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    ol(e, {
      get title() {
        return n(_);
      },
      children: (w, p) => {
        var k = jh(), S = Je(k), R = h(S), A = m(S, 2);
        {
          var L = (z) => {
            var q = Dh(), H = Je(q);
            Po(H, () => n(i), (ge) => {
              var ue = zh();
              let Ee;
              var ee = h(ue);
              let he;
              B(
                (me) => {
                  Ee = Ue(ue, 1, "track svelte-1p70u5a", null, Ee, { unknown: t.running && !n(d) }), ce(ue, "aria-label", r[n(o)[n(i)]]), ce(ue, "aria-valuenow", me), he = Lt(ee, "", he, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(ge, ue);
            });
            var D = m(H, 2), P = h(D), W = h(P), K = m(P, 2), le = h(K), Q = m(D, 2);
            ft(Q, 22, () => n(o), (ge) => ge, (ge, ue, Ee) => {
              var ee = Ch();
              let he;
              var me = h(ee), Te = h(me);
              {
                var Ae = ($e) => {
                  var Pe = Ph();
                  x($e, Pe);
                };
                Z(Te, ($e) => {
                  n(Ee) < n(i) && $e(Ae);
                });
              }
              var xe = m(me);
              B(() => {
                ce(ee, "aria-current", n(Ee) === n(i) ? "step" : void 0), he = Ue(ee, 1, "svelte-1p70u5a", null, he, {
                  done: n(Ee) < n(i),
                  now: n(Ee) === n(i),
                  still: !t.running
                }), I(xe, ` ${r[ue] ?? ""}`);
              }), x(ge, ee);
            });
            var ye = m(Q, 2);
            {
              var ae = (ge) => {
                var ue = Lh(), Ee = h(ue), ee = h(Ee), he = h(ee), me = m(ee), Te = h(me), Ae = m(Ee, 2);
                ft(Ae, 17, () => n(f), ([xe, $e]) => xe, (xe, $e) => {
                  var Pe = /* @__PURE__ */ N(() => $r(n($e), 2));
                  let De = () => n(Pe)[0], re = () => n(Pe)[1];
                  var Re = Oh(), Ve = h(Re), et = h(Ve), Ze = m(Ve), je = h(Ze);
                  B(
                    (tt) => {
                      Ue(Re, 1, Gs(De()), "svelte-1p70u5a"), I(et, tt), I(je, re());
                    },
                    [
                      () => t.batch?.files ? dt(t.batch.counts[De()] ?? 0) : "–"
                    ]
                  ), x(xe, Re);
                }), B(
                  (xe, $e) => {
                    I(he, xe), I(Te, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? dt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${In(t.batch.bytes)}` : ""
                  ]
                ), x(ge, ue);
              };
              Z(ye, (ge) => {
                n(s) || ge(ae);
              });
            }
            var Se = m(ye, 2);
            {
              var G = (ge) => {
                var ue = Nh(), Ee = m(h(ue), 2);
                X("click", Ee, function(...ee) {
                  t.onstop?.apply(this, ee);
                }), x(ge, ue);
              }, Ye = (ge) => {
                var ue = Fh(), Ee = h(ue);
                let ee;
                var he = h(Ee), me = m(Ee, 2);
                {
                  var Te = (xe) => {
                    var $e = Ih();
                    X("click", $e, function(...Pe) {
                      t.oncancel?.apply(this, Pe);
                    }), x(xe, $e);
                  };
                  Z(me, (xe) => {
                    n(s) || xe(Te);
                  });
                }
                var Ae = m(me, 2);
                B(
                  (xe) => {
                    ee = Ue(Ee, 1, "svelte-1p70u5a", null, ee, xe), I(he, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), X("click", Ae, function(...xe) {
                  t.oncontinue?.apply(this, xe);
                }), x(ge, ue);
              };
              Z(Se, (ge) => {
                t.running ? ge(G) : ge(Ye, -1);
              });
            }
            B(
              (ge) => {
                I(W, `${ge ?? ""} `), I(le, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(z, q);
          };
          Z(A, (z) => {
            t.running !== "drop" && z(L);
          });
        }
        B(
          (z) => {
            ce(S, "title", t.batch?.source), I(R, `${z ?? ""} `);
          },
          [
            () => t.batch ? Xs(t.batch.source, 72) : ""
          ]
        ), x(w, k);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Ot(["click"]);
var qh = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Hh = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Yh = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Uh(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ te(Pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ N(() => n(r)?.batch ?? null), i = /* @__PURE__ */ N(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      y(r, await Hn.status(), !0), y(a, "");
    } catch (w) {
      y(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await c();
    } catch (p) {
      await c(), y(a, p.message, !0);
    }
  }
  Ct(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = w ? `${w}…` : p ?? "Add photos";
  }), mn(() => {
    let w = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), w = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Wn(), f = Je(v);
  {
    var g = (w) => {
      {
        let p = /* @__PURE__ */ N(() => n(r).error || n(a));
        Sh(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Hn.add),
          oncancel: () => u(Hn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, _ = (w) => {
      var p = Yh(), k = Je(p);
      Ec(k, {});
      var S = m(k, 2), R = h(S);
      {
        var A = (D) => {
          var P = qh(), W = h(P);
          B(() => I(W, n(a) || "Loading…")), x(D, P);
        }, L = (D) => {
          var P = Hh();
          x(D, P);
        }, z = (D) => {
          {
            let P = /* @__PURE__ */ N(() => n(a) || n(r).error);
            Rh(D, {
              onscan: (W) => u(() => Hn.scan(W)),
              get error() {
                return n(P);
              }
            });
          }
        }, q = (D) => {
          Rf(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (D) => {
          {
            let P = /* @__PURE__ */ N(() => n(i) === "start" ? null : n(l)), W = /* @__PURE__ */ N(() => n(a) || n(r).error);
            Bh(D, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(W);
              },
              onstop: () => u(Hn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Hn.add() : Hn.scan()),
              oncancel: () => u(Hn.drop)
            });
          }
        };
        Z(R, (D) => {
          n(r) === null ? D(A) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(z, 2) : n(i) === "done" && !n(r).running ? D(q, 3) : D(H, -1) : D(L, 1);
        });
      }
      x(w, p);
    };
    Z(f, (w) => {
      n(i) === "review" && !n(r).running ? w(g) : w(_, -1);
    });
  }
  x(e, v), Et();
}
class Kh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = Fi(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Wh = /\(.+\)/, Gh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Vh extends Kh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = Wh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Gh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => hd(s, "change", o)
    );
  }
}
const Ra = "G:\\photos", ql = [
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
      value: t ? `${Ra}\\${t}\\${e.key}` : `${Ra}\\${e.key}`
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
function Tc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ra.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function ul(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Xh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Hl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Fs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Hl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Hl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Zh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Ac(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Zh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const bs = (e, t = yt, r = yt, a = yt, s = yt) => {
  var o = Jh(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), v = m(u, 2), f = h(v);
  B(
    (g, _) => {
      Ue(l, 1, Gs(t()), "svelte-1vgp6n7"), I(i, r()), I(d, g), I(f, _);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : In(s())
    ]
  ), x(e, o);
};
var Jh = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Qh = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function $h(e, t) {
  Mt(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const i = /* @__PURE__ */ N(() => a() === "loading");
  var c = Qh(), u = h(c);
  let d;
  var v = m(h(u), 2), f = h(v);
  bs(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(f, 2);
  bs(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = m(u, 2), w = m(h(_), 2), p = h(w);
  let k;
  var S = h(p);
  bs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  bs(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var A = m(p, 2), L = h(A), z = m(w, 2);
  let q;
  var H = h(z);
  {
    var D = (le) => {
      var Q = cn("This can take half a minute.");
      x(le, Q);
    }, P = (le) => {
      var Q = cn("Rules changed since this count. Recounting can take half a minute.");
      x(le, Q);
    }, W = (le) => {
      var Q = cn();
      B(() => I(Q, `Saved rules only, counted at ${s() ?? ""}.`)), x(le, Q);
    }, K = (le) => {
      var Q = cn("Not counted yet.");
      x(le, Q);
    };
    Z(H, (le) => {
      n(i) ? le(D) : o() ? le(P, 1) : a() ? le(W, 2) : le(K, -1);
    });
  }
  B(() => {
    d = Ue(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ue(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), A.disabled = n(i), I(L, n(i) ? "Counting…" : "Recount"), q = Ue(z, 1, "svelte-1vgp6n7", null, q, { stale: o() });
  }), X("click", A, function(...le) {
    t.onfiles?.apply(this, le);
  }), x(e, c), Et();
}
Ot(["click"]);
function Rc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function ev(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function tv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function zc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let Yl = "";
var nv = /* @__PURE__ */ T('<span class="badge"> </span>'), rv = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), av = /* @__PURE__ */ T('<button class="link">Clear</button>'), sv = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), ov = /* @__PURE__ */ T('<span class="n"> </span>'), lv = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), iv = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), cv = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), uv = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Pc(e, t) {
  Mt(t, !0);
  let r = J(t, "dimensions", 19, () => []), a = J(t, "filters", 19, () => ({})), s = J(t, "onfilter", 3, () => {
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
  }, i = (A) => {
    const [L, z] = [
      l[r()[A - 1]?.name],
      l[r()[A].name]
    ];
    return L !== void 0 && z !== void 0 && L !== z;
  };
  let c = /* @__PURE__ */ te(Pt(Yl)), u = /* @__PURE__ */ te("");
  const d = (A) => a()[A] ?? [], v = /* @__PURE__ */ N(() => r().find((A) => A.name === n(c)) ?? r().find((A) => d(A.name).length > 0) ?? r().find(({ one: A, options: L }) => !A && L.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ N(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ N(() => (n(v)?.options ?? []).filter((A) => n(f).every((L) => A.label.toLowerCase().includes(L))));
  function _(A) {
    y(c, Yl = A, !0), y(u, "");
  }
  function w(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), y(u, ""));
  }
  var p = uv(), k = h(p);
  ft(k, 23, r, (A) => A.name, (A, L, z, q) => {
    const H = /* @__PURE__ */ N(() => d(n(L).name).length);
    var D = rv();
    let P;
    var W = h(D), K = h(W), le = m(W, 2);
    {
      var Q = (ye) => {
        var ae = nv(), Se = h(ae);
        B(() => I(Se, n(H))), x(ye, ae);
      };
      Z(le, (ye) => {
        n(H) && ye(Q);
      });
    }
    B(
      (ye) => {
        P = Ue(D, 1, "item kind svelte-19tg5h7", null, P, ye), ce(D, "aria-selected", n(L) === n(v)), ce(D, "data-current", n(L) === n(v)), I(K, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(v),
          starts: i(n(z))
        })
      ]
    ), X("click", D, () => _(n(L).name)), x(A, D);
  });
  var S = m(k, 2);
  {
    var R = (A) => {
      var L = cv(), z = h(L), q = h(z), H = h(q), D = m(q, 2);
      {
        var P = (ye) => {
          var ae = av();
          X("click", ae, () => s()(n(v).name, [])), x(ye, ae);
        }, W = /* @__PURE__ */ N(() => d(n(v).name).length);
        Z(D, (ye) => {
          n(W) && ye(P);
        });
      }
      var K = m(z, 2);
      {
        var le = (ye) => {
          var ae = sv();
          B(() => ce(ae, "aria-label", `Search ${n(v).title ?? ""}`)), X("keydown", ae, w), hc(ae, () => n(u), (Se) => y(u, Se)), x(ye, ae);
        };
        Z(K, (ye) => {
          n(v).options.length > o && ye(le);
        });
      }
      var Q = m(K, 2);
      ft(
        Q,
        21,
        () => n(g),
        (ye) => ye.value,
        (ye, ae) => {
          const Se = /* @__PURE__ */ N(() => ev(n(v), a(), n(ae).value));
          var G = lv();
          let Ye;
          var ge = h(G), ue = m(ge, 2), Ee = h(ue), ee = m(ue, 2);
          {
            var he = (me) => {
              var Te = ov(), Ae = h(Te);
              B((xe) => I(Ae, xe), [() => dt(n(ae).count)]), x(me, Te);
            };
            Z(ee, (me) => {
              n(ae).count !== null && me(he);
            });
          }
          B(() => {
            Ye = Ue(G, 1, "item", null, Ye, { on: n(Se) }), ce(G, "role", n(v).one ? "radio" : "checkbox"), ce(G, "aria-checked", n(Se)), ce(G, "title", n(ae).label), Ue(ge, 1, Gs(n(v).one ? "tickmark" : "box")), I(Ee, n(ae).label);
          }), X("click", G, () => s()(n(v).name, tv(n(v), a(), n(ae).value))), x(ye, G);
        },
        (ye) => {
          var ae = iv(), Se = h(ae);
          B((G) => I(Se, G), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(ye, ae);
        }
      ), B(() => {
        ce(L, "aria-label", n(v).title), I(H, n(v).title), ce(Q, "role", n(v).one ? "radiogroup" : null), ce(Q, "aria-label", n(v).one ? n(v).title : null);
      }), x(A, L);
    };
    Z(S, (A) => {
      n(v) && A(R);
    });
  }
  x(e, p), Et();
}
Ot(["click", "keydown"]);
var dv = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ws(e, t) {
  Mt(t, !0);
  let r = J(t, "left", 3, 0), a = /* @__PURE__ */ te(null);
  mn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = dv();
  let o;
  var l = h(s);
  us(l, () => t.children), pn(s, (i) => y(a, i), () => n(a)), Xt(s, (i) => Zt?.(i)), B(() => {
    ce(s, "aria-label", t.label), o = Lt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    ll?.apply(this, i);
  }), ar(1, s, () => Ns, () => ({ duration: 180 })), ar(2, s, () => Ns, () => ({ duration: 110 })), x(e, s), Et();
}
Ot(["keydown"]);
var fv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), hv = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), vv = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), gv = /* @__PURE__ */ T("<!> <!>", 1), pv = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), mv = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Cc(e, t) {
  Mt(t, !0);
  let r = J(t, "offered", 3, null), a = J(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(t, "none", 3, !1), o = J(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ N(() => r()?.levels ?? []), i = /* @__PURE__ */ N(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ te(null);
  function u(R) {
    const A = { ...t.stacking, ...R };
    a().photos > 0 ? y(c, A, !0) : o()(A);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = mv(), f = h(v), g = m(h(f), 2);
  let _;
  var w = m(f, 2);
  {
    var p = (R) => {
      var A = gv(), L = Je(A);
      {
        var z = (D) => {
          var P = hv(), W = m(h(P), 2);
          ft(W, 21, () => n(l), (Q) => Q.value, (Q, ye) => {
            var ae = fv();
            let Se;
            var G = h(ae);
            B(() => {
              Se = Ue(ae, 1, "segment", null, Se, { on: n(ye).value === n(i) }), ce(ae, "aria-checked", n(ye).value === n(i)), I(G, n(ye).label);
            }), X("click", ae, () => d(n(ye).value)), x(Q, ae);
          });
          var K = m(W, 2), le = h(K);
          B((Q) => I(le, Q), [
            () => n(l).find((Q) => Q.value === n(i))?.hint ?? ""
          ]), x(D, P);
        };
        Z(L, (D) => {
          n(l).length && D(z);
        });
      }
      var q = m(L, 2);
      {
        var H = (D) => {
          var P = vv();
          x(D, P);
        };
        Z(q, (D) => {
          s() && D(H);
        });
      }
      x(R, A);
    };
    Z(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var A = pv(), L = h(A), z = h(L), q = m(L, 2), H = h(q), D = m(H, 2);
      B(
        (P) => I(z, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), X("click", H, () => y(c, null)), X("click", D, () => {
        const P = n(c);
        y(c, null), o()(P);
      }), x(R, A);
    };
    Z(k, (R) => {
      n(c) && R(S);
    });
  }
  B(() => {
    ce(f, "aria-checked", t.stacking.on), _ = Ue(g, 1, "switch", null, _, { on: t.stacking.on });
  }), X("click", f, () => u({ on: !t.stacking.on })), x(e, v), Et();
}
Ot(["click"]);
const Vt = 4, la = 220, Ds = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Ul = 384, _v = 0.9;
function bv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= Ul ? !1 : Math.max(t, r) * a >= Ul * _v;
}
const wv = 3;
function Oc(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Ds[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function Zs(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const dl = 28, qo = 34, yv = 24, js = 28, Lc = 14, Kl = 6, xv = 2, kv = 300 / la, Sv = 0.375, Mv = 0.95, Ev = 2e-3, Tv = 0.01, fl = 8;
function Er(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + fl && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Wl = 2 ** 20;
function Av(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Er(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const f = Math.round(Zs(e[v]) * Wl) / Wl, g = s ? Er(e, v, s) : u;
    l[v - t + 1] = l[v - t] + f, i[v - t + 1] = i[v - t] + f * Oc(a, e[v]), c[v - t + 1] = c[v - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, f) => c[f - t] - c[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, f) => l[f - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, f) {
      const g = d(v + 1, f), _ = o ? (js + Vt) * d(v, f) + Lc * g : (dl - Vt) * g;
      return (r - Vt * (f - v - 1) - _ + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function Rv(e, t, r, a, { fill: s, starts: o, started: l }) {
  const i = t - e, c = new Uint8Array(i);
  for (let _ = e, w; _ < t; _ = w) {
    for (w = _ + 1; w < t && !o(w); ) w++;
    (!o(_) || s(_, w) < r * Mv) && c.fill(1, _ - e, w - e);
  }
  const u = (_) => _ === e || _ === t || o(_) || c[_ - e] === 1, d = new Float64Array(i + 1).fill(1 / 0), v = new Int32Array(i + 1), f = new Uint8Array(i + 1);
  d[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!u(_)) continue;
    const w = _ === t ? a : o(_), p = c[_ - 1 - e];
    for (let k = _ - 1; k >= e && !(c[k - e] !== p || p && l(k + 1, _)); k--) {
      if (!u(k)) continue;
      const S = s(k, _);
      let R = Math.log(S / r) ** 2;
      if (S < r && R >= d[_ - e]) break;
      let A = 0;
      if (S > r) {
        const z = Ev + Tv * (1 - r / S);
        _ === t && !a ? R = 0 : w && z < R && ([R, A] = [z, 1]);
      }
      const L = d[k - e] + R;
      L < d[_ - e] && (d[_ - e] = L, v[_ - e] = k, f[_ - e] = A);
    }
  }
  const g = [];
  for (let _ = t; _ > e; _ = g[0].from) {
    const w = v[_ - e];
    g.unshift({ from: w, to: _, height: s(w, _), short: f[_ - e] === 1 });
  }
  return g;
}
function zv(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - fl, d = Av(e, t, r, o, l, i), v = c / (1 + Sv * c / r);
  let f = t, g = t;
  for (; f < u; ) {
    for (; g < u && d.wide(f, g) * v < r * Kl; ) g++;
    const _ = d.wide(f, g) * v < r * Kl;
    if (_ && !a) break;
    const w = Rv(f, g, v, _, d);
    _ || (w.length = Math.max(1, w.length - xv));
    for (const p of w) {
      const k = p.short || p.height > c * kv;
      s(p.from, p.to, Math.round(k ? v : p.height), k), f = p.to;
    }
  }
  return f;
}
function Ho(e, t, r, a, s, o, l = null, i = !1, c = la) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Vt : 0;
  return zv(t, r, a, s, (f, g, _, w = !1) => {
    const p = [];
    for (let S = f; l && S < g; S++) {
      const R = Er(t, S, l), A = S > 0 ? Er(t, S - 1, l) : void 0;
      R !== A && p.push({ at: S, day: R, month: A === void 0 || R?.slice(0, 7) !== A?.slice(0, 7) });
    }
    const k = p.length && !i ? qo + (f > 0 ? yv : 0) : 0;
    e.push({ top: d + k, height: _, from: f, to: g, lead: k, loose: w, days: p, beside: i }), d += k + _ + Vt;
  }, o, l, i, c);
}
function Hr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += js + Vt + (l > e.from ? Lc : 0) : l > e.from && (o += dl - Vt));
    const i = Oc(a, t[l]), c = Math.round(Zs(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Vt;
  }
  return s;
}
function co(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Hr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - Vt - js;
    return { ...o, beside: !0, leads: l === 0, x: i, w: js, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - dl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - qo, height: qo };
  });
}
function Pv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Yo(e, t) {
  return Ds[e] ? Pv(t, Ds[e].steps.length) : [];
}
function Nc(e, t, r, a) {
  const { steps: s, lean: o } = Ds[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + wv * (u + 1) / t) };
  });
}
function uo(e, t, r, a, s) {
  const o = xn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Hr(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function xn(e, t, r) {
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
const za = [95, 125, 165, la, 290, 380], hl = za.flatMap((e, t) => t ? [Math.round(Math.sqrt(za[t - 1] * e)), e] : [e]);
function ka(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return hl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const as = za[0], vl = za[za.length - 1], Ic = "photos.zoom";
function ts(e, t, r = za) {
  const a = ka(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Fc(e) {
  return 100 * Math.log(e / as) / Math.log(vl / as);
}
function Dc(e) {
  return Math.round(as * (vl / as) ** (e / 100));
}
function Cv() {
  const e = Number(localStorage.getItem(Ic));
  return e >= as && e <= vl ? e : la;
}
function Ov(e) {
  return localStorage.setItem(Ic, String(e)), e;
}
var Lv = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Nv = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Gl(e, t) {
  Mt(t, !0);
  const r = (v, f = yt, g = yt, _ = yt, w = yt, p = yt, k = yt, S = yt, R = yt) => {
    const A = /* @__PURE__ */ N(() => ts(t.size, f()));
    var L = Lv(), z = h(L), q = h(z);
    B(() => {
      ce(L, "title", _()), ce(L, "aria-label", g()), ce(L, "aria-disabled", n(A) === null), ce(q, "x", w()), ce(q, "y", p()), ce(q, "width", k()), ce(q, "height", S()), ce(q, "rx", R());
    }), X("click", L, () => n(A) !== null && t.onzoom(n(A))), x(v, L);
  }, a = /* @__PURE__ */ N(() => Fc(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = ts(t.size, f, hl);
    g !== null && t.onzoom(g);
  }
  var o = Nv(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (v) => {
      c = Lt(i, "", c, { "--at": n(a) / 100 }), ce(u, "aria-valuetext", `${v ?? ""} pixels tall`), Ir(u, n(a));
    },
    [() => ka(t.size)]
  ), X("keydown", u, s), X("input", u, (v) => t.onzoom(Dc(v.currentTarget.valueAsNumber))), x(e, o), Et();
}
Ot(["click", "keydown", "input"]);
var Iv = /* @__PURE__ */ T('<span class="badge"> </span>'), Fv = /* @__PURE__ */ T("Filters<!>", 1), Dv = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), jv = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Bv = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), qv = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Hv = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), Yv = /* @__PURE__ */ T("<div><!> <!></div>"), Uv = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Kv = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Wv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Gv = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Vv = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Xv = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Zv = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Jv = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Qv = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), $v = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), eg = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), tg = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ng = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), rg = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function ag(e, t) {
  Mt(t, !0);
  const r = (Y, se = yt, Me) => {
    let we = /* @__PURE__ */ os(() => Go(Me?.(), !1));
    var ve = Dv();
    let ke;
    var Ne = h(ve);
    {
      var qe = (He) => {
        var it = cn();
        B(() => I(it, n(Ee))), x(He, it);
      }, Ge = (He) => {
        var it = Fv(), mt = m(Je(it));
        {
          var St = (Rt) => {
            var qt = Iv(), Jt = h(qt);
            B(() => I(Jt, n(ee))), x(Rt, qt);
          };
          Z(mt, (Rt) => {
            n(ee) && Rt(St);
          });
        }
        x(He, it);
      }, Qe = (He) => {
        var it = cn();
        B(() => I(it, i().on ? "Stacks" : "Stacks off")), x(He, it);
      };
      Z(Ne, (He) => {
        se() === "sort" ? He(qe) : se() === "filters" ? He(Ge, 1) : He(Qe, -1);
      });
    }
    B(() => {
      ke = Ue(ve, 1, "menu svelte-zne36e", null, ke, { open: n(Q) === se(), on: n(we) }), ce(ve, "aria-expanded", n(Q) === se());
    }), X("click", ve, (He) => De(se(), He)), x(Y, ve);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), c = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), v = J(t, "loading", 3, !1), f = J(t, "day", 3, null), g = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), k = J(t, "ondates", 3, () => {
  }), S = J(t, "onstack", 3, () => {
  }), R = J(t, "onzoom", 3, () => {
  }), A = J(t, "onclear", 3, () => {
  }), L = J(t, "onday", 3, () => {
  }), z = J(t, "onleaveday", 3, () => {
  }), q = J(t, "onselecting", 3, () => {
  }), H = J(t, "oncopy", 3, () => {
  }), D = J(t, "ondeselect", 3, () => {
  }), P = J(t, "onstackthese", 3, null), W = J(t, "fixing", 3, !1), K = J(t, "ontriage", 3, () => {
  }), le = J(t, "onsignout", 3, null), Q = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), ye = /* @__PURE__ */ te(null), ae = /* @__PURE__ */ te(0), Se = /* @__PURE__ */ te(null);
  const G = /* @__PURE__ */ N(() => u() ?? c()), Ye = /* @__PURE__ */ N(() => i().on ? d() ?? 0 : 0), ge = /* @__PURE__ */ N(() => Rc(a(), s())), ue = /* @__PURE__ */ N(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ N(() => n(ue).find((Y) => Y.value === o())?.label ?? o()), ee = /* @__PURE__ */ N(() => Object.values(s()).reduce((Y, se) => Y + se.length, 0)), he = /* @__PURE__ */ N(() => zc(n(ge), s()));
  function me(Y) {
    w()(Y.dimension, s()[Y.dimension].filter((se) => se !== Y.value));
  }
  let Te = /* @__PURE__ */ te(!1);
  const Ae = /* @__PURE__ */ N(() => n(Q) === "filters" ? n(Te) : n(he).length > 0), xe = { sort: 216, filters: 540, stacks: 304, more: 176 }, $e = /* @__PURE__ */ N(() => Math.min(xe[n(Q)] ?? 0, n(ae))), Pe = /* @__PURE__ */ N(() => Math.max(0, Math.min((n(Se)?.offsetLeft ?? 0) - 13, n(ae) - n($e))));
  function De(Y, se) {
    y(Se, se.currentTarget, !0), y(Te, n(he).length > 0), y(Q, n(Q) === Y ? "" : Y, !0);
  }
  function re() {
    y(Q, ""), n(Se)?.focus({ preventScroll: !0 });
  }
  function Re(Y) {
    Y.key === "Escape" && n(Q) && re();
  }
  function Ve(Y) {
    n(Q) && !Y.target.closest(".popover, [aria-haspopup]") && y(Q, "");
  }
  function et(Y) {
    n(Q) && !Y.target.closest(".popover, [aria-haspopup]") && y(Q, "");
  }
  Ct(() => {
    f()?.day, y(Q, "");
  }), mn(() => {
    const Y = new ResizeObserver(([se]) => {
      const Me = Math.round(se.borderBoxSize?.[0]?.blockSize ?? se.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Me + "px");
    });
    return Y.observe(n(ye)), () => {
      Y.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ze = rg();
  Nt("keydown", nn, Re), Nt("pointerdown", nn, Ve), Nt("focusin", nn, et);
  var je = Je(Ze), tt = h(je), _e = h(tt);
  let Ie;
  var Be = h(_e), at = h(Be), Xe = h(at), We = m(at, 2), st = h(We), Tt = m(We, 2);
  {
    var xt = (Y) => {
      var se = jv(), Me = m(Je(se), 2), we = h(Me), ve = m(Me, 2), ke = h(ve);
      B(
        (Ne) => {
          I(we, Ne), I(ke, n(Ye) === 1 ? "stack" : "stacks");
        },
        [() => dt(n(Ye))]
      ), x(Y, se);
    };
    Z(Tt, (Y) => {
      n(Ye) && Y(xt);
    });
  }
  Xt(_e, (Y) => Zt?.(Y));
  var kt = m(tt, 2), ot = h(kt);
  let At;
  var ut = h(ot);
  {
    var j = (Y) => {
      var se = Bv(), Me = Je(se), we = h(Me), ve = m(Me, 2), ke = h(ve), Ne = m(ke, 2), qe = h(Ne), Ge = m(Ne, 2), Qe = m(ve, 2), He = h(Qe);
      r(He, () => "stacks", () => !i().on);
      var it = m(He, 2);
      Gl(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = m(it, 2);
      Bo(mt, {}), B(
        (St, Rt, qt) => {
          ce(ke, "title", St), ke.disabled = !f().previous, I(qe, Rt), ce(Ge, "title", qt), Ge.disabled = !f().next;
        },
        [
          () => f().previous ? Ar(f().previous) : "No earlier photos",
          () => Ar(f().day),
          () => f().next ? Ar(f().next) : "No later photos"
        ]
      ), X("click", we, () => z()()), X("click", ke, () => L()(f().previous)), X("click", Ge, () => L()(f().next)), x(Y, se);
    }, U = (Y) => {
      var se = Uv(), Me = Je(se), we = h(Me);
      r(we, () => "sort");
      var ve = m(we, 2);
      r(ve, () => "filters", () => n(ee) > 0);
      var ke = m(ve, 2);
      r(ke, () => "stacks", () => !i().on);
      var Ne = m(ke, 2);
      let qe;
      var Ge = m(Ne, 2);
      {
        var Qe = (qt) => {
          var Jt = Yv();
          let Ht;
          var pe = h(Jt);
          ft(pe, 17, () => n(he), (de) => de.dimension + " " + de.value, (de, Fe) => {
            var Ke = qv(), gt = h(Ke), Wt = h(gt);
            B(() => {
              ce(Ke, "title", `${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), ce(Ke, "aria-label", `Remove ${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), I(Wt, n(Fe).label);
            }), X("click", Ke, () => me(n(Fe))), x(de, Ke);
          });
          var It = m(pe, 2);
          {
            var rn = (de) => {
              var Fe = Hv();
              X("click", Fe, () => A()()), x(de, Fe);
            };
            Z(It, (de) => {
              n(he).length > 1 && de(rn);
            });
          }
          B(() => Ht = Ue(Jt, 1, "chips svelte-zne36e", null, Ht, { waiting: !n(Ae) })), x(qt, Jt);
        };
        Z(Ge, (qt) => {
          (n(he).length || n(Ae)) && qt(Qe);
        });
      }
      var He = m(Me, 2), it = h(He);
      Gl(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = m(it, 2);
      Bo(mt, {});
      var St = m(mt, 2);
      let Rt;
      B(() => {
        qe = Ue(Ne, 1, "menu svelte-zne36e", null, qe, { on: g() }), ce(Ne, "aria-checked", g()), Rt = Ue(St, 1, "menu round svelte-zne36e", null, Rt, { open: n(Q) === "more" }), ce(St, "aria-expanded", n(Q) === "more");
      }), X("click", Ne, () => q()(!g())), X("click", St, (qt) => De("more", qt)), x(Y, se);
    };
    Z(ut, (Y) => {
      f() ? Y(j) : Y(U, -1);
    });
  }
  Xt(ot, (Y) => Zt?.(Y));
  var fe = m(ot, 2);
  {
    var Ce = (Y) => {
      ws(Y, {
        label: "Sort",
        get left() {
          return n(Pe);
        },
        get width() {
          return n($e);
        },
        children: (se, Me) => {
          var we = Vv(), ve = Je(we);
          ft(ve, 23, () => n(ue), (qe) => qe.value, (qe, Ge, Qe) => {
            var He = Kv();
            let it;
            var mt = h(He), St = h(mt);
            B(() => {
              it = Ue(He, 1, "item svelte-zne36e", null, it, {
                pair: n(Qe) > 0 && n(Qe) % 2 === 0,
                on: n(Ge).value === o()
              }), ce(He, "aria-checked", n(Ge).value === o()), ce(He, "data-current", n(Ge).value === o()), I(St, n(Ge).label);
            }), X("click", He, () => {
              p()(n(Ge).value), re();
            }), x(qe, He);
          });
          var ke = m(ve, 2);
          {
            var Ne = (qe) => {
              var Ge = Gv(), Qe = m(h(Ge), 2);
              ft(Qe, 21, () => al, (He) => He.value, (He, it) => {
                var mt = Wv();
                let St;
                var Rt = h(mt);
                B(() => {
                  St = Ue(mt, 1, "segment", null, St, { on: n(it).value === l() }), ce(mt, "aria-checked", n(it).value === l()), I(Rt, n(it).label);
                }), X("click", mt, () => k()(n(it).value)), x(He, mt);
              }), x(qe, Ge);
            };
            Z(ke, (qe) => {
              l() !== null && qe(Ne);
            });
          }
          x(se, we);
        },
        $$slots: { default: !0 }
      });
    }, ne = (Y) => {
      ws(Y, {
        label: "Filters",
        get left() {
          return n(Pe);
        },
        get width() {
          return n($e);
        },
        children: (se, Me) => {
          Pc(se, {
            get dimensions() {
              return n(ge);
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
    }, be = (Y) => {
      ws(Y, {
        label: "Stacks",
        get left() {
          return n(Pe);
        },
        get width() {
          return n($e);
        },
        children: (se, Me) => {
          {
            let we = /* @__PURE__ */ N(() => a()?.stacking), ve = /* @__PURE__ */ N(() => !v() && c() !== null && c() === u());
            Cc(se, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(we);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(ve);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ze = (Y) => {
      ws(Y, {
        label: "More",
        get left() {
          return n(Pe);
        },
        get width() {
          return n($e);
        },
        children: (se, Me) => {
          var we = Jv(), ve = h(we);
          {
            var ke = (qe) => {
              var Ge = Xv();
              X("click", Ge, () => le()()), x(qe, Ge);
            }, Ne = (qe) => {
              var Ge = Zv(), Qe = Je(Ge), He = m(Qe, 2);
              X("click", Qe, () => location.assign("/add")), X("click", He, () => K()()), x(qe, Ge);
            };
            Z(ve, (qe) => {
              le() ? qe(ke) : qe(Ne, -1);
            });
          }
          x(se, we);
        },
        $$slots: { default: !0 }
      });
    };
    Z(fe, (Y) => {
      n(Q) === "sort" ? Y(Ce) : n(Q) === "filters" ? Y(ne, 1) : n(Q) === "stacks" ? Y(be, 2) : n(Q) === "more" && Y(ze, 3);
    });
  }
  pn(je, (Y) => y(ye, Y), () => n(ye));
  var C = m(je, 2);
  {
    var $ = (Y) => {
      var se = ng(), Me = h(se);
      {
        var we = (ke) => {
          var Ne = eg(), qe = Je(Ne), Ge = h(qe), Qe = h(Ge), He = m(Ge, 2), it = h(He), mt = m(He, 2);
          {
            var St = (pe) => {
              var It = Qv(), rn = m(Je(It), 2), de = h(rn), Fe = m(rn, 2), Ke = h(Fe);
              B(
                (gt) => {
                  I(de, gt), I(Ke, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(_().stacks)]
              ), x(pe, It);
            };
            Z(mt, (pe) => {
              _().stacks && pe(St);
            });
          }
          var Rt = m(qe, 2);
          {
            var qt = (pe) => {
              var It = $v();
              B(() => It.disabled = W()), X("click", It, () => P()()), x(pe, It);
            };
            Z(Rt, (pe) => {
              P() && pe(qt);
            });
          }
          var Jt = m(Rt, 2), Ht = m(Jt, 2);
          B(
            (pe) => {
              I(Qe, pe), I(it, _().photos === 1 ? "photo" : "photos");
            },
            [() => dt(_().photos)]
          ), X("click", Jt, () => H()()), X("click", Ht, () => D()()), x(ke, Ne);
        }, ve = (ke) => {
          var Ne = tg(), qe = m(Je(Ne), 2);
          X("click", qe, () => q()(!1)), x(ke, Ne);
        };
        Z(Me, (ke) => {
          _().photos ? ke(we) : ke(ve, -1);
        });
      }
      Xt(se, (ke) => Zt?.(ke)), ar(1, se, () => Is, () => ({ duration: 180 })), ar(2, se, () => Is, () => ({ duration: 120 })), x(Y, se);
    };
    Z(C, (Y) => {
      g() && !f() && Y($);
    });
  }
  B(
    (Y) => {
      Ie = Ue(_e, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: i().on, loading: v() }), ce(_e, "aria-busy", v()), I(Xe, Y), I(st, n(G) === 1 ? "photo" : "photos"), At = Ue(ot, 1, "glass lifts bar svelte-zne36e", null, At, { chipped: n(Ae) });
    },
    [() => n(G) === null ? "…" : dt(n(G))]
  ), qr(kt, "clientWidth", (Y) => y(ae, Y)), x(e, Ze), Et();
}
Ot(["click"]);
function sg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function og(e, { delay: t = 0, duration: r = 400, easing: a = sg, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), f = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), _ = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * v}px;padding-${u[1]}: ${k * f}px;margin-${u[0]}: ${k * g}px;margin-${u[1]}: ${k * _}px;border-${u[0]}-width: ${k * w}px;border-${u[1]}-width: ${k * p}px;min-${i}: 0`
  };
}
var lg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Bs(e, t) {
  const r = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var a = lg(), s = h(a);
  B(() => ce(s, "d", r[t.name])), x(e, a);
}
var ig = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function ys(e, t) {
  Mt(t, !0);
  let r = J(t, "slim", 3, !1), a = /* @__PURE__ */ te(null);
  mn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const f = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * f}px) scale(${1 - 0.1 * f})`;
      }
    };
  }
  var o = ig();
  let l;
  var i = h(o);
  us(i, () => t.children), pn(o, (c) => y(a, c), () => n(a)), Xt(o, (c) => Zt?.(c)), B(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ce(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    ll?.apply(this, c);
  }), ar(1, o, () => s, () => ({ duration: 240 })), ar(2, o, () => s, () => ({ duration: 120 })), x(e, o), Et();
}
Ot(["keydown"]);
var cg = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function ug(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ te(!1);
  const a = /* @__PURE__ */ N(() => Fc(t.size) / 100);
  function s(w) {
    const p = ts(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = cg();
  let i, c;
  var u = h(l), d = h(u);
  Bs(d, { name: "smaller" });
  var v = m(u, 2), f = m(h(v), 4), g = m(v, 2), _ = h(g);
  Bs(_, { name: "larger" }), B(
    (w, p) => {
      i = Ue(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Lt(l, "", c, { "--at": n(a) }), u.disabled = w, ce(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), Ir(f, n(a) * 100), g.disabled = p;
    },
    [
      () => ts(t.size, -1) === null,
      () => ts(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", f, (w) => t.onzoom(Dc(w.currentTarget.valueAsNumber))), X("keydown", f, o), X("pointerdown", f, () => y(r, !0)), X("pointerup", f, () => y(r, !1)), Nt("pointercancel", f, () => y(r, !1)), X("change", f, () => y(r, !1)), X("click", g, () => s(1)), x(e, l), Et();
}
Ot([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ga = (e, t = yt, r = yt, a = yt, s) => {
  let o = /* @__PURE__ */ os(() => Go(s?.(), !1));
  var l = hg(), i = h(l);
  Bs(i, {
    get name() {
      return t();
    }
  }), B(() => {
    ce(l, "aria-label", r()), l.disabled = n(o);
  }), X("click", l, function(...c) {
    a()?.apply(this, c);
  }), x(e, l);
}, Vl = (e, t = yt, r = yt, a = yt, s = yt) => {
  var o = pg();
  ft(o, 21, r, (l) => l.value, (l, i) => {
    var c = gg();
    let u;
    var d = h(c);
    B(() => {
      u = Ue(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ce(c, "aria-checked", n(i).value === a()), I(d, n(i).label);
    }), X("click", c, () => s()(n(i).value)), x(l, c);
  }), B(() => ce(o, "aria-label", t())), x(e, o);
};
var dg = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), fg = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), hg = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), vg = /* @__PURE__ */ T("<!> <!> <!>", 1), gg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), pg = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), mg = /* @__PURE__ */ T('<button class="out svelte-cmxzsd">Sign out</button>'), _g = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), bg = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), wg = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), yg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), xg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), kg = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), Sg = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Mg = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Xl = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), Eg = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Tg = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Ag = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Rg = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), zg = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Pg = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Cg = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), Og = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Lg(e, t) {
  Mt(t, !0);
  const r = (ne, be = yt, ze = yt, C = yt, $) => {
    let Y = /* @__PURE__ */ os(() => Go($?.(), 0));
    var se = fg();
    let Me;
    var we = h(se);
    Bs(we, {
      get name() {
        return ze();
      }
    });
    var ve = m(we, 2);
    {
      var ke = (Ne) => {
        var qe = dg(), Ge = h(qe);
        B(() => I(Ge, n(Y))), x(Ne, qe);
      };
      Z(ve, (Ne) => {
        n(Y) && Ne(ke);
      });
    }
    B(() => {
      Me = Ue(se, 1, "tool svelte-cmxzsd", null, Me, { on: n(le) === be() }), ce(se, "aria-label", C()), ce(se, "aria-expanded", n(le) === be());
    }), X("click", se, (Ne) => Pe(be(), Ne)), x(ne, se);
  }, a = (ne) => {
    var be = vg(), ze = Je(be);
    r(ze, () => "stacks", () => "stacks", () => "Stacks");
    var C = m(ze, 2);
    r(C, () => "zoom", () => "zoom", () => "Zoom");
    var $ = m(C, 2);
    ga($, () => n(Se) === "dark" ? "sun" : "moon", () => n(Se) === "dark" ? "White background" : "Black background", () => () => y(Se, cl(n(Se) === "dark" ? "light" : "dark"), !0)), x(ne, be);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), i = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), v = J(t, "stacked", 3, null), f = J(t, "loading", 3, !1), g = J(t, "day", 3, null), _ = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), k = J(t, "onsort", 3, () => {
  }), S = J(t, "ondates", 3, () => {
  }), R = J(t, "onstack", 3, () => {
  }), A = J(t, "onzoom", 3, () => {
  }), L = J(t, "onclear", 3, () => {
  }), z = J(t, "onday", 3, () => {
  }), q = J(t, "onleaveday", 3, () => {
  }), H = J(t, "onselecting", 3, () => {
  }), D = J(t, "oncopy", 3, () => {
  }), P = J(t, "onstackthese", 3, null), W = J(t, "fixing", 3, !1), K = J(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), le = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), Q = /* @__PURE__ */ te(0), ye = null, ae = /* @__PURE__ */ te(null), Se = /* @__PURE__ */ te(Pt(il()));
  const G = /* @__PURE__ */ N(() => d() ?? u()), Ye = /* @__PURE__ */ N(() => c().on ? v() ?? 0 : 0), ge = /* @__PURE__ */ N(() => Rc(s(), o())), ue = /* @__PURE__ */ N(() => zc(n(ge), o())), Ee = /* @__PURE__ */ N(() => _() && !g()), ee = (ne, be) => `${dt(ne)} ${ne === 1 ? be : be + "s"}`, he = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, me = /* @__PURE__ */ N(() => s()?.sorts ?? []), Te = /* @__PURE__ */ N(() => n(me).flatMap((ne, be) => be % 2 ? [] : [
    {
      name: he[ne.value] ?? ne.label,
      ways: n(me).slice(be, be + 2)
    }
  ])), Ae = /* @__PURE__ */ N(() => n(Te).find(({ ways: ne }) => ne.some((be) => be.value === l()))), xe = /* @__PURE__ */ N(() => n(me).find((ne) => ne.value === l())?.label ?? "");
  function $e(ne) {
    p()(ne.dimension, o()[ne.dimension].filter((be) => be !== ne.value));
  }
  function Pe(ne, be) {
    ye = be.currentTarget;
    const { left: ze, width: C } = ye.getBoundingClientRect();
    y(Q, ze + C / 2), y(le, n(le) === ne ? "" : ne, !0);
  }
  function De(ne) {
    ne.key !== "Escape" || !n(le) || (y(le, ""), ye?.focus({ preventScroll: !0 }));
  }
  function re(ne) {
    !n(le) || ne.target.closest(".popover, .pill") || (ne.preventDefault(), ne.stopPropagation(), y(le, ""));
  }
  Ct(() => {
    g()?.day, n(Ee), y(le, "");
  }), Ct(() => document.documentElement.style.setProperty("--rail", n(le) ? "hidden" : "visible"));
  const Re = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const ne = document.documentElement.style, be = new ResizeObserver(() => ne.setProperty("--header-h", `calc(${n(ae).offsetHeight}px - var(--header-top))`));
    be.observe(n(ae));
    for (const [ze, C] of Object.entries(Re)) ne.setProperty(ze, C);
    return () => {
      be.disconnect();
      for (const ze in Re) ne.removeProperty(ze);
    };
  });
  var Ve = Og();
  Nt("keydown", nn, De), Nt("click", nn, re, !0);
  var et = Je(Ve), Ze = h(et);
  let je;
  var tt = h(Ze), _e = m(Ze, 2), Ie = h(_e), Be = m(_e, 2);
  {
    var at = (ne) => {
      var be = mg();
      X("click", be, () => K()()), x(ne, be);
    };
    Z(Be, (ne) => {
      K() && !g() && ne(at);
    });
  }
  var Xe = m(Be, 2);
  {
    var We = (ne) => {
      var be = bg();
      ft(be, 21, () => n(ue), (ze) => ze.dimension + " " + ze.value, (ze, C) => {
        var $ = _g(), Y = h($), se = h(Y);
        B(() => {
          ce($, "aria-label", `Remove ${n(C).title ?? ""}: ${n(C).label ?? ""}`), I(se, n(C).label);
        }), X("click", $, () => $e(n(C))), x(ze, $);
      }), x(ne, be);
    };
    Z(Xe, (ne) => {
      n(ue).length && !g() && ne(We);
    });
  }
  pn(et, (ne) => y(ae, ne), () => n(ae));
  var st = m(et, 2);
  let Tt;
  var xt = h(st);
  {
    var kt = (ne) => {
      var be = Mg(), ze = Je(be);
      ga(ze, () => "close", () => "Stop selecting", () => () => H()(!1));
      var C = m(ze, 2), $ = h(C);
      {
        var Y = (ve) => {
          var ke = yg(), Ne = Je(ke), qe = h(Ne), Ge = m(Ne, 2);
          {
            var Qe = (He) => {
              var it = wg(), mt = h(it);
              B((St) => I(mt, St), [() => ee(w().stacks, "stack")]), x(He, it);
            };
            Z(Ge, (He) => {
              w().stacks && He(Qe);
            });
          }
          B((He) => I(qe, He), [() => ee(w().photos, "photo")]), x(ve, ke);
        }, se = (ve) => {
          var ke = xg();
          x(ve, ke);
        };
        Z($, (ve) => {
          w().photos ? ve(Y) : ve(se, -1);
        });
      }
      var Me = m(C, 2);
      {
        var we = (ve) => {
          var ke = Sg(), Ne = Je(ke), qe = m(Ne, 2);
          {
            var Ge = (Qe) => {
              var He = kg();
              B(() => He.disabled = W()), X("click", He, () => P()()), x(Qe, He);
            };
            Z(qe, (Qe) => {
              P() && Qe(Ge);
            });
          }
          X("click", Ne, () => D()()), x(ve, ke);
        };
        Z(Me, (ve) => {
          w().photos && ve(we);
        });
      }
      x(ne, be);
    }, ot = (ne) => {
      var be = Xl(), ze = Je(be);
      ga(ze, () => "close", () => "Back to all photos", () => () => q()());
      var C = m(ze, 2);
      ga(C, () => "back", () => "Previous day", () => () => z()(g().previous), () => !g().previous);
      var $ = m(C, 2);
      ga($, () => "next", () => "Next day", () => () => z()(g().next), () => !g().next);
      var Y = m($, 2);
      a(Y), x(ne, be);
    }, At = (ne) => {
      var be = Xl(), ze = Je(be);
      r(ze, () => "filters", () => "filter", () => "Filters", () => n(ue).length);
      var C = m(ze, 2);
      r(C, () => "sort", () => "sort", () => "Sort");
      var $ = m(C, 2);
      a($);
      var Y = m($, 2);
      ga(Y, () => "select", () => "Select", () => () => H()(!0)), x(ne, be);
    };
    Z(xt, (ne) => {
      n(Ee) ? ne(kt) : g() ? ne(ot, 1) : ne(At, -1);
    });
  }
  Xt(st, (ne) => Zt?.(ne));
  var ut = m(st, 2);
  {
    var j = (ne) => {
      ys(ne, {
        label: "Filters",
        get from() {
          return n(Q);
        },
        children: (be, ze) => {
          var C = Tg(), $ = Je(C), Y = m(h($), 2);
          {
            var se = (ve) => {
              var ke = Eg(), Ne = Je(ke), qe = h(Ne), Ge = m(Ne, 2);
              B((Qe) => I(qe, Qe), [
                () => n(G) === null ? "" : ee(n(G), "photo")
              ]), X("click", Ge, () => L()()), x(ve, ke);
            };
            Z(Y, (ve) => {
              n(ue).length && ve(se);
            });
          }
          var Me = m($, 2), we = h(Me);
          Pc(we, {
            get dimensions() {
              return n(ge);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), x(be, C);
        },
        $$slots: { default: !0 }
      });
    }, U = (ne) => {
      ys(ne, {
        label: "Sort",
        get from() {
          return n(Q);
        },
        children: (be, ze) => {
          var C = Pg(), $ = m(Je(C), 2), Y = h($);
          ft(Y, 21, () => n(Te), (ke) => ke.name, (ke, Ne) => {
            var qe = Ag();
            let Ge;
            var Qe = h(qe), He = h(Qe);
            B(() => {
              Ge = Ue(qe, 1, "item svelte-cmxzsd", null, Ge, { on: n(Ne) === n(Ae) }), ce(qe, "aria-checked", n(Ne) === n(Ae)), I(He, n(Ne).name);
            }), X("click", qe, () => n(Ne) !== n(Ae) && k()(n(Ne).ways[0].value)), x(ke, qe);
          });
          var se = m(Y, 2);
          {
            var Me = (ke) => {
              var Ne = Rg(), qe = h(Ne);
              Vl(qe, () => "Order", () => n(Ae).ways, l, k), x(ke, Ne);
            };
            Z(se, (ke) => {
              n(Ae) && ke(Me);
            });
          }
          var we = m(se, 2);
          {
            var ve = (ke) => {
              var Ne = zg(), qe = m(h(Ne), 2);
              Vl(qe, () => "Dates", () => al, i, S), ar(3, Ne, () => og, () => ({ duration: 200 })), x(ke, Ne);
            };
            Z(we, (ke) => {
              i() !== null && ke(ve);
            });
          }
          x(be, C);
        },
        $$slots: { default: !0 }
      });
    }, fe = (ne) => {
      ys(ne, {
        label: "Stacks",
        get from() {
          return n(Q);
        },
        children: (be, ze) => {
          var C = Cg(), $ = h(C);
          {
            let Y = /* @__PURE__ */ N(() => s()?.stacking), se = /* @__PURE__ */ N(() => !f() && u() !== null && u() === d());
            Cc($, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Y);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(se);
              },
              get onstack() {
                return R();
              }
            });
          }
          x(be, C);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (ne) => {
      ys(ne, {
        label: "Zoom",
        get from() {
          return n(Q);
        },
        slim: !0,
        children: (be, ze) => {
          ug(be, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Z(ut, (ne) => {
      n(le) === "filters" ? ne(j) : n(le) === "sort" ? ne(U, 1) : n(le) === "stacks" ? ne(fe, 2) : n(le) === "zoom" && ne(Ce, 3);
    });
  }
  B(
    (ne, be) => {
      ce(Ze, "aria-busy", f()), je = Ue(Ze, 1, "svelte-cmxzsd", null, je, { loading: f() }), I(tt, ne), I(Ie, be), Tt = Ue(st, 1, "glass pill svelte-cmxzsd", null, Tt, { picking: n(Ee) });
    },
    [
      () => g() ? Ar(g().day, "short") : n(G) === null ? "…" : ee(n(G), "photo"),
      () => [
        g() ? n(G) !== null && ee(n(G), "photo") : n(xe),
        n(Ye) > 0 && ee(n(Ye), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(e, Ve), Et();
}
Ot(["click"]);
const Ng = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Zl = "That photo is no longer in the library.", Jl = "The file for that photo is not where it should be.", Ig = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Zl,
  "/api/reveal 404": Zl,
  "/api/reveal 403": Jl,
  "/api/reveal 409": Jl
};
function Fg(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Ng.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Ig[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Dg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function jg(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (z) => Math.sqrt(z) * 120, easing: l = Dg } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Bg(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, _ = t.left + t.width * u, w = t.top + t.height * d, p = r.left + r.width * u, k = r.top + r.height * d, S = (_ - p) * f, R = (w - k) * g, A = t.width / r.width, L = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (z, q) => {
      var H = q * S, D = q * R, P = z + q * A, W = z + q * L;
      return `transform: ${c} translate(${H}px, ${D}px) scale(${P}, ${W});`;
    }
  };
}
function Bg(e) {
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
function qg(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Hg(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Yg(e) {
  return { action: "remove", photos: [e.s] };
}
function Ug(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Kg(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Wg = 25;
function Ql(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = Zs(o) * r;
    s + Vt + l > t && (a.push([]), s = -Vt), a.at(-1).push(l), s += Vt + l;
  }
  return a;
}
function $l(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(Zs)));
  const o = (d) => {
    const v = Ql(e, t, d).length;
    return v * d + Vt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Wg && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Ql(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + Vt * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Vt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const _ = {
        x: Math.round(f),
        y: Math.round(u + v * (a + Vt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + Vt, _;
    });
  });
}
function ei(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Gg(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const fo = [768, 1536], Vg = 0.9, Ln = globalThis.document?.documentElement.dataset.hosted !== void 0, Uo = (e, t = Ln) => t ? `/p/384/${e}` : `/t/${e}.webp`, Xg = (e, t = Ln) => t ? `/p/160/${e}` : `/t/${e}.webp`, Ko = (e, t = Ln) => t && fo.find((r) => e * Vg <= r) || fo[fo.length - 1], gl = (e, t = 1 / 0, r = Ln) => r ? `/p/${Ko(t, r)}/${e}` : `/d/${e}.webp`, ho = (e) => {
  var t = Zg();
  x(e, t);
};
var Zg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Jg = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Qg = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), $g = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), ep = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), tp = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), np = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), rp = /* @__PURE__ */ T("<div><!> <!></div>"), ap = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), sp = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), op = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), lp = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), ip = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), cp = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function up(e, t) {
  Mt(t, !0);
  const r = (de, Fe = yt, Ke = yt) => {
    var gt = Jg(), Wt = Je(gt), Gt = m(Wt, 2);
    let Fn;
    B(
      (sr, Or, br) => {
        ce(Wt, "src", sr), ce(Gt, "src", Or), ce(Gt, "decoding", n(G) >= 0 ? "sync" : "async"), Fn = Ue(Gt, 1, "svelte-5g1i2z", null, Fn, br);
      },
      [
        () => Uo(Fe().s),
        () => gl(Fe().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n(le).has(Fe().id) })
      ]
    ), Nt("load", Gt, () => y(le, new Set(n(le)).add(Fe().id), !0)), x(de, gt);
  };
  let a = J(t, "frames", 19, () => []), s = J(t, "cover", 3, null), o = J(t, "origin", 3, null), l = J(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(t, "caption", 3, async () => null), c = J(t, "onsameday", 3, null), u = J(t, "name", 3, null), d = J(t, "onfix", 3, () => {
  }), v = J(t, "fixing", 3, !1), f = J(t, "still", 3, !1), g = J(t, "back", 3, !1), _ = J(t, "forward", 3, !1), w = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), k = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ te(Pt(document.documentElement.clientWidth)), R = /* @__PURE__ */ te(Pt(document.documentElement.clientHeight));
  const A = 84, L = 44, z = /* @__PURE__ */ N(() => n(S) < 640), q = /* @__PURE__ */ N(() => n(z) ? 64 : 28), H = /* @__PURE__ */ N(() => n(z) ? 12 : 72), D = /* @__PURE__ */ N(() => a().length > 1), P = /* @__PURE__ */ N(() => n(D) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ N(() => a().findIndex((de) => de.id === s()));
  let K = /* @__PURE__ */ te(null), le = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set()));
  const Q = /* @__PURE__ */ N(() => Math.max(0, n(S) - n(H) * 2)), ye = /* @__PURE__ */ N(() => Math.max(0, n(R) - n(q) - A)), ae = /* @__PURE__ */ N(() => $l(a(), n(Q), n(ye)));
  let Se = /* @__PURE__ */ te(null);
  const G = /* @__PURE__ */ N(() => Gg(a(), n(Se))), Ye = /* @__PURE__ */ N(() => n(ae).map((de, Fe) => Fe === n(G) ? $l([a()[Fe]], n(Q), n(ye))[0] : de)), ge = /* @__PURE__ */ N(() => n(G) >= 0 ? `${n(G) + 1} of ${a().length}` : `${a().length} photos`), ue = /* @__PURE__ */ N(() => a()[n(G) >= 0 ? n(G) : Math.max(0, n(W))]);
  function Ee(de, Fe, Ke) {
    const gt = de.id === s() || Ke === n(G) ? o() : l().get(de.id);
    return gt ? ei(
      {
        x: gt.left - n(H),
        y: gt.top - n(he) - n(q),
        w: gt.width,
        h: gt.height
      },
      Fe
    ) : null;
  }
  let ee = window.scrollY, he = /* @__PURE__ */ te(0);
  Ct(() => {
    o(), ee = window.scrollY;
  });
  let me = /* @__PURE__ */ te(null);
  const Te = /* @__PURE__ */ N(() => n(ue)?.id);
  Ct(() => {
    const de = n(Te);
    let Fe = !0;
    const Ke = setTimeout(
      async () => {
        const gt = await i()(de);
        Fe && y(me, gt, !0);
      },
      90
    );
    return () => {
      Fe = !1, clearTimeout(Ke);
    };
  });
  const Ae = 220, xe = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pe = /* @__PURE__ */ te(null), De = null, re = 0;
  const Re = (de) => n(K)?.querySelectorAll(".frame")[de];
  function Ve() {
    De?.cancel(), De = null, y(Pe, null);
  }
  async function et(de, Fe) {
    const Ke = n(K).querySelector(".frames").getBoundingClientRect(), gt = Re(de).getBoundingClientRect();
    if (Ve(), y(Se, Fe, !0), $e() || (y(Pe, a()[de].id, !0), await Br(), !n(
      K
      // closed meanwhile
    ))) return;
    const Wt = {
      x: gt.left - Ke.left,
      y: gt.top - Ke.top,
      w: gt.width,
      h: gt.height
    }, Gt = Re(de)?.animate({ transform: [ei(Wt, n(Ye)[de]) ?? "none", "none"] }, {
      duration: Ae,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Gt) return Ve();
    De = Gt, Gt.onfinish = () => De === Gt && Ve();
  }
  let Ze = !1;
  function je(de, Fe) {
    n(st) || (Ze = Fe, et(de, { id: a()[de].id, at: de }), n(K).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const de = n(G);
    await et(de, null), Ze && n(K) && Re(de)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function _e(de) {
    const Fe = n(G) + de;
    Fe < 0 || Fe >= a().length || (Ve(), y(Se, { id: a()[Fe].id, at: Fe }, !0));
  }
  Ct(() => {
    n(G), a().length < 2 && y(Se, null), Br().then(() => {
      document.activeElement === document.body && n(K)?.focus({ preventScroll: !0 });
    });
  });
  const Ie = 1600;
  let Be = /* @__PURE__ */ te(!1), at = 0;
  function Xe() {
    y(Be, !1), clearTimeout(at), at = setTimeout(() => y(Be, !0), Ie);
  }
  const We = 220;
  let st = /* @__PURE__ */ te(!1), Tt = 0;
  function xt() {
    n(st) || (Ve(), y(he, window.scrollY - ee), y(st, !0), Tt = setTimeout(k(), We));
  }
  function kt(de, Fe = !1) {
    if (n(st)) return;
    if (n(G) < 0) {
      w()(de, Fe);
      return;
    }
    const Ke = performance.now();
    Fe && Ke - re < xe || (re = Ke, _e(de));
  }
  function ot(de) {
    const Fe = [...n(K).querySelectorAll("button:not(:disabled)")].filter((Wt) => Wt.checkVisibility({ visibilityProperty: !0 })), Ke = Fe.indexOf(document.activeElement), gt = Ke >= 0 || document.activeElement === n(K);
    (de.shiftKey ? Ke > 0 : gt && Ke < Fe.length - 1) || (de.preventDefault(), Fe.at(de.shiftKey ? -1 : 0)?.focus());
  }
  function At(de) {
    if (!(de.altKey || de.ctrlKey || de.metaKey)) {
      if (de.key === "Tab") {
        ot(de);
        return;
      }
      if (de.key === "Escape") {
        n(G) >= 0 && !n(st) ? tt() : xt();
        return;
      }
      if ((de.key === "Enter" || de.key === " ") && de.target === n(K)) {
        if (de.preventDefault(), de.repeat || !n(D)) return;
        n(G) >= 0 ? tt() : je(Math.max(0, n(W)), !1);
        return;
      }
      de.key !== "ArrowLeft" && de.key !== "ArrowRight" || (de.preventDefault(), kt(de.key === "ArrowLeft" ? -1 : 1, de.repeat));
    }
  }
  function ut(de) {
    de.button !== 0 || !n(K).contains(de.target) || de.target.closest(".frame, .lane, .actions") || xt();
  }
  mn(() => (n(K)?.focus(), Xe(), () => {
    De?.cancel(), clearTimeout(at), clearTimeout(Tt);
  }));
  var j = cp();
  Nt("keydown", nn, At), Nt("pointerdown", nn, ut), Nt("pointermove", nn, Xe);
  let U;
  Lt(j, "", {}, { "--leave": "220ms" });
  var fe = h(j);
  let Ce, ne;
  ft(fe, 31, a, (de) => de.id, (de, Fe, Ke) => {
    var gt = rp();
    let Wt, Gt;
    var Fn = h(gt);
    {
      var sr = (fn) => {
        var hn = Qg(), _n = h(hn);
        r(_n, () => n(Fe), () => n(Ye)[n(Ke)]), B(() => ce(hn, "aria-label", n(Ke) === n(G) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(W) ? ", the cover" : ""}`)), X("click", hn, (Pn) => n(Ke) === n(G) ? tt() : je(n(Ke), Pn.detail === 0)), x(fn, hn);
      }, Or = (fn) => {
        var hn = $g(), _n = h(hn);
        r(_n, () => n(Fe), () => n(Ye)[n(Ke)]), x(fn, hn);
      };
      Z(Fn, (fn) => {
        n(D) ? fn(sr) : fn(Or, -1);
      });
    }
    var br = m(Fn, 2);
    {
      var ia = (fn) => {
        var hn = np();
        let _n;
        var Pn = h(hn);
        {
          var or = (Zn) => {
            var wt = ep(), Dn = h(wt);
            ho(Dn), x(Zn, wt);
          }, La = (Zn) => {
            var wt = tp(), Dn = h(wt);
            ho(Dn), X("click", wt, () => d()("cover", n(Fe))), x(Zn, wt);
          };
          Z(Pn, (Zn) => {
            n(Ke) === n(W) ? Zn(or) : Zn(La, -1);
          });
        }
        var ca = m(Pn, 2);
        B(() => _n = Ue(hn, 1, "tools svelte-5g1i2z", null, _n, {
          small: n(Ye)[n(Ke)].w < 264,
          tiny: n(Ye)[n(Ke)].w < 130
        })), X("click", ca, () => d()("remove", n(Fe))), x(fn, hn);
      };
      Z(br, (fn) => {
        n(D) && u() && fn(ia);
      });
    }
    B(
      (fn, hn) => {
        Wt = Ue(gt, 1, "frame svelte-5g1i2z", null, Wt, fn), Gt = Lt(gt, "", Gt, hn);
      },
      [
        () => ({
          cover: n(Ke) === n(W),
          large: n(Ke) === n(G),
          top: n(Fe).id === n(Pe),
          flies: n(Ke) === n(W) || l().has(n(Fe).id) || n(st) && n(Ke) === n(G)
        }),
        () => ({
          left: `${n(Ye)[n(Ke)].x ?? ""}px`,
          top: `${n(Ye)[n(Ke)].y ?? ""}px`,
          width: `${n(Ye)[n(Ke)].w ?? ""}px`,
          height: `${n(Ye)[n(Ke)].h ?? ""}px`,
          "--flight": Ee(n(Fe), n(Ye)[n(Ke)], n(Ke))
        })
      ]
    ), Rd(gt, () => jg, () => ({ duration: n(G) >= 0 || $e() ? 0 : 220 })), x(de, gt);
  });
  var be = m(fe, 2);
  let ze;
  var C = h(be);
  {
    var $ = (de) => {
      var Fe = ap(), Ke = h(Fe);
      B(() => I(Ke, n(ge))), x(de, Fe);
    };
    Z(C, (de) => {
      n(D) && de($);
    });
  }
  var Y = m(C, 2), se = h(Y), Me = m(Y, 2);
  {
    var we = (de) => {
      var Fe = sp(), Ke = Je(Fe);
      let gt;
      var Wt = h(Ke);
      ho(Wt);
      var Gt = m(Wt, 1, !0), Fn = m(Ke, 2), sr = h(Fn);
      B(() => {
        gt = Ue(Ke, 1, "crown svelte-5g1i2z", null, gt, { on: n(G) === n(W) }), ce(Ke, "aria-disabled", n(G) === n(W)), I(Gt, n(G) === n(W) ? "Cover" : "Make cover"), I(sr, n(z) ? "Take out" : "Take out of stack");
      }), X("click", Ke, () => n(G) !== n(W) && d()("cover", n(ue))), X("click", Fn, () => d()("remove", n(ue))), x(de, Fe);
    }, ve = (de) => {
      var Fe = op(), Ke = m(h(Fe)), gt = h(Ke);
      B(
        (Wt) => {
          Fe.disabled = !n(me)?.day, I(gt, Wt);
        },
        [() => n(me)?.day ? dt(n(me).count) : ""]
      ), X("click", Fe, () => c()(s())), x(de, Fe);
    };
    Z(Me, (de) => {
      n(G) >= 0 && u() ? de(we) : c() && de(ve, 1);
    });
  }
  var ke = m(Me, 2);
  {
    var Ne = (de) => {
      var Fe = lp();
      B(() => ce(Fe, "title", n(D) && n(G) < 0 ? "Show the cover in its folder" : null)), X("click", Fe, () => p()(n(ue))), x(de, Fe);
    };
    Z(ke, (de) => {
      p() && !(n(z) && n(G) >= 0) && de(Ne);
    });
  }
  var qe = m(ke, 2);
  {
    var Ge = (de) => {
      var Fe = ip(), Ke = h(Fe);
      B(() => I(Ke, n(D) ? "Reset stack" : "Put back in stack")), X("click", Fe, () => d()("reset")), x(de, Fe);
    }, Qe = /* @__PURE__ */ N(() => n(G) < 0 && u() && (n(D) || Kg(u())));
    Z(qe, (de) => {
      n(Qe) && de(Ge);
    });
  }
  Xt(be, (de) => Zt?.(de));
  var He = m(be, 2);
  let it, mt;
  var St = h(He);
  Xt(St, (de) => Zt?.(de));
  var Rt = m(He, 2);
  let qt, Jt;
  var Ht = h(Rt);
  Xt(Ht, (de) => Zt?.(de));
  var pe = m(Rt, 2);
  let It;
  var rn = h(pe);
  Xt(rn, (de) => Zt?.(de)), pn(j, (de) => y(K, de), () => n(K)), B(
    (de) => {
      U = Ue(j, 1, "glass pane svelte-5g1i2z", null, U, {
        resting: n(Be),
        leaving: n(st),
        still: f(),
        fixing: v()
      }), ce(j, "aria-label", n(P)), Ce = Ue(fe, 1, "frames svelte-5g1i2z", null, Ce, { one: n(G) >= 0, moving: n(Pe) !== null }), ne = Lt(fe, "", ne, { inset: `${n(q) ?? ""}px ${n(H) ?? ""}px 84px` }), ze = Ue(be, 1, "glass actions svelte-5g1i2z", null, ze, { narrow: n(z) }), I(se, de), it = Ue(He, 1, "lane svelte-5g1i2z", null, it, { narrow: n(z) }), mt = Lt(He, "", mt, {
        width: "44px",
        left: `${(n(z) ? n(H) : (n(H) - L) / 2) ?? ""}px`
      }), ce(St, "title", `${n(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(St, "aria-label", n(G) >= 0 ? "Previous in this stack" : "Previous"), St.disabled = n(G) >= 0 ? n(G) === 0 : !g(), qt = Ue(Rt, 1, "lane svelte-5g1i2z", null, qt, { narrow: n(z) }), Jt = Lt(Rt, "", Jt, {
        width: "44px",
        right: `${(n(z) ? n(H) : (n(H) - L) / 2) ?? ""}px`
      }), ce(Ht, "title", `${n(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(Ht, "aria-label", n(G) >= 0 ? "Next in this stack" : "Next"), Ht.disabled = n(G) >= 0 ? n(G) === a().length - 1 : !_(), It = Lt(pe, "", It, {
        width: "44px",
        right: `${(n(z) ? n(H) : (n(H) - L) / 2) ?? ""}px`
      }), ce(rn, "title", n(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(me)?.day ? Ar(n(me).day, n(z) ? "short" : "long") : ""
    ]
  ), X("click", St, () => kt(-1)), X("click", Ht, () => kt(1)), X("click", rn, xt), qr(j, "clientWidth", (de) => y(S, de)), qr(j, "clientHeight", (de) => y(R, de)), x(e, j), Et();
}
Ot(["click"]);
var dp = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), fp = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), hp = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), vp = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function gp(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Bt.probe(), !0);
    } catch (f) {
      y(s, String(f), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = vp(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (f) => {
      var g = dp(), _ = h(g);
      B(() => I(_, n(s))), x(f, g);
    }, v = (f) => {
      var g = Wn(), _ = Je(g);
      {
        var w = (k) => {
          var S = fp(), R = h(S);
          B(
            (A) => I(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, p = (k) => {
          var S = hp(), R = h(S), A = h(R), L = m(R, 2), z = h(L);
          B(
            (q) => {
              I(A, q), I(z, n(r).command);
            },
            [() => dt(n(r).worklist)]
          ), x(k, S);
        };
        Z(_, (k) => {
          n(r).worklist === 0 ? k(w) : k(p, -1);
        });
      }
      x(f, g);
    };
    Z(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  B(() => {
    i.disabled = n(a), I(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), x(e, l), Et();
}
Ot(["click"]);
var pp = /* @__PURE__ */ T("<button> </button>"), mp = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), _p = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), bp = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), wp = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), yp = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), xp = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), kp = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Sp = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Mp = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Ep(e, t) {
  Mt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ N(() => n(a)?.state === "running"), u = /* @__PURE__ */ N(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ N(() => n(a)?.steps.find((ee) => ee.state === "failed"));
  Ct(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const ee = await Bt.rebuildStatus();
      y(a, ee, !0), y(o, null), ee.state === "done" && ee.started_at !== n(i) && (y(i, ee.started_at, !0), t.oncomplete?.());
    } catch (ee) {
      y(o, String(ee), !0);
    }
  }
  mn(() => {
    v();
  }), Ct(() => {
    if (!n(c)) return;
    const ee = setInterval(v, 700);
    return () => clearInterval(ee);
  });
  async function f() {
    y(s, !0), y(o, null);
    try {
      y(a, await Bt.rebuild(), !0);
    } catch (ee) {
      y(o, String(ee), !0);
    }
  }
  var g = Mp(), _ = Je(g), w = h(_), p = h(w), k = m(w, 2);
  {
    var S = (ee) => {
      var he = pp();
      let me;
      var Te = h(he);
      B(() => {
        me = Ue(he, 1, "link svelte-1xjbga", null, me, { bad: n(a).state === "failed" }), I(Te, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", he, () => y(s, !0)), x(ee, he);
    };
    Z(k, (ee) => {
      n(a) && n(a).state !== "idle" && ee(S);
    });
  }
  var R = m(_, 2), A = h(R), L = h(A), z = h(L), q = m(L, 2);
  {
    var H = (ee) => {
      var he = mp(), me = h(he);
      B(() => I(me, n(o))), x(ee, he);
    };
    Z(q, (ee) => {
      n(o) && ee(H);
    });
  }
  var D = m(q, 2), P = h(D);
  {
    var W = (ee) => {
      var he = cn();
      B(() => I(he, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(ee, he);
    }, K = (ee) => {
      var he = cn("The grid now matches your rules.");
      x(ee, he);
    }, le = (ee) => {
      var he = cn("This can take a few minutes. You can close this and it carries on.");
      x(ee, he);
    };
    Z(P, (ee) => {
      n(a)?.state === "failed" ? ee(W) : n(a)?.state === "done" ? ee(K, 1) : n(c) && ee(le, 2);
    });
  }
  var Q = m(D, 2);
  {
    var ye = (ee) => {
      var he = _p(), me = h(he);
      B(() => I(me, n(a).error)), x(ee, he);
    };
    Z(Q, (ee) => {
      n(a)?.state === "failed" && ee(ye);
    });
  }
  var ae = m(Q, 2);
  ft(ae, 21, () => n(a)?.steps ?? [], $n, (ee, he) => {
    var me = kp(), Te = h(me), Ae = h(Te), xe = h(Ae);
    {
      var $e = (Ie) => {
        var Be = bp();
        x(Ie, Be);
      }, Pe = (Ie) => {
        var Be = wp();
        x(Ie, Be);
      }, De = (Ie) => {
        var Be = yp();
        B(() => ce(Be, "r", n(he).state === "running" ? 4 : 2)), x(Ie, Be);
      };
      Z(xe, (Ie) => {
        n(he).state === "done" ? Ie($e) : n(he).state === "failed" ? Ie(Pe, 1) : Ie(De, -1);
      });
    }
    var re = m(Te, 2), Re = h(re), Ve = m(Re), et = h(Ve), Ze = m(re, 2), je = h(Ze), tt = m(Ze, 2);
    {
      var _e = (Ie) => {
        var Be = xp(), at = m(h(Be), 2), Xe = h(at);
        B(
          (We) => {
            Be.open = n(he).state === "failed", I(Xe, We);
          },
          [() => n(he).log.join(`
`)]
        ), x(Ie, Be);
      };
      Z(tt, (Ie) => {
        n(he).log.length && Ie(_e);
      });
    }
    B(() => {
      Ue(me, 1, Gs(n(he).state), "svelte-1xjbga"), I(Re, r[n(he).name] ?? n(he).name), I(et, `, ${n(he).state ?? ""}`), I(je, n(he).seconds === null ? "" : n(he).seconds + " s");
    }), x(ee, me);
  });
  var Se = m(ae, 2);
  {
    var G = (ee) => {
      var he = Sp(), me = m(h(he), 6), Te = h(me);
      B(() => I(Te, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(ee, he);
    };
    Z(Se, (ee) => {
      n(u) && ee(G);
    });
  }
  var Ye = m(Se, 2), ge = h(Ye), ue = h(ge), Ee = m(ge, 2);
  Ii(Ee), pn(R, (ee) => y(l, ee), () => n(l)), B(() => {
    w.disabled = n(c), I(p, n(c) ? "Applying…" : "Apply to grid"), I(z, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), I(ue, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), X("click", w, f), Nt("close", R, () => y(s, !1)), X("click", R, (ee) => ee.target === n(l) && y(s, !1)), X("click", Ee, () => y(s, !1)), x(e, g), Et();
}
Ot(["click"]);
var Tp = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ti = /* @__PURE__ */ T("<option> </option>"), Ap = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Rp = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function zp(e, t) {
  Mt(t, !0);
  let r = J(t, "candidate", 3, null), a = J(t, "saving", 3, !1), s = J(t, "counts", 3, null), o = J(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ N(() => r() ? i[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ N(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ N(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ N(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, L = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const z = `${dt(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${L})`;
    return A > 0 ? `Excludes ${z} more.` : `Brings back ${z}.`;
  });
  function w(A, L) {
    const z = { ...r(), [A]: L };
    if (A === "column") {
      const q = i[L] ?? ["="];
      q.includes(z.op) || (z.op = q[0]), z.value = d.has(L) ? 0 : "";
    }
    A === "op" && L === "is null" && (z.value = null), A === "value" && d.has(z.column) && (z.value = Number(L) || 0), t.onedit(z);
  }
  var p = Wn(), k = Je(p);
  {
    var S = (A) => {
      var L = Tp(), z = h(L), q = h(z), H = m(z, 2);
      B((D) => I(q, `Showing ${D ?? ""}.`), [() => Fs(r()).toLowerCase()]), X("click", H, function(...D) {
        t.onclear?.apply(this, D);
      }), x(A, L);
    }, R = (A) => {
      var L = Rp(), z = h(L), q = h(z), H = h(q);
      H.value = H.__value = "exclude";
      var D = m(H);
      D.value = D.__value = "include";
      var P;
      _s(q);
      var W = m(q, 2);
      ft(W, 21, () => l, $n, (Pe, De) => {
        var re = ti(), Re = h(re), Ve = {};
        B(() => {
          I(Re, c[n(De)]), Ve !== (Ve = n(De)) && (re.value = (re.__value = n(De)) ?? "");
        }), x(Pe, re);
      });
      var K;
      _s(W);
      var le = m(W, 2);
      ft(le, 21, () => n(v), $n, (Pe, De) => {
        var re = ti(), Re = h(re), Ve = {};
        B(() => {
          I(Re, u[n(De)]), Ve !== (Ve = n(De)) && (re.value = (re.__value = n(De)) ?? "");
        }), x(Pe, re);
      });
      var Q;
      _s(le);
      var ye = m(le, 2);
      {
        var ae = (Pe) => {
          var De = Ap();
          B(() => Ir(De, r().value ?? "")), X("input", De, (re) => w("value", re.currentTarget.value)), x(Pe, De);
        };
        Z(ye, (Pe) => {
          n(f) && Pe(ae);
        });
      }
      var Se = m(ye, 2), G = h(Se);
      G.value = G.__value = "end";
      var Ye = m(G);
      Ye.value = Ye.__value = "0";
      var ge;
      _s(Se);
      var ue = m(z, 2), Ee = h(ue), ee = h(Ee), he = h(ee), me = m(ee, 2), Te = h(me), Ae = m(Ee, 2), xe = h(Ae), $e = m(Ae, 2);
      B(
        (Pe, De, re) => {
          P !== (P = r().decision ?? "exclude") && (q.value = (q.__value = r().decision ?? "exclude") ?? "", Ja(q, r().decision ?? "exclude")), K !== (K = r().column) && (W.value = (W.__value = r().column) ?? "", Ja(W, r().column)), Q !== (Q = r().op) && (le.value = (le.__value = r().op) ?? "", Ja(le, r().op)), ge !== (ge = Pe) && (Se.value = (Se.__value = Pe) ?? "", Ja(Se, Pe)), I(he, n(_)), ce(me, "title", De), I(Te, re), Ae.disabled = a(), I(xe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Xh(r()),
          () => Fs(r())
        ]
      ), X("change", q, (Pe) => w("decision", Pe.currentTarget.value)), X("change", W, (Pe) => w("column", Pe.currentTarget.value)), X("change", le, (Pe) => w("op", Pe.currentTarget.value)), X("change", Se, (Pe) => w("at", Pe.currentTarget.value)), X("click", Ae, function(...Pe) {
        t.onconfirm?.apply(this, Pe);
      }), X("click", $e, function(...Pe) {
        t.onclear?.apply(this, Pe);
      }), x(A, L);
    };
    Z(k, (A) => {
      r() && t.screen.rule === !1 ? A(S) : r() && A(R, 1);
    });
  }
  x(e, p), Et();
}
Ot(["click", "change", "input"]);
var Pp = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), Cp = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Op = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Lp = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Np(e, t) {
  Mt(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = Lp(), l = h(o), i = m(h(l));
  {
    var c = (w) => {
      var p = Pp(), k = h(p);
      B(() => I(k, r().length)), x(w, p);
    };
    Z(i, (w) => {
      r().length && w(c);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  ft(f, 19, r, (w) => w.id, (w, p, k) => {
    var S = Cp(), R = h(S), A = h(R), L = m(R, 2), z = h(L), q = m(L, 2);
    let H;
    var D = h(q), P = m(q, 2), W = h(P), K = m(P, 2), le = h(K), Q = m(le, 2), ye = m(Q, 2);
    B(
      (ae, Se, G) => {
        I(A, n(k) + 1), ce(L, "title", n(p).predicate), I(z, ae), H = Ue(q, 1, "dec svelte-aof9c2", null, H, { exclude: n(p).decision === "exclude" }), I(D, n(p).decision === "exclude" ? "Exclude" : "Keep"), I(W, `${Se ?? ""} files · ${G ?? ""}`), le.disabled = s() || n(k) === 0, ce(le, "aria-label", `Move rule ${n(k) + 1} up`), Q.disabled = s() || n(k) === r().length - 1, ce(Q, "aria-label", `Move rule ${n(k) + 1} down`), ye.disabled = s(), ce(ye, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Fs(n(p).term),
        () => dt(n(p).paths),
        () => In(n(p).bytes)
      ]
    ), X("click", le, () => t.onmove(n(p), n(k) - 1)), X("click", Q, () => t.onmove(n(p), n(k) + 1)), X("click", ye, () => t.ondelete(n(p))), x(w, S);
  });
  var g = m(f, 2);
  {
    var _ = (w) => {
      var p = Op(), k = m(h(p), 6), S = h(k);
      B((R, A) => I(S, `${R ?? ""} files · ${A ?? ""}`), [
        () => dt(a().paths),
        () => In(a().bytes)
      ]), x(w, p);
    };
    Z(g, (w) => {
      a() && w(_);
    });
  }
  B(() => I(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), Et();
}
Ot(["click"]);
function qs(e) {
  return e.k ?? e.s;
}
function pa(e) {
  const t = e.m ?? [e];
  return {
    key: qs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Ip(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Fp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Fp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function ni(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function vo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Dp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function jp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${jc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function jc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Bp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return jp(e) + `
` + r;
}
function qp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, _ = la) {
      (!(u === a && d === s && f === o && g === l && _ === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = _), e = c, !(a <= 0) && (r = Ho(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = xn(t, c, c);
      return u ? Er(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Bc(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = xn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => Hp({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function Bc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Hp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Bc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = Hr(e[d], t, r, a)[s - e[d].from], g = i ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const _ = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: Hr(e[v], t, r, a).reduce(
    (k, S) => _(S) < _(k) ? S : k
  ).index, goal: g };
  function p(k) {
    return xn(e, k, k)[0];
  }
}
function Yp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: p }, k) => {
    if (!w) return;
    const S = w.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: w, top: p, end: Math.max(p, Math.min(t, e[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((w) => w.year === a) ?? s[0] : null, f = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((w) => {
    const p = { year: w.year, y: g, tall: u + (w === v ? 12 * c : 0), slots: Array(12).fill(null) }, k = w === v ? c : Math.max(0, u - c) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, A = l ? 11 - R : R;
      p.slots[A] = { ...S, y: g + c + A * k, tall: k };
    }
    return g += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function go({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Up = /* @__PURE__ */ T("<b> </b>"), Kp = /* @__PURE__ */ T("<div><span> </span> <!></div>"), Wp = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function Gp(e, t) {
  Mt(t, !0);
  let r = J(t, "months", 19, () => []), a = J(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ te(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ te(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ te(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ te(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ N(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ N(() => Yp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ N(() => n(f).rungs), _ = /* @__PURE__ */ N(() => n(i) === null || !n(g).length ? null : go(n(f), n(i))), w = /* @__PURE__ */ N(() => {
    const W = Array.from({ length: 12 }, (K, le) => Vd(`2001-${String(le + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? W.reverse() : W;
  });
  Ct(() => {
    const W = n(o)?.slice(0, 4);
    if (n(c) || !W) return;
    const K = setTimeout(() => y(d, W, !0), s);
    return () => clearTimeout(K);
  });
  let p = null;
  Ct(() => {
    a() || !r().length || (p = null, $t(S));
  });
  function k({ day: W, top: K }) {
    window.scrollTo(0, K), p = { day: W, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const W = p ? p.day : t.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, W, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Ct(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function A(W) {
    W.button !== 0 || !n(g).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), y(c, !0), y(i, R(W), !0), k(go(n(f), n(i))));
  }
  function L(W) {
    const K = n(i);
    y(i, R(W), !0), n(c) && n(i) !== K && k(go(n(f), n(i)));
  }
  function z(W) {
    y(c, !1), y(i, null), W.pointerType !== "mouse" && y(u, !1);
  }
  function q() {
    n(c) || (y(u, !1), y(i, null));
  }
  var H = Wp();
  let D, P;
  ft(H, 21, () => r().length > 1 ? n(g) : [], (W) => W.year, (W, K) => {
    const le = /* @__PURE__ */ N(() => n(o)?.startsWith(n(K).year));
    var Q = Kp();
    let ye, ae;
    var Se = h(Q);
    let G;
    var Ye = h(Se), ge = m(Se, 2);
    ft(ge, 17, () => n(K).slots, $n, (ue, Ee, ee) => {
      var he = Up();
      let me;
      Lt(he, "", {}, { "--slot": ee + 1 });
      var Te = h(he);
      B(
        (Ae) => {
          me = Ue(he, 1, "svelte-13u5rpl", null, me, Ae), I(Te, n(Ee) ? n(w)[ee] : "");
        },
        [
          () => ({
            none: !n(Ee),
            here: n(le) && n(Ee)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Ee) && n(Ee).day === n(_)?.day
          })
        ]
      ), x(ue, he);
    }), B(
      (ue, Ee) => {
        ye = Ue(Q, 1, "rung svelte-13u5rpl", null, ye, { open: n(f).named && n(K).year === n(d) }), ae = Lt(Q, "", ae, { "--y": `${n(K).y ?? ""}px` }), G = Ue(Se, 1, "svelte-13u5rpl", null, G, ue), I(Ye, Ee);
      },
      [
        () => ({
          here: n(le),
          aim: n(_)?.day.startsWith(n(K).year)
        }),
        () => n(K).year.slice(2)
      ]
    ), x(W, Q);
  }), B(() => {
    D = Ue(H, 1, "edge svelte-13u5rpl", null, D, { using: n(u) }), ce(H, "hidden", a()), P = Lt(H, "", P, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Nt("pointerenter", H, () => y(u, !0)), X("pointerdown", H, A), X("pointermove", H, L), X("pointerup", H, z), Nt("pointercancel", H, z), Nt("pointerleave", H, q), qr(H, "clientHeight", (W) => y(l, W)), x(e, H), Et();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const Vp = 1.35, Xp = 1.55, Zp = 1.1, Jp = 25, Qp = 15;
function $p({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Jp : Qp, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function ri(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = hl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? Xp : Vp));
  return r ? l.find((i) => s(r(i), r(e)) >= Zp) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const ai = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function e1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function t1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function n1(e, t, r, a) {
  const s = (w, p) => {
    const k = w.rows[p];
    return Hr(k, w.items, w.width, w.look).map(({ index: S, x: R, w: A, dy: L }) => ({
      index: S,
      x: R,
      y: k.top + L,
      w: A,
      h: k.height - L,
      top: k.top
    }));
  }, o = xn(e.rows, ...r), l = xn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = a1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: w, w: p }) => w + p <= 0 || w >= e.width, g = (w, [p, k]) => w.top + w.height >= p && w.top <= k;
  for (const [w, p] of u) {
    if (!g(e.rows[w], r) && !g(t.rows[p], a)) continue;
    const k = s(e, w), S = s(t, p), R = Math.max(k[0].index, S[0].index), A = Math.min(k[k.length - 1].index, S[S.length - 1].index), L = (z, q) => z[q - z[0].index];
    for (const z of k) {
      const { index: q } = z, H = q >= R && q <= A, D = q < R ? R : A, P = H ? L(S, q) : si(z, L(k, D), L(S, D));
      v.push({ index: q, a: z, b: P, only: H ? 0 : -1, fade: H || f(P) ? 0 : -1 });
    }
    for (const z of S) {
      const { index: q } = z;
      if (q >= R && q <= A) continue;
      const H = q < R ? R : A, D = si(z, L(S, H), L(k, H));
      v.push({ index: q, a: D, b: z, only: 1, fade: f(D) ? 0 : 1 });
    }
  }
  const _ = (w, p, k, S, R) => {
    const [A, L] = Hs(w.rows, i, c);
    for (let z = A; z <= L; z++) {
      if (S.has(z) || !g(w.rows[z], k)) continue;
      const q = s1(w, p, S, z);
      for (const H of s(w, z)) {
        const D = q(H);
        v.push({ index: H.index, a: R < 0 ? H : D, b: R < 0 ? D : H, only: R, fade: R });
      }
    }
  };
  return _(e, t, r, u, -1), _(t, e, a, d, 1), v;
}
function Hs(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      e[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function r1(e, t, r) {
  let [a] = Hs(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function a1(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = Hs(e, r, a), [c, u] = Hs(t, r, a), d = [];
  for (let g = l, _ = c; g <= i && _ <= u; ) {
    const w = Math.min(e[g].to, t[_].to) - Math.max(e[g].from, t[_].from), p = Math.abs(e[g].top + e[g].height / 2 - s);
    w > 0 && d.push({ i: g, j: _, worth: w / (1 + 2 * p / o) }), e[g].to < t[_].to ? g++ : _++;
  }
  d.sort((g, _) => _.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const { i: g, j: _ } of d)
    v.has(g) || f.has(_) || (v.set(g, _), f.set(_, g));
  return { ofA: v, ofB: f };
}
function si(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function s1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const Qr = 256, oi = Qr * Qr / 2, ma = 256, o1 = 128, l1 = 64, li = 2, i1 = 2, c1 = 5e3, u1 = 8, d1 = 16, f1 = 4, h1 = 5, ii = 1, ci = [4, 4, 4, 4, 3, 2], po = 21, v1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, g1 = 12, p1 = `#version 300 es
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
}`, m1 = `#version 300 es
#define SIDE ${Qr}.0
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
function ui(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function di(e, t, { x: r, y: a, w: s, h: o }) {
  return Nc(e, t, s, o).map(({ rest: l }) => {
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
function _1(e, t, r, a, s) {
  const o = s ? r - t * (1 + ii) : t * ii;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function b1(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, p1], [e.FRAGMENT_SHADER, m1]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function w1(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? b1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, _ = !1, w = !1;
  a.useProgram(o);
  const p = (_e) => a.getUniformLocation(o, _e), k = p("size"), S = p("from"), R = p("to"), A = p("turn"), L = p("spread"), z = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, z);
  for (const _e of ci.keys())
    a.enableVertexAttribArray(_e), a.vertexAttribDivisor(_e, 1);
  a.enable(a.BLEND);
  const q = [];
  let H = 0, D = !1, P = 0, W = 0;
  function K() {
    for (; !w && !_ && !D && H < li && H + q.length < li + i1; ) {
      const _e = t.next(l1);
      if (!_e.length) break;
      for (const Ie of _e) d.add(Ie);
      Q(_e);
    }
    w || H || q.length || (v.size && !_ && !W && P < u1 && (W = setTimeout(le, c1 * 2 ** Math.min(P++, 4))), t.idle());
  }
  function le() {
    clearTimeout(W), W = 0, D = !1;
    for (const _e of v) d.delete(_e);
    v.clear(), K();
  }
  async function Q(_e) {
    H++;
    try {
      const Ie = await fetch("/g?s=" + _e.join("."));
      if (!Ie.ok) throw new Error(String(Ie.status));
      const Be = new Uint8Array(await Ie.arrayBuffer()), at = _e.filter((Xe, We) => Be[We] === 1);
      at.length && (q.push({ hashes: at, data: Be.subarray(_e.length) }), P = 0), _e.forEach((Xe, We) => Be[We] === 1 || v.add(Xe));
    } catch {
      for (const Ie of _e) v.add(Ie);
      D = !0;
    }
    H--, !w && (q.length && Se(), K());
  }
  const ye = [];
  let ae = 0;
  function Se() {
    !ae && !w && (ae = requestAnimationFrame(G));
  }
  function G() {
    if (ae = 0, w) return;
    for (; ye.length && a.getSyncParameter(ye[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(ye.shift());
    const _e = performance.now() + 2;
    let Ie = !1;
    for (; q.length && !_ && ye.length < f1 && performance.now() < _e; ) {
      const Be = q[0], at = g % ma;
      if (at === 0 && !Ye()) break;
      const Xe = Math.min(d1, Be.hashes.length, ma - at);
      a.bindTexture(i, f[Math.floor(g / ma)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        at,
        Qr,
        Qr,
        Xe,
        l,
        Be.data.subarray(0, Xe * oi)
      );
      for (const We of Be.hashes.splice(0, Xe))
        u.set(We, g++), me.has(We) && (Te = !0);
      Be.data = Be.data.subarray(Xe * oi), Be.hashes.length || q.shift(), ye.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ie = !0;
    }
    _ && (q.length = 0), Ie && t.arrived(), q.length && Se(), K();
  }
  function Ye() {
    if (f.length >= o1)
      return _ = !0, !1;
    const _e = a.createTexture();
    return a.bindTexture(i, _e), a.texStorage3D(i, 1, l, Qr, Qr, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(_e), _ = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(_e), !0);
  }
  let ge = 0, ue = 0, Ee = 0, ee = 0, he = !0;
  const me = /* @__PURE__ */ new Set();
  let Te = !1, Ae = "";
  function xe() {
    const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (_e === Ae && !he) return !1;
    Ae = _e;
    const { rim: Ie, ink: Be, drops: at, shine: Xe, dim: We } = v1[Ae];
    return a.uniform1f(p("px"), ee), a.uniform4fv(p("rim"), Ie), a.uniform3fv(p("shadow"), Be), a.uniform3fv(p("drops"), at), a.uniform1f(p("shine"), Xe), a.uniform1f(p("dim"), We), !0;
  }
  function $e(_e, Ie, Be) {
    Ie === ue && _e === Ee && Be === ee || (ue = Ie, Ee = _e, ee = Be, r.width = Math.round(_e * Be), r.height = Math.round(Ie * Be), r.style.width = _e + "px", r.style.height = Ie + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), he = !0);
  }
  function Pe({ rows: _e, items: Ie, width: Be, look: at, top: Xe, upward: We, vh: st, whole: Tt, between: xt }) {
    if (w || Be <= 0) return;
    const kt = window.devicePixelRatio || 1, ot = Math.min(st * h1, Math.ceil(Tt), Math.floor(c / kt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(Be, ot, kt), xe() && (he = !0);
    const At = _1(Xe, st, ue, Tt, We), ut = Xe - ge < st * (We ? 2 : 0.25) && ge > 0 || ge + ue - Xe - st < st * (We ? 0.25 : 2) && ge + ue < Tt;
    if (!he && (!ut || At === ge)) return;
    he = !1, ge = At, r.style.transform = "translateY(" + ge + "px)", me.clear(), Te = !1;
    const j = [], U = xt(ge, ge + ue);
    for (let Ce = U ? U[0] : 0; U && Ce <= U[1]; Ce++) {
      const { top: ne, height: be } = _e[Ce];
      for (const { index: ze, x: C, w: $, dy: Y } of Hr(_e[Ce], Ie, Be, at)) {
        const se = { x: C, y: ne + Y, w: $, h: be - Y };
        j.push({ index: ze, a: se, b: se, fade: 0 });
      }
    }
    const fe = De(j, Ie, at, ge, ge);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, z), a.bufferData(a.ARRAY_BUFFER, fe.data, a.STREAM_DRAW), re(fe);
  }
  function De(_e, Ie, Be, at, Xe) {
    const We = ee, st = [[], []];
    let Tt = 0;
    const xt = (ut, j, U, fe, Ce, ne, be) => {
      let ze = u.get(ut.s);
      ze === void 0 && (me.add(ut.s), ze = u.get(j.s), ut = j);
      const C = ze === void 0 ? 0 : Math.floor(ze / ma), [$, Y] = ui(ut, fe.w, fe.h), [se, Me] = fe === Ce ? [$, Y] : ui(ut, Ce.w, Ce.h), we = st[be ? 0 : 1][Math.max(0, ne)] ??= /* @__PURE__ */ new Map();
      let ve = we.get(C);
      ve || we.set(C, ve = []), ve.push(
        fe.x * We,
        (fe.y - at) * We,
        fe.w * We,
        fe.h * We,
        Ce.x * We,
        (Ce.y - Xe) * We,
        Ce.w * We,
        Ce.h * We,
        $,
        Y,
        se,
        Me,
        ze === void 0 ? -1 : ze % ma,
        (ne < 0 ? 3 : 5) * We,
        ne,
        be,
        U[0],
        U[1],
        U[2],
        Math.min(fe.shown ?? fe.h, fe.h) * We,
        Math.min(Ce.shown ?? Ce.h, Ce.h) * We
      ), Tt++;
    };
    for (const { index: ut, a: j, b: U, fade: fe } of _e) {
      const Ce = Ie[ut], ne = u.has(Ce.s) ? [0, 0, 0] : t.colour(Ce);
      if (!ne) {
        me.add(Ce.s);
        continue;
      }
      const be = Yo(Be, Ce);
      if (xt(Ce, Ce, ne, j, U, be.length ? 0 : -1, fe), !be.length) continue;
      const ze = di(Be, be.length, j), C = j === U ? ze : di(Be, be.length, U);
      be.forEach(($, Y) => xt($, Ce, ne, ze[Y], C[Y], Y + 1, fe));
    }
    for (const ut of st) ut.reverse();
    const kt = new Float32Array(Tt * po);
    let ot = 0;
    for (const ut of st.flat())
      for (const j of ut?.values() ?? [])
        kt.set(j, ot), ot += j.length;
    const At = st.map(
      (ut) => ut.filter(Boolean).map(
        (j) => [...j].map(([U, fe]) => ({ texture: U, floats: fe.length }))
      )
    );
    return { data: kt, passes: At };
  }
  function re({ passes: _e }) {
    let Ie = 0;
    for (const Be of _e)
      for (const at of Be) {
        Be.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, g1 * ee), Re(Ie, at.reduce((Xe, { floats: We }) => Xe + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, 0);
        for (const { texture: Xe, floats: We } of at)
          a.bindTexture(i, f[Xe] ?? null), Re(Ie, We), Ie += We;
      }
  }
  function Re(_e, Ie) {
    let Be = _e * 4;
    ci.forEach((at, Xe) => {
      a.vertexAttribPointer(Xe, at, a.FLOAT, !1, po * 4, Be), Be += at * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ie / po);
  }
  const Ve = a.createBuffer();
  let et = null;
  function Ze(_e, Ie, Be, { width: at, top: Xe, vh: We }) {
    if (w) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(at, Math.max(ue, We), st), (Xe < ge || Xe + We > ge + ue) && (ge = Xe < ge ? Xe : Xe + We - ue, r.style.transform = "translateY(" + ge + "px)"), xe(), he = !0, a.bindBuffer(a.ARRAY_BUFFER, Ve), (et?.near !== _e.near || Te) && (me.clear(), Te = !1, et = { near: _e.near, set: De(_e.near, _e.items, _e.look, ..._e.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ie[0] + Xe - ge) * st), a.uniform1f(R, (Ie[1] + Xe - ge) * st), a.uniform1f(A, Be), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ge + ue - Xe - We) * st), r.width, Math.ceil(We * st) + 1), re(et.set), a.disable(a.SCISSOR_TEST);
  }
  function je() {
    et = null, a.uniform1f(S, 0), a.uniform1f(A, 0), he = !0;
  }
  function tt() {
    w = !0, clearTimeout(W), cancelAnimationFrame(ae), q.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (tt(), t.lost());
  }), e.prepend(r), {
    paint: Pe,
    glide: Ze,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: je,
    /** Whether a photograph's picture is here to draw. */
    has: (_e) => u.has(_e),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (_e) => d.has(_e),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, D ? le() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      he = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Te && (he = !0), Te;
    },
    destroy() {
      tt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const fi = 2500, y1 = 6e4, hi = 2, x1 = 200, vi = 0.5, k1 = 2, S1 = 2, M1 = 3e3, E1 = 4, gi = 1, mo = 2, pi = 4, T1 = 3e7, _o = 1.2, bo = 110, A1 = 40, R1 = 2200, mi = 120, z1 = 450, P1 = 4, Tn = /* @__PURE__ */ new WeakMap();
function C1(e) {
  return Tn.get(e).photo.getBoundingClientRect();
}
function O1(e) {
  const { cards: t } = Tn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function L1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, _ = r.beside ?? !1, w = r.tall ?? la, p = ka(w), k = 0, S = null, R = null, A = null, L = null, z = !1, q = !1, H = 0, D = 0, P = 0, W = r.onState || (() => {
  }), K = !0, le = 0, Q = !1, ye = !1, ae = !1;
  function Se(b) {
    if (H <= 0) return;
    const E = s.length, O = pe ? pe.began : p;
    if (v = Ho(s, a, v, H, b, f, g, _, O), s.length > E) {
      const F = s[s.length - 1];
      k = F.top + F.height + Vt;
      for (const V of s.slice(E)) o.push(...co(V, a, H, f));
    }
    Ye();
  }
  function G() {
    if (R === null || z || H <= 0 || v >= R) return 0;
    const b = s.length ? v / s.length : Math.max(1, H / p), E = s.length ? k / s.length : p + Vt, O = Math.round((R - v) / b * E);
    return Math.max(0, Math.min(O, T1 - k));
  }
  function Ye() {
    e.style.height = k + G() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function ge() {
    return window.scrollY - e.offsetTop;
  }
  function ue(b) {
    for (const V of [c, i])
      for (let ie = V.length - 1; ie >= 0; ie--)
        if (V[ie].classList.contains("stacked") === b) return V.splice(ie, 1)[0];
    const E = document.createElement("div");
    E.className = b ? "tile stacked" : "tile", E.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => E.classList.add("loaded")), F.addEventListener("error", () => E.classList.add("missing")), O.appendChild(F), E.appendChild(O), Tn.set(E, { img: F, photo: O, cards: [], frames: [], sharp: null, edge: 0, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function Ee(b, E, O = !1) {
    const F = Tn.get(E);
    for (const V of [F.img, ...F.cards.map((ie) => ie.firstChild)])
      V.complete || V.removeAttribute("src");
    if (De(F), F.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(b), F.kept = O && !E.contains(document.activeElement), F.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function ee(b) {
    const E = Tn.get(b);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((F) => F.firstChild.complete) && b.classList.add("dealt");
  }
  function he(b, E) {
    const O = Tn.get(b);
    for (; O.cards.length < E; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        F.classList.add("in"), ee(b);
      }), V.addEventListener("error", () => ee(b)), F.appendChild(V), b.insertBefore(F, b.firstChild), F.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(F);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function me(b, E, O, F, V) {
    const ie = Tn.get(b);
    O.length && he(b, O.length), b.classList.remove("dealt"), ie.frames = O, ie.w = F, ie.h = V;
    for (const Oe of ie.cards)
      Oe.hidden || (Oe.hidden = !0, Oe.className = "print");
    ie.tally && (ie.tally.firstChild.data = String(E.n));
  }
  function Te(b, E) {
    const O = Nc(f, b.frames.length, b.w, b.h);
    b.frames.forEach((F, V) => {
      const ie = b.cards[V];
      ie.dataset.id = String(F.id), ie.className = E ? "print" : "print prompt", ie.style.setProperty("--rest", re(O[V].rest)), ie.style.setProperty("--open", re(O[V].open)), ie.hidden = !1, ie.firstChild.src = Xg(F.s);
    });
  }
  const Ae = /* @__PURE__ */ new Set();
  let xe = 0;
  function $e(b = ge()) {
    if (!r.sharp || !K || pe || je >= _o) return;
    const E = window.innerHeight, O = [];
    for (const [F, V] of l) {
      const ie = Tn.get(V), Oe = a[F];
      if (!ie.sharp && (Ae.has(Oe.s) || !bv(Oe, ie.w, ie.h, devicePixelRatio))) continue;
      const rt = Math.max(ie.w, ie.h) * devicePixelRatio;
      ie.sharp && Ko(rt) > ie.edge && De(ie);
      const nt = Math.abs(ie.y + ie.h / 2 - b - E / 2) - ie.h / 2;
      ie.sharp && nt > E * 1.5 ? De(ie) : !ie.sharp && nt < E && O.push({ el: V, item: Oe, away: nt, long: rt });
    }
    O.sort((F, V) => F.away - V.away);
    for (const { el: F, item: V, long: ie } of O.slice(0, P1 - xe))
      Pe(Tn.get(F), V.s, ie);
  }
  async function Pe(b, E, O) {
    const F = new Image();
    b.sharp = F, b.edge = Ko(O), F.alt = "", F.draggable = !1, F.src = gl(E, O), xe++;
    try {
      await F.decode(), b.sharp === F && b.img.after(F);
    } catch {
      b.sharp === F && (b.sharp = null, Ae.add(E));
    }
    xe--, $e();
  }
  function De(b) {
    b.sharp && (b.sharp.remove(), b.sharp.complete || b.sharp.removeAttribute("src"), b.sharp = null);
  }
  const re = ({ y: b, s: E }) => `translateY(${b.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Re = 0;
  function Ve(b = ge()) {
    if (clearTimeout(Re), Re = 0, f === "plain" || !K) return;
    const E = window.innerHeight, O = b - E / 2, F = xn(s, O, O + E * 2);
    if (F)
      for (let V = s[F[0]].from; V < s[F[1]].to; V++) {
        const ie = Tn.get(l.get(V));
        if (!ie || ie.asked || (ie.asked = !0, !ie.frames.length)) continue;
        const Oe = l.get(V).classList.contains("backed");
        Te(ie, je === 0 && !ie.kept && !Oe && ut.has(V));
      }
  }
  let et = 0, Ze = 0, je = 0;
  function tt(b) {
    je < _o ? (Ve(b), $e(b)) : (clearTimeout(Re), Re = setTimeout(() => {
      je = 0, Ve(), $e();
    }, bo));
  }
  function _e(b, E, O, F, V, ie) {
    let Oe = l.get(b);
    const rt = a[b];
    if (!Oe) {
      const nt = Yo(f, rt);
      Oe = ue(nt.length > 0), Oe.dataset.index = String(b);
      const ct = Tn.get(Oe).img;
      me(Oe, rt, nt, F, V), ct.fetchPriority = ie ? "high" : "low", Oe.classList.remove("loaded", "missing"), ct.src = Uo(rt.s);
      const Ft = d?.has(rt.s) ?? !1;
      Oe.classList.toggle("backed", Ft), Ft || u.push(b), r.fill && r.fill(Oe, rt), Oe.isConnected || e.appendChild(Oe), l.set(b, Oe);
    }
    Tn.get(Oe).y = O, Oe.style.width = F + "px", Oe.style.height = V + "px", Oe.style.transform = "translate(" + E + "px," + O + "px)";
  }
  function Ie(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function Be(b, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (Tn.get(b).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function at() {
    P = 0;
    const b = performance.now() + E1, E = [];
    for (const F of u) {
      const V = l.get(F);
      V && !V.classList.contains("loaded") && E.push(F);
    }
    E.sort((F, V) => Number(ut.has(V)) - Number(ut.has(F)));
    let O = 0;
    for (; O < E.length && performance.now() < b; ) {
      const F = E[O++];
      Be(l.get(F), a[F]);
    }
    u.length = 0;
    for (const F of E.slice(O)) u.push(F);
    u.length && (P = requestAnimationFrame(at));
  }
  const Xe = /* @__PURE__ */ new Map(), We = [];
  let st = "";
  function Tt(b, E) {
    const O = o.length ? xn(o, b - E, b + E * 2) : null, F = O ? O.join() : "";
    if (F !== st) {
      st = F;
      for (const [V, ie] of Xe)
        O && V >= O[0] && V <= O[1] || (Xe.delete(V), ie.remove(), We.push(ie));
      for (let V = O?.[0] ?? 0; O && V <= O[1]; V++) {
        if (Xe.has(V)) continue;
        const ie = o[V], Oe = We.pop() ?? r.makeHead();
        Oe.dataset.head = String(V), xt(Oe, ie), e.appendChild(Oe), Xe.set(V, Oe);
      }
    }
  }
  function xt(b, E) {
    b.style.width = E.w + "px", b.style.height = E.height + "px", b.style.transform = "translate(" + E.x + "px," + E.top + "px)", r.fillHead(b, E, ot(E.at));
  }
  function kt() {
    for (const b of Xe.values())
      b.remove(), We.push(b);
    Xe.clear(), o.length = 0, st = "";
  }
  function ot(b) {
    const E = Er(a, b, g);
    let O = b + 1;
    for (; O < a.length && Er(a, O, g) === E; ) O++;
    return a.slice(b, O);
  }
  let At = 0;
  const ut = /* @__PURE__ */ new Set();
  let j = 0, U = 0;
  function fe(b, E, O) {
    cancelAnimationFrame(j), j = 0;
    const F = O || !d ? 1 / 0 : performance.now() + S1, V = s[b[0]].from, ie = s[b[1]].to, Oe = [];
    for (const zt of l.keys()) (zt < V || zt >= ie) && Oe.push(zt);
    const rt = [];
    for (let zt = b[0]; zt <= b[1]; zt++) rt.push(zt);
    const nt = window.innerHeight, ct = (zt) => zt.top < E + nt && zt.top + zt.height > E, Ft = (zt) => ct(zt) ? 0 : zt.top < E === Q ? 1 : 2;
    rt.sort((zt, an) => Ft(s[zt]) - Ft(s[an]) || (Q ? an - zt : zt - an)), ut.clear();
    for (const zt of rt) {
      if (!ct(s[zt])) break;
      for (let an = s[zt].from; an < s[zt].to; an++) ut.add(an);
    }
    let jn = !1, qa = 0;
    const Kr = !be(E, nt);
    for (const zt of rt) {
      const an = s[zt];
      if (!(l.has(an.from) && l.has(an.to - 1))) {
        if (!(Kr && ct(an)) && F < 1 / 0 && (jn = qa++ >= k1 || performance.now() > F))
          break;
        for (let vs = an.from; vs < an.to && Oe.length; vs++) {
          const Ha = Oe.pop();
          Ee(Ha, l.get(Ha), !0);
        }
        Ce(an, ct(an));
      }
    }
    for (const zt of c) zt.remove();
    for (i.push(...c.splice(0)); Oe.length && !(jn ||= performance.now() > F); ) {
      const zt = Oe.pop();
      Ee(zt, l.get(zt));
    }
    jn && (j = requestAnimationFrame(() => ne())), u.length && !P && (P = requestAnimationFrame(at));
  }
  function Ce(b, E) {
    for (const O of Hr(b, a, H, f))
      _e(O.index, O.x, b.top + O.dy, O.w, b.height - O.dy, E);
  }
  function ne(b = !1) {
    if (!K || pe) return;
    const E = window.innerHeight, O = window.scrollY, F = O - e.offsetTop, V = performance.now();
    if (O !== et) {
      Q = O > 0 && O < et;
      const ct = Math.max(1, V - Ze);
      je += (Math.abs(O - et) / ct - je) * (1 - Math.exp(-ct / A1)), et = le = O, Ze = V;
    } else V - Ze >= bo && (je = 0);
    d?.paint({
      rows: s,
      items: a,
      width: H,
      look: f,
      top: F,
      upward: Q,
      vh: E,
      whole: k,
      between: (ct, Ft) => xn(s, ct, Ft)
    }), Tt(F, E);
    const ie = be(F, E), Oe = ie ? vi : Q ? mo : gi, rt = ie ? vi : Q ? gi : mo, nt = xn(s, F - E * Oe, F + E * (1 + rt));
    if (nt) {
      if (O !== At && (At = O, qe = Q ? Math.max(0, s[nt[0]].from - x1) : s[nt[0]].from), clearTimeout(U), !b && je >= _o && ie) {
        clearTimeout(Re), U = setTimeout(ne, bo);
        return;
      }
      fe(nt, F, b), tt(F);
    }
  }
  function be(b, E) {
    const O = d && xn(s, b, b + E);
    if (!O) return !1;
    const F = s[O[0]].from, V = s[O[1]].to;
    let ie = 0;
    for (let Oe = F; Oe < V; Oe++) d.has(a[Oe].s) || ie++;
    return ie <= (V - F) * 0.1;
  }
  function ze(b = ge()) {
    return H <= 0 || !K ? !1 : k - (b + window.innerHeight) < fi;
  }
  function C() {
    return r.readAhead && K && H > 0 && !z && a.length < y1;
  }
  function $() {
    C() ? Me(!0) : d ? d.load() : Y();
  }
  function Y() {
    for (let b = 0; b < hi; b++) it();
  }
  let se = Promise.resolve();
  function Me(b = !1) {
    return q || z || ae || (q = !0, se = ve(b)), se;
  }
  function we(b) {
    typeof b.stacks == "number" ? (R = b.stacks, A = typeof b.total == "number" ? b.total : null, L = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function ve(b) {
    const E = D;
    let O = !1;
    W({ loading: !b, count: a.length, exhausted: z, total: R, tiles: A, stacked: L });
    try {
      do {
        const F = await r.fetchPage(S);
        if (E !== D) return;
        for (const V of F.photos) a.push(V);
        S = F.next, z = S === null, we(F), Se(z), d?.spoil(), ne(), d?.load(), W({ loading: !b, count: a.length, exhausted: z, total: R, tiles: A, stacked: L });
      } while (!z && ze());
    } catch (F) {
      O = !0, E === D && W({ error: String(F) });
    } finally {
      E === D && (q = !1, W({ loading: !1, count: a.length, exhausted: z, total: R, tiles: A, stacked: L }), O || $());
    }
  }
  const ke = /* @__PURE__ */ new Set();
  let Ne = 0, qe = 0;
  function Ge(b) {
    for (let E = 0; E < a.length; E++) {
      qe >= a.length && (qe = 0);
      const O = b(a[qe]);
      if (O) return O;
      qe++;
    }
    return null;
  }
  const Qe = () => Ge(({ s: b }) => ke.has(b) || d?.has(b) ? null : b);
  function He(b) {
    const E = /* @__PURE__ */ new Set(), O = ({ s: ie }) => !E.has(ie) && !d.asked(ie), F = (ie) => O(ie) ? ie.s : null, V = (ie) => Yo(f, ie).find(O)?.s;
    for (const ie of [F, V])
      for (let Oe; E.size < b && (Oe = Ge(ie)); ) E.add(Oe);
    return [...E];
  }
  async function it() {
    if (!r.readAhead || r.sparing || Ne >= hi) return;
    Ne++;
    let b = 0;
    for (let E; K && !q && b < 3 && (E = Qe()) !== null; ) {
      ke.add(E);
      try {
        await (await fetch(Uo(E), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, ke.delete(E), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    Ne--;
  }
  let mt = 0;
  function St() {
    K && (le = window.scrollY, !mt && (mt = requestAnimationFrame(() => {
      mt = 0;
      const b = ge();
      ne(), wt && Lr(), ze(b) && Me();
    })));
  }
  let Rt = null;
  function qt() {
    const b = xn(s, ge(), ge() + window.innerHeight), E = [];
    if (b)
      for (const O of s.slice(b[0], b[1] + 1))
        for (let F = O.from; F < O.to; F++)
          E.push({ id: a[F].id, at: F, offset: O.top - ge() });
    return E;
  }
  function Jt() {
    if (Rt?.y === window.scrollY) return [Rt.anchor];
    const b = qt(), E = b.filter((O) => O.offset >= e.offsetTop);
    return E.length ? E : b;
  }
  function Ht(b, E = null) {
    _n(), It = null;
    const O = E ?? qt();
    for (const [Oe, rt] of Array.from(l)) Ee(Oe, rt);
    s.length = 0, kt(), u.length = 0, v = 0, k = 0, d?.spoil();
    const F = O.find((Oe) => Oe.offset >= e.offsetTop) ?? O[0];
    let V = Rt && Rt.y === window.scrollY ? Rt.anchor : F;
    if (b) {
      b();
      const Oe = new Map(a.flatMap((nt, ct) => (nt.m ?? [nt]).map((Ft) => [Ft.id, ct]))), rt = O.filter((nt) => Oe.has(nt.id)).map((nt) => ({ ...nt, at: Oe.get(nt.id), by: Math.abs(Oe.get(nt.id) - nt.at) }));
      V = rt.reduce((nt, ct) => ct.by < nt.by ? ct : nt, rt[0]);
    }
    Se(z);
    const ie = V && s.find((Oe) => Oe.to > V.at);
    ie && window.scrollY > 0 ? (window.scrollTo(0, ie.top + e.offsetTop - V.offset), Rt = { anchor: V, y: window.scrollY }) : Rt = null, ne(!0), r.laid?.(), ze() && Me();
  }
  let pe = null, It = null;
  const rn = () => K && d !== null && be(ge(), window.innerHeight);
  function de(b, E) {
    const O = b.rows.find((F) => F.to > E.at) ?? b.rows[b.rows.length - 1];
    return b.middle = E.at < 0 ? 0 : O.top + O.height / 2, b;
  }
  function Fe(b) {
    const E = -Gt(b), O = xn(b.rows, E, E + window.innerHeight) ?? [0, 0], { from: F } = b.rows[O[0]], { to: V } = b.rows[O[1]];
    return (ie) => r1(Ke(ie).rows, F, V);
  }
  function Ke(b) {
    let E = pe.views.get(b);
    if (E) return E;
    E = b === pe.began ? { rows: s, packed: v } : { rows: [] }, E.packed ??= Ho(E.rows, a, 0, H, z, f, g, _, b);
    const O = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: b, items: a, width: H, look: f, whole: O.top + O.height + Vt }), pe.views.set(b, de(E, pe.anchor)), E;
  }
  function gt() {
    const b = window.scrollY;
    if (!pe && It?.y === b) return It.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [O] = xn(s, ge() + E, ge() + E), F = (ie) => Math.abs(ie.x + ie.w / 2 - H / 2), { index: V } = Hr(s[O], a, H, f).reduce((ie, Oe) => F(Oe) < F(ie) ? Oe : ie);
    return { at: V, y: s[O].top + s[O].height / 2 - ge() };
  }
  function Wt(b) {
    const E = performance.now();
    if (!pe) {
      const O = gt(), F = e.offsetTop;
      pe = {
        began: p,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: p,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: F,
        foot: document.documentElement.scrollHeight - F - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(sr)
      }, pe.a = Ke(p), clearTimeout(U), clearTimeout(Re), cancelAnimationFrame(j);
    }
    pe.dragged = E - pe.since < mi, pe.since = E, w = b, p = ka(b);
  }
  const Gt = (b) => t1({
    middle: b.middle,
    y: pe.anchor.y,
    whole: b.whole,
    head: pe.head,
    foot: z ? pe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Fn(b) {
    const E = pe.dragged && b - pe.since < mi;
    let O = E ? w : p;
    if (pe.b && !E) {
      const { a: { size: F }, b: { size: V } } = pe;
      if (O > Math.min(F, V) && O < Math.max(F, V)) {
        const ie = Fe(pe.a);
        O = ai(ie(p), ie(F), ie(V)) < 0.5 ? F : V;
      }
    }
    for (Object.assign(pe, $p(pe, O, Math.min(40, b - pe.then), E), { then: b }); ; ) {
      if (!pe.b) {
        const { size: V, a: ie } = pe;
        if (V === ie.size) return 0;
        const Oe = V > ie.size ? Math.max(V, O) : Math.min(V, O), rt = ri(ie.size, Oe, E ? Fe(ie) : null);
        if (rt === null) return 0;
        pe.b = Ke(rt);
      }
      const F = ai(pe.size, pe.a.size, pe.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (pe.a = pe.b), pe.b = null;
    }
  }
  function sr() {
    const b = performance.now(), E = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - pe.y) > E) {
      pe.anchor = gt();
      for (const Ft of pe.views.values()) de(Ft, pe.anchor);
      pe.near = pe.ahead = null;
    } else O !== pe.y && (pe.anchor = { ...pe.anchor, y: pe.anchor.y - (O - pe.y) });
    pe.y = O;
    const F = Fn(b), { a: V } = pe, ie = pe.b ?? V, Oe = [V, ie].map(Gt), rt = (Ft) => Ft?.a === V && Ft.b === ie && Ft.spans.every(([jn, qa], Kr) => -Oe[Kr] >= jn && E - Oe[Kr] <= qa);
    rt(pe.near) ? pe.b && br(E) : (pe.near = rt(pe.ahead) ? pe.ahead : Or(V, ie, E), pe.ahead = null, ia());
    const { near: nt } = pe, ct = O - pe.head;
    e.classList.add("zooming"), d.glide(nt, Oe.map((Ft, jn) => Ft + nt.down[jn]), F, { width: H, top: ct, vh: E }), hn(Oe, F, ct), !pe.b && pe.size === p && b - pe.since > z1 ? Pn() : pe.frame = requestAnimationFrame(sr);
  }
  function Or(b, E, O) {
    const F = O * 0.4, V = [b, E].map(Gt).map((rt) => [-rt - F, O - rt + F]), ie = n1(b, E, V[0], V[1]), Oe = fn(E, 1, ie);
    return b !== E && Oe.push(...fn(b, 0, ie)), { a: b, b: E, near: ie, items: a, look: f, down: V.map(([rt]) => rt), spans: V, signs: Oe };
  }
  function br(b) {
    if (pe.ahead) return;
    const { a: E, b: O } = pe, F = O.size > E.size ? 1 / 0 : 0;
    let V = !1;
    const ie = Fe(O), Oe = ri(O.size, F, (rt) => pe.views.has(rt) ? ie(rt) : V ? F : (V = !0, ie(rt)));
    Oe !== null && !V && (pe.ahead = Or(O, Ke(Oe), b));
  }
  function ia() {
    for (const { el: b } of pe.signs) b.remove();
    pe.signs = pe.near.signs, e.append(...pe.signs.map(({ el: b }) => b));
  }
  function fn(b, E, O) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of O)
      (E ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const V = [];
    if (!F.size) return V;
    const ie = Math.max(...F.keys()), Oe = Math.min(...F.keys()), rt = b.rows.filter((nt) => nt.to > Oe && nt.from <= ie);
    for (const nt of rt.flatMap((ct) => co(ct, a, H, f))) {
      const ct = F.get(nt.at);
      if (!ct) continue;
      const Ft = r.makeHead();
      Ft.classList.add("adrift"), xt(Ft, nt);
      const jn = E ? ct.b : ct.a;
      V.push({ el: Ft, box: ct, right: nt.x - jn.x, down: nt.top - jn.top });
    }
    return V;
  }
  function hn(b, E, O) {
    for (const { el: F, box: V, right: ie, down: Oe } of pe.signs) {
      const rt = V.a.top + b[0], nt = V.a.x + (V.b.x - V.a.x) * E + ie, ct = rt + (V.b.top + b[1] - rt) * E + Oe + O;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + ct.toFixed(2) + "px)", V.only && (F.style.opacity = e1(V.only, E).toFixed(3));
    }
  }
  function _n() {
    if (pe) {
      cancelAnimationFrame(pe.frame);
      for (const { el: b } of pe.signs) b.remove();
      pe = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Pn() {
    const { a: b, anchor: E } = pe, O = Math.round(pe.head - Gt(b));
    if (_n(), b.rows !== s) {
      for (const [F, V] of Array.from(l)) Ee(F, V);
      kt(), u.length = 0, s.length = 0;
      for (const F of b.rows) {
        s.push(F);
        for (const V of co(F, a, H, f)) o.push(V);
      }
      v = b.packed, k = b.whole, Se(z);
    }
    if (Rt = null, !K) {
      le = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), et = le = window.scrollY, Ze = performance.now(), je = 0, It = { anchor: E, y: window.scrollY }, ne(), r.laid?.(), ze() && Me();
  }
  function or() {
    pe && (pe.a = Ke(p), Pn());
  }
  async function La() {
    const b = ++D;
    q = !0, W({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const rt = xn(s, ge(), ge() + window.innerHeight * (1 + mo));
      return rt ? s[rt[1]].to : 0;
    }, O = [], F = /* @__PURE__ */ new Map(), V = () => {
      if (!ae || window.scrollY <= 0) return O.length >= E();
      const rt = Jt(), nt = rt.filter((ct) => F.has(ct.id)).map((ct) => F.get(ct.id));
      return nt.length * 2 > rt.length && O.length >= Math.max(...nt) + 2 * qt().length;
    };
    let ie = null, Oe = !1;
    try {
      do {
        const nt = await r.fetchPage(ie);
        if (b !== D) return;
        for (const ct of nt.photos) {
          if (ae) for (const Ft of ct.m ?? [ct]) F.set(Ft.id, O.length);
          O.push(ct);
        }
        ie = nt.next, we(nt);
      } while (ie !== null && !V());
      const rt = ae ? Jt() : null;
      ae = !1, q = !1, S = ie, z = ie === null, Ht(() => {
        a.length = 0;
        for (const nt of O) a.push(nt);
      }, rt);
    } catch (rt) {
      Oe = !0, b === D && W({ error: String(rt) });
    } finally {
      b === D && (Oe && (q = !1), W({ loading: !1, count: a.length, exhausted: z, total: R, tiles: A, stacked: L }), Oe || $());
    }
  }
  function ca() {
    if (!K) return;
    const b = e.clientWidth;
    b === H || b <= 0 || (H = b, Ht());
  }
  let Zn = !1, wt = null, Dn = 0, Cn = null, ua = !1;
  function Yr(b, E) {
    const O = e.getBoundingClientRect();
    return { x: b - O.left, y: E - O.top };
  }
  function Na(b) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", e.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = b.right - b.left + "px", Cn.style.height = b.bottom - b.top + "px", Cn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Lr() {
    if (!wt) return;
    const { x: b, y: E } = Yr(wt.cx, wt.cy);
    if (!wt.live) {
      if (Math.abs(b - wt.ax) < pi && Math.abs(E - wt.ay) < pi) return;
      wt.live = !0, r.sweepStart(wt.index === null ? null : a[wt.index], wt.index);
    }
    const O = {
      left: Math.min(wt.ax, b),
      right: Math.max(wt.ax, b),
      top: Math.min(wt.ay, E),
      bottom: Math.max(wt.ay, E)
    };
    Na(O), r.sweepMove(uo(s, a, H, O, f).map((F) => a[F]));
  }
  function Ur(b) {
    if (or(), ua = !1, !Zn || b.button !== 0 || b.shiftKey) return;
    const { x: E, y: O } = Yr(b.clientX, b.clientY), V = uo(s, a, H, { left: E, top: O, right: E, bottom: O }, f);
    wt = {
      ax: E,
      ay: O,
      cx: b.clientX,
      cy: b.clientY,
      index: V.length ? V[0] : null,
      live: !1
    }, window.addEventListener("pointermove", da), window.addEventListener("pointerup", lr), window.addEventListener("pointercancel", lr);
  }
  function da(b) {
    wt && (wt.cx = b.clientX, wt.cy = b.clientY, !Dn && (Dn = requestAnimationFrame(() => {
      Dn = 0, Lr();
    })));
  }
  function lr(b) {
    if (!wt) return;
    window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", lr), window.removeEventListener("pointercancel", lr), cancelAnimationFrame(Dn), Dn = 0, wt.cx = b.clientX, wt.cy = b.clientY, Lr();
    const E = wt.live;
    wt = null, Cn && (Cn.hidden = !0), E && (ua = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ur);
  function Ia(b) {
    const E = b.target.closest(".tile");
    if (E || !d) return E;
    const { x: O, y: F } = Yr(b.clientX, b.clientY), [V] = uo(s, a, H, { left: O, top: F, right: O, bottom: F }, f);
    return V === void 0 ? null : (ne(!0), l.get(V) ?? null);
  }
  function fa(b) {
    if (ua) {
      ua = !1;
      return;
    }
    const E = b.target.closest(".day");
    if (E) {
      r.head(o[Number(E.dataset.head)], b);
      return;
    }
    const O = Ia(b);
    if (!O || !e.contains(O)) return;
    const F = Number(O.dataset.index), V = a[F];
    V && r.activate && r.activate(V, b, O, F);
  }
  e.addEventListener("click", fa);
  function ds(b) {
    const E = Tn.get(b.target.closest(".tile"));
    for (const O of E?.cards ?? []) O.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ds);
  function fs(b) {
    const E = r.menu && Ia(b);
    if (!E) return;
    const O = Number(E.dataset.index);
    a[O] && r.menu(a[O], b, E, O);
  }
  e.addEventListener("contextmenu", fs), window.addEventListener("scroll", St, { passive: !0 });
  let Fa = 0;
  const Da = new ResizeObserver(() => {
    clearTimeout(Fa), Fa = setTimeout(ca, 100);
  });
  Da.observe(e);
  const ja = new IntersectionObserver(
    (b) => {
      K && b.some((E) => E.isIntersecting) && Me();
    },
    { rootMargin: "0px 0px " + fi + "px 0px" }
  );
  ja.observe(t);
  let Js = 3, Ba = 0;
  function hs() {
    !r.readAhead || r.sparing || Js-- <= 0 || (d = w1(e, {
      next: (b) => K ? He(b) : [],
      colour: Ie,
      arrived: () => {
        d.freshen() && ne();
      },
      idle: Y,
      lost: () => {
        d = null, _n(), Ht(), $(), Ba = setTimeout(() => {
          hs(), $();
        }, M1);
      }
    }));
  }
  return H = e.clientWidth, Me(), hs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, E = !1) {
      D++, _n(), g = b, _ = E, q = !1, ae = !1;
      for (const [O, F] of Array.from(l)) Ee(O, F);
      a.length = 0, s.length = 0, kt(), u.length = 0, v = 0, k = 0, Rt = It = null, S = null, R = null, A = null, L = null, z = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ne(), Me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const E = typeof b == "number" ? b : null;
      E !== R && (R = E, Ye(), W({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, E] of Xe) r.fillHead(E, o[b], ot(o[b].at));
      if (r.fill)
        for (const [b, E] of l) r.fill(E, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, E = w, O = g, F = _) {
      const V = b === f && O === g && F === _;
      if (!(V && E === w)) {
        if (V && (pe || rn())) {
          Wt(E);
          return;
        }
        f = b, w = E, p = ka(E), g = O, _ = F, H = e.clientWidth, Ht(), $();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== K && (K = b, or(), clearTimeout(Re), b && (window.scrollTo(0, le), ca(), ne(!0), ye ? this.refresh() : ze() ? Me() : $()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ye = !K, ye ? Promise.resolve() : (se = La(), se);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ae = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const E = (F) => F.id === b || F.m?.some((V) => V.id === b);
      let O = 0;
      for (; ; ) {
        for (; O < a.length; O++) if (E(a[O])) return O;
        if (z) return -1;
        const F = a.length;
        if (await Me(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      pe && (or(), ne(!0));
      const E = l.get(b);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), R1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (or(); b >= v && !z; ) {
        const V = v;
        if (await Me(), v === V) break;
      }
      const E = s.find((V) => V.to > b);
      if (!E) return null;
      const O = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - O)), ne(!0);
      const F = l.get(b);
      return F ? { item: a[b], tile: F } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: or,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Zn = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const E = D, O = Er(a, b, g);
      let F = b;
      for (; F > 0 && Er(a, F - 1, g) === O; ) F--;
      for (; ; ) {
        const V = ot(F), ie = a.length;
        if (z || F + V.length < ie - fl) return { from: F, day: O, items: V };
        if (await Me(), E !== D || a.length === ie) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, E) {
      return a.slice(Math.min(b, E), Math.max(b, E) + 1);
    },
    destroy() {
      D++, K = !1, e.removeEventListener("click", fa), e.removeEventListener("pointerover", ds), e.removeEventListener("contextmenu", fs), clearTimeout(Re), e.removeEventListener("pointerdown", Ur), window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", lr), window.removeEventListener("pointercancel", lr), window.removeEventListener("scroll", St), Da.disconnect(), ja.disconnect(), clearTimeout(Fa), clearTimeout(U), clearTimeout(Ba), cancelAnimationFrame(j), cancelAnimationFrame(P), _n(), d?.destroy(), cancelAnimationFrame(Dn), Cn?.remove();
    }
  };
}
var N1 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function _i(e, t) {
  Mt(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), i = J(t, "tall", 3, la), c = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), v = J(t, "excludedDirs", 19, () => []), f = J(t, "selecting", 3, !1), g = J(t, "selectedKeys", 19, () => []), _ = J(t, "onActivate", 3, () => {
  }), w = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), k = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), R = J(t, "onState", 3, () => {
  }), A = J(t, "onSweepStart", 3, () => {
  }), L = J(t, "onSweepMove", 3, () => {
  }), z = J(t, "onSweepEnd", 3, () => {
  }), q = /* @__PURE__ */ te(null), H = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), P = null, W = "", K = "";
  const le = /* @__PURE__ */ N(() => new Set(g())), Q = { null: "exclude", exclude: "include", include: "clear" };
  function ye(C) {
    const $ = C.toLowerCase().startsWith(Ra.toLowerCase()) ? C.slice(Ra.length + 1) : C;
    return $.length > 64 ? "…" + $.slice(-64) : $;
  }
  function ae(C) {
    const $ = document.createElement("div");
    $.className = "tile-path", C.appendChild($);
    const Y = document.createElement("button");
    Y.className = "chip", Y.type = "button", C.appendChild(Y);
    const se = document.createElement("button");
    se.className = "dirchip", se.type = "button", se.textContent = "Exclude folder", C.appendChild(se);
  }
  function Se(C, $) {
    const Y = C.querySelector(".tile-path");
    Y && (Y.textContent = $.p ? ye($.p) : "");
    const se = C.querySelector(".dirchip");
    if (se) {
      const we = Tc($.p ?? ""), ve = we !== "" && ul(v(), we);
      se.hidden = we === "", se.disabled = ve, se.dataset.state = ve ? "exclude" : "none", se.title = ve ? `Already excluded: ${we}` : `Exclude everything in ${we}, subfolders too`;
    }
    const Me = C.querySelector(".chip");
    Me && (Me.dataset.state = $.o || "none", Me.textContent = $.o === "exclude" ? "Excluded" : $.o === "include" ? "Kept" : "Exclude this file", Me.title = $.o === "exclude" ? "You excluded this file. Click to keep it" : $.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const G = /* @__PURE__ */ N(() => d() === "off" ? null : u()), Ye = /* @__PURE__ */ N(() => d() === "beside"), ge = qp();
  let ue = !0, Ee = !1;
  function ee() {
    if (ue && n(q).clientWidth > 0) {
      const C = ka(i());
      ge.update(P.itemsBetween(0, 1 / 0), n(q).clientWidth, l(), Ee, n(G), n(Ye), C), ue = !1;
    }
    return ge;
  }
  const he = (C) => c() ? ee().dayAt(C) : void 0;
  let me = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Te() {
    ue = !0, n(G) && requestIdleCallback(() => {
      n(q) && n(G) && y(me, ee() && Ee ? ge.months() : []);
    });
  }
  let Ae = null;
  function xe(C) {
    const $ = C.target.closest(".tile");
    if (!$ || C.ctrlKey || C.altKey || C.metaKey) return;
    const Y = Number($.dataset.index);
    if (C.key === "Tab" && C.shiftKey) {
      n(D).tabIndex = -1, setTimeout(() => n(D).tabIndex = 0);
      return;
    }
    if (C.key === "Enter" || C.key === " " && f()) {
      C.preventDefault(), C.repeat || _()(P.at(Y).item, $, Y, C.shiftKey);
      return;
    }
    const se = ee().step(Y, C.key, window.innerHeight - n(q).offsetTop, Ae);
    se && (C.preventDefault(), Ae = se.goal, se.at !== Y && $e(se.at));
  }
  async function $e(C) {
    Pe(C), P.at(C).tile || await P.walkTo(C), P.focus(C);
  }
  function Pe(C) {
    const { top: $, height: Y, lead: se } = ge.rowOf(C), Me = $ - se, we = Y + se, ve = f() ? 78 : 14, ke = Me + we + n(q).offsetTop + ve - window.innerHeight;
    window.scrollY > Me ? window.scrollTo(0, Me) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function De() {
    P.finishZoom();
    const C = ee().firstBelow(window.scrollY);
    C >= 0 && $e(C);
  }
  function re(C) {
    const $ = C.target.closest(".tile"), Y = $ && P.at(Number($.dataset.index)).item;
    if (!Y) return;
    const se = Y.d ? Ar(Y.d) : "No date";
    $.setAttribute("role", "button"), $.setAttribute("aria-label", Y.n > 1 ? `${se}, stack of ${Y.n}` : se);
  }
  function Re() {
    n(D).tabIndex = 0, n(D).addEventListener("focus", De), n(q).addEventListener("keydown", xe), n(q).addEventListener("pointerdown", () => Ae = null), n(q).addEventListener("focusin", re);
  }
  function Ve(C) {
    const $ = document.createElement("span");
    $.className = "tick", C.appendChild($);
  }
  function et(C, $) {
    C.dataset.selected = n(le).has(qs($)) ? "on" : "off";
  }
  function Ze() {
    const C = document.createElement("div");
    C.className = "day", C.setAttribute("role", "heading"), C.setAttribute("aria-level", "2");
    const $ = document.createElement("button");
    $.type = "button", $.className = "day-name", $.tabIndex = -1;
    const Y = document.createElement("button");
    return Y.type = "button", Y.className = "day-all", Y.tabIndex = -1, C.append($, Y), C;
  }
  function je(C, $, Y, se) {
    const Me = Xd($, Y);
    C.replaceChildren(...["date", "weekday", "month", "year"].map((we) => {
      const ve = document.createElement("span");
      return ve.className = we, ve.textContent = Me[we], ve;
    })), C.classList.toggle("first", Y), C.classList.toggle("leads", se);
  }
  function tt(C, { day: $, month: Y, w: se, beside: Me, leads: we }, ve) {
    C.classList.toggle("beside", Me === !0);
    const [ke, Ne] = C.children;
    Me ? je(ke, $, Y, we) : ke.replaceChildren(...Zd($, Y, se).flatMap(([He, it], mt) => {
      const St = document.createElement("strong");
      return St.textContent = He, [mt ? " · " : "", St, it && " " + it];
    }));
    const qe = $ ? Ar($) : "No date";
    ke.title = f() || !$ ? "" : `See only ${qe}`;
    const Ge = f() ? ve.filter((He) => n(le).has(qs(He))).length : 0, Qe = Ge ? Ge === ve.length ? "all" : "some" : "none";
    Ne.dataset.state = Qe, Ne.title = Qe === "all" ? "Deselect the whole day" : "Select the whole day", Ne.setAttribute("aria-label", `Select the whole day, ${qe}`), Ne.setAttribute("aria-pressed", Qe === "some" ? "mixed" : String(Qe === "all"));
  }
  mn(() => (P = L1(n(q), n(H), {
    fetchPage: (C) => t.fetchPage(C),
    thumbHash: kc,
    average: qf,
    readAhead: !o(),
    sparing: Ln,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ae : Ve,
    fill: o() ? Se : et,
    look: $t(() => l()),
    tall: $t(() => i()),
    order: $t(() => n(G)),
    beside: $t(() => n(Ye)),
    makeHead: Ze,
    fillHead: tt,
    head: ({ day: C, at: $ }, Y) => {
      Y.target.closest(".day-all, .day-name") && p()(C, $);
    },
    laid: Te,
    menu: w() ? (C, $, Y, se) => {
      $.preventDefault(), w()(C, Y, se, $.clientX, $.clientY);
    } : null,
    onState: (C) => {
      Ee = C.exhausted ?? Ee, Te(), R()(C);
    },
    sweepStart: (C, $) => A()(C, $),
    sweepMove: (C) => L()(C),
    sweepEnd: () => z()(),
    activate: async (C, $, Y, se) => {
      if ($.target.closest(".dirchip")) {
        S()(C);
        return;
      }
      if (!$.target.closest(".chip")) {
        _()(C, Y, se, $.shiftKey);
        return;
      }
      const Me = Q[C.o ?? "null"];
      C.o = await k()(C, Me), Se(Y, C);
    }
  }), W = r(), K = a(), P.setSweeping(f()), P.setActive(c()), o() || Re(), () => P?.destroy())), Ct(() => {
    P?.setSweeping(f());
  }), Ct(() => {
    const C = r(), $ = a(), Y = s(), se = c(), Me = l(), we = i(), ve = n(G), ke = n(Ye);
    P && (P.setActive(se), se && (ue = !0, C !== W ? (W = C, y(me, []), P.setLook(Me, we), P.reset(ve, ke)) : (P.setLook(Me, we, ve, ke), $ !== K && P.regroup()), K = $, Y !== null && P.setTotal(Y)));
  });
  function _e() {
    P?.finishZoom();
  }
  function Ie(C) {
    return P?.walkTo(C);
  }
  function Be() {
    return P?.refresh();
  }
  function at(C) {
    return P?.at(C);
  }
  function Xe(C) {
    P?.focus(C);
  }
  async function We(C) {
    return await P?.indexOf(C) ?? -1;
  }
  function st(C) {
    P?.flash(C);
  }
  function Tt(C, $) {
    return P?.itemsBetween(C, $) ?? [];
  }
  async function xt(C) {
    return await P?.dayAround(C) ?? { from: C, day: null, items: [] };
  }
  let kt = "";
  Ct(() => {
    const C = v().join(`
`);
    !P || C === kt || (kt = C, P.refill());
  });
  let ot = null, At = !1;
  Ct(() => {
    const C = g(), $ = f();
    !P || C === ot && $ === At || (ot = C, At = $, P.refill());
  });
  var ut = {
    finishZoom: _e,
    walkTo: Ie,
    refresh: Be,
    tileAt: at,
    focusTile: Xe,
    indexOf: We,
    flash: st,
    itemsBetween: Tt,
    dayAround: xt
  }, j = N1();
  Nt("resize", nn, () => ue = !0);
  var U = Je(j);
  {
    var fe = (C) => {
      {
        let $ = /* @__PURE__ */ N(() => !c());
        Gp(C, {
          dayAt: he,
          get months() {
            return n(me);
          },
          get hidden() {
            return n($);
          }
        });
      }
    };
    Z(U, (C) => {
      n(G) && C(fe);
    });
  }
  var Ce = m(U, 2);
  pn(Ce, (C) => y(D, C), () => n(D));
  var ne = m(Ce, 2);
  let be;
  var ze = h(ne);
  return pn(ze, (C) => y(H, C), () => n(H)), pn(ne, (C) => y(q, C), () => n(q)), B(() => {
    ce(Ce, "hidden", !c()), be = Ue(ne, 1, "canvas", null, be, { selecting: f() }), ce(ne, "hidden", !c());
  }), x(e, j), Et(ut);
}
const qc = "photos.stack", bi = { on: !0, level: null };
function I1(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...bi };
  }
  return t === null || typeof t != "object" ? { ...bi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function F1() {
  return I1(localStorage.getItem(qc));
}
function wi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(qc, JSON.stringify(r)), r;
}
function D1(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function yi(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var j1 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), B1 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), q1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), H1 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Y1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), U1 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), K1 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), W1 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), G1 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function V1(e, t) {
  Mt(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ N(() => t.screen.rule !== !1);
  function c(_) {
    const w = t.screen.id === 0 && a().find((p) => p.predicate === _.key)?.term;
    return w ? Fs(w) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ N(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : Ac(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Wn(), f = Je(v);
  {
    var g = (_) => {
      var w = G1(), p = h(w), k = h(p), S = h(k);
      {
        var R = (D) => {
          var P = j1();
          x(D, P);
        };
        Z(S, (D) => {
          n(i) && D(R);
        });
      }
      var A = m(S), L = h(A), z = m(A, 3);
      {
        var q = (D) => {
          var P = B1(), W = h(P);
          B(() => I(W, t.screen.heading[1])), x(D, P);
        };
        Z(z, (D) => {
          t.screen.heading[1] && D(q);
        });
      }
      var H = m(p);
      ft(H, 21, r, $n, (D, P, W) => {
        const K = /* @__PURE__ */ N(() => n(u).get(n(P).key));
        var le = W1();
        let Q;
        var ye = h(le);
        {
          var ae = (Pe) => {
            const De = /* @__PURE__ */ N(() => l().has(n(P).key));
            var re = H1(), Re = h(re);
            let Ve;
            var et = h(Re);
            {
              var Ze = (je) => {
                var tt = q1();
                x(je, tt);
              };
              Z(et, (je) => {
                n(De) && je(Ze);
              });
            }
            B(
              (je) => {
                Ve = Ue(Re, 1, "check svelte-1v3p82v", null, Ve, { on: n(De) }), ce(Re, "aria-checked", n(De)), ce(Re, "aria-label", `Tick ${je ?? ""}`);
              },
              [() => c(n(P))]
            ), X("click", Re, (je) => {
              je.stopPropagation(), t.oncheck(n(P), W, je.shiftKey);
            }), x(Pe, re);
          };
          Z(ye, (Pe) => {
            n(i) && Pe(ae);
          });
        }
        var Se = m(ye), G = h(Se), Ye = h(G);
        {
          var ge = (Pe) => {
            var De = Y1(), re = h(De);
            B(() => {
              ce(De, "aria-label", d[n(K)]), ce(re, "d", n(K) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Pe, De);
          };
          Z(Ye, (Pe) => {
            n(K) && Pe(ge);
          });
        }
        var ue = m(G, 2);
        {
          var Ee = (Pe) => {
            var De = U1(), re = h(De);
            B(
              (Re) => {
                ce(De, "aria-pressed", o() === n(P).key), I(re, Re);
              },
              [() => c(n(P))]
            ), x(Pe, De);
          }, ee = (Pe) => {
            var De = cn();
            B((re) => I(De, re), [() => c(n(P))]), x(Pe, De);
          };
          Z(ue, (Pe) => {
            t.screen.sheet !== !1 ? Pe(Ee) : Pe(ee, -1);
          });
        }
        var he = m(Se), me = h(he), Te = m(he), Ae = h(Te), xe = m(Te);
        {
          var $e = (Pe) => {
            var De = K1(), re = h(De);
            B(() => I(re, n(P).detail ?? "")), x(Pe, De);
          };
          Z(xe, (Pe) => {
            t.screen.heading[1] && Pe($e);
          });
        }
        B(
          (Pe, De) => {
            Q = Ue(le, 1, "svelte-1v3p82v", null, Q, {
              picked: o() === n(P).key,
              clickable: t.screen.sheet !== !1
            }), Ue(G, 1, `mark ${n(K) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(G, "title", d[n(K)] ?? ""), I(me, Pe), I(Ae, De);
          },
          [() => dt(n(P).paths), () => In(n(P).bytes)]
        ), X("click", le, () => t.onpick(n(P))), x(D, le);
      }), B(() => I(L, t.screen.heading[0] ?? "")), x(_, w);
    };
    Z(f, (_) => {
      r().length && _(g);
    });
  }
  x(e, v), Et();
}
Ot(["click"]);
var X1 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Z1 = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), J1 = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Q1 = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function xi(e, t) {
  Mt(t, !0);
  let r = J(t, "error", 3, !1), a = J(t, "action", 3, null), s = J(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  mn(() => (c(), i));
  var u = Q1();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var A = X1();
      x(R, A);
    };
    Z(v, (R) => {
      r() && R(f);
    });
  }
  var g = m(v, 2), _ = h(g), w = m(g, 2);
  {
    var p = (R) => {
      var A = Z1(), L = h(A);
      B(() => I(L, a().label)), X("click", A, () => {
        a().run(), s()();
      }), x(R, A);
    };
    Z(w, (R) => {
      a() && R(p);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var A = J1();
      X("click", A, () => s()()), x(R, A);
    };
    Z(k, (R) => {
      r() && R(S);
    });
  }
  Xt(u, (R) => Zt?.(R)), B(() => {
    d = Ue(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), I(_, t.text);
  }), Nt("pointerenter", u, i), Nt("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ar(1, u, () => Is, () => ({ duration: 180 })), ar(2, u, () => Is, () => ({ duration: 120 })), x(e, u), Et();
}
Ot(["focusin", "focusout", "click"]);
var $1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), em = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), tm = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), nm = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), rm = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), am = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), sm = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), om = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), lm = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), im = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), cm = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function um(e, t) {
  Mt(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set()));
  async function d(k) {
    y(c, new Set(n(c)).add(k), !0);
    const S = await t.onload(k), R = new Map(n(l)), A = new Set(n(u));
    S ? (R.set(k, S), A.delete(k)) : A.add(k), y(l, R, !0), y(u, A, !0), y(c, new Set([...n(c)].filter((L) => L !== k)), !0);
  }
  function v(k) {
    if (n(i).has(k)) {
      y(i, new Set([...n(i)].filter((S) => S !== k)), !0);
      return;
    }
    y(i, new Set(n(i)).add(k), !0), n(l).has(k) || d(k);
  }
  let f = -1;
  Ct(() => {
    const k = r();
    if (k !== f) {
      f = k, n(i).has(t.root) || y(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ N(() => {
    const k = [], S = (z, q, H, D, P, W) => {
      const K = n(l).get(z), le = n(i).has(z);
      if (k.push({
        key: z,
        name: q,
        depth: H,
        paths: D,
        bytes: P,
        deeper: W,
        expanded: le,
        here: K?.here ?? null,
        truncated: !!K?.truncated,
        loading: n(c).has(z),
        failed: n(u).has(z),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ul(a(), z)
      }), !(!le || !K))
        for (const Q of K.children)
          S(Q.path, Q.name, H + 1, Q.paths, Q.bytes, Q.deeper);
    }, R = n(l).get(t.root), A = R ? R.children.reduce((z, q) => z + q.paths, 0) + R.here.paths : 0, L = R ? R.children.reduce((z, q) => z + q.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, A, L, !0), k;
  }), _ = 8;
  var w = cm(), p = m(h(w), 2);
  ft(p, 17, () => n(g), (k) => k.key, (k, S) => {
    var R = im(), A = Je(R);
    let L;
    var z = h(A);
    let q;
    var H = m(z, 2);
    {
      var D = (Te) => {
        var Ae = em(), xe = h(Ae);
        {
          var $e = (De) => {
            var re = cn("…");
            x(De, re);
          }, Pe = (De) => {
            var re = $1(), Re = h(re);
            B(() => ce(Re, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(De, re);
          };
          Z(xe, (De) => {
            n(S).loading ? De($e) : De(Pe, -1);
          });
        }
        B(() => {
          ce(Ae, "aria-expanded", n(S).expanded), ce(Ae, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(Ae, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", Ae, () => v(n(S).key)), x(Te, Ae);
      }, P = (Te) => {
        var Ae = tm();
        x(Te, Ae);
      };
      Z(H, (Te) => {
        n(S).deeper ? Te(D) : Te(P, -1);
      });
    }
    var W = m(H, 2);
    {
      var K = (Te) => {
        var Ae = nm(), xe = h(Ae);
        B(() => I(xe, n(S).key)), x(Te, Ae);
      }, le = (Te) => {
        var Ae = rm(), xe = h(Ae);
        B(() => {
          ce(Ae, "title", `Show the kept files in ${n(S).key ?? ""}`), I(xe, n(S).name);
        }), X("click", Ae, () => t.onpick(n(S))), x(Te, Ae);
      };
      Z(W, (Te) => {
        n(S).depth === 0 ? Te(K) : Te(le, -1);
      });
    }
    var Q = m(W, 2), ye = h(Q), ae = m(Q, 2), Se = h(ae), G = m(ae, 2), Ye = h(G);
    {
      var ge = (Te) => {
        var Ae = am();
        B(() => {
          Ae.disabled = o() || n(S).excluded, ce(Ae, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(Ae, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", Ae, () => t.onexclude(n(S))), x(Te, Ae);
      };
      Z(Ye, (Te) => {
        n(S).depth > 0 && Te(ge);
      });
    }
    var ue = m(A, 2);
    {
      var Ee = (Te) => {
        var Ae = sm();
        let xe;
        B(($e) => xe = Lt(Ae, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Te, Ae);
      }, ee = (Te) => {
        var Ae = om();
        let xe;
        var $e = h(Ae);
        B(
          (Pe, De, re) => {
            xe = Lt(Ae, "", xe, Pe), I($e, `${De ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
            }),
            () => dt(n(S).here.paths),
            () => In(n(S).here.bytes)
          ]
        ), x(Te, Ae);
      };
      Z(ue, (Te) => {
        n(S).expanded && n(S).failed ? Te(Ee) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Te(ee, 1);
      });
    }
    var he = m(ue, 2);
    {
      var me = (Te) => {
        var Ae = lm();
        let xe;
        B(($e) => xe = Lt(Ae, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Te, Ae);
      };
      Z(he, (Te) => {
        n(S).truncated && Te(me);
      });
    }
    B(
      (Te, Ae, xe) => {
        L = Ue(A, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), q = Lt(z, "", q, Te), I(ye, Ae), I(Se, xe);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, _) * 11}px` }),
        () => dt(n(S).paths),
        () => In(n(S).bytes)
      ]
    ), x(k, R);
  }), x(e, w), Et();
}
Ot(["click"]);
var dm = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), fm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), hm = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), vm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), gm = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), pm = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), mm = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), _m = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function bm(e, t) {
  Mt(t, !0);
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
        ["headerSide", "Sides", 0, (K) => Math.floor(K / 2), 1],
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
  let i = /* @__PURE__ */ te(Pt(rf())), c = /* @__PURE__ */ te(!0), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(Pt(il())), v = /* @__PURE__ */ te(Pt(window.innerWidth));
  const f = (K) => n(d) === "light" ? K.light : K.dark, g = (K) => K in Xr ? Xr : Mr, _ = (K) => `rgba(${K.r}, ${K.g}, ${K.b}, ${K.a})`, w = /* @__PURE__ */ N(() => JSON.stringify(n(i), null, 2));
  mn(() => {
    const K = localStorage.getItem(r);
    if (K)
      try {
        y(i, ao(JSON.parse(K)), !0);
        return;
      } catch {
      }
    sl();
  });
  function p(K) {
    y(i, ao({ ...n(i), ...K }), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function k(K) {
    y(i, ao(K), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function S(K) {
    p({ [K]: g(K)[K] });
  }
  function R() {
    y(d, cl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var L = _m();
  let z;
  var q = h(L), H = m(h(q), 4), D = h(H), P = m(q, 2);
  {
    var W = (K) => {
      var le = mm();
      {
        const Ve = (Ze, je = yt, tt = yt, _e = yt) => {
          var Ie = dm();
          let Be;
          B(() => {
            Be = Ue(Ie, 1, "undo svelte-1hh0fwb", null, Be, { idle: !tt() }), ce(Ie, "aria-label", `Reset ${je() ?? ""}`);
          }), X("click", Ie, function(...at) {
            _e()?.apply(this, at);
          }), x(Ze, Ie);
        };
        var Q = m(h(le), 2);
        ft(Q, 17, () => a, $n, (Ze, je) => {
          var tt = hm(), _e = h(tt), Ie = h(_e), Be = m(_e, 2), at = h(Be), Xe = m(Be, 2);
          ft(Xe, 17, () => n(je).rows, $n, (We, st) => {
            var Tt = /* @__PURE__ */ N(() => $r(n(st), 5));
            let xt = () => n(Tt)[0], kt = () => n(Tt)[1], ot = () => n(Tt)[2], At = () => n(Tt)[3], ut = () => n(Tt)[4];
            const j = /* @__PURE__ */ N(() => n(i)[xt()] !== g(xt())[xt()]), U = /* @__PURE__ */ N(() => typeof At() == "function" ? At()(n(v)) : At());
            var fe = fm();
            let Ce;
            var ne = h(fe), be = h(ne), ze = m(ne, 2), C = m(ze, 2), $ = m(C, 2);
            Ve($, kt, () => n(j), () => () => S(xt())), B(() => {
              Ce = Ue(fe, 1, "row svelte-1hh0fwb", null, Ce, { moved: n(j) }), I(be, kt()), ce(ze, "min", ot()), ce(ze, "max", n(U)), ce(ze, "step", ut()), ce(ze, "aria-label", kt()), Ir(ze, n(i)[xt()]), ce(C, "min", ot()), ce(C, "max", n(U)), ce(C, "step", ut()), ce(C, "aria-label", `${kt() ?? ""} value`), Ir(C, n(i)[xt()]);
            }), X("input", ze, (Y) => p({ [xt()]: Number(Y.currentTarget.value) })), X("input", C, (Y) => p({ [xt()]: Number(Y.currentTarget.value) })), x(We, fe);
          }), B(() => {
            I(Ie, n(je).title), I(at, n(je).note);
          }), x(Ze, tt);
        });
        var ye = m(Q, 2), ae = h(ye), Se = m(ye, 2), G = h(Se), Ye = m(Se, 2);
        ft(Ye, 17, () => nf, $n, (Ze, je) => {
          const tt = /* @__PURE__ */ N(() => f(n(je))), _e = /* @__PURE__ */ N(() => n(i)[n(tt)]), Ie = /* @__PURE__ */ N(() => n(je).base[n(tt)]);
          var Be = gm(), at = h(Be), Xe = h(at), We = m(Xe), st = h(We), Tt = m(at, 2), xt = h(Tt), kt = m(Tt, 2);
          ft(kt, 17, () => o, $n, (j, U) => {
            var fe = /* @__PURE__ */ N(() => $r(n(U), 3));
            let Ce = () => n(fe)[0], ne = () => n(fe)[1], be = () => n(fe)[2];
            const ze = /* @__PURE__ */ N(() => n(_e)[Ce()] !== n(Ie)[Ce()]);
            var C = vm();
            let $;
            var Y = h(C), se = h(Y), Me = m(Y, 2), we = m(Me, 2), ve = m(we, 2);
            Ve(ve, ne, () => n(ze), () => () => p({
              [n(tt)]: { ...n(_e), [Ce()]: n(Ie)[Ce()] }
            })), B(() => {
              $ = Ue(C, 1, "row svelte-1hh0fwb", null, $, { moved: n(ze) }), I(se, ne()), ce(Me, "max", be()), ce(Me, "step", be() === 1 ? 0.01 : 1), ce(Me, "aria-label", `${n(d) ?? ""} ${s[n(je).dark].title ?? ""} ${ne() ?? ""}`), Ir(Me, n(_e)[Ce()]), ce(we, "max", be()), ce(we, "step", be() === 1 ? 0.01 : 1), ce(we, "aria-label", `${n(d) ?? ""} ${s[n(je).dark].title ?? ""} ${ne() ?? ""} value`), Ir(we, n(_e)[Ce()]);
            }), X("input", Me, (ke) => p({
              [n(tt)]: {
                ...n(_e),
                [Ce()]: Number(ke.currentTarget.value)
              }
            })), X("input", we, (ke) => p({
              [n(tt)]: {
                ...n(_e),
                [Ce()]: Number(ke.currentTarget.value)
              }
            })), x(j, C);
          });
          var ot = m(kt, 2);
          let At;
          var ut = h(ot);
          B(
            (j, U) => {
              I(Xe, `${s[n(je).dark].title ?? ""} `), I(st, n(d)), I(xt, s[n(je).dark].note), At = Lt(ot, "", At, j), I(ut, U);
            },
            [
              () => ({ background: _(n(_e)) }),
              () => _(n(_e))
            ]
          ), x(Ze, Be);
        });
        var ge = m(Ye, 2), ue = m(h(ge), 4);
        let et;
        var Ee = h(ue), ee = h(Ee), he = m(Ee, 2);
        Ve(he, () => "Blur at the edge", () => n(i).blurEdge !== Xr.blurEdge, () => () => S("blurEdge"));
        var me = m(ge, 2), Te = m(h(me), 4);
        ft(Te, 21, () => l, $n, (Ze, je) => {
          var tt = /* @__PURE__ */ N(() => $r(n(je), 2));
          let _e = () => n(tt)[0], Ie = () => n(tt)[1];
          var Be = pm(), at = h(Be), Xe = h(at), We = m(at);
          B(() => {
            I(Xe, _e()), I(We, ` — ${Ie() ?? ""}`);
          }), x(Ze, Be);
        });
        var Ae = m(me, 2), xe = m(h(Ae), 4), $e = h(xe), Pe = m($e, 2), De = m(Pe, 2), re = h(De), Re = m(xe, 2);
        B(() => {
          I(ae, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), I(G, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), et = Ue(ue, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(i).blurEdge !== Xr.blurEdge }), Id(ee, n(i).blurEdge), I(re, n(u) ? "Copied" : "Copy"), Ir(Re, n(w));
        }), X("click", Se, R), X("change", ee, (Ze) => p({ blurEdge: Ze.currentTarget.checked })), X("click", $e, () => k(Mr)), X("click", Pe, () => k(Xr)), X("click", De, A);
      }
      x(K, le);
    };
    Z(P, (K) => {
      n(c) && K(W);
    });
  }
  B(() => {
    z = Ue(L, 1, "tuner svelte-1hh0fwb", null, z, { folded: !n(c) }), ce(H, "title", n(c) ? "Fold away" : "Open"), I(D, n(c) ? "–" : "+");
  }), vc("innerWidth", (K) => y(v, K, !0)), X("click", H, () => y(c, !n(c))), x(e, L), Et();
}
Ot(["click", "input", "change"]);
function wo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var wm = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), ym = /* @__PURE__ */ T("<h2> </h2>"), xm = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), km = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Sm = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Mm = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), Em = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Tm = /* @__PURE__ */ T("<!> <!> <!>", 1), Am = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Rm = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), zm = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Pm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Cm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Om = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), Lm = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Nm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Im = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Fm = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), Dm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), jm = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), Bm = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function qm(e, t) {
  Mt(t, !0);
  const r = location.pathname === "/tune", a = new Vh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ N(() => a.current ? Lg : ag);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(Pt([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), v = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ te(null), g = /* @__PURE__ */ te(null), _ = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(null), k = /* @__PURE__ */ te(!1), S = /* @__PURE__ */ te(!1), R = /* @__PURE__ */ te(!1), A = /* @__PURE__ */ te(!1), L = /* @__PURE__ */ te(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), z = /* @__PURE__ */ te(null), q = /* @__PURE__ */ te(null), H = /* @__PURE__ */ te(0), D = /* @__PURE__ */ te(null), P = /* @__PURE__ */ te(Pt({})), W = /* @__PURE__ */ te("newest");
  const K = /* @__PURE__ */ N(() => n(W) === "newest" || n(W) === "oldest");
  let le = /* @__PURE__ */ te(Pt(
    Jd()
    // "above" their days, "beside" them, or "off"
  )), Q = /* @__PURE__ */ te(Pt(F1())), ye = /* @__PURE__ */ te(Pt(
    Cv()
    // how large the photographs are drawn, remembered too
  )), ae = /* @__PURE__ */ te(null), Se = /* @__PURE__ */ te(null), G = /* @__PURE__ */ te(null), Ye = /* @__PURE__ */ te(null), ge = /* @__PURE__ */ te(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ue = /* @__PURE__ */ N(() => n(G) ? n(Ye) : n(Se)), Ee = /* @__PURE__ */ N(() => n(G) ? n(ge) : n(L));
  let ee = /* @__PURE__ */ te(null), he = /* @__PURE__ */ te(!1), me = /* @__PURE__ */ te(Pt([])), Te = /* @__PURE__ */ te(null), Ae = null;
  const xe = /* @__PURE__ */ N(() => ql[n(l)]), $e = /* @__PURE__ */ N(() => n(xe).table !== !1), Pe = /* @__PURE__ */ N(() => n($e) || n(xe).tree === !0), De = /* @__PURE__ */ N(() => n(xe).sheet !== !1 && (n(d) !== null || !n(Pe))), re = /* @__PURE__ */ N(() => ({
    sort: n(W),
    ...Object.fromEntries(Object.entries(n(P)).filter(([, M]) => M.length > 0))
  })), Re = /* @__PURE__ */ N(() => ({ ...n(re), ...yi(n(Q)) })), Ve = /* @__PURE__ */ N(() => n(P).kind?.length ? { kind: n(P).kind } : {}), et = /* @__PURE__ */ N(() => ({ sort: "oldest", day: n(G)?.day, ...n(Ve) })), Ze = /* @__PURE__ */ N(() => ({ ...n(et), ...yi(n(Q)) })), je = /* @__PURE__ */ N(() => n(Q).on ? "deck" : "plain"), tt = /* @__PURE__ */ N(() => n(me).map((M) => M.key)), _e = /* @__PURE__ */ N(() => Dp(n(me))), Ie = /* @__PURE__ */ N(() => jc(n(Q)));
  Ct(() => {
    n(Ie), $t(() => {
      y(me, [], !0), n(
        q
        // it would bring back stacks that are gone
      )?.undo && y(q, null);
    });
  }), Ct(() => {
    n(Re), $t(() => {
      y(Te, null);
    });
  });
  const Be = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, at = /* @__PURE__ */ N(() => Be(n(re))), Xe = /* @__PURE__ */ N(() => Be(n(Re))), We = /* @__PURE__ */ N(() => n(xe).rule === !1 || n(v).size === 0 ? [] : n(c).filter((M) => n(v).has(M.key)).map((M) => n(xe).toRule(M, n(i))).filter((M) => M && Ac(n(g)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ N(() => (n(g)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Tt = Hd();
  function xt(M, oe = null) {
    const { text: Le, again: lt } = Fg(M), _t = new Set(n(z)?.retries);
    oe && lt && _t.add(oe), y(z, { text: Le, retries: _t }, !0);
  }
  function kt() {
    const { retries: M } = n(z);
    y(z, null);
    for (const oe of M) oe();
  }
  async function ot(M, oe = null) {
    try {
      return n(z)?.retries.size || y(z, null), await M();
    } catch (Le) {
      return xt(Le, oe), null;
    }
  }
  function At(M, { undo: oe = null } = {}) {
    y(q, { text: M, undo: oe }, !0);
  }
  const ut = () => n(ue)?.refresh();
  async function j(M) {
    const oe = await M;
    return n(z)?.retries.has(ut) && y(z, null), oe;
  }
  function U({ error: M, ...oe }) {
    return M && xt(M, ut), oe;
  }
  const fe = Yd(
    () => {
      y(S, !0), ot(async () => {
        const M = n(d), oe = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Le, value: lt } = await Tt(() => Bt.counts(M, oe));
        Le || (y(g, lt, !0), y(_, M, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function Ce() {
    y(w, "loading");
    const M = await ot(() => Bt.files());
    y(w, M, !0), y(k, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ne(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      y(c, [], !0);
      return;
    }
    y(A, !0);
    const oe = n(xe).name === "source_folder" && n(i) ? { root: n(i) } : {};
    M && (oe.live = "1");
    const Le = await ot(() => Bt.screen(n(xe).name, oe));
    y(c, Le?.rows ?? [], !0), y(A, !1);
  }
  let be = !1;
  Ct(() => {
    n(l), n(o), $t(() => {
      y(u, null), y(d, null), y(i, null), se(), n(o) === "triage" && (ne(), fe.now(), be || (be = !0, Ce()));
    });
  }), Ct(() => {
    n(i), $t(() => {
      n(o) === "triage" && (se(), ne());
    });
  });
  async function ze() {
    await ot(
      async () => {
        y(D, await Bt.facets(), !0);
      },
      ze
    );
  }
  mn(ze), Ct(() => {
    if (!n(D)) return;
    const M = n(D).stacking?.levels ?? [];
    $t(() => {
      const oe = D1(n(Q), M);
      oe !== n(Q) && y(Q, wi(oe), !0);
    });
  });
  function C(M, oe) {
    y(P, { ...n(P), [M]: oe }, !0);
  }
  function $(M) {
    if (n(xe).sheet !== !1) {
      if (n(xe).drill && !n(i)) {
        y(u, M.key, !0), y(
          d,
          {
            ...n(xe).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, M.key, !0), fe();
        return;
      }
      y(u, M.key, !0), y(
        d,
        {
          ...n(xe).toRule(M, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), fe();
    }
  }
  function Y(M, oe, Le) {
    const lt = new Set(n(v)), _t = !lt.has(M.key), sn = Le && n(f) !== null ? n(c).findIndex((pt) => pt.key === n(f)) : -1, [vn, Dt] = sn < 0 ? [oe, oe] : sn < oe ? [sn, oe] : [oe, sn];
    for (let pt = vn; pt <= Dt; pt++)
      _t ? lt.add(n(c)[pt].key) : lt.delete(n(c)[pt].key);
    y(v, lt, !0), y(f, M.key, !0);
  }
  function se() {
    y(v, /* @__PURE__ */ new Set(), !0), y(f, null);
  }
  function Me(M) {
    y(d, M, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), fe();
  }
  function we(M = !1) {
    y(d, null), y(u, null), M && y(i, null), fe.now();
  }
  async function ve() {
    y(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Qu(H), await ne(), fe.now();
  }
  async function ke() {
    if (!n(d)) return;
    y(R, !0);
    const M = n(d).at === "end" ? void 0 : 0, oe = await ot(() => Bt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(xe).id} ${n(xe).title}`
      },
      M
    ));
    y(R, !1), oe && (y(d, null), y(u, null), await ve());
  }
  async function Ne() {
    const M = n(We);
    if (!M.length) {
      se();
      return;
    }
    y(R, !0);
    for (const oe of M)
      if (!await ot(() => Bt.addRule({
        column: oe.column,
        op: oe.op,
        value: oe.value,
        decision: "exclude",
        note: `screen ${n(xe).id} ${n(xe).title}`
      }))) break;
    y(R, !1), se(), y(d, null), y(u, null), await ve();
  }
  async function qe(M) {
    if (!M || ul(n(st), M)) return;
    y(R, !0);
    const oe = await ot(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(xe).id} ${n(xe).title}`
    }));
    y(R, !1), oe && await ve();
  }
  const Ge = (M) => qe(Tc(M.p ?? "")), Qe = (M) => qe(M.key);
  async function He(M) {
    y(R, !0), await ot(() => Bt.deleteRule(M.id)), y(R, !1), await ve();
  }
  async function it(M, oe) {
    y(R, !0), await ot(() => Bt.moveRule(M.id, oe)), y(R, !1), await ve();
  }
  async function mt() {
    await ot(async () => {
      y(D, await Bt.facets(), !0);
    });
  }
  async function St(M, oe) {
    const Le = await ot(() => Bt.override(M.s, oe));
    return Le ? (y(k, !0), fe(), Le.decision) : M.o ?? null;
  }
  async function Rt(M) {
    if (n(o) !== "grid") return Bt.page(n(d), M);
    const oe = n(Xe), Le = M ? 1e3 : 200, lt = await j(Bt.photos({ limit: Le, ...n(Re), ...M || {} }));
    return n(me).length && oe === n(Xe) && y(me, Ip(n(me), lt.photos.map(pa)), !0), lt;
  }
  const qt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Jt(M, oe, Le, lt = !1) {
    if (n(o) === "grid") {
      if (n(he) && !n(G)) {
        if (lt && n(Te) !== null) {
          const _t = n(Se)?.itemsBetween(n(Te), Le) ?? [];
          y(me, vo(n(me), _t.map(pa), !pe(M)), !0);
        } else
          y(me, ni(n(me), pa(M)), !0);
        y(Te, Le, !0);
        return;
      }
      Ht(M, oe, Le);
      return;
    }
    ot(() => Bt.revealOrigin(M.id));
  }
  function Ht(M, oe, Le) {
    y(
      ae,
      {
        name: M.k ?? null,
        frames: qt(M),
        cover: M.id,
        origin: oe && C1(oe),
        prints: oe ? O1(oe) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const pe = (M) => n(me).some((oe) => oe.key === qs(M));
  function It(M, oe) {
    Ae = {
      from: n(me),
      adding: M === null || !pe(M)
    }, oe !== null && y(Te, oe, !0);
  }
  function rn(M) {
    y(me, vo(Ae.from, M.map(pa), Ae.adding), !0);
  }
  function de() {
    Ae = null;
  }
  function Fe() {
    y(me, [], !0), y(Te, null);
  }
  function Ke() {
    const M = n(me);
    Fe(), !(M.length < 2) && At("Selection cleared", {
      undo: () => {
        y(he, !0), y(me, M, !0);
      }
    });
  }
  function gt(M, oe) {
    y(he, !0), y(me, ni(n(me), pa(M)), !0), y(Te, oe, !0);
  }
  async function Wt(M, oe = !1) {
    const Le = n(Xe), { from: lt, items: _t } = await n(Se)?.dayAround(M) ?? { from: M, items: [] };
    !_t.length || Le !== n(Xe) || (y(he, !0), y(me, vo(n(me), _t.map(pa), oe || !_t.every(pe)), !0), y(Te, lt, !0));
  }
  function Gt(M, oe) {
    n(he) ? Wt(oe) : M && Ur({ day: M }, oe);
  }
  const Fn = /* @__PURE__ */ N(() => n(ae) !== null && wo(n(ae).at, -1, n(Ee).count, n(Ee).exhausted) !== null), sr = /* @__PURE__ */ N(() => n(ae) !== null && wo(n(ae).at, 1, n(Ee).count, n(Ee).exhausted) !== null), Or = 120;
  let br = !1, ia = 0;
  async function fn(M, oe = !1) {
    const Le = performance.now();
    if (!n(ae) || br || oe && Le - ia < Or) return;
    const lt = wo(n(ae).at, M, n(Ee).count, n(Ee).exhausted);
    if (lt !== null) {
      ia = Le, br = !0;
      try {
        const _t = await n(ue)?.walkTo(lt);
        if (!_t || !n(ae)) return;
        Ht(_t.item, _t.tile, lt), n(ae).still = !0;
      } finally {
        br = !1;
      }
    }
  }
  Ct(() => {
    const M = n(ae)?.at;
    if (M === void 0 || Ln && !n(ae).still) return;
    const oe = setTimeout(
      () => {
        for (const Le of [M + 1, M - 1]) {
          const lt = Le >= 0 && Le < n(Ee).count ? n(ue)?.tileAt(Le)?.item : null;
          lt && !(Ln && lt.m) && (new Image().src = gl(lt.s));
        }
      },
      200
    );
    return () => clearTimeout(oe);
  });
  async function hn() {
    const M = n(ae)?.at ?? null;
    y(ae, null), await Br(), M !== null && n(ue)?.focusTile(M);
  }
  function _n(M) {
    ot(() => Bt.revealPhoto(M.id));
  }
  let Pn = /* @__PURE__ */ te(!1);
  async function or(M) {
    if (n(Pn)) return !1;
    y(Pn, !0);
    try {
      return await ot(async () => (await Bt.fixStack(M), !0)) ? (n(
        G
        // hidden, so it waits until it is shown
      ) && n(Se)?.refresh(), await n(ue)?.refresh(), !0) : !1;
    } finally {
      y(Pn, !1);
    }
  }
  async function La(M, oe) {
    const { frames: Le, cover: lt, taken: _t } = n(ae), sn = M === "cover" ? Hg(Le, oe) : M === "remove" ? Yg(oe) : Ug(Le, _t);
    if (!await or(sn) || (At(M === "reset" && Le.length === 1 ? "Put back in its stack" : ca[M]), !n(ae))) return;
    const vn = M === "remove" ? Le.filter((Mn) => Mn.id !== oe.id) : Le, Dt = M === "cover" ? oe : vn.find((Mn) => Mn.id === lt) ?? vn[0], pt = await n(ue)?.indexOf(Dt.id) ?? -1;
    if (!n(ae)) return;
    if (pt < 0) {
      y(ae, null);
      return;
    }
    const { item: Sn, tile: ir } = n(ue).tileAt(pt);
    Ht(Sn, ir, pt), n(ae).still = !0, n(ae).taken = M === "remove" ? [..._t, oe.s] : M === "reset" ? [] : _t;
  }
  const ca = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Zn() {
    const [M] = n(me)[0].ids, { photos: oe } = n(_e);
    if (!await or(qg(n(me)))) return;
    Fe(), At(`Stacked ${dt(oe)} photos`);
    const Le = await n(Se)?.indexOf(M) ?? -1;
    Le >= 0 && n(Se).flash(Le);
  }
  function wt(M, oe, Le, lt, _t) {
    y(ee, { item: M, tile: oe, at: Le, x: lt, y: _t }, !0);
  }
  function Dn() {
    const M = n(ee)?.at ?? null;
    y(ee, null), M !== null && n(ue)?.focusTile(M);
  }
  function Cn({ item: M, tile: oe, at: Le }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ht(M, oe, Le)
      },
      ...n(G) ? [] : [
        {
          label: "Same day",
          run: () => Ur({ photo: M.id }, Le)
        }
      ],
      ...Ln ? [] : [{ label: "Show in folder", run: () => _n(M) }],
      ...n(G) ? [] : [
        {
          label: pe(M) ? "Deselect" : "Select",
          run: () => gt(M, Le)
        }
      ],
      ...n(he) && !n(G) && n(K) && n(le) !== "off" ? [{ label: "Select whole day", run: () => Wt(Le, !0) }] : []
    ];
  }
  const ua = (M) => Bt.day({ photo: M, ...n(Ve) }).catch(() => null), Yr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Na(M, oe) {
    const Le = await ot(() => Bt.day({ ...M, ...n(Ve) }), oe);
    return Le && !Le.day && At("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let Lr = null;
  async function Ur(M, oe) {
    const Le = await Na(M, () => Ur(M, oe));
    if (!Le || n(G)) return;
    const lt = M.photo ?? null;
    y(ae, null), Lr = oe, n(
      Se
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Yr(Le.day)), y(G, { ...Le, photo: lt }, !0);
  }
  async function da(M) {
    const oe = await Na({ day: M }, () => da(M));
    !oe || !n(G) || (history.replaceState({ ...history.state, photo: null }, "", Yr(oe.day)), y(G, { ...oe, photo: null }, !0));
  }
  function lr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), Ia();
  }
  async function Ia() {
    y(ae, null), y(ee, null), n(G) && (y(G, null), await Br(), Lr !== null && n(Se)?.flash(Lr), Lr = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), oe = M ? await Na({ day: M }, fa) : null;
    if (!oe) {
      Ia();
      return;
    }
    y(ae, null), y(ee, null), y(G, { ...oe, photo: history.state?.photo ?? null }, !0);
  }
  mn(fa), Ct(() => {
    const M = n(G)?.photo, oe = n(Ye);
    !M || !oe || $t(async () => {
      const Le = await oe.indexOf(M);
      Le < 0 || n(G)?.photo !== M || (await oe.walkTo(Le), oe.flash(Le));
    });
  });
  const ds = (M) => j(Bt.photos({ limit: 500, ...n(Ze), ...M || {} }));
  async function fs() {
    const { photos: M } = n(_e);
    try {
      await navigator.clipboard.writeText(Bp(
        {
          stacking: n(Q),
          sort: n(W),
          filters: n(P)
        },
        n(me)
      )), At(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        z,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Fa(M) {
    M.key !== "Escape" || n(o) !== "grid" || n(ae) || n(ee) || document.querySelector(".popover") || (n(G) ? lr() : n(me).length ? Ke() : y(he, !1));
  }
  Ct(() => {
    document.title = n(G) ? `${Ar(n(G).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Da = Bm();
  Nt("popstate", nn, fa), Nt("keydown", nn, Fa, !0);
  var ja = Je(Da);
  {
    var Js = (M) => {
      var oe = Wn(), Le = Je(oe);
      {
        let lt = /* @__PURE__ */ N(() => n(K) ? n(le) : null), _t = /* @__PURE__ */ N(() => !Ln && n(Q).on && n(me).length > 1 ? Zn : null), sn = /* @__PURE__ */ N(() => Ln ? () => ot(Bt.signOut) : null);
        Sd(Le, () => n(s), (vn, Dt) => {
          Dt(vn, {
            get facets() {
              return n(D);
            },
            get filters() {
              return n(P);
            },
            get sort() {
              return n(W);
            },
            get dates() {
              return n(lt);
            },
            get stacking() {
              return n(Q);
            },
            get total() {
              return n(Ee).total;
            },
            get tiles() {
              return n(Ee).tiles;
            },
            get stacked() {
              return n(Ee).stacked;
            },
            get loading() {
              return n(Ee).loading;
            },
            get day() {
              return n(G);
            },
            onday: da,
            onleaveday: lr,
            get selecting() {
              return n(he);
            },
            get selectedTally() {
              return n(_e);
            },
            onfilter: C,
            onsort: (pt) => y(W, pt, !0),
            ondates: (pt) => y(le, Qd(pt), !0),
            onstack: (pt) => y(Q, wi(pt), !0),
            get size() {
              return n(ye);
            },
            onzoom: (pt) => y(ye, Ov(pt), !0),
            onclear: () => y(P, {}, !0),
            onselecting: (pt) => {
              y(he, pt, !0), pt || Ke();
            },
            oncopy: fs,
            get onstackthese() {
              return n(_t);
            },
            get fixing() {
              return n(Pn);
            },
            ondeselect: Ke,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(sn);
            }
          });
        });
      }
      x(M, oe);
    };
    Z(ja, (M) => {
      n(o) === "grid" && M(Js);
    });
  }
  var Ba = m(ja, 2);
  {
    var hs = (M) => {
      bm(M, {});
    };
    Z(Ba, (M) => {
      r && M(hs);
    });
  }
  var b = m(Ba, 2);
  let E;
  var O = h(b);
  {
    var F = (M) => {
      var oe = Am(), Le = h(oe), lt = m(Le, 4);
      ft(lt, 21, () => ql, $n, (Yt, on, cr) => {
        var jt = wm();
        let En;
        var Jn = h(jt), wr = h(Jn), ln = m(Jn, 1, !0);
        B(() => {
          En = Ue(jt, 1, "nav svelte-1n46o8q", null, En, { on: cr === n(l) }), ce(jt, "aria-current", cr === n(l) ? "page" : void 0), I(wr, n(on).id), I(ln, n(on).title);
        }), X("click", jt, () => y(l, cr, !0)), x(Yt, jt);
      });
      var _t = m(lt, 2);
      {
        var sn = (Yt) => {
          var on = ym(), cr = h(on);
          B(() => I(cr, n(xe).picker)), x(Yt, on);
        };
        Z(_t, (Yt) => {
          n(xe).picker && Yt(sn);
        });
      }
      var vn = m(_t, 2);
      {
        var Dt = (Yt) => {
          var on = Tm(), cr = Je(on);
          {
            var jt = (ln) => {
              var bn = Mm(), wn = h(bn);
              {
                var Qn = (dr) => {
                  var fr = xm(), yn = Je(fr), hr = /* @__PURE__ */ N(() => we.bind(null, !0)), Ya = m(yn, 2), Ua = h(Ya);
                  B(() => I(Ua, `in ${n(i) ?? ""}`)), X("click", yn, function(...Ka) {
                    n(hr)?.apply(this, Ka);
                  }), x(dr, fr);
                }, ur = (dr) => {
                  var fr = Sm(), yn = Je(fr), hr = h(yn), Ya = m(yn, 2);
                  {
                    var Ua = (Ka) => {
                      var Kc = km();
                      x(Ka, Kc);
                    };
                    Z(Ya, (Ka) => {
                      n(c)[0]?.scope === "whole inventory" && Ka(Ua);
                    });
                  }
                  B(() => I(hr, n(xe).relive)), X("click", yn, () => ne(!0)), x(dr, fr);
                };
                Z(wn, (dr) => {
                  n(xe).drill && n(i) ? dr(Qn) : dr(ur, -1);
                });
              }
              x(ln, bn);
            };
            Z(cr, (ln) => {
              (n(xe).drill && n(i) || n(xe).relive) && ln(jt);
            });
          }
          var En = m(cr, 2);
          {
            var Jn = (ln) => {
              var bn = Em();
              x(ln, bn);
            };
            Z(En, (ln) => {
              n(A) && ln(Jn);
            });
          }
          var wr = m(En, 2);
          {
            let ln = /* @__PURE__ */ N(() => n(g)?.rules ?? []);
            V1(wr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(xe);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(v);
              },
              get rules() {
                return n(ln);
              },
              get picked() {
                return n(u);
              },
              onpick: $,
              oncheck: Y
            });
          }
          x(Yt, on);
        };
        Z(vn, (Yt) => {
          n($e) && Yt(Dt);
        });
      }
      var pt = m(vn, 2);
      {
        var Sn = (Yt) => {
          um(Yt, {
            get root() {
              return Ra;
            },
            get version() {
              return n(H);
            },
            get excludedDirs() {
              return n(st);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(R);
            },
            onload: (on) => ot(() => Bt.tree(on)),
            onpick: $,
            onexclude: Qe
          });
        };
        Z(pt, (Yt) => {
          n(xe).tree && Yt(Sn);
        });
      }
      var ir = m(pt, 2);
      {
        let Yt = /* @__PURE__ */ N(() => n(g)?.rules ?? []), on = /* @__PURE__ */ N(() => n(g)?.unmatched ?? null);
        Np(ir, {
          get rules() {
            return n(Yt);
          },
          get unmatched() {
            return n(on);
          },
          get busy() {
            return n(R);
          },
          ondelete: He,
          onmove: it
        });
      }
      var Mn = m(ir, 2);
      Ep(Mn, { oncomplete: mt }), X("click", Le, () => y(o, "grid")), x(M, oe);
    };
    Z(O, (M) => {
      n(o) === "triage" && M(F);
    });
  }
  var V = m(O, 2), ie = h(V);
  {
    var Oe = (M) => {
      var oe = Lm(), Le = Je(oe), lt = h(Le), _t = m(Le, 2), sn = h(_t), vn = m(_t, 2);
      $h(vn, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(w);
        },
        get filesAt() {
          return n(p);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: Ce
      });
      var Dt = m(vn, 2);
      {
        var pt = (jt) => {
          gp(jt, {});
        };
        Z(Dt, (jt) => {
          n(xe).name === "dimensions" && jt(pt);
        });
      }
      var Sn = m(Dt, 2);
      {
        var ir = (jt) => {
          var En = Rm(), Jn = h(En), wr = h(Jn), ln = m(Jn, 2), bn = h(ln);
          {
            var wn = (yn) => {
              var hr = cn("Already excluded.");
              x(yn, hr);
            }, Qn = (yn) => {
              var hr = cn();
              B(
                (Ya, Ua) => I(hr, `Saves ${Ya ?? ""} exclude ${n(We).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ua ?? ""}`),
                [
                  () => dt(n(We).length),
                  () => n(We).length < n(v).size ? ` ${dt(n(v).size - n(We).length)} already excluded.` : ""
                ]
              ), x(yn, hr);
            };
            Z(bn, (yn) => {
              n(We).length ? yn(Qn, -1) : yn(wn);
            });
          }
          var ur = m(ln, 2), dr = h(ur), fr = m(ur, 2);
          B(
            (yn, hr) => {
              I(wr, `${yn ?? ""} ticked`), ur.disabled = n(R) || !n(We).length, I(dr, hr), fr.disabled = n(R);
            },
            [
              () => dt(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${dt(n(We).length)}`
            ]
          ), X("click", ur, Ne), X("click", fr, se), x(jt, En);
        };
        Z(Sn, (jt) => {
          n(v).size && jt(ir);
        });
      }
      var Mn = m(Sn, 2);
      {
        let jt = /* @__PURE__ */ N(() => n(_) === n(d) ? n(g) : null);
        zp(Mn, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(xe);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(jt);
          },
          get busy() {
            return n(S);
          },
          onedit: Me,
          onconfirm: ke,
          onclear: we
        });
      }
      var Yt = m(Mn, 2);
      {
        var on = (jt) => {
          var En = zm(), Jn = h(En), wr = h(Jn);
          {
            var ln = (wn) => {
              var Qn = cn("No kept files match.");
              x(wn, Qn);
            }, bn = (wn) => {
              var Qn = cn();
              B((ur) => I(Qn, `${ur ?? ""} files${n(L).loading ? " · loading…" : ""}`), [() => dt(n(L).total ?? n(L).count)]), x(wn, Qn);
            };
            Z(wr, (wn) => {
              n(L).exhausted && !n(L).count ? wn(ln) : wn(bn, -1);
            });
          }
          x(jt, En);
        }, cr = (jt) => {
          var En = Om(), Jn = h(En);
          {
            var wr = (bn) => {
              var wn = Pm();
              x(bn, wn);
            }, ln = (bn) => {
              var wn = Cm(), Qn = Je(wn), ur = h(Qn), dr = m(Qn, 2), fr = h(dr);
              B(() => {
                I(ur, `${n(xe).prompt ?? ""} on the left`), I(fr, `Its files appear here${n(xe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(bn, wn);
            };
            Z(Jn, (bn) => {
              n(xe).sheet === !1 ? bn(wr) : bn(ln, -1);
            });
          }
          x(jt, En);
        };
        Z(Yt, (jt) => {
          n(De) ? jt(on) : jt(cr, -1);
        });
      }
      B(() => {
        I(lt, n(xe).title), I(sn, n(xe).blurb);
      }), x(M, oe);
    };
    Z(ie, (M) => {
      n(o) === "triage" && M(Oe);
    });
  }
  var rt = m(ie, 2);
  {
    var nt = (M) => {
      var oe = Wn(), Le = Je(oe);
      Po(Le, () => n(o), (lt) => {
        {
          let _t = /* @__PURE__ */ N(() => n(o) === "grid" ? n(Ie) : ""), sn = /* @__PURE__ */ N(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), vn = /* @__PURE__ */ N(() => n(o) === "triage"), Dt = /* @__PURE__ */ N(() => n(o) === "grid" && n(he)), pt = /* @__PURE__ */ N(() => n(o) === "grid" ? n(je) : "plain"), Sn = /* @__PURE__ */ N(() => n(o) === "grid" ? n(ye) : void 0), ir = /* @__PURE__ */ N(() => !n(G)), Mn = /* @__PURE__ */ N(() => n(o) === "grid" && n(K) ? n(W) : null), Yt = /* @__PURE__ */ N(() => n(o) === "grid" ? wt : null);
          pn(
            _i(lt, {
              get key() {
                return n(at);
              },
              get grouped() {
                return n(_t);
              },
              fetchPage: Rt,
              get total() {
                return n(sn);
              },
              get triage() {
                return n(vn);
              },
              get excludedDirs() {
                return n(st);
              },
              get selecting() {
                return n(Dt);
              },
              get selectedKeys() {
                return n(tt);
              },
              get look() {
                return n(pt);
              },
              get tall() {
                return n(Sn);
              },
              get active() {
                return n(ir);
              },
              get dated() {
                return n(Mn);
              },
              get dates() {
                return n(le);
              },
              onDay: Gt,
              get onMenu() {
                return n(Yt);
              },
              onActivate: Jt,
              onOverride: St,
              onExcludeFolder: Ge,
              onSweepStart: It,
              onSweepMove: rn,
              onSweepEnd: de,
              onState: (on) => y(L, { ...n(L), ...U(on) }, !0)
            }),
            (on) => y(Se, on, !0),
            () => n(Se)
          );
        }
      }), x(M, oe);
    };
    Z(rt, (M) => {
      (n(De) || n(o) === "grid") && M(nt);
    });
  }
  var ct = m(rt, 2);
  {
    var Ft = (M) => {
      var oe = jm(), Le = h(oe);
      {
        var lt = (Dt) => {
          var pt = Nm(), Sn = m(Je(pt), 2);
          X("click", Sn, lr), x(Dt, pt);
        }, _t = (Dt) => {
          var pt = Im(), Sn = m(Je(pt), 2);
          X("click", Sn, () => y(P, {}, !0)), x(Dt, pt);
        }, sn = /* @__PURE__ */ N(() => Object.values(n(P)).some((Dt) => Dt.length)), vn = (Dt) => {
          var pt = Dm(), Sn = m(Je(pt), 2);
          {
            var ir = (Mn) => {
              var Yt = Fm();
              X("click", Yt, () => location.assign("/add")), x(Mn, Yt);
            };
            Z(Sn, (Mn) => {
              Ln || Mn(ir);
            });
          }
          x(Dt, pt);
        };
        Z(Le, (Dt) => {
          n(G) ? Dt(lt) : n(sn) ? Dt(_t, 1) : Dt(vn, -1);
        });
      }
      x(M, oe);
    };
    Z(ct, (M) => {
      n(o) === "grid" && n(Ee).total === 0 && !n(Ee).loading && M(Ft);
    });
  }
  var jn = m(ct, 2);
  {
    var qa = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => JSON.stringify(n(et)));
        pn(
          _i(M, {
            get key() {
              return n(oe);
            },
            get grouped() {
              return n(Ie);
            },
            fetchPage: ds,
            get look() {
              return n(je);
            },
            get tall() {
              return n(ye);
            },
            onMenu: wt,
            onActivate: Jt,
            onState: (Le) => y(ge, { ...n(ge), ...U(Le) }, !0)
          }),
          (Le) => y(Ye, Le, !0),
          () => n(Ye)
        );
      }
    };
    Z(jn, (M) => {
      n(G) && M(qa);
    });
  }
  var Kr = m(b, 2);
  {
    var zt = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => Ln ? null : n(ae).name), Le = /* @__PURE__ */ N(() => n(G) ? null : (_t) => Ur({ photo: _t }, n(ae).at)), lt = /* @__PURE__ */ N(() => Ln ? null : _n);
        up(M, {
          get frames() {
            return n(ae).frames;
          },
          get cover() {
            return n(ae).cover;
          },
          get origin() {
            return n(ae).origin;
          },
          get prints() {
            return n(ae).prints;
          },
          get name() {
            return n(oe);
          },
          get still() {
            return n(ae).still;
          },
          get fixing() {
            return n(Pn);
          },
          onfix: La,
          caption: ua,
          get onsameday() {
            return n(Le);
          },
          get back() {
            return n(Fn);
          },
          get forward() {
            return n(sr);
          },
          onstep: fn,
          get onreveal() {
            return n(lt);
          },
          onclose: hn
        });
      }
    };
    Z(Kr, (M) => {
      n(ae) && M(zt);
    });
  }
  var an = m(Kr, 2);
  {
    var vs = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => Cn(n(ee)));
        _c(M, {
          get x() {
            return n(ee).x;
          },
          get y() {
            return n(ee).y;
          },
          get items() {
            return n(oe);
          },
          onclose: Dn
        });
      }
    };
    Z(an, (M) => {
      n(ee) && M(vs);
    });
  }
  var Ha = m(an, 2);
  let pl;
  var ml = h(Ha);
  {
    var Hc = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => n(z)?.text), Le = /* @__PURE__ */ N(() => n(z)?.retries.size ? { label: "Try again", run: kt } : null);
        xi(M, {
          error: !0,
          get text() {
            return n(oe);
          },
          get action() {
            return n(Le);
          },
          onclose: () => y(z, null)
        });
      }
    };
    Z(ml, (M) => {
      n(z) && M(Hc);
    });
  }
  var Yc = m(ml, 2);
  {
    var Uc = (M) => {
      var oe = Wn(), Le = Je(oe);
      Po(Le, () => n(q), (lt) => {
        {
          let _t = /* @__PURE__ */ N(() => n(q)?.text), sn = /* @__PURE__ */ N(() => n(q)?.undo ? { label: "Undo", run: n(q).undo } : null);
          xi(lt, {
            get text() {
              return n(_t);
            },
            get action() {
              return n(sn);
            },
            onclose: () => y(q, null)
          });
        }
      }), x(M, oe);
    };
    Z(Yc, (M) => {
      n(q) && M(Uc);
    });
  }
  B(() => {
    E = Ue(b, 1, "shell", null, E, { bare: n(o) === "grid" }), pl = Ue(Ha, 1, "status", null, pl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ae) || n(he) && !n(G))
    });
  }), x(e, Da), Et();
}
Ot(["click"]);
Wf();
sl();
md(location.pathname === "/add" ? Uh : qm, { target: document.getElementById("app") });
