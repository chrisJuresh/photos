var Ko = Array.isArray, Wc = Array.prototype.indexOf, Ts = Array.prototype.includes, Ys = Array.from, Gc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Vc = Object.getOwnPropertyDescriptors, Xc = Object.prototype, Zc = Array.prototype, ki = Object.getPrototypeOf, _l = Object.isExtensible;
function Jc(t) {
  return typeof t == "function";
}
const yt = () => {
};
function Qc(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function Si() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function Wo(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function $r(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const dn = 2, Sa = 4, Us = 8, Mi = 1 << 24, Kn = 16, Vn = 32, Rr = 64, wo = 128, Gn = 512, en = 1024, tn = 2048, rr = 4096, kn = 8192, Nn = 16384, oa = 32768, yo = 1 << 25, zr = 65536, As = 1 << 17, $c = 1 << 18, Pa = 1 << 19, eu = 1 << 20, gr = 1 << 25, aa = 65536, Rs = 1 << 21, ya = 1 << 22, Dr = 1 << 23, ea = Symbol("$state"), tu = Symbol("legacy props"), nu = Symbol(""), Ei = Symbol("attributes"), xo = Symbol("class"), ko = Symbol("style"), So = Symbol("text"), xs = Symbol("form reset"), ss = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ru = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function au(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function su() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ou(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function lu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function iu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function cu(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function uu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function du(t) {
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
function Ri(t) {
  return t === this.v;
}
function Cu(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function zi(t) {
  return !Cu(t, this.v);
}
let gn = null;
function Ma(t) {
  gn = t;
}
function Mt(t, e = !1, r) {
  gn = {
    p: gn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      vt
    ),
    l: null
  };
}
function Et(t) {
  var e = (
    /** @type {ComponentContext} */
    gn
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      Zi(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, gn = e.p, t ?? /** @type {T} */
  {};
}
function Pi() {
  return !0;
}
let Zr = [];
function Ci() {
  var t = Zr;
  Zr = [], Qc(t);
}
function er(t) {
  if (Zr.length === 0 && !$a) {
    var e = Zr;
    queueMicrotask(() => {
      e === Zr && Ci();
    });
  }
  Zr.push(t);
}
function Lu() {
  for (; Zr.length > 0; )
    Ci();
}
function Li(t) {
  var e = vt;
  if (e === null)
    return bt.f |= Dr, t;
  if ((e.f & oa) === 0 && (e.f & Sa) === 0)
    throw t;
  Fr(t, e);
}
function Fr(t, e) {
  if (!(e !== null && (e.f & Nn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & wo) !== 0) {
        if ((e.f & oa) === 0)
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
const Ou = -7169;
function Kt(t, e) {
  t.f = t.f & Ou | e;
}
function Go(t) {
  (t.f & Gn) !== 0 || t.deps === null ? Kt(t, en) : Kt(t, rr);
}
function Oi(t) {
  if (t !== null)
    for (const e of t)
      (e.f & dn) === 0 || (e.f & aa) === 0 || (e.f ^= aa, Oi(
        /** @type {Derived} */
        e.deps
      ));
}
function Ni(t, e, r) {
  (t.f & tn) !== 0 ? e.add(t) : (t.f & rr) !== 0 && r.add(t), Oi(t.deps), Kt(t, en);
}
let gs = !1;
function Nu(t) {
  var e = gs;
  try {
    return gs = !1, [t(), gs];
  } finally {
    gs = e;
  }
}
function Ii(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, er(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let bl = !1;
function Iu() {
  bl || (bl = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[xs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Fu(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  is(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function _r(t) {
  var e = bt, r = vt;
  Xn(null), mr(null);
  try {
    return t();
  } finally {
    Xn(e), mr(r);
  }
}
function Du(t, e, r, a = r) {
  t.addEventListener(e, () => _r(r));
  const s = (
    /** @type {any} */
    t[xs]
  );
  s ? t[xs] = () => {
    s(), a(!0);
  } : t[xs] = () => a(!0), Iu();
}
function Fi(t) {
  let e = 0, r = sa(0), a;
  return () => {
    Jo() && (n(r), Ks(() => (e === 0 && (a = $t(() => t(() => es(r)))), e += 1, () => {
      er(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, es(r));
      });
    })));
  };
}
var ju = zr | Pa;
function Bu(t, e, r, a) {
  new qu(t, e, r, a);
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
  constructor(e, r, a, s) {
    this.#e = e, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        vt
      );
      l.b = this, l.f |= wo, a(o);
    }, this.parent = /** @type {Effect} */
    vt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = La(() => {
      this.#h();
    }, ju);
  }
  #m() {
    try {
      this.#o = Yn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(e);
    er(s), r && (this.#i = Yn(() => {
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
  #b(e) {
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
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        Fr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#r = Yn(() => e(this.#e)), er(() => {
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
        var e = this.#s = document.createDocumentFragment();
        $o(this.#o, e);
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
  #w(e) {
    this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(e) {
    Ni(e, this.#f, this.#p);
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
  #v(e) {
    var r = vt, a = bt, s = gn;
    mr(this.#a), Xn(this.#a), Ma(this.#a.ctx);
    try {
      return jr.ensure(), e();
    } catch (o) {
      return Li(o), null;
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
  #k(e, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(e, r);
      return;
    }
    this.#c += e, this.#c === 0 && (this.#w(r), this.#r && na(this.#r, () => {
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
  update_pending_count(e, r) {
    this.#k(e, r), this.#g += e, !(!this.#d || this.#u) && (this.#u = !0, er(() => {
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
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    ht?.is_fork ? (this.#o && ht.skip_effect(this.#o), this.#r && ht.skip_effect(this.#r), this.#i && ht.skip_effect(this.#i), ht.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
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
            i.b = this, i.f |= wo, r(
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
        s = this.transform_error(e);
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
function Hu(t, e, r, a) {
  const s = ns;
  var o = t.filter((g) => !g.settled), l = e.map(s);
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
      } catch (y) {
        Fr(y, i);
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
  var t = (
    /** @type {Effect} */
    vt
  ), e = bt, r = gn, a = (
    /** @type {Batch} */
    ht
  );
  return function(o = !0) {
    mr(t), Xn(e), Ma(r), o && (t.f & Nn) === 0 && (a?.activate(), a?.apply());
  };
}
function zs(t = !0) {
  mr(null), Xn(null), Ma(null), t && ht?.deactivate();
}
function Di() {
  var t = (
    /** @type {Effect} */
    vt
  ), e = t.b, r = (
    /** @type {Batch} */
    ht
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function ns(t) {
  var e = dn | tn;
  return vt !== null && (vt.f |= Pa), {
    ctx: gn,
    deps: null,
    effects: null,
    equals: Ri,
    f: e,
    fn: t,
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
function Uu(t, e, r) {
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
      Promise.resolve(t()).then(u.resolve, (g) => {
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
    const f = (g, y = void 0) => {
      v?.(), i.delete(u), y !== Va && (d.activate(), y ? (o.f |= Dr, Ea(o, y)) : ((o.f & Dr) !== 0 && (o.f ^= Dr), Ea(o, g)), d.deactivate());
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
function N(t) {
  const e = /* @__PURE__ */ ns(t);
  return tc(e), e;
}
// @__NO_SIDE_EFFECTS__
function os(t) {
  const e = /* @__PURE__ */ ns(t);
  return e.equals = zi, e;
}
function Ku(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      Rn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function Vo(t) {
  var e, r = vt, a = t.parent;
  if (!Pr && a !== null && t.v !== Qt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Nn | kn)) !== 0)
    return Ru(), t.v;
  mr(a);
  try {
    t.f &= ~aa, Ku(t), e = sc(t);
  } finally {
    mr(r);
  }
  return e;
}
function ji(t) {
  var e = Vo(t);
  if (!t.equals(e) && (t.wv = rc(), (!ht?.is_fork || t.deps === null) && (ht !== null ? (ht.capture(t, e, !0), Mo?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Kt(t, en);
    return;
  }
  Pr || (tr !== null ? (Jo() || ht?.is_fork) && tr.set(t, e) : Go(t));
}
function Wu(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && _r(() => {
        e.ac.abort(ss), e.ac = null;
      }), e.fn !== null && (e.teardown = yt), rs(e, 0), Qo(e));
}
function Bi(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Ta(e);
}
let Js = null, ha = null, ht = null, Mo = null, tr = null, Eo = null, $a = !1, Qs = !1, _a = null, ks = null;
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
    ha === null ? Js = ha = this : (ha.#t = this, this.#n = ha), ha = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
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
    this.#f.has(e) || this.#f.set(e, { d: [], m: [] }), this.#p.delete(e);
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
        Kt(s, tn), r(s);
      for (s of a.m)
        Kt(s, rr), r(s);
    }
    this.#p.add(e);
  }
  #m() {
    this.#e = !0, wl++ > 1e3 && (this.#v(), Xu());
    for (const c of this.#c)
      this.#u.delete(c), Kt(c, tn), this.schedule(c);
    for (const c of this.#u)
      Kt(c, rr), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = _a = [], a = [], s = ks = [];
    for (const c of e)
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
    this.#l.clear(), Mo = this, yl(a), yl(r), Mo = null, this.#i?.resolve();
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
  #y(e, r, a) {
    e.f ^= en;
    for (var s = e.first; s !== null; ) {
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
    for (var e = this.#n; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
            return e;
      }
      e = e.#n;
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
    this.oncommit(() => e.discard()), e.#v(), ht = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(e) {
    for (var r = 0; r < e.length; r += 1)
      Ni(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== Qt && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & Dr) === 0 && (this.current.set(e, [r, a]), tr?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    ht = this;
  }
  deactivate() {
    ht = null, tr = null;
  }
  flush() {
    try {
      Qs = !0, ht = this, this.#m();
    } finally {
      wl = 0, Eo = null, _a = null, ks = null, Qs = !1, ht = null, tr = null, ta.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(Va);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#g.push(e);
  }
  #w() {
    for (let v = Js; v !== null; v = v.#t) {
      var e = v.id < this.id, r = [];
      for (const [f, [g, y]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (e && g !== a)
            v.current.set(f, [g, y]);
          else
            continue;
        }
        r.push(f);
      }
      if (e)
        for (const [f, g] of this.async_deriveds) {
          const y = v.async_deriveds.get(f);
          y && g.promise.then(y.resolve).catch(y.reject);
        }
      var s = [...v.current.keys()].filter(
        (f) => !/** @type {[any, boolean]} */
        v.current.get(f)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((f) => !this.current.has(f));
        if (o.length === 0)
          e && v.discard();
        else if (r.length > 0) {
          if (e)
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
            const y = this.current.get(f);
            return y ? y[0] !== g[0] || y[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (Nn | kn | As)) === 0 && Xo(f, u, i) && ((f.f & (ya | Kn)) !== 0 ? (Kt(f, tn), v.schedule(f)) : v.#c.add(f));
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
  increment(e, r) {
    if (this.#o += 1, e) {
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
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
    return (this.#i ??= Si()).promise;
  }
  static ensure() {
    if (ht === null) {
      const e = ht = new jr();
      !Qs && !$a && er(() => {
        e.#e || e.flush();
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
  schedule(e) {
    if (Eo = e, e.b?.is_pending && (e.f & (Sa | Us | Mi)) !== 0 && (e.f & oa) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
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
      var e = this.#n, r = this.#t;
      e === null ? Js = r : e.#t = r, r === null ? ha = e : r.#n = e, this.linked = !1;
    }
  }
}
function Vu(t) {
  var e = $a;
  $a = !0;
  try {
    for (var r; ; ) {
      if (Lu(), ht === null)
        return (
          /** @type {T} */
          r
        );
      ht.flush();
    }
  } finally {
    $a = e;
  }
}
function Xu() {
  try {
    uu();
  } catch (t) {
    Fr(t, Eo);
  }
}
let xr = null;
function yl(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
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
function qi(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & dn) !== 0 ? qi(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (ya | Kn)) !== 0 && (o & tn) === 0 && Xo(s, e, a) && (Kt(s, tn), Zo(
        /** @type {Effect} */
        s
      ));
    }
}
function Xo(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Ts.call(e, s))
        return !0;
      if ((s.f & dn) !== 0 && Xo(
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
function Zo(t) {
  ht.schedule(t);
}
function Hi(t, e) {
  if (!((t.f & Vn) !== 0 && (t.f & en) !== 0)) {
    (t.f & tn) !== 0 ? e.d.push(t) : (t.f & rr) !== 0 && e.m.push(t), Kt(t, en);
    for (var r = t.first; r !== null; )
      Hi(r, e), r = r.next;
  }
}
function Yi(t) {
  Kt(t, en);
  for (var e = t.first; e !== null; )
    Yi(e), e = e.next;
}
let Ps = /* @__PURE__ */ new Set();
const ta = /* @__PURE__ */ new Map();
let Ui = !1;
function sa(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Ri,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ee(t, e) {
  const r = sa(t);
  return tc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Zu(t, e = !1, r = !0) {
  const a = sa(t);
  return e || (a.equals = zi), a;
}
function w(t, e, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!nr || (bt.f & As) !== 0) && Pi() && (bt.f & (dn | Kn | ya | As)) !== 0 && (pr === null || !pr.has(t)) && vu();
  let a = r ? Pt(e) : e;
  return Ea(t, a, ks);
}
function Ea(t, e, r = null) {
  if (!t.equals(e)) {
    ta.set(t, Pr ? e : t.v);
    var a = jr.ensure();
    if (a.capture(t, e), (t.f & dn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & tn) !== 0 && Vo(s), tr === null && Go(s);
    }
    t.wv = rc(), Ki(t, tn, r), vt !== null && (vt.f & en) !== 0 && (vt.f & (Vn | Rr)) === 0 && (qn === null ? cd([t]) : qn.push(t)), !a.is_fork && Ps.size > 0 && !Ui && Ju();
  }
  return e;
}
function Ju() {
  Ui = !1;
  for (const t of Ps) {
    (t.f & en) !== 0 && Kt(t, rr);
    let e;
    try {
      e = cs(t);
    } catch {
      e = !0;
    }
    e && Ta(t);
  }
  Ps.clear();
}
function Qu(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return w(t, r), a;
}
function es(t) {
  w(t, t.v + 1);
}
function Ki(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & tn) === 0;
      if (c && Kt(l, e), (i & As) !== 0)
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
        (i & Kn) !== 0 && xr !== null && xr.add(d), r !== null ? r.push(d) : Zo(d);
      }
    }
}
function Pt(t) {
  if (typeof t != "object" || t === null || ea in t)
    return t;
  const e = ki(t);
  if (e !== Xc && e !== Zc)
    return t;
  var r = /* @__PURE__ */ new Map(), a = Ko(t), s = /* @__PURE__ */ ee(0), o = ra, l = (i) => {
    if (ra === o)
      return i();
    var c = bt, u = ra;
    Xn(null), Sl(o);
    var d = i();
    return Xn(c), Sl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && fu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ ee(u.value);
          return r.set(c, v), v;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ee(Qt));
            r.set(c, d), es(s);
          }
        } else
          w(u, Qt), es(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ea)
          return t;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || wa(i, c)?.writable) && (d = l(() => {
          var g = Pt(v ? i[c] : Qt), y = /* @__PURE__ */ ee(g);
          return y;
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
            var f = d ? Pt(i[c]) : Qt, g = /* @__PURE__ */ ee(f);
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
            var y = r.get(g + "");
            y !== void 0 ? w(y, Qt) : g in i && (y = l(() => /* @__PURE__ */ ee(Qt)), r.set(g + "", y));
          }
        if (v === void 0)
          (!f || wa(i, c)?.writable) && (v = l(() => /* @__PURE__ */ ee(void 0)), w(v, Pt(u)), r.set(c, v));
        else {
          f = v.v !== Qt;
          var b = l(() => Pt(u));
          w(v, b);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !f) {
          if (a && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && w(k, S + 1);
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
function xl(t) {
  try {
    if (t !== null && typeof t == "object" && ea in t)
      return t[ea];
  } catch {
  }
  return t;
}
function $u(t, e) {
  return Object.is(xl(t), xl(e));
}
var nn, Wi, Gi, Vi;
function ed() {
  if (nn === void 0) {
    nn = window, Wi = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Gi = wa(e, "firstChild").get, Vi = wa(e, "nextSibling").get, _l(t) && (t[xo] = void 0, t[Ei] = null, t[ko] = void 0, t.__e = void 0), _l(r) && (r[So] = void 0);
  }
}
function Tr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function kr(t) {
  return (
    /** @type {TemplateNode | null} */
    Gi.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function ls(t) {
  return (
    /** @type {TemplateNode | null} */
    Vi.call(t)
  );
}
function h(t, e) {
  return /* @__PURE__ */ kr(t);
}
function Je(t, e = !1) {
  {
    var r = /* @__PURE__ */ kr(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ls(r) : r;
  }
}
function p(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ls(a);
  return a;
}
function td(t) {
  t.textContent = "";
}
function Xi() {
  return !1;
}
function nd(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function rd(t) {
  vt === null && (bt === null && cu(), iu()), Pr && lu();
}
function ad(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function Cr(t, e) {
  var r = vt;
  r !== null && (r.f & kn) !== 0 && (t |= kn);
  var a = {
    ctx: gn,
    deps: null,
    nodes: null,
    f: t | tn | Gn,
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
  ht?.register_created_effect(a);
  var s = a;
  if ((t & Sa) !== 0)
    _a !== null ? _a.push(a) : jr.ensure().schedule(a);
  else if (e !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Pa) === 0 && (s = s.first, (t & Kn) !== 0 && (t & zr) !== 0 && s !== null && (s.f |= zr));
  }
  if (s !== null && (s.parent = r, r !== null && ad(s, r), bt !== null && (bt.f & dn) !== 0 && (t & Rr) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Jo() {
  return bt !== null && !nr;
}
function is(t) {
  const e = Cr(Us, null);
  return Kt(e, en), e.teardown = t, e;
}
function Ct(t) {
  rd();
  var e = (
    /** @type {Effect} */
    vt.f
  ), r = !bt && (e & Vn) !== 0 && gn !== null && !gn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      gn
    );
    (a.e ??= []).push(t);
  } else
    return Zi(t);
}
function Zi(t) {
  return Cr(Sa | eu, t);
}
function sd(t) {
  jr.ensure();
  const e = Cr(Rr | Pa, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? na(e, () => {
      Rn(e), a(void 0);
    }) : (Rn(e), a(void 0));
  });
}
function Ca(t) {
  return Cr(Sa, t);
}
function od(t) {
  return Cr(ya | Pa, t);
}
function Ks(t, e = 0) {
  return Cr(Us | e, t);
}
function B(t, e = [], r = [], a = []) {
  Hu(a, e, r, (s) => {
    Cr(Us, () => {
      t(...s.map(n));
    });
  });
}
function La(t, e = 0) {
  var r = Cr(Kn | e, t);
  return r;
}
function Yn(t) {
  return Cr(Vn | Pa, t);
}
function Ji(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = Pr, a = bt;
    kl(!0), Xn(null);
    try {
      e.call(null);
    } finally {
      kl(r), Xn(a);
    }
  }
}
function Qo(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && _r(() => {
      s.abort(ss);
    });
    var a = r.next;
    (r.f & Rr) !== 0 ? r.parent = null : Rn(r, e), r = a;
  }
}
function ld(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & Vn) === 0 && Rn(e), e = r;
  }
}
function Rn(t, e = !0) {
  var r = !1;
  (e || (t.f & $c) !== 0) && t.nodes !== null && t.nodes.end !== null && (id(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= yo, Qo(t, e && !r), rs(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ji(t), t.f ^= yo, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && Qi(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function id(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ ls(t);
    t.remove(), t = r;
  }
}
function Qi(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function na(t, e, r = !0) {
  var a = [];
  $i(t, a, !0);
  var s = () => {
    r && Rn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function $i(t, e, r) {
  if ((t.f & kn) === 0) {
    t.f ^= kn;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Rr) === 0) {
        var l = (s.f & zr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Vn) !== 0 && (t.f & Kn) !== 0;
        $i(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function Cs(t) {
  ec(t, !0);
}
function ec(t, e) {
  if ((t.f & kn) !== 0) {
    t.f ^= kn, (t.f & en) === 0 && (Kt(t, tn), jr.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & zr) !== 0 || (r.f & Vn) !== 0;
      ec(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function $o(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ls(r);
      e.append(r), r = s;
    }
}
let Ss = !1, Pr = !1;
function kl(t) {
  Pr = t;
}
let bt = null, nr = !1;
function Xn(t) {
  bt = t;
}
let vt = null;
function mr(t) {
  vt = t;
}
let pr = null;
function tc(t) {
  bt !== null && (pr ??= /* @__PURE__ */ new Set()).add(t);
}
let An = null, Ln = 0, qn = null;
function cd(t) {
  qn = t;
}
let nc = 1, Jr = 0, ra = Jr;
function Sl(t) {
  ra = t;
}
function rc() {
  return ++nc;
}
function cs(t) {
  var e = t.f;
  if ((e & tn) !== 0)
    return !0;
  if (e & dn && (t.f &= ~aa), (e & rr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (cs(
        /** @type {Derived} */
        o
      ) && ji(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Gn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    tr === null && Kt(t, en);
  }
  return !1;
}
function ac(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(pr !== null && pr.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & dn) !== 0 ? ac(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Kt(o, tn) : (o.f & en) !== 0 && Kt(o, rr), Zo(
        /** @type {Effect} */
        o
      ));
    }
}
function sc(t) {
  var e = An, r = Ln, a = qn, s = bt, o = pr, l = gn, i = nr, c = ra, u = t.f;
  An = /** @type {null | Value[]} */
  null, Ln = 0, qn = null, bt = (u & (Vn | Rr)) === 0 ? t : null, pr = null, Ma(t.ctx), nr = !1, ra = ++Jr, t.ac !== null && (_r(() => {
    t.ac.abort(ss);
  }), t.ac = null);
  try {
    t.f |= Rs;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= oa;
    var f = t.deps, g = ht?.is_fork;
    if (An !== null) {
      var y;
      if (g || rs(t, Ln), f !== null && Ln > 0)
        for (f.length = Ln + An.length, y = 0; y < An.length; y++)
          f[Ln + y] = An[y];
      else
        t.deps = f = An;
      if (Jo() && (t.f & Gn) !== 0)
        for (y = Ln; y < f.length; y++)
          (f[y].reactions ??= []).push(t);
    } else !g && f !== null && Ln < f.length && (rs(t, Ln), f.length = Ln);
    if (Pi() && qn !== null && !nr && f !== null && (t.f & (dn | rr | tn)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      qn.length; y++)
        ac(
          qn[y],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (Jr++, s.deps !== null)
        for (let b = 0; b < r; b += 1)
          s.deps[b].rv = Jr;
      if (e !== null)
        for (const b of e)
          b.rv = Jr;
      qn !== null && (a === null ? a = qn : a.push(.../** @type {Source[]} */
      qn));
    }
    return (t.f & Dr) !== 0 && (t.f ^= Dr), v;
  } catch (b) {
    return Li(b);
  } finally {
    t.f ^= Rs, An = e, Ln = r, qn = a, bt = s, pr = o, Ma(l), nr = i, ra = c;
  }
}
function ud(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = Wc.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & dn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !Ts.call(An, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & Gn) !== 0 && (o.f ^= Gn, o.f &= ~aa), o.v !== Qt && Go(o), o.ac !== null && _r(() => {
      o.ac.abort(ss), o.ac = null, Kt(o, tn);
    }), Wu(o), rs(o, 0);
  }
}
function rs(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      ud(t, r[a]);
}
function Ta(t) {
  var e = t.f;
  if ((e & Nn) === 0) {
    Kt(t, en);
    var r = vt, a = Ss;
    vt = t, Ss = (e & (Vn | Rr)) === 0;
    try {
      (e & (Kn | Mi)) !== 0 ? ld(t) : Qo(t), Ji(t);
      var s = sc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = nc;
      var o;
    } finally {
      Ss = a, vt = r;
    }
  }
}
async function Br() {
  await Promise.resolve(), Vu();
}
function n(t) {
  var e = t.f, r = (e & dn) !== 0;
  if (bt !== null && !nr) {
    var a = vt !== null && (vt.f & Nn) !== 0;
    if (!a && (pr === null || !pr.has(t))) {
      var s = bt.deps;
      if ((bt.f & Rs) !== 0)
        t.rv < Jr && (t.rv = Jr, An === null && s !== null && s[Ln] === t ? Ln++ : An === null ? An = [t] : An.push(t));
      else {
        bt.deps ??= [], Ts.call(bt.deps, t) || bt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [bt] : Ts.call(o, bt) || o.push(bt);
      }
    }
  }
  if (Pr && ta.has(t))
    return ta.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Pr) {
      var i = l.v;
      return ((l.f & en) === 0 && l.reactions !== null || lc(l)) && (i = Vo(l)), ta.set(l, i), i;
    }
    var c = (l.f & Gn) === 0 && !nr && bt !== null && (Ss || (bt.f & Gn) !== 0), u = (l.f & oa) === 0;
    cs(l) && (c && (l.f |= Gn), ji(l)), c && !u && (Bi(l), oc(l));
  }
  if (tr?.has(t))
    return tr.get(t);
  if ((t.f & Dr) !== 0)
    throw t.v;
  return t.v;
}
function oc(t) {
  if (t.f |= Gn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & dn) !== 0 && (e.f & Gn) === 0 && (Bi(
        /** @type {Derived} */
        e
      ), oc(
        /** @type {Derived} */
        e
      ));
}
function lc(t) {
  if (t.v === Qt) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (ta.has(e) || (e.f & dn) !== 0 && lc(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function $t(t) {
  var e = nr;
  try {
    return nr = !0, t();
  } finally {
    nr = e;
  }
}
const dd = ["touchstart", "touchmove"];
function fd(t) {
  return dd.includes(t);
}
const Xa = Symbol("events"), ic = /* @__PURE__ */ new Set(), To = /* @__PURE__ */ new Set();
function cc(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || Ao.call(e, o), !o.cancelBubble)
      return _r(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? er(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function hd(t, e, r, a = {}) {
  var s = cc(e, t, r, a);
  return () => {
    t.removeEventListener(e, s, a);
  };
}
function Nt(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = cc(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && is(() => {
    e.removeEventListener(t, l, o);
  });
}
function V(t, e, r) {
  (e[Xa] ??= {})[t] = r;
}
function Lt(t) {
  for (var e = 0; e < t.length; e++)
    ic.add(t[e]);
  for (var r of To)
    r(t);
}
let Ml = null;
function Ao(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  Ml = t;
  var l = 0, i = Ml === t && t[Xa];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[Xa] = e;
      return;
    }
    var u = s.indexOf(e);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Gc(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = bt, v = vt;
    Xn(null), mr(null);
    try {
      for (var f, g = []; o !== null && o !== e; ) {
        try {
          var y = o[Xa]?.[a];
          y != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && y.call(o, t);
        } catch (b) {
          f ? g.push(b) : f = b;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let b of g)
          queueMicrotask(() => {
            throw b;
          });
        throw f;
      }
    } finally {
      t[Xa] = e, delete t.currentTarget, Xn(d), mr(v);
    }
  }
}
const vd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function gd(t) {
  return (
    /** @type {string} */
    vd?.createHTML(t) ?? t
  );
}
function uc(t) {
  var e = nd("template");
  return e.innerHTML = gd(t.replaceAll("<!>", "<!---->")), e.content;
}
function Aa(t, e) {
  var r = (
    /** @type {Effect} */
    vt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(t, e) {
  var r = (e & Ai) !== 0, a = (e & Tu) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = uc(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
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
function pd(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & Ai) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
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
function zn(t, e) {
  return /* @__PURE__ */ pd(t, e, "svg");
}
function cn(t = "") {
  {
    var e = Tr(t + "");
    return Aa(e, e), e;
  }
}
function Wn() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = Tr();
  return t.append(e, r), Aa(e, r), t;
}
function x(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let Ro = !0;
function D(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[So] ??= t.nodeValue) && (t[So] = r, t.nodeValue = `${r}`);
}
function md(t, e) {
  return _d(t, e);
}
const ps = /* @__PURE__ */ new Map();
function _d(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  ed();
  var c = void 0, u = sd(() => {
    var d = r ?? e.appendChild(Tr());
    Bu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Mt({});
        var y = (
          /** @type {ComponentContext} */
          gn
        );
        o && (y.c = o), s && (a.$$events = s), Ro = l, c = t(g, a) || {}, Ro = !0, Et();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var y = 0; y < g.length; y++) {
        var b = g[y];
        if (!v.has(b)) {
          v.add(b);
          var m = fd(b);
          for (const R of [e, document]) {
            var k = ps.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ps.set(R, k));
            var S = k.get(b);
            S === void 0 ? (R.addEventListener(b, Ao, { passive: m }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return f(Ys(ic)), To.add(f), () => {
      for (var g of v)
        for (const m of [e, document]) {
          var y = (
            /** @type {Map<string, number>} */
            ps.get(m)
          ), b = (
            /** @type {number} */
            y.get(g)
          );
          --b == 0 ? (m.removeEventListener(g, Ao), y.delete(g), y.size === 0 && ps.delete(m)) : y.set(g, b);
        }
      To.delete(f), d !== r && d.parentNode?.removeChild(d);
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
      ), a = this.#n.get(r);
      if (a)
        Cs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Cs(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const i = this.#t.get(l);
        i && (Rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            $o(l, u), u.append(Tr()), this.#t.set(o, { effect: l, fragment: u });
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
  #r = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      ht
    ), s = Xi();
    if (r && !this.#n.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = Tr();
        o.append(l), this.#t.set(e, {
          effect: Yn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          e,
          Yn(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [i, c] of this.#n)
        i === e ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function Z(t, e, r = !1) {
  var a = new Ws(t), s = r ? zr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  La(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const wd = Symbol("NaN");
function zo(t, e, r) {
  var a = new Ws(t);
  La(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    wd), a.ensure(s, r);
  });
}
function $n(t, e) {
  return e;
}
function yd(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let v = e[i];
    na(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Po(t, Ys(o.done)), f.delete(o), f.size === 0 && (t.outrogroups = null);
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
      td(d), d.append(u), t.items.clear();
    }
    Po(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Po(t, e, r = !0) {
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
      o.f |= gr;
      const l = document.createDocumentFragment();
      $o(o, l);
    } else
      Rn(e[s], r);
  }
}
var El;
function ft(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & Ti) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(Tr());
  }
  var d = null, v = /* @__PURE__ */ os(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Ko(R) ? R : R == null ? [] : Ys(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), y = !0;
  function b(R) {
    (S.effect.f & Nn) === 0 && (S.pending.delete(R), S.fallback = d, xd(S, f, l, e, a), d !== null && (f.length === 0 ? (d.f & gr) === 0 ? Cs(d) : (d.f ^= gr, Za(d, null, l)) : na(d, () => {
      d = null;
    })));
  }
  function m(R) {
    S.pending.delete(R);
  }
  var k = La(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, O = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      ht
    ), A = Xi(), I = 0; I < R; I += 1) {
      var H = f[I], q = a(H, I), z = y ? null : i.get(q);
      z ? (z.v && Ea(z.v, H), z.i && Ea(z.i, I), A && L.unskip_effect(z.e)) : (z = kd(
        i,
        y ? l : El ??= Tr(),
        H,
        q,
        I,
        s,
        e,
        r
      ), y || (z.e.f |= gr), i.set(q, z)), O.add(q);
    }
    if (R === 0 && o && !d && (y ? d = Yn(() => o(l)) : (d = Yn(() => o(El ??= Tr())), d.f |= gr)), R > O.size && ou(), !y)
      if (g.set(L, O), A) {
        for (const [W, U] of i)
          O.has(W) || L.skip_effect(U.e);
        L.oncommit(b), L.ondiscard(m);
      } else
        b(L);
    n(v);
  }), S = { effect: k, items: i, pending: g, outrogroups: null, fallback: d };
  y = !1;
}
function Wa(t) {
  for (; t !== null && (t.f & Vn) === 0; )
    t = t.next;
  return t;
}
function xd(t, e, r, a, s) {
  var o = (a & _u) !== 0, l = e.length, i = t.items, c = Wa(t.effect.first), u, d = null, v, f = [], g = [], y, b, m, k;
  if (o)
    for (k = 0; k < l; k += 1)
      y = e[k], b = s(y, k), m = /** @type {EachItem} */
      i.get(b).e, (m.f & gr) === 0 && (m.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(m));
  for (k = 0; k < l; k += 1) {
    if (y = e[k], b = s(y, k), m = /** @type {EachItem} */
    i.get(b).e, t.outrogroups !== null)
      for (const z of t.outrogroups)
        z.pending.delete(m), z.done.delete(m);
    if ((m.f & kn) !== 0 && (Cs(m), o && (m.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & gr) !== 0)
      if (m.f ^= gr, m === c)
        Za(m, null, r);
      else {
        var S = d ? d.next : c;
        m === t.effect.last && (t.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Nr(t, d, m), Nr(t, m, S), Za(m, S, r), d = m, f = [], g = [], c = Wa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (f.length < g.length) {
          var R = g[0], O;
          d = R.prev;
          var L = f[0], A = f[f.length - 1];
          for (O = 0; O < f.length; O += 1)
            Za(f[O], R, r);
          for (O = 0; O < g.length; O += 1)
            u.delete(g[O]);
          Nr(t, L.prev, A.next), Nr(t, d, L), Nr(t, A, R), c = R, d = A, k -= 1, f = [], g = [];
        } else
          u.delete(m), Za(m, c, r), Nr(t, m.prev, m.next), Nr(t, m, d === null ? t.effect.first : d.next), Nr(t, d, m), d = m;
        continue;
      }
      for (f = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Wa(c.next);
      if (c === null)
        continue;
    }
    (m.f & gr) === 0 && f.push(m), d = m, c = Wa(m.next);
  }
  if (t.outrogroups !== null) {
    for (const z of t.outrogroups)
      z.pending.size === 0 && (Po(t, Ys(z.done)), t.outrogroups?.delete(z));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var I = [];
    if (u !== void 0)
      for (m of u)
        (m.f & kn) === 0 && I.push(m);
    for (; c !== null; )
      (c.f & kn) === 0 && c !== t.fallback && I.push(c), c = Wa(c.next);
    var H = I.length;
    if (H > 0) {
      var q = (a & Ti) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < H; k += 1)
          I[k].nodes?.a?.measure();
        for (k = 0; k < H; k += 1)
          I[k].nodes?.a?.fix();
      }
      yd(t, I, q);
    }
  }
  o && er(() => {
    if (v !== void 0)
      for (m of v)
        m.nodes?.a?.apply();
  });
}
function kd(t, e, r, a, s, o, l, i) {
  var c = (l & pu) !== 0 ? (l & bu) === 0 ? /* @__PURE__ */ Zu(r, !1, !1) : sa(r) : null, u = (l & mu) !== 0 ? sa(s) : null;
  return {
    v: c,
    i: u,
    e: Yn(() => (o(e, c ?? r, u ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function Za(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & gr) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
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
function Nr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function us(t, e, ...r) {
  var a = new Ws(t);
  La(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, zr);
}
function Sd(t, e, r) {
  var a = new Ws(t);
  La(() => {
    var s = e() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, zr);
}
const Md = () => performance.now(), Sr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => Md(),
  tasks: /* @__PURE__ */ new Set()
};
function dc() {
  const t = Sr.now();
  Sr.tasks.forEach((e) => {
    e.c(t) || (Sr.tasks.delete(e), e.f());
  }), Sr.tasks.size !== 0 && Sr.tick(dc);
}
function Ed(t) {
  let e;
  return Sr.tasks.size === 0 && Sr.tick(dc), {
    promise: new Promise((r) => {
      Sr.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      Sr.tasks.delete(e);
    }
  };
}
function ms(t, e) {
  _r(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function Td(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Tl(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Td(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const Ad = (t) => t;
function Rd(t, e, r) {
  var a = (
    /** @type {Effect} */
    vt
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
        i = Ls(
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
        var { position: u, width: d, height: v } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var f = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: f.position,
            width: f.width,
            height: f.height,
            transform: f.transform
          }, f.position = "absolute", f.width = d, f.height = v;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var y = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            f.transform = f.transform ? `${f.transform} ${y}` : y;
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
function ar(t, e, r, a) {
  var s = (t & Su) !== 0, o = (t & Mu) !== 0, l = s && o, i = (t & Eu) !== 0, c = l ? "both" : s ? "in" : "out", u, d = e.inert, v = e.style.overflow, f, g;
  function y() {
    return _r(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (e.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = Ls(
        e,
        y(),
        g,
        1,
        () => {
          ms(e, "introstart");
        },
        () => {
          ms(e, "introend"), f?.abort(), f = u = void 0, e.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      e.inert = !0, g = Ls(
        e,
        y(),
        f,
        0,
        () => {
          ms(e, "outrostart");
        },
        () => {
          ms(e, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    vt
  );
  if ((m.nodes.t ??= []).push(b), s && Ro) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & zr) !== 0; )
        for (; (S = S.parent) && (S.f & Kn) === 0; )
          ;
      k = !S || (S.f & oa) !== 0;
    }
    k && Ca(() => {
      $t(() => b.in());
    });
  }
}
function Ls(t, e, r, a, s, o) {
  var l = a === 1;
  if (Jc(e)) {
    var i, c = !1;
    return er(() => {
      if (!c) {
        var k = e({ direction: l ? "in" : "out" });
        i = Ls(t, k, r, a, s, o);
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
      abort: yt,
      deactivate: yt,
      reset: yt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Ad } = e;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var y = Tl(d(0, 1));
    g.push(y, y);
  }
  var b = () => 1 - a, m = t.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, R = (
      /** @type {number} */
      e.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var L = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), I = 0; I <= A; I += 1) {
          var H = k + S * f(I / A), q = Tl(d(H, 1 - H));
          O.push(q), L ||= q.overflow === "hidden";
        }
      L && (t.style.overflow = "hidden"), b = () => {
        var z = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return k + S * f(z / R);
      }, v && Ed(() => {
        if (m.playState !== "running") return !1;
        var z = b();
        return v(z, 1 - z), !0;
      });
    }
    m = t.animate(O, { duration: R, fill: "forwards" }), m.onfinish = () => {
      b = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = yt);
    },
    deactivate: () => {
      o = yt;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => b()
  };
}
function Xt(t, e, r) {
  Ca(() => {
    var a = $t(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function fc(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = fc(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function zd() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = fc(t)) && (a && (a += " "), a += e);
  return a;
}
function el(t) {
  return typeof t == "object" ? zd(t) : t ?? "";
}
const Al = [...` 	
\r\f \v\uFEFF`];
function Pd(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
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
function Rl(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Cd(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += Rl(a)), s && (r += Rl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function Ue(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[xo]
  );
  if (l !== r || l === void 0) {
    var i = Pd(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[xo] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function $s(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function Ot(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[ko]
  );
  if (s !== e) {
    var o = Cd(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[ko] = e;
  } else a && (Array.isArray(a) ? ($s(t, r?.[0], a[0]), $s(t, r?.[1], a[1], "important")) : $s(t, r, a));
  return a;
}
function Ja(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!Ko(e))
      return zu();
    for (var a of t.options)
      a.selected = e.includes(zl(a));
    return;
  }
  for (a of t.options) {
    var s = zl(a);
    if ($u(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function _s(t) {
  var e = new MutationObserver(() => {
    "__value" in t && Ja(t, t.__value);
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
  }), is(() => {
    e.disconnect();
  });
}
function zl(t) {
  return "__value" in t ? t.__value : t.value;
}
const Ld = Symbol("is custom element"), Od = Symbol("is html"), Nd = ru ? "progress" : "PROGRESS";
function Ir(t, e) {
  var r = tl(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== Nd) || (t.value = e ?? "");
}
function Id(t, e) {
  var r = tl(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function de(t, e, r, a) {
  var s = tl(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[nu] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && Fd(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function tl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Ei] ??= {
      [Ld]: t.nodeName.includes("-"),
      [Od]: t.namespaceURI === Au
    }
  );
}
var Pl = /* @__PURE__ */ new Map();
function Fd(t) {
  var e = t.getAttribute("is") || t.nodeName, r = Pl.get(e);
  if (r) return r;
  Pl.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = Vc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ki(s);
  }
  return r;
}
function hc(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  Du(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = eo(t) ? to(o) : o, r(o), ht !== null && a.add(ht), await Br(), o !== (o = e())) {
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
  $t(e) == null && t.value && (r(eo(t) ? to(t.value) : t.value), ht !== null && a.add(ht)), Ks(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ht
      );
      if (a.has(o))
        return;
    }
    eo(t) && s === to(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function eo(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function to(t) {
  return t === "" ? null : +t;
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
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#n.unobserve(e));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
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
function qr(t, e, r) {
  var a = Dd.observe(t, () => r(t[e]));
  Ca(() => ($t(() => r(t[e])), a));
}
function no(t, e) {
  return t === e || t?.[ea] === e;
}
function pn(t = {}, e, r, a) {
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
        no(r(...i), t) || (e(t, ...i), l && no(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & yo; )
        c = c.parent;
      const u = () => {
        i && no(r(...i), t) && e(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function jd(t, e, r = e) {
  var a = t === "x", s = () => _r(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Ks(() => {
    var u = e();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ca(s), is(() => {
    removeEventListener("scroll", s);
  });
}
function vc(t, e) {
  Fu(window, ["resize"], () => _r(() => e(window[t])));
}
function J(t, e, r, a) {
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
    var f = ea in t || tu in t;
    v = wa(t, e)?.set ?? (f && e in t ? (O) => t[e] = O : void 0);
  }
  var g, y = !1;
  o ? [g, y] = Nu(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = d(), v && (du(), v(g)));
  var b;
  if (b = () => {
    var O = (
      /** @type {V} */
      t[e]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (r & yu) === 0)
    return b;
  if (v) {
    var m = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, L) {
        return arguments.length > 0 ? ((!L || m || y) && v(L ? b() : O), O) : b();
      })
    );
  }
  var k = !1, S = ((r & wu) !== 0 ? ns : os)(() => (k = !1, b()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    vt
  );
  return (
    /** @type {() => V} */
    (function(O, L) {
      if (arguments.length > 0) {
        const A = L ? n(S) : o ? Pt(O) : O;
        return w(S, A), k = !0, i !== void 0 && (i = A), O;
      }
      return Pr && k || (R.f & Nn) !== 0 ? S.v : n(S);
    })
  );
}
function mn(t) {
  gn === null && au(), Ct(() => {
    const e = $t(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
const Bd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Bd);
function qd(t) {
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
async function vr(t, e = {}) {
  const r = await fetch(t + qd(e));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Wr(t, e) {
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
function Cl(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (t) => vr("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => vr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => vr("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => vr("/api/triage/counts", { ...Cl(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => vr("/api/triage/files"),
  screen: (t, e = {}) => vr("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => vr("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => vr("/api/triage/page", { ...Cl(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => vr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => Wr("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => Wr("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => Wr("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => Wr("/api/triage/override", { sha256: t, decision: e }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Wr("/api/stack", t),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const e = await fetch("/logout", { method: "POST" });
      if (!e.ok) throw new Error(`/logout ${e.status}`);
      location.replace("/login");
    } catch (e) {
      throw t.classList.remove("leaving"), e;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Wr("/api/reveal", { id: t }),
  revealOrigin: (t) => Wr("/api/reveal", { origin: t }),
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
  rebuildStatus: () => vr("/api/triage/rebuild")
};
function Hd() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Yd(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const Ll = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < Ll.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${Ll[r]}`;
}
function dt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Ud, Kd] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Ar(t, e = "long") {
  return (e === "long" ? Ud : Kd).format(Gs(t));
}
const Wd = new Intl.DateTimeFormat(void 0, { month: "long" }), rl = new Intl.DateTimeFormat(void 0, { month: "short" }), Gd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), gc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Gs(t) {
  const [e, r, a] = t.split("-").map(Number);
  return new Date(e, r - 1, a);
}
function Vd(t) {
  return t ? { name: rl.format(Gs(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Xd(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Gs(t);
  return {
    month: rl.format(r),
    year: e ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: gc.format(r)
  };
}
function Zd(t, e, r) {
  if (!t) return [["No date", ""]];
  const a = Gs(t), s = t.slice(0, 4), o = Gd.format(a), l = gc.format(a);
  return e && r >= 164 ? [[(r >= 202 ? Wd : rl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, e ? s : l]];
}
const al = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], pc = "photos.days";
function Jd() {
  const t = localStorage.getItem(pc);
  return al.some(({ value: e }) => e === t) ? t : "above";
}
function Qd(t) {
  return localStorage.setItem(pc, t), t;
}
async function yr(t, e) {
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
const Ol = 2e3, Hn = {
  status: () => yr(""),
  drives: () => yr("/drives"),
  shots: () => yr("/shots"),
  pick: () => yr("/pick", {}),
  scan: (t) => yr("/scan", t === void 0 ? {} : { source: t }),
  add: () => yr("/add", {}),
  stop: () => yr("/stop", {}),
  drop: () => yr("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += Ol)
      await yr("/choose", { [t]: e.slice(r, r + Ol) });
  }
}, Co = (t) => `/api/import/t/${t.s}.webp`, $d = (t) => `/api/import/p/${t.s}.webp`, ef = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Os = (t) => ef[t.hint], mc = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Lo = (t) => t ? Ar(t) : "No reliable date";
function tf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Vs(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Oo = (t, e, r = e + "s") => `${dt(t)} ${t === 1 ? e : r}`, No = (t, e) => [t && Oo(t, "photo"), e && Oo(e, "video")].filter(Boolean).join(" and "), Io = "http://www.w3.org/2000/svg", Xr = {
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
], Fo = /* @__PURE__ */ new Set();
let Un = { ...Mr };
function rf() {
  return Un;
}
function ro(t) {
  Un = of(t), sl();
  for (const e of Fo) e(Un);
  return Un;
}
function af(t) {
  return Fo.add(t), () => Fo.delete(t);
}
function Qa(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function sf(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: un(Qa(t.r, e.r), 0, 255),
    g: un(Qa(t.g, e.g), 0, 255),
    b: un(Qa(t.b, e.b), 0, 255),
    a: un(Qa(t.a, e.a), 0, 1)
  };
}
function of(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(Mr))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = sf(e[a], s) : r[a] = Qa(e[a], s);
  return r;
}
function Bn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function Nl(t, e) {
  const r = 0.4 + un(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - un(e, 0, 100) / 100) };
}
function Il(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? un(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return un(o ** (0.1 + un(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const lf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function cf(t, e, r) {
  const a = un(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const y = g / u * (Math.PI / 2);
    d.push([l * Math.cos(y) ** (2 / a), l * Math.sin(y) ** (2 / a)]);
  }
  const v = [], f = (g, y, b, m) => {
    let k = Math.atan2(g, -y);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(m, b);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(Il(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Ut(k / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, y, b] of lf)
    for (let m = 0; m <= u; m++) {
      const [k, S] = d[b ? u - m : m];
      f(g * (i + k), y * (c + S), g * k ** (a - 1), -y * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ut(Il(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function sl() {
  const t = Un, e = document.documentElement.style, r = Nl(t.refFresnelRange, t.refFresnelHardness), a = Nl(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Ut(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Ut(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", Bn(t.tint)), e.setProperty("--glass-tint-light", Bn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", Bn(t.sheet)), e.setProperty("--glass-tint-sheet-light", Bn(t.sheetLight)), e.setProperty("--glass-ctl-dark", Bn(t.control)), e.setProperty("--glass-ctl-light", Bn(t.controlLight)), e.setProperty("--glass-text-dark", Bn(t.ink)), e.setProperty("--glass-text-light", Bn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", Bn(t.tally)), e.setProperty("--glass-tint-tally-light", Bn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", Bn(t.tallyInk)), e.setProperty("--glass-text-tally-light", Bn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Ut(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Ut(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Ut(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Ut(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Ut(t.shadowX)}px ${Ut(-t.shadowY)}px ${Ut(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Ut(un(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Ut(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Ut(Math.log2(un(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Ut(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Ut(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ut(un(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Ut(a.width)}px`), e.setProperty("--glass-glare-blur", `${Ut(a.blur)}px`);
}
function un(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function uf(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const df = 0.75;
function ff(t, e, r) {
  const a = t / 2, s = e / 2, o = un(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => uf(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, y = Math.asin(un(g * g, 0, 1)), b = Math.asin(un(Math.sin(y) / c, 0, 1));
    v[f] = Math.tan(y - b) * i;
  }
  return (f, g) => {
    const y = Math.max(-u(f, g), df);
    if (y >= i) return null;
    const b = v[Math.round(y / i * d)];
    if (b === 0) return null;
    const m = 0.75, k = u(f + m, g) - u(f - m, g), S = u(f, g + m) - u(f, g - m), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -b / R;
    return { dx: k * O, dy: S * O };
  };
}
function hf(t, e, r, a) {
  const s = Math.round(t * r), o = Math.round(e * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let b = 0; b < o; b++)
    for (let m = 0; m < s; m++) {
      const k = a((m + 0.5) / r, (b + 0.5) / r);
      if (!k) continue;
      const S = b * s + m;
      v[S] = k.dx, f[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > g && (g = R);
    }
  const y = g > 0 ? 127 / g : 0;
  for (let b = 0; b < d; b++) {
    const m = b * 4;
    u[m] = 128 + un(Math.round(v[b] * y), -127, 127), u[m + 1] = 128 + un(Math.round(f[b] * y), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const ao = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function so(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
const vf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, gf = 0;
function pf() {
  if (va) return va;
  const t = document.createElementNS(Io, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), va = document.createElementNS(Io, "defs"), t.appendChild(va), document.body.appendChild(t), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${vf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function Zt(t) {
  const e = `glass-refract-${++gf}`, r = document.createElementNS(Io, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), pf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    t.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), t.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function f() {
    const O = getComputedStyle(t), L = O.borderTopLeftRadius, A = Number.parseFloat(O.getPropertyValue("--glass-roundness"));
    return {
      ...Un,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : Un.shapeRadius,
      shapeRoundness: A ? 2 ** A : Un.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", cf(a, s, f()));
  }
  function y() {
    if (a < 2 || s < 2) return;
    const O = f(), L = hf(a, s, o, ff(a, s, O)), A = O.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + so(L.scale * (1 + A), ao[0], "r") + so(L.scale, ao[1], "g") + so(L.scale * (1 - A), ao[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, d = `url(#${r.id})`, v();
    const I = getComputedStyle(t).backdropFilter.includes("url(");
    I || (d = "", v()), t.classList.toggle("bends", I), u = c.map((H) => Un[H]).join(" ");
  }
  function b() {
    i || (i = requestAnimationFrame(() => {
      i = 0, y();
    }));
  }
  const m = new ResizeObserver(([O]) => {
    const L = O.borderBoxSize?.[0], A = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(O.contentRect.width), h: Math.round(O.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, g(), b());
  });
  m.observe(t);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), b();
  }
  S();
  const R = af(() => {
    g(), c.map((O) => Un[O]).join(" ") !== u ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), m.disconnect(), k.removeEventListener("change", S), r.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var mf = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), _f = /* @__PURE__ */ T("<section><!> <!></section>");
function ol(t, e) {
  let r = J(e, "title", 3, ""), a = J(e, "middle", 3, !1);
  var s = _f();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = mf(), v = h(d);
      B(() => D(v, r())), x(u, d);
    };
    Z(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  us(c, () => e.children), Xt(s, (u) => Zt?.(u)), B(() => o = Ue(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(t, s);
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
function Rf(t, e) {
  Mt(e, !0);
  const r = (i) => {
    var c = bf(), u = h(c);
    B(
      (d) => {
        de(c, "title", e.batch.source), D(u, d);
      },
      [() => Vs(e.batch.source)]
    ), x(i, c);
  }, a = /* @__PURE__ */ N(() => e.batch.summary), s = /* @__PURE__ */ N(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ N(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ N(() => [
    [
      "Added",
      No(n(a).photos, n(a).videos) || "Nothing new"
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
  ol(t, {
    middle: !0,
    children: (i, c) => {
      var u = Af(), d = Je(u);
      let v;
      var f = p(h(d));
      {
        var g = (H) => {
          var q = wf();
          x(H, q);
        }, y = (H) => {
          var q = yf();
          x(H, q);
        };
        Z(f, (H) => {
          n(a).complete ? H(g) : H(y, -1);
        });
      }
      var b = p(d, 2);
      {
        var m = (H) => {
          var q = xf(), z = p(Je(q), 2), W = p(h(z));
          r(W), x(H, q);
        }, k = (H) => {
          var q = kf(), z = p(Je(q), 2), W = h(z);
          r(W), x(H, q);
        }, S = (H) => {
          var q = Ef(), z = p(Je(q), 2), W = h(z), U = p(W);
          r(U);
          var se = p(U), ne = p(z, 2), De = h(ne);
          ft(De, 17, () => n(a).problems, (X) => X.name + X.why, (X, Ne) => {
            var pe = Sf(), ce = h(pe), Me = h(ce), $ = p(ce, 2), he = h($);
            B(() => {
              D(Me, n(Ne).name), D(he, n(Ne).why);
            }), x(X, pe);
          });
          var le = p(De, 2);
          {
            var ge = (X) => {
              var Ne = Mf(), pe = h(Ne);
              B((ce) => D(pe, `and ${ce ?? ""} more`), [
                () => dt(n(a).problem_count - n(a).problems.length)
              ]), x(X, Ne);
            };
            Z(le, (X) => {
              n(a).problem_count > n(a).problems.length && X(ge);
            });
          }
          B(
            (X) => {
              D(W, `${X ?? ""} in `), D(se, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Oo(n(a).problem_count, "file")]
          ), x(H, q);
        };
        Z(b, (H) => {
          n(a).complete ? H(m) : n(a).checked ? H(S, -1) : H(k, 1);
        });
      }
      var R = p(b, 2);
      ft(R, 21, () => n(l), ([H, q]) => H, (H, q) => {
        var z = /* @__PURE__ */ N(() => $r(n(q), 2));
        let W = () => n(z)[0], U = () => n(z)[1];
        var se = Tf(), ne = h(se), De = h(ne), le = p(ne), ge = h(le);
        B(() => {
          D(De, W()), D(ge, U());
        }), x(H, se);
      });
      var O = p(R, 2), L = h(O), A = p(L, 2), I = h(A);
      B(() => {
        v = Ue(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), D(I, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", L, function(...H) {
        e.onread?.apply(this, H);
      }), V("click", A, () => {
        e.onread(), location.assign("/");
      }), x(i, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Lt(["click"]);
const zf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ll(t) {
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
  const o = Ga(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = zf[t.key] ?? [];
    if (!c) return;
    const d = e.closest("[data-row]");
    if (d && c === "x") i = Ga(d)[Ga(d).indexOf(e) + u];
    else if (d) {
      const v = Ga(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? Ga(f) : [];
      i = g.find((y) => y.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function Ga(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ns(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Is(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Pf = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Cf = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function _c(t, e) {
  Mt(e, !0);
  let r = J(e, "items", 19, () => []), a = J(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
  Ct(() => {
    w(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
    var f = Pf(), g = h(f), y = h(g);
    B(() => D(y, n(v).label)), V("click", f, () => i(n(v))), x(d, f);
  }), pn(c, (d) => w(s, d), () => n(s)), Xt(c, (d) => Zt?.(d)), B(() => u = Ot(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), V("keydown", c, function(...d) {
    ll?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), ar(1, c, () => Ns, () => ({ duration: 140 })), ar(2, c, () => Ns, () => ({ duration: 90 })), x(t, c), Et();
}
Lt(["keydown", "contextmenu", "click"]);
var Lf = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Of = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function oo(t, e) {
  Mt(e, !0);
  let r = J(e, "no", 3, "Keep reviewing"), a = J(e, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  Ct(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Of(), l = h(o), i = h(l), c = h(i), u = p(i, 2);
  us(u, () => e.children);
  var d = p(u, 2), v = h(d);
  {
    var f = (m) => {
      var k = Lf(), S = h(k);
      B(() => D(S, r())), V("click", k, function(...R) {
        e.onno?.apply(this, R);
      }), x(m, k);
    };
    Z(v, (m) => {
      r() && m(f);
    });
  }
  var g = p(v, 2);
  let y;
  var b = h(g);
  Xt(o, (m) => Zt?.(m)), pn(o, (m) => w(s, m), () => n(s)), B(() => {
    de(o, "aria-label", e.title), D(c, e.title), y = Ue(g, 1, "menu svelte-boz1c", null, y, { go: !a(), lasting: a() }), D(b, e.yes);
  }), Nt("cancel", o, (m) => {
    m.preventDefault(), e.onno();
  }), V("click", o, (m) => m.target === n(s) && e.onno()), V("keydown", o, (m) => m.stopPropagation()), V("click", g, function(...m) {
    e.onyes?.apply(this, m);
  }), x(t, o), Et();
}
Lt(["click", "keydown"]);
const Gr = 236, Nf = 300, ba = 6, Ms = 8, Do = 12, If = 42, Fl = 58, bc = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function wc(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: mc(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Ff(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Dl(r, s, a, e)), s = [];
  }, l = wc(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Fl, indices: u }), a += Fl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Vr([v], e) < Gr * 0.8) {
        o();
        const y = [[]];
        for (const m of d.items)
          Vr([{ unit: d, items: y.at(-1) }], e) <= Gr && y.push([]), y.at(-1).push(m);
        const b = Vr([{ unit: d, items: y[0] }], e);
        y.forEach((m, k) => {
          const S = k === y.length - 1;
          a = Dl(r, [{ unit: d, items: m, first: !k, last: S }], a, e, b);
        });
        continue;
      }
      const f = Vr(s, e), g = Vr([...s, v], e);
      s.length && g < Gr && Gr / g > f / Gr && o(), s.push(v), Vr(s, e) <= Gr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const xa = (t) => t.unit.items.length > 1;
function yc(t, e) {
  return xa(t) || xa(e) ? Do : ba;
}
function Vr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= ba * (s.items.length - 1) + (xa(s) ? Ms * 2 : 0), o && (r -= yc(t[o - 1], s));
    for (const l of s.items) a += bc(l);
  }), a ? r / a : 1 / 0;
}
function Dl(t, e, r, a, s = 0) {
  const o = Vr(e, a), l = s ? Math.min(o, s) : o <= Nf ? o : Gr, i = Math.round(l), c = e.some(xa), { first: u, last: d } = e[0], v = c && u ? If : 0, f = d ? Ms : ba;
  c && t.at(-1)?.panels?.length === 0 && (r += Do - ba);
  const g = [], y = [];
  let b = 0;
  e.forEach((k, S) => {
    S && (b += yc(e[S - 1], k));
    const R = Math.round(b);
    if (xa(k) && (b += Ms), k.items.forEach((O, L) => {
      L && (b += ba);
      const A = Math.round(b);
      b += bc(O) * l, g.push({ index: O.index, twin: O.twin, x: A, y: v, w: Math.round(b) - A, h: i });
    }), xa(k)) {
      b += Ms;
      const { g: O, size: L } = k.unit, A = s ? a : Math.round(b) - R;
      y.push({ g: O, size: L, x: R, w: A, h: v + i + f, label: u, last: d });
    }
  });
  const m = v + i + (c ? f : 0);
  return t.push({ top: r, height: m, tiles: g, panels: y }), r + m + (c ? d ? Do : 0 : ba);
}
function Df(t, e, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === e) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function jf(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function lo(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const Es = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function xc(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const Bf = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function jl(t, e, r, a = xc(e)) {
  const s = e.filter((l) => Es[t].has(l, a, r)), o = wc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function qf(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function kc(t) {
  try {
    const e = Uint8Array.from(atob(t), (U) => U.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let y = c ? 6 : 5, b = 0;
    const m = (U, se, ne) => {
      const De = [];
      for (let le = 0; le < se; le++)
        for (let ge = le ? 0 : 1; ge * se < U * (se - le); ge++) {
          const X = e[y + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          De.push((X / 7.5 - 1) * ne);
        }
      return De;
    }, k = m(f, g, i), S = m(3, 3, u * 1.25), R = m(3, 3, d * 1.25), O = f / g, L = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), I = document.createElement("canvas");
    I.width = L, I.height = A;
    const H = I.getContext("2d", { willReadFrequently: !0 }), q = H.createImageData(L, A), z = [], W = [];
    for (let U = 0, se = 0; U < A; U++)
      for (let ne = 0; ne < L; ne++, se += 4) {
        let De = s, le = o, ge = l;
        for (let ce = 0; ce < f; ce++) z[ce] = Math.cos(Math.PI / L * (ne + 0.5) * ce);
        for (let ce = 0; ce < g; ce++) W[ce] = Math.cos(Math.PI / A * (U + 0.5) * ce);
        for (let ce = 0, Me = 0; ce < g; ce++)
          for (let $ = ce ? 0 : 1; $ * g < f * (g - ce); $++, Me++)
            De += k[Me] * z[$] * W[ce] * 2;
        for (let ce = 0, Me = 0; ce < 3; ce++)
          for (let $ = ce ? 0 : 1; $ < 3 - ce; $++, Me++) {
            const he = z[$] * W[ce] * 2;
            le += S[Me] * he, ge += R[Me] * he;
          }
        const X = De - 2 / 3 * le, Ne = (3 * De - X + ge) / 2, pe = Ne - ge;
        q.data[se] = Math.max(0, Math.min(255, Math.round(255 * Ne))), q.data[se + 1] = Math.max(0, Math.min(255, Math.round(255 * pe))), q.data[se + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), q.data[se + 3] = 255;
      }
    return H.putImageData(q, 0, 0), I.toDataURL();
  } catch {
    return null;
  }
}
var Hf = /* @__PURE__ */ T("<span> </span>"), Yf = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Uf = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Kf(t, e) {
  Mt(e, !0);
  const r = /* @__PURE__ */ N(() => [
    e.best && "Best",
    Os(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Uf();
  let s, o;
  var l = h(a), i = h(l), c = p(l, 2);
  ft(c, 20, () => n(r), (g) => g, (g, y) => {
    var b = Hf();
    let m;
    var k = h(b);
    B(
      (S) => {
        m = Ue(b, 1, "svelte-1q5l86f", null, m, S), D(k, y);
      },
      [
        () => ({ best: y === "Best", hint: y === Os(e.shot) })
      ]
    ), x(g, b);
  });
  var u = p(c, 2), d = h(u);
  {
    var v = (g) => {
      var y = cn("Discard");
      x(g, y);
    }, f = (g) => {
      var y = Yf(), b = Je(y), m = h(b);
      B(() => D(m, e.shot.old ? "Turned down before" : "Discarded")), x(g, y);
    };
    Z(d, (g) => {
      e.kept ? g(v) : g(f, -1);
    });
  }
  B(
    (g, y) => {
      s = Ue(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), de(a, "data-shot", e.shot.s), de(a, "data-at", e.box.index), o = Ot(a, "", o, g), de(l, "aria-label", e.shot.files[0]), de(i, "src", y), de(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${kc(e.shot.th)})` : null
      }),
      () => Co(e.shot)
    ]
  ), V("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    e.onflip?.apply(this, g);
  }), x(t, a), Et();
}
Lt(["contextmenu", "click"]);
const Sc = "photos.theme", Mc = "dark";
function il() {
  return document.documentElement.dataset.theme === "light" ? "light" : Mc;
}
function Wf() {
  const t = localStorage.getItem(Sc), e = t === "dark" || t === "light" ? t : Mc;
  return document.documentElement.dataset.theme = e, e;
}
function cl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(Sc, t), t;
}
var Gf = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Vf = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Xf = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function jo(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ ee(Pt(il()));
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
    de(s, "title", n(a)), de(s, "aria-label", n(a));
  }), V("click", s, () => w(r, cl(n(r) === "dark" ? "light" : "dark"), !0)), x(t, s), Et();
}
Lt(["click"]);
var Zf = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), Jf = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ec(t, e) {
  Mt(e, !0);
  let r = J(e, "children", 3, void 0), a = J(e, "wide", 3, !1), s = J(e, "height", 15, 0);
  var o = Jf();
  let l;
  var i = h(o), c = h(i), u = h(c), d = p(c, 2), v = h(d);
  {
    var f = (m) => {
      var k = Wn(), S = Je(k);
      us(S, r), x(m, k);
    }, g = (m) => {
      var k = Zf();
      x(m, k);
    };
    Z(v, (m) => {
      r() ? m(f) : m(g, -1);
    });
  }
  var y = p(d, 2), b = h(y);
  jo(b, {}), Xt(i, (m) => Zt?.(m)), Ca(() => qr(i, "clientHeight", s)), B(() => l = Ue(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), x(t, o), Et();
}
Lt(["click"]);
var Qf = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), $f = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), eh = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), th = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), nh = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), rh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), ah = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), sh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), oh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function lh(t, e) {
  Mt(e, !0);
  const r = 15, a = /* @__PURE__ */ N(() => e.members[e.index]), s = /* @__PURE__ */ N(() => n(a).twin ?? e.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ N(() => {
    const re = e.members.findIndex((Ze) => Ze.g === n(a).g), Ae = e.members.filter((Ze) => Ze.g === n(a).g).length, Ve = Ae > r ? e.index : re + Math.floor((Ae - 1) / 2), et = Math.max(0, Math.min(Ve - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(et, et + r).map((Ze, Be) => ({ item: Ze, at: et + Be }));
  }), l = /* @__PURE__ */ N(() => e.members.map((re, Ae) => ({ item: re, at: Ae })).filter(({ item: re, at: Ae }) => Math.abs(Ae - e.index) < 2 || re.g === n(a).g && Math.abs(Ae - e.index) < 12));
  let i = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(0);
  function u(re) {
    if (!re.w || !re.h) return { w: n(i), h: n(c) };
    const Ae = Math.min(n(i) / re.w, n(c) / re.h);
    return { w: Math.round(re.w * Ae), h: Math.round(re.h * Ae) };
  }
  let d = /* @__PURE__ */ ee(null);
  Ct(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ ee(null);
  Ct(() => {
    e.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = oh(), g = h(f), y = h(g), b = h(y), m = p(y, 2), k = h(m), S = p(m, 2);
  {
    var R = (re) => {
      var Ae = Qf(), Ve = h(Ae);
      B((et) => D(Ve, et), [() => Os(n(a))]), x(re, Ae);
    }, O = /* @__PURE__ */ N(() => Os(n(a)));
    Z(S, (re) => {
      n(O) && re(R);
    });
  }
  var L = p(S, 4), A = h(L), I = p(L, 2);
  Xt(I, (re) => Zt?.(re));
  var H = p(g, 2), q = h(H);
  Xt(q, (re) => Zt?.(re));
  var z = p(q, 2);
  let W;
  var U = h(z);
  ft(U, 21, () => n(l), ({ item: re, at: Ae }) => re.s, (re, Ae) => {
    let Ve = () => n(Ae).item, et = () => n(Ae).at;
    const Ze = /* @__PURE__ */ N(() => u(Ve()));
    var Be = $f();
    let tt, be;
    B(
      (Ie, qe) => {
        de(Be, "src", Ie), tt = Ue(Be, 1, "svelte-nogjv9", null, tt, { now: et() === e.index }), be = Ot(Be, "", be, qe);
      },
      [
        () => $d(Ve()),
        () => ({
          width: `${n(Ze).w ?? ""}px`,
          height: `${n(Ze).h ?? ""}px`,
          "background-image": `url(${Co(Ve()) ?? ""})`
        })
      ]
    ), x(re, Be);
  });
  var se = p(U, 2);
  {
    var ne = (re) => {
      var Ae = eh();
      x(re, Ae);
    };
    Z(se, (re) => {
      n(s) && re(ne);
    });
  }
  var De = p(z, 2);
  {
    var le = (re) => {
      const Ae = /* @__PURE__ */ N(() => u(n(s)));
      var Ve = th(), et = h(Ve), Ze = h(et);
      let Be;
      var tt = p(et, 2), be = h(tt);
      B(
        (Ie) => {
          de(Ze, "src", `/d/${n(s).s ?? ""}.webp`), Be = Ot(Ze, "", Be, {
            width: `${n(Ae).w ?? ""}px`,
            height: `${n(Ae).h ?? ""}px`
          }), D(be, `Already in your library${Ie ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Lo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(re, Ve);
    };
    Z(De, (re) => {
      n(s) && re(le);
    });
  }
  var ge = p(De, 2);
  Xt(ge, (re) => Zt?.(re));
  var X = p(H, 2), Ne = h(X);
  ft(Ne, 21, () => n(o), ({ item: re, at: Ae }) => re.s, (re, Ae) => {
    let Ve = () => n(Ae).item, et = () => n(Ae).at;
    var Ze = nh();
    let Be;
    var tt = h(Ze);
    B(
      (be) => {
        Be = Ue(Ze, 1, "small svelte-nogjv9", null, Be, {
          now: et() === e.index,
          out: !e.kept[Ve().s],
          linked: et() > 0 && e.members[et() - 1].g === Ve().g
        }), de(Ze, "aria-label", Ve().files[0]), de(tt, "src", be);
      },
      [() => Co(Ve())]
    ), V("click", Ze, () => e.ongo(et() - e.index)), x(re, Ze);
  }), pn(Ne, (re) => w(v, re), () => n(v));
  var pe = p(Ne, 2), ce = h(pe);
  {
    var Me = (re) => {
      var Ae = ah(), Ve = h(Ae);
      {
        var et = (Be) => {
          var tt = rh(), be = p(Je(tt));
          B(() => D(be, ` of ${e.group.length ?? ""}`)), x(Be, tt);
        }, Ze = (Be) => {
          var tt = cn();
          B((be) => D(tt, `${be ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), x(Be, tt);
        };
        Z(Ve, (Be) => {
          e.best ? Be(et) : Be(Ze, -1);
        });
      }
      x(re, Ae);
    };
    Z(ce, (re) => {
      e.group.length > 1 && re(Me);
    });
  }
  var $ = p(ce, 2);
  let he;
  var _e = h($), Ee = p($, 2), Te = h(Ee), xe = p(Te), $e = h(xe), ze = p(Ee, 2);
  {
    var je = (re) => {
      var Ae = sh();
      V("click", Ae, function(...Ve) {
        e.onbest?.apply(this, Ve);
      }), x(re, Ae);
    };
    Z(ze, (re) => {
      e.group.length > 1 && re(je);
    });
  }
  Xt(pe, (re) => Zt?.(re)), pn(f, (re) => w(d, re), () => n(d)), B(
    (re, Ae, Ve, et) => {
      de(f, "aria-label", n(a).files[0]), D(b, re), D(k, `${Ae ?? ""}${Ve ?? ""} · ${et ?? ""}`), D(A, `${e.index + 1} of ${e.members.length ?? ""}`), q.disabled = e.index === 0, W = Ue(z, 1, "svelte-nogjv9", null, W, { out: !e.kept[n(a).s] }), ge.disabled = e.index === e.members.length - 1, he = Ue($, 1, "state svelte-nogjv9", null, he, { gone: !e.kept[n(a).s] }), D(_e, e.kept[n(a).s] ? "Keeping" : "Discarded"), D(Te, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), D($e, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Lo(mc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), Nt("cancel", f, (re) => {
    re.preventDefault(), e.onclose();
  }), Nt("wheel", f, (re) => re.preventDefault()), V("click", I, function(...re) {
    e.onclose?.apply(this, re);
  }), V("click", q, () => e.ongo(-1)), qr(U, "clientWidth", (re) => w(i, re)), qr(U, "clientHeight", (re) => w(c, re)), V("click", ge, () => e.ongo(1)), V("click", Ee, function(...re) {
    e.onflip?.apply(this, re);
  }), x(t, f), Et();
}
Lt(["click"]);
var ih = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ch = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), uh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), dh = /* @__PURE__ */ T("<div><!></div>"), fh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), hh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), vh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), gh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), ph = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), mh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Bl = /* @__PURE__ */ T("<li> </li>"), _h = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), bh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), wh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), yh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), xh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), kh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Sh(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(Pt({})), l = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ ee(!1), y = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ ee([]), m = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ ee(0), S = /* @__PURE__ */ ee(0), R = /* @__PURE__ */ ee(800), O = /* @__PURE__ */ ee(56);
  const L = /* @__PURE__ */ N(() => xc(n(s))), A = /* @__PURE__ */ N(() => new Set([...n(L).values()].filter((j) => j.length > 1).map((j) => lo(j).s))), I = /* @__PURE__ */ N(() => Ff(n(u), n(k))), H = /* @__PURE__ */ N(() => n(I).rows.filter((j) => j.top + j.height > n(S) - a && j.top < n(S) + n(R) + a)), q = /* @__PURE__ */ N(() => {
    const j = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const K of n(s))
      n(o)[K.s] ? (j.keeping += 1, j.bytes += K.bytes, K.k === "video" && (j.videos += 1)) : K.old || (j.discarding += 1);
    return j;
  }), z = /* @__PURE__ */ N(() => No(n(q).keeping - n(q).videos, n(q).videos)), W = /* @__PURE__ */ N(() => Object.keys(Es).map((j) => [
    j,
    n(s).reduce((K, fe) => K + (Es[j].has(fe, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function U() {
    try {
      w(s, Bf((await Hn.shots()).shots)), w(o, Object.fromEntries(n(s).map((j) => [j.s, j.keep])), !0), n(l) ? w(u, jl(n(c), n(s), n(o))) : await le(ne.view ?? n(c)), w(l, !0);
    } catch (j) {
      w(i, j.message, !0);
    }
  }
  const se = "photos.import.places";
  let ne = {};
  const De = () => {
    n(l) && (ne = {
      ...ne,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(se, JSON.stringify(ne)));
  };
  mn(() => {
    const j = JSON.parse(sessionStorage.getItem(se) ?? "{}");
    j.of === e.batch.created_at && (ne = j), U();
  });
  async function le(j) {
    De();
    const K = j === n(c) && n(l) ? 0 : ne[j] ?? 0;
    w(c, j, !0), w(u, jl(j, n(s), n(o), n(L))), w(d, 0), w(v, f = !1, !0), await Br(), scrollTo(0, K);
  }
  let ge = Promise.resolve();
  function X(j) {
    for (const [K, fe] of j) n(o)[K] = fe;
    ge = ge.then(async () => {
      try {
        for (const K of [!0, !1]) {
          const fe = j.filter((Pe) => Pe[1] === K).map((Pe) => Pe[0]);
          fe.length && await Hn.choose(K ? "keep" : "discard", fe);
        }
        w(i, "");
      } catch (K) {
        await U(), w(i, `That was not saved. ${K.message}`);
      }
    });
  }
  function Ne(j) {
    const K = j.filter(([fe, Pe]) => n(o)[fe.s] !== Pe).map(([fe, Pe]) => [fe.s, Pe]);
    return K.length ? (w(b, [
      ...n(b),
      K.map(([fe, Pe]) => [fe, !Pe])
    ]), X(K), !0) : !1;
  }
  function pe() {
    const j = n(b).at(-1);
    if (!j) return;
    w(b, n(b).slice(0, -1)), X(j);
    const K = n(u).findIndex((fe) => fe.s === j[0][0]);
    K >= 0 && _e(K);
  }
  const ce = (j, K) => Ne(n(L).get(j).map((fe) => [fe, K]));
  function Me(j) {
    const K = lo(n(L).get(j));
    Ne(n(L).get(j).map((fe) => [fe, fe === K])), n(g) && n(u).includes(K) && _e(n(u).indexOf(K));
  }
  function $(j) {
    w(d, j, !0), f = w(g, !0);
  }
  function he(j) {
    const K = [
      { label: "Open", run: () => $(n(u).indexOf(j)) },
      {
        label: n(o)[j.s] ? "Discard" : "Keep",
        run: () => Ne([[j, !n(o)[j.s]]])
      }
    ];
    return n(L).get(j.g).length < 2 ? K : [
      ...K,
      {
        label: "Keep only the best alike",
        run: () => Me(j.g)
      },
      { label: "Keep all alike", run: () => ce(j.g, !0) },
      { label: "Discard all alike", run: () => ce(j.g, !1) }
    ];
  }
  async function _e(j) {
    w(d, Math.min(Math.max(j, 0), n(u).length - 1), !0), w(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Br();
    const K = Ee(n(d));
    if (!K) return;
    const fe = n(O) + 30;
    K.top < scrollY ? scrollTo({ top: K.top - 12 }) : K.top + K.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: K.top + K.height + fe - innerHeight + 90 });
  }
  const Ee = (j) => n(I).rows.find((K) => K.tiles?.some((fe) => fe.index === j));
  function Te() {
    const j = Ee(n(d)), K = j && j.top + n(O) + 30 - scrollY;
    return f && j && K + j.height > n(O) && K < innerHeight;
  }
  function xe(j) {
    if (!j.movementX && !j.movementY) return;
    const K = j.target.closest("[data-shot]");
    K && (w(d, Number(K.dataset.at), !0), f = !0, w(v, !1));
  }
  function $e(j) {
    if (n(y) || n(m) || !n(u).length || j.altKey || j.metaKey) return;
    const K = j.key.length === 1 ? j.key.toLowerCase() : j.key, fe = n(u)[n(d)];
    if (j.ctrlKey) {
      if (K !== "z") return;
      pe();
    } else if (K === "Escape") w(g, !1);
    else if (K === "?") w(y, "keys");
    else if (K === "u") pe();
    else {
      if ((K === "Enter" || K === " ") && j.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ze.has(K)) {
        if (!n(g) && !Te()) _e(re());
        else if (n(g) && (K === "ArrowUp" || K === "ArrowDown"))
          _e(jf(n(u), n(d), K === "ArrowDown" ? 1 : -1));
        else if (K.startsWith("Arrow")) _e(Df(n(I).rows, n(d), K));
        else if (K === "Enter" || K === " ")
          w(g, !n(g)), w(v, !0);
        else if (K === "a") ce(fe.g, !0);
        else if (K === "b") Me(fe.g);
        else if (K === "k") Ne([[fe, !0]]);
        else if ((K === "x" || K === "Delete") && j.shiftKey) ce(fe.g, !1);
        else if (K === "x" || K === "Delete") {
          const Pe = n(o)[fe.s];
          Ne([[fe, !Pe]]), Pe && n(g) && _e(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !j.ctrlKey && K.length === 1 && w(v, f, !0), j.preventDefault();
  }
  const ze = /* @__PURE__ */ new Set([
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
  function je(j) {
    const K = j.filter((fe) => n(u)[fe].k === "video").length;
    return No(j.length - K, K);
  }
  function re() {
    return n(I).rows.find((K) => K.tiles?.some((fe) => fe.index !== void 0) && K.top >= scrollY)?.tiles.find((K) => K.index !== void 0).index ?? 0;
  }
  function Ae(j) {
    const K = n(L).get(j.g), fe = K.filter((te) => n(o)[te.s]), Pe = j.size < K.length ? `${j.size} of ${K.length} alike` : `${K.length} alike`;
    return {
      several: K.length > 1,
      says: K.length > 1 ? Pe : "Like one you have",
      twin: K.length > 1 && K.some((te) => te.twin) ? "and like one you have" : "",
      keeping: fe.length < K.length ? `keeping ${fe.length ? dt(fe.length) : "none"}` : "",
      best: fe.length === 1 && fe[0] === lo(K),
      all: fe.length === K.length,
      none: !fe.length
    };
  }
  var Ve = kh();
  Nt("keydown", nn, $e), Nt("pagehide", nn, De);
  var et = Je(Ve);
  Ec(et, {
    wide: !0,
    get height() {
      return n(O);
    },
    set height(j) {
      w(O, j, !0);
    },
    children: (j, K) => {
      var fe = Wn(), Pe = Je(fe);
      ft(Pe, 17, () => n(W), ([te, we]) => te, (te, we) => {
        var Re = /* @__PURE__ */ N(() => $r(n(we), 2));
        let P = () => n(Re)[0], Q = () => n(Re)[1];
        var Y = Wn(), ae = Je(Y);
        {
          var Se = (ye) => {
            var ve = ih();
            let ke;
            var Oe = h(ve), He = p(Oe), Ge = h(He);
            B(
              (Qe) => {
                ke = Ue(ve, 1, "menu", null, ke, { on: n(c) === P() }), de(ve, "aria-pressed", n(c) === P()), D(Oe, `${Es[P()].label ?? ""} `), D(Ge, Qe);
              },
              [() => dt(Q())]
            ), V("click", ve, () => le(P())), x(ye, ve);
          };
          Z(ae, (ye) => {
            (Q() || P() === "all" || P() === n(c)) && ye(Se);
          });
        }
        x(te, Y);
      }), x(j, fe);
    },
    $$slots: { default: !0 }
  });
  var Ze = p(et, 2);
  let Be;
  var tt = h(Ze);
  let be;
  ft(tt, 21, () => n(H), (j) => j.top, (j, K) => {
    var fe = Wn(), Pe = Je(fe);
    {
      var te = (Re) => {
        var P = hh();
        let Q;
        var Y = h(P);
        ft(Y, 17, () => n(K).panels, (Se) => Se.x, (Se, ye) => {
          var ve = dh();
          let ke, Oe;
          var He = h(ve);
          {
            var Ge = (Qe) => {
              const Ye = /* @__PURE__ */ N(() => Ae(n(ye)));
              var it = uh(), mt = Je(it), St = h(mt), Rt = h(St), qt = p(St, 2);
              {
                var Jt = (It) => {
                  var rn = cn();
                  B((ue) => D(rn, ue), [
                    () => [n(Ye).twin, n(Ye).keeping].filter(Boolean).join(", ")
                  ]), x(It, rn);
                };
                Z(qt, (It) => {
                  n(ye).w > 480 && It(Jt);
                });
              }
              var Ht = p(mt, 2);
              {
                var me = (It) => {
                  var rn = ch(), ue = Je(rn), Fe = p(ue, 2), Ke = p(Fe, 2);
                  B(() => {
                    ue.disabled = n(Ye).best, Fe.disabled = n(Ye).all, Ke.disabled = n(Ye).none;
                  }), V("click", ue, () => Me(n(ye).g)), V("click", Fe, () => ce(n(ye).g, !0)), V("click", Ke, () => ce(n(ye).g, !1)), x(It, rn);
                };
                Z(Ht, (It) => {
                  n(Ye).several && It(me);
                });
              }
              B(() => D(Rt, n(Ye).says)), x(Qe, it);
            };
            Z(He, (Qe) => {
              n(ye).label && Qe(Ge);
            });
          }
          B(() => {
            ke = Ue(ve, 1, "panel svelte-1bn1j5r", null, ke, { first: n(ye).label, last: n(ye).last }), Oe = Ot(ve, "", Oe, {
              left: `${n(ye).x ?? ""}px`,
              width: `${n(ye).w ?? ""}px`,
              height: `${n(ye).h ?? ""}px`
            });
          }), x(Se, ve);
        });
        var ae = p(Y, 2);
        ft(ae, 17, () => n(K).tiles, (Se) => Se.twin ? `twin ${Se.x}` : n(u)[Se.index].s, (Se, ye) => {
          var ve = Wn(), ke = Je(ve);
          {
            var Oe = (Ge) => {
              var Qe = fh();
              let Ye;
              var it = h(Qe);
              B(() => {
                Ye = Ot(Qe, "", Ye, {
                  left: `${n(ye).x ?? ""}px`,
                  top: `${n(ye).y ?? ""}px`,
                  width: `${n(ye).w ?? ""}px`,
                  height: `${n(ye).h ?? ""}px`
                }), de(it, "src", `/t/${n(ye).twin.s ?? ""}.webp`);
              }), x(Ge, Qe);
            }, He = (Ge) => {
              const Qe = /* @__PURE__ */ N(() => n(u)[n(ye).index]);
              {
                let Ye = /* @__PURE__ */ N(() => n(A).has(n(Qe).s)), it = /* @__PURE__ */ N(() => n(v) && n(d) === n(ye).index);
                Kf(Ge, {
                  get shot() {
                    return n(Qe);
                  },
                  get box() {
                    return n(ye);
                  },
                  get kept() {
                    return n(o)[n(Qe).s];
                  },
                  get best() {
                    return n(Ye);
                  },
                  get focused() {
                    return n(it);
                  },
                  onopen: () => $(n(ye).index),
                  onflip: () => Ne([[n(Qe), !n(o)[n(Qe).s]]]),
                  onmenu: (mt) => {
                    mt.preventDefault(), w(d, n(ye).index, !0), w(m, { x: mt.clientX, y: mt.clientY, shot: n(Qe) });
                  }
                });
              }
            };
            Z(ke, (Ge) => {
              n(ye).twin ? Ge(Oe) : Ge(He, -1);
            });
          }
          x(Se, ve);
        }), B(() => Q = Ot(P, "", Q, {
          top: `${n(K).top ?? ""}px`,
          height: `${n(K).height ?? ""}px`
        })), x(Re, P);
      }, we = (Re) => {
        var P = vh();
        let Q;
        var Y = h(P), ae = p(Y), Se = h(ae);
        B(
          (ye, ve) => {
            Q = Ot(P, "", Q, { top: `${n(K).top ?? ""}px` }), D(Y, `${ye ?? ""} `), D(Se, ve);
          },
          [
            () => Lo(n(K).day),
            () => je(n(K).indices)
          ]
        ), x(Re, P);
      };
      Z(Pe, (Re) => {
        n(K).tiles ? Re(te) : Re(we, -1);
      });
    }
    x(j, fe);
  });
  var Ie = p(tt, 2);
  {
    var qe = (j) => {
      var K = gh(), fe = h(K);
      B(() => D(fe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(j, K);
    };
    Z(Ie, (j) => {
      n(l) && !n(u).length && j(qe);
    });
  }
  var at = p(Ze, 2);
  {
    var Xe = (j) => {
      var K = mh(), fe = h(K);
      {
        var Pe = (Ge) => {
          var Qe = ph(), Ye = h(Qe);
          B(() => D(Ye, n(i) || r())), x(Ge, Qe);
        };
        Z(fe, (Ge) => {
          (n(i) || r()) && Ge(Pe);
        });
      }
      var te = p(fe, 2), we = h(te);
      let Re;
      var P = p(h(we)), Q = h(P), Y = p(P, 4);
      let ae;
      var Se = h(Y), ye = p(we, 2), ve = p(ye, 2), ke = p(ve, 2), Oe = p(ke, 2), He = h(Oe);
      Xt(te, (Ge) => Zt?.(Ge)), B(
        (Ge, Qe, Ye) => {
          Re = Ot(we, "", Re, Ge), D(Q, Qe), ae = Ue(Y, 1, "svelte-1bn1j5r", null, ae, { some: n(q).discarding }), D(Se, Ye), ke.disabled = !n(b).length, Oe.disabled = !n(l), D(He, n(z) ? `Add ${n(z)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(q).keeping),
          () => dt(n(q).discarding)
        ]
      ), V("click", ye, () => w(y, "cancel")), V("click", ve, () => w(y, "keys")), V("click", ke, pe), V("click", Oe, () => w(y, "add")), x(j, K);
    };
    Z(at, (j) => {
      (n(l) || n(i)) && j(Xe);
    });
  }
  var We = p(at, 2);
  {
    var st = (j) => {
      {
        let K = /* @__PURE__ */ N(() => he(n(m).shot));
        _c(j, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(K);
          },
          onclose: () => w(m, null)
        });
      }
    };
    Z(We, (j) => {
      n(m) && j(st);
    });
  }
  var Tt = p(We, 2);
  {
    var xt = (j) => {
      const K = /* @__PURE__ */ N(() => n(L).get(n(u)[n(d)].g));
      {
        let fe = /* @__PURE__ */ N(() => n(A).has(n(u)[n(d)].s));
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
            return n(K);
          },
          ongo: (Pe) => _e(n(d) + Pe),
          onflip: () => Ne([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Me(n(u)[n(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    Z(Tt, (j) => {
      n(g) && n(u)[n(d)] && j(xt);
    });
  }
  var kt = p(Tt, 2);
  {
    var ot = (j) => {
      {
        let K = /* @__PURE__ */ N(() => n(z) ? `Add ${n(z)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ N(() => n(z) ? `Add ${n(z)}` : "Finish");
        oo(j, {
          get title() {
            return n(K);
          },
          get yes() {
            return n(fe);
          },
          onno: () => w(y, ""),
          onyes: async () => {
            w(y, ""), await ge, e.onadd();
          },
          children: (Pe, te) => {
            var we = _h(), Re = h(we);
            {
              var P = (ve) => {
                var ke = Bl(), Oe = h(ke);
                B((He) => D(Oe, `${He ?? ""} will be copied into the library.`), [() => In(n(q).bytes)]), x(ve, ke);
              };
              Z(Re, (ve) => {
                n(z) && ve(P);
              });
            }
            var Q = p(Re, 2);
            {
              var Y = (ve) => {
                var ke = Bl(), Oe = h(ke);
                B((He) => D(Oe, `The ${He ?? ""} discarded will be remembered as turned down.`), [() => dt(n(q).discarding)]), x(ve, ke);
              };
              Z(Q, (ve) => {
                n(q).discarding && ve(Y);
              });
            }
            var ae = p(Q, 2), Se = p(h(ae)), ye = h(Se);
            B(
              (ve) => {
                de(Se, "title", e.batch.source), D(ye, ve);
              },
              [() => Vs(e.batch.source)]
            ), x(Pe, we);
          },
          $$slots: { default: !0 }
        });
      }
    }, At = (j) => {
      oo(j, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(y, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (K, fe) => {
          var Pe = bh();
          x(K, Pe);
        },
        $$slots: { default: !0 }
      });
    }, ut = (j) => {
      oo(j, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(y, ""),
        onyes: () => w(y, ""),
        children: (K, fe) => {
          var Pe = xh(), te = Je(Pe);
          ft(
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
            ([we, Re]) => we,
            (we, Re) => {
              var P = /* @__PURE__ */ N(() => $r(Re, 2));
              let Q = () => n(P)[0], Y = () => n(P)[1];
              var ae = yh(), Se = Je(ae);
              ft(Se, 20, () => Q().split(" "), (ke) => ke, (ke, Oe) => {
                var He = wh(), Ge = h(He);
                B(() => D(Ge, Oe)), x(ke, He);
              });
              var ye = p(Se, 2), ve = h(ye);
              B(() => D(ve, Y())), x(we, ae);
            }
          ), x(K, Pe);
        },
        $$slots: { default: !0 }
      });
    };
    Z(kt, (j) => {
      n(y) === "add" ? j(ot) : n(y) === "cancel" ? j(At, 1) : n(y) === "keys" && j(ut, 2);
    });
  }
  B(() => {
    Be = Ot(Ze, "", Be, { "padding-top": `${n(O) + 30}px` }), be = Ot(tt, "", be, { height: `${n(I).height ?? ""}px` });
  }), jd("y", () => n(S), (j) => w(S, j, !0)), vc("innerHeight", (j) => w(R, j, !0)), V("pointermove", tt, xe), qr(tt, "clientWidth", (j) => w(k, j)), x(t, Ve), Et();
}
Lt(["click", "pointermove"]);
var Mh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Eh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Th = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Ah = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Rh(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, ""), a = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(void 0);
  async function u() {
    w(s, (await Hn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    w(o, !0), w(i, "");
    try {
      const f = (await Hn.pick()).path;
      f && (w(a, f, !0), await Br(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      w(i, f.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function v(f) {
    w(l, f, !0), w(i, ""), await e.onscan(f), w(l, "");
  }
  ol(t, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var y = Ah(), b = p(Je(y), 2);
      ft(
        b,
        17,
        () => n(s) ?? [],
        (z) => z.path,
        (z, W) => {
          var U = Mh(), se = p(h(U), 2), ne = h(se), De = h(ne), le = p(ne, 2), ge = h(le), X = p(se, 2), Ne = h(X);
          B(
            (pe, ce) => {
              U.disabled = !!n(l), de(U, "title", n(W).path), D(De, n(W).label || "Card"), D(ge, `${pe ?? ""} · ${ce ?? ""} on it`), D(Ne, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => Vs(n(W).path, 40),
              () => In(n(W).used)
            ]
          ), V("click", U, () => v(n(W).path)), x(z, U);
        },
        (z) => {
          var W = Eh(), U = h(W);
          B(() => D(U, n(s) ? "Put a card in and it will show up here." : "")), x(z, W);
        }
      );
      var m = p(b, 2), k = p(h(m), 2), S = h(k);
      Ii(S);
      var R = p(S, 2), O = h(R), L = p(R, 2);
      let A;
      var I = h(L);
      pn(L, (z) => w(c, z), () => n(c));
      var H = p(m, 2);
      {
        var q = (z) => {
          var W = Th(), U = h(W);
          B(() => D(U, n(i) || r())), x(z, W);
        };
        Z(H, (z) => {
          (n(i) || r()) && z(q);
        });
      }
      B(
        (z, W) => {
          de(S, "title", n(a)), R.disabled = n(o), D(O, n(o) ? "Choosing…" : "Choose…"), A = Ue(L, 1, "menu", null, A, z), L.disabled = W, D(I, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Nt("submit", m, (z) => {
        z.preventDefault(), v(n(a));
      }), hc(S, () => n(a), (z) => w(a, z)), V("click", R, d), x(f, y);
    },
    $$slots: { default: !0 }
  }), Et();
}
Lt(["click"]);
var zh = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ph = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ch = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Lh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Oh = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Nh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ih = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), Fh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Dh = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), jh = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Bh(t, e) {
  Mt(e, !0);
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
  ], s = /* @__PURE__ */ N(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ N(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ N(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ N(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ N(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (y) => n(c) ? In(y) : dt(y), d = /* @__PURE__ */ N(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ N(() => n(d) > 0.05 ? tf(n(l).left) : ""), f = /* @__PURE__ */ N(() => a.filter(([y]) => y === "new" || e.batch?.counts[y])), g = /* @__PURE__ */ N(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let y = /* @__PURE__ */ N(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    ol(t, {
      get title() {
        return n(y);
      },
      children: (b, m) => {
        var k = jh(), S = Je(k), R = h(S), O = p(S, 2);
        {
          var L = (A) => {
            var I = Dh(), H = Je(I);
            zo(H, () => n(i), (pe) => {
              var ce = zh();
              let Me;
              var $ = h(ce);
              let he;
              B(
                (_e) => {
                  Me = Ue(ce, 1, "track svelte-1p70u5a", null, Me, { unknown: e.running && !n(d) }), de(ce, "aria-label", r[n(o)[n(i)]]), de(ce, "aria-valuenow", _e), he = Ot($, "", he, {
                    width: `${(n(d) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(pe, ce);
            });
            var q = p(H, 2), z = h(q), W = h(z), U = p(z, 2), se = h(U), ne = p(q, 2);
            ft(ne, 22, () => n(o), (pe) => pe, (pe, ce, Me) => {
              var $ = Ch();
              let he;
              var _e = h($), Ee = h(_e);
              {
                var Te = ($e) => {
                  var ze = Ph();
                  x($e, ze);
                };
                Z(Ee, ($e) => {
                  n(Me) < n(i) && $e(Te);
                });
              }
              var xe = p(_e);
              B(() => {
                de($, "aria-current", n(Me) === n(i) ? "step" : void 0), he = Ue($, 1, "svelte-1p70u5a", null, he, {
                  done: n(Me) < n(i),
                  now: n(Me) === n(i),
                  still: !e.running
                }), D(xe, ` ${r[ce] ?? ""}`);
              }), x(pe, $);
            });
            var De = p(ne, 2);
            {
              var le = (pe) => {
                var ce = Oh(), Me = h(ce), $ = h(Me), he = h($), _e = p($), Ee = h(_e), Te = p(Me, 2);
                ft(Te, 17, () => n(f), ([xe, $e]) => xe, (xe, $e) => {
                  var ze = /* @__PURE__ */ N(() => $r(n($e), 2));
                  let je = () => n(ze)[0], re = () => n(ze)[1];
                  var Ae = Lh(), Ve = h(Ae), et = h(Ve), Ze = p(Ve), Be = h(Ze);
                  B(
                    (tt) => {
                      Ue(Ae, 1, el(je()), "svelte-1p70u5a"), D(et, tt), D(Be, re());
                    },
                    [
                      () => e.batch?.files ? dt(e.batch.counts[je()] ?? 0) : "–"
                    ]
                  ), x(xe, Ae);
                }), B(
                  (xe, $e) => {
                    D(he, xe), D(Ee, `found${$e ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? dt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${In(e.batch.bytes)}` : ""
                  ]
                ), x(pe, ce);
              };
              Z(De, (pe) => {
                n(s) || pe(le);
              });
            }
            var ge = p(De, 2);
            {
              var X = (pe) => {
                var ce = Nh(), Me = p(h(ce), 2);
                V("click", Me, function(...$) {
                  e.onstop?.apply(this, $);
                }), x(pe, ce);
              }, Ne = (pe) => {
                var ce = Fh(), Me = h(ce);
                let $;
                var he = h(Me), _e = p(Me, 2);
                {
                  var Ee = (xe) => {
                    var $e = Ih();
                    V("click", $e, function(...ze) {
                      e.oncancel?.apply(this, ze);
                    }), x(xe, $e);
                  };
                  Z(_e, (xe) => {
                    n(s) || xe(Ee);
                  });
                }
                var Te = p(_e, 2);
                B(
                  (xe) => {
                    $ = Ue(Me, 1, "svelte-1p70u5a", null, $, xe), D(he, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), V("click", Te, function(...xe) {
                  e.oncontinue?.apply(this, xe);
                }), x(pe, ce);
              };
              Z(ge, (pe) => {
                e.running ? pe(X) : pe(Ne, -1);
              });
            }
            B(
              (pe) => {
                D(W, `${pe ?? ""} `), D(se, e.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(A, I);
          };
          Z(O, (A) => {
            e.running !== "drop" && A(L);
          });
        }
        B(
          (A) => {
            de(S, "title", e.batch?.source), D(R, `${A ?? ""} `);
          },
          [
            () => e.batch ? Vs(e.batch.source, 72) : ""
          ]
        ), x(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Lt(["click"]);
var qh = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Hh = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Yh = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Uh(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(Pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ N(() => n(r)?.batch ?? null), i = /* @__PURE__ */ N(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      w(r, await Hn.status(), !0), w(a, "");
    } catch (b) {
      w(a, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (m) {
      await c(), w(a, m.message, !0);
    }
  }
  Ct(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = b ? `${b}…` : m ?? "Add photos";
  }), mn(() => {
    let b = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), b = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(b);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Wn(), f = Je(v);
  {
    var g = (b) => {
      {
        let m = /* @__PURE__ */ N(() => n(r).error || n(a));
        Sh(b, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Hn.add),
          oncancel: () => u(Hn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, y = (b) => {
      var m = Yh(), k = Je(m);
      Ec(k, {});
      var S = p(k, 2), R = h(S);
      {
        var O = (q) => {
          var z = qh(), W = h(z);
          B(() => D(W, n(a) || "Loading…")), x(q, z);
        }, L = (q) => {
          var z = Hh();
          x(q, z);
        }, A = (q) => {
          {
            let z = /* @__PURE__ */ N(() => n(a) || n(r).error);
            Rh(q, {
              onscan: (W) => u(() => Hn.scan(W)),
              get error() {
                return n(z);
              }
            });
          }
        }, I = (q) => {
          Rf(q, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (q) => {
          {
            let z = /* @__PURE__ */ N(() => n(i) === "start" ? null : n(l)), W = /* @__PURE__ */ N(() => n(a) || n(r).error);
            Bh(q, {
              get batch() {
                return n(z);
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
        Z(R, (q) => {
          n(r) === null ? q(O) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? q(A, 2) : n(i) === "done" && !n(r).running ? q(I, 3) : q(H, -1) : q(L, 1);
        });
      }
      x(b, m);
    };
    Z(f, (b) => {
      n(i) === "review" && !n(r).running ? b(g) : b(y, -1);
    });
  }
  x(t, v), Et();
}
class Kh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(e, r) {
    this.#e = e, this.#n = Fi(r);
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
  constructor(e, r) {
    let a = Wh.test(e) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    e.split(/[\s,]+/).some((o) => Gh.has(o.trim())) ? e : `(${e})`;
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
    toRule: (t, e) => ({
      column: "dir_under",
      op: "=",
      value: e ? `${Ra}\\${e}\\${t.key}` : `${Ra}\\${t.key}`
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
function Tc(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Ra.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function ul(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function Xh(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Hl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Fs(t) {
  const { column: e, op: r, value: a } = t;
  if (e in Hl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Hl[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Zh(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function Ac(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Zh(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const bs = (t, e = yt, r = yt, a = yt, s = yt) => {
  var o = Jh(), l = h(o), i = h(l), c = p(l, 2), u = h(c), d = h(u), v = p(u, 2), f = h(v);
  B(
    (g, y) => {
      Ue(l, 1, el(e()), "svelte-1vgp6n7"), D(i, r()), D(d, g), D(f, y);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : In(s())
    ]
  ), x(t, o);
};
var Jh = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Qh = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function $h(t, e) {
  Mt(e, !0);
  let r = J(e, "counts", 3, null), a = J(e, "files", 3, null), s = J(e, "filesAt", 3, null), o = J(e, "stale", 3, !1), l = J(e, "busy", 3, !1);
  const i = /* @__PURE__ */ N(() => a() === "loading");
  var c = Qh(), u = h(c);
  let d;
  var v = p(h(u), 2), f = h(v);
  bs(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(f, 2);
  bs(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var y = p(u, 2), b = p(h(y), 2), m = h(b);
  let k;
  var S = h(m);
  bs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = p(S, 2);
  bs(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var O = p(m, 2), L = h(O), A = p(b, 2);
  let I;
  var H = h(A);
  {
    var q = (se) => {
      var ne = cn("This can take half a minute.");
      x(se, ne);
    }, z = (se) => {
      var ne = cn("Rules changed since this count. Recounting can take half a minute.");
      x(se, ne);
    }, W = (se) => {
      var ne = cn();
      B(() => D(ne, `Saved rules only, counted at ${s() ?? ""}.`)), x(se, ne);
    }, U = (se) => {
      var ne = cn("Not counted yet.");
      x(se, ne);
    };
    Z(H, (se) => {
      n(i) ? se(q) : o() ? se(z, 1) : a() ? se(W, 2) : se(U, -1);
    });
  }
  B(() => {
    d = Ue(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ue(m, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), O.disabled = n(i), D(L, n(i) ? "Counting…" : "Recount"), I = Ue(A, 1, "svelte-1vgp6n7", null, I, { stale: o() });
  }), V("click", O, function(...se) {
    e.onfiles?.apply(this, se);
  }), x(t, c), Et();
}
Lt(["click"]);
let Yl = "";
var ev = /* @__PURE__ */ T('<span class="badge"> </span>'), tv = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), nv = /* @__PURE__ */ T('<button class="link">Clear</button>'), rv = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), av = /* @__PURE__ */ T('<span class="n"> </span>'), sv = /* @__PURE__ */ T('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ov = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), lv = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), iv = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Rc(t, e) {
  Mt(e, !0);
  let r = J(e, "dimensions", 19, () => []), a = J(e, "filters", 19, () => ({})), s = J(e, "onfilter", 3, () => {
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
  }, i = (L) => {
    const [A, I] = [
      l[r()[L - 1]?.name],
      l[r()[L].name]
    ];
    return A !== void 0 && I !== void 0 && A !== I;
  };
  let c = /* @__PURE__ */ ee(Pt(Yl)), u = /* @__PURE__ */ ee("");
  const d = (L) => a()[L] ?? [], v = /* @__PURE__ */ N(() => r().find((L) => L.name === n(c)) ?? r().find((L) => d(L.name).length > 0) ?? r().find((L) => L.options.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ N(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ N(() => (n(v)?.options ?? []).filter((L) => n(f).every((A) => L.label.toLowerCase().includes(A))));
  function y(L) {
    w(c, Yl = L, !0), w(u, "");
  }
  function b(L) {
    L.key !== "Escape" || !n(u) || (L.preventDefault(), L.stopPropagation(), w(u, ""));
  }
  function m(L) {
    const A = d(n(v).name);
    s()(n(v).name, A.includes(L) ? A.filter((I) => I !== L) : [...A, L]);
  }
  var k = iv(), S = h(k);
  ft(S, 23, r, (L) => L.name, (L, A, I, H) => {
    const q = /* @__PURE__ */ N(() => d(n(A).name).length);
    var z = tv();
    let W;
    var U = h(z), se = h(U), ne = p(U, 2);
    {
      var De = (le) => {
        var ge = ev(), X = h(ge);
        B(() => D(X, n(q))), x(le, ge);
      };
      Z(ne, (le) => {
        n(q) && le(De);
      });
    }
    B(
      (le) => {
        W = Ue(z, 1, "item kind svelte-19tg5h7", null, W, le), de(z, "aria-selected", n(A) === n(v)), de(z, "data-current", n(A) === n(v)), D(se, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(v),
          starts: i(n(I))
        })
      ]
    ), V("click", z, () => y(n(A).name)), x(L, z);
  });
  var R = p(S, 2);
  {
    var O = (L) => {
      var A = lv(), I = h(A), H = h(I), q = h(H), z = p(H, 2);
      {
        var W = (le) => {
          var ge = nv();
          V("click", ge, () => s()(n(v).name, [])), x(le, ge);
        }, U = /* @__PURE__ */ N(() => d(n(v).name).length);
        Z(z, (le) => {
          n(U) && le(W);
        });
      }
      var se = p(I, 2);
      {
        var ne = (le) => {
          var ge = rv();
          B(() => de(ge, "aria-label", `Search ${n(v).title ?? ""}`)), V("keydown", ge, b), hc(ge, () => n(u), (X) => w(u, X)), x(le, ge);
        };
        Z(se, (le) => {
          n(v).options.length > o && le(ne);
        });
      }
      var De = p(se, 2);
      ft(
        De,
        21,
        () => n(g),
        (le) => le.value,
        (le, ge) => {
          const X = /* @__PURE__ */ N(() => d(n(v).name).includes(n(ge).value));
          var Ne = sv();
          let pe;
          var ce = p(h(Ne), 2), Me = h(ce), $ = p(ce, 2);
          {
            var he = (_e) => {
              var Ee = av(), Te = h(Ee);
              B((xe) => D(Te, xe), [() => dt(n(ge).count)]), x(_e, Ee);
            };
            Z($, (_e) => {
              n(ge).count !== null && _e(he);
            });
          }
          B(() => {
            pe = Ue(Ne, 1, "item", null, pe, { on: n(X) }), de(Ne, "aria-checked", n(X)), de(Ne, "title", n(ge).label), D(Me, n(ge).label);
          }), V("click", Ne, () => m(n(ge).value)), x(le, Ne);
        },
        (le) => {
          var ge = ov(), X = h(ge);
          B((Ne) => D(X, Ne), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(le, ge);
        }
      ), B(() => {
        de(A, "aria-label", n(v).title), D(q, n(v).title);
      }), x(L, A);
    };
    Z(R, (L) => {
      n(v) && L(O);
    });
  }
  x(t, k), Et();
}
Lt(["click", "keydown"]);
function zc(t, e) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (a) => r(a) || e[a.name]?.length
  );
}
function Pc(t, e) {
  return t.flatMap(
    (r) => (e[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
var cv = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ws(t, e) {
  Mt(e, !0);
  let r = J(e, "left", 3, 0), a = /* @__PURE__ */ ee(null);
  mn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = cv();
  let o;
  var l = h(s);
  us(l, () => e.children), pn(s, (i) => w(a, i), () => n(a)), Xt(s, (i) => Zt?.(i)), B(() => {
    de(s, "aria-label", e.label), o = Ot(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    ll?.apply(this, i);
  }), ar(1, s, () => Ns, () => ({ duration: 180 })), ar(2, s, () => Ns, () => ({ duration: 110 })), x(t, s), Et();
}
Lt(["keydown"]);
var uv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), dv = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), fv = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), hv = /* @__PURE__ */ T("<!> <!>", 1), vv = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), gv = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Cc(t, e) {
  Mt(e, !0);
  let r = J(e, "offered", 3, null), a = J(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(e, "none", 3, !1), o = J(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ N(() => r()?.levels ?? []), i = /* @__PURE__ */ N(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ee(null);
  function u(R) {
    const O = { ...e.stacking, ...R };
    a().photos > 0 ? w(c, O, !0) : o()(O);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = gv(), f = h(v), g = p(h(f), 2);
  let y;
  var b = p(f, 2);
  {
    var m = (R) => {
      var O = hv(), L = Je(O);
      {
        var A = (q) => {
          var z = dv(), W = p(h(z), 2);
          ft(W, 21, () => n(l), (U) => U.value, (U, se) => {
            var ne = uv();
            let De;
            var le = h(ne);
            B(() => {
              De = Ue(ne, 1, "segment", null, De, { on: n(se).value === n(i) }), de(ne, "aria-checked", n(se).value === n(i)), D(le, n(se).label);
            }), V("click", ne, () => d(n(se).value)), x(U, ne);
          }), x(q, z);
        };
        Z(L, (q) => {
          n(l).length && q(A);
        });
      }
      var I = p(L, 2);
      {
        var H = (q) => {
          var z = fv();
          x(q, z);
        };
        Z(I, (q) => {
          s() && q(H);
        });
      }
      x(R, O);
    };
    Z(b, (R) => {
      e.stacking.on && R(m);
    });
  }
  var k = p(b, 2);
  {
    var S = (R) => {
      var O = vv(), L = h(O), A = h(L), I = p(L, 2), H = h(I), q = p(H, 2);
      B(
        (z) => D(A, `This clears your selection of ${z ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), V("click", H, () => w(c, null)), V("click", q, () => {
        const z = n(c);
        w(c, null), o()(z);
      }), x(R, O);
    };
    Z(k, (R) => {
      n(c) && R(S);
    });
  }
  B(() => {
    de(f, "aria-checked", e.stacking.on), y = Ue(g, 1, "switch", null, y, { on: e.stacking.on });
  }), V("click", f, () => u({ on: !e.stacking.on })), x(t, v), Et();
}
Lt(["click"]);
const Vt = 4, la = 220, Ds = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Ul = 384, pv = 0.9;
function mv(t, e, r, a) {
  return t.w && t.h && Math.max(t.w, t.h) <= Ul ? !1 : Math.max(e, r) * a >= Ul * pv;
}
const _v = 3;
function Lc(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (Ds[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function Xs(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const dl = 28, Bo = 34, bv = 24, js = 28, Oc = 14, Kl = 6, wv = 2, yv = 300 / la, xv = 1.05, kv = 0.375, Sv = 1e-3, fl = 8;
function Er(t, e, r) {
  let a = t[e].d ?? "";
  for (let s = e + 1; r && s <= e + fl && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Wl = 2 ** 20;
function Mv(t, e, r, a, s, o) {
  const l = new Float64Array(t.length - e + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && e > 0 ? Er(t, e - 1, s) : void 0;
  for (let v = e; v < t.length; v++) {
    const f = Math.round(Xs(t[v]) * Wl) / Wl, g = s ? Er(t, v, s) : u;
    l[v - e + 1] = l[v - e] + f, i[v - e + 1] = i[v - e] + f * Lc(a, t[v]), c[v - e + 1] = c[v - e] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, f) => c[f - e] - c[v - e];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, f) => l[f - e] - l[v - e],
    /** Whether a row may start at `at` without cutting a day in two. */
    whole: (v) => !s || d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, f) {
      const g = d(v + 1, f), y = o ? (js + Vt) * d(v, f) + Oc * g : (dl - Vt) * g;
      return (r - Vt * (f - v - 1) - y + i[f - e] - i[v - e]) / (l[f - e] - l[v - e]);
    }
  };
}
function Ev(t, e, r, { fill: a, whole: s }) {
  const o = new Float64Array(e - t + 1), l = new Int32Array(o.length);
  for (let c = t + 1; c <= e; c++) {
    let u = 1 / 0;
    for (let d = c - 1; d >= t; d--) {
      const v = a(d, c), f = c === e && v > r ? 0 : Math.log(v / r) ** 2;
      if (v < r && f >= u) break;
      const g = o[d - t] + f + (s(d) ? 0 : Sv);
      g < u && (u = g, l[c - t] = d);
    }
    o[c - t] = u;
  }
  const i = [];
  for (let c = e; c > t; c = i[0].from) {
    const u = l[c - t];
    i.unshift({ from: u, to: c, height: a(u, c) });
  }
  return i;
}
function Tv(t, e, r, a, s, o, l, i, c) {
  const u = a || !l ? t.length : t.length - fl, d = Mv(t, e, r, o, l, i), v = c / (1 + kv * c / r);
  let f = e, g = e;
  for (; f < u; ) {
    for (; g < u && d.wide(f, g) * v < r * Kl; ) g++;
    const y = d.wide(f, g) * v < r * Kl;
    if (y && !a) break;
    const b = Ev(f, g, v, d);
    y || (b.length = Math.max(1, b.length - wv));
    for (const m of b) {
      const k = m.height > (y && m.to === g ? v * xv : c * yv);
      s(m.from, m.to, Math.round(k ? v : m.height), k), f = m.to;
    }
  }
  return f;
}
function qo(t, e, r, a, s, o, l = null, i = !1, c = la) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + Vt : 0;
  return Tv(e, r, a, s, (f, g, y, b = !1) => {
    const m = [];
    for (let S = f; l && S < g; S++) {
      const R = Er(e, S, l), O = S > 0 ? Er(e, S - 1, l) : void 0;
      R !== O && m.push({ at: S, day: R, month: O === void 0 || R?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = m.length && !i ? Bo + (f > 0 ? bv : 0) : 0;
    t.push({ top: d + k, height: y, from: f, to: g, lead: k, loose: b, days: m, beside: i }), d += k + y + Vt;
  }, o, l, i, c);
}
function Hr(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += js + Vt + (l > t.from ? Oc : 0) : l > t.from && (o += dl - Vt));
    const i = Lc(a, e[l]), c = Math.round(Xs(e[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Vt;
  }
  return s;
}
function io(t, e, r, a) {
  if (!t.days.length) return [];
  const s = Hr(t, e, r, a);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - Vt - js;
    return { ...o, beside: !0, leads: l === 0, x: i, w: js, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - dl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: t.top - Bo, height: Bo };
  });
}
function Av(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function Ho(t, e) {
  return Ds[t] ? Av(e, Ds[t].steps.length) : [];
}
function Nc(t, e, r, a) {
  const { steps: s, lean: o } = Ds[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + _v * (u + 1) / e) };
  });
}
function co(t, e, r, a, s) {
  const o = xn(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Hr(c, e, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function xn(t, e, r) {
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
const za = [95, 125, 165, la, 290, 380], hl = za.flatMap((t, e) => e ? [Math.round(Math.sqrt(za[e - 1] * t)), t] : [t]);
function ka(t) {
  const e = (r) => Math.abs(Math.log(r / t));
  return hl.reduce((r, a) => e(a) < e(r) ? a : r);
}
const as = za[0], vl = za[za.length - 1], Ic = "photos.zoom";
function ts(t, e, r = za) {
  const a = ka(t);
  return (e > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Fc(t) {
  return 100 * Math.log(t / as) / Math.log(vl / as);
}
function Dc(t) {
  return Math.round(as * (vl / as) ** (t / 100));
}
function Rv() {
  const t = Number(localStorage.getItem(Ic));
  return t >= as && t <= vl ? t : la;
}
function zv(t) {
  return localStorage.setItem(Ic, String(t)), t;
}
var Pv = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Cv = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Gl(t, e) {
  Mt(e, !0);
  const r = (v, f = yt, g = yt, y = yt, b = yt, m = yt, k = yt, S = yt, R = yt) => {
    const O = /* @__PURE__ */ N(() => ts(e.size, f()));
    var L = Pv(), A = h(L), I = h(A);
    B(() => {
      de(L, "title", y()), de(L, "aria-label", g()), de(L, "aria-disabled", n(O) === null), de(I, "x", b()), de(I, "y", m()), de(I, "width", k()), de(I, "height", S()), de(I, "rx", R());
    }), V("click", L, () => n(O) !== null && e.onzoom(n(O))), x(v, L);
  }, a = /* @__PURE__ */ N(() => Fc(e.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = ts(e.size, f, hl);
    g !== null && e.onzoom(g);
  }
  var o = Cv(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(h(i), 6), d = p(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (v) => {
      c = Ot(i, "", c, { "--at": n(a) / 100 }), de(u, "aria-valuetext", `${v ?? ""} pixels tall`), Ir(u, n(a));
    },
    [() => ka(e.size)]
  ), V("keydown", u, s), V("input", u, (v) => e.onzoom(Dc(v.currentTarget.valueAsNumber))), x(t, o), Et();
}
Lt(["click", "keydown", "input"]);
var Lv = /* @__PURE__ */ T('<span class="badge"> </span>'), Ov = /* @__PURE__ */ T("Filters<!>", 1), Nv = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Iv = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Fv = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Dv = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), jv = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), Bv = /* @__PURE__ */ T("<div><!> <!></div>"), qv = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Hv = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Yv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Uv = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Kv = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Wv = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Gv = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Vv = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Xv = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Zv = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), Jv = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Qv = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), $v = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), eg = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function tg(t, e) {
  Mt(e, !0);
  const r = (Y, ae = yt, Se) => {
    let ye = /* @__PURE__ */ os(() => Wo(Se?.(), !1));
    var ve = Nv();
    let ke;
    var Oe = h(ve);
    {
      var He = (Ye) => {
        var it = cn();
        B(() => D(it, n(Me))), x(Ye, it);
      }, Ge = (Ye) => {
        var it = Ov(), mt = p(Je(it));
        {
          var St = (Rt) => {
            var qt = Lv(), Jt = h(qt);
            B(() => D(Jt, n($))), x(Rt, qt);
          };
          Z(mt, (Rt) => {
            n($) && Rt(St);
          });
        }
        x(Ye, it);
      }, Qe = (Ye) => {
        var it = cn();
        B(() => D(it, i().on ? "Stacks" : "Stacks off")), x(Ye, it);
      };
      Z(Oe, (Ye) => {
        ae() === "sort" ? Ye(He) : ae() === "filters" ? Ye(Ge, 1) : Ye(Qe, -1);
      });
    }
    B(() => {
      ke = Ue(ve, 1, "menu svelte-zne36e", null, ke, { open: n(ne) === ae(), on: n(ye) }), de(ve, "aria-expanded", n(ne) === ae());
    }), V("click", ve, (Ye) => je(ae(), Ye)), x(Y, ve);
  };
  let a = J(e, "facets", 3, null), s = J(e, "filters", 19, () => ({})), o = J(e, "sort", 3, "newest"), l = J(e, "dates", 3, null), i = J(e, "stacking", 19, () => ({ on: !1, level: null })), c = J(e, "total", 3, null), u = J(e, "tiles", 3, null), d = J(e, "stacked", 3, null), v = J(e, "loading", 3, !1), f = J(e, "day", 3, null), g = J(e, "selecting", 3, !1), y = J(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = J(e, "onfilter", 3, () => {
  }), m = J(e, "onsort", 3, () => {
  }), k = J(e, "ondates", 3, () => {
  }), S = J(e, "onstack", 3, () => {
  }), R = J(e, "onzoom", 3, () => {
  }), O = J(e, "onclear", 3, () => {
  }), L = J(e, "onday", 3, () => {
  }), A = J(e, "onleaveday", 3, () => {
  }), I = J(e, "onselecting", 3, () => {
  }), H = J(e, "oncopy", 3, () => {
  }), q = J(e, "ondeselect", 3, () => {
  }), z = J(e, "onstackthese", 3, null), W = J(e, "fixing", 3, !1), U = J(e, "ontriage", 3, () => {
  }), se = J(e, "onsignout", 3, null), ne = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), De = /* @__PURE__ */ ee(null), le = /* @__PURE__ */ ee(0), ge = /* @__PURE__ */ ee(null);
  const X = /* @__PURE__ */ N(() => u() ?? c()), Ne = /* @__PURE__ */ N(() => i().on ? d() ?? 0 : 0), pe = /* @__PURE__ */ N(() => zc(a(), s())), ce = /* @__PURE__ */ N(() => a()?.sorts ?? []), Me = /* @__PURE__ */ N(() => n(ce).find((Y) => Y.value === o())?.label ?? o()), $ = /* @__PURE__ */ N(() => Object.values(s()).reduce((Y, ae) => Y + ae.length, 0)), he = /* @__PURE__ */ N(() => Pc(n(pe), s()));
  function _e(Y) {
    b()(Y.dimension, s()[Y.dimension].filter((ae) => ae !== Y.value));
  }
  let Ee = /* @__PURE__ */ ee(!1);
  const Te = /* @__PURE__ */ N(() => n(ne) === "filters" ? n(Ee) : n(he).length > 0), xe = { sort: 216, filters: 540, stacks: 304, more: 176 }, $e = /* @__PURE__ */ N(() => Math.min(xe[n(ne)] ?? 0, n(le))), ze = /* @__PURE__ */ N(() => Math.max(0, Math.min((n(ge)?.offsetLeft ?? 0) - 13, n(le) - n($e))));
  function je(Y, ae) {
    w(ge, ae.currentTarget, !0), w(Ee, n(he).length > 0), w(ne, n(ne) === Y ? "" : Y, !0);
  }
  function re() {
    w(ne, ""), n(ge)?.focus({ preventScroll: !0 });
  }
  function Ae(Y) {
    Y.key === "Escape" && n(ne) && re();
  }
  function Ve(Y) {
    n(ne) && !Y.target.closest(".popover, [aria-haspopup]") && w(ne, "");
  }
  function et(Y) {
    n(ne) && !Y.target.closest(".popover, [aria-haspopup]") && w(ne, "");
  }
  Ct(() => {
    f()?.day, w(ne, "");
  }), mn(() => {
    const Y = new ResizeObserver(([ae]) => {
      const Se = Math.round(ae.borderBoxSize?.[0]?.blockSize ?? ae.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Se + "px");
    });
    return Y.observe(n(De)), () => {
      Y.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ze = eg();
  Nt("keydown", nn, Ae), Nt("pointerdown", nn, Ve), Nt("focusin", nn, et);
  var Be = Je(Ze), tt = h(Be), be = h(tt);
  let Ie;
  var qe = h(be), at = h(qe), Xe = h(at), We = p(at, 2), st = h(We), Tt = p(We, 2);
  {
    var xt = (Y) => {
      var ae = Iv(), Se = p(Je(ae), 2), ye = h(Se), ve = p(Se, 2), ke = h(ve);
      B(
        (Oe) => {
          D(ye, Oe), D(ke, n(Ne) === 1 ? "stack" : "stacks");
        },
        [() => dt(n(Ne))]
      ), x(Y, ae);
    };
    Z(Tt, (Y) => {
      n(Ne) && Y(xt);
    });
  }
  Xt(be, (Y) => Zt?.(Y));
  var kt = p(tt, 2), ot = h(kt);
  let At;
  var ut = h(ot);
  {
    var j = (Y) => {
      var ae = Fv(), Se = Je(ae), ye = h(Se), ve = p(Se, 2), ke = h(ve), Oe = p(ke, 2), He = h(Oe), Ge = p(Oe, 2), Qe = p(ve, 2), Ye = h(Qe);
      r(Ye, () => "stacks", () => !i().on);
      var it = p(Ye, 2);
      Gl(it, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = p(it, 2);
      jo(mt, {}), B(
        (St, Rt, qt) => {
          de(ke, "title", St), ke.disabled = !f().previous, D(He, Rt), de(Ge, "title", qt), Ge.disabled = !f().next;
        },
        [
          () => f().previous ? Ar(f().previous) : "No earlier photos",
          () => Ar(f().day),
          () => f().next ? Ar(f().next) : "No later photos"
        ]
      ), V("click", ye, () => A()()), V("click", ke, () => L()(f().previous)), V("click", Ge, () => L()(f().next)), x(Y, ae);
    }, K = (Y) => {
      var ae = qv(), Se = Je(ae), ye = h(Se);
      r(ye, () => "sort");
      var ve = p(ye, 2);
      r(ve, () => "filters", () => n($) > 0);
      var ke = p(ve, 2);
      r(ke, () => "stacks", () => !i().on);
      var Oe = p(ke, 2);
      let He;
      var Ge = p(Oe, 2);
      {
        var Qe = (qt) => {
          var Jt = Bv();
          let Ht;
          var me = h(Jt);
          ft(me, 17, () => n(he), (ue) => ue.dimension + " " + ue.value, (ue, Fe) => {
            var Ke = Dv(), gt = h(Ke), Wt = h(gt);
            B(() => {
              de(Ke, "title", `${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), de(Ke, "aria-label", `Remove ${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), D(Wt, n(Fe).label);
            }), V("click", Ke, () => _e(n(Fe))), x(ue, Ke);
          });
          var It = p(me, 2);
          {
            var rn = (ue) => {
              var Fe = jv();
              V("click", Fe, () => O()()), x(ue, Fe);
            };
            Z(It, (ue) => {
              n(he).length > 1 && ue(rn);
            });
          }
          B(() => Ht = Ue(Jt, 1, "chips svelte-zne36e", null, Ht, { waiting: !n(Te) })), x(qt, Jt);
        };
        Z(Ge, (qt) => {
          (n(he).length || n(Te)) && qt(Qe);
        });
      }
      var Ye = p(Se, 2), it = h(Ye);
      Gl(it, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = p(it, 2);
      jo(mt, {});
      var St = p(mt, 2);
      let Rt;
      B(() => {
        He = Ue(Oe, 1, "menu svelte-zne36e", null, He, { on: g() }), de(Oe, "aria-checked", g()), Rt = Ue(St, 1, "menu round svelte-zne36e", null, Rt, { open: n(ne) === "more" }), de(St, "aria-expanded", n(ne) === "more");
      }), V("click", Oe, () => I()(!g())), V("click", St, (qt) => je("more", qt)), x(Y, ae);
    };
    Z(ut, (Y) => {
      f() ? Y(j) : Y(K, -1);
    });
  }
  Xt(ot, (Y) => Zt?.(Y));
  var fe = p(ot, 2);
  {
    var Pe = (Y) => {
      ws(Y, {
        label: "Sort",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          var ye = Kv(), ve = Je(ye);
          ft(ve, 23, () => n(ce), (He) => He.value, (He, Ge, Qe) => {
            var Ye = Hv();
            let it;
            var mt = h(Ye), St = h(mt);
            B(() => {
              it = Ue(Ye, 1, "item svelte-zne36e", null, it, {
                pair: n(Qe) > 0 && n(Qe) % 2 === 0,
                on: n(Ge).value === o()
              }), de(Ye, "aria-checked", n(Ge).value === o()), de(Ye, "data-current", n(Ge).value === o()), D(St, n(Ge).label);
            }), V("click", Ye, () => {
              m()(n(Ge).value), re();
            }), x(He, Ye);
          });
          var ke = p(ve, 2);
          {
            var Oe = (He) => {
              var Ge = Uv(), Qe = p(h(Ge), 2);
              ft(Qe, 21, () => al, (Ye) => Ye.value, (Ye, it) => {
                var mt = Yv();
                let St;
                var Rt = h(mt);
                B(() => {
                  St = Ue(mt, 1, "segment", null, St, { on: n(it).value === l() }), de(mt, "aria-checked", n(it).value === l()), D(Rt, n(it).label);
                }), V("click", mt, () => k()(n(it).value)), x(Ye, mt);
              }), x(He, Ge);
            };
            Z(ke, (He) => {
              l() !== null && He(Oe);
            });
          }
          x(ae, ye);
        },
        $$slots: { default: !0 }
      });
    }, te = (Y) => {
      ws(Y, {
        label: "Filters",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          Rc(ae, {
            get dimensions() {
              return n(pe);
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
    }, we = (Y) => {
      ws(Y, {
        label: "Stacks",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          {
            let ye = /* @__PURE__ */ N(() => a()?.stacking), ve = /* @__PURE__ */ N(() => !v() && c() !== null && c() === u());
            Cc(ae, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(ye);
              },
              get selected() {
                return y();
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
    }, Re = (Y) => {
      ws(Y, {
        label: "More",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          var ye = Vv(), ve = h(ye);
          {
            var ke = (He) => {
              var Ge = Wv();
              V("click", Ge, () => se()()), x(He, Ge);
            }, Oe = (He) => {
              var Ge = Gv(), Qe = Je(Ge), Ye = p(Qe, 2);
              V("click", Qe, () => location.assign("/add")), V("click", Ye, () => U()()), x(He, Ge);
            };
            Z(ve, (He) => {
              se() ? He(ke) : He(Oe, -1);
            });
          }
          x(ae, ye);
        },
        $$slots: { default: !0 }
      });
    };
    Z(fe, (Y) => {
      n(ne) === "sort" ? Y(Pe) : n(ne) === "filters" ? Y(te, 1) : n(ne) === "stacks" ? Y(we, 2) : n(ne) === "more" && Y(Re, 3);
    });
  }
  pn(Be, (Y) => w(De, Y), () => n(De));
  var P = p(Be, 2);
  {
    var Q = (Y) => {
      var ae = $v(), Se = h(ae);
      {
        var ye = (ke) => {
          var Oe = Jv(), He = Je(Oe), Ge = h(He), Qe = h(Ge), Ye = p(Ge, 2), it = h(Ye), mt = p(Ye, 2);
          {
            var St = (me) => {
              var It = Xv(), rn = p(Je(It), 2), ue = h(rn), Fe = p(rn, 2), Ke = h(Fe);
              B(
                (gt) => {
                  D(ue, gt), D(Ke, y().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(y().stacks)]
              ), x(me, It);
            };
            Z(mt, (me) => {
              y().stacks && me(St);
            });
          }
          var Rt = p(He, 2);
          {
            var qt = (me) => {
              var It = Zv();
              B(() => It.disabled = W()), V("click", It, () => z()()), x(me, It);
            };
            Z(Rt, (me) => {
              z() && me(qt);
            });
          }
          var Jt = p(Rt, 2), Ht = p(Jt, 2);
          B(
            (me) => {
              D(Qe, me), D(it, y().photos === 1 ? "photo" : "photos");
            },
            [() => dt(y().photos)]
          ), V("click", Jt, () => H()()), V("click", Ht, () => q()()), x(ke, Oe);
        }, ve = (ke) => {
          var Oe = Qv(), He = p(Je(Oe), 2);
          V("click", He, () => I()(!1)), x(ke, Oe);
        };
        Z(Se, (ke) => {
          y().photos ? ke(ye) : ke(ve, -1);
        });
      }
      Xt(ae, (ke) => Zt?.(ke)), ar(1, ae, () => Is, () => ({ duration: 180 })), ar(2, ae, () => Is, () => ({ duration: 120 })), x(Y, ae);
    };
    Z(P, (Y) => {
      g() && !f() && Y(Q);
    });
  }
  B(
    (Y) => {
      Ie = Ue(be, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: i().on, loading: v() }), de(be, "aria-busy", v()), D(Xe, Y), D(st, n(X) === 1 ? "photo" : "photos"), At = Ue(ot, 1, "glass lifts bar svelte-zne36e", null, At, { chipped: n(Te) });
    },
    [() => n(X) === null ? "…" : dt(n(X))]
  ), qr(kt, "clientWidth", (Y) => w(le, Y)), x(t, Ze), Et();
}
Lt(["click"]);
function ng(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function rg(t, { delay: e = 0, duration: r = 400, easing: a = ng, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), f = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), y = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: e,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * v}px;padding-${u[1]}: ${k * f}px;margin-${u[0]}: ${k * g}px;margin-${u[1]}: ${k * y}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * m}px;min-${i}: 0`
  };
}
var ag = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Bs(t, e) {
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
  var a = ag(), s = h(a);
  B(() => de(s, "d", r[e.name])), x(t, a);
}
var sg = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function ys(t, e) {
  Mt(e, !0);
  let r = J(e, "slim", 3, !1), a = /* @__PURE__ */ ee(null);
  mn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${e.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const f = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * f}px) scale(${1 - 0.1 * f})`;
      }
    };
  }
  var o = sg();
  let l;
  var i = h(o);
  us(i, () => e.children), pn(o, (c) => w(a, c), () => n(a)), Xt(o, (c) => Zt?.(c)), B(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), de(o, "aria-label", e.label);
  }), V("keydown", o, function(...c) {
    ll?.apply(this, c);
  }), ar(1, o, () => s, () => ({ duration: 240 })), ar(2, o, () => s, () => ({ duration: 120 })), x(t, o), Et();
}
Lt(["keydown"]);
var og = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function lg(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ ee(!1);
  const a = /* @__PURE__ */ N(() => Fc(e.size) / 100);
  function s(b) {
    const m = ts(e.size, b);
    m !== null && e.onzoom(m);
  }
  function o(b) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    m && (b.preventDefault(), b.stopPropagation(), s(m));
  }
  var l = og();
  let i, c;
  var u = h(l), d = h(u);
  Bs(d, { name: "smaller" });
  var v = p(u, 2), f = p(h(v), 4), g = p(v, 2), y = h(g);
  Bs(y, { name: "larger" }), B(
    (b, m) => {
      i = Ue(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Ot(l, "", c, { "--at": n(a) }), u.disabled = b, de(f, "aria-valuetext", `${e.size ?? ""} pixels tall`), Ir(f, n(a) * 100), g.disabled = m;
    },
    [
      () => ts(e.size, -1) === null,
      () => ts(e.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", f, (b) => e.onzoom(Dc(b.currentTarget.valueAsNumber))), V("keydown", f, o), V("pointerdown", f, () => w(r, !0)), V("pointerup", f, () => w(r, !1)), Nt("pointercancel", f, () => w(r, !1)), V("change", f, () => w(r, !1)), V("click", g, () => s(1)), x(t, l), Et();
}
Lt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ga = (t, e = yt, r = yt, a = yt, s) => {
  let o = /* @__PURE__ */ os(() => Wo(s?.(), !1));
  var l = ug(), i = h(l);
  Bs(i, {
    get name() {
      return e();
    }
  }), B(() => {
    de(l, "aria-label", r()), l.disabled = n(o);
  }), V("click", l, function(...c) {
    a()?.apply(this, c);
  }), x(t, l);
}, Vl = (t, e = yt, r = yt, a = yt, s = yt) => {
  var o = hg();
  ft(o, 21, r, (l) => l.value, (l, i) => {
    var c = fg();
    let u;
    var d = h(c);
    B(() => {
      u = Ue(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), de(c, "aria-checked", n(i).value === a()), D(d, n(i).label);
    }), V("click", c, () => s()(n(i).value)), x(l, c);
  }), B(() => de(o, "aria-label", e())), x(t, o);
};
var ig = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), cg = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), ug = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), dg = /* @__PURE__ */ T("<!> <!> <!>", 1), fg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), hg = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), vg = /* @__PURE__ */ T('<button class="out svelte-cmxzsd">Sign out</button>'), gg = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), pg = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), mg = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), _g = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), bg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), wg = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), yg = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), xg = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Xl = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), kg = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Sg = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Mg = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Eg = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), Tg = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Ag = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Rg = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), zg = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Pg(t, e) {
  Mt(e, !0);
  const r = (te, we = yt, Re = yt, P = yt, Q) => {
    let Y = /* @__PURE__ */ os(() => Wo(Q?.(), 0));
    var ae = cg();
    let Se;
    var ye = h(ae);
    Bs(ye, {
      get name() {
        return Re();
      }
    });
    var ve = p(ye, 2);
    {
      var ke = (Oe) => {
        var He = ig(), Ge = h(He);
        B(() => D(Ge, n(Y))), x(Oe, He);
      };
      Z(ve, (Oe) => {
        n(Y) && Oe(ke);
      });
    }
    B(() => {
      Se = Ue(ae, 1, "tool svelte-cmxzsd", null, Se, { on: n(se) === we() }), de(ae, "aria-label", P()), de(ae, "aria-expanded", n(se) === we());
    }), V("click", ae, (Oe) => ze(we(), Oe)), x(te, ae);
  }, a = (te) => {
    var we = dg(), Re = Je(we);
    r(Re, () => "stacks", () => "stacks", () => "Stacks");
    var P = p(Re, 2);
    r(P, () => "zoom", () => "zoom", () => "Zoom");
    var Q = p(P, 2);
    ga(Q, () => n(ge) === "dark" ? "sun" : "moon", () => n(ge) === "dark" ? "White background" : "Black background", () => () => w(ge, cl(n(ge) === "dark" ? "light" : "dark"), !0)), x(te, we);
  };
  let s = J(e, "facets", 3, null), o = J(e, "filters", 19, () => ({})), l = J(e, "sort", 3, "newest"), i = J(e, "dates", 3, null), c = J(e, "stacking", 19, () => ({ on: !1, level: null })), u = J(e, "total", 3, null), d = J(e, "tiles", 3, null), v = J(e, "stacked", 3, null), f = J(e, "loading", 3, !1), g = J(e, "day", 3, null), y = J(e, "selecting", 3, !1), b = J(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = J(e, "onfilter", 3, () => {
  }), k = J(e, "onsort", 3, () => {
  }), S = J(e, "ondates", 3, () => {
  }), R = J(e, "onstack", 3, () => {
  }), O = J(e, "onzoom", 3, () => {
  }), L = J(e, "onclear", 3, () => {
  }), A = J(e, "onday", 3, () => {
  }), I = J(e, "onleaveday", 3, () => {
  }), H = J(e, "onselecting", 3, () => {
  }), q = J(e, "oncopy", 3, () => {
  }), z = J(e, "onstackthese", 3, null), W = J(e, "fixing", 3, !1), U = J(
    e,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), se = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), ne = /* @__PURE__ */ ee(0), De = null, le = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(Pt(il()));
  const X = /* @__PURE__ */ N(() => d() ?? u()), Ne = /* @__PURE__ */ N(() => c().on ? v() ?? 0 : 0), pe = /* @__PURE__ */ N(() => zc(s(), o())), ce = /* @__PURE__ */ N(() => Pc(n(pe), o())), Me = /* @__PURE__ */ N(() => y() && !g()), $ = (te, we) => `${dt(te)} ${te === 1 ? we : we + "s"}`, he = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, _e = /* @__PURE__ */ N(() => s()?.sorts ?? []), Ee = /* @__PURE__ */ N(() => n(_e).flatMap((te, we) => we % 2 ? [] : [
    {
      name: he[te.value] ?? te.label,
      ways: n(_e).slice(we, we + 2)
    }
  ])), Te = /* @__PURE__ */ N(() => n(Ee).find(({ ways: te }) => te.some((we) => we.value === l()))), xe = /* @__PURE__ */ N(() => n(_e).find((te) => te.value === l())?.label ?? "");
  function $e(te) {
    m()(te.dimension, o()[te.dimension].filter((we) => we !== te.value));
  }
  function ze(te, we) {
    De = we.currentTarget;
    const { left: Re, width: P } = De.getBoundingClientRect();
    w(ne, Re + P / 2), w(se, n(se) === te ? "" : te, !0);
  }
  function je(te) {
    te.key !== "Escape" || !n(se) || (w(se, ""), De?.focus({ preventScroll: !0 }));
  }
  function re(te) {
    !n(se) || te.target.closest(".popover, .pill") || (te.preventDefault(), te.stopPropagation(), w(se, ""));
  }
  Ct(() => {
    g()?.day, n(Me), w(se, "");
  }), Ct(() => document.documentElement.style.setProperty("--rail", n(se) ? "hidden" : "visible"));
  const Ae = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const te = document.documentElement.style, we = new ResizeObserver(() => te.setProperty("--header-h", `calc(${n(le).offsetHeight}px - var(--header-top))`));
    we.observe(n(le));
    for (const [Re, P] of Object.entries(Ae)) te.setProperty(Re, P);
    return () => {
      we.disconnect();
      for (const Re in Ae) te.removeProperty(Re);
    };
  });
  var Ve = zg();
  Nt("keydown", nn, je), Nt("click", nn, re, !0);
  var et = Je(Ve), Ze = h(et);
  let Be;
  var tt = h(Ze), be = p(Ze, 2), Ie = h(be), qe = p(be, 2);
  {
    var at = (te) => {
      var we = vg();
      V("click", we, () => U()()), x(te, we);
    };
    Z(qe, (te) => {
      U() && !g() && te(at);
    });
  }
  var Xe = p(qe, 2);
  {
    var We = (te) => {
      var we = pg();
      ft(we, 21, () => n(ce), (Re) => Re.dimension + " " + Re.value, (Re, P) => {
        var Q = gg(), Y = h(Q), ae = h(Y);
        B(() => {
          de(Q, "aria-label", `Remove ${n(P).title ?? ""}: ${n(P).label ?? ""}`), D(ae, n(P).label);
        }), V("click", Q, () => $e(n(P))), x(Re, Q);
      }), x(te, we);
    };
    Z(Xe, (te) => {
      n(ce).length && !g() && te(We);
    });
  }
  pn(et, (te) => w(le, te), () => n(le));
  var st = p(et, 2);
  let Tt;
  var xt = h(st);
  {
    var kt = (te) => {
      var we = xg(), Re = Je(we);
      ga(Re, () => "close", () => "Stop selecting", () => () => H()(!1));
      var P = p(Re, 2), Q = h(P);
      {
        var Y = (ve) => {
          var ke = _g(), Oe = Je(ke), He = h(Oe), Ge = p(Oe, 2);
          {
            var Qe = (Ye) => {
              var it = mg(), mt = h(it);
              B((St) => D(mt, St), [() => $(b().stacks, "stack")]), x(Ye, it);
            };
            Z(Ge, (Ye) => {
              b().stacks && Ye(Qe);
            });
          }
          B((Ye) => D(He, Ye), [() => $(b().photos, "photo")]), x(ve, ke);
        }, ae = (ve) => {
          var ke = bg();
          x(ve, ke);
        };
        Z(Q, (ve) => {
          b().photos ? ve(Y) : ve(ae, -1);
        });
      }
      var Se = p(P, 2);
      {
        var ye = (ve) => {
          var ke = yg(), Oe = Je(ke), He = p(Oe, 2);
          {
            var Ge = (Qe) => {
              var Ye = wg();
              B(() => Ye.disabled = W()), V("click", Ye, () => z()()), x(Qe, Ye);
            };
            Z(He, (Qe) => {
              z() && Qe(Ge);
            });
          }
          V("click", Oe, () => q()()), x(ve, ke);
        };
        Z(Se, (ve) => {
          b().photos && ve(ye);
        });
      }
      x(te, we);
    }, ot = (te) => {
      var we = Xl(), Re = Je(we);
      ga(Re, () => "close", () => "Back to all photos", () => () => I()());
      var P = p(Re, 2);
      ga(P, () => "back", () => "Previous day", () => () => A()(g().previous), () => !g().previous);
      var Q = p(P, 2);
      ga(Q, () => "next", () => "Next day", () => () => A()(g().next), () => !g().next);
      var Y = p(Q, 2);
      a(Y), x(te, we);
    }, At = (te) => {
      var we = Xl(), Re = Je(we);
      r(Re, () => "filters", () => "filter", () => "Filters", () => n(ce).length);
      var P = p(Re, 2);
      r(P, () => "sort", () => "sort", () => "Sort");
      var Q = p(P, 2);
      a(Q);
      var Y = p(Q, 2);
      ga(Y, () => "select", () => "Select", () => () => H()(!0)), x(te, we);
    };
    Z(xt, (te) => {
      n(Me) ? te(kt) : g() ? te(ot, 1) : te(At, -1);
    });
  }
  Xt(st, (te) => Zt?.(te));
  var ut = p(st, 2);
  {
    var j = (te) => {
      ys(te, {
        label: "Filters",
        get from() {
          return n(ne);
        },
        children: (we, Re) => {
          var P = Sg(), Q = Je(P), Y = p(h(Q), 2);
          {
            var ae = (ve) => {
              var ke = kg(), Oe = Je(ke), He = h(Oe), Ge = p(Oe, 2);
              B((Qe) => D(He, Qe), [
                () => n(X) === null ? "" : $(n(X), "photo")
              ]), V("click", Ge, () => L()()), x(ve, ke);
            };
            Z(Y, (ve) => {
              n(ce).length && ve(ae);
            });
          }
          var Se = p(Q, 2), ye = h(Se);
          Rc(ye, {
            get dimensions() {
              return n(pe);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), x(we, P);
        },
        $$slots: { default: !0 }
      });
    }, K = (te) => {
      ys(te, {
        label: "Sort",
        get from() {
          return n(ne);
        },
        children: (we, Re) => {
          var P = Ag(), Q = p(Je(P), 2), Y = h(Q);
          ft(Y, 21, () => n(Ee), (ke) => ke.name, (ke, Oe) => {
            var He = Mg();
            let Ge;
            var Qe = h(He), Ye = h(Qe);
            B(() => {
              Ge = Ue(He, 1, "item svelte-cmxzsd", null, Ge, { on: n(Oe) === n(Te) }), de(He, "aria-checked", n(Oe) === n(Te)), D(Ye, n(Oe).name);
            }), V("click", He, () => n(Oe) !== n(Te) && k()(n(Oe).ways[0].value)), x(ke, He);
          });
          var ae = p(Y, 2);
          {
            var Se = (ke) => {
              var Oe = Eg(), He = h(Oe);
              Vl(He, () => "Order", () => n(Te).ways, l, k), x(ke, Oe);
            };
            Z(ae, (ke) => {
              n(Te) && ke(Se);
            });
          }
          var ye = p(ae, 2);
          {
            var ve = (ke) => {
              var Oe = Tg(), He = p(h(Oe), 2);
              Vl(He, () => "Dates", () => al, i, S), ar(3, Oe, () => rg, () => ({ duration: 200 })), x(ke, Oe);
            };
            Z(ye, (ke) => {
              i() !== null && ke(ve);
            });
          }
          x(we, P);
        },
        $$slots: { default: !0 }
      });
    }, fe = (te) => {
      ys(te, {
        label: "Stacks",
        get from() {
          return n(ne);
        },
        children: (we, Re) => {
          var P = Rg(), Q = h(P);
          {
            let Y = /* @__PURE__ */ N(() => s()?.stacking), ae = /* @__PURE__ */ N(() => !f() && u() !== null && u() === d());
            Cc(Q, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Y);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(ae);
              },
              get onstack() {
                return R();
              }
            });
          }
          x(we, P);
        },
        $$slots: { default: !0 }
      });
    }, Pe = (te) => {
      ys(te, {
        label: "Zoom",
        get from() {
          return n(ne);
        },
        slim: !0,
        children: (we, Re) => {
          lg(we, {
            get size() {
              return e.size;
            },
            get onzoom() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Z(ut, (te) => {
      n(se) === "filters" ? te(j) : n(se) === "sort" ? te(K, 1) : n(se) === "stacks" ? te(fe, 2) : n(se) === "zoom" && te(Pe, 3);
    });
  }
  B(
    (te, we) => {
      de(Ze, "aria-busy", f()), Be = Ue(Ze, 1, "svelte-cmxzsd", null, Be, { loading: f() }), D(tt, te), D(Ie, we), Tt = Ue(st, 1, "glass pill svelte-cmxzsd", null, Tt, { picking: n(Me) });
    },
    [
      () => g() ? Ar(g().day, "short") : n(X) === null ? "…" : $(n(X), "photo"),
      () => [
        g() ? n(X) !== null && $(n(X), "photo") : n(xe),
        n(Ne) > 0 && $(n(Ne), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(t, Ve), Et();
}
Lt(["click"]);
const Cg = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Zl = "That photo is no longer in the library.", Jl = "The file for that photo is not where it should be.", Lg = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Zl,
  "/api/reveal 404": Zl,
  "/api/reveal 403": Jl,
  "/api/reveal 409": Jl
};
function Og(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Cg.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Lg[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Ng(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Ig(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Ng } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = Fg(t), f = t.clientWidth / r.width / v, g = t.clientHeight / r.height / v, y = e.left + e.width * u, b = e.top + e.height * d, m = r.left + r.width * u, k = r.top + r.height * d, S = (y - m) * f, R = (b - k) * g, O = e.width / r.width, L = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (A, I) => {
      var H = I * S, q = I * R, z = A + I * O, W = A + I * L;
      return `transform: ${c} translate(${H}px, ${q}px) scale(${z}, ${W});`;
    }
  };
}
function Fg(t) {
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
function Dg(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function jg(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Bg(t) {
  return { action: "remove", photos: [t.s] };
}
function qg(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Hg(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Yg = 25;
function Ql(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Xs(o) * r;
    s + Vt + l > e && (a.push([]), s = -Vt), a.at(-1).push(l), s += Vt + l;
  }
  return a;
}
function $l(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(Xs)));
  const o = (d) => {
    const v = Ql(t, e, d).length;
    return v * d + Vt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Yg && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Ql(t, e, a), i = (d) => d.reduce((v, f) => v + f, 0) + Vt * (d.length - 1), c = (e - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Vt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const y = {
        x: Math.round(f),
        y: Math.round(u + v * (a + Vt)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + Vt, y;
    });
  });
}
function ei(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Ug(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const uo = [768, 1536], Kg = 0.9, On = globalThis.document?.documentElement.dataset.hosted !== void 0, Yo = (t, e = On) => e ? `/p/384/${t}` : `/t/${t}.webp`, Wg = (t, e = On) => e ? `/p/160/${t}` : `/t/${t}.webp`, Uo = (t, e = On) => e && uo.find((r) => t * Kg <= r) || uo[uo.length - 1], gl = (t, e = 1 / 0, r = On) => r ? `/p/${Uo(e, r)}/${t}` : `/d/${t}.webp`, fo = (t) => {
  var e = Gg();
  x(t, e);
};
var Gg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Vg = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Xg = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Zg = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), Jg = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Qg = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), $g = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), ep = /* @__PURE__ */ T("<div><!> <!></div>"), tp = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), np = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), rp = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), ap = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), sp = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), op = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function lp(t, e) {
  Mt(e, !0);
  const r = (ue, Fe = yt, Ke = yt) => {
    var gt = Vg(), Wt = Je(gt), Gt = p(Wt, 2);
    let Fn;
    B(
      (sr, Lr, br) => {
        de(Wt, "src", sr), de(Gt, "src", Lr), de(Gt, "decoding", n(X) >= 0 ? "sync" : "async"), Fn = Ue(Gt, 1, "svelte-5g1i2z", null, Fn, br);
      },
      [
        () => Yo(Fe().s),
        () => gl(Fe().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n(se).has(Fe().id) })
      ]
    ), Nt("load", Gt, () => w(se, new Set(n(se)).add(Fe().id), !0)), x(ue, gt);
  };
  let a = J(e, "frames", 19, () => []), s = J(e, "cover", 3, null), o = J(e, "origin", 3, null), l = J(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(e, "caption", 3, async () => null), c = J(e, "onsameday", 3, null), u = J(e, "name", 3, null), d = J(e, "onfix", 3, () => {
  }), v = J(e, "fixing", 3, !1), f = J(e, "still", 3, !1), g = J(e, "back", 3, !1), y = J(e, "forward", 3, !1), b = J(e, "onstep", 3, () => {
  }), m = J(e, "onreveal", 3, null), k = J(e, "onclose", 3, () => {
  }), S = /* @__PURE__ */ ee(Pt(document.documentElement.clientWidth)), R = /* @__PURE__ */ ee(Pt(document.documentElement.clientHeight));
  const O = 84, L = 44, A = /* @__PURE__ */ N(() => n(S) < 640), I = /* @__PURE__ */ N(() => n(A) ? 64 : 28), H = /* @__PURE__ */ N(() => n(A) ? 12 : 72), q = /* @__PURE__ */ N(() => a().length > 1), z = /* @__PURE__ */ N(() => n(q) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ N(() => a().findIndex((ue) => ue.id === s()));
  let U = /* @__PURE__ */ ee(null), se = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set()));
  const ne = /* @__PURE__ */ N(() => Math.max(0, n(S) - n(H) * 2)), De = /* @__PURE__ */ N(() => Math.max(0, n(R) - n(I) - O)), le = /* @__PURE__ */ N(() => $l(a(), n(ne), n(De)));
  let ge = /* @__PURE__ */ ee(null);
  const X = /* @__PURE__ */ N(() => Ug(a(), n(ge))), Ne = /* @__PURE__ */ N(() => n(le).map((ue, Fe) => Fe === n(X) ? $l([a()[Fe]], n(ne), n(De))[0] : ue)), pe = /* @__PURE__ */ N(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ N(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(W))]);
  function Me(ue, Fe, Ke) {
    const gt = ue.id === s() || Ke === n(X) ? o() : l().get(ue.id);
    return gt ? ei(
      {
        x: gt.left - n(H),
        y: gt.top - n(he) - n(I),
        w: gt.width,
        h: gt.height
      },
      Fe
    ) : null;
  }
  let $ = window.scrollY, he = /* @__PURE__ */ ee(0);
  Ct(() => {
    o(), $ = window.scrollY;
  });
  let _e = /* @__PURE__ */ ee(null);
  const Ee = /* @__PURE__ */ N(() => n(ce)?.id);
  Ct(() => {
    const ue = n(Ee);
    let Fe = !0;
    const Ke = setTimeout(
      async () => {
        const gt = await i()(ue);
        Fe && w(_e, gt, !0);
      },
      90
    );
    return () => {
      Fe = !1, clearTimeout(Ke);
    };
  });
  const Te = 220, xe = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ze = /* @__PURE__ */ ee(null), je = null, re = 0;
  const Ae = (ue) => n(U)?.querySelectorAll(".frame")[ue];
  function Ve() {
    je?.cancel(), je = null, w(ze, null);
  }
  async function et(ue, Fe) {
    const Ke = n(U).querySelector(".frames").getBoundingClientRect(), gt = Ae(ue).getBoundingClientRect();
    if (Ve(), w(ge, Fe, !0), $e() || (w(ze, a()[ue].id, !0), await Br(), !n(
      U
      // closed meanwhile
    ))) return;
    const Wt = {
      x: gt.left - Ke.left,
      y: gt.top - Ke.top,
      w: gt.width,
      h: gt.height
    }, Gt = Ae(ue)?.animate({ transform: [ei(Wt, n(Ne)[ue]) ?? "none", "none"] }, {
      duration: Te,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Gt) return Ve();
    je = Gt, Gt.onfinish = () => je === Gt && Ve();
  }
  let Ze = !1;
  function Be(ue, Fe) {
    n(st) || (Ze = Fe, et(ue, { id: a()[ue].id, at: ue }), n(U).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ue = n(X);
    await et(ue, null), Ze && n(U) && Ae(ue)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function be(ue) {
    const Fe = n(X) + ue;
    Fe < 0 || Fe >= a().length || (Ve(), w(ge, { id: a()[Fe].id, at: Fe }, !0));
  }
  Ct(() => {
    n(X), a().length < 2 && w(ge, null), Br().then(() => {
      document.activeElement === document.body && n(U)?.focus({ preventScroll: !0 });
    });
  });
  const Ie = 1600;
  let qe = /* @__PURE__ */ ee(!1), at = 0;
  function Xe() {
    w(qe, !1), clearTimeout(at), at = setTimeout(() => w(qe, !0), Ie);
  }
  const We = 220;
  let st = /* @__PURE__ */ ee(!1), Tt = 0;
  function xt() {
    n(st) || (Ve(), w(he, window.scrollY - $), w(st, !0), Tt = setTimeout(k(), We));
  }
  function kt(ue, Fe = !1) {
    if (n(st)) return;
    if (n(X) < 0) {
      b()(ue, Fe);
      return;
    }
    const Ke = performance.now();
    Fe && Ke - re < xe || (re = Ke, be(ue));
  }
  function ot(ue) {
    const Fe = [...n(U).querySelectorAll("button:not(:disabled)")].filter((Wt) => Wt.checkVisibility({ visibilityProperty: !0 })), Ke = Fe.indexOf(document.activeElement), gt = Ke >= 0 || document.activeElement === n(U);
    (ue.shiftKey ? Ke > 0 : gt && Ke < Fe.length - 1) || (ue.preventDefault(), Fe.at(ue.shiftKey ? -1 : 0)?.focus());
  }
  function At(ue) {
    if (!(ue.altKey || ue.ctrlKey || ue.metaKey)) {
      if (ue.key === "Tab") {
        ot(ue);
        return;
      }
      if (ue.key === "Escape") {
        n(X) >= 0 && !n(st) ? tt() : xt();
        return;
      }
      if ((ue.key === "Enter" || ue.key === " ") && ue.target === n(U)) {
        if (ue.preventDefault(), ue.repeat || !n(q)) return;
        n(X) >= 0 ? tt() : Be(Math.max(0, n(W)), !1);
        return;
      }
      ue.key !== "ArrowLeft" && ue.key !== "ArrowRight" || (ue.preventDefault(), kt(ue.key === "ArrowLeft" ? -1 : 1, ue.repeat));
    }
  }
  function ut(ue) {
    ue.button !== 0 || !n(U).contains(ue.target) || ue.target.closest(".frame, .lane, .actions") || xt();
  }
  mn(() => (n(U)?.focus(), Xe(), () => {
    je?.cancel(), clearTimeout(at), clearTimeout(Tt);
  }));
  var j = op();
  Nt("keydown", nn, At), Nt("pointerdown", nn, ut), Nt("pointermove", nn, Xe);
  let K;
  Ot(j, "", {}, { "--leave": "220ms" });
  var fe = h(j);
  let Pe, te;
  ft(fe, 31, a, (ue) => ue.id, (ue, Fe, Ke) => {
    var gt = ep();
    let Wt, Gt;
    var Fn = h(gt);
    {
      var sr = (fn) => {
        var hn = Xg(), _n = h(hn);
        r(_n, () => n(Fe), () => n(Ne)[n(Ke)]), B(() => de(hn, "aria-label", n(Ke) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(W) ? ", the cover" : ""}`)), V("click", hn, (Pn) => n(Ke) === n(X) ? tt() : Be(n(Ke), Pn.detail === 0)), x(fn, hn);
      }, Lr = (fn) => {
        var hn = Zg(), _n = h(hn);
        r(_n, () => n(Fe), () => n(Ne)[n(Ke)]), x(fn, hn);
      };
      Z(Fn, (fn) => {
        n(q) ? fn(sr) : fn(Lr, -1);
      });
    }
    var br = p(Fn, 2);
    {
      var ia = (fn) => {
        var hn = $g();
        let _n;
        var Pn = h(hn);
        {
          var or = (Zn) => {
            var wt = Jg(), Dn = h(wt);
            fo(Dn), x(Zn, wt);
          }, Oa = (Zn) => {
            var wt = Qg(), Dn = h(wt);
            fo(Dn), V("click", wt, () => d()("cover", n(Fe))), x(Zn, wt);
          };
          Z(Pn, (Zn) => {
            n(Ke) === n(W) ? Zn(or) : Zn(Oa, -1);
          });
        }
        var ca = p(Pn, 2);
        B(() => _n = Ue(hn, 1, "tools svelte-5g1i2z", null, _n, {
          small: n(Ne)[n(Ke)].w < 264,
          tiny: n(Ne)[n(Ke)].w < 130
        })), V("click", ca, () => d()("remove", n(Fe))), x(fn, hn);
      };
      Z(br, (fn) => {
        n(q) && u() && fn(ia);
      });
    }
    B(
      (fn, hn) => {
        Wt = Ue(gt, 1, "frame svelte-5g1i2z", null, Wt, fn), Gt = Ot(gt, "", Gt, hn);
      },
      [
        () => ({
          cover: n(Ke) === n(W),
          large: n(Ke) === n(X),
          top: n(Fe).id === n(ze),
          flies: n(Ke) === n(W) || l().has(n(Fe).id) || n(st) && n(Ke) === n(X)
        }),
        () => ({
          left: `${n(Ne)[n(Ke)].x ?? ""}px`,
          top: `${n(Ne)[n(Ke)].y ?? ""}px`,
          width: `${n(Ne)[n(Ke)].w ?? ""}px`,
          height: `${n(Ne)[n(Ke)].h ?? ""}px`,
          "--flight": Me(n(Fe), n(Ne)[n(Ke)], n(Ke))
        })
      ]
    ), Rd(gt, () => Ig, () => ({ duration: n(X) >= 0 || $e() ? 0 : 220 })), x(ue, gt);
  });
  var we = p(fe, 2);
  let Re;
  var P = h(we);
  {
    var Q = (ue) => {
      var Fe = tp(), Ke = h(Fe);
      B(() => D(Ke, n(pe))), x(ue, Fe);
    };
    Z(P, (ue) => {
      n(q) && ue(Q);
    });
  }
  var Y = p(P, 2), ae = h(Y), Se = p(Y, 2);
  {
    var ye = (ue) => {
      var Fe = np(), Ke = Je(Fe);
      let gt;
      var Wt = h(Ke);
      fo(Wt);
      var Gt = p(Wt, 1, !0), Fn = p(Ke, 2), sr = h(Fn);
      B(() => {
        gt = Ue(Ke, 1, "crown svelte-5g1i2z", null, gt, { on: n(X) === n(W) }), de(Ke, "aria-disabled", n(X) === n(W)), D(Gt, n(X) === n(W) ? "Cover" : "Make cover"), D(sr, n(A) ? "Take out" : "Take out of stack");
      }), V("click", Ke, () => n(X) !== n(W) && d()("cover", n(ce))), V("click", Fn, () => d()("remove", n(ce))), x(ue, Fe);
    }, ve = (ue) => {
      var Fe = rp(), Ke = p(h(Fe)), gt = h(Ke);
      B(
        (Wt) => {
          Fe.disabled = !n(_e)?.day, D(gt, Wt);
        },
        [() => n(_e)?.day ? dt(n(_e).count) : ""]
      ), V("click", Fe, () => c()(s())), x(ue, Fe);
    };
    Z(Se, (ue) => {
      n(X) >= 0 && u() ? ue(ye) : c() && ue(ve, 1);
    });
  }
  var ke = p(Se, 2);
  {
    var Oe = (ue) => {
      var Fe = ap();
      B(() => de(Fe, "title", n(q) && n(X) < 0 ? "Show the cover in its folder" : null)), V("click", Fe, () => m()(n(ce))), x(ue, Fe);
    };
    Z(ke, (ue) => {
      m() && !(n(A) && n(X) >= 0) && ue(Oe);
    });
  }
  var He = p(ke, 2);
  {
    var Ge = (ue) => {
      var Fe = sp(), Ke = h(Fe);
      B(() => D(Ke, n(q) ? "Reset stack" : "Put back in stack")), V("click", Fe, () => d()("reset")), x(ue, Fe);
    }, Qe = /* @__PURE__ */ N(() => n(X) < 0 && u() && (n(q) || Hg(u())));
    Z(He, (ue) => {
      n(Qe) && ue(Ge);
    });
  }
  Xt(we, (ue) => Zt?.(ue));
  var Ye = p(we, 2);
  let it, mt;
  var St = h(Ye);
  Xt(St, (ue) => Zt?.(ue));
  var Rt = p(Ye, 2);
  let qt, Jt;
  var Ht = h(Rt);
  Xt(Ht, (ue) => Zt?.(ue));
  var me = p(Rt, 2);
  let It;
  var rn = h(me);
  Xt(rn, (ue) => Zt?.(ue)), pn(j, (ue) => w(U, ue), () => n(U)), B(
    (ue) => {
      K = Ue(j, 1, "glass pane svelte-5g1i2z", null, K, {
        resting: n(qe),
        leaving: n(st),
        still: f(),
        fixing: v()
      }), de(j, "aria-label", n(z)), Pe = Ue(fe, 1, "frames svelte-5g1i2z", null, Pe, { one: n(X) >= 0, moving: n(ze) !== null }), te = Ot(fe, "", te, { inset: `${n(I) ?? ""}px ${n(H) ?? ""}px 84px` }), Re = Ue(we, 1, "glass actions svelte-5g1i2z", null, Re, { narrow: n(A) }), D(ae, ue), it = Ue(Ye, 1, "lane svelte-5g1i2z", null, it, { narrow: n(A) }), mt = Ot(Ye, "", mt, {
        width: "44px",
        left: `${(n(A) ? n(H) : (n(H) - L) / 2) ?? ""}px`
      }), de(St, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(St, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), St.disabled = n(X) >= 0 ? n(X) === 0 : !g(), qt = Ue(Rt, 1, "lane svelte-5g1i2z", null, qt, { narrow: n(A) }), Jt = Ot(Rt, "", Jt, {
        width: "44px",
        right: `${(n(A) ? n(H) : (n(H) - L) / 2) ?? ""}px`
      }), de(Ht, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(Ht, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), Ht.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !y(), It = Ot(me, "", It, {
        width: "44px",
        right: `${(n(A) ? n(H) : (n(H) - L) / 2) ?? ""}px`
      }), de(rn, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(_e)?.day ? Ar(n(_e).day, n(A) ? "short" : "long") : ""
    ]
  ), V("click", St, () => kt(-1)), V("click", Ht, () => kt(1)), V("click", rn, xt), qr(j, "clientWidth", (ue) => w(S, ue)), qr(j, "clientHeight", (ue) => w(R, ue)), x(t, j), Et();
}
Lt(["click"]);
var ip = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), cp = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), up = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), dp = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function fp(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await Bt.probe(), !0);
    } catch (f) {
      w(s, String(f), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = dp(), i = h(l), c = h(i), u = p(i, 2);
  {
    var d = (f) => {
      var g = ip(), y = h(g);
      B(() => D(y, n(s))), x(f, g);
    }, v = (f) => {
      var g = Wn(), y = Je(g);
      {
        var b = (k) => {
          var S = cp(), R = h(S);
          B(
            (O) => D(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, m = (k) => {
          var S = up(), R = h(S), O = h(R), L = p(R, 2), A = h(L);
          B(
            (I) => {
              D(O, I), D(A, n(r).command);
            },
            [() => dt(n(r).worklist)]
          ), x(k, S);
        };
        Z(y, (k) => {
          n(r).worklist === 0 ? k(b) : k(m, -1);
        });
      }
      x(f, g);
    };
    Z(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  B(() => {
    i.disabled = n(a), D(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), x(t, l), Et();
}
Lt(["click"]);
var hp = /* @__PURE__ */ T("<button> </button>"), vp = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), gp = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), pp = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), mp = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), _p = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), bp = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), wp = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), yp = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), xp = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function kp(t, e) {
  Mt(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null);
  const c = /* @__PURE__ */ N(() => n(a)?.state === "running"), u = /* @__PURE__ */ N(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ N(() => n(a)?.steps.find(($) => $.state === "failed"));
  Ct(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const $ = await Bt.rebuildStatus();
      w(a, $, !0), w(o, null), $.state === "done" && $.started_at !== n(i) && (w(i, $.started_at, !0), e.oncomplete?.());
    } catch ($) {
      w(o, String($), !0);
    }
  }
  mn(() => {
    v();
  }), Ct(() => {
    if (!n(c)) return;
    const $ = setInterval(v, 700);
    return () => clearInterval($);
  });
  async function f() {
    w(s, !0), w(o, null);
    try {
      w(a, await Bt.rebuild(), !0);
    } catch ($) {
      w(o, String($), !0);
    }
  }
  var g = xp(), y = Je(g), b = h(y), m = h(b), k = p(b, 2);
  {
    var S = ($) => {
      var he = hp();
      let _e;
      var Ee = h(he);
      B(() => {
        _e = Ue(he, 1, "link svelte-1xjbga", null, _e, { bad: n(a).state === "failed" }), D(Ee, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", he, () => w(s, !0)), x($, he);
    };
    Z(k, ($) => {
      n(a) && n(a).state !== "idle" && $(S);
    });
  }
  var R = p(y, 2), O = h(R), L = h(O), A = h(L), I = p(L, 2);
  {
    var H = ($) => {
      var he = vp(), _e = h(he);
      B(() => D(_e, n(o))), x($, he);
    };
    Z(I, ($) => {
      n(o) && $(H);
    });
  }
  var q = p(I, 2), z = h(q);
  {
    var W = ($) => {
      var he = cn();
      B(() => D(he, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x($, he);
    }, U = ($) => {
      var he = cn("The grid now matches your rules.");
      x($, he);
    }, se = ($) => {
      var he = cn("This can take a few minutes. You can close this and it carries on.");
      x($, he);
    };
    Z(z, ($) => {
      n(a)?.state === "failed" ? $(W) : n(a)?.state === "done" ? $(U, 1) : n(c) && $(se, 2);
    });
  }
  var ne = p(q, 2);
  {
    var De = ($) => {
      var he = gp(), _e = h(he);
      B(() => D(_e, n(a).error)), x($, he);
    };
    Z(ne, ($) => {
      n(a)?.state === "failed" && $(De);
    });
  }
  var le = p(ne, 2);
  ft(le, 21, () => n(a)?.steps ?? [], $n, ($, he) => {
    var _e = wp(), Ee = h(_e), Te = h(Ee), xe = h(Te);
    {
      var $e = (Ie) => {
        var qe = pp();
        x(Ie, qe);
      }, ze = (Ie) => {
        var qe = mp();
        x(Ie, qe);
      }, je = (Ie) => {
        var qe = _p();
        B(() => de(qe, "r", n(he).state === "running" ? 4 : 2)), x(Ie, qe);
      };
      Z(xe, (Ie) => {
        n(he).state === "done" ? Ie($e) : n(he).state === "failed" ? Ie(ze, 1) : Ie(je, -1);
      });
    }
    var re = p(Ee, 2), Ae = h(re), Ve = p(Ae), et = h(Ve), Ze = p(re, 2), Be = h(Ze), tt = p(Ze, 2);
    {
      var be = (Ie) => {
        var qe = bp(), at = p(h(qe), 2), Xe = h(at);
        B(
          (We) => {
            qe.open = n(he).state === "failed", D(Xe, We);
          },
          [() => n(he).log.join(`
`)]
        ), x(Ie, qe);
      };
      Z(tt, (Ie) => {
        n(he).log.length && Ie(be);
      });
    }
    B(() => {
      Ue(_e, 1, el(n(he).state), "svelte-1xjbga"), D(Ae, r[n(he).name] ?? n(he).name), D(et, `, ${n(he).state ?? ""}`), D(Be, n(he).seconds === null ? "" : n(he).seconds + " s");
    }), x($, _e);
  });
  var ge = p(le, 2);
  {
    var X = ($) => {
      var he = yp(), _e = p(h(he), 6), Ee = h(_e);
      B(() => D(Ee, `python -m photolib.restore_state ${n(u) ?? ""}`)), x($, he);
    };
    Z(ge, ($) => {
      n(u) && $(X);
    });
  }
  var Ne = p(ge, 2), pe = h(Ne), ce = h(pe), Me = p(pe, 2);
  Ii(Me), pn(R, ($) => w(l, $), () => n(l)), B(() => {
    b.disabled = n(c), D(m, n(c) ? "Applying…" : "Apply to grid"), D(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), D(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", b, f), Nt("close", R, () => w(s, !1)), V("click", R, ($) => $.target === n(l) && w(s, !1)), V("click", Me, () => w(s, !1)), x(t, g), Et();
}
Lt(["click"]);
var Sp = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ti = /* @__PURE__ */ T("<option> </option>"), Mp = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Ep = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Tp(t, e) {
  Mt(e, !0);
  let r = J(e, "candidate", 3, null), a = J(e, "saving", 3, !1), s = J(e, "counts", 3, null), o = J(e, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ N(() => r() ? i[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ N(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ N(() => (r()?.decision ?? "exclude") === "exclude"), y = /* @__PURE__ */ N(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, L = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const A = `${dt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${L})`;
    return O > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function b(O, L) {
    const A = { ...r(), [O]: L };
    if (O === "column") {
      const I = i[L] ?? ["="];
      I.includes(A.op) || (A.op = I[0]), A.value = d.has(L) ? 0 : "";
    }
    O === "op" && L === "is null" && (A.value = null), O === "value" && d.has(A.column) && (A.value = Number(L) || 0), e.onedit(A);
  }
  var m = Wn(), k = Je(m);
  {
    var S = (O) => {
      var L = Sp(), A = h(L), I = h(A), H = p(A, 2);
      B((q) => D(I, `Showing ${q ?? ""}.`), [() => Fs(r()).toLowerCase()]), V("click", H, function(...q) {
        e.onclear?.apply(this, q);
      }), x(O, L);
    }, R = (O) => {
      var L = Ep(), A = h(L), I = h(A), H = h(I);
      H.value = H.__value = "exclude";
      var q = p(H);
      q.value = q.__value = "include";
      var z;
      _s(I);
      var W = p(I, 2);
      ft(W, 21, () => l, $n, (ze, je) => {
        var re = ti(), Ae = h(re), Ve = {};
        B(() => {
          D(Ae, c[n(je)]), Ve !== (Ve = n(je)) && (re.value = (re.__value = n(je)) ?? "");
        }), x(ze, re);
      });
      var U;
      _s(W);
      var se = p(W, 2);
      ft(se, 21, () => n(v), $n, (ze, je) => {
        var re = ti(), Ae = h(re), Ve = {};
        B(() => {
          D(Ae, u[n(je)]), Ve !== (Ve = n(je)) && (re.value = (re.__value = n(je)) ?? "");
        }), x(ze, re);
      });
      var ne;
      _s(se);
      var De = p(se, 2);
      {
        var le = (ze) => {
          var je = Mp();
          B(() => Ir(je, r().value ?? "")), V("input", je, (re) => b("value", re.currentTarget.value)), x(ze, je);
        };
        Z(De, (ze) => {
          n(f) && ze(le);
        });
      }
      var ge = p(De, 2), X = h(ge);
      X.value = X.__value = "end";
      var Ne = p(X);
      Ne.value = Ne.__value = "0";
      var pe;
      _s(ge);
      var ce = p(A, 2), Me = h(ce), $ = h(Me), he = h($), _e = p($, 2), Ee = h(_e), Te = p(Me, 2), xe = h(Te), $e = p(Te, 2);
      B(
        (ze, je, re) => {
          z !== (z = r().decision ?? "exclude") && (I.value = (I.__value = r().decision ?? "exclude") ?? "", Ja(I, r().decision ?? "exclude")), U !== (U = r().column) && (W.value = (W.__value = r().column) ?? "", Ja(W, r().column)), ne !== (ne = r().op) && (se.value = (se.__value = r().op) ?? "", Ja(se, r().op)), pe !== (pe = ze) && (ge.value = (ge.__value = ze) ?? "", Ja(ge, ze)), D(he, n(y)), de(_e, "title", je), D(Ee, re), Te.disabled = a(), D(xe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Xh(r()),
          () => Fs(r())
        ]
      ), V("change", I, (ze) => b("decision", ze.currentTarget.value)), V("change", W, (ze) => b("column", ze.currentTarget.value)), V("change", se, (ze) => b("op", ze.currentTarget.value)), V("change", ge, (ze) => b("at", ze.currentTarget.value)), V("click", Te, function(...ze) {
        e.onconfirm?.apply(this, ze);
      }), V("click", $e, function(...ze) {
        e.onclear?.apply(this, ze);
      }), x(O, L);
    };
    Z(k, (O) => {
      r() && e.screen.rule === !1 ? O(S) : r() && O(R, 1);
    });
  }
  x(t, m), Et();
}
Lt(["click", "change", "input"]);
var Ap = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), Rp = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), zp = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Pp = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Cp(t, e) {
  Mt(e, !0);
  let r = J(e, "rules", 19, () => []), a = J(e, "unmatched", 3, null), s = J(e, "busy", 3, !1);
  var o = Pp(), l = h(o), i = p(h(l));
  {
    var c = (b) => {
      var m = Ap(), k = h(m);
      B(() => D(k, r().length)), x(b, m);
    };
    Z(i, (b) => {
      r().length && b(c);
    });
  }
  var u = p(l, 2), d = h(u), v = p(u, 2), f = h(v);
  ft(f, 19, r, (b) => b.id, (b, m, k) => {
    var S = Rp(), R = h(S), O = h(R), L = p(R, 2), A = h(L), I = p(L, 2);
    let H;
    var q = h(I), z = p(I, 2), W = h(z), U = p(z, 2), se = h(U), ne = p(se, 2), De = p(ne, 2);
    B(
      (le, ge, X) => {
        D(O, n(k) + 1), de(L, "title", n(m).predicate), D(A, le), H = Ue(I, 1, "dec svelte-aof9c2", null, H, { exclude: n(m).decision === "exclude" }), D(q, n(m).decision === "exclude" ? "Exclude" : "Keep"), D(W, `${ge ?? ""} files · ${X ?? ""}`), se.disabled = s() || n(k) === 0, de(se, "aria-label", `Move rule ${n(k) + 1} up`), ne.disabled = s() || n(k) === r().length - 1, de(ne, "aria-label", `Move rule ${n(k) + 1} down`), De.disabled = s(), de(De, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Fs(n(m).term),
        () => dt(n(m).paths),
        () => In(n(m).bytes)
      ]
    ), V("click", se, () => e.onmove(n(m), n(k) - 1)), V("click", ne, () => e.onmove(n(m), n(k) + 1)), V("click", De, () => e.ondelete(n(m))), x(b, S);
  });
  var g = p(f, 2);
  {
    var y = (b) => {
      var m = zp(), k = p(h(m), 6), S = h(k);
      B((R, O) => D(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => dt(a().paths),
        () => In(a().bytes)
      ]), x(b, m);
    };
    Z(g, (b) => {
      a() && b(y);
    });
  }
  B(() => D(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(t, o), Et();
}
Lt(["click"]);
function qs(t) {
  return t.k ?? t.s;
}
function pa(t) {
  const e = t.m ?? [t];
  return {
    key: qs(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function Lp(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Op(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function Op(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function ni(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function ho(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function Np(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Ip(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${jc(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function jc(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Fp(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Ip(t) + `
` + r;
}
function Dp() {
  let t = [], e = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, y = la) {
      (!(u === a && d === s && f === o && g === l && y === i) || c[0] !== t[0] || c.length < r) && (e = [], r = 0, a = u, s = d, o = f, l = g, i = y), t = c, !(a <= 0) && (r = qo(e, t, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = xn(e, c, c);
      return u ? Er(t, e[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => e.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => e[Bc(e, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = xn(e, c, c);
      if (!u) return -1;
      const d = e[u[0]];
      return (d.top < c ? e[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => jp({ rows: e, items: t, width: a, look: s }, c, u, d, v)
  };
}
function Bc(t, e) {
  let r = 0, a = t.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    t[s].to <= e ? r = s + 1 : a = s;
  }
  return r;
}
function jp({ rows: t, items: e, width: r, look: a }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Bc(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, m(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, m(t[d].top + l));
  else return null;
  const f = Hr(t[d], e, r, a)[s - t[d].from], g = i ?? f.x + f.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: g };
  const y = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: Hr(t[v], e, r, a).reduce(
    (k, S) => y(S) < y(k) ? S : k
  ).index, goal: g };
  function m(k) {
    return xn(t, k, k)[0];
  }
}
function Bp(t, e, r, a = null) {
  const s = [];
  if (t.forEach(({ day: b, top: m }, k) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: m, end: Math.max(m, Math.min(e, t[k + 1]?.top ?? e)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((b) => b.year === a) ?? s[0] : null, f = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((b) => {
    const m = { year: b.year, y: g, tall: u + (b === v ? 12 * c : 0), slots: Array(12).fill(null) }, k = b === v ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      m.slots[O] = { ...S, y: g + c + O * k, tall: k };
    }
    return g += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function vo({ rungs: t }, e) {
  const a = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var qp = /* @__PURE__ */ T("<b> </b>"), Hp = /* @__PURE__ */ T("<div><span> </span> <!></div>"), Yp = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function Up(t, e) {
  Mt(e, !0);
  let r = J(e, "months", 19, () => []), a = J(e, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ee(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ee(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ee(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ee(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ N(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ N(() => Bp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ N(() => n(f).rungs), y = /* @__PURE__ */ N(() => n(i) === null || !n(g).length ? null : vo(n(f), n(i))), b = /* @__PURE__ */ N(() => {
    const W = Array.from({ length: 12 }, (U, se) => Vd(`2001-${String(se + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? W.reverse() : W;
  });
  Ct(() => {
    const W = n(o)?.slice(0, 4);
    if (n(c) || !W) return;
    const U = setTimeout(() => w(d, W, !0), s);
    return () => clearTimeout(U);
  });
  let m = null;
  Ct(() => {
    a() || !r().length || (m = null, $t(S));
  });
  function k({ day: W, top: U }) {
    window.scrollTo(0, U), m = { day: W, y: window.scrollY }, S();
  }
  function S() {
    m?.y !== window.scrollY && (m = null);
    const W = m ? m.day : e.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, W, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Ct(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function O(W) {
    W.button !== 0 || !n(g).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), w(c, !0), w(i, R(W), !0), k(vo(n(f), n(i))));
  }
  function L(W) {
    const U = n(i);
    w(i, R(W), !0), n(c) && n(i) !== U && k(vo(n(f), n(i)));
  }
  function A(W) {
    w(c, !1), w(i, null), W.pointerType !== "mouse" && w(u, !1);
  }
  function I() {
    n(c) || (w(u, !1), w(i, null));
  }
  var H = Yp();
  let q, z;
  ft(H, 21, () => r().length > 1 ? n(g) : [], (W) => W.year, (W, U) => {
    const se = /* @__PURE__ */ N(() => n(o)?.startsWith(n(U).year));
    var ne = Hp();
    let De, le;
    var ge = h(ne);
    let X;
    var Ne = h(ge), pe = p(ge, 2);
    ft(pe, 17, () => n(U).slots, $n, (ce, Me, $) => {
      var he = qp();
      let _e;
      Ot(he, "", {}, { "--slot": $ + 1 });
      var Ee = h(he);
      B(
        (Te) => {
          _e = Ue(he, 1, "svelte-13u5rpl", null, _e, Te), D(Ee, n(Me) ? n(b)[$] : "");
        },
        [
          () => ({
            none: !n(Me),
            here: n(se) && n(Me)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Me) && n(Me).day === n(y)?.day
          })
        ]
      ), x(ce, he);
    }), B(
      (ce, Me) => {
        De = Ue(ne, 1, "rung svelte-13u5rpl", null, De, { open: n(f).named && n(U).year === n(d) }), le = Ot(ne, "", le, { "--y": `${n(U).y ?? ""}px` }), X = Ue(ge, 1, "svelte-13u5rpl", null, X, ce), D(Ne, Me);
      },
      [
        () => ({
          here: n(se),
          aim: n(y)?.day.startsWith(n(U).year)
        }),
        () => n(U).year.slice(2)
      ]
    ), x(W, ne);
  }), B(() => {
    q = Ue(H, 1, "edge svelte-13u5rpl", null, q, { using: n(u) }), de(H, "hidden", a()), z = Ot(H, "", z, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Nt("pointerenter", H, () => w(u, !0)), V("pointerdown", H, O), V("pointermove", H, L), V("pointerup", H, A), Nt("pointercancel", H, A), Nt("pointerleave", H, I), qr(H, "clientHeight", (W) => w(l, W)), x(t, H), Et();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const Kp = 1.35, Wp = 1.55, Gp = 1.1, Vp = 25, Xp = 15;
function Zp({ size: t, speed: e }, r, a, s = !1) {
  const o = s ? Vp : Xp, l = a / 1e3, i = Math.log(t / r), c = (e + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (e - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function ri(t, e, r = null) {
  const a = e > t, s = (i, c) => a ? i / c : c / i, o = hl.filter((i) => s(i, t) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, t) <= (r ? Wp : Kp));
  return r ? l.find((i) => s(r(i), r(t)) >= Gp) ?? l.at(-1) ?? null : l.filter((i) => s(e, i) >= 1).at(-1) ?? l[0] ?? null;
}
const ai = (t, e, r) => Math.log(t / e) / Math.log(r / e);
function Jp(t, e) {
  if (!t) return 1;
  const r = Math.min(1, Math.max(0, (t < 0 ? 1 - e : e) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Qp({ middle: t, y: e, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, e - t));
}
function $p(t, e, r, a) {
  const s = (b, m) => {
    const k = b.rows[m];
    return Hr(k, b.items, b.width, b.look).map(({ index: S, x: R, w: O, dy: L }) => ({
      index: S,
      x: R,
      y: k.top + L,
      w: O,
      h: k.height - L,
      top: k.top
    }));
  }, o = xn(t.rows, ...r), l = xn(e.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: u, ofB: d } = t1(t.rows, e.rows, i, c, t.middle, r[1] - r[0]), v = [], f = ({ x: b, w: m }) => b + m <= 0 || b >= t.width, g = (b, [m, k]) => b.top + b.height >= m && b.top <= k;
  for (const [b, m] of u) {
    if (!g(t.rows[b], r) && !g(e.rows[m], a)) continue;
    const k = s(t, b), S = s(e, m), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), L = (A, I) => A[I - A[0].index];
    for (const A of k) {
      const { index: I } = A, H = I >= R && I <= O, q = I < R ? R : O, z = H ? L(S, I) : si(A, L(k, q), L(S, q));
      v.push({ index: I, a: A, b: z, only: H ? 0 : -1, fade: H || f(z) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: I } = A;
      if (I >= R && I <= O) continue;
      const H = I < R ? R : O, q = si(A, L(S, H), L(k, H));
      v.push({ index: I, a: q, b: A, only: 1, fade: f(q) ? 0 : 1 });
    }
  }
  const y = (b, m, k, S, R) => {
    const [O, L] = Hs(b.rows, i, c);
    for (let A = O; A <= L; A++) {
      if (S.has(A) || !g(b.rows[A], k)) continue;
      const I = n1(b, m, S, A);
      for (const H of s(b, A)) {
        const q = I(H);
        v.push({ index: H.index, a: R < 0 ? H : q, b: R < 0 ? q : H, only: R, fade: R });
      }
    }
  };
  return y(t, e, r, u, -1), y(e, t, a, d, 1), v;
}
function Hs(t, e, r) {
  const a = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(e), a(r - 1)];
}
function e1(t, e, r) {
  let [a] = Hs(t, e, r), s = 0;
  for (; t[a] && t[a].from < r; a++)
    s += (Math.min(r, t[a].to) - Math.max(e, t[a].from)) * Math.log(t[a].height);
  return Math.exp(s / (r - e));
}
function t1(t, e, r, a, s = 0, o = 1 / 0) {
  const [l, i] = Hs(t, r, a), [c, u] = Hs(e, r, a), d = [];
  for (let g = l, y = c; g <= i && y <= u; ) {
    const b = Math.min(t[g].to, e[y].to) - Math.max(t[g].from, e[y].from), m = Math.abs(t[g].top + t[g].height / 2 - s);
    b > 0 && d.push({ i: g, j: y, worth: b / (1 + 2 * m / o) }), t[g].to < e[y].to ? g++ : y++;
  }
  d.sort((g, y) => y.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const { i: g, j: y } of d)
    v.has(g) || f.has(y) || (v.set(g, y), f.set(y, g));
  return { ofA: v, ofB: f };
}
function si(t, e, r) {
  const a = r.h / e.h, o = t.x > e.x ? r.x + r.w + (t.x - e.x - e.w) * a : r.x + (t.x - e.x) * a, l = r.top;
  return { x: o, y: l + (t.y - t.top) * a, w: t.w * a, h: t.h * a, top: l };
}
function n1(t, e, r, a) {
  const s = e.size / t.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; t.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(t.rows[g]), there: o(e.rows[r.get(g)]) };
    return null;
  }, i = o(t.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: e.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const Qr = 256, oi = Qr * Qr / 2, ma = 256, r1 = 128, a1 = 64, li = 2, s1 = 2, o1 = 5e3, l1 = 8, i1 = 16, c1 = 4, u1 = 5, ii = 1, ci = [4, 4, 4, 4, 3, 2], go = 21, d1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, f1 = 12, h1 = `#version 300 es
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
}`, v1 = `#version 300 es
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
function ui(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function di(t, e, { x: r, y: a, w: s, h: o }) {
  return Nc(t, e, s, o).map(({ rest: l }) => {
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
function g1(t, e, r, a, s) {
  const o = s ? r - e * (1 + ii) : e * ii;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function p1(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, h1], [t.FRAGMENT_SHADER, v1]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function m1(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? p1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, y = !1, b = !1;
  a.useProgram(o);
  const m = (be) => a.getUniformLocation(o, be), k = m("size"), S = m("from"), R = m("to"), O = m("turn"), L = m("spread"), A = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, A);
  for (const be of ci.keys())
    a.enableVertexAttribArray(be), a.vertexAttribDivisor(be, 1);
  a.enable(a.BLEND);
  const I = [];
  let H = 0, q = !1, z = 0, W = 0;
  function U() {
    for (; !b && !y && !q && H < li && H + I.length < li + s1; ) {
      const be = e.next(a1);
      if (!be.length) break;
      for (const Ie of be) d.add(Ie);
      ne(be);
    }
    b || H || I.length || (v.size && !y && !W && z < l1 && (W = setTimeout(se, o1 * 2 ** Math.min(z++, 4))), e.idle());
  }
  function se() {
    clearTimeout(W), W = 0, q = !1;
    for (const be of v) d.delete(be);
    v.clear(), U();
  }
  async function ne(be) {
    H++;
    try {
      const Ie = await fetch("/g?s=" + be.join("."));
      if (!Ie.ok) throw new Error(String(Ie.status));
      const qe = new Uint8Array(await Ie.arrayBuffer()), at = be.filter((Xe, We) => qe[We] === 1);
      at.length && (I.push({ hashes: at, data: qe.subarray(be.length) }), z = 0), be.forEach((Xe, We) => qe[We] === 1 || v.add(Xe));
    } catch {
      for (const Ie of be) v.add(Ie);
      q = !0;
    }
    H--, !b && (I.length && ge(), U());
  }
  const De = [];
  let le = 0;
  function ge() {
    !le && !b && (le = requestAnimationFrame(X));
  }
  function X() {
    if (le = 0, b) return;
    for (; De.length && a.getSyncParameter(De[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(De.shift());
    const be = performance.now() + 2;
    let Ie = !1;
    for (; I.length && !y && De.length < c1 && performance.now() < be; ) {
      const qe = I[0], at = g % ma;
      if (at === 0 && !Ne()) break;
      const Xe = Math.min(i1, qe.hashes.length, ma - at);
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
        qe.data.subarray(0, Xe * oi)
      );
      for (const We of qe.hashes.splice(0, Xe))
        u.set(We, g++), _e.has(We) && (Ee = !0);
      qe.data = qe.data.subarray(Xe * oi), qe.hashes.length || I.shift(), De.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ie = !0;
    }
    y && (I.length = 0), Ie && e.arrived(), I.length && ge(), U();
  }
  function Ne() {
    if (f.length >= r1)
      return y = !0, !1;
    const be = a.createTexture();
    return a.bindTexture(i, be), a.texStorage3D(i, 1, l, Qr, Qr, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(be), y = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(be), !0);
  }
  let pe = 0, ce = 0, Me = 0, $ = 0, he = !0;
  const _e = /* @__PURE__ */ new Set();
  let Ee = !1, Te = "";
  function xe() {
    const be = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (be === Te && !he) return !1;
    Te = be;
    const { rim: Ie, ink: qe, drops: at, shine: Xe, dim: We } = d1[Te];
    return a.uniform1f(m("px"), $), a.uniform4fv(m("rim"), Ie), a.uniform3fv(m("shadow"), qe), a.uniform3fv(m("drops"), at), a.uniform1f(m("shine"), Xe), a.uniform1f(m("dim"), We), !0;
  }
  function $e(be, Ie, qe) {
    Ie === ce && be === Me && qe === $ || (ce = Ie, Me = be, $ = qe, r.width = Math.round(be * qe), r.height = Math.round(Ie * qe), r.style.width = be + "px", r.style.height = Ie + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), he = !0);
  }
  function ze({ rows: be, items: Ie, width: qe, look: at, top: Xe, upward: We, vh: st, whole: Tt, between: xt }) {
    if (b || qe <= 0) return;
    const kt = window.devicePixelRatio || 1, ot = Math.min(st * u1, Math.ceil(Tt), Math.floor(c / kt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(qe, ot, kt), xe() && (he = !0);
    const At = g1(Xe, st, ce, Tt, We), ut = Xe - pe < st * (We ? 2 : 0.25) && pe > 0 || pe + ce - Xe - st < st * (We ? 0.25 : 2) && pe + ce < Tt;
    if (!he && (!ut || At === pe)) return;
    he = !1, pe = At, r.style.transform = "translateY(" + pe + "px)", _e.clear(), Ee = !1;
    const j = [], K = xt(pe, pe + ce);
    for (let Pe = K ? K[0] : 0; K && Pe <= K[1]; Pe++) {
      const { top: te, height: we } = be[Pe];
      for (const { index: Re, x: P, w: Q, dy: Y } of Hr(be[Pe], Ie, qe, at)) {
        const ae = { x: P, y: te + Y, w: Q, h: we - Y };
        j.push({ index: Re, a: ae, b: ae, fade: 0 });
      }
    }
    const fe = je(j, Ie, at, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, A), a.bufferData(a.ARRAY_BUFFER, fe.data, a.STREAM_DRAW), re(fe);
  }
  function je(be, Ie, qe, at, Xe) {
    const We = $, st = [[], []];
    let Tt = 0;
    const xt = (ut, j, K, fe, Pe, te, we) => {
      let Re = u.get(ut.s);
      Re === void 0 && (_e.add(ut.s), Re = u.get(j.s), ut = j);
      const P = Re === void 0 ? 0 : Math.floor(Re / ma), [Q, Y] = ui(ut, fe.w, fe.h), [ae, Se] = fe === Pe ? [Q, Y] : ui(ut, Pe.w, Pe.h), ye = st[we ? 0 : 1][Math.max(0, te)] ??= /* @__PURE__ */ new Map();
      let ve = ye.get(P);
      ve || ye.set(P, ve = []), ve.push(
        fe.x * We,
        (fe.y - at) * We,
        fe.w * We,
        fe.h * We,
        Pe.x * We,
        (Pe.y - Xe) * We,
        Pe.w * We,
        Pe.h * We,
        Q,
        Y,
        ae,
        Se,
        Re === void 0 ? -1 : Re % ma,
        (te < 0 ? 3 : 5) * We,
        te,
        we,
        K[0],
        K[1],
        K[2],
        Math.min(fe.shown ?? fe.h, fe.h) * We,
        Math.min(Pe.shown ?? Pe.h, Pe.h) * We
      ), Tt++;
    };
    for (const { index: ut, a: j, b: K, fade: fe } of be) {
      const Pe = Ie[ut], te = u.has(Pe.s) ? [0, 0, 0] : e.colour(Pe);
      if (!te) {
        _e.add(Pe.s);
        continue;
      }
      const we = Ho(qe, Pe);
      if (xt(Pe, Pe, te, j, K, we.length ? 0 : -1, fe), !we.length) continue;
      const Re = di(qe, we.length, j), P = j === K ? Re : di(qe, we.length, K);
      we.forEach((Q, Y) => xt(Q, Pe, te, Re[Y], P[Y], Y + 1, fe));
    }
    for (const ut of st) ut.reverse();
    const kt = new Float32Array(Tt * go);
    let ot = 0;
    for (const ut of st.flat())
      for (const j of ut?.values() ?? [])
        kt.set(j, ot), ot += j.length;
    const At = st.map(
      (ut) => ut.filter(Boolean).map(
        (j) => [...j].map(([K, fe]) => ({ texture: K, floats: fe.length }))
      )
    );
    return { data: kt, passes: At };
  }
  function re({ passes: be }) {
    let Ie = 0;
    for (const qe of be)
      for (const at of qe) {
        qe.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, f1 * $), Ae(Ie, at.reduce((Xe, { floats: We }) => Xe + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, 0);
        for (const { texture: Xe, floats: We } of at)
          a.bindTexture(i, f[Xe] ?? null), Ae(Ie, We), Ie += We;
      }
  }
  function Ae(be, Ie) {
    let qe = be * 4;
    ci.forEach((at, Xe) => {
      a.vertexAttribPointer(Xe, at, a.FLOAT, !1, go * 4, qe), qe += at * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ie / go);
  }
  const Ve = a.createBuffer();
  let et = null;
  function Ze(be, Ie, qe, { width: at, top: Xe, vh: We }) {
    if (b) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(at, Math.max(ce, We), st), (Xe < pe || Xe + We > pe + ce) && (pe = Xe < pe ? Xe : Xe + We - ce, r.style.transform = "translateY(" + pe + "px)"), xe(), he = !0, a.bindBuffer(a.ARRAY_BUFFER, Ve), (et?.near !== be.near || Ee) && (_e.clear(), Ee = !1, et = { near: be.near, set: je(be.near, be.items, be.look, ...be.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ie[0] + Xe - pe) * st), a.uniform1f(R, (Ie[1] + Xe - pe) * st), a.uniform1f(O, qe), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ce - Xe - We) * st), r.width, Math.ceil(We * st) + 1), re(et.set), a.disable(a.SCISSOR_TEST);
  }
  function Be() {
    et = null, a.uniform1f(S, 0), a.uniform1f(O, 0), he = !0;
  }
  function tt() {
    b = !0, clearTimeout(W), cancelAnimationFrame(le), I.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    b || (tt(), e.lost());
  }), t.prepend(r), {
    paint: ze,
    glide: Ze,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Be,
    /** Whether a photograph's picture is here to draw. */
    has: (be) => u.has(be),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (be) => d.has(be),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      z = 0, q ? se() : U();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      he = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Ee && (he = !0), Ee;
    },
    destroy() {
      tt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const fi = 2500, _1 = 6e4, hi = 2, b1 = 200, vi = 0.5, w1 = 2, y1 = 2, x1 = 3e3, k1 = 4, gi = 1, po = 2, pi = 4, S1 = 3e7, mo = 1.2, _o = 110, M1 = 40, E1 = 2200, mi = 120, T1 = 450, A1 = 4, Tn = /* @__PURE__ */ new WeakMap();
function R1(t) {
  return Tn.get(t).photo.getBoundingClientRect();
}
function z1(t) {
  const { cards: e } = Tn.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function P1(t, e, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, y = r.beside ?? !1, b = r.tall ?? la, m = ka(b), k = 0, S = null, R = null, O = null, L = null, A = !1, I = !1, H = 0, q = 0, z = 0, W = r.onState || (() => {
  }), U = !0, se = 0, ne = !1, De = !1, le = !1;
  function ge(_) {
    if (H <= 0) return;
    const E = s.length, C = me ? me.began : m;
    if (v = qo(s, a, v, H, _, f, g, y, C), s.length > E) {
      const F = s[s.length - 1];
      k = F.top + F.height + Vt;
      for (const G of s.slice(E)) o.push(...io(G, a, H, f));
    }
    Ne();
  }
  function X() {
    if (R === null || A || H <= 0 || v >= R) return 0;
    const _ = s.length ? v / s.length : Math.max(1, H / m), E = s.length ? k / s.length : m + Vt, C = Math.round((R - v) / _ * E);
    return Math.max(0, Math.min(C, S1 - k));
  }
  function Ne() {
    t.style.height = k + X() + "px", e.style.top = Math.max(0, k - 1) + "px";
  }
  function pe() {
    return window.scrollY - t.offsetTop;
  }
  function ce(_) {
    for (const G of [c, i])
      for (let ie = G.length - 1; ie >= 0; ie--)
        if (G[ie].classList.contains("stacked") === _) return G.splice(ie, 1)[0];
    const E = document.createElement("div");
    E.className = _ ? "tile stacked" : "tile", E.tabIndex = -1;
    const C = document.createElement("div");
    C.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => E.classList.add("loaded")), F.addEventListener("error", () => E.classList.add("missing")), C.appendChild(F), E.appendChild(C), Tn.set(E, { img: F, photo: C, cards: [], frames: [], sharp: null, edge: 0, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function Me(_, E, C = !1) {
    const F = Tn.get(E);
    for (const G of [F.img, ...F.cards.map((ie) => ie.firstChild)])
      G.complete || G.removeAttribute("src");
    if (je(F), F.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(_), F.kept = C && !E.contains(document.activeElement), F.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function $(_) {
    const E = Tn.get(_);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((F) => F.firstChild.complete) && _.classList.add("dealt");
  }
  function he(_, E) {
    const C = Tn.get(_);
    for (; C.cards.length < E; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const G = document.createElement("img");
      G.decoding = "async", G.draggable = !1, G.fetchPriority = "low", G.addEventListener("load", () => {
        F.classList.add("in"), $(_);
      }), G.addEventListener("error", () => $(_)), F.appendChild(G), _.insertBefore(F, _.firstChild), F.style.setProperty("--deep", String(C.cards.length + 1)), C.cards.push(F);
    }
    C.tally || (C.tally = document.createElement("span"), C.tally.className = "tally-chip", C.tally.textContent = "0", C.photo.appendChild(C.tally));
  }
  function _e(_, E, C, F, G) {
    const ie = Tn.get(_);
    C.length && he(_, C.length), _.classList.remove("dealt"), ie.frames = C, ie.w = F, ie.h = G;
    for (const Ce of ie.cards)
      Ce.hidden || (Ce.hidden = !0, Ce.className = "print");
    ie.tally && (ie.tally.firstChild.data = String(E.n));
  }
  function Ee(_, E) {
    const C = Nc(f, _.frames.length, _.w, _.h);
    _.frames.forEach((F, G) => {
      const ie = _.cards[G];
      ie.dataset.id = String(F.id), ie.className = E ? "print" : "print prompt", ie.style.setProperty("--rest", re(C[G].rest)), ie.style.setProperty("--open", re(C[G].open)), ie.hidden = !1, ie.firstChild.src = Wg(F.s);
    });
  }
  const Te = /* @__PURE__ */ new Set();
  let xe = 0;
  function $e(_ = pe()) {
    if (!r.sharp || !U || me || Be >= mo) return;
    const E = window.innerHeight, C = [];
    for (const [F, G] of l) {
      const ie = Tn.get(G), Ce = a[F];
      if (!ie.sharp && (Te.has(Ce.s) || !mv(Ce, ie.w, ie.h, devicePixelRatio))) continue;
      const rt = Math.max(ie.w, ie.h) * devicePixelRatio;
      ie.sharp && Uo(rt) > ie.edge && je(ie);
      const nt = Math.abs(ie.y + ie.h / 2 - _ - E / 2) - ie.h / 2;
      ie.sharp && nt > E * 1.5 ? je(ie) : !ie.sharp && nt < E && C.push({ el: G, item: Ce, away: nt, long: rt });
    }
    C.sort((F, G) => F.away - G.away);
    for (const { el: F, item: G, long: ie } of C.slice(0, A1 - xe))
      ze(Tn.get(F), G.s, ie);
  }
  async function ze(_, E, C) {
    const F = new Image();
    _.sharp = F, _.edge = Uo(C), F.alt = "", F.draggable = !1, F.src = gl(E, C), xe++;
    try {
      await F.decode(), _.sharp === F && _.img.after(F);
    } catch {
      _.sharp === F && (_.sharp = null, Te.add(E));
    }
    xe--, $e();
  }
  function je(_) {
    _.sharp && (_.sharp.remove(), _.sharp.complete || _.sharp.removeAttribute("src"), _.sharp = null);
  }
  const re = ({ y: _, s: E }) => `translateY(${_.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Ae = 0;
  function Ve(_ = pe()) {
    if (clearTimeout(Ae), Ae = 0, f === "plain" || !U) return;
    const E = window.innerHeight, C = _ - E / 2, F = xn(s, C, C + E * 2);
    if (F)
      for (let G = s[F[0]].from; G < s[F[1]].to; G++) {
        const ie = Tn.get(l.get(G));
        if (!ie || ie.asked || (ie.asked = !0, !ie.frames.length)) continue;
        const Ce = l.get(G).classList.contains("backed");
        Ee(ie, Be === 0 && !ie.kept && !Ce && ut.has(G));
      }
  }
  let et = 0, Ze = 0, Be = 0;
  function tt(_) {
    Be < mo ? (Ve(_), $e(_)) : (clearTimeout(Ae), Ae = setTimeout(() => {
      Be = 0, Ve(), $e();
    }, _o));
  }
  function be(_, E, C, F, G, ie) {
    let Ce = l.get(_);
    const rt = a[_];
    if (!Ce) {
      const nt = Ho(f, rt);
      Ce = ce(nt.length > 0), Ce.dataset.index = String(_);
      const ct = Tn.get(Ce).img;
      _e(Ce, rt, nt, F, G), ct.fetchPriority = ie ? "high" : "low", Ce.classList.remove("loaded", "missing"), ct.src = Yo(rt.s);
      const Ft = d?.has(rt.s) ?? !1;
      Ce.classList.toggle("backed", Ft), Ft || u.push(_), r.fill && r.fill(Ce, rt), Ce.isConnected || t.appendChild(Ce), l.set(_, Ce);
    }
    Tn.get(Ce).y = C, Ce.style.width = F + "px", Ce.style.height = G + "px", Ce.style.transform = "translate(" + E + "px," + C + "px)";
  }
  function Ie(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function qe(_, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (Tn.get(_).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function at() {
    z = 0;
    const _ = performance.now() + k1, E = [];
    for (const F of u) {
      const G = l.get(F);
      G && !G.classList.contains("loaded") && E.push(F);
    }
    E.sort((F, G) => Number(ut.has(G)) - Number(ut.has(F)));
    let C = 0;
    for (; C < E.length && performance.now() < _; ) {
      const F = E[C++];
      qe(l.get(F), a[F]);
    }
    u.length = 0;
    for (const F of E.slice(C)) u.push(F);
    u.length && (z = requestAnimationFrame(at));
  }
  const Xe = /* @__PURE__ */ new Map(), We = [];
  let st = "";
  function Tt(_, E) {
    const C = o.length ? xn(o, _ - E, _ + E * 2) : null, F = C ? C.join() : "";
    if (F !== st) {
      st = F;
      for (const [G, ie] of Xe)
        C && G >= C[0] && G <= C[1] || (Xe.delete(G), ie.remove(), We.push(ie));
      for (let G = C?.[0] ?? 0; C && G <= C[1]; G++) {
        if (Xe.has(G)) continue;
        const ie = o[G], Ce = We.pop() ?? r.makeHead();
        Ce.dataset.head = String(G), xt(Ce, ie), t.appendChild(Ce), Xe.set(G, Ce);
      }
    }
  }
  function xt(_, E) {
    _.style.width = E.w + "px", _.style.height = E.height + "px", _.style.transform = "translate(" + E.x + "px," + E.top + "px)", r.fillHead(_, E, ot(E.at));
  }
  function kt() {
    for (const _ of Xe.values())
      _.remove(), We.push(_);
    Xe.clear(), o.length = 0, st = "";
  }
  function ot(_) {
    const E = Er(a, _, g);
    let C = _ + 1;
    for (; C < a.length && Er(a, C, g) === E; ) C++;
    return a.slice(_, C);
  }
  let At = 0;
  const ut = /* @__PURE__ */ new Set();
  let j = 0, K = 0;
  function fe(_, E, C) {
    cancelAnimationFrame(j), j = 0;
    const F = C || !d ? 1 / 0 : performance.now() + y1, G = s[_[0]].from, ie = s[_[1]].to, Ce = [];
    for (const zt of l.keys()) (zt < G || zt >= ie) && Ce.push(zt);
    const rt = [];
    for (let zt = _[0]; zt <= _[1]; zt++) rt.push(zt);
    const nt = window.innerHeight, ct = (zt) => zt.top < E + nt && zt.top + zt.height > E, Ft = (zt) => ct(zt) ? 0 : zt.top < E === ne ? 1 : 2;
    rt.sort((zt, an) => Ft(s[zt]) - Ft(s[an]) || (ne ? an - zt : zt - an)), ut.clear();
    for (const zt of rt) {
      if (!ct(s[zt])) break;
      for (let an = s[zt].from; an < s[zt].to; an++) ut.add(an);
    }
    let jn = !1, qa = 0;
    const Kr = !we(E, nt);
    for (const zt of rt) {
      const an = s[zt];
      if (!(l.has(an.from) && l.has(an.to - 1))) {
        if (!(Kr && ct(an)) && F < 1 / 0 && (jn = qa++ >= w1 || performance.now() > F))
          break;
        for (let vs = an.from; vs < an.to && Ce.length; vs++) {
          const Ha = Ce.pop();
          Me(Ha, l.get(Ha), !0);
        }
        Pe(an, ct(an));
      }
    }
    for (const zt of c) zt.remove();
    for (i.push(...c.splice(0)); Ce.length && !(jn ||= performance.now() > F); ) {
      const zt = Ce.pop();
      Me(zt, l.get(zt));
    }
    jn && (j = requestAnimationFrame(() => te())), u.length && !z && (z = requestAnimationFrame(at));
  }
  function Pe(_, E) {
    for (const C of Hr(_, a, H, f))
      be(C.index, C.x, _.top + C.dy, C.w, _.height - C.dy, E);
  }
  function te(_ = !1) {
    if (!U || me) return;
    const E = window.innerHeight, C = window.scrollY, F = C - t.offsetTop, G = performance.now();
    if (C !== et) {
      ne = C > 0 && C < et;
      const ct = Math.max(1, G - Ze);
      Be += (Math.abs(C - et) / ct - Be) * (1 - Math.exp(-ct / M1)), et = se = C, Ze = G;
    } else G - Ze >= _o && (Be = 0);
    d?.paint({
      rows: s,
      items: a,
      width: H,
      look: f,
      top: F,
      upward: ne,
      vh: E,
      whole: k,
      between: (ct, Ft) => xn(s, ct, Ft)
    }), Tt(F, E);
    const ie = we(F, E), Ce = ie ? vi : ne ? po : gi, rt = ie ? vi : ne ? gi : po, nt = xn(s, F - E * Ce, F + E * (1 + rt));
    if (nt) {
      if (C !== At && (At = C, He = ne ? Math.max(0, s[nt[0]].from - b1) : s[nt[0]].from), clearTimeout(K), !_ && Be >= mo && ie) {
        clearTimeout(Ae), K = setTimeout(te, _o);
        return;
      }
      fe(nt, F, _), tt(F);
    }
  }
  function we(_, E) {
    const C = d && xn(s, _, _ + E);
    if (!C) return !1;
    const F = s[C[0]].from, G = s[C[1]].to;
    let ie = 0;
    for (let Ce = F; Ce < G; Ce++) d.has(a[Ce].s) || ie++;
    return ie <= (G - F) * 0.1;
  }
  function Re(_ = pe()) {
    return H <= 0 || !U ? !1 : k - (_ + window.innerHeight) < fi;
  }
  function P() {
    return r.readAhead && U && H > 0 && !A && a.length < _1;
  }
  function Q() {
    P() ? Se(!0) : d ? d.load() : Y();
  }
  function Y() {
    for (let _ = 0; _ < hi; _++) it();
  }
  let ae = Promise.resolve();
  function Se(_ = !1) {
    return I || A || le || (I = !0, ae = ve(_)), ae;
  }
  function ye(_) {
    typeof _.stacks == "number" ? (R = _.stacks, O = typeof _.total == "number" ? _.total : null, L = _.stacked ?? null) : typeof _.total == "number" && (R = _.total);
  }
  async function ve(_) {
    const E = q;
    let C = !1;
    W({ loading: !_, count: a.length, exhausted: A, total: R, tiles: O, stacked: L });
    try {
      do {
        const F = await r.fetchPage(S);
        if (E !== q) return;
        for (const G of F.photos) a.push(G);
        S = F.next, A = S === null, ye(F), ge(A), d?.spoil(), te(), d?.load(), W({ loading: !_, count: a.length, exhausted: A, total: R, tiles: O, stacked: L });
      } while (!A && Re());
    } catch (F) {
      C = !0, E === q && W({ error: String(F) });
    } finally {
      E === q && (I = !1, W({ loading: !1, count: a.length, exhausted: A, total: R, tiles: O, stacked: L }), C || Q());
    }
  }
  const ke = /* @__PURE__ */ new Set();
  let Oe = 0, He = 0;
  function Ge(_) {
    for (let E = 0; E < a.length; E++) {
      He >= a.length && (He = 0);
      const C = _(a[He]);
      if (C) return C;
      He++;
    }
    return null;
  }
  const Qe = () => Ge(({ s: _ }) => ke.has(_) || d?.has(_) ? null : _);
  function Ye(_) {
    const E = /* @__PURE__ */ new Set(), C = ({ s: ie }) => !E.has(ie) && !d.asked(ie), F = (ie) => C(ie) ? ie.s : null, G = (ie) => Ho(f, ie).find(C)?.s;
    for (const ie of [F, G])
      for (let Ce; E.size < _ && (Ce = Ge(ie)); ) E.add(Ce);
    return [...E];
  }
  async function it() {
    if (!r.readAhead || r.sparing || Oe >= hi) return;
    Oe++;
    let _ = 0;
    for (let E; U && !I && _ < 3 && (E = Qe()) !== null; ) {
      ke.add(E);
      try {
        await (await fetch(Yo(E), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, ke.delete(E), await new Promise((C) => setTimeout(C, 1e3));
      }
    }
    Oe--;
  }
  let mt = 0;
  function St() {
    U && (se = window.scrollY, !mt && (mt = requestAnimationFrame(() => {
      mt = 0;
      const _ = pe();
      te(), wt && Or(), Re(_) && Se();
    })));
  }
  let Rt = null;
  function qt() {
    const _ = xn(s, pe(), pe() + window.innerHeight), E = [];
    if (_)
      for (const C of s.slice(_[0], _[1] + 1))
        for (let F = C.from; F < C.to; F++)
          E.push({ id: a[F].id, at: F, offset: C.top - pe() });
    return E;
  }
  function Jt() {
    if (Rt?.y === window.scrollY) return [Rt.anchor];
    const _ = qt(), E = _.filter((C) => C.offset >= t.offsetTop);
    return E.length ? E : _;
  }
  function Ht(_, E = null) {
    _n(), It = null;
    const C = E ?? qt();
    for (const [Ce, rt] of Array.from(l)) Me(Ce, rt);
    s.length = 0, kt(), u.length = 0, v = 0, k = 0, d?.spoil();
    const F = C.find((Ce) => Ce.offset >= t.offsetTop) ?? C[0];
    let G = Rt && Rt.y === window.scrollY ? Rt.anchor : F;
    if (_) {
      _();
      const Ce = new Map(a.flatMap((nt, ct) => (nt.m ?? [nt]).map((Ft) => [Ft.id, ct]))), rt = C.filter((nt) => Ce.has(nt.id)).map((nt) => ({ ...nt, at: Ce.get(nt.id), by: Math.abs(Ce.get(nt.id) - nt.at) }));
      G = rt.reduce((nt, ct) => ct.by < nt.by ? ct : nt, rt[0]);
    }
    ge(A);
    const ie = G && s.find((Ce) => Ce.to > G.at);
    ie && window.scrollY > 0 ? (window.scrollTo(0, ie.top + t.offsetTop - G.offset), Rt = { anchor: G, y: window.scrollY }) : Rt = null, te(!0), r.laid?.(), Re() && Se();
  }
  let me = null, It = null;
  const rn = () => U && d !== null && we(pe(), window.innerHeight);
  function ue(_, E) {
    const C = _.rows.find((F) => F.to > E.at) ?? _.rows[_.rows.length - 1];
    return _.middle = E.at < 0 ? 0 : C.top + C.height / 2, _;
  }
  function Fe(_) {
    const E = -Gt(_), C = xn(_.rows, E, E + window.innerHeight) ?? [0, 0], { from: F } = _.rows[C[0]], { to: G } = _.rows[C[1]];
    return (ie) => e1(Ke(ie).rows, F, G);
  }
  function Ke(_) {
    let E = me.views.get(_);
    if (E) return E;
    E = _ === me.began ? { rows: s, packed: v } : { rows: [] }, E.packed ??= qo(E.rows, a, 0, H, A, f, g, y, _);
    const C = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: _, items: a, width: H, look: f, whole: C.top + C.height + Vt }), me.views.set(_, ue(E, me.anchor)), E;
  }
  function gt() {
    const _ = window.scrollY;
    if (!me && It?.y === _) return It.anchor;
    if (_ <= 0) return { at: -1, y: t.offsetTop };
    const E = (t.offsetTop + window.innerHeight) / 2, [C] = xn(s, pe() + E, pe() + E), F = (ie) => Math.abs(ie.x + ie.w / 2 - H / 2), { index: G } = Hr(s[C], a, H, f).reduce((ie, Ce) => F(Ce) < F(ie) ? Ce : ie);
    return { at: G, y: s[C].top + s[C].height / 2 - pe() };
  }
  function Wt(_) {
    const E = performance.now();
    if (!me) {
      const C = gt(), F = t.offsetTop;
      me = {
        began: m,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: C,
        size: m,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: F,
        foot: document.documentElement.scrollHeight - F - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(sr)
      }, me.a = Ke(m), clearTimeout(K), clearTimeout(Ae), cancelAnimationFrame(j);
    }
    me.dragged = E - me.since < mi, me.since = E, b = _, m = ka(_);
  }
  const Gt = (_) => Qp({
    middle: _.middle,
    y: me.anchor.y,
    whole: _.whole,
    head: me.head,
    foot: A ? me.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Fn(_) {
    const E = me.dragged && _ - me.since < mi;
    let C = E ? b : m;
    if (me.b && !E) {
      const { a: { size: F }, b: { size: G } } = me;
      if (C > Math.min(F, G) && C < Math.max(F, G)) {
        const ie = Fe(me.a);
        C = ai(ie(m), ie(F), ie(G)) < 0.5 ? F : G;
      }
    }
    for (Object.assign(me, Zp(me, C, Math.min(40, _ - me.then), E), { then: _ }); ; ) {
      if (!me.b) {
        const { size: G, a: ie } = me;
        if (G === ie.size) return 0;
        const Ce = G > ie.size ? Math.max(G, C) : Math.min(G, C), rt = ri(ie.size, Ce, E ? Fe(ie) : null);
        if (rt === null) return 0;
        me.b = Ke(rt);
      }
      const F = ai(me.size, me.a.size, me.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (me.a = me.b), me.b = null;
    }
  }
  function sr() {
    const _ = performance.now(), E = window.innerHeight, C = window.scrollY;
    if (Math.abs(C - me.y) > E) {
      me.anchor = gt();
      for (const Ft of me.views.values()) ue(Ft, me.anchor);
      me.near = me.ahead = null;
    } else C !== me.y && (me.anchor = { ...me.anchor, y: me.anchor.y - (C - me.y) });
    me.y = C;
    const F = Fn(_), { a: G } = me, ie = me.b ?? G, Ce = [G, ie].map(Gt), rt = (Ft) => Ft?.a === G && Ft.b === ie && Ft.spans.every(([jn, qa], Kr) => -Ce[Kr] >= jn && E - Ce[Kr] <= qa);
    rt(me.near) ? me.b && br(E) : (me.near = rt(me.ahead) ? me.ahead : Lr(G, ie, E), me.ahead = null, ia());
    const { near: nt } = me, ct = C - me.head;
    t.classList.add("zooming"), d.glide(nt, Ce.map((Ft, jn) => Ft + nt.down[jn]), F, { width: H, top: ct, vh: E }), hn(Ce, F, ct), !me.b && me.size === m && _ - me.since > T1 ? Pn() : me.frame = requestAnimationFrame(sr);
  }
  function Lr(_, E, C) {
    const F = C * 0.4, G = [_, E].map(Gt).map((rt) => [-rt - F, C - rt + F]), ie = $p(_, E, G[0], G[1]), Ce = fn(E, 1, ie);
    return _ !== E && Ce.push(...fn(_, 0, ie)), { a: _, b: E, near: ie, items: a, look: f, down: G.map(([rt]) => rt), spans: G, signs: Ce };
  }
  function br(_) {
    if (me.ahead) return;
    const { a: E, b: C } = me, F = C.size > E.size ? 1 / 0 : 0;
    let G = !1;
    const ie = Fe(C), Ce = ri(C.size, F, (rt) => me.views.has(rt) ? ie(rt) : G ? F : (G = !0, ie(rt)));
    Ce !== null && !G && (me.ahead = Lr(C, Ke(Ce), _));
  }
  function ia() {
    for (const { el: _ } of me.signs) _.remove();
    me.signs = me.near.signs, t.append(...me.signs.map(({ el: _ }) => _));
  }
  function fn(_, E, C) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of C)
      (E ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const G = [];
    if (!F.size) return G;
    const ie = Math.max(...F.keys()), Ce = Math.min(...F.keys()), rt = _.rows.filter((nt) => nt.to > Ce && nt.from <= ie);
    for (const nt of rt.flatMap((ct) => io(ct, a, H, f))) {
      const ct = F.get(nt.at);
      if (!ct) continue;
      const Ft = r.makeHead();
      Ft.classList.add("adrift"), xt(Ft, nt);
      const jn = E ? ct.b : ct.a;
      G.push({ el: Ft, box: ct, right: nt.x - jn.x, down: nt.top - jn.top });
    }
    return G;
  }
  function hn(_, E, C) {
    for (const { el: F, box: G, right: ie, down: Ce } of me.signs) {
      const rt = G.a.top + _[0], nt = G.a.x + (G.b.x - G.a.x) * E + ie, ct = rt + (G.b.top + _[1] - rt) * E + Ce + C;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + ct.toFixed(2) + "px)", G.only && (F.style.opacity = Jp(G.only, E).toFixed(3));
    }
  }
  function _n() {
    if (me) {
      cancelAnimationFrame(me.frame);
      for (const { el: _ } of me.signs) _.remove();
      me = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Pn() {
    const { a: _, anchor: E } = me, C = Math.round(me.head - Gt(_));
    if (_n(), _.rows !== s) {
      for (const [F, G] of Array.from(l)) Me(F, G);
      kt(), u.length = 0, s.length = 0;
      for (const F of _.rows) {
        s.push(F);
        for (const G of io(F, a, H, f)) o.push(G);
      }
      v = _.packed, k = _.whole, ge(A);
    }
    if (Rt = null, !U) {
      se = C;
      return;
    }
    window.scrollY !== C && window.scrollTo(0, C), et = se = window.scrollY, Ze = performance.now(), Be = 0, It = { anchor: E, y: window.scrollY }, te(), r.laid?.(), Re() && Se();
  }
  function or() {
    me && (me.a = Ke(m), Pn());
  }
  async function Oa() {
    const _ = ++q;
    I = !0, W({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const rt = xn(s, pe(), pe() + window.innerHeight * (1 + po));
      return rt ? s[rt[1]].to : 0;
    }, C = [], F = /* @__PURE__ */ new Map(), G = () => {
      if (!le || window.scrollY <= 0) return C.length >= E();
      const rt = Jt(), nt = rt.filter((ct) => F.has(ct.id)).map((ct) => F.get(ct.id));
      return nt.length * 2 > rt.length && C.length >= Math.max(...nt) + 2 * qt().length;
    };
    let ie = null, Ce = !1;
    try {
      do {
        const nt = await r.fetchPage(ie);
        if (_ !== q) return;
        for (const ct of nt.photos) {
          if (le) for (const Ft of ct.m ?? [ct]) F.set(Ft.id, C.length);
          C.push(ct);
        }
        ie = nt.next, ye(nt);
      } while (ie !== null && !G());
      const rt = le ? Jt() : null;
      le = !1, I = !1, S = ie, A = ie === null, Ht(() => {
        a.length = 0;
        for (const nt of C) a.push(nt);
      }, rt);
    } catch (rt) {
      Ce = !0, _ === q && W({ error: String(rt) });
    } finally {
      _ === q && (Ce && (I = !1), W({ loading: !1, count: a.length, exhausted: A, total: R, tiles: O, stacked: L }), Ce || Q());
    }
  }
  function ca() {
    if (!U) return;
    const _ = t.clientWidth;
    _ === H || _ <= 0 || (H = _, Ht());
  }
  let Zn = !1, wt = null, Dn = 0, Cn = null, ua = !1;
  function Yr(_, E) {
    const C = t.getBoundingClientRect();
    return { x: _ - C.left, y: E - C.top };
  }
  function Na(_) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", t.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = _.right - _.left + "px", Cn.style.height = _.bottom - _.top + "px", Cn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function Or() {
    if (!wt) return;
    const { x: _, y: E } = Yr(wt.cx, wt.cy);
    if (!wt.live) {
      if (Math.abs(_ - wt.ax) < pi && Math.abs(E - wt.ay) < pi) return;
      wt.live = !0, r.sweepStart(wt.index === null ? null : a[wt.index], wt.index);
    }
    const C = {
      left: Math.min(wt.ax, _),
      right: Math.max(wt.ax, _),
      top: Math.min(wt.ay, E),
      bottom: Math.max(wt.ay, E)
    };
    Na(C), r.sweepMove(co(s, a, H, C, f).map((F) => a[F]));
  }
  function Ur(_) {
    if (or(), ua = !1, !Zn || _.button !== 0 || _.shiftKey) return;
    const { x: E, y: C } = Yr(_.clientX, _.clientY), G = co(s, a, H, { left: E, top: C, right: E, bottom: C }, f);
    wt = {
      ax: E,
      ay: C,
      cx: _.clientX,
      cy: _.clientY,
      index: G.length ? G[0] : null,
      live: !1
    }, window.addEventListener("pointermove", da), window.addEventListener("pointerup", lr), window.addEventListener("pointercancel", lr);
  }
  function da(_) {
    wt && (wt.cx = _.clientX, wt.cy = _.clientY, !Dn && (Dn = requestAnimationFrame(() => {
      Dn = 0, Or();
    })));
  }
  function lr(_) {
    if (!wt) return;
    window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", lr), window.removeEventListener("pointercancel", lr), cancelAnimationFrame(Dn), Dn = 0, wt.cx = _.clientX, wt.cy = _.clientY, Or();
    const E = wt.live;
    wt = null, Cn && (Cn.hidden = !0), E && (ua = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Ur);
  function Ia(_) {
    const E = _.target.closest(".tile");
    if (E || !d) return E;
    const { x: C, y: F } = Yr(_.clientX, _.clientY), [G] = co(s, a, H, { left: C, top: F, right: C, bottom: F }, f);
    return G === void 0 ? null : (te(!0), l.get(G) ?? null);
  }
  function fa(_) {
    if (ua) {
      ua = !1;
      return;
    }
    const E = _.target.closest(".day");
    if (E) {
      r.head(o[Number(E.dataset.head)], _);
      return;
    }
    const C = Ia(_);
    if (!C || !t.contains(C)) return;
    const F = Number(C.dataset.index), G = a[F];
    G && r.activate && r.activate(G, _, C, F);
  }
  t.addEventListener("click", fa);
  function ds(_) {
    const E = Tn.get(_.target.closest(".tile"));
    for (const C of E?.cards ?? []) C.classList.remove("prompt");
  }
  t.addEventListener("pointerover", ds);
  function fs(_) {
    const E = r.menu && Ia(_);
    if (!E) return;
    const C = Number(E.dataset.index);
    a[C] && r.menu(a[C], _, E, C);
  }
  t.addEventListener("contextmenu", fs), window.addEventListener("scroll", St, { passive: !0 });
  let Fa = 0;
  const Da = new ResizeObserver(() => {
    clearTimeout(Fa), Fa = setTimeout(ca, 100);
  });
  Da.observe(t);
  const ja = new IntersectionObserver(
    (_) => {
      U && _.some((E) => E.isIntersecting) && Se();
    },
    { rootMargin: "0px 0px " + fi + "px 0px" }
  );
  ja.observe(e);
  let Zs = 3, Ba = 0;
  function hs() {
    !r.readAhead || r.sparing || Zs-- <= 0 || (d = m1(t, {
      next: (_) => U ? Ye(_) : [],
      colour: Ie,
      arrived: () => {
        d.freshen() && te();
      },
      idle: Y,
      lost: () => {
        d = null, _n(), Ht(), Q(), Ba = setTimeout(() => {
          hs(), Q();
        }, x1);
      }
    }));
  }
  return H = t.clientWidth, Se(), hs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, E = !1) {
      q++, _n(), g = _, y = E, I = !1, le = !1;
      for (const [C, F] of Array.from(l)) Me(C, F);
      a.length = 0, s.length = 0, kt(), u.length = 0, v = 0, k = 0, Rt = It = null, S = null, R = null, O = null, L = null, A = !1, t.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), te(), Se();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const E = typeof _ == "number" ? _ : null;
      E !== R && (R = E, Ne(), W({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, E] of Xe) r.fillHead(E, o[_], ot(o[_].at));
      if (r.fill)
        for (const [_, E] of l) r.fill(E, a[_]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, E = b, C = g, F = y) {
      const G = _ === f && C === g && F === y;
      if (!(G && E === b)) {
        if (G && (me || rn())) {
          Wt(E);
          return;
        }
        f = _, b = E, m = ka(E), g = C, y = F, H = t.clientWidth, Ht(), Q();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== U && (U = _, or(), clearTimeout(Ae), _ && (window.scrollTo(0, se), ca(), te(!0), De ? this.refresh() : Re() ? Se() : Q()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return De = !U, De ? Promise.resolve() : (ae = Oa(), ae);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return le = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const E = (F) => F.id === _ || F.m?.some((G) => G.id === _);
      let C = 0;
      for (; ; ) {
        for (; C < a.length; C++) if (E(a[C])) return C;
        if (A) return -1;
        const F = a.length;
        if (await Se(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      me && (or(), te(!0));
      const E = l.get(_);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), E1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (or(); _ >= v && !A; ) {
        const G = v;
        if (await Se(), v === G) break;
      }
      const E = s.find((G) => G.to > _);
      if (!E) return null;
      const C = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + E.top - C)), te(!0);
      const F = l.get(_);
      return F ? { item: a[_], tile: F } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: or,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Zn = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const E = q, C = Er(a, _, g);
      let F = _;
      for (; F > 0 && Er(a, F - 1, g) === C; ) F--;
      for (; ; ) {
        const G = ot(F), ie = a.length;
        if (A || F + G.length < ie - fl) return { from: F, day: C, items: G };
        if (await Se(), E !== q || a.length === ie) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, E) {
      return a.slice(Math.min(_, E), Math.max(_, E) + 1);
    },
    destroy() {
      q++, U = !1, t.removeEventListener("click", fa), t.removeEventListener("pointerover", ds), t.removeEventListener("contextmenu", fs), clearTimeout(Ae), t.removeEventListener("pointerdown", Ur), window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", lr), window.removeEventListener("pointercancel", lr), window.removeEventListener("scroll", St), Da.disconnect(), ja.disconnect(), clearTimeout(Fa), clearTimeout(K), clearTimeout(Ba), cancelAnimationFrame(j), cancelAnimationFrame(z), _n(), d?.destroy(), cancelAnimationFrame(Dn), Cn?.remove();
    }
  };
}
var C1 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function _i(t, e) {
  Mt(e, !0);
  let r = J(e, "key", 3, ""), a = J(e, "grouped", 3, ""), s = J(e, "total", 3, null), o = J(e, "triage", 3, !1), l = J(e, "look", 3, "plain"), i = J(e, "tall", 3, la), c = J(e, "active", 3, !0), u = J(e, "dated", 3, null), d = J(e, "dates", 3, "above"), v = J(e, "excludedDirs", 19, () => []), f = J(e, "selecting", 3, !1), g = J(e, "selectedKeys", 19, () => []), y = J(e, "onActivate", 3, () => {
  }), b = J(e, "onMenu", 3, null), m = J(e, "onDay", 3, () => {
  }), k = J(e, "onOverride", 3, async () => null), S = J(e, "onExcludeFolder", 3, () => {
  }), R = J(e, "onState", 3, () => {
  }), O = J(e, "onSweepStart", 3, () => {
  }), L = J(e, "onSweepMove", 3, () => {
  }), A = J(e, "onSweepEnd", 3, () => {
  }), I = /* @__PURE__ */ ee(null), H = /* @__PURE__ */ ee(null), q = /* @__PURE__ */ ee(null), z = null, W = "", U = "";
  const se = /* @__PURE__ */ N(() => new Set(g())), ne = { null: "exclude", exclude: "include", include: "clear" };
  function De(P) {
    const Q = P.toLowerCase().startsWith(Ra.toLowerCase()) ? P.slice(Ra.length + 1) : P;
    return Q.length > 64 ? "…" + Q.slice(-64) : Q;
  }
  function le(P) {
    const Q = document.createElement("div");
    Q.className = "tile-path", P.appendChild(Q);
    const Y = document.createElement("button");
    Y.className = "chip", Y.type = "button", P.appendChild(Y);
    const ae = document.createElement("button");
    ae.className = "dirchip", ae.type = "button", ae.textContent = "Exclude folder", P.appendChild(ae);
  }
  function ge(P, Q) {
    const Y = P.querySelector(".tile-path");
    Y && (Y.textContent = Q.p ? De(Q.p) : "");
    const ae = P.querySelector(".dirchip");
    if (ae) {
      const ye = Tc(Q.p ?? ""), ve = ye !== "" && ul(v(), ye);
      ae.hidden = ye === "", ae.disabled = ve, ae.dataset.state = ve ? "exclude" : "none", ae.title = ve ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const Se = P.querySelector(".chip");
    Se && (Se.dataset.state = Q.o || "none", Se.textContent = Q.o === "exclude" ? "Excluded" : Q.o === "include" ? "Kept" : "Exclude this file", Se.title = Q.o === "exclude" ? "You excluded this file. Click to keep it" : Q.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const X = /* @__PURE__ */ N(() => d() === "off" ? null : u()), Ne = /* @__PURE__ */ N(() => d() === "beside"), pe = Dp();
  let ce = !0, Me = !1;
  function $() {
    if (ce && n(I).clientWidth > 0) {
      const P = ka(i());
      pe.update(z.itemsBetween(0, 1 / 0), n(I).clientWidth, l(), Me, n(X), n(Ne), P), ce = !1;
    }
    return pe;
  }
  const he = (P) => c() ? $().dayAt(P) : void 0;
  let _e = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Ee() {
    ce = !0, n(X) && requestIdleCallback(() => {
      n(I) && n(X) && w(_e, $() && Me ? pe.months() : []);
    });
  }
  let Te = null;
  function xe(P) {
    const Q = P.target.closest(".tile");
    if (!Q || P.ctrlKey || P.altKey || P.metaKey) return;
    const Y = Number(Q.dataset.index);
    if (P.key === "Tab" && P.shiftKey) {
      n(q).tabIndex = -1, setTimeout(() => n(q).tabIndex = 0);
      return;
    }
    if (P.key === "Enter" || P.key === " " && f()) {
      P.preventDefault(), P.repeat || y()(z.at(Y).item, Q, Y, P.shiftKey);
      return;
    }
    const ae = $().step(Y, P.key, window.innerHeight - n(I).offsetTop, Te);
    ae && (P.preventDefault(), Te = ae.goal, ae.at !== Y && $e(ae.at));
  }
  async function $e(P) {
    ze(P), z.at(P).tile || await z.walkTo(P), z.focus(P);
  }
  function ze(P) {
    const { top: Q, height: Y, lead: ae } = pe.rowOf(P), Se = Q - ae, ye = Y + ae, ve = f() ? 78 : 14, ke = Se + ye + n(I).offsetTop + ve - window.innerHeight;
    window.scrollY > Se ? window.scrollTo(0, Se) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function je() {
    z.finishZoom();
    const P = $().firstBelow(window.scrollY);
    P >= 0 && $e(P);
  }
  function re(P) {
    const Q = P.target.closest(".tile"), Y = Q && z.at(Number(Q.dataset.index)).item;
    if (!Y) return;
    const ae = Y.d ? Ar(Y.d) : "No date";
    Q.setAttribute("role", "button"), Q.setAttribute("aria-label", Y.n > 1 ? `${ae}, stack of ${Y.n}` : ae);
  }
  function Ae() {
    n(q).tabIndex = 0, n(q).addEventListener("focus", je), n(I).addEventListener("keydown", xe), n(I).addEventListener("pointerdown", () => Te = null), n(I).addEventListener("focusin", re);
  }
  function Ve(P) {
    const Q = document.createElement("span");
    Q.className = "tick", P.appendChild(Q);
  }
  function et(P, Q) {
    P.dataset.selected = n(se).has(qs(Q)) ? "on" : "off";
  }
  function Ze() {
    const P = document.createElement("div");
    P.className = "day", P.setAttribute("role", "heading"), P.setAttribute("aria-level", "2");
    const Q = document.createElement("button");
    Q.type = "button", Q.className = "day-name", Q.tabIndex = -1;
    const Y = document.createElement("button");
    return Y.type = "button", Y.className = "day-all", Y.tabIndex = -1, P.append(Q, Y), P;
  }
  function Be(P, Q, Y, ae) {
    const Se = Xd(Q, Y);
    P.replaceChildren(...["date", "weekday", "month", "year"].map((ye) => {
      const ve = document.createElement("span");
      return ve.className = ye, ve.textContent = Se[ye], ve;
    })), P.classList.toggle("first", Y), P.classList.toggle("leads", ae);
  }
  function tt(P, { day: Q, month: Y, w: ae, beside: Se, leads: ye }, ve) {
    P.classList.toggle("beside", Se === !0);
    const [ke, Oe] = P.children;
    Se ? Be(ke, Q, Y, ye) : ke.replaceChildren(...Zd(Q, Y, ae).flatMap(([Ye, it], mt) => {
      const St = document.createElement("strong");
      return St.textContent = Ye, [mt ? " · " : "", St, it && " " + it];
    }));
    const He = Q ? Ar(Q) : "No date";
    ke.title = f() || !Q ? "" : `See only ${He}`;
    const Ge = f() ? ve.filter((Ye) => n(se).has(qs(Ye))).length : 0, Qe = Ge ? Ge === ve.length ? "all" : "some" : "none";
    Oe.dataset.state = Qe, Oe.title = Qe === "all" ? "Deselect the whole day" : "Select the whole day", Oe.setAttribute("aria-label", `Select the whole day, ${He}`), Oe.setAttribute("aria-pressed", Qe === "some" ? "mixed" : String(Qe === "all"));
  }
  mn(() => (z = P1(n(I), n(H), {
    fetchPage: (P) => e.fetchPage(P),
    thumbHash: kc,
    average: qf,
    readAhead: !o(),
    sparing: On,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Ve,
    fill: o() ? ge : et,
    look: $t(() => l()),
    tall: $t(() => i()),
    order: $t(() => n(X)),
    beside: $t(() => n(Ne)),
    makeHead: Ze,
    fillHead: tt,
    head: ({ day: P, at: Q }, Y) => {
      Y.target.closest(".day-all, .day-name") && m()(P, Q);
    },
    laid: Ee,
    menu: b() ? (P, Q, Y, ae) => {
      Q.preventDefault(), b()(P, Y, ae, Q.clientX, Q.clientY);
    } : null,
    onState: (P) => {
      Me = P.exhausted ?? Me, Ee(), R()(P);
    },
    sweepStart: (P, Q) => O()(P, Q),
    sweepMove: (P) => L()(P),
    sweepEnd: () => A()(),
    activate: async (P, Q, Y, ae) => {
      if (Q.target.closest(".dirchip")) {
        S()(P);
        return;
      }
      if (!Q.target.closest(".chip")) {
        y()(P, Y, ae, Q.shiftKey);
        return;
      }
      const Se = ne[P.o ?? "null"];
      P.o = await k()(P, Se), ge(Y, P);
    }
  }), W = r(), U = a(), z.setSweeping(f()), z.setActive(c()), o() || Ae(), () => z?.destroy())), Ct(() => {
    z?.setSweeping(f());
  }), Ct(() => {
    const P = r(), Q = a(), Y = s(), ae = c(), Se = l(), ye = i(), ve = n(X), ke = n(Ne);
    z && (z.setActive(ae), ae && (ce = !0, P !== W ? (W = P, w(_e, []), z.setLook(Se, ye), z.reset(ve, ke)) : (z.setLook(Se, ye, ve, ke), Q !== U && z.regroup()), U = Q, Y !== null && z.setTotal(Y)));
  });
  function be() {
    z?.finishZoom();
  }
  function Ie(P) {
    return z?.walkTo(P);
  }
  function qe() {
    return z?.refresh();
  }
  function at(P) {
    return z?.at(P);
  }
  function Xe(P) {
    z?.focus(P);
  }
  async function We(P) {
    return await z?.indexOf(P) ?? -1;
  }
  function st(P) {
    z?.flash(P);
  }
  function Tt(P, Q) {
    return z?.itemsBetween(P, Q) ?? [];
  }
  async function xt(P) {
    return await z?.dayAround(P) ?? { from: P, day: null, items: [] };
  }
  let kt = "";
  Ct(() => {
    const P = v().join(`
`);
    !z || P === kt || (kt = P, z.refill());
  });
  let ot = null, At = !1;
  Ct(() => {
    const P = g(), Q = f();
    !z || P === ot && Q === At || (ot = P, At = Q, z.refill());
  });
  var ut = {
    finishZoom: be,
    walkTo: Ie,
    refresh: qe,
    tileAt: at,
    focusTile: Xe,
    indexOf: We,
    flash: st,
    itemsBetween: Tt,
    dayAround: xt
  }, j = C1();
  Nt("resize", nn, () => ce = !0);
  var K = Je(j);
  {
    var fe = (P) => {
      {
        let Q = /* @__PURE__ */ N(() => !c());
        Up(P, {
          dayAt: he,
          get months() {
            return n(_e);
          },
          get hidden() {
            return n(Q);
          }
        });
      }
    };
    Z(K, (P) => {
      n(X) && P(fe);
    });
  }
  var Pe = p(K, 2);
  pn(Pe, (P) => w(q, P), () => n(q));
  var te = p(Pe, 2);
  let we;
  var Re = h(te);
  return pn(Re, (P) => w(H, P), () => n(H)), pn(te, (P) => w(I, P), () => n(I)), B(() => {
    de(Pe, "hidden", !c()), we = Ue(te, 1, "canvas", null, we, { selecting: f() }), de(te, "hidden", !c());
  }), x(t, j), Et(ut);
}
const qc = "photos.stack", bi = { on: !0, level: null };
function L1(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...bi };
  }
  return e === null || typeof e != "object" ? { ...bi } : {
    on: e.on !== !1,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function O1() {
  return L1(localStorage.getItem(qc));
}
function wi({ on: t, level: e }) {
  const r = { on: t, level: e };
  return localStorage.setItem(qc, JSON.stringify(r)), r;
}
function N1(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function yi(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var I1 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), F1 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), D1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), j1 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), B1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), q1 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), H1 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), Y1 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), U1 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function K1(t, e) {
  Mt(e, !0);
  let r = J(e, "rows", 19, () => []), a = J(e, "rules", 19, () => []), s = J(e, "root", 3, null), o = J(e, "picked", 3, null), l = J(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ N(() => e.screen.rule !== !1);
  function c(y) {
    const b = e.screen.id === 0 && a().find((m) => m.predicate === y.key)?.term;
    return b ? Fs(b) : e.screen.label ? e.screen.label(y) : y.key;
  }
  const u = /* @__PURE__ */ N(() => new Map(r().map((y) => [
    y.key,
    e.screen.rule === !1 ? null : Ac(a(), e.screen.toRule(y, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Wn(), f = Je(v);
  {
    var g = (y) => {
      var b = U1(), m = h(b), k = h(m), S = h(k);
      {
        var R = (q) => {
          var z = I1();
          x(q, z);
        };
        Z(S, (q) => {
          n(i) && q(R);
        });
      }
      var O = p(S), L = h(O), A = p(O, 3);
      {
        var I = (q) => {
          var z = F1(), W = h(z);
          B(() => D(W, e.screen.heading[1])), x(q, z);
        };
        Z(A, (q) => {
          e.screen.heading[1] && q(I);
        });
      }
      var H = p(m);
      ft(H, 21, r, $n, (q, z, W) => {
        const U = /* @__PURE__ */ N(() => n(u).get(n(z).key));
        var se = Y1();
        let ne;
        var De = h(se);
        {
          var le = (ze) => {
            const je = /* @__PURE__ */ N(() => l().has(n(z).key));
            var re = j1(), Ae = h(re);
            let Ve;
            var et = h(Ae);
            {
              var Ze = (Be) => {
                var tt = D1();
                x(Be, tt);
              };
              Z(et, (Be) => {
                n(je) && Be(Ze);
              });
            }
            B(
              (Be) => {
                Ve = Ue(Ae, 1, "check svelte-1v3p82v", null, Ve, { on: n(je) }), de(Ae, "aria-checked", n(je)), de(Ae, "aria-label", `Tick ${Be ?? ""}`);
              },
              [() => c(n(z))]
            ), V("click", Ae, (Be) => {
              Be.stopPropagation(), e.oncheck(n(z), W, Be.shiftKey);
            }), x(ze, re);
          };
          Z(De, (ze) => {
            n(i) && ze(le);
          });
        }
        var ge = p(De), X = h(ge), Ne = h(X);
        {
          var pe = (ze) => {
            var je = B1(), re = h(je);
            B(() => {
              de(je, "aria-label", d[n(U)]), de(re, "d", n(U) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(ze, je);
          };
          Z(Ne, (ze) => {
            n(U) && ze(pe);
          });
        }
        var ce = p(X, 2);
        {
          var Me = (ze) => {
            var je = q1(), re = h(je);
            B(
              (Ae) => {
                de(je, "aria-pressed", o() === n(z).key), D(re, Ae);
              },
              [() => c(n(z))]
            ), x(ze, je);
          }, $ = (ze) => {
            var je = cn();
            B((re) => D(je, re), [() => c(n(z))]), x(ze, je);
          };
          Z(ce, (ze) => {
            e.screen.sheet !== !1 ? ze(Me) : ze($, -1);
          });
        }
        var he = p(ge), _e = h(he), Ee = p(he), Te = h(Ee), xe = p(Ee);
        {
          var $e = (ze) => {
            var je = H1(), re = h(je);
            B(() => D(re, n(z).detail ?? "")), x(ze, je);
          };
          Z(xe, (ze) => {
            e.screen.heading[1] && ze($e);
          });
        }
        B(
          (ze, je) => {
            ne = Ue(se, 1, "svelte-1v3p82v", null, ne, {
              picked: o() === n(z).key,
              clickable: e.screen.sheet !== !1
            }), Ue(X, 1, `mark ${n(U) ?? "" ?? ""}`, "svelte-1v3p82v"), de(X, "title", d[n(U)] ?? ""), D(_e, ze), D(Te, je);
          },
          [() => dt(n(z).paths), () => In(n(z).bytes)]
        ), V("click", se, () => e.onpick(n(z))), x(q, se);
      }), B(() => D(L, e.screen.heading[0] ?? "")), x(y, b);
    };
    Z(f, (y) => {
      r().length && y(g);
    });
  }
  x(t, v), Et();
}
Lt(["click"]);
var W1 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), G1 = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), V1 = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), X1 = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function xi(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, !1), a = J(e, "action", 3, null), s = J(e, "onclose", 3, () => {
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
  var u = X1();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var O = W1();
      x(R, O);
    };
    Z(v, (R) => {
      r() && R(f);
    });
  }
  var g = p(v, 2), y = h(g), b = p(g, 2);
  {
    var m = (R) => {
      var O = G1(), L = h(O);
      B(() => D(L, a().label)), V("click", O, () => {
        a().run(), s()();
      }), x(R, O);
    };
    Z(b, (R) => {
      a() && R(m);
    });
  }
  var k = p(b, 2);
  {
    var S = (R) => {
      var O = V1();
      V("click", O, () => s()()), x(R, O);
    };
    Z(k, (R) => {
      r() && R(S);
    });
  }
  Xt(u, (R) => Zt?.(R)), B(() => {
    d = Ue(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), D(y, e.text);
  }), Nt("pointerenter", u, i), Nt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), ar(1, u, () => Is, () => ({ duration: 180 })), ar(2, u, () => Is, () => ({ duration: 120 })), x(t, u), Et();
}
Lt(["focusin", "focusout", "click"]);
var Z1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), J1 = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), Q1 = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), $1 = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), em = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), tm = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), nm = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), rm = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), am = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), sm = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), om = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function lm(t, e) {
  Mt(e, !0);
  let r = J(e, "version", 3, 0), a = J(e, "excludedDirs", 19, () => []), s = J(e, "picked", 3, null), o = J(e, "busy", 3, !1), l = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(c, new Set(n(c)).add(k), !0);
    const S = await e.onload(k), R = new Map(n(l)), O = new Set(n(u));
    S ? (R.set(k, S), O.delete(k)) : O.add(k), w(l, R, !0), w(u, O, !0), w(c, new Set([...n(c)].filter((L) => L !== k)), !0);
  }
  function v(k) {
    if (n(i).has(k)) {
      w(i, new Set([...n(i)].filter((S) => S !== k)), !0);
      return;
    }
    w(i, new Set(n(i)).add(k), !0), n(l).has(k) || d(k);
  }
  let f = -1;
  Ct(() => {
    const k = r();
    if (k !== f) {
      f = k, n(i).has(e.root) || w(i, new Set(n(i)).add(e.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ N(() => {
    const k = [], S = (A, I, H, q, z, W) => {
      const U = n(l).get(A), se = n(i).has(A);
      if (k.push({
        key: A,
        name: I,
        depth: H,
        paths: q,
        bytes: z,
        deeper: W,
        expanded: se,
        here: U?.here ?? null,
        truncated: !!U?.truncated,
        loading: n(c).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ul(a(), A)
      }), !(!se || !U))
        for (const ne of U.children)
          S(ne.path, ne.name, H + 1, ne.paths, ne.bytes, ne.deeper);
    }, R = n(l).get(e.root), O = R ? R.children.reduce((A, I) => A + I.paths, 0) + R.here.paths : 0, L = R ? R.children.reduce((A, I) => A + I.bytes, 0) + R.here.bytes : 0;
    return S(e.root, e.root, 0, O, L, !0), k;
  }), y = 8;
  var b = om(), m = p(h(b), 2);
  ft(m, 17, () => n(g), (k) => k.key, (k, S) => {
    var R = sm(), O = Je(R);
    let L;
    var A = h(O);
    let I;
    var H = p(A, 2);
    {
      var q = (Ee) => {
        var Te = J1(), xe = h(Te);
        {
          var $e = (je) => {
            var re = cn("…");
            x(je, re);
          }, ze = (je) => {
            var re = Z1(), Ae = h(re);
            B(() => de(Ae, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(je, re);
          };
          Z(xe, (je) => {
            n(S).loading ? je($e) : je(ze, -1);
          });
        }
        B(() => {
          de(Te, "aria-expanded", n(S).expanded), de(Te, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), de(Te, "title", n(S).expanded ? "Close" : "Open");
        }), V("click", Te, () => v(n(S).key)), x(Ee, Te);
      }, z = (Ee) => {
        var Te = Q1();
        x(Ee, Te);
      };
      Z(H, (Ee) => {
        n(S).deeper ? Ee(q) : Ee(z, -1);
      });
    }
    var W = p(H, 2);
    {
      var U = (Ee) => {
        var Te = $1(), xe = h(Te);
        B(() => D(xe, n(S).key)), x(Ee, Te);
      }, se = (Ee) => {
        var Te = em(), xe = h(Te);
        B(() => {
          de(Te, "title", `Show the kept files in ${n(S).key ?? ""}`), D(xe, n(S).name);
        }), V("click", Te, () => e.onpick(n(S))), x(Ee, Te);
      };
      Z(W, (Ee) => {
        n(S).depth === 0 ? Ee(U) : Ee(se, -1);
      });
    }
    var ne = p(W, 2), De = h(ne), le = p(ne, 2), ge = h(le), X = p(le, 2), Ne = h(X);
    {
      var pe = (Ee) => {
        var Te = tm();
        B(() => {
          Te.disabled = o() || n(S).excluded, de(Te, "aria-label", `Exclude ${n(S).name ?? ""}`), de(Te, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), V("click", Te, () => e.onexclude(n(S))), x(Ee, Te);
      };
      Z(Ne, (Ee) => {
        n(S).depth > 0 && Ee(pe);
      });
    }
    var ce = p(O, 2);
    {
      var Me = (Ee) => {
        var Te = nm();
        let xe;
        B(($e) => xe = Ot(Te, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
          })
        ]), x(Ee, Te);
      }, $ = (Ee) => {
        var Te = rm();
        let xe;
        var $e = h(Te);
        B(
          (ze, je, re) => {
            xe = Ot(Te, "", xe, ze), D($e, `${je ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
            }),
            () => dt(n(S).here.paths),
            () => In(n(S).here.bytes)
          ]
        ), x(Ee, Te);
      };
      Z(ce, (Ee) => {
        n(S).expanded && n(S).failed ? Ee(Me) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Ee($, 1);
      });
    }
    var he = p(ce, 2);
    {
      var _e = (Ee) => {
        var Te = am();
        let xe;
        B(($e) => xe = Ot(Te, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
          })
        ]), x(Ee, Te);
      };
      Z(he, (Ee) => {
        n(S).truncated && Ee(_e);
      });
    }
    B(
      (Ee, Te, xe) => {
        L = Ue(O, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), I = Ot(A, "", I, Ee), D(De, Te), D(ge, xe);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, y) * 11}px` }),
        () => dt(n(S).paths),
        () => In(n(S).bytes)
      ]
    ), x(k, R);
  }), x(t, b), Et();
}
Lt(["click"]);
var im = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), cm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), um = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), dm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), fm = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), hm = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), vm = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), gm = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function pm(t, e) {
  Mt(e, !0);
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
        ["headerSide", "Sides", 0, (U) => Math.floor(U / 2), 1],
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
  let i = /* @__PURE__ */ ee(Pt(rf())), c = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(Pt(il())), v = /* @__PURE__ */ ee(Pt(window.innerWidth));
  const f = (U) => n(d) === "light" ? U.light : U.dark, g = (U) => U in Xr ? Xr : Mr, y = (U) => `rgba(${U.r}, ${U.g}, ${U.b}, ${U.a})`, b = /* @__PURE__ */ N(() => JSON.stringify(n(i), null, 2));
  mn(() => {
    const U = localStorage.getItem(r);
    if (U)
      try {
        w(i, ro(JSON.parse(U)), !0);
        return;
      } catch {
      }
    sl();
  });
  function m(U) {
    w(i, ro({ ...n(i), ...U }), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(u, !1);
  }
  function k(U) {
    w(i, ro(U), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(u, !1);
  }
  function S(U) {
    m({ [U]: g(U)[U] });
  }
  function R() {
    w(d, cl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(n(b)), w(u, !0);
  }
  var L = gm();
  let A;
  var I = h(L), H = p(h(I), 4), q = h(H), z = p(I, 2);
  {
    var W = (U) => {
      var se = vm();
      {
        const Ve = (Ze, Be = yt, tt = yt, be = yt) => {
          var Ie = im();
          let qe;
          B(() => {
            qe = Ue(Ie, 1, "undo svelte-1hh0fwb", null, qe, { idle: !tt() }), de(Ie, "aria-label", `Reset ${Be() ?? ""}`);
          }), V("click", Ie, function(...at) {
            be()?.apply(this, at);
          }), x(Ze, Ie);
        };
        var ne = p(h(se), 2);
        ft(ne, 17, () => a, $n, (Ze, Be) => {
          var tt = um(), be = h(tt), Ie = h(be), qe = p(be, 2), at = h(qe), Xe = p(qe, 2);
          ft(Xe, 17, () => n(Be).rows, $n, (We, st) => {
            var Tt = /* @__PURE__ */ N(() => $r(n(st), 5));
            let xt = () => n(Tt)[0], kt = () => n(Tt)[1], ot = () => n(Tt)[2], At = () => n(Tt)[3], ut = () => n(Tt)[4];
            const j = /* @__PURE__ */ N(() => n(i)[xt()] !== g(xt())[xt()]), K = /* @__PURE__ */ N(() => typeof At() == "function" ? At()(n(v)) : At());
            var fe = cm();
            let Pe;
            var te = h(fe), we = h(te), Re = p(te, 2), P = p(Re, 2), Q = p(P, 2);
            Ve(Q, kt, () => n(j), () => () => S(xt())), B(() => {
              Pe = Ue(fe, 1, "row svelte-1hh0fwb", null, Pe, { moved: n(j) }), D(we, kt()), de(Re, "min", ot()), de(Re, "max", n(K)), de(Re, "step", ut()), de(Re, "aria-label", kt()), Ir(Re, n(i)[xt()]), de(P, "min", ot()), de(P, "max", n(K)), de(P, "step", ut()), de(P, "aria-label", `${kt() ?? ""} value`), Ir(P, n(i)[xt()]);
            }), V("input", Re, (Y) => m({ [xt()]: Number(Y.currentTarget.value) })), V("input", P, (Y) => m({ [xt()]: Number(Y.currentTarget.value) })), x(We, fe);
          }), B(() => {
            D(Ie, n(Be).title), D(at, n(Be).note);
          }), x(Ze, tt);
        });
        var De = p(ne, 2), le = h(De), ge = p(De, 2), X = h(ge), Ne = p(ge, 2);
        ft(Ne, 17, () => nf, $n, (Ze, Be) => {
          const tt = /* @__PURE__ */ N(() => f(n(Be))), be = /* @__PURE__ */ N(() => n(i)[n(tt)]), Ie = /* @__PURE__ */ N(() => n(Be).base[n(tt)]);
          var qe = fm(), at = h(qe), Xe = h(at), We = p(Xe), st = h(We), Tt = p(at, 2), xt = h(Tt), kt = p(Tt, 2);
          ft(kt, 17, () => o, $n, (j, K) => {
            var fe = /* @__PURE__ */ N(() => $r(n(K), 3));
            let Pe = () => n(fe)[0], te = () => n(fe)[1], we = () => n(fe)[2];
            const Re = /* @__PURE__ */ N(() => n(be)[Pe()] !== n(Ie)[Pe()]);
            var P = dm();
            let Q;
            var Y = h(P), ae = h(Y), Se = p(Y, 2), ye = p(Se, 2), ve = p(ye, 2);
            Ve(ve, te, () => n(Re), () => () => m({
              [n(tt)]: { ...n(be), [Pe()]: n(Ie)[Pe()] }
            })), B(() => {
              Q = Ue(P, 1, "row svelte-1hh0fwb", null, Q, { moved: n(Re) }), D(ae, te()), de(Se, "max", we()), de(Se, "step", we() === 1 ? 0.01 : 1), de(Se, "aria-label", `${n(d) ?? ""} ${s[n(Be).dark].title ?? ""} ${te() ?? ""}`), Ir(Se, n(be)[Pe()]), de(ye, "max", we()), de(ye, "step", we() === 1 ? 0.01 : 1), de(ye, "aria-label", `${n(d) ?? ""} ${s[n(Be).dark].title ?? ""} ${te() ?? ""} value`), Ir(ye, n(be)[Pe()]);
            }), V("input", Se, (ke) => m({
              [n(tt)]: {
                ...n(be),
                [Pe()]: Number(ke.currentTarget.value)
              }
            })), V("input", ye, (ke) => m({
              [n(tt)]: {
                ...n(be),
                [Pe()]: Number(ke.currentTarget.value)
              }
            })), x(j, P);
          });
          var ot = p(kt, 2);
          let At;
          var ut = h(ot);
          B(
            (j, K) => {
              D(Xe, `${s[n(Be).dark].title ?? ""} `), D(st, n(d)), D(xt, s[n(Be).dark].note), At = Ot(ot, "", At, j), D(ut, K);
            },
            [
              () => ({ background: y(n(be)) }),
              () => y(n(be))
            ]
          ), x(Ze, qe);
        });
        var pe = p(Ne, 2), ce = p(h(pe), 4);
        let et;
        var Me = h(ce), $ = h(Me), he = p(Me, 2);
        Ve(he, () => "Blur at the edge", () => n(i).blurEdge !== Xr.blurEdge, () => () => S("blurEdge"));
        var _e = p(pe, 2), Ee = p(h(_e), 4);
        ft(Ee, 21, () => l, $n, (Ze, Be) => {
          var tt = /* @__PURE__ */ N(() => $r(n(Be), 2));
          let be = () => n(tt)[0], Ie = () => n(tt)[1];
          var qe = hm(), at = h(qe), Xe = h(at), We = p(at);
          B(() => {
            D(Xe, be()), D(We, ` — ${Ie() ?? ""}`);
          }), x(Ze, qe);
        });
        var Te = p(_e, 2), xe = p(h(Te), 4), $e = h(xe), ze = p($e, 2), je = p(ze, 2), re = h(je), Ae = p(xe, 2);
        B(() => {
          D(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), D(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), et = Ue(ce, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(i).blurEdge !== Xr.blurEdge }), Id($, n(i).blurEdge), D(re, n(u) ? "Copied" : "Copy"), Ir(Ae, n(b));
        }), V("click", ge, R), V("change", $, (Ze) => m({ blurEdge: Ze.currentTarget.checked })), V("click", $e, () => k(Mr)), V("click", ze, () => k(Xr)), V("click", je, O);
      }
      x(U, se);
    };
    Z(z, (U) => {
      n(c) && U(W);
    });
  }
  B(() => {
    A = Ue(L, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(c) }), de(H, "title", n(c) ? "Fold away" : "Open"), D(q, n(c) ? "–" : "+");
  }), vc("innerWidth", (U) => w(v, U, !0)), V("click", H, () => w(c, !n(c))), x(t, L), Et();
}
Lt(["click", "input", "change"]);
function bo(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var mm = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), _m = /* @__PURE__ */ T("<h2> </h2>"), bm = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), wm = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), ym = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), xm = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), km = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Sm = /* @__PURE__ */ T("<!> <!> <!>", 1), Mm = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Em = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Tm = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Am = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Rm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), zm = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), Pm = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Cm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Lm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Om = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), Nm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Im = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), Fm = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Dm(t, e) {
  Mt(e, !0);
  const r = location.pathname === "/tune", a = new Vh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ N(() => a.current ? Pg : tg);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ee(Pt([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), v = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), y = /* @__PURE__ */ ee(null), b = /* @__PURE__ */ ee(null), m = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(!1), S = /* @__PURE__ */ ee(!1), R = /* @__PURE__ */ ee(!1), O = /* @__PURE__ */ ee(!1), L = /* @__PURE__ */ ee(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ ee(null), I = /* @__PURE__ */ ee(null), H = /* @__PURE__ */ ee(0), q = /* @__PURE__ */ ee(null), z = /* @__PURE__ */ ee(Pt({})), W = /* @__PURE__ */ ee("newest");
  const U = /* @__PURE__ */ N(() => n(W) === "newest" || n(W) === "oldest");
  let se = /* @__PURE__ */ ee(Pt(
    Jd()
    // "above" their days, "beside" them, or "off"
  )), ne = /* @__PURE__ */ ee(Pt(O1())), De = /* @__PURE__ */ ee(Pt(
    Rv()
    // how large the photographs are drawn, remembered too
  )), le = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(null), X = /* @__PURE__ */ ee(null), Ne = /* @__PURE__ */ ee(null), pe = /* @__PURE__ */ ee(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ce = /* @__PURE__ */ N(() => n(X) ? n(Ne) : n(ge)), Me = /* @__PURE__ */ N(() => n(X) ? n(pe) : n(L));
  let $ = /* @__PURE__ */ ee(null), he = /* @__PURE__ */ ee(!1), _e = /* @__PURE__ */ ee(Pt([])), Ee = /* @__PURE__ */ ee(null), Te = null;
  const xe = /* @__PURE__ */ N(() => ql[n(l)]), $e = /* @__PURE__ */ N(() => n(xe).table !== !1), ze = /* @__PURE__ */ N(() => n($e) || n(xe).tree === !0), je = /* @__PURE__ */ N(() => n(xe).sheet !== !1 && (n(d) !== null || !n(ze))), re = /* @__PURE__ */ N(() => ({
    sort: n(W),
    ...Object.fromEntries(Object.entries(n(z)).filter(([, M]) => M.length > 0))
  })), Ae = /* @__PURE__ */ N(() => ({ ...n(re), ...yi(n(ne)) })), Ve = /* @__PURE__ */ N(() => n(z).kind?.length ? { kind: n(z).kind } : {}), et = /* @__PURE__ */ N(() => ({ sort: "oldest", day: n(X)?.day, ...n(Ve) })), Ze = /* @__PURE__ */ N(() => ({ ...n(et), ...yi(n(ne)) })), Be = /* @__PURE__ */ N(() => n(ne).on ? "deck" : "plain"), tt = /* @__PURE__ */ N(() => n(_e).map((M) => M.key)), be = /* @__PURE__ */ N(() => Np(n(_e))), Ie = /* @__PURE__ */ N(() => jc(n(ne)));
  Ct(() => {
    n(Ie), $t(() => {
      w(_e, [], !0), n(
        I
        // it would bring back stacks that are gone
      )?.undo && w(I, null);
    });
  }), Ct(() => {
    n(Ae), $t(() => {
      w(Ee, null);
    });
  });
  const qe = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, at = /* @__PURE__ */ N(() => qe(n(re))), Xe = /* @__PURE__ */ N(() => qe(n(Ae))), We = /* @__PURE__ */ N(() => n(xe).rule === !1 || n(v).size === 0 ? [] : n(c).filter((M) => n(v).has(M.key)).map((M) => n(xe).toRule(M, n(i))).filter((M) => M && Ac(n(g)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ N(() => (n(g)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Tt = Hd();
  function xt(M, oe = null) {
    const { text: Le, again: lt } = Og(M), _t = new Set(n(A)?.retries);
    oe && lt && _t.add(oe), w(A, { text: Le, retries: _t }, !0);
  }
  function kt() {
    const { retries: M } = n(A);
    w(A, null);
    for (const oe of M) oe();
  }
  async function ot(M, oe = null) {
    try {
      return n(A)?.retries.size || w(A, null), await M();
    } catch (Le) {
      return xt(Le, oe), null;
    }
  }
  function At(M, { undo: oe = null } = {}) {
    w(I, { text: M, undo: oe }, !0);
  }
  const ut = () => n(ce)?.refresh();
  async function j(M) {
    const oe = await M;
    return n(A)?.retries.has(ut) && w(A, null), oe;
  }
  function K({ error: M, ...oe }) {
    return M && xt(M, ut), oe;
  }
  const fe = Yd(
    () => {
      w(S, !0), ot(async () => {
        const M = n(d), oe = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Le, value: lt } = await Tt(() => Bt.counts(M, oe));
        Le || (w(g, lt, !0), w(y, M, !0));
      }).finally(() => {
        w(S, !1);
      });
    },
    220
  );
  async function Pe() {
    w(b, "loading");
    const M = await ot(() => Bt.files());
    w(b, M, !0), w(k, !1), w(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function te(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      w(c, [], !0);
      return;
    }
    w(O, !0);
    const oe = n(xe).name === "source_folder" && n(i) ? { root: n(i) } : {};
    M && (oe.live = "1");
    const Le = await ot(() => Bt.screen(n(xe).name, oe));
    w(c, Le?.rows ?? [], !0), w(O, !1);
  }
  let we = !1;
  Ct(() => {
    n(l), n(o), $t(() => {
      w(u, null), w(d, null), w(i, null), ae(), n(o) === "triage" && (te(), fe.now(), we || (we = !0, Pe()));
    });
  }), Ct(() => {
    n(i), $t(() => {
      n(o) === "triage" && (ae(), te());
    });
  });
  async function Re() {
    await ot(
      async () => {
        w(q, await Bt.facets(), !0);
      },
      Re
    );
  }
  mn(Re), Ct(() => {
    if (!n(q)) return;
    const M = n(q).stacking?.levels ?? [];
    $t(() => {
      const oe = N1(n(ne), M);
      oe !== n(ne) && w(ne, wi(oe), !0);
    });
  });
  function P(M, oe) {
    w(z, { ...n(z), [M]: oe }, !0);
  }
  function Q(M) {
    if (n(xe).sheet !== !1) {
      if (n(xe).drill && !n(i)) {
        w(u, M.key, !0), w(
          d,
          {
            ...n(xe).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(i, M.key, !0), fe();
        return;
      }
      w(u, M.key, !0), w(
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
    w(v, lt, !0), w(f, M.key, !0);
  }
  function ae() {
    w(v, /* @__PURE__ */ new Set(), !0), w(f, null);
  }
  function Se(M) {
    w(d, M, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), fe();
  }
  function ye(M = !1) {
    w(d, null), w(u, null), M && w(i, null), fe.now();
  }
  async function ve() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Qu(H), await te(), fe.now();
  }
  async function ke() {
    if (!n(d)) return;
    w(R, !0);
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
    w(R, !1), oe && (w(d, null), w(u, null), await ve());
  }
  async function Oe() {
    const M = n(We);
    if (!M.length) {
      ae();
      return;
    }
    w(R, !0);
    for (const oe of M)
      if (!await ot(() => Bt.addRule({
        column: oe.column,
        op: oe.op,
        value: oe.value,
        decision: "exclude",
        note: `screen ${n(xe).id} ${n(xe).title}`
      }))) break;
    w(R, !1), ae(), w(d, null), w(u, null), await ve();
  }
  async function He(M) {
    if (!M || ul(n(st), M)) return;
    w(R, !0);
    const oe = await ot(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(xe).id} ${n(xe).title}`
    }));
    w(R, !1), oe && await ve();
  }
  const Ge = (M) => He(Tc(M.p ?? "")), Qe = (M) => He(M.key);
  async function Ye(M) {
    w(R, !0), await ot(() => Bt.deleteRule(M.id)), w(R, !1), await ve();
  }
  async function it(M, oe) {
    w(R, !0), await ot(() => Bt.moveRule(M.id, oe)), w(R, !1), await ve();
  }
  async function mt() {
    await ot(async () => {
      w(q, await Bt.facets(), !0);
    });
  }
  async function St(M, oe) {
    const Le = await ot(() => Bt.override(M.s, oe));
    return Le ? (w(k, !0), fe(), Le.decision) : M.o ?? null;
  }
  async function Rt(M) {
    if (n(o) !== "grid") return Bt.page(n(d), M);
    const oe = n(Xe), Le = M ? 1e3 : 200, lt = await j(Bt.photos({ limit: Le, ...n(Ae), ...M || {} }));
    return n(_e).length && oe === n(Xe) && w(_e, Lp(n(_e), lt.photos.map(pa)), !0), lt;
  }
  const qt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Jt(M, oe, Le, lt = !1) {
    if (n(o) === "grid") {
      if (n(he) && !n(X)) {
        if (lt && n(Ee) !== null) {
          const _t = n(ge)?.itemsBetween(n(Ee), Le) ?? [];
          w(_e, ho(n(_e), _t.map(pa), !me(M)), !0);
        } else
          w(_e, ni(n(_e), pa(M)), !0);
        w(Ee, Le, !0);
        return;
      }
      Ht(M, oe, Le);
      return;
    }
    ot(() => Bt.revealOrigin(M.id));
  }
  function Ht(M, oe, Le) {
    w(
      le,
      {
        name: M.k ?? null,
        frames: qt(M),
        cover: M.id,
        origin: oe && R1(oe),
        prints: oe ? z1(oe) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const me = (M) => n(_e).some((oe) => oe.key === qs(M));
  function It(M, oe) {
    Te = {
      from: n(_e),
      adding: M === null || !me(M)
    }, oe !== null && w(Ee, oe, !0);
  }
  function rn(M) {
    w(_e, ho(Te.from, M.map(pa), Te.adding), !0);
  }
  function ue() {
    Te = null;
  }
  function Fe() {
    w(_e, [], !0), w(Ee, null);
  }
  function Ke() {
    const M = n(_e);
    Fe(), !(M.length < 2) && At("Selection cleared", {
      undo: () => {
        w(he, !0), w(_e, M, !0);
      }
    });
  }
  function gt(M, oe) {
    w(he, !0), w(_e, ni(n(_e), pa(M)), !0), w(Ee, oe, !0);
  }
  async function Wt(M, oe = !1) {
    const Le = n(Xe), { from: lt, items: _t } = await n(ge)?.dayAround(M) ?? { from: M, items: [] };
    !_t.length || Le !== n(Xe) || (w(he, !0), w(_e, ho(n(_e), _t.map(pa), oe || !_t.every(me)), !0), w(Ee, lt, !0));
  }
  function Gt(M, oe) {
    n(he) ? Wt(oe) : M && Ur({ day: M }, oe);
  }
  const Fn = /* @__PURE__ */ N(() => n(le) !== null && bo(n(le).at, -1, n(Me).count, n(Me).exhausted) !== null), sr = /* @__PURE__ */ N(() => n(le) !== null && bo(n(le).at, 1, n(Me).count, n(Me).exhausted) !== null), Lr = 120;
  let br = !1, ia = 0;
  async function fn(M, oe = !1) {
    const Le = performance.now();
    if (!n(le) || br || oe && Le - ia < Lr) return;
    const lt = bo(n(le).at, M, n(Me).count, n(Me).exhausted);
    if (lt !== null) {
      ia = Le, br = !0;
      try {
        const _t = await n(ce)?.walkTo(lt);
        if (!_t || !n(le)) return;
        Ht(_t.item, _t.tile, lt), n(le).still = !0;
      } finally {
        br = !1;
      }
    }
  }
  Ct(() => {
    const M = n(le)?.at;
    if (M === void 0 || On && !n(le).still) return;
    const oe = setTimeout(
      () => {
        for (const Le of [M + 1, M - 1]) {
          const lt = Le >= 0 && Le < n(Me).count ? n(ce)?.tileAt(Le)?.item : null;
          lt && !(On && lt.m) && (new Image().src = gl(lt.s));
        }
      },
      200
    );
    return () => clearTimeout(oe);
  });
  async function hn() {
    const M = n(le)?.at ?? null;
    w(le, null), await Br(), M !== null && n(ce)?.focusTile(M);
  }
  function _n(M) {
    ot(() => Bt.revealPhoto(M.id));
  }
  let Pn = /* @__PURE__ */ ee(!1);
  async function or(M) {
    if (n(Pn)) return !1;
    w(Pn, !0);
    try {
      return await ot(async () => (await Bt.fixStack(M), !0)) ? (n(
        X
        // hidden, so it waits until it is shown
      ) && n(ge)?.refresh(), await n(ce)?.refresh(), !0) : !1;
    } finally {
      w(Pn, !1);
    }
  }
  async function Oa(M, oe) {
    const { frames: Le, cover: lt, taken: _t } = n(le), sn = M === "cover" ? jg(Le, oe) : M === "remove" ? Bg(oe) : qg(Le, _t);
    if (!await or(sn) || (At(M === "reset" && Le.length === 1 ? "Put back in its stack" : ca[M]), !n(le))) return;
    const vn = M === "remove" ? Le.filter((Mn) => Mn.id !== oe.id) : Le, Dt = M === "cover" ? oe : vn.find((Mn) => Mn.id === lt) ?? vn[0], pt = await n(ce)?.indexOf(Dt.id) ?? -1;
    if (!n(le)) return;
    if (pt < 0) {
      w(le, null);
      return;
    }
    const { item: Sn, tile: ir } = n(ce).tileAt(pt);
    Ht(Sn, ir, pt), n(le).still = !0, n(le).taken = M === "remove" ? [..._t, oe.s] : M === "reset" ? [] : _t;
  }
  const ca = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Zn() {
    const [M] = n(_e)[0].ids, { photos: oe } = n(be);
    if (!await or(Dg(n(_e)))) return;
    Fe(), At(`Stacked ${dt(oe)} photos`);
    const Le = await n(ge)?.indexOf(M) ?? -1;
    Le >= 0 && n(ge).flash(Le);
  }
  function wt(M, oe, Le, lt, _t) {
    w($, { item: M, tile: oe, at: Le, x: lt, y: _t }, !0);
  }
  function Dn() {
    const M = n($)?.at ?? null;
    w($, null), M !== null && n(ce)?.focusTile(M);
  }
  function Cn({ item: M, tile: oe, at: Le }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ht(M, oe, Le)
      },
      ...n(X) ? [] : [
        {
          label: "Same day",
          run: () => Ur({ photo: M.id }, Le)
        }
      ],
      ...On ? [] : [{ label: "Show in folder", run: () => _n(M) }],
      ...n(X) ? [] : [
        {
          label: me(M) ? "Deselect" : "Select",
          run: () => gt(M, Le)
        }
      ],
      ...n(he) && !n(X) && n(U) && n(se) !== "off" ? [{ label: "Select whole day", run: () => Wt(Le, !0) }] : []
    ];
  }
  const ua = (M) => Bt.day({ photo: M, ...n(Ve) }).catch(() => null), Yr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Na(M, oe) {
    const Le = await ot(() => Bt.day({ ...M, ...n(Ve) }), oe);
    return Le && !Le.day && At("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let Or = null;
  async function Ur(M, oe) {
    const Le = await Na(M, () => Ur(M, oe));
    if (!Le || n(X)) return;
    const lt = M.photo ?? null;
    w(le, null), Or = oe, n(
      ge
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Yr(Le.day)), w(X, { ...Le, photo: lt }, !0);
  }
  async function da(M) {
    const oe = await Na({ day: M }, () => da(M));
    !oe || !n(X) || (history.replaceState({ ...history.state, photo: null }, "", Yr(oe.day)), w(X, { ...oe, photo: null }, !0));
  }
  function lr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), Ia();
  }
  async function Ia() {
    w(le, null), w($, null), n(X) && (w(X, null), await Br(), Or !== null && n(ge)?.flash(Or), Or = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), oe = M ? await Na({ day: M }, fa) : null;
    if (!oe) {
      Ia();
      return;
    }
    w(le, null), w($, null), w(X, { ...oe, photo: history.state?.photo ?? null }, !0);
  }
  mn(fa), Ct(() => {
    const M = n(X)?.photo, oe = n(Ne);
    !M || !oe || $t(async () => {
      const Le = await oe.indexOf(M);
      Le < 0 || n(X)?.photo !== M || (await oe.walkTo(Le), oe.flash(Le));
    });
  });
  const ds = (M) => j(Bt.photos({ limit: 500, ...n(Ze), ...M || {} }));
  async function fs() {
    const { photos: M } = n(be);
    try {
      await navigator.clipboard.writeText(Fp(
        {
          stacking: n(ne),
          sort: n(W),
          filters: n(z)
        },
        n(_e)
      )), At(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        A,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Fa(M) {
    M.key !== "Escape" || n(o) !== "grid" || n(le) || n($) || document.querySelector(".popover") || (n(X) ? lr() : n(_e).length ? Ke() : w(he, !1));
  }
  Ct(() => {
    document.title = n(X) ? `${Ar(n(X).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Da = Fm();
  Nt("popstate", nn, fa), Nt("keydown", nn, Fa, !0);
  var ja = Je(Da);
  {
    var Zs = (M) => {
      var oe = Wn(), Le = Je(oe);
      {
        let lt = /* @__PURE__ */ N(() => n(U) ? n(se) : null), _t = /* @__PURE__ */ N(() => !On && n(ne).on && n(_e).length > 1 ? Zn : null), sn = /* @__PURE__ */ N(() => On ? () => ot(Bt.signOut) : null);
        Sd(Le, () => n(s), (vn, Dt) => {
          Dt(vn, {
            get facets() {
              return n(q);
            },
            get filters() {
              return n(z);
            },
            get sort() {
              return n(W);
            },
            get dates() {
              return n(lt);
            },
            get stacking() {
              return n(ne);
            },
            get total() {
              return n(Me).total;
            },
            get tiles() {
              return n(Me).tiles;
            },
            get stacked() {
              return n(Me).stacked;
            },
            get loading() {
              return n(Me).loading;
            },
            get day() {
              return n(X);
            },
            onday: da,
            onleaveday: lr,
            get selecting() {
              return n(he);
            },
            get selectedTally() {
              return n(be);
            },
            onfilter: P,
            onsort: (pt) => w(W, pt, !0),
            ondates: (pt) => w(se, Qd(pt), !0),
            onstack: (pt) => w(ne, wi(pt), !0),
            get size() {
              return n(De);
            },
            onzoom: (pt) => w(De, zv(pt), !0),
            onclear: () => w(z, {}, !0),
            onselecting: (pt) => {
              w(he, pt, !0), pt || Ke();
            },
            oncopy: fs,
            get onstackthese() {
              return n(_t);
            },
            get fixing() {
              return n(Pn);
            },
            ondeselect: Ke,
            ontriage: () => w(o, "triage"),
            get onsignout() {
              return n(sn);
            }
          });
        });
      }
      x(M, oe);
    };
    Z(ja, (M) => {
      n(o) === "grid" && M(Zs);
    });
  }
  var Ba = p(ja, 2);
  {
    var hs = (M) => {
      pm(M, {});
    };
    Z(Ba, (M) => {
      r && M(hs);
    });
  }
  var _ = p(Ba, 2);
  let E;
  var C = h(_);
  {
    var F = (M) => {
      var oe = Mm(), Le = h(oe), lt = p(Le, 4);
      ft(lt, 21, () => ql, $n, (Yt, on, cr) => {
        var jt = mm();
        let En;
        var Jn = h(jt), wr = h(Jn), ln = p(Jn, 1, !0);
        B(() => {
          En = Ue(jt, 1, "nav svelte-1n46o8q", null, En, { on: cr === n(l) }), de(jt, "aria-current", cr === n(l) ? "page" : void 0), D(wr, n(on).id), D(ln, n(on).title);
        }), V("click", jt, () => w(l, cr, !0)), x(Yt, jt);
      });
      var _t = p(lt, 2);
      {
        var sn = (Yt) => {
          var on = _m(), cr = h(on);
          B(() => D(cr, n(xe).picker)), x(Yt, on);
        };
        Z(_t, (Yt) => {
          n(xe).picker && Yt(sn);
        });
      }
      var vn = p(_t, 2);
      {
        var Dt = (Yt) => {
          var on = Sm(), cr = Je(on);
          {
            var jt = (ln) => {
              var bn = xm(), wn = h(bn);
              {
                var Qn = (dr) => {
                  var fr = bm(), yn = Je(fr), hr = /* @__PURE__ */ N(() => ye.bind(null, !0)), Ya = p(yn, 2), Ua = h(Ya);
                  B(() => D(Ua, `in ${n(i) ?? ""}`)), V("click", yn, function(...Ka) {
                    n(hr)?.apply(this, Ka);
                  }), x(dr, fr);
                }, ur = (dr) => {
                  var fr = ym(), yn = Je(fr), hr = h(yn), Ya = p(yn, 2);
                  {
                    var Ua = (Ka) => {
                      var Kc = wm();
                      x(Ka, Kc);
                    };
                    Z(Ya, (Ka) => {
                      n(c)[0]?.scope === "whole inventory" && Ka(Ua);
                    });
                  }
                  B(() => D(hr, n(xe).relive)), V("click", yn, () => te(!0)), x(dr, fr);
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
          var En = p(cr, 2);
          {
            var Jn = (ln) => {
              var bn = km();
              x(ln, bn);
            };
            Z(En, (ln) => {
              n(O) && ln(Jn);
            });
          }
          var wr = p(En, 2);
          {
            let ln = /* @__PURE__ */ N(() => n(g)?.rules ?? []);
            K1(wr, {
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
              onpick: Q,
              oncheck: Y
            });
          }
          x(Yt, on);
        };
        Z(vn, (Yt) => {
          n($e) && Yt(Dt);
        });
      }
      var pt = p(vn, 2);
      {
        var Sn = (Yt) => {
          lm(Yt, {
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
            onpick: Q,
            onexclude: Qe
          });
        };
        Z(pt, (Yt) => {
          n(xe).tree && Yt(Sn);
        });
      }
      var ir = p(pt, 2);
      {
        let Yt = /* @__PURE__ */ N(() => n(g)?.rules ?? []), on = /* @__PURE__ */ N(() => n(g)?.unmatched ?? null);
        Cp(ir, {
          get rules() {
            return n(Yt);
          },
          get unmatched() {
            return n(on);
          },
          get busy() {
            return n(R);
          },
          ondelete: Ye,
          onmove: it
        });
      }
      var Mn = p(ir, 2);
      kp(Mn, { oncomplete: mt }), V("click", Le, () => w(o, "grid")), x(M, oe);
    };
    Z(C, (M) => {
      n(o) === "triage" && M(F);
    });
  }
  var G = p(C, 2), ie = h(G);
  {
    var Ce = (M) => {
      var oe = Pm(), Le = Je(oe), lt = h(Le), _t = p(Le, 2), sn = h(_t), vn = p(_t, 2);
      $h(vn, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(b);
        },
        get filesAt() {
          return n(m);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: Pe
      });
      var Dt = p(vn, 2);
      {
        var pt = (jt) => {
          fp(jt, {});
        };
        Z(Dt, (jt) => {
          n(xe).name === "dimensions" && jt(pt);
        });
      }
      var Sn = p(Dt, 2);
      {
        var ir = (jt) => {
          var En = Em(), Jn = h(En), wr = h(Jn), ln = p(Jn, 2), bn = h(ln);
          {
            var wn = (yn) => {
              var hr = cn("Already excluded.");
              x(yn, hr);
            }, Qn = (yn) => {
              var hr = cn();
              B(
                (Ya, Ua) => D(hr, `Saves ${Ya ?? ""} exclude ${n(We).length === 1 ? "rule" : "rules"}. Delete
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
          var ur = p(ln, 2), dr = h(ur), fr = p(ur, 2);
          B(
            (yn, hr) => {
              D(wr, `${yn ?? ""} ticked`), ur.disabled = n(R) || !n(We).length, D(dr, hr), fr.disabled = n(R);
            },
            [
              () => dt(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${dt(n(We).length)}`
            ]
          ), V("click", ur, Oe), V("click", fr, ae), x(jt, En);
        };
        Z(Sn, (jt) => {
          n(v).size && jt(ir);
        });
      }
      var Mn = p(Sn, 2);
      {
        let jt = /* @__PURE__ */ N(() => n(y) === n(d) ? n(g) : null);
        Tp(Mn, {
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
          onedit: Se,
          onconfirm: ke,
          onclear: ye
        });
      }
      var Yt = p(Mn, 2);
      {
        var on = (jt) => {
          var En = Tm(), Jn = h(En), wr = h(Jn);
          {
            var ln = (wn) => {
              var Qn = cn("No kept files match.");
              x(wn, Qn);
            }, bn = (wn) => {
              var Qn = cn();
              B((ur) => D(Qn, `${ur ?? ""} files${n(L).loading ? " · loading…" : ""}`), [() => dt(n(L).total ?? n(L).count)]), x(wn, Qn);
            };
            Z(wr, (wn) => {
              n(L).exhausted && !n(L).count ? wn(ln) : wn(bn, -1);
            });
          }
          x(jt, En);
        }, cr = (jt) => {
          var En = zm(), Jn = h(En);
          {
            var wr = (bn) => {
              var wn = Am();
              x(bn, wn);
            }, ln = (bn) => {
              var wn = Rm(), Qn = Je(wn), ur = h(Qn), dr = p(Qn, 2), fr = h(dr);
              B(() => {
                D(ur, `${n(xe).prompt ?? ""} on the left`), D(fr, `Its files appear here${n(xe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(bn, wn);
            };
            Z(Jn, (bn) => {
              n(xe).sheet === !1 ? bn(wr) : bn(ln, -1);
            });
          }
          x(jt, En);
        };
        Z(Yt, (jt) => {
          n(je) ? jt(on) : jt(cr, -1);
        });
      }
      B(() => {
        D(lt, n(xe).title), D(sn, n(xe).blurb);
      }), x(M, oe);
    };
    Z(ie, (M) => {
      n(o) === "triage" && M(Ce);
    });
  }
  var rt = p(ie, 2);
  {
    var nt = (M) => {
      var oe = Wn(), Le = Je(oe);
      zo(Le, () => n(o), (lt) => {
        {
          let _t = /* @__PURE__ */ N(() => n(o) === "grid" ? n(Ie) : ""), sn = /* @__PURE__ */ N(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), vn = /* @__PURE__ */ N(() => n(o) === "triage"), Dt = /* @__PURE__ */ N(() => n(o) === "grid" && n(he)), pt = /* @__PURE__ */ N(() => n(o) === "grid" ? n(Be) : "plain"), Sn = /* @__PURE__ */ N(() => n(o) === "grid" ? n(De) : void 0), ir = /* @__PURE__ */ N(() => !n(X)), Mn = /* @__PURE__ */ N(() => n(o) === "grid" && n(U) ? n(W) : null), Yt = /* @__PURE__ */ N(() => n(o) === "grid" ? wt : null);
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
                return n(se);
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
              onSweepEnd: ue,
              onState: (on) => w(L, { ...n(L), ...K(on) }, !0)
            }),
            (on) => w(ge, on, !0),
            () => n(ge)
          );
        }
      }), x(M, oe);
    };
    Z(rt, (M) => {
      (n(je) || n(o) === "grid") && M(nt);
    });
  }
  var ct = p(rt, 2);
  {
    var Ft = (M) => {
      var oe = Im(), Le = h(oe);
      {
        var lt = (Dt) => {
          var pt = Cm(), Sn = p(Je(pt), 2);
          V("click", Sn, lr), x(Dt, pt);
        }, _t = (Dt) => {
          var pt = Lm(), Sn = p(Je(pt), 2);
          V("click", Sn, () => w(z, {}, !0)), x(Dt, pt);
        }, sn = /* @__PURE__ */ N(() => Object.values(n(z)).some((Dt) => Dt.length)), vn = (Dt) => {
          var pt = Nm(), Sn = p(Je(pt), 2);
          {
            var ir = (Mn) => {
              var Yt = Om();
              V("click", Yt, () => location.assign("/add")), x(Mn, Yt);
            };
            Z(Sn, (Mn) => {
              On || Mn(ir);
            });
          }
          x(Dt, pt);
        };
        Z(Le, (Dt) => {
          n(X) ? Dt(lt) : n(sn) ? Dt(_t, 1) : Dt(vn, -1);
        });
      }
      x(M, oe);
    };
    Z(ct, (M) => {
      n(o) === "grid" && n(Me).total === 0 && !n(Me).loading && M(Ft);
    });
  }
  var jn = p(ct, 2);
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
              return n(Be);
            },
            get tall() {
              return n(De);
            },
            onMenu: wt,
            onActivate: Jt,
            onState: (Le) => w(pe, { ...n(pe), ...K(Le) }, !0)
          }),
          (Le) => w(Ne, Le, !0),
          () => n(Ne)
        );
      }
    };
    Z(jn, (M) => {
      n(X) && M(qa);
    });
  }
  var Kr = p(_, 2);
  {
    var zt = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => On ? null : n(le).name), Le = /* @__PURE__ */ N(() => n(X) ? null : (_t) => Ur({ photo: _t }, n(le).at)), lt = /* @__PURE__ */ N(() => On ? null : _n);
        lp(M, {
          get frames() {
            return n(le).frames;
          },
          get cover() {
            return n(le).cover;
          },
          get origin() {
            return n(le).origin;
          },
          get prints() {
            return n(le).prints;
          },
          get name() {
            return n(oe);
          },
          get still() {
            return n(le).still;
          },
          get fixing() {
            return n(Pn);
          },
          onfix: Oa,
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
      n(le) && M(zt);
    });
  }
  var an = p(Kr, 2);
  {
    var vs = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => Cn(n($)));
        _c(M, {
          get x() {
            return n($).x;
          },
          get y() {
            return n($).y;
          },
          get items() {
            return n(oe);
          },
          onclose: Dn
        });
      }
    };
    Z(an, (M) => {
      n($) && M(vs);
    });
  }
  var Ha = p(an, 2);
  let pl;
  var ml = h(Ha);
  {
    var Hc = (M) => {
      {
        let oe = /* @__PURE__ */ N(() => n(A)?.text), Le = /* @__PURE__ */ N(() => n(A)?.retries.size ? { label: "Try again", run: kt } : null);
        xi(M, {
          error: !0,
          get text() {
            return n(oe);
          },
          get action() {
            return n(Le);
          },
          onclose: () => w(A, null)
        });
      }
    };
    Z(ml, (M) => {
      n(A) && M(Hc);
    });
  }
  var Yc = p(ml, 2);
  {
    var Uc = (M) => {
      var oe = Wn(), Le = Je(oe);
      zo(Le, () => n(I), (lt) => {
        {
          let _t = /* @__PURE__ */ N(() => n(I)?.text), sn = /* @__PURE__ */ N(() => n(I)?.undo ? { label: "Undo", run: n(I).undo } : null);
          xi(lt, {
            get text() {
              return n(_t);
            },
            get action() {
              return n(sn);
            },
            onclose: () => w(I, null)
          });
        }
      }), x(M, oe);
    };
    Z(Yc, (M) => {
      n(I) && M(Uc);
    });
  }
  B(() => {
    E = Ue(_, 1, "shell", null, E, { bare: n(o) === "grid" }), pl = Ue(Ha, 1, "status", null, pl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(le) || n(he) && !n(X))
    });
  }), x(t, Da), Et();
}
Lt(["click"]);
Wf();
sl();
md(location.pathname === "/add" ? Uh : Dm, { target: document.getElementById("app") });
