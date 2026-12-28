var Go = Array.isArray, Xc = Array.prototype.indexOf, As = Array.prototype.includes, Us = Array.from, Zc = Object.defineProperty, ya = Object.getOwnPropertyDescriptor, Jc = Object.getOwnPropertyDescriptors, Qc = Object.prototype, $c = Array.prototype, Mi = Object.getPrototypeOf, bl = Object.isExtensible;
function eu(e) {
  return typeof e == "function";
}
const yt = () => {
};
function tu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Ei() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Vo(e, t, r = !1) {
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
const dn = 2, Ma = 4, Ks = 8, Ti = 1 << 24, Kn = 16, Vn = 32, zr = 64, xo = 128, Gn = 512, en = 1024, tn = 2048, ar = 4096, kn = 8192, Nn = 16384, ia = 32768, ko = 1 << 25, Pr = 65536, Rs = 1 << 17, nu = 1 << 18, Ca = 1 << 19, ru = 1 << 20, mr = 1 << 25, sa = 65536, zs = 1 << 21, xa = 1 << 22, jr = 1 << 23, ta = Symbol("$state"), au = Symbol("legacy props"), su = Symbol(""), Ai = Symbol("attributes"), So = Symbol("class"), Mo = Symbol("style"), Eo = Symbol("text"), ks = Symbol("form reset"), os = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ou = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function lu(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function iu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function cu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function uu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function du() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function fu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function hu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function vu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function gu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function pu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function mu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function _u() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const bu = 1, wu = 2, Ri = 4, yu = 8, xu = 16, ku = 1, Su = 4, Mu = 8, Eu = 16, Tu = 1, Au = 2, Ru = 4, zi = 1, zu = 2, Qt = Symbol("uninitialized"), Pu = "http://www.w3.org/1999/xhtml";
function Cu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Lu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ou() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Pi(e) {
  return e === this.v;
}
function Nu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ci(e) {
  return !Nu(e, this.v);
}
let gn = null;
function Ea(e) {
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
      Qi(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, gn = t.p, e ?? /** @type {T} */
  {};
}
function Li() {
  return !0;
}
let Jr = [];
function Oi() {
  var e = Jr;
  Jr = [], tu(e);
}
function er(e) {
  if (Jr.length === 0 && !es) {
    var t = Jr;
    queueMicrotask(() => {
      t === Jr && Oi();
    });
  }
  Jr.push(e);
}
function Iu() {
  for (; Jr.length > 0; )
    Oi();
}
function Ni(e) {
  var t = vt;
  if (t === null)
    return bt.f |= jr, e;
  if ((t.f & ia) === 0 && (t.f & Ma) === 0)
    throw e;
  Dr(e, t);
}
function Dr(e, t) {
  if (!(t !== null && (t.f & Nn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & xo) !== 0) {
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
const Fu = -7169;
function Wt(e, t) {
  e.f = e.f & Fu | t;
}
function Xo(e) {
  (e.f & Gn) !== 0 || e.deps === null ? Wt(e, en) : Wt(e, ar);
}
function Ii(e) {
  if (e !== null)
    for (const t of e)
      (t.f & dn) === 0 || (t.f & sa) === 0 || (t.f ^= sa, Ii(
        /** @type {Derived} */
        t.deps
      ));
}
function Fi(e, t, r) {
  (e.f & tn) !== 0 ? t.add(e) : (e.f & ar) !== 0 && r.add(e), Ii(e.deps), Wt(e, en);
}
let ps = !1;
function Du(e) {
  var t = ps;
  try {
    return ps = !1, [e(), ps];
  } finally {
    ps = t;
  }
}
function Di(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, er(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let wl = !1;
function ju() {
  wl || (wl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ks]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Bu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  cs(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function wr(e) {
  var t = bt, r = vt;
  Xn(null), br(null);
  try {
    return e();
  } finally {
    Xn(t), br(r);
  }
}
function qu(e, t, r, a = r) {
  e.addEventListener(t, () => wr(r));
  const s = (
    /** @type {any} */
    e[ks]
  );
  s ? e[ks] = () => {
    s(), a(!0);
  } : e[ks] = () => a(!0), ju();
}
function ji(e) {
  let t = 0, r = oa(0), a;
  return () => {
    $o() && (n(r), Ws(() => (t === 0 && (a = $t(() => e(() => ts(r)))), t += 1, () => {
      er(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ts(r));
      });
    })));
  };
}
var Hu = Pr | Ca;
function Yu(e, t, r, a) {
  new Uu(e, t, r, a);
}
class Uu {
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
  #_ = ji(() => (this.#d = oa(this.#g), () => {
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
      l.b = this, l.f |= xo, a(o);
    }, this.parent = /** @type {Effect} */
    vt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Oa(() => {
      this.#h();
    }, Hu);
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
        Ou();
        return;
      }
      r = !0, a && _u(), this.#i !== null && ra(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Dr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Yn(() => t(this.#e)), er(() => {
      var r = this.#s = document.createDocumentFragment(), a = Ar();
      r.append(a), this.#o = this.#v(() => Yn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ra(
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
        tl(this.#o, t);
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
    Fi(t, this.#f, this.#p);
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
    br(this.#a), Xn(this.#a), Ea(this.#a.ctx);
    try {
      return Br.ensure(), t();
    } catch (o) {
      return Ni(o), null;
    } finally {
      br(r), Xn(a), Ea(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && ra(this.#r, () => {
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
      this.#u = !1, this.#d && Ta(this.#d, this.#g);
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
            var c = (
              /** @type {Effect} */
              vt
            );
            c.b = this, c.f |= xo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Dr(
            c,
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
        Dr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Dr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Ku(e, t, r, a) {
  const s = rs;
  var o = e.filter((v) => !v.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    vt
  ), i = Wu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((v) => v.promise)) : null;
  function d(v) {
    if ((c.f & Nn) === 0) {
      i();
      try {
        a([...l, ...v]);
      } catch (_) {
        Dr(_, c);
      }
      Ps();
    }
  }
  var g = Bi();
  if (r.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(r.map((v) => /* @__PURE__ */ Gu(v))).then(d).catch((v) => Dr(v, c)).finally(g);
  }
  u ? u.then(() => {
    i(), h(), Ps();
  }) : h();
}
function Wu() {
  var e = (
    /** @type {Effect} */
    vt
  ), t = bt, r = gn, a = (
    /** @type {Batch} */
    ht
  );
  return function(o = !0) {
    br(e), Xn(t), Ea(r), o && (e.f & Nn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ps(e = !0) {
  br(null), Xn(null), Ea(null), e && ht?.deactivate();
}
function Bi() {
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
function rs(e) {
  var t = dn | tn;
  return vt !== null && (vt.f |= Ca), {
    ctx: gn,
    deps: null,
    effects: null,
    equals: Pi,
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
const Xa = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Gu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    vt
  );
  a === null && iu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = oa(
    /** @type {V} */
    Qt
  ), l = !bt, c = /* @__PURE__ */ new Set();
  return cd(() => {
    var i = (
      /** @type {Effect} */
      vt
    ), u = Ei();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (v) => {
        v !== os && u.reject(v);
      }).finally(Ps);
    } catch (v) {
      u.reject(v), Ps();
    }
    var d = (
      /** @type {Batch} */
      ht
    );
    if (l) {
      if ((i.f & ia) !== 0)
        var g = Bi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Xa);
      else
        for (const v of c.values())
          v.reject(Xa);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const h = (v, _ = void 0) => {
      g?.(), c.delete(u), _ !== Xa && (d.activate(), _ ? (o.f |= jr, Ta(o, _)) : ((o.f & jr) !== 0 && (o.f ^= jr), Ta(o, v)), d.deactivate());
    };
    u.promise.then(h, (v) => h(null, v || "unknown"));
  }), cs(() => {
    for (const i of c)
      i.reject(Xa);
  }), new Promise((i) => {
    function u(d) {
      function g() {
        d === s ? i(o) : u(s);
      }
      d.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function I(e) {
  const t = /* @__PURE__ */ rs(e);
  return rc(t), t;
}
// @__NO_SIDE_EFFECTS__
function ls(e) {
  const t = /* @__PURE__ */ rs(e);
  return t.equals = Ci, t;
}
function Vu(e) {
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
function Zo(e) {
  var t, r = vt, a = e.parent;
  if (!Cr && a !== null && e.v !== Qt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Nn | kn)) !== 0)
    return Cu(), e.v;
  br(a);
  try {
    e.f &= ~sa, Vu(e), t = lc(e);
  } finally {
    br(r);
  }
  return t;
}
function qi(e) {
  var t = Zo(e);
  if (!e.equals(t) && (e.wv = sc(), (!ht?.is_fork || e.deps === null) && (ht !== null ? (ht.capture(e, t, !0), To?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Wt(e, en);
    return;
  }
  Cr || (tr !== null ? ($o() || ht?.is_fork) && tr.set(e, t) : Xo(e));
}
function Xu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && wr(() => {
        t.ac.abort(os), t.ac = null;
      }), t.fn !== null && (t.teardown = yt), as(t, 0), el(t));
}
function Hi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Aa(t);
}
let $s = null, va = null, ht = null, To = null, tr = null, Ao = null, es = !1, eo = !1, ba = null, Ss = null;
var yl = 0;
let Zu = 1;
class Br {
  id = Zu++;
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
    va === null ? $s = va = this : (va.#t = this, this.#n = va), va = this;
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
        Wt(s, tn), r(s);
      for (s of a.m)
        Wt(s, ar), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, yl++ > 1e3 && (this.#v(), Qu());
    for (const i of this.#c)
      this.#u.delete(i), Wt(i, tn), this.schedule(i);
    for (const i of this.#u)
      Wt(i, ar), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ba = [], a = [], s = Ss = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw Ki(i), this.#_() || this.discard(), u;
      }
    if (ht = null, s.length > 0) {
      var o = Br.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ba = null, Ss = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        Ui(i, u);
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
    for (const i of this.#l) i(this);
    this.#l.clear(), To = this, xl(a), xl(r), To = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      ht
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
    t.f ^= en;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Vn | zr)) !== 0, c = l && (o & en) !== 0, i = c || (o & kn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= en : (o & Ma) !== 0 ? r.push(s) : us(s) && ((o & Kn) !== 0 && this.#u.add(s), Aa(s));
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
      if (s !== null && !((a.f & dn) !== 0 && (a.f & (tn | ar)) === 0))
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
            o & (xa | Kn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Wt(l, tn), this.schedule(l));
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
      Fi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Qt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & jr) === 0 && (this.current.set(t, [r, a]), tr?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ht = this;
  }
  deactivate() {
    ht = null, tr = null;
  }
  flush() {
    try {
      eo = !0, ht = this, this.#m();
    } finally {
      yl = 0, Ao = null, ba = null, Ss = null, eo = !1, ht = null, tr = null, na.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Xa);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let g = $s; g !== null; g = g.#t) {
      var t = g.id < this.id, r = [];
      for (const [h, [v, _]] of this.current) {
        if (g.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && v !== a)
            g.current.set(h, [v, _]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, v] of this.async_deriveds) {
          const _ = g.async_deriveds.get(h);
          _ && v.promise.then(_.resolve).catch(_.reject);
        }
      var s = [...g.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        g.current.get(h)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && g.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#p)
              g.unskip_effect(h, (v) => {
                (v.f & (Kn | xa)) !== 0 ? g.schedule(v) : g.#h([v]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Yi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, v]) => {
            const _ = this.current.get(h);
            return _ ? _[0] !== v[0] || _[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Nn | kn | Rs)) === 0 && Jo(h, u, c) && ((h.f & (xa | Kn)) !== 0 ? (Wt(h, tn), g.schedule(h)) : g.#c.add(h));
          if (g.#s.length > 0 && !g.#d) {
            g.apply();
            for (var d of g.#s)
              g.#y(d, [], []);
            g.#s = [];
          }
          g.deactivate();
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
    return (this.#i ??= Ei()).promise;
  }
  static ensure() {
    if (ht === null) {
      const t = ht = new Br();
      !eo && !es && er(() => {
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
    if (Ao = t, t.b?.is_pending && (t.f & (Ma | Ks | Ti)) !== 0 && (t.f & ia) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ba !== null && r === vt && (bt === null || (bt.f & dn) === 0))
        return;
      if ((a & (zr | Vn)) !== 0) {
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
      t === null ? $s = r : t.#t = r, r === null ? va = t : r.#n = t, this.linked = !1;
    }
  }
}
function Ju(e) {
  var t = es;
  es = !0;
  try {
    for (var r; ; ) {
      if (Iu(), ht === null)
        return (
          /** @type {T} */
          r
        );
      ht.flush();
    }
  } finally {
    es = t;
  }
}
function Qu() {
  try {
    hu();
  } catch (e) {
    Dr(e, Ao);
  }
}
let Sr = null;
function xl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Nn | kn)) === 0 && us(a) && (Sr = /* @__PURE__ */ new Set(), Aa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && ec(a), Sr?.size > 0)) {
        na.clear();
        for (const s of Sr) {
          if ((s.f & (Nn | kn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Sr.has(l) && (Sr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Nn | kn)) === 0 && Aa(i);
          }
        }
        Sr.clear();
      }
    }
    Sr = null;
  }
}
function Yi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & dn) !== 0 ? Yi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (xa | Kn)) !== 0 && (o & tn) === 0 && Jo(s, t, a) && (Wt(s, tn), Qo(
        /** @type {Effect} */
        s
      ));
    }
}
function Jo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (As.call(t, s))
        return !0;
      if ((s.f & dn) !== 0 && Jo(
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
function Qo(e) {
  ht.schedule(e);
}
function Ui(e, t) {
  if (!((e.f & Vn) !== 0 && (e.f & en) !== 0)) {
    (e.f & tn) !== 0 ? t.d.push(e) : (e.f & ar) !== 0 && t.m.push(e), Wt(e, en);
    for (var r = e.first; r !== null; )
      Ui(r, t), r = r.next;
  }
}
function Ki(e) {
  Wt(e, en);
  for (var t = e.first; t !== null; )
    Ki(t), t = t.next;
}
let Cs = /* @__PURE__ */ new Set();
const na = /* @__PURE__ */ new Map();
let Wi = !1;
function oa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Pi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ee(e, t) {
  const r = oa(e);
  return rc(r), r;
}
// @__NO_SIDE_EFFECTS__
function $u(e, t = !1, r = !0) {
  const a = oa(e);
  return t || (a.equals = Ci), a;
}
function y(e, t, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!nr || (bt.f & Rs) !== 0) && Li() && (bt.f & (dn | Kn | xa | Rs)) !== 0 && (_r === null || !_r.has(e)) && mu();
  let a = r ? Pt(t) : t;
  return Ta(e, a, Ss);
}
function Ta(e, t, r = null) {
  if (!e.equals(t)) {
    na.set(e, Cr ? t : e.v);
    var a = Br.ensure();
    if (a.capture(e, t), (e.f & dn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & tn) !== 0 && Zo(s), tr === null && Xo(s);
    }
    e.wv = sc(), Gi(e, tn, r), vt !== null && (vt.f & en) !== 0 && (vt.f & (Vn | zr)) === 0 && (qn === null ? fd([e]) : qn.push(e)), !a.is_fork && Cs.size > 0 && !Wi && ed();
  }
  return t;
}
function ed() {
  Wi = !1;
  for (const e of Cs) {
    (e.f & en) !== 0 && Wt(e, ar);
    let t;
    try {
      t = us(e);
    } catch {
      t = !0;
    }
    t && Aa(e);
  }
  Cs.clear();
}
function td(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function ts(e) {
  y(e, e.v + 1);
}
function Gi(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & tn) === 0;
      if (i && Wt(l, t), (c & Rs) !== 0)
        Cs.add(
          /** @type {Effect} */
          l
        );
      else if ((c & dn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        tr?.delete(u), (c & sa) === 0 && (c & Gn && (vt === null || (vt.f & zs) === 0) && (l.f |= sa), Gi(u, ar, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Kn) !== 0 && Sr !== null && Sr.add(d), r !== null ? r.push(d) : Qo(d);
      }
    }
}
function Pt(e) {
  if (typeof e != "object" || e === null || ta in e)
    return e;
  const t = Mi(e);
  if (t !== Qc && t !== $c)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Go(e), s = /* @__PURE__ */ ee(0), o = aa, l = (c) => {
    if (aa === o)
      return c();
    var i = bt, u = aa;
    Xn(null), Ml(o);
    var d = c();
    return Xn(i), Ml(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && gu();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ ee(u.value);
          return r.set(i, g), g;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ ee(Qt));
            r.set(i, d), ts(s);
          }
        } else
          y(u, Qt), ts(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ta)
          return e;
        var d = r.get(i), g = i in c;
        if (d === void 0 && (!g || ya(c, i)?.writable) && (d = l(() => {
          var v = Pt(g ? c[i] : Qt), _ = /* @__PURE__ */ ee(v);
          return _;
        }), r.set(i, d)), d !== void 0) {
          var h = n(d);
          return h === Qt ? void 0 : h;
        }
        return Reflect.get(c, i, u);
      },
      getOwnPropertyDescriptor(c, i) {
        var u = Reflect.getOwnPropertyDescriptor(c, i);
        if (u && "value" in u) {
          var d = r.get(i);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var g = r.get(i), h = g?.v;
          if (g !== void 0 && h !== Qt)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(c, i) {
        if (i === ta)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== Qt || Reflect.has(c, i);
        if (u !== void 0 || vt !== null && (!d || ya(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Pt(c[i]) : Qt, v = /* @__PURE__ */ ee(h);
            return v;
          }), r.set(i, u));
          var g = n(u);
          if (g === Qt)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var g = r.get(i), h = i in c;
        if (a && i === "length")
          for (var v = u; v < /** @type {Source<number>} */
          g.v; v += 1) {
            var _ = r.get(v + "");
            _ !== void 0 ? y(_, Qt) : v in c && (_ = l(() => /* @__PURE__ */ ee(Qt)), r.set(v + "", _));
          }
        if (g === void 0)
          (!h || ya(c, i)?.writable) && (g = l(() => /* @__PURE__ */ ee(void 0)), y(g, Pt(u)), r.set(i, g));
        else {
          h = g.v !== Qt;
          var w = l(() => Pt(u));
          y(g, w);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, i);
        if (p?.set && p.set.call(d, u), !h) {
          if (a && typeof i == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(i);
            Number.isInteger(S) && S >= k.v && y(k, S + 1);
          }
          ts(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((g) => {
          var h = r.get(g);
          return h === void 0 || h.v !== Qt;
        });
        for (var [u, d] of r)
          d.v !== Qt && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        pu();
      }
    }
  );
}
function kl(e) {
  try {
    if (e !== null && typeof e == "object" && ta in e)
      return e[ta];
  } catch {
  }
  return e;
}
function nd(e, t) {
  return Object.is(kl(e), kl(t));
}
var nn, Vi, Xi, Zi;
function rd() {
  if (nn === void 0) {
    nn = window, Vi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Xi = ya(t, "firstChild").get, Zi = ya(t, "nextSibling").get, bl(e) && (e[So] = void 0, e[Ai] = null, e[Mo] = void 0, e.__e = void 0), bl(r) && (r[Eo] = void 0);
  }
}
function Ar(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Mr(e) {
  return (
    /** @type {TemplateNode | null} */
    Xi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function is(e) {
  return (
    /** @type {TemplateNode | null} */
    Zi.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ Mr(e);
}
function Je(e, t = !1) {
  {
    var r = /* @__PURE__ */ Mr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ is(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ is(a);
  return a;
}
function ad(e) {
  e.textContent = "";
}
function Ji() {
  return !1;
}
function sd(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function od(e) {
  vt === null && (bt === null && fu(), du()), Cr && uu();
}
function ld(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Lr(e, t) {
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
  if ((e & Ma) !== 0)
    ba !== null ? ba.push(a) : Br.ensure().schedule(a);
  else if (t !== null) {
    try {
      Aa(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ca) === 0 && (s = s.first, (e & Kn) !== 0 && (e & Pr) !== 0 && s !== null && (s.f |= Pr));
  }
  if (s !== null && (s.parent = r, r !== null && ld(s, r), bt !== null && (bt.f & dn) !== 0 && (e & zr) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function $o() {
  return bt !== null && !nr;
}
function cs(e) {
  const t = Lr(Ks, null);
  return Wt(t, en), t.teardown = e, t;
}
function Ct(e) {
  od();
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
    return Qi(e);
}
function Qi(e) {
  return Lr(Ma | ru, e);
}
function id(e) {
  Br.ensure();
  const t = Lr(zr | Ca, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ra(t, () => {
      Rn(t), a(void 0);
    }) : (Rn(t), a(void 0));
  });
}
function La(e) {
  return Lr(Ma, e);
}
function cd(e) {
  return Lr(xa | Ca, e);
}
function Ws(e, t = 0) {
  return Lr(Ks | t, e);
}
function B(e, t = [], r = [], a = []) {
  Ku(a, t, r, (s) => {
    Lr(Ks, () => {
      e(...s.map(n));
    });
  });
}
function Oa(e, t = 0) {
  var r = Lr(Kn | t, e);
  return r;
}
function Yn(e) {
  return Lr(Vn | Ca, e);
}
function $i(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Cr, a = bt;
    Sl(!0), Xn(null);
    try {
      t.call(null);
    } finally {
      Sl(r), Xn(a);
    }
  }
}
function el(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && wr(() => {
      s.abort(os);
    });
    var a = r.next;
    (r.f & zr) !== 0 ? r.parent = null : Rn(r, t), r = a;
  }
}
function ud(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Vn) === 0 && Rn(t), t = r;
  }
}
function Rn(e, t = !0) {
  var r = !1;
  (t || (e.f & nu) !== 0) && e.nodes !== null && e.nodes.end !== null && (dd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= ko, el(e, t && !r), as(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  $i(e), e.f ^= ko, e.f |= Nn;
  var s = e.parent;
  s !== null && s.first !== null && ec(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function dd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ is(e);
    e.remove(), e = r;
  }
}
function ec(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ra(e, t, r = !0) {
  var a = [];
  tc(e, a, !0);
  var s = () => {
    r && Rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function tc(e, t, r) {
  if ((e.f & kn) === 0) {
    e.f ^= kn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & zr) === 0) {
        var l = (s.f & Pr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Vn) !== 0 && (e.f & Kn) !== 0;
        tc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ls(e) {
  nc(e, !0);
}
function nc(e, t) {
  if ((e.f & kn) !== 0) {
    e.f ^= kn, (e.f & en) === 0 && (Wt(e, tn), Br.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Pr) !== 0 || (r.f & Vn) !== 0;
      nc(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function tl(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ is(r);
      t.append(r), r = s;
    }
}
let Ms = !1, Cr = !1;
function Sl(e) {
  Cr = e;
}
let bt = null, nr = !1;
function Xn(e) {
  bt = e;
}
let vt = null;
function br(e) {
  vt = e;
}
let _r = null;
function rc(e) {
  bt !== null && (_r ??= /* @__PURE__ */ new Set()).add(e);
}
let An = null, Ln = 0, qn = null;
function fd(e) {
  qn = e;
}
let ac = 1, Qr = 0, aa = Qr;
function Ml(e) {
  aa = e;
}
function sc() {
  return ++ac;
}
function us(e) {
  var t = e.f;
  if ((t & tn) !== 0)
    return !0;
  if (t & dn && (e.f &= ~sa), (t & ar) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (us(
        /** @type {Derived} */
        o
      ) && qi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Gn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    tr === null && Wt(e, en);
  }
  return !1;
}
function oc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(_r !== null && _r.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & dn) !== 0 ? oc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Wt(o, tn) : (o.f & en) !== 0 && Wt(o, ar), Qo(
        /** @type {Effect} */
        o
      ));
    }
}
function lc(e) {
  var t = An, r = Ln, a = qn, s = bt, o = _r, l = gn, c = nr, i = aa, u = e.f;
  An = /** @type {null | Value[]} */
  null, Ln = 0, qn = null, bt = (u & (Vn | zr)) === 0 ? e : null, _r = null, Ea(e.ctx), nr = !1, aa = ++Qr, e.ac !== null && (wr(() => {
    e.ac.abort(os);
  }), e.ac = null);
  try {
    e.f |= zs;
    var d = (
      /** @type {Function} */
      e.fn
    ), g = d();
    e.f |= ia;
    var h = e.deps, v = ht?.is_fork;
    if (An !== null) {
      var _;
      if (v || as(e, Ln), h !== null && Ln > 0)
        for (h.length = Ln + An.length, _ = 0; _ < An.length; _++)
          h[Ln + _] = An[_];
      else
        e.deps = h = An;
      if ($o() && (e.f & Gn) !== 0)
        for (_ = Ln; _ < h.length; _++)
          (h[_].reactions ??= []).push(e);
    } else !v && h !== null && Ln < h.length && (as(e, Ln), h.length = Ln);
    if (Li() && qn !== null && !nr && h !== null && (e.f & (dn | ar | tn)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      qn.length; _++)
        oc(
          qn[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qr++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Qr;
      if (t !== null)
        for (const w of t)
          w.rv = Qr;
      qn !== null && (a === null ? a = qn : a.push(.../** @type {Source[]} */
      qn));
    }
    return (e.f & jr) !== 0 && (e.f ^= jr), g;
  } catch (w) {
    return Ni(w);
  } finally {
    e.f ^= zs, An = t, Ln = r, qn = a, bt = s, _r = o, Ea(l), nr = c, aa = i;
  }
}
function hd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Xc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & dn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !As.call(An, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Gn) !== 0 && (o.f ^= Gn, o.f &= ~sa), o.v !== Qt && Xo(o), o.ac !== null && wr(() => {
      o.ac.abort(os), o.ac = null, Wt(o, tn);
    }), Xu(o), as(o, 0);
  }
}
function as(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      hd(e, r[a]);
}
function Aa(e) {
  var t = e.f;
  if ((t & Nn) === 0) {
    Wt(e, en);
    var r = vt, a = Ms;
    vt = e, Ms = (t & (Vn | zr)) === 0;
    try {
      (t & (Kn | Ti)) !== 0 ? ud(e) : el(e), $i(e);
      var s = lc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ac;
      var o;
    } finally {
      Ms = a, vt = r;
    }
  }
}
async function qr() {
  await Promise.resolve(), Ju();
}
function n(e) {
  var t = e.f, r = (t & dn) !== 0;
  if (bt !== null && !nr) {
    var a = vt !== null && (vt.f & Nn) !== 0;
    if (!a && (_r === null || !_r.has(e))) {
      var s = bt.deps;
      if ((bt.f & zs) !== 0)
        e.rv < Qr && (e.rv = Qr, An === null && s !== null && s[Ln] === e ? Ln++ : An === null ? An = [e] : An.push(e));
      else {
        bt.deps ??= [], As.call(bt.deps, e) || bt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [bt] : As.call(o, bt) || o.push(bt);
      }
    }
  }
  if (Cr && na.has(e))
    return na.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Cr) {
      var c = l.v;
      return ((l.f & en) === 0 && l.reactions !== null || cc(l)) && (c = Zo(l)), na.set(l, c), c;
    }
    var i = (l.f & Gn) === 0 && !nr && bt !== null && (Ms || (bt.f & Gn) !== 0), u = (l.f & ia) === 0;
    us(l) && (i && (l.f |= Gn), qi(l)), i && !u && (Hi(l), ic(l));
  }
  if (tr?.has(e))
    return tr.get(e);
  if ((e.f & jr) !== 0)
    throw e.v;
  return e.v;
}
function ic(e) {
  if (e.f |= Gn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & dn) !== 0 && (t.f & Gn) === 0 && (Hi(
        /** @type {Derived} */
        t
      ), ic(
        /** @type {Derived} */
        t
      ));
}
function cc(e) {
  if (e.v === Qt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (na.has(t) || (t.f & dn) !== 0 && cc(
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
const vd = ["touchstart", "touchmove"];
function gd(e) {
  return vd.includes(e);
}
const Za = Symbol("events"), uc = /* @__PURE__ */ new Set(), Ro = /* @__PURE__ */ new Set();
function dc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || zo.call(t, o), !o.cancelBubble)
      return wr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? er(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function pd(e, t, r, a = {}) {
  var s = dc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Nt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = dc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && cs(() => {
    t.removeEventListener(e, l, o);
  });
}
function V(e, t, r) {
  (t[Za] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++)
    uc.add(e[t]);
  for (var r of Ro)
    r(e);
}
let El = null;
function zo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  El = e;
  var l = 0, c = El === e && e[Za];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Za] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Zc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = bt, g = vt;
    Xn(null), br(null);
    try {
      for (var h, v = []; o !== null && o !== t; ) {
        try {
          var _ = o[Za]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (w) {
          h ? v.push(w) : h = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let w of v)
          queueMicrotask(() => {
            throw w;
          });
        throw h;
      }
    } finally {
      e[Za] = t, delete e.currentTarget, Xn(d), br(g);
    }
  }
}
const md = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function _d(e) {
  return (
    /** @type {string} */
    md?.createHTML(e) ?? e
  );
}
function fc(e) {
  var t = sd("template");
  return t.innerHTML = _d(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ra(e, t) {
  var r = (
    /** @type {Effect} */
    vt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & zi) !== 0, a = (t & zu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = fc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Mr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Vi ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Mr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ra(c, i);
    } else
      Ra(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function bd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & zi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        fc(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ Mr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Mr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Mr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Mr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Mr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ra(d, g);
    } else
      Ra(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(e, t) {
  return /* @__PURE__ */ bd(e, t, "svg");
}
function cn(e = "") {
  {
    var t = Ar(e + "");
    return Ra(t, t), t;
  }
}
function Wn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Ar();
  return e.append(t, r), Ra(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Po = !0;
function D(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Eo] ??= e.nodeValue) && (e[Eo] = r, e.nodeValue = `${r}`);
}
function wd(e, t) {
  return yd(e, t);
}
const ms = /* @__PURE__ */ new Map();
function yd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  rd();
  var i = void 0, u = id(() => {
    var d = r ?? t.appendChild(Ar());
    Yu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (v) => {
        Mt({});
        var _ = (
          /** @type {ComponentContext} */
          gn
        );
        o && (_.c = o), s && (a.$$events = s), Po = l, i = e(v, a) || {}, Po = !0, Et();
      },
      c
    );
    var g = /* @__PURE__ */ new Set(), h = (v) => {
      for (var _ = 0; _ < v.length; _++) {
        var w = v[_];
        if (!g.has(w)) {
          g.add(w);
          var p = gd(w);
          for (const R of [t, document]) {
            var k = ms.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ms.set(R, k));
            var S = k.get(w);
            S === void 0 ? (R.addEventListener(w, zo, { passive: p }), k.set(w, 1)) : k.set(w, S + 1);
          }
        }
      }
    };
    return h(Us(uc)), Ro.add(h), () => {
      for (var v of g)
        for (const p of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            ms.get(p)
          ), w = (
            /** @type {number} */
            _.get(v)
          );
          --w == 0 ? (p.removeEventListener(v, zo), _.delete(v), _.size === 0 && ms.delete(p)) : _.set(v, w);
        }
      Ro.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return xd.set(i, u), i;
}
let xd = /* @__PURE__ */ new WeakMap();
class Gs {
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
        Ls(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ls(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (Rn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            tl(l, u), u.append(Ar()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Rn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ra(l, c, !1)) : c();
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
    ), s = Ji();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Ar();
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
      for (const [c, i] of this.#n)
        c === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function Z(e, t, r = !1) {
  var a = new Gs(e), s = r ? Pr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  Oa(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const kd = Symbol("NaN");
function Co(e, t, r) {
  var a = new Gs(e);
  Oa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    kd), a.ensure(s, r);
  });
}
function $n(e, t) {
  return t;
}
function Sd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let g = t[c];
    ra(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Lo(e, Us(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      ad(d), d.append(u), e.items.clear();
    }
    Lo(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Lo(e, t, r = !0) {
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
      o.f |= mr;
      const l = document.createDocumentFragment();
      tl(o, l);
    } else
      Rn(t[s], r);
  }
}
var Tl;
function ft(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & Ri) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Ar());
  }
  var d = null, g = /* @__PURE__ */ ls(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Go(R) ? R : R == null ? [] : Us(R)
    );
  }), h, v = /* @__PURE__ */ new Map(), _ = !0;
  function w(R) {
    (S.effect.f & Nn) === 0 && (S.pending.delete(R), S.fallback = d, Md(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & mr) === 0 ? Ls(d) : (d.f ^= mr, Ja(d, null, l)) : ra(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var k = Oa(() => {
    h = /** @type {V[]} */
    n(g);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      ht
    ), T = Ji(), N = 0; N < R; N += 1) {
      var H = h[N], q = a(H, N), P = _ ? null : c.get(q);
      P ? (P.v && Ta(P.v, H), P.i && Ta(P.i, N), T && z.unskip_effect(P.e)) : (P = Ed(
        c,
        _ ? l : Tl ??= Ar(),
        H,
        q,
        N,
        s,
        t,
        r
      ), _ || (P.e.f |= mr), c.set(q, P)), O.add(q);
    }
    if (R === 0 && o && !d && (_ ? d = Yn(() => o(l)) : (d = Yn(() => o(Tl ??= Ar())), d.f |= mr)), R > O.size && cu(), !_)
      if (v.set(z, O), T) {
        for (const [W, U] of c)
          O.has(W) || z.skip_effect(U.e);
        z.oncommit(w), z.ondiscard(p);
      } else
        w(z);
    n(g);
  }), S = { effect: k, items: c, pending: v, outrogroups: null, fallback: d };
  _ = !1;
}
function Ga(e) {
  for (; e !== null && (e.f & Vn) === 0; )
    e = e.next;
  return e;
}
function Md(e, t, r, a, s) {
  var o = (a & yu) !== 0, l = t.length, c = e.items, i = Ga(e.effect.first), u, d = null, g, h = [], v = [], _, w, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      _ = t[k], w = s(_, k), p = /** @type {EachItem} */
      c.get(w).e, (p.f & mr) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (_ = t[k], w = s(_, k), p = /** @type {EachItem} */
    c.get(w).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(p), P.done.delete(p);
    if ((p.f & kn) !== 0 && (Ls(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & mr) !== 0)
      if (p.f ^= mr, p === i)
        Ja(p, null, r);
      else {
        var S = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Ir(e, d, p), Ir(e, p, S), Ja(p, S, r), d = p, h = [], v = [], i = Ga(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < v.length) {
          var R = v[0], O;
          d = R.prev;
          var z = h[0], T = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            Ja(h[O], R, r);
          for (O = 0; O < v.length; O += 1)
            u.delete(v[O]);
          Ir(e, z.prev, T.next), Ir(e, d, z), Ir(e, T, R), i = R, d = T, k -= 1, h = [], v = [];
        } else
          u.delete(p), Ja(p, i, r), Ir(e, p.prev, p.next), Ir(e, p, d === null ? e.effect.first : d.next), Ir(e, d, p), d = p;
        continue;
      }
      for (h = [], v = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), v.push(i), i = Ga(i.next);
      if (i === null)
        continue;
    }
    (p.f & mr) === 0 && h.push(p), d = p, i = Ga(p.next);
  }
  if (e.outrogroups !== null) {
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Lo(e, Us(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var N = [];
    if (u !== void 0)
      for (p of u)
        (p.f & kn) === 0 && N.push(p);
    for (; i !== null; )
      (i.f & kn) === 0 && i !== e.fallback && N.push(i), i = Ga(i.next);
    var H = N.length;
    if (H > 0) {
      var q = (a & Ri) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < H; k += 1)
          N[k].nodes?.a?.measure();
        for (k = 0; k < H; k += 1)
          N[k].nodes?.a?.fix();
      }
      Sd(e, N, q);
    }
  }
  o && er(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function Ed(e, t, r, a, s, o, l, c) {
  var i = (l & bu) !== 0 ? (l & xu) === 0 ? /* @__PURE__ */ $u(r, !1, !1) : oa(r) : null, u = (l & wu) !== 0 ? oa(s) : null;
  return {
    v: i,
    i: u,
    e: Yn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Ja(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & mr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ is(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Ir(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ds(e, t, ...r) {
  var a = new Gs(e);
  Oa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Pr);
}
function Td(e, t, r) {
  var a = new Gs(e);
  Oa(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Pr);
}
const Ad = () => performance.now(), Er = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ad(),
  tasks: /* @__PURE__ */ new Set()
};
function hc() {
  const e = Er.now();
  Er.tasks.forEach((t) => {
    t.c(e) || (Er.tasks.delete(t), t.f());
  }), Er.tasks.size !== 0 && Er.tick(hc);
}
function Rd(e) {
  let t;
  return Er.tasks.size === 0 && Er.tick(hc), {
    promise: new Promise((r) => {
      Er.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Er.tasks.delete(t);
    }
  };
}
function _s(e, t) {
  wr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function zd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Al(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = zd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Pd = (e) => e;
function Cd(e, t, r) {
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
        c = Os(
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
        var { position: u, width: d, height: g } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          i = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = g;
          var v = e.getBoundingClientRect();
          if (o.left !== v.left || o.top !== v.top) {
            var _ = `translate(${o.left - v.left}px, ${o.top - v.top}px)`;
            h.transform = h.transform ? `${h.transform} ${_}` : _;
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
function sr(e, t, r, a) {
  var s = (e & Tu) !== 0, o = (e & Au) !== 0, l = s && o, c = (e & Ru) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, v;
  function _() {
    return wr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var w = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        v?.abort(), v?.reset?.();
        return;
      }
      o || h?.abort(), h = Os(
        t,
        _(),
        v,
        1,
        () => {
          _s(t, "introstart");
        },
        () => {
          _s(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, v = Os(
        t,
        _(),
        h,
        0,
        () => {
          _s(t, "outrostart");
        },
        () => {
          _s(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), v?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    vt
  );
  if ((p.nodes.t ??= []).push(w), s && Po) {
    var k = c;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Pr) !== 0; )
        for (; (S = S.parent) && (S.f & Kn) === 0; )
          ;
      k = !S || (S.f & ia) !== 0;
    }
    k && La(() => {
      $t(() => w.in());
    });
  }
}
function Os(e, t, r, a, s, o) {
  var l = a === 1;
  if (eu(t)) {
    var c, i = !1;
    return er(() => {
      if (!i) {
        var k = t({ direction: l ? "in" : "out" });
        c = Os(e, k, r, a, s, o);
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
      abort: yt,
      deactivate: yt,
      reset: yt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: g, easing: h = Pd } = t;
  var v = [];
  if (l && r === void 0 && (g && g(0, 1), d)) {
    var _ = Al(d(0, 1));
    v.push(_, _);
  }
  var w = () => 1 - a, p = e.animate(v, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var z = !1;
      if (d)
        for (var T = Math.ceil(R / 16.666666666666668), N = 0; N <= T; N += 1) {
          var H = k + S * h(N / T), q = Al(d(H, 1 - H));
          O.push(q), z ||= q.overflow === "hidden";
        }
      z && (e.style.overflow = "hidden"), w = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + S * h(P / R);
      }, g && Rd(() => {
        if (p.playState !== "running") return !1;
        var P = w();
        return g(P, 1 - P), !0;
      });
    }
    p = e.animate(O, { duration: R, fill: "forwards" }), p.onfinish = () => {
      w = () => a, g?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = yt);
    },
    deactivate: () => {
      o = yt;
    },
    reset: () => {
      a === 0 && g?.(1, 0);
    },
    t: () => w()
  };
}
function Xt(e, t, r) {
  La(() => {
    var a = $t(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function vc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = vc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Ld() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = vc(e)) && (a && (a += " "), a += t);
  return a;
}
function nl(e) {
  return typeof e == "object" ? Ld(e) : e ?? "";
}
const Rl = [...` 	
\r\f \v\uFEFF`];
function Od(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || Rl.includes(a[l - 1])) && (c === a.length || Rl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function zl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Nd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += zl(a)), s && (r += zl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ue(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[So]
  );
  if (l !== r || l === void 0) {
    var c = Od(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[So] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function to(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Ot(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Mo]
  );
  if (s !== t) {
    var o = Nd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Mo] = t;
  } else a && (Array.isArray(a) ? (to(e, r?.[0], a[0]), to(e, r?.[1], a[1], "important")) : to(e, r, a));
  return a;
}
function Qa(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Go(t))
      return Lu();
    for (var a of e.options)
      a.selected = t.includes(Pl(a));
    return;
  }
  for (a of e.options) {
    var s = Pl(a);
    if (nd(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function bs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Qa(e, e.__value);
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
  }), cs(() => {
    t.disconnect();
  });
}
function Pl(e) {
  return "__value" in e ? e.__value : e.value;
}
const Id = Symbol("is custom element"), Fd = Symbol("is html"), Dd = ou ? "progress" : "PROGRESS";
function Fr(e, t) {
  var r = rl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Dd) || (e.value = t ?? "");
}
function jd(e, t) {
  var r = rl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function de(e, t, r, a) {
  var s = rl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[su] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Bd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function rl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ai] ??= {
      [Id]: e.nodeName.includes("-"),
      [Fd]: e.namespaceURI === Pu
    }
  );
}
var Cl = /* @__PURE__ */ new Map();
function Bd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Cl.get(t);
  if (r) return r;
  Cl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Jc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Mi(s);
  }
  return r;
}
function gc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  qu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = no(e) ? ro(o) : o, r(o), ht !== null && a.add(ht), await qr(), o !== (o = t())) {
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
  $t(t) == null && e.value && (r(no(e) ? ro(e.value) : e.value), ht !== null && a.add(ht)), Ws(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ht
      );
      if (a.has(o))
        return;
    }
    no(e) && s === ro(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function no(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ro(e) {
  return e === "" ? null : +e;
}
class al {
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
          al.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var qd = /* @__PURE__ */ new al({
  box: "border-box"
});
function Hr(e, t, r) {
  var a = qd.observe(e, () => r(e[t]));
  La(() => ($t(() => r(e[t])), a));
}
function ao(e, t) {
  return e === t || e?.[ta] === t;
}
function pn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    gn.r
  ), o = (
    /** @type {Effect} */
    vt
  );
  return La(() => {
    var l, c;
    return Ws(() => {
      l = c, c = [], $t(() => {
        ao(r(...c), e) || (t(e, ...c), l && ao(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & ko; )
        i = i.parent;
      const u = () => {
        c && ao(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Hd(e, t, r = t) {
  var a = e === "x", s = () => wr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  Ws(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), La(s), cs(() => {
    removeEventListener("scroll", s);
  });
}
function pc(e, t) {
  Bu(window, ["resize"], () => wr(() => t(window[e])));
}
function J(e, t, r, a) {
  var s = !0, o = (r & Mu) !== 0, l = (r & Eu) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ rs(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? $t(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let g;
  if (o) {
    var h = ta in e || au in e;
    g = ya(e, t)?.set ?? (h && t in e ? (O) => e[t] = O : void 0);
  }
  var v, _ = !1;
  o ? [v, _] = Du(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = d(), g && (vu(), g(v)));
  var w;
  if (w = () => {
    var O = (
      /** @type {V} */
      e[t]
    );
    return O === void 0 ? d() : (i = !0, O);
  }, (r & Su) === 0)
    return w;
  if (g) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, z) {
        return arguments.length > 0 ? ((!z || p || _) && g(z ? w() : O), O) : w();
      })
    );
  }
  var k = !1, S = ((r & ku) !== 0 ? rs : ls)(() => (k = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    vt
  );
  return (
    /** @type {() => V} */
    (function(O, z) {
      if (arguments.length > 0) {
        const T = z ? n(S) : o ? Pt(O) : O;
        return y(S, T), k = !0, c !== void 0 && (c = T), O;
      }
      return Cr && k || (R.f & Nn) !== 0 ? S.v : n(S);
    })
  );
}
function mn(e) {
  gn === null && lu(), Ct(() => {
    const t = $t(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Yd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Yd);
function Ud(e) {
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
async function pr(e, t = {}) {
  const r = await fetch(e + Ud(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Gr(e, t) {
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
function Ll(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (e) => pr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => pr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => pr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => pr("/api/triage/counts", { ...Ll(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => pr("/api/triage/files"),
  screen: (e, t = {}) => pr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => pr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => pr("/api/triage/page", { ...Ll(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => pr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Gr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Gr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Gr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Gr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Gr("/api/stack", e),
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
  revealPhoto: (e) => Gr("/api/reveal", { id: e }),
  revealOrigin: (e) => Gr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => pr("/api/triage/rebuild")
};
function Kd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Wd(e, t) {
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
const [Gd, Vd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Rr(e, t = "long") {
  return (t === "long" ? Gd : Vd).format(Vs(e));
}
const Xd = new Intl.DateTimeFormat(void 0, { month: "long" }), sl = new Intl.DateTimeFormat(void 0, { month: "short" }), Zd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), mc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Vs(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Jd(e) {
  return e ? { name: sl.format(Vs(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Qd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Vs(e);
  return {
    month: sl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: mc.format(r)
  };
}
function $d(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Vs(e), s = e.slice(0, 4), o = Zd.format(a), l = mc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Xd : sl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ol = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], _c = "photos.days";
function ef() {
  const e = localStorage.getItem(_c);
  return ol.some(({ value: t }) => t === e) ? e : "above";
}
function tf(e) {
  return localStorage.setItem(_c, e), e;
}
async function kr(e, t) {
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
const Nl = 2e3, Hn = {
  status: () => kr(""),
  drives: () => kr("/drives"),
  shots: () => kr("/shots"),
  pick: () => kr("/pick", {}),
  scan: (e) => kr("/scan", e === void 0 ? {} : { source: e }),
  add: () => kr("/add", {}),
  stop: () => kr("/stop", {}),
  drop: () => kr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Nl)
      await kr("/choose", { [e]: t.slice(r, r + Nl) });
  }
}, Oo = (e) => `/api/import/t/${e.s}.webp`, nf = (e) => `/api/import/p/${e.s}.webp`, rf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ns = (e) => rf[e.hint], bc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", No = (e) => e ? Rr(e) : "No reliable date";
function af(e) {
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
const Io = (e, t, r = t + "s") => `${dt(e)} ${e === 1 ? t : r}`, Fo = (e, t) => [e && Io(e, "photo"), t && Io(t, "video")].filter(Boolean).join(" and "), Do = "http://www.w3.org/2000/svg", Zr = {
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
}, Tr = {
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
}, sf = [
  { dark: "tint", light: "tintLight", base: Zr },
  { dark: "sheet", light: "sheetLight", base: Tr },
  { dark: "control", light: "controlLight", base: Tr },
  { dark: "ink", light: "inkLight", base: Tr },
  { dark: "tally", light: "tallyLight", base: Tr },
  { dark: "tallyInk", light: "tallyInkLight", base: Tr }
], jo = /* @__PURE__ */ new Set();
let Un = { ...Tr };
function of() {
  return Un;
}
function so(e) {
  Un = uf(e), ll();
  for (const t of jo) t(Un);
  return Un;
}
function lf(e) {
  return jo.add(e), () => jo.delete(e);
}
function $a(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function cf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: un($a(e.r, t.r), 0, 255),
    g: un($a(e.g, t.g), 0, 255),
    b: un($a(e.b, t.b), 0, 255),
    a: un($a(e.a, t.a), 0, 1)
  };
}
function uf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Tr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = cf(t[a], s) : r[a] = $a(t[a], s);
  return r;
}
function Bn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Kt(a, 3)})`;
}
function Kt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Il(e, t) {
  const r = 0.4 + un(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - un(t, 0, 100) / 100) };
}
function Fl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? un(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return un(o ** (0.1 + un(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const df = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ff(e, t, r) {
  const a = un(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let v = 0; v <= u; v++) {
    const _ = v / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const g = [], h = (v, _, w, p) => {
    let k = Math.atan2(v, -_);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(p, w);
    S < 0 && (S += Math.PI * 2);
    const R = Kt(Fl(S, r), 3);
    g.push(`rgba(255, 255, 255, ${R}) ${Kt(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, _, w] of df)
    for (let p = 0; p <= u; p++) {
      const [k, S] = d[w ? u - p : p];
      h(v * (c + k), _ * (i + S), v * k ** (a - 1), -_ * S ** (a - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Kt(Fl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function ll() {
  const e = Un, t = document.documentElement.style, r = Il(e.refFresnelRange, e.refFresnelHardness), a = Il(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Kt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Kt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Bn(e.tint)), t.setProperty("--glass-tint-light", Bn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Bn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Bn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Bn(e.control)), t.setProperty("--glass-ctl-light", Bn(e.controlLight)), t.setProperty("--glass-text-dark", Bn(e.ink)), t.setProperty("--glass-text-light", Bn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Bn(e.tally)), t.setProperty("--glass-tint-tally-light", Bn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Bn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Bn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Kt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Kt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Kt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Kt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Kt(e.shadowX)}px ${Kt(-e.shadowY)}px ${Kt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Kt(un(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Kt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Kt(Math.log2(un(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Kt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Kt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Kt(un(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Kt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Kt(a.blur)}px`);
}
function un(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function hf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const vf = 0.75;
function gf(e, t, r) {
  const a = e / 2, s = t / 2, o = un(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (h, v) => hf(h - a, v - s, a, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const v = 1 - h / d, _ = Math.asin(un(v * v, 0, 1)), w = Math.asin(un(Math.sin(_) / i, 0, 1));
    g[h] = Math.tan(_ - w) * c;
  }
  return (h, v) => {
    const _ = Math.max(-u(h, v), vf);
    if (_ >= c) return null;
    const w = g[Math.round(_ / c * d)];
    if (w === 0) return null;
    const p = 0.75, k = u(h + p, v) - u(h - p, v), S = u(h, v + p) - u(h, v - p), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -w / R;
    return { dx: k * O, dy: S * O };
  };
}
function pf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let v = 0;
  for (let w = 0; w < o; w++)
    for (let p = 0; p < s; p++) {
      const k = a((p + 0.5) / r, (w + 0.5) / r);
      if (!k) continue;
      const S = w * s + p;
      g[S] = k.dx, h[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > v && (v = R);
    }
  const _ = v > 0 ? 127 / v : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    u[p] = 128 + un(Math.round(g[w] * _), -127, 127), u[p + 1] = 128 + un(Math.round(h[w] * _), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const oo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function lo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Kt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const mf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ga = null, _f = 0;
function bf() {
  if (ga) return ga;
  const e = document.createElementNS(Do, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ga = document.createElementNS(Do, "defs"), e.appendChild(ga), document.body.appendChild(e), ga.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${mf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ga;
}
function Zt(e) {
  const t = `glass-refract-${++_f}`, r = document.createElementNS(Do, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), bf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function g() {
    e.style.setProperty("--glass-pre", Un.blurEdge ? "" : d), e.style.setProperty("--glass-post", Un.blurEdge ? d : "");
  }
  function h() {
    const O = getComputedStyle(e), z = O.borderTopLeftRadius, T = Number.parseFloat(O.getPropertyValue("--glass-roundness"));
    return {
      ...Un,
      shapeRadius: z.endsWith("px") ? Number.parseFloat(z) : Un.shapeRadius,
      shapeRoundness: T ? 2 ** T : Un.shapeRoundness
    };
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", ff(a, s, h()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const O = h(), z = pf(a, s, o, gf(a, s, O)), T = O.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${z.url}" result="map"/>` + lo(z.scale * (1 + T), oo[0], "r") + lo(z.scale, oo[1], "g") + lo(z.scale * (1 - T), oo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, g();
    const N = getComputedStyle(e).backdropFilter.includes("url(");
    N || (d = "", g()), e.classList.toggle("bends", N), u = i.map((H) => Un[H]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, _();
    }));
  }
  const p = new ResizeObserver(([O]) => {
    const z = O.borderBoxSize?.[0], T = z ? { w: Math.round(z.inlineSize), h: Math.round(z.blockSize) } : { w: Math.round(O.contentRect.width), h: Math.round(O.contentRect.height) };
    T.w === a && T.h === s || (a = T.w, s = T.h, v(), w());
  });
  p.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), w();
  }
  S();
  const R = lf(() => {
    v(), i.map((O) => Un[O]).join(" ") !== u ? w() : g();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), p.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var wf = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), yf = /* @__PURE__ */ A("<section><!> <!></section>");
function il(e, t) {
  let r = J(t, "title", 3, ""), a = J(t, "middle", 3, !1);
  var s = yf();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = wf(), g = f(d);
      B(() => D(g, r())), x(u, d);
    };
    Z(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  ds(i, () => t.children), Xt(s, (u) => Zt?.(u)), B(() => o = Ue(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var xf = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), kf = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), Sf = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), Mf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Ef = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Tf = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Af = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Rf = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), zf = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Pf = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Cf(e, t) {
  Mt(t, !0);
  const r = (c) => {
    var i = xf(), u = f(i);
    B(
      (d) => {
        de(i, "title", t.batch.source), D(u, d);
      },
      [() => Xs(t.batch.source)]
    ), x(c, i);
  }, a = /* @__PURE__ */ I(() => t.batch.summary), s = /* @__PURE__ */ I(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ I(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Fo(n(a).photos, n(a).videos) || "Nothing new"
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
  ].filter((c) => c[1]));
  il(e, {
    middle: !0,
    children: (c, i) => {
      var u = Pf(), d = Je(u);
      let g;
      var h = m(f(d));
      {
        var v = (H) => {
          var q = kf();
          x(H, q);
        }, _ = (H) => {
          var q = Sf();
          x(H, q);
        };
        Z(h, (H) => {
          n(a).complete ? H(v) : H(_, -1);
        });
      }
      var w = m(d, 2);
      {
        var p = (H) => {
          var q = Mf(), P = m(Je(q), 2), W = m(f(P));
          r(W), x(H, q);
        }, k = (H) => {
          var q = Ef(), P = m(Je(q), 2), W = f(P);
          r(W), x(H, q);
        }, S = (H) => {
          var q = Rf(), P = m(Je(q), 2), W = f(P), U = m(W);
          r(U);
          var se = m(U), ne = m(P, 2), De = f(ne);
          ft(De, 17, () => n(a).problems, (X) => X.name + X.why, (X, Ne) => {
            var pe = Tf(), ce = f(pe), Me = f(ce), $ = m(ce, 2), he = f($);
            B(() => {
              D(Me, n(Ne).name), D(he, n(Ne).why);
            }), x(X, pe);
          });
          var le = m(De, 2);
          {
            var ge = (X) => {
              var Ne = Af(), pe = f(Ne);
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
            [() => Io(n(a).problem_count, "file")]
          ), x(H, q);
        };
        Z(w, (H) => {
          n(a).complete ? H(p) : n(a).checked ? H(S, -1) : H(k, 1);
        });
      }
      var R = m(w, 2);
      ft(R, 21, () => n(l), ([H, q]) => H, (H, q) => {
        var P = /* @__PURE__ */ I(() => ea(n(q), 2));
        let W = () => n(P)[0], U = () => n(P)[1];
        var se = zf(), ne = f(se), De = f(ne), le = m(ne), ge = f(le);
        B(() => {
          D(De, W()), D(ge, U());
        }), x(H, se);
      });
      var O = m(R, 2), z = f(O), T = m(z, 2), N = f(T);
      B(() => {
        g = Ue(d, 0, "mark svelte-7wjaef", null, g, { bad: !n(a).complete }), D(N, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", z, function(...H) {
        t.onread?.apply(this, H);
      }), V("click", T, () => {
        t.onread(), location.assign("/");
      }), x(c, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Lt(["click"]);
const Lf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function cl(e) {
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
  const o = Va(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = Lf[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Va(d)[Va(d).indexOf(t) + u];
    else if (d) {
      const g = Va(d);
      c = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const g = [...r.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], v = h ? Va(h) : [];
      c = v.find((_) => _.dataset.current === "true") ?? v[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Va(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Is(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Fs(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Of = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Nf = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function wc(e, t) {
  Mt(t, !0);
  let r = J(t, "items", 19, () => []), a = J(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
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
  function c(d) {
    a()(), d.run();
  }
  var i = Nf();
  Nt("pointerdown", nn, (d) => n(s) && !n(s).contains(d.target) && a()()), Nt("scroll", nn, () => a()()), Nt("blur", nn, () => a()()), Nt("keydown", nn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ft(i, 21, r, (d) => d.label, (d, g) => {
    var h = Of(), v = f(h), _ = f(v);
    B(() => D(_, n(g).label)), V("click", h, () => c(n(g))), x(d, h);
  }), pn(i, (d) => y(s, d), () => n(s)), Xt(i, (d) => Zt?.(d)), B(() => u = Ot(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), V("keydown", i, function(...d) {
    cl?.apply(this, d);
  }), V("contextmenu", i, (d) => d.preventDefault()), sr(1, i, () => Is, () => ({ duration: 140 })), sr(2, i, () => Is, () => ({ duration: 90 })), x(e, i), Et();
}
Lt(["keydown", "contextmenu", "click"]);
var If = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Ff = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function io(e, t) {
  Mt(t, !0);
  let r = J(t, "no", 3, "Keep reviewing"), a = J(t, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  Ct(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Ff(), l = f(o), c = f(l), i = f(c), u = m(c, 2);
  ds(u, () => t.children);
  var d = m(u, 2), g = f(d);
  {
    var h = (p) => {
      var k = If(), S = f(k);
      B(() => D(S, r())), V("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), x(p, k);
    };
    Z(g, (p) => {
      r() && p(h);
    });
  }
  var v = m(g, 2);
  let _;
  var w = f(v);
  Xt(o, (p) => Zt?.(p)), pn(o, (p) => y(s, p), () => n(s)), B(() => {
    de(o, "aria-label", t.title), D(i, t.title), _ = Ue(v, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), D(w, t.yes);
  }), Nt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), V("click", o, (p) => p.target === n(s) && t.onno()), V("keydown", o, (p) => p.stopPropagation()), V("click", v, function(...p) {
    t.onyes?.apply(this, p);
  }), x(e, o), Et();
}
Lt(["click", "keydown"]);
const Vr = 236, Df = 300, wa = 6, Es = 8, Bo = 12, jf = 42, Dl = 58, yc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function xc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: bc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Bf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = jl(r, s, a, t)), s = [];
  }, l = xc(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    r.push({ day: c, top: a, height: Dl, indices: u }), a += Dl;
    for (const d of i) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xr([g], t) < Vr * 0.8) {
        o();
        const _ = [[]];
        for (const p of d.items)
          Xr([{ unit: d, items: _.at(-1) }], t) <= Vr && _.push([]), _.at(-1).push(p);
        const w = Xr([{ unit: d, items: _[0] }], t);
        _.forEach((p, k) => {
          const S = k === _.length - 1;
          a = jl(r, [{ unit: d, items: p, first: !k, last: S }], a, t, w);
        });
        continue;
      }
      const h = Xr(s, t), v = Xr([...s, g], t);
      s.length && v < Vr && Vr / v > h / Vr && o(), s.push(g), Xr(s, t) <= Vr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ka = (e) => e.unit.items.length > 1;
function kc(e, t) {
  return ka(e) || ka(t) ? Bo : wa;
}
function Xr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= wa * (s.items.length - 1) + (ka(s) ? Es * 2 : 0), o && (r -= kc(e[o - 1], s));
    for (const l of s.items) a += yc(l);
  }), a ? r / a : 1 / 0;
}
function jl(e, t, r, a, s = 0) {
  const o = Xr(t, a), l = s ? Math.min(o, s) : o <= Df ? o : Vr, c = Math.round(l), i = t.some(ka), { first: u, last: d } = t[0], g = i && u ? jf : 0, h = d ? Es : wa;
  i && e.at(-1)?.panels?.length === 0 && (r += Bo - wa);
  const v = [], _ = [];
  let w = 0;
  t.forEach((k, S) => {
    S && (w += kc(t[S - 1], k));
    const R = Math.round(w);
    if (ka(k) && (w += Es), k.items.forEach((O, z) => {
      z && (w += wa);
      const T = Math.round(w);
      w += yc(O) * l, v.push({ index: O.index, twin: O.twin, x: T, y: g, w: Math.round(w) - T, h: c });
    }), ka(k)) {
      w += Es;
      const { g: O, size: z } = k.unit, T = s ? a : Math.round(w) - R;
      _.push({ g: O, size: z, x: R, w: T, h: g + c + h, label: u, last: d });
    }
  });
  const p = g + c + (i ? h : 0);
  return e.push({ top: r, height: p, tiles: v, panels: _ }), r + p + (i ? d ? Bo : 0 : wa);
}
function qf(e, t, r) {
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
function Hf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function co(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ts = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Sc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Yf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Bl(e, t, r, a = Sc(t)) {
  const s = t.filter((l) => Ts[e].has(l, a, r)), o = xc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function Uf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function Mc(e) {
  try {
    const t = Uint8Array.from(atob(e), (U) => U.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, g = a >> 15, h = Math.max(3, g ? i ? 5 : 7 : a & 7), v = Math.max(3, g ? a & 7 : i ? 5 : 7);
    let _ = i ? 6 : 5, w = 0;
    const p = (U, se, ne) => {
      const De = [];
      for (let le = 0; le < se; le++)
        for (let ge = le ? 0 : 1; ge * se < U * (se - le); ge++) {
          const X = t[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          De.push((X / 7.5 - 1) * ne);
        }
      return De;
    }, k = p(h, v, c), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), O = h / v, z = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), T = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), N = document.createElement("canvas");
    N.width = z, N.height = T;
    const H = N.getContext("2d", { willReadFrequently: !0 }), q = H.createImageData(z, T), P = [], W = [];
    for (let U = 0, se = 0; U < T; U++)
      for (let ne = 0; ne < z; ne++, se += 4) {
        let De = s, le = o, ge = l;
        for (let ce = 0; ce < h; ce++) P[ce] = Math.cos(Math.PI / z * (ne + 0.5) * ce);
        for (let ce = 0; ce < v; ce++) W[ce] = Math.cos(Math.PI / T * (U + 0.5) * ce);
        for (let ce = 0, Me = 0; ce < v; ce++)
          for (let $ = ce ? 0 : 1; $ * v < h * (v - ce); $++, Me++)
            De += k[Me] * P[$] * W[ce] * 2;
        for (let ce = 0, Me = 0; ce < 3; ce++)
          for (let $ = ce ? 0 : 1; $ < 3 - ce; $++, Me++) {
            const he = P[$] * W[ce] * 2;
            le += S[Me] * he, ge += R[Me] * he;
          }
        const X = De - 2 / 3 * le, Ne = (3 * De - X + ge) / 2, pe = Ne - ge;
        q.data[se] = Math.max(0, Math.min(255, Math.round(255 * Ne))), q.data[se + 1] = Math.max(0, Math.min(255, Math.round(255 * pe))), q.data[se + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), q.data[se + 3] = 255;
      }
    return H.putImageData(q, 0, 0), N.toDataURL();
  } catch {
    return null;
  }
}
var Kf = /* @__PURE__ */ A("<span> </span>"), Wf = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Gf = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Vf(e, t) {
  Mt(t, !0);
  const r = /* @__PURE__ */ I(() => [
    t.best && "Best",
    Ns(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Gf();
  let s, o;
  var l = f(a), c = f(l), i = m(l, 2);
  ft(i, 20, () => n(r), (v) => v, (v, _) => {
    var w = Kf();
    let p;
    var k = f(w);
    B(
      (S) => {
        p = Ue(w, 1, "svelte-1q5l86f", null, p, S), D(k, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Ns(t.shot) })
      ]
    ), x(v, w);
  });
  var u = m(i, 2), d = f(u);
  {
    var g = (v) => {
      var _ = cn("Discard");
      x(v, _);
    }, h = (v) => {
      var _ = Wf(), w = Je(_), p = f(w);
      B(() => D(p, t.shot.old ? "Turned down before" : "Discarded")), x(v, _);
    };
    Z(d, (v) => {
      t.kept ? v(g) : v(h, -1);
    });
  }
  B(
    (v, _) => {
      s = Ue(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), de(a, "data-shot", t.shot.s), de(a, "data-at", t.box.index), o = Ot(a, "", o, v), de(l, "aria-label", t.shot.files[0]), de(c, "src", _), de(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Mc(t.shot.th)})` : null
      }),
      () => Oo(t.shot)
    ]
  ), V("contextmenu", a, function(...v) {
    t.onmenu?.apply(this, v);
  }), V("click", l, function(...v) {
    t.onopen?.apply(this, v);
  }), V("click", u, function(...v) {
    t.onflip?.apply(this, v);
  }), x(e, a), Et();
}
Lt(["contextmenu", "click"]);
const Ec = "photos.theme", Tc = "dark";
function ul() {
  return document.documentElement.dataset.theme === "light" ? "light" : Tc;
}
function Xf() {
  const e = localStorage.getItem(Ec), t = e === "dark" || e === "light" ? e : Tc;
  return document.documentElement.dataset.theme = t, t;
}
function dl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ec, e), e;
}
var Zf = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Jf = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Qf = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function qo(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(Pt(ul()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Qf(), o = f(s), l = f(o);
  {
    var c = (u) => {
      var d = Zf();
      x(u, d);
    }, i = (u) => {
      var d = Jf();
      x(u, d);
    };
    Z(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  B(() => {
    de(s, "title", n(a)), de(s, "aria-label", n(a));
  }), V("click", s, () => y(r, dl(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), Et();
}
Lt(["click"]);
var $f = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), eh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ac(e, t) {
  Mt(t, !0);
  let r = J(t, "children", 3, void 0), a = J(t, "wide", 3, !1), s = J(t, "height", 15, 0);
  var o = eh();
  let l;
  var c = f(o), i = f(c), u = f(i), d = m(i, 2), g = f(d);
  {
    var h = (p) => {
      var k = Wn(), S = Je(k);
      ds(S, r), x(p, k);
    }, v = (p) => {
      var k = $f();
      x(p, k);
    };
    Z(g, (p) => {
      r() ? p(h) : p(v, -1);
    });
  }
  var _ = m(d, 2), w = f(_);
  qo(w, {}), Xt(c, (p) => Zt?.(p)), La(() => Hr(c, "clientHeight", s)), B(() => l = Ue(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), x(e, o), Et();
}
Lt(["click"]);
var th = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), nh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), rh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), ah = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), sh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), oh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), lh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), ih = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ch = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function uh(e, t) {
  Mt(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const re = t.members.findIndex((Ze) => Ze.g === n(a).g), Ae = t.members.filter((Ze) => Ze.g === n(a).g).length, Ve = Ae > r ? t.index : re + Math.floor((Ae - 1) / 2), et = Math.max(0, Math.min(Ve - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(et, et + r).map((Ze, Be) => ({ item: Ze, at: et + Be }));
  }), l = /* @__PURE__ */ I(() => t.members.map((re, Ae) => ({ item: re, at: Ae })).filter(({ item: re, at: Ae }) => Math.abs(Ae - t.index) < 2 || re.g === n(a).g && Math.abs(Ae - t.index) < 12));
  let c = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(0);
  function u(re) {
    if (!re.w || !re.h) return { w: n(c), h: n(i) };
    const Ae = Math.min(n(c) / re.w, n(i) / re.h);
    return { w: Math.round(re.w * Ae), h: Math.round(re.h * Ae) };
  }
  let d = /* @__PURE__ */ ee(null);
  Ct(() => {
    n(d).showModal(), n(d).focus();
  });
  let g = /* @__PURE__ */ ee(null);
  Ct(() => {
    t.index, n(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = ch(), v = f(h), _ = f(v), w = f(_), p = m(_, 2), k = f(p), S = m(p, 2);
  {
    var R = (re) => {
      var Ae = th(), Ve = f(Ae);
      B((et) => D(Ve, et), [() => Ns(n(a))]), x(re, Ae);
    }, O = /* @__PURE__ */ I(() => Ns(n(a)));
    Z(S, (re) => {
      n(O) && re(R);
    });
  }
  var z = m(S, 4), T = f(z), N = m(z, 2);
  Xt(N, (re) => Zt?.(re));
  var H = m(v, 2), q = f(H);
  Xt(q, (re) => Zt?.(re));
  var P = m(q, 2);
  let W;
  var U = f(P);
  ft(U, 21, () => n(l), ({ item: re, at: Ae }) => re.s, (re, Ae) => {
    let Ve = () => n(Ae).item, et = () => n(Ae).at;
    const Ze = /* @__PURE__ */ I(() => u(Ve()));
    var Be = nh();
    let tt, be;
    B(
      (Ie, qe) => {
        de(Be, "src", Ie), tt = Ue(Be, 1, "svelte-nogjv9", null, tt, { now: et() === t.index }), be = Ot(Be, "", be, qe);
      },
      [
        () => nf(Ve()),
        () => ({
          width: `${n(Ze).w ?? ""}px`,
          height: `${n(Ze).h ?? ""}px`,
          "background-image": `url(${Oo(Ve()) ?? ""})`
        })
      ]
    ), x(re, Be);
  });
  var se = m(U, 2);
  {
    var ne = (re) => {
      var Ae = rh();
      x(re, Ae);
    };
    Z(se, (re) => {
      n(s) && re(ne);
    });
  }
  var De = m(P, 2);
  {
    var le = (re) => {
      const Ae = /* @__PURE__ */ I(() => u(n(s)));
      var Ve = ah(), et = f(Ve), Ze = f(et);
      let Be;
      var tt = m(et, 2), be = f(tt);
      B(
        (Ie) => {
          de(Ze, "src", `/d/${n(s).s ?? ""}.webp`), Be = Ot(Ze, "", Be, {
            width: `${n(Ae).w ?? ""}px`,
            height: `${n(Ae).h ?? ""}px`
          }), D(be, `Already in your library${Ie ?? ""}`);
        },
        [
          () => n(s).t ? `, ${No(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(re, Ve);
    };
    Z(De, (re) => {
      n(s) && re(le);
    });
  }
  var ge = m(De, 2);
  Xt(ge, (re) => Zt?.(re));
  var X = m(H, 2), Ne = f(X);
  ft(Ne, 21, () => n(o), ({ item: re, at: Ae }) => re.s, (re, Ae) => {
    let Ve = () => n(Ae).item, et = () => n(Ae).at;
    var Ze = sh();
    let Be;
    var tt = f(Ze);
    B(
      (be) => {
        Be = Ue(Ze, 1, "small svelte-nogjv9", null, Be, {
          now: et() === t.index,
          out: !t.kept[Ve().s],
          linked: et() > 0 && t.members[et() - 1].g === Ve().g
        }), de(Ze, "aria-label", Ve().files[0]), de(tt, "src", be);
      },
      [() => Oo(Ve())]
    ), V("click", Ze, () => t.ongo(et() - t.index)), x(re, Ze);
  }), pn(Ne, (re) => y(g, re), () => n(g));
  var pe = m(Ne, 2), ce = f(pe);
  {
    var Me = (re) => {
      var Ae = lh(), Ve = f(Ae);
      {
        var et = (Be) => {
          var tt = oh(), be = m(Je(tt));
          B(() => D(be, ` of ${t.group.length ?? ""}`)), x(Be, tt);
        }, Ze = (Be) => {
          var tt = cn();
          B((be) => D(tt, `${be ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(Be, tt);
        };
        Z(Ve, (Be) => {
          t.best ? Be(et) : Be(Ze, -1);
        });
      }
      x(re, Ae);
    };
    Z(ce, (re) => {
      t.group.length > 1 && re(Me);
    });
  }
  var $ = m(ce, 2);
  let he;
  var _e = f($), Ee = m($, 2), Te = f(Ee), xe = m(Te), $e = f(xe), ze = m(Ee, 2);
  {
    var je = (re) => {
      var Ae = ih();
      V("click", Ae, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), x(re, Ae);
    };
    Z(ze, (re) => {
      t.group.length > 1 && re(je);
    });
  }
  Xt(pe, (re) => Zt?.(re)), pn(h, (re) => y(d, re), () => n(d)), B(
    (re, Ae, Ve, et) => {
      de(h, "aria-label", n(a).files[0]), D(w, re), D(k, `${Ae ?? ""}${Ve ?? ""} · ${et ?? ""}`), D(T, `${t.index + 1} of ${t.members.length ?? ""}`), q.disabled = t.index === 0, W = Ue(P, 1, "svelte-nogjv9", null, W, { out: !t.kept[n(a).s] }), ge.disabled = t.index === t.members.length - 1, he = Ue($, 1, "state svelte-nogjv9", null, he, { gone: !t.kept[n(a).s] }), D(_e, t.kept[n(a).s] ? "Keeping" : "Discarded"), D(Te, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), D($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => No(bc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), Nt("cancel", h, (re) => {
    re.preventDefault(), t.onclose();
  }), Nt("wheel", h, (re) => re.preventDefault()), V("click", N, function(...re) {
    t.onclose?.apply(this, re);
  }), V("click", q, () => t.ongo(-1)), Hr(U, "clientWidth", (re) => y(c, re)), Hr(U, "clientHeight", (re) => y(i, re)), V("click", ge, () => t.ongo(1)), V("click", Ee, function(...re) {
    t.onflip?.apply(this, re);
  }), x(e, h), Et();
}
Lt(["click"]);
var dh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), fh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), hh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), vh = /* @__PURE__ */ A("<div><!></div>"), gh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), ph = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), mh = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), _h = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), bh = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), wh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ql = /* @__PURE__ */ A("<li> </li>"), yh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), xh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), kh = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Sh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Mh = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Eh = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Th(e, t) {
  Mt(t, !0);
  let r = J(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(Pt({})), l = /* @__PURE__ */ ee(!1), c = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), h = !1, v = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ ee([]), p = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ ee(0), S = /* @__PURE__ */ ee(0), R = /* @__PURE__ */ ee(800), O = /* @__PURE__ */ ee(56);
  const z = /* @__PURE__ */ I(() => Sc(n(s))), T = /* @__PURE__ */ I(() => new Set([...n(z).values()].filter((j) => j.length > 1).map((j) => co(j).s))), N = /* @__PURE__ */ I(() => Bf(n(u), n(k))), H = /* @__PURE__ */ I(() => n(N).rows.filter((j) => j.top + j.height > n(S) - a && j.top < n(S) + n(R) + a)), q = /* @__PURE__ */ I(() => {
    const j = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const K of n(s))
      n(o)[K.s] ? (j.keeping += 1, j.bytes += K.bytes, K.k === "video" && (j.videos += 1)) : K.old || (j.discarding += 1);
    return j;
  }), P = /* @__PURE__ */ I(() => Fo(n(q).keeping - n(q).videos, n(q).videos)), W = /* @__PURE__ */ I(() => Object.keys(Ts).map((j) => [
    j,
    n(s).reduce((K, fe) => K + (Ts[j].has(fe, n(z), n(o)) ? 1 : 0), 0)
  ]));
  async function U() {
    try {
      y(s, Yf((await Hn.shots()).shots)), y(o, Object.fromEntries(n(s).map((j) => [j.s, j.keep])), !0), n(l) ? y(u, Bl(n(i), n(s), n(o))) : await le(ne.view ?? n(i)), y(l, !0);
    } catch (j) {
      y(c, j.message, !0);
    }
  }
  const se = "photos.import.places";
  let ne = {};
  const De = () => {
    n(l) && (ne = {
      ...ne,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(se, JSON.stringify(ne)));
  };
  mn(() => {
    const j = JSON.parse(sessionStorage.getItem(se) ?? "{}");
    j.of === t.batch.created_at && (ne = j), U();
  });
  async function le(j) {
    De();
    const K = j === n(i) && n(l) ? 0 : ne[j] ?? 0;
    y(i, j, !0), y(u, Bl(j, n(s), n(o), n(z))), y(d, 0), y(g, h = !1, !0), await qr(), scrollTo(0, K);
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
        y(c, "");
      } catch (K) {
        await U(), y(c, `That was not saved. ${K.message}`);
      }
    });
  }
  function Ne(j) {
    const K = j.filter(([fe, Pe]) => n(o)[fe.s] !== Pe).map(([fe, Pe]) => [fe.s, Pe]);
    return K.length ? (y(w, [
      ...n(w),
      K.map(([fe, Pe]) => [fe, !Pe])
    ]), X(K), !0) : !1;
  }
  function pe() {
    const j = n(w).at(-1);
    if (!j) return;
    y(w, n(w).slice(0, -1)), X(j);
    const K = n(u).findIndex((fe) => fe.s === j[0][0]);
    K >= 0 && _e(K);
  }
  const ce = (j, K) => Ne(n(z).get(j).map((fe) => [fe, K]));
  function Me(j) {
    const K = co(n(z).get(j));
    Ne(n(z).get(j).map((fe) => [fe, fe === K])), n(v) && n(u).includes(K) && _e(n(u).indexOf(K));
  }
  function $(j) {
    y(d, j, !0), h = y(v, !0);
  }
  function he(j) {
    const K = [
      { label: "Open", run: () => $(n(u).indexOf(j)) },
      {
        label: n(o)[j.s] ? "Discard" : "Keep",
        run: () => Ne([[j, !n(o)[j.s]]])
      }
    ];
    return n(z).get(j.g).length < 2 ? K : [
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
    y(d, Math.min(Math.max(j, 0), n(u).length - 1), !0), y(g, h = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await qr();
    const K = Ee(n(d));
    if (!K) return;
    const fe = n(O) + 30;
    K.top < scrollY ? scrollTo({ top: K.top - 12 }) : K.top + K.height + fe > scrollY + innerHeight - 90 && scrollTo({ top: K.top + K.height + fe - innerHeight + 90 });
  }
  const Ee = (j) => n(N).rows.find((K) => K.tiles?.some((fe) => fe.index === j));
  function Te() {
    const j = Ee(n(d)), K = j && j.top + n(O) + 30 - scrollY;
    return h && j && K + j.height > n(O) && K < innerHeight;
  }
  function xe(j) {
    if (!j.movementX && !j.movementY) return;
    const K = j.target.closest("[data-shot]");
    K && (y(d, Number(K.dataset.at), !0), h = !0, y(g, !1));
  }
  function $e(j) {
    if (n(_) || n(p) || !n(u).length || j.altKey || j.metaKey) return;
    const K = j.key.length === 1 ? j.key.toLowerCase() : j.key, fe = n(u)[n(d)];
    if (j.ctrlKey) {
      if (K !== "z") return;
      pe();
    } else if (K === "Escape") y(v, !1);
    else if (K === "?") y(_, "keys");
    else if (K === "u") pe();
    else {
      if ((K === "Enter" || K === " ") && j.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ze.has(K)) {
        if (!n(v) && !Te()) _e(re());
        else if (n(v) && (K === "ArrowUp" || K === "ArrowDown"))
          _e(Hf(n(u), n(d), K === "ArrowDown" ? 1 : -1));
        else if (K.startsWith("Arrow")) _e(qf(n(N).rows, n(d), K));
        else if (K === "Enter" || K === " ")
          y(v, !n(v)), y(g, !0);
        else if (K === "a") ce(fe.g, !0);
        else if (K === "b") Me(fe.g);
        else if (K === "k") Ne([[fe, !0]]);
        else if ((K === "x" || K === "Delete") && j.shiftKey) ce(fe.g, !1);
        else if (K === "x" || K === "Delete") {
          const Pe = n(o)[fe.s];
          Ne([[fe, !Pe]]), Pe && n(v) && _e(n(d) + 1);
        }
      } else return;
    }
    !n(v) && !j.ctrlKey && K.length === 1 && y(g, h, !0), j.preventDefault();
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
    return Fo(j.length - K, K);
  }
  function re() {
    return n(N).rows.find((K) => K.tiles?.some((fe) => fe.index !== void 0) && K.top >= scrollY)?.tiles.find((K) => K.index !== void 0).index ?? 0;
  }
  function Ae(j) {
    const K = n(z).get(j.g), fe = K.filter((te) => n(o)[te.s]), Pe = j.size < K.length ? `${j.size} of ${K.length} alike` : `${K.length} alike`;
    return {
      several: K.length > 1,
      says: K.length > 1 ? Pe : "Like one you have",
      twin: K.length > 1 && K.some((te) => te.twin) ? "and like one you have" : "",
      keeping: fe.length < K.length ? `keeping ${fe.length ? dt(fe.length) : "none"}` : "",
      best: fe.length === 1 && fe[0] === co(K),
      all: fe.length === K.length,
      none: !fe.length
    };
  }
  var Ve = Eh();
  Nt("keydown", nn, $e), Nt("pagehide", nn, De);
  var et = Je(Ve);
  Ac(et, {
    wide: !0,
    get height() {
      return n(O);
    },
    set height(j) {
      y(O, j, !0);
    },
    children: (j, K) => {
      var fe = Wn(), Pe = Je(fe);
      ft(Pe, 17, () => n(W), ([te, we]) => te, (te, we) => {
        var Re = /* @__PURE__ */ I(() => ea(n(we), 2));
        let C = () => n(Re)[0], Q = () => n(Re)[1];
        var Y = Wn(), ae = Je(Y);
        {
          var Se = (ye) => {
            var ve = dh();
            let ke;
            var Oe = f(ve), He = m(Oe), Ge = f(He);
            B(
              (Qe) => {
                ke = Ue(ve, 1, "menu", null, ke, { on: n(i) === C() }), de(ve, "aria-pressed", n(i) === C()), D(Oe, `${Ts[C()].label ?? ""} `), D(Ge, Qe);
              },
              [() => dt(Q())]
            ), V("click", ve, () => le(C())), x(ye, ve);
          };
          Z(ae, (ye) => {
            (Q() || C() === "all" || C() === n(i)) && ye(Se);
          });
        }
        x(te, Y);
      }), x(j, fe);
    },
    $$slots: { default: !0 }
  });
  var Ze = m(et, 2);
  let Be;
  var tt = f(Ze);
  let be;
  ft(tt, 21, () => n(H), (j) => j.top, (j, K) => {
    var fe = Wn(), Pe = Je(fe);
    {
      var te = (Re) => {
        var C = ph();
        let Q;
        var Y = f(C);
        ft(Y, 17, () => n(K).panels, (Se) => Se.x, (Se, ye) => {
          var ve = vh();
          let ke, Oe;
          var He = f(ve);
          {
            var Ge = (Qe) => {
              const Ye = /* @__PURE__ */ I(() => Ae(n(ye)));
              var it = hh(), mt = Je(it), St = f(mt), Rt = f(St), qt = m(St, 2);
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
              var Yt = m(mt, 2);
              {
                var me = (It) => {
                  var rn = fh(), ue = Je(rn), Fe = m(ue, 2), Ke = m(Fe, 2);
                  B(() => {
                    ue.disabled = n(Ye).best, Fe.disabled = n(Ye).all, Ke.disabled = n(Ye).none;
                  }), V("click", ue, () => Me(n(ye).g)), V("click", Fe, () => ce(n(ye).g, !0)), V("click", Ke, () => ce(n(ye).g, !1)), x(It, rn);
                };
                Z(Yt, (It) => {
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
        var ae = m(Y, 2);
        ft(ae, 17, () => n(K).tiles, (Se) => Se.twin ? `twin ${Se.x}` : n(u)[Se.index].s, (Se, ye) => {
          var ve = Wn(), ke = Je(ve);
          {
            var Oe = (Ge) => {
              var Qe = gh();
              let Ye;
              var it = f(Qe);
              B(() => {
                Ye = Ot(Qe, "", Ye, {
                  left: `${n(ye).x ?? ""}px`,
                  top: `${n(ye).y ?? ""}px`,
                  width: `${n(ye).w ?? ""}px`,
                  height: `${n(ye).h ?? ""}px`
                }), de(it, "src", `/t/${n(ye).twin.s ?? ""}.webp`);
              }), x(Ge, Qe);
            }, He = (Ge) => {
              const Qe = /* @__PURE__ */ I(() => n(u)[n(ye).index]);
              {
                let Ye = /* @__PURE__ */ I(() => n(T).has(n(Qe).s)), it = /* @__PURE__ */ I(() => n(g) && n(d) === n(ye).index);
                Vf(Ge, {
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
                    mt.preventDefault(), y(d, n(ye).index, !0), y(p, { x: mt.clientX, y: mt.clientY, shot: n(Qe) });
                  }
                });
              }
            };
            Z(ke, (Ge) => {
              n(ye).twin ? Ge(Oe) : Ge(He, -1);
            });
          }
          x(Se, ve);
        }), B(() => Q = Ot(C, "", Q, {
          top: `${n(K).top ?? ""}px`,
          height: `${n(K).height ?? ""}px`
        })), x(Re, C);
      }, we = (Re) => {
        var C = mh();
        let Q;
        var Y = f(C), ae = m(Y), Se = f(ae);
        B(
          (ye, ve) => {
            Q = Ot(C, "", Q, { top: `${n(K).top ?? ""}px` }), D(Y, `${ye ?? ""} `), D(Se, ve);
          },
          [
            () => No(n(K).day),
            () => je(n(K).indices)
          ]
        ), x(Re, C);
      };
      Z(Pe, (Re) => {
        n(K).tiles ? Re(te) : Re(we, -1);
      });
    }
    x(j, fe);
  });
  var Ie = m(tt, 2);
  {
    var qe = (j) => {
      var K = _h(), fe = f(K);
      B(() => D(fe, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(j, K);
    };
    Z(Ie, (j) => {
      n(l) && !n(u).length && j(qe);
    });
  }
  var at = m(Ze, 2);
  {
    var Xe = (j) => {
      var K = wh(), fe = f(K);
      {
        var Pe = (Ge) => {
          var Qe = bh(), Ye = f(Qe);
          B(() => D(Ye, n(c) || r())), x(Ge, Qe);
        };
        Z(fe, (Ge) => {
          (n(c) || r()) && Ge(Pe);
        });
      }
      var te = m(fe, 2), we = f(te);
      let Re;
      var C = m(f(we)), Q = f(C), Y = m(C, 4);
      let ae;
      var Se = f(Y), ye = m(we, 2), ve = m(ye, 2), ke = m(ve, 2), Oe = m(ke, 2), He = f(Oe);
      Xt(te, (Ge) => Zt?.(Ge)), B(
        (Ge, Qe, Ye) => {
          Re = Ot(we, "", Re, Ge), D(Q, Qe), ae = Ue(Y, 1, "svelte-1bn1j5r", null, ae, { some: n(q).discarding }), D(Se, Ye), ke.disabled = !n(w).length, Oe.disabled = !n(l), D(He, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(q).keeping),
          () => dt(n(q).discarding)
        ]
      ), V("click", ye, () => y(_, "cancel")), V("click", ve, () => y(_, "keys")), V("click", ke, pe), V("click", Oe, () => y(_, "add")), x(j, K);
    };
    Z(at, (j) => {
      (n(l) || n(c)) && j(Xe);
    });
  }
  var We = m(at, 2);
  {
    var st = (j) => {
      {
        let K = /* @__PURE__ */ I(() => he(n(p).shot));
        wc(j, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(K);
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
      const K = /* @__PURE__ */ I(() => n(z).get(n(u)[n(d)].g));
      {
        let fe = /* @__PURE__ */ I(() => n(T).has(n(u)[n(d)].s));
        uh(j, {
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
          onclose: () => y(v, !1)
        });
      }
    };
    Z(Tt, (j) => {
      n(v) && n(u)[n(d)] && j(xt);
    });
  }
  var kt = m(Tt, 2);
  {
    var ot = (j) => {
      {
        let K = /* @__PURE__ */ I(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), fe = /* @__PURE__ */ I(() => n(P) ? `Add ${n(P)}` : "Finish");
        io(j, {
          get title() {
            return n(K);
          },
          get yes() {
            return n(fe);
          },
          onno: () => y(_, ""),
          onyes: async () => {
            y(_, ""), await ge, t.onadd();
          },
          children: (Pe, te) => {
            var we = yh(), Re = f(we);
            {
              var C = (ve) => {
                var ke = ql(), Oe = f(ke);
                B((He) => D(Oe, `${He ?? ""} will be copied into the library.`), [() => In(n(q).bytes)]), x(ve, ke);
              };
              Z(Re, (ve) => {
                n(P) && ve(C);
              });
            }
            var Q = m(Re, 2);
            {
              var Y = (ve) => {
                var ke = ql(), Oe = f(ke);
                B((He) => D(Oe, `The ${He ?? ""} discarded will be remembered as turned down.`), [() => dt(n(q).discarding)]), x(ve, ke);
              };
              Z(Q, (ve) => {
                n(q).discarding && ve(Y);
              });
            }
            var ae = m(Q, 2), Se = m(f(ae)), ye = f(Se);
            B(
              (ve) => {
                de(Se, "title", t.batch.source), D(ye, ve);
              },
              [() => Xs(t.batch.source)]
            ), x(Pe, we);
          },
          $$slots: { default: !0 }
        });
      }
    }, At = (j) => {
      io(j, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (K, fe) => {
          var Pe = xh();
          x(K, Pe);
        },
        $$slots: { default: !0 }
      });
    }, ut = (j) => {
      io(j, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(_, ""),
        onyes: () => y(_, ""),
        children: (K, fe) => {
          var Pe = Mh(), te = Je(Pe);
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
              var C = /* @__PURE__ */ I(() => ea(Re, 2));
              let Q = () => n(C)[0], Y = () => n(C)[1];
              var ae = Sh(), Se = Je(ae);
              ft(Se, 20, () => Q().split(" "), (ke) => ke, (ke, Oe) => {
                var He = kh(), Ge = f(He);
                B(() => D(Ge, Oe)), x(ke, He);
              });
              var ye = m(Se, 2), ve = f(ye);
              B(() => D(ve, Y())), x(we, ae);
            }
          ), x(K, Pe);
        },
        $$slots: { default: !0 }
      });
    };
    Z(kt, (j) => {
      n(_) === "add" ? j(ot) : n(_) === "cancel" ? j(At, 1) : n(_) === "keys" && j(ut, 2);
    });
  }
  B(() => {
    Be = Ot(Ze, "", Be, { "padding-top": `${n(O) + 30}px` }), be = Ot(tt, "", be, { height: `${n(N).height ?? ""}px` });
  }), Hd("y", () => n(S), (j) => y(S, j, !0)), pc("innerHeight", (j) => y(R, j, !0)), V("pointermove", tt, xe), Hr(tt, "clientWidth", (j) => y(k, j)), x(e, Ve), Et();
}
Lt(["click", "pointermove"]);
var Ah = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Rh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), zh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Ph = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Ch(e, t) {
  Mt(t, !0);
  let r = J(t, "error", 3, ""), a = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(void 0);
  async function u() {
    y(s, (await Hn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    y(o, !0), y(c, "");
    try {
      const h = (await Hn.pick()).path;
      h && (y(a, h, !0), await qr(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      y(c, h.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function g(h) {
    y(l, h, !0), y(c, ""), await t.onscan(h), y(l, "");
  }
  il(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var _ = Ph(), w = m(Je(_), 2);
      ft(
        w,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, W) => {
          var U = Ah(), se = m(f(U), 2), ne = f(se), De = f(ne), le = m(ne, 2), ge = f(le), X = m(se, 2), Ne = f(X);
          B(
            (pe, ce) => {
              U.disabled = !!n(l), de(U, "title", n(W).path), D(De, n(W).label || "Card"), D(ge, `${pe ?? ""} · ${ce ?? ""} on it`), D(Ne, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => Xs(n(W).path, 40),
              () => In(n(W).used)
            ]
          ), V("click", U, () => g(n(W).path)), x(P, U);
        },
        (P) => {
          var W = Rh(), U = f(W);
          B(() => D(U, n(s) ? "Put a card in and it will show up here." : "")), x(P, W);
        }
      );
      var p = m(w, 2), k = m(f(p), 2), S = f(k);
      Di(S);
      var R = m(S, 2), O = f(R), z = m(R, 2);
      let T;
      var N = f(z);
      pn(z, (P) => y(i, P), () => n(i));
      var H = m(p, 2);
      {
        var q = (P) => {
          var W = zh(), U = f(W);
          B(() => D(U, n(c) || r())), x(P, W);
        };
        Z(H, (P) => {
          (n(c) || r()) && P(q);
        });
      }
      B(
        (P, W) => {
          de(S, "title", n(a)), R.disabled = n(o), D(O, n(o) ? "Choosing…" : "Choose…"), T = Ue(z, 1, "menu", null, T, P), z.disabled = W, D(N, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Nt("submit", p, (P) => {
        P.preventDefault(), g(n(a));
      }), gc(S, () => n(a), (P) => y(a, P)), V("click", R, d), x(h, _);
    },
    $$slots: { default: !0 }
  }), Et();
}
Lt(["click"]);
var Lh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Oh = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Nh = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ih = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Fh = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Dh = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), jh = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Bh = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), qh = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Hh = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Yh(e, t) {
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
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(i) ? In(_) : dt(_), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), g = /* @__PURE__ */ I(() => n(d) > 0.05 ? af(n(l).left) : ""), h = /* @__PURE__ */ I(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), v = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    il(e, {
      get title() {
        return n(_);
      },
      children: (w, p) => {
        var k = Hh(), S = Je(k), R = f(S), O = m(S, 2);
        {
          var z = (T) => {
            var N = qh(), H = Je(N);
            Co(H, () => n(c), (pe) => {
              var ce = Lh();
              let Me;
              var $ = f(ce);
              let he;
              B(
                (_e) => {
                  Me = Ue(ce, 1, "track svelte-1p70u5a", null, Me, { unknown: t.running && !n(d) }), de(ce, "aria-label", r[n(o)[n(c)]]), de(ce, "aria-valuenow", _e), he = Ot($, "", he, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(pe, ce);
            });
            var q = m(H, 2), P = f(q), W = f(P), U = m(P, 2), se = f(U), ne = m(q, 2);
            ft(ne, 22, () => n(o), (pe) => pe, (pe, ce, Me) => {
              var $ = Nh();
              let he;
              var _e = f($), Ee = f(_e);
              {
                var Te = ($e) => {
                  var ze = Oh();
                  x($e, ze);
                };
                Z(Ee, ($e) => {
                  n(Me) < n(c) && $e(Te);
                });
              }
              var xe = m(_e);
              B(() => {
                de($, "aria-current", n(Me) === n(c) ? "step" : void 0), he = Ue($, 1, "svelte-1p70u5a", null, he, {
                  done: n(Me) < n(c),
                  now: n(Me) === n(c),
                  still: !t.running
                }), D(xe, ` ${r[ce] ?? ""}`);
              }), x(pe, $);
            });
            var De = m(ne, 2);
            {
              var le = (pe) => {
                var ce = Fh(), Me = f(ce), $ = f(Me), he = f($), _e = m($), Ee = f(_e), Te = m(Me, 2);
                ft(Te, 17, () => n(h), ([xe, $e]) => xe, (xe, $e) => {
                  var ze = /* @__PURE__ */ I(() => ea(n($e), 2));
                  let je = () => n(ze)[0], re = () => n(ze)[1];
                  var Ae = Ih(), Ve = f(Ae), et = f(Ve), Ze = m(Ve), Be = f(Ze);
                  B(
                    (tt) => {
                      Ue(Ae, 1, nl(je()), "svelte-1p70u5a"), D(et, tt), D(Be, re());
                    },
                    [
                      () => t.batch?.files ? dt(t.batch.counts[je()] ?? 0) : "–"
                    ]
                  ), x(xe, Ae);
                }), B(
                  (xe, $e) => {
                    D(he, xe), D(Ee, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? dt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${In(t.batch.bytes)}` : ""
                  ]
                ), x(pe, ce);
              };
              Z(De, (pe) => {
                n(s) || pe(le);
              });
            }
            var ge = m(De, 2);
            {
              var X = (pe) => {
                var ce = Dh(), Me = m(f(ce), 2);
                V("click", Me, function(...$) {
                  t.onstop?.apply(this, $);
                }), x(pe, ce);
              }, Ne = (pe) => {
                var ce = Bh(), Me = f(ce);
                let $;
                var he = f(Me), _e = m(Me, 2);
                {
                  var Ee = (xe) => {
                    var $e = jh();
                    V("click", $e, function(...ze) {
                      t.oncancel?.apply(this, ze);
                    }), x(xe, $e);
                  };
                  Z(_e, (xe) => {
                    n(s) || xe(Ee);
                  });
                }
                var Te = m(_e, 2);
                B(
                  (xe) => {
                    $ = Ue(Me, 1, "svelte-1p70u5a", null, $, xe), D(he, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), V("click", Te, function(...xe) {
                  t.oncontinue?.apply(this, xe);
                }), x(pe, ce);
              };
              Z(ge, (pe) => {
                t.running ? pe(X) : pe(Ne, -1);
              });
            }
            B(
              (pe) => {
                D(W, `${pe ?? ""} `), D(se, t.running ? n(g) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(T, N);
          };
          Z(O, (T) => {
            t.running !== "drop" && T(z);
          });
        }
        B(
          (T) => {
            de(S, "title", t.batch?.source), D(R, `${T ?? ""} `);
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
Lt(["click"]);
var Uh = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Kh = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Wh = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Gh(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(Pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), c = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      y(r, await Hn.status(), !0), y(a, "");
    } catch (w) {
      y(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await i();
    } catch (p) {
      await i(), y(a, p.message, !0);
    }
  }
  Ct(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = w ? `${w}…` : p ?? "Add photos";
  }), mn(() => {
    let w = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), w = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var g = Wn(), h = Je(g);
  {
    var v = (w) => {
      {
        let p = /* @__PURE__ */ I(() => n(r).error || n(a));
        Th(w, {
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
      var p = Wh(), k = Je(p);
      Ac(k, {});
      var S = m(k, 2), R = f(S);
      {
        var O = (q) => {
          var P = Uh(), W = f(P);
          B(() => D(W, n(a) || "Loading…")), x(q, P);
        }, z = (q) => {
          var P = Kh();
          x(q, P);
        }, T = (q) => {
          {
            let P = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Ch(q, {
              onscan: (W) => u(() => Hn.scan(W)),
              get error() {
                return n(P);
              }
            });
          }
        }, N = (q) => {
          Cf(q, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (q) => {
          {
            let P = /* @__PURE__ */ I(() => n(c) === "start" ? null : n(l)), W = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Yh(q, {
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
              oncontinue: () => u(() => n(c) === "adding" ? Hn.add() : Hn.scan()),
              oncancel: () => u(Hn.drop)
            });
          }
        };
        Z(R, (q) => {
          n(r) === null ? q(O) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? q(T, 2) : n(c) === "done" && !n(r).running ? q(N, 3) : q(H, -1) : q(z, 1);
        });
      }
      x(w, p);
    };
    Z(h, (w) => {
      n(c) === "review" && !n(r).running ? w(v) : w(_, -1);
    });
  }
  x(e, g), Et();
}
class Vh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = ji(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Xh = /\(.+\)/, Zh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Jh extends Vh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = Xh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Zh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => pd(s, "change", o)
    );
  }
}
const za = "G:\\photos", Hl = [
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
      value: t ? `${za}\\${t}\\${e.key}` : `${za}\\${e.key}`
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
function Rc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = za.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function fl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Qh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Yl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ds(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Yl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Yl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function $h(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function zc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && $h(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const ws = (e, t = yt, r = yt, a = yt, s = yt) => {
  var o = ev(), l = f(o), c = f(l), i = m(l, 2), u = f(i), d = f(u), g = m(u, 2), h = f(g);
  B(
    (v, _) => {
      Ue(l, 1, nl(t()), "svelte-1vgp6n7"), D(c, r()), D(d, v), D(h, _);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : In(s())
    ]
  ), x(e, o);
};
var ev = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), tv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function nv(e, t) {
  Mt(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const c = /* @__PURE__ */ I(() => a() === "loading");
  var i = tv(), u = f(i);
  let d;
  var g = m(f(u), 2), h = f(g);
  ws(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = m(h, 2);
  ws(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = m(u, 2), w = m(f(_), 2), p = f(w);
  let k;
  var S = f(p);
  ws(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  ws(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var O = m(p, 2), z = f(O), T = m(w, 2);
  let N;
  var H = f(T);
  {
    var q = (se) => {
      var ne = cn("This can take half a minute.");
      x(se, ne);
    }, P = (se) => {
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
      n(c) ? se(q) : o() ? se(P, 1) : a() ? se(W, 2) : se(U, -1);
    });
  }
  B(() => {
    d = Ue(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ue(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(c) }), O.disabled = n(c), D(z, n(c) ? "Counting…" : "Recount"), N = Ue(T, 1, "svelte-1vgp6n7", null, N, { stale: o() });
  }), V("click", O, function(...se) {
    t.onfiles?.apply(this, se);
  }), x(e, i), Et();
}
Lt(["click"]);
let Ul = "";
var rv = /* @__PURE__ */ A('<span class="badge"> </span>'), av = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), sv = /* @__PURE__ */ A('<button class="link">Clear</button>'), ov = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), lv = /* @__PURE__ */ A('<span class="n"> </span>'), iv = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), cv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), uv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), dv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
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
  }, c = (z) => {
    const [T, N] = [
      l[r()[z - 1]?.name],
      l[r()[z].name]
    ];
    return T !== void 0 && N !== void 0 && T !== N;
  };
  let i = /* @__PURE__ */ ee(Pt(Ul)), u = /* @__PURE__ */ ee("");
  const d = (z) => a()[z] ?? [], g = /* @__PURE__ */ I(() => r().find((z) => z.name === n(i)) ?? r().find((z) => d(z.name).length > 0) ?? r().find((z) => z.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ I(() => (n(g)?.options ?? []).filter((z) => n(h).every((T) => z.label.toLowerCase().includes(T))));
  function _(z) {
    y(i, Ul = z, !0), y(u, "");
  }
  function w(z) {
    z.key !== "Escape" || !n(u) || (z.preventDefault(), z.stopPropagation(), y(u, ""));
  }
  function p(z) {
    const T = d(n(g).name);
    s()(n(g).name, T.includes(z) ? T.filter((N) => N !== z) : [...T, z]);
  }
  var k = dv(), S = f(k);
  ft(S, 23, r, (z) => z.name, (z, T, N, H) => {
    const q = /* @__PURE__ */ I(() => d(n(T).name).length);
    var P = av();
    let W;
    var U = f(P), se = f(U), ne = m(U, 2);
    {
      var De = (le) => {
        var ge = rv(), X = f(ge);
        B(() => D(X, n(q))), x(le, ge);
      };
      Z(ne, (le) => {
        n(q) && le(De);
      });
    }
    B(
      (le) => {
        W = Ue(P, 1, "item kind svelte-19tg5h7", null, W, le), de(P, "aria-selected", n(T) === n(g)), de(P, "data-current", n(T) === n(g)), D(se, n(T).title);
      },
      [
        () => ({
          here: n(T) === n(g),
          starts: c(n(N))
        })
      ]
    ), V("click", P, () => _(n(T).name)), x(z, P);
  });
  var R = m(S, 2);
  {
    var O = (z) => {
      var T = uv(), N = f(T), H = f(N), q = f(H), P = m(H, 2);
      {
        var W = (le) => {
          var ge = sv();
          V("click", ge, () => s()(n(g).name, [])), x(le, ge);
        }, U = /* @__PURE__ */ I(() => d(n(g).name).length);
        Z(P, (le) => {
          n(U) && le(W);
        });
      }
      var se = m(N, 2);
      {
        var ne = (le) => {
          var ge = ov();
          B(() => de(ge, "aria-label", `Search ${n(g).title ?? ""}`)), V("keydown", ge, w), gc(ge, () => n(u), (X) => y(u, X)), x(le, ge);
        };
        Z(se, (le) => {
          n(g).options.length > o && le(ne);
        });
      }
      var De = m(se, 2);
      ft(
        De,
        21,
        () => n(v),
        (le) => le.value,
        (le, ge) => {
          const X = /* @__PURE__ */ I(() => d(n(g).name).includes(n(ge).value));
          var Ne = iv();
          let pe;
          var ce = m(f(Ne), 2), Me = f(ce), $ = m(ce, 2);
          {
            var he = (_e) => {
              var Ee = lv(), Te = f(Ee);
              B((xe) => D(Te, xe), [() => dt(n(ge).count)]), x(_e, Ee);
            };
            Z($, (_e) => {
              n(ge).count !== null && _e(he);
            });
          }
          B(() => {
            pe = Ue(Ne, 1, "item", null, pe, { on: n(X) }), de(Ne, "aria-checked", n(X)), de(Ne, "title", n(ge).label), D(Me, n(ge).label);
          }), V("click", Ne, () => p(n(ge).value)), x(le, Ne);
        },
        (le) => {
          var ge = cv(), X = f(ge);
          B((Ne) => D(X, Ne), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(le, ge);
        }
      ), B(() => {
        de(T, "aria-label", n(g).title), D(q, n(g).title);
      }), x(z, T);
    };
    Z(R, (z) => {
      n(g) && z(O);
    });
  }
  x(e, k), Et();
}
Lt(["click", "keydown"]);
function Cc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function Lc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
var fv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ys(e, t) {
  Mt(t, !0);
  let r = J(t, "left", 3, 0), a = /* @__PURE__ */ ee(null);
  mn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = fv();
  let o;
  var l = f(s);
  ds(l, () => t.children), pn(s, (c) => y(a, c), () => n(a)), Xt(s, (c) => Zt?.(c)), B(() => {
    de(s, "aria-label", t.label), o = Ot(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...c) {
    cl?.apply(this, c);
  }), sr(1, s, () => Is, () => ({ duration: 180 })), sr(2, s, () => Is, () => ({ duration: 110 })), x(e, s), Et();
}
Lt(["keydown"]);
var hv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), vv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), gv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), pv = /* @__PURE__ */ A("<!> <!>", 1), mv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), _v = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Oc(e, t) {
  Mt(t, !0);
  let r = J(t, "offered", 3, null), a = J(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(t, "none", 3, !1), o = J(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), c = /* @__PURE__ */ I(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ ee(null);
  function u(R) {
    const O = { ...t.stacking, ...R };
    a().photos > 0 ? y(i, O, !0) : o()(O);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var g = _v(), h = f(g), v = m(f(h), 2);
  let _;
  var w = m(h, 2);
  {
    var p = (R) => {
      var O = pv(), z = Je(O);
      {
        var T = (q) => {
          var P = vv(), W = m(f(P), 2);
          ft(W, 21, () => n(l), (U) => U.value, (U, se) => {
            var ne = hv();
            let De;
            var le = f(ne);
            B(() => {
              De = Ue(ne, 1, "segment", null, De, { on: n(se).value === n(c) }), de(ne, "aria-checked", n(se).value === n(c)), D(le, n(se).label);
            }), V("click", ne, () => d(n(se).value)), x(U, ne);
          }), x(q, P);
        };
        Z(z, (q) => {
          n(l).length && q(T);
        });
      }
      var N = m(z, 2);
      {
        var H = (q) => {
          var P = gv();
          x(q, P);
        };
        Z(N, (q) => {
          s() && q(H);
        });
      }
      x(R, O);
    };
    Z(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var O = mv(), z = f(O), T = f(z), N = m(z, 2), H = f(N), q = m(H, 2);
      B(
        (P) => D(T, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), V("click", H, () => y(i, null)), V("click", q, () => {
        const P = n(i);
        y(i, null), o()(P);
      }), x(R, O);
    };
    Z(k, (R) => {
      n(i) && R(S);
    });
  }
  B(() => {
    de(h, "aria-checked", t.stacking.on), _ = Ue(v, 1, "switch", null, _, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), x(e, g), Et();
}
Lt(["click"]);
const Ht = 4, or = 220, Nc = 340 / or, js = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Kl = 384, bv = 0.9;
function wv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= Kl ? !1 : Math.max(t, r) * a >= Kl * bv;
}
const yv = 3;
function Zs(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (js[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function la(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function xv(e, t, r, a, s, o, l = or) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, g = 1 / 0;
    for (; i < e.length && (u += la(e[i]), d += la(e[i]) * Zs(o, e[i]), i++, g = (r - Ht * (i - c - 1) + d) / u, !(g <= l)); )
      ;
    if (g > l && !a) break;
    s(c, i, Math.round(g > l * Nc ? l : g)), c = i;
  }
  return c;
}
const hl = 28, Ho = 34, kv = 24, Sv = 160 / or, Ic = 300 / or, Mv = (e, t) => Math.min(t * Sv, e * 0.3), Ev = 4, Wl = 64, Js = 8;
function rr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Js && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Gl = 2 ** 20;
function Tv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(la(e[i]) * Gl) / Gl;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Zs(a, e[i]), c.push(rr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const g = Ht * (u - i - 1) + (hl - Ht) * (d - 1);
      return (r - g + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function Av(e, t) {
  return e > t * Ic ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Vl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + Av(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function Rv(e, t, r, a, s, o, l, c = or) {
  const i = a ? e.length : e.length - Js, u = (w, p, k) => {
    const S = k > c * Ic;
    s(w, p, Math.round(S ? c : k), S);
  }, d = Mv(r, c), { day: g, wide: h, fill: v } = Tv(e, t, r, o, l);
  let _ = t;
  for (; _ < i; ) {
    const w = [];
    let p = _, k = !0;
    for (; p < i && p - _ < Wl; ) {
      const z = g(p), T = p > 0 && (p > t ? g(p - 1) : rr(e, p - 1, l)) === z;
      let N = p + 1;
      for (; N < i && g(N) === z; ) N++;
      if (T || v(p, N, 1) < d) break;
      if (N === i && !a) {
        k = !1;
        break;
      }
      w.push({ from: p, to: N }), p = N;
    }
    if (w.length) {
      if (!k || p === i && !a) return _;
      const z = Vl(w.length, d, c, (T, N) => v(w[T].from, w[N - 1].to, N - T));
      p - _ >= Wl && p < i && z.length > 2 && (z.length -= 2);
      for (const T of z) u(w[T.from].from, w[T.to - 1].to, T.height);
      _ = w[z[z.length - 1].to - 1].to;
      continue;
    }
    if (!k) return _;
    const S = g(_);
    let R = _ + 1;
    for (; R < i && g(R) === S; ) R++;
    for (; h(_, R) * c > r * Ev; ) {
      let z = _ + 1;
      for (; z < R && v(_, z, 1) > c; ) z++;
      u(_, z, v(_, z, 1)), _ = z;
    }
    if (R === i && !a) return _;
    const O = _;
    for (const z of Vl(R - O, d, c, (T, N) => v(O + T, O + N, 1)))
      u(O + z.from, O + z.to, z.height);
    _ = R;
  }
  return _;
}
const Bs = 28, Fc = 14;
function zv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Js;
  let u = t;
  for (; u < i; ) {
    let d = u, g = 0, h = r + Ht, v = 1 / 0;
    for (; d < i; ) {
      const w = la(e[d]);
      if (g += w, h += w * Zs(o, e[d]) - Ht, (d === 0 || rr(e, d, l) !== rr(e, d - 1, l)) && (h -= Bs + Ht + (d > u ? Fc : 0)), d++, v = h / g, v <= c) break;
    }
    if (v > c && !a) break;
    const _ = v > c * Nc;
    s(u, d, Math.round(_ ? c : v), _), u = d;
  }
  return u;
}
function Yo(e, t, r, a, s, o, l = null, c = !1, i = or) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Ht : 0;
  const g = (h, v, _, w = !1) => {
    const p = [];
    for (let S = h; l && S < v; S++) {
      const R = rr(t, S, l), O = S > 0 ? rr(t, S - 1, l) : void 0;
      R !== O && p.push({ at: S, day: R, month: O === void 0 || R?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = p.length && !c ? Ho + (h > 0 ? kv : 0) : 0;
    e.push({ top: d + k, height: _, from: h, to: v, lead: k, loose: w, days: p, beside: c }), d += k + _ + Ht;
  };
  return l ? (c ? zv : Rv)(t, r, a, s, g, o, l, i) : xv(t, r, a, s, g, o, i);
}
function Yr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Bs + Ht + (l > e.from ? Fc : 0) : l > e.from && (o += hl - Ht));
    const c = Zs(a, t[l]), i = Math.round(la(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Ht;
  }
  return s;
}
function uo(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Yr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Ht - Bs;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Bs, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - hl / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - Ho, height: Ho };
  });
}
function Pv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Uo(e, t) {
  return js[e] ? Pv(t, js[e].steps.length) : [];
}
function Dc(e, t, r, a) {
  const { steps: s, lean: o } = js[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, g = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: g(c), open: g(c + yv * (u + 1) / t) };
  });
}
function fo(e, t, r, a, s) {
  const o = xn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Yr(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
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
const Pa = [95, 125, 165, or, 290, 380], vl = Pa.flatMap((e, t) => t ? [Math.round(Math.sqrt(Pa[t - 1] * e)), e] : [e]);
function Sa(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return vl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const ss = Pa[0], gl = Pa[Pa.length - 1], jc = "photos.zoom";
function ns(e, t, r = Pa) {
  const a = Sa(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Bc(e) {
  return 100 * Math.log(e / ss) / Math.log(gl / ss);
}
function qc(e) {
  return Math.round(ss * (gl / ss) ** (e / 100));
}
function Cv() {
  const e = Number(localStorage.getItem(jc));
  return e >= ss && e <= gl ? e : or;
}
function Lv(e) {
  return localStorage.setItem(jc, String(e)), e;
}
var Ov = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Nv = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Xl(e, t) {
  Mt(t, !0);
  const r = (g, h = yt, v = yt, _ = yt, w = yt, p = yt, k = yt, S = yt, R = yt) => {
    const O = /* @__PURE__ */ I(() => ns(t.size, h()));
    var z = Ov(), T = f(z), N = f(T);
    B(() => {
      de(z, "title", _()), de(z, "aria-label", v()), de(z, "aria-disabled", n(O) === null), de(N, "x", w()), de(N, "y", p()), de(N, "width", k()), de(N, "height", S()), de(N, "rx", R());
    }), V("click", z, () => n(O) !== null && t.onzoom(n(O))), x(g, z);
  }, a = /* @__PURE__ */ I(() => Bc(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const v = ns(t.size, h, vl);
    v !== null && t.onzoom(v);
  }
  var o = Nv(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var c = m(l, 2);
  let i;
  var u = m(f(c), 6), d = m(c, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (g) => {
      i = Ot(c, "", i, { "--at": n(a) / 100 }), de(u, "aria-valuetext", `${g ?? ""} pixels tall`), Fr(u, n(a));
    },
    [() => Sa(t.size)]
  ), V("keydown", u, s), V("input", u, (g) => t.onzoom(qc(g.currentTarget.valueAsNumber))), x(e, o), Et();
}
Lt(["click", "keydown", "input"]);
var Iv = /* @__PURE__ */ A('<span class="badge"> </span>'), Fv = /* @__PURE__ */ A("Filters<!>", 1), Dv = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), jv = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Bv = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), qv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Hv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Yv = /* @__PURE__ */ A("<div><!> <!></div>"), Uv = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Kv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Wv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Gv = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Vv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Xv = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Zv = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Jv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Qv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), $v = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), eg = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), tg = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ng = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), rg = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function ag(e, t) {
  Mt(t, !0);
  const r = (Y, ae = yt, Se) => {
    let ye = /* @__PURE__ */ ls(() => Vo(Se?.(), !1));
    var ve = Dv();
    let ke;
    var Oe = f(ve);
    {
      var He = (Ye) => {
        var it = cn();
        B(() => D(it, n(Me))), x(Ye, it);
      }, Ge = (Ye) => {
        var it = Fv(), mt = m(Je(it));
        {
          var St = (Rt) => {
            var qt = Iv(), Jt = f(qt);
            B(() => D(Jt, n($))), x(Rt, qt);
          };
          Z(mt, (Rt) => {
            n($) && Rt(St);
          });
        }
        x(Ye, it);
      }, Qe = (Ye) => {
        var it = cn();
        B(() => D(it, c().on ? "Stacks" : "Stacks off")), x(Ye, it);
      };
      Z(Oe, (Ye) => {
        ae() === "sort" ? Ye(He) : ae() === "filters" ? Ye(Ge, 1) : Ye(Qe, -1);
      });
    }
    B(() => {
      ke = Ue(ve, 1, "menu svelte-zne36e", null, ke, { open: n(ne) === ae(), on: n(ye) }), de(ve, "aria-expanded", n(ne) === ae());
    }), V("click", ve, (Ye) => je(ae(), Ye)), x(Y, ve);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), i = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), g = J(t, "loading", 3, !1), h = J(t, "day", 3, null), v = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), k = J(t, "ondates", 3, () => {
  }), S = J(t, "onstack", 3, () => {
  }), R = J(t, "onzoom", 3, () => {
  }), O = J(t, "onclear", 3, () => {
  }), z = J(t, "onday", 3, () => {
  }), T = J(t, "onleaveday", 3, () => {
  }), N = J(t, "onselecting", 3, () => {
  }), H = J(t, "oncopy", 3, () => {
  }), q = J(t, "ondeselect", 3, () => {
  }), P = J(t, "onstackthese", 3, null), W = J(t, "fixing", 3, !1), U = J(t, "ontriage", 3, () => {
  }), se = J(t, "onsignout", 3, null), ne = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), De = /* @__PURE__ */ ee(null), le = /* @__PURE__ */ ee(0), ge = /* @__PURE__ */ ee(null);
  const X = /* @__PURE__ */ I(() => u() ?? i()), Ne = /* @__PURE__ */ I(() => c().on ? d() ?? 0 : 0), pe = /* @__PURE__ */ I(() => Cc(a(), s())), ce = /* @__PURE__ */ I(() => a()?.sorts ?? []), Me = /* @__PURE__ */ I(() => n(ce).find((Y) => Y.value === o())?.label ?? o()), $ = /* @__PURE__ */ I(() => Object.values(s()).reduce((Y, ae) => Y + ae.length, 0)), he = /* @__PURE__ */ I(() => Lc(n(pe), s()));
  function _e(Y) {
    w()(Y.dimension, s()[Y.dimension].filter((ae) => ae !== Y.value));
  }
  let Ee = /* @__PURE__ */ ee(!1);
  const Te = /* @__PURE__ */ I(() => n(ne) === "filters" ? n(Ee) : n(he).length > 0), xe = { sort: 216, filters: 540, stacks: 304, more: 176 }, $e = /* @__PURE__ */ I(() => Math.min(xe[n(ne)] ?? 0, n(le))), ze = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(ge)?.offsetLeft ?? 0) - 13, n(le) - n($e))));
  function je(Y, ae) {
    y(ge, ae.currentTarget, !0), y(Ee, n(he).length > 0), y(ne, n(ne) === Y ? "" : Y, !0);
  }
  function re() {
    y(ne, ""), n(ge)?.focus({ preventScroll: !0 });
  }
  function Ae(Y) {
    Y.key === "Escape" && n(ne) && re();
  }
  function Ve(Y) {
    n(ne) && !Y.target.closest(".popover, [aria-haspopup]") && y(ne, "");
  }
  function et(Y) {
    n(ne) && !Y.target.closest(".popover, [aria-haspopup]") && y(ne, "");
  }
  Ct(() => {
    h()?.day, y(ne, "");
  }), mn(() => {
    const Y = new ResizeObserver(([ae]) => {
      const Se = Math.round(ae.borderBoxSize?.[0]?.blockSize ?? ae.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Se + "px");
    });
    return Y.observe(n(De)), () => {
      Y.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ze = rg();
  Nt("keydown", nn, Ae), Nt("pointerdown", nn, Ve), Nt("focusin", nn, et);
  var Be = Je(Ze), tt = f(Be), be = f(tt);
  let Ie;
  var qe = f(be), at = f(qe), Xe = f(at), We = m(at, 2), st = f(We), Tt = m(We, 2);
  {
    var xt = (Y) => {
      var ae = jv(), Se = m(Je(ae), 2), ye = f(Se), ve = m(Se, 2), ke = f(ve);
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
  var kt = m(tt, 2), ot = f(kt);
  let At;
  var ut = f(ot);
  {
    var j = (Y) => {
      var ae = Bv(), Se = Je(ae), ye = f(Se), ve = m(Se, 2), ke = f(ve), Oe = m(ke, 2), He = f(Oe), Ge = m(Oe, 2), Qe = m(ve, 2), Ye = f(Qe);
      r(Ye, () => "stacks", () => !c().on);
      var it = m(Ye, 2);
      Xl(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = m(it, 2);
      qo(mt, {}), B(
        (St, Rt, qt) => {
          de(ke, "title", St), ke.disabled = !h().previous, D(He, Rt), de(Ge, "title", qt), Ge.disabled = !h().next;
        },
        [
          () => h().previous ? Rr(h().previous) : "No earlier photos",
          () => Rr(h().day),
          () => h().next ? Rr(h().next) : "No later photos"
        ]
      ), V("click", ye, () => T()()), V("click", ke, () => z()(h().previous)), V("click", Ge, () => z()(h().next)), x(Y, ae);
    }, K = (Y) => {
      var ae = Uv(), Se = Je(ae), ye = f(Se);
      r(ye, () => "sort");
      var ve = m(ye, 2);
      r(ve, () => "filters", () => n($) > 0);
      var ke = m(ve, 2);
      r(ke, () => "stacks", () => !c().on);
      var Oe = m(ke, 2);
      let He;
      var Ge = m(Oe, 2);
      {
        var Qe = (qt) => {
          var Jt = Yv();
          let Yt;
          var me = f(Jt);
          ft(me, 17, () => n(he), (ue) => ue.dimension + " " + ue.value, (ue, Fe) => {
            var Ke = qv(), gt = f(Ke), Gt = f(gt);
            B(() => {
              de(Ke, "title", `${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), de(Ke, "aria-label", `Remove ${n(Fe).title ?? ""}: ${n(Fe).label ?? ""}`), D(Gt, n(Fe).label);
            }), V("click", Ke, () => _e(n(Fe))), x(ue, Ke);
          });
          var It = m(me, 2);
          {
            var rn = (ue) => {
              var Fe = Hv();
              V("click", Fe, () => O()()), x(ue, Fe);
            };
            Z(It, (ue) => {
              n(he).length > 1 && ue(rn);
            });
          }
          B(() => Yt = Ue(Jt, 1, "chips svelte-zne36e", null, Yt, { waiting: !n(Te) })), x(qt, Jt);
        };
        Z(Ge, (qt) => {
          (n(he).length || n(Te)) && qt(Qe);
        });
      }
      var Ye = m(Se, 2), it = f(Ye);
      Xl(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var mt = m(it, 2);
      qo(mt, {});
      var St = m(mt, 2);
      let Rt;
      B(() => {
        He = Ue(Oe, 1, "menu svelte-zne36e", null, He, { on: v() }), de(Oe, "aria-checked", v()), Rt = Ue(St, 1, "menu round svelte-zne36e", null, Rt, { open: n(ne) === "more" }), de(St, "aria-expanded", n(ne) === "more");
      }), V("click", Oe, () => N()(!v())), V("click", St, (qt) => je("more", qt)), x(Y, ae);
    };
    Z(ut, (Y) => {
      h() ? Y(j) : Y(K, -1);
    });
  }
  Xt(ot, (Y) => Zt?.(Y));
  var fe = m(ot, 2);
  {
    var Pe = (Y) => {
      ys(Y, {
        label: "Sort",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          var ye = Vv(), ve = Je(ye);
          ft(ve, 23, () => n(ce), (He) => He.value, (He, Ge, Qe) => {
            var Ye = Kv();
            let it;
            var mt = f(Ye), St = f(mt);
            B(() => {
              it = Ue(Ye, 1, "item svelte-zne36e", null, it, {
                pair: n(Qe) > 0 && n(Qe) % 2 === 0,
                on: n(Ge).value === o()
              }), de(Ye, "aria-checked", n(Ge).value === o()), de(Ye, "data-current", n(Ge).value === o()), D(St, n(Ge).label);
            }), V("click", Ye, () => {
              p()(n(Ge).value), re();
            }), x(He, Ye);
          });
          var ke = m(ve, 2);
          {
            var Oe = (He) => {
              var Ge = Gv(), Qe = m(f(Ge), 2);
              ft(Qe, 21, () => ol, (Ye) => Ye.value, (Ye, it) => {
                var mt = Wv();
                let St;
                var Rt = f(mt);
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
      ys(Y, {
        label: "Filters",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          Pc(ae, {
            get dimensions() {
              return n(pe);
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
    }, we = (Y) => {
      ys(Y, {
        label: "Stacks",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          {
            let ye = /* @__PURE__ */ I(() => a()?.stacking), ve = /* @__PURE__ */ I(() => !g() && i() !== null && i() === u());
            Oc(ae, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(ye);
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
    }, Re = (Y) => {
      ys(Y, {
        label: "More",
        get left() {
          return n(ze);
        },
        get width() {
          return n($e);
        },
        children: (ae, Se) => {
          var ye = Jv(), ve = f(ye);
          {
            var ke = (He) => {
              var Ge = Xv();
              V("click", Ge, () => se()()), x(He, Ge);
            }, Oe = (He) => {
              var Ge = Zv(), Qe = Je(Ge), Ye = m(Qe, 2);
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
  pn(Be, (Y) => y(De, Y), () => n(De));
  var C = m(Be, 2);
  {
    var Q = (Y) => {
      var ae = ng(), Se = f(ae);
      {
        var ye = (ke) => {
          var Oe = eg(), He = Je(Oe), Ge = f(He), Qe = f(Ge), Ye = m(Ge, 2), it = f(Ye), mt = m(Ye, 2);
          {
            var St = (me) => {
              var It = Qv(), rn = m(Je(It), 2), ue = f(rn), Fe = m(rn, 2), Ke = f(Fe);
              B(
                (gt) => {
                  D(ue, gt), D(Ke, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(_().stacks)]
              ), x(me, It);
            };
            Z(mt, (me) => {
              _().stacks && me(St);
            });
          }
          var Rt = m(He, 2);
          {
            var qt = (me) => {
              var It = $v();
              B(() => It.disabled = W()), V("click", It, () => P()()), x(me, It);
            };
            Z(Rt, (me) => {
              P() && me(qt);
            });
          }
          var Jt = m(Rt, 2), Yt = m(Jt, 2);
          B(
            (me) => {
              D(Qe, me), D(it, _().photos === 1 ? "photo" : "photos");
            },
            [() => dt(_().photos)]
          ), V("click", Jt, () => H()()), V("click", Yt, () => q()()), x(ke, Oe);
        }, ve = (ke) => {
          var Oe = tg(), He = m(Je(Oe), 2);
          V("click", He, () => N()(!1)), x(ke, Oe);
        };
        Z(Se, (ke) => {
          _().photos ? ke(ye) : ke(ve, -1);
        });
      }
      Xt(ae, (ke) => Zt?.(ke)), sr(1, ae, () => Fs, () => ({ duration: 180 })), sr(2, ae, () => Fs, () => ({ duration: 120 })), x(Y, ae);
    };
    Z(C, (Y) => {
      v() && !h() && Y(Q);
    });
  }
  B(
    (Y) => {
      Ie = Ue(be, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: c().on, loading: g() }), de(be, "aria-busy", g()), D(Xe, Y), D(st, n(X) === 1 ? "photo" : "photos"), At = Ue(ot, 1, "glass lifts bar svelte-zne36e", null, At, { chipped: n(Te) });
    },
    [() => n(X) === null ? "…" : dt(n(X))]
  ), Hr(kt, "clientWidth", (Y) => y(le, Y)), x(e, Ze), Et();
}
Lt(["click"]);
function sg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function og(e, { delay: t = 0, duration: r = 400, easing: a = sg, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, c = s === "y" ? "height" : "width", i = parseFloat(o[c]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), v = parseFloat(o[`margin${d[0]}`]), _ = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${c}: ${k * i}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * v}px;margin-${u[1]}: ${k * _}px;border-${u[0]}-width: ${k * w}px;border-${u[1]}-width: ${k * p}px;min-${c}: 0`
  };
}
var lg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function qs(e, t) {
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
  var a = lg(), s = f(a);
  B(() => de(s, "d", r[t.name])), x(e, a);
}
var ig = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function xs(e, t) {
  Mt(t, !0);
  let r = J(t, "slim", 3, !1), a = /* @__PURE__ */ ee(null);
  mn(() => n(a).focus({ preventScroll: !0 }));
  function s(i, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return i.style.transformOrigin = `${t.from - i.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (g) => {
        const h = (1 - g) ** 3;
        return `opacity: ${Math.min(1, g * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = ig();
  let l;
  var c = f(o);
  ds(c, () => t.children), pn(o, (i) => y(a, i), () => n(a)), Xt(o, (i) => Zt?.(i)), B(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), de(o, "aria-label", t.label);
  }), V("keydown", o, function(...i) {
    cl?.apply(this, i);
  }), sr(1, o, () => s, () => ({ duration: 240 })), sr(2, o, () => s, () => ({ duration: 120 })), x(e, o), Et();
}
Lt(["keydown"]);
var cg = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function ug(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(!1);
  const a = /* @__PURE__ */ I(() => Bc(t.size) / 100);
  function s(w) {
    const p = ns(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = cg();
  let c, i;
  var u = f(l), d = f(u);
  qs(d, { name: "smaller" });
  var g = m(u, 2), h = m(f(g), 4), v = m(g, 2), _ = f(v);
  qs(_, { name: "larger" }), B(
    (w, p) => {
      c = Ue(l, 1, "zoom svelte-ta6yz", null, c, { held: n(r) }), i = Ot(l, "", i, { "--at": n(a) }), u.disabled = w, de(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), Fr(h, n(a) * 100), v.disabled = p;
    },
    [
      () => ns(t.size, -1) === null,
      () => ns(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (w) => t.onzoom(qc(w.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => y(r, !0)), V("pointerup", h, () => y(r, !1)), Nt("pointercancel", h, () => y(r, !1)), V("change", h, () => y(r, !1)), V("click", v, () => s(1)), x(e, l), Et();
}
Lt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const pa = (e, t = yt, r = yt, a = yt, s) => {
  let o = /* @__PURE__ */ ls(() => Vo(s?.(), !1));
  var l = hg(), c = f(l);
  qs(c, {
    get name() {
      return t();
    }
  }), B(() => {
    de(l, "aria-label", r()), l.disabled = n(o);
  }), V("click", l, function(...i) {
    a()?.apply(this, i);
  }), x(e, l);
}, Zl = (e, t = yt, r = yt, a = yt, s = yt) => {
  var o = pg();
  ft(o, 21, r, (l) => l.value, (l, c) => {
    var i = gg();
    let u;
    var d = f(i);
    B(() => {
      u = Ue(i, 1, "segment svelte-cmxzsd", null, u, { on: n(c).value === a() }), de(i, "aria-checked", n(c).value === a()), D(d, n(c).label);
    }), V("click", i, () => s()(n(c).value)), x(l, i);
  }), B(() => de(o, "aria-label", t())), x(e, o);
};
var dg = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), fg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), hg = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), vg = /* @__PURE__ */ A("<!> <!> <!>", 1), gg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), pg = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), mg = /* @__PURE__ */ A('<button class="out svelte-cmxzsd">Sign out</button>'), _g = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), bg = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), wg = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), yg = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), xg = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), kg = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), Sg = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Mg = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Jl = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), Eg = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Tg = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Ag = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Rg = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), zg = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Pg = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Cg = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), Lg = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Og(e, t) {
  Mt(t, !0);
  const r = (te, we = yt, Re = yt, C = yt, Q) => {
    let Y = /* @__PURE__ */ ls(() => Vo(Q?.(), 0));
    var ae = fg();
    let Se;
    var ye = f(ae);
    qs(ye, {
      get name() {
        return Re();
      }
    });
    var ve = m(ye, 2);
    {
      var ke = (Oe) => {
        var He = dg(), Ge = f(He);
        B(() => D(Ge, n(Y))), x(Oe, He);
      };
      Z(ve, (Oe) => {
        n(Y) && Oe(ke);
      });
    }
    B(() => {
      Se = Ue(ae, 1, "tool svelte-cmxzsd", null, Se, { on: n(se) === we() }), de(ae, "aria-label", C()), de(ae, "aria-expanded", n(se) === we());
    }), V("click", ae, (Oe) => ze(we(), Oe)), x(te, ae);
  }, a = (te) => {
    var we = vg(), Re = Je(we);
    r(Re, () => "stacks", () => "stacks", () => "Stacks");
    var C = m(Re, 2);
    r(C, () => "zoom", () => "zoom", () => "Zoom");
    var Q = m(C, 2);
    pa(Q, () => n(ge) === "dark" ? "sun" : "moon", () => n(ge) === "dark" ? "White background" : "Black background", () => () => y(ge, dl(n(ge) === "dark" ? "light" : "dark"), !0)), x(te, we);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), c = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), g = J(t, "stacked", 3, null), h = J(t, "loading", 3, !1), v = J(t, "day", 3, null), _ = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), k = J(t, "onsort", 3, () => {
  }), S = J(t, "ondates", 3, () => {
  }), R = J(t, "onstack", 3, () => {
  }), O = J(t, "onzoom", 3, () => {
  }), z = J(t, "onclear", 3, () => {
  }), T = J(t, "onday", 3, () => {
  }), N = J(t, "onleaveday", 3, () => {
  }), H = J(t, "onselecting", 3, () => {
  }), q = J(t, "oncopy", 3, () => {
  }), P = J(t, "onstackthese", 3, null), W = J(t, "fixing", 3, !1), U = J(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), se = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), ne = /* @__PURE__ */ ee(0), De = null, le = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(Pt(ul()));
  const X = /* @__PURE__ */ I(() => d() ?? u()), Ne = /* @__PURE__ */ I(() => i().on ? g() ?? 0 : 0), pe = /* @__PURE__ */ I(() => Cc(s(), o())), ce = /* @__PURE__ */ I(() => Lc(n(pe), o())), Me = /* @__PURE__ */ I(() => _() && !v()), $ = (te, we) => `${dt(te)} ${te === 1 ? we : we + "s"}`, he = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, _e = /* @__PURE__ */ I(() => s()?.sorts ?? []), Ee = /* @__PURE__ */ I(() => n(_e).flatMap((te, we) => we % 2 ? [] : [
    {
      name: he[te.value] ?? te.label,
      ways: n(_e).slice(we, we + 2)
    }
  ])), Te = /* @__PURE__ */ I(() => n(Ee).find(({ ways: te }) => te.some((we) => we.value === l()))), xe = /* @__PURE__ */ I(() => n(_e).find((te) => te.value === l())?.label ?? "");
  function $e(te) {
    p()(te.dimension, o()[te.dimension].filter((we) => we !== te.value));
  }
  function ze(te, we) {
    De = we.currentTarget;
    const { left: Re, width: C } = De.getBoundingClientRect();
    y(ne, Re + C / 2), y(se, n(se) === te ? "" : te, !0);
  }
  function je(te) {
    te.key !== "Escape" || !n(se) || (y(se, ""), De?.focus({ preventScroll: !0 }));
  }
  function re(te) {
    !n(se) || te.target.closest(".popover, .pill") || (te.preventDefault(), te.stopPropagation(), y(se, ""));
  }
  Ct(() => {
    v()?.day, n(Me), y(se, "");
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
    for (const [Re, C] of Object.entries(Ae)) te.setProperty(Re, C);
    return () => {
      we.disconnect();
      for (const Re in Ae) te.removeProperty(Re);
    };
  });
  var Ve = Lg();
  Nt("keydown", nn, je), Nt("click", nn, re, !0);
  var et = Je(Ve), Ze = f(et);
  let Be;
  var tt = f(Ze), be = m(Ze, 2), Ie = f(be), qe = m(be, 2);
  {
    var at = (te) => {
      var we = mg();
      V("click", we, () => U()()), x(te, we);
    };
    Z(qe, (te) => {
      U() && !v() && te(at);
    });
  }
  var Xe = m(qe, 2);
  {
    var We = (te) => {
      var we = bg();
      ft(we, 21, () => n(ce), (Re) => Re.dimension + " " + Re.value, (Re, C) => {
        var Q = _g(), Y = f(Q), ae = f(Y);
        B(() => {
          de(Q, "aria-label", `Remove ${n(C).title ?? ""}: ${n(C).label ?? ""}`), D(ae, n(C).label);
        }), V("click", Q, () => $e(n(C))), x(Re, Q);
      }), x(te, we);
    };
    Z(Xe, (te) => {
      n(ce).length && !v() && te(We);
    });
  }
  pn(et, (te) => y(le, te), () => n(le));
  var st = m(et, 2);
  let Tt;
  var xt = f(st);
  {
    var kt = (te) => {
      var we = Mg(), Re = Je(we);
      pa(Re, () => "close", () => "Stop selecting", () => () => H()(!1));
      var C = m(Re, 2), Q = f(C);
      {
        var Y = (ve) => {
          var ke = yg(), Oe = Je(ke), He = f(Oe), Ge = m(Oe, 2);
          {
            var Qe = (Ye) => {
              var it = wg(), mt = f(it);
              B((St) => D(mt, St), [() => $(w().stacks, "stack")]), x(Ye, it);
            };
            Z(Ge, (Ye) => {
              w().stacks && Ye(Qe);
            });
          }
          B((Ye) => D(He, Ye), [() => $(w().photos, "photo")]), x(ve, ke);
        }, ae = (ve) => {
          var ke = xg();
          x(ve, ke);
        };
        Z(Q, (ve) => {
          w().photos ? ve(Y) : ve(ae, -1);
        });
      }
      var Se = m(C, 2);
      {
        var ye = (ve) => {
          var ke = Sg(), Oe = Je(ke), He = m(Oe, 2);
          {
            var Ge = (Qe) => {
              var Ye = kg();
              B(() => Ye.disabled = W()), V("click", Ye, () => P()()), x(Qe, Ye);
            };
            Z(He, (Qe) => {
              P() && Qe(Ge);
            });
          }
          V("click", Oe, () => q()()), x(ve, ke);
        };
        Z(Se, (ve) => {
          w().photos && ve(ye);
        });
      }
      x(te, we);
    }, ot = (te) => {
      var we = Jl(), Re = Je(we);
      pa(Re, () => "close", () => "Back to all photos", () => () => N()());
      var C = m(Re, 2);
      pa(C, () => "back", () => "Previous day", () => () => T()(v().previous), () => !v().previous);
      var Q = m(C, 2);
      pa(Q, () => "next", () => "Next day", () => () => T()(v().next), () => !v().next);
      var Y = m(Q, 2);
      a(Y), x(te, we);
    }, At = (te) => {
      var we = Jl(), Re = Je(we);
      r(Re, () => "filters", () => "filter", () => "Filters", () => n(ce).length);
      var C = m(Re, 2);
      r(C, () => "sort", () => "sort", () => "Sort");
      var Q = m(C, 2);
      a(Q);
      var Y = m(Q, 2);
      pa(Y, () => "select", () => "Select", () => () => H()(!0)), x(te, we);
    };
    Z(xt, (te) => {
      n(Me) ? te(kt) : v() ? te(ot, 1) : te(At, -1);
    });
  }
  Xt(st, (te) => Zt?.(te));
  var ut = m(st, 2);
  {
    var j = (te) => {
      xs(te, {
        label: "Filters",
        get from() {
          return n(ne);
        },
        children: (we, Re) => {
          var C = Tg(), Q = Je(C), Y = m(f(Q), 2);
          {
            var ae = (ve) => {
              var ke = Eg(), Oe = Je(ke), He = f(Oe), Ge = m(Oe, 2);
              B((Qe) => D(He, Qe), [
                () => n(X) === null ? "" : $(n(X), "photo")
              ]), V("click", Ge, () => z()()), x(ve, ke);
            };
            Z(Y, (ve) => {
              n(ce).length && ve(ae);
            });
          }
          var Se = m(Q, 2), ye = f(Se);
          Pc(ye, {
            get dimensions() {
              return n(pe);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), x(we, C);
        },
        $$slots: { default: !0 }
      });
    }, K = (te) => {
      xs(te, {
        label: "Sort",
        get from() {
          return n(ne);
        },
        children: (we, Re) => {
          var C = Pg(), Q = m(Je(C), 2), Y = f(Q);
          ft(Y, 21, () => n(Ee), (ke) => ke.name, (ke, Oe) => {
            var He = Ag();
            let Ge;
            var Qe = f(He), Ye = f(Qe);
            B(() => {
              Ge = Ue(He, 1, "item svelte-cmxzsd", null, Ge, { on: n(Oe) === n(Te) }), de(He, "aria-checked", n(Oe) === n(Te)), D(Ye, n(Oe).name);
            }), V("click", He, () => n(Oe) !== n(Te) && k()(n(Oe).ways[0].value)), x(ke, He);
          });
          var ae = m(Y, 2);
          {
            var Se = (ke) => {
              var Oe = Rg(), He = f(Oe);
              Zl(He, () => "Order", () => n(Te).ways, l, k), x(ke, Oe);
            };
            Z(ae, (ke) => {
              n(Te) && ke(Se);
            });
          }
          var ye = m(ae, 2);
          {
            var ve = (ke) => {
              var Oe = zg(), He = m(f(Oe), 2);
              Zl(He, () => "Dates", () => ol, c, S), sr(3, Oe, () => og, () => ({ duration: 200 })), x(ke, Oe);
            };
            Z(ye, (ke) => {
              c() !== null && ke(ve);
            });
          }
          x(we, C);
        },
        $$slots: { default: !0 }
      });
    }, fe = (te) => {
      xs(te, {
        label: "Stacks",
        get from() {
          return n(ne);
        },
        children: (we, Re) => {
          var C = Cg(), Q = f(C);
          {
            let Y = /* @__PURE__ */ I(() => s()?.stacking), ae = /* @__PURE__ */ I(() => !h() && u() !== null && u() === d());
            Oc(Q, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Y);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(ae);
              },
              get onstack() {
                return R();
              }
            });
          }
          x(we, C);
        },
        $$slots: { default: !0 }
      });
    }, Pe = (te) => {
      xs(te, {
        label: "Zoom",
        get from() {
          return n(ne);
        },
        slim: !0,
        children: (we, Re) => {
          ug(we, {
            get size() {
              return t.size;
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
      de(Ze, "aria-busy", h()), Be = Ue(Ze, 1, "svelte-cmxzsd", null, Be, { loading: h() }), D(tt, te), D(Ie, we), Tt = Ue(st, 1, "glass pill svelte-cmxzsd", null, Tt, { picking: n(Me) });
    },
    [
      () => v() ? Rr(v().day, "short") : n(X) === null ? "…" : $(n(X), "photo"),
      () => [
        v() ? n(X) !== null && $(n(X), "photo") : n(xe),
        n(Ne) > 0 && $(n(Ne), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(e, Ve), Et();
}
Lt(["click"]);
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
], Ql = "That photo is no longer in the library.", $l = "The file for that photo is not where it should be.", Ig = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ql,
  "/api/reveal 404": Ql,
  "/api/reveal 403": $l,
  "/api/reveal 409": $l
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
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = Dg } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var g = Bg(e), h = e.clientWidth / r.width / g, v = e.clientHeight / r.height / g, _ = t.left + t.width * u, w = t.top + t.height * d, p = r.left + r.width * u, k = r.top + r.height * d, S = (_ - p) * h, R = (w - k) * v, O = t.width / r.width, z = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (T, N) => {
      var H = N * S, q = N * R, P = T + N * O, W = T + N * z;
      return `transform: ${i} translate(${H}px, ${q}px) scale(${P}, ${W});`;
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
function ei(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = la(o) * r;
    s + Ht + l > t && (a.push([]), s = -Ht), a.at(-1).push(l), s += Ht + l;
  }
  return a;
}
function ti(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(la)));
  const o = (d) => {
    const g = ei(e, t, d).length;
    return g * d + Ht * (g - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Wg && a < s; d++) {
    const g = (a + s) / 2;
    o(g) ? a = g : s = g;
  }
  const l = ei(e, t, a), c = (d) => d.reduce((g, h) => g + h, 0) + Ht * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Ht * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = i;
    return d.map((v) => {
      const _ = {
        x: Math.round(h),
        y: Math.round(u + g * (a + Ht)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return h += v + Ht, _;
    });
  });
}
function ni(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Gg(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const ho = [768, 1536], Vg = 0.9, On = globalThis.document?.documentElement.dataset.hosted !== void 0, Ko = (e, t = On) => t ? `/p/384/${e}` : `/t/${e}.webp`, Xg = (e, t = On) => t ? `/p/160/${e}` : `/t/${e}.webp`, Wo = (e, t = On) => t && ho.find((r) => e * Vg <= r) || ho[ho.length - 1], pl = (e, t = 1 / 0, r = On) => r ? `/p/${Wo(t, r)}/${e}` : `/d/${e}.webp`, vo = (e) => {
  var t = Zg();
  x(e, t);
};
var Zg = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Jg = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Qg = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), $g = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), ep = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), tp = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), np = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), rp = /* @__PURE__ */ A("<div><!> <!></div>"), ap = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), sp = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), op = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), lp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), ip = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), cp = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function up(e, t) {
  Mt(t, !0);
  const r = (ue, Fe = yt, Ke = yt) => {
    var gt = Jg(), Gt = Je(gt), Vt = m(Gt, 2);
    let Fn;
    B(
      (lr, Or, yr) => {
        de(Gt, "src", lr), de(Vt, "src", Or), de(Vt, "decoding", n(X) >= 0 ? "sync" : "async"), Fn = Ue(Vt, 1, "svelte-5g1i2z", null, Fn, yr);
      },
      [
        () => Ko(Fe().s),
        () => pl(Fe().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n(se).has(Fe().id) })
      ]
    ), Nt("load", Vt, () => y(se, new Set(n(se)).add(Fe().id), !0)), x(ue, gt);
  };
  let a = J(t, "frames", 19, () => []), s = J(t, "cover", 3, null), o = J(t, "origin", 3, null), l = J(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = J(t, "caption", 3, async () => null), i = J(t, "onsameday", 3, null), u = J(t, "name", 3, null), d = J(t, "onfix", 3, () => {
  }), g = J(t, "fixing", 3, !1), h = J(t, "still", 3, !1), v = J(t, "back", 3, !1), _ = J(t, "forward", 3, !1), w = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), k = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ ee(Pt(document.documentElement.clientWidth)), R = /* @__PURE__ */ ee(Pt(document.documentElement.clientHeight));
  const O = 84, z = 44, T = /* @__PURE__ */ I(() => n(S) < 640), N = /* @__PURE__ */ I(() => n(T) ? 64 : 28), H = /* @__PURE__ */ I(() => n(T) ? 12 : 72), q = /* @__PURE__ */ I(() => a().length > 1), P = /* @__PURE__ */ I(() => n(q) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ I(() => a().findIndex((ue) => ue.id === s()));
  let U = /* @__PURE__ */ ee(null), se = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set()));
  const ne = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(H) * 2)), De = /* @__PURE__ */ I(() => Math.max(0, n(R) - n(N) - O)), le = /* @__PURE__ */ I(() => ti(a(), n(ne), n(De)));
  let ge = /* @__PURE__ */ ee(null);
  const X = /* @__PURE__ */ I(() => Gg(a(), n(ge))), Ne = /* @__PURE__ */ I(() => n(le).map((ue, Fe) => Fe === n(X) ? ti([a()[Fe]], n(ne), n(De))[0] : ue)), pe = /* @__PURE__ */ I(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ I(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(W))]);
  function Me(ue, Fe, Ke) {
    const gt = ue.id === s() || Ke === n(X) ? o() : l().get(ue.id);
    return gt ? ni(
      {
        x: gt.left - n(H),
        y: gt.top - n(he) - n(N),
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
  const Ee = /* @__PURE__ */ I(() => n(ce)?.id);
  Ct(() => {
    const ue = n(Ee);
    let Fe = !0;
    const Ke = setTimeout(
      async () => {
        const gt = await c()(ue);
        Fe && y(_e, gt, !0);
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
    je?.cancel(), je = null, y(ze, null);
  }
  async function et(ue, Fe) {
    const Ke = n(U).querySelector(".frames").getBoundingClientRect(), gt = Ae(ue).getBoundingClientRect();
    if (Ve(), y(ge, Fe, !0), $e() || (y(ze, a()[ue].id, !0), await qr(), !n(
      U
      // closed meanwhile
    ))) return;
    const Gt = {
      x: gt.left - Ke.left,
      y: gt.top - Ke.top,
      w: gt.width,
      h: gt.height
    }, Vt = Ae(ue)?.animate({ transform: [ni(Gt, n(Ne)[ue]) ?? "none", "none"] }, {
      duration: Te,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return Ve();
    je = Vt, Vt.onfinish = () => je === Vt && Ve();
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
    Fe < 0 || Fe >= a().length || (Ve(), y(ge, { id: a()[Fe].id, at: Fe }, !0));
  }
  Ct(() => {
    n(X), a().length < 2 && y(ge, null), qr().then(() => {
      document.activeElement === document.body && n(U)?.focus({ preventScroll: !0 });
    });
  });
  const Ie = 1600;
  let qe = /* @__PURE__ */ ee(!1), at = 0;
  function Xe() {
    y(qe, !1), clearTimeout(at), at = setTimeout(() => y(qe, !0), Ie);
  }
  const We = 220;
  let st = /* @__PURE__ */ ee(!1), Tt = 0;
  function xt() {
    n(st) || (Ve(), y(he, window.scrollY - $), y(st, !0), Tt = setTimeout(k(), We));
  }
  function kt(ue, Fe = !1) {
    if (n(st)) return;
    if (n(X) < 0) {
      w()(ue, Fe);
      return;
    }
    const Ke = performance.now();
    Fe && Ke - re < xe || (re = Ke, be(ue));
  }
  function ot(ue) {
    const Fe = [...n(U).querySelectorAll("button:not(:disabled)")].filter((Gt) => Gt.checkVisibility({ visibilityProperty: !0 })), Ke = Fe.indexOf(document.activeElement), gt = Ke >= 0 || document.activeElement === n(U);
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
  var j = cp();
  Nt("keydown", nn, At), Nt("pointerdown", nn, ut), Nt("pointermove", nn, Xe);
  let K;
  Ot(j, "", {}, { "--leave": "220ms" });
  var fe = f(j);
  let Pe, te;
  ft(fe, 31, a, (ue) => ue.id, (ue, Fe, Ke) => {
    var gt = rp();
    let Gt, Vt;
    var Fn = f(gt);
    {
      var lr = (fn) => {
        var hn = Qg(), _n = f(hn);
        r(_n, () => n(Fe), () => n(Ne)[n(Ke)]), B(() => de(hn, "aria-label", n(Ke) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(W) ? ", the cover" : ""}`)), V("click", hn, (Pn) => n(Ke) === n(X) ? tt() : Be(n(Ke), Pn.detail === 0)), x(fn, hn);
      }, Or = (fn) => {
        var hn = $g(), _n = f(hn);
        r(_n, () => n(Fe), () => n(Ne)[n(Ke)]), x(fn, hn);
      };
      Z(Fn, (fn) => {
        n(q) ? fn(lr) : fn(Or, -1);
      });
    }
    var yr = m(Fn, 2);
    {
      var ca = (fn) => {
        var hn = np();
        let _n;
        var Pn = f(hn);
        {
          var ir = (Zn) => {
            var wt = ep(), Dn = f(wt);
            vo(Dn), x(Zn, wt);
          }, Na = (Zn) => {
            var wt = tp(), Dn = f(wt);
            vo(Dn), V("click", wt, () => d()("cover", n(Fe))), x(Zn, wt);
          };
          Z(Pn, (Zn) => {
            n(Ke) === n(W) ? Zn(ir) : Zn(Na, -1);
          });
        }
        var ua = m(Pn, 2);
        B(() => _n = Ue(hn, 1, "tools svelte-5g1i2z", null, _n, {
          small: n(Ne)[n(Ke)].w < 264,
          tiny: n(Ne)[n(Ke)].w < 130
        })), V("click", ua, () => d()("remove", n(Fe))), x(fn, hn);
      };
      Z(yr, (fn) => {
        n(q) && u() && fn(ca);
      });
    }
    B(
      (fn, hn) => {
        Gt = Ue(gt, 1, "frame svelte-5g1i2z", null, Gt, fn), Vt = Ot(gt, "", Vt, hn);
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
    ), Cd(gt, () => jg, () => ({ duration: n(X) >= 0 || $e() ? 0 : 220 })), x(ue, gt);
  });
  var we = m(fe, 2);
  let Re;
  var C = f(we);
  {
    var Q = (ue) => {
      var Fe = ap(), Ke = f(Fe);
      B(() => D(Ke, n(pe))), x(ue, Fe);
    };
    Z(C, (ue) => {
      n(q) && ue(Q);
    });
  }
  var Y = m(C, 2), ae = f(Y), Se = m(Y, 2);
  {
    var ye = (ue) => {
      var Fe = sp(), Ke = Je(Fe);
      let gt;
      var Gt = f(Ke);
      vo(Gt);
      var Vt = m(Gt, 1, !0), Fn = m(Ke, 2), lr = f(Fn);
      B(() => {
        gt = Ue(Ke, 1, "crown svelte-5g1i2z", null, gt, { on: n(X) === n(W) }), de(Ke, "aria-disabled", n(X) === n(W)), D(Vt, n(X) === n(W) ? "Cover" : "Make cover"), D(lr, n(T) ? "Take out" : "Take out of stack");
      }), V("click", Ke, () => n(X) !== n(W) && d()("cover", n(ce))), V("click", Fn, () => d()("remove", n(ce))), x(ue, Fe);
    }, ve = (ue) => {
      var Fe = op(), Ke = m(f(Fe)), gt = f(Ke);
      B(
        (Gt) => {
          Fe.disabled = !n(_e)?.day, D(gt, Gt);
        },
        [() => n(_e)?.day ? dt(n(_e).count) : ""]
      ), V("click", Fe, () => i()(s())), x(ue, Fe);
    };
    Z(Se, (ue) => {
      n(X) >= 0 && u() ? ue(ye) : i() && ue(ve, 1);
    });
  }
  var ke = m(Se, 2);
  {
    var Oe = (ue) => {
      var Fe = lp();
      B(() => de(Fe, "title", n(q) && n(X) < 0 ? "Show the cover in its folder" : null)), V("click", Fe, () => p()(n(ce))), x(ue, Fe);
    };
    Z(ke, (ue) => {
      p() && !(n(T) && n(X) >= 0) && ue(Oe);
    });
  }
  var He = m(ke, 2);
  {
    var Ge = (ue) => {
      var Fe = ip(), Ke = f(Fe);
      B(() => D(Ke, n(q) ? "Reset stack" : "Put back in stack")), V("click", Fe, () => d()("reset")), x(ue, Fe);
    }, Qe = /* @__PURE__ */ I(() => n(X) < 0 && u() && (n(q) || Kg(u())));
    Z(He, (ue) => {
      n(Qe) && ue(Ge);
    });
  }
  Xt(we, (ue) => Zt?.(ue));
  var Ye = m(we, 2);
  let it, mt;
  var St = f(Ye);
  Xt(St, (ue) => Zt?.(ue));
  var Rt = m(Ye, 2);
  let qt, Jt;
  var Yt = f(Rt);
  Xt(Yt, (ue) => Zt?.(ue));
  var me = m(Rt, 2);
  let It;
  var rn = f(me);
  Xt(rn, (ue) => Zt?.(ue)), pn(j, (ue) => y(U, ue), () => n(U)), B(
    (ue) => {
      K = Ue(j, 1, "glass pane svelte-5g1i2z", null, K, {
        resting: n(qe),
        leaving: n(st),
        still: h(),
        fixing: g()
      }), de(j, "aria-label", n(P)), Pe = Ue(fe, 1, "frames svelte-5g1i2z", null, Pe, { one: n(X) >= 0, moving: n(ze) !== null }), te = Ot(fe, "", te, { inset: `${n(N) ?? ""}px ${n(H) ?? ""}px 84px` }), Re = Ue(we, 1, "glass actions svelte-5g1i2z", null, Re, { narrow: n(T) }), D(ae, ue), it = Ue(Ye, 1, "lane svelte-5g1i2z", null, it, { narrow: n(T) }), mt = Ot(Ye, "", mt, {
        width: "44px",
        left: `${(n(T) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), de(St, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(St, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), St.disabled = n(X) >= 0 ? n(X) === 0 : !v(), qt = Ue(Rt, 1, "lane svelte-5g1i2z", null, qt, { narrow: n(T) }), Jt = Ot(Rt, "", Jt, {
        width: "44px",
        right: `${(n(T) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), de(Yt, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(Yt, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), Yt.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !_(), It = Ot(me, "", It, {
        width: "44px",
        right: `${(n(T) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), de(rn, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(_e)?.day ? Rr(n(_e).day, n(T) ? "short" : "long") : ""
    ]
  ), V("click", St, () => kt(-1)), V("click", Yt, () => kt(1)), V("click", rn, xt), Hr(j, "clientWidth", (ue) => y(S, ue)), Hr(j, "clientHeight", (ue) => y(R, ue)), x(e, j), Et();
}
Lt(["click"]);
var dp = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), fp = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), hp = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), vp = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function gp(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Bt.probe(), !0);
    } catch (h) {
      y(s, String(h), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = vp(), c = f(l), i = f(c), u = m(c, 2);
  {
    var d = (h) => {
      var v = dp(), _ = f(v);
      B(() => D(_, n(s))), x(h, v);
    }, g = (h) => {
      var v = Wn(), _ = Je(v);
      {
        var w = (k) => {
          var S = fp(), R = f(S);
          B(
            (O) => D(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, p = (k) => {
          var S = hp(), R = f(S), O = f(R), z = m(R, 2), T = f(z);
          B(
            (N) => {
              D(O, N), D(T, n(r).command);
            },
            [() => dt(n(r).worklist)]
          ), x(k, S);
        };
        Z(_, (k) => {
          n(r).worklist === 0 ? k(w) : k(p, -1);
        });
      }
      x(h, v);
    };
    Z(u, (h) => {
      n(s) ? h(d) : n(r) && h(g, 1);
    });
  }
  B(() => {
    c.disabled = n(a), D(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), V("click", c, o), x(e, l), Et();
}
Lt(["click"]);
var pp = /* @__PURE__ */ A("<button> </button>"), mp = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), _p = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), bp = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), wp = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), yp = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), xp = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), kp = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Sp = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Mp = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Ep(e, t) {
  Mt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(null);
  const i = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find(($) => $.state === "failed"));
  Ct(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function g() {
    try {
      const $ = await Bt.rebuildStatus();
      y(a, $, !0), y(o, null), $.state === "done" && $.started_at !== n(c) && (y(c, $.started_at, !0), t.oncomplete?.());
    } catch ($) {
      y(o, String($), !0);
    }
  }
  mn(() => {
    g();
  }), Ct(() => {
    if (!n(i)) return;
    const $ = setInterval(g, 700);
    return () => clearInterval($);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(a, await Bt.rebuild(), !0);
    } catch ($) {
      y(o, String($), !0);
    }
  }
  var v = Mp(), _ = Je(v), w = f(_), p = f(w), k = m(w, 2);
  {
    var S = ($) => {
      var he = pp();
      let _e;
      var Ee = f(he);
      B(() => {
        _e = Ue(he, 1, "link svelte-1xjbga", null, _e, { bad: n(a).state === "failed" }), D(Ee, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", he, () => y(s, !0)), x($, he);
    };
    Z(k, ($) => {
      n(a) && n(a).state !== "idle" && $(S);
    });
  }
  var R = m(_, 2), O = f(R), z = f(O), T = f(z), N = m(z, 2);
  {
    var H = ($) => {
      var he = mp(), _e = f(he);
      B(() => D(_e, n(o))), x($, he);
    };
    Z(N, ($) => {
      n(o) && $(H);
    });
  }
  var q = m(N, 2), P = f(q);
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
    Z(P, ($) => {
      n(a)?.state === "failed" ? $(W) : n(a)?.state === "done" ? $(U, 1) : n(i) && $(se, 2);
    });
  }
  var ne = m(q, 2);
  {
    var De = ($) => {
      var he = _p(), _e = f(he);
      B(() => D(_e, n(a).error)), x($, he);
    };
    Z(ne, ($) => {
      n(a)?.state === "failed" && $(De);
    });
  }
  var le = m(ne, 2);
  ft(le, 21, () => n(a)?.steps ?? [], $n, ($, he) => {
    var _e = kp(), Ee = f(_e), Te = f(Ee), xe = f(Te);
    {
      var $e = (Ie) => {
        var qe = bp();
        x(Ie, qe);
      }, ze = (Ie) => {
        var qe = wp();
        x(Ie, qe);
      }, je = (Ie) => {
        var qe = yp();
        B(() => de(qe, "r", n(he).state === "running" ? 4 : 2)), x(Ie, qe);
      };
      Z(xe, (Ie) => {
        n(he).state === "done" ? Ie($e) : n(he).state === "failed" ? Ie(ze, 1) : Ie(je, -1);
      });
    }
    var re = m(Ee, 2), Ae = f(re), Ve = m(Ae), et = f(Ve), Ze = m(re, 2), Be = f(Ze), tt = m(Ze, 2);
    {
      var be = (Ie) => {
        var qe = xp(), at = m(f(qe), 2), Xe = f(at);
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
      Ue(_e, 1, nl(n(he).state), "svelte-1xjbga"), D(Ae, r[n(he).name] ?? n(he).name), D(et, `, ${n(he).state ?? ""}`), D(Be, n(he).seconds === null ? "" : n(he).seconds + " s");
    }), x($, _e);
  });
  var ge = m(le, 2);
  {
    var X = ($) => {
      var he = Sp(), _e = m(f(he), 6), Ee = f(_e);
      B(() => D(Ee, `python -m photolib.restore_state ${n(u) ?? ""}`)), x($, he);
    };
    Z(ge, ($) => {
      n(u) && $(X);
    });
  }
  var Ne = m(ge, 2), pe = f(Ne), ce = f(pe), Me = m(pe, 2);
  Di(Me), pn(R, ($) => y(l, $), () => n(l)), B(() => {
    w.disabled = n(i), D(p, n(i) ? "Applying…" : "Apply to grid"), D(T, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), D(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", w, h), Nt("close", R, () => y(s, !1)), V("click", R, ($) => $.target === n(l) && y(s, !1)), V("click", Me, () => y(s, !1)), x(e, v), Et();
}
Lt(["click"]);
var Tp = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ri = /* @__PURE__ */ A("<option> </option>"), Ap = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Rp = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ I(() => r() ? c[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : n(v) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, z = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const T = `${dt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${z})`;
    return O > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function w(O, z) {
    const T = { ...r(), [O]: z };
    if (O === "column") {
      const N = c[z] ?? ["="];
      N.includes(T.op) || (T.op = N[0]), T.value = d.has(z) ? 0 : "";
    }
    O === "op" && z === "is null" && (T.value = null), O === "value" && d.has(T.column) && (T.value = Number(z) || 0), t.onedit(T);
  }
  var p = Wn(), k = Je(p);
  {
    var S = (O) => {
      var z = Tp(), T = f(z), N = f(T), H = m(T, 2);
      B((q) => D(N, `Showing ${q ?? ""}.`), [() => Ds(r()).toLowerCase()]), V("click", H, function(...q) {
        t.onclear?.apply(this, q);
      }), x(O, z);
    }, R = (O) => {
      var z = Rp(), T = f(z), N = f(T), H = f(N);
      H.value = H.__value = "exclude";
      var q = m(H);
      q.value = q.__value = "include";
      var P;
      bs(N);
      var W = m(N, 2);
      ft(W, 21, () => l, $n, (ze, je) => {
        var re = ri(), Ae = f(re), Ve = {};
        B(() => {
          D(Ae, i[n(je)]), Ve !== (Ve = n(je)) && (re.value = (re.__value = n(je)) ?? "");
        }), x(ze, re);
      });
      var U;
      bs(W);
      var se = m(W, 2);
      ft(se, 21, () => n(g), $n, (ze, je) => {
        var re = ri(), Ae = f(re), Ve = {};
        B(() => {
          D(Ae, u[n(je)]), Ve !== (Ve = n(je)) && (re.value = (re.__value = n(je)) ?? "");
        }), x(ze, re);
      });
      var ne;
      bs(se);
      var De = m(se, 2);
      {
        var le = (ze) => {
          var je = Ap();
          B(() => Fr(je, r().value ?? "")), V("input", je, (re) => w("value", re.currentTarget.value)), x(ze, je);
        };
        Z(De, (ze) => {
          n(h) && ze(le);
        });
      }
      var ge = m(De, 2), X = f(ge);
      X.value = X.__value = "end";
      var Ne = m(X);
      Ne.value = Ne.__value = "0";
      var pe;
      bs(ge);
      var ce = m(T, 2), Me = f(ce), $ = f(Me), he = f($), _e = m($, 2), Ee = f(_e), Te = m(Me, 2), xe = f(Te), $e = m(Te, 2);
      B(
        (ze, je, re) => {
          P !== (P = r().decision ?? "exclude") && (N.value = (N.__value = r().decision ?? "exclude") ?? "", Qa(N, r().decision ?? "exclude")), U !== (U = r().column) && (W.value = (W.__value = r().column) ?? "", Qa(W, r().column)), ne !== (ne = r().op) && (se.value = (se.__value = r().op) ?? "", Qa(se, r().op)), pe !== (pe = ze) && (ge.value = (ge.__value = ze) ?? "", Qa(ge, ze)), D(he, n(_)), de(_e, "title", je), D(Ee, re), Te.disabled = a(), D(xe, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Qh(r()),
          () => Ds(r())
        ]
      ), V("change", N, (ze) => w("decision", ze.currentTarget.value)), V("change", W, (ze) => w("column", ze.currentTarget.value)), V("change", se, (ze) => w("op", ze.currentTarget.value)), V("change", ge, (ze) => w("at", ze.currentTarget.value)), V("click", Te, function(...ze) {
        t.onconfirm?.apply(this, ze);
      }), V("click", $e, function(...ze) {
        t.onclear?.apply(this, ze);
      }), x(O, z);
    };
    Z(k, (O) => {
      r() && t.screen.rule === !1 ? O(S) : r() && O(R, 1);
    });
  }
  x(e, p), Et();
}
Lt(["click", "change", "input"]);
var Pp = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), Cp = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Lp = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Op = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Np(e, t) {
  Mt(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = Op(), l = f(o), c = m(f(l));
  {
    var i = (w) => {
      var p = Pp(), k = f(p);
      B(() => D(k, r().length)), x(w, p);
    };
    Z(c, (w) => {
      r().length && w(i);
    });
  }
  var u = m(l, 2), d = f(u), g = m(u, 2), h = f(g);
  ft(h, 19, r, (w) => w.id, (w, p, k) => {
    var S = Cp(), R = f(S), O = f(R), z = m(R, 2), T = f(z), N = m(z, 2);
    let H;
    var q = f(N), P = m(N, 2), W = f(P), U = m(P, 2), se = f(U), ne = m(se, 2), De = m(ne, 2);
    B(
      (le, ge, X) => {
        D(O, n(k) + 1), de(z, "title", n(p).predicate), D(T, le), H = Ue(N, 1, "dec svelte-aof9c2", null, H, { exclude: n(p).decision === "exclude" }), D(q, n(p).decision === "exclude" ? "Exclude" : "Keep"), D(W, `${ge ?? ""} files · ${X ?? ""}`), se.disabled = s() || n(k) === 0, de(se, "aria-label", `Move rule ${n(k) + 1} up`), ne.disabled = s() || n(k) === r().length - 1, de(ne, "aria-label", `Move rule ${n(k) + 1} down`), De.disabled = s(), de(De, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Ds(n(p).term),
        () => dt(n(p).paths),
        () => In(n(p).bytes)
      ]
    ), V("click", se, () => t.onmove(n(p), n(k) - 1)), V("click", ne, () => t.onmove(n(p), n(k) + 1)), V("click", De, () => t.ondelete(n(p))), x(w, S);
  });
  var v = m(h, 2);
  {
    var _ = (w) => {
      var p = Lp(), k = m(f(p), 6), S = f(k);
      B((R, O) => D(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => dt(a().paths),
        () => In(a().bytes)
      ]), x(w, p);
    };
    Z(v, (w) => {
      a() && w(_);
    });
  }
  B(() => D(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), Et();
}
Lt(["click"]);
function Hs(e) {
  return e.k ?? e.s;
}
function ma(e) {
  const t = e.m ?? [e];
  return {
    key: Hs(e),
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
function ai(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function go(e, t, r) {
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
  return `stack=${Hc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Hc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Bp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return jp(e) + `
` + r;
}
function qp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, g, h = null, v = !1, _ = or) {
      (!(u === a && d === s && h === o && v === l && _ === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = v, c = _), e = i, !(a <= 0) && (r = Yo(t, e, r, a, g, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = xn(t, i, i);
      return u ? rr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[Yc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = xn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, g) => Hp({ rows: t, items: e, width: a, look: s }, i, u, d, g)
  };
}
function Yc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Hp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = Yc(e, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const h = Yr(e[d], t, r, a)[s - e[d].from], v = c ?? h.x + h.w / 2;
  if (g < 0 || g >= e.length) return { at: s, goal: v };
  const _ = (k) => Math.max(k.x - v, v - k.x - k.w, 0);
  return { at: Yr(e[g], t, r, a).reduce(
    (k, S) => _(S) < _(k) ? S : k
  ).index, goal: v };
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
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const g = d ? s.find((w) => w.year === a) ?? s[0] : null, h = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let v = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((w) => {
    const p = { year: w.year, y: v, tall: u + (w === g ? 12 * i : 0), slots: Array(12).fill(null) }, k = w === g ? i : Math.max(0, u - i) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      p.slots[O] = { ...S, y: v + i + O * k, tall: k };
    }
    return v += p.tall, p;
  }), pitch: i, named: d, newest: l };
}
function po({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Up = /* @__PURE__ */ A("<b> </b>"), Kp = /* @__PURE__ */ A("<div><span> </span> <!></div>"), Wp = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function Gp(e, t) {
  Mt(t, !0);
  let r = J(t, "months", 19, () => []), a = J(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ee(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ee(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ ee(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ee(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ I(() => Yp(r(), n(g), n(l), n(d))), v = /* @__PURE__ */ I(() => n(h).rungs), _ = /* @__PURE__ */ I(() => n(c) === null || !n(v).length ? null : po(n(h), n(c))), w = /* @__PURE__ */ I(() => {
    const W = Array.from({ length: 12 }, (U, se) => Jd(`2001-${String(se + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? W.reverse() : W;
  });
  Ct(() => {
    const W = n(o)?.slice(0, 4);
    if (n(i) || !W) return;
    const U = setTimeout(() => y(d, W, !0), s);
    return () => clearTimeout(U);
  });
  let p = null;
  Ct(() => {
    a() || !r().length || (p = null, $t(S));
  });
  function k({ day: W, top: U }) {
    window.scrollTo(0, U), p = { day: W, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const W = p ? p.day : t.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, W, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Ct(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function O(W) {
    W.button !== 0 || !n(v).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), y(i, !0), y(c, R(W), !0), k(po(n(h), n(c))));
  }
  function z(W) {
    const U = n(c);
    y(c, R(W), !0), n(i) && n(c) !== U && k(po(n(h), n(c)));
  }
  function T(W) {
    y(i, !1), y(c, null), W.pointerType !== "mouse" && y(u, !1);
  }
  function N() {
    n(i) || (y(u, !1), y(c, null));
  }
  var H = Wp();
  let q, P;
  ft(H, 21, () => r().length > 1 ? n(v) : [], (W) => W.year, (W, U) => {
    const se = /* @__PURE__ */ I(() => n(o)?.startsWith(n(U).year));
    var ne = Kp();
    let De, le;
    var ge = f(ne);
    let X;
    var Ne = f(ge), pe = m(ge, 2);
    ft(pe, 17, () => n(U).slots, $n, (ce, Me, $) => {
      var he = Up();
      let _e;
      Ot(he, "", {}, { "--slot": $ + 1 });
      var Ee = f(he);
      B(
        (Te) => {
          _e = Ue(he, 1, "svelte-13u5rpl", null, _e, Te), D(Ee, n(Me) ? n(w)[$] : "");
        },
        [
          () => ({
            none: !n(Me),
            here: n(se) && n(Me)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Me) && n(Me).day === n(_)?.day
          })
        ]
      ), x(ce, he);
    }), B(
      (ce, Me) => {
        De = Ue(ne, 1, "rung svelte-13u5rpl", null, De, { open: n(h).named && n(U).year === n(d) }), le = Ot(ne, "", le, { "--y": `${n(U).y ?? ""}px` }), X = Ue(ge, 1, "svelte-13u5rpl", null, X, ce), D(Ne, Me);
      },
      [
        () => ({
          here: n(se),
          aim: n(_)?.day.startsWith(n(U).year)
        }),
        () => n(U).year.slice(2)
      ]
    ), x(W, ne);
  }), B(() => {
    q = Ue(H, 1, "edge svelte-13u5rpl", null, q, { using: n(u) }), de(H, "hidden", a()), P = Ot(H, "", P, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), Nt("pointerenter", H, () => y(u, !0)), V("pointerdown", H, O), V("pointermove", H, z), V("pointerup", H, T), Nt("pointercancel", H, T), Nt("pointerleave", H, N), Hr(H, "clientHeight", (W) => y(l, W)), x(e, H), Et();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const Vp = 1.35, Xp = 1.55, Zp = 1.1, Jp = 25, Qp = 15;
function $p({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Jp : Qp, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, g = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: g };
}
function si(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = vl.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? Xp : Vp));
  return r ? l.find((c) => s(r(c), r(e)) >= Zp) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const oi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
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
    return Yr(k, w.items, w.width, w.look).map(({ index: S, x: R, w: O, dy: z }) => ({
      index: S,
      x: R,
      y: k.top + z,
      w: O,
      h: k.height - z,
      top: k.top
    }));
  }, o = xn(e.rows, ...r), l = xn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = a1(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), g = [], h = ({ x: w, w: p }) => w + p <= 0 || w >= e.width, v = (w, [p, k]) => w.top + w.height >= p && w.top <= k;
  for (const [w, p] of u) {
    if (!v(e.rows[w], r) && !v(t.rows[p], a)) continue;
    const k = s(e, w), S = s(t, p), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), z = (T, N) => T[N - T[0].index];
    for (const T of k) {
      const { index: N } = T, H = N >= R && N <= O, q = N < R ? R : O, P = H ? z(S, N) : li(T, z(k, q), z(S, q));
      g.push({ index: N, a: T, b: P, only: H ? 0 : -1, fade: H || h(P) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: N } = T;
      if (N >= R && N <= O) continue;
      const H = N < R ? R : O, q = li(T, z(S, H), z(k, H));
      g.push({ index: N, a: q, b: T, only: 1, fade: h(q) ? 0 : 1 });
    }
  }
  const _ = (w, p, k, S, R) => {
    const [O, z] = Ys(w.rows, c, i);
    for (let T = O; T <= z; T++) {
      if (S.has(T) || !v(w.rows[T], k)) continue;
      const N = s1(w, p, S, T);
      for (const H of s(w, T)) {
        const q = N(H);
        g.push({ index: H.index, a: R < 0 ? H : q, b: R < 0 ? q : H, only: R, fade: R });
      }
    }
  };
  return _(e, t, r, u, -1), _(t, e, a, d, 1), g;
}
function Ys(e, t, r) {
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
function r1(e, t, r) {
  let [a] = Ys(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function a1(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = Ys(e, r, a), [i, u] = Ys(t, r, a), d = [];
  for (let v = l, _ = i; v <= c && _ <= u; ) {
    const w = Math.min(e[v].to, t[_].to) - Math.max(e[v].from, t[_].from), p = Math.abs(e[v].top + e[v].height / 2 - s);
    w > 0 && d.push({ i: v, j: _, worth: w / (1 + 2 * p / o) }), e[v].to < t[_].to ? v++ : _++;
  }
  d.sort((v, _) => _.worth - v.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: v, j: _ } of d)
    g.has(v) || h.has(_) || (g.set(v, _), h.set(_, v));
  return { ofA: g, ofB: h };
}
function li(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function s1(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let v = a + h; e.rows[v] && Math.abs(v - a) < 12; v += h)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, g = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - c, top: h.top + g - c });
}
const $r = 256, ii = $r * $r / 2, _a = 256, o1 = 128, l1 = 64, ci = 2, i1 = 2, c1 = 5e3, u1 = 8, d1 = 16, f1 = 4, h1 = 5, ui = 1, di = [4, 4, 4, 4, 3, 2], mo = 21, v1 = {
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
function fi(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function hi(e, t, { x: r, y: a, w: s, h: o }) {
  return Dc(e, t, s, o).map(({ rest: l }) => {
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
function _1(e, t, r, a, s) {
  const o = s ? r - t * (1 + ui) : t * ui;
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
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let v = 0, _ = !1, w = !1;
  a.useProgram(o);
  const p = (be) => a.getUniformLocation(o, be), k = p("size"), S = p("from"), R = p("to"), O = p("turn"), z = p("spread"), T = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, T);
  for (const be of di.keys())
    a.enableVertexAttribArray(be), a.vertexAttribDivisor(be, 1);
  a.enable(a.BLEND);
  const N = [];
  let H = 0, q = !1, P = 0, W = 0;
  function U() {
    for (; !w && !_ && !q && H < ci && H + N.length < ci + i1; ) {
      const be = t.next(l1);
      if (!be.length) break;
      for (const Ie of be) d.add(Ie);
      ne(be);
    }
    w || H || N.length || (g.size && !_ && !W && P < u1 && (W = setTimeout(se, c1 * 2 ** Math.min(P++, 4))), t.idle());
  }
  function se() {
    clearTimeout(W), W = 0, q = !1;
    for (const be of g) d.delete(be);
    g.clear(), U();
  }
  async function ne(be) {
    H++;
    try {
      const Ie = await fetch("/g?s=" + be.join("."));
      if (!Ie.ok) throw new Error(String(Ie.status));
      const qe = new Uint8Array(await Ie.arrayBuffer()), at = be.filter((Xe, We) => qe[We] === 1);
      at.length && (N.push({ hashes: at, data: qe.subarray(be.length) }), P = 0), be.forEach((Xe, We) => qe[We] === 1 || g.add(Xe));
    } catch {
      for (const Ie of be) g.add(Ie);
      q = !0;
    }
    H--, !w && (N.length && ge(), U());
  }
  const De = [];
  let le = 0;
  function ge() {
    !le && !w && (le = requestAnimationFrame(X));
  }
  function X() {
    if (le = 0, w) return;
    for (; De.length && a.getSyncParameter(De[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(De.shift());
    const be = performance.now() + 2;
    let Ie = !1;
    for (; N.length && !_ && De.length < f1 && performance.now() < be; ) {
      const qe = N[0], at = v % _a;
      if (at === 0 && !Ne()) break;
      const Xe = Math.min(d1, qe.hashes.length, _a - at);
      a.bindTexture(c, h[Math.floor(v / _a)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        at,
        $r,
        $r,
        Xe,
        l,
        qe.data.subarray(0, Xe * ii)
      );
      for (const We of qe.hashes.splice(0, Xe))
        u.set(We, v++), _e.has(We) && (Ee = !0);
      qe.data = qe.data.subarray(Xe * ii), qe.hashes.length || N.shift(), De.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ie = !0;
    }
    _ && (N.length = 0), Ie && t.arrived(), N.length && ge(), U();
  }
  function Ne() {
    if (h.length >= o1)
      return _ = !0, !1;
    const be = a.createTexture();
    return a.bindTexture(c, be), a.texStorage3D(c, 1, l, $r, $r, _a), a.getError() !== a.NO_ERROR ? (a.deleteTexture(be), _ = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(be), !0);
  }
  let pe = 0, ce = 0, Me = 0, $ = 0, he = !0;
  const _e = /* @__PURE__ */ new Set();
  let Ee = !1, Te = "";
  function xe() {
    const be = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (be === Te && !he) return !1;
    Te = be;
    const { rim: Ie, ink: qe, drops: at, shine: Xe, dim: We } = v1[Te];
    return a.uniform1f(p("px"), $), a.uniform4fv(p("rim"), Ie), a.uniform3fv(p("shadow"), qe), a.uniform3fv(p("drops"), at), a.uniform1f(p("shine"), Xe), a.uniform1f(p("dim"), We), !0;
  }
  function $e(be, Ie, qe) {
    Ie === ce && be === Me && qe === $ || (ce = Ie, Me = be, $ = qe, r.width = Math.round(be * qe), r.height = Math.round(Ie * qe), r.style.width = be + "px", r.style.height = Ie + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), he = !0);
  }
  function ze({ rows: be, items: Ie, width: qe, look: at, top: Xe, upward: We, vh: st, whole: Tt, between: xt }) {
    if (w || qe <= 0) return;
    const kt = window.devicePixelRatio || 1, ot = Math.min(st * h1, Math.ceil(Tt), Math.floor(i / kt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(qe, ot, kt), xe() && (he = !0);
    const At = _1(Xe, st, ce, Tt, We), ut = Xe - pe < st * (We ? 2 : 0.25) && pe > 0 || pe + ce - Xe - st < st * (We ? 0.25 : 2) && pe + ce < Tt;
    if (!he && (!ut || At === pe)) return;
    he = !1, pe = At, r.style.transform = "translateY(" + pe + "px)", _e.clear(), Ee = !1;
    const j = [], K = xt(pe, pe + ce);
    for (let Pe = K ? K[0] : 0; K && Pe <= K[1]; Pe++) {
      const { top: te, height: we } = be[Pe];
      for (const { index: Re, x: C, w: Q, dy: Y } of Yr(be[Pe], Ie, qe, at)) {
        const ae = { x: C, y: te + Y, w: Q, h: we - Y };
        j.push({ index: Re, a: ae, b: ae, fade: 0 });
      }
    }
    const fe = je(j, Ie, at, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, T), a.bufferData(a.ARRAY_BUFFER, fe.data, a.STREAM_DRAW), re(fe);
  }
  function je(be, Ie, qe, at, Xe) {
    const We = $, st = [[], []];
    let Tt = 0;
    const xt = (ut, j, K, fe, Pe, te, we) => {
      let Re = u.get(ut.s);
      Re === void 0 && (_e.add(ut.s), Re = u.get(j.s), ut = j);
      const C = Re === void 0 ? 0 : Math.floor(Re / _a), [Q, Y] = fi(ut, fe.w, fe.h), [ae, Se] = fe === Pe ? [Q, Y] : fi(ut, Pe.w, Pe.h), ye = st[we ? 0 : 1][Math.max(0, te)] ??= /* @__PURE__ */ new Map();
      let ve = ye.get(C);
      ve || ye.set(C, ve = []), ve.push(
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
        Re === void 0 ? -1 : Re % _a,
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
      const Pe = Ie[ut], te = u.has(Pe.s) ? [0, 0, 0] : t.colour(Pe);
      if (!te) {
        _e.add(Pe.s);
        continue;
      }
      const we = Uo(qe, Pe);
      if (xt(Pe, Pe, te, j, K, we.length ? 0 : -1, fe), !we.length) continue;
      const Re = hi(qe, we.length, j), C = j === K ? Re : hi(qe, we.length, K);
      we.forEach((Q, Y) => xt(Q, Pe, te, Re[Y], C[Y], Y + 1, fe));
    }
    for (const ut of st) ut.reverse();
    const kt = new Float32Array(Tt * mo);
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
        qe.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, g1 * $), Ae(Ie, at.reduce((Xe, { floats: We }) => Xe + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, 0);
        for (const { texture: Xe, floats: We } of at)
          a.bindTexture(c, h[Xe] ?? null), Ae(Ie, We), Ie += We;
      }
  }
  function Ae(be, Ie) {
    let qe = be * 4;
    di.forEach((at, Xe) => {
      a.vertexAttribPointer(Xe, at, a.FLOAT, !1, mo * 4, qe), qe += at * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ie / mo);
  }
  const Ve = a.createBuffer();
  let et = null;
  function Ze(be, Ie, qe, { width: at, top: Xe, vh: We }) {
    if (w) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(at, Math.max(ce, We), st), (Xe < pe || Xe + We > pe + ce) && (pe = Xe < pe ? Xe : Xe + We - ce, r.style.transform = "translateY(" + pe + "px)"), xe(), he = !0, a.bindBuffer(a.ARRAY_BUFFER, Ve), (et?.near !== be.near || Ee) && (_e.clear(), Ee = !1, et = { near: be.near, set: je(be.near, be.items, be.look, ...be.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ie[0] + Xe - pe) * st), a.uniform1f(R, (Ie[1] + Xe - pe) * st), a.uniform1f(O, qe), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ce - Xe - We) * st), r.width, Math.ceil(We * st) + 1), re(et.set), a.disable(a.SCISSOR_TEST);
  }
  function Be() {
    et = null, a.uniform1f(S, 0), a.uniform1f(O, 0), he = !0;
  }
  function tt() {
    w = !0, clearTimeout(W), cancelAnimationFrame(le), N.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (tt(), t.lost());
  }), e.prepend(r), {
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
      P = 0, q ? se() : U();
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
const vi = 2500, y1 = 6e4, gi = 2, x1 = 200, pi = 0.5, k1 = 2, S1 = 2, M1 = 3e3, E1 = 4, mi = 1, _o = 2, _i = 4, T1 = 3e7, bo = 1.2, wo = 110, A1 = 40, R1 = 2200, bi = 120, z1 = 450, P1 = 4, Tn = /* @__PURE__ */ new WeakMap();
function C1(e) {
  return Tn.get(e).photo.getBoundingClientRect();
}
function L1(e) {
  const { cards: t } = Tn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function O1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, g = 0, h = r.look ?? "plain", v = r.order ?? null, _ = r.beside ?? !1, w = r.tall ?? or, p = Sa(w), k = 0, S = null, R = null, O = null, z = null, T = !1, N = !1, H = 0, q = 0, P = 0, W = r.onState || (() => {
  }), U = !0, se = 0, ne = !1, De = !1, le = !1;
  function ge(b) {
    if (H <= 0) return;
    const E = s.length, L = me ? me.began : p;
    if (g = Yo(s, a, g, H, b, h, v, _, L), s.length > E) {
      const F = s[s.length - 1];
      k = F.top + F.height + Ht;
      for (const G of s.slice(E)) o.push(...uo(G, a, H, h));
    }
    Ne();
  }
  function X() {
    if (R === null || T || H <= 0 || g >= R) return 0;
    const b = s.length ? g / s.length : Math.max(1, H / p), E = s.length ? k / s.length : p + Ht, L = Math.round((R - g) / b * E);
    return Math.max(0, Math.min(L, T1 - k));
  }
  function Ne() {
    e.style.height = k + X() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function pe() {
    return window.scrollY - e.offsetTop;
  }
  function ce(b) {
    for (const G of [i, c])
      for (let ie = G.length - 1; ie >= 0; ie--)
        if (G[ie].classList.contains("stacked") === b) return G.splice(ie, 1)[0];
    const E = document.createElement("div");
    E.className = b ? "tile stacked" : "tile", E.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => E.classList.add("loaded")), F.addEventListener("error", () => E.classList.add("missing")), L.appendChild(F), E.appendChild(L), Tn.set(E, { img: F, photo: L, cards: [], frames: [], sharp: null, edge: 0, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function Me(b, E, L = !1) {
    const F = Tn.get(E);
    for (const G of [F.img, ...F.cards.map((ie) => ie.firstChild)])
      G.complete || G.removeAttribute("src");
    if (je(F), F.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(b), F.kept = L && !E.contains(document.activeElement), F.kept) {
      i.push(E);
      return;
    }
    E.remove(), c.push(E);
  }
  function $(b) {
    const E = Tn.get(b);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((F) => F.firstChild.complete) && b.classList.add("dealt");
  }
  function he(b, E) {
    const L = Tn.get(b);
    for (; L.cards.length < E; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const G = document.createElement("img");
      G.decoding = "async", G.draggable = !1, G.fetchPriority = "low", G.addEventListener("load", () => {
        F.classList.add("in"), $(b);
      }), G.addEventListener("error", () => $(b)), F.appendChild(G), b.insertBefore(F, b.firstChild), F.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(F);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function _e(b, E, L, F, G) {
    const ie = Tn.get(b);
    L.length && he(b, L.length), b.classList.remove("dealt"), ie.frames = L, ie.w = F, ie.h = G;
    for (const Ce of ie.cards)
      Ce.hidden || (Ce.hidden = !0, Ce.className = "print");
    ie.tally && (ie.tally.firstChild.data = String(E.n));
  }
  function Ee(b, E) {
    const L = Dc(h, b.frames.length, b.w, b.h);
    b.frames.forEach((F, G) => {
      const ie = b.cards[G];
      ie.dataset.id = String(F.id), ie.className = E ? "print" : "print prompt", ie.style.setProperty("--rest", re(L[G].rest)), ie.style.setProperty("--open", re(L[G].open)), ie.hidden = !1, ie.firstChild.src = Xg(F.s);
    });
  }
  const Te = /* @__PURE__ */ new Set();
  let xe = 0;
  function $e(b = pe()) {
    if (!r.sharp || !U || me || Be >= bo) return;
    const E = window.innerHeight, L = [];
    for (const [F, G] of l) {
      const ie = Tn.get(G), Ce = a[F];
      if (!ie.sharp && (Te.has(Ce.s) || !wv(Ce, ie.w, ie.h, devicePixelRatio))) continue;
      const rt = Math.max(ie.w, ie.h) * devicePixelRatio;
      ie.sharp && Wo(rt) > ie.edge && je(ie);
      const nt = Math.abs(ie.y + ie.h / 2 - b - E / 2) - ie.h / 2;
      ie.sharp && nt > E * 1.5 ? je(ie) : !ie.sharp && nt < E && L.push({ el: G, item: Ce, away: nt, long: rt });
    }
    L.sort((F, G) => F.away - G.away);
    for (const { el: F, item: G, long: ie } of L.slice(0, P1 - xe))
      ze(Tn.get(F), G.s, ie);
  }
  async function ze(b, E, L) {
    const F = new Image();
    b.sharp = F, b.edge = Wo(L), F.alt = "", F.draggable = !1, F.src = pl(E, L), xe++;
    try {
      await F.decode(), b.sharp === F && b.img.after(F);
    } catch {
      b.sharp === F && (b.sharp = null, Te.add(E));
    }
    xe--, $e();
  }
  function je(b) {
    b.sharp && (b.sharp.remove(), b.sharp.complete || b.sharp.removeAttribute("src"), b.sharp = null);
  }
  const re = ({ y: b, s: E }) => `translateY(${b.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Ae = 0;
  function Ve(b = pe()) {
    if (clearTimeout(Ae), Ae = 0, h === "plain" || !U) return;
    const E = window.innerHeight, L = b - E / 2, F = xn(s, L, L + E * 2);
    if (F)
      for (let G = s[F[0]].from; G < s[F[1]].to; G++) {
        const ie = Tn.get(l.get(G));
        if (!ie || ie.asked || (ie.asked = !0, !ie.frames.length)) continue;
        const Ce = l.get(G).classList.contains("backed");
        Ee(ie, Be === 0 && !ie.kept && !Ce && ut.has(G));
      }
  }
  let et = 0, Ze = 0, Be = 0;
  function tt(b) {
    Be < bo ? (Ve(b), $e(b)) : (clearTimeout(Ae), Ae = setTimeout(() => {
      Be = 0, Ve(), $e();
    }, wo));
  }
  function be(b, E, L, F, G, ie) {
    let Ce = l.get(b);
    const rt = a[b];
    if (!Ce) {
      const nt = Uo(h, rt);
      Ce = ce(nt.length > 0), Ce.dataset.index = String(b);
      const ct = Tn.get(Ce).img;
      _e(Ce, rt, nt, F, G), ct.fetchPriority = ie ? "high" : "low", Ce.classList.remove("loaded", "missing"), ct.src = Ko(rt.s);
      const Ft = d?.has(rt.s) ?? !1;
      Ce.classList.toggle("backed", Ft), Ft || u.push(b), r.fill && r.fill(Ce, rt), Ce.isConnected || e.appendChild(Ce), l.set(b, Ce);
    }
    Tn.get(Ce).y = L, Ce.style.width = F + "px", Ce.style.height = G + "px", Ce.style.transform = "translate(" + E + "px," + L + "px)";
  }
  function Ie(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function qe(b, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (Tn.get(b).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function at() {
    P = 0;
    const b = performance.now() + E1, E = [];
    for (const F of u) {
      const G = l.get(F);
      G && !G.classList.contains("loaded") && E.push(F);
    }
    E.sort((F, G) => Number(ut.has(G)) - Number(ut.has(F)));
    let L = 0;
    for (; L < E.length && performance.now() < b; ) {
      const F = E[L++];
      qe(l.get(F), a[F]);
    }
    u.length = 0;
    for (const F of E.slice(L)) u.push(F);
    u.length && (P = requestAnimationFrame(at));
  }
  const Xe = /* @__PURE__ */ new Map(), We = [];
  let st = "";
  function Tt(b, E) {
    const L = o.length ? xn(o, b - E, b + E * 2) : null, F = L ? L.join() : "";
    if (F !== st) {
      st = F;
      for (const [G, ie] of Xe)
        L && G >= L[0] && G <= L[1] || (Xe.delete(G), ie.remove(), We.push(ie));
      for (let G = L?.[0] ?? 0; L && G <= L[1]; G++) {
        if (Xe.has(G)) continue;
        const ie = o[G], Ce = We.pop() ?? r.makeHead();
        Ce.dataset.head = String(G), xt(Ce, ie), e.appendChild(Ce), Xe.set(G, Ce);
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
    const E = rr(a, b, v);
    let L = b + 1;
    for (; L < a.length && rr(a, L, v) === E; ) L++;
    return a.slice(b, L);
  }
  let At = 0;
  const ut = /* @__PURE__ */ new Set();
  let j = 0, K = 0;
  function fe(b, E, L) {
    cancelAnimationFrame(j), j = 0;
    const F = L || !d ? 1 / 0 : performance.now() + S1, G = s[b[0]].from, ie = s[b[1]].to, Ce = [];
    for (const zt of l.keys()) (zt < G || zt >= ie) && Ce.push(zt);
    const rt = [];
    for (let zt = b[0]; zt <= b[1]; zt++) rt.push(zt);
    const nt = window.innerHeight, ct = (zt) => zt.top < E + nt && zt.top + zt.height > E, Ft = (zt) => ct(zt) ? 0 : zt.top < E === ne ? 1 : 2;
    rt.sort((zt, an) => Ft(s[zt]) - Ft(s[an]) || (ne ? an - zt : zt - an)), ut.clear();
    for (const zt of rt) {
      if (!ct(s[zt])) break;
      for (let an = s[zt].from; an < s[zt].to; an++) ut.add(an);
    }
    let jn = !1, Ha = 0;
    const Wr = !we(E, nt);
    for (const zt of rt) {
      const an = s[zt];
      if (!(l.has(an.from) && l.has(an.to - 1))) {
        if (!(Wr && ct(an)) && F < 1 / 0 && (jn = Ha++ >= k1 || performance.now() > F))
          break;
        for (let gs = an.from; gs < an.to && Ce.length; gs++) {
          const Ya = Ce.pop();
          Me(Ya, l.get(Ya), !0);
        }
        Pe(an, ct(an));
      }
    }
    for (const zt of i) zt.remove();
    for (c.push(...i.splice(0)); Ce.length && !(jn ||= performance.now() > F); ) {
      const zt = Ce.pop();
      Me(zt, l.get(zt));
    }
    jn && (j = requestAnimationFrame(() => te())), u.length && !P && (P = requestAnimationFrame(at));
  }
  function Pe(b, E) {
    for (const L of Yr(b, a, H, h))
      be(L.index, L.x, b.top + L.dy, L.w, b.height - L.dy, E);
  }
  function te(b = !1) {
    if (!U || me) return;
    const E = window.innerHeight, L = window.scrollY, F = L - e.offsetTop, G = performance.now();
    if (L !== et) {
      ne = L > 0 && L < et;
      const ct = Math.max(1, G - Ze);
      Be += (Math.abs(L - et) / ct - Be) * (1 - Math.exp(-ct / A1)), et = se = L, Ze = G;
    } else G - Ze >= wo && (Be = 0);
    d?.paint({
      rows: s,
      items: a,
      width: H,
      look: h,
      top: F,
      upward: ne,
      vh: E,
      whole: k,
      between: (ct, Ft) => xn(s, ct, Ft)
    }), Tt(F, E);
    const ie = we(F, E), Ce = ie ? pi : ne ? _o : mi, rt = ie ? pi : ne ? mi : _o, nt = xn(s, F - E * Ce, F + E * (1 + rt));
    if (nt) {
      if (L !== At && (At = L, He = ne ? Math.max(0, s[nt[0]].from - x1) : s[nt[0]].from), clearTimeout(K), !b && Be >= bo && ie) {
        clearTimeout(Ae), K = setTimeout(te, wo);
        return;
      }
      fe(nt, F, b), tt(F);
    }
  }
  function we(b, E) {
    const L = d && xn(s, b, b + E);
    if (!L) return !1;
    const F = s[L[0]].from, G = s[L[1]].to;
    let ie = 0;
    for (let Ce = F; Ce < G; Ce++) d.has(a[Ce].s) || ie++;
    return ie <= (G - F) * 0.1;
  }
  function Re(b = pe()) {
    return H <= 0 || !U ? !1 : k - (b + window.innerHeight) < vi;
  }
  function C() {
    return r.readAhead && U && H > 0 && !T && a.length < y1;
  }
  function Q() {
    C() ? Se(!0) : d ? d.load() : Y();
  }
  function Y() {
    for (let b = 0; b < gi; b++) it();
  }
  let ae = Promise.resolve();
  function Se(b = !1) {
    return N || T || le || (N = !0, ae = ve(b)), ae;
  }
  function ye(b) {
    typeof b.stacks == "number" ? (R = b.stacks, O = typeof b.total == "number" ? b.total : null, z = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function ve(b) {
    const E = q;
    let L = !1;
    W({ loading: !b, count: a.length, exhausted: T, total: R, tiles: O, stacked: z });
    try {
      do {
        const F = await r.fetchPage(S);
        if (E !== q) return;
        for (const G of F.photos) a.push(G);
        S = F.next, T = S === null, ye(F), ge(T), d?.spoil(), te(), d?.load(), W({ loading: !b, count: a.length, exhausted: T, total: R, tiles: O, stacked: z });
      } while (!T && Re());
    } catch (F) {
      L = !0, E === q && W({ error: String(F) });
    } finally {
      E === q && (N = !1, W({ loading: !1, count: a.length, exhausted: T, total: R, tiles: O, stacked: z }), L || Q());
    }
  }
  const ke = /* @__PURE__ */ new Set();
  let Oe = 0, He = 0;
  function Ge(b) {
    for (let E = 0; E < a.length; E++) {
      He >= a.length && (He = 0);
      const L = b(a[He]);
      if (L) return L;
      He++;
    }
    return null;
  }
  const Qe = () => Ge(({ s: b }) => ke.has(b) || d?.has(b) ? null : b);
  function Ye(b) {
    const E = /* @__PURE__ */ new Set(), L = ({ s: ie }) => !E.has(ie) && !d.asked(ie), F = (ie) => L(ie) ? ie.s : null, G = (ie) => Uo(h, ie).find(L)?.s;
    for (const ie of [F, G])
      for (let Ce; E.size < b && (Ce = Ge(ie)); ) E.add(Ce);
    return [...E];
  }
  async function it() {
    if (!r.readAhead || r.sparing || Oe >= gi) return;
    Oe++;
    let b = 0;
    for (let E; U && !N && b < 3 && (E = Qe()) !== null; ) {
      ke.add(E);
      try {
        await (await fetch(Ko(E), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, ke.delete(E), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    Oe--;
  }
  let mt = 0;
  function St() {
    U && (se = window.scrollY, !mt && (mt = requestAnimationFrame(() => {
      mt = 0;
      const b = pe();
      te(), wt && Nr(), Re(b) && Se();
    })));
  }
  let Rt = null;
  function qt() {
    const b = xn(s, pe(), pe() + window.innerHeight), E = [];
    if (b)
      for (const L of s.slice(b[0], b[1] + 1))
        for (let F = L.from; F < L.to; F++)
          E.push({ id: a[F].id, at: F, offset: L.top - pe() });
    return E;
  }
  function Jt() {
    if (Rt?.y === window.scrollY) return [Rt.anchor];
    const b = qt(), E = b.filter((L) => L.offset >= e.offsetTop);
    return E.length ? E : b;
  }
  function Yt(b, E = null) {
    _n(), It = null;
    const L = E ?? qt();
    for (const [Ce, rt] of Array.from(l)) Me(Ce, rt);
    s.length = 0, kt(), u.length = 0, g = 0, k = 0, d?.spoil();
    const F = L.find((Ce) => Ce.offset >= e.offsetTop) ?? L[0];
    let G = Rt && Rt.y === window.scrollY ? Rt.anchor : F;
    if (b) {
      b();
      const Ce = new Map(a.flatMap((nt, ct) => (nt.m ?? [nt]).map((Ft) => [Ft.id, ct]))), rt = L.filter((nt) => Ce.has(nt.id)).map((nt) => ({ ...nt, at: Ce.get(nt.id), by: Math.abs(Ce.get(nt.id) - nt.at) }));
      G = rt.reduce((nt, ct) => ct.by < nt.by ? ct : nt, rt[0]);
    }
    ge(T);
    const ie = G && s.find((Ce) => Ce.to > G.at);
    ie && window.scrollY > 0 ? (window.scrollTo(0, ie.top + e.offsetTop - G.offset), Rt = { anchor: G, y: window.scrollY }) : Rt = null, te(!0), r.laid?.(), Re() && Se();
  }
  let me = null, It = null;
  const rn = () => U && d !== null && we(pe(), window.innerHeight);
  function ue(b, E) {
    const L = b.rows.find((F) => F.to > E.at) ?? b.rows[b.rows.length - 1];
    return b.middle = E.at < 0 ? 0 : L.top + L.height / 2, b;
  }
  function Fe(b) {
    const E = -Vt(b), L = xn(b.rows, E, E + window.innerHeight) ?? [0, 0], { from: F } = b.rows[L[0]], { to: G } = b.rows[L[1]];
    return (ie) => r1(Ke(ie).rows, F, G);
  }
  function Ke(b) {
    let E = me.views.get(b);
    if (E) return E;
    E = b === me.began ? { rows: s, packed: g } : { rows: [] }, E.packed ??= Yo(E.rows, a, 0, H, T, h, v, _, b);
    const L = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: b, items: a, width: H, look: h, whole: L.top + L.height + Ht }), me.views.set(b, ue(E, me.anchor)), E;
  }
  function gt() {
    const b = window.scrollY;
    if (!me && It?.y === b) return It.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [L] = xn(s, pe() + E, pe() + E), F = (ie) => Math.abs(ie.x + ie.w / 2 - H / 2), { index: G } = Yr(s[L], a, H, h).reduce((ie, Ce) => F(Ce) < F(ie) ? Ce : ie);
    return { at: G, y: s[L].top + s[L].height / 2 - pe() };
  }
  function Gt(b) {
    const E = performance.now();
    if (!me) {
      const L = gt(), F = e.offsetTop;
      me = {
        began: p,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: L,
        size: p,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: F,
        foot: document.documentElement.scrollHeight - F - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(lr)
      }, me.a = Ke(p), clearTimeout(K), clearTimeout(Ae), cancelAnimationFrame(j);
    }
    me.dragged = E - me.since < bi, me.since = E, w = b, p = Sa(b);
  }
  const Vt = (b) => t1({
    middle: b.middle,
    y: me.anchor.y,
    whole: b.whole,
    head: me.head,
    foot: T ? me.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Fn(b) {
    const E = me.dragged && b - me.since < bi;
    let L = E ? w : p;
    if (me.b && !E) {
      const { a: { size: F }, b: { size: G } } = me;
      if (L > Math.min(F, G) && L < Math.max(F, G)) {
        const ie = Fe(me.a);
        L = oi(ie(p), ie(F), ie(G)) < 0.5 ? F : G;
      }
    }
    for (Object.assign(me, $p(me, L, Math.min(40, b - me.then), E), { then: b }); ; ) {
      if (!me.b) {
        const { size: G, a: ie } = me;
        if (G === ie.size) return 0;
        const Ce = G > ie.size ? Math.max(G, L) : Math.min(G, L), rt = si(ie.size, Ce, E ? Fe(ie) : null);
        if (rt === null) return 0;
        me.b = Ke(rt);
      }
      const F = oi(me.size, me.a.size, me.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (me.a = me.b), me.b = null;
    }
  }
  function lr() {
    const b = performance.now(), E = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - me.y) > E) {
      me.anchor = gt();
      for (const Ft of me.views.values()) ue(Ft, me.anchor);
      me.near = me.ahead = null;
    } else L !== me.y && (me.anchor = { ...me.anchor, y: me.anchor.y - (L - me.y) });
    me.y = L;
    const F = Fn(b), { a: G } = me, ie = me.b ?? G, Ce = [G, ie].map(Vt), rt = (Ft) => Ft?.a === G && Ft.b === ie && Ft.spans.every(([jn, Ha], Wr) => -Ce[Wr] >= jn && E - Ce[Wr] <= Ha);
    rt(me.near) ? me.b && yr(E) : (me.near = rt(me.ahead) ? me.ahead : Or(G, ie, E), me.ahead = null, ca());
    const { near: nt } = me, ct = L - me.head;
    e.classList.add("zooming"), d.glide(nt, Ce.map((Ft, jn) => Ft + nt.down[jn]), F, { width: H, top: ct, vh: E }), hn(Ce, F, ct), !me.b && me.size === p && b - me.since > z1 ? Pn() : me.frame = requestAnimationFrame(lr);
  }
  function Or(b, E, L) {
    const F = L * 0.4, G = [b, E].map(Vt).map((rt) => [-rt - F, L - rt + F]), ie = n1(b, E, G[0], G[1]), Ce = fn(E, 1, ie);
    return b !== E && Ce.push(...fn(b, 0, ie)), { a: b, b: E, near: ie, items: a, look: h, down: G.map(([rt]) => rt), spans: G, signs: Ce };
  }
  function yr(b) {
    if (me.ahead) return;
    const { a: E, b: L } = me, F = L.size > E.size ? 1 / 0 : 0;
    let G = !1;
    const ie = Fe(L), Ce = si(L.size, F, (rt) => me.views.has(rt) ? ie(rt) : G ? F : (G = !0, ie(rt)));
    Ce !== null && !G && (me.ahead = Or(L, Ke(Ce), b));
  }
  function ca() {
    for (const { el: b } of me.signs) b.remove();
    me.signs = me.near.signs, e.append(...me.signs.map(({ el: b }) => b));
  }
  function fn(b, E, L) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of L)
      (E ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const G = [];
    if (!F.size) return G;
    const ie = Math.max(...F.keys()), Ce = Math.min(...F.keys()), rt = b.rows.filter((nt) => nt.to > Ce && nt.from <= ie);
    for (const nt of rt.flatMap((ct) => uo(ct, a, H, h))) {
      const ct = F.get(nt.at);
      if (!ct) continue;
      const Ft = r.makeHead();
      Ft.classList.add("adrift"), xt(Ft, nt);
      const jn = E ? ct.b : ct.a;
      G.push({ el: Ft, box: ct, right: nt.x - jn.x, down: nt.top - jn.top });
    }
    return G;
  }
  function hn(b, E, L) {
    for (const { el: F, box: G, right: ie, down: Ce } of me.signs) {
      const rt = G.a.top + b[0], nt = G.a.x + (G.b.x - G.a.x) * E + ie, ct = rt + (G.b.top + b[1] - rt) * E + Ce + L;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + ct.toFixed(2) + "px)", G.only && (F.style.opacity = e1(G.only, E).toFixed(3));
    }
  }
  function _n() {
    if (me) {
      cancelAnimationFrame(me.frame);
      for (const { el: b } of me.signs) b.remove();
      me = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Pn() {
    const { a: b, anchor: E } = me, L = Math.round(me.head - Vt(b));
    if (_n(), b.rows !== s) {
      for (const [F, G] of Array.from(l)) Me(F, G);
      kt(), u.length = 0, s.length = 0;
      for (const F of b.rows) {
        s.push(F);
        for (const G of uo(F, a, H, h)) o.push(G);
      }
      g = b.packed, k = b.whole, ge(T);
    }
    if (Rt = null, !U) {
      se = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), et = se = window.scrollY, Ze = performance.now(), Be = 0, It = { anchor: E, y: window.scrollY }, te(), r.laid?.(), Re() && Se();
  }
  function ir() {
    me && (me.a = Ke(p), Pn());
  }
  async function Na() {
    const b = ++q;
    N = !0, W({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const rt = xn(s, pe(), pe() + window.innerHeight * (1 + _o));
      return rt ? s[rt[1]].to : 0;
    }, L = [], F = /* @__PURE__ */ new Map(), G = () => {
      if (!le || window.scrollY <= 0) return L.length >= E();
      const rt = Jt(), nt = rt.filter((ct) => F.has(ct.id)).map((ct) => F.get(ct.id));
      return nt.length * 2 > rt.length && L.length >= Math.max(...nt) + 2 * qt().length;
    };
    let ie = null, Ce = !1;
    try {
      do {
        const nt = await r.fetchPage(ie);
        if (b !== q) return;
        for (const ct of nt.photos) {
          if (le) for (const Ft of ct.m ?? [ct]) F.set(Ft.id, L.length);
          L.push(ct);
        }
        ie = nt.next, ye(nt);
      } while (ie !== null && !G());
      const rt = le ? Jt() : null;
      le = !1, N = !1, S = ie, T = ie === null, Yt(() => {
        a.length = 0;
        for (const nt of L) a.push(nt);
      }, rt);
    } catch (rt) {
      Ce = !0, b === q && W({ error: String(rt) });
    } finally {
      b === q && (Ce && (N = !1), W({ loading: !1, count: a.length, exhausted: T, total: R, tiles: O, stacked: z }), Ce || Q());
    }
  }
  function ua() {
    if (!U) return;
    const b = e.clientWidth;
    b === H || b <= 0 || (H = b, Yt());
  }
  let Zn = !1, wt = null, Dn = 0, Cn = null, da = !1;
  function Ur(b, E) {
    const L = e.getBoundingClientRect();
    return { x: b - L.left, y: E - L.top };
  }
  function Ia(b) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", e.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = b.right - b.left + "px", Cn.style.height = b.bottom - b.top + "px", Cn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Nr() {
    if (!wt) return;
    const { x: b, y: E } = Ur(wt.cx, wt.cy);
    if (!wt.live) {
      if (Math.abs(b - wt.ax) < _i && Math.abs(E - wt.ay) < _i) return;
      wt.live = !0, r.sweepStart(wt.index === null ? null : a[wt.index], wt.index);
    }
    const L = {
      left: Math.min(wt.ax, b),
      right: Math.max(wt.ax, b),
      top: Math.min(wt.ay, E),
      bottom: Math.max(wt.ay, E)
    };
    Ia(L), r.sweepMove(fo(s, a, H, L, h).map((F) => a[F]));
  }
  function Kr(b) {
    if (ir(), da = !1, !Zn || b.button !== 0 || b.shiftKey) return;
    const { x: E, y: L } = Ur(b.clientX, b.clientY), G = fo(s, a, H, { left: E, top: L, right: E, bottom: L }, h);
    wt = {
      ax: E,
      ay: L,
      cx: b.clientX,
      cy: b.clientY,
      index: G.length ? G[0] : null,
      live: !1
    }, window.addEventListener("pointermove", fa), window.addEventListener("pointerup", cr), window.addEventListener("pointercancel", cr);
  }
  function fa(b) {
    wt && (wt.cx = b.clientX, wt.cy = b.clientY, !Dn && (Dn = requestAnimationFrame(() => {
      Dn = 0, Nr();
    })));
  }
  function cr(b) {
    if (!wt) return;
    window.removeEventListener("pointermove", fa), window.removeEventListener("pointerup", cr), window.removeEventListener("pointercancel", cr), cancelAnimationFrame(Dn), Dn = 0, wt.cx = b.clientX, wt.cy = b.clientY, Nr();
    const E = wt.live;
    wt = null, Cn && (Cn.hidden = !0), E && (da = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Kr);
  function Fa(b) {
    const E = b.target.closest(".tile");
    if (E || !d) return E;
    const { x: L, y: F } = Ur(b.clientX, b.clientY), [G] = fo(s, a, H, { left: L, top: F, right: L, bottom: F }, h);
    return G === void 0 ? null : (te(!0), l.get(G) ?? null);
  }
  function ha(b) {
    if (da) {
      da = !1;
      return;
    }
    const E = b.target.closest(".day");
    if (E) {
      r.head(o[Number(E.dataset.head)], b);
      return;
    }
    const L = Fa(b);
    if (!L || !e.contains(L)) return;
    const F = Number(L.dataset.index), G = a[F];
    G && r.activate && r.activate(G, b, L, F);
  }
  e.addEventListener("click", ha);
  function fs(b) {
    const E = Tn.get(b.target.closest(".tile"));
    for (const L of E?.cards ?? []) L.classList.remove("prompt");
  }
  e.addEventListener("pointerover", fs);
  function hs(b) {
    const E = r.menu && Fa(b);
    if (!E) return;
    const L = Number(E.dataset.index);
    a[L] && r.menu(a[L], b, E, L);
  }
  e.addEventListener("contextmenu", hs), window.addEventListener("scroll", St, { passive: !0 });
  let Da = 0;
  const ja = new ResizeObserver(() => {
    clearTimeout(Da), Da = setTimeout(ua, 100);
  });
  ja.observe(e);
  const Ba = new IntersectionObserver(
    (b) => {
      U && b.some((E) => E.isIntersecting) && Se();
    },
    { rootMargin: "0px 0px " + vi + "px 0px" }
  );
  Ba.observe(t);
  let Qs = 3, qa = 0;
  function vs() {
    !r.readAhead || r.sparing || Qs-- <= 0 || (d = w1(e, {
      next: (b) => U ? Ye(b) : [],
      colour: Ie,
      arrived: () => {
        d.freshen() && te();
      },
      idle: Y,
      lost: () => {
        d = null, _n(), Yt(), Q(), qa = setTimeout(() => {
          vs(), Q();
        }, M1);
      }
    }));
  }
  return H = e.clientWidth, Se(), vs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, E = !1) {
      q++, _n(), v = b, _ = E, N = !1, le = !1;
      for (const [L, F] of Array.from(l)) Me(L, F);
      a.length = 0, s.length = 0, kt(), u.length = 0, g = 0, k = 0, Rt = It = null, S = null, R = null, O = null, z = null, T = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), te(), Se();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const E = typeof b == "number" ? b : null;
      E !== R && (R = E, Ne(), W({ total: R }));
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
    setLook(b, E = w, L = v, F = _) {
      const G = b === h && L === v && F === _;
      if (!(G && E === w)) {
        if (G && (me || rn())) {
          Gt(E);
          return;
        }
        h = b, w = E, p = Sa(E), v = L, _ = F, H = e.clientWidth, Yt(), Q();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== U && (U = b, ir(), clearTimeout(Ae), b && (window.scrollTo(0, se), ua(), te(!0), De ? this.refresh() : Re() ? Se() : Q()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return De = !U, De ? Promise.resolve() : (ae = Na(), ae);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return le = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const E = (F) => F.id === b || F.m?.some((G) => G.id === b);
      let L = 0;
      for (; ; ) {
        for (; L < a.length; L++) if (E(a[L])) return L;
        if (T) return -1;
        const F = a.length;
        if (await Se(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      me && (ir(), te(!0));
      const E = l.get(b);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), R1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (ir(); b >= g && !T; ) {
        const G = g;
        if (await Se(), g === G) break;
      }
      const E = s.find((G) => G.to > b);
      if (!E) return null;
      const L = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - L)), te(!0);
      const F = l.get(b);
      return F ? { item: a[b], tile: F } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ir,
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
      const E = q, L = rr(a, b, v);
      let F = b;
      for (; F > 0 && rr(a, F - 1, v) === L; ) F--;
      for (; ; ) {
        const G = ot(F), ie = a.length;
        if (T || F + G.length < ie - Js) return { from: F, day: L, items: G };
        if (await Se(), E !== q || a.length === ie) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, E) {
      return a.slice(Math.min(b, E), Math.max(b, E) + 1);
    },
    destroy() {
      q++, U = !1, e.removeEventListener("click", ha), e.removeEventListener("pointerover", fs), e.removeEventListener("contextmenu", hs), clearTimeout(Ae), e.removeEventListener("pointerdown", Kr), window.removeEventListener("pointermove", fa), window.removeEventListener("pointerup", cr), window.removeEventListener("pointercancel", cr), window.removeEventListener("scroll", St), ja.disconnect(), Ba.disconnect(), clearTimeout(Da), clearTimeout(K), clearTimeout(qa), cancelAnimationFrame(j), cancelAnimationFrame(P), _n(), d?.destroy(), cancelAnimationFrame(Dn), Cn?.remove();
    }
  };
}
var N1 = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function wi(e, t) {
  Mt(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), c = J(t, "tall", 3, or), i = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), g = J(t, "excludedDirs", 19, () => []), h = J(t, "selecting", 3, !1), v = J(t, "selectedKeys", 19, () => []), _ = J(t, "onActivate", 3, () => {
  }), w = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), k = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), R = J(t, "onState", 3, () => {
  }), O = J(t, "onSweepStart", 3, () => {
  }), z = J(t, "onSweepMove", 3, () => {
  }), T = J(t, "onSweepEnd", 3, () => {
  }), N = /* @__PURE__ */ ee(null), H = /* @__PURE__ */ ee(null), q = /* @__PURE__ */ ee(null), P = null, W = "", U = "";
  const se = /* @__PURE__ */ I(() => new Set(v())), ne = { null: "exclude", exclude: "include", include: "clear" };
  function De(C) {
    const Q = C.toLowerCase().startsWith(za.toLowerCase()) ? C.slice(za.length + 1) : C;
    return Q.length > 64 ? "…" + Q.slice(-64) : Q;
  }
  function le(C) {
    const Q = document.createElement("div");
    Q.className = "tile-path", C.appendChild(Q);
    const Y = document.createElement("button");
    Y.className = "chip", Y.type = "button", C.appendChild(Y);
    const ae = document.createElement("button");
    ae.className = "dirchip", ae.type = "button", ae.textContent = "Exclude folder", C.appendChild(ae);
  }
  function ge(C, Q) {
    const Y = C.querySelector(".tile-path");
    Y && (Y.textContent = Q.p ? De(Q.p) : "");
    const ae = C.querySelector(".dirchip");
    if (ae) {
      const ye = Rc(Q.p ?? ""), ve = ye !== "" && fl(g(), ye);
      ae.hidden = ye === "", ae.disabled = ve, ae.dataset.state = ve ? "exclude" : "none", ae.title = ve ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const Se = C.querySelector(".chip");
    Se && (Se.dataset.state = Q.o || "none", Se.textContent = Q.o === "exclude" ? "Excluded" : Q.o === "include" ? "Kept" : "Exclude this file", Se.title = Q.o === "exclude" ? "You excluded this file. Click to keep it" : Q.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const X = /* @__PURE__ */ I(() => d() === "off" ? null : u()), Ne = /* @__PURE__ */ I(() => d() === "beside"), pe = qp();
  let ce = !0, Me = !1;
  function $() {
    if (ce && n(N).clientWidth > 0) {
      const C = Sa(c());
      pe.update(P.itemsBetween(0, 1 / 0), n(N).clientWidth, l(), Me, n(X), n(Ne), C), ce = !1;
    }
    return pe;
  }
  const he = (C) => i() ? $().dayAt(C) : void 0;
  let _e = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Ee() {
    ce = !0, n(X) && requestIdleCallback(() => {
      n(N) && n(X) && y(_e, $() && Me ? pe.months() : []);
    });
  }
  let Te = null;
  function xe(C) {
    const Q = C.target.closest(".tile");
    if (!Q || C.ctrlKey || C.altKey || C.metaKey) return;
    const Y = Number(Q.dataset.index);
    if (C.key === "Tab" && C.shiftKey) {
      n(q).tabIndex = -1, setTimeout(() => n(q).tabIndex = 0);
      return;
    }
    if (C.key === "Enter" || C.key === " " && h()) {
      C.preventDefault(), C.repeat || _()(P.at(Y).item, Q, Y, C.shiftKey);
      return;
    }
    const ae = $().step(Y, C.key, window.innerHeight - n(N).offsetTop, Te);
    ae && (C.preventDefault(), Te = ae.goal, ae.at !== Y && $e(ae.at));
  }
  async function $e(C) {
    ze(C), P.at(C).tile || await P.walkTo(C), P.focus(C);
  }
  function ze(C) {
    const { top: Q, height: Y, lead: ae } = pe.rowOf(C), Se = Q - ae, ye = Y + ae, ve = h() ? 78 : 14, ke = Se + ye + n(N).offsetTop + ve - window.innerHeight;
    window.scrollY > Se ? window.scrollTo(0, Se) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function je() {
    P.finishZoom();
    const C = $().firstBelow(window.scrollY);
    C >= 0 && $e(C);
  }
  function re(C) {
    const Q = C.target.closest(".tile"), Y = Q && P.at(Number(Q.dataset.index)).item;
    if (!Y) return;
    const ae = Y.d ? Rr(Y.d) : "No date";
    Q.setAttribute("role", "button"), Q.setAttribute("aria-label", Y.n > 1 ? `${ae}, stack of ${Y.n}` : ae);
  }
  function Ae() {
    n(q).tabIndex = 0, n(q).addEventListener("focus", je), n(N).addEventListener("keydown", xe), n(N).addEventListener("pointerdown", () => Te = null), n(N).addEventListener("focusin", re);
  }
  function Ve(C) {
    const Q = document.createElement("span");
    Q.className = "tick", C.appendChild(Q);
  }
  function et(C, Q) {
    C.dataset.selected = n(se).has(Hs(Q)) ? "on" : "off";
  }
  function Ze() {
    const C = document.createElement("div");
    C.className = "day", C.setAttribute("role", "heading"), C.setAttribute("aria-level", "2");
    const Q = document.createElement("button");
    Q.type = "button", Q.className = "day-name", Q.tabIndex = -1;
    const Y = document.createElement("button");
    return Y.type = "button", Y.className = "day-all", Y.tabIndex = -1, C.append(Q, Y), C;
  }
  function Be(C, Q, Y, ae) {
    const Se = Qd(Q, Y);
    C.replaceChildren(...["date", "weekday", "month", "year"].map((ye) => {
      const ve = document.createElement("span");
      return ve.className = ye, ve.textContent = Se[ye], ve;
    })), C.classList.toggle("first", Y), C.classList.toggle("leads", ae);
  }
  function tt(C, { day: Q, month: Y, w: ae, beside: Se, leads: ye }, ve) {
    C.classList.toggle("beside", Se === !0);
    const [ke, Oe] = C.children;
    Se ? Be(ke, Q, Y, ye) : ke.replaceChildren(...$d(Q, Y, ae).flatMap(([Ye, it], mt) => {
      const St = document.createElement("strong");
      return St.textContent = Ye, [mt ? " · " : "", St, it && " " + it];
    }));
    const He = Q ? Rr(Q) : "No date";
    ke.title = h() || !Q ? "" : `See only ${He}`;
    const Ge = h() ? ve.filter((Ye) => n(se).has(Hs(Ye))).length : 0, Qe = Ge ? Ge === ve.length ? "all" : "some" : "none";
    Oe.dataset.state = Qe, Oe.title = Qe === "all" ? "Deselect the whole day" : "Select the whole day", Oe.setAttribute("aria-label", `Select the whole day, ${He}`), Oe.setAttribute("aria-pressed", Qe === "some" ? "mixed" : String(Qe === "all"));
  }
  mn(() => (P = O1(n(N), n(H), {
    fetchPage: (C) => t.fetchPage(C),
    thumbHash: Mc,
    average: Uf,
    readAhead: !o(),
    sparing: On,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Ve,
    fill: o() ? ge : et,
    look: $t(() => l()),
    tall: $t(() => c()),
    order: $t(() => n(X)),
    beside: $t(() => n(Ne)),
    makeHead: Ze,
    fillHead: tt,
    head: ({ day: C, at: Q }, Y) => {
      Y.target.closest(".day-all, .day-name") && p()(C, Q);
    },
    laid: Ee,
    menu: w() ? (C, Q, Y, ae) => {
      Q.preventDefault(), w()(C, Y, ae, Q.clientX, Q.clientY);
    } : null,
    onState: (C) => {
      Me = C.exhausted ?? Me, Ee(), R()(C);
    },
    sweepStart: (C, Q) => O()(C, Q),
    sweepMove: (C) => z()(C),
    sweepEnd: () => T()(),
    activate: async (C, Q, Y, ae) => {
      if (Q.target.closest(".dirchip")) {
        S()(C);
        return;
      }
      if (!Q.target.closest(".chip")) {
        _()(C, Y, ae, Q.shiftKey);
        return;
      }
      const Se = ne[C.o ?? "null"];
      C.o = await k()(C, Se), ge(Y, C);
    }
  }), W = r(), U = a(), P.setSweeping(h()), P.setActive(i()), o() || Ae(), () => P?.destroy())), Ct(() => {
    P?.setSweeping(h());
  }), Ct(() => {
    const C = r(), Q = a(), Y = s(), ae = i(), Se = l(), ye = c(), ve = n(X), ke = n(Ne);
    P && (P.setActive(ae), ae && (ce = !0, C !== W ? (W = C, y(_e, []), P.setLook(Se, ye), P.reset(ve, ke)) : (P.setLook(Se, ye, ve, ke), Q !== U && P.regroup()), U = Q, Y !== null && P.setTotal(Y)));
  });
  function be() {
    P?.finishZoom();
  }
  function Ie(C) {
    return P?.walkTo(C);
  }
  function qe() {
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
  function Tt(C, Q) {
    return P?.itemsBetween(C, Q) ?? [];
  }
  async function xt(C) {
    return await P?.dayAround(C) ?? { from: C, day: null, items: [] };
  }
  let kt = "";
  Ct(() => {
    const C = g().join(`
`);
    !P || C === kt || (kt = C, P.refill());
  });
  let ot = null, At = !1;
  Ct(() => {
    const C = v(), Q = h();
    !P || C === ot && Q === At || (ot = C, At = Q, P.refill());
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
  }, j = N1();
  Nt("resize", nn, () => ce = !0);
  var K = Je(j);
  {
    var fe = (C) => {
      {
        let Q = /* @__PURE__ */ I(() => !i());
        Gp(C, {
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
    Z(K, (C) => {
      n(X) && C(fe);
    });
  }
  var Pe = m(K, 2);
  pn(Pe, (C) => y(q, C), () => n(q));
  var te = m(Pe, 2);
  let we;
  var Re = f(te);
  return pn(Re, (C) => y(H, C), () => n(H)), pn(te, (C) => y(N, C), () => n(N)), B(() => {
    de(Pe, "hidden", !i()), we = Ue(te, 1, "canvas", null, we, { selecting: h() }), de(te, "hidden", !i());
  }), x(e, j), Et(ut);
}
const Uc = "photos.stack", yi = { on: !0, level: null };
function I1(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...yi };
  }
  return t === null || typeof t != "object" ? { ...yi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function F1() {
  return I1(localStorage.getItem(Uc));
}
function xi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(Uc, JSON.stringify(r)), r;
}
function D1(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ki(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var j1 = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), B1 = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), q1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), H1 = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Y1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), U1 = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), K1 = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), W1 = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), G1 = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function V1(e, t) {
  Mt(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function i(_) {
    const w = t.screen.id === 0 && a().find((p) => p.predicate === _.key)?.term;
    return w ? Ds(w) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : zc(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = Wn(), h = Je(g);
  {
    var v = (_) => {
      var w = G1(), p = f(w), k = f(p), S = f(k);
      {
        var R = (q) => {
          var P = j1();
          x(q, P);
        };
        Z(S, (q) => {
          n(c) && q(R);
        });
      }
      var O = m(S), z = f(O), T = m(O, 3);
      {
        var N = (q) => {
          var P = B1(), W = f(P);
          B(() => D(W, t.screen.heading[1])), x(q, P);
        };
        Z(T, (q) => {
          t.screen.heading[1] && q(N);
        });
      }
      var H = m(p);
      ft(H, 21, r, $n, (q, P, W) => {
        const U = /* @__PURE__ */ I(() => n(u).get(n(P).key));
        var se = W1();
        let ne;
        var De = f(se);
        {
          var le = (ze) => {
            const je = /* @__PURE__ */ I(() => l().has(n(P).key));
            var re = H1(), Ae = f(re);
            let Ve;
            var et = f(Ae);
            {
              var Ze = (Be) => {
                var tt = q1();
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
              [() => i(n(P))]
            ), V("click", Ae, (Be) => {
              Be.stopPropagation(), t.oncheck(n(P), W, Be.shiftKey);
            }), x(ze, re);
          };
          Z(De, (ze) => {
            n(c) && ze(le);
          });
        }
        var ge = m(De), X = f(ge), Ne = f(X);
        {
          var pe = (ze) => {
            var je = Y1(), re = f(je);
            B(() => {
              de(je, "aria-label", d[n(U)]), de(re, "d", n(U) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(ze, je);
          };
          Z(Ne, (ze) => {
            n(U) && ze(pe);
          });
        }
        var ce = m(X, 2);
        {
          var Me = (ze) => {
            var je = U1(), re = f(je);
            B(
              (Ae) => {
                de(je, "aria-pressed", o() === n(P).key), D(re, Ae);
              },
              [() => i(n(P))]
            ), x(ze, je);
          }, $ = (ze) => {
            var je = cn();
            B((re) => D(je, re), [() => i(n(P))]), x(ze, je);
          };
          Z(ce, (ze) => {
            t.screen.sheet !== !1 ? ze(Me) : ze($, -1);
          });
        }
        var he = m(ge), _e = f(he), Ee = m(he), Te = f(Ee), xe = m(Ee);
        {
          var $e = (ze) => {
            var je = K1(), re = f(je);
            B(() => D(re, n(P).detail ?? "")), x(ze, je);
          };
          Z(xe, (ze) => {
            t.screen.heading[1] && ze($e);
          });
        }
        B(
          (ze, je) => {
            ne = Ue(se, 1, "svelte-1v3p82v", null, ne, {
              picked: o() === n(P).key,
              clickable: t.screen.sheet !== !1
            }), Ue(X, 1, `mark ${n(U) ?? "" ?? ""}`, "svelte-1v3p82v"), de(X, "title", d[n(U)] ?? ""), D(_e, ze), D(Te, je);
          },
          [() => dt(n(P).paths), () => In(n(P).bytes)]
        ), V("click", se, () => t.onpick(n(P))), x(q, se);
      }), B(() => D(z, t.screen.heading[0] ?? "")), x(_, w);
    };
    Z(h, (_) => {
      r().length && _(v);
    });
  }
  x(e, g), Et();
}
Lt(["click"]);
var X1 = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Z1 = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), J1 = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Q1 = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Si(e, t) {
  Mt(t, !0);
  let r = J(t, "error", 3, !1), a = J(t, "action", 3, null), s = J(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  mn(() => (i(), c));
  var u = Q1();
  let d;
  var g = f(u);
  {
    var h = (R) => {
      var O = X1();
      x(R, O);
    };
    Z(g, (R) => {
      r() && R(h);
    });
  }
  var v = m(g, 2), _ = f(v), w = m(v, 2);
  {
    var p = (R) => {
      var O = Z1(), z = f(O);
      B(() => D(z, a().label)), V("click", O, () => {
        a().run(), s()();
      }), x(R, O);
    };
    Z(w, (R) => {
      a() && R(p);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var O = J1();
      V("click", O, () => s()()), x(R, O);
    };
    Z(k, (R) => {
      r() && R(S);
    });
  }
  Xt(u, (R) => Zt?.(R)), B(() => {
    d = Ue(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), D(_, t.text);
  }), Nt("pointerenter", u, c), Nt("pointerleave", u, i), V("focusin", u, c), V("focusout", u, i), sr(1, u, () => Fs, () => ({ duration: 180 })), sr(2, u, () => Fs, () => ({ duration: 120 })), x(e, u), Et();
}
Lt(["focusin", "focusout", "click"]);
var $1 = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), em = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), tm = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), nm = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), rm = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), am = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), sm = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), om = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), lm = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), im = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), cm = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function um(e, t) {
  Mt(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set()));
  async function d(k) {
    y(i, new Set(n(i)).add(k), !0);
    const S = await t.onload(k), R = new Map(n(l)), O = new Set(n(u));
    S ? (R.set(k, S), O.delete(k)) : O.add(k), y(l, R, !0), y(u, O, !0), y(i, new Set([...n(i)].filter((z) => z !== k)), !0);
  }
  function g(k) {
    if (n(c).has(k)) {
      y(c, new Set([...n(c)].filter((S) => S !== k)), !0);
      return;
    }
    y(c, new Set(n(c)).add(k), !0), n(l).has(k) || d(k);
  }
  let h = -1;
  Ct(() => {
    const k = r();
    if (k !== h) {
      h = k, n(c).has(t.root) || y(c, new Set(n(c)).add(t.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const v = /* @__PURE__ */ I(() => {
    const k = [], S = (T, N, H, q, P, W) => {
      const U = n(l).get(T), se = n(c).has(T);
      if (k.push({
        key: T,
        name: N,
        depth: H,
        paths: q,
        bytes: P,
        deeper: W,
        expanded: se,
        here: U?.here ?? null,
        truncated: !!U?.truncated,
        loading: n(i).has(T),
        failed: n(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: fl(a(), T)
      }), !(!se || !U))
        for (const ne of U.children)
          S(ne.path, ne.name, H + 1, ne.paths, ne.bytes, ne.deeper);
    }, R = n(l).get(t.root), O = R ? R.children.reduce((T, N) => T + N.paths, 0) + R.here.paths : 0, z = R ? R.children.reduce((T, N) => T + N.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, z, !0), k;
  }), _ = 8;
  var w = cm(), p = m(f(w), 2);
  ft(p, 17, () => n(v), (k) => k.key, (k, S) => {
    var R = im(), O = Je(R);
    let z;
    var T = f(O);
    let N;
    var H = m(T, 2);
    {
      var q = (Ee) => {
        var Te = em(), xe = f(Te);
        {
          var $e = (je) => {
            var re = cn("…");
            x(je, re);
          }, ze = (je) => {
            var re = $1(), Ae = f(re);
            B(() => de(Ae, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(je, re);
          };
          Z(xe, (je) => {
            n(S).loading ? je($e) : je(ze, -1);
          });
        }
        B(() => {
          de(Te, "aria-expanded", n(S).expanded), de(Te, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), de(Te, "title", n(S).expanded ? "Close" : "Open");
        }), V("click", Te, () => g(n(S).key)), x(Ee, Te);
      }, P = (Ee) => {
        var Te = tm();
        x(Ee, Te);
      };
      Z(H, (Ee) => {
        n(S).deeper ? Ee(q) : Ee(P, -1);
      });
    }
    var W = m(H, 2);
    {
      var U = (Ee) => {
        var Te = nm(), xe = f(Te);
        B(() => D(xe, n(S).key)), x(Ee, Te);
      }, se = (Ee) => {
        var Te = rm(), xe = f(Te);
        B(() => {
          de(Te, "title", `Show the kept files in ${n(S).key ?? ""}`), D(xe, n(S).name);
        }), V("click", Te, () => t.onpick(n(S))), x(Ee, Te);
      };
      Z(W, (Ee) => {
        n(S).depth === 0 ? Ee(U) : Ee(se, -1);
      });
    }
    var ne = m(W, 2), De = f(ne), le = m(ne, 2), ge = f(le), X = m(le, 2), Ne = f(X);
    {
      var pe = (Ee) => {
        var Te = am();
        B(() => {
          Te.disabled = o() || n(S).excluded, de(Te, "aria-label", `Exclude ${n(S).name ?? ""}`), de(Te, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), V("click", Te, () => t.onexclude(n(S))), x(Ee, Te);
      };
      Z(Ne, (Ee) => {
        n(S).depth > 0 && Ee(pe);
      });
    }
    var ce = m(O, 2);
    {
      var Me = (Ee) => {
        var Te = sm();
        let xe;
        B(($e) => xe = Ot(Te, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Ee, Te);
      }, $ = (Ee) => {
        var Te = om();
        let xe;
        var $e = f(Te);
        B(
          (ze, je, re) => {
            xe = Ot(Te, "", xe, ze), D($e, `${je ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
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
    var he = m(ce, 2);
    {
      var _e = (Ee) => {
        var Te = lm();
        let xe;
        B(($e) => xe = Ot(Te, "", xe, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Ee, Te);
      };
      Z(he, (Ee) => {
        n(S).truncated && Ee(_e);
      });
    }
    B(
      (Ee, Te, xe) => {
        z = Ue(O, 1, "row svelte-pucy57", null, z, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), N = Ot(T, "", N, Ee), D(De, Te), D(ge, xe);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, _) * 11}px` }),
        () => dt(n(S).paths),
        () => In(n(S).bytes)
      ]
    ), x(k, R);
  }), x(e, w), Et();
}
Lt(["click"]);
var dm = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), fm = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), hm = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), vm = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), gm = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), pm = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), mm = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), _m = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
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
  let c = /* @__PURE__ */ ee(Pt(of())), i = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(Pt(ul())), g = /* @__PURE__ */ ee(Pt(window.innerWidth));
  const h = (U) => n(d) === "light" ? U.light : U.dark, v = (U) => U in Zr ? Zr : Tr, _ = (U) => `rgba(${U.r}, ${U.g}, ${U.b}, ${U.a})`, w = /* @__PURE__ */ I(() => JSON.stringify(n(c), null, 2));
  mn(() => {
    const U = localStorage.getItem(r);
    if (U)
      try {
        y(c, so(JSON.parse(U)), !0);
        return;
      } catch {
      }
    ll();
  });
  function p(U) {
    y(c, so({ ...n(c), ...U }), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function k(U) {
    y(c, so(U), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function S(U) {
    p({ [U]: v(U)[U] });
  }
  function R() {
    y(d, dl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var z = _m();
  let T;
  var N = f(z), H = m(f(N), 4), q = f(H), P = m(N, 2);
  {
    var W = (U) => {
      var se = mm();
      {
        const Ve = (Ze, Be = yt, tt = yt, be = yt) => {
          var Ie = dm();
          let qe;
          B(() => {
            qe = Ue(Ie, 1, "undo svelte-1hh0fwb", null, qe, { idle: !tt() }), de(Ie, "aria-label", `Reset ${Be() ?? ""}`);
          }), V("click", Ie, function(...at) {
            be()?.apply(this, at);
          }), x(Ze, Ie);
        };
        var ne = m(f(se), 2);
        ft(ne, 17, () => a, $n, (Ze, Be) => {
          var tt = hm(), be = f(tt), Ie = f(be), qe = m(be, 2), at = f(qe), Xe = m(qe, 2);
          ft(Xe, 17, () => n(Be).rows, $n, (We, st) => {
            var Tt = /* @__PURE__ */ I(() => ea(n(st), 5));
            let xt = () => n(Tt)[0], kt = () => n(Tt)[1], ot = () => n(Tt)[2], At = () => n(Tt)[3], ut = () => n(Tt)[4];
            const j = /* @__PURE__ */ I(() => n(c)[xt()] !== v(xt())[xt()]), K = /* @__PURE__ */ I(() => typeof At() == "function" ? At()(n(g)) : At());
            var fe = fm();
            let Pe;
            var te = f(fe), we = f(te), Re = m(te, 2), C = m(Re, 2), Q = m(C, 2);
            Ve(Q, kt, () => n(j), () => () => S(xt())), B(() => {
              Pe = Ue(fe, 1, "row svelte-1hh0fwb", null, Pe, { moved: n(j) }), D(we, kt()), de(Re, "min", ot()), de(Re, "max", n(K)), de(Re, "step", ut()), de(Re, "aria-label", kt()), Fr(Re, n(c)[xt()]), de(C, "min", ot()), de(C, "max", n(K)), de(C, "step", ut()), de(C, "aria-label", `${kt() ?? ""} value`), Fr(C, n(c)[xt()]);
            }), V("input", Re, (Y) => p({ [xt()]: Number(Y.currentTarget.value) })), V("input", C, (Y) => p({ [xt()]: Number(Y.currentTarget.value) })), x(We, fe);
          }), B(() => {
            D(Ie, n(Be).title), D(at, n(Be).note);
          }), x(Ze, tt);
        });
        var De = m(ne, 2), le = f(De), ge = m(De, 2), X = f(ge), Ne = m(ge, 2);
        ft(Ne, 17, () => sf, $n, (Ze, Be) => {
          const tt = /* @__PURE__ */ I(() => h(n(Be))), be = /* @__PURE__ */ I(() => n(c)[n(tt)]), Ie = /* @__PURE__ */ I(() => n(Be).base[n(tt)]);
          var qe = gm(), at = f(qe), Xe = f(at), We = m(Xe), st = f(We), Tt = m(at, 2), xt = f(Tt), kt = m(Tt, 2);
          ft(kt, 17, () => o, $n, (j, K) => {
            var fe = /* @__PURE__ */ I(() => ea(n(K), 3));
            let Pe = () => n(fe)[0], te = () => n(fe)[1], we = () => n(fe)[2];
            const Re = /* @__PURE__ */ I(() => n(be)[Pe()] !== n(Ie)[Pe()]);
            var C = vm();
            let Q;
            var Y = f(C), ae = f(Y), Se = m(Y, 2), ye = m(Se, 2), ve = m(ye, 2);
            Ve(ve, te, () => n(Re), () => () => p({
              [n(tt)]: { ...n(be), [Pe()]: n(Ie)[Pe()] }
            })), B(() => {
              Q = Ue(C, 1, "row svelte-1hh0fwb", null, Q, { moved: n(Re) }), D(ae, te()), de(Se, "max", we()), de(Se, "step", we() === 1 ? 0.01 : 1), de(Se, "aria-label", `${n(d) ?? ""} ${s[n(Be).dark].title ?? ""} ${te() ?? ""}`), Fr(Se, n(be)[Pe()]), de(ye, "max", we()), de(ye, "step", we() === 1 ? 0.01 : 1), de(ye, "aria-label", `${n(d) ?? ""} ${s[n(Be).dark].title ?? ""} ${te() ?? ""} value`), Fr(ye, n(be)[Pe()]);
            }), V("input", Se, (ke) => p({
              [n(tt)]: {
                ...n(be),
                [Pe()]: Number(ke.currentTarget.value)
              }
            })), V("input", ye, (ke) => p({
              [n(tt)]: {
                ...n(be),
                [Pe()]: Number(ke.currentTarget.value)
              }
            })), x(j, C);
          });
          var ot = m(kt, 2);
          let At;
          var ut = f(ot);
          B(
            (j, K) => {
              D(Xe, `${s[n(Be).dark].title ?? ""} `), D(st, n(d)), D(xt, s[n(Be).dark].note), At = Ot(ot, "", At, j), D(ut, K);
            },
            [
              () => ({ background: _(n(be)) }),
              () => _(n(be))
            ]
          ), x(Ze, qe);
        });
        var pe = m(Ne, 2), ce = m(f(pe), 4);
        let et;
        var Me = f(ce), $ = f(Me), he = m(Me, 2);
        Ve(he, () => "Blur at the edge", () => n(c).blurEdge !== Zr.blurEdge, () => () => S("blurEdge"));
        var _e = m(pe, 2), Ee = m(f(_e), 4);
        ft(Ee, 21, () => l, $n, (Ze, Be) => {
          var tt = /* @__PURE__ */ I(() => ea(n(Be), 2));
          let be = () => n(tt)[0], Ie = () => n(tt)[1];
          var qe = pm(), at = f(qe), Xe = f(at), We = m(at);
          B(() => {
            D(Xe, be()), D(We, ` — ${Ie() ?? ""}`);
          }), x(Ze, qe);
        });
        var Te = m(_e, 2), xe = m(f(Te), 4), $e = f(xe), ze = m($e, 2), je = m(ze, 2), re = f(je), Ae = m(xe, 2);
        B(() => {
          D(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), D(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), et = Ue(ce, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(c).blurEdge !== Zr.blurEdge }), jd($, n(c).blurEdge), D(re, n(u) ? "Copied" : "Copy"), Fr(Ae, n(w));
        }), V("click", ge, R), V("change", $, (Ze) => p({ blurEdge: Ze.currentTarget.checked })), V("click", $e, () => k(Tr)), V("click", ze, () => k(Zr)), V("click", je, O);
      }
      x(U, se);
    };
    Z(P, (U) => {
      n(i) && U(W);
    });
  }
  B(() => {
    T = Ue(z, 1, "tuner svelte-1hh0fwb", null, T, { folded: !n(i) }), de(H, "title", n(i) ? "Fold away" : "Open"), D(q, n(i) ? "–" : "+");
  }), pc("innerWidth", (U) => y(g, U, !0)), V("click", H, () => y(i, !n(i))), x(e, z), Et();
}
Lt(["click", "input", "change"]);
function yo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var wm = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), ym = /* @__PURE__ */ A("<h2> </h2>"), xm = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), km = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Sm = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Mm = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), Em = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Tm = /* @__PURE__ */ A("<!> <!> <!>", 1), Am = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Rm = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), zm = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Pm = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Cm = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Lm = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), Om = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Nm = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Im = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Fm = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), Dm = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), jm = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), Bm = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function qm(e, t) {
  Mt(t, !0);
  const r = location.pathname === "/tune", a = new Jh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? Og : ag);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ ee(Pt([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(Pt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ ee(null), v = /* @__PURE__ */ ee(null), _ = /* @__PURE__ */ ee(null), w = /* @__PURE__ */ ee(null), p = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(!1), S = /* @__PURE__ */ ee(!1), R = /* @__PURE__ */ ee(!1), O = /* @__PURE__ */ ee(!1), z = /* @__PURE__ */ ee(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(null), H = /* @__PURE__ */ ee(0), q = /* @__PURE__ */ ee(null), P = /* @__PURE__ */ ee(Pt({})), W = /* @__PURE__ */ ee("newest");
  const U = /* @__PURE__ */ I(() => n(W) === "newest" || n(W) === "oldest");
  let se = /* @__PURE__ */ ee(Pt(
    ef()
    // "above" their days, "beside" them, or "off"
  )), ne = /* @__PURE__ */ ee(Pt(F1())), De = /* @__PURE__ */ ee(Pt(
    Cv()
    // how large the photographs are drawn, remembered too
  )), le = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(null), X = /* @__PURE__ */ ee(null), Ne = /* @__PURE__ */ ee(null), pe = /* @__PURE__ */ ee(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ce = /* @__PURE__ */ I(() => n(X) ? n(Ne) : n(ge)), Me = /* @__PURE__ */ I(() => n(X) ? n(pe) : n(z));
  let $ = /* @__PURE__ */ ee(null), he = /* @__PURE__ */ ee(!1), _e = /* @__PURE__ */ ee(Pt([])), Ee = /* @__PURE__ */ ee(null), Te = null;
  const xe = /* @__PURE__ */ I(() => Hl[n(l)]), $e = /* @__PURE__ */ I(() => n(xe).table !== !1), ze = /* @__PURE__ */ I(() => n($e) || n(xe).tree === !0), je = /* @__PURE__ */ I(() => n(xe).sheet !== !1 && (n(d) !== null || !n(ze))), re = /* @__PURE__ */ I(() => ({
    sort: n(W),
    ...Object.fromEntries(Object.entries(n(P)).filter(([, M]) => M.length > 0))
  })), Ae = /* @__PURE__ */ I(() => ({ ...n(re), ...ki(n(ne)) })), Ve = /* @__PURE__ */ I(() => n(P).kind?.length ? { kind: n(P).kind } : {}), et = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(X)?.day, ...n(Ve) })), Ze = /* @__PURE__ */ I(() => ({ ...n(et), ...ki(n(ne)) })), Be = /* @__PURE__ */ I(() => n(ne).on ? "deck" : "plain"), tt = /* @__PURE__ */ I(() => n(_e).map((M) => M.key)), be = /* @__PURE__ */ I(() => Dp(n(_e))), Ie = /* @__PURE__ */ I(() => Hc(n(ne)));
  Ct(() => {
    n(Ie), $t(() => {
      y(_e, [], !0), n(
        N
        // it would bring back stacks that are gone
      )?.undo && y(N, null);
    });
  }), Ct(() => {
    n(Ae), $t(() => {
      y(Ee, null);
    });
  });
  const qe = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, at = /* @__PURE__ */ I(() => qe(n(re))), Xe = /* @__PURE__ */ I(() => qe(n(Ae))), We = /* @__PURE__ */ I(() => n(xe).rule === !1 || n(g).size === 0 ? [] : n(i).filter((M) => n(g).has(M.key)).map((M) => n(xe).toRule(M, n(c))).filter((M) => M && zc(n(v)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ I(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Tt = Kd();
  function xt(M, oe = null) {
    const { text: Le, again: lt } = Fg(M), _t = new Set(n(T)?.retries);
    oe && lt && _t.add(oe), y(T, { text: Le, retries: _t }, !0);
  }
  function kt() {
    const { retries: M } = n(T);
    y(T, null);
    for (const oe of M) oe();
  }
  async function ot(M, oe = null) {
    try {
      return n(T)?.retries.size || y(T, null), await M();
    } catch (Le) {
      return xt(Le, oe), null;
    }
  }
  function At(M, { undo: oe = null } = {}) {
    y(N, { text: M, undo: oe }, !0);
  }
  const ut = () => n(ce)?.refresh();
  async function j(M) {
    const oe = await M;
    return n(T)?.retries.has(ut) && y(T, null), oe;
  }
  function K({ error: M, ...oe }) {
    return M && xt(M, ut), oe;
  }
  const fe = Wd(
    () => {
      y(S, !0), ot(async () => {
        const M = n(d), oe = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Le, value: lt } = await Tt(() => Bt.counts(M, oe));
        Le || (y(v, lt, !0), y(_, M, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function Pe() {
    y(w, "loading");
    const M = await ot(() => Bt.files());
    y(w, M, !0), y(k, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function te(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      y(i, [], !0);
      return;
    }
    y(O, !0);
    const oe = n(xe).name === "source_folder" && n(c) ? { root: n(c) } : {};
    M && (oe.live = "1");
    const Le = await ot(() => Bt.screen(n(xe).name, oe));
    y(i, Le?.rows ?? [], !0), y(O, !1);
  }
  let we = !1;
  Ct(() => {
    n(l), n(o), $t(() => {
      y(u, null), y(d, null), y(c, null), ae(), n(o) === "triage" && (te(), fe.now(), we || (we = !0, Pe()));
    });
  }), Ct(() => {
    n(c), $t(() => {
      n(o) === "triage" && (ae(), te());
    });
  });
  async function Re() {
    await ot(
      async () => {
        y(q, await Bt.facets(), !0);
      },
      Re
    );
  }
  mn(Re), Ct(() => {
    if (!n(q)) return;
    const M = n(q).stacking?.levels ?? [];
    $t(() => {
      const oe = D1(n(ne), M);
      oe !== n(ne) && y(ne, xi(oe), !0);
    });
  });
  function C(M, oe) {
    y(P, { ...n(P), [M]: oe }, !0);
  }
  function Q(M) {
    if (n(xe).sheet !== !1) {
      if (n(xe).drill && !n(c)) {
        y(u, M.key, !0), y(
          d,
          {
            ...n(xe).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(c, M.key, !0), fe();
        return;
      }
      y(u, M.key, !0), y(
        d,
        {
          ...n(xe).toRule(M, n(c)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), fe();
    }
  }
  function Y(M, oe, Le) {
    const lt = new Set(n(g)), _t = !lt.has(M.key), sn = Le && n(h) !== null ? n(i).findIndex((pt) => pt.key === n(h)) : -1, [vn, Dt] = sn < 0 ? [oe, oe] : sn < oe ? [sn, oe] : [oe, sn];
    for (let pt = vn; pt <= Dt; pt++)
      _t ? lt.add(n(i)[pt].key) : lt.delete(n(i)[pt].key);
    y(g, lt, !0), y(h, M.key, !0);
  }
  function ae() {
    y(g, /* @__PURE__ */ new Set(), !0), y(h, null);
  }
  function Se(M) {
    y(d, M, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), fe();
  }
  function ye(M = !1) {
    y(d, null), y(u, null), M && y(c, null), fe.now();
  }
  async function ve() {
    y(
      k,
      !0
      // the distinct-content number now says so on its face
    ), td(H), await te(), fe.now();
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
  async function Oe() {
    const M = n(We);
    if (!M.length) {
      ae();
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
    y(R, !1), ae(), y(d, null), y(u, null), await ve();
  }
  async function He(M) {
    if (!M || fl(n(st), M)) return;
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
  const Ge = (M) => He(Rc(M.p ?? "")), Qe = (M) => He(M.key);
  async function Ye(M) {
    y(R, !0), await ot(() => Bt.deleteRule(M.id)), y(R, !1), await ve();
  }
  async function it(M, oe) {
    y(R, !0), await ot(() => Bt.moveRule(M.id, oe)), y(R, !1), await ve();
  }
  async function mt() {
    await ot(async () => {
      y(q, await Bt.facets(), !0);
    });
  }
  async function St(M, oe) {
    const Le = await ot(() => Bt.override(M.s, oe));
    return Le ? (y(k, !0), fe(), Le.decision) : M.o ?? null;
  }
  async function Rt(M) {
    if (n(o) !== "grid") return Bt.page(n(d), M);
    const oe = n(Xe), Le = M ? 1e3 : 200, lt = await j(Bt.photos({ limit: Le, ...n(Ae), ...M || {} }));
    return n(_e).length && oe === n(Xe) && y(_e, Ip(n(_e), lt.photos.map(ma)), !0), lt;
  }
  const qt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function Jt(M, oe, Le, lt = !1) {
    if (n(o) === "grid") {
      if (n(he) && !n(X)) {
        if (lt && n(Ee) !== null) {
          const _t = n(ge)?.itemsBetween(n(Ee), Le) ?? [];
          y(_e, go(n(_e), _t.map(ma), !me(M)), !0);
        } else
          y(_e, ai(n(_e), ma(M)), !0);
        y(Ee, Le, !0);
        return;
      }
      Yt(M, oe, Le);
      return;
    }
    ot(() => Bt.revealOrigin(M.id));
  }
  function Yt(M, oe, Le) {
    y(
      le,
      {
        name: M.k ?? null,
        frames: qt(M),
        cover: M.id,
        origin: oe && C1(oe),
        prints: oe ? L1(oe) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const me = (M) => n(_e).some((oe) => oe.key === Hs(M));
  function It(M, oe) {
    Te = {
      from: n(_e),
      adding: M === null || !me(M)
    }, oe !== null && y(Ee, oe, !0);
  }
  function rn(M) {
    y(_e, go(Te.from, M.map(ma), Te.adding), !0);
  }
  function ue() {
    Te = null;
  }
  function Fe() {
    y(_e, [], !0), y(Ee, null);
  }
  function Ke() {
    const M = n(_e);
    Fe(), !(M.length < 2) && At("Selection cleared", {
      undo: () => {
        y(he, !0), y(_e, M, !0);
      }
    });
  }
  function gt(M, oe) {
    y(he, !0), y(_e, ai(n(_e), ma(M)), !0), y(Ee, oe, !0);
  }
  async function Gt(M, oe = !1) {
    const Le = n(Xe), { from: lt, items: _t } = await n(ge)?.dayAround(M) ?? { from: M, items: [] };
    !_t.length || Le !== n(Xe) || (y(he, !0), y(_e, go(n(_e), _t.map(ma), oe || !_t.every(me)), !0), y(Ee, lt, !0));
  }
  function Vt(M, oe) {
    n(he) ? Gt(oe) : M && Kr({ day: M }, oe);
  }
  const Fn = /* @__PURE__ */ I(() => n(le) !== null && yo(n(le).at, -1, n(Me).count, n(Me).exhausted) !== null), lr = /* @__PURE__ */ I(() => n(le) !== null && yo(n(le).at, 1, n(Me).count, n(Me).exhausted) !== null), Or = 120;
  let yr = !1, ca = 0;
  async function fn(M, oe = !1) {
    const Le = performance.now();
    if (!n(le) || yr || oe && Le - ca < Or) return;
    const lt = yo(n(le).at, M, n(Me).count, n(Me).exhausted);
    if (lt !== null) {
      ca = Le, yr = !0;
      try {
        const _t = await n(ce)?.walkTo(lt);
        if (!_t || !n(le)) return;
        Yt(_t.item, _t.tile, lt), n(le).still = !0;
      } finally {
        yr = !1;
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
          lt && !(On && lt.m) && (new Image().src = pl(lt.s));
        }
      },
      200
    );
    return () => clearTimeout(oe);
  });
  async function hn() {
    const M = n(le)?.at ?? null;
    y(le, null), await qr(), M !== null && n(ce)?.focusTile(M);
  }
  function _n(M) {
    ot(() => Bt.revealPhoto(M.id));
  }
  let Pn = /* @__PURE__ */ ee(!1);
  async function ir(M) {
    if (n(Pn)) return !1;
    y(Pn, !0);
    try {
      return await ot(async () => (await Bt.fixStack(M), !0)) ? (n(
        X
        // hidden, so it waits until it is shown
      ) && n(ge)?.refresh(), await n(ce)?.refresh(), !0) : !1;
    } finally {
      y(Pn, !1);
    }
  }
  async function Na(M, oe) {
    const { frames: Le, cover: lt, taken: _t } = n(le), sn = M === "cover" ? Hg(Le, oe) : M === "remove" ? Yg(oe) : Ug(Le, _t);
    if (!await ir(sn) || (At(M === "reset" && Le.length === 1 ? "Put back in its stack" : ua[M]), !n(le))) return;
    const vn = M === "remove" ? Le.filter((Mn) => Mn.id !== oe.id) : Le, Dt = M === "cover" ? oe : vn.find((Mn) => Mn.id === lt) ?? vn[0], pt = await n(ce)?.indexOf(Dt.id) ?? -1;
    if (!n(le)) return;
    if (pt < 0) {
      y(le, null);
      return;
    }
    const { item: Sn, tile: ur } = n(ce).tileAt(pt);
    Yt(Sn, ur, pt), n(le).still = !0, n(le).taken = M === "remove" ? [..._t, oe.s] : M === "reset" ? [] : _t;
  }
  const ua = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Zn() {
    const [M] = n(_e)[0].ids, { photos: oe } = n(be);
    if (!await ir(qg(n(_e)))) return;
    Fe(), At(`Stacked ${dt(oe)} photos`);
    const Le = await n(ge)?.indexOf(M) ?? -1;
    Le >= 0 && n(ge).flash(Le);
  }
  function wt(M, oe, Le, lt, _t) {
    y($, { item: M, tile: oe, at: Le, x: lt, y: _t }, !0);
  }
  function Dn() {
    const M = n($)?.at ?? null;
    y($, null), M !== null && n(ce)?.focusTile(M);
  }
  function Cn({ item: M, tile: oe, at: Le }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Yt(M, oe, Le)
      },
      ...n(X) ? [] : [
        {
          label: "Same day",
          run: () => Kr({ photo: M.id }, Le)
        }
      ],
      ...On ? [] : [{ label: "Show in folder", run: () => _n(M) }],
      ...n(X) ? [] : [
        {
          label: me(M) ? "Deselect" : "Select",
          run: () => gt(M, Le)
        }
      ],
      ...n(he) && !n(X) && n(U) && n(se) !== "off" ? [{ label: "Select whole day", run: () => Gt(Le, !0) }] : []
    ];
  }
  const da = (M) => Bt.day({ photo: M, ...n(Ve) }).catch(() => null), Ur = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Ia(M, oe) {
    const Le = await ot(() => Bt.day({ ...M, ...n(Ve) }), oe);
    return Le && !Le.day && At("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let Nr = null;
  async function Kr(M, oe) {
    const Le = await Ia(M, () => Kr(M, oe));
    if (!Le || n(X)) return;
    const lt = M.photo ?? null;
    y(le, null), Nr = oe, n(
      ge
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Ur(Le.day)), y(X, { ...Le, photo: lt }, !0);
  }
  async function fa(M) {
    const oe = await Ia({ day: M }, () => fa(M));
    !oe || !n(X) || (history.replaceState({ ...history.state, photo: null }, "", Ur(oe.day)), y(X, { ...oe, photo: null }, !0));
  }
  function cr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ur(null)), Fa();
  }
  async function Fa() {
    y(le, null), y($, null), n(X) && (y(X, null), await qr(), Nr !== null && n(ge)?.flash(Nr), Nr = null);
  }
  async function ha() {
    const M = new URLSearchParams(location.search).get("day"), oe = M ? await Ia({ day: M }, ha) : null;
    if (!oe) {
      Fa();
      return;
    }
    y(le, null), y($, null), y(X, { ...oe, photo: history.state?.photo ?? null }, !0);
  }
  mn(ha), Ct(() => {
    const M = n(X)?.photo, oe = n(Ne);
    !M || !oe || $t(async () => {
      const Le = await oe.indexOf(M);
      Le < 0 || n(X)?.photo !== M || (await oe.walkTo(Le), oe.flash(Le));
    });
  });
  const fs = (M) => j(Bt.photos({ limit: 500, ...n(Ze), ...M || {} }));
  async function hs() {
    const { photos: M } = n(be);
    try {
      await navigator.clipboard.writeText(Bp(
        {
          stacking: n(ne),
          sort: n(W),
          filters: n(P)
        },
        n(_e)
      )), At(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Da(M) {
    M.key !== "Escape" || n(o) !== "grid" || n(le) || n($) || document.querySelector(".popover") || (n(X) ? cr() : n(_e).length ? Ke() : y(he, !1));
  }
  Ct(() => {
    document.title = n(X) ? `${Rr(n(X).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var ja = Bm();
  Nt("popstate", nn, ha), Nt("keydown", nn, Da, !0);
  var Ba = Je(ja);
  {
    var Qs = (M) => {
      var oe = Wn(), Le = Je(oe);
      {
        let lt = /* @__PURE__ */ I(() => n(U) ? n(se) : null), _t = /* @__PURE__ */ I(() => !On && n(ne).on && n(_e).length > 1 ? Zn : null), sn = /* @__PURE__ */ I(() => On ? () => ot(Bt.signOut) : null);
        Td(Le, () => n(s), (vn, Dt) => {
          Dt(vn, {
            get facets() {
              return n(q);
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
            onday: fa,
            onleaveday: cr,
            get selecting() {
              return n(he);
            },
            get selectedTally() {
              return n(be);
            },
            onfilter: C,
            onsort: (pt) => y(W, pt, !0),
            ondates: (pt) => y(se, tf(pt), !0),
            onstack: (pt) => y(ne, xi(pt), !0),
            get size() {
              return n(De);
            },
            onzoom: (pt) => y(De, Lv(pt), !0),
            onclear: () => y(P, {}, !0),
            onselecting: (pt) => {
              y(he, pt, !0), pt || Ke();
            },
            oncopy: hs,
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
    Z(Ba, (M) => {
      n(o) === "grid" && M(Qs);
    });
  }
  var qa = m(Ba, 2);
  {
    var vs = (M) => {
      bm(M, {});
    };
    Z(qa, (M) => {
      r && M(vs);
    });
  }
  var b = m(qa, 2);
  let E;
  var L = f(b);
  {
    var F = (M) => {
      var oe = Am(), Le = f(oe), lt = m(Le, 4);
      ft(lt, 21, () => Hl, $n, (Ut, on, dr) => {
        var jt = wm();
        let En;
        var Jn = f(jt), xr = f(Jn), ln = m(Jn, 1, !0);
        B(() => {
          En = Ue(jt, 1, "nav svelte-1n46o8q", null, En, { on: dr === n(l) }), de(jt, "aria-current", dr === n(l) ? "page" : void 0), D(xr, n(on).id), D(ln, n(on).title);
        }), V("click", jt, () => y(l, dr, !0)), x(Ut, jt);
      });
      var _t = m(lt, 2);
      {
        var sn = (Ut) => {
          var on = ym(), dr = f(on);
          B(() => D(dr, n(xe).picker)), x(Ut, on);
        };
        Z(_t, (Ut) => {
          n(xe).picker && Ut(sn);
        });
      }
      var vn = m(_t, 2);
      {
        var Dt = (Ut) => {
          var on = Tm(), dr = Je(on);
          {
            var jt = (ln) => {
              var bn = Mm(), wn = f(bn);
              {
                var Qn = (hr) => {
                  var vr = xm(), yn = Je(vr), gr = /* @__PURE__ */ I(() => ye.bind(null, !0)), Ua = m(yn, 2), Ka = f(Ua);
                  B(() => D(Ka, `in ${n(c) ?? ""}`)), V("click", yn, function(...Wa) {
                    n(gr)?.apply(this, Wa);
                  }), x(hr, vr);
                }, fr = (hr) => {
                  var vr = Sm(), yn = Je(vr), gr = f(yn), Ua = m(yn, 2);
                  {
                    var Ka = (Wa) => {
                      var Vc = km();
                      x(Wa, Vc);
                    };
                    Z(Ua, (Wa) => {
                      n(i)[0]?.scope === "whole inventory" && Wa(Ka);
                    });
                  }
                  B(() => D(gr, n(xe).relive)), V("click", yn, () => te(!0)), x(hr, vr);
                };
                Z(wn, (hr) => {
                  n(xe).drill && n(c) ? hr(Qn) : hr(fr, -1);
                });
              }
              x(ln, bn);
            };
            Z(dr, (ln) => {
              (n(xe).drill && n(c) || n(xe).relive) && ln(jt);
            });
          }
          var En = m(dr, 2);
          {
            var Jn = (ln) => {
              var bn = Em();
              x(ln, bn);
            };
            Z(En, (ln) => {
              n(O) && ln(Jn);
            });
          }
          var xr = m(En, 2);
          {
            let ln = /* @__PURE__ */ I(() => n(v)?.rules ?? []);
            V1(xr, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(xe);
              },
              get root() {
                return n(c);
              },
              get checked() {
                return n(g);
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
          x(Ut, on);
        };
        Z(vn, (Ut) => {
          n($e) && Ut(Dt);
        });
      }
      var pt = m(vn, 2);
      {
        var Sn = (Ut) => {
          um(Ut, {
            get root() {
              return za;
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
        Z(pt, (Ut) => {
          n(xe).tree && Ut(Sn);
        });
      }
      var ur = m(pt, 2);
      {
        let Ut = /* @__PURE__ */ I(() => n(v)?.rules ?? []), on = /* @__PURE__ */ I(() => n(v)?.unmatched ?? null);
        Np(ur, {
          get rules() {
            return n(Ut);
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
      var Mn = m(ur, 2);
      Ep(Mn, { oncomplete: mt }), V("click", Le, () => y(o, "grid")), x(M, oe);
    };
    Z(L, (M) => {
      n(o) === "triage" && M(F);
    });
  }
  var G = m(L, 2), ie = f(G);
  {
    var Ce = (M) => {
      var oe = Om(), Le = Je(oe), lt = f(Le), _t = m(Le, 2), sn = f(_t), vn = m(_t, 2);
      nv(vn, {
        get counts() {
          return n(v);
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
        onfiles: Pe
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
        var ur = (jt) => {
          var En = Rm(), Jn = f(En), xr = f(Jn), ln = m(Jn, 2), bn = f(ln);
          {
            var wn = (yn) => {
              var gr = cn("Already excluded.");
              x(yn, gr);
            }, Qn = (yn) => {
              var gr = cn();
              B(
                (Ua, Ka) => D(gr, `Saves ${Ua ?? ""} exclude ${n(We).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ka ?? ""}`),
                [
                  () => dt(n(We).length),
                  () => n(We).length < n(g).size ? ` ${dt(n(g).size - n(We).length)} already excluded.` : ""
                ]
              ), x(yn, gr);
            };
            Z(bn, (yn) => {
              n(We).length ? yn(Qn, -1) : yn(wn);
            });
          }
          var fr = m(ln, 2), hr = f(fr), vr = m(fr, 2);
          B(
            (yn, gr) => {
              D(xr, `${yn ?? ""} ticked`), fr.disabled = n(R) || !n(We).length, D(hr, gr), vr.disabled = n(R);
            },
            [
              () => dt(n(g).size),
              () => n(R) ? "Saving…" : `Exclude ${dt(n(We).length)}`
            ]
          ), V("click", fr, Oe), V("click", vr, ae), x(jt, En);
        };
        Z(Sn, (jt) => {
          n(g).size && jt(ur);
        });
      }
      var Mn = m(Sn, 2);
      {
        let jt = /* @__PURE__ */ I(() => n(_) === n(d) ? n(v) : null);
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
          onedit: Se,
          onconfirm: ke,
          onclear: ye
        });
      }
      var Ut = m(Mn, 2);
      {
        var on = (jt) => {
          var En = zm(), Jn = f(En), xr = f(Jn);
          {
            var ln = (wn) => {
              var Qn = cn("No kept files match.");
              x(wn, Qn);
            }, bn = (wn) => {
              var Qn = cn();
              B((fr) => D(Qn, `${fr ?? ""} files${n(z).loading ? " · loading…" : ""}`), [() => dt(n(z).total ?? n(z).count)]), x(wn, Qn);
            };
            Z(xr, (wn) => {
              n(z).exhausted && !n(z).count ? wn(ln) : wn(bn, -1);
            });
          }
          x(jt, En);
        }, dr = (jt) => {
          var En = Lm(), Jn = f(En);
          {
            var xr = (bn) => {
              var wn = Pm();
              x(bn, wn);
            }, ln = (bn) => {
              var wn = Cm(), Qn = Je(wn), fr = f(Qn), hr = m(Qn, 2), vr = f(hr);
              B(() => {
                D(fr, `${n(xe).prompt ?? ""} on the left`), D(vr, `Its files appear here${n(xe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(bn, wn);
            };
            Z(Jn, (bn) => {
              n(xe).sheet === !1 ? bn(xr) : bn(ln, -1);
            });
          }
          x(jt, En);
        };
        Z(Ut, (jt) => {
          n(je) ? jt(on) : jt(dr, -1);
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
  var rt = m(ie, 2);
  {
    var nt = (M) => {
      var oe = Wn(), Le = Je(oe);
      Co(Le, () => n(o), (lt) => {
        {
          let _t = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Ie) : ""), sn = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), vn = /* @__PURE__ */ I(() => n(o) === "triage"), Dt = /* @__PURE__ */ I(() => n(o) === "grid" && n(he)), pt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Be) : "plain"), Sn = /* @__PURE__ */ I(() => n(o) === "grid" ? n(De) : void 0), ur = /* @__PURE__ */ I(() => !n(X)), Mn = /* @__PURE__ */ I(() => n(o) === "grid" && n(U) ? n(W) : null), Ut = /* @__PURE__ */ I(() => n(o) === "grid" ? wt : null);
          pn(
            wi(lt, {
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
                return n(ur);
              },
              get dated() {
                return n(Mn);
              },
              get dates() {
                return n(se);
              },
              onDay: Vt,
              get onMenu() {
                return n(Ut);
              },
              onActivate: Jt,
              onOverride: St,
              onExcludeFolder: Ge,
              onSweepStart: It,
              onSweepMove: rn,
              onSweepEnd: ue,
              onState: (on) => y(z, { ...n(z), ...K(on) }, !0)
            }),
            (on) => y(ge, on, !0),
            () => n(ge)
          );
        }
      }), x(M, oe);
    };
    Z(rt, (M) => {
      (n(je) || n(o) === "grid") && M(nt);
    });
  }
  var ct = m(rt, 2);
  {
    var Ft = (M) => {
      var oe = jm(), Le = f(oe);
      {
        var lt = (Dt) => {
          var pt = Nm(), Sn = m(Je(pt), 2);
          V("click", Sn, cr), x(Dt, pt);
        }, _t = (Dt) => {
          var pt = Im(), Sn = m(Je(pt), 2);
          V("click", Sn, () => y(P, {}, !0)), x(Dt, pt);
        }, sn = /* @__PURE__ */ I(() => Object.values(n(P)).some((Dt) => Dt.length)), vn = (Dt) => {
          var pt = Dm(), Sn = m(Je(pt), 2);
          {
            var ur = (Mn) => {
              var Ut = Fm();
              V("click", Ut, () => location.assign("/add")), x(Mn, Ut);
            };
            Z(Sn, (Mn) => {
              On || Mn(ur);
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
  var jn = m(ct, 2);
  {
    var Ha = (M) => {
      {
        let oe = /* @__PURE__ */ I(() => JSON.stringify(n(et)));
        pn(
          wi(M, {
            get key() {
              return n(oe);
            },
            get grouped() {
              return n(Ie);
            },
            fetchPage: fs,
            get look() {
              return n(Be);
            },
            get tall() {
              return n(De);
            },
            onMenu: wt,
            onActivate: Jt,
            onState: (Le) => y(pe, { ...n(pe), ...K(Le) }, !0)
          }),
          (Le) => y(Ne, Le, !0),
          () => n(Ne)
        );
      }
    };
    Z(jn, (M) => {
      n(X) && M(Ha);
    });
  }
  var Wr = m(b, 2);
  {
    var zt = (M) => {
      {
        let oe = /* @__PURE__ */ I(() => On ? null : n(le).name), Le = /* @__PURE__ */ I(() => n(X) ? null : (_t) => Kr({ photo: _t }, n(le).at)), lt = /* @__PURE__ */ I(() => On ? null : _n);
        up(M, {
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
          onfix: Na,
          caption: da,
          get onsameday() {
            return n(Le);
          },
          get back() {
            return n(Fn);
          },
          get forward() {
            return n(lr);
          },
          onstep: fn,
          get onreveal() {
            return n(lt);
          },
          onclose: hn
        });
      }
    };
    Z(Wr, (M) => {
      n(le) && M(zt);
    });
  }
  var an = m(Wr, 2);
  {
    var gs = (M) => {
      {
        let oe = /* @__PURE__ */ I(() => Cn(n($)));
        wc(M, {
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
      n($) && M(gs);
    });
  }
  var Ya = m(an, 2);
  let ml;
  var _l = f(Ya);
  {
    var Kc = (M) => {
      {
        let oe = /* @__PURE__ */ I(() => n(T)?.text), Le = /* @__PURE__ */ I(() => n(T)?.retries.size ? { label: "Try again", run: kt } : null);
        Si(M, {
          error: !0,
          get text() {
            return n(oe);
          },
          get action() {
            return n(Le);
          },
          onclose: () => y(T, null)
        });
      }
    };
    Z(_l, (M) => {
      n(T) && M(Kc);
    });
  }
  var Wc = m(_l, 2);
  {
    var Gc = (M) => {
      var oe = Wn(), Le = Je(oe);
      Co(Le, () => n(N), (lt) => {
        {
          let _t = /* @__PURE__ */ I(() => n(N)?.text), sn = /* @__PURE__ */ I(() => n(N)?.undo ? { label: "Undo", run: n(N).undo } : null);
          Si(lt, {
            get text() {
              return n(_t);
            },
            get action() {
              return n(sn);
            },
            onclose: () => y(N, null)
          });
        }
      }), x(M, oe);
    };
    Z(Wc, (M) => {
      n(N) && M(Gc);
    });
  }
  B(() => {
    E = Ue(b, 1, "shell", null, E, { bare: n(o) === "grid" }), ml = Ue(Ya, 1, "status", null, ml, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(le) || n(he) && !n(X))
    });
  }), x(e, ja), Et();
}
Lt(["click"]);
Xf();
ll();
wd(location.pathname === "/add" ? Gh : qm, { target: document.getElementById("app") });
