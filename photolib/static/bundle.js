var Wo = Array.isArray, Wc = Array.prototype.indexOf, Ts = Array.prototype.includes, Ys = Array.from, Gc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Vc = Object.getOwnPropertyDescriptors, Xc = Object.prototype, Zc = Array.prototype, ki = Object.getPrototypeOf, _l = Object.isExtensible;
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
function Go(t, e, r = !1) {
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
const dn = 2, Sa = 4, Us = 8, Mi = 1 << 24, Kn = 16, Vn = 32, Rr = 64, yo = 128, Gn = 512, en = 1024, tn = 2048, rr = 4096, kn = 8192, Nn = 16384, oa = 32768, xo = 1 << 25, zr = 65536, As = 1 << 17, $c = 1 << 18, Pa = 1 << 19, eu = 1 << 20, gr = 1 << 25, aa = 65536, Rs = 1 << 21, ya = 1 << 22, Dr = 1 << 23, ea = Symbol("$state"), tu = Symbol("legacy props"), nu = Symbol(""), Ei = Symbol("attributes"), ko = Symbol("class"), So = Symbol("style"), Mo = Symbol("text"), xs = Symbol("form reset"), ss = new class extends Error {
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
      if ((e.f & yo) !== 0) {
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
function Vo(t) {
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
    Qo() && (n(r), Ks(() => (e === 0 && (a = $t(() => t(() => es(r)))), e += 1, () => {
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
      l.b = this, l.f |= yo, a(o);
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
        el(this.#o, e);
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
function O(t) {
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
function Xo(t) {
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
  var e = Xo(t);
  if (!t.equals(e) && (t.wv = rc(), (!ht?.is_fork || t.deps === null) && (ht !== null ? (ht.capture(t, e, !0), Eo?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Kt(t, en);
    return;
  }
  Pr || (tr !== null ? (Qo() || ht?.is_fork) && tr.set(t, e) : Vo(t));
}
function Wu(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && _r(() => {
        e.ac.abort(ss), e.ac = null;
      }), e.fn !== null && (e.teardown = yt), rs(e, 0), $o(e));
}
function Bi(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Ta(e);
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
      $s = !0, ht = this, this.#m();
    } finally {
      wl = 0, To = null, _a = null, ks = null, $s = !1, ht = null, tr = null, ta.clear();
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
    for (let v = Qs; v !== null; v = v.#t) {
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
      !$s && !$a && er(() => {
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
    if (To = e, e.b?.is_pending && (e.f & (Sa | Us | Mi)) !== 0 && (e.f & oa) === 0) {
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
      e === null ? Qs = r : e.#t = r, r === null ? ha = e : r.#n = e, this.linked = !1;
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
    Fr(t, To);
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
      ) : (o & (ya | Kn)) !== 0 && (o & tn) === 0 && Zo(s, e, a) && (Kt(s, tn), Jo(
        /** @type {Effect} */
        s
      ));
    }
}
function Zo(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Ts.call(e, s))
        return !0;
      if ((s.f & dn) !== 0 && Zo(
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
function Jo(t) {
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
function te(t, e) {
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
      (t.f & tn) !== 0 && Xo(s), tr === null && Vo(s);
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
        (i & Kn) !== 0 && xr !== null && xr.add(d), r !== null ? r.push(d) : Jo(d);
      }
    }
}
function Pt(t) {
  if (typeof t != "object" || t === null || ea in t)
    return t;
  const e = ki(t);
  if (e !== Xc && e !== Zc)
    return t;
  var r = /* @__PURE__ */ new Map(), a = Wo(t), s = /* @__PURE__ */ te(0), o = ra, l = (i) => {
    if (ra === o)
      return i();
    var c = bt, u = ra;
    Xn(null), Sl(o);
    var d = i();
    return Xn(c), Sl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ te(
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
          var v = /* @__PURE__ */ te(u.value);
          return r.set(c, v), v;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ te(Qt));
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
          var g = Pt(v ? i[c] : Qt), y = /* @__PURE__ */ te(g);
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
            var y = r.get(g + "");
            y !== void 0 ? w(y, Qt) : g in i && (y = l(() => /* @__PURE__ */ te(Qt)), r.set(g + "", y));
          }
        if (v === void 0)
          (!f || wa(i, c)?.writable) && (v = l(() => /* @__PURE__ */ te(void 0)), w(v, Pt(u)), r.set(c, v));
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
    Gi = wa(e, "firstChild").get, Vi = wa(e, "nextSibling").get, _l(t) && (t[ko] = void 0, t[Ei] = null, t[So] = void 0, t.__e = void 0), _l(r) && (r[Mo] = void 0);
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
function Qo() {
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
function $o(t, e = !1) {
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
  ), r = !0), t.f |= xo, $o(t, e && !r), rs(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ji(t), t.f ^= xo, t.f |= Nn;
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
function el(t, e) {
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
      ) : e === o && (r ? Kt(o, tn) : (o.f & en) !== 0 && Kt(o, rr), Jo(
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
      if (Qo() && (t.f & Gn) !== 0)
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
    (o.f & Gn) !== 0 && (o.f ^= Gn, o.f &= ~aa), o.v !== Qt && Vo(o), o.ac !== null && _r(() => {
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
      (e & (Kn | Mi)) !== 0 ? ld(t) : $o(t), Ji(t);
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
      return ((l.f & en) === 0 && l.reactions !== null || lc(l)) && (i = Xo(l)), ta.set(l, i), i;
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
const Xa = Symbol("events"), ic = /* @__PURE__ */ new Set(), Ao = /* @__PURE__ */ new Set();
function cc(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || Ro.call(e, o), !o.cancelBubble)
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
function X(t, e, r) {
  (e[Xa] ??= {})[t] = r;
}
function Lt(t) {
  for (var e = 0; e < t.length; e++)
    ic.add(t[e]);
  for (var r of Ao)
    r(t);
}
let Ml = null;
function Ro(t) {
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
let zo = !0;
function I(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[Mo] ??= t.nodeValue) && (t[Mo] = r, t.nodeValue = `${r}`);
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
        o && (y.c = o), s && (a.$$events = s), zo = l, c = t(g, a) || {}, zo = !0, Et();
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
            S === void 0 ? (R.addEventListener(b, Ro, { passive: m }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return f(Ys(ic)), Ao.add(f), () => {
      for (var g of v)
        for (const m of [e, document]) {
          var y = (
            /** @type {Map<string, number>} */
            ps.get(m)
          ), b = (
            /** @type {number} */
            y.get(g)
          );
          --b == 0 ? (m.removeEventListener(g, Ro), y.delete(g), y.size === 0 && ps.delete(m)) : y.set(g, b);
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
function Po(t, e, r) {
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
            Co(t, Ys(o.done)), f.delete(o), f.size === 0 && (t.outrogroups = null);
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
    Co(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Co(t, e, r = !0) {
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
      el(o, l);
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
      Wo(R) ? R : R == null ? [] : Ys(R)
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
    for (var R = f.length, A = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      ht
    ), L = Xi(), q = 0; q < R; q += 1) {
      var H = f[q], D = a(H, q), z = y ? null : i.get(D);
      z ? (z.v && Ea(z.v, H), z.i && Ea(z.i, q), L && N.unskip_effect(z.e)) : (z = kd(
        i,
        y ? l : El ??= Tr(),
        H,
        D,
        q,
        s,
        e,
        r
      ), y || (z.e.f |= gr), i.set(D, z)), A.add(D);
    }
    if (R === 0 && o && !d && (y ? d = Yn(() => o(l)) : (d = Yn(() => o(El ??= Tr())), d.f |= gr)), R > A.size && ou(), !y)
      if (g.set(N, A), L) {
        for (const [W, K] of i)
          A.has(W) || N.skip_effect(K.e);
        N.oncommit(b), N.ondiscard(m);
      } else
        b(N);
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
          var R = g[0], A;
          d = R.prev;
          var N = f[0], L = f[f.length - 1];
          for (A = 0; A < f.length; A += 1)
            Za(f[A], R, r);
          for (A = 0; A < g.length; A += 1)
            u.delete(g[A]);
          Nr(t, N.prev, L.next), Nr(t, d, N), Nr(t, L, R), c = R, d = L, k -= 1, f = [], g = [];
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
      z.pending.size === 0 && (Co(t, Ys(z.done)), t.outrogroups?.delete(z));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var q = [];
    if (u !== void 0)
      for (m of u)
        (m.f & kn) === 0 && q.push(m);
    for (; c !== null; )
      (c.f & kn) === 0 && c !== t.fallback && q.push(c), c = Wa(c.next);
    var H = q.length;
    if (H > 0) {
      var D = (a & Ti) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < H; k += 1)
          q[k].nodes?.a?.measure();
        for (k = 0; k < H; k += 1)
          q[k].nodes?.a?.fix();
      }
      yd(t, q, D);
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
  if ((m.nodes.t ??= []).push(b), s && zo) {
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
    ), A = [];
    if (R > 0) {
      var N = !1;
      if (d)
        for (var L = Math.ceil(R / 16.666666666666668), q = 0; q <= L; q += 1) {
          var H = k + S * f(q / L), D = Tl(d(H, 1 - H));
          A.push(D), N ||= D.overflow === "hidden";
        }
      N && (t.style.overflow = "hidden"), b = () => {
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
    m = t.animate(A, { duration: R, fill: "forwards" }), m.onfinish = () => {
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
function Gs(t) {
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
    t[ko]
  );
  if (l !== r || l === void 0) {
    var i = Pd(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[ko] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function eo(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function Ot(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[So]
  );
  if (s !== e) {
    var o = Cd(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[So] = e;
  } else a && (Array.isArray(a) ? (eo(t, r?.[0], a[0]), eo(t, r?.[1], a[1], "important")) : eo(t, r, a));
  return a;
}
function Ja(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!Wo(e))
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
function ce(t, e, r, a) {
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
    if (o = to(t) ? no(o) : o, r(o), ht !== null && a.add(ht), await Br(), o !== (o = e())) {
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
  $t(e) == null && t.value && (r(to(t) ? no(t.value) : t.value), ht !== null && a.add(ht)), Ks(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ht
      );
      if (a.has(o))
        return;
    }
    to(t) && s === no(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function to(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function no(t) {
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
function ro(t, e) {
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
        ro(r(...i), t) || (e(t, ...i), l && ro(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & xo; )
        c = c.parent;
      const u = () => {
        i && ro(r(...i), t) && e(null, ...i);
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
    v = wa(t, e)?.set ?? (f && e in t ? (A) => t[e] = A : void 0);
  }
  var g, y = !1;
  o ? [g, y] = Nu(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = d(), v && (du(), v(g)));
  var b;
  if (b = () => {
    var A = (
      /** @type {V} */
      t[e]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (r & yu) === 0)
    return b;
  if (v) {
    var m = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, N) {
        return arguments.length > 0 ? ((!N || m || y) && v(N ? b() : A), A) : b();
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
    (function(A, N) {
      if (arguments.length > 0) {
        const L = N ? n(S) : o ? Pt(A) : A;
        return w(S, L), k = !0, i !== void 0 && (i = L), A;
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
  return (e === "long" ? Ud : Kd).format(Vs(t));
}
const Wd = new Intl.DateTimeFormat(void 0, { month: "long" }), rl = new Intl.DateTimeFormat(void 0, { month: "short" }), Gd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), gc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Vs(t) {
  const [e, r, a] = t.split("-").map(Number);
  return new Date(e, r - 1, a);
}
function Vd(t) {
  return t ? { name: rl.format(Vs(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Xd(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Vs(t);
  return {
    month: rl.format(r),
    year: e ? t.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: gc.format(r)
  };
}
function Zd(t, e, r) {
  if (!t) return [["No date", ""]];
  const a = Vs(t), s = t.slice(0, 4), o = Gd.format(a), l = gc.format(a);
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
}, Lo = (t) => `/api/import/t/${t.s}.webp`, $d = (t) => `/api/import/p/${t.s}.webp`, ef = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Os = (t) => ef[t.hint], mc = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Oo = (t) => t ? Ar(t) : "No reliable date";
function tf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Xs(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const No = (t, e, r = e + "s") => `${dt(t)} ${t === 1 ? e : r}`, Io = (t, e) => [t && No(t, "photo"), e && No(e, "video")].filter(Boolean).join(" and "), Fo = "http://www.w3.org/2000/svg", Xr = {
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
function ao(t) {
  Un = of(t), sl();
  for (const e of Do) e(Un);
  return Un;
}
function af(t) {
  return Do.add(t), () => Do.delete(t);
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
    const A = -b / R;
    return { dx: k * A, dy: S * A };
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
const so = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function oo(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
const vf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, gf = 0;
function pf() {
  if (va) return va;
  const t = document.createElementNS(Fo, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), va = document.createElementNS(Fo, "defs"), t.appendChild(va), document.body.appendChild(t), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${vf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function Zt(t) {
  const e = `glass-refract-${++gf}`, r = document.createElementNS(Fo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), pf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    t.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), t.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function f() {
    const A = getComputedStyle(t), N = A.borderTopLeftRadius, L = Number.parseFloat(A.getPropertyValue("--glass-roundness"));
    return {
      ...Un,
      shapeRadius: N.endsWith("px") ? Number.parseFloat(N) : Un.shapeRadius,
      shapeRoundness: L ? 2 ** L : Un.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", cf(a, s, f()));
  }
  function y() {
    if (a < 2 || s < 2) return;
    const A = f(), N = hf(a, s, o, ff(a, s, A)), L = A.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${N.url}" result="map"/>` + oo(N.scale * (1 + L), so[0], "r") + oo(N.scale, so[1], "g") + oo(N.scale * (1 - L), so[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++l}`, d = `url(#${r.id})`, v();
    const q = getComputedStyle(t).backdropFilter.includes("url(");
    q || (d = "", v()), t.classList.toggle("bends", q), u = c.map((H) => Un[H]).join(" ");
  }
  function b() {
    i || (i = requestAnimationFrame(() => {
      i = 0, y();
    }));
  }
  const m = new ResizeObserver(([A]) => {
    const N = A.borderBoxSize?.[0], L = N ? { w: Math.round(N.inlineSize), h: Math.round(N.blockSize) } : { w: Math.round(A.contentRect.width), h: Math.round(A.contentRect.height) };
    L.w === a && L.h === s || (a = L.w, s = L.h, g(), b());
  });
  m.observe(t);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), b();
  }
  S();
  const R = af(() => {
    g(), c.map((A) => Un[A]).join(" ") !== u ? b() : v();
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
      B(() => I(v, r())), x(u, d);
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
        ce(c, "title", e.batch.source), I(u, d);
      },
      [() => Xs(e.batch.source)]
    ), x(i, c);
  }, a = /* @__PURE__ */ O(() => e.batch.summary), s = /* @__PURE__ */ O(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ O(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ O(() => [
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
  ol(t, {
    middle: !0,
    children: (i, c) => {
      var u = Af(), d = Je(u);
      let v;
      var f = p(h(d));
      {
        var g = (H) => {
          var D = wf();
          x(H, D);
        }, y = (H) => {
          var D = yf();
          x(H, D);
        };
        Z(f, (H) => {
          n(a).complete ? H(g) : H(y, -1);
        });
      }
      var b = p(d, 2);
      {
        var m = (H) => {
          var D = xf(), z = p(Je(D), 2), W = p(h(z));
          r(W), x(H, D);
        }, k = (H) => {
          var D = kf(), z = p(Je(D), 2), W = h(z);
          r(W), x(H, D);
        }, S = (H) => {
          var D = Ef(), z = p(Je(D), 2), W = h(z), K = p(W);
          r(K);
          var le = p(K), Q = p(z, 2), ye = h(Q);
          ft(ye, 17, () => n(a).problems, (G) => G.name + G.why, (G, Ye) => {
            var ge = Sf(), ue = h(ge), Ee = h(ue), ee = p(ue, 2), he = h(ee);
            B(() => {
              I(Ee, n(Ye).name), I(he, n(Ye).why);
            }), x(G, ge);
          });
          var ae = p(ye, 2);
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
        Z(b, (H) => {
          n(a).complete ? H(m) : n(a).checked ? H(S, -1) : H(k, 1);
        });
      }
      var R = p(b, 2);
      ft(R, 21, () => n(l), ([H, D]) => H, (H, D) => {
        var z = /* @__PURE__ */ O(() => $r(n(D), 2));
        let W = () => n(z)[0], K = () => n(z)[1];
        var le = Tf(), Q = h(le), ye = h(Q), ae = p(Q), Se = h(ae);
        B(() => {
          I(ye, W()), I(Se, K());
        }), x(H, le);
      });
      var A = p(R, 2), N = h(A), L = p(N, 2), q = h(L);
      B(() => {
        v = Ue(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), I(q, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), X("click", N, function(...H) {
        e.onread?.apply(this, H);
      }), X("click", L, () => {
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
  }), s = /* @__PURE__ */ te(null), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(0);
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
    B(() => I(y, n(v).label)), X("click", f, () => i(n(v))), x(d, f);
  }), pn(c, (d) => w(s, d), () => n(s)), Xt(c, (d) => Zt?.(d)), B(() => u = Ot(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", c, function(...d) {
    ll?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ar(1, c, () => Ns, () => ({ duration: 140 })), ar(2, c, () => Ns, () => ({ duration: 90 })), x(t, c), Et();
}
Lt(["keydown", "contextmenu", "click"]);
var Lf = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Of = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function lo(t, e) {
  Mt(e, !0);
  let r = J(e, "no", 3, "Keep reviewing"), a = J(e, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Ct(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Of(), l = h(o), i = h(l), c = h(i), u = p(i, 2);
  us(u, () => e.children);
  var d = p(u, 2), v = h(d);
  {
    var f = (m) => {
      var k = Lf(), S = h(k);
      B(() => I(S, r())), X("click", k, function(...R) {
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
    ce(o, "aria-label", e.title), I(c, e.title), y = Ue(g, 1, "menu svelte-boz1c", null, y, { go: !a(), lasting: a() }), I(b, e.yes);
  }), Nt("cancel", o, (m) => {
    m.preventDefault(), e.onno();
  }), X("click", o, (m) => m.target === n(s) && e.onno()), X("keydown", o, (m) => m.stopPropagation()), X("click", g, function(...m) {
    e.onyes?.apply(this, m);
  }), x(t, o), Et();
}
Lt(["click", "keydown"]);
const Gr = 236, Nf = 300, ba = 6, Ms = 8, jo = 12, If = 42, Fl = 58, bc = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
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
  return xa(t) || xa(e) ? jo : ba;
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
  c && t.at(-1)?.panels?.length === 0 && (r += jo - ba);
  const g = [], y = [];
  let b = 0;
  e.forEach((k, S) => {
    S && (b += yc(e[S - 1], k));
    const R = Math.round(b);
    if (xa(k) && (b += Ms), k.items.forEach((A, N) => {
      N && (b += ba);
      const L = Math.round(b);
      b += bc(A) * l, g.push({ index: A.index, twin: A.twin, x: L, y: v, w: Math.round(b) - L, h: i });
    }), xa(k)) {
      b += Ms;
      const { g: A, size: N } = k.unit, L = s ? a : Math.round(b) - R;
      y.push({ g: A, size: N, x: R, w: L, h: v + i + f, label: u, last: d });
    }
  });
  const m = v + i + (c ? f : 0);
  return t.push({ top: r, height: m, tiles: g, panels: y }), r + m + (c ? d ? jo : 0 : ba);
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
function io(t) {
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
    const e = Uint8Array.from(atob(t), (K) => K.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let y = c ? 6 : 5, b = 0;
    const m = (K, le, Q) => {
      const ye = [];
      for (let ae = 0; ae < le; ae++)
        for (let Se = ae ? 0 : 1; Se * le < K * (le - ae); Se++) {
          const G = e[y + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ye.push((G / 7.5 - 1) * Q);
        }
      return ye;
    }, k = m(f, g, i), S = m(3, 3, u * 1.25), R = m(3, 3, d * 1.25), A = f / g, N = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), L = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), q = document.createElement("canvas");
    q.width = N, q.height = L;
    const H = q.getContext("2d", { willReadFrequently: !0 }), D = H.createImageData(N, L), z = [], W = [];
    for (let K = 0, le = 0; K < L; K++)
      for (let Q = 0; Q < N; Q++, le += 4) {
        let ye = s, ae = o, Se = l;
        for (let ue = 0; ue < f; ue++) z[ue] = Math.cos(Math.PI / N * (Q + 0.5) * ue);
        for (let ue = 0; ue < g; ue++) W[ue] = Math.cos(Math.PI / L * (K + 0.5) * ue);
        for (let ue = 0, Ee = 0; ue < g; ue++)
          for (let ee = ue ? 0 : 1; ee * g < f * (g - ue); ee++, Ee++)
            ye += k[Ee] * z[ee] * W[ue] * 2;
        for (let ue = 0, Ee = 0; ue < 3; ue++)
          for (let ee = ue ? 0 : 1; ee < 3 - ue; ee++, Ee++) {
            const he = z[ee] * W[ue] * 2;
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
function Kf(t, e) {
  Mt(e, !0);
  const r = /* @__PURE__ */ O(() => [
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
        m = Ue(b, 1, "svelte-1q5l86f", null, m, S), I(k, y);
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
      B(() => I(m, e.shot.old ? "Turned down before" : "Discarded")), x(g, y);
    };
    Z(d, (g) => {
      e.kept ? g(v) : g(f, -1);
    });
  }
  B(
    (g, y) => {
      s = Ue(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), ce(a, "data-shot", e.shot.s), ce(a, "data-at", e.box.index), o = Ot(a, "", o, g), ce(l, "aria-label", e.shot.files[0]), ce(i, "src", y), ce(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${kc(e.shot.th)})` : null
      }),
      () => Lo(e.shot)
    ]
  ), X("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), X("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), X("click", u, function(...g) {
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
function Bo(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ te(Pt(il()));
  const a = /* @__PURE__ */ O(() => n(r) === "dark" ? "White background" : "Black background");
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
  }), X("click", s, () => w(r, cl(n(r) === "dark" ? "light" : "dark"), !0)), x(t, s), Et();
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
  Bo(b, {}), Xt(i, (m) => Zt?.(m)), Ca(() => qr(i, "clientHeight", s)), B(() => l = Ue(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), X("click", u, () => location.assign("/")), x(t, o), Et();
}
Lt(["click"]);
var Qf = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), $f = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), eh = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), th = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), nh = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), rh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), ah = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), sh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), oh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function lh(t, e) {
  Mt(e, !0);
  const r = 15, a = /* @__PURE__ */ O(() => e.members[e.index]), s = /* @__PURE__ */ O(() => n(a).twin ?? e.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ O(() => {
    const re = e.members.findIndex((Ze) => Ze.g === n(a).g), Re = e.members.filter((Ze) => Ze.g === n(a).g).length, Ve = Re > r ? e.index : re + Math.floor((Re - 1) / 2), et = Math.max(0, Math.min(Ve - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(et, et + r).map((Ze, je) => ({ item: Ze, at: et + je }));
  }), l = /* @__PURE__ */ O(() => e.members.map((re, Re) => ({ item: re, at: Re })).filter(({ item: re, at: Re }) => Math.abs(Re - e.index) < 2 || re.g === n(a).g && Math.abs(Re - e.index) < 12));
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
    e.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = oh(), g = h(f), y = h(g), b = h(y), m = p(y, 2), k = h(m), S = p(m, 2);
  {
    var R = (re) => {
      var Re = Qf(), Ve = h(Re);
      B((et) => I(Ve, et), [() => Os(n(a))]), x(re, Re);
    }, A = /* @__PURE__ */ O(() => Os(n(a)));
    Z(S, (re) => {
      n(A) && re(R);
    });
  }
  var N = p(S, 4), L = h(N), q = p(N, 2);
  Xt(q, (re) => Zt?.(re));
  var H = p(g, 2), D = h(H);
  Xt(D, (re) => Zt?.(re));
  var z = p(D, 2);
  let W;
  var K = h(z);
  ft(K, 21, () => n(l), ({ item: re, at: Re }) => re.s, (re, Re) => {
    let Ve = () => n(Re).item, et = () => n(Re).at;
    const Ze = /* @__PURE__ */ O(() => u(Ve()));
    var je = $f();
    let tt, _e;
    B(
      (Ie, Be) => {
        ce(je, "src", Ie), tt = Ue(je, 1, "svelte-nogjv9", null, tt, { now: et() === e.index }), _e = Ot(je, "", _e, Be);
      },
      [
        () => $d(Ve()),
        () => ({
          width: `${n(Ze).w ?? ""}px`,
          height: `${n(Ze).h ?? ""}px`,
          "background-image": `url(${Lo(Ve()) ?? ""})`
        })
      ]
    ), x(re, je);
  });
  var le = p(K, 2);
  {
    var Q = (re) => {
      var Re = eh();
      x(re, Re);
    };
    Z(le, (re) => {
      n(s) && re(Q);
    });
  }
  var ye = p(z, 2);
  {
    var ae = (re) => {
      const Re = /* @__PURE__ */ O(() => u(n(s)));
      var Ve = th(), et = h(Ve), Ze = h(et);
      let je;
      var tt = p(et, 2), _e = h(tt);
      B(
        (Ie) => {
          ce(Ze, "src", `/d/${n(s).s ?? ""}.webp`), je = Ot(Ze, "", je, {
            width: `${n(Re).w ?? ""}px`,
            height: `${n(Re).h ?? ""}px`
          }), I(_e, `Already in your library${Ie ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Oo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(re, Ve);
    };
    Z(ye, (re) => {
      n(s) && re(ae);
    });
  }
  var Se = p(ye, 2);
  Xt(Se, (re) => Zt?.(re));
  var G = p(H, 2), Ye = h(G);
  ft(Ye, 21, () => n(o), ({ item: re, at: Re }) => re.s, (re, Re) => {
    let Ve = () => n(Re).item, et = () => n(Re).at;
    var Ze = nh();
    let je;
    var tt = h(Ze);
    B(
      (_e) => {
        je = Ue(Ze, 1, "small svelte-nogjv9", null, je, {
          now: et() === e.index,
          out: !e.kept[Ve().s],
          linked: et() > 0 && e.members[et() - 1].g === Ve().g
        }), ce(Ze, "aria-label", Ve().files[0]), ce(tt, "src", _e);
      },
      [() => Lo(Ve())]
    ), X("click", Ze, () => e.ongo(et() - e.index)), x(re, Ze);
  }), pn(Ye, (re) => w(v, re), () => n(v));
  var ge = p(Ye, 2), ue = h(ge);
  {
    var Ee = (re) => {
      var Re = ah(), Ve = h(Re);
      {
        var et = (je) => {
          var tt = rh(), _e = p(Je(tt));
          B(() => I(_e, ` of ${e.group.length ?? ""}`)), x(je, tt);
        }, Ze = (je) => {
          var tt = cn();
          B((_e) => I(tt, `${_e ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), x(je, tt);
        };
        Z(Ve, (je) => {
          e.best ? je(et) : je(Ze, -1);
        });
      }
      x(re, Re);
    };
    Z(ue, (re) => {
      e.group.length > 1 && re(Ee);
    });
  }
  var ee = p(ue, 2);
  let he;
  var me = h(ee), Te = p(ee, 2), Ae = h(Te), xe = p(Ae), $e = h(xe), Pe = p(Te, 2);
  {
    var De = (re) => {
      var Re = sh();
      X("click", Re, function(...Ve) {
        e.onbest?.apply(this, Ve);
      }), x(re, Re);
    };
    Z(Pe, (re) => {
      e.group.length > 1 && re(De);
    });
  }
  Xt(ge, (re) => Zt?.(re)), pn(f, (re) => w(d, re), () => n(d)), B(
    (re, Re, Ve, et) => {
      ce(f, "aria-label", n(a).files[0]), I(b, re), I(k, `${Re ?? ""}${Ve ?? ""} · ${et ?? ""}`), I(L, `${e.index + 1} of ${e.members.length ?? ""}`), D.disabled = e.index === 0, W = Ue(z, 1, "svelte-nogjv9", null, W, { out: !e.kept[n(a).s] }), Se.disabled = e.index === e.members.length - 1, he = Ue(ee, 1, "state svelte-nogjv9", null, he, { gone: !e.kept[n(a).s] }), I(me, e.kept[n(a).s] ? "Keeping" : "Discarded"), I(Ae, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), I($e, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Oo(mc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), Nt("cancel", f, (re) => {
    re.preventDefault(), e.onclose();
  }), Nt("wheel", f, (re) => re.preventDefault()), X("click", q, function(...re) {
    e.onclose?.apply(this, re);
  }), X("click", D, () => e.ongo(-1)), qr(K, "clientWidth", (re) => w(i, re)), qr(K, "clientHeight", (re) => w(c, re)), X("click", Se, () => e.ongo(1)), X("click", Te, function(...re) {
    e.onflip?.apply(this, re);
  }), x(t, f), Et();
}
Lt(["click"]);
var ih = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ch = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), uh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), dh = /* @__PURE__ */ T("<div><!></div>"), fh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), hh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), vh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), gh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), ph = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), mh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Bl = /* @__PURE__ */ T("<li> </li>"), _h = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), bh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), wh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), yh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), xh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), kh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Sh(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ te([]), o = /* @__PURE__ */ te(Pt({})), l = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te("all"), u = /* @__PURE__ */ te([]), d = /* @__PURE__ */ te(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ te(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ te(!1), y = /* @__PURE__ */ te(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ te([]), m = /* @__PURE__ */ te(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ te(0), S = /* @__PURE__ */ te(0), R = /* @__PURE__ */ te(800), A = /* @__PURE__ */ te(56);
  const N = /* @__PURE__ */ O(() => xc(n(s))), L = /* @__PURE__ */ O(() => new Set([...n(N).values()].filter((j) => j.length > 1).map((j) => io(j).s))), q = /* @__PURE__ */ O(() => Ff(n(u), n(k))), H = /* @__PURE__ */ O(() => n(q).rows.filter((j) => j.top + j.height > n(S) - a && j.top < n(S) + n(R) + a)), D = /* @__PURE__ */ O(() => {
    const j = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const U of n(s))
      n(o)[U.s] ? (j.keeping += 1, j.bytes += U.bytes, U.k === "video" && (j.videos += 1)) : U.old || (j.discarding += 1);
    return j;
  }), z = /* @__PURE__ */ O(() => Io(n(D).keeping - n(D).videos, n(D).videos)), W = /* @__PURE__ */ O(() => Object.keys(Es).map((j) => [
    j,
    n(s).reduce((U, fe) => U + (Es[j].has(fe, n(N), n(o)) ? 1 : 0), 0)
  ]));
  async function K() {
    try {
      w(s, Bf((await Hn.shots()).shots)), w(o, Object.fromEntries(n(s).map((j) => [j.s, j.keep])), !0), n(l) ? w(u, jl(n(c), n(s), n(o))) : await ae(Q.view ?? n(c)), w(l, !0);
    } catch (j) {
      w(i, j.message, !0);
    }
  }
  const le = "photos.import.places";
  let Q = {};
  const ye = () => {
    n(l) && (Q = {
      ...Q,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(le, JSON.stringify(Q)));
  };
  mn(() => {
    const j = JSON.parse(sessionStorage.getItem(le) ?? "{}");
    j.of === e.batch.created_at && (Q = j), K();
  });
  async function ae(j) {
    ye();
    const U = j === n(c) && n(l) ? 0 : Q[j] ?? 0;
    w(c, j, !0), w(u, jl(j, n(s), n(o), n(N))), w(d, 0), w(v, f = !1, !0), await Br(), scrollTo(0, U);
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
        w(i, "");
      } catch (U) {
        await K(), w(i, `That was not saved. ${U.message}`);
      }
    });
  }
  function Ye(j) {
    const U = j.filter(([fe, Ce]) => n(o)[fe.s] !== Ce).map(([fe, Ce]) => [fe.s, Ce]);
    return U.length ? (w(b, [
      ...n(b),
      U.map(([fe, Ce]) => [fe, !Ce])
    ]), G(U), !0) : !1;
  }
  function ge() {
    const j = n(b).at(-1);
    if (!j) return;
    w(b, n(b).slice(0, -1)), G(j);
    const U = n(u).findIndex((fe) => fe.s === j[0][0]);
    U >= 0 && me(U);
  }
  const ue = (j, U) => Ye(n(N).get(j).map((fe) => [fe, U]));
  function Ee(j) {
    const U = io(n(N).get(j));
    Ye(n(N).get(j).map((fe) => [fe, fe === U])), n(g) && n(u).includes(U) && me(n(u).indexOf(U));
  }
  function ee(j) {
    w(d, j, !0), f = w(g, !0);
  }
  function he(j) {
    const U = [
      { label: "Open", run: () => ee(n(u).indexOf(j)) },
      {
        label: n(o)[j.s] ? "Discard" : "Keep",
        run: () => Ye([[j, !n(o)[j.s]]])
      }
    ];
    return n(N).get(j.g).length < 2 ? U : [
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
    w(d, Math.min(Math.max(j, 0), n(u).length - 1), !0), w(v, f = !0, !0), n(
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
    U && (w(d, Number(U.dataset.at), !0), f = !0, w(v, !1));
  }
  function $e(j) {
    if (n(y) || n(m) || !n(u).length || j.altKey || j.metaKey) return;
    const U = j.key.length === 1 ? j.key.toLowerCase() : j.key, fe = n(u)[n(d)];
    if (j.ctrlKey) {
      if (U !== "z") return;
      ge();
    } else if (U === "Escape") w(g, !1);
    else if (U === "?") w(y, "keys");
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
          w(g, !n(g)), w(v, !0);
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
    !n(g) && !j.ctrlKey && U.length === 1 && w(v, f, !0), j.preventDefault();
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
    const U = n(N).get(j.g), fe = U.filter((ne) => n(o)[ne.s]), Ce = j.size < U.length ? `${j.size} of ${U.length} alike` : `${U.length} alike`;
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
      w(A, j, !0);
    },
    children: (j, U) => {
      var fe = Wn(), Ce = Je(fe);
      ft(Ce, 17, () => n(W), ([ne, be]) => ne, (ne, be) => {
        var ze = /* @__PURE__ */ O(() => $r(n(be), 2));
        let P = () => n(ze)[0], $ = () => n(ze)[1];
        var Y = Wn(), se = Je(Y);
        {
          var Me = (we) => {
            var ve = ih();
            let ke;
            var Ne = h(ve), qe = p(Ne), Ge = h(qe);
            B(
              (Qe) => {
                ke = Ue(ve, 1, "menu", null, ke, { on: n(c) === P() }), ce(ve, "aria-pressed", n(c) === P()), I(Ne, `${Es[P()].label ?? ""} `), I(Ge, Qe);
              },
              [() => dt($())]
            ), X("click", ve, () => ae(P())), x(we, ve);
          };
          Z(se, (we) => {
            ($() || P() === "all" || P() === n(c)) && we(Me);
          });
        }
        x(ne, Y);
      }), x(j, fe);
    },
    $$slots: { default: !0 }
  });
  var Ze = p(et, 2);
  let je;
  var tt = h(Ze);
  let _e;
  ft(tt, 21, () => n(H), (j) => j.top, (j, U) => {
    var fe = Wn(), Ce = Je(fe);
    {
      var ne = (ze) => {
        var P = hh();
        let $;
        var Y = h(P);
        ft(Y, 17, () => n(U).panels, (Me) => Me.x, (Me, we) => {
          var ve = dh();
          let ke, Ne;
          var qe = h(ve);
          {
            var Ge = (Qe) => {
              const He = /* @__PURE__ */ O(() => Re(n(we)));
              var it = uh(), mt = Je(it), St = h(mt), Rt = h(St), qt = p(St, 2);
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
              var Ht = p(mt, 2);
              {
                var pe = (It) => {
                  var rn = ch(), de = Je(rn), Fe = p(de, 2), Ke = p(Fe, 2);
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
            ke = Ue(ve, 1, "panel svelte-1bn1j5r", null, ke, { first: n(we).label, last: n(we).last }), Ne = Ot(ve, "", Ne, {
              left: `${n(we).x ?? ""}px`,
              width: `${n(we).w ?? ""}px`,
              height: `${n(we).h ?? ""}px`
            });
          }), x(Me, ve);
        });
        var se = p(Y, 2);
        ft(se, 17, () => n(U).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, we) => {
          var ve = Wn(), ke = Je(ve);
          {
            var Ne = (Ge) => {
              var Qe = fh();
              let He;
              var it = h(Qe);
              B(() => {
                He = Ot(Qe, "", He, {
                  left: `${n(we).x ?? ""}px`,
                  top: `${n(we).y ?? ""}px`,
                  width: `${n(we).w ?? ""}px`,
                  height: `${n(we).h ?? ""}px`
                }), ce(it, "src", `/t/${n(we).twin.s ?? ""}.webp`);
              }), x(Ge, Qe);
            }, qe = (Ge) => {
              const Qe = /* @__PURE__ */ O(() => n(u)[n(we).index]);
              {
                let He = /* @__PURE__ */ O(() => n(L).has(n(Qe).s)), it = /* @__PURE__ */ O(() => n(v) && n(d) === n(we).index);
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
                    mt.preventDefault(), w(d, n(we).index, !0), w(m, { x: mt.clientX, y: mt.clientY, shot: n(Qe) });
                  }
                });
              }
            };
            Z(ke, (Ge) => {
              n(we).twin ? Ge(Ne) : Ge(qe, -1);
            });
          }
          x(Me, ve);
        }), B(() => $ = Ot(P, "", $, {
          top: `${n(U).top ?? ""}px`,
          height: `${n(U).height ?? ""}px`
        })), x(ze, P);
      }, be = (ze) => {
        var P = vh();
        let $;
        var Y = h(P), se = p(Y), Me = h(se);
        B(
          (we, ve) => {
            $ = Ot(P, "", $, { top: `${n(U).top ?? ""}px` }), I(Y, `${we ?? ""} `), I(Me, ve);
          },
          [
            () => Oo(n(U).day),
            () => De(n(U).indices)
          ]
        ), x(ze, P);
      };
      Z(Ce, (ze) => {
        n(U).tiles ? ze(ne) : ze(be, -1);
      });
    }
    x(j, fe);
  });
  var Ie = p(tt, 2);
  {
    var Be = (j) => {
      var U = gh(), fe = h(U);
      B(() => I(fe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(j, U);
    };
    Z(Ie, (j) => {
      n(l) && !n(u).length && j(Be);
    });
  }
  var at = p(Ze, 2);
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
      var ne = p(fe, 2), be = h(ne);
      let ze;
      var P = p(h(be)), $ = h(P), Y = p(P, 4);
      let se;
      var Me = h(Y), we = p(be, 2), ve = p(we, 2), ke = p(ve, 2), Ne = p(ke, 2), qe = h(Ne);
      Xt(ne, (Ge) => Zt?.(Ge)), B(
        (Ge, Qe, He) => {
          ze = Ot(be, "", ze, Ge), I($, Qe), se = Ue(Y, 1, "svelte-1bn1j5r", null, se, { some: n(D).discarding }), I(Me, He), ke.disabled = !n(b).length, Ne.disabled = !n(l), I(qe, n(z) ? `Add ${n(z)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(D).keeping),
          () => dt(n(D).discarding)
        ]
      ), X("click", we, () => w(y, "cancel")), X("click", ve, () => w(y, "keys")), X("click", ke, ge), X("click", Ne, () => w(y, "add")), x(j, U);
    };
    Z(at, (j) => {
      (n(l) || n(i)) && j(Xe);
    });
  }
  var We = p(at, 2);
  {
    var st = (j) => {
      {
        let U = /* @__PURE__ */ O(() => he(n(m).shot));
        _c(j, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(U);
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
      const U = /* @__PURE__ */ O(() => n(N).get(n(u)[n(d)].g));
      {
        let fe = /* @__PURE__ */ O(() => n(L).has(n(u)[n(d)].s));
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
        let U = /* @__PURE__ */ O(() => n(z) ? `Add ${n(z)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ O(() => n(z) ? `Add ${n(z)}` : "Finish");
        lo(j, {
          get title() {
            return n(U);
          },
          get yes() {
            return n(fe);
          },
          onno: () => w(y, ""),
          onyes: async () => {
            w(y, ""), await Se, e.onadd();
          },
          children: (Ce, ne) => {
            var be = _h(), ze = h(be);
            {
              var P = (ve) => {
                var ke = Bl(), Ne = h(ke);
                B((qe) => I(Ne, `${qe ?? ""} will be copied into the library.`), [() => In(n(D).bytes)]), x(ve, ke);
              };
              Z(ze, (ve) => {
                n(z) && ve(P);
              });
            }
            var $ = p(ze, 2);
            {
              var Y = (ve) => {
                var ke = Bl(), Ne = h(ke);
                B((qe) => I(Ne, `The ${qe ?? ""} discarded will be remembered as turned down.`), [() => dt(n(D).discarding)]), x(ve, ke);
              };
              Z($, (ve) => {
                n(D).discarding && ve(Y);
              });
            }
            var se = p($, 2), Me = p(h(se)), we = h(Me);
            B(
              (ve) => {
                ce(Me, "title", e.batch.source), I(we, ve);
              },
              [() => Xs(e.batch.source)]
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
        onno: () => w(y, ""),
        get onyes() {
          return e.oncancel;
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
        onno: () => w(y, ""),
        onyes: () => w(y, ""),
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
              var P = /* @__PURE__ */ O(() => $r(ze, 2));
              let $ = () => n(P)[0], Y = () => n(P)[1];
              var se = yh(), Me = Je(se);
              ft(Me, 20, () => $().split(" "), (ke) => ke, (ke, Ne) => {
                var qe = wh(), Ge = h(qe);
                B(() => I(Ge, Ne)), x(ke, qe);
              });
              var we = p(Me, 2), ve = h(we);
              B(() => I(ve, Y())), x(be, se);
            }
          ), x(U, Ce);
        },
        $$slots: { default: !0 }
      });
    };
    Z(kt, (j) => {
      n(y) === "add" ? j(ot) : n(y) === "cancel" ? j(At, 1) : n(y) === "keys" && j(ut, 2);
    });
  }
  B(() => {
    je = Ot(Ze, "", je, { "padding-top": `${n(A) + 30}px` }), _e = Ot(tt, "", _e, { height: `${n(q).height ?? ""}px` });
  }), jd("y", () => n(S), (j) => w(S, j, !0)), vc("innerHeight", (j) => w(R, j, !0)), X("pointermove", tt, xe), qr(tt, "clientWidth", (j) => w(k, j)), x(t, Ve), Et();
}
Lt(["click", "pointermove"]);
var Mh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Eh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Th = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Ah = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Rh(t, e) {
  Mt(e, !0);
  let r = J(e, "error", 3, ""), a = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // until the first answer
  ), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te(void 0);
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
          var K = Mh(), le = p(h(K), 2), Q = h(le), ye = h(Q), ae = p(Q, 2), Se = h(ae), G = p(le, 2), Ye = h(G);
          B(
            (ge, ue) => {
              K.disabled = !!n(l), ce(K, "title", n(W).path), I(ye, n(W).label || "Card"), I(Se, `${ge ?? ""} · ${ue ?? ""} on it`), I(Ye, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => Xs(n(W).path, 40),
              () => In(n(W).used)
            ]
          ), X("click", K, () => v(n(W).path)), x(z, K);
        },
        (z) => {
          var W = Eh(), K = h(W);
          B(() => I(K, n(s) ? "Put a card in and it will show up here." : "")), x(z, W);
        }
      );
      var m = p(b, 2), k = p(h(m), 2), S = h(k);
      Ii(S);
      var R = p(S, 2), A = h(R), N = p(R, 2);
      let L;
      var q = h(N);
      pn(N, (z) => w(c, z), () => n(c));
      var H = p(m, 2);
      {
        var D = (z) => {
          var W = Th(), K = h(W);
          B(() => I(K, n(i) || r())), x(z, W);
        };
        Z(H, (z) => {
          (n(i) || r()) && z(D);
        });
      }
      B(
        (z, W) => {
          ce(S, "title", n(a)), R.disabled = n(o), I(A, n(o) ? "Choosing…" : "Choose…"), L = Ue(N, 1, "menu", null, L, z), N.disabled = W, I(q, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Nt("submit", m, (z) => {
        z.preventDefault(), v(n(a));
      }), hc(S, () => n(a), (z) => w(a, z)), X("click", R, d), x(f, y);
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
  ], s = /* @__PURE__ */ O(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ O(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ O(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ O(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ O(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (y) => n(c) ? In(y) : dt(y), d = /* @__PURE__ */ O(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ O(() => n(d) > 0.05 ? tf(n(l).left) : ""), f = /* @__PURE__ */ O(() => a.filter(([y]) => y === "new" || e.batch?.counts[y])), g = /* @__PURE__ */ O(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let y = /* @__PURE__ */ O(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    ol(t, {
      get title() {
        return n(y);
      },
      children: (b, m) => {
        var k = jh(), S = Je(k), R = h(S), A = p(S, 2);
        {
          var N = (L) => {
            var q = Dh(), H = Je(q);
            Po(H, () => n(i), (ge) => {
              var ue = zh();
              let Ee;
              var ee = h(ue);
              let he;
              B(
                (me) => {
                  Ee = Ue(ue, 1, "track svelte-1p70u5a", null, Ee, { unknown: e.running && !n(d) }), ce(ue, "aria-label", r[n(o)[n(i)]]), ce(ue, "aria-valuenow", me), he = Ot(ee, "", he, {
                    width: `${(n(d) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(ge, ue);
            });
            var D = p(H, 2), z = h(D), W = h(z), K = p(z, 2), le = h(K), Q = p(D, 2);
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
              var xe = p(me);
              B(() => {
                ce(ee, "aria-current", n(Ee) === n(i) ? "step" : void 0), he = Ue(ee, 1, "svelte-1p70u5a", null, he, {
                  done: n(Ee) < n(i),
                  now: n(Ee) === n(i),
                  still: !e.running
                }), I(xe, ` ${r[ue] ?? ""}`);
              }), x(ge, ee);
            });
            var ye = p(Q, 2);
            {
              var ae = (ge) => {
                var ue = Oh(), Ee = h(ue), ee = h(Ee), he = h(ee), me = p(ee), Te = h(me), Ae = p(Ee, 2);
                ft(Ae, 17, () => n(f), ([xe, $e]) => xe, (xe, $e) => {
                  var Pe = /* @__PURE__ */ O(() => $r(n($e), 2));
                  let De = () => n(Pe)[0], re = () => n(Pe)[1];
                  var Re = Lh(), Ve = h(Re), et = h(Ve), Ze = p(Ve), je = h(Ze);
                  B(
                    (tt) => {
                      Ue(Re, 1, Gs(De()), "svelte-1p70u5a"), I(et, tt), I(je, re());
                    },
                    [
                      () => e.batch?.files ? dt(e.batch.counts[De()] ?? 0) : "–"
                    ]
                  ), x(xe, Re);
                }), B(
                  (xe, $e) => {
                    I(he, xe), I(Te, `found${$e ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? dt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${In(e.batch.bytes)}` : ""
                  ]
                ), x(ge, ue);
              };
              Z(ye, (ge) => {
                n(s) || ge(ae);
              });
            }
            var Se = p(ye, 2);
            {
              var G = (ge) => {
                var ue = Nh(), Ee = p(h(ue), 2);
                X("click", Ee, function(...ee) {
                  e.onstop?.apply(this, ee);
                }), x(ge, ue);
              }, Ye = (ge) => {
                var ue = Fh(), Ee = h(ue);
                let ee;
                var he = h(Ee), me = p(Ee, 2);
                {
                  var Te = (xe) => {
                    var $e = Ih();
                    X("click", $e, function(...Pe) {
                      e.oncancel?.apply(this, Pe);
                    }), x(xe, $e);
                  };
                  Z(me, (xe) => {
                    n(s) || xe(Te);
                  });
                }
                var Ae = p(me, 2);
                B(
                  (xe) => {
                    ee = Ue(Ee, 1, "svelte-1p70u5a", null, ee, xe), I(he, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), X("click", Ae, function(...xe) {
                  e.oncontinue?.apply(this, xe);
                }), x(ge, ue);
              };
              Z(Se, (ge) => {
                e.running ? ge(G) : ge(Ye, -1);
              });
            }
            B(
              (ge) => {
                I(W, `${ge ?? ""} `), I(le, e.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(L, q);
          };
          Z(A, (L) => {
            e.running !== "drop" && L(N);
          });
        }
        B(
          (L) => {
            ce(S, "title", e.batch?.source), I(R, `${L ?? ""} `);
          },
          [
            () => e.batch ? Xs(e.batch.source, 72) : ""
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
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ te(Pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ O(() => n(r)?.batch ?? null), i = /* @__PURE__ */ O(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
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
        let m = /* @__PURE__ */ O(() => n(r).error || n(a));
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
        var A = (D) => {
          var z = qh(), W = h(z);
          B(() => I(W, n(a) || "Loading…")), x(D, z);
        }, N = (D) => {
          var z = Hh();
          x(D, z);
        }, L = (D) => {
          {
            let z = /* @__PURE__ */ O(() => n(a) || n(r).error);
            Rh(D, {
              onscan: (W) => u(() => Hn.scan(W)),
              get error() {
                return n(z);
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
            let z = /* @__PURE__ */ O(() => n(i) === "start" ? null : n(l)), W = /* @__PURE__ */ O(() => n(a) || n(r).error);
            Bh(D, {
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
        Z(R, (D) => {
          n(r) === null ? D(A) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(L, 2) : n(i) === "done" && !n(r).running ? D(q, 3) : D(H, -1) : D(N, 1);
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
      Ue(l, 1, Gs(e()), "svelte-1vgp6n7"), I(i, r()), I(d, g), I(f, y);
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
  const i = /* @__PURE__ */ O(() => a() === "loading");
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
  var A = p(m, 2), N = h(A), L = p(b, 2);
  let q;
  var H = h(L);
  {
    var D = (le) => {
      var Q = cn("This can take half a minute.");
      x(le, Q);
    }, z = (le) => {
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
      n(i) ? le(D) : o() ? le(z, 1) : a() ? le(W, 2) : le(K, -1);
    });
  }
  B(() => {
    d = Ue(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ue(m, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), A.disabled = n(i), I(N, n(i) ? "Counting…" : "Recount"), q = Ue(L, 1, "svelte-1vgp6n7", null, q, { stale: o() });
  }), X("click", A, function(...le) {
    e.onfiles?.apply(this, le);
  }), x(t, c), Et();
}
Lt(["click"]);
function Rc(t, e) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (a) => r(a) || e[a.name]?.length
  );
}
function ev(t, e, r) {
  const a = e[t.name] ?? [];
  return t.one && !a.length ? r === t.options[0]?.value : a.includes(r);
}
function tv(t, e, r) {
  if (t.one) return r === t.options[0].value ? [] : [r];
  const a = e[t.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function zc(t, e) {
  return t.flatMap(
    (r) => (e[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let Yl = "";
var nv = /* @__PURE__ */ T('<span class="badge"> </span>'), rv = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), av = /* @__PURE__ */ T('<button class="link">Clear</button>'), sv = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), ov = /* @__PURE__ */ T('<span class="n"> </span>'), lv = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), iv = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), cv = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), uv = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Pc(t, e) {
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
  }, i = (A) => {
    const [N, L] = [
      l[r()[A - 1]?.name],
      l[r()[A].name]
    ];
    return N !== void 0 && L !== void 0 && N !== L;
  };
  let c = /* @__PURE__ */ te(Pt(Yl)), u = /* @__PURE__ */ te("");
  const d = (A) => a()[A] ?? [], v = /* @__PURE__ */ O(() => r().find((A) => A.name === n(c)) ?? r().find((A) => d(A.name).length > 0) ?? r().find(({ one: A, options: N }) => !A && N.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ O(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ O(() => (n(v)?.options ?? []).filter((A) => n(f).every((N) => A.label.toLowerCase().includes(N))));
  function y(A) {
    w(c, Yl = A, !0), w(u, "");
  }
  function b(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), w(u, ""));
  }
  var m = uv(), k = h(m);
  ft(k, 23, r, (A) => A.name, (A, N, L, q) => {
    const H = /* @__PURE__ */ O(() => d(n(N).name).length);
    var D = rv();
    let z;
    var W = h(D), K = h(W), le = p(W, 2);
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
        z = Ue(D, 1, "item kind svelte-19tg5h7", null, z, ye), ce(D, "aria-selected", n(N) === n(v)), ce(D, "data-current", n(N) === n(v)), I(K, n(N).title);
      },
      [
        () => ({
          here: n(N) === n(v),
          starts: i(n(L))
        })
      ]
    ), X("click", D, () => y(n(N).name)), x(A, D);
  });
  var S = p(k, 2);
  {
    var R = (A) => {
      var N = cv(), L = h(N), q = h(L), H = h(q), D = p(q, 2);
      {
        var z = (ye) => {
          var ae = av();
          X("click", ae, () => s()(n(v).name, [])), x(ye, ae);
        }, W = /* @__PURE__ */ O(() => d(n(v).name).length);
        Z(D, (ye) => {
          n(W) && ye(z);
        });
      }
      var K = p(L, 2);
      {
        var le = (ye) => {
          var ae = sv();
          B(() => ce(ae, "aria-label", `Search ${n(v).title ?? ""}`)), X("keydown", ae, b), hc(ae, () => n(u), (Se) => w(u, Se)), x(ye, ae);
        };
        Z(K, (ye) => {
          n(v).options.length > o && ye(le);
        });
      }
      var Q = p(K, 2);
      ft(
        Q,
        21,
        () => n(g),
        (ye) => ye.value,
        (ye, ae) => {
          const Se = /* @__PURE__ */ O(() => ev(n(v), a(), n(ae).value));
          var G = lv();
          let Ye;
          var ge = h(G), ue = p(ge, 2), Ee = h(ue), ee = p(ue, 2);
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
        ce(N, "aria-label", n(v).title), I(H, n(v).title), ce(Q, "role", n(v).one ? "radiogroup" : null), ce(Q, "aria-label", n(v).one ? n(v).title : null);
      }), x(A, N);
    };
    Z(S, (A) => {
      n(v) && A(R);
    });
  }
  x(t, m), Et();
}
Lt(["click", "keydown"]);
var dv = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ws(t, e) {
  Mt(e, !0);
  let r = J(e, "left", 3, 0), a = /* @__PURE__ */ te(null);
  mn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = dv();
  let o;
  var l = h(s);
  us(l, () => e.children), pn(s, (i) => w(a, i), () => n(a)), Xt(s, (i) => Zt?.(i)), B(() => {
    ce(s, "aria-label", e.label), o = Ot(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    ll?.apply(this, i);
  }), ar(1, s, () => Ns, () => ({ duration: 180 })), ar(2, s, () => Ns, () => ({ duration: 110 })), x(t, s), Et();
}
Lt(["keydown"]);
var fv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), hv = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), vv = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), gv = /* @__PURE__ */ T("<!> <!>", 1), pv = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), mv = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Cc(t, e) {
  Mt(e, !0);
  let r = J(e, "offered", 3, null), a = J(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(e, "none", 3, !1), o = J(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ O(() => r()?.levels ?? []), i = /* @__PURE__ */ O(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ te(null);
  function u(R) {
    const A = { ...e.stacking, ...R };
    a().photos > 0 ? w(c, A, !0) : o()(A);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = mv(), f = h(v), g = p(h(f), 2);
  let y;
  var b = p(f, 2);
  {
    var m = (R) => {
      var A = gv(), N = Je(A);
      {
        var L = (D) => {
          var z = hv(), W = p(h(z), 2);
          ft(W, 21, () => n(l), (Q) => Q.value, (Q, ye) => {
            var ae = fv();
            let Se;
            var G = h(ae);
            B(() => {
              Se = Ue(ae, 1, "segment", null, Se, { on: n(ye).value === n(i) }), ce(ae, "aria-checked", n(ye).value === n(i)), I(G, n(ye).label);
            }), X("click", ae, () => d(n(ye).value)), x(Q, ae);
          });
          var K = p(W, 2), le = h(K);
          B((Q) => I(le, Q), [
            () => n(l).find((Q) => Q.value === n(i))?.hint ?? ""
          ]), x(D, z);
        };
        Z(N, (D) => {
          n(l).length && D(L);
        });
      }
      var q = p(N, 2);
      {
        var H = (D) => {
          var z = vv();
          x(D, z);
        };
        Z(q, (D) => {
          s() && D(H);
        });
      }
      x(R, A);
    };
    Z(b, (R) => {
      e.stacking.on && R(m);
    });
  }
  var k = p(b, 2);
  {
    var S = (R) => {
      var A = pv(), N = h(A), L = h(N), q = p(N, 2), H = h(q), D = p(H, 2);
      B(
        (z) => I(L, `This clears your selection of ${z ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), X("click", H, () => w(c, null)), X("click", D, () => {
        const z = n(c);
        w(c, null), o()(z);
      }), x(R, A);
    };
    Z(k, (R) => {
      n(c) && R(S);
    });
  }
  B(() => {
    ce(f, "aria-checked", e.stacking.on), y = Ue(g, 1, "switch", null, y, { on: e.stacking.on });
  }), X("click", f, () => u({ on: !e.stacking.on })), x(t, v), Et();
}
Lt(["click"]);
const Vt = 4, la = 220, Ds = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Ul = 384, _v = 0.9;
function bv(t, e, r, a) {
  return t.w && t.h && Math.max(t.w, t.h) <= Ul ? !1 : Math.max(e, r) * a >= Ul * _v;
}
const wv = 3;
function Lc(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return (Ds[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function Zs(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const dl = 28, qo = 34, yv = 24, js = 28, Oc = 14, Kl = 6, xv = 2, kv = 300 / la, Sv = 1.05, Mv = 0.375, Ev = 1e-3, fl = 8;
function Er(t, e, r) {
  let a = t[e].d ?? "";
  for (let s = e + 1; r && s <= e + fl && s < t.length; s++) {
    const o = t[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Wl = 2 ** 20;
function Tv(t, e, r, a, s, o) {
  const l = new Float64Array(t.length - e + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && e > 0 ? Er(t, e - 1, s) : void 0;
  for (let v = e; v < t.length; v++) {
    const f = Math.round(Zs(t[v]) * Wl) / Wl, g = s ? Er(t, v, s) : u;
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
function Av(t, e, r, { fill: a, whole: s }) {
  const o = new Float64Array(e - t + 1), l = new Int32Array(o.length);
  for (let c = t + 1; c <= e; c++) {
    let u = 1 / 0;
    for (let d = c - 1; d >= t; d--) {
      const v = a(d, c), f = c === e && v > r ? 0 : Math.log(v / r) ** 2;
      if (v < r && f >= u) break;
      const g = o[d - t] + f + (s(d) ? 0 : Ev);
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
function Rv(t, e, r, a, s, o, l, i, c) {
  const u = a || !l ? t.length : t.length - fl, d = Tv(t, e, r, o, l, i), v = c / (1 + Mv * c / r);
  let f = e, g = e;
  for (; f < u; ) {
    for (; g < u && d.wide(f, g) * v < r * Kl; ) g++;
    const y = d.wide(f, g) * v < r * Kl;
    if (y && !a) break;
    const b = Av(f, g, v, d);
    y || (b.length = Math.max(1, b.length - xv));
    for (const m of b) {
      const k = m.height > (y && m.to === g ? v * Sv : c * kv);
      s(m.from, m.to, Math.round(k ? v : m.height), k), f = m.to;
    }
  }
  return f;
}
function Ho(t, e, r, a, s, o, l = null, i = !1, c = la) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + Vt : 0;
  return Rv(e, r, a, s, (f, g, y, b = !1) => {
    const m = [];
    for (let S = f; l && S < g; S++) {
      const R = Er(e, S, l), A = S > 0 ? Er(e, S - 1, l) : void 0;
      R !== A && m.push({ at: S, day: R, month: A === void 0 || R?.slice(0, 7) !== A?.slice(0, 7) });
    }
    const k = m.length && !i ? qo + (f > 0 ? yv : 0) : 0;
    t.push({ top: d + k, height: y, from: f, to: g, lead: k, loose: b, days: m, beside: i }), d += k + y + Vt;
  }, o, l, i, c);
}
function Hr(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += js + Vt + (l > t.from ? Oc : 0) : l > t.from && (o += dl - Vt));
    const i = Lc(a, e[l]), c = Math.round(Zs(e[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Vt;
  }
  return s;
}
function co(t, e, r, a) {
  if (!t.days.length) return [];
  const s = Hr(t, e, r, a);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - Vt - js;
    return { ...o, beside: !0, leads: l === 0, x: i, w: js, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - dl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: t.top - qo, height: qo };
  });
}
function zv(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function Yo(t, e) {
  return Ds[t] ? zv(e, Ds[t].steps.length) : [];
}
function Nc(t, e, r, a) {
  const { steps: s, lean: o } = Ds[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + wv * (u + 1) / e) };
  });
}
function uo(t, e, r, a, s) {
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
function Pv() {
  const t = Number(localStorage.getItem(Ic));
  return t >= as && t <= vl ? t : la;
}
function Cv(t) {
  return localStorage.setItem(Ic, String(t)), t;
}
var Lv = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Ov = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Gl(t, e) {
  Mt(e, !0);
  const r = (v, f = yt, g = yt, y = yt, b = yt, m = yt, k = yt, S = yt, R = yt) => {
    const A = /* @__PURE__ */ O(() => ts(e.size, f()));
    var N = Lv(), L = h(N), q = h(L);
    B(() => {
      ce(N, "title", y()), ce(N, "aria-label", g()), ce(N, "aria-disabled", n(A) === null), ce(q, "x", b()), ce(q, "y", m()), ce(q, "width", k()), ce(q, "height", S()), ce(q, "rx", R());
    }), X("click", N, () => n(A) !== null && e.onzoom(n(A))), x(v, N);
  }, a = /* @__PURE__ */ O(() => Fc(e.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = ts(e.size, f, hl);
    g !== null && e.onzoom(g);
  }
  var o = Ov(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(h(i), 6), d = p(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (v) => {
      c = Ot(i, "", c, { "--at": n(a) / 100 }), ce(u, "aria-valuetext", `${v ?? ""} pixels tall`), Ir(u, n(a));
    },
    [() => ka(e.size)]
  ), X("keydown", u, s), X("input", u, (v) => e.onzoom(Dc(v.currentTarget.valueAsNumber))), x(t, o), Et();
}
Lt(["click", "keydown", "input"]);
var Nv = /* @__PURE__ */ T('<span class="badge"> </span>'), Iv = /* @__PURE__ */ T("Filters<!>", 1), Fv = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Dv = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), jv = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Bv = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), qv = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), Hv = /* @__PURE__ */ T("<div><!> <!></div>"), Yv = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Uv = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Kv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Wv = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Gv = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Vv = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Xv = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Zv = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Jv = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Qv = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), $v = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), eg = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), tg = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), ng = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function rg(t, e) {
  Mt(e, !0);
  const r = (Y, se = yt, Me) => {
    let we = /* @__PURE__ */ os(() => Go(Me?.(), !1));
    var ve = Fv();
    let ke;
    var Ne = h(ve);
    {
      var qe = (He) => {
        var it = cn();
        B(() => I(it, n(Ee))), x(He, it);
      }, Ge = (He) => {
        var it = Iv(), mt = p(Je(it));
        {
          var St = (Rt) => {
            var qt = Nv(), Jt = h(qt);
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
  let a = J(e, "facets", 3, null), s = J(e, "filters", 19, () => ({})), o = J(e, "sort", 3, "newest"), l = J(e, "dates", 3, null), i = J(e, "stacking", 19, () => ({ on: !1, level: null })), c = J(e, "total", 3, null), u = J(e, "tiles", 3, null), d = J(e, "stacked", 3, null), v = J(e, "loading", 3, !1), f = J(e, "day", 3, null), g = J(e, "selecting", 3, !1), y = J(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = J(e, "onfilter", 3, () => {
  }), m = J(e, "onsort", 3, () => {
  }), k = J(e, "ondates", 3, () => {
  }), S = J(e, "onstack", 3, () => {
  }), R = J(e, "onzoom", 3, () => {
  }), A = J(e, "onclear", 3, () => {
  }), N = J(e, "onday", 3, () => {
  }), L = J(e, "onleaveday", 3, () => {
  }), q = J(e, "onselecting", 3, () => {
  }), H = J(e, "oncopy", 3, () => {
  }), D = J(e, "ondeselect", 3, () => {
  }), z = J(e, "onstackthese", 3, null), W = J(e, "fixing", 3, !1), K = J(e, "ontriage", 3, () => {
  }), le = J(e, "onsignout", 3, null), Q = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), ye = /* @__PURE__ */ te(null), ae = /* @__PURE__ */ te(0), Se = /* @__PURE__ */ te(null);
  const G = /* @__PURE__ */ O(() => u() ?? c()), Ye = /* @__PURE__ */ O(() => i().on ? d() ?? 0 : 0), ge = /* @__PURE__ */ O(() => Rc(a(), s())), ue = /* @__PURE__ */ O(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ O(() => n(ue).find((Y) => Y.value === o())?.label ?? o()), ee = /* @__PURE__ */ O(() => Object.values(s()).reduce((Y, se) => Y + se.length, 0)), he = /* @__PURE__ */ O(() => zc(n(ge), s()));
  function me(Y) {
    b()(Y.dimension, s()[Y.dimension].filter((se) => se !== Y.value));
  }
  let Te = /* @__PURE__ */ te(!1);
  const Ae = /* @__PURE__ */ O(() => n(Q) === "filters" ? n(Te) : n(he).length > 0), xe = { sort: 216, filters: 540, stacks: 304, more: 176 }, $e = /* @__PURE__ */ O(() => Math.min(xe[n(Q)] ?? 0, n(ae))), Pe = /* @__PURE__ */ O(() => Math.max(0, Math.min((n(Se)?.offsetLeft ?? 0) - 13, n(ae) - n($e))));
  function De(Y, se) {
    w(Se, se.currentTarget, !0), w(Te, n(he).length > 0), w(Q, n(Q) === Y ? "" : Y, !0);
  }
  function re() {
    w(Q, ""), n(Se)?.focus({ preventScroll: !0 });
  }
  function Re(Y) {
    Y.key === "Escape" && n(Q) && re();
  }
  function Ve(Y) {
    n(Q) && !Y.target.closest(".popover, [aria-haspopup]") && w(Q, "");
  }
  function et(Y) {
    n(Q) && !Y.target.closest(".popover, [aria-haspopup]") && w(Q, "");
  }
  Ct(() => {
    f()?.day, w(Q, "");
  }), mn(() => {
    const Y = new ResizeObserver(([se]) => {
      const Me = Math.round(se.borderBoxSize?.[0]?.blockSize ?? se.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Me + "px");
    });
    return Y.observe(n(ye)), () => {
      Y.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ze = ng();
  Nt("keydown", nn, Re), Nt("pointerdown", nn, Ve), Nt("focusin", nn, et);
  var je = Je(Ze), tt = h(je), _e = h(tt);
  let Ie;
  var Be = h(_e), at = h(Be), Xe = h(at), We = p(at, 2), st = h(We), Tt = p(We, 2);
  {
    var xt = (Y) => {
      var se = Dv(), Me = p(Je(se), 2), we = h(Me), ve = p(Me, 2), ke = h(ve);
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
  var kt = p(tt, 2), ot = h(kt);
  let At;
  var ut = h(ot);
  {
    var j = (Y) => {
      var se = jv(), Me = Je(se), we = h(Me), ve = p(Me, 2), ke = h(ve), Ne = p(ke, 2), qe = h(Ne), Ge = p(Ne, 2), Qe = p(ve, 2), He = h(Qe);
      r(He, () => "stacks", () => !i().on);
      var it = p(He, 2);
      Gl(it, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = p(it, 2);
      Bo(mt, {}), B(
        (St, Rt, qt) => {
          ce(ke, "title", St), ke.disabled = !f().previous, I(qe, Rt), ce(Ge, "title", qt), Ge.disabled = !f().next;
        },
        [
          () => f().previous ? Ar(f().previous) : "No earlier photos",
          () => Ar(f().day),
          () => f().next ? Ar(f().next) : "No later photos"
        ]
      ), X("click", we, () => L()()), X("click", ke, () => N()(f().previous)), X("click", Ge, () => N()(f().next)), x(Y, se);
    }, U = (Y) => {
      var se = Yv(), Me = Je(se), we = h(Me);
      r(we, () => "sort");
      var ve = p(we, 2);
      r(ve, () => "filters", () => n(ee) > 0);
      var ke = p(ve, 2);
      r(ke, () => "stacks", () => !i().on);
      var Ne = p(ke, 2);
      let qe;
      var Ge = p(Ne, 2);
      {
        var Qe = (qt) => {
          var Jt = Hv();
          let Ht;
          var pe = h(Jt);
          ft(pe, 17, () => n(he), (de) => de.dimension + " " + de.value, (de, Fe) => {
            var Ke = Bv(), gt = h(Ke), Wt = h(gt);
            B(() => {
              ce(Ke, "title", `${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), ce(Ke, "aria-label", `Remove ${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), I(Wt, n(Fe).label);
            }), X("click", Ke, () => me(n(Fe))), x(de, Ke);
          });
          var It = p(pe, 2);
          {
            var rn = (de) => {
              var Fe = qv();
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
      var He = p(Me, 2), it = h(He);
      Gl(it, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = p(it, 2);
      Bo(mt, {});
      var St = p(mt, 2);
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
  var fe = p(ot, 2);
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
          var we = Gv(), ve = Je(we);
          ft(ve, 23, () => n(ue), (qe) => qe.value, (qe, Ge, Qe) => {
            var He = Uv();
            let it;
            var mt = h(He), St = h(mt);
            B(() => {
              it = Ue(He, 1, "item svelte-zne36e", null, it, {
                pair: n(Qe) > 0 && n(Qe) % 2 === 0,
                on: n(Ge).value === o()
              }), ce(He, "aria-checked", n(Ge).value === o()), ce(He, "data-current", n(Ge).value === o()), I(St, n(Ge).label);
            }), X("click", He, () => {
              m()(n(Ge).value), re();
            }), x(qe, He);
          });
          var ke = p(ve, 2);
          {
            var Ne = (qe) => {
              var Ge = Wv(), Qe = p(h(Ge), 2);
              ft(Qe, 21, () => al, (He) => He.value, (He, it) => {
                var mt = Kv();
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
              return b();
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
            let we = /* @__PURE__ */ O(() => a()?.stacking), ve = /* @__PURE__ */ O(() => !v() && c() !== null && c() === u());
            Cc(se, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(we);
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
          var we = Zv(), ve = h(we);
          {
            var ke = (qe) => {
              var Ge = Vv();
              X("click", Ge, () => le()()), x(qe, Ge);
            }, Ne = (qe) => {
              var Ge = Xv(), Qe = Je(Ge), He = p(Qe, 2);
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
  pn(je, (Y) => w(ye, Y), () => n(ye));
  var P = p(je, 2);
  {
    var $ = (Y) => {
      var se = tg(), Me = h(se);
      {
        var we = (ke) => {
          var Ne = $v(), qe = Je(Ne), Ge = h(qe), Qe = h(Ge), He = p(Ge, 2), it = h(He), mt = p(He, 2);
          {
            var St = (pe) => {
              var It = Jv(), rn = p(Je(It), 2), de = h(rn), Fe = p(rn, 2), Ke = h(Fe);
              B(
                (gt) => {
                  I(de, gt), I(Ke, y().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(y().stacks)]
              ), x(pe, It);
            };
            Z(mt, (pe) => {
              y().stacks && pe(St);
            });
          }
          var Rt = p(qe, 2);
          {
            var qt = (pe) => {
              var It = Qv();
              B(() => It.disabled = W()), X("click", It, () => z()()), x(pe, It);
            };
            Z(Rt, (pe) => {
              z() && pe(qt);
            });
          }
          var Jt = p(Rt, 2), Ht = p(Jt, 2);
          B(
            (pe) => {
              I(Qe, pe), I(it, y().photos === 1 ? "photo" : "photos");
            },
            [() => dt(y().photos)]
          ), X("click", Jt, () => H()()), X("click", Ht, () => D()()), x(ke, Ne);
        }, ve = (ke) => {
          var Ne = eg(), qe = p(Je(Ne), 2);
          X("click", qe, () => q()(!1)), x(ke, Ne);
        };
        Z(Me, (ke) => {
          y().photos ? ke(we) : ke(ve, -1);
        });
      }
      Xt(se, (ke) => Zt?.(ke)), ar(1, se, () => Is, () => ({ duration: 180 })), ar(2, se, () => Is, () => ({ duration: 120 })), x(Y, se);
    };
    Z(P, (Y) => {
      g() && !f() && Y($);
    });
  }
  B(
    (Y) => {
      Ie = Ue(_e, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: i().on, loading: v() }), ce(_e, "aria-busy", v()), I(Xe, Y), I(st, n(G) === 1 ? "photo" : "photos"), At = Ue(ot, 1, "glass lifts bar svelte-zne36e", null, At, { chipped: n(Ae) });
    },
    [() => n(G) === null ? "…" : dt(n(G))]
  ), qr(kt, "clientWidth", (Y) => w(ae, Y)), x(t, Ze), Et();
}
Lt(["click"]);
function ag(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function sg(t, { delay: e = 0, duration: r = 400, easing: a = ag, axis: s = "y" } = {}) {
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
var og = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var a = og(), s = h(a);
  B(() => ce(s, "d", r[e.name])), x(t, a);
}
var lg = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function ys(t, e) {
  Mt(e, !0);
  let r = J(e, "slim", 3, !1), a = /* @__PURE__ */ te(null);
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
  var o = lg();
  let l;
  var i = h(o);
  us(i, () => e.children), pn(o, (c) => w(a, c), () => n(a)), Xt(o, (c) => Zt?.(c)), B(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ce(o, "aria-label", e.label);
  }), X("keydown", o, function(...c) {
    ll?.apply(this, c);
  }), ar(1, o, () => s, () => ({ duration: 240 })), ar(2, o, () => s, () => ({ duration: 120 })), x(t, o), Et();
}
Lt(["keydown"]);
var ig = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function cg(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ te(!1);
  const a = /* @__PURE__ */ O(() => Fc(e.size) / 100);
  function s(b) {
    const m = ts(e.size, b);
    m !== null && e.onzoom(m);
  }
  function o(b) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    m && (b.preventDefault(), b.stopPropagation(), s(m));
  }
  var l = ig();
  let i, c;
  var u = h(l), d = h(u);
  Bs(d, { name: "smaller" });
  var v = p(u, 2), f = p(h(v), 4), g = p(v, 2), y = h(g);
  Bs(y, { name: "larger" }), B(
    (b, m) => {
      i = Ue(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Ot(l, "", c, { "--at": n(a) }), u.disabled = b, ce(f, "aria-valuetext", `${e.size ?? ""} pixels tall`), Ir(f, n(a) * 100), g.disabled = m;
    },
    [
      () => ts(e.size, -1) === null,
      () => ts(e.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", f, (b) => e.onzoom(Dc(b.currentTarget.valueAsNumber))), X("keydown", f, o), X("pointerdown", f, () => w(r, !0)), X("pointerup", f, () => w(r, !1)), Nt("pointercancel", f, () => w(r, !1)), X("change", f, () => w(r, !1)), X("click", g, () => s(1)), x(t, l), Et();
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
  let o = /* @__PURE__ */ os(() => Go(s?.(), !1));
  var l = fg(), i = h(l);
  Bs(i, {
    get name() {
      return e();
    }
  }), B(() => {
    ce(l, "aria-label", r()), l.disabled = n(o);
  }), X("click", l, function(...c) {
    a()?.apply(this, c);
  }), x(t, l);
}, Vl = (t, e = yt, r = yt, a = yt, s = yt) => {
  var o = gg();
  ft(o, 21, r, (l) => l.value, (l, i) => {
    var c = vg();
    let u;
    var d = h(c);
    B(() => {
      u = Ue(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ce(c, "aria-checked", n(i).value === a()), I(d, n(i).label);
    }), X("click", c, () => s()(n(i).value)), x(l, c);
  }), B(() => ce(o, "aria-label", e())), x(t, o);
};
var ug = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), dg = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), fg = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), hg = /* @__PURE__ */ T("<!> <!> <!>", 1), vg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), gg = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), pg = /* @__PURE__ */ T('<button class="out svelte-cmxzsd">Sign out</button>'), mg = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), _g = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), bg = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), wg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), yg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), xg = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), kg = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Sg = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Xl = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), Mg = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Eg = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Tg = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Ag = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), Rg = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), zg = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Pg = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), Cg = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Lg(t, e) {
  Mt(e, !0);
  const r = (ne, be = yt, ze = yt, P = yt, $) => {
    let Y = /* @__PURE__ */ os(() => Go($?.(), 0));
    var se = dg();
    let Me;
    var we = h(se);
    Bs(we, {
      get name() {
        return ze();
      }
    });
    var ve = p(we, 2);
    {
      var ke = (Ne) => {
        var qe = ug(), Ge = h(qe);
        B(() => I(Ge, n(Y))), x(Ne, qe);
      };
      Z(ve, (Ne) => {
        n(Y) && Ne(ke);
      });
    }
    B(() => {
      Me = Ue(se, 1, "tool svelte-cmxzsd", null, Me, { on: n(le) === be() }), ce(se, "aria-label", P()), ce(se, "aria-expanded", n(le) === be());
    }), X("click", se, (Ne) => Pe(be(), Ne)), x(ne, se);
  }, a = (ne) => {
    var be = hg(), ze = Je(be);
    r(ze, () => "stacks", () => "stacks", () => "Stacks");
    var P = p(ze, 2);
    r(P, () => "zoom", () => "zoom", () => "Zoom");
    var $ = p(P, 2);
    ga($, () => n(Se) === "dark" ? "sun" : "moon", () => n(Se) === "dark" ? "White background" : "Black background", () => () => w(Se, cl(n(Se) === "dark" ? "light" : "dark"), !0)), x(ne, be);
  };
  let s = J(e, "facets", 3, null), o = J(e, "filters", 19, () => ({})), l = J(e, "sort", 3, "newest"), i = J(e, "dates", 3, null), c = J(e, "stacking", 19, () => ({ on: !1, level: null })), u = J(e, "total", 3, null), d = J(e, "tiles", 3, null), v = J(e, "stacked", 3, null), f = J(e, "loading", 3, !1), g = J(e, "day", 3, null), y = J(e, "selecting", 3, !1), b = J(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = J(e, "onfilter", 3, () => {
  }), k = J(e, "onsort", 3, () => {
  }), S = J(e, "ondates", 3, () => {
  }), R = J(e, "onstack", 3, () => {
  }), A = J(e, "onzoom", 3, () => {
  }), N = J(e, "onclear", 3, () => {
  }), L = J(e, "onday", 3, () => {
  }), q = J(e, "onleaveday", 3, () => {
  }), H = J(e, "onselecting", 3, () => {
  }), D = J(e, "oncopy", 3, () => {
  }), z = J(e, "onstackthese", 3, null), W = J(e, "fixing", 3, !1), K = J(
    e,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), le = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), Q = /* @__PURE__ */ te(0), ye = null, ae = /* @__PURE__ */ te(null), Se = /* @__PURE__ */ te(Pt(il()));
  const G = /* @__PURE__ */ O(() => d() ?? u()), Ye = /* @__PURE__ */ O(() => c().on ? v() ?? 0 : 0), ge = /* @__PURE__ */ O(() => Rc(s(), o())), ue = /* @__PURE__ */ O(() => zc(n(ge), o())), Ee = /* @__PURE__ */ O(() => y() && !g()), ee = (ne, be) => `${dt(ne)} ${ne === 1 ? be : be + "s"}`, he = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, me = /* @__PURE__ */ O(() => s()?.sorts ?? []), Te = /* @__PURE__ */ O(() => n(me).flatMap((ne, be) => be % 2 ? [] : [
    {
      name: he[ne.value] ?? ne.label,
      ways: n(me).slice(be, be + 2)
    }
  ])), Ae = /* @__PURE__ */ O(() => n(Te).find(({ ways: ne }) => ne.some((be) => be.value === l()))), xe = /* @__PURE__ */ O(() => n(me).find((ne) => ne.value === l())?.label ?? "");
  function $e(ne) {
    m()(ne.dimension, o()[ne.dimension].filter((be) => be !== ne.value));
  }
  function Pe(ne, be) {
    ye = be.currentTarget;
    const { left: ze, width: P } = ye.getBoundingClientRect();
    w(Q, ze + P / 2), w(le, n(le) === ne ? "" : ne, !0);
  }
  function De(ne) {
    ne.key !== "Escape" || !n(le) || (w(le, ""), ye?.focus({ preventScroll: !0 }));
  }
  function re(ne) {
    !n(le) || ne.target.closest(".popover, .pill") || (ne.preventDefault(), ne.stopPropagation(), w(le, ""));
  }
  Ct(() => {
    g()?.day, n(Ee), w(le, "");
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
    for (const [ze, P] of Object.entries(Re)) ne.setProperty(ze, P);
    return () => {
      be.disconnect();
      for (const ze in Re) ne.removeProperty(ze);
    };
  });
  var Ve = Cg();
  Nt("keydown", nn, De), Nt("click", nn, re, !0);
  var et = Je(Ve), Ze = h(et);
  let je;
  var tt = h(Ze), _e = p(Ze, 2), Ie = h(_e), Be = p(_e, 2);
  {
    var at = (ne) => {
      var be = pg();
      X("click", be, () => K()()), x(ne, be);
    };
    Z(Be, (ne) => {
      K() && !g() && ne(at);
    });
  }
  var Xe = p(Be, 2);
  {
    var We = (ne) => {
      var be = _g();
      ft(be, 21, () => n(ue), (ze) => ze.dimension + " " + ze.value, (ze, P) => {
        var $ = mg(), Y = h($), se = h(Y);
        B(() => {
          ce($, "aria-label", `Remove ${n(P).title ?? ""}: ${n(P).label ?? ""}`), I(se, n(P).label);
        }), X("click", $, () => $e(n(P))), x(ze, $);
      }), x(ne, be);
    };
    Z(Xe, (ne) => {
      n(ue).length && !g() && ne(We);
    });
  }
  pn(et, (ne) => w(ae, ne), () => n(ae));
  var st = p(et, 2);
  let Tt;
  var xt = h(st);
  {
    var kt = (ne) => {
      var be = Sg(), ze = Je(be);
      ga(ze, () => "close", () => "Stop selecting", () => () => H()(!1));
      var P = p(ze, 2), $ = h(P);
      {
        var Y = (ve) => {
          var ke = wg(), Ne = Je(ke), qe = h(Ne), Ge = p(Ne, 2);
          {
            var Qe = (He) => {
              var it = bg(), mt = h(it);
              B((St) => I(mt, St), [() => ee(b().stacks, "stack")]), x(He, it);
            };
            Z(Ge, (He) => {
              b().stacks && He(Qe);
            });
          }
          B((He) => I(qe, He), [() => ee(b().photos, "photo")]), x(ve, ke);
        }, se = (ve) => {
          var ke = yg();
          x(ve, ke);
        };
        Z($, (ve) => {
          b().photos ? ve(Y) : ve(se, -1);
        });
      }
      var Me = p(P, 2);
      {
        var we = (ve) => {
          var ke = kg(), Ne = Je(ke), qe = p(Ne, 2);
          {
            var Ge = (Qe) => {
              var He = xg();
              B(() => He.disabled = W()), X("click", He, () => z()()), x(Qe, He);
            };
            Z(qe, (Qe) => {
              z() && Qe(Ge);
            });
          }
          X("click", Ne, () => D()()), x(ve, ke);
        };
        Z(Me, (ve) => {
          b().photos && ve(we);
        });
      }
      x(ne, be);
    }, ot = (ne) => {
      var be = Xl(), ze = Je(be);
      ga(ze, () => "close", () => "Back to all photos", () => () => q()());
      var P = p(ze, 2);
      ga(P, () => "back", () => "Previous day", () => () => L()(g().previous), () => !g().previous);
      var $ = p(P, 2);
      ga($, () => "next", () => "Next day", () => () => L()(g().next), () => !g().next);
      var Y = p($, 2);
      a(Y), x(ne, be);
    }, At = (ne) => {
      var be = Xl(), ze = Je(be);
      r(ze, () => "filters", () => "filter", () => "Filters", () => n(ue).length);
      var P = p(ze, 2);
      r(P, () => "sort", () => "sort", () => "Sort");
      var $ = p(P, 2);
      a($);
      var Y = p($, 2);
      ga(Y, () => "select", () => "Select", () => () => H()(!0)), x(ne, be);
    };
    Z(xt, (ne) => {
      n(Ee) ? ne(kt) : g() ? ne(ot, 1) : ne(At, -1);
    });
  }
  Xt(st, (ne) => Zt?.(ne));
  var ut = p(st, 2);
  {
    var j = (ne) => {
      ys(ne, {
        label: "Filters",
        get from() {
          return n(Q);
        },
        children: (be, ze) => {
          var P = Eg(), $ = Je(P), Y = p(h($), 2);
          {
            var se = (ve) => {
              var ke = Mg(), Ne = Je(ke), qe = h(Ne), Ge = p(Ne, 2);
              B((Qe) => I(qe, Qe), [
                () => n(G) === null ? "" : ee(n(G), "photo")
              ]), X("click", Ge, () => N()()), x(ve, ke);
            };
            Z(Y, (ve) => {
              n(ue).length && ve(se);
            });
          }
          var Me = p($, 2), we = h(Me);
          Pc(we, {
            get dimensions() {
              return n(ge);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), x(be, P);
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
          var P = zg(), $ = p(Je(P), 2), Y = h($);
          ft(Y, 21, () => n(Te), (ke) => ke.name, (ke, Ne) => {
            var qe = Tg();
            let Ge;
            var Qe = h(qe), He = h(Qe);
            B(() => {
              Ge = Ue(qe, 1, "item svelte-cmxzsd", null, Ge, { on: n(Ne) === n(Ae) }), ce(qe, "aria-checked", n(Ne) === n(Ae)), I(He, n(Ne).name);
            }), X("click", qe, () => n(Ne) !== n(Ae) && k()(n(Ne).ways[0].value)), x(ke, qe);
          });
          var se = p(Y, 2);
          {
            var Me = (ke) => {
              var Ne = Ag(), qe = h(Ne);
              Vl(qe, () => "Order", () => n(Ae).ways, l, k), x(ke, Ne);
            };
            Z(se, (ke) => {
              n(Ae) && ke(Me);
            });
          }
          var we = p(se, 2);
          {
            var ve = (ke) => {
              var Ne = Rg(), qe = p(h(Ne), 2);
              Vl(qe, () => "Dates", () => al, i, S), ar(3, Ne, () => sg, () => ({ duration: 200 })), x(ke, Ne);
            };
            Z(we, (ke) => {
              i() !== null && ke(ve);
            });
          }
          x(be, P);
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
          var P = Pg(), $ = h(P);
          {
            let Y = /* @__PURE__ */ O(() => s()?.stacking), se = /* @__PURE__ */ O(() => !f() && u() !== null && u() === d());
            Cc($, {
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
                return n(se);
              },
              get onstack() {
                return R();
              }
            });
          }
          x(be, P);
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
          cg(be, {
            get size() {
              return e.size;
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
  ), x(t, Ve), Et();
}
Lt(["click"]);
const Og = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Zl = "That photo is no longer in the library.", Jl = "The file for that photo is not where it should be.", Ng = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Zl,
  "/api/reveal 404": Zl,
  "/api/reveal 403": Jl,
  "/api/reveal 409": Jl
};
function Ig(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Og.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Ng[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Fg(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Dg(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Fg } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = jg(t), f = t.clientWidth / r.width / v, g = t.clientHeight / r.height / v, y = e.left + e.width * u, b = e.top + e.height * d, m = r.left + r.width * u, k = r.top + r.height * d, S = (y - m) * f, R = (b - k) * g, A = e.width / r.width, N = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (L, q) => {
      var H = q * S, D = q * R, z = L + q * A, W = L + q * N;
      return `transform: ${c} translate(${H}px, ${D}px) scale(${z}, ${W});`;
    }
  };
}
function jg(t) {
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
function Bg(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function qg(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function Hg(t) {
  return { action: "remove", photos: [t.s] };
}
function Yg(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Ug(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Kg = 25;
function Ql(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Zs(o) * r;
    s + Vt + l > e && (a.push([]), s = -Vt), a.at(-1).push(l), s += Vt + l;
  }
  return a;
}
function $l(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(Zs)));
  const o = (d) => {
    const v = Ql(t, e, d).length;
    return v * d + Vt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Kg && a < s; d++) {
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
function Wg(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const fo = [768, 1536], Gg = 0.9, On = globalThis.document?.documentElement.dataset.hosted !== void 0, Uo = (t, e = On) => e ? `/p/384/${t}` : `/t/${t}.webp`, Vg = (t, e = On) => e ? `/p/160/${t}` : `/t/${t}.webp`, Ko = (t, e = On) => e && fo.find((r) => t * Gg <= r) || fo[fo.length - 1], gl = (t, e = 1 / 0, r = On) => r ? `/p/${Ko(e, r)}/${t}` : `/d/${t}.webp`, ho = (t) => {
  var e = Xg();
  x(t, e);
};
var Xg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Zg = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Jg = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Qg = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), $g = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), ep = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), tp = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), np = /* @__PURE__ */ T("<div><!> <!></div>"), rp = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), ap = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), sp = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), op = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), lp = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), ip = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function cp(t, e) {
  Mt(e, !0);
  const r = (de, Fe = yt, Ke = yt) => {
    var gt = Zg(), Wt = Je(gt), Gt = p(Wt, 2);
    let Fn;
    B(
      (sr, Lr, br) => {
        ce(Wt, "src", sr), ce(Gt, "src", Lr), ce(Gt, "decoding", n(G) >= 0 ? "sync" : "async"), Fn = Ue(Gt, 1, "svelte-5g1i2z", null, Fn, br);
      },
      [
        () => Uo(Fe().s),
        () => gl(Fe().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n(le).has(Fe().id) })
      ]
    ), Nt("load", Gt, () => w(le, new Set(n(le)).add(Fe().id), !0)), x(de, gt);
  };
  let a = J(e, "frames", 19, () => []), s = J(e, "cover", 3, null), o = J(e, "origin", 3, null), l = J(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(e, "caption", 3, async () => null), c = J(e, "onsameday", 3, null), u = J(e, "name", 3, null), d = J(e, "onfix", 3, () => {
  }), v = J(e, "fixing", 3, !1), f = J(e, "still", 3, !1), g = J(e, "back", 3, !1), y = J(e, "forward", 3, !1), b = J(e, "onstep", 3, () => {
  }), m = J(e, "onreveal", 3, null), k = J(e, "onclose", 3, () => {
  }), S = /* @__PURE__ */ te(Pt(document.documentElement.clientWidth)), R = /* @__PURE__ */ te(Pt(document.documentElement.clientHeight));
  const A = 84, N = 44, L = /* @__PURE__ */ O(() => n(S) < 640), q = /* @__PURE__ */ O(() => n(L) ? 64 : 28), H = /* @__PURE__ */ O(() => n(L) ? 12 : 72), D = /* @__PURE__ */ O(() => a().length > 1), z = /* @__PURE__ */ O(() => n(D) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ O(() => a().findIndex((de) => de.id === s()));
  let K = /* @__PURE__ */ te(null), le = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set()));
  const Q = /* @__PURE__ */ O(() => Math.max(0, n(S) - n(H) * 2)), ye = /* @__PURE__ */ O(() => Math.max(0, n(R) - n(q) - A)), ae = /* @__PURE__ */ O(() => $l(a(), n(Q), n(ye)));
  let Se = /* @__PURE__ */ te(null);
  const G = /* @__PURE__ */ O(() => Wg(a(), n(Se))), Ye = /* @__PURE__ */ O(() => n(ae).map((de, Fe) => Fe === n(G) ? $l([a()[Fe]], n(Q), n(ye))[0] : de)), ge = /* @__PURE__ */ O(() => n(G) >= 0 ? `${n(G) + 1} of ${a().length}` : `${a().length} photos`), ue = /* @__PURE__ */ O(() => a()[n(G) >= 0 ? n(G) : Math.max(0, n(W))]);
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
  const Te = /* @__PURE__ */ O(() => n(ue)?.id);
  Ct(() => {
    const de = n(Te);
    let Fe = !0;
    const Ke = setTimeout(
      async () => {
        const gt = await i()(de);
        Fe && w(me, gt, !0);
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
    De?.cancel(), De = null, w(Pe, null);
  }
  async function et(de, Fe) {
    const Ke = n(K).querySelector(".frames").getBoundingClientRect(), gt = Re(de).getBoundingClientRect();
    if (Ve(), w(Se, Fe, !0), $e() || (w(Pe, a()[de].id, !0), await Br(), !n(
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
    Fe < 0 || Fe >= a().length || (Ve(), w(Se, { id: a()[Fe].id, at: Fe }, !0));
  }
  Ct(() => {
    n(G), a().length < 2 && w(Se, null), Br().then(() => {
      document.activeElement === document.body && n(K)?.focus({ preventScroll: !0 });
    });
  });
  const Ie = 1600;
  let Be = /* @__PURE__ */ te(!1), at = 0;
  function Xe() {
    w(Be, !1), clearTimeout(at), at = setTimeout(() => w(Be, !0), Ie);
  }
  const We = 220;
  let st = /* @__PURE__ */ te(!1), Tt = 0;
  function xt() {
    n(st) || (Ve(), w(he, window.scrollY - ee), w(st, !0), Tt = setTimeout(k(), We));
  }
  function kt(de, Fe = !1) {
    if (n(st)) return;
    if (n(G) < 0) {
      b()(de, Fe);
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
  var j = ip();
  Nt("keydown", nn, At), Nt("pointerdown", nn, ut), Nt("pointermove", nn, Xe);
  let U;
  Ot(j, "", {}, { "--leave": "220ms" });
  var fe = h(j);
  let Ce, ne;
  ft(fe, 31, a, (de) => de.id, (de, Fe, Ke) => {
    var gt = np();
    let Wt, Gt;
    var Fn = h(gt);
    {
      var sr = (fn) => {
        var hn = Jg(), _n = h(hn);
        r(_n, () => n(Fe), () => n(Ye)[n(Ke)]), B(() => ce(hn, "aria-label", n(Ke) === n(G) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(W) ? ", the cover" : ""}`)), X("click", hn, (Pn) => n(Ke) === n(G) ? tt() : je(n(Ke), Pn.detail === 0)), x(fn, hn);
      }, Lr = (fn) => {
        var hn = Qg(), _n = h(hn);
        r(_n, () => n(Fe), () => n(Ye)[n(Ke)]), x(fn, hn);
      };
      Z(Fn, (fn) => {
        n(D) ? fn(sr) : fn(Lr, -1);
      });
    }
    var br = p(Fn, 2);
    {
      var ia = (fn) => {
        var hn = tp();
        let _n;
        var Pn = h(hn);
        {
          var or = (Zn) => {
            var wt = $g(), Dn = h(wt);
            ho(Dn), x(Zn, wt);
          }, Oa = (Zn) => {
            var wt = ep(), Dn = h(wt);
            ho(Dn), X("click", wt, () => d()("cover", n(Fe))), x(Zn, wt);
          };
          Z(Pn, (Zn) => {
            n(Ke) === n(W) ? Zn(or) : Zn(Oa, -1);
          });
        }
        var ca = p(Pn, 2);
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
        Wt = Ue(gt, 1, "frame svelte-5g1i2z", null, Wt, fn), Gt = Ot(gt, "", Gt, hn);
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
    ), Rd(gt, () => Dg, () => ({ duration: n(G) >= 0 || $e() ? 0 : 220 })), x(de, gt);
  });
  var be = p(fe, 2);
  let ze;
  var P = h(be);
  {
    var $ = (de) => {
      var Fe = rp(), Ke = h(Fe);
      B(() => I(Ke, n(ge))), x(de, Fe);
    };
    Z(P, (de) => {
      n(D) && de($);
    });
  }
  var Y = p(P, 2), se = h(Y), Me = p(Y, 2);
  {
    var we = (de) => {
      var Fe = ap(), Ke = Je(Fe);
      let gt;
      var Wt = h(Ke);
      ho(Wt);
      var Gt = p(Wt, 1, !0), Fn = p(Ke, 2), sr = h(Fn);
      B(() => {
        gt = Ue(Ke, 1, "crown svelte-5g1i2z", null, gt, { on: n(G) === n(W) }), ce(Ke, "aria-disabled", n(G) === n(W)), I(Gt, n(G) === n(W) ? "Cover" : "Make cover"), I(sr, n(L) ? "Take out" : "Take out of stack");
      }), X("click", Ke, () => n(G) !== n(W) && d()("cover", n(ue))), X("click", Fn, () => d()("remove", n(ue))), x(de, Fe);
    }, ve = (de) => {
      var Fe = sp(), Ke = p(h(Fe)), gt = h(Ke);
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
  var ke = p(Me, 2);
  {
    var Ne = (de) => {
      var Fe = op();
      B(() => ce(Fe, "title", n(D) && n(G) < 0 ? "Show the cover in its folder" : null)), X("click", Fe, () => m()(n(ue))), x(de, Fe);
    };
    Z(ke, (de) => {
      m() && !(n(L) && n(G) >= 0) && de(Ne);
    });
  }
  var qe = p(ke, 2);
  {
    var Ge = (de) => {
      var Fe = lp(), Ke = h(Fe);
      B(() => I(Ke, n(D) ? "Reset stack" : "Put back in stack")), X("click", Fe, () => d()("reset")), x(de, Fe);
    }, Qe = /* @__PURE__ */ O(() => n(G) < 0 && u() && (n(D) || Ug(u())));
    Z(qe, (de) => {
      n(Qe) && de(Ge);
    });
  }
  Xt(be, (de) => Zt?.(de));
  var He = p(be, 2);
  let it, mt;
  var St = h(He);
  Xt(St, (de) => Zt?.(de));
  var Rt = p(He, 2);
  let qt, Jt;
  var Ht = h(Rt);
  Xt(Ht, (de) => Zt?.(de));
  var pe = p(Rt, 2);
  let It;
  var rn = h(pe);
  Xt(rn, (de) => Zt?.(de)), pn(j, (de) => w(K, de), () => n(K)), B(
    (de) => {
      U = Ue(j, 1, "glass pane svelte-5g1i2z", null, U, {
        resting: n(Be),
        leaving: n(st),
        still: f(),
        fixing: v()
      }), ce(j, "aria-label", n(z)), Ce = Ue(fe, 1, "frames svelte-5g1i2z", null, Ce, { one: n(G) >= 0, moving: n(Pe) !== null }), ne = Ot(fe, "", ne, { inset: `${n(q) ?? ""}px ${n(H) ?? ""}px 84px` }), ze = Ue(be, 1, "glass actions svelte-5g1i2z", null, ze, { narrow: n(L) }), I(se, de), it = Ue(He, 1, "lane svelte-5g1i2z", null, it, { narrow: n(L) }), mt = Ot(He, "", mt, {
        width: "44px",
        left: `${(n(L) ? n(H) : (n(H) - N) / 2) ?? ""}px`
      }), ce(St, "title", `${n(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(St, "aria-label", n(G) >= 0 ? "Previous in this stack" : "Previous"), St.disabled = n(G) >= 0 ? n(G) === 0 : !g(), qt = Ue(Rt, 1, "lane svelte-5g1i2z", null, qt, { narrow: n(L) }), Jt = Ot(Rt, "", Jt, {
        width: "44px",
        right: `${(n(L) ? n(H) : (n(H) - N) / 2) ?? ""}px`
      }), ce(Ht, "title", `${n(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(Ht, "aria-label", n(G) >= 0 ? "Next in this stack" : "Next"), Ht.disabled = n(G) >= 0 ? n(G) === a().length - 1 : !y(), It = Ot(pe, "", It, {
        width: "44px",
        right: `${(n(L) ? n(H) : (n(H) - N) / 2) ?? ""}px`
      }), ce(rn, "title", n(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(me)?.day ? Ar(n(me).day, n(L) ? "short" : "long") : ""
    ]
  ), X("click", St, () => kt(-1)), X("click", Ht, () => kt(1)), X("click", rn, xt), qr(j, "clientWidth", (de) => w(S, de)), qr(j, "clientHeight", (de) => w(R, de)), x(t, j), Et();
}
Lt(["click"]);
var up = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), dp = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), fp = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), hp = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function vp(t, e) {
  Mt(e, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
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
  var l = hp(), i = h(l), c = h(i), u = p(i, 2);
  {
    var d = (f) => {
      var g = up(), y = h(g);
      B(() => I(y, n(s))), x(f, g);
    }, v = (f) => {
      var g = Wn(), y = Je(g);
      {
        var b = (k) => {
          var S = dp(), R = h(S);
          B(
            (A) => I(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, m = (k) => {
          var S = fp(), R = h(S), A = h(R), N = p(R, 2), L = h(N);
          B(
            (q) => {
              I(A, q), I(L, n(r).command);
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
    i.disabled = n(a), I(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), x(t, l), Et();
}
Lt(["click"]);
var gp = /* @__PURE__ */ T("<button> </button>"), pp = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), mp = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), _p = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), bp = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), wp = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), yp = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), xp = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), kp = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Sp = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Mp(t, e) {
  Mt(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ O(() => n(a)?.state === "running"), u = /* @__PURE__ */ O(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ O(() => n(a)?.steps.find((ee) => ee.state === "failed"));
  Ct(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const ee = await Bt.rebuildStatus();
      w(a, ee, !0), w(o, null), ee.state === "done" && ee.started_at !== n(i) && (w(i, ee.started_at, !0), e.oncomplete?.());
    } catch (ee) {
      w(o, String(ee), !0);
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
    w(s, !0), w(o, null);
    try {
      w(a, await Bt.rebuild(), !0);
    } catch (ee) {
      w(o, String(ee), !0);
    }
  }
  var g = Sp(), y = Je(g), b = h(y), m = h(b), k = p(b, 2);
  {
    var S = (ee) => {
      var he = gp();
      let me;
      var Te = h(he);
      B(() => {
        me = Ue(he, 1, "link svelte-1xjbga", null, me, { bad: n(a).state === "failed" }), I(Te, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", he, () => w(s, !0)), x(ee, he);
    };
    Z(k, (ee) => {
      n(a) && n(a).state !== "idle" && ee(S);
    });
  }
  var R = p(y, 2), A = h(R), N = h(A), L = h(N), q = p(N, 2);
  {
    var H = (ee) => {
      var he = pp(), me = h(he);
      B(() => I(me, n(o))), x(ee, he);
    };
    Z(q, (ee) => {
      n(o) && ee(H);
    });
  }
  var D = p(q, 2), z = h(D);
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
    Z(z, (ee) => {
      n(a)?.state === "failed" ? ee(W) : n(a)?.state === "done" ? ee(K, 1) : n(c) && ee(le, 2);
    });
  }
  var Q = p(D, 2);
  {
    var ye = (ee) => {
      var he = mp(), me = h(he);
      B(() => I(me, n(a).error)), x(ee, he);
    };
    Z(Q, (ee) => {
      n(a)?.state === "failed" && ee(ye);
    });
  }
  var ae = p(Q, 2);
  ft(ae, 21, () => n(a)?.steps ?? [], $n, (ee, he) => {
    var me = xp(), Te = h(me), Ae = h(Te), xe = h(Ae);
    {
      var $e = (Ie) => {
        var Be = _p();
        x(Ie, Be);
      }, Pe = (Ie) => {
        var Be = bp();
        x(Ie, Be);
      }, De = (Ie) => {
        var Be = wp();
        B(() => ce(Be, "r", n(he).state === "running" ? 4 : 2)), x(Ie, Be);
      };
      Z(xe, (Ie) => {
        n(he).state === "done" ? Ie($e) : n(he).state === "failed" ? Ie(Pe, 1) : Ie(De, -1);
      });
    }
    var re = p(Te, 2), Re = h(re), Ve = p(Re), et = h(Ve), Ze = p(re, 2), je = h(Ze), tt = p(Ze, 2);
    {
      var _e = (Ie) => {
        var Be = yp(), at = p(h(Be), 2), Xe = h(at);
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
  var Se = p(ae, 2);
  {
    var G = (ee) => {
      var he = kp(), me = p(h(he), 6), Te = h(me);
      B(() => I(Te, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(ee, he);
    };
    Z(Se, (ee) => {
      n(u) && ee(G);
    });
  }
  var Ye = p(Se, 2), ge = h(Ye), ue = h(ge), Ee = p(ge, 2);
  Ii(Ee), pn(R, (ee) => w(l, ee), () => n(l)), B(() => {
    b.disabled = n(c), I(m, n(c) ? "Applying…" : "Apply to grid"), I(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), I(ue, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), X("click", b, f), Nt("close", R, () => w(s, !1)), X("click", R, (ee) => ee.target === n(l) && w(s, !1)), X("click", Ee, () => w(s, !1)), x(t, g), Et();
}
Lt(["click"]);
var Ep = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ti = /* @__PURE__ */ T("<option> </option>"), Tp = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Ap = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Rp(t, e) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ O(() => r() ? i[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ O(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ O(() => (r()?.decision ?? "exclude") === "exclude"), y = /* @__PURE__ */ O(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, N = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const L = `${dt(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${N})`;
    return A > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function b(A, N) {
    const L = { ...r(), [A]: N };
    if (A === "column") {
      const q = i[N] ?? ["="];
      q.includes(L.op) || (L.op = q[0]), L.value = d.has(N) ? 0 : "";
    }
    A === "op" && N === "is null" && (L.value = null), A === "value" && d.has(L.column) && (L.value = Number(N) || 0), e.onedit(L);
  }
  var m = Wn(), k = Je(m);
  {
    var S = (A) => {
      var N = Ep(), L = h(N), q = h(L), H = p(L, 2);
      B((D) => I(q, `Showing ${D ?? ""}.`), [() => Fs(r()).toLowerCase()]), X("click", H, function(...D) {
        e.onclear?.apply(this, D);
      }), x(A, N);
    }, R = (A) => {
      var N = Ap(), L = h(N), q = h(L), H = h(q);
      H.value = H.__value = "exclude";
      var D = p(H);
      D.value = D.__value = "include";
      var z;
      _s(q);
      var W = p(q, 2);
      ft(W, 21, () => l, $n, (Pe, De) => {
        var re = ti(), Re = h(re), Ve = {};
        B(() => {
          I(Re, c[n(De)]), Ve !== (Ve = n(De)) && (re.value = (re.__value = n(De)) ?? "");
        }), x(Pe, re);
      });
      var K;
      _s(W);
      var le = p(W, 2);
      ft(le, 21, () => n(v), $n, (Pe, De) => {
        var re = ti(), Re = h(re), Ve = {};
        B(() => {
          I(Re, u[n(De)]), Ve !== (Ve = n(De)) && (re.value = (re.__value = n(De)) ?? "");
        }), x(Pe, re);
      });
      var Q;
      _s(le);
      var ye = p(le, 2);
      {
        var ae = (Pe) => {
          var De = Tp();
          B(() => Ir(De, r().value ?? "")), X("input", De, (re) => b("value", re.currentTarget.value)), x(Pe, De);
        };
        Z(ye, (Pe) => {
          n(f) && Pe(ae);
        });
      }
      var Se = p(ye, 2), G = h(Se);
      G.value = G.__value = "end";
      var Ye = p(G);
      Ye.value = Ye.__value = "0";
      var ge;
      _s(Se);
      var ue = p(L, 2), Ee = h(ue), ee = h(Ee), he = h(ee), me = p(ee, 2), Te = h(me), Ae = p(Ee, 2), xe = h(Ae), $e = p(Ae, 2);
      B(
        (Pe, De, re) => {
          z !== (z = r().decision ?? "exclude") && (q.value = (q.__value = r().decision ?? "exclude") ?? "", Ja(q, r().decision ?? "exclude")), K !== (K = r().column) && (W.value = (W.__value = r().column) ?? "", Ja(W, r().column)), Q !== (Q = r().op) && (le.value = (le.__value = r().op) ?? "", Ja(le, r().op)), ge !== (ge = Pe) && (Se.value = (Se.__value = Pe) ?? "", Ja(Se, Pe)), I(he, n(y)), ce(me, "title", De), I(Te, re), Ae.disabled = a(), I(xe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Xh(r()),
          () => Fs(r())
        ]
      ), X("change", q, (Pe) => b("decision", Pe.currentTarget.value)), X("change", W, (Pe) => b("column", Pe.currentTarget.value)), X("change", le, (Pe) => b("op", Pe.currentTarget.value)), X("change", Se, (Pe) => b("at", Pe.currentTarget.value)), X("click", Ae, function(...Pe) {
        e.onconfirm?.apply(this, Pe);
      }), X("click", $e, function(...Pe) {
        e.onclear?.apply(this, Pe);
      }), x(A, N);
    };
    Z(k, (A) => {
      r() && e.screen.rule === !1 ? A(S) : r() && A(R, 1);
    });
  }
  x(t, m), Et();
}
Lt(["click", "change", "input"]);
var zp = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), Pp = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Cp = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Lp = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Op(t, e) {
  Mt(e, !0);
  let r = J(e, "rules", 19, () => []), a = J(e, "unmatched", 3, null), s = J(e, "busy", 3, !1);
  var o = Lp(), l = h(o), i = p(h(l));
  {
    var c = (b) => {
      var m = zp(), k = h(m);
      B(() => I(k, r().length)), x(b, m);
    };
    Z(i, (b) => {
      r().length && b(c);
    });
  }
  var u = p(l, 2), d = h(u), v = p(u, 2), f = h(v);
  ft(f, 19, r, (b) => b.id, (b, m, k) => {
    var S = Pp(), R = h(S), A = h(R), N = p(R, 2), L = h(N), q = p(N, 2);
    let H;
    var D = h(q), z = p(q, 2), W = h(z), K = p(z, 2), le = h(K), Q = p(le, 2), ye = p(Q, 2);
    B(
      (ae, Se, G) => {
        I(A, n(k) + 1), ce(N, "title", n(m).predicate), I(L, ae), H = Ue(q, 1, "dec svelte-aof9c2", null, H, { exclude: n(m).decision === "exclude" }), I(D, n(m).decision === "exclude" ? "Exclude" : "Keep"), I(W, `${Se ?? ""} files · ${G ?? ""}`), le.disabled = s() || n(k) === 0, ce(le, "aria-label", `Move rule ${n(k) + 1} up`), Q.disabled = s() || n(k) === r().length - 1, ce(Q, "aria-label", `Move rule ${n(k) + 1} down`), ye.disabled = s(), ce(ye, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Fs(n(m).term),
        () => dt(n(m).paths),
        () => In(n(m).bytes)
      ]
    ), X("click", le, () => e.onmove(n(m), n(k) - 1)), X("click", Q, () => e.onmove(n(m), n(k) + 1)), X("click", ye, () => e.ondelete(n(m))), x(b, S);
  });
  var g = p(f, 2);
  {
    var y = (b) => {
      var m = Cp(), k = p(h(m), 6), S = h(k);
      B((R, A) => I(S, `${R ?? ""} files · ${A ?? ""}`), [
        () => dt(a().paths),
        () => In(a().bytes)
      ]), x(b, m);
    };
    Z(g, (b) => {
      a() && b(y);
    });
  }
  B(() => I(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(t, o), Et();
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
function Np(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Ip(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function Ip(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function ni(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function vo(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function Fp(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function Dp(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${jc(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function jc(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function jp(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Dp(t) + `
` + r;
}
function Bp() {
  let t = [], e = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, y = la) {
      (!(u === a && d === s && f === o && g === l && y === i) || c[0] !== t[0] || c.length < r) && (e = [], r = 0, a = u, s = d, o = f, l = g, i = y), t = c, !(a <= 0) && (r = Ho(e, t, r, a, v, s, o, l, i));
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
    step: (c, u, d, v) => qp({ rows: e, items: t, width: a, look: s }, c, u, d, v)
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
function qp({ rows: t, items: e, width: r, look: a }, s, o, l, i = null) {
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
function Hp(t, e, r, a = null) {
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
      const R = Number(S.day.slice(5, 7)) - 1, A = l ? 11 - R : R;
      m.slots[A] = { ...S, y: g + c + A * k, tall: k };
    }
    return g += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function go({ rungs: t }, e) {
  const a = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Yp = /* @__PURE__ */ T("<b> </b>"), Up = /* @__PURE__ */ T("<div><span> </span> <!></div>"), Kp = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function Wp(t, e) {
  Mt(e, !0);
  let r = J(e, "months", 19, () => []), a = J(e, "hidden", 3, !1);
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
  const v = /* @__PURE__ */ O(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ O(() => Hp(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ O(() => n(f).rungs), y = /* @__PURE__ */ O(() => n(i) === null || !n(g).length ? null : go(n(f), n(i))), b = /* @__PURE__ */ O(() => {
    const W = Array.from({ length: 12 }, (K, le) => Vd(`2001-${String(le + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? W.reverse() : W;
  });
  Ct(() => {
    const W = n(o)?.slice(0, 4);
    if (n(c) || !W) return;
    const K = setTimeout(() => w(d, W, !0), s);
    return () => clearTimeout(K);
  });
  let m = null;
  Ct(() => {
    a() || !r().length || (m = null, $t(S));
  });
  function k({ day: W, top: K }) {
    window.scrollTo(0, K), m = { day: W, y: window.scrollY }, S();
  }
  function S() {
    m?.y !== window.scrollY && (m = null);
    const W = m ? m.day : e.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, W, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Ct(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function A(W) {
    W.button !== 0 || !n(g).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), w(c, !0), w(i, R(W), !0), k(go(n(f), n(i))));
  }
  function N(W) {
    const K = n(i);
    w(i, R(W), !0), n(c) && n(i) !== K && k(go(n(f), n(i)));
  }
  function L(W) {
    w(c, !1), w(i, null), W.pointerType !== "mouse" && w(u, !1);
  }
  function q() {
    n(c) || (w(u, !1), w(i, null));
  }
  var H = Kp();
  let D, z;
  ft(H, 21, () => r().length > 1 ? n(g) : [], (W) => W.year, (W, K) => {
    const le = /* @__PURE__ */ O(() => n(o)?.startsWith(n(K).year));
    var Q = Up();
    let ye, ae;
    var Se = h(Q);
    let G;
    var Ye = h(Se), ge = p(Se, 2);
    ft(ge, 17, () => n(K).slots, $n, (ue, Ee, ee) => {
      var he = Yp();
      let me;
      Ot(he, "", {}, { "--slot": ee + 1 });
      var Te = h(he);
      B(
        (Ae) => {
          me = Ue(he, 1, "svelte-13u5rpl", null, me, Ae), I(Te, n(Ee) ? n(b)[ee] : "");
        },
        [
          () => ({
            none: !n(Ee),
            here: n(le) && n(Ee)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Ee) && n(Ee).day === n(y)?.day
          })
        ]
      ), x(ue, he);
    }), B(
      (ue, Ee) => {
        ye = Ue(Q, 1, "rung svelte-13u5rpl", null, ye, { open: n(f).named && n(K).year === n(d) }), ae = Ot(Q, "", ae, { "--y": `${n(K).y ?? ""}px` }), G = Ue(Se, 1, "svelte-13u5rpl", null, G, ue), I(Ye, Ee);
      },
      [
        () => ({
          here: n(le),
          aim: n(y)?.day.startsWith(n(K).year)
        }),
        () => n(K).year.slice(2)
      ]
    ), x(W, Q);
  }), B(() => {
    D = Ue(H, 1, "edge svelte-13u5rpl", null, D, { using: n(u) }), ce(H, "hidden", a()), z = Ot(H, "", z, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Nt("pointerenter", H, () => w(u, !0)), X("pointerdown", H, A), X("pointermove", H, N), X("pointerup", H, L), Nt("pointercancel", H, L), Nt("pointerleave", H, q), qr(H, "clientHeight", (W) => w(l, W)), x(t, H), Et();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const Gp = 1.35, Vp = 1.55, Xp = 1.1, Zp = 25, Jp = 15;
function Qp({ size: t, speed: e }, r, a, s = !1) {
  const o = s ? Zp : Jp, l = a / 1e3, i = Math.log(t / r), c = (e + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (e - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function ri(t, e, r = null) {
  const a = e > t, s = (i, c) => a ? i / c : c / i, o = hl.filter((i) => s(i, t) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, t) <= (r ? Vp : Gp));
  return r ? l.find((i) => s(r(i), r(t)) >= Xp) ?? l.at(-1) ?? null : l.filter((i) => s(e, i) >= 1).at(-1) ?? l[0] ?? null;
}
const ai = (t, e, r) => Math.log(t / e) / Math.log(r / e);
function $p(t, e) {
  if (!t) return 1;
  const r = Math.min(1, Math.max(0, (t < 0 ? 1 - e : e) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function e1({ middle: t, y: e, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, e - t));
}
function t1(t, e, r, a) {
  const s = (b, m) => {
    const k = b.rows[m];
    return Hr(k, b.items, b.width, b.look).map(({ index: S, x: R, w: A, dy: N }) => ({
      index: S,
      x: R,
      y: k.top + N,
      w: A,
      h: k.height - N,
      top: k.top
    }));
  }, o = xn(t.rows, ...r), l = xn(e.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: u, ofB: d } = r1(t.rows, e.rows, i, c, t.middle, r[1] - r[0]), v = [], f = ({ x: b, w: m }) => b + m <= 0 || b >= t.width, g = (b, [m, k]) => b.top + b.height >= m && b.top <= k;
  for (const [b, m] of u) {
    if (!g(t.rows[b], r) && !g(e.rows[m], a)) continue;
    const k = s(t, b), S = s(e, m), R = Math.max(k[0].index, S[0].index), A = Math.min(k[k.length - 1].index, S[S.length - 1].index), N = (L, q) => L[q - L[0].index];
    for (const L of k) {
      const { index: q } = L, H = q >= R && q <= A, D = q < R ? R : A, z = H ? N(S, q) : si(L, N(k, D), N(S, D));
      v.push({ index: q, a: L, b: z, only: H ? 0 : -1, fade: H || f(z) ? 0 : -1 });
    }
    for (const L of S) {
      const { index: q } = L;
      if (q >= R && q <= A) continue;
      const H = q < R ? R : A, D = si(L, N(S, H), N(k, H));
      v.push({ index: q, a: D, b: L, only: 1, fade: f(D) ? 0 : 1 });
    }
  }
  const y = (b, m, k, S, R) => {
    const [A, N] = Hs(b.rows, i, c);
    for (let L = A; L <= N; L++) {
      if (S.has(L) || !g(b.rows[L], k)) continue;
      const q = a1(b, m, S, L);
      for (const H of s(b, L)) {
        const D = q(H);
        v.push({ index: H.index, a: R < 0 ? H : D, b: R < 0 ? D : H, only: R, fade: R });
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
function n1(t, e, r) {
  let [a] = Hs(t, e, r), s = 0;
  for (; t[a] && t[a].from < r; a++)
    s += (Math.min(r, t[a].to) - Math.max(e, t[a].from)) * Math.log(t[a].height);
  return Math.exp(s / (r - e));
}
function r1(t, e, r, a, s = 0, o = 1 / 0) {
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
function a1(t, e, r, a) {
  const s = e.size / t.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; t.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(t.rows[g]), there: o(e.rows[r.get(g)]) };
    return null;
  }, i = o(t.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: e.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const Qr = 256, oi = Qr * Qr / 2, ma = 256, s1 = 128, o1 = 64, li = 2, l1 = 2, i1 = 5e3, c1 = 8, u1 = 16, d1 = 4, f1 = 5, ii = 1, ci = [4, 4, 4, 4, 3, 2], po = 21, h1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, v1 = 12, g1 = `#version 300 es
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
}`, p1 = `#version 300 es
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
function m1(t, e, r, a, s) {
  const o = s ? r - e * (1 + ii) : e * ii;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function _1(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, g1], [t.FRAGMENT_SHADER, p1]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function b1(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? _1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, y = !1, b = !1;
  a.useProgram(o);
  const m = (_e) => a.getUniformLocation(o, _e), k = m("size"), S = m("from"), R = m("to"), A = m("turn"), N = m("spread"), L = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, L);
  for (const _e of ci.keys())
    a.enableVertexAttribArray(_e), a.vertexAttribDivisor(_e, 1);
  a.enable(a.BLEND);
  const q = [];
  let H = 0, D = !1, z = 0, W = 0;
  function K() {
    for (; !b && !y && !D && H < li && H + q.length < li + l1; ) {
      const _e = e.next(o1);
      if (!_e.length) break;
      for (const Ie of _e) d.add(Ie);
      Q(_e);
    }
    b || H || q.length || (v.size && !y && !W && z < c1 && (W = setTimeout(le, i1 * 2 ** Math.min(z++, 4))), e.idle());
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
      at.length && (q.push({ hashes: at, data: Be.subarray(_e.length) }), z = 0), _e.forEach((Xe, We) => Be[We] === 1 || v.add(Xe));
    } catch {
      for (const Ie of _e) v.add(Ie);
      D = !0;
    }
    H--, !b && (q.length && Se(), K());
  }
  const ye = [];
  let ae = 0;
  function Se() {
    !ae && !b && (ae = requestAnimationFrame(G));
  }
  function G() {
    if (ae = 0, b) return;
    for (; ye.length && a.getSyncParameter(ye[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(ye.shift());
    const _e = performance.now() + 2;
    let Ie = !1;
    for (; q.length && !y && ye.length < d1 && performance.now() < _e; ) {
      const Be = q[0], at = g % ma;
      if (at === 0 && !Ye()) break;
      const Xe = Math.min(u1, Be.hashes.length, ma - at);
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
    y && (q.length = 0), Ie && e.arrived(), q.length && Se(), K();
  }
  function Ye() {
    if (f.length >= s1)
      return y = !0, !1;
    const _e = a.createTexture();
    return a.bindTexture(i, _e), a.texStorage3D(i, 1, l, Qr, Qr, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(_e), y = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(_e), !0);
  }
  let ge = 0, ue = 0, Ee = 0, ee = 0, he = !0;
  const me = /* @__PURE__ */ new Set();
  let Te = !1, Ae = "";
  function xe() {
    const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (_e === Ae && !he) return !1;
    Ae = _e;
    const { rim: Ie, ink: Be, drops: at, shine: Xe, dim: We } = h1[Ae];
    return a.uniform1f(m("px"), ee), a.uniform4fv(m("rim"), Ie), a.uniform3fv(m("shadow"), Be), a.uniform3fv(m("drops"), at), a.uniform1f(m("shine"), Xe), a.uniform1f(m("dim"), We), !0;
  }
  function $e(_e, Ie, Be) {
    Ie === ue && _e === Ee && Be === ee || (ue = Ie, Ee = _e, ee = Be, r.width = Math.round(_e * Be), r.height = Math.round(Ie * Be), r.style.width = _e + "px", r.style.height = Ie + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), he = !0);
  }
  function Pe({ rows: _e, items: Ie, width: Be, look: at, top: Xe, upward: We, vh: st, whole: Tt, between: xt }) {
    if (b || Be <= 0) return;
    const kt = window.devicePixelRatio || 1, ot = Math.min(st * f1, Math.ceil(Tt), Math.floor(c / kt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(Be, ot, kt), xe() && (he = !0);
    const At = m1(Xe, st, ue, Tt, We), ut = Xe - ge < st * (We ? 2 : 0.25) && ge > 0 || ge + ue - Xe - st < st * (We ? 0.25 : 2) && ge + ue < Tt;
    if (!he && (!ut || At === ge)) return;
    he = !1, ge = At, r.style.transform = "translateY(" + ge + "px)", me.clear(), Te = !1;
    const j = [], U = xt(ge, ge + ue);
    for (let Ce = U ? U[0] : 0; U && Ce <= U[1]; Ce++) {
      const { top: ne, height: be } = _e[Ce];
      for (const { index: ze, x: P, w: $, dy: Y } of Hr(_e[Ce], Ie, Be, at)) {
        const se = { x: P, y: ne + Y, w: $, h: be - Y };
        j.push({ index: ze, a: se, b: se, fade: 0 });
      }
    }
    const fe = De(j, Ie, at, ge, ge);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, L), a.bufferData(a.ARRAY_BUFFER, fe.data, a.STREAM_DRAW), re(fe);
  }
  function De(_e, Ie, Be, at, Xe) {
    const We = ee, st = [[], []];
    let Tt = 0;
    const xt = (ut, j, U, fe, Ce, ne, be) => {
      let ze = u.get(ut.s);
      ze === void 0 && (me.add(ut.s), ze = u.get(j.s), ut = j);
      const P = ze === void 0 ? 0 : Math.floor(ze / ma), [$, Y] = ui(ut, fe.w, fe.h), [se, Me] = fe === Ce ? [$, Y] : ui(ut, Ce.w, Ce.h), we = st[be ? 0 : 1][Math.max(0, ne)] ??= /* @__PURE__ */ new Map();
      let ve = we.get(P);
      ve || we.set(P, ve = []), ve.push(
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
      const Ce = Ie[ut], ne = u.has(Ce.s) ? [0, 0, 0] : e.colour(Ce);
      if (!ne) {
        me.add(Ce.s);
        continue;
      }
      const be = Yo(Be, Ce);
      if (xt(Ce, Ce, ne, j, U, be.length ? 0 : -1, fe), !be.length) continue;
      const ze = di(Be, be.length, j), P = j === U ? ze : di(Be, be.length, U);
      be.forEach(($, Y) => xt($, Ce, ne, ze[Y], P[Y], Y + 1, fe));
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
        Be.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, v1 * ee), Re(Ie, at.reduce((Xe, { floats: We }) => Xe + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, 0);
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
    if (b) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(at, Math.max(ue, We), st), (Xe < ge || Xe + We > ge + ue) && (ge = Xe < ge ? Xe : Xe + We - ue, r.style.transform = "translateY(" + ge + "px)"), xe(), he = !0, a.bindBuffer(a.ARRAY_BUFFER, Ve), (et?.near !== _e.near || Te) && (me.clear(), Te = !1, et = { near: _e.near, set: De(_e.near, _e.items, _e.look, ..._e.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ie[0] + Xe - ge) * st), a.uniform1f(R, (Ie[1] + Xe - ge) * st), a.uniform1f(A, Be), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ge + ue - Xe - We) * st), r.width, Math.ceil(We * st) + 1), re(et.set), a.disable(a.SCISSOR_TEST);
  }
  function je() {
    et = null, a.uniform1f(S, 0), a.uniform1f(A, 0), he = !0;
  }
  function tt() {
    b = !0, clearTimeout(W), cancelAnimationFrame(ae), q.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    b || (tt(), e.lost());
  }), t.prepend(r), {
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
      z = 0, D ? le() : K();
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
const fi = 2500, w1 = 6e4, hi = 2, y1 = 200, vi = 0.5, x1 = 2, k1 = 2, S1 = 3e3, M1 = 4, gi = 1, mo = 2, pi = 4, E1 = 3e7, _o = 1.2, bo = 110, T1 = 40, A1 = 2200, mi = 120, R1 = 450, z1 = 4, Tn = /* @__PURE__ */ new WeakMap();
function P1(t) {
  return Tn.get(t).photo.getBoundingClientRect();
}
function C1(t) {
  const { cards: e } = Tn.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function L1(t, e, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, y = r.beside ?? !1, b = r.tall ?? la, m = ka(b), k = 0, S = null, R = null, A = null, N = null, L = !1, q = !1, H = 0, D = 0, z = 0, W = r.onState || (() => {
  }), K = !0, le = 0, Q = !1, ye = !1, ae = !1;
  function Se(_) {
    if (H <= 0) return;
    const E = s.length, C = pe ? pe.began : m;
    if (v = Ho(s, a, v, H, _, f, g, y, C), s.length > E) {
      const F = s[s.length - 1];
      k = F.top + F.height + Vt;
      for (const V of s.slice(E)) o.push(...co(V, a, H, f));
    }
    Ye();
  }
  function G() {
    if (R === null || L || H <= 0 || v >= R) return 0;
    const _ = s.length ? v / s.length : Math.max(1, H / m), E = s.length ? k / s.length : m + Vt, C = Math.round((R - v) / _ * E);
    return Math.max(0, Math.min(C, E1 - k));
  }
  function Ye() {
    t.style.height = k + G() + "px", e.style.top = Math.max(0, k - 1) + "px";
  }
  function ge() {
    return window.scrollY - t.offsetTop;
  }
  function ue(_) {
    for (const V of [c, i])
      for (let ie = V.length - 1; ie >= 0; ie--)
        if (V[ie].classList.contains("stacked") === _) return V.splice(ie, 1)[0];
    const E = document.createElement("div");
    E.className = _ ? "tile stacked" : "tile", E.tabIndex = -1;
    const C = document.createElement("div");
    C.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => E.classList.add("loaded")), F.addEventListener("error", () => E.classList.add("missing")), C.appendChild(F), E.appendChild(C), Tn.set(E, { img: F, photo: C, cards: [], frames: [], sharp: null, edge: 0, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function Ee(_, E, C = !1) {
    const F = Tn.get(E);
    for (const V of [F.img, ...F.cards.map((ie) => ie.firstChild)])
      V.complete || V.removeAttribute("src");
    if (De(F), F.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(_), F.kept = C && !E.contains(document.activeElement), F.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function ee(_) {
    const E = Tn.get(_);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((F) => F.firstChild.complete) && _.classList.add("dealt");
  }
  function he(_, E) {
    const C = Tn.get(_);
    for (; C.cards.length < E; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        F.classList.add("in"), ee(_);
      }), V.addEventListener("error", () => ee(_)), F.appendChild(V), _.insertBefore(F, _.firstChild), F.style.setProperty("--deep", String(C.cards.length + 1)), C.cards.push(F);
    }
    C.tally || (C.tally = document.createElement("span"), C.tally.className = "tally-chip", C.tally.textContent = "0", C.photo.appendChild(C.tally));
  }
  function me(_, E, C, F, V) {
    const ie = Tn.get(_);
    C.length && he(_, C.length), _.classList.remove("dealt"), ie.frames = C, ie.w = F, ie.h = V;
    for (const Le of ie.cards)
      Le.hidden || (Le.hidden = !0, Le.className = "print");
    ie.tally && (ie.tally.firstChild.data = String(E.n));
  }
  function Te(_, E) {
    const C = Nc(f, _.frames.length, _.w, _.h);
    _.frames.forEach((F, V) => {
      const ie = _.cards[V];
      ie.dataset.id = String(F.id), ie.className = E ? "print" : "print prompt", ie.style.setProperty("--rest", re(C[V].rest)), ie.style.setProperty("--open", re(C[V].open)), ie.hidden = !1, ie.firstChild.src = Vg(F.s);
    });
  }
  const Ae = /* @__PURE__ */ new Set();
  let xe = 0;
  function $e(_ = ge()) {
    if (!r.sharp || !K || pe || je >= _o) return;
    const E = window.innerHeight, C = [];
    for (const [F, V] of l) {
      const ie = Tn.get(V), Le = a[F];
      if (!ie.sharp && (Ae.has(Le.s) || !bv(Le, ie.w, ie.h, devicePixelRatio))) continue;
      const rt = Math.max(ie.w, ie.h) * devicePixelRatio;
      ie.sharp && Ko(rt) > ie.edge && De(ie);
      const nt = Math.abs(ie.y + ie.h / 2 - _ - E / 2) - ie.h / 2;
      ie.sharp && nt > E * 1.5 ? De(ie) : !ie.sharp && nt < E && C.push({ el: V, item: Le, away: nt, long: rt });
    }
    C.sort((F, V) => F.away - V.away);
    for (const { el: F, item: V, long: ie } of C.slice(0, z1 - xe))
      Pe(Tn.get(F), V.s, ie);
  }
  async function Pe(_, E, C) {
    const F = new Image();
    _.sharp = F, _.edge = Ko(C), F.alt = "", F.draggable = !1, F.src = gl(E, C), xe++;
    try {
      await F.decode(), _.sharp === F && _.img.after(F);
    } catch {
      _.sharp === F && (_.sharp = null, Ae.add(E));
    }
    xe--, $e();
  }
  function De(_) {
    _.sharp && (_.sharp.remove(), _.sharp.complete || _.sharp.removeAttribute("src"), _.sharp = null);
  }
  const re = ({ y: _, s: E }) => `translateY(${_.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Re = 0;
  function Ve(_ = ge()) {
    if (clearTimeout(Re), Re = 0, f === "plain" || !K) return;
    const E = window.innerHeight, C = _ - E / 2, F = xn(s, C, C + E * 2);
    if (F)
      for (let V = s[F[0]].from; V < s[F[1]].to; V++) {
        const ie = Tn.get(l.get(V));
        if (!ie || ie.asked || (ie.asked = !0, !ie.frames.length)) continue;
        const Le = l.get(V).classList.contains("backed");
        Te(ie, je === 0 && !ie.kept && !Le && ut.has(V));
      }
  }
  let et = 0, Ze = 0, je = 0;
  function tt(_) {
    je < _o ? (Ve(_), $e(_)) : (clearTimeout(Re), Re = setTimeout(() => {
      je = 0, Ve(), $e();
    }, bo));
  }
  function _e(_, E, C, F, V, ie) {
    let Le = l.get(_);
    const rt = a[_];
    if (!Le) {
      const nt = Yo(f, rt);
      Le = ue(nt.length > 0), Le.dataset.index = String(_);
      const ct = Tn.get(Le).img;
      me(Le, rt, nt, F, V), ct.fetchPriority = ie ? "high" : "low", Le.classList.remove("loaded", "missing"), ct.src = Uo(rt.s);
      const Ft = d?.has(rt.s) ?? !1;
      Le.classList.toggle("backed", Ft), Ft || u.push(_), r.fill && r.fill(Le, rt), Le.isConnected || t.appendChild(Le), l.set(_, Le);
    }
    Tn.get(Le).y = C, Le.style.width = F + "px", Le.style.height = V + "px", Le.style.transform = "translate(" + E + "px," + C + "px)";
  }
  function Ie(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function Be(_, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (Tn.get(_).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function at() {
    z = 0;
    const _ = performance.now() + M1, E = [];
    for (const F of u) {
      const V = l.get(F);
      V && !V.classList.contains("loaded") && E.push(F);
    }
    E.sort((F, V) => Number(ut.has(V)) - Number(ut.has(F)));
    let C = 0;
    for (; C < E.length && performance.now() < _; ) {
      const F = E[C++];
      Be(l.get(F), a[F]);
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
      for (const [V, ie] of Xe)
        C && V >= C[0] && V <= C[1] || (Xe.delete(V), ie.remove(), We.push(ie));
      for (let V = C?.[0] ?? 0; C && V <= C[1]; V++) {
        if (Xe.has(V)) continue;
        const ie = o[V], Le = We.pop() ?? r.makeHead();
        Le.dataset.head = String(V), xt(Le, ie), t.appendChild(Le), Xe.set(V, Le);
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
  let j = 0, U = 0;
  function fe(_, E, C) {
    cancelAnimationFrame(j), j = 0;
    const F = C || !d ? 1 / 0 : performance.now() + k1, V = s[_[0]].from, ie = s[_[1]].to, Le = [];
    for (const zt of l.keys()) (zt < V || zt >= ie) && Le.push(zt);
    const rt = [];
    for (let zt = _[0]; zt <= _[1]; zt++) rt.push(zt);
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
        if (!(Kr && ct(an)) && F < 1 / 0 && (jn = qa++ >= x1 || performance.now() > F))
          break;
        for (let vs = an.from; vs < an.to && Le.length; vs++) {
          const Ha = Le.pop();
          Ee(Ha, l.get(Ha), !0);
        }
        Ce(an, ct(an));
      }
    }
    for (const zt of c) zt.remove();
    for (i.push(...c.splice(0)); Le.length && !(jn ||= performance.now() > F); ) {
      const zt = Le.pop();
      Ee(zt, l.get(zt));
    }
    jn && (j = requestAnimationFrame(() => ne())), u.length && !z && (z = requestAnimationFrame(at));
  }
  function Ce(_, E) {
    for (const C of Hr(_, a, H, f))
      _e(C.index, C.x, _.top + C.dy, C.w, _.height - C.dy, E);
  }
  function ne(_ = !1) {
    if (!K || pe) return;
    const E = window.innerHeight, C = window.scrollY, F = C - t.offsetTop, V = performance.now();
    if (C !== et) {
      Q = C > 0 && C < et;
      const ct = Math.max(1, V - Ze);
      je += (Math.abs(C - et) / ct - je) * (1 - Math.exp(-ct / T1)), et = le = C, Ze = V;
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
    const ie = be(F, E), Le = ie ? vi : Q ? mo : gi, rt = ie ? vi : Q ? gi : mo, nt = xn(s, F - E * Le, F + E * (1 + rt));
    if (nt) {
      if (C !== At && (At = C, qe = Q ? Math.max(0, s[nt[0]].from - y1) : s[nt[0]].from), clearTimeout(U), !_ && je >= _o && ie) {
        clearTimeout(Re), U = setTimeout(ne, bo);
        return;
      }
      fe(nt, F, _), tt(F);
    }
  }
  function be(_, E) {
    const C = d && xn(s, _, _ + E);
    if (!C) return !1;
    const F = s[C[0]].from, V = s[C[1]].to;
    let ie = 0;
    for (let Le = F; Le < V; Le++) d.has(a[Le].s) || ie++;
    return ie <= (V - F) * 0.1;
  }
  function ze(_ = ge()) {
    return H <= 0 || !K ? !1 : k - (_ + window.innerHeight) < fi;
  }
  function P() {
    return r.readAhead && K && H > 0 && !L && a.length < w1;
  }
  function $() {
    P() ? Me(!0) : d ? d.load() : Y();
  }
  function Y() {
    for (let _ = 0; _ < hi; _++) it();
  }
  let se = Promise.resolve();
  function Me(_ = !1) {
    return q || L || ae || (q = !0, se = ve(_)), se;
  }
  function we(_) {
    typeof _.stacks == "number" ? (R = _.stacks, A = typeof _.total == "number" ? _.total : null, N = _.stacked ?? null) : typeof _.total == "number" && (R = _.total);
  }
  async function ve(_) {
    const E = D;
    let C = !1;
    W({ loading: !_, count: a.length, exhausted: L, total: R, tiles: A, stacked: N });
    try {
      do {
        const F = await r.fetchPage(S);
        if (E !== D) return;
        for (const V of F.photos) a.push(V);
        S = F.next, L = S === null, we(F), Se(L), d?.spoil(), ne(), d?.load(), W({ loading: !_, count: a.length, exhausted: L, total: R, tiles: A, stacked: N });
      } while (!L && ze());
    } catch (F) {
      C = !0, E === D && W({ error: String(F) });
    } finally {
      E === D && (q = !1, W({ loading: !1, count: a.length, exhausted: L, total: R, tiles: A, stacked: N }), C || $());
    }
  }
  const ke = /* @__PURE__ */ new Set();
  let Ne = 0, qe = 0;
  function Ge(_) {
    for (let E = 0; E < a.length; E++) {
      qe >= a.length && (qe = 0);
      const C = _(a[qe]);
      if (C) return C;
      qe++;
    }
    return null;
  }
  const Qe = () => Ge(({ s: _ }) => ke.has(_) || d?.has(_) ? null : _);
  function He(_) {
    const E = /* @__PURE__ */ new Set(), C = ({ s: ie }) => !E.has(ie) && !d.asked(ie), F = (ie) => C(ie) ? ie.s : null, V = (ie) => Yo(f, ie).find(C)?.s;
    for (const ie of [F, V])
      for (let Le; E.size < _ && (Le = Ge(ie)); ) E.add(Le);
    return [...E];
  }
  async function it() {
    if (!r.readAhead || r.sparing || Ne >= hi) return;
    Ne++;
    let _ = 0;
    for (let E; K && !q && _ < 3 && (E = Qe()) !== null; ) {
      ke.add(E);
      try {
        await (await fetch(Uo(E), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, ke.delete(E), await new Promise((C) => setTimeout(C, 1e3));
      }
    }
    Ne--;
  }
  let mt = 0;
  function St() {
    K && (le = window.scrollY, !mt && (mt = requestAnimationFrame(() => {
      mt = 0;
      const _ = ge();
      ne(), wt && Or(), ze(_) && Me();
    })));
  }
  let Rt = null;
  function qt() {
    const _ = xn(s, ge(), ge() + window.innerHeight), E = [];
    if (_)
      for (const C of s.slice(_[0], _[1] + 1))
        for (let F = C.from; F < C.to; F++)
          E.push({ id: a[F].id, at: F, offset: C.top - ge() });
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
    for (const [Le, rt] of Array.from(l)) Ee(Le, rt);
    s.length = 0, kt(), u.length = 0, v = 0, k = 0, d?.spoil();
    const F = C.find((Le) => Le.offset >= t.offsetTop) ?? C[0];
    let V = Rt && Rt.y === window.scrollY ? Rt.anchor : F;
    if (_) {
      _();
      const Le = new Map(a.flatMap((nt, ct) => (nt.m ?? [nt]).map((Ft) => [Ft.id, ct]))), rt = C.filter((nt) => Le.has(nt.id)).map((nt) => ({ ...nt, at: Le.get(nt.id), by: Math.abs(Le.get(nt.id) - nt.at) }));
      V = rt.reduce((nt, ct) => ct.by < nt.by ? ct : nt, rt[0]);
    }
    Se(L);
    const ie = V && s.find((Le) => Le.to > V.at);
    ie && window.scrollY > 0 ? (window.scrollTo(0, ie.top + t.offsetTop - V.offset), Rt = { anchor: V, y: window.scrollY }) : Rt = null, ne(!0), r.laid?.(), ze() && Me();
  }
  let pe = null, It = null;
  const rn = () => K && d !== null && be(ge(), window.innerHeight);
  function de(_, E) {
    const C = _.rows.find((F) => F.to > E.at) ?? _.rows[_.rows.length - 1];
    return _.middle = E.at < 0 ? 0 : C.top + C.height / 2, _;
  }
  function Fe(_) {
    const E = -Gt(_), C = xn(_.rows, E, E + window.innerHeight) ?? [0, 0], { from: F } = _.rows[C[0]], { to: V } = _.rows[C[1]];
    return (ie) => n1(Ke(ie).rows, F, V);
  }
  function Ke(_) {
    let E = pe.views.get(_);
    if (E) return E;
    E = _ === pe.began ? { rows: s, packed: v } : { rows: [] }, E.packed ??= Ho(E.rows, a, 0, H, L, f, g, y, _);
    const C = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: _, items: a, width: H, look: f, whole: C.top + C.height + Vt }), pe.views.set(_, de(E, pe.anchor)), E;
  }
  function gt() {
    const _ = window.scrollY;
    if (!pe && It?.y === _) return It.anchor;
    if (_ <= 0) return { at: -1, y: t.offsetTop };
    const E = (t.offsetTop + window.innerHeight) / 2, [C] = xn(s, ge() + E, ge() + E), F = (ie) => Math.abs(ie.x + ie.w / 2 - H / 2), { index: V } = Hr(s[C], a, H, f).reduce((ie, Le) => F(Le) < F(ie) ? Le : ie);
    return { at: V, y: s[C].top + s[C].height / 2 - ge() };
  }
  function Wt(_) {
    const E = performance.now();
    if (!pe) {
      const C = gt(), F = t.offsetTop;
      pe = {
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
      }, pe.a = Ke(m), clearTimeout(U), clearTimeout(Re), cancelAnimationFrame(j);
    }
    pe.dragged = E - pe.since < mi, pe.since = E, b = _, m = ka(_);
  }
  const Gt = (_) => e1({
    middle: _.middle,
    y: pe.anchor.y,
    whole: _.whole,
    head: pe.head,
    foot: L ? pe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Fn(_) {
    const E = pe.dragged && _ - pe.since < mi;
    let C = E ? b : m;
    if (pe.b && !E) {
      const { a: { size: F }, b: { size: V } } = pe;
      if (C > Math.min(F, V) && C < Math.max(F, V)) {
        const ie = Fe(pe.a);
        C = ai(ie(m), ie(F), ie(V)) < 0.5 ? F : V;
      }
    }
    for (Object.assign(pe, Qp(pe, C, Math.min(40, _ - pe.then), E), { then: _ }); ; ) {
      if (!pe.b) {
        const { size: V, a: ie } = pe;
        if (V === ie.size) return 0;
        const Le = V > ie.size ? Math.max(V, C) : Math.min(V, C), rt = ri(ie.size, Le, E ? Fe(ie) : null);
        if (rt === null) return 0;
        pe.b = Ke(rt);
      }
      const F = ai(pe.size, pe.a.size, pe.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (pe.a = pe.b), pe.b = null;
    }
  }
  function sr() {
    const _ = performance.now(), E = window.innerHeight, C = window.scrollY;
    if (Math.abs(C - pe.y) > E) {
      pe.anchor = gt();
      for (const Ft of pe.views.values()) de(Ft, pe.anchor);
      pe.near = pe.ahead = null;
    } else C !== pe.y && (pe.anchor = { ...pe.anchor, y: pe.anchor.y - (C - pe.y) });
    pe.y = C;
    const F = Fn(_), { a: V } = pe, ie = pe.b ?? V, Le = [V, ie].map(Gt), rt = (Ft) => Ft?.a === V && Ft.b === ie && Ft.spans.every(([jn, qa], Kr) => -Le[Kr] >= jn && E - Le[Kr] <= qa);
    rt(pe.near) ? pe.b && br(E) : (pe.near = rt(pe.ahead) ? pe.ahead : Lr(V, ie, E), pe.ahead = null, ia());
    const { near: nt } = pe, ct = C - pe.head;
    t.classList.add("zooming"), d.glide(nt, Le.map((Ft, jn) => Ft + nt.down[jn]), F, { width: H, top: ct, vh: E }), hn(Le, F, ct), !pe.b && pe.size === m && _ - pe.since > R1 ? Pn() : pe.frame = requestAnimationFrame(sr);
  }
  function Lr(_, E, C) {
    const F = C * 0.4, V = [_, E].map(Gt).map((rt) => [-rt - F, C - rt + F]), ie = t1(_, E, V[0], V[1]), Le = fn(E, 1, ie);
    return _ !== E && Le.push(...fn(_, 0, ie)), { a: _, b: E, near: ie, items: a, look: f, down: V.map(([rt]) => rt), spans: V, signs: Le };
  }
  function br(_) {
    if (pe.ahead) return;
    const { a: E, b: C } = pe, F = C.size > E.size ? 1 / 0 : 0;
    let V = !1;
    const ie = Fe(C), Le = ri(C.size, F, (rt) => pe.views.has(rt) ? ie(rt) : V ? F : (V = !0, ie(rt)));
    Le !== null && !V && (pe.ahead = Lr(C, Ke(Le), _));
  }
  function ia() {
    for (const { el: _ } of pe.signs) _.remove();
    pe.signs = pe.near.signs, t.append(...pe.signs.map(({ el: _ }) => _));
  }
  function fn(_, E, C) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of C)
      (E ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const V = [];
    if (!F.size) return V;
    const ie = Math.max(...F.keys()), Le = Math.min(...F.keys()), rt = _.rows.filter((nt) => nt.to > Le && nt.from <= ie);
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
  function hn(_, E, C) {
    for (const { el: F, box: V, right: ie, down: Le } of pe.signs) {
      const rt = V.a.top + _[0], nt = V.a.x + (V.b.x - V.a.x) * E + ie, ct = rt + (V.b.top + _[1] - rt) * E + Le + C;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + ct.toFixed(2) + "px)", V.only && (F.style.opacity = $p(V.only, E).toFixed(3));
    }
  }
  function _n() {
    if (pe) {
      cancelAnimationFrame(pe.frame);
      for (const { el: _ } of pe.signs) _.remove();
      pe = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Pn() {
    const { a: _, anchor: E } = pe, C = Math.round(pe.head - Gt(_));
    if (_n(), _.rows !== s) {
      for (const [F, V] of Array.from(l)) Ee(F, V);
      kt(), u.length = 0, s.length = 0;
      for (const F of _.rows) {
        s.push(F);
        for (const V of co(F, a, H, f)) o.push(V);
      }
      v = _.packed, k = _.whole, Se(L);
    }
    if (Rt = null, !K) {
      le = C;
      return;
    }
    window.scrollY !== C && window.scrollTo(0, C), et = le = window.scrollY, Ze = performance.now(), je = 0, It = { anchor: E, y: window.scrollY }, ne(), r.laid?.(), ze() && Me();
  }
  function or() {
    pe && (pe.a = Ke(m), Pn());
  }
  async function Oa() {
    const _ = ++D;
    q = !0, W({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const rt = xn(s, ge(), ge() + window.innerHeight * (1 + mo));
      return rt ? s[rt[1]].to : 0;
    }, C = [], F = /* @__PURE__ */ new Map(), V = () => {
      if (!ae || window.scrollY <= 0) return C.length >= E();
      const rt = Jt(), nt = rt.filter((ct) => F.has(ct.id)).map((ct) => F.get(ct.id));
      return nt.length * 2 > rt.length && C.length >= Math.max(...nt) + 2 * qt().length;
    };
    let ie = null, Le = !1;
    try {
      do {
        const nt = await r.fetchPage(ie);
        if (_ !== D) return;
        for (const ct of nt.photos) {
          if (ae) for (const Ft of ct.m ?? [ct]) F.set(Ft.id, C.length);
          C.push(ct);
        }
        ie = nt.next, we(nt);
      } while (ie !== null && !V());
      const rt = ae ? Jt() : null;
      ae = !1, q = !1, S = ie, L = ie === null, Ht(() => {
        a.length = 0;
        for (const nt of C) a.push(nt);
      }, rt);
    } catch (rt) {
      Le = !0, _ === D && W({ error: String(rt) });
    } finally {
      _ === D && (Le && (q = !1), W({ loading: !1, count: a.length, exhausted: L, total: R, tiles: A, stacked: N }), Le || $());
    }
  }
  function ca() {
    if (!K) return;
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
    Na(C), r.sweepMove(uo(s, a, H, C, f).map((F) => a[F]));
  }
  function Ur(_) {
    if (or(), ua = !1, !Zn || _.button !== 0 || _.shiftKey) return;
    const { x: E, y: C } = Yr(_.clientX, _.clientY), V = uo(s, a, H, { left: E, top: C, right: E, bottom: C }, f);
    wt = {
      ax: E,
      ay: C,
      cx: _.clientX,
      cy: _.clientY,
      index: V.length ? V[0] : null,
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
    const { x: C, y: F } = Yr(_.clientX, _.clientY), [V] = uo(s, a, H, { left: C, top: F, right: C, bottom: F }, f);
    return V === void 0 ? null : (ne(!0), l.get(V) ?? null);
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
    const F = Number(C.dataset.index), V = a[F];
    V && r.activate && r.activate(V, _, C, F);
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
      K && _.some((E) => E.isIntersecting) && Me();
    },
    { rootMargin: "0px 0px " + fi + "px 0px" }
  );
  ja.observe(e);
  let Js = 3, Ba = 0;
  function hs() {
    !r.readAhead || r.sparing || Js-- <= 0 || (d = b1(t, {
      next: (_) => K ? He(_) : [],
      colour: Ie,
      arrived: () => {
        d.freshen() && ne();
      },
      idle: Y,
      lost: () => {
        d = null, _n(), Ht(), $(), Ba = setTimeout(() => {
          hs(), $();
        }, S1);
      }
    }));
  }
  return H = t.clientWidth, Me(), hs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, E = !1) {
      D++, _n(), g = _, y = E, q = !1, ae = !1;
      for (const [C, F] of Array.from(l)) Ee(C, F);
      a.length = 0, s.length = 0, kt(), u.length = 0, v = 0, k = 0, Rt = It = null, S = null, R = null, A = null, N = null, L = !1, t.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ne(), Me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const E = typeof _ == "number" ? _ : null;
      E !== R && (R = E, Ye(), W({ total: R }));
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
      const V = _ === f && C === g && F === y;
      if (!(V && E === b)) {
        if (V && (pe || rn())) {
          Wt(E);
          return;
        }
        f = _, b = E, m = ka(E), g = C, y = F, H = t.clientWidth, Ht(), $();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== K && (K = _, or(), clearTimeout(Re), _ && (window.scrollTo(0, le), ca(), ne(!0), ye ? this.refresh() : ze() ? Me() : $()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ye = !K, ye ? Promise.resolve() : (se = Oa(), se);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ae = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const E = (F) => F.id === _ || F.m?.some((V) => V.id === _);
      let C = 0;
      for (; ; ) {
        for (; C < a.length; C++) if (E(a[C])) return C;
        if (L) return -1;
        const F = a.length;
        if (await Me(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      pe && (or(), ne(!0));
      const E = l.get(_);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), A1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (or(); _ >= v && !L; ) {
        const V = v;
        if (await Me(), v === V) break;
      }
      const E = s.find((V) => V.to > _);
      if (!E) return null;
      const C = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + E.top - C)), ne(!0);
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
      const E = D, C = Er(a, _, g);
      let F = _;
      for (; F > 0 && Er(a, F - 1, g) === C; ) F--;
      for (; ; ) {
        const V = ot(F), ie = a.length;
        if (L || F + V.length < ie - fl) return { from: F, day: C, items: V };
        if (await Me(), E !== D || a.length === ie) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, E) {
      return a.slice(Math.min(_, E), Math.max(_, E) + 1);
    },
    destroy() {
      D++, K = !1, t.removeEventListener("click", fa), t.removeEventListener("pointerover", ds), t.removeEventListener("contextmenu", fs), clearTimeout(Re), t.removeEventListener("pointerdown", Ur), window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", lr), window.removeEventListener("pointercancel", lr), window.removeEventListener("scroll", St), Da.disconnect(), ja.disconnect(), clearTimeout(Fa), clearTimeout(U), clearTimeout(Ba), cancelAnimationFrame(j), cancelAnimationFrame(z), _n(), d?.destroy(), cancelAnimationFrame(Dn), Cn?.remove();
    }
  };
}
var O1 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function _i(t, e) {
  Mt(e, !0);
  let r = J(e, "key", 3, ""), a = J(e, "grouped", 3, ""), s = J(e, "total", 3, null), o = J(e, "triage", 3, !1), l = J(e, "look", 3, "plain"), i = J(e, "tall", 3, la), c = J(e, "active", 3, !0), u = J(e, "dated", 3, null), d = J(e, "dates", 3, "above"), v = J(e, "excludedDirs", 19, () => []), f = J(e, "selecting", 3, !1), g = J(e, "selectedKeys", 19, () => []), y = J(e, "onActivate", 3, () => {
  }), b = J(e, "onMenu", 3, null), m = J(e, "onDay", 3, () => {
  }), k = J(e, "onOverride", 3, async () => null), S = J(e, "onExcludeFolder", 3, () => {
  }), R = J(e, "onState", 3, () => {
  }), A = J(e, "onSweepStart", 3, () => {
  }), N = J(e, "onSweepMove", 3, () => {
  }), L = J(e, "onSweepEnd", 3, () => {
  }), q = /* @__PURE__ */ te(null), H = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), z = null, W = "", K = "";
  const le = /* @__PURE__ */ O(() => new Set(g())), Q = { null: "exclude", exclude: "include", include: "clear" };
  function ye(P) {
    const $ = P.toLowerCase().startsWith(Ra.toLowerCase()) ? P.slice(Ra.length + 1) : P;
    return $.length > 64 ? "…" + $.slice(-64) : $;
  }
  function ae(P) {
    const $ = document.createElement("div");
    $.className = "tile-path", P.appendChild($);
    const Y = document.createElement("button");
    Y.className = "chip", Y.type = "button", P.appendChild(Y);
    const se = document.createElement("button");
    se.className = "dirchip", se.type = "button", se.textContent = "Exclude folder", P.appendChild(se);
  }
  function Se(P, $) {
    const Y = P.querySelector(".tile-path");
    Y && (Y.textContent = $.p ? ye($.p) : "");
    const se = P.querySelector(".dirchip");
    if (se) {
      const we = Tc($.p ?? ""), ve = we !== "" && ul(v(), we);
      se.hidden = we === "", se.disabled = ve, se.dataset.state = ve ? "exclude" : "none", se.title = ve ? `Already excluded: ${we}` : `Exclude everything in ${we}, subfolders too`;
    }
    const Me = P.querySelector(".chip");
    Me && (Me.dataset.state = $.o || "none", Me.textContent = $.o === "exclude" ? "Excluded" : $.o === "include" ? "Kept" : "Exclude this file", Me.title = $.o === "exclude" ? "You excluded this file. Click to keep it" : $.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const G = /* @__PURE__ */ O(() => d() === "off" ? null : u()), Ye = /* @__PURE__ */ O(() => d() === "beside"), ge = Bp();
  let ue = !0, Ee = !1;
  function ee() {
    if (ue && n(q).clientWidth > 0) {
      const P = ka(i());
      ge.update(z.itemsBetween(0, 1 / 0), n(q).clientWidth, l(), Ee, n(G), n(Ye), P), ue = !1;
    }
    return ge;
  }
  const he = (P) => c() ? ee().dayAt(P) : void 0;
  let me = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Te() {
    ue = !0, n(G) && requestIdleCallback(() => {
      n(q) && n(G) && w(me, ee() && Ee ? ge.months() : []);
    });
  }
  let Ae = null;
  function xe(P) {
    const $ = P.target.closest(".tile");
    if (!$ || P.ctrlKey || P.altKey || P.metaKey) return;
    const Y = Number($.dataset.index);
    if (P.key === "Tab" && P.shiftKey) {
      n(D).tabIndex = -1, setTimeout(() => n(D).tabIndex = 0);
      return;
    }
    if (P.key === "Enter" || P.key === " " && f()) {
      P.preventDefault(), P.repeat || y()(z.at(Y).item, $, Y, P.shiftKey);
      return;
    }
    const se = ee().step(Y, P.key, window.innerHeight - n(q).offsetTop, Ae);
    se && (P.preventDefault(), Ae = se.goal, se.at !== Y && $e(se.at));
  }
  async function $e(P) {
    Pe(P), z.at(P).tile || await z.walkTo(P), z.focus(P);
  }
  function Pe(P) {
    const { top: $, height: Y, lead: se } = ge.rowOf(P), Me = $ - se, we = Y + se, ve = f() ? 78 : 14, ke = Me + we + n(q).offsetTop + ve - window.innerHeight;
    window.scrollY > Me ? window.scrollTo(0, Me) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function De() {
    z.finishZoom();
    const P = ee().firstBelow(window.scrollY);
    P >= 0 && $e(P);
  }
  function re(P) {
    const $ = P.target.closest(".tile"), Y = $ && z.at(Number($.dataset.index)).item;
    if (!Y) return;
    const se = Y.d ? Ar(Y.d) : "No date";
    $.setAttribute("role", "button"), $.setAttribute("aria-label", Y.n > 1 ? `${se}, stack of ${Y.n}` : se);
  }
  function Re() {
    n(D).tabIndex = 0, n(D).addEventListener("focus", De), n(q).addEventListener("keydown", xe), n(q).addEventListener("pointerdown", () => Ae = null), n(q).addEventListener("focusin", re);
  }
  function Ve(P) {
    const $ = document.createElement("span");
    $.className = "tick", P.appendChild($);
  }
  function et(P, $) {
    P.dataset.selected = n(le).has(qs($)) ? "on" : "off";
  }
  function Ze() {
    const P = document.createElement("div");
    P.className = "day", P.setAttribute("role", "heading"), P.setAttribute("aria-level", "2");
    const $ = document.createElement("button");
    $.type = "button", $.className = "day-name", $.tabIndex = -1;
    const Y = document.createElement("button");
    return Y.type = "button", Y.className = "day-all", Y.tabIndex = -1, P.append($, Y), P;
  }
  function je(P, $, Y, se) {
    const Me = Xd($, Y);
    P.replaceChildren(...["date", "weekday", "month", "year"].map((we) => {
      const ve = document.createElement("span");
      return ve.className = we, ve.textContent = Me[we], ve;
    })), P.classList.toggle("first", Y), P.classList.toggle("leads", se);
  }
  function tt(P, { day: $, month: Y, w: se, beside: Me, leads: we }, ve) {
    P.classList.toggle("beside", Me === !0);
    const [ke, Ne] = P.children;
    Me ? je(ke, $, Y, we) : ke.replaceChildren(...Zd($, Y, se).flatMap(([He, it], mt) => {
      const St = document.createElement("strong");
      return St.textContent = He, [mt ? " · " : "", St, it && " " + it];
    }));
    const qe = $ ? Ar($) : "No date";
    ke.title = f() || !$ ? "" : `See only ${qe}`;
    const Ge = f() ? ve.filter((He) => n(le).has(qs(He))).length : 0, Qe = Ge ? Ge === ve.length ? "all" : "some" : "none";
    Ne.dataset.state = Qe, Ne.title = Qe === "all" ? "Deselect the whole day" : "Select the whole day", Ne.setAttribute("aria-label", `Select the whole day, ${qe}`), Ne.setAttribute("aria-pressed", Qe === "some" ? "mixed" : String(Qe === "all"));
  }
  mn(() => (z = L1(n(q), n(H), {
    fetchPage: (P) => e.fetchPage(P),
    thumbHash: kc,
    average: qf,
    readAhead: !o(),
    sparing: On,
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
    head: ({ day: P, at: $ }, Y) => {
      Y.target.closest(".day-all, .day-name") && m()(P, $);
    },
    laid: Te,
    menu: b() ? (P, $, Y, se) => {
      $.preventDefault(), b()(P, Y, se, $.clientX, $.clientY);
    } : null,
    onState: (P) => {
      Ee = P.exhausted ?? Ee, Te(), R()(P);
    },
    sweepStart: (P, $) => A()(P, $),
    sweepMove: (P) => N()(P),
    sweepEnd: () => L()(),
    activate: async (P, $, Y, se) => {
      if ($.target.closest(".dirchip")) {
        S()(P);
        return;
      }
      if (!$.target.closest(".chip")) {
        y()(P, Y, se, $.shiftKey);
        return;
      }
      const Me = Q[P.o ?? "null"];
      P.o = await k()(P, Me), Se(Y, P);
    }
  }), W = r(), K = a(), z.setSweeping(f()), z.setActive(c()), o() || Re(), () => z?.destroy())), Ct(() => {
    z?.setSweeping(f());
  }), Ct(() => {
    const P = r(), $ = a(), Y = s(), se = c(), Me = l(), we = i(), ve = n(G), ke = n(Ye);
    z && (z.setActive(se), se && (ue = !0, P !== W ? (W = P, w(me, []), z.setLook(Me, we), z.reset(ve, ke)) : (z.setLook(Me, we, ve, ke), $ !== K && z.regroup()), K = $, Y !== null && z.setTotal(Y)));
  });
  function _e() {
    z?.finishZoom();
  }
  function Ie(P) {
    return z?.walkTo(P);
  }
  function Be() {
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
  function Tt(P, $) {
    return z?.itemsBetween(P, $) ?? [];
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
    const P = g(), $ = f();
    !z || P === ot && $ === At || (ot = P, At = $, z.refill());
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
  }, j = O1();
  Nt("resize", nn, () => ue = !0);
  var U = Je(j);
  {
    var fe = (P) => {
      {
        let $ = /* @__PURE__ */ O(() => !c());
        Wp(P, {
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
    Z(U, (P) => {
      n(G) && P(fe);
    });
  }
  var Ce = p(U, 2);
  pn(Ce, (P) => w(D, P), () => n(D));
  var ne = p(Ce, 2);
  let be;
  var ze = h(ne);
  return pn(ze, (P) => w(H, P), () => n(H)), pn(ne, (P) => w(q, P), () => n(q)), B(() => {
    ce(Ce, "hidden", !c()), be = Ue(ne, 1, "canvas", null, be, { selecting: f() }), ce(ne, "hidden", !c());
  }), x(t, j), Et(ut);
}
const qc = "photos.stack", bi = { on: !0, level: null };
function N1(t) {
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
function I1() {
  return N1(localStorage.getItem(qc));
}
function wi({ on: t, level: e }) {
  const r = { on: t, level: e };
  return localStorage.setItem(qc, JSON.stringify(r)), r;
}
function F1(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function yi(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var D1 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), j1 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), B1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), q1 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), H1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Y1 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), U1 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), K1 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), W1 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function G1(t, e) {
  Mt(e, !0);
  let r = J(e, "rows", 19, () => []), a = J(e, "rules", 19, () => []), s = J(e, "root", 3, null), o = J(e, "picked", 3, null), l = J(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ O(() => e.screen.rule !== !1);
  function c(y) {
    const b = e.screen.id === 0 && a().find((m) => m.predicate === y.key)?.term;
    return b ? Fs(b) : e.screen.label ? e.screen.label(y) : y.key;
  }
  const u = /* @__PURE__ */ O(() => new Map(r().map((y) => [
    y.key,
    e.screen.rule === !1 ? null : Ac(a(), e.screen.toRule(y, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Wn(), f = Je(v);
  {
    var g = (y) => {
      var b = W1(), m = h(b), k = h(m), S = h(k);
      {
        var R = (D) => {
          var z = D1();
          x(D, z);
        };
        Z(S, (D) => {
          n(i) && D(R);
        });
      }
      var A = p(S), N = h(A), L = p(A, 3);
      {
        var q = (D) => {
          var z = j1(), W = h(z);
          B(() => I(W, e.screen.heading[1])), x(D, z);
        };
        Z(L, (D) => {
          e.screen.heading[1] && D(q);
        });
      }
      var H = p(m);
      ft(H, 21, r, $n, (D, z, W) => {
        const K = /* @__PURE__ */ O(() => n(u).get(n(z).key));
        var le = K1();
        let Q;
        var ye = h(le);
        {
          var ae = (Pe) => {
            const De = /* @__PURE__ */ O(() => l().has(n(z).key));
            var re = q1(), Re = h(re);
            let Ve;
            var et = h(Re);
            {
              var Ze = (je) => {
                var tt = B1();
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
              [() => c(n(z))]
            ), X("click", Re, (je) => {
              je.stopPropagation(), e.oncheck(n(z), W, je.shiftKey);
            }), x(Pe, re);
          };
          Z(ye, (Pe) => {
            n(i) && Pe(ae);
          });
        }
        var Se = p(ye), G = h(Se), Ye = h(G);
        {
          var ge = (Pe) => {
            var De = H1(), re = h(De);
            B(() => {
              ce(De, "aria-label", d[n(K)]), ce(re, "d", n(K) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Pe, De);
          };
          Z(Ye, (Pe) => {
            n(K) && Pe(ge);
          });
        }
        var ue = p(G, 2);
        {
          var Ee = (Pe) => {
            var De = Y1(), re = h(De);
            B(
              (Re) => {
                ce(De, "aria-pressed", o() === n(z).key), I(re, Re);
              },
              [() => c(n(z))]
            ), x(Pe, De);
          }, ee = (Pe) => {
            var De = cn();
            B((re) => I(De, re), [() => c(n(z))]), x(Pe, De);
          };
          Z(ue, (Pe) => {
            e.screen.sheet !== !1 ? Pe(Ee) : Pe(ee, -1);
          });
        }
        var he = p(Se), me = h(he), Te = p(he), Ae = h(Te), xe = p(Te);
        {
          var $e = (Pe) => {
            var De = U1(), re = h(De);
            B(() => I(re, n(z).detail ?? "")), x(Pe, De);
          };
          Z(xe, (Pe) => {
            e.screen.heading[1] && Pe($e);
          });
        }
        B(
          (Pe, De) => {
            Q = Ue(le, 1, "svelte-1v3p82v", null, Q, {
              picked: o() === n(z).key,
              clickable: e.screen.sheet !== !1
            }), Ue(G, 1, `mark ${n(K) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(G, "title", d[n(K)] ?? ""), I(me, Pe), I(Ae, De);
          },
          [() => dt(n(z).paths), () => In(n(z).bytes)]
        ), X("click", le, () => e.onpick(n(z))), x(D, le);
      }), B(() => I(N, e.screen.heading[0] ?? "")), x(y, b);
    };
    Z(f, (y) => {
      r().length && y(g);
    });
  }
  x(t, v), Et();
}
Lt(["click"]);
var V1 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), X1 = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), Z1 = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), J1 = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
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
  var u = J1();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var A = V1();
      x(R, A);
    };
    Z(v, (R) => {
      r() && R(f);
    });
  }
  var g = p(v, 2), y = h(g), b = p(g, 2);
  {
    var m = (R) => {
      var A = X1(), N = h(A);
      B(() => I(N, a().label)), X("click", A, () => {
        a().run(), s()();
      }), x(R, A);
    };
    Z(b, (R) => {
      a() && R(m);
    });
  }
  var k = p(b, 2);
  {
    var S = (R) => {
      var A = Z1();
      X("click", A, () => s()()), x(R, A);
    };
    Z(k, (R) => {
      r() && R(S);
    });
  }
  Xt(u, (R) => Zt?.(R)), B(() => {
    d = Ue(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), I(y, e.text);
  }), Nt("pointerenter", u, i), Nt("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ar(1, u, () => Is, () => ({ duration: 180 })), ar(2, u, () => Is, () => ({ duration: 120 })), x(t, u), Et();
}
Lt(["focusin", "focusout", "click"]);
var Q1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), $1 = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), em = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), tm = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), nm = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), rm = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), am = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), sm = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), om = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), lm = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), im = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function cm(t, e) {
  Mt(e, !0);
  let r = J(e, "version", 3, 0), a = J(e, "excludedDirs", 19, () => []), s = J(e, "picked", 3, null), o = J(e, "busy", 3, !1), l = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(c, new Set(n(c)).add(k), !0);
    const S = await e.onload(k), R = new Map(n(l)), A = new Set(n(u));
    S ? (R.set(k, S), A.delete(k)) : A.add(k), w(l, R, !0), w(u, A, !0), w(c, new Set([...n(c)].filter((N) => N !== k)), !0);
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
  const g = /* @__PURE__ */ O(() => {
    const k = [], S = (L, q, H, D, z, W) => {
      const K = n(l).get(L), le = n(i).has(L);
      if (k.push({
        key: L,
        name: q,
        depth: H,
        paths: D,
        bytes: z,
        deeper: W,
        expanded: le,
        here: K?.here ?? null,
        truncated: !!K?.truncated,
        loading: n(c).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ul(a(), L)
      }), !(!le || !K))
        for (const Q of K.children)
          S(Q.path, Q.name, H + 1, Q.paths, Q.bytes, Q.deeper);
    }, R = n(l).get(e.root), A = R ? R.children.reduce((L, q) => L + q.paths, 0) + R.here.paths : 0, N = R ? R.children.reduce((L, q) => L + q.bytes, 0) + R.here.bytes : 0;
    return S(e.root, e.root, 0, A, N, !0), k;
  }), y = 8;
  var b = im(), m = p(h(b), 2);
  ft(m, 17, () => n(g), (k) => k.key, (k, S) => {
    var R = lm(), A = Je(R);
    let N;
    var L = h(A);
    let q;
    var H = p(L, 2);
    {
      var D = (Te) => {
        var Ae = $1(), xe = h(Ae);
        {
          var $e = (De) => {
            var re = cn("…");
            x(De, re);
          }, Pe = (De) => {
            var re = Q1(), Re = h(re);
            B(() => ce(Re, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(De, re);
          };
          Z(xe, (De) => {
            n(S).loading ? De($e) : De(Pe, -1);
          });
        }
        B(() => {
          ce(Ae, "aria-expanded", n(S).expanded), ce(Ae, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(Ae, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", Ae, () => v(n(S).key)), x(Te, Ae);
      }, z = (Te) => {
        var Ae = em();
        x(Te, Ae);
      };
      Z(H, (Te) => {
        n(S).deeper ? Te(D) : Te(z, -1);
      });
    }
    var W = p(H, 2);
    {
      var K = (Te) => {
        var Ae = tm(), xe = h(Ae);
        B(() => I(xe, n(S).key)), x(Te, Ae);
      }, le = (Te) => {
        var Ae = nm(), xe = h(Ae);
        B(() => {
          ce(Ae, "title", `Show the kept files in ${n(S).key ?? ""}`), I(xe, n(S).name);
        }), X("click", Ae, () => e.onpick(n(S))), x(Te, Ae);
      };
      Z(W, (Te) => {
        n(S).depth === 0 ? Te(K) : Te(le, -1);
      });
    }
    var Q = p(W, 2), ye = h(Q), ae = p(Q, 2), Se = h(ae), G = p(ae, 2), Ye = h(G);
    {
      var ge = (Te) => {
        var Ae = rm();
        B(() => {
          Ae.disabled = o() || n(S).excluded, ce(Ae, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(Ae, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", Ae, () => e.onexclude(n(S))), x(Te, Ae);
      };
      Z(Ye, (Te) => {
        n(S).depth > 0 && Te(ge);
      });
    }
    var ue = p(A, 2);
    {
      var Ee = (Te) => {
        var Ae = am();
        let xe;
        B(($e) => xe = Ot(Ae, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
          })
        ]), x(Te, Ae);
      }, ee = (Te) => {
        var Ae = sm();
        let xe;
        var $e = h(Ae);
        B(
          (Pe, De, re) => {
            xe = Ot(Ae, "", xe, Pe), I($e, `${De ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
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
    var he = p(ue, 2);
    {
      var me = (Te) => {
        var Ae = om();
        let xe;
        B(($e) => xe = Ot(Ae, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
          })
        ]), x(Te, Ae);
      };
      Z(he, (Te) => {
        n(S).truncated && Te(me);
      });
    }
    B(
      (Te, Ae, xe) => {
        N = Ue(A, 1, "row svelte-pucy57", null, N, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), q = Ot(L, "", q, Te), I(ye, Ae), I(Se, xe);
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
var um = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), dm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), fm = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), hm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), vm = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), gm = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), pm = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), mm = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function _m(t, e) {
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
  const f = (K) => n(d) === "light" ? K.light : K.dark, g = (K) => K in Xr ? Xr : Mr, y = (K) => `rgba(${K.r}, ${K.g}, ${K.b}, ${K.a})`, b = /* @__PURE__ */ O(() => JSON.stringify(n(i), null, 2));
  mn(() => {
    const K = localStorage.getItem(r);
    if (K)
      try {
        w(i, ao(JSON.parse(K)), !0);
        return;
      } catch {
      }
    sl();
  });
  function m(K) {
    w(i, ao({ ...n(i), ...K }), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(u, !1);
  }
  function k(K) {
    w(i, ao(K), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(u, !1);
  }
  function S(K) {
    m({ [K]: g(K)[K] });
  }
  function R() {
    w(d, cl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(b)), w(u, !0);
  }
  var N = mm();
  let L;
  var q = h(N), H = p(h(q), 4), D = h(H), z = p(q, 2);
  {
    var W = (K) => {
      var le = pm();
      {
        const Ve = (Ze, je = yt, tt = yt, _e = yt) => {
          var Ie = um();
          let Be;
          B(() => {
            Be = Ue(Ie, 1, "undo svelte-1hh0fwb", null, Be, { idle: !tt() }), ce(Ie, "aria-label", `Reset ${je() ?? ""}`);
          }), X("click", Ie, function(...at) {
            _e()?.apply(this, at);
          }), x(Ze, Ie);
        };
        var Q = p(h(le), 2);
        ft(Q, 17, () => a, $n, (Ze, je) => {
          var tt = fm(), _e = h(tt), Ie = h(_e), Be = p(_e, 2), at = h(Be), Xe = p(Be, 2);
          ft(Xe, 17, () => n(je).rows, $n, (We, st) => {
            var Tt = /* @__PURE__ */ O(() => $r(n(st), 5));
            let xt = () => n(Tt)[0], kt = () => n(Tt)[1], ot = () => n(Tt)[2], At = () => n(Tt)[3], ut = () => n(Tt)[4];
            const j = /* @__PURE__ */ O(() => n(i)[xt()] !== g(xt())[xt()]), U = /* @__PURE__ */ O(() => typeof At() == "function" ? At()(n(v)) : At());
            var fe = dm();
            let Ce;
            var ne = h(fe), be = h(ne), ze = p(ne, 2), P = p(ze, 2), $ = p(P, 2);
            Ve($, kt, () => n(j), () => () => S(xt())), B(() => {
              Ce = Ue(fe, 1, "row svelte-1hh0fwb", null, Ce, { moved: n(j) }), I(be, kt()), ce(ze, "min", ot()), ce(ze, "max", n(U)), ce(ze, "step", ut()), ce(ze, "aria-label", kt()), Ir(ze, n(i)[xt()]), ce(P, "min", ot()), ce(P, "max", n(U)), ce(P, "step", ut()), ce(P, "aria-label", `${kt() ?? ""} value`), Ir(P, n(i)[xt()]);
            }), X("input", ze, (Y) => m({ [xt()]: Number(Y.currentTarget.value) })), X("input", P, (Y) => m({ [xt()]: Number(Y.currentTarget.value) })), x(We, fe);
          }), B(() => {
            I(Ie, n(je).title), I(at, n(je).note);
          }), x(Ze, tt);
        });
        var ye = p(Q, 2), ae = h(ye), Se = p(ye, 2), G = h(Se), Ye = p(Se, 2);
        ft(Ye, 17, () => nf, $n, (Ze, je) => {
          const tt = /* @__PURE__ */ O(() => f(n(je))), _e = /* @__PURE__ */ O(() => n(i)[n(tt)]), Ie = /* @__PURE__ */ O(() => n(je).base[n(tt)]);
          var Be = vm(), at = h(Be), Xe = h(at), We = p(Xe), st = h(We), Tt = p(at, 2), xt = h(Tt), kt = p(Tt, 2);
          ft(kt, 17, () => o, $n, (j, U) => {
            var fe = /* @__PURE__ */ O(() => $r(n(U), 3));
            let Ce = () => n(fe)[0], ne = () => n(fe)[1], be = () => n(fe)[2];
            const ze = /* @__PURE__ */ O(() => n(_e)[Ce()] !== n(Ie)[Ce()]);
            var P = hm();
            let $;
            var Y = h(P), se = h(Y), Me = p(Y, 2), we = p(Me, 2), ve = p(we, 2);
            Ve(ve, ne, () => n(ze), () => () => m({
              [n(tt)]: { ...n(_e), [Ce()]: n(Ie)[Ce()] }
            })), B(() => {
              $ = Ue(P, 1, "row svelte-1hh0fwb", null, $, { moved: n(ze) }), I(se, ne()), ce(Me, "max", be()), ce(Me, "step", be() === 1 ? 0.01 : 1), ce(Me, "aria-label", `${n(d) ?? ""} ${s[n(je).dark].title ?? ""} ${ne() ?? ""}`), Ir(Me, n(_e)[Ce()]), ce(we, "max", be()), ce(we, "step", be() === 1 ? 0.01 : 1), ce(we, "aria-label", `${n(d) ?? ""} ${s[n(je).dark].title ?? ""} ${ne() ?? ""} value`), Ir(we, n(_e)[Ce()]);
            }), X("input", Me, (ke) => m({
              [n(tt)]: {
                ...n(_e),
                [Ce()]: Number(ke.currentTarget.value)
              }
            })), X("input", we, (ke) => m({
              [n(tt)]: {
                ...n(_e),
                [Ce()]: Number(ke.currentTarget.value)
              }
            })), x(j, P);
          });
          var ot = p(kt, 2);
          let At;
          var ut = h(ot);
          B(
            (j, U) => {
              I(Xe, `${s[n(je).dark].title ?? ""} `), I(st, n(d)), I(xt, s[n(je).dark].note), At = Ot(ot, "", At, j), I(ut, U);
            },
            [
              () => ({ background: y(n(_e)) }),
              () => y(n(_e))
            ]
          ), x(Ze, Be);
        });
        var ge = p(Ye, 2), ue = p(h(ge), 4);
        let et;
        var Ee = h(ue), ee = h(Ee), he = p(Ee, 2);
        Ve(he, () => "Blur at the edge", () => n(i).blurEdge !== Xr.blurEdge, () => () => S("blurEdge"));
        var me = p(ge, 2), Te = p(h(me), 4);
        ft(Te, 21, () => l, $n, (Ze, je) => {
          var tt = /* @__PURE__ */ O(() => $r(n(je), 2));
          let _e = () => n(tt)[0], Ie = () => n(tt)[1];
          var Be = gm(), at = h(Be), Xe = h(at), We = p(at);
          B(() => {
            I(Xe, _e()), I(We, ` — ${Ie() ?? ""}`);
          }), x(Ze, Be);
        });
        var Ae = p(me, 2), xe = p(h(Ae), 4), $e = h(xe), Pe = p($e, 2), De = p(Pe, 2), re = h(De), Re = p(xe, 2);
        B(() => {
          I(ae, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), I(G, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), et = Ue(ue, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(i).blurEdge !== Xr.blurEdge }), Id(ee, n(i).blurEdge), I(re, n(u) ? "Copied" : "Copy"), Ir(Re, n(b));
        }), X("click", Se, R), X("change", ee, (Ze) => m({ blurEdge: Ze.currentTarget.checked })), X("click", $e, () => k(Mr)), X("click", Pe, () => k(Xr)), X("click", De, A);
      }
      x(K, le);
    };
    Z(z, (K) => {
      n(c) && K(W);
    });
  }
  B(() => {
    L = Ue(N, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(c) }), ce(H, "title", n(c) ? "Fold away" : "Open"), I(D, n(c) ? "–" : "+");
  }), vc("innerWidth", (K) => w(v, K, !0)), X("click", H, () => w(c, !n(c))), x(t, N), Et();
}
Lt(["click", "input", "change"]);
function wo(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var bm = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), wm = /* @__PURE__ */ T("<h2> </h2>"), ym = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), xm = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), km = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Sm = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), Mm = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Em = /* @__PURE__ */ T("<!> <!> <!>", 1), Tm = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Am = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Rm = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), zm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Pm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Cm = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), Lm = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Om = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Nm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Im = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), Fm = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Dm = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), jm = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Bm(t, e) {
  Mt(e, !0);
  const r = location.pathname === "/tune", a = new Vh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ O(() => a.current ? Lg : rg);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(Pt([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), v = /* @__PURE__ */ te(Pt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ te(null), g = /* @__PURE__ */ te(null), y = /* @__PURE__ */ te(null), b = /* @__PURE__ */ te(null), m = /* @__PURE__ */ te(null), k = /* @__PURE__ */ te(!1), S = /* @__PURE__ */ te(!1), R = /* @__PURE__ */ te(!1), A = /* @__PURE__ */ te(!1), N = /* @__PURE__ */ te(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), L = /* @__PURE__ */ te(null), q = /* @__PURE__ */ te(null), H = /* @__PURE__ */ te(0), D = /* @__PURE__ */ te(null), z = /* @__PURE__ */ te(Pt({})), W = /* @__PURE__ */ te("newest");
  const K = /* @__PURE__ */ O(() => n(W) === "newest" || n(W) === "oldest");
  let le = /* @__PURE__ */ te(Pt(
    Jd()
    // "above" their days, "beside" them, or "off"
  )), Q = /* @__PURE__ */ te(Pt(I1())), ye = /* @__PURE__ */ te(Pt(
    Pv()
    // how large the photographs are drawn, remembered too
  )), ae = /* @__PURE__ */ te(null), Se = /* @__PURE__ */ te(null), G = /* @__PURE__ */ te(null), Ye = /* @__PURE__ */ te(null), ge = /* @__PURE__ */ te(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ue = /* @__PURE__ */ O(() => n(G) ? n(Ye) : n(Se)), Ee = /* @__PURE__ */ O(() => n(G) ? n(ge) : n(N));
  let ee = /* @__PURE__ */ te(null), he = /* @__PURE__ */ te(!1), me = /* @__PURE__ */ te(Pt([])), Te = /* @__PURE__ */ te(null), Ae = null;
  const xe = /* @__PURE__ */ O(() => ql[n(l)]), $e = /* @__PURE__ */ O(() => n(xe).table !== !1), Pe = /* @__PURE__ */ O(() => n($e) || n(xe).tree === !0), De = /* @__PURE__ */ O(() => n(xe).sheet !== !1 && (n(d) !== null || !n(Pe))), re = /* @__PURE__ */ O(() => ({
    sort: n(W),
    ...Object.fromEntries(Object.entries(n(z)).filter(([, M]) => M.length > 0))
  })), Re = /* @__PURE__ */ O(() => ({ ...n(re), ...yi(n(Q)) })), Ve = /* @__PURE__ */ O(() => n(z).kind?.length ? { kind: n(z).kind } : {}), et = /* @__PURE__ */ O(() => ({ sort: "oldest", day: n(G)?.day, ...n(Ve) })), Ze = /* @__PURE__ */ O(() => ({ ...n(et), ...yi(n(Q)) })), je = /* @__PURE__ */ O(() => n(Q).on ? "deck" : "plain"), tt = /* @__PURE__ */ O(() => n(me).map((M) => M.key)), _e = /* @__PURE__ */ O(() => Fp(n(me))), Ie = /* @__PURE__ */ O(() => jc(n(Q)));
  Ct(() => {
    n(Ie), $t(() => {
      w(me, [], !0), n(
        q
        // it would bring back stacks that are gone
      )?.undo && w(q, null);
    });
  }), Ct(() => {
    n(Re), $t(() => {
      w(Te, null);
    });
  });
  const Be = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, at = /* @__PURE__ */ O(() => Be(n(re))), Xe = /* @__PURE__ */ O(() => Be(n(Re))), We = /* @__PURE__ */ O(() => n(xe).rule === !1 || n(v).size === 0 ? [] : n(c).filter((M) => n(v).has(M.key)).map((M) => n(xe).toRule(M, n(i))).filter((M) => M && Ac(n(g)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ O(() => (n(g)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Tt = Hd();
  function xt(M, oe = null) {
    const { text: Oe, again: lt } = Ig(M), _t = new Set(n(L)?.retries);
    oe && lt && _t.add(oe), w(L, { text: Oe, retries: _t }, !0);
  }
  function kt() {
    const { retries: M } = n(L);
    w(L, null);
    for (const oe of M) oe();
  }
  async function ot(M, oe = null) {
    try {
      return n(L)?.retries.size || w(L, null), await M();
    } catch (Oe) {
      return xt(Oe, oe), null;
    }
  }
  function At(M, { undo: oe = null } = {}) {
    w(q, { text: M, undo: oe }, !0);
  }
  const ut = () => n(ue)?.refresh();
  async function j(M) {
    const oe = await M;
    return n(L)?.retries.has(ut) && w(L, null), oe;
  }
  function U({ error: M, ...oe }) {
    return M && xt(M, ut), oe;
  }
  const fe = Yd(
    () => {
      w(S, !0), ot(async () => {
        const M = n(d), oe = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Oe, value: lt } = await Tt(() => Bt.counts(M, oe));
        Oe || (w(g, lt, !0), w(y, M, !0));
      }).finally(() => {
        w(S, !1);
      });
    },
    220
  );
  async function Ce() {
    w(b, "loading");
    const M = await ot(() => Bt.files());
    w(b, M, !0), w(k, !1), w(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ne(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      w(c, [], !0);
      return;
    }
    w(A, !0);
    const oe = n(xe).name === "source_folder" && n(i) ? { root: n(i) } : {};
    M && (oe.live = "1");
    const Oe = await ot(() => Bt.screen(n(xe).name, oe));
    w(c, Oe?.rows ?? [], !0), w(A, !1);
  }
  let be = !1;
  Ct(() => {
    n(l), n(o), $t(() => {
      w(u, null), w(d, null), w(i, null), se(), n(o) === "triage" && (ne(), fe.now(), be || (be = !0, Ce()));
    });
  }), Ct(() => {
    n(i), $t(() => {
      n(o) === "triage" && (se(), ne());
    });
  });
  async function ze() {
    await ot(
      async () => {
        w(D, await Bt.facets(), !0);
      },
      ze
    );
  }
  mn(ze), Ct(() => {
    if (!n(D)) return;
    const M = n(D).stacking?.levels ?? [];
    $t(() => {
      const oe = F1(n(Q), M);
      oe !== n(Q) && w(Q, wi(oe), !0);
    });
  });
  function P(M, oe) {
    w(z, { ...n(z), [M]: oe }, !0);
  }
  function $(M) {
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
  function Y(M, oe, Oe) {
    const lt = new Set(n(v)), _t = !lt.has(M.key), sn = Oe && n(f) !== null ? n(c).findIndex((pt) => pt.key === n(f)) : -1, [vn, Dt] = sn < 0 ? [oe, oe] : sn < oe ? [sn, oe] : [oe, sn];
    for (let pt = vn; pt <= Dt; pt++)
      _t ? lt.add(n(c)[pt].key) : lt.delete(n(c)[pt].key);
    w(v, lt, !0), w(f, M.key, !0);
  }
  function se() {
    w(v, /* @__PURE__ */ new Set(), !0), w(f, null);
  }
  function Me(M) {
    w(d, M, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), fe();
  }
  function we(M = !1) {
    w(d, null), w(u, null), M && w(i, null), fe.now();
  }
  async function ve() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Qu(H), await ne(), fe.now();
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
  async function Ne() {
    const M = n(We);
    if (!M.length) {
      se();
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
    w(R, !1), se(), w(d, null), w(u, null), await ve();
  }
  async function qe(M) {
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
  const Ge = (M) => qe(Tc(M.p ?? "")), Qe = (M) => qe(M.key);
  async function He(M) {
    w(R, !0), await ot(() => Bt.deleteRule(M.id)), w(R, !1), await ve();
  }
  async function it(M, oe) {
    w(R, !0), await ot(() => Bt.moveRule(M.id, oe)), w(R, !1), await ve();
  }
  async function mt() {
    await ot(async () => {
      w(D, await Bt.facets(), !0);
    });
  }
  async function St(M, oe) {
    const Oe = await ot(() => Bt.override(M.s, oe));
    return Oe ? (w(k, !0), fe(), Oe.decision) : M.o ?? null;
  }
  async function Rt(M) {
    if (n(o) !== "grid") return Bt.page(n(d), M);
    const oe = n(Xe), Oe = M ? 1e3 : 200, lt = await j(Bt.photos({ limit: Oe, ...n(Re), ...M || {} }));
    return n(me).length && oe === n(Xe) && w(me, Np(n(me), lt.photos.map(pa)), !0), lt;
  }
  const qt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Jt(M, oe, Oe, lt = !1) {
    if (n(o) === "grid") {
      if (n(he) && !n(G)) {
        if (lt && n(Te) !== null) {
          const _t = n(Se)?.itemsBetween(n(Te), Oe) ?? [];
          w(me, vo(n(me), _t.map(pa), !pe(M)), !0);
        } else
          w(me, ni(n(me), pa(M)), !0);
        w(Te, Oe, !0);
        return;
      }
      Ht(M, oe, Oe);
      return;
    }
    ot(() => Bt.revealOrigin(M.id));
  }
  function Ht(M, oe, Oe) {
    w(
      ae,
      {
        name: M.k ?? null,
        frames: qt(M),
        cover: M.id,
        origin: oe && P1(oe),
        prints: oe ? C1(oe) : /* @__PURE__ */ new Map(),
        at: Oe,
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
    }, oe !== null && w(Te, oe, !0);
  }
  function rn(M) {
    w(me, vo(Ae.from, M.map(pa), Ae.adding), !0);
  }
  function de() {
    Ae = null;
  }
  function Fe() {
    w(me, [], !0), w(Te, null);
  }
  function Ke() {
    const M = n(me);
    Fe(), !(M.length < 2) && At("Selection cleared", {
      undo: () => {
        w(he, !0), w(me, M, !0);
      }
    });
  }
  function gt(M, oe) {
    w(he, !0), w(me, ni(n(me), pa(M)), !0), w(Te, oe, !0);
  }
  async function Wt(M, oe = !1) {
    const Oe = n(Xe), { from: lt, items: _t } = await n(Se)?.dayAround(M) ?? { from: M, items: [] };
    !_t.length || Oe !== n(Xe) || (w(he, !0), w(me, vo(n(me), _t.map(pa), oe || !_t.every(pe)), !0), w(Te, lt, !0));
  }
  function Gt(M, oe) {
    n(he) ? Wt(oe) : M && Ur({ day: M }, oe);
  }
  const Fn = /* @__PURE__ */ O(() => n(ae) !== null && wo(n(ae).at, -1, n(Ee).count, n(Ee).exhausted) !== null), sr = /* @__PURE__ */ O(() => n(ae) !== null && wo(n(ae).at, 1, n(Ee).count, n(Ee).exhausted) !== null), Lr = 120;
  let br = !1, ia = 0;
  async function fn(M, oe = !1) {
    const Oe = performance.now();
    if (!n(ae) || br || oe && Oe - ia < Lr) return;
    const lt = wo(n(ae).at, M, n(Ee).count, n(Ee).exhausted);
    if (lt !== null) {
      ia = Oe, br = !0;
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
    if (M === void 0 || On && !n(ae).still) return;
    const oe = setTimeout(
      () => {
        for (const Oe of [M + 1, M - 1]) {
          const lt = Oe >= 0 && Oe < n(Ee).count ? n(ue)?.tileAt(Oe)?.item : null;
          lt && !(On && lt.m) && (new Image().src = gl(lt.s));
        }
      },
      200
    );
    return () => clearTimeout(oe);
  });
  async function hn() {
    const M = n(ae)?.at ?? null;
    w(ae, null), await Br(), M !== null && n(ue)?.focusTile(M);
  }
  function _n(M) {
    ot(() => Bt.revealPhoto(M.id));
  }
  let Pn = /* @__PURE__ */ te(!1);
  async function or(M) {
    if (n(Pn)) return !1;
    w(Pn, !0);
    try {
      return await ot(async () => (await Bt.fixStack(M), !0)) ? (n(
        G
        // hidden, so it waits until it is shown
      ) && n(Se)?.refresh(), await n(ue)?.refresh(), !0) : !1;
    } finally {
      w(Pn, !1);
    }
  }
  async function Oa(M, oe) {
    const { frames: Oe, cover: lt, taken: _t } = n(ae), sn = M === "cover" ? qg(Oe, oe) : M === "remove" ? Hg(oe) : Yg(Oe, _t);
    if (!await or(sn) || (At(M === "reset" && Oe.length === 1 ? "Put back in its stack" : ca[M]), !n(ae))) return;
    const vn = M === "remove" ? Oe.filter((Mn) => Mn.id !== oe.id) : Oe, Dt = M === "cover" ? oe : vn.find((Mn) => Mn.id === lt) ?? vn[0], pt = await n(ue)?.indexOf(Dt.id) ?? -1;
    if (!n(ae)) return;
    if (pt < 0) {
      w(ae, null);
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
    if (!await or(Bg(n(me)))) return;
    Fe(), At(`Stacked ${dt(oe)} photos`);
    const Oe = await n(Se)?.indexOf(M) ?? -1;
    Oe >= 0 && n(Se).flash(Oe);
  }
  function wt(M, oe, Oe, lt, _t) {
    w(ee, { item: M, tile: oe, at: Oe, x: lt, y: _t }, !0);
  }
  function Dn() {
    const M = n(ee)?.at ?? null;
    w(ee, null), M !== null && n(ue)?.focusTile(M);
  }
  function Cn({ item: M, tile: oe, at: Oe }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ht(M, oe, Oe)
      },
      ...n(G) ? [] : [
        {
          label: "Same day",
          run: () => Ur({ photo: M.id }, Oe)
        }
      ],
      ...On ? [] : [{ label: "Show in folder", run: () => _n(M) }],
      ...n(G) ? [] : [
        {
          label: pe(M) ? "Deselect" : "Select",
          run: () => gt(M, Oe)
        }
      ],
      ...n(he) && !n(G) && n(K) && n(le) !== "off" ? [{ label: "Select whole day", run: () => Wt(Oe, !0) }] : []
    ];
  }
  const ua = (M) => Bt.day({ photo: M, ...n(Ve) }).catch(() => null), Yr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Na(M, oe) {
    const Oe = await ot(() => Bt.day({ ...M, ...n(Ve) }), oe);
    return Oe && !Oe.day && At("That photo has no date, so it is not in any day"), Oe?.day ? Oe : null;
  }
  let Or = null;
  async function Ur(M, oe) {
    const Oe = await Na(M, () => Ur(M, oe));
    if (!Oe || n(G)) return;
    const lt = M.photo ?? null;
    w(ae, null), Or = oe, n(
      Se
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Yr(Oe.day)), w(G, { ...Oe, photo: lt }, !0);
  }
  async function da(M) {
    const oe = await Na({ day: M }, () => da(M));
    !oe || !n(G) || (history.replaceState({ ...history.state, photo: null }, "", Yr(oe.day)), w(G, { ...oe, photo: null }, !0));
  }
  function lr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), Ia();
  }
  async function Ia() {
    w(ae, null), w(ee, null), n(G) && (w(G, null), await Br(), Or !== null && n(Se)?.flash(Or), Or = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), oe = M ? await Na({ day: M }, fa) : null;
    if (!oe) {
      Ia();
      return;
    }
    w(ae, null), w(ee, null), w(G, { ...oe, photo: history.state?.photo ?? null }, !0);
  }
  mn(fa), Ct(() => {
    const M = n(G)?.photo, oe = n(Ye);
    !M || !oe || $t(async () => {
      const Oe = await oe.indexOf(M);
      Oe < 0 || n(G)?.photo !== M || (await oe.walkTo(Oe), oe.flash(Oe));
    });
  });
  const ds = (M) => j(Bt.photos({ limit: 500, ...n(Ze), ...M || {} }));
  async function fs() {
    const { photos: M } = n(_e);
    try {
      await navigator.clipboard.writeText(jp(
        {
          stacking: n(Q),
          sort: n(W),
          filters: n(z)
        },
        n(me)
      )), At(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        L,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Fa(M) {
    M.key !== "Escape" || n(o) !== "grid" || n(ae) || n(ee) || document.querySelector(".popover") || (n(G) ? lr() : n(me).length ? Ke() : w(he, !1));
  }
  Ct(() => {
    document.title = n(G) ? `${Ar(n(G).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Da = jm();
  Nt("popstate", nn, fa), Nt("keydown", nn, Fa, !0);
  var ja = Je(Da);
  {
    var Js = (M) => {
      var oe = Wn(), Oe = Je(oe);
      {
        let lt = /* @__PURE__ */ O(() => n(K) ? n(le) : null), _t = /* @__PURE__ */ O(() => !On && n(Q).on && n(me).length > 1 ? Zn : null), sn = /* @__PURE__ */ O(() => On ? () => ot(Bt.signOut) : null);
        Sd(Oe, () => n(s), (vn, Dt) => {
          Dt(vn, {
            get facets() {
              return n(D);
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
            onfilter: P,
            onsort: (pt) => w(W, pt, !0),
            ondates: (pt) => w(le, Qd(pt), !0),
            onstack: (pt) => w(Q, wi(pt), !0),
            get size() {
              return n(ye);
            },
            onzoom: (pt) => w(ye, Cv(pt), !0),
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
      n(o) === "grid" && M(Js);
    });
  }
  var Ba = p(ja, 2);
  {
    var hs = (M) => {
      _m(M, {});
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
      var oe = Tm(), Oe = h(oe), lt = p(Oe, 4);
      ft(lt, 21, () => ql, $n, (Yt, on, cr) => {
        var jt = bm();
        let En;
        var Jn = h(jt), wr = h(Jn), ln = p(Jn, 1, !0);
        B(() => {
          En = Ue(jt, 1, "nav svelte-1n46o8q", null, En, { on: cr === n(l) }), ce(jt, "aria-current", cr === n(l) ? "page" : void 0), I(wr, n(on).id), I(ln, n(on).title);
        }), X("click", jt, () => w(l, cr, !0)), x(Yt, jt);
      });
      var _t = p(lt, 2);
      {
        var sn = (Yt) => {
          var on = wm(), cr = h(on);
          B(() => I(cr, n(xe).picker)), x(Yt, on);
        };
        Z(_t, (Yt) => {
          n(xe).picker && Yt(sn);
        });
      }
      var vn = p(_t, 2);
      {
        var Dt = (Yt) => {
          var on = Em(), cr = Je(on);
          {
            var jt = (ln) => {
              var bn = Sm(), wn = h(bn);
              {
                var Qn = (dr) => {
                  var fr = ym(), yn = Je(fr), hr = /* @__PURE__ */ O(() => we.bind(null, !0)), Ya = p(yn, 2), Ua = h(Ya);
                  B(() => I(Ua, `in ${n(i) ?? ""}`)), X("click", yn, function(...Ka) {
                    n(hr)?.apply(this, Ka);
                  }), x(dr, fr);
                }, ur = (dr) => {
                  var fr = km(), yn = Je(fr), hr = h(yn), Ya = p(yn, 2);
                  {
                    var Ua = (Ka) => {
                      var Kc = xm();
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
          var En = p(cr, 2);
          {
            var Jn = (ln) => {
              var bn = Mm();
              x(ln, bn);
            };
            Z(En, (ln) => {
              n(A) && ln(Jn);
            });
          }
          var wr = p(En, 2);
          {
            let ln = /* @__PURE__ */ O(() => n(g)?.rules ?? []);
            G1(wr, {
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
      var pt = p(vn, 2);
      {
        var Sn = (Yt) => {
          cm(Yt, {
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
      var ir = p(pt, 2);
      {
        let Yt = /* @__PURE__ */ O(() => n(g)?.rules ?? []), on = /* @__PURE__ */ O(() => n(g)?.unmatched ?? null);
        Op(ir, {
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
      var Mn = p(ir, 2);
      Mp(Mn, { oncomplete: mt }), X("click", Oe, () => w(o, "grid")), x(M, oe);
    };
    Z(C, (M) => {
      n(o) === "triage" && M(F);
    });
  }
  var V = p(C, 2), ie = h(V);
  {
    var Le = (M) => {
      var oe = Lm(), Oe = Je(oe), lt = h(Oe), _t = p(Oe, 2), sn = h(_t), vn = p(_t, 2);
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
        onfiles: Ce
      });
      var Dt = p(vn, 2);
      {
        var pt = (jt) => {
          vp(jt, {});
        };
        Z(Dt, (jt) => {
          n(xe).name === "dimensions" && jt(pt);
        });
      }
      var Sn = p(Dt, 2);
      {
        var ir = (jt) => {
          var En = Am(), Jn = h(En), wr = h(Jn), ln = p(Jn, 2), bn = h(ln);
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
          var ur = p(ln, 2), dr = h(ur), fr = p(ur, 2);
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
      var Mn = p(Sn, 2);
      {
        let jt = /* @__PURE__ */ O(() => n(y) === n(d) ? n(g) : null);
        Rp(Mn, {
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
      var Yt = p(Mn, 2);
      {
        var on = (jt) => {
          var En = Rm(), Jn = h(En), wr = h(Jn);
          {
            var ln = (wn) => {
              var Qn = cn("No kept files match.");
              x(wn, Qn);
            }, bn = (wn) => {
              var Qn = cn();
              B((ur) => I(Qn, `${ur ?? ""} files${n(N).loading ? " · loading…" : ""}`), [() => dt(n(N).total ?? n(N).count)]), x(wn, Qn);
            };
            Z(wr, (wn) => {
              n(N).exhausted && !n(N).count ? wn(ln) : wn(bn, -1);
            });
          }
          x(jt, En);
        }, cr = (jt) => {
          var En = Cm(), Jn = h(En);
          {
            var wr = (bn) => {
              var wn = zm();
              x(bn, wn);
            }, ln = (bn) => {
              var wn = Pm(), Qn = Je(wn), ur = h(Qn), dr = p(Qn, 2), fr = h(dr);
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
      n(o) === "triage" && M(Le);
    });
  }
  var rt = p(ie, 2);
  {
    var nt = (M) => {
      var oe = Wn(), Oe = Je(oe);
      Po(Oe, () => n(o), (lt) => {
        {
          let _t = /* @__PURE__ */ O(() => n(o) === "grid" ? n(Ie) : ""), sn = /* @__PURE__ */ O(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), vn = /* @__PURE__ */ O(() => n(o) === "triage"), Dt = /* @__PURE__ */ O(() => n(o) === "grid" && n(he)), pt = /* @__PURE__ */ O(() => n(o) === "grid" ? n(je) : "plain"), Sn = /* @__PURE__ */ O(() => n(o) === "grid" ? n(ye) : void 0), ir = /* @__PURE__ */ O(() => !n(G)), Mn = /* @__PURE__ */ O(() => n(o) === "grid" && n(K) ? n(W) : null), Yt = /* @__PURE__ */ O(() => n(o) === "grid" ? wt : null);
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
              onState: (on) => w(N, { ...n(N), ...U(on) }, !0)
            }),
            (on) => w(Se, on, !0),
            () => n(Se)
          );
        }
      }), x(M, oe);
    };
    Z(rt, (M) => {
      (n(De) || n(o) === "grid") && M(nt);
    });
  }
  var ct = p(rt, 2);
  {
    var Ft = (M) => {
      var oe = Dm(), Oe = h(oe);
      {
        var lt = (Dt) => {
          var pt = Om(), Sn = p(Je(pt), 2);
          X("click", Sn, lr), x(Dt, pt);
        }, _t = (Dt) => {
          var pt = Nm(), Sn = p(Je(pt), 2);
          X("click", Sn, () => w(z, {}, !0)), x(Dt, pt);
        }, sn = /* @__PURE__ */ O(() => Object.values(n(z)).some((Dt) => Dt.length)), vn = (Dt) => {
          var pt = Fm(), Sn = p(Je(pt), 2);
          {
            var ir = (Mn) => {
              var Yt = Im();
              X("click", Yt, () => location.assign("/add")), x(Mn, Yt);
            };
            Z(Sn, (Mn) => {
              On || Mn(ir);
            });
          }
          x(Dt, pt);
        };
        Z(Oe, (Dt) => {
          n(G) ? Dt(lt) : n(sn) ? Dt(_t, 1) : Dt(vn, -1);
        });
      }
      x(M, oe);
    };
    Z(ct, (M) => {
      n(o) === "grid" && n(Ee).total === 0 && !n(Ee).loading && M(Ft);
    });
  }
  var jn = p(ct, 2);
  {
    var qa = (M) => {
      {
        let oe = /* @__PURE__ */ O(() => JSON.stringify(n(et)));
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
            onState: (Oe) => w(ge, { ...n(ge), ...U(Oe) }, !0)
          }),
          (Oe) => w(Ye, Oe, !0),
          () => n(Ye)
        );
      }
    };
    Z(jn, (M) => {
      n(G) && M(qa);
    });
  }
  var Kr = p(_, 2);
  {
    var zt = (M) => {
      {
        let oe = /* @__PURE__ */ O(() => On ? null : n(ae).name), Oe = /* @__PURE__ */ O(() => n(G) ? null : (_t) => Ur({ photo: _t }, n(ae).at)), lt = /* @__PURE__ */ O(() => On ? null : _n);
        cp(M, {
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
          onfix: Oa,
          caption: ua,
          get onsameday() {
            return n(Oe);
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
  var an = p(Kr, 2);
  {
    var vs = (M) => {
      {
        let oe = /* @__PURE__ */ O(() => Cn(n(ee)));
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
  var Ha = p(an, 2);
  let pl;
  var ml = h(Ha);
  {
    var Hc = (M) => {
      {
        let oe = /* @__PURE__ */ O(() => n(L)?.text), Oe = /* @__PURE__ */ O(() => n(L)?.retries.size ? { label: "Try again", run: kt } : null);
        xi(M, {
          error: !0,
          get text() {
            return n(oe);
          },
          get action() {
            return n(Oe);
          },
          onclose: () => w(L, null)
        });
      }
    };
    Z(ml, (M) => {
      n(L) && M(Hc);
    });
  }
  var Yc = p(ml, 2);
  {
    var Uc = (M) => {
      var oe = Wn(), Oe = Je(oe);
      Po(Oe, () => n(q), (lt) => {
        {
          let _t = /* @__PURE__ */ O(() => n(q)?.text), sn = /* @__PURE__ */ O(() => n(q)?.undo ? { label: "Undo", run: n(q).undo } : null);
          xi(lt, {
            get text() {
              return n(_t);
            },
            get action() {
              return n(sn);
            },
            onclose: () => w(q, null)
          });
        }
      }), x(M, oe);
    };
    Z(Yc, (M) => {
      n(q) && M(Uc);
    });
  }
  B(() => {
    E = Ue(_, 1, "shell", null, E, { bare: n(o) === "grid" }), pl = Ue(Ha, 1, "status", null, pl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ae) || n(he) && !n(G))
    });
  }), x(t, Da), Et();
}
Lt(["click"]);
Wf();
sl();
md(location.pathname === "/add" ? Uh : Bm, { target: document.getElementById("app") });
