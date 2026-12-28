var Ho = Array.isArray, Uc = Array.prototype.indexOf, Ts = Array.prototype.includes, Hs = Array.from, Kc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Wc = Object.getOwnPropertyDescriptors, Gc = Object.prototype, Vc = Array.prototype, bi = Object.getPrototypeOf, hl = Object.isExtensible;
function Xc(e) {
  return typeof e == "function";
}
const xt = () => {
};
function Zc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function wi() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Yo(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Qr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const un = 2, Sa = 4, Ys = 8, yi = 1 << 24, Un = 16, Wn = 32, Er = 64, bo = 128, Kn = 512, en = 1024, tn = 2048, nr = 4096, Mn = 8192, Nn = 16384, oa = 32768, wo = 1 << 25, Tr = 65536, As = 1 << 17, Jc = 1 << 18, Pa = 1 << 19, Qc = 1 << 20, vr = 1 << 25, ra = 65536, Rs = 1 << 21, ya = 1 << 22, Ir = 1 << 23, $r = Symbol("$state"), $c = Symbol("legacy props"), eu = Symbol(""), xi = Symbol("attributes"), yo = Symbol("class"), xo = Symbol("style"), ko = Symbol("text"), xs = Symbol("form reset"), ss = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), tu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function nu(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ru() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function au(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function su(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ou() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function lu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function iu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function cu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function uu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function du() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function fu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function hu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const vu = 1, gu = 2, ki = 4, pu = 8, mu = 16, _u = 1, bu = 4, wu = 8, yu = 16, xu = 1, ku = 2, Su = 4, Si = 1, Mu = 2, Qt = Symbol("uninitialized"), Eu = "http://www.w3.org/1999/xhtml";
function Tu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Au() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ru() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Mi(e) {
  return e === this.v;
}
function zu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ei(e) {
  return !zu(e, this.v);
}
let vn = null;
function Ma(e) {
  vn = e;
}
function kt(e, t = !1, r) {
  vn = {
    p: vn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ht
    ),
    l: null
  };
}
function St(e) {
  var t = (
    /** @type {ComponentContext} */
    vn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Wi(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, vn = t.p, e ?? /** @type {T} */
  {};
}
function Ti() {
  return !0;
}
let Xr = [];
function Ai() {
  var e = Xr;
  Xr = [], Zc(e);
}
function Qn(e) {
  if (Xr.length === 0 && !$a) {
    var t = Xr;
    queueMicrotask(() => {
      t === Xr && Ai();
    });
  }
  Xr.push(e);
}
function Pu() {
  for (; Xr.length > 0; )
    Ai();
}
function Ri(e) {
  var t = ht;
  if (t === null)
    return pt.f |= Ir, e;
  if ((t.f & oa) === 0 && (t.f & Sa) === 0)
    throw e;
  Nr(e, t);
}
function Nr(e, t) {
  if (!(t !== null && (t.f & Nn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & bo) !== 0) {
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
const Cu = -7169;
function Kt(e, t) {
  e.f = e.f & Cu | t;
}
function Uo(e) {
  (e.f & Kn) !== 0 || e.deps === null ? Kt(e, en) : Kt(e, nr);
}
function zi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & un) === 0 || (t.f & ra) === 0 || (t.f ^= ra, zi(
        /** @type {Derived} */
        t.deps
      ));
}
function Pi(e, t, r) {
  (e.f & tn) !== 0 ? t.add(e) : (e.f & nr) !== 0 && r.add(e), zi(e.deps), Kt(e, en);
}
let gs = !1;
function Lu(e) {
  var t = gs;
  try {
    return gs = !1, [e(), gs];
  } finally {
    gs = t;
  }
}
function Ci(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Qn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let vl = !1;
function Ou() {
  vl || (vl = !0, document.addEventListener(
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
function Nu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  is(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function mr(e) {
  var t = pt, r = ht;
  Gn(null), pr(null);
  try {
    return e();
  } finally {
    Gn(t), pr(r);
  }
}
function Iu(e, t, r, a = r) {
  e.addEventListener(t, () => mr(r));
  const s = (
    /** @type {any} */
    e[xs]
  );
  s ? e[xs] = () => {
    s(), a(!0);
  } : e[xs] = () => a(!0), Ou();
}
function Li(e) {
  let t = 0, r = aa(0), a;
  return () => {
    Vo() && (n(r), Us(() => (t === 0 && (a = $t(() => e(() => es(r)))), t += 1, () => {
      Qn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, es(r));
      });
    })));
  };
}
var Fu = Tr | Pa;
function Du(e, t, r, a) {
  new ju(e, t, r, a);
}
class ju {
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
  #_ = Li(() => (this.#d = aa(this.#g), () => {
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
        ht
      );
      l.b = this, l.f |= bo, a(o);
    }, this.parent = /** @type {Effect} */
    ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = La(() => {
      this.#h();
    }, Fu);
  }
  #m() {
    try {
      this.#o = Hn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    Qn(s), r && (this.#i = Hn(() => {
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
        Ru();
        return;
      }
      r = !0, a && hu(), this.#i !== null && ta(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Nr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Hn(() => t(this.#e)), Qn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Sr();
      r.append(a), this.#o = this.#v(() => Hn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ta(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        ft
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Hn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Zo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Hn(() => r(this.#e));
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
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Pi(t, this.#f, this.#p);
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
    var r = ht, a = pt, s = vn;
    pr(this.#a), Gn(this.#a), Ma(this.#a.ctx);
    try {
      return Fr.ensure(), t();
    } catch (o) {
      return Ri(o), null;
    } finally {
      pr(r), Gn(a), Ma(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && ta(this.#r, () => {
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
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Qn(() => {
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
    ft?.is_fork ? (this.#o && ft.skip_effect(this.#o), this.#r && ft.skip_effect(this.#r), this.#i && ft.skip_effect(this.#i), ft.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Pn(this.#o), this.#o = null), this.#r && (Pn(this.#r), this.#r = null), this.#i && (Pn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Hn(() => {
            var c = (
              /** @type {Effect} */
              ht
            );
            c.b = this, c.f |= bo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Nr(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Qn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Nr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Nr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Bu(e, t, r, a) {
  const s = ns;
  var o = e.filter((v) => !v.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    ht
  ), i = qu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((v) => v.promise)) : null;
  function d(v) {
    if ((c.f & Nn) === 0) {
      i();
      try {
        a([...l, ...v]);
      } catch (_) {
        Nr(_, c);
      }
      zs();
    }
  }
  var g = Oi();
  if (r.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(r.map((v) => /* @__PURE__ */ Hu(v))).then(d).catch((v) => Nr(v, c)).finally(g);
  }
  u ? u.then(() => {
    i(), h(), zs();
  }) : h();
}
function qu() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = pt, r = vn, a = (
    /** @type {Batch} */
    ft
  );
  return function(o = !0) {
    pr(e), Gn(t), Ma(r), o && (e.f & Nn) === 0 && (a?.activate(), a?.apply());
  };
}
function zs(e = !0) {
  pr(null), Gn(null), Ma(null), e && ft?.deactivate();
}
function Oi() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = e.b, r = (
    /** @type {Batch} */
    ft
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function ns(e) {
  var t = un | tn;
  return ht !== null && (ht.f |= Pa), {
    ctx: vn,
    deps: null,
    effects: null,
    equals: Mi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Qt
    ),
    wv: 0,
    parent: ht,
    ac: null
  };
}
const Va = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Hu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ht
  );
  a === null && ru();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = aa(
    /** @type {V} */
    Qt
  ), l = !pt, c = /* @__PURE__ */ new Set();
  return ad(() => {
    var i = (
      /** @type {Effect} */
      ht
    ), u = wi();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (v) => {
        v !== ss && u.reject(v);
      }).finally(zs);
    } catch (v) {
      u.reject(v), zs();
    }
    var d = (
      /** @type {Batch} */
      ft
    );
    if (l) {
      if ((i.f & oa) !== 0)
        var g = Oi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Va);
      else
        for (const v of c.values())
          v.reject(Va);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const h = (v, _ = void 0) => {
      g?.(), c.delete(u), _ !== Va && (d.activate(), _ ? (o.f |= Ir, Ea(o, _)) : ((o.f & Ir) !== 0 && (o.f ^= Ir), Ea(o, v)), d.deactivate());
    };
    u.promise.then(h, (v) => h(null, v || "unknown"));
  }), is(() => {
    for (const i of c)
      i.reject(Va);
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
function F(e) {
  const t = /* @__PURE__ */ ns(e);
  return Ji(t), t;
}
// @__NO_SIDE_EFFECTS__
function os(e) {
  const t = /* @__PURE__ */ ns(e);
  return t.equals = Ei, t;
}
function Yu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Pn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Ko(e) {
  var t, r = ht, a = e.parent;
  if (!Ar && a !== null && e.v !== Qt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Nn | Mn)) !== 0)
    return Tu(), e.v;
  pr(a);
  try {
    e.f &= ~ra, Yu(e), t = tc(e);
  } finally {
    pr(r);
  }
  return t;
}
function Ni(e) {
  var t = Ko(e);
  if (!e.equals(t) && (e.wv = $i(), (!ft?.is_fork || e.deps === null) && (ft !== null ? (ft.capture(e, t, !0), So?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Kt(e, en);
    return;
  }
  Ar || ($n !== null ? (Vo() || ft?.is_fork) && $n.set(e, t) : Uo(e));
}
function Uu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mr(() => {
        t.ac.abort(ss), t.ac = null;
      }), t.fn !== null && (t.teardown = xt), rs(t, 0), Xo(t));
}
function Ii(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ta(t);
}
let Js = null, ha = null, ft = null, So = null, $n = null, Mo = null, $a = !1, Qs = !1, _a = null, ks = null;
var gl = 0;
let Ku = 1;
class Fr {
  id = Ku++;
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
        Kt(s, nr), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, gl++ > 1e3 && (this.#v(), Gu());
    for (const i of this.#c)
      this.#u.delete(i), Kt(i, tn), this.schedule(i);
    for (const i of this.#u)
      Kt(i, nr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = _a = [], a = [], s = ks = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw ji(i), this.#_() || this.discard(), u;
      }
    if (ft = null, s.length > 0) {
      var o = Fr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (_a = null, ks = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        Di(i, u);
      s.length > 0 && /** @type {unknown} */
      ft.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), So = this, pl(a), pl(r), So = null, this.#i?.resolve();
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
    t.f ^= en;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Wn | Er)) !== 0, c = l && (o & en) !== 0, i = c || (o & Mn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= en : (o & Sa) !== 0 ? r.push(s) : cs(s) && ((o & Un) !== 0 && this.#u.add(s), Ta(s));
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
      if (s !== null && !((a.f & un) !== 0 && (a.f & (tn | nr)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & un) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (ya | Un) && !this.async_deriveds.has(l) && (this.#u.delete(l), Kt(l, tn), this.schedule(l));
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
      Pi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Qt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Ir) === 0 && (this.current.set(t, [r, a]), $n?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ft = this;
  }
  deactivate() {
    ft = null, $n = null;
  }
  flush() {
    try {
      Qs = !0, ft = this, this.#m();
    } finally {
      gl = 0, Mo = null, _a = null, ks = null, Qs = !1, ft = null, $n = null, ea.clear();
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
    for (let g = Js; g !== null; g = g.#t) {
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
                (v.f & (Un | ya)) !== 0 ? g.schedule(v) : g.#h([v]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Fi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, v]) => {
            const _ = this.current.get(h);
            return _ ? _[0] !== v[0] || _[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Nn | Mn | As)) === 0 && Wo(h, u, c) && ((h.f & (ya | Un)) !== 0 ? (Kt(h, tn), g.schedule(h)) : g.#c.add(h));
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
    this.#d || (this.#d = !0, Qn(() => {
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
    return (this.#i ??= wi()).promise;
  }
  static ensure() {
    if (ft === null) {
      const t = ft = new Fr();
      !Qs && !$a && Qn(() => {
        t.#e || t.flush();
      });
    }
    return ft;
  }
  apply() {
    {
      $n = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Mo = t, t.b?.is_pending && (t.f & (Sa | Ys | yi)) !== 0 && (t.f & oa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (_a !== null && r === ht && (pt === null || (pt.f & un) === 0))
        return;
      if ((a & (Er | Wn)) !== 0) {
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
      t === null ? Js = r : t.#t = r, r === null ? ha = t : r.#n = t, this.linked = !1;
    }
  }
}
function Wu(e) {
  var t = $a;
  $a = !0;
  try {
    for (var r; ; ) {
      if (Pu(), ft === null)
        return (
          /** @type {T} */
          r
        );
      ft.flush();
    }
  } finally {
    $a = t;
  }
}
function Gu() {
  try {
    iu();
  } catch (e) {
    Nr(e, Mo);
  }
}
let wr = null;
function pl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Nn | Mn)) === 0 && cs(a) && (wr = /* @__PURE__ */ new Set(), Ta(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Vi(a), wr?.size > 0)) {
        ea.clear();
        for (const s of wr) {
          if ((s.f & (Nn | Mn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            wr.has(l) && (wr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Nn | Mn)) === 0 && Ta(i);
          }
        }
        wr.clear();
      }
    }
    wr = null;
  }
}
function Fi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & un) !== 0 ? Fi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ya | Un)) !== 0 && (o & tn) === 0 && Wo(s, t, a) && (Kt(s, tn), Go(
        /** @type {Effect} */
        s
      ));
    }
}
function Wo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ts.call(t, s))
        return !0;
      if ((s.f & un) !== 0 && Wo(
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
function Go(e) {
  ft.schedule(e);
}
function Di(e, t) {
  if (!((e.f & Wn) !== 0 && (e.f & en) !== 0)) {
    (e.f & tn) !== 0 ? t.d.push(e) : (e.f & nr) !== 0 && t.m.push(e), Kt(e, en);
    for (var r = e.first; r !== null; )
      Di(r, t), r = r.next;
  }
}
function ji(e) {
  Kt(e, en);
  for (var t = e.first; t !== null; )
    ji(t), t = t.next;
}
let Ps = /* @__PURE__ */ new Set();
const ea = /* @__PURE__ */ new Map();
let Bi = !1;
function aa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Mi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const r = aa(e);
  return Ji(r), r;
}
// @__NO_SIDE_EFFECTS__
function Vu(e, t = !1, r = !0) {
  const a = aa(e);
  return t || (a.equals = Ei), a;
}
function y(e, t, r = !1) {
  pt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (pt.f & As) !== 0) && Ti() && (pt.f & (un | Un | ya | As)) !== 0 && (gr === null || !gr.has(e)) && fu();
  let a = r ? Ct(t) : t;
  return Ea(e, a, ks);
}
function Ea(e, t, r = null) {
  if (!e.equals(t)) {
    ea.set(e, Ar ? t : e.v);
    var a = Fr.ensure();
    if (a.capture(e, t), (e.f & un) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & tn) !== 0 && Ko(s), $n === null && Uo(s);
    }
    e.wv = $i(), qi(e, tn, r), ht !== null && (ht.f & en) !== 0 && (ht.f & (Wn | Er)) === 0 && (Bn === null ? ld([e]) : Bn.push(e)), !a.is_fork && Ps.size > 0 && !Bi && Xu();
  }
  return t;
}
function Xu() {
  Bi = !1;
  for (const e of Ps) {
    (e.f & en) !== 0 && Kt(e, nr);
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
function Zu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function es(e) {
  y(e, e.v + 1);
}
function qi(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & tn) === 0;
      if (i && Kt(l, t), (c & As) !== 0)
        Ps.add(
          /** @type {Effect} */
          l
        );
      else if ((c & un) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        $n?.delete(u), (c & ra) === 0 && (c & Kn && (ht === null || (ht.f & Rs) === 0) && (l.f |= ra), qi(u, nr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Un) !== 0 && wr !== null && wr.add(d), r !== null ? r.push(d) : Go(d);
      }
    }
}
function Ct(e) {
  if (typeof e != "object" || e === null || $r in e)
    return e;
  const t = bi(e);
  if (t !== Gc && t !== Vc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Ho(e), s = /* @__PURE__ */ $(0), o = na, l = (c) => {
    if (na === o)
      return c();
    var i = pt, u = na;
    Gn(null), bl(o);
    var d = c();
    return Gn(i), bl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && uu();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ $(u.value);
          return r.set(i, g), g;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ $(Qt));
            r.set(i, d), es(s);
          }
        } else
          y(u, Qt), es(s);
        return !0;
      },
      get(c, i, u) {
        if (i === $r)
          return e;
        var d = r.get(i), g = i in c;
        if (d === void 0 && (!g || wa(c, i)?.writable) && (d = l(() => {
          var v = Ct(g ? c[i] : Qt), _ = /* @__PURE__ */ $(v);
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
        if (i === $r)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== Qt || Reflect.has(c, i);
        if (u !== void 0 || ht !== null && (!d || wa(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Ct(c[i]) : Qt, v = /* @__PURE__ */ $(h);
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
            _ !== void 0 ? y(_, Qt) : v in c && (_ = l(() => /* @__PURE__ */ $(Qt)), r.set(v + "", _));
          }
        if (g === void 0)
          (!h || wa(c, i)?.writable) && (g = l(() => /* @__PURE__ */ $(void 0)), y(g, Ct(u)), r.set(i, g));
        else {
          h = g.v !== Qt;
          var w = l(() => Ct(u));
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
          es(s);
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
        du();
      }
    }
  );
}
function ml(e) {
  try {
    if (e !== null && typeof e == "object" && $r in e)
      return e[$r];
  } catch {
  }
  return e;
}
function Ju(e, t) {
  return Object.is(ml(e), ml(t));
}
var nn, Hi, Yi, Ui;
function Qu() {
  if (nn === void 0) {
    nn = window, Hi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Yi = wa(t, "firstChild").get, Ui = wa(t, "nextSibling").get, hl(e) && (e[yo] = void 0, e[xi] = null, e[xo] = void 0, e.__e = void 0), hl(r) && (r[ko] = void 0);
  }
}
function Sr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function yr(e) {
  return (
    /** @type {TemplateNode | null} */
    Yi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ls(e) {
  return (
    /** @type {TemplateNode | null} */
    Ui.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ yr(e);
}
function Ge(e, t = !1) {
  {
    var r = /* @__PURE__ */ yr(e);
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
function $u(e) {
  e.textContent = "";
}
function Ki() {
  return !1;
}
function ed(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function td(e) {
  ht === null && (pt === null && lu(), ou()), Ar && su();
}
function nd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Rr(e, t) {
  var r = ht;
  r !== null && (r.f & Mn) !== 0 && (e |= Mn);
  var a = {
    ctx: vn,
    deps: null,
    nodes: null,
    f: e | tn | Kn,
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
  if ((e & Sa) !== 0)
    _a !== null ? _a.push(a) : Fr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw Pn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Pa) === 0 && (s = s.first, (e & Un) !== 0 && (e & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && nd(s, r), pt !== null && (pt.f & un) !== 0 && (e & Er) === 0)) {
    var o = (
      /** @type {Derived} */
      pt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Vo() {
  return pt !== null && !er;
}
function is(e) {
  const t = Rr(Ys, null);
  return Kt(t, en), t.teardown = e, t;
}
function Lt(e) {
  td();
  var t = (
    /** @type {Effect} */
    ht.f
  ), r = !pt && (t & Wn) !== 0 && vn !== null && !vn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      vn
    );
    (a.e ??= []).push(e);
  } else
    return Wi(e);
}
function Wi(e) {
  return Rr(Sa | Qc, e);
}
function rd(e) {
  Fr.ensure();
  const t = Rr(Er | Pa, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ta(t, () => {
      Pn(t), a(void 0);
    }) : (Pn(t), a(void 0));
  });
}
function Ca(e) {
  return Rr(Sa, e);
}
function ad(e) {
  return Rr(ya | Pa, e);
}
function Us(e, t = 0) {
  return Rr(Ys | t, e);
}
function B(e, t = [], r = [], a = []) {
  Bu(a, t, r, (s) => {
    Rr(Ys, () => {
      e(...s.map(n));
    });
  });
}
function La(e, t = 0) {
  var r = Rr(Un | t, e);
  return r;
}
function Hn(e) {
  return Rr(Wn | Pa, e);
}
function Gi(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ar, a = pt;
    _l(!0), Gn(null);
    try {
      t.call(null);
    } finally {
      _l(r), Gn(a);
    }
  }
}
function Xo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && mr(() => {
      s.abort(ss);
    });
    var a = r.next;
    (r.f & Er) !== 0 ? r.parent = null : Pn(r, t), r = a;
  }
}
function sd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Wn) === 0 && Pn(t), t = r;
  }
}
function Pn(e, t = !0) {
  var r = !1;
  (t || (e.f & Jc) !== 0) && e.nodes !== null && e.nodes.end !== null && (od(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= wo, Xo(e, t && !r), rs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Gi(e), e.f ^= wo, e.f |= Nn;
  var s = e.parent;
  s !== null && s.first !== null && Vi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function od(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ls(e);
    e.remove(), e = r;
  }
}
function Vi(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ta(e, t, r = !0) {
  var a = [];
  Xi(e, a, !0);
  var s = () => {
    r && Pn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Xi(e, t, r) {
  if ((e.f & Mn) === 0) {
    e.f ^= Mn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Er) === 0) {
        var l = (s.f & Tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Wn) !== 0 && (e.f & Un) !== 0;
        Xi(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Cs(e) {
  Zi(e, !0);
}
function Zi(e, t) {
  if ((e.f & Mn) !== 0) {
    e.f ^= Mn, (e.f & en) === 0 && (Kt(e, tn), Fr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & Wn) !== 0;
      Zi(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Zo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ls(r);
      t.append(r), r = s;
    }
}
let Ss = !1, Ar = !1;
function _l(e) {
  Ar = e;
}
let pt = null, er = !1;
function Gn(e) {
  pt = e;
}
let ht = null;
function pr(e) {
  ht = e;
}
let gr = null;
function Ji(e) {
  pt !== null && (gr ??= /* @__PURE__ */ new Set()).add(e);
}
let Rn = null, On = 0, Bn = null;
function ld(e) {
  Bn = e;
}
let Qi = 1, Zr = 0, na = Zr;
function bl(e) {
  na = e;
}
function $i() {
  return ++Qi;
}
function cs(e) {
  var t = e.f;
  if ((t & tn) !== 0)
    return !0;
  if (t & un && (e.f &= ~ra), (t & nr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (cs(
        /** @type {Derived} */
        o
      ) && Ni(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Kn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    $n === null && Kt(e, en);
  }
  return !1;
}
function ec(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(gr !== null && gr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & un) !== 0 ? ec(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Kt(o, tn) : (o.f & en) !== 0 && Kt(o, nr), Go(
        /** @type {Effect} */
        o
      ));
    }
}
function tc(e) {
  var t = Rn, r = On, a = Bn, s = pt, o = gr, l = vn, c = er, i = na, u = e.f;
  Rn = /** @type {null | Value[]} */
  null, On = 0, Bn = null, pt = (u & (Wn | Er)) === 0 ? e : null, gr = null, Ma(e.ctx), er = !1, na = ++Zr, e.ac !== null && (mr(() => {
    e.ac.abort(ss);
  }), e.ac = null);
  try {
    e.f |= Rs;
    var d = (
      /** @type {Function} */
      e.fn
    ), g = d();
    e.f |= oa;
    var h = e.deps, v = ft?.is_fork;
    if (Rn !== null) {
      var _;
      if (v || rs(e, On), h !== null && On > 0)
        for (h.length = On + Rn.length, _ = 0; _ < Rn.length; _++)
          h[On + _] = Rn[_];
      else
        e.deps = h = Rn;
      if (Vo() && (e.f & Kn) !== 0)
        for (_ = On; _ < h.length; _++)
          (h[_].reactions ??= []).push(e);
    } else !v && h !== null && On < h.length && (rs(e, On), h.length = On);
    if (Ti() && Bn !== null && !er && h !== null && (e.f & (un | nr | tn)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      Bn.length; _++)
        ec(
          Bn[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Zr++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Zr;
      if (t !== null)
        for (const w of t)
          w.rv = Zr;
      Bn !== null && (a === null ? a = Bn : a.push(.../** @type {Source[]} */
      Bn));
    }
    return (e.f & Ir) !== 0 && (e.f ^= Ir), g;
  } catch (w) {
    return Ri(w);
  } finally {
    e.f ^= Rs, Rn = t, On = r, Bn = a, pt = s, gr = o, Ma(l), er = c, na = i;
  }
}
function id(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Uc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & un) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Rn === null || !Ts.call(Rn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Kn) !== 0 && (o.f ^= Kn, o.f &= ~ra), o.v !== Qt && Uo(o), o.ac !== null && mr(() => {
      o.ac.abort(ss), o.ac = null, Kt(o, tn);
    }), Uu(o), rs(o, 0);
  }
}
function rs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      id(e, r[a]);
}
function Ta(e) {
  var t = e.f;
  if ((t & Nn) === 0) {
    Kt(e, en);
    var r = ht, a = Ss;
    ht = e, Ss = (t & (Wn | Er)) === 0;
    try {
      (t & (Un | yi)) !== 0 ? sd(e) : Xo(e), Gi(e);
      var s = tc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Qi;
      var o;
    } finally {
      Ss = a, ht = r;
    }
  }
}
async function Dr() {
  await Promise.resolve(), Wu();
}
function n(e) {
  var t = e.f, r = (t & un) !== 0;
  if (pt !== null && !er) {
    var a = ht !== null && (ht.f & Nn) !== 0;
    if (!a && (gr === null || !gr.has(e))) {
      var s = pt.deps;
      if ((pt.f & Rs) !== 0)
        e.rv < Zr && (e.rv = Zr, Rn === null && s !== null && s[On] === e ? On++ : Rn === null ? Rn = [e] : Rn.push(e));
      else {
        pt.deps ??= [], Ts.call(pt.deps, e) || pt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [pt] : Ts.call(o, pt) || o.push(pt);
      }
    }
  }
  if (Ar && ea.has(e))
    return ea.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Ar) {
      var c = l.v;
      return ((l.f & en) === 0 && l.reactions !== null || rc(l)) && (c = Ko(l)), ea.set(l, c), c;
    }
    var i = (l.f & Kn) === 0 && !er && pt !== null && (Ss || (pt.f & Kn) !== 0), u = (l.f & oa) === 0;
    cs(l) && (i && (l.f |= Kn), Ni(l)), i && !u && (Ii(l), nc(l));
  }
  if ($n?.has(e))
    return $n.get(e);
  if ((e.f & Ir) !== 0)
    throw e.v;
  return e.v;
}
function nc(e) {
  if (e.f |= Kn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & un) !== 0 && (t.f & Kn) === 0 && (Ii(
        /** @type {Derived} */
        t
      ), nc(
        /** @type {Derived} */
        t
      ));
}
function rc(e) {
  if (e.v === Qt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ea.has(t) || (t.f & un) !== 0 && rc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function $t(e) {
  var t = er;
  try {
    return er = !0, e();
  } finally {
    er = t;
  }
}
const cd = ["touchstart", "touchmove"];
function ud(e) {
  return cd.includes(e);
}
const Xa = Symbol("events"), ac = /* @__PURE__ */ new Set(), Eo = /* @__PURE__ */ new Set();
function sc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || To.call(t, o), !o.cancelBubble)
      return mr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Qn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function dd(e, t, r, a = {}) {
  var s = sc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function It(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = sc(e, t, r, o);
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
    ac.add(e[t]);
  for (var r of Eo)
    r(e);
}
let wl = null;
function To(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  wl = e;
  var l = 0, c = wl === e && e[Xa];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Xa] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Kc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = pt, g = ht;
    Gn(null), pr(null);
    try {
      for (var h, v = []; o !== null && o !== t; ) {
        try {
          var _ = o[Xa]?.[a];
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
      e[Xa] = t, delete e.currentTarget, Gn(d), pr(g);
    }
  }
}
const fd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function hd(e) {
  return (
    /** @type {string} */
    fd?.createHTML(e) ?? e
  );
}
function oc(e) {
  var t = ed("template");
  return t.innerHTML = hd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Aa(e, t) {
  var r = (
    /** @type {Effect} */
    ht
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function P(e, t) {
  var r = (t & Si) !== 0, a = (t & Mu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = oc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ yr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Hi ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ yr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Aa(c, i);
    } else
      Aa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function vd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Si) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        oc(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ yr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ yr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ yr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ yr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ yr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Aa(d, g);
    } else
      Aa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function mn(e, t) {
  return /* @__PURE__ */ vd(e, t, "svg");
}
function ln(e = "") {
  {
    var t = Sr(e + "");
    return Aa(t, t), t;
  }
}
function zn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Sr();
  return e.append(t, r), Aa(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ao = !0;
function j(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[ko] ??= e.nodeValue) && (e[ko] = r, e.nodeValue = `${r}`);
}
function gd(e, t) {
  return pd(e, t);
}
const ps = /* @__PURE__ */ new Map();
function pd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Qu();
  var i = void 0, u = rd(() => {
    var d = r ?? t.appendChild(Sr());
    Du(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (v) => {
        kt({});
        var _ = (
          /** @type {ComponentContext} */
          vn
        );
        o && (_.c = o), s && (a.$$events = s), Ao = l, i = e(v, a) || {}, Ao = !0, St();
      },
      c
    );
    var g = /* @__PURE__ */ new Set(), h = (v) => {
      for (var _ = 0; _ < v.length; _++) {
        var w = v[_];
        if (!g.has(w)) {
          g.add(w);
          var p = ud(w);
          for (const R of [t, document]) {
            var k = ps.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ps.set(R, k));
            var S = k.get(w);
            S === void 0 ? (R.addEventListener(w, To, { passive: p }), k.set(w, 1)) : k.set(w, S + 1);
          }
        }
      }
    };
    return h(Hs(ac)), Eo.add(h), () => {
      for (var v of g)
        for (const p of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            ps.get(p)
          ), w = (
            /** @type {number} */
            _.get(v)
          );
          --w == 0 ? (p.removeEventListener(v, To), _.delete(v), _.size === 0 && ps.delete(p)) : _.set(v, w);
        }
      Eo.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return md.set(i, u), i;
}
let md = /* @__PURE__ */ new WeakMap();
class Ks {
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
        const c = this.#t.get(l);
        c && (Pn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Zo(l, u), u.append(Sr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Pn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ta(l, c, !1)) : c();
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
      r.includes(a) || (Pn(s.effect), this.#t.delete(a));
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
    ), s = Ki();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Sr();
        o.append(l), this.#t.set(t, {
          effect: Hn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Hn(() => r(this.anchor))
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
function J(e, t, r = !1) {
  var a = new Ks(e), s = r ? Tr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  La(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const _d = Symbol("NaN");
function Ro(e, t, r) {
  var a = new Ks(e);
  La(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    _d), a.ensure(s, r);
  });
}
function Sn(e, t) {
  return t;
}
function bd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let g = t[c];
    ta(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            zo(e, Hs(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      $u(d), d.append(u), e.items.clear();
    }
    zo(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function zo(e, t, r = !0) {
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
      o.f |= vr;
      const l = document.createDocumentFragment();
      Zo(o, l);
    } else
      Pn(t[s], r);
  }
}
var yl;
function lt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & ki) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Sr());
  }
  var d = null, g = /* @__PURE__ */ os(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Ho(R) ? R : R == null ? [] : Hs(R)
    );
  }), h, v = /* @__PURE__ */ new Map(), _ = !0;
  function w(R) {
    (S.effect.f & Nn) === 0 && (S.pending.delete(R), S.fallback = d, wd(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & vr) === 0 ? Cs(d) : (d.f ^= vr, Za(d, null, l)) : ta(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var k = La(() => {
    h = /** @type {V[]} */
    n(g);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), T = (
      /** @type {Batch} */
      ft
    ), z = Ki(), N = 0; N < R; N += 1) {
      var K = h[N], H = a(K, N), C = _ ? null : c.get(H);
      C ? (C.v && Ea(C.v, K), C.i && Ea(C.i, N), z && T.unskip_effect(C.e)) : (C = yd(
        c,
        _ ? l : yl ??= Sr(),
        K,
        H,
        N,
        s,
        t,
        r
      ), _ || (C.e.f |= vr), c.set(H, C)), O.add(H);
    }
    if (R === 0 && o && !d && (_ ? d = Hn(() => o(l)) : (d = Hn(() => o(yl ??= Sr())), d.f |= vr)), R > O.size && au(), !_)
      if (v.set(T, O), z) {
        for (const [G, Y] of c)
          O.has(G) || T.skip_effect(Y.e);
        T.oncommit(w), T.ondiscard(p);
      } else
        w(T);
    n(g);
  }), S = { effect: k, items: c, pending: v, outrogroups: null, fallback: d };
  _ = !1;
}
function Wa(e) {
  for (; e !== null && (e.f & Wn) === 0; )
    e = e.next;
  return e;
}
function wd(e, t, r, a, s) {
  var o = (a & pu) !== 0, l = t.length, c = e.items, i = Wa(e.effect.first), u, d = null, g, h = [], v = [], _, w, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      _ = t[k], w = s(_, k), p = /** @type {EachItem} */
      c.get(w).e, (p.f & vr) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (_ = t[k], w = s(_, k), p = /** @type {EachItem} */
    c.get(w).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & Mn) !== 0 && (Cs(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & vr) !== 0)
      if (p.f ^= vr, p === i)
        Za(p, null, r);
      else {
        var S = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Lr(e, d, p), Lr(e, p, S), Za(p, S, r), d = p, h = [], v = [], i = Wa(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < v.length) {
          var R = v[0], O;
          d = R.prev;
          var T = h[0], z = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            Za(h[O], R, r);
          for (O = 0; O < v.length; O += 1)
            u.delete(v[O]);
          Lr(e, T.prev, z.next), Lr(e, d, T), Lr(e, z, R), i = R, d = z, k -= 1, h = [], v = [];
        } else
          u.delete(p), Za(p, i, r), Lr(e, p.prev, p.next), Lr(e, p, d === null ? e.effect.first : d.next), Lr(e, d, p), d = p;
        continue;
      }
      for (h = [], v = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), v.push(i), i = Wa(i.next);
      if (i === null)
        continue;
    }
    (p.f & vr) === 0 && h.push(p), d = p, i = Wa(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (zo(e, Hs(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var N = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Mn) === 0 && N.push(p);
    for (; i !== null; )
      (i.f & Mn) === 0 && i !== e.fallback && N.push(i), i = Wa(i.next);
    var K = N.length;
    if (K > 0) {
      var H = (a & ki) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < K; k += 1)
          N[k].nodes?.a?.measure();
        for (k = 0; k < K; k += 1)
          N[k].nodes?.a?.fix();
      }
      bd(e, N, H);
    }
  }
  o && Qn(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function yd(e, t, r, a, s, o, l, c) {
  var i = (l & vu) !== 0 ? (l & mu) === 0 ? /* @__PURE__ */ Vu(r, !1, !1) : aa(r) : null, u = (l & gu) !== 0 ? aa(s) : null;
  return {
    v: i,
    i: u,
    e: Hn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Za(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & vr) === 0 ? (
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
function Lr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function us(e, t, ...r) {
  var a = new Ks(e);
  La(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
function xd(e, t, r) {
  var a = new Ks(e);
  La(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Tr);
}
const kd = () => performance.now(), xr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => kd(),
  tasks: /* @__PURE__ */ new Set()
};
function lc() {
  const e = xr.now();
  xr.tasks.forEach((t) => {
    t.c(e) || (xr.tasks.delete(t), t.f());
  }), xr.tasks.size !== 0 && xr.tick(lc);
}
function Sd(e) {
  let t;
  return xr.tasks.size === 0 && xr.tick(lc), {
    promise: new Promise((r) => {
      xr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      xr.tasks.delete(t);
    }
  };
}
function ms(e, t) {
  mr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Md(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function xl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Md(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Ed = (e) => e;
function Td(e, t, r) {
  var a = (
    /** @type {Effect} */
    ht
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
        c = Ls(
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
function rr(e, t, r, a) {
  var s = (e & xu) !== 0, o = (e & ku) !== 0, l = s && o, c = (e & Su) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, v;
  function _() {
    return mr(() => u ??= r()(t, a?.() ?? /** @type {P} */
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
      o || h?.abort(), h = Ls(
        t,
        _(),
        v,
        1,
        () => {
          ms(t, "introstart");
        },
        () => {
          ms(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, v = Ls(
        t,
        _(),
        h,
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
      h?.abort(), v?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ht
  );
  if ((p.nodes.t ??= []).push(w), s && Ao) {
    var k = c;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Tr) !== 0; )
        for (; (S = S.parent) && (S.f & Un) === 0; )
          ;
      k = !S || (S.f & oa) !== 0;
    }
    k && Ca(() => {
      $t(() => w.in());
    });
  }
}
function Ls(e, t, r, a, s, o) {
  var l = a === 1;
  if (Xc(t)) {
    var c, i = !1;
    return Qn(() => {
      if (!i) {
        var k = t({ direction: l ? "in" : "out" });
        c = Ls(e, k, r, a, s, o);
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
      abort: xt,
      deactivate: xt,
      reset: xt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: g, easing: h = Ed } = t;
  var v = [];
  if (l && r === void 0 && (g && g(0, 1), d)) {
    var _ = xl(d(0, 1));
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
      var T = !1;
      if (d)
        for (var z = Math.ceil(R / 16.666666666666668), N = 0; N <= z; N += 1) {
          var K = k + S * h(N / z), H = xl(d(K, 1 - K));
          O.push(H), T ||= H.overflow === "hidden";
        }
      T && (e.style.overflow = "hidden"), w = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + S * h(C / R);
      }, g && Sd(() => {
        if (p.playState !== "running") return !1;
        var C = w();
        return g(C, 1 - C), !0;
      });
    }
    p = e.animate(O, { duration: R, fill: "forwards" }), p.onfinish = () => {
      w = () => a, g?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = xt);
    },
    deactivate: () => {
      o = xt;
    },
    reset: () => {
      a === 0 && g?.(1, 0);
    },
    t: () => w()
  };
}
function Gt(e, t, r) {
  Ca(() => {
    var a = $t(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function ic(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = ic(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Ad() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = ic(e)) && (a && (a += " "), a += t);
  return a;
}
function Jo(e) {
  return typeof e == "object" ? Ad(e) : e ?? "";
}
const kl = [...` 	
\r\f \v\uFEFF`];
function Rd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || kl.includes(a[l - 1])) && (c === a.length || kl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function Sl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function zd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Sl(a)), s && (r += Sl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function qe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[yo]
  );
  if (l !== r || l === void 0) {
    var c = Rd(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[yo] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function $s(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Nt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[xo]
  );
  if (s !== t) {
    var o = zd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[xo] = t;
  } else a && (Array.isArray(a) ? ($s(e, r?.[0], a[0]), $s(e, r?.[1], a[1], "important")) : $s(e, r, a));
  return a;
}
function Ja(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Ho(t))
      return Au();
    for (var a of e.options)
      a.selected = t.includes(Ml(a));
    return;
  }
  for (a of e.options) {
    var s = Ml(a);
    if (Ju(s, t)) {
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
function Ml(e) {
  return "__value" in e ? e.__value : e.value;
}
const Pd = Symbol("is custom element"), Cd = Symbol("is html"), Ld = tu ? "progress" : "PROGRESS";
function Or(e, t) {
  var r = Qo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Ld) || (e.value = t ?? "");
}
function Od(e, t) {
  var r = Qo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function oe(e, t, r, a) {
  var s = Qo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[eu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Nd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Qo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[xi] ??= {
      [Pd]: e.nodeName.includes("-"),
      [Cd]: e.namespaceURI === Eu
    }
  );
}
var El = /* @__PURE__ */ new Map();
function Nd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = El.get(t);
  if (r) return r;
  El.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Wc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = bi(s);
  }
  return r;
}
function cc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Iu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = eo(e) ? to(o) : o, r(o), ft !== null && a.add(ft), await Dr(), o !== (o = t())) {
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
  $t(t) == null && e.value && (r(eo(e) ? to(e.value) : e.value), ft !== null && a.add(ft)), Us(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ft
      );
      if (a.has(o))
        return;
    }
    eo(e) && s === to(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function eo(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function to(e) {
  return e === "" ? null : +e;
}
class $o {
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
          $o.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Id = /* @__PURE__ */ new $o({
  box: "border-box"
});
function jr(e, t, r) {
  var a = Id.observe(e, () => r(e[t]));
  Ca(() => ($t(() => r(e[t])), a));
}
function no(e, t) {
  return e === t || e?.[$r] === t;
}
function gn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    vn.r
  ), o = (
    /** @type {Effect} */
    ht
  );
  return Ca(() => {
    var l, c;
    return Us(() => {
      l = c, c = [], $t(() => {
        no(r(...c), e) || (t(e, ...c), l && no(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & wo; )
        i = i.parent;
      const u = () => {
        c && no(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Fd(e, t, r = t) {
  var a = e === "x", s = () => mr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  Us(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Ca(s), is(() => {
    removeEventListener("scroll", s);
  });
}
function uc(e, t) {
  Nu(window, ["resize"], () => mr(() => t(window[e])));
}
function Q(e, t, r, a) {
  var s = !0, o = (r & wu) !== 0, l = (r & yu) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ns(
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
    var h = $r in e || $c in e;
    g = wa(e, t)?.set ?? (h && t in e ? (O) => e[t] = O : void 0);
  }
  var v, _ = !1;
  o ? [v, _] = Lu(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = d(), g && (cu(), g(v)));
  var w;
  if (w = () => {
    var O = (
      /** @type {V} */
      e[t]
    );
    return O === void 0 ? d() : (i = !0, O);
  }, (r & bu) === 0)
    return w;
  if (g) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, T) {
        return arguments.length > 0 ? ((!T || p || _) && g(T ? w() : O), O) : w();
      })
    );
  }
  var k = !1, S = ((r & _u) !== 0 ? ns : os)(() => (k = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    ht
  );
  return (
    /** @type {() => V} */
    (function(O, T) {
      if (arguments.length > 0) {
        const z = T ? n(S) : o ? Ct(O) : O;
        return y(S, z), k = !0, c !== void 0 && (c = z), O;
      }
      return Ar && k || (R.f & Nn) !== 0 ? S.v : n(S);
    })
  );
}
function pn(e) {
  vn === null && nu(), Lt(() => {
    const t = $t(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Dd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Dd);
function jd(e) {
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
async function hr(e, t = {}) {
  const r = await fetch(e + jd(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Kr(e, t) {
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
function Tl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Ht = {
  // --- reads
  photos: (e) => hr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => hr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => hr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => hr("/api/triage/counts", { ...Tl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => hr("/api/triage/files"),
  screen: (e, t = {}) => hr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => hr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => hr("/api/triage/page", { ...Tl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => hr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Kr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Kr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Kr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Kr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Kr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Kr("/api/reveal", { id: e }),
  revealOrigin: (e) => Kr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => hr("/api/triage/rebuild")
};
function Bd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function qd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Al = ["B", "KB", "MB", "GB", "TB"];
function In(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Al.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Al[r]}`;
}
function dt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Hd, Yd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Mr(e, t = "long") {
  return (t === "long" ? Hd : Yd).format(Ws(e));
}
const Ud = new Intl.DateTimeFormat(void 0, { month: "long" }), el = new Intl.DateTimeFormat(void 0, { month: "short" }), Kd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), dc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Ws(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Wd(e) {
  return e ? { name: el.format(Ws(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Gd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Ws(e);
  return {
    month: el.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: dc.format(r)
  };
}
function Vd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Ws(e), s = e.slice(0, 4), o = Kd.format(a), l = dc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Ud : el).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const tl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], fc = "photos.days";
function Xd() {
  const e = localStorage.getItem(fc);
  return tl.some(({ value: t }) => t === e) ? e : "above";
}
function Zd(e) {
  return localStorage.setItem(fc, e), e;
}
async function br(e, t) {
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
const Rl = 2e3, qn = {
  status: () => br(""),
  drives: () => br("/drives"),
  shots: () => br("/shots"),
  pick: () => br("/pick", {}),
  scan: (e) => br("/scan", e === void 0 ? {} : { source: e }),
  add: () => br("/add", {}),
  stop: () => br("/stop", {}),
  drop: () => br("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Rl)
      await br("/choose", { [e]: t.slice(r, r + Rl) });
  }
}, Po = (e) => `/api/import/t/${e.s}.webp`, Jd = (e) => `/api/import/p/${e.s}.webp`, Qd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Os = (e) => Qd[e.hint], hc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Co = (e) => e ? Mr(e) : "No reliable date";
function $d(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Gs(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Lo = (e, t, r = t + "s") => `${dt(e)} ${e === 1 ? t : r}`, Oo = (e, t) => [e && Lo(e, "photo"), t && Lo(t, "video")].filter(Boolean).join(" and "), No = "http://www.w3.org/2000/svg", Vr = {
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
}, kr = {
  ...Vr,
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
}, ef = [
  { dark: "tint", light: "tintLight", base: Vr },
  { dark: "sheet", light: "sheetLight", base: kr },
  { dark: "control", light: "controlLight", base: kr },
  { dark: "ink", light: "inkLight", base: kr },
  { dark: "tally", light: "tallyLight", base: kr },
  { dark: "tallyInk", light: "tallyInkLight", base: kr }
], Io = /* @__PURE__ */ new Set();
let Yn = { ...kr };
function tf() {
  return Yn;
}
function ro(e) {
  Yn = af(e), nl();
  for (const t of Io) t(Yn);
  return Yn;
}
function nf(e) {
  return Io.add(e), () => Io.delete(e);
}
function Qa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function rf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: cn(Qa(e.r, t.r), 0, 255),
    g: cn(Qa(e.g, t.g), 0, 255),
    b: cn(Qa(e.b, t.b), 0, 255),
    a: cn(Qa(e.a, t.a), 0, 1)
  };
}
function af(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(kr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = rf(t[a], s) : r[a] = Qa(t[a], s);
  return r;
}
function jn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function zl(e, t) {
  const r = 0.4 + cn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - cn(t, 0, 100) / 100) };
}
function Pl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? cn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return cn(o ** (0.1 + cn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const sf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function of(e, t, r) {
  const a = cn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let v = 0; v <= u; v++) {
    const _ = v / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const g = [], h = (v, _, w, p) => {
    let k = Math.atan2(v, -_);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(p, w);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(Pl(S, r), 3);
    g.push(`rgba(255, 255, 255, ${R}) ${Ut(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, _, w] of sf)
    for (let p = 0; p <= u; p++) {
      const [k, S] = d[w ? u - p : p];
      h(v * (c + k), _ * (i + S), v * k ** (a - 1), -_ * S ** (a - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Ut(Pl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function nl() {
  const e = Yn, t = document.documentElement.style, r = zl(e.refFresnelRange, e.refFresnelHardness), a = zl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", jn(e.tint)), t.setProperty("--glass-tint-light", jn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", jn(e.sheet)), t.setProperty("--glass-tint-sheet-light", jn(e.sheetLight)), t.setProperty("--glass-ctl-dark", jn(e.control)), t.setProperty("--glass-ctl-light", jn(e.controlLight)), t.setProperty("--glass-text-dark", jn(e.ink)), t.setProperty("--glass-text-light", jn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", jn(e.tally)), t.setProperty("--glass-tint-tally-light", jn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", jn(e.tallyInk)), t.setProperty("--glass-text-tally-light", jn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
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
function lf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const cf = 0.75;
function uf(e, t, r) {
  const a = e / 2, s = t / 2, o = cn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (h, v) => lf(h - a, v - s, a, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const v = 1 - h / d, _ = Math.asin(cn(v * v, 0, 1)), w = Math.asin(cn(Math.sin(_) / i, 0, 1));
    g[h] = Math.tan(_ - w) * c;
  }
  return (h, v) => {
    const _ = Math.max(-u(h, v), cf);
    if (_ >= c) return null;
    const w = g[Math.round(_ / c * d)];
    if (w === 0) return null;
    const p = 0.75, k = u(h + p, v) - u(h - p, v), S = u(h, v + p) - u(h, v - p), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -w / R;
    return { dx: k * O, dy: S * O };
  };
}
function df(e, t, r, a) {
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
    u[p] = 128 + cn(Math.round(g[w] * _), -127, 127), u[p + 1] = 128 + cn(Math.round(h[w] * _), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const ao = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function so(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const ff = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, hf = 0;
function vf() {
  if (va) return va;
  const e = document.createElementNS(No, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), va = document.createElementNS(No, "defs"), e.appendChild(va), document.body.appendChild(e), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${ff}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function Vt(e) {
  const t = `glass-refract-${++hf}`, r = document.createElementNS(No, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), vf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function g() {
    e.style.setProperty("--glass-pre", Yn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Yn.blurEdge ? d : "");
  }
  function h() {
    const O = getComputedStyle(e), T = O.borderTopLeftRadius, z = Number.parseFloat(O.getPropertyValue("--glass-roundness"));
    return {
      ...Yn,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Yn.shapeRadius,
      shapeRoundness: z ? 2 ** z : Yn.shapeRoundness
    };
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", of(a, s, h()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const O = h(), T = df(a, s, o, uf(a, s, O)), z = O.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + so(T.scale * (1 + z), ao[0], "r") + so(T.scale, ao[1], "g") + so(T.scale * (1 - z), ao[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, g();
    const N = getComputedStyle(e).backdropFilter.includes("url(");
    N || (d = "", g()), e.classList.toggle("bends", N), u = i.map((K) => Yn[K]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, _();
    }));
  }
  const p = new ResizeObserver(([O]) => {
    const T = O.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(O.contentRect.width), h: Math.round(O.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, v(), w());
  });
  p.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), w();
  }
  S();
  const R = nf(() => {
    v(), i.map((O) => Yn[O]).join(" ") !== u ? w() : g();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), p.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var gf = /* @__PURE__ */ P('<h2 class="svelte-6fjrsh"> </h2>'), pf = /* @__PURE__ */ P("<section><!> <!></section>");
function rl(e, t) {
  let r = Q(t, "title", 3, ""), a = Q(t, "middle", 3, !1);
  var s = pf();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = gf(), g = f(d);
      B(() => j(g, r())), x(u, d);
    };
    J(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  us(i, () => t.children), Gt(s, (u) => Vt?.(u)), B(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var mf = /* @__PURE__ */ P('<span class="where svelte-7wjaef"> </span>'), _f = /* @__PURE__ */ mn('<path d="m15 25 6.5 6.5L34 18"></path>'), bf = /* @__PURE__ */ mn('<path d="M24 14v13M24 33.5v.1"></path>'), wf = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), yf = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), xf = /* @__PURE__ */ P('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), kf = /* @__PURE__ */ P('<li class="dim svelte-7wjaef"> </li>'), Sf = /* @__PURE__ */ P('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Mf = /* @__PURE__ */ P('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Ef = /* @__PURE__ */ P('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Tf(e, t) {
  kt(t, !0);
  const r = (c) => {
    var i = mf(), u = f(i);
    B(
      (d) => {
        oe(i, "title", t.batch.source), j(u, d);
      },
      [() => Gs(t.batch.source)]
    ), x(c, i);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      Oo(n(a).photos, n(a).videos) || "Nothing new"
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
  rl(e, {
    middle: !0,
    children: (c, i) => {
      var u = Ef(), d = Ge(u);
      let g;
      var h = m(f(d));
      {
        var v = (K) => {
          var H = _f();
          x(K, H);
        }, _ = (K) => {
          var H = bf();
          x(K, H);
        };
        J(h, (K) => {
          n(a).complete ? K(v) : K(_, -1);
        });
      }
      var w = m(d, 2);
      {
        var p = (K) => {
          var H = wf(), C = m(Ge(H), 2), G = m(f(C));
          r(G), x(K, H);
        }, k = (K) => {
          var H = yf(), C = m(Ge(H), 2), G = f(C);
          r(G), x(K, H);
        }, S = (K) => {
          var H = Sf(), C = m(Ge(H), 2), G = f(C), Y = m(G);
          r(Y);
          var ee = m(Y), ue = m(C, 2), Pe = f(ue);
          lt(Pe, 17, () => n(a).problems, (Z) => Z.name + Z.why, (Z, Le) => {
            var pe = xf(), ce = f(pe), ke = f(ce), re = m(ce, 2), _e = f(re);
            B(() => {
              j(ke, n(Le).name), j(_e, n(Le).why);
            }), x(Z, pe);
          });
          var le = m(Pe, 2);
          {
            var ge = (Z) => {
              var Le = kf(), pe = f(Le);
              B((ce) => j(pe, `and ${ce ?? ""} more`), [
                () => dt(n(a).problem_count - n(a).problems.length)
              ]), x(Z, Le);
            };
            J(le, (Z) => {
              n(a).problem_count > n(a).problems.length && Z(ge);
            });
          }
          B(
            (Z) => {
              j(G, `${Z ?? ""} in `), j(ee, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Lo(n(a).problem_count, "file")]
          ), x(K, H);
        };
        J(w, (K) => {
          n(a).complete ? K(p) : n(a).checked ? K(S, -1) : K(k, 1);
        });
      }
      var R = m(w, 2);
      lt(R, 21, () => n(l), ([K, H]) => K, (K, H) => {
        var C = /* @__PURE__ */ F(() => Qr(n(H), 2));
        let G = () => n(C)[0], Y = () => n(C)[1];
        var ee = Mf(), ue = f(ee), Pe = f(ue), le = m(ue), ge = f(le);
        B(() => {
          j(Pe, G()), j(ge, Y());
        }), x(K, ee);
      });
      var O = m(R, 2), T = f(O), z = m(T, 2), N = f(z);
      B(() => {
        g = qe(d, 0, "mark svelte-7wjaef", null, g, { bad: !n(a).complete }), j(N, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), X("click", T, function(...K) {
        t.onread?.apply(this, K);
      }), X("click", z, () => {
        t.onread(), location.assign("/");
      }), x(c, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Ot(["click"]);
const Af = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function al(e) {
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
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = Af[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Ga(d)[Ga(d).indexOf(t) + u];
    else if (d) {
      const g = Ga(d);
      c = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const g = [...r.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], v = h ? Ga(h) : [];
      c = v.find((_) => _.dataset.current === "true") ?? v[0];
    }
  }
  e.preventDefault(), c?.focus();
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
var Rf = /* @__PURE__ */ P('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), zf = /* @__PURE__ */ P('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function vc(e, t) {
  kt(t, !0);
  let r = Q(t, "items", 19, () => []), a = Q(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Lt(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), pn(() => {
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
  var i = zf();
  It("pointerdown", nn, (d) => n(s) && !n(s).contains(d.target) && a()()), It("scroll", nn, () => a()()), It("blur", nn, () => a()()), It("keydown", nn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  lt(i, 21, r, (d) => d.label, (d, g) => {
    var h = Rf(), v = f(h), _ = f(v);
    B(() => j(_, n(g).label)), X("click", h, () => c(n(g))), x(d, h);
  }), gn(i, (d) => y(s, d), () => n(s)), Gt(i, (d) => Vt?.(d)), B(() => u = Nt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", i, function(...d) {
    al?.apply(this, d);
  }), X("contextmenu", i, (d) => d.preventDefault()), rr(1, i, () => Ns, () => ({ duration: 140 })), rr(2, i, () => Ns, () => ({ duration: 90 })), x(e, i), St();
}
Ot(["keydown", "contextmenu", "click"]);
var Pf = /* @__PURE__ */ P('<button class="menu svelte-boz1c"> </button>'), Cf = /* @__PURE__ */ P('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function oo(e, t) {
  kt(t, !0);
  let r = Q(t, "no", 3, "Keep reviewing"), a = Q(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Lt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Cf(), l = f(o), c = f(l), i = f(c), u = m(c, 2);
  us(u, () => t.children);
  var d = m(u, 2), g = f(d);
  {
    var h = (p) => {
      var k = Pf(), S = f(k);
      B(() => j(S, r())), X("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), x(p, k);
    };
    J(g, (p) => {
      r() && p(h);
    });
  }
  var v = m(g, 2);
  let _;
  var w = f(v);
  Gt(o, (p) => Vt?.(p)), gn(o, (p) => y(s, p), () => n(s)), B(() => {
    oe(o, "aria-label", t.title), j(i, t.title), _ = qe(v, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), j(w, t.yes);
  }), It("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === n(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", v, function(...p) {
    t.onyes?.apply(this, p);
  }), x(e, o), St();
}
Ot(["click", "keydown"]);
const Wr = 236, Lf = 300, ba = 6, Ms = 8, Fo = 12, Of = 42, Cl = 58, gc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function pc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: hc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Nf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Ll(r, s, a, t)), s = [];
  }, l = pc(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    r.push({ day: c, top: a, height: Cl, indices: u }), a += Cl;
    for (const d of i) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Gr([g], t) < Wr * 0.8) {
        o();
        const _ = [[]];
        for (const p of d.items)
          Gr([{ unit: d, items: _.at(-1) }], t) <= Wr && _.push([]), _.at(-1).push(p);
        const w = Gr([{ unit: d, items: _[0] }], t);
        _.forEach((p, k) => {
          const S = k === _.length - 1;
          a = Ll(r, [{ unit: d, items: p, first: !k, last: S }], a, t, w);
        });
        continue;
      }
      const h = Gr(s, t), v = Gr([...s, g], t);
      s.length && v < Wr && Wr / v > h / Wr && o(), s.push(g), Gr(s, t) <= Wr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const xa = (e) => e.unit.items.length > 1;
function mc(e, t) {
  return xa(e) || xa(t) ? Fo : ba;
}
function Gr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ba * (s.items.length - 1) + (xa(s) ? Ms * 2 : 0), o && (r -= mc(e[o - 1], s));
    for (const l of s.items) a += gc(l);
  }), a ? r / a : 1 / 0;
}
function Ll(e, t, r, a, s = 0) {
  const o = Gr(t, a), l = s ? Math.min(o, s) : o <= Lf ? o : Wr, c = Math.round(l), i = t.some(xa), { first: u, last: d } = t[0], g = i && u ? Of : 0, h = d ? Ms : ba;
  i && e.at(-1)?.panels?.length === 0 && (r += Fo - ba);
  const v = [], _ = [];
  let w = 0;
  t.forEach((k, S) => {
    S && (w += mc(t[S - 1], k));
    const R = Math.round(w);
    if (xa(k) && (w += Ms), k.items.forEach((O, T) => {
      T && (w += ba);
      const z = Math.round(w);
      w += gc(O) * l, v.push({ index: O.index, twin: O.twin, x: z, y: g, w: Math.round(w) - z, h: c });
    }), xa(k)) {
      w += Ms;
      const { g: O, size: T } = k.unit, z = s ? a : Math.round(w) - R;
      _.push({ g: O, size: T, x: R, w: z, h: g + c + h, label: u, last: d });
    }
  });
  const p = g + c + (i ? h : 0);
  return e.push({ top: r, height: p, tiles: v, panels: _ }), r + p + (i ? d ? Fo : 0 : ba);
}
function If(e, t, r) {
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
function Ff(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function lo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Es = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function _c(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Df = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ol(e, t, r, a = _c(t)) {
  const s = t.filter((l) => Es[e].has(l, a, r)), o = pc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function jf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function bc(e) {
  try {
    const t = Uint8Array.from(atob(e), (Y) => Y.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, g = a >> 15, h = Math.max(3, g ? i ? 5 : 7 : a & 7), v = Math.max(3, g ? a & 7 : i ? 5 : 7);
    let _ = i ? 6 : 5, w = 0;
    const p = (Y, ee, ue) => {
      const Pe = [];
      for (let le = 0; le < ee; le++)
        for (let ge = le ? 0 : 1; ge * ee < Y * (ee - le); ge++) {
          const Z = t[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          Pe.push((Z / 7.5 - 1) * ue);
        }
      return Pe;
    }, k = p(h, v, c), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), O = h / v, T = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), z = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), N = document.createElement("canvas");
    N.width = T, N.height = z;
    const K = N.getContext("2d", { willReadFrequently: !0 }), H = K.createImageData(T, z), C = [], G = [];
    for (let Y = 0, ee = 0; Y < z; Y++)
      for (let ue = 0; ue < T; ue++, ee += 4) {
        let Pe = s, le = o, ge = l;
        for (let ce = 0; ce < h; ce++) C[ce] = Math.cos(Math.PI / T * (ue + 0.5) * ce);
        for (let ce = 0; ce < v; ce++) G[ce] = Math.cos(Math.PI / z * (Y + 0.5) * ce);
        for (let ce = 0, ke = 0; ce < v; ce++)
          for (let re = ce ? 0 : 1; re * v < h * (v - ce); re++, ke++)
            Pe += k[ke] * C[re] * G[ce] * 2;
        for (let ce = 0, ke = 0; ce < 3; ce++)
          for (let re = ce ? 0 : 1; re < 3 - ce; re++, ke++) {
            const _e = C[re] * G[ce] * 2;
            le += S[ke] * _e, ge += R[ke] * _e;
          }
        const Z = Pe - 2 / 3 * le, Le = (3 * Pe - Z + ge) / 2, pe = Le - ge;
        H.data[ee] = Math.max(0, Math.min(255, Math.round(255 * Le))), H.data[ee + 1] = Math.max(0, Math.min(255, Math.round(255 * pe))), H.data[ee + 2] = Math.max(0, Math.min(255, Math.round(255 * Z))), H.data[ee + 3] = 255;
      }
    return K.putImageData(H, 0, 0), N.toDataURL();
  } catch {
    return null;
  }
}
var Bf = /* @__PURE__ */ P("<span> </span>"), qf = /* @__PURE__ */ P('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Hf = /* @__PURE__ */ P('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Yf(e, t) {
  kt(t, !0);
  const r = /* @__PURE__ */ F(() => [
    t.best && "Best",
    Os(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Hf();
  let s, o;
  var l = f(a), c = f(l), i = m(l, 2);
  lt(i, 20, () => n(r), (v) => v, (v, _) => {
    var w = Bf();
    let p;
    var k = f(w);
    B(
      (S) => {
        p = qe(w, 1, "svelte-1q5l86f", null, p, S), j(k, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Os(t.shot) })
      ]
    ), x(v, w);
  });
  var u = m(i, 2), d = f(u);
  {
    var g = (v) => {
      var _ = ln("Discard");
      x(v, _);
    }, h = (v) => {
      var _ = qf(), w = Ge(_), p = f(w);
      B(() => j(p, t.shot.old ? "Turned down before" : "Discarded")), x(v, _);
    };
    J(d, (v) => {
      t.kept ? v(g) : v(h, -1);
    });
  }
  B(
    (v, _) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), oe(a, "data-shot", t.shot.s), oe(a, "data-at", t.box.index), o = Nt(a, "", o, v), oe(l, "aria-label", t.shot.files[0]), oe(c, "src", _), oe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${bc(t.shot.th)})` : null
      }),
      () => Po(t.shot)
    ]
  ), X("contextmenu", a, function(...v) {
    t.onmenu?.apply(this, v);
  }), X("click", l, function(...v) {
    t.onopen?.apply(this, v);
  }), X("click", u, function(...v) {
    t.onflip?.apply(this, v);
  }), x(e, a), St();
}
Ot(["contextmenu", "click"]);
const wc = "photos.theme", yc = "dark";
function sl() {
  return document.documentElement.dataset.theme === "light" ? "light" : yc;
}
function Uf() {
  const e = localStorage.getItem(wc), t = e === "dark" || e === "light" ? e : yc;
  return document.documentElement.dataset.theme = t, t;
}
function ol(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(wc, e), e;
}
var Kf = /* @__PURE__ */ mn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Wf = /* @__PURE__ */ mn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Gf = /* @__PURE__ */ P('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Do(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(Ct(sl()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Gf(), o = f(s), l = f(o);
  {
    var c = (u) => {
      var d = Kf();
      x(u, d);
    }, i = (u) => {
      var d = Wf();
      x(u, d);
    };
    J(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  B(() => {
    oe(s, "title", n(a)), oe(s, "aria-label", n(a));
  }), X("click", s, () => y(r, ol(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), St();
}
Ot(["click"]);
var Vf = /* @__PURE__ */ P('<h1 class="svelte-1i8pk67">Add photos</h1>'), Xf = /* @__PURE__ */ P('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function xc(e, t) {
  kt(t, !0);
  let r = Q(t, "children", 3, void 0), a = Q(t, "wide", 3, !1), s = Q(t, "height", 15, 0);
  var o = Xf();
  let l;
  var c = f(o), i = f(c), u = f(i), d = m(i, 2), g = f(d);
  {
    var h = (p) => {
      var k = zn(), S = Ge(k);
      us(S, r), x(p, k);
    }, v = (p) => {
      var k = Vf();
      x(p, k);
    };
    J(g, (p) => {
      r() ? p(h) : p(v, -1);
    });
  }
  var _ = m(d, 2), w = f(_);
  Do(w, {}), Gt(c, (p) => Vt?.(p)), Ca(() => jr(c, "clientHeight", s)), B(() => l = qe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), X("click", u, () => location.assign("/")), x(e, o), St();
}
Ot(["click"]);
var Zf = /* @__PURE__ */ P('<span class="hint svelte-nogjv9"> </span>'), Jf = /* @__PURE__ */ P('<img alt="" decoding="sync" draggable="false"/>'), Qf = /* @__PURE__ */ P('<figcaption class="svelte-nogjv9">New</figcaption>'), $f = /* @__PURE__ */ P('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), eh = /* @__PURE__ */ P('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), th = /* @__PURE__ */ P('<span class="best svelte-nogjv9">Best</span> ', 1), nh = /* @__PURE__ */ P('<span class="which svelte-nogjv9"><!> alike</span>'), rh = /* @__PURE__ */ P('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ah = /* @__PURE__ */ P('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function sh(e, t) {
  kt(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((te) => te.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const te = t.members.findIndex((Ve) => Ve.g === n(a).g), Ee = t.members.filter((Ve) => Ve.g === n(a).g).length, Ye = Ee > r ? t.index : te + Math.floor((Ee - 1) / 2), Je = Math.max(0, Math.min(Ye - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Je, Je + r).map((Ve, Ie) => ({ item: Ve, at: Je + Ie }));
  }), l = /* @__PURE__ */ F(() => t.members.map((te, Ee) => ({ item: te, at: Ee })).filter(({ item: te, at: Ee }) => Math.abs(Ee - t.index) < 2 || te.g === n(a).g && Math.abs(Ee - t.index) < 12));
  let c = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(0);
  function u(te) {
    if (!te.w || !te.h) return { w: n(c), h: n(i) };
    const Ee = Math.min(n(c) / te.w, n(i) / te.h);
    return { w: Math.round(te.w * Ee), h: Math.round(te.h * Ee) };
  }
  let d = /* @__PURE__ */ $(null);
  Lt(() => {
    n(d).showModal(), n(d).focus();
  });
  let g = /* @__PURE__ */ $(null);
  Lt(() => {
    t.index, n(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = ah(), v = f(h), _ = f(v), w = f(_), p = m(_, 2), k = f(p), S = m(p, 2);
  {
    var R = (te) => {
      var Ee = Zf(), Ye = f(Ee);
      B((Je) => j(Ye, Je), [() => Os(n(a))]), x(te, Ee);
    }, O = /* @__PURE__ */ F(() => Os(n(a)));
    J(S, (te) => {
      n(O) && te(R);
    });
  }
  var T = m(S, 4), z = f(T), N = m(T, 2);
  Gt(N, (te) => Vt?.(te));
  var K = m(v, 2), H = f(K);
  Gt(H, (te) => Vt?.(te));
  var C = m(H, 2);
  let G;
  var Y = f(C);
  lt(Y, 21, () => n(l), ({ item: te, at: Ee }) => te.s, (te, Ee) => {
    let Ye = () => n(Ee).item, Je = () => n(Ee).at;
    const Ve = /* @__PURE__ */ F(() => u(Ye()));
    var Ie = Jf();
    let Qe, xe;
    B(
      (Ce, Ne) => {
        oe(Ie, "src", Ce), Qe = qe(Ie, 1, "svelte-nogjv9", null, Qe, { now: Je() === t.index }), xe = Nt(Ie, "", xe, Ne);
      },
      [
        () => Jd(Ye()),
        () => ({
          width: `${n(Ve).w ?? ""}px`,
          height: `${n(Ve).h ?? ""}px`,
          "background-image": `url(${Po(Ye()) ?? ""})`
        })
      ]
    ), x(te, Ie);
  });
  var ee = m(Y, 2);
  {
    var ue = (te) => {
      var Ee = Qf();
      x(te, Ee);
    };
    J(ee, (te) => {
      n(s) && te(ue);
    });
  }
  var Pe = m(C, 2);
  {
    var le = (te) => {
      const Ee = /* @__PURE__ */ F(() => u(n(s)));
      var Ye = $f(), Je = f(Ye), Ve = f(Je);
      let Ie;
      var Qe = m(Je, 2), xe = f(Qe);
      B(
        (Ce) => {
          oe(Ve, "src", `/d/${n(s).s ?? ""}.webp`), Ie = Nt(Ve, "", Ie, {
            width: `${n(Ee).w ?? ""}px`,
            height: `${n(Ee).h ?? ""}px`
          }), j(xe, `Already in your library${Ce ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Co(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(te, Ye);
    };
    J(Pe, (te) => {
      n(s) && te(le);
    });
  }
  var ge = m(Pe, 2);
  Gt(ge, (te) => Vt?.(te));
  var Z = m(K, 2), Le = f(Z);
  lt(Le, 21, () => n(o), ({ item: te, at: Ee }) => te.s, (te, Ee) => {
    let Ye = () => n(Ee).item, Je = () => n(Ee).at;
    var Ve = eh();
    let Ie;
    var Qe = f(Ve);
    B(
      (xe) => {
        Ie = qe(Ve, 1, "small svelte-nogjv9", null, Ie, {
          now: Je() === t.index,
          out: !t.kept[Ye().s],
          linked: Je() > 0 && t.members[Je() - 1].g === Ye().g
        }), oe(Ve, "aria-label", Ye().files[0]), oe(Qe, "src", xe);
      },
      [() => Po(Ye())]
    ), X("click", Ve, () => t.ongo(Je() - t.index)), x(te, Ve);
  }), gn(Le, (te) => y(g, te), () => n(g));
  var pe = m(Le, 2), ce = f(pe);
  {
    var ke = (te) => {
      var Ee = nh(), Ye = f(Ee);
      {
        var Je = (Ie) => {
          var Qe = th(), xe = m(Ge(Qe));
          B(() => j(xe, ` of ${t.group.length ?? ""}`)), x(Ie, Qe);
        }, Ve = (Ie) => {
          var Qe = ln();
          B((xe) => j(Qe, `${xe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(Ie, Qe);
        };
        J(Ye, (Ie) => {
          t.best ? Ie(Je) : Ie(Ve, -1);
        });
      }
      x(te, Ee);
    };
    J(ce, (te) => {
      t.group.length > 1 && te(ke);
    });
  }
  var re = m(ce, 2);
  let _e;
  var be = f(re), Se = m(re, 2), Te = f(Se), we = m(Te), $e = f(we), Ae = m(Se, 2);
  {
    var Oe = (te) => {
      var Ee = rh();
      X("click", Ee, function(...Ye) {
        t.onbest?.apply(this, Ye);
      }), x(te, Ee);
    };
    J(Ae, (te) => {
      t.group.length > 1 && te(Oe);
    });
  }
  Gt(pe, (te) => Vt?.(te)), gn(h, (te) => y(d, te), () => n(d)), B(
    (te, Ee, Ye, Je) => {
      oe(h, "aria-label", n(a).files[0]), j(w, te), j(k, `${Ee ?? ""}${Ye ?? ""} · ${Je ?? ""}`), j(z, `${t.index + 1} of ${t.members.length ?? ""}`), H.disabled = t.index === 0, G = qe(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), ge.disabled = t.index === t.members.length - 1, _e = qe(re, 1, "state svelte-nogjv9", null, _e, { gone: !t.kept[n(a).s] }), j(be, t.kept[n(a).s] ? "Keeping" : "Discarded"), j(Te, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), j($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Co(hc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => In(n(a).bytes)
    ]
  ), It("cancel", h, (te) => {
    te.preventDefault(), t.onclose();
  }), It("wheel", h, (te) => te.preventDefault()), X("click", N, function(...te) {
    t.onclose?.apply(this, te);
  }), X("click", H, () => t.ongo(-1)), jr(Y, "clientWidth", (te) => y(c, te)), jr(Y, "clientHeight", (te) => y(i, te)), X("click", ge, () => t.ongo(1)), X("click", Se, function(...te) {
    t.onflip?.apply(this, te);
  }), x(e, h), St();
}
Ot(["click"]);
var oh = /* @__PURE__ */ P('<button> <span class="size svelte-1bn1j5r"> </span></button>'), lh = /* @__PURE__ */ P('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), ih = /* @__PURE__ */ P('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ch = /* @__PURE__ */ P("<div><!></div>"), uh = /* @__PURE__ */ P('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), dh = /* @__PURE__ */ P('<div class="row svelte-1bn1j5r"><!> <!></div>'), fh = /* @__PURE__ */ P('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), hh = /* @__PURE__ */ P('<p class="empty svelte-1bn1j5r"> </p>'), vh = /* @__PURE__ */ P('<p class="error svelte-1bn1j5r" role="alert"> </p>'), gh = /* @__PURE__ */ P('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Nl = /* @__PURE__ */ P("<li> </li>"), ph = /* @__PURE__ */ P('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), mh = /* @__PURE__ */ P("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), _h = /* @__PURE__ */ P('<kbd class="svelte-1bn1j5r"> </kbd>'), bh = /* @__PURE__ */ P('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), wh = /* @__PURE__ */ P('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), yh = /* @__PURE__ */ P('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function xh(e, t) {
  kt(t, !0);
  let r = Q(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Ct({})), l = /* @__PURE__ */ $(!1), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), h = !1, v = /* @__PURE__ */ $(!1), _ = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ $([]), p = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), O = /* @__PURE__ */ $(56);
  const T = /* @__PURE__ */ F(() => _c(n(s))), z = /* @__PURE__ */ F(() => new Set([...n(T).values()].filter((q) => q.length > 1).map((q) => lo(q).s))), N = /* @__PURE__ */ F(() => Nf(n(u), n(k))), K = /* @__PURE__ */ F(() => n(N).rows.filter((q) => q.top + q.height > n(S) - a && q.top < n(S) + n(R) + a)), H = /* @__PURE__ */ F(() => {
    const q = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const A of n(s))
      n(o)[A.s] ? (q.keeping += 1, q.bytes += A.bytes, A.k === "video" && (q.videos += 1)) : A.old || (q.discarding += 1);
    return q;
  }), C = /* @__PURE__ */ F(() => Oo(n(H).keeping - n(H).videos, n(H).videos)), G = /* @__PURE__ */ F(() => Object.keys(Es).map((q) => [
    q,
    n(s).reduce((A, W) => A + (Es[q].has(W, n(T), n(o)) ? 1 : 0), 0)
  ]));
  async function Y() {
    try {
      y(s, Df((await qn.shots()).shots)), y(o, Object.fromEntries(n(s).map((q) => [q.s, q.keep])), !0), n(l) ? y(u, Ol(n(i), n(s), n(o))) : await le(ue.view ?? n(i)), y(l, !0);
    } catch (q) {
      y(c, q.message, !0);
    }
  }
  const ee = "photos.import.places";
  let ue = {};
  const Pe = () => {
    n(l) && (ue = {
      ...ue,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(ee, JSON.stringify(ue)));
  };
  pn(() => {
    const q = JSON.parse(sessionStorage.getItem(ee) ?? "{}");
    q.of === t.batch.created_at && (ue = q), Y();
  });
  async function le(q) {
    Pe();
    const A = q === n(i) && n(l) ? 0 : ue[q] ?? 0;
    y(i, q, !0), y(u, Ol(q, n(s), n(o), n(T))), y(d, 0), y(g, h = !1, !0), await Dr(), scrollTo(0, A);
  }
  let ge = Promise.resolve();
  function Z(q) {
    for (const [A, W] of q) n(o)[A] = W;
    ge = ge.then(async () => {
      try {
        for (const A of [!0, !1]) {
          const W = q.filter((he) => he[1] === A).map((he) => he[0]);
          W.length && await qn.choose(A ? "keep" : "discard", W);
        }
        y(c, "");
      } catch (A) {
        await Y(), y(c, `That was not saved. ${A.message}`);
      }
    });
  }
  function Le(q) {
    const A = q.filter(([W, he]) => n(o)[W.s] !== he).map(([W, he]) => [W.s, he]);
    return A.length ? (y(w, [
      ...n(w),
      A.map(([W, he]) => [W, !he])
    ]), Z(A), !0) : !1;
  }
  function pe() {
    const q = n(w).at(-1);
    if (!q) return;
    y(w, n(w).slice(0, -1)), Z(q);
    const A = n(u).findIndex((W) => W.s === q[0][0]);
    A >= 0 && be(A);
  }
  const ce = (q, A) => Le(n(T).get(q).map((W) => [W, A]));
  function ke(q) {
    const A = lo(n(T).get(q));
    Le(n(T).get(q).map((W) => [W, W === A])), n(v) && n(u).includes(A) && be(n(u).indexOf(A));
  }
  function re(q) {
    y(d, q, !0), h = y(v, !0);
  }
  function _e(q) {
    const A = [
      { label: "Open", run: () => re(n(u).indexOf(q)) },
      {
        label: n(o)[q.s] ? "Discard" : "Keep",
        run: () => Le([[q, !n(o)[q.s]]])
      }
    ];
    return n(T).get(q.g).length < 2 ? A : [
      ...A,
      {
        label: "Keep only the best alike",
        run: () => ke(q.g)
      },
      { label: "Keep all alike", run: () => ce(q.g, !0) },
      { label: "Discard all alike", run: () => ce(q.g, !1) }
    ];
  }
  async function be(q) {
    y(d, Math.min(Math.max(q, 0), n(u).length - 1), !0), y(g, h = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const A = Se(n(d));
    if (!A) return;
    const W = n(O) + 30;
    A.top < scrollY ? scrollTo({ top: A.top - 12 }) : A.top + A.height + W > scrollY + innerHeight - 90 && scrollTo({ top: A.top + A.height + W - innerHeight + 90 });
  }
  const Se = (q) => n(N).rows.find((A) => A.tiles?.some((W) => W.index === q));
  function Te() {
    const q = Se(n(d)), A = q && q.top + n(O) + 30 - scrollY;
    return h && q && A + q.height > n(O) && A < innerHeight;
  }
  function we(q) {
    if (!q.movementX && !q.movementY) return;
    const A = q.target.closest("[data-shot]");
    A && (y(d, Number(A.dataset.at), !0), h = !0, y(g, !1));
  }
  function $e(q) {
    if (n(_) || n(p) || !n(u).length || q.altKey || q.metaKey) return;
    const A = q.key.length === 1 ? q.key.toLowerCase() : q.key, W = n(u)[n(d)];
    if (q.ctrlKey) {
      if (A !== "z") return;
      pe();
    } else if (A === "Escape") y(v, !1);
    else if (A === "?") y(_, "keys");
    else if (A === "u") pe();
    else {
      if ((A === "Enter" || A === " ") && q.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Ae.has(A)) {
        if (!n(v) && !Te()) be(te());
        else if (n(v) && (A === "ArrowUp" || A === "ArrowDown"))
          be(Ff(n(u), n(d), A === "ArrowDown" ? 1 : -1));
        else if (A.startsWith("Arrow")) be(If(n(N).rows, n(d), A));
        else if (A === "Enter" || A === " ")
          y(v, !n(v)), y(g, !0);
        else if (A === "a") ce(W.g, !0);
        else if (A === "b") ke(W.g);
        else if (A === "k") Le([[W, !0]]);
        else if ((A === "x" || A === "Delete") && q.shiftKey) ce(W.g, !1);
        else if (A === "x" || A === "Delete") {
          const he = n(o)[W.s];
          Le([[W, !he]]), he && n(v) && be(n(d) + 1);
        }
      } else return;
    }
    !n(v) && !q.ctrlKey && A.length === 1 && y(g, h, !0), q.preventDefault();
  }
  const Ae = /* @__PURE__ */ new Set([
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
  function Oe(q) {
    const A = q.filter((W) => n(u)[W].k === "video").length;
    return Oo(q.length - A, A);
  }
  function te() {
    return n(N).rows.find((A) => A.tiles?.some((W) => W.index !== void 0) && A.top >= scrollY)?.tiles.find((A) => A.index !== void 0).index ?? 0;
  }
  function Ee(q) {
    const A = n(T).get(q.g), W = A.filter((Me) => n(o)[Me.s]), he = q.size < A.length ? `${q.size} of ${A.length} alike` : `${A.length} alike`;
    return {
      several: A.length > 1,
      says: A.length > 1 ? he : "Like one you have",
      twin: A.length > 1 && A.some((Me) => Me.twin) ? "and like one you have" : "",
      keeping: W.length < A.length ? `keeping ${W.length ? dt(W.length) : "none"}` : "",
      best: W.length === 1 && W[0] === lo(A),
      all: W.length === A.length,
      none: !W.length
    };
  }
  var Ye = yh();
  It("keydown", nn, $e), It("pagehide", nn, Pe);
  var Je = Ge(Ye);
  xc(Je, {
    wide: !0,
    get height() {
      return n(O);
    },
    set height(q) {
      y(O, q, !0);
    },
    children: (q, A) => {
      var W = zn(), he = Ge(W);
      lt(he, 17, () => n(G), ([Me, je]) => Me, (Me, je) => {
        var Fe = /* @__PURE__ */ F(() => Qr(n(je), 2));
        let I = () => n(Fe)[0], D = () => n(Fe)[1];
        var ne = zn(), me = Ge(ne);
        {
          var de = (ae) => {
            var ve = oh();
            let De;
            var Xe = f(ve), Ze = m(Xe), at = f(Ze);
            B(
              (Ke) => {
                De = qe(ve, 1, "menu", null, De, { on: n(i) === I() }), oe(ve, "aria-pressed", n(i) === I()), j(Xe, `${Es[I()].label ?? ""} `), j(at, Ke);
              },
              [() => dt(D())]
            ), X("click", ve, () => le(I())), x(ae, ve);
          };
          J(me, (ae) => {
            (D() || I() === "all" || I() === n(i)) && ae(de);
          });
        }
        x(Me, ne);
      }), x(q, W);
    },
    $$slots: { default: !0 }
  });
  var Ve = m(Je, 2);
  let Ie;
  var Qe = f(Ve);
  let xe;
  lt(Qe, 21, () => n(K), (q) => q.top, (q, A) => {
    var W = zn(), he = Ge(W);
    {
      var Me = (Fe) => {
        var I = dh();
        let D;
        var ne = f(I);
        lt(ne, 17, () => n(A).panels, (de) => de.x, (de, ae) => {
          var ve = ch();
          let De, Xe;
          var Ze = f(ve);
          {
            var at = (Ke) => {
              const et = /* @__PURE__ */ F(() => Ee(n(ae)));
              var wt = ih(), Mt = Ge(wt), zt = f(Mt), At = f(zt), Xt = m(zt, 2);
              {
                var _n = (qt) => {
                  var jt = ln();
                  B((ie) => j(jt, ie), [
                    () => [n(et).twin, n(et).keeping].filter(Boolean).join(", ")
                  ]), x(qt, jt);
                };
                J(Xt, (qt) => {
                  n(ae).w > 480 && qt(_n);
                });
              }
              var Pt = m(Mt, 2);
              {
                var ye = (qt) => {
                  var jt = lh(), ie = Ge(jt), Be = m(ie, 2), We = m(Be, 2);
                  B(() => {
                    ie.disabled = n(et).best, Be.disabled = n(et).all, We.disabled = n(et).none;
                  }), X("click", ie, () => ke(n(ae).g)), X("click", Be, () => ce(n(ae).g, !0)), X("click", We, () => ce(n(ae).g, !1)), x(qt, jt);
                };
                J(Pt, (qt) => {
                  n(et).several && qt(ye);
                });
              }
              B(() => j(At, n(et).says)), x(Ke, wt);
            };
            J(Ze, (Ke) => {
              n(ae).label && Ke(at);
            });
          }
          B(() => {
            De = qe(ve, 1, "panel svelte-1bn1j5r", null, De, { first: n(ae).label, last: n(ae).last }), Xe = Nt(ve, "", Xe, {
              left: `${n(ae).x ?? ""}px`,
              width: `${n(ae).w ?? ""}px`,
              height: `${n(ae).h ?? ""}px`
            });
          }), x(de, ve);
        });
        var me = m(ne, 2);
        lt(me, 17, () => n(A).tiles, (de) => de.twin ? `twin ${de.x}` : n(u)[de.index].s, (de, ae) => {
          var ve = zn(), De = Ge(ve);
          {
            var Xe = (at) => {
              var Ke = uh();
              let et;
              var wt = f(Ke);
              B(() => {
                et = Nt(Ke, "", et, {
                  left: `${n(ae).x ?? ""}px`,
                  top: `${n(ae).y ?? ""}px`,
                  width: `${n(ae).w ?? ""}px`,
                  height: `${n(ae).h ?? ""}px`
                }), oe(wt, "src", `/t/${n(ae).twin.s ?? ""}.webp`);
              }), x(at, Ke);
            }, Ze = (at) => {
              const Ke = /* @__PURE__ */ F(() => n(u)[n(ae).index]);
              {
                let et = /* @__PURE__ */ F(() => n(z).has(n(Ke).s)), wt = /* @__PURE__ */ F(() => n(g) && n(d) === n(ae).index);
                Yf(at, {
                  get shot() {
                    return n(Ke);
                  },
                  get box() {
                    return n(ae);
                  },
                  get kept() {
                    return n(o)[n(Ke).s];
                  },
                  get best() {
                    return n(et);
                  },
                  get focused() {
                    return n(wt);
                  },
                  onopen: () => re(n(ae).index),
                  onflip: () => Le([[n(Ke), !n(o)[n(Ke).s]]]),
                  onmenu: (Mt) => {
                    Mt.preventDefault(), y(d, n(ae).index, !0), y(p, { x: Mt.clientX, y: Mt.clientY, shot: n(Ke) });
                  }
                });
              }
            };
            J(De, (at) => {
              n(ae).twin ? at(Xe) : at(Ze, -1);
            });
          }
          x(de, ve);
        }), B(() => D = Nt(I, "", D, {
          top: `${n(A).top ?? ""}px`,
          height: `${n(A).height ?? ""}px`
        })), x(Fe, I);
      }, je = (Fe) => {
        var I = fh();
        let D;
        var ne = f(I), me = m(ne), de = f(me);
        B(
          (ae, ve) => {
            D = Nt(I, "", D, { top: `${n(A).top ?? ""}px` }), j(ne, `${ae ?? ""} `), j(de, ve);
          },
          [
            () => Co(n(A).day),
            () => Oe(n(A).indices)
          ]
        ), x(Fe, I);
      };
      J(he, (Fe) => {
        n(A).tiles ? Fe(Me) : Fe(je, -1);
      });
    }
    x(q, W);
  });
  var Ce = m(Qe, 2);
  {
    var Ne = (q) => {
      var A = hh(), W = f(A);
      B(() => j(W, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(q, A);
    };
    J(Ce, (q) => {
      n(l) && !n(u).length && q(Ne);
    });
  }
  var tt = m(Ve, 2);
  {
    var Ue = (q) => {
      var A = gh(), W = f(A);
      {
        var he = (at) => {
          var Ke = vh(), et = f(Ke);
          B(() => j(et, n(c) || r())), x(at, Ke);
        };
        J(W, (at) => {
          (n(c) || r()) && at(he);
        });
      }
      var Me = m(W, 2), je = f(Me);
      let Fe;
      var I = m(f(je)), D = f(I), ne = m(I, 4);
      let me;
      var de = f(ne), ae = m(je, 2), ve = m(ae, 2), De = m(ve, 2), Xe = m(De, 2), Ze = f(Xe);
      Gt(Me, (at) => Vt?.(at)), B(
        (at, Ke, et) => {
          Fe = Nt(je, "", Fe, at), j(D, Ke), me = qe(ne, 1, "svelte-1bn1j5r", null, me, { some: n(H).discarding }), j(de, et), De.disabled = !n(w).length, Xe.disabled = !n(l), j(Ze, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(H).keeping),
          () => dt(n(H).discarding)
        ]
      ), X("click", ae, () => y(_, "cancel")), X("click", ve, () => y(_, "keys")), X("click", De, pe), X("click", Xe, () => y(_, "add")), x(q, A);
    };
    J(tt, (q) => {
      (n(l) || n(c)) && q(Ue);
    });
  }
  var He = m(tt, 2);
  {
    var st = (q) => {
      {
        let A = /* @__PURE__ */ F(() => _e(n(p).shot));
        vc(q, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(A);
          },
          onclose: () => y(p, null)
        });
      }
    };
    J(He, (q) => {
      n(p) && q(st);
    });
  }
  var Et = m(He, 2);
  {
    var mt = (q) => {
      const A = /* @__PURE__ */ F(() => n(T).get(n(u)[n(d)].g));
      {
        let W = /* @__PURE__ */ F(() => n(z).has(n(u)[n(d)].s));
        sh(q, {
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
            return n(W);
          },
          get group() {
            return n(A);
          },
          ongo: (he) => be(n(d) + he),
          onflip: () => Le([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ke(n(u)[n(d)].g),
          onclose: () => y(v, !1)
        });
      }
    };
    J(Et, (q) => {
      n(v) && n(u)[n(d)] && q(mt);
    });
  }
  var vt = m(Et, 2);
  {
    var ot = (q) => {
      {
        let A = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), W = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}` : "Finish");
        oo(q, {
          get title() {
            return n(A);
          },
          get yes() {
            return n(W);
          },
          onno: () => y(_, ""),
          onyes: async () => {
            y(_, ""), await ge, t.onadd();
          },
          children: (he, Me) => {
            var je = ph(), Fe = f(je);
            {
              var I = (ve) => {
                var De = Nl(), Xe = f(De);
                B((Ze) => j(Xe, `${Ze ?? ""} will be copied into the library.`), [() => In(n(H).bytes)]), x(ve, De);
              };
              J(Fe, (ve) => {
                n(C) && ve(I);
              });
            }
            var D = m(Fe, 2);
            {
              var ne = (ve) => {
                var De = Nl(), Xe = f(De);
                B((Ze) => j(Xe, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => dt(n(H).discarding)]), x(ve, De);
              };
              J(D, (ve) => {
                n(H).discarding && ve(ne);
              });
            }
            var me = m(D, 2), de = m(f(me)), ae = f(de);
            B(
              (ve) => {
                oe(de, "title", t.batch.source), j(ae, ve);
              },
              [() => Gs(t.batch.source)]
            ), x(he, je);
          },
          $$slots: { default: !0 }
        });
      }
    }, Tt = (q) => {
      oo(q, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (A, W) => {
          var he = mh();
          x(A, he);
        },
        $$slots: { default: !0 }
      });
    }, ut = (q) => {
      oo(q, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(_, ""),
        onyes: () => y(_, ""),
        children: (A, W) => {
          var he = wh(), Me = Ge(he);
          lt(
            Me,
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
            ([je, Fe]) => je,
            (je, Fe) => {
              var I = /* @__PURE__ */ F(() => Qr(Fe, 2));
              let D = () => n(I)[0], ne = () => n(I)[1];
              var me = bh(), de = Ge(me);
              lt(de, 20, () => D().split(" "), (De) => De, (De, Xe) => {
                var Ze = _h(), at = f(Ze);
                B(() => j(at, Xe)), x(De, Ze);
              });
              var ae = m(de, 2), ve = f(ae);
              B(() => j(ve, ne())), x(je, me);
            }
          ), x(A, he);
        },
        $$slots: { default: !0 }
      });
    };
    J(vt, (q) => {
      n(_) === "add" ? q(ot) : n(_) === "cancel" ? q(Tt, 1) : n(_) === "keys" && q(ut, 2);
    });
  }
  B(() => {
    Ie = Nt(Ve, "", Ie, { "padding-top": `${n(O) + 30}px` }), xe = Nt(Qe, "", xe, { height: `${n(N).height ?? ""}px` });
  }), Fd("y", () => n(S), (q) => y(S, q, !0)), uc("innerHeight", (q) => y(R, q, !0)), X("pointermove", Qe, we), jr(Qe, "clientWidth", (q) => y(k, q)), x(e, Ye), St();
}
Ot(["click", "pointermove"]);
var kh = /* @__PURE__ */ P('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Sh = /* @__PURE__ */ P('<div class="drive none svelte-n43wxv"> </div>'), Mh = /* @__PURE__ */ P('<p class="error svelte-n43wxv" role="alert"> </p>'), Eh = /* @__PURE__ */ P(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Th(e, t) {
  kt(t, !0);
  let r = Q(t, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(void 0);
  async function u() {
    y(s, (await qn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    y(o, !0), y(c, "");
    try {
      const h = (await qn.pick()).path;
      h && (y(a, h, !0), await Dr(), n(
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
  rl(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var _ = Eh(), w = m(Ge(_), 2);
      lt(
        w,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var Y = kh(), ee = m(f(Y), 2), ue = f(ee), Pe = f(ue), le = m(ue, 2), ge = f(le), Z = m(ee, 2), Le = f(Z);
          B(
            (pe, ce) => {
              Y.disabled = !!n(l), oe(Y, "title", n(G).path), j(Pe, n(G).label || "Card"), j(ge, `${pe ?? ""} · ${ce ?? ""} on it`), j(Le, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => Gs(n(G).path, 40),
              () => In(n(G).used)
            ]
          ), X("click", Y, () => g(n(G).path)), x(C, Y);
        },
        (C) => {
          var G = Sh(), Y = f(G);
          B(() => j(Y, n(s) ? "Put a card in and it will show up here." : "")), x(C, G);
        }
      );
      var p = m(w, 2), k = m(f(p), 2), S = f(k);
      Ci(S);
      var R = m(S, 2), O = f(R), T = m(R, 2);
      let z;
      var N = f(T);
      gn(T, (C) => y(i, C), () => n(i));
      var K = m(p, 2);
      {
        var H = (C) => {
          var G = Mh(), Y = f(G);
          B(() => j(Y, n(c) || r())), x(C, G);
        };
        J(K, (C) => {
          (n(c) || r()) && C(H);
        });
      }
      B(
        (C, G) => {
          oe(S, "title", n(a)), R.disabled = n(o), j(O, n(o) ? "Choosing…" : "Choose…"), z = qe(T, 1, "menu", null, z, C), T.disabled = G, j(N, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), It("submit", p, (C) => {
        C.preventDefault(), g(n(a));
      }), cc(S, () => n(a), (C) => y(a, C)), X("click", R, d), x(h, _);
    },
    $$slots: { default: !0 }
  }), St();
}
Ot(["click"]);
var Ah = /* @__PURE__ */ P('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Rh = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), zh = /* @__PURE__ */ P('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ph = /* @__PURE__ */ P('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Ch = /* @__PURE__ */ P('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Lh = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Oh = /* @__PURE__ */ P('<button class="menu">Cancel import</button>'), Nh = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Ih = /* @__PURE__ */ P('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Fh = /* @__PURE__ */ P('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Dh(e, t) {
  kt(t, !0);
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(i) ? In(_) : dt(_), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), g = /* @__PURE__ */ F(() => n(d) > 0.05 ? $d(n(l).left) : ""), h = /* @__PURE__ */ F(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), v = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    rl(e, {
      get title() {
        return n(_);
      },
      children: (w, p) => {
        var k = Fh(), S = Ge(k), R = f(S), O = m(S, 2);
        {
          var T = (z) => {
            var N = Ih(), K = Ge(N);
            Ro(K, () => n(c), (pe) => {
              var ce = Ah();
              let ke;
              var re = f(ce);
              let _e;
              B(
                (be) => {
                  ke = qe(ce, 1, "track svelte-1p70u5a", null, ke, { unknown: t.running && !n(d) }), oe(ce, "aria-label", r[n(o)[n(c)]]), oe(ce, "aria-valuenow", be), _e = Nt(re, "", _e, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(pe, ce);
            });
            var H = m(K, 2), C = f(H), G = f(C), Y = m(C, 2), ee = f(Y), ue = m(H, 2);
            lt(ue, 22, () => n(o), (pe) => pe, (pe, ce, ke) => {
              var re = zh();
              let _e;
              var be = f(re), Se = f(be);
              {
                var Te = ($e) => {
                  var Ae = Rh();
                  x($e, Ae);
                };
                J(Se, ($e) => {
                  n(ke) < n(c) && $e(Te);
                });
              }
              var we = m(be);
              B(() => {
                oe(re, "aria-current", n(ke) === n(c) ? "step" : void 0), _e = qe(re, 1, "svelte-1p70u5a", null, _e, {
                  done: n(ke) < n(c),
                  now: n(ke) === n(c),
                  still: !t.running
                }), j(we, ` ${r[ce] ?? ""}`);
              }), x(pe, re);
            });
            var Pe = m(ue, 2);
            {
              var le = (pe) => {
                var ce = Ch(), ke = f(ce), re = f(ke), _e = f(re), be = m(re), Se = f(be), Te = m(ke, 2);
                lt(Te, 17, () => n(h), ([we, $e]) => we, (we, $e) => {
                  var Ae = /* @__PURE__ */ F(() => Qr(n($e), 2));
                  let Oe = () => n(Ae)[0], te = () => n(Ae)[1];
                  var Ee = Ph(), Ye = f(Ee), Je = f(Ye), Ve = m(Ye), Ie = f(Ve);
                  B(
                    (Qe) => {
                      qe(Ee, 1, Jo(Oe()), "svelte-1p70u5a"), j(Je, Qe), j(Ie, te());
                    },
                    [
                      () => t.batch?.files ? dt(t.batch.counts[Oe()] ?? 0) : "–"
                    ]
                  ), x(we, Ee);
                }), B(
                  (we, $e) => {
                    j(_e, we), j(Se, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? dt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${In(t.batch.bytes)}` : ""
                  ]
                ), x(pe, ce);
              };
              J(Pe, (pe) => {
                n(s) || pe(le);
              });
            }
            var ge = m(Pe, 2);
            {
              var Z = (pe) => {
                var ce = Lh(), ke = m(f(ce), 2);
                X("click", ke, function(...re) {
                  t.onstop?.apply(this, re);
                }), x(pe, ce);
              }, Le = (pe) => {
                var ce = Nh(), ke = f(ce);
                let re;
                var _e = f(ke), be = m(ke, 2);
                {
                  var Se = (we) => {
                    var $e = Oh();
                    X("click", $e, function(...Ae) {
                      t.oncancel?.apply(this, Ae);
                    }), x(we, $e);
                  };
                  J(be, (we) => {
                    n(s) || we(Se);
                  });
                }
                var Te = m(be, 2);
                B(
                  (we) => {
                    re = qe(ke, 1, "svelte-1p70u5a", null, re, we), j(_e, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), X("click", Te, function(...we) {
                  t.oncontinue?.apply(this, we);
                }), x(pe, ce);
              };
              J(ge, (pe) => {
                t.running ? pe(Z) : pe(Le, -1);
              });
            }
            B(
              (pe) => {
                j(G, `${pe ?? ""} `), j(ee, t.running ? n(g) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(z, N);
          };
          J(O, (z) => {
            t.running !== "drop" && z(T);
          });
        }
        B(
          (z) => {
            oe(S, "title", t.batch?.source), j(R, `${z ?? ""} `);
          },
          [
            () => t.batch ? Gs(t.batch.source, 72) : ""
          ]
        ), x(w, k);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
Ot(["click"]);
var jh = /* @__PURE__ */ P('<p class="quiet svelte-1aecffl"> </p>'), Bh = /* @__PURE__ */ P("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), qh = /* @__PURE__ */ P('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Hh(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Ct(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), c = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      y(r, await qn.status(), !0), y(a, "");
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
  Lt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = w ? `${w}…` : p ?? "Add photos";
  }), pn(() => {
    let w = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), w = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var g = zn(), h = Ge(g);
  {
    var v = (w) => {
      {
        let p = /* @__PURE__ */ F(() => n(r).error || n(a));
        xh(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(qn.add),
          oncancel: () => u(qn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, _ = (w) => {
      var p = qh(), k = Ge(p);
      xc(k, {});
      var S = m(k, 2), R = f(S);
      {
        var O = (H) => {
          var C = jh(), G = f(C);
          B(() => j(G, n(a) || "Loading…")), x(H, C);
        }, T = (H) => {
          var C = Bh();
          x(H, C);
        }, z = (H) => {
          {
            let C = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Th(H, {
              onscan: (G) => u(() => qn.scan(G)),
              get error() {
                return n(C);
              }
            });
          }
        }, N = (H) => {
          Tf(H, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, K = (H) => {
          {
            let C = /* @__PURE__ */ F(() => n(c) === "start" ? null : n(l)), G = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Dh(H, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(G);
              },
              onstop: () => u(qn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? qn.add() : qn.scan()),
              oncancel: () => u(qn.drop)
            });
          }
        };
        J(R, (H) => {
          n(r) === null ? H(O) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? H(z, 2) : n(c) === "done" && !n(r).running ? H(N, 3) : H(K, -1) : H(T, 1);
        });
      }
      x(w, p);
    };
    J(h, (w) => {
      n(c) === "review" && !n(r).running ? w(v) : w(_, -1);
    });
  }
  x(e, g), St();
}
class Yh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = Li(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Uh = /\(.+\)/, Kh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Wh extends Yh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = Uh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Kh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => dd(s, "change", o)
    );
  }
}
const Ra = "G:\\photos", Il = [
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
function kc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ra.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function ll(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Gh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Fl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Fs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Fl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Fl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Vh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Sc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Vh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const bs = (e, t = xt, r = xt, a = xt, s = xt) => {
  var o = Xh(), l = f(o), c = f(l), i = m(l, 2), u = f(i), d = f(u), g = m(u, 2), h = f(g);
  B(
    (v, _) => {
      qe(l, 1, Jo(t()), "svelte-1vgp6n7"), j(c, r()), j(d, v), j(h, _);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : In(s())
    ]
  ), x(e, o);
};
var Xh = /* @__PURE__ */ P('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Zh = /* @__PURE__ */ P('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Jh(e, t) {
  kt(t, !0);
  let r = Q(t, "counts", 3, null), a = Q(t, "files", 3, null), s = Q(t, "filesAt", 3, null), o = Q(t, "stale", 3, !1), l = Q(t, "busy", 3, !1);
  const c = /* @__PURE__ */ F(() => a() === "loading");
  var i = Zh(), u = f(i);
  let d;
  var g = m(f(u), 2), h = f(g);
  bs(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = m(h, 2);
  bs(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = m(u, 2), w = m(f(_), 2), p = f(w);
  let k;
  var S = f(p);
  bs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  bs(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var O = m(p, 2), T = f(O), z = m(w, 2);
  let N;
  var K = f(z);
  {
    var H = (ee) => {
      var ue = ln("This can take half a minute.");
      x(ee, ue);
    }, C = (ee) => {
      var ue = ln("Rules changed since this count. Recounting can take half a minute.");
      x(ee, ue);
    }, G = (ee) => {
      var ue = ln();
      B(() => j(ue, `Saved rules only, counted at ${s() ?? ""}.`)), x(ee, ue);
    }, Y = (ee) => {
      var ue = ln("Not counted yet.");
      x(ee, ue);
    };
    J(K, (ee) => {
      n(c) ? ee(H) : o() ? ee(C, 1) : a() ? ee(G, 2) : ee(Y, -1);
    });
  }
  B(() => {
    d = qe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = qe(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(c) }), O.disabled = n(c), j(T, n(c) ? "Counting…" : "Recount"), N = qe(z, 1, "svelte-1vgp6n7", null, N, { stale: o() });
  }), X("click", O, function(...ee) {
    t.onfiles?.apply(this, ee);
  }), x(e, i), St();
}
Ot(["click"]);
let Dl = "";
var Qh = /* @__PURE__ */ P('<span class="badge"> </span>'), $h = /* @__PURE__ */ P('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), ev = /* @__PURE__ */ P('<button class="link">Clear</button>'), tv = /* @__PURE__ */ P('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), nv = /* @__PURE__ */ P('<span class="n"> </span>'), rv = /* @__PURE__ */ P('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), av = /* @__PURE__ */ P('<p class="quiet svelte-19tg5h7"> </p>'), sv = /* @__PURE__ */ P('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), ov = /* @__PURE__ */ P('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Mc(e, t) {
  kt(t, !0);
  let r = Q(t, "dimensions", 19, () => []), a = Q(t, "filters", 19, () => ({})), s = Q(t, "onfilter", 3, () => {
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
  }, c = (T) => {
    const [z, N] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return z !== void 0 && N !== void 0 && z !== N;
  };
  let i = /* @__PURE__ */ $(Ct(Dl)), u = /* @__PURE__ */ $("");
  const d = (T) => a()[T] ?? [], g = /* @__PURE__ */ F(() => r().find((T) => T.name === n(i)) ?? r().find((T) => d(T.name).length > 0) ?? r().find((T) => T.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ F(() => (n(g)?.options ?? []).filter((T) => n(h).every((z) => T.label.toLowerCase().includes(z))));
  function _(T) {
    y(i, Dl = T, !0), y(u, "");
  }
  function w(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), y(u, ""));
  }
  function p(T) {
    const z = d(n(g).name);
    s()(n(g).name, z.includes(T) ? z.filter((N) => N !== T) : [...z, T]);
  }
  var k = ov(), S = f(k);
  lt(S, 23, r, (T) => T.name, (T, z, N, K) => {
    const H = /* @__PURE__ */ F(() => d(n(z).name).length);
    var C = $h();
    let G;
    var Y = f(C), ee = f(Y), ue = m(Y, 2);
    {
      var Pe = (le) => {
        var ge = Qh(), Z = f(ge);
        B(() => j(Z, n(H))), x(le, ge);
      };
      J(ue, (le) => {
        n(H) && le(Pe);
      });
    }
    B(
      (le) => {
        G = qe(C, 1, "item kind svelte-19tg5h7", null, G, le), oe(C, "aria-selected", n(z) === n(g)), oe(C, "data-current", n(z) === n(g)), j(ee, n(z).title);
      },
      [
        () => ({
          here: n(z) === n(g),
          starts: c(n(N))
        })
      ]
    ), X("click", C, () => _(n(z).name)), x(T, C);
  });
  var R = m(S, 2);
  {
    var O = (T) => {
      var z = sv(), N = f(z), K = f(N), H = f(K), C = m(K, 2);
      {
        var G = (le) => {
          var ge = ev();
          X("click", ge, () => s()(n(g).name, [])), x(le, ge);
        }, Y = /* @__PURE__ */ F(() => d(n(g).name).length);
        J(C, (le) => {
          n(Y) && le(G);
        });
      }
      var ee = m(N, 2);
      {
        var ue = (le) => {
          var ge = tv();
          B(() => oe(ge, "aria-label", `Search ${n(g).title ?? ""}`)), X("keydown", ge, w), cc(ge, () => n(u), (Z) => y(u, Z)), x(le, ge);
        };
        J(ee, (le) => {
          n(g).options.length > o && le(ue);
        });
      }
      var Pe = m(ee, 2);
      lt(
        Pe,
        21,
        () => n(v),
        (le) => le.value,
        (le, ge) => {
          const Z = /* @__PURE__ */ F(() => d(n(g).name).includes(n(ge).value));
          var Le = rv();
          let pe;
          var ce = m(f(Le), 2), ke = f(ce), re = m(ce, 2);
          {
            var _e = (be) => {
              var Se = nv(), Te = f(Se);
              B((we) => j(Te, we), [() => dt(n(ge).count)]), x(be, Se);
            };
            J(re, (be) => {
              n(ge).count !== null && be(_e);
            });
          }
          B(() => {
            pe = qe(Le, 1, "item", null, pe, { on: n(Z) }), oe(Le, "aria-checked", n(Z)), oe(Le, "title", n(ge).label), j(ke, n(ge).label);
          }), X("click", Le, () => p(n(ge).value)), x(le, Le);
        },
        (le) => {
          var ge = av(), Z = f(ge);
          B((Le) => j(Z, Le), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(le, ge);
        }
      ), B(() => {
        oe(z, "aria-label", n(g).title), j(H, n(g).title);
      }), x(T, z);
    };
    J(R, (T) => {
      n(g) && T(O);
    });
  }
  x(e, k), St();
}
Ot(["click", "keydown"]);
function Ec(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function Tc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
var lv = /* @__PURE__ */ P('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ws(e, t) {
  kt(t, !0);
  let r = Q(t, "left", 3, 0), a = /* @__PURE__ */ $(null);
  pn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = lv();
  let o;
  var l = f(s);
  us(l, () => t.children), gn(s, (c) => y(a, c), () => n(a)), Gt(s, (c) => Vt?.(c)), B(() => {
    oe(s, "aria-label", t.label), o = Nt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...c) {
    al?.apply(this, c);
  }), rr(1, s, () => Ns, () => ({ duration: 180 })), rr(2, s, () => Ns, () => ({ duration: 110 })), x(e, s), St();
}
Ot(["keydown"]);
var iv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), cv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), uv = /* @__PURE__ */ P('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dv = /* @__PURE__ */ P("<!> <!>", 1), fv = /* @__PURE__ */ P('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hv = /* @__PURE__ */ P('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Ac(e, t) {
  kt(t, !0);
  let r = Q(t, "offered", 3, null), a = Q(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = Q(t, "none", 3, !1), o = Q(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), c = /* @__PURE__ */ F(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ $(null);
  function u(R) {
    const O = { ...t.stacking, ...R };
    a().photos > 0 ? y(i, O, !0) : o()(O);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var g = hv(), h = f(g), v = m(f(h), 2);
  let _;
  var w = m(h, 2);
  {
    var p = (R) => {
      var O = dv(), T = Ge(O);
      {
        var z = (H) => {
          var C = cv(), G = m(f(C), 2);
          lt(G, 21, () => n(l), (Y) => Y.value, (Y, ee) => {
            var ue = iv();
            let Pe;
            var le = f(ue);
            B(() => {
              Pe = qe(ue, 1, "segment", null, Pe, { on: n(ee).value === n(c) }), oe(ue, "aria-checked", n(ee).value === n(c)), j(le, n(ee).label);
            }), X("click", ue, () => d(n(ee).value)), x(Y, ue);
          }), x(H, C);
        };
        J(T, (H) => {
          n(l).length && H(z);
        });
      }
      var N = m(T, 2);
      {
        var K = (H) => {
          var C = uv();
          x(H, C);
        };
        J(N, (H) => {
          s() && H(K);
        });
      }
      x(R, O);
    };
    J(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var O = fv(), T = f(O), z = f(T), N = m(T, 2), K = f(N), H = m(K, 2);
      B(
        (C) => j(z, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), X("click", K, () => y(i, null)), X("click", H, () => {
        const C = n(i);
        y(i, null), o()(C);
      }), x(R, O);
    };
    J(k, (R) => {
      n(i) && R(S);
    });
  }
  B(() => {
    oe(h, "aria-checked", t.stacking.on), _ = qe(v, 1, "switch", null, _, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), x(e, g), St();
}
Ot(["click"]);
const Yt = 4, ar = 220, Rc = 340 / ar, Ds = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, jl = 384, vv = 0.9;
function gv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= jl ? !1 : Math.max(t, r) * a >= jl * vv;
}
const pv = 3;
function Vs(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Ds[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function sa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function mv(e, t, r, a, s, o, l = ar) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, g = 1 / 0;
    for (; i < e.length && (u += sa(e[i]), d += sa(e[i]) * Vs(o, e[i]), i++, g = (r - Yt * (i - c - 1) + d) / u, !(g <= l)); )
      ;
    if (g > l && !a) break;
    s(c, i, Math.round(g > l * Rc ? l : g)), c = i;
  }
  return c;
}
const il = 28, jo = 34, _v = 24, bv = 160 / ar, zc = 300 / ar, wv = (e, t) => Math.min(t * bv, e * 0.3), yv = 4, Bl = 64, Xs = 8;
function tr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Xs && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const ql = 2 ** 20;
function xv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(sa(e[i]) * ql) / ql;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Vs(a, e[i]), c.push(tr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const g = Yt * (u - i - 1) + (il - Yt) * (d - 1);
      return (r - g + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function kv(e, t) {
  return e > t * zc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Hl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + kv(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function Sv(e, t, r, a, s, o, l, c = ar) {
  const i = a ? e.length : e.length - Xs, u = (w, p, k) => {
    const S = k > c * zc;
    s(w, p, Math.round(S ? c : k), S);
  }, d = wv(r, c), { day: g, wide: h, fill: v } = xv(e, t, r, o, l);
  let _ = t;
  for (; _ < i; ) {
    const w = [];
    let p = _, k = !0;
    for (; p < i && p - _ < Bl; ) {
      const T = g(p), z = p > 0 && (p > t ? g(p - 1) : tr(e, p - 1, l)) === T;
      let N = p + 1;
      for (; N < i && g(N) === T; ) N++;
      if (z || v(p, N, 1) < d) break;
      if (N === i && !a) {
        k = !1;
        break;
      }
      w.push({ from: p, to: N }), p = N;
    }
    if (w.length) {
      if (!k || p === i && !a) return _;
      const T = Hl(w.length, d, c, (z, N) => v(w[z].from, w[N - 1].to, N - z));
      p - _ >= Bl && p < i && T.length > 2 && (T.length -= 2);
      for (const z of T) u(w[z.from].from, w[z.to - 1].to, z.height);
      _ = w[T[T.length - 1].to - 1].to;
      continue;
    }
    if (!k) return _;
    const S = g(_);
    let R = _ + 1;
    for (; R < i && g(R) === S; ) R++;
    for (; h(_, R) * c > r * yv; ) {
      let T = _ + 1;
      for (; T < R && v(_, T, 1) > c; ) T++;
      u(_, T, v(_, T, 1)), _ = T;
    }
    if (R === i && !a) return _;
    const O = _;
    for (const T of Hl(R - O, d, c, (z, N) => v(O + z, O + N, 1)))
      u(O + T.from, O + T.to, T.height);
    _ = R;
  }
  return _;
}
const js = 28, Pc = 14;
function Mv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Xs;
  let u = t;
  for (; u < i; ) {
    let d = u, g = 0, h = r + Yt, v = 1 / 0;
    for (; d < i; ) {
      const w = sa(e[d]);
      if (g += w, h += w * Vs(o, e[d]) - Yt, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (h -= js + Yt + (d > u ? Pc : 0)), d++, v = h / g, v <= c) break;
    }
    if (v > c && !a) break;
    const _ = v > c * Rc;
    s(u, d, Math.round(_ ? c : v), _), u = d;
  }
  return u;
}
function Bo(e, t, r, a, s, o, l = null, c = !1, i = ar) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Yt : 0;
  const g = (h, v, _, w = !1) => {
    const p = [];
    for (let S = h; l && S < v; S++) {
      const R = tr(t, S, l), O = S > 0 ? tr(t, S - 1, l) : void 0;
      R !== O && p.push({ at: S, day: R, month: O === void 0 || R?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = p.length && !c ? jo + (h > 0 ? _v : 0) : 0;
    e.push({ top: d + k, height: _, from: h, to: v, lead: k, loose: w, days: p, beside: c }), d += k + _ + Yt;
  };
  return l ? (c ? Mv : Sv)(t, r, a, s, g, o, l, i) : mv(t, r, a, s, g, o, i);
}
function Br(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += js + Yt + (l > e.from ? Pc : 0) : l > e.from && (o += il - Yt));
    const c = Vs(a, t[l]), i = Math.round(sa(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Yt;
  }
  return s;
}
function io(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Br(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Yt - js;
    return { ...o, beside: !0, leads: l === 0, x: c, w: js, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - il / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - jo, height: jo };
  });
}
function Ev(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function qo(e, t) {
  return Ds[e] ? Ev(t, Ds[e].steps.length) : [];
}
function Cc(e, t, r, a) {
  const { steps: s, lean: o } = Ds[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, g = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: g(c), open: g(c + pv * (u + 1) / t) };
  });
}
function co(e, t, r, a, s) {
  const o = kn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Br(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function kn(e, t, r) {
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
const za = [95, 125, 165, ar, 290, 380], cl = za.flatMap((e, t) => t ? [Math.round(Math.sqrt(za[t - 1] * e)), e] : [e]);
function ka(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return cl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const as = za[0], ul = za[za.length - 1], Lc = "photos.zoom";
function ts(e, t, r = za) {
  const a = ka(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Oc(e) {
  return 100 * Math.log(e / as) / Math.log(ul / as);
}
function Nc(e) {
  return Math.round(as * (ul / as) ** (e / 100));
}
function Tv() {
  const e = Number(localStorage.getItem(Lc));
  return e >= as && e <= ul ? e : ar;
}
function Av(e) {
  return localStorage.setItem(Lc, String(e)), e;
}
var Rv = /* @__PURE__ */ P('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), zv = /* @__PURE__ */ P('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Yl(e, t) {
  kt(t, !0);
  const r = (g, h = xt, v = xt, _ = xt, w = xt, p = xt, k = xt, S = xt, R = xt) => {
    const O = /* @__PURE__ */ F(() => ts(t.size, h()));
    var T = Rv(), z = f(T), N = f(z);
    B(() => {
      oe(T, "title", _()), oe(T, "aria-label", v()), oe(T, "aria-disabled", n(O) === null), oe(N, "x", w()), oe(N, "y", p()), oe(N, "width", k()), oe(N, "height", S()), oe(N, "rx", R());
    }), X("click", T, () => n(O) !== null && t.onzoom(n(O))), x(g, T);
  }, a = /* @__PURE__ */ F(() => Oc(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const v = ts(t.size, h, cl);
    v !== null && t.onzoom(v);
  }
  var o = zv(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var c = m(l, 2);
  let i;
  var u = m(f(c), 6), d = m(c, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (g) => {
      i = Nt(c, "", i, { "--at": n(a) / 100 }), oe(u, "aria-valuetext", `${g ?? ""} pixels tall`), Or(u, n(a));
    },
    [() => ka(t.size)]
  ), X("keydown", u, s), X("input", u, (g) => t.onzoom(Nc(g.currentTarget.valueAsNumber))), x(e, o), St();
}
Ot(["click", "keydown", "input"]);
var Pv = /* @__PURE__ */ P('<span class="badge"> </span>'), Cv = /* @__PURE__ */ P("Filters<!>", 1), Lv = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ P('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Nv = /* @__PURE__ */ P('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Iv = /* @__PURE__ */ P('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Fv = /* @__PURE__ */ P('<button class="link svelte-zne36e">Clear all</button>'), Dv = /* @__PURE__ */ P("<div><!> <!></div>"), jv = /* @__PURE__ */ P('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bv = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), Hv = /* @__PURE__ */ P('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Yv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Uv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Kv = /* @__PURE__ */ P('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wv = /* @__PURE__ */ P('<button class="menu go">Stack these</button>'), Gv = /* @__PURE__ */ P('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Vv = /* @__PURE__ */ P('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Xv = /* @__PURE__ */ P('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Zv = /* @__PURE__ */ P('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Jv(e, t) {
  kt(t, !0);
  const r = (D, ne = xt, me) => {
    let de = /* @__PURE__ */ os(() => Yo(me?.(), !1));
    var ae = Lv();
    let ve;
    var De = f(ae);
    {
      var Xe = (Ke) => {
        var et = ln();
        B(() => j(et, n(ce))), x(Ke, et);
      }, Ze = (Ke) => {
        var et = Cv(), wt = m(Ge(et));
        {
          var Mt = (zt) => {
            var At = Pv(), Xt = f(At);
            B(() => j(Xt, n(ke))), x(zt, At);
          };
          J(wt, (zt) => {
            n(ke) && zt(Mt);
          });
        }
        x(Ke, et);
      }, at = (Ke) => {
        var et = ln();
        B(() => j(et, c().on ? "Stacks" : "Stacks off")), x(Ke, et);
      };
      J(De, (Ke) => {
        ne() === "sort" ? Ke(Xe) : ne() === "filters" ? Ke(Ze, 1) : Ke(at, -1);
      });
    }
    B(() => {
      ve = qe(ae, 1, "menu svelte-zne36e", null, ve, { open: n(ee) === ne(), on: n(de) }), oe(ae, "aria-expanded", n(ee) === ne());
    }), X("click", ae, (Ke) => Ae(ne(), Ke)), x(D, ae);
  };
  let a = Q(t, "facets", 3, null), s = Q(t, "filters", 19, () => ({})), o = Q(t, "sort", 3, "newest"), l = Q(t, "dates", 3, null), c = Q(t, "stacking", 19, () => ({ on: !1, level: null })), i = Q(t, "total", 3, null), u = Q(t, "tiles", 3, null), d = Q(t, "stacked", 3, null), g = Q(t, "loading", 3, !1), h = Q(t, "day", 3, null), v = Q(t, "selecting", 3, !1), _ = Q(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = Q(t, "onfilter", 3, () => {
  }), p = Q(t, "onsort", 3, () => {
  }), k = Q(t, "ondates", 3, () => {
  }), S = Q(t, "onstack", 3, () => {
  }), R = Q(t, "onzoom", 3, () => {
  }), O = Q(t, "onclear", 3, () => {
  }), T = Q(t, "onday", 3, () => {
  }), z = Q(t, "onleaveday", 3, () => {
  }), N = Q(t, "onselecting", 3, () => {
  }), K = Q(t, "oncopy", 3, () => {
  }), H = Q(t, "ondeselect", 3, () => {
  }), C = Q(t, "onstackthese", 3, null), G = Q(t, "fixing", 3, !1), Y = Q(t, "ontriage", 3, () => {
  }), ee = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), ue = /* @__PURE__ */ $(null), Pe = /* @__PURE__ */ $(0), le = /* @__PURE__ */ $(null);
  const ge = /* @__PURE__ */ F(() => u() ?? i()), Z = /* @__PURE__ */ F(() => c().on ? d() ?? 0 : 0), Le = /* @__PURE__ */ F(() => Ec(a(), s())), pe = /* @__PURE__ */ F(() => a()?.sorts ?? []), ce = /* @__PURE__ */ F(() => n(pe).find((D) => D.value === o())?.label ?? o()), ke = /* @__PURE__ */ F(() => Object.values(s()).reduce((D, ne) => D + ne.length, 0)), re = /* @__PURE__ */ F(() => Tc(n(Le), s()));
  function _e(D) {
    w()(D.dimension, s()[D.dimension].filter((ne) => ne !== D.value));
  }
  let be = /* @__PURE__ */ $(!1);
  const Se = /* @__PURE__ */ F(() => n(ee) === "filters" ? n(be) : n(re).length > 0), Te = { sort: 216, filters: 540, stacks: 304, more: 176 }, we = /* @__PURE__ */ F(() => Math.min(Te[n(ee)] ?? 0, n(Pe))), $e = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(le)?.offsetLeft ?? 0) - 13, n(Pe) - n(we))));
  function Ae(D, ne) {
    y(le, ne.currentTarget, !0), y(be, n(re).length > 0), y(ee, n(ee) === D ? "" : D, !0);
  }
  function Oe() {
    y(ee, ""), n(le)?.focus({ preventScroll: !0 });
  }
  function te(D) {
    D.key === "Escape" && n(ee) && Oe();
  }
  function Ee(D) {
    n(ee) && !D.target.closest(".popover, [aria-haspopup]") && y(ee, "");
  }
  function Ye(D) {
    n(ee) && !D.target.closest(".popover, [aria-haspopup]") && y(ee, "");
  }
  Lt(() => {
    h()?.day, y(ee, "");
  }), pn(() => {
    const D = new ResizeObserver(([ne]) => {
      const me = Math.round(ne.borderBoxSize?.[0]?.blockSize ?? ne.contentRect.height);
      document.documentElement.style.setProperty("--header-h", me + "px");
    });
    return D.observe(n(ue)), () => {
      D.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Je = Zv();
  It("keydown", nn, te), It("pointerdown", nn, Ee), It("focusin", nn, Ye);
  var Ve = Ge(Je), Ie = f(Ve), Qe = f(Ie);
  let xe;
  var Ce = f(Qe), Ne = f(Ce), tt = f(Ne), Ue = m(Ne, 2), He = f(Ue), st = m(Ue, 2);
  {
    var Et = (D) => {
      var ne = Ov(), me = m(Ge(ne), 2), de = f(me), ae = m(me, 2), ve = f(ae);
      B(
        (De) => {
          j(de, De), j(ve, n(Z) === 1 ? "stack" : "stacks");
        },
        [() => dt(n(Z))]
      ), x(D, ne);
    };
    J(st, (D) => {
      n(Z) && D(Et);
    });
  }
  Gt(Qe, (D) => Vt?.(D));
  var mt = m(Ie, 2), vt = f(mt);
  let ot;
  var Tt = f(vt);
  {
    var ut = (D) => {
      var ne = Nv(), me = Ge(ne), de = f(me), ae = m(me, 2), ve = f(ae), De = m(ve, 2), Xe = f(De), Ze = m(De, 2), at = m(ae, 2), Ke = f(at);
      r(Ke, () => "stacks", () => !c().on);
      var et = m(Ke, 2);
      Yl(et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = m(et, 2);
      Do(wt, {}), B(
        (Mt, zt, At) => {
          oe(ve, "title", Mt), ve.disabled = !h().previous, j(Xe, zt), oe(Ze, "title", At), Ze.disabled = !h().next;
        },
        [
          () => h().previous ? Mr(h().previous) : "No earlier photos",
          () => Mr(h().day),
          () => h().next ? Mr(h().next) : "No later photos"
        ]
      ), X("click", de, () => z()()), X("click", ve, () => T()(h().previous)), X("click", Ze, () => T()(h().next)), x(D, ne);
    }, q = (D) => {
      var ne = jv(), me = Ge(ne), de = f(me);
      r(de, () => "sort");
      var ae = m(de, 2);
      r(ae, () => "filters", () => n(ke) > 0);
      var ve = m(ae, 2);
      r(ve, () => "stacks", () => !c().on);
      var De = m(ve, 2);
      let Xe;
      var Ze = m(De, 2);
      {
        var at = (At) => {
          var Xt = Dv();
          let _n;
          var Pt = f(Xt);
          lt(Pt, 17, () => n(re), (jt) => jt.dimension + " " + jt.value, (jt, ie) => {
            var Be = Iv(), We = f(Be), gt = f(We);
            B(() => {
              oe(Be, "title", `${n(ie).title ?? ""}: ${n(ie).label ?? ""}`), oe(Be, "aria-label", `Remove ${n(ie).title ?? ""}: ${n(ie).label ?? ""}`), j(gt, n(ie).label);
            }), X("click", Be, () => _e(n(ie))), x(jt, Be);
          });
          var ye = m(Pt, 2);
          {
            var qt = (jt) => {
              var ie = Fv();
              X("click", ie, () => O()()), x(jt, ie);
            };
            J(ye, (jt) => {
              n(re).length > 1 && jt(qt);
            });
          }
          B(() => _n = qe(Xt, 1, "chips svelte-zne36e", null, _n, { waiting: !n(Se) })), x(At, Xt);
        };
        J(Ze, (At) => {
          (n(re).length || n(Se)) && At(at);
        });
      }
      var Ke = m(me, 2), et = f(Ke);
      Yl(et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = m(et, 2);
      Do(wt, {});
      var Mt = m(wt, 2);
      let zt;
      B(() => {
        Xe = qe(De, 1, "menu svelte-zne36e", null, Xe, { on: v() }), oe(De, "aria-checked", v()), zt = qe(Mt, 1, "menu round svelte-zne36e", null, zt, { open: n(ee) === "more" }), oe(Mt, "aria-expanded", n(ee) === "more");
      }), X("click", De, () => N()(!v())), X("click", Mt, (At) => Ae("more", At)), x(D, ne);
    };
    J(Tt, (D) => {
      h() ? D(ut) : D(q, -1);
    });
  }
  Gt(vt, (D) => Vt?.(D));
  var A = m(vt, 2);
  {
    var W = (D) => {
      ws(D, {
        label: "Sort",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (ne, me) => {
          var de = Yv(), ae = Ge(de);
          lt(ae, 23, () => n(pe), (Xe) => Xe.value, (Xe, Ze, at) => {
            var Ke = Bv();
            let et;
            var wt = f(Ke), Mt = f(wt);
            B(() => {
              et = qe(Ke, 1, "item svelte-zne36e", null, et, {
                pair: n(at) > 0 && n(at) % 2 === 0,
                on: n(Ze).value === o()
              }), oe(Ke, "aria-checked", n(Ze).value === o()), oe(Ke, "data-current", n(Ze).value === o()), j(Mt, n(Ze).label);
            }), X("click", Ke, () => {
              p()(n(Ze).value), Oe();
            }), x(Xe, Ke);
          });
          var ve = m(ae, 2);
          {
            var De = (Xe) => {
              var Ze = Hv(), at = m(f(Ze), 2);
              lt(at, 21, () => tl, (Ke) => Ke.value, (Ke, et) => {
                var wt = qv();
                let Mt;
                var zt = f(wt);
                B(() => {
                  Mt = qe(wt, 1, "segment", null, Mt, { on: n(et).value === l() }), oe(wt, "aria-checked", n(et).value === l()), j(zt, n(et).label);
                }), X("click", wt, () => k()(n(et).value)), x(Ke, wt);
              }), x(Xe, Ze);
            };
            J(ve, (Xe) => {
              l() !== null && Xe(De);
            });
          }
          x(ne, de);
        },
        $$slots: { default: !0 }
      });
    }, he = (D) => {
      ws(D, {
        label: "Filters",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (ne, me) => {
          Mc(ne, {
            get dimensions() {
              return n(Le);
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
    }, Me = (D) => {
      ws(D, {
        label: "Stacks",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (ne, me) => {
          {
            let de = /* @__PURE__ */ F(() => a()?.stacking), ae = /* @__PURE__ */ F(() => !g() && i() !== null && i() === u());
            Ac(ne, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(de);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(ae);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, je = (D) => {
      ws(D, {
        label: "More",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (ne, me) => {
          var de = Uv(), ae = f(de), ve = m(ae, 2);
          X("click", ae, () => location.assign("/add")), X("click", ve, () => Y()()), x(ne, de);
        },
        $$slots: { default: !0 }
      });
    };
    J(A, (D) => {
      n(ee) === "sort" ? D(W) : n(ee) === "filters" ? D(he, 1) : n(ee) === "stacks" ? D(Me, 2) : n(ee) === "more" && D(je, 3);
    });
  }
  gn(Ve, (D) => y(ue, D), () => n(ue));
  var Fe = m(Ve, 2);
  {
    var I = (D) => {
      var ne = Xv(), me = f(ne);
      {
        var de = (ve) => {
          var De = Gv(), Xe = Ge(De), Ze = f(Xe), at = f(Ze), Ke = m(Ze, 2), et = f(Ke), wt = m(Ke, 2);
          {
            var Mt = (Pt) => {
              var ye = Kv(), qt = m(Ge(ye), 2), jt = f(qt), ie = m(qt, 2), Be = f(ie);
              B(
                (We) => {
                  j(jt, We), j(Be, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(_().stacks)]
              ), x(Pt, ye);
            };
            J(wt, (Pt) => {
              _().stacks && Pt(Mt);
            });
          }
          var zt = m(Xe, 2);
          {
            var At = (Pt) => {
              var ye = Wv();
              B(() => ye.disabled = G()), X("click", ye, () => C()()), x(Pt, ye);
            };
            J(zt, (Pt) => {
              C() && Pt(At);
            });
          }
          var Xt = m(zt, 2), _n = m(Xt, 2);
          B(
            (Pt) => {
              j(at, Pt), j(et, _().photos === 1 ? "photo" : "photos");
            },
            [() => dt(_().photos)]
          ), X("click", Xt, () => K()()), X("click", _n, () => H()()), x(ve, De);
        }, ae = (ve) => {
          var De = Vv(), Xe = m(Ge(De), 2);
          X("click", Xe, () => N()(!1)), x(ve, De);
        };
        J(me, (ve) => {
          _().photos ? ve(de) : ve(ae, -1);
        });
      }
      Gt(ne, (ve) => Vt?.(ve)), rr(1, ne, () => Is, () => ({ duration: 180 })), rr(2, ne, () => Is, () => ({ duration: 120 })), x(D, ne);
    };
    J(Fe, (D) => {
      v() && !h() && D(I);
    });
  }
  B(
    (D) => {
      xe = qe(Qe, 1, "glass lifts tally svelte-zne36e", null, xe, { paired: c().on, loading: g() }), oe(Qe, "aria-busy", g()), j(tt, D), j(He, n(ge) === 1 ? "photo" : "photos"), ot = qe(vt, 1, "glass lifts bar svelte-zne36e", null, ot, { chipped: n(Se) });
    },
    [() => n(ge) === null ? "…" : dt(n(ge))]
  ), jr(mt, "clientWidth", (D) => y(Pe, D)), x(e, Je), St();
}
Ot(["click"]);
function Qv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function $v(e, { delay: t = 0, duration: r = 400, easing: a = Qv, axis: s = "y" } = {}) {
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
var eg = /* @__PURE__ */ mn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Ic(e, t) {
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
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2"
  };
  var a = eg(), s = f(a);
  B(() => oe(s, "d", r[t.name])), x(e, a);
}
var tg = /* @__PURE__ */ P('<div role="dialog" tabindex="-1"><!></div>');
function ys(e, t) {
  kt(t, !0);
  let r = Q(t, "slim", 3, !1), a = /* @__PURE__ */ $(null);
  pn(() => n(a).focus({ preventScroll: !0 }));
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
  var o = tg();
  let l;
  var c = f(o);
  us(c, () => t.children), gn(o, (i) => y(a, i), () => n(a)), Gt(o, (i) => Vt?.(i)), B(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), oe(o, "aria-label", t.label);
  }), X("keydown", o, function(...i) {
    al?.apply(this, i);
  }), rr(1, o, () => s, () => ({ duration: 240 })), rr(2, o, () => s, () => ({ duration: 120 })), x(e, o), St();
}
Ot(["keydown"]);
var ng = /* @__PURE__ */ mn('<rect width="4" height="4" rx="1.1"></rect>'), rg = /* @__PURE__ */ mn('<rect width="7.5" height="7.5" rx="2"></rect>'), ag = /* @__PURE__ */ P('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-ta6yz"></svg></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-ta6yz"></svg></button></div>');
function sg(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(!1);
  const a = /* @__PURE__ */ F(() => Oc(t.size) / 100);
  function s(w) {
    const p = ts(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = ag();
  let c, i;
  var u = f(l), d = f(u);
  lt(d, 20, () => [4, 10, 16], Sn, (w, p) => {
    var k = zn(), S = Ge(k);
    lt(S, 16, () => [4, 10, 16], Sn, (R, O) => {
      var T = ng();
      B(() => {
        oe(T, "x", p), oe(T, "y", O);
      }), x(R, T);
    }), x(w, k);
  });
  var g = m(u, 2), h = m(f(g), 4), v = m(g, 2), _ = f(v);
  lt(_, 20, () => [3.5, 13], Sn, (w, p) => {
    var k = zn(), S = Ge(k);
    lt(S, 16, () => [3.5, 13], Sn, (R, O) => {
      var T = rg();
      B(() => {
        oe(T, "x", p), oe(T, "y", O);
      }), x(R, T);
    }), x(w, k);
  }), B(
    (w, p) => {
      c = qe(l, 1, "zoom svelte-ta6yz", null, c, { held: n(r) }), i = Nt(l, "", i, { "--at": n(a) }), u.disabled = w, oe(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), Or(h, n(a) * 100), v.disabled = p;
    },
    [
      () => ts(t.size, -1) === null,
      () => ts(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", h, (w) => t.onzoom(Nc(w.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => y(r, !0)), X("pointerup", h, () => y(r, !1)), It("pointercancel", h, () => y(r, !1)), X("change", h, () => y(r, !1)), X("click", v, () => s(1)), x(e, l), St();
}
Ot([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ga = (e, t = xt, r = xt, a = xt, s) => {
  let o = /* @__PURE__ */ os(() => Yo(s?.(), !1));
  var l = ig(), c = f(l);
  Ic(c, {
    get name() {
      return t();
    }
  }), B(() => {
    oe(l, "aria-label", r()), l.disabled = n(o);
  }), X("click", l, function(...i) {
    a()?.apply(this, i);
  }), x(e, l);
}, Ul = (e, t = xt, r = xt, a = xt, s = xt) => {
  var o = dg();
  lt(o, 21, r, (l) => l.value, (l, c) => {
    var i = ug();
    let u;
    var d = f(i);
    B(() => {
      u = qe(i, 1, "segment svelte-cmxzsd", null, u, { on: n(c).value === a() }), oe(i, "aria-checked", n(c).value === a()), j(d, n(c).label);
    }), X("click", i, () => s()(n(c).value)), x(l, i);
  }), B(() => oe(o, "aria-label", t())), x(e, o);
};
var og = /* @__PURE__ */ P('<span class="badge svelte-cmxzsd"> </span>'), lg = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <!></button>'), ig = /* @__PURE__ */ P('<button class="tool svelte-cmxzsd"><!></button>'), cg = /* @__PURE__ */ P("<!> <!> <!>", 1), ug = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), dg = /* @__PURE__ */ P('<div class="segments" role="radiogroup" data-row=""></div>'), fg = /* @__PURE__ */ P('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), hg = /* @__PURE__ */ P('<div class="chips svelte-cmxzsd"></div>'), vg = /* @__PURE__ */ P('<small class="svelte-cmxzsd"> </small>'), gg = /* @__PURE__ */ P('<strong class="svelte-cmxzsd"> </strong> <!>', 1), pg = /* @__PURE__ */ P('<strong class="svelte-cmxzsd">Tap photos</strong>'), mg = /* @__PURE__ */ P('<button class="word go svelte-cmxzsd">Stack</button>'), _g = /* @__PURE__ */ P('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), bg = /* @__PURE__ */ P('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Kl = /* @__PURE__ */ P("<!> <!> <!> <!>", 1), wg = /* @__PURE__ */ P('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), yg = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), xg = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), kg = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><!></section>'), Sg = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Mg = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Eg = /* @__PURE__ */ P('<div class="stacks svelte-cmxzsd"><!></div>'), Tg = /* @__PURE__ */ P('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Ag(e, t) {
  kt(t, !0);
  const r = (A, W = xt, he = xt, Me = xt, je) => {
    let Fe = /* @__PURE__ */ os(() => Yo(je?.(), 0));
    var I = lg();
    let D;
    var ne = f(I);
    Ic(ne, {
      get name() {
        return he();
      }
    });
    var me = m(ne, 2);
    {
      var de = (ae) => {
        var ve = og(), De = f(ve);
        B(() => j(De, n(Fe))), x(ae, ve);
      };
      J(me, (ae) => {
        n(Fe) && ae(de);
      });
    }
    B(() => {
      D = qe(I, 1, "tool svelte-cmxzsd", null, D, { on: n(Y) === W() }), oe(I, "aria-label", Me()), oe(I, "aria-expanded", n(Y) === W());
    }), X("click", I, (ae) => $e(W(), ae)), x(A, I);
  }, a = (A) => {
    var W = cg(), he = Ge(W);
    r(he, () => "stacks", () => "stacks", () => "Stacks");
    var Me = m(he, 2);
    r(Me, () => "zoom", () => "zoom", () => "Zoom");
    var je = m(Me, 2);
    ga(je, () => n(le) === "dark" ? "sun" : "moon", () => n(le) === "dark" ? "White background" : "Black background", () => () => y(le, ol(n(le) === "dark" ? "light" : "dark"), !0)), x(A, W);
  };
  let s = Q(t, "facets", 3, null), o = Q(t, "filters", 19, () => ({})), l = Q(t, "sort", 3, "newest"), c = Q(t, "dates", 3, null), i = Q(t, "stacking", 19, () => ({ on: !1, level: null })), u = Q(t, "total", 3, null), d = Q(t, "tiles", 3, null), g = Q(t, "stacked", 3, null), h = Q(t, "loading", 3, !1), v = Q(t, "day", 3, null), _ = Q(t, "selecting", 3, !1), w = Q(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = Q(t, "onfilter", 3, () => {
  }), k = Q(t, "onsort", 3, () => {
  }), S = Q(t, "ondates", 3, () => {
  }), R = Q(t, "onstack", 3, () => {
  }), O = Q(t, "onzoom", 3, () => {
  }), T = Q(t, "onclear", 3, () => {
  }), z = Q(t, "onday", 3, () => {
  }), N = Q(t, "onleaveday", 3, () => {
  }), K = Q(t, "onselecting", 3, () => {
  }), H = Q(t, "oncopy", 3, () => {
  }), C = Q(t, "onstackthese", 3, null), G = Q(t, "fixing", 3, !1), Y = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), ee = /* @__PURE__ */ $(0), ue = null, Pe = /* @__PURE__ */ $(null), le = /* @__PURE__ */ $(Ct(sl()));
  const ge = /* @__PURE__ */ F(() => d() ?? u()), Z = /* @__PURE__ */ F(() => i().on ? g() ?? 0 : 0), Le = /* @__PURE__ */ F(() => Ec(s(), o())), pe = /* @__PURE__ */ F(() => Tc(n(Le), o())), ce = /* @__PURE__ */ F(() => _() && !v()), ke = (A, W) => `${dt(A)} ${A === 1 ? W : W + "s"}`, re = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, _e = /* @__PURE__ */ F(() => s()?.sorts ?? []), be = /* @__PURE__ */ F(() => n(_e).flatMap((A, W) => W % 2 ? [] : [
    {
      name: re[A.value] ?? A.label,
      ways: n(_e).slice(W, W + 2)
    }
  ])), Se = /* @__PURE__ */ F(() => n(be).find(({ ways: A }) => A.some((W) => W.value === l()))), Te = /* @__PURE__ */ F(() => n(_e).find((A) => A.value === l())?.label ?? "");
  function we(A) {
    p()(A.dimension, o()[A.dimension].filter((W) => W !== A.value));
  }
  function $e(A, W) {
    ue = W.currentTarget;
    const { left: he, width: Me } = ue.getBoundingClientRect();
    y(ee, he + Me / 2), y(Y, n(Y) === A ? "" : A, !0);
  }
  function Ae(A) {
    A.key !== "Escape" || !n(Y) || (y(Y, ""), ue?.focus({ preventScroll: !0 }));
  }
  function Oe(A) {
    !n(Y) || A.target.closest(".popover, .pill") || (A.preventDefault(), A.stopPropagation(), y(Y, ""));
  }
  Lt(() => {
    v()?.day, n(ce), y(Y, "");
  }), Lt(() => document.documentElement.style.setProperty("--rail", n(Y) ? "hidden" : "visible"));
  const te = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  pn(() => {
    const A = document.documentElement.style, W = new ResizeObserver(() => A.setProperty("--header-h", `calc(${n(Pe).offsetHeight}px - var(--header-top))`));
    W.observe(n(Pe));
    for (const [he, Me] of Object.entries(te)) A.setProperty(he, Me);
    return () => {
      W.disconnect();
      for (const he in te) A.removeProperty(he);
    };
  });
  var Ee = Tg();
  It("keydown", nn, Ae), It("click", nn, Oe, !0);
  var Ye = Ge(Ee), Je = f(Ye);
  let Ve;
  var Ie = f(Je), Qe = m(Je, 2), xe = f(Qe), Ce = m(Qe, 2);
  {
    var Ne = (A) => {
      var W = hg();
      lt(W, 21, () => n(pe), (he) => he.dimension + " " + he.value, (he, Me) => {
        var je = fg(), Fe = f(je), I = f(Fe);
        B(() => {
          oe(je, "aria-label", `Remove ${n(Me).title ?? ""}: ${n(Me).label ?? ""}`), j(I, n(Me).label);
        }), X("click", je, () => we(n(Me))), x(he, je);
      }), x(A, W);
    };
    J(Ce, (A) => {
      n(pe).length && !v() && A(Ne);
    });
  }
  gn(Ye, (A) => y(Pe, A), () => n(Pe));
  var tt = m(Ye, 2);
  let Ue;
  var He = f(tt);
  {
    var st = (A) => {
      var W = bg(), he = Ge(W);
      ga(he, () => "close", () => "Stop selecting", () => () => K()(!1));
      var Me = m(he, 2), je = f(Me);
      {
        var Fe = (me) => {
          var de = gg(), ae = Ge(de), ve = f(ae), De = m(ae, 2);
          {
            var Xe = (Ze) => {
              var at = vg(), Ke = f(at);
              B((et) => j(Ke, et), [() => ke(w().stacks, "stack")]), x(Ze, at);
            };
            J(De, (Ze) => {
              w().stacks && Ze(Xe);
            });
          }
          B((Ze) => j(ve, Ze), [() => ke(w().photos, "photo")]), x(me, de);
        }, I = (me) => {
          var de = pg();
          x(me, de);
        };
        J(je, (me) => {
          w().photos ? me(Fe) : me(I, -1);
        });
      }
      var D = m(Me, 2);
      {
        var ne = (me) => {
          var de = _g(), ae = Ge(de), ve = m(ae, 2);
          {
            var De = (Xe) => {
              var Ze = mg();
              B(() => Ze.disabled = G()), X("click", Ze, () => C()()), x(Xe, Ze);
            };
            J(ve, (Xe) => {
              C() && Xe(De);
            });
          }
          X("click", ae, () => H()()), x(me, de);
        };
        J(D, (me) => {
          w().photos && me(ne);
        });
      }
      x(A, W);
    }, Et = (A) => {
      var W = Kl(), he = Ge(W);
      ga(he, () => "close", () => "Back to all photos", () => () => N()());
      var Me = m(he, 2);
      ga(Me, () => "back", () => "Previous day", () => () => z()(v().previous), () => !v().previous);
      var je = m(Me, 2);
      ga(je, () => "next", () => "Next day", () => () => z()(v().next), () => !v().next);
      var Fe = m(je, 2);
      a(Fe), x(A, W);
    }, mt = (A) => {
      var W = Kl(), he = Ge(W);
      r(he, () => "filters", () => "filter", () => "Filters", () => n(pe).length);
      var Me = m(he, 2);
      r(Me, () => "sort", () => "sort", () => "Sort");
      var je = m(Me, 2);
      a(je);
      var Fe = m(je, 2);
      ga(Fe, () => "select", () => "Select", () => () => K()(!0)), x(A, W);
    };
    J(He, (A) => {
      n(ce) ? A(st) : v() ? A(Et, 1) : A(mt, -1);
    });
  }
  Gt(tt, (A) => Vt?.(A));
  var vt = m(tt, 2);
  {
    var ot = (A) => {
      ys(A, {
        label: "Filters",
        get from() {
          return n(ee);
        },
        children: (W, he) => {
          var Me = yg(), je = Ge(Me), Fe = m(f(je), 2);
          {
            var I = (me) => {
              var de = wg(), ae = Ge(de), ve = f(ae), De = m(ae, 2);
              B((Xe) => j(ve, Xe), [
                () => n(ge) === null ? "" : ke(n(ge), "photo")
              ]), X("click", De, () => T()()), x(me, de);
            };
            J(Fe, (me) => {
              n(pe).length && me(I);
            });
          }
          var D = m(je, 2), ne = f(D);
          Mc(ne, {
            get dimensions() {
              return n(Le);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), x(W, Me);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (A) => {
      ys(A, {
        label: "Sort",
        get from() {
          return n(ee);
        },
        children: (W, he) => {
          var Me = Mg(), je = m(Ge(Me), 2), Fe = f(je);
          lt(Fe, 21, () => n(be), (de) => de.name, (de, ae) => {
            var ve = xg();
            let De;
            var Xe = f(ve), Ze = f(Xe);
            B(() => {
              De = qe(ve, 1, "item svelte-cmxzsd", null, De, { on: n(ae) === n(Se) }), oe(ve, "aria-checked", n(ae) === n(Se)), j(Ze, n(ae).name);
            }), X("click", ve, () => n(ae) !== n(Se) && k()(n(ae).ways[0].value)), x(de, ve);
          });
          var I = m(Fe, 2);
          {
            var D = (de) => {
              var ae = kg(), ve = f(ae);
              Ul(ve, () => "Order", () => n(Se).ways, l, k), x(de, ae);
            };
            J(I, (de) => {
              n(Se) && de(D);
            });
          }
          var ne = m(I, 2);
          {
            var me = (de) => {
              var ae = Sg(), ve = m(f(ae), 2);
              Ul(ve, () => "Dates", () => tl, c, S), rr(3, ae, () => $v, () => ({ duration: 200 })), x(de, ae);
            };
            J(ne, (de) => {
              c() !== null && de(me);
            });
          }
          x(W, Me);
        },
        $$slots: { default: !0 }
      });
    }, ut = (A) => {
      ys(A, {
        label: "Stacks",
        get from() {
          return n(ee);
        },
        children: (W, he) => {
          var Me = Eg(), je = f(Me);
          {
            let Fe = /* @__PURE__ */ F(() => s()?.stacking), I = /* @__PURE__ */ F(() => !h() && u() !== null && u() === d());
            Ac(je, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Fe);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(I);
              },
              get onstack() {
                return R();
              }
            });
          }
          x(W, Me);
        },
        $$slots: { default: !0 }
      });
    }, q = (A) => {
      ys(A, {
        label: "Zoom",
        get from() {
          return n(ee);
        },
        slim: !0,
        children: (W, he) => {
          sg(W, {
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
    J(vt, (A) => {
      n(Y) === "filters" ? A(ot) : n(Y) === "sort" ? A(Tt, 1) : n(Y) === "stacks" ? A(ut, 2) : n(Y) === "zoom" && A(q, 3);
    });
  }
  B(
    (A, W) => {
      oe(Je, "aria-busy", h()), Ve = qe(Je, 1, "svelte-cmxzsd", null, Ve, { loading: h() }), j(Ie, A), j(xe, W), Ue = qe(tt, 1, "glass pill svelte-cmxzsd", null, Ue, { picking: n(ce) });
    },
    [
      () => v() ? Mr(v().day, "short") : n(ge) === null ? "…" : ke(n(ge), "photo"),
      () => [
        v() ? n(ge) !== null && ke(n(ge), "photo") : n(Te),
        n(Z) > 0 && ke(n(Z), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(e, Ee), St();
}
Ot(["click"]);
const Rg = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Wl = "That photo is no longer in the library.", Gl = "The file for that photo is not where it should be.", zg = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Wl,
  "/api/reveal 404": Wl,
  "/api/reveal 403": Gl,
  "/api/reveal 409": Gl
};
function Pg(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Rg.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: zg[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Cg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Lg(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (z) => Math.sqrt(z) * 120, easing: l = Cg } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var g = Og(e), h = e.clientWidth / r.width / g, v = e.clientHeight / r.height / g, _ = t.left + t.width * u, w = t.top + t.height * d, p = r.left + r.width * u, k = r.top + r.height * d, S = (_ - p) * h, R = (w - k) * v, O = t.width / r.width, T = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (z, N) => {
      var K = N * S, H = N * R, C = z + N * O, G = z + N * T;
      return `transform: ${i} translate(${K}px, ${H}px) scale(${C}, ${G});`;
    }
  };
}
function Og(e) {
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
function Ng(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Ig(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Fg(e) {
  return { action: "remove", photos: [e.s] };
}
function Dg(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function jg(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Bg = 25;
function Vl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = sa(o) * r;
    s + Yt + l > t && (a.push([]), s = -Yt), a.at(-1).push(l), s += Yt + l;
  }
  return a;
}
function Xl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(sa)));
  const o = (d) => {
    const g = Vl(e, t, d).length;
    return g * d + Yt * (g - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Bg && a < s; d++) {
    const g = (a + s) / 2;
    o(g) ? a = g : s = g;
  }
  const l = Vl(e, t, a), c = (d) => d.reduce((g, h) => g + h, 0) + Yt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Yt * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = i;
    return d.map((v) => {
      const _ = {
        x: Math.round(h),
        y: Math.round(u + g * (a + Yt)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return h += v + Yt, _;
    });
  });
}
function Zl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function qg(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const uo = (e) => {
  var t = Hg();
  x(e, t);
};
var Hg = /* @__PURE__ */ mn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Yg = /* @__PURE__ */ P('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Ug = /* @__PURE__ */ P('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Kg = /* @__PURE__ */ P('<div class="picture svelte-5g1i2z"><!></div>'), Wg = /* @__PURE__ */ P('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Gg = /* @__PURE__ */ P('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Vg = /* @__PURE__ */ P('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Xg = /* @__PURE__ */ P("<div><!> <!></div>"), Zg = /* @__PURE__ */ P('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Jg = /* @__PURE__ */ P('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Qg = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), $g = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), ep = /* @__PURE__ */ P('<button class="reset svelte-5g1i2z" type="button"> </button>'), tp = /* @__PURE__ */ P('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function np(e, t) {
  kt(t, !0);
  const r = (ie, Be = xt) => {
    var We = Yg(), gt = Ge(We), Wt = m(gt, 2);
    let Zt;
    B(
      (Vn) => {
        oe(gt, "src", `/t/${Be().s ?? ""}.webp`), oe(Wt, "src", `/d/${Be().s ?? ""}.webp`), oe(Wt, "decoding", n(Z) >= 0 ? "sync" : "async"), Zt = qe(Wt, 1, "svelte-5g1i2z", null, Zt, Vn);
      },
      [() => ({ loaded: n(ee).has(Be().id) })]
    ), It("load", Wt, () => y(ee, new Set(n(ee)).add(Be().id), !0)), x(ie, We);
  };
  let a = Q(t, "frames", 19, () => []), s = Q(t, "cover", 3, null), o = Q(t, "origin", 3, null), l = Q(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = Q(t, "caption", 3, async () => null), i = Q(t, "onsameday", 3, null), u = Q(t, "name", 3, null), d = Q(t, "onfix", 3, () => {
  }), g = Q(t, "fixing", 3, !1), h = Q(t, "still", 3, !1), v = Q(t, "back", 3, !1), _ = Q(t, "forward", 3, !1), w = Q(t, "onstep", 3, () => {
  }), p = Q(t, "onreveal", 3, () => {
  }), k = Q(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ $(Ct(document.documentElement.clientWidth)), R = /* @__PURE__ */ $(Ct(document.documentElement.clientHeight));
  const O = 84, T = 44, z = /* @__PURE__ */ F(() => n(S) < 640), N = /* @__PURE__ */ F(() => n(z) ? 64 : 28), K = /* @__PURE__ */ F(() => n(z) ? 12 : 72), H = /* @__PURE__ */ F(() => a().length > 1), C = /* @__PURE__ */ F(() => n(H) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ F(() => a().findIndex((ie) => ie.id === s()));
  let Y = /* @__PURE__ */ $(null), ee = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set()));
  const ue = /* @__PURE__ */ F(() => Math.max(0, n(S) - n(K) * 2)), Pe = /* @__PURE__ */ F(() => Math.max(0, n(R) - n(N) - O)), le = /* @__PURE__ */ F(() => Xl(a(), n(ue), n(Pe)));
  let ge = /* @__PURE__ */ $(null);
  const Z = /* @__PURE__ */ F(() => qg(a(), n(ge))), Le = /* @__PURE__ */ F(() => n(le).map((ie, Be) => Be === n(Z) ? Xl([a()[Be]], n(ue), n(Pe))[0] : ie)), pe = /* @__PURE__ */ F(() => n(Z) >= 0 ? `${n(Z) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ F(() => a()[n(Z) >= 0 ? n(Z) : Math.max(0, n(G))]);
  function ke(ie, Be, We) {
    const gt = ie.id === s() || We === n(Z) ? o() : l().get(ie.id);
    return gt ? Zl(
      {
        x: gt.left - n(K),
        y: gt.top - n(_e) - n(N),
        w: gt.width,
        h: gt.height
      },
      Be
    ) : null;
  }
  let re = window.scrollY, _e = /* @__PURE__ */ $(0);
  Lt(() => {
    o(), re = window.scrollY;
  });
  let be = /* @__PURE__ */ $(null);
  const Se = /* @__PURE__ */ F(() => n(ce)?.id);
  Lt(() => {
    const ie = n(Se);
    let Be = !0;
    const We = setTimeout(
      async () => {
        const gt = await c()(ie);
        Be && y(be, gt, !0);
      },
      90
    );
    return () => {
      Be = !1, clearTimeout(We);
    };
  });
  const Te = 220, we = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ae = /* @__PURE__ */ $(null), Oe = null, te = 0;
  const Ee = (ie) => n(Y)?.querySelectorAll(".frame")[ie];
  function Ye() {
    Oe?.cancel(), Oe = null, y(Ae, null);
  }
  async function Je(ie, Be) {
    const We = n(Y).querySelector(".frames").getBoundingClientRect(), gt = Ee(ie).getBoundingClientRect();
    if (Ye(), y(ge, Be, !0), $e() || (y(Ae, a()[ie].id, !0), await Dr(), !n(
      Y
      // closed meanwhile
    ))) return;
    const Wt = {
      x: gt.left - We.left,
      y: gt.top - We.top,
      w: gt.width,
      h: gt.height
    }, Zt = Ee(ie)?.animate({ transform: [Zl(Wt, n(Le)[ie]) ?? "none", "none"] }, {
      duration: Te,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Zt) return Ye();
    Oe = Zt, Zt.onfinish = () => Oe === Zt && Ye();
  }
  let Ve = !1;
  function Ie(ie, Be) {
    n(st) || (Ve = Be, Je(ie, { id: a()[ie].id, at: ie }), n(Y).focus({ preventScroll: !0 }));
  }
  async function Qe() {
    const ie = n(Z);
    await Je(ie, null), Ve && n(Y) && Ee(ie)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function xe(ie) {
    const Be = n(Z) + ie;
    Be < 0 || Be >= a().length || (Ye(), y(ge, { id: a()[Be].id, at: Be }, !0));
  }
  Lt(() => {
    n(Z), a().length < 2 && y(ge, null), Dr().then(() => {
      document.activeElement === document.body && n(Y)?.focus({ preventScroll: !0 });
    });
  });
  const Ce = 1600;
  let Ne = /* @__PURE__ */ $(!1), tt = 0;
  function Ue() {
    y(Ne, !1), clearTimeout(tt), tt = setTimeout(() => y(Ne, !0), Ce);
  }
  const He = 220;
  let st = /* @__PURE__ */ $(!1), Et = 0;
  function mt() {
    n(st) || (Ye(), y(_e, window.scrollY - re), y(st, !0), Et = setTimeout(k(), He));
  }
  function vt(ie, Be = !1) {
    if (n(st)) return;
    if (n(Z) < 0) {
      w()(ie, Be);
      return;
    }
    const We = performance.now();
    Be && We - te < we || (te = We, xe(ie));
  }
  function ot(ie) {
    const Be = [...n(Y).querySelectorAll("button:not(:disabled)")].filter((Wt) => Wt.checkVisibility({ visibilityProperty: !0 })), We = Be.indexOf(document.activeElement), gt = We >= 0 || document.activeElement === n(Y);
    (ie.shiftKey ? We > 0 : gt && We < Be.length - 1) || (ie.preventDefault(), Be.at(ie.shiftKey ? -1 : 0)?.focus());
  }
  function Tt(ie) {
    if (!(ie.altKey || ie.ctrlKey || ie.metaKey)) {
      if (ie.key === "Tab") {
        ot(ie);
        return;
      }
      if (ie.key === "Escape") {
        n(Z) >= 0 && !n(st) ? Qe() : mt();
        return;
      }
      if ((ie.key === "Enter" || ie.key === " ") && ie.target === n(Y)) {
        if (ie.preventDefault(), ie.repeat || !n(H)) return;
        n(Z) >= 0 ? Qe() : Ie(Math.max(0, n(G)), !1);
        return;
      }
      ie.key !== "ArrowLeft" && ie.key !== "ArrowRight" || (ie.preventDefault(), vt(ie.key === "ArrowLeft" ? -1 : 1, ie.repeat));
    }
  }
  function ut(ie) {
    ie.button !== 0 || !n(Y).contains(ie.target) || ie.target.closest(".frame, .lane, .actions") || mt();
  }
  pn(() => (n(Y)?.focus(), Ue(), () => {
    Oe?.cancel(), clearTimeout(tt), clearTimeout(Et);
  }));
  var q = tp();
  It("keydown", nn, Tt), It("pointerdown", nn, ut), It("pointermove", nn, Ue);
  let A;
  Nt(q, "", {}, { "--leave": "220ms" });
  var W = f(q);
  let he, Me;
  lt(W, 31, a, (ie) => ie.id, (ie, Be, We) => {
    var gt = Xg();
    let Wt, Zt;
    var Vn = f(gt);
    {
      var zr = (dn) => {
        var fn = Ug(), bn = f(fn);
        r(bn, () => n(Be)), B(() => oe(fn, "aria-label", n(We) === n(Z) ? "Back to the whole stack" : `Enlarge photo ${n(We) + 1} of ${a().length}${n(We) === n(G) ? ", the cover" : ""}`)), X("click", fn, (Cn) => n(We) === n(Z) ? Qe() : Ie(n(We), Cn.detail === 0)), x(dn, fn);
      }, la = (dn) => {
        var fn = Kg(), bn = f(fn);
        r(bn, () => n(Be)), x(dn, fn);
      };
      J(Vn, (dn) => {
        n(H) ? dn(zr) : dn(la, -1);
      });
    }
    var qr = m(Vn, 2);
    {
      var ia = (dn) => {
        var fn = Vg();
        let bn;
        var Cn = f(fn);
        {
          var sr = (Xn) => {
            var _t = Wg(), Fn = f(_t);
            uo(Fn), x(Xn, _t);
          }, Oa = (Xn) => {
            var _t = Gg(), Fn = f(_t);
            uo(Fn), X("click", _t, () => d()("cover", n(Be))), x(Xn, _t);
          };
          J(Cn, (Xn) => {
            n(We) === n(G) ? Xn(sr) : Xn(Oa, -1);
          });
        }
        var ca = m(Cn, 2);
        B(() => bn = qe(fn, 1, "tools svelte-5g1i2z", null, bn, {
          small: n(Le)[n(We)].w < 264,
          tiny: n(Le)[n(We)].w < 130
        })), X("click", ca, () => d()("remove", n(Be))), x(dn, fn);
      };
      J(qr, (dn) => {
        n(H) && u() && dn(ia);
      });
    }
    B(
      (dn, fn) => {
        Wt = qe(gt, 1, "frame svelte-5g1i2z", null, Wt, dn), Zt = Nt(gt, "", Zt, fn);
      },
      [
        () => ({
          cover: n(We) === n(G),
          large: n(We) === n(Z),
          top: n(Be).id === n(Ae),
          flies: n(We) === n(G) || l().has(n(Be).id) || n(st) && n(We) === n(Z)
        }),
        () => ({
          left: `${n(Le)[n(We)].x ?? ""}px`,
          top: `${n(Le)[n(We)].y ?? ""}px`,
          width: `${n(Le)[n(We)].w ?? ""}px`,
          height: `${n(Le)[n(We)].h ?? ""}px`,
          "--flight": ke(n(Be), n(Le)[n(We)], n(We))
        })
      ]
    ), Td(gt, () => Lg, () => ({ duration: n(Z) >= 0 || $e() ? 0 : 220 })), x(ie, gt);
  });
  var je = m(W, 2);
  let Fe;
  var I = f(je);
  {
    var D = (ie) => {
      var Be = Zg(), We = f(Be);
      B(() => j(We, n(pe))), x(ie, Be);
    };
    J(I, (ie) => {
      n(H) && ie(D);
    });
  }
  var ne = m(I, 2), me = f(ne), de = m(ne, 2);
  {
    var ae = (ie) => {
      var Be = Jg(), We = Ge(Be);
      let gt;
      var Wt = f(We);
      uo(Wt);
      var Zt = m(Wt, 1, !0), Vn = m(We, 2), zr = f(Vn);
      B(() => {
        gt = qe(We, 1, "crown svelte-5g1i2z", null, gt, { on: n(Z) === n(G) }), oe(We, "aria-disabled", n(Z) === n(G)), j(Zt, n(Z) === n(G) ? "Cover" : "Make cover"), j(zr, n(z) ? "Take out" : "Take out of stack");
      }), X("click", We, () => n(Z) !== n(G) && d()("cover", n(ce))), X("click", Vn, () => d()("remove", n(ce))), x(ie, Be);
    }, ve = (ie) => {
      var Be = Qg(), We = m(f(Be)), gt = f(We);
      B(
        (Wt) => {
          Be.disabled = !n(be)?.day, j(gt, Wt);
        },
        [() => n(be)?.day ? dt(n(be).count) : ""]
      ), X("click", Be, () => i()(s())), x(ie, Be);
    };
    J(de, (ie) => {
      n(Z) >= 0 && u() ? ie(ae) : i() && ie(ve, 1);
    });
  }
  var De = m(de, 2);
  {
    var Xe = (ie) => {
      var Be = $g();
      B(() => oe(Be, "title", n(H) && n(Z) < 0 ? "Show the cover in its folder" : null)), X("click", Be, () => p()(n(ce))), x(ie, Be);
    };
    J(De, (ie) => {
      n(z) && n(Z) >= 0 || ie(Xe);
    });
  }
  var Ze = m(De, 2);
  {
    var at = (ie) => {
      var Be = ep(), We = f(Be);
      B(() => j(We, n(H) ? "Reset stack" : "Put back in stack")), X("click", Be, () => d()("reset")), x(ie, Be);
    }, Ke = /* @__PURE__ */ F(() => n(Z) < 0 && u() && (n(H) || jg(u())));
    J(Ze, (ie) => {
      n(Ke) && ie(at);
    });
  }
  Gt(je, (ie) => Vt?.(ie));
  var et = m(je, 2);
  let wt, Mt;
  var zt = f(et);
  Gt(zt, (ie) => Vt?.(ie));
  var At = m(et, 2);
  let Xt, _n;
  var Pt = f(At);
  Gt(Pt, (ie) => Vt?.(ie));
  var ye = m(At, 2);
  let qt;
  var jt = f(ye);
  Gt(jt, (ie) => Vt?.(ie)), gn(q, (ie) => y(Y, ie), () => n(Y)), B(
    (ie) => {
      A = qe(q, 1, "glass pane svelte-5g1i2z", null, A, {
        resting: n(Ne),
        leaving: n(st),
        still: h(),
        fixing: g()
      }), oe(q, "aria-label", n(C)), he = qe(W, 1, "frames svelte-5g1i2z", null, he, { one: n(Z) >= 0, moving: n(Ae) !== null }), Me = Nt(W, "", Me, { inset: `${n(N) ?? ""}px ${n(K) ?? ""}px 84px` }), Fe = qe(je, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: n(z) }), j(me, ie), wt = qe(et, 1, "lane svelte-5g1i2z", null, wt, { narrow: n(z) }), Mt = Nt(et, "", Mt, {
        width: "44px",
        left: `${(n(z) ? n(K) : (n(K) - T) / 2) ?? ""}px`
      }), oe(zt, "title", `${n(Z) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), oe(zt, "aria-label", n(Z) >= 0 ? "Previous in this stack" : "Previous"), zt.disabled = n(Z) >= 0 ? n(Z) === 0 : !v(), Xt = qe(At, 1, "lane svelte-5g1i2z", null, Xt, { narrow: n(z) }), _n = Nt(At, "", _n, {
        width: "44px",
        right: `${(n(z) ? n(K) : (n(K) - T) / 2) ?? ""}px`
      }), oe(Pt, "title", `${n(Z) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), oe(Pt, "aria-label", n(Z) >= 0 ? "Next in this stack" : "Next"), Pt.disabled = n(Z) >= 0 ? n(Z) === a().length - 1 : !_(), qt = Nt(ye, "", qt, {
        width: "44px",
        right: `${(n(z) ? n(K) : (n(K) - T) / 2) ?? ""}px`
      }), oe(jt, "title", n(Z) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(be)?.day ? Mr(n(be).day, n(z) ? "short" : "long") : ""
    ]
  ), X("click", zt, () => vt(-1)), X("click", Pt, () => vt(1)), X("click", jt, mt), jr(q, "clientWidth", (ie) => y(S, ie)), jr(q, "clientHeight", (ie) => y(R, ie)), x(e, q), St();
}
Ot(["click"]);
var rp = /* @__PURE__ */ P('<span class="err svelte-uzy12d"> </span>'), ap = /* @__PURE__ */ P('<span class="muted svelte-uzy12d"> </span>'), sp = /* @__PURE__ */ P(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), op = /* @__PURE__ */ P('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function lp(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Ht.probe(), !0);
    } catch (h) {
      y(s, String(h), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = op(), c = f(l), i = f(c), u = m(c, 2);
  {
    var d = (h) => {
      var v = rp(), _ = f(v);
      B(() => j(_, n(s))), x(h, v);
    }, g = (h) => {
      var v = zn(), _ = Ge(v);
      {
        var w = (k) => {
          var S = ap(), R = f(S);
          B(
            (O) => j(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, p = (k) => {
          var S = sp(), R = f(S), O = f(R), T = m(R, 2), z = f(T);
          B(
            (N) => {
              j(O, N), j(z, n(r).command);
            },
            [() => dt(n(r).worklist)]
          ), x(k, S);
        };
        J(_, (k) => {
          n(r).worklist === 0 ? k(w) : k(p, -1);
        });
      }
      x(h, v);
    };
    J(u, (h) => {
      n(s) ? h(d) : n(r) && h(g, 1);
    });
  }
  B(() => {
    c.disabled = n(a), j(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), X("click", c, o), x(e, l), St();
}
Ot(["click"]);
var ip = /* @__PURE__ */ P("<button> </button>"), cp = /* @__PURE__ */ P('<p class="bad svelte-1xjbga"> </p>'), up = /* @__PURE__ */ P('<p class="muted svelte-1xjbga"> </p>'), dp = /* @__PURE__ */ mn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), fp = /* @__PURE__ */ mn('<path d="m4 4 8 8M12 4l-8 8"></path>'), hp = /* @__PURE__ */ mn('<circle cx="8" cy="8"></circle>'), vp = /* @__PURE__ */ P('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), gp = /* @__PURE__ */ P('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), pp = /* @__PURE__ */ P(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), mp = /* @__PURE__ */ P('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function _p(e, t) {
  kt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((re) => re.state === "failed"));
  Lt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function g() {
    try {
      const re = await Ht.rebuildStatus();
      y(a, re, !0), y(o, null), re.state === "done" && re.started_at !== n(c) && (y(c, re.started_at, !0), t.oncomplete?.());
    } catch (re) {
      y(o, String(re), !0);
    }
  }
  pn(() => {
    g();
  }), Lt(() => {
    if (!n(i)) return;
    const re = setInterval(g, 700);
    return () => clearInterval(re);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(a, await Ht.rebuild(), !0);
    } catch (re) {
      y(o, String(re), !0);
    }
  }
  var v = mp(), _ = Ge(v), w = f(_), p = f(w), k = m(w, 2);
  {
    var S = (re) => {
      var _e = ip();
      let be;
      var Se = f(_e);
      B(() => {
        be = qe(_e, 1, "link svelte-1xjbga", null, be, { bad: n(a).state === "failed" }), j(Se, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", _e, () => y(s, !0)), x(re, _e);
    };
    J(k, (re) => {
      n(a) && n(a).state !== "idle" && re(S);
    });
  }
  var R = m(_, 2), O = f(R), T = f(O), z = f(T), N = m(T, 2);
  {
    var K = (re) => {
      var _e = cp(), be = f(_e);
      B(() => j(be, n(o))), x(re, _e);
    };
    J(N, (re) => {
      n(o) && re(K);
    });
  }
  var H = m(N, 2), C = f(H);
  {
    var G = (re) => {
      var _e = ln();
      B(() => j(_e, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(re, _e);
    }, Y = (re) => {
      var _e = ln("The grid now matches your rules.");
      x(re, _e);
    }, ee = (re) => {
      var _e = ln("This can take a few minutes. You can close this and it carries on.");
      x(re, _e);
    };
    J(C, (re) => {
      n(a)?.state === "failed" ? re(G) : n(a)?.state === "done" ? re(Y, 1) : n(i) && re(ee, 2);
    });
  }
  var ue = m(H, 2);
  {
    var Pe = (re) => {
      var _e = up(), be = f(_e);
      B(() => j(be, n(a).error)), x(re, _e);
    };
    J(ue, (re) => {
      n(a)?.state === "failed" && re(Pe);
    });
  }
  var le = m(ue, 2);
  lt(le, 21, () => n(a)?.steps ?? [], Sn, (re, _e) => {
    var be = gp(), Se = f(be), Te = f(Se), we = f(Te);
    {
      var $e = (Ce) => {
        var Ne = dp();
        x(Ce, Ne);
      }, Ae = (Ce) => {
        var Ne = fp();
        x(Ce, Ne);
      }, Oe = (Ce) => {
        var Ne = hp();
        B(() => oe(Ne, "r", n(_e).state === "running" ? 4 : 2)), x(Ce, Ne);
      };
      J(we, (Ce) => {
        n(_e).state === "done" ? Ce($e) : n(_e).state === "failed" ? Ce(Ae, 1) : Ce(Oe, -1);
      });
    }
    var te = m(Se, 2), Ee = f(te), Ye = m(Ee), Je = f(Ye), Ve = m(te, 2), Ie = f(Ve), Qe = m(Ve, 2);
    {
      var xe = (Ce) => {
        var Ne = vp(), tt = m(f(Ne), 2), Ue = f(tt);
        B(
          (He) => {
            Ne.open = n(_e).state === "failed", j(Ue, He);
          },
          [() => n(_e).log.join(`
`)]
        ), x(Ce, Ne);
      };
      J(Qe, (Ce) => {
        n(_e).log.length && Ce(xe);
      });
    }
    B(() => {
      qe(be, 1, Jo(n(_e).state), "svelte-1xjbga"), j(Ee, r[n(_e).name] ?? n(_e).name), j(Je, `, ${n(_e).state ?? ""}`), j(Ie, n(_e).seconds === null ? "" : n(_e).seconds + " s");
    }), x(re, be);
  });
  var ge = m(le, 2);
  {
    var Z = (re) => {
      var _e = pp(), be = m(f(_e), 6), Se = f(be);
      B(() => j(Se, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(re, _e);
    };
    J(ge, (re) => {
      n(u) && re(Z);
    });
  }
  var Le = m(ge, 2), pe = f(Le), ce = f(pe), ke = m(pe, 2);
  Ci(ke), gn(R, (re) => y(l, re), () => n(l)), B(() => {
    w.disabled = n(i), j(p, n(i) ? "Applying…" : "Apply to grid"), j(z, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), X("click", w, h), It("close", R, () => y(s, !1)), X("click", R, (re) => re.target === n(l) && y(s, !1)), X("click", ke, () => y(s, !1)), x(e, v), St();
}
Ot(["click"]);
var bp = /* @__PURE__ */ P('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Jl = /* @__PURE__ */ P("<option> </option>"), wp = /* @__PURE__ */ P('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), yp = /* @__PURE__ */ P('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function xp(e, t) {
  kt(t, !0);
  let r = Q(t, "candidate", 3, null), a = Q(t, "saving", 3, !1), s = Q(t, "counts", 3, null), o = Q(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ F(() => r() ? c[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(v) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, T = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const z = `${dt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${T})`;
    return O > 0 ? `Excludes ${z} more.` : `Brings back ${z}.`;
  });
  function w(O, T) {
    const z = { ...r(), [O]: T };
    if (O === "column") {
      const N = c[T] ?? ["="];
      N.includes(z.op) || (z.op = N[0]), z.value = d.has(T) ? 0 : "";
    }
    O === "op" && T === "is null" && (z.value = null), O === "value" && d.has(z.column) && (z.value = Number(T) || 0), t.onedit(z);
  }
  var p = zn(), k = Ge(p);
  {
    var S = (O) => {
      var T = bp(), z = f(T), N = f(z), K = m(z, 2);
      B((H) => j(N, `Showing ${H ?? ""}.`), [() => Fs(r()).toLowerCase()]), X("click", K, function(...H) {
        t.onclear?.apply(this, H);
      }), x(O, T);
    }, R = (O) => {
      var T = yp(), z = f(T), N = f(z), K = f(N);
      K.value = K.__value = "exclude";
      var H = m(K);
      H.value = H.__value = "include";
      var C;
      _s(N);
      var G = m(N, 2);
      lt(G, 21, () => l, Sn, (Ae, Oe) => {
        var te = Jl(), Ee = f(te), Ye = {};
        B(() => {
          j(Ee, i[n(Oe)]), Ye !== (Ye = n(Oe)) && (te.value = (te.__value = n(Oe)) ?? "");
        }), x(Ae, te);
      });
      var Y;
      _s(G);
      var ee = m(G, 2);
      lt(ee, 21, () => n(g), Sn, (Ae, Oe) => {
        var te = Jl(), Ee = f(te), Ye = {};
        B(() => {
          j(Ee, u[n(Oe)]), Ye !== (Ye = n(Oe)) && (te.value = (te.__value = n(Oe)) ?? "");
        }), x(Ae, te);
      });
      var ue;
      _s(ee);
      var Pe = m(ee, 2);
      {
        var le = (Ae) => {
          var Oe = wp();
          B(() => Or(Oe, r().value ?? "")), X("input", Oe, (te) => w("value", te.currentTarget.value)), x(Ae, Oe);
        };
        J(Pe, (Ae) => {
          n(h) && Ae(le);
        });
      }
      var ge = m(Pe, 2), Z = f(ge);
      Z.value = Z.__value = "end";
      var Le = m(Z);
      Le.value = Le.__value = "0";
      var pe;
      _s(ge);
      var ce = m(z, 2), ke = f(ce), re = f(ke), _e = f(re), be = m(re, 2), Se = f(be), Te = m(ke, 2), we = f(Te), $e = m(Te, 2);
      B(
        (Ae, Oe, te) => {
          C !== (C = r().decision ?? "exclude") && (N.value = (N.__value = r().decision ?? "exclude") ?? "", Ja(N, r().decision ?? "exclude")), Y !== (Y = r().column) && (G.value = (G.__value = r().column) ?? "", Ja(G, r().column)), ue !== (ue = r().op) && (ee.value = (ee.__value = r().op) ?? "", Ja(ee, r().op)), pe !== (pe = Ae) && (ge.value = (ge.__value = Ae) ?? "", Ja(ge, Ae)), j(_e, n(_)), oe(be, "title", Oe), j(Se, te), Te.disabled = a(), j(we, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Gh(r()),
          () => Fs(r())
        ]
      ), X("change", N, (Ae) => w("decision", Ae.currentTarget.value)), X("change", G, (Ae) => w("column", Ae.currentTarget.value)), X("change", ee, (Ae) => w("op", Ae.currentTarget.value)), X("change", ge, (Ae) => w("at", Ae.currentTarget.value)), X("click", Te, function(...Ae) {
        t.onconfirm?.apply(this, Ae);
      }), X("click", $e, function(...Ae) {
        t.onclear?.apply(this, Ae);
      }), x(O, T);
    };
    J(k, (O) => {
      r() && t.screen.rule === !1 ? O(S) : r() && O(R, 1);
    });
  }
  x(e, p), St();
}
Ot(["click", "change", "input"]);
var kp = /* @__PURE__ */ P('<span class="svelte-aof9c2"> </span>'), Sp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Mp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Ep = /* @__PURE__ */ P('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Tp(e, t) {
  kt(t, !0);
  let r = Q(t, "rules", 19, () => []), a = Q(t, "unmatched", 3, null), s = Q(t, "busy", 3, !1);
  var o = Ep(), l = f(o), c = m(f(l));
  {
    var i = (w) => {
      var p = kp(), k = f(p);
      B(() => j(k, r().length)), x(w, p);
    };
    J(c, (w) => {
      r().length && w(i);
    });
  }
  var u = m(l, 2), d = f(u), g = m(u, 2), h = f(g);
  lt(h, 19, r, (w) => w.id, (w, p, k) => {
    var S = Sp(), R = f(S), O = f(R), T = m(R, 2), z = f(T), N = m(T, 2);
    let K;
    var H = f(N), C = m(N, 2), G = f(C), Y = m(C, 2), ee = f(Y), ue = m(ee, 2), Pe = m(ue, 2);
    B(
      (le, ge, Z) => {
        j(O, n(k) + 1), oe(T, "title", n(p).predicate), j(z, le), K = qe(N, 1, "dec svelte-aof9c2", null, K, { exclude: n(p).decision === "exclude" }), j(H, n(p).decision === "exclude" ? "Exclude" : "Keep"), j(G, `${ge ?? ""} files · ${Z ?? ""}`), ee.disabled = s() || n(k) === 0, oe(ee, "aria-label", `Move rule ${n(k) + 1} up`), ue.disabled = s() || n(k) === r().length - 1, oe(ue, "aria-label", `Move rule ${n(k) + 1} down`), Pe.disabled = s(), oe(Pe, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Fs(n(p).term),
        () => dt(n(p).paths),
        () => In(n(p).bytes)
      ]
    ), X("click", ee, () => t.onmove(n(p), n(k) - 1)), X("click", ue, () => t.onmove(n(p), n(k) + 1)), X("click", Pe, () => t.ondelete(n(p))), x(w, S);
  });
  var v = m(h, 2);
  {
    var _ = (w) => {
      var p = Mp(), k = m(f(p), 6), S = f(k);
      B((R, O) => j(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => dt(a().paths),
        () => In(a().bytes)
      ]), x(w, p);
    };
    J(v, (w) => {
      a() && w(_);
    });
  }
  B(() => j(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), St();
}
Ot(["click"]);
function Bs(e) {
  return e.k ?? e.s;
}
function pa(e) {
  const t = e.m ?? [e];
  return {
    key: Bs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Ap(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Rp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Rp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Ql(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function fo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function zp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Pp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Fc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Fc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Cp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Pp(e) + `
` + r;
}
function Lp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, g, h = null, v = !1, _ = ar) {
      (!(u === a && d === s && h === o && v === l && _ === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = v, c = _), e = i, !(a <= 0) && (r = Bo(t, e, r, a, g, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = kn(t, i, i);
      return u ? tr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[Dc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = kn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, g) => Op({ rows: t, items: e, width: a, look: s }, i, u, d, g)
  };
}
function Dc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Op({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = Dc(e, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const h = Br(e[d], t, r, a)[s - e[d].from], v = c ?? h.x + h.w / 2;
  if (g < 0 || g >= e.length) return { at: s, goal: v };
  const _ = (k) => Math.max(k.x - v, v - k.x - k.w, 0);
  return { at: Br(e[g], t, r, a).reduce(
    (k, S) => _(S) < _(k) ? S : k
  ).index, goal: v };
  function p(k) {
    return kn(e, k, k)[0];
  }
}
function Np(e, t, r, a = null) {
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
function ho({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Ip = /* @__PURE__ */ P("<b> </b>"), Fp = /* @__PURE__ */ P("<div><span> </span> <!></div>"), Dp = /* @__PURE__ */ P('<div role="presentation" aria-hidden="true"></div>');
function jp(e, t) {
  kt(t, !0);
  let r = Q(t, "months", 19, () => []), a = Q(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), c = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), i = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ F(() => Np(r(), n(g), n(l), n(d))), v = /* @__PURE__ */ F(() => n(h).rungs), _ = /* @__PURE__ */ F(() => n(c) === null || !n(v).length ? null : ho(n(h), n(c))), w = /* @__PURE__ */ F(() => {
    const G = Array.from({ length: 12 }, (Y, ee) => Wd(`2001-${String(ee + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? G.reverse() : G;
  });
  Lt(() => {
    const G = n(o)?.slice(0, 4);
    if (n(i) || !G) return;
    const Y = setTimeout(() => y(d, G, !0), s);
    return () => clearTimeout(Y);
  });
  let p = null;
  Lt(() => {
    a() || !r().length || (p = null, $t(S));
  });
  function k({ day: G, top: Y }) {
    window.scrollTo(0, Y), p = { day: G, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const G = p ? p.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, G, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Lt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), pn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (G) => Math.max(0, Math.min(n(l), G.clientY - G.currentTarget.getBoundingClientRect().top));
  function O(G) {
    G.button !== 0 || !n(v).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), y(i, !0), y(c, R(G), !0), k(ho(n(h), n(c))));
  }
  function T(G) {
    const Y = n(c);
    y(c, R(G), !0), n(i) && n(c) !== Y && k(ho(n(h), n(c)));
  }
  function z(G) {
    y(i, !1), y(c, null), G.pointerType !== "mouse" && y(u, !1);
  }
  function N() {
    n(i) || (y(u, !1), y(c, null));
  }
  var K = Dp();
  let H, C;
  lt(K, 21, () => r().length > 1 ? n(v) : [], (G) => G.year, (G, Y) => {
    const ee = /* @__PURE__ */ F(() => n(o)?.startsWith(n(Y).year));
    var ue = Fp();
    let Pe, le;
    var ge = f(ue);
    let Z;
    var Le = f(ge), pe = m(ge, 2);
    lt(pe, 17, () => n(Y).slots, Sn, (ce, ke, re) => {
      var _e = Ip();
      let be;
      Nt(_e, "", {}, { "--slot": re + 1 });
      var Se = f(_e);
      B(
        (Te) => {
          be = qe(_e, 1, "svelte-13u5rpl", null, be, Te), j(Se, n(ke) ? n(w)[re] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n(ee) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(_)?.day
          })
        ]
      ), x(ce, _e);
    }), B(
      (ce, ke) => {
        Pe = qe(ue, 1, "rung svelte-13u5rpl", null, Pe, { open: n(h).named && n(Y).year === n(d) }), le = Nt(ue, "", le, { "--y": `${n(Y).y ?? ""}px` }), Z = qe(ge, 1, "svelte-13u5rpl", null, Z, ce), j(Le, ke);
      },
      [
        () => ({
          here: n(ee),
          aim: n(_)?.day.startsWith(n(Y).year)
        }),
        () => n(Y).year.slice(2)
      ]
    ), x(G, ue);
  }), B(() => {
    H = qe(K, 1, "edge svelte-13u5rpl", null, H, { using: n(u) }), oe(K, "hidden", a()), C = Nt(K, "", C, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), It("pointerenter", K, () => y(u, !0)), X("pointerdown", K, O), X("pointermove", K, T), X("pointerup", K, z), It("pointercancel", K, z), It("pointerleave", K, N), jr(K, "clientHeight", (G) => y(l, G)), x(e, K), St();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const Bp = 1.35, qp = 1.55, Hp = 1.1, Yp = 25, Up = 15;
function Kp({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Yp : Up, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, g = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: g };
}
function $l(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = cl.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? qp : Bp));
  return r ? l.find((c) => s(r(c), r(e)) >= Hp) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const ei = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Wp(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Gp({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Vp(e, t, r, a) {
  const s = (w, p) => {
    const k = w.rows[p];
    return Br(k, w.items, w.width, w.look).map(({ index: S, x: R, w: O, dy: T }) => ({
      index: S,
      x: R,
      y: k.top + T,
      w: O,
      h: k.height - T,
      top: k.top
    }));
  }, o = kn(e.rows, ...r), l = kn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Zp(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), g = [], h = ({ x: w, w: p }) => w + p <= 0 || w >= e.width, v = (w, [p, k]) => w.top + w.height >= p && w.top <= k;
  for (const [w, p] of u) {
    if (!v(e.rows[w], r) && !v(t.rows[p], a)) continue;
    const k = s(e, w), S = s(t, p), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), T = (z, N) => z[N - z[0].index];
    for (const z of k) {
      const { index: N } = z, K = N >= R && N <= O, H = N < R ? R : O, C = K ? T(S, N) : ti(z, T(k, H), T(S, H));
      g.push({ index: N, a: z, b: C, only: K ? 0 : -1, fade: K || h(C) ? 0 : -1 });
    }
    for (const z of S) {
      const { index: N } = z;
      if (N >= R && N <= O) continue;
      const K = N < R ? R : O, H = ti(z, T(S, K), T(k, K));
      g.push({ index: N, a: H, b: z, only: 1, fade: h(H) ? 0 : 1 });
    }
  }
  const _ = (w, p, k, S, R) => {
    const [O, T] = qs(w.rows, c, i);
    for (let z = O; z <= T; z++) {
      if (S.has(z) || !v(w.rows[z], k)) continue;
      const N = Jp(w, p, S, z);
      for (const K of s(w, z)) {
        const H = N(K);
        g.push({ index: K.index, a: R < 0 ? K : H, b: R < 0 ? H : K, only: R, fade: R });
      }
    }
  };
  return _(e, t, r, u, -1), _(t, e, a, d, 1), g;
}
function qs(e, t, r) {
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
function Xp(e, t, r) {
  let [a] = qs(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Zp(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = qs(e, r, a), [i, u] = qs(t, r, a), d = [];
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
function ti(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Jp(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let v = a + h; e.rows[v] && Math.abs(v - a) < 12; v += h)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, g = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - c, top: h.top + g - c });
}
const Jr = 256, ni = Jr * Jr / 2, ma = 256, Qp = 128, $p = 64, ri = 2, e1 = 2, t1 = 5e3, n1 = 8, r1 = 16, a1 = 4, s1 = 5, ai = 1, si = [4, 4, 4, 4, 3, 2], vo = 21, o1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, l1 = 12, i1 = `#version 300 es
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
}`, c1 = `#version 300 es
#define SIDE ${Jr}.0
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
function oi(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function li(e, t, { x: r, y: a, w: s, h: o }) {
  return Cc(e, t, s, o).map(({ rest: l }) => {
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
function u1(e, t, r, a, s) {
  const o = s ? r - t * (1 + ai) : t * ai;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function d1(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, i1], [e.FRAGMENT_SHADER, c1]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function f1(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? d1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let v = 0, _ = !1, w = !1;
  a.useProgram(o);
  const p = (xe) => a.getUniformLocation(o, xe), k = p("size"), S = p("from"), R = p("to"), O = p("turn"), T = p("spread"), z = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, z);
  for (const xe of si.keys())
    a.enableVertexAttribArray(xe), a.vertexAttribDivisor(xe, 1);
  a.enable(a.BLEND);
  const N = [];
  let K = 0, H = !1, C = 0, G = 0;
  function Y() {
    for (; !w && !_ && !H && K < ri && K + N.length < ri + e1; ) {
      const xe = t.next($p);
      if (!xe.length) break;
      for (const Ce of xe) d.add(Ce);
      ue(xe);
    }
    w || K || N.length || (g.size && !_ && !G && C < n1 && (G = setTimeout(ee, t1 * 2 ** Math.min(C++, 4))), t.idle());
  }
  function ee() {
    clearTimeout(G), G = 0, H = !1;
    for (const xe of g) d.delete(xe);
    g.clear(), Y();
  }
  async function ue(xe) {
    K++;
    try {
      const Ce = await fetch("/g?s=" + xe.join("."));
      if (!Ce.ok) throw new Error(String(Ce.status));
      const Ne = new Uint8Array(await Ce.arrayBuffer()), tt = xe.filter((Ue, He) => Ne[He] === 1);
      tt.length && (N.push({ hashes: tt, data: Ne.subarray(xe.length) }), C = 0), xe.forEach((Ue, He) => Ne[He] === 1 || g.add(Ue));
    } catch {
      for (const Ce of xe) g.add(Ce);
      H = !0;
    }
    K--, !w && (N.length && ge(), Y());
  }
  const Pe = [];
  let le = 0;
  function ge() {
    !le && !w && (le = requestAnimationFrame(Z));
  }
  function Z() {
    if (le = 0, w) return;
    for (; Pe.length && a.getSyncParameter(Pe[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Pe.shift());
    const xe = performance.now() + 2;
    let Ce = !1;
    for (; N.length && !_ && Pe.length < a1 && performance.now() < xe; ) {
      const Ne = N[0], tt = v % ma;
      if (tt === 0 && !Le()) break;
      const Ue = Math.min(r1, Ne.hashes.length, ma - tt);
      a.bindTexture(c, h[Math.floor(v / ma)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        tt,
        Jr,
        Jr,
        Ue,
        l,
        Ne.data.subarray(0, Ue * ni)
      );
      for (const He of Ne.hashes.splice(0, Ue))
        u.set(He, v++), be.has(He) && (Se = !0);
      Ne.data = Ne.data.subarray(Ue * ni), Ne.hashes.length || N.shift(), Pe.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ce = !0;
    }
    _ && (N.length = 0), Ce && t.arrived(), N.length && ge(), Y();
  }
  function Le() {
    if (h.length >= Qp)
      return _ = !0, !1;
    const xe = a.createTexture();
    return a.bindTexture(c, xe), a.texStorage3D(c, 1, l, Jr, Jr, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(xe), _ = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(xe), !0);
  }
  let pe = 0, ce = 0, ke = 0, re = 0, _e = !0;
  const be = /* @__PURE__ */ new Set();
  let Se = !1, Te = "";
  function we() {
    const xe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (xe === Te && !_e) return !1;
    Te = xe;
    const { rim: Ce, ink: Ne, drops: tt, shine: Ue, dim: He } = o1[Te];
    return a.uniform1f(p("px"), re), a.uniform4fv(p("rim"), Ce), a.uniform3fv(p("shadow"), Ne), a.uniform3fv(p("drops"), tt), a.uniform1f(p("shine"), Ue), a.uniform1f(p("dim"), He), !0;
  }
  function $e(xe, Ce, Ne) {
    Ce === ce && xe === ke && Ne === re || (ce = Ce, ke = xe, re = Ne, r.width = Math.round(xe * Ne), r.height = Math.round(Ce * Ne), r.style.width = xe + "px", r.style.height = Ce + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), _e = !0);
  }
  function Ae({ rows: xe, items: Ce, width: Ne, look: tt, top: Ue, upward: He, vh: st, whole: Et, between: mt }) {
    if (w || Ne <= 0) return;
    const vt = window.devicePixelRatio || 1, ot = Math.min(st * s1, Math.ceil(Et), Math.floor(i / vt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(Ne, ot, vt), we() && (_e = !0);
    const Tt = u1(Ue, st, ce, Et, He), ut = Ue - pe < st * (He ? 2 : 0.25) && pe > 0 || pe + ce - Ue - st < st * (He ? 0.25 : 2) && pe + ce < Et;
    if (!_e && (!ut || Tt === pe)) return;
    _e = !1, pe = Tt, r.style.transform = "translateY(" + pe + "px)", be.clear(), Se = !1;
    const q = [], A = mt(pe, pe + ce);
    for (let he = A ? A[0] : 0; A && he <= A[1]; he++) {
      const { top: Me, height: je } = xe[he];
      for (const { index: Fe, x: I, w: D, dy: ne } of Br(xe[he], Ce, Ne, tt)) {
        const me = { x: I, y: Me + ne, w: D, h: je - ne };
        q.push({ index: Fe, a: me, b: me, fade: 0 });
      }
    }
    const W = Oe(q, Ce, tt, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, z), a.bufferData(a.ARRAY_BUFFER, W.data, a.STREAM_DRAW), te(W);
  }
  function Oe(xe, Ce, Ne, tt, Ue) {
    const He = re, st = [[], []];
    let Et = 0;
    const mt = (ut, q, A, W, he, Me, je) => {
      let Fe = u.get(ut.s);
      Fe === void 0 && (be.add(ut.s), Fe = u.get(q.s), ut = q);
      const I = Fe === void 0 ? 0 : Math.floor(Fe / ma), [D, ne] = oi(ut, W.w, W.h), [me, de] = W === he ? [D, ne] : oi(ut, he.w, he.h), ae = st[je ? 0 : 1][Math.max(0, Me)] ??= /* @__PURE__ */ new Map();
      let ve = ae.get(I);
      ve || ae.set(I, ve = []), ve.push(
        W.x * He,
        (W.y - tt) * He,
        W.w * He,
        W.h * He,
        he.x * He,
        (he.y - Ue) * He,
        he.w * He,
        he.h * He,
        D,
        ne,
        me,
        de,
        Fe === void 0 ? -1 : Fe % ma,
        (Me < 0 ? 3 : 5) * He,
        Me,
        je,
        A[0],
        A[1],
        A[2],
        Math.min(W.shown ?? W.h, W.h) * He,
        Math.min(he.shown ?? he.h, he.h) * He
      ), Et++;
    };
    for (const { index: ut, a: q, b: A, fade: W } of xe) {
      const he = Ce[ut], Me = u.has(he.s) ? [0, 0, 0] : t.colour(he);
      if (!Me) {
        be.add(he.s);
        continue;
      }
      const je = qo(Ne, he);
      if (mt(he, he, Me, q, A, je.length ? 0 : -1, W), !je.length) continue;
      const Fe = li(Ne, je.length, q), I = q === A ? Fe : li(Ne, je.length, A);
      je.forEach((D, ne) => mt(D, he, Me, Fe[ne], I[ne], ne + 1, W));
    }
    for (const ut of st) ut.reverse();
    const vt = new Float32Array(Et * vo);
    let ot = 0;
    for (const ut of st.flat())
      for (const q of ut?.values() ?? [])
        vt.set(q, ot), ot += q.length;
    const Tt = st.map(
      (ut) => ut.filter(Boolean).map(
        (q) => [...q].map(([A, W]) => ({ texture: A, floats: W.length }))
      )
    );
    return { data: vt, passes: Tt };
  }
  function te({ passes: xe }) {
    let Ce = 0;
    for (const Ne of xe)
      for (const tt of Ne) {
        Ne.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(T, l1 * re), Ee(Ce, tt.reduce((Ue, { floats: He }) => Ue + He, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(T, 0);
        for (const { texture: Ue, floats: He } of tt)
          a.bindTexture(c, h[Ue] ?? null), Ee(Ce, He), Ce += He;
      }
  }
  function Ee(xe, Ce) {
    let Ne = xe * 4;
    si.forEach((tt, Ue) => {
      a.vertexAttribPointer(Ue, tt, a.FLOAT, !1, vo * 4, Ne), Ne += tt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ce / vo);
  }
  const Ye = a.createBuffer();
  let Je = null;
  function Ve(xe, Ce, Ne, { width: tt, top: Ue, vh: He }) {
    if (w) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(tt, Math.max(ce, He), st), (Ue < pe || Ue + He > pe + ce) && (pe = Ue < pe ? Ue : Ue + He - ce, r.style.transform = "translateY(" + pe + "px)"), we(), _e = !0, a.bindBuffer(a.ARRAY_BUFFER, Ye), (Je?.near !== xe.near || Se) && (be.clear(), Se = !1, Je = { near: xe.near, set: Oe(xe.near, xe.items, xe.look, ...xe.down) }, a.bufferData(a.ARRAY_BUFFER, Je.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ce[0] + Ue - pe) * st), a.uniform1f(R, (Ce[1] + Ue - pe) * st), a.uniform1f(O, Ne), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ce - Ue - He) * st), r.width, Math.ceil(He * st) + 1), te(Je.set), a.disable(a.SCISSOR_TEST);
  }
  function Ie() {
    Je = null, a.uniform1f(S, 0), a.uniform1f(O, 0), _e = !0;
  }
  function Qe() {
    w = !0, clearTimeout(G), cancelAnimationFrame(le), N.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (Qe(), t.lost());
  }), e.prepend(r), {
    paint: Ae,
    glide: Ve,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: Ie,
    /** Whether a photograph's picture is here to draw. */
    has: (xe) => u.has(xe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (xe) => d.has(xe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, H ? ee() : Y();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      _e = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Se && (_e = !0), Se;
    },
    destroy() {
      Qe(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const ii = 2500, h1 = 6e4, ci = 2, v1 = 200, ui = 0.5, g1 = 2, p1 = 2, m1 = 3e3, _1 = 4, di = 1, go = 2, fi = 4, b1 = 3e7, po = 1.2, mo = 110, w1 = 40, y1 = 2200, hi = 120, x1 = 450, k1 = 4, An = /* @__PURE__ */ new WeakMap();
function S1(e) {
  return An.get(e).photo.getBoundingClientRect();
}
function M1(e) {
  const { cards: t } = An.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function E1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, g = 0, h = r.look ?? "plain", v = r.order ?? null, _ = r.beside ?? !1, w = r.tall ?? ar, p = ka(w), k = 0, S = null, R = null, O = null, T = null, z = !1, N = !1, K = 0, H = 0, C = 0, G = r.onState || (() => {
  }), Y = !0, ee = 0, ue = !1, Pe = !1, le = !1;
  function ge(b) {
    if (K <= 0) return;
    const E = s.length, L = ye ? ye.began : p;
    if (g = Bo(s, a, g, K, b, h, v, _, L), s.length > E) {
      const U = s[s.length - 1];
      k = U.top + U.height + Yt;
      for (const V of s.slice(E)) o.push(...io(V, a, K, h));
    }
    Le();
  }
  function Z() {
    if (R === null || z || K <= 0 || g >= R) return 0;
    const b = s.length ? g / s.length : Math.max(1, K / p), E = s.length ? k / s.length : p + Yt, L = Math.round((R - g) / b * E);
    return Math.max(0, Math.min(L, b1 - k));
  }
  function Le() {
    e.style.height = k + Z() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function pe() {
    return window.scrollY - e.offsetTop;
  }
  function ce(b) {
    for (const V of [i, c])
      for (let fe = V.length - 1; fe >= 0; fe--)
        if (V[fe].classList.contains("stacked") === b) return V.splice(fe, 1)[0];
    const E = document.createElement("div");
    E.className = b ? "tile stacked" : "tile", E.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => E.classList.add("loaded")), U.addEventListener("error", () => E.classList.add("missing")), L.appendChild(U), E.appendChild(L), An.set(E, { img: U, photo: L, cards: [], frames: [], sharp: null, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function ke(b, E, L = !1) {
    const U = An.get(E);
    for (const V of [U.img, ...U.cards.map((fe) => fe.firstChild)])
      V.complete || V.removeAttribute("src");
    if (Oe(U), U.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(b), U.kept = L && !E.contains(document.activeElement), U.kept) {
      i.push(E);
      return;
    }
    E.remove(), c.push(E);
  }
  function re(b) {
    const E = An.get(b);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((U) => U.firstChild.complete) && b.classList.add("dealt");
  }
  function _e(b, E) {
    const L = An.get(b);
    for (; L.cards.length < E; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        U.classList.add("in"), re(b);
      }), V.addEventListener("error", () => re(b)), U.appendChild(V), b.insertBefore(U, b.firstChild), U.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(U);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function be(b, E, L, U, V) {
    const fe = An.get(b);
    L.length && _e(b, L.length), b.classList.remove("dealt"), fe.frames = L, fe.w = U, fe.h = V;
    for (const Re of fe.cards)
      Re.hidden || (Re.hidden = !0, Re.className = "print");
    fe.tally && (fe.tally.firstChild.data = String(E.n));
  }
  function Se(b, E) {
    const L = Cc(h, b.frames.length, b.w, b.h);
    b.frames.forEach((U, V) => {
      const fe = b.cards[V];
      fe.dataset.id = String(U.id), fe.className = E ? "print" : "print prompt", fe.style.setProperty("--rest", te(L[V].rest)), fe.style.setProperty("--open", te(L[V].open)), fe.hidden = !1, fe.firstChild.src = "/t/" + U.s + ".webp";
    });
  }
  const Te = /* @__PURE__ */ new Set();
  let we = 0;
  function $e(b = pe()) {
    if (!r.sharp || !Y || ye || Ie >= po) return;
    const E = window.innerHeight, L = [];
    for (const [U, V] of l) {
      const fe = An.get(V), Re = a[U];
      if (!fe.sharp && (Te.has(Re.s) || !gv(Re, fe.w, fe.h, devicePixelRatio))) continue;
      const nt = Math.abs(fe.y + fe.h / 2 - b - E / 2) - fe.h / 2;
      fe.sharp && nt > E * 1.5 ? Oe(fe) : !fe.sharp && nt < E && L.push({ el: V, item: Re, away: nt });
    }
    L.sort((U, V) => U.away - V.away);
    for (const { el: U, item: V } of L.slice(0, k1 - we)) Ae(An.get(U), V.s);
  }
  async function Ae(b, E) {
    const L = new Image();
    b.sharp = L, L.alt = "", L.draggable = !1, L.src = "/d/" + E + ".webp", we++;
    try {
      await L.decode(), b.sharp === L && b.img.after(L);
    } catch {
      b.sharp === L && (b.sharp = null, Te.add(E));
    }
    we--, $e();
  }
  function Oe(b) {
    b.sharp && (b.sharp.remove(), b.sharp.complete || b.sharp.removeAttribute("src"), b.sharp = null);
  }
  const te = ({ y: b, s: E }) => `translateY(${b.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Ee = 0;
  function Ye(b = pe()) {
    if (clearTimeout(Ee), Ee = 0, h === "plain" || !Y) return;
    const E = window.innerHeight, L = b - E / 2, U = kn(s, L, L + E * 2);
    if (U)
      for (let V = s[U[0]].from; V < s[U[1]].to; V++) {
        const fe = An.get(l.get(V));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const Re = l.get(V).classList.contains("backed");
        Se(fe, Ie === 0 && !fe.kept && !Re && ut.has(V));
      }
  }
  let Je = 0, Ve = 0, Ie = 0;
  function Qe(b) {
    Ie < po ? (Ye(b), $e(b)) : (clearTimeout(Ee), Ee = setTimeout(() => {
      Ie = 0, Ye(), $e();
    }, mo));
  }
  function xe(b, E, L, U, V, fe) {
    let Re = l.get(b);
    const nt = a[b];
    if (!Re) {
      const rt = qo(h, nt);
      Re = ce(rt.length > 0), Re.dataset.index = String(b);
      const ct = An.get(Re).img;
      be(Re, nt, rt, U, V), ct.fetchPriority = fe ? "high" : "low", Re.classList.remove("loaded", "missing"), ct.src = "/t/" + nt.s + ".webp";
      const Dt = d?.has(nt.s) ?? !1;
      Re.classList.toggle("backed", Dt), Dt || u.push(b), r.fill && r.fill(Re, nt), Re.isConnected || e.appendChild(Re), l.set(b, Re);
    }
    An.get(Re).y = L, Re.style.width = U + "px", Re.style.height = V + "px", Re.style.transform = "translate(" + E + "px," + L + "px)";
  }
  function Ce(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function Ne(b, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (An.get(b).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function tt() {
    C = 0;
    const b = performance.now() + _1, E = [];
    for (const U of u) {
      const V = l.get(U);
      V && !V.classList.contains("loaded") && E.push(U);
    }
    E.sort((U, V) => Number(ut.has(V)) - Number(ut.has(U)));
    let L = 0;
    for (; L < E.length && performance.now() < b; ) {
      const U = E[L++];
      Ne(l.get(U), a[U]);
    }
    u.length = 0;
    for (const U of E.slice(L)) u.push(U);
    u.length && (C = requestAnimationFrame(tt));
  }
  const Ue = /* @__PURE__ */ new Map(), He = [];
  let st = "";
  function Et(b, E) {
    const L = o.length ? kn(o, b - E, b + E * 2) : null, U = L ? L.join() : "";
    if (U !== st) {
      st = U;
      for (const [V, fe] of Ue)
        L && V >= L[0] && V <= L[1] || (Ue.delete(V), fe.remove(), He.push(fe));
      for (let V = L?.[0] ?? 0; L && V <= L[1]; V++) {
        if (Ue.has(V)) continue;
        const fe = o[V], Re = He.pop() ?? r.makeHead();
        Re.dataset.head = String(V), mt(Re, fe), e.appendChild(Re), Ue.set(V, Re);
      }
    }
  }
  function mt(b, E) {
    b.style.width = E.w + "px", b.style.height = E.height + "px", b.style.transform = "translate(" + E.x + "px," + E.top + "px)", r.fillHead(b, E, ot(E.at));
  }
  function vt() {
    for (const b of Ue.values())
      b.remove(), He.push(b);
    Ue.clear(), o.length = 0, st = "";
  }
  function ot(b) {
    const E = tr(a, b, v);
    let L = b + 1;
    for (; L < a.length && tr(a, L, v) === E; ) L++;
    return a.slice(b, L);
  }
  let Tt = 0;
  const ut = /* @__PURE__ */ new Set();
  let q = 0, A = 0;
  function W(b, E, L) {
    cancelAnimationFrame(q), q = 0;
    const U = L || !d ? 1 / 0 : performance.now() + p1, V = s[b[0]].from, fe = s[b[1]].to, Re = [];
    for (const Rt of l.keys()) (Rt < V || Rt >= fe) && Re.push(Rt);
    const nt = [];
    for (let Rt = b[0]; Rt <= b[1]; Rt++) nt.push(Rt);
    const rt = window.innerHeight, ct = (Rt) => Rt.top < E + rt && Rt.top + Rt.height > E, Dt = (Rt) => ct(Rt) ? 0 : Rt.top < E === ue ? 1 : 2;
    nt.sort((Rt, rn) => Dt(s[Rt]) - Dt(s[rn]) || (ue ? rn - Rt : Rt - rn)), ut.clear();
    for (const Rt of nt) {
      if (!ct(s[Rt])) break;
      for (let rn = s[Rt].from; rn < s[Rt].to; rn++) ut.add(rn);
    }
    let Dn = !1, qa = 0;
    const Ur = !je(E, rt);
    for (const Rt of nt) {
      const rn = s[Rt];
      if (!(l.has(rn.from) && l.has(rn.to - 1))) {
        if (!(Ur && ct(rn)) && U < 1 / 0 && (Dn = qa++ >= g1 || performance.now() > U))
          break;
        for (let vs = rn.from; vs < rn.to && Re.length; vs++) {
          const Ha = Re.pop();
          ke(Ha, l.get(Ha), !0);
        }
        he(rn, ct(rn));
      }
    }
    for (const Rt of i) Rt.remove();
    for (c.push(...i.splice(0)); Re.length && !(Dn ||= performance.now() > U); ) {
      const Rt = Re.pop();
      ke(Rt, l.get(Rt));
    }
    Dn && (q = requestAnimationFrame(() => Me())), u.length && !C && (C = requestAnimationFrame(tt));
  }
  function he(b, E) {
    for (const L of Br(b, a, K, h))
      xe(L.index, L.x, b.top + L.dy, L.w, b.height - L.dy, E);
  }
  function Me(b = !1) {
    if (!Y || ye) return;
    const E = window.innerHeight, L = window.scrollY, U = L - e.offsetTop, V = performance.now();
    if (L !== Je) {
      ue = L > 0 && L < Je;
      const ct = Math.max(1, V - Ve);
      Ie += (Math.abs(L - Je) / ct - Ie) * (1 - Math.exp(-ct / w1)), Je = ee = L, Ve = V;
    } else V - Ve >= mo && (Ie = 0);
    d?.paint({
      rows: s,
      items: a,
      width: K,
      look: h,
      top: U,
      upward: ue,
      vh: E,
      whole: k,
      between: (ct, Dt) => kn(s, ct, Dt)
    }), Et(U, E);
    const fe = je(U, E), Re = fe ? ui : ue ? go : di, nt = fe ? ui : ue ? di : go, rt = kn(s, U - E * Re, U + E * (1 + nt));
    if (rt) {
      if (L !== Tt && (Tt = L, Ze = ue ? Math.max(0, s[rt[0]].from - v1) : s[rt[0]].from), clearTimeout(A), !b && Ie >= po && fe) {
        clearTimeout(Ee), A = setTimeout(Me, mo);
        return;
      }
      W(rt, U, b), Qe(U);
    }
  }
  function je(b, E) {
    const L = d && kn(s, b, b + E);
    if (!L) return !1;
    const U = s[L[0]].from, V = s[L[1]].to;
    let fe = 0;
    for (let Re = U; Re < V; Re++) d.has(a[Re].s) || fe++;
    return fe <= (V - U) * 0.1;
  }
  function Fe(b = pe()) {
    return K <= 0 || !Y ? !1 : k - (b + window.innerHeight) < ii;
  }
  function I() {
    return r.readAhead && Y && K > 0 && !z && a.length < h1;
  }
  function D() {
    I() ? de(!0) : d ? d.load() : ne();
  }
  function ne() {
    for (let b = 0; b < ci; b++) wt();
  }
  let me = Promise.resolve();
  function de(b = !1) {
    return N || z || le || (N = !0, me = ve(b)), me;
  }
  function ae(b) {
    typeof b.stacks == "number" ? (R = b.stacks, O = typeof b.total == "number" ? b.total : null, T = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function ve(b) {
    const E = H;
    let L = !1;
    G({ loading: !b, count: a.length, exhausted: z, total: R, tiles: O, stacked: T });
    try {
      do {
        const U = await r.fetchPage(S);
        if (E !== H) return;
        for (const V of U.photos) a.push(V);
        S = U.next, z = S === null, ae(U), ge(z), d?.spoil(), Me(), d?.load(), G({ loading: !b, count: a.length, exhausted: z, total: R, tiles: O, stacked: T });
      } while (!z && Fe());
    } catch (U) {
      L = !0, E === H && G({ error: String(U) });
    } finally {
      E === H && (N = !1, G({ loading: !1, count: a.length, exhausted: z, total: R, tiles: O, stacked: T }), L || D());
    }
  }
  const De = /* @__PURE__ */ new Set();
  let Xe = 0, Ze = 0;
  function at(b) {
    for (let E = 0; E < a.length; E++) {
      Ze >= a.length && (Ze = 0);
      const L = b(a[Ze]);
      if (L) return L;
      Ze++;
    }
    return null;
  }
  const Ke = () => at(({ s: b }) => De.has(b) || d?.has(b) ? null : b);
  function et(b) {
    const E = /* @__PURE__ */ new Set(), L = ({ s: fe }) => !E.has(fe) && !d.asked(fe), U = (fe) => L(fe) ? fe.s : null, V = (fe) => qo(h, fe).find(L)?.s;
    for (const fe of [U, V])
      for (let Re; E.size < b && (Re = at(fe)); ) E.add(Re);
    return [...E];
  }
  async function wt() {
    if (!r.readAhead || Xe >= ci) return;
    Xe++;
    let b = 0;
    for (let E; Y && !N && b < 3 && (E = Ke()) !== null; ) {
      De.add(E);
      try {
        await (await fetch("/t/" + E + ".webp", { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, De.delete(E), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    Xe--;
  }
  let Mt = 0;
  function zt() {
    Y && (ee = window.scrollY, !Mt && (Mt = requestAnimationFrame(() => {
      Mt = 0;
      const b = pe();
      Me(), _t && Pr(), Fe(b) && de();
    })));
  }
  let At = null;
  function Xt() {
    const b = kn(s, pe(), pe() + window.innerHeight), E = [];
    if (b)
      for (const L of s.slice(b[0], b[1] + 1))
        for (let U = L.from; U < L.to; U++)
          E.push({ id: a[U].id, at: U, offset: L.top - pe() });
    return E;
  }
  function _n() {
    if (At?.y === window.scrollY) return [At.anchor];
    const b = Xt(), E = b.filter((L) => L.offset >= e.offsetTop);
    return E.length ? E : b;
  }
  function Pt(b, E = null) {
    bn(), qt = null;
    const L = E ?? Xt();
    for (const [Re, nt] of Array.from(l)) ke(Re, nt);
    s.length = 0, vt(), u.length = 0, g = 0, k = 0, d?.spoil();
    const U = L.find((Re) => Re.offset >= e.offsetTop) ?? L[0];
    let V = At && At.y === window.scrollY ? At.anchor : U;
    if (b) {
      b();
      const Re = new Map(a.flatMap((rt, ct) => (rt.m ?? [rt]).map((Dt) => [Dt.id, ct]))), nt = L.filter((rt) => Re.has(rt.id)).map((rt) => ({ ...rt, at: Re.get(rt.id), by: Math.abs(Re.get(rt.id) - rt.at) }));
      V = nt.reduce((rt, ct) => ct.by < rt.by ? ct : rt, nt[0]);
    }
    ge(z);
    const fe = V && s.find((Re) => Re.to > V.at);
    fe && window.scrollY > 0 ? (window.scrollTo(0, fe.top + e.offsetTop - V.offset), At = { anchor: V, y: window.scrollY }) : At = null, Me(!0), r.laid?.(), Fe() && de();
  }
  let ye = null, qt = null;
  const jt = () => Y && d !== null && je(pe(), window.innerHeight);
  function ie(b, E) {
    const L = b.rows.find((U) => U.to > E.at) ?? b.rows[b.rows.length - 1];
    return b.middle = E.at < 0 ? 0 : L.top + L.height / 2, b;
  }
  function Be(b) {
    const E = -Zt(b), L = kn(b.rows, E, E + window.innerHeight) ?? [0, 0], { from: U } = b.rows[L[0]], { to: V } = b.rows[L[1]];
    return (fe) => Xp(We(fe).rows, U, V);
  }
  function We(b) {
    let E = ye.views.get(b);
    if (E) return E;
    E = b === ye.began ? { rows: s, packed: g } : { rows: [] }, E.packed ??= Bo(E.rows, a, 0, K, z, h, v, _, b);
    const L = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: b, items: a, width: K, look: h, whole: L.top + L.height + Yt }), ye.views.set(b, ie(E, ye.anchor)), E;
  }
  function gt() {
    const b = window.scrollY;
    if (!ye && qt?.y === b) return qt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [L] = kn(s, pe() + E, pe() + E), U = (fe) => Math.abs(fe.x + fe.w / 2 - K / 2), { index: V } = Br(s[L], a, K, h).reduce((fe, Re) => U(Re) < U(fe) ? Re : fe);
    return { at: V, y: s[L].top + s[L].height / 2 - pe() };
  }
  function Wt(b) {
    const E = performance.now();
    if (!ye) {
      const L = gt(), U = e.offsetTop;
      ye = {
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
        head: U,
        foot: document.documentElement.scrollHeight - U - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(zr)
      }, ye.a = We(p), clearTimeout(A), clearTimeout(Ee), cancelAnimationFrame(q);
    }
    ye.dragged = E - ye.since < hi, ye.since = E, w = b, p = ka(b);
  }
  const Zt = (b) => Gp({
    middle: b.middle,
    y: ye.anchor.y,
    whole: b.whole,
    head: ye.head,
    foot: z ? ye.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Vn(b) {
    const E = ye.dragged && b - ye.since < hi;
    let L = E ? w : p;
    if (ye.b && !E) {
      const { a: { size: U }, b: { size: V } } = ye;
      if (L > Math.min(U, V) && L < Math.max(U, V)) {
        const fe = Be(ye.a);
        L = ei(fe(p), fe(U), fe(V)) < 0.5 ? U : V;
      }
    }
    for (Object.assign(ye, Kp(ye, L, Math.min(40, b - ye.then), E), { then: b }); ; ) {
      if (!ye.b) {
        const { size: V, a: fe } = ye;
        if (V === fe.size) return 0;
        const Re = V > fe.size ? Math.max(V, L) : Math.min(V, L), nt = $l(fe.size, Re, E ? Be(fe) : null);
        if (nt === null) return 0;
        ye.b = We(nt);
      }
      const U = ei(ye.size, ye.a.size, ye.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (ye.a = ye.b), ye.b = null;
    }
  }
  function zr() {
    const b = performance.now(), E = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - ye.y) > E) {
      ye.anchor = gt();
      for (const Dt of ye.views.values()) ie(Dt, ye.anchor);
      ye.near = ye.ahead = null;
    } else L !== ye.y && (ye.anchor = { ...ye.anchor, y: ye.anchor.y - (L - ye.y) });
    ye.y = L;
    const U = Vn(b), { a: V } = ye, fe = ye.b ?? V, Re = [V, fe].map(Zt), nt = (Dt) => Dt?.a === V && Dt.b === fe && Dt.spans.every(([Dn, qa], Ur) => -Re[Ur] >= Dn && E - Re[Ur] <= qa);
    nt(ye.near) ? ye.b && qr(E) : (ye.near = nt(ye.ahead) ? ye.ahead : la(V, fe, E), ye.ahead = null, ia());
    const { near: rt } = ye, ct = L - ye.head;
    e.classList.add("zooming"), d.glide(rt, Re.map((Dt, Dn) => Dt + rt.down[Dn]), U, { width: K, top: ct, vh: E }), fn(Re, U, ct), !ye.b && ye.size === p && b - ye.since > x1 ? Cn() : ye.frame = requestAnimationFrame(zr);
  }
  function la(b, E, L) {
    const U = L * 0.4, V = [b, E].map(Zt).map((nt) => [-nt - U, L - nt + U]), fe = Vp(b, E, V[0], V[1]), Re = dn(E, 1, fe);
    return b !== E && Re.push(...dn(b, 0, fe)), { a: b, b: E, near: fe, items: a, look: h, down: V.map(([nt]) => nt), spans: V, signs: Re };
  }
  function qr(b) {
    if (ye.ahead) return;
    const { a: E, b: L } = ye, U = L.size > E.size ? 1 / 0 : 0;
    let V = !1;
    const fe = Be(L), Re = $l(L.size, U, (nt) => ye.views.has(nt) ? fe(nt) : V ? U : (V = !0, fe(nt)));
    Re !== null && !V && (ye.ahead = la(L, We(Re), b));
  }
  function ia() {
    for (const { el: b } of ye.signs) b.remove();
    ye.signs = ye.near.signs, e.append(...ye.signs.map(({ el: b }) => b));
  }
  function dn(b, E, L) {
    const U = /* @__PURE__ */ new Map();
    for (const rt of L)
      (E ? rt.only >= 0 : rt.only < 0) && U.set(rt.index, rt);
    const V = [];
    if (!U.size) return V;
    const fe = Math.max(...U.keys()), Re = Math.min(...U.keys()), nt = b.rows.filter((rt) => rt.to > Re && rt.from <= fe);
    for (const rt of nt.flatMap((ct) => io(ct, a, K, h))) {
      const ct = U.get(rt.at);
      if (!ct) continue;
      const Dt = r.makeHead();
      Dt.classList.add("adrift"), mt(Dt, rt);
      const Dn = E ? ct.b : ct.a;
      V.push({ el: Dt, box: ct, right: rt.x - Dn.x, down: rt.top - Dn.top });
    }
    return V;
  }
  function fn(b, E, L) {
    for (const { el: U, box: V, right: fe, down: Re } of ye.signs) {
      const nt = V.a.top + b[0], rt = V.a.x + (V.b.x - V.a.x) * E + fe, ct = nt + (V.b.top + b[1] - nt) * E + Re + L;
      U.style.transform = "translate(" + rt.toFixed(2) + "px," + ct.toFixed(2) + "px)", V.only && (U.style.opacity = Wp(V.only, E).toFixed(3));
    }
  }
  function bn() {
    if (ye) {
      cancelAnimationFrame(ye.frame);
      for (const { el: b } of ye.signs) b.remove();
      ye = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Cn() {
    const { a: b, anchor: E } = ye, L = Math.round(ye.head - Zt(b));
    if (bn(), b.rows !== s) {
      for (const [U, V] of Array.from(l)) ke(U, V);
      vt(), u.length = 0, s.length = 0;
      for (const U of b.rows) {
        s.push(U);
        for (const V of io(U, a, K, h)) o.push(V);
      }
      g = b.packed, k = b.whole, ge(z);
    }
    if (At = null, !Y) {
      ee = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), Je = ee = window.scrollY, Ve = performance.now(), Ie = 0, qt = { anchor: E, y: window.scrollY }, Me(), r.laid?.(), Fe() && de();
  }
  function sr() {
    ye && (ye.a = We(p), Cn());
  }
  async function Oa() {
    const b = ++H;
    N = !0, G({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const nt = kn(s, pe(), pe() + window.innerHeight * (1 + go));
      return nt ? s[nt[1]].to : 0;
    }, L = [], U = /* @__PURE__ */ new Map(), V = () => {
      if (!le || window.scrollY <= 0) return L.length >= E();
      const nt = _n(), rt = nt.filter((ct) => U.has(ct.id)).map((ct) => U.get(ct.id));
      return rt.length * 2 > nt.length && L.length >= Math.max(...rt) + 2 * Xt().length;
    };
    let fe = null, Re = !1;
    try {
      do {
        const rt = await r.fetchPage(fe);
        if (b !== H) return;
        for (const ct of rt.photos) {
          if (le) for (const Dt of ct.m ?? [ct]) U.set(Dt.id, L.length);
          L.push(ct);
        }
        fe = rt.next, ae(rt);
      } while (fe !== null && !V());
      const nt = le ? _n() : null;
      le = !1, N = !1, S = fe, z = fe === null, Pt(() => {
        a.length = 0;
        for (const rt of L) a.push(rt);
      }, nt);
    } catch (nt) {
      Re = !0, b === H && G({ error: String(nt) });
    } finally {
      b === H && (Re && (N = !1), G({ loading: !1, count: a.length, exhausted: z, total: R, tiles: O, stacked: T }), Re || D());
    }
  }
  function ca() {
    if (!Y) return;
    const b = e.clientWidth;
    b === K || b <= 0 || (K = b, Pt());
  }
  let Xn = !1, _t = null, Fn = 0, Ln = null, ua = !1;
  function Hr(b, E) {
    const L = e.getBoundingClientRect();
    return { x: b - L.left, y: E - L.top };
  }
  function Na(b) {
    Ln || (Ln = document.createElement("div"), Ln.className = "marquee", e.appendChild(Ln)), Ln.hidden = !1, Ln.style.width = b.right - b.left + "px", Ln.style.height = b.bottom - b.top + "px", Ln.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Pr() {
    if (!_t) return;
    const { x: b, y: E } = Hr(_t.cx, _t.cy);
    if (!_t.live) {
      if (Math.abs(b - _t.ax) < fi && Math.abs(E - _t.ay) < fi) return;
      _t.live = !0, r.sweepStart(_t.index === null ? null : a[_t.index], _t.index);
    }
    const L = {
      left: Math.min(_t.ax, b),
      right: Math.max(_t.ax, b),
      top: Math.min(_t.ay, E),
      bottom: Math.max(_t.ay, E)
    };
    Na(L), r.sweepMove(co(s, a, K, L, h).map((U) => a[U]));
  }
  function Yr(b) {
    if (sr(), ua = !1, !Xn || b.button !== 0 || b.shiftKey) return;
    const { x: E, y: L } = Hr(b.clientX, b.clientY), V = co(s, a, K, { left: E, top: L, right: E, bottom: L }, h);
    _t = {
      ax: E,
      ay: L,
      cx: b.clientX,
      cy: b.clientY,
      index: V.length ? V[0] : null,
      live: !1
    }, window.addEventListener("pointermove", da), window.addEventListener("pointerup", or), window.addEventListener("pointercancel", or);
  }
  function da(b) {
    _t && (_t.cx = b.clientX, _t.cy = b.clientY, !Fn && (Fn = requestAnimationFrame(() => {
      Fn = 0, Pr();
    })));
  }
  function or(b) {
    if (!_t) return;
    window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), cancelAnimationFrame(Fn), Fn = 0, _t.cx = b.clientX, _t.cy = b.clientY, Pr();
    const E = _t.live;
    _t = null, Ln && (Ln.hidden = !0), E && (ua = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Yr);
  function Ia(b) {
    const E = b.target.closest(".tile");
    if (E || !d) return E;
    const { x: L, y: U } = Hr(b.clientX, b.clientY), [V] = co(s, a, K, { left: L, top: U, right: L, bottom: U }, h);
    return V === void 0 ? null : (Me(!0), l.get(V) ?? null);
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
    const L = Ia(b);
    if (!L || !e.contains(L)) return;
    const U = Number(L.dataset.index), V = a[U];
    V && r.activate && r.activate(V, b, L, U);
  }
  e.addEventListener("click", fa);
  function ds(b) {
    const E = An.get(b.target.closest(".tile"));
    for (const L of E?.cards ?? []) L.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ds);
  function fs(b) {
    const E = r.menu && Ia(b);
    if (!E) return;
    const L = Number(E.dataset.index);
    a[L] && r.menu(a[L], b, E, L);
  }
  e.addEventListener("contextmenu", fs), window.addEventListener("scroll", zt, { passive: !0 });
  let Fa = 0;
  const Da = new ResizeObserver(() => {
    clearTimeout(Fa), Fa = setTimeout(ca, 100);
  });
  Da.observe(e);
  const ja = new IntersectionObserver(
    (b) => {
      Y && b.some((E) => E.isIntersecting) && de();
    },
    { rootMargin: "0px 0px " + ii + "px 0px" }
  );
  ja.observe(t);
  let Zs = 3, Ba = 0;
  function hs() {
    !r.readAhead || Zs-- <= 0 || (d = f1(e, {
      next: (b) => Y ? et(b) : [],
      colour: Ce,
      arrived: () => {
        d.freshen() && Me();
      },
      idle: ne,
      lost: () => {
        d = null, bn(), Pt(), D(), Ba = setTimeout(() => {
          hs(), D();
        }, m1);
      }
    }));
  }
  return K = e.clientWidth, de(), hs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, E = !1) {
      H++, bn(), v = b, _ = E, N = !1, le = !1;
      for (const [L, U] of Array.from(l)) ke(L, U);
      a.length = 0, s.length = 0, vt(), u.length = 0, g = 0, k = 0, At = qt = null, S = null, R = null, O = null, T = null, z = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), Me(), de();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const E = typeof b == "number" ? b : null;
      E !== R && (R = E, Le(), G({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, E] of Ue) r.fillHead(E, o[b], ot(o[b].at));
      if (r.fill)
        for (const [b, E] of l) r.fill(E, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, E = w, L = v, U = _) {
      const V = b === h && L === v && U === _;
      if (!(V && E === w)) {
        if (V && (ye || jt())) {
          Wt(E);
          return;
        }
        h = b, w = E, p = ka(E), v = L, _ = U, K = e.clientWidth, Pt(), D();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== Y && (Y = b, sr(), clearTimeout(Ee), b && (window.scrollTo(0, ee), ca(), Me(!0), Pe ? this.refresh() : Fe() ? de() : D()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Pe = !Y, Pe ? Promise.resolve() : (me = Oa(), me);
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
      const E = (U) => U.id === b || U.m?.some((V) => V.id === b);
      let L = 0;
      for (; ; ) {
        for (; L < a.length; L++) if (E(a[L])) return L;
        if (z) return -1;
        const U = a.length;
        if (await de(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      ye && (sr(), Me(!0));
      const E = l.get(b);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), y1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (sr(); b >= g && !z; ) {
        const V = g;
        if (await de(), g === V) break;
      }
      const E = s.find((V) => V.to > b);
      if (!E) return null;
      const L = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - L)), Me(!0);
      const U = l.get(b);
      return U ? { item: a[b], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: sr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Xn = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const E = H, L = tr(a, b, v);
      let U = b;
      for (; U > 0 && tr(a, U - 1, v) === L; ) U--;
      for (; ; ) {
        const V = ot(U), fe = a.length;
        if (z || U + V.length < fe - Xs) return { from: U, day: L, items: V };
        if (await de(), E !== H || a.length === fe) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, E) {
      return a.slice(Math.min(b, E), Math.max(b, E) + 1);
    },
    destroy() {
      H++, Y = !1, e.removeEventListener("click", fa), e.removeEventListener("pointerover", ds), e.removeEventListener("contextmenu", fs), clearTimeout(Ee), e.removeEventListener("pointerdown", Yr), window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), window.removeEventListener("scroll", zt), Da.disconnect(), ja.disconnect(), clearTimeout(Fa), clearTimeout(A), clearTimeout(Ba), cancelAnimationFrame(q), cancelAnimationFrame(C), bn(), d?.destroy(), cancelAnimationFrame(Fn), Ln?.remove();
    }
  };
}
var T1 = /* @__PURE__ */ P('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function vi(e, t) {
  kt(t, !0);
  let r = Q(t, "key", 3, ""), a = Q(t, "grouped", 3, ""), s = Q(t, "total", 3, null), o = Q(t, "triage", 3, !1), l = Q(t, "look", 3, "plain"), c = Q(t, "tall", 3, ar), i = Q(t, "active", 3, !0), u = Q(t, "dated", 3, null), d = Q(t, "dates", 3, "above"), g = Q(t, "excludedDirs", 19, () => []), h = Q(t, "selecting", 3, !1), v = Q(t, "selectedKeys", 19, () => []), _ = Q(t, "onActivate", 3, () => {
  }), w = Q(t, "onMenu", 3, null), p = Q(t, "onDay", 3, () => {
  }), k = Q(t, "onOverride", 3, async () => null), S = Q(t, "onExcludeFolder", 3, () => {
  }), R = Q(t, "onState", 3, () => {
  }), O = Q(t, "onSweepStart", 3, () => {
  }), T = Q(t, "onSweepMove", 3, () => {
  }), z = Q(t, "onSweepEnd", 3, () => {
  }), N = /* @__PURE__ */ $(null), K = /* @__PURE__ */ $(null), H = /* @__PURE__ */ $(null), C = null, G = "", Y = "";
  const ee = /* @__PURE__ */ F(() => new Set(v())), ue = { null: "exclude", exclude: "include", include: "clear" };
  function Pe(I) {
    const D = I.toLowerCase().startsWith(Ra.toLowerCase()) ? I.slice(Ra.length + 1) : I;
    return D.length > 64 ? "…" + D.slice(-64) : D;
  }
  function le(I) {
    const D = document.createElement("div");
    D.className = "tile-path", I.appendChild(D);
    const ne = document.createElement("button");
    ne.className = "chip", ne.type = "button", I.appendChild(ne);
    const me = document.createElement("button");
    me.className = "dirchip", me.type = "button", me.textContent = "Exclude folder", I.appendChild(me);
  }
  function ge(I, D) {
    const ne = I.querySelector(".tile-path");
    ne && (ne.textContent = D.p ? Pe(D.p) : "");
    const me = I.querySelector(".dirchip");
    if (me) {
      const ae = kc(D.p ?? ""), ve = ae !== "" && ll(g(), ae);
      me.hidden = ae === "", me.disabled = ve, me.dataset.state = ve ? "exclude" : "none", me.title = ve ? `Already excluded: ${ae}` : `Exclude everything in ${ae}, subfolders too`;
    }
    const de = I.querySelector(".chip");
    de && (de.dataset.state = D.o || "none", de.textContent = D.o === "exclude" ? "Excluded" : D.o === "include" ? "Kept" : "Exclude this file", de.title = D.o === "exclude" ? "You excluded this file. Click to keep it" : D.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const Z = /* @__PURE__ */ F(() => d() === "off" ? null : u()), Le = /* @__PURE__ */ F(() => d() === "beside"), pe = Lp();
  let ce = !0, ke = !1;
  function re() {
    if (ce && n(N).clientWidth > 0) {
      const I = ka(c());
      pe.update(C.itemsBetween(0, 1 / 0), n(N).clientWidth, l(), ke, n(Z), n(Le), I), ce = !1;
    }
    return pe;
  }
  const _e = (I) => i() ? re().dayAt(I) : void 0;
  let be = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Se() {
    ce = !0, n(Z) && requestIdleCallback(() => {
      n(N) && n(Z) && y(be, re() && ke ? pe.months() : []);
    });
  }
  let Te = null;
  function we(I) {
    const D = I.target.closest(".tile");
    if (!D || I.ctrlKey || I.altKey || I.metaKey) return;
    const ne = Number(D.dataset.index);
    if (I.key === "Tab" && I.shiftKey) {
      n(H).tabIndex = -1, setTimeout(() => n(H).tabIndex = 0);
      return;
    }
    if (I.key === "Enter" || I.key === " " && h()) {
      I.preventDefault(), I.repeat || _()(C.at(ne).item, D, ne, I.shiftKey);
      return;
    }
    const me = re().step(ne, I.key, window.innerHeight - n(N).offsetTop, Te);
    me && (I.preventDefault(), Te = me.goal, me.at !== ne && $e(me.at));
  }
  async function $e(I) {
    Ae(I), C.at(I).tile || await C.walkTo(I), C.focus(I);
  }
  function Ae(I) {
    const { top: D, height: ne, lead: me } = pe.rowOf(I), de = D - me, ae = ne + me, ve = h() ? 78 : 14, De = de + ae + n(N).offsetTop + ve - window.innerHeight;
    window.scrollY > de ? window.scrollTo(0, de) : window.scrollY < De && window.scrollTo(0, De);
  }
  function Oe() {
    C.finishZoom();
    const I = re().firstBelow(window.scrollY);
    I >= 0 && $e(I);
  }
  function te(I) {
    const D = I.target.closest(".tile"), ne = D && C.at(Number(D.dataset.index)).item;
    if (!ne) return;
    const me = ne.d ? Mr(ne.d) : "No date";
    D.setAttribute("role", "button"), D.setAttribute("aria-label", ne.n > 1 ? `${me}, stack of ${ne.n}` : me);
  }
  function Ee() {
    n(H).tabIndex = 0, n(H).addEventListener("focus", Oe), n(N).addEventListener("keydown", we), n(N).addEventListener("pointerdown", () => Te = null), n(N).addEventListener("focusin", te);
  }
  function Ye(I) {
    const D = document.createElement("span");
    D.className = "tick", I.appendChild(D);
  }
  function Je(I, D) {
    I.dataset.selected = n(ee).has(Bs(D)) ? "on" : "off";
  }
  function Ve() {
    const I = document.createElement("div");
    I.className = "day", I.setAttribute("role", "heading"), I.setAttribute("aria-level", "2");
    const D = document.createElement("button");
    D.type = "button", D.className = "day-name", D.tabIndex = -1;
    const ne = document.createElement("button");
    return ne.type = "button", ne.className = "day-all", ne.tabIndex = -1, I.append(D, ne), I;
  }
  function Ie(I, D, ne, me) {
    const de = Gd(D, ne);
    I.replaceChildren(...["date", "weekday", "month", "year"].map((ae) => {
      const ve = document.createElement("span");
      return ve.className = ae, ve.textContent = de[ae], ve;
    })), I.classList.toggle("first", ne), I.classList.toggle("leads", me);
  }
  function Qe(I, { day: D, month: ne, w: me, beside: de, leads: ae }, ve) {
    I.classList.toggle("beside", de === !0);
    const [De, Xe] = I.children;
    de ? Ie(De, D, ne, ae) : De.replaceChildren(...Vd(D, ne, me).flatMap(([et, wt], Mt) => {
      const zt = document.createElement("strong");
      return zt.textContent = et, [Mt ? " · " : "", zt, wt && " " + wt];
    }));
    const Ze = D ? Mr(D) : "No date";
    De.title = h() || !D ? "" : `See only ${Ze}`;
    const at = h() ? ve.filter((et) => n(ee).has(Bs(et))).length : 0, Ke = at ? at === ve.length ? "all" : "some" : "none";
    Xe.dataset.state = Ke, Xe.title = Ke === "all" ? "Deselect the whole day" : "Select the whole day", Xe.setAttribute("aria-label", `Select the whole day, ${Ze}`), Xe.setAttribute("aria-pressed", Ke === "some" ? "mixed" : String(Ke === "all"));
  }
  pn(() => (C = E1(n(N), n(K), {
    fetchPage: (I) => t.fetchPage(I),
    thumbHash: bc,
    average: jf,
    readAhead: !o(),
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Ye,
    fill: o() ? ge : Je,
    look: $t(() => l()),
    tall: $t(() => c()),
    order: $t(() => n(Z)),
    beside: $t(() => n(Le)),
    makeHead: Ve,
    fillHead: Qe,
    head: ({ day: I, at: D }, ne) => {
      ne.target.closest(".day-all, .day-name") && p()(I, D);
    },
    laid: Se,
    menu: w() ? (I, D, ne, me) => {
      D.preventDefault(), w()(I, ne, me, D.clientX, D.clientY);
    } : null,
    onState: (I) => {
      ke = I.exhausted ?? ke, Se(), R()(I);
    },
    sweepStart: (I, D) => O()(I, D),
    sweepMove: (I) => T()(I),
    sweepEnd: () => z()(),
    activate: async (I, D, ne, me) => {
      if (D.target.closest(".dirchip")) {
        S()(I);
        return;
      }
      if (!D.target.closest(".chip")) {
        _()(I, ne, me, D.shiftKey);
        return;
      }
      const de = ue[I.o ?? "null"];
      I.o = await k()(I, de), ge(ne, I);
    }
  }), G = r(), Y = a(), C.setSweeping(h()), C.setActive(i()), o() || Ee(), () => C?.destroy())), Lt(() => {
    C?.setSweeping(h());
  }), Lt(() => {
    const I = r(), D = a(), ne = s(), me = i(), de = l(), ae = c(), ve = n(Z), De = n(Le);
    C && (C.setActive(me), me && (ce = !0, I !== G ? (G = I, y(be, []), C.setLook(de, ae), C.reset(ve, De)) : (C.setLook(de, ae, ve, De), D !== Y && C.regroup()), Y = D, ne !== null && C.setTotal(ne)));
  });
  function xe() {
    C?.finishZoom();
  }
  function Ce(I) {
    return C?.walkTo(I);
  }
  function Ne() {
    return C?.refresh();
  }
  function tt(I) {
    return C?.at(I);
  }
  function Ue(I) {
    C?.focus(I);
  }
  async function He(I) {
    return await C?.indexOf(I) ?? -1;
  }
  function st(I) {
    C?.flash(I);
  }
  function Et(I, D) {
    return C?.itemsBetween(I, D) ?? [];
  }
  async function mt(I) {
    return await C?.dayAround(I) ?? { from: I, day: null, items: [] };
  }
  let vt = "";
  Lt(() => {
    const I = g().join(`
`);
    !C || I === vt || (vt = I, C.refill());
  });
  let ot = null, Tt = !1;
  Lt(() => {
    const I = v(), D = h();
    !C || I === ot && D === Tt || (ot = I, Tt = D, C.refill());
  });
  var ut = {
    finishZoom: xe,
    walkTo: Ce,
    refresh: Ne,
    tileAt: tt,
    focusTile: Ue,
    indexOf: He,
    flash: st,
    itemsBetween: Et,
    dayAround: mt
  }, q = T1();
  It("resize", nn, () => ce = !0);
  var A = Ge(q);
  {
    var W = (I) => {
      {
        let D = /* @__PURE__ */ F(() => !i());
        jp(I, {
          dayAt: _e,
          get months() {
            return n(be);
          },
          get hidden() {
            return n(D);
          }
        });
      }
    };
    J(A, (I) => {
      n(Z) && I(W);
    });
  }
  var he = m(A, 2);
  gn(he, (I) => y(H, I), () => n(H));
  var Me = m(he, 2);
  let je;
  var Fe = f(Me);
  return gn(Fe, (I) => y(K, I), () => n(K)), gn(Me, (I) => y(N, I), () => n(N)), B(() => {
    oe(he, "hidden", !i()), je = qe(Me, 1, "canvas", null, je, { selecting: h() }), oe(Me, "hidden", !i());
  }), x(e, q), St(ut);
}
const jc = "photos.stack", gi = { on: !0, level: null };
function A1(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...gi };
  }
  return t === null || typeof t != "object" ? { ...gi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function R1() {
  return A1(localStorage.getItem(jc));
}
function pi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(jc, JSON.stringify(r)), r;
}
function z1(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function mi(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var P1 = /* @__PURE__ */ P('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), C1 = /* @__PURE__ */ P('<th class="num svelte-1v3p82v"> </th>'), L1 = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), O1 = /* @__PURE__ */ P('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), N1 = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), I1 = /* @__PURE__ */ P('<button type="button" class="pick svelte-1v3p82v"> </button>'), F1 = /* @__PURE__ */ P('<td class="num svelte-1v3p82v"> </td>'), D1 = /* @__PURE__ */ P('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), j1 = /* @__PURE__ */ P('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function B1(e, t) {
  kt(t, !0);
  let r = Q(t, "rows", 19, () => []), a = Q(t, "rules", 19, () => []), s = Q(t, "root", 3, null), o = Q(t, "picked", 3, null), l = Q(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function i(_) {
    const w = t.screen.id === 0 && a().find((p) => p.predicate === _.key)?.term;
    return w ? Fs(w) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : Sc(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = zn(), h = Ge(g);
  {
    var v = (_) => {
      var w = j1(), p = f(w), k = f(p), S = f(k);
      {
        var R = (H) => {
          var C = P1();
          x(H, C);
        };
        J(S, (H) => {
          n(c) && H(R);
        });
      }
      var O = m(S), T = f(O), z = m(O, 3);
      {
        var N = (H) => {
          var C = C1(), G = f(C);
          B(() => j(G, t.screen.heading[1])), x(H, C);
        };
        J(z, (H) => {
          t.screen.heading[1] && H(N);
        });
      }
      var K = m(p);
      lt(K, 21, r, Sn, (H, C, G) => {
        const Y = /* @__PURE__ */ F(() => n(u).get(n(C).key));
        var ee = D1();
        let ue;
        var Pe = f(ee);
        {
          var le = (Ae) => {
            const Oe = /* @__PURE__ */ F(() => l().has(n(C).key));
            var te = O1(), Ee = f(te);
            let Ye;
            var Je = f(Ee);
            {
              var Ve = (Ie) => {
                var Qe = L1();
                x(Ie, Qe);
              };
              J(Je, (Ie) => {
                n(Oe) && Ie(Ve);
              });
            }
            B(
              (Ie) => {
                Ye = qe(Ee, 1, "check svelte-1v3p82v", null, Ye, { on: n(Oe) }), oe(Ee, "aria-checked", n(Oe)), oe(Ee, "aria-label", `Tick ${Ie ?? ""}`);
              },
              [() => i(n(C))]
            ), X("click", Ee, (Ie) => {
              Ie.stopPropagation(), t.oncheck(n(C), G, Ie.shiftKey);
            }), x(Ae, te);
          };
          J(Pe, (Ae) => {
            n(c) && Ae(le);
          });
        }
        var ge = m(Pe), Z = f(ge), Le = f(Z);
        {
          var pe = (Ae) => {
            var Oe = N1(), te = f(Oe);
            B(() => {
              oe(Oe, "aria-label", d[n(Y)]), oe(te, "d", n(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Ae, Oe);
          };
          J(Le, (Ae) => {
            n(Y) && Ae(pe);
          });
        }
        var ce = m(Z, 2);
        {
          var ke = (Ae) => {
            var Oe = I1(), te = f(Oe);
            B(
              (Ee) => {
                oe(Oe, "aria-pressed", o() === n(C).key), j(te, Ee);
              },
              [() => i(n(C))]
            ), x(Ae, Oe);
          }, re = (Ae) => {
            var Oe = ln();
            B((te) => j(Oe, te), [() => i(n(C))]), x(Ae, Oe);
          };
          J(ce, (Ae) => {
            t.screen.sheet !== !1 ? Ae(ke) : Ae(re, -1);
          });
        }
        var _e = m(ge), be = f(_e), Se = m(_e), Te = f(Se), we = m(Se);
        {
          var $e = (Ae) => {
            var Oe = F1(), te = f(Oe);
            B(() => j(te, n(C).detail ?? "")), x(Ae, Oe);
          };
          J(we, (Ae) => {
            t.screen.heading[1] && Ae($e);
          });
        }
        B(
          (Ae, Oe) => {
            ue = qe(ee, 1, "svelte-1v3p82v", null, ue, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), qe(Z, 1, `mark ${n(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), oe(Z, "title", d[n(Y)] ?? ""), j(be, Ae), j(Te, Oe);
          },
          [() => dt(n(C).paths), () => In(n(C).bytes)]
        ), X("click", ee, () => t.onpick(n(C))), x(H, ee);
      }), B(() => j(T, t.screen.heading[0] ?? "")), x(_, w);
    };
    J(h, (_) => {
      r().length && _(v);
    });
  }
  x(e, g), St();
}
Ot(["click"]);
var q1 = /* @__PURE__ */ mn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), H1 = /* @__PURE__ */ P('<button class="menu svelte-1q6vvua"> </button>'), Y1 = /* @__PURE__ */ P('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), U1 = /* @__PURE__ */ P('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function _i(e, t) {
  kt(t, !0);
  let r = Q(t, "error", 3, !1), a = Q(t, "action", 3, null), s = Q(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  pn(() => (i(), c));
  var u = U1();
  let d;
  var g = f(u);
  {
    var h = (R) => {
      var O = q1();
      x(R, O);
    };
    J(g, (R) => {
      r() && R(h);
    });
  }
  var v = m(g, 2), _ = f(v), w = m(v, 2);
  {
    var p = (R) => {
      var O = H1(), T = f(O);
      B(() => j(T, a().label)), X("click", O, () => {
        a().run(), s()();
      }), x(R, O);
    };
    J(w, (R) => {
      a() && R(p);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var O = Y1();
      X("click", O, () => s()()), x(R, O);
    };
    J(k, (R) => {
      r() && R(S);
    });
  }
  Gt(u, (R) => Vt?.(R)), B(() => {
    d = qe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), j(_, t.text);
  }), It("pointerenter", u, c), It("pointerleave", u, i), X("focusin", u, c), X("focusout", u, i), rr(1, u, () => Is, () => ({ duration: 180 })), rr(2, u, () => Is, () => ({ duration: 120 })), x(e, u), St();
}
Ot(["focusin", "focusout", "click"]);
var K1 = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), W1 = /* @__PURE__ */ P('<button class="twisty svelte-pucy57"><!></button>'), G1 = /* @__PURE__ */ P('<span class="twisty svelte-pucy57"></span>'), V1 = /* @__PURE__ */ P('<span class="name root svelte-pucy57"> </span>'), X1 = /* @__PURE__ */ P('<button class="name svelte-pucy57"> </button>'), Z1 = /* @__PURE__ */ P('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), J1 = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Q1 = /* @__PURE__ */ P('<div class="note svelte-pucy57"> </div>'), $1 = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), em = /* @__PURE__ */ P('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), tm = /* @__PURE__ */ P('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function nm(e, t) {
  kt(t, !0);
  let r = Q(t, "version", 3, 0), a = Q(t, "excludedDirs", 19, () => []), s = Q(t, "picked", 3, null), o = Q(t, "busy", 3, !1), l = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set()));
  async function d(k) {
    y(i, new Set(n(i)).add(k), !0);
    const S = await t.onload(k), R = new Map(n(l)), O = new Set(n(u));
    S ? (R.set(k, S), O.delete(k)) : O.add(k), y(l, R, !0), y(u, O, !0), y(i, new Set([...n(i)].filter((T) => T !== k)), !0);
  }
  function g(k) {
    if (n(c).has(k)) {
      y(c, new Set([...n(c)].filter((S) => S !== k)), !0);
      return;
    }
    y(c, new Set(n(c)).add(k), !0), n(l).has(k) || d(k);
  }
  let h = -1;
  Lt(() => {
    const k = r();
    if (k !== h) {
      h = k, n(c).has(t.root) || y(c, new Set(n(c)).add(t.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const v = /* @__PURE__ */ F(() => {
    const k = [], S = (z, N, K, H, C, G) => {
      const Y = n(l).get(z), ee = n(c).has(z);
      if (k.push({
        key: z,
        name: N,
        depth: K,
        paths: H,
        bytes: C,
        deeper: G,
        expanded: ee,
        here: Y?.here ?? null,
        truncated: !!Y?.truncated,
        loading: n(i).has(z),
        failed: n(u).has(z),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ll(a(), z)
      }), !(!ee || !Y))
        for (const ue of Y.children)
          S(ue.path, ue.name, K + 1, ue.paths, ue.bytes, ue.deeper);
    }, R = n(l).get(t.root), O = R ? R.children.reduce((z, N) => z + N.paths, 0) + R.here.paths : 0, T = R ? R.children.reduce((z, N) => z + N.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, T, !0), k;
  }), _ = 8;
  var w = tm(), p = m(f(w), 2);
  lt(p, 17, () => n(v), (k) => k.key, (k, S) => {
    var R = em(), O = Ge(R);
    let T;
    var z = f(O);
    let N;
    var K = m(z, 2);
    {
      var H = (Se) => {
        var Te = W1(), we = f(Te);
        {
          var $e = (Oe) => {
            var te = ln("…");
            x(Oe, te);
          }, Ae = (Oe) => {
            var te = K1(), Ee = f(te);
            B(() => oe(Ee, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Oe, te);
          };
          J(we, (Oe) => {
            n(S).loading ? Oe($e) : Oe(Ae, -1);
          });
        }
        B(() => {
          oe(Te, "aria-expanded", n(S).expanded), oe(Te, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), oe(Te, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", Te, () => g(n(S).key)), x(Se, Te);
      }, C = (Se) => {
        var Te = G1();
        x(Se, Te);
      };
      J(K, (Se) => {
        n(S).deeper ? Se(H) : Se(C, -1);
      });
    }
    var G = m(K, 2);
    {
      var Y = (Se) => {
        var Te = V1(), we = f(Te);
        B(() => j(we, n(S).key)), x(Se, Te);
      }, ee = (Se) => {
        var Te = X1(), we = f(Te);
        B(() => {
          oe(Te, "title", `Show the kept files in ${n(S).key ?? ""}`), j(we, n(S).name);
        }), X("click", Te, () => t.onpick(n(S))), x(Se, Te);
      };
      J(G, (Se) => {
        n(S).depth === 0 ? Se(Y) : Se(ee, -1);
      });
    }
    var ue = m(G, 2), Pe = f(ue), le = m(ue, 2), ge = f(le), Z = m(le, 2), Le = f(Z);
    {
      var pe = (Se) => {
        var Te = Z1();
        B(() => {
          Te.disabled = o() || n(S).excluded, oe(Te, "aria-label", `Exclude ${n(S).name ?? ""}`), oe(Te, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", Te, () => t.onexclude(n(S))), x(Se, Te);
      };
      J(Le, (Se) => {
        n(S).depth > 0 && Se(pe);
      });
    }
    var ce = m(O, 2);
    {
      var ke = (Se) => {
        var Te = J1();
        let we;
        B(($e) => we = Nt(Te, "", we, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Se, Te);
      }, re = (Se) => {
        var Te = Q1();
        let we;
        var $e = f(Te);
        B(
          (Ae, Oe, te) => {
            we = Nt(Te, "", we, Ae), j($e, `${Oe ?? ""} files directly inside · ${te ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
            }),
            () => dt(n(S).here.paths),
            () => In(n(S).here.bytes)
          ]
        ), x(Se, Te);
      };
      J(ce, (Se) => {
        n(S).expanded && n(S).failed ? Se(ke) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Se(re, 1);
      });
    }
    var _e = m(ce, 2);
    {
      var be = (Se) => {
        var Te = $1();
        let we;
        B(($e) => we = Nt(Te, "", we, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Se, Te);
      };
      J(_e, (Se) => {
        n(S).truncated && Se(be);
      });
    }
    B(
      (Se, Te, we) => {
        T = qe(O, 1, "row svelte-pucy57", null, T, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), N = Nt(z, "", N, Se), j(Pe, Te), j(ge, we);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, _) * 11}px` }),
        () => dt(n(S).paths),
        () => In(n(S).bytes)
      ]
    ), x(k, R);
  }), x(e, w), St();
}
Ot(["click"]);
var rm = /* @__PURE__ */ P('<button title="Back to its default">↺</button>'), am = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), sm = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), om = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), lm = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), im = /* @__PURE__ */ P('<li><code class="svelte-1hh0fwb"> </code> </li>'), cm = /* @__PURE__ */ P(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), um = /* @__PURE__ */ P('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function dm(e, t) {
  kt(t, !0);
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
        ["headerSide", "Sides", 0, (Y) => Math.floor(Y / 2), 1],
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
  let c = /* @__PURE__ */ $(Ct(tf())), i = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Ct(sl())), g = /* @__PURE__ */ $(Ct(window.innerWidth));
  const h = (Y) => n(d) === "light" ? Y.light : Y.dark, v = (Y) => Y in Vr ? Vr : kr, _ = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, w = /* @__PURE__ */ F(() => JSON.stringify(n(c), null, 2));
  pn(() => {
    const Y = localStorage.getItem(r);
    if (Y)
      try {
        y(c, ro(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    nl();
  });
  function p(Y) {
    y(c, ro({ ...n(c), ...Y }), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function k(Y) {
    y(c, ro(Y), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function S(Y) {
    p({ [Y]: v(Y)[Y] });
  }
  function R() {
    y(d, ol(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var T = um();
  let z;
  var N = f(T), K = m(f(N), 4), H = f(K), C = m(N, 2);
  {
    var G = (Y) => {
      var ee = cm();
      {
        const Ye = (Ve, Ie = xt, Qe = xt, xe = xt) => {
          var Ce = rm();
          let Ne;
          B(() => {
            Ne = qe(Ce, 1, "undo svelte-1hh0fwb", null, Ne, { idle: !Qe() }), oe(Ce, "aria-label", `Reset ${Ie() ?? ""}`);
          }), X("click", Ce, function(...tt) {
            xe()?.apply(this, tt);
          }), x(Ve, Ce);
        };
        var ue = m(f(ee), 2);
        lt(ue, 17, () => a, Sn, (Ve, Ie) => {
          var Qe = sm(), xe = f(Qe), Ce = f(xe), Ne = m(xe, 2), tt = f(Ne), Ue = m(Ne, 2);
          lt(Ue, 17, () => n(Ie).rows, Sn, (He, st) => {
            var Et = /* @__PURE__ */ F(() => Qr(n(st), 5));
            let mt = () => n(Et)[0], vt = () => n(Et)[1], ot = () => n(Et)[2], Tt = () => n(Et)[3], ut = () => n(Et)[4];
            const q = /* @__PURE__ */ F(() => n(c)[mt()] !== v(mt())[mt()]), A = /* @__PURE__ */ F(() => typeof Tt() == "function" ? Tt()(n(g)) : Tt());
            var W = am();
            let he;
            var Me = f(W), je = f(Me), Fe = m(Me, 2), I = m(Fe, 2), D = m(I, 2);
            Ye(D, vt, () => n(q), () => () => S(mt())), B(() => {
              he = qe(W, 1, "row svelte-1hh0fwb", null, he, { moved: n(q) }), j(je, vt()), oe(Fe, "min", ot()), oe(Fe, "max", n(A)), oe(Fe, "step", ut()), oe(Fe, "aria-label", vt()), Or(Fe, n(c)[mt()]), oe(I, "min", ot()), oe(I, "max", n(A)), oe(I, "step", ut()), oe(I, "aria-label", `${vt() ?? ""} value`), Or(I, n(c)[mt()]);
            }), X("input", Fe, (ne) => p({ [mt()]: Number(ne.currentTarget.value) })), X("input", I, (ne) => p({ [mt()]: Number(ne.currentTarget.value) })), x(He, W);
          }), B(() => {
            j(Ce, n(Ie).title), j(tt, n(Ie).note);
          }), x(Ve, Qe);
        });
        var Pe = m(ue, 2), le = f(Pe), ge = m(Pe, 2), Z = f(ge), Le = m(ge, 2);
        lt(Le, 17, () => ef, Sn, (Ve, Ie) => {
          const Qe = /* @__PURE__ */ F(() => h(n(Ie))), xe = /* @__PURE__ */ F(() => n(c)[n(Qe)]), Ce = /* @__PURE__ */ F(() => n(Ie).base[n(Qe)]);
          var Ne = lm(), tt = f(Ne), Ue = f(tt), He = m(Ue), st = f(He), Et = m(tt, 2), mt = f(Et), vt = m(Et, 2);
          lt(vt, 17, () => o, Sn, (q, A) => {
            var W = /* @__PURE__ */ F(() => Qr(n(A), 3));
            let he = () => n(W)[0], Me = () => n(W)[1], je = () => n(W)[2];
            const Fe = /* @__PURE__ */ F(() => n(xe)[he()] !== n(Ce)[he()]);
            var I = om();
            let D;
            var ne = f(I), me = f(ne), de = m(ne, 2), ae = m(de, 2), ve = m(ae, 2);
            Ye(ve, Me, () => n(Fe), () => () => p({
              [n(Qe)]: { ...n(xe), [he()]: n(Ce)[he()] }
            })), B(() => {
              D = qe(I, 1, "row svelte-1hh0fwb", null, D, { moved: n(Fe) }), j(me, Me()), oe(de, "max", je()), oe(de, "step", je() === 1 ? 0.01 : 1), oe(de, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Me() ?? ""}`), Or(de, n(xe)[he()]), oe(ae, "max", je()), oe(ae, "step", je() === 1 ? 0.01 : 1), oe(ae, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Me() ?? ""} value`), Or(ae, n(xe)[he()]);
            }), X("input", de, (De) => p({
              [n(Qe)]: {
                ...n(xe),
                [he()]: Number(De.currentTarget.value)
              }
            })), X("input", ae, (De) => p({
              [n(Qe)]: {
                ...n(xe),
                [he()]: Number(De.currentTarget.value)
              }
            })), x(q, I);
          });
          var ot = m(vt, 2);
          let Tt;
          var ut = f(ot);
          B(
            (q, A) => {
              j(Ue, `${s[n(Ie).dark].title ?? ""} `), j(st, n(d)), j(mt, s[n(Ie).dark].note), Tt = Nt(ot, "", Tt, q), j(ut, A);
            },
            [
              () => ({ background: _(n(xe)) }),
              () => _(n(xe))
            ]
          ), x(Ve, Ne);
        });
        var pe = m(Le, 2), ce = m(f(pe), 4);
        let Je;
        var ke = f(ce), re = f(ke), _e = m(ke, 2);
        Ye(_e, () => "Blur at the edge", () => n(c).blurEdge !== Vr.blurEdge, () => () => S("blurEdge"));
        var be = m(pe, 2), Se = m(f(be), 4);
        lt(Se, 21, () => l, Sn, (Ve, Ie) => {
          var Qe = /* @__PURE__ */ F(() => Qr(n(Ie), 2));
          let xe = () => n(Qe)[0], Ce = () => n(Qe)[1];
          var Ne = im(), tt = f(Ne), Ue = f(tt), He = m(tt);
          B(() => {
            j(Ue, xe()), j(He, ` — ${Ce() ?? ""}`);
          }), x(Ve, Ne);
        });
        var Te = m(be, 2), we = m(f(Te), 4), $e = f(we), Ae = m($e, 2), Oe = m(Ae, 2), te = f(Oe), Ee = m(we, 2);
        B(() => {
          j(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(Z, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Je = qe(ce, 1, "row toggle svelte-1hh0fwb", null, Je, { moved: n(c).blurEdge !== Vr.blurEdge }), Od(re, n(c).blurEdge), j(te, n(u) ? "Copied" : "Copy"), Or(Ee, n(w));
        }), X("click", ge, R), X("change", re, (Ve) => p({ blurEdge: Ve.currentTarget.checked })), X("click", $e, () => k(kr)), X("click", Ae, () => k(Vr)), X("click", Oe, O);
      }
      x(Y, ee);
    };
    J(C, (Y) => {
      n(i) && Y(G);
    });
  }
  B(() => {
    z = qe(T, 1, "tuner svelte-1hh0fwb", null, z, { folded: !n(i) }), oe(K, "title", n(i) ? "Fold away" : "Open"), j(H, n(i) ? "–" : "+");
  }), uc("innerWidth", (Y) => y(g, Y, !0)), X("click", K, () => y(i, !n(i))), x(e, T), St();
}
Ot(["click", "input", "change"]);
function _o(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var fm = /* @__PURE__ */ P('<button><span class="n svelte-1n46o8q"> </span> </button>'), hm = /* @__PURE__ */ P("<h2> </h2>"), vm = /* @__PURE__ */ P('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), gm = /* @__PURE__ */ P('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), pm = /* @__PURE__ */ P('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), mm = /* @__PURE__ */ P('<div class="tablehead svelte-1n46o8q"><!></div>'), _m = /* @__PURE__ */ P('<div class="muted pad svelte-1n46o8q">Loading…</div>'), bm = /* @__PURE__ */ P("<!> <!> <!>", 1), wm = /* @__PURE__ */ P('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), ym = /* @__PURE__ */ P('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), xm = /* @__PURE__ */ P(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), km = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Sm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Mm = /* @__PURE__ */ P('<div class="empty svelte-1n46o8q"><!></div>'), Em = /* @__PURE__ */ P('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Tm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Am = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Rm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), zm = /* @__PURE__ */ P('<div class="nothing svelte-1n46o8q"><!></div>'), Pm = /* @__PURE__ */ P('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Cm(e, t) {
  kt(t, !0);
  const r = location.pathname === "/tune", a = new Wh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => a.current ? Ag : Jv);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ $(Ct([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(null), w = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), T = /* @__PURE__ */ $(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), z = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), K = /* @__PURE__ */ $(0), H = /* @__PURE__ */ $(null), C = /* @__PURE__ */ $(Ct({})), G = /* @__PURE__ */ $("newest");
  const Y = /* @__PURE__ */ F(() => n(G) === "newest" || n(G) === "oldest");
  let ee = /* @__PURE__ */ $(Ct(
    Xd()
    // "above" their days, "beside" them, or "off"
  )), ue = /* @__PURE__ */ $(Ct(R1())), Pe = /* @__PURE__ */ $(Ct(
    Tv()
    // how large the photographs are drawn, remembered too
  )), le = /* @__PURE__ */ $(null), ge = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(null), Le = /* @__PURE__ */ $(null), pe = /* @__PURE__ */ $(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ce = /* @__PURE__ */ F(() => n(Z) ? n(Le) : n(ge)), ke = /* @__PURE__ */ F(() => n(Z) ? n(pe) : n(T));
  let re = /* @__PURE__ */ $(null), _e = /* @__PURE__ */ $(!1), be = /* @__PURE__ */ $(Ct([])), Se = /* @__PURE__ */ $(null), Te = null;
  const we = /* @__PURE__ */ F(() => Il[n(l)]), $e = /* @__PURE__ */ F(() => n(we).table !== !1), Ae = /* @__PURE__ */ F(() => n($e) || n(we).tree === !0), Oe = /* @__PURE__ */ F(() => n(we).sheet !== !1 && (n(d) !== null || !n(Ae))), te = /* @__PURE__ */ F(() => ({
    sort: n(G),
    ...Object.fromEntries(Object.entries(n(C)).filter(([, M]) => M.length > 0))
  })), Ee = /* @__PURE__ */ F(() => ({ ...n(te), ...mi(n(ue)) })), Ye = /* @__PURE__ */ F(() => n(C).kind?.length ? { kind: n(C).kind } : {}), Je = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(Z)?.day, ...n(Ye) })), Ve = /* @__PURE__ */ F(() => ({ ...n(Je), ...mi(n(ue)) })), Ie = /* @__PURE__ */ F(() => n(ue).on ? "deck" : "plain"), Qe = /* @__PURE__ */ F(() => n(be).map((M) => M.key)), xe = /* @__PURE__ */ F(() => zp(n(be))), Ce = /* @__PURE__ */ F(() => Fc(n(ue)));
  Lt(() => {
    n(Ce), $t(() => {
      y(be, [], !0), n(
        N
        // it would bring back stacks that are gone
      )?.undo && y(N, null);
    });
  }), Lt(() => {
    n(Ee), $t(() => {
      y(Se, null);
    });
  });
  const Ne = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, tt = /* @__PURE__ */ F(() => Ne(n(te))), Ue = /* @__PURE__ */ F(() => Ne(n(Ee))), He = /* @__PURE__ */ F(() => n(we).rule === !1 || n(g).size === 0 ? [] : n(i).filter((M) => n(g).has(M.key)).map((M) => n(we).toRule(M, n(c))).filter((M) => M && Sc(n(v)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Bd();
  function mt(M, se = null) {
    const { text: ze, again: it } = Pg(M), bt = new Set(n(z)?.retries);
    se && it && bt.add(se), y(z, { text: ze, retries: bt }, !0);
  }
  function vt() {
    const { retries: M } = n(z);
    y(z, null);
    for (const se of M) se();
  }
  async function ot(M, se = null) {
    try {
      return n(z)?.retries.size || y(z, null), await M();
    } catch (ze) {
      return mt(ze, se), null;
    }
  }
  function Tt(M, { undo: se = null } = {}) {
    y(N, { text: M, undo: se }, !0);
  }
  const ut = () => n(ce)?.refresh();
  async function q(M) {
    const se = await M;
    return n(z)?.retries.has(ut) && y(z, null), se;
  }
  function A({ error: M, ...se }) {
    return M && mt(M, ut), se;
  }
  const W = qd(
    () => {
      y(S, !0), ot(async () => {
        const M = n(d), se = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: ze, value: it } = await Et(() => Ht.counts(M, se));
        ze || (y(v, it, !0), y(_, M, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function he() {
    y(w, "loading");
    const M = await ot(() => Ht.files());
    y(w, M, !0), y(k, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Me(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      y(i, [], !0);
      return;
    }
    y(O, !0);
    const se = n(we).name === "source_folder" && n(c) ? { root: n(c) } : {};
    M && (se.live = "1");
    const ze = await ot(() => Ht.screen(n(we).name, se));
    y(i, ze?.rows ?? [], !0), y(O, !1);
  }
  let je = !1;
  Lt(() => {
    n(l), n(o), $t(() => {
      y(u, null), y(d, null), y(c, null), me(), n(o) === "triage" && (Me(), W.now(), je || (je = !0, he()));
    });
  }), Lt(() => {
    n(c), $t(() => {
      n(o) === "triage" && (me(), Me());
    });
  });
  async function Fe() {
    await ot(
      async () => {
        y(H, await Ht.facets(), !0);
      },
      Fe
    );
  }
  pn(Fe), Lt(() => {
    if (!n(H)) return;
    const M = n(H).stacking?.levels ?? [];
    $t(() => {
      const se = z1(n(ue), M);
      se !== n(ue) && y(ue, pi(se), !0);
    });
  });
  function I(M, se) {
    y(C, { ...n(C), [M]: se }, !0);
  }
  function D(M) {
    if (n(we).sheet !== !1) {
      if (n(we).drill && !n(c)) {
        y(u, M.key, !0), y(
          d,
          {
            ...n(we).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(c, M.key, !0), W();
        return;
      }
      y(u, M.key, !0), y(
        d,
        {
          ...n(we).toRule(M, n(c)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), W();
    }
  }
  function ne(M, se, ze) {
    const it = new Set(n(g)), bt = !it.has(M.key), an = ze && n(h) !== null ? n(i).findIndex((Ft) => Ft.key === n(h)) : -1, [hn, yt] = an < 0 ? [se, se] : an < se ? [an, se] : [se, an];
    for (let Ft = hn; Ft <= yt; Ft++)
      bt ? it.add(n(i)[Ft].key) : it.delete(n(i)[Ft].key);
    y(g, it, !0), y(h, M.key, !0);
  }
  function me() {
    y(g, /* @__PURE__ */ new Set(), !0), y(h, null);
  }
  function de(M) {
    y(d, M, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), W();
  }
  function ae(M = !1) {
    y(d, null), y(u, null), M && y(c, null), W.now();
  }
  async function ve() {
    y(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Zu(K), await Me(), W.now();
  }
  async function De() {
    if (!n(d)) return;
    y(R, !0);
    const M = n(d).at === "end" ? void 0 : 0, se = await ot(() => Ht.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(we).id} ${n(we).title}`
      },
      M
    ));
    y(R, !1), se && (y(d, null), y(u, null), await ve());
  }
  async function Xe() {
    const M = n(He);
    if (!M.length) {
      me();
      return;
    }
    y(R, !0);
    for (const se of M)
      if (!await ot(() => Ht.addRule({
        column: se.column,
        op: se.op,
        value: se.value,
        decision: "exclude",
        note: `screen ${n(we).id} ${n(we).title}`
      }))) break;
    y(R, !1), me(), y(d, null), y(u, null), await ve();
  }
  async function Ze(M) {
    if (!M || ll(n(st), M)) return;
    y(R, !0);
    const se = await ot(() => Ht.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(we).id} ${n(we).title}`
    }));
    y(R, !1), se && await ve();
  }
  const at = (M) => Ze(kc(M.p ?? "")), Ke = (M) => Ze(M.key);
  async function et(M) {
    y(R, !0), await ot(() => Ht.deleteRule(M.id)), y(R, !1), await ve();
  }
  async function wt(M, se) {
    y(R, !0), await ot(() => Ht.moveRule(M.id, se)), y(R, !1), await ve();
  }
  async function Mt() {
    await ot(async () => {
      y(H, await Ht.facets(), !0);
    });
  }
  async function zt(M, se) {
    const ze = await ot(() => Ht.override(M.s, se));
    return ze ? (y(k, !0), W(), ze.decision) : M.o ?? null;
  }
  async function At(M) {
    if (n(o) !== "grid") return Ht.page(n(d), M);
    const se = n(Ue), ze = M ? 1e3 : 200, it = await q(Ht.photos({ limit: ze, ...n(Ee), ...M || {} }));
    return n(be).length && se === n(Ue) && y(be, Ap(n(be), it.photos.map(pa)), !0), it;
  }
  const Xt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function _n(M, se, ze, it = !1) {
    if (n(o) === "grid") {
      if (n(_e) && !n(Z)) {
        if (it && n(Se) !== null) {
          const bt = n(ge)?.itemsBetween(n(Se), ze) ?? [];
          y(be, fo(n(be), bt.map(pa), !ye(M)), !0);
        } else
          y(be, Ql(n(be), pa(M)), !0);
        y(Se, ze, !0);
        return;
      }
      Pt(M, se, ze);
      return;
    }
    ot(() => Ht.revealOrigin(M.id));
  }
  function Pt(M, se, ze) {
    y(
      le,
      {
        name: M.k ?? null,
        frames: Xt(M),
        cover: M.id,
        origin: se && S1(se),
        prints: se ? M1(se) : /* @__PURE__ */ new Map(),
        at: ze,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ye = (M) => n(be).some((se) => se.key === Bs(M));
  function qt(M, se) {
    Te = {
      from: n(be),
      adding: M === null || !ye(M)
    }, se !== null && y(Se, se, !0);
  }
  function jt(M) {
    y(be, fo(Te.from, M.map(pa), Te.adding), !0);
  }
  function ie() {
    Te = null;
  }
  function Be() {
    y(be, [], !0), y(Se, null);
  }
  function We() {
    const M = n(be);
    Be(), !(M.length < 2) && Tt("Selection cleared", {
      undo: () => {
        y(_e, !0), y(be, M, !0);
      }
    });
  }
  function gt(M, se) {
    y(_e, !0), y(be, Ql(n(be), pa(M)), !0), y(Se, se, !0);
  }
  async function Wt(M, se = !1) {
    const ze = n(Ue), { from: it, items: bt } = await n(ge)?.dayAround(M) ?? { from: M, items: [] };
    !bt.length || ze !== n(Ue) || (y(_e, !0), y(be, fo(n(be), bt.map(pa), se || !bt.every(ye)), !0), y(Se, it, !0));
  }
  function Zt(M, se) {
    n(_e) ? Wt(se) : M && Yr({ day: M }, se);
  }
  const Vn = /* @__PURE__ */ F(() => n(le) !== null && _o(n(le).at, -1, n(ke).count, n(ke).exhausted) !== null), zr = /* @__PURE__ */ F(() => n(le) !== null && _o(n(le).at, 1, n(ke).count, n(ke).exhausted) !== null), la = 120;
  let qr = !1, ia = 0;
  async function dn(M, se = !1) {
    const ze = performance.now();
    if (!n(le) || qr || se && ze - ia < la) return;
    const it = _o(n(le).at, M, n(ke).count, n(ke).exhausted);
    if (it !== null) {
      ia = ze, qr = !0;
      try {
        const bt = await n(ce)?.walkTo(it);
        if (!bt || !n(le)) return;
        Pt(bt.item, bt.tile, it), n(le).still = !0;
      } finally {
        qr = !1;
      }
    }
  }
  Lt(() => {
    const M = n(le)?.at;
    if (M === void 0) return;
    const se = setTimeout(
      () => {
        for (const ze of [M + 1, M - 1]) {
          const it = ze >= 0 && ze < n(ke).count ? n(ce)?.tileAt(ze)?.item : null;
          it && (new Image().src = `/d/${it.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(se);
  });
  async function fn() {
    const M = n(le)?.at ?? null;
    y(le, null), await Dr(), M !== null && n(ce)?.focusTile(M);
  }
  function bn(M) {
    ot(() => Ht.revealPhoto(M.id));
  }
  let Cn = /* @__PURE__ */ $(!1);
  async function sr(M) {
    if (n(Cn)) return !1;
    y(Cn, !0);
    try {
      return await ot(async () => (await Ht.fixStack(M), !0)) ? (n(
        Z
        // hidden, so it waits until it is shown
      ) && n(ge)?.refresh(), await n(ce)?.refresh(), !0) : !1;
    } finally {
      y(Cn, !1);
    }
  }
  async function Oa(M, se) {
    const { frames: ze, cover: it, taken: bt } = n(le), an = M === "cover" ? Ig(ze, se) : M === "remove" ? Fg(se) : Dg(ze, bt);
    if (!await sr(an) || (Tt(M === "reset" && ze.length === 1 ? "Put back in its stack" : ca[M]), !n(le))) return;
    const hn = M === "remove" ? ze.filter((lr) => lr.id !== se.id) : ze, yt = M === "cover" ? se : hn.find((lr) => lr.id === it) ?? hn[0], Ft = await n(ce)?.indexOf(yt.id) ?? -1;
    if (!n(le)) return;
    if (Ft < 0) {
      y(le, null);
      return;
    }
    const { item: En, tile: Cr } = n(ce).tileAt(Ft);
    Pt(En, Cr, Ft), n(le).still = !0, n(le).taken = M === "remove" ? [...bt, se.s] : M === "reset" ? [] : bt;
  }
  const ca = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Xn() {
    const [M] = n(be)[0].ids, { photos: se } = n(xe);
    if (!await sr(Ng(n(be)))) return;
    Be(), Tt(`Stacked ${dt(se)} photos`);
    const ze = await n(ge)?.indexOf(M) ?? -1;
    ze >= 0 && n(ge).flash(ze);
  }
  function _t(M, se, ze, it, bt) {
    y(re, { item: M, tile: se, at: ze, x: it, y: bt }, !0);
  }
  function Fn() {
    const M = n(re)?.at ?? null;
    y(re, null), M !== null && n(ce)?.focusTile(M);
  }
  function Ln({ item: M, tile: se, at: ze }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Pt(M, se, ze)
      },
      ...n(Z) ? [] : [
        {
          label: "Same day",
          run: () => Yr({ photo: M.id }, ze)
        }
      ],
      { label: "Show in folder", run: () => bn(M) },
      ...n(Z) ? [] : [
        {
          label: ye(M) ? "Deselect" : "Select",
          run: () => gt(M, ze)
        }
      ],
      ...n(_e) && !n(Z) && n(Y) && n(ee) !== "off" ? [{ label: "Select whole day", run: () => Wt(ze, !0) }] : []
    ];
  }
  const ua = (M) => Ht.day({ photo: M, ...n(Ye) }).catch(() => null), Hr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Na(M, se) {
    const ze = await ot(() => Ht.day({ ...M, ...n(Ye) }), se);
    return ze && !ze.day && Tt("That photo has no date, so it is not in any day"), ze?.day ? ze : null;
  }
  let Pr = null;
  async function Yr(M, se) {
    const ze = await Na(M, () => Yr(M, se));
    if (!ze || n(Z)) return;
    const it = M.photo ?? null;
    y(le, null), Pr = se, n(
      ge
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: it, entered: !0 }, "", Hr(ze.day)), y(Z, { ...ze, photo: it }, !0);
  }
  async function da(M) {
    const se = await Na({ day: M }, () => da(M));
    !se || !n(Z) || (history.replaceState({ ...history.state, photo: null }, "", Hr(se.day)), y(Z, { ...se, photo: null }, !0));
  }
  function or() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Hr(null)), Ia();
  }
  async function Ia() {
    y(le, null), y(re, null), n(Z) && (y(Z, null), await Dr(), Pr !== null && n(ge)?.flash(Pr), Pr = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), se = M ? await Na({ day: M }, fa) : null;
    if (!se) {
      Ia();
      return;
    }
    y(le, null), y(re, null), y(Z, { ...se, photo: history.state?.photo ?? null }, !0);
  }
  pn(fa), Lt(() => {
    const M = n(Z)?.photo, se = n(Le);
    !M || !se || $t(async () => {
      const ze = await se.indexOf(M);
      ze < 0 || n(Z)?.photo !== M || (await se.walkTo(ze), se.flash(ze));
    });
  });
  const ds = (M) => q(Ht.photos({ limit: 500, ...n(Ve), ...M || {} }));
  async function fs() {
    const { photos: M } = n(xe);
    try {
      await navigator.clipboard.writeText(Cp(
        {
          stacking: n(ue),
          sort: n(G),
          filters: n(C)
        },
        n(be)
      )), Tt(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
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
    M.key !== "Escape" || n(o) !== "grid" || n(le) || n(re) || document.querySelector(".popover") || (n(Z) ? or() : n(be).length ? We() : y(_e, !1));
  }
  Lt(() => {
    document.title = n(Z) ? `${Mr(n(Z).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Da = Pm();
  It("popstate", nn, fa), It("keydown", nn, Fa, !0);
  var ja = Ge(Da);
  {
    var Zs = (M) => {
      var se = zn(), ze = Ge(se);
      {
        let it = /* @__PURE__ */ F(() => n(Y) ? n(ee) : null), bt = /* @__PURE__ */ F(() => n(ue).on && n(be).length > 1 ? Xn : null);
        xd(ze, () => n(s), (an, hn) => {
          hn(an, {
            get facets() {
              return n(H);
            },
            get filters() {
              return n(C);
            },
            get sort() {
              return n(G);
            },
            get dates() {
              return n(it);
            },
            get stacking() {
              return n(ue);
            },
            get total() {
              return n(ke).total;
            },
            get tiles() {
              return n(ke).tiles;
            },
            get stacked() {
              return n(ke).stacked;
            },
            get loading() {
              return n(ke).loading;
            },
            get day() {
              return n(Z);
            },
            onday: da,
            onleaveday: or,
            get selecting() {
              return n(_e);
            },
            get selectedTally() {
              return n(xe);
            },
            onfilter: I,
            onsort: (yt) => y(G, yt, !0),
            ondates: (yt) => y(ee, Zd(yt), !0),
            onstack: (yt) => y(ue, pi(yt), !0),
            get size() {
              return n(Pe);
            },
            onzoom: (yt) => y(Pe, Av(yt), !0),
            onclear: () => y(C, {}, !0),
            onselecting: (yt) => {
              y(_e, yt, !0), yt || We();
            },
            oncopy: fs,
            get onstackthese() {
              return n(bt);
            },
            get fixing() {
              return n(Cn);
            },
            ondeselect: We,
            ontriage: () => y(o, "triage")
          });
        });
      }
      x(M, se);
    };
    J(ja, (M) => {
      n(o) === "grid" && M(Zs);
    });
  }
  var Ba = m(ja, 2);
  {
    var hs = (M) => {
      dm(M, {});
    };
    J(Ba, (M) => {
      r && M(hs);
    });
  }
  var b = m(Ba, 2);
  let E;
  var L = f(b);
  {
    var U = (M) => {
      var se = wm(), ze = f(se), it = m(ze, 4);
      lt(it, 21, () => Il, Sn, (Jt, sn, ir) => {
        var Bt = fm();
        let Tn;
        var Zn = f(Bt), _r = f(Zn), on = m(Zn, 1, !0);
        B(() => {
          Tn = qe(Bt, 1, "nav svelte-1n46o8q", null, Tn, { on: ir === n(l) }), oe(Bt, "aria-current", ir === n(l) ? "page" : void 0), j(_r, n(sn).id), j(on, n(sn).title);
        }), X("click", Bt, () => y(l, ir, !0)), x(Jt, Bt);
      });
      var bt = m(it, 2);
      {
        var an = (Jt) => {
          var sn = hm(), ir = f(sn);
          B(() => j(ir, n(we).picker)), x(Jt, sn);
        };
        J(bt, (Jt) => {
          n(we).picker && Jt(an);
        });
      }
      var hn = m(bt, 2);
      {
        var yt = (Jt) => {
          var sn = bm(), ir = Ge(sn);
          {
            var Bt = (on) => {
              var wn = mm(), yn = f(wn);
              {
                var Jn = (ur) => {
                  var dr = vm(), xn = Ge(dr), fr = /* @__PURE__ */ F(() => ae.bind(null, !0)), Ya = m(xn, 2), Ua = f(Ya);
                  B(() => j(Ua, `in ${n(c) ?? ""}`)), X("click", xn, function(...Ka) {
                    n(fr)?.apply(this, Ka);
                  }), x(ur, dr);
                }, cr = (ur) => {
                  var dr = pm(), xn = Ge(dr), fr = f(xn), Ya = m(xn, 2);
                  {
                    var Ua = (Ka) => {
                      var Yc = gm();
                      x(Ka, Yc);
                    };
                    J(Ya, (Ka) => {
                      n(i)[0]?.scope === "whole inventory" && Ka(Ua);
                    });
                  }
                  B(() => j(fr, n(we).relive)), X("click", xn, () => Me(!0)), x(ur, dr);
                };
                J(yn, (ur) => {
                  n(we).drill && n(c) ? ur(Jn) : ur(cr, -1);
                });
              }
              x(on, wn);
            };
            J(ir, (on) => {
              (n(we).drill && n(c) || n(we).relive) && on(Bt);
            });
          }
          var Tn = m(ir, 2);
          {
            var Zn = (on) => {
              var wn = _m();
              x(on, wn);
            };
            J(Tn, (on) => {
              n(O) && on(Zn);
            });
          }
          var _r = m(Tn, 2);
          {
            let on = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            B1(_r, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(we);
              },
              get root() {
                return n(c);
              },
              get checked() {
                return n(g);
              },
              get rules() {
                return n(on);
              },
              get picked() {
                return n(u);
              },
              onpick: D,
              oncheck: ne
            });
          }
          x(Jt, sn);
        };
        J(hn, (Jt) => {
          n($e) && Jt(yt);
        });
      }
      var Ft = m(hn, 2);
      {
        var En = (Jt) => {
          nm(Jt, {
            get root() {
              return Ra;
            },
            get version() {
              return n(K);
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
            onload: (sn) => ot(() => Ht.tree(sn)),
            onpick: D,
            onexclude: Ke
          });
        };
        J(Ft, (Jt) => {
          n(we).tree && Jt(En);
        });
      }
      var Cr = m(Ft, 2);
      {
        let Jt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), sn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        Tp(Cr, {
          get rules() {
            return n(Jt);
          },
          get unmatched() {
            return n(sn);
          },
          get busy() {
            return n(R);
          },
          ondelete: et,
          onmove: wt
        });
      }
      var lr = m(Cr, 2);
      _p(lr, { oncomplete: Mt }), X("click", ze, () => y(o, "grid")), x(M, se);
    };
    J(L, (M) => {
      n(o) === "triage" && M(U);
    });
  }
  var V = m(L, 2), fe = f(V);
  {
    var Re = (M) => {
      var se = Em(), ze = Ge(se), it = f(ze), bt = m(ze, 2), an = f(bt), hn = m(bt, 2);
      Jh(hn, {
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
        onfiles: he
      });
      var yt = m(hn, 2);
      {
        var Ft = (Bt) => {
          lp(Bt, {});
        };
        J(yt, (Bt) => {
          n(we).name === "dimensions" && Bt(Ft);
        });
      }
      var En = m(yt, 2);
      {
        var Cr = (Bt) => {
          var Tn = ym(), Zn = f(Tn), _r = f(Zn), on = m(Zn, 2), wn = f(on);
          {
            var yn = (xn) => {
              var fr = ln("Already excluded.");
              x(xn, fr);
            }, Jn = (xn) => {
              var fr = ln();
              B(
                (Ya, Ua) => j(fr, `Saves ${Ya ?? ""} exclude ${n(He).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ua ?? ""}`),
                [
                  () => dt(n(He).length),
                  () => n(He).length < n(g).size ? ` ${dt(n(g).size - n(He).length)} already excluded.` : ""
                ]
              ), x(xn, fr);
            };
            J(wn, (xn) => {
              n(He).length ? xn(Jn, -1) : xn(yn);
            });
          }
          var cr = m(on, 2), ur = f(cr), dr = m(cr, 2);
          B(
            (xn, fr) => {
              j(_r, `${xn ?? ""} ticked`), cr.disabled = n(R) || !n(He).length, j(ur, fr), dr.disabled = n(R);
            },
            [
              () => dt(n(g).size),
              () => n(R) ? "Saving…" : `Exclude ${dt(n(He).length)}`
            ]
          ), X("click", cr, Xe), X("click", dr, me), x(Bt, Tn);
        };
        J(En, (Bt) => {
          n(g).size && Bt(Cr);
        });
      }
      var lr = m(En, 2);
      {
        let Bt = /* @__PURE__ */ F(() => n(_) === n(d) ? n(v) : null);
        xp(lr, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(we);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(Bt);
          },
          get busy() {
            return n(S);
          },
          onedit: de,
          onconfirm: De,
          onclear: ae
        });
      }
      var Jt = m(lr, 2);
      {
        var sn = (Bt) => {
          var Tn = xm(), Zn = f(Tn), _r = f(Zn);
          {
            var on = (yn) => {
              var Jn = ln("No kept files match.");
              x(yn, Jn);
            }, wn = (yn) => {
              var Jn = ln();
              B((cr) => j(Jn, `${cr ?? ""} files${n(T).loading ? " · loading…" : ""}`), [() => dt(n(T).total ?? n(T).count)]), x(yn, Jn);
            };
            J(_r, (yn) => {
              n(T).exhausted && !n(T).count ? yn(on) : yn(wn, -1);
            });
          }
          x(Bt, Tn);
        }, ir = (Bt) => {
          var Tn = Mm(), Zn = f(Tn);
          {
            var _r = (wn) => {
              var yn = km();
              x(wn, yn);
            }, on = (wn) => {
              var yn = Sm(), Jn = Ge(yn), cr = f(Jn), ur = m(Jn, 2), dr = f(ur);
              B(() => {
                j(cr, `${n(we).prompt ?? ""} on the left`), j(dr, `Its files appear here${n(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(wn, yn);
            };
            J(Zn, (wn) => {
              n(we).sheet === !1 ? wn(_r) : wn(on, -1);
            });
          }
          x(Bt, Tn);
        };
        J(Jt, (Bt) => {
          n(Oe) ? Bt(sn) : Bt(ir, -1);
        });
      }
      B(() => {
        j(it, n(we).title), j(an, n(we).blurb);
      }), x(M, se);
    };
    J(fe, (M) => {
      n(o) === "triage" && M(Re);
    });
  }
  var nt = m(fe, 2);
  {
    var rt = (M) => {
      var se = zn(), ze = Ge(se);
      Ro(ze, () => n(o), (it) => {
        {
          let bt = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ce) : ""), an = /* @__PURE__ */ F(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), hn = /* @__PURE__ */ F(() => n(o) === "triage"), yt = /* @__PURE__ */ F(() => n(o) === "grid" && n(_e)), Ft = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ie) : "plain"), En = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Pe) : void 0), Cr = /* @__PURE__ */ F(() => !n(Z)), lr = /* @__PURE__ */ F(() => n(o) === "grid" && n(Y) ? n(G) : null), Jt = /* @__PURE__ */ F(() => n(o) === "grid" ? _t : null);
          gn(
            vi(it, {
              get key() {
                return n(tt);
              },
              get grouped() {
                return n(bt);
              },
              fetchPage: At,
              get total() {
                return n(an);
              },
              get triage() {
                return n(hn);
              },
              get excludedDirs() {
                return n(st);
              },
              get selecting() {
                return n(yt);
              },
              get selectedKeys() {
                return n(Qe);
              },
              get look() {
                return n(Ft);
              },
              get tall() {
                return n(En);
              },
              get active() {
                return n(Cr);
              },
              get dated() {
                return n(lr);
              },
              get dates() {
                return n(ee);
              },
              onDay: Zt,
              get onMenu() {
                return n(Jt);
              },
              onActivate: _n,
              onOverride: zt,
              onExcludeFolder: at,
              onSweepStart: qt,
              onSweepMove: jt,
              onSweepEnd: ie,
              onState: (sn) => y(T, { ...n(T), ...A(sn) }, !0)
            }),
            (sn) => y(ge, sn, !0),
            () => n(ge)
          );
        }
      }), x(M, se);
    };
    J(nt, (M) => {
      (n(Oe) || n(o) === "grid") && M(rt);
    });
  }
  var ct = m(nt, 2);
  {
    var Dt = (M) => {
      var se = zm(), ze = f(se);
      {
        var it = (yt) => {
          var Ft = Tm(), En = m(Ge(Ft), 2);
          X("click", En, or), x(yt, Ft);
        }, bt = (yt) => {
          var Ft = Am(), En = m(Ge(Ft), 2);
          X("click", En, () => y(C, {}, !0)), x(yt, Ft);
        }, an = /* @__PURE__ */ F(() => Object.values(n(C)).some((yt) => yt.length)), hn = (yt) => {
          var Ft = Rm(), En = m(Ge(Ft), 2);
          X("click", En, () => location.assign("/add")), x(yt, Ft);
        };
        J(ze, (yt) => {
          n(Z) ? yt(it) : n(an) ? yt(bt, 1) : yt(hn, -1);
        });
      }
      x(M, se);
    };
    J(ct, (M) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && M(Dt);
    });
  }
  var Dn = m(ct, 2);
  {
    var qa = (M) => {
      {
        let se = /* @__PURE__ */ F(() => JSON.stringify(n(Je)));
        gn(
          vi(M, {
            get key() {
              return n(se);
            },
            get grouped() {
              return n(Ce);
            },
            fetchPage: ds,
            get look() {
              return n(Ie);
            },
            get tall() {
              return n(Pe);
            },
            onMenu: _t,
            onActivate: _n,
            onState: (ze) => y(pe, { ...n(pe), ...A(ze) }, !0)
          }),
          (ze) => y(Le, ze, !0),
          () => n(Le)
        );
      }
    };
    J(Dn, (M) => {
      n(Z) && M(qa);
    });
  }
  var Ur = m(b, 2);
  {
    var Rt = (M) => {
      {
        let se = /* @__PURE__ */ F(() => n(Z) ? null : (ze) => Yr({ photo: ze }, n(le).at));
        np(M, {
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
            return n(le).name;
          },
          get still() {
            return n(le).still;
          },
          get fixing() {
            return n(Cn);
          },
          onfix: Oa,
          caption: ua,
          get onsameday() {
            return n(se);
          },
          get back() {
            return n(Vn);
          },
          get forward() {
            return n(zr);
          },
          onstep: dn,
          onreveal: bn,
          onclose: fn
        });
      }
    };
    J(Ur, (M) => {
      n(le) && M(Rt);
    });
  }
  var rn = m(Ur, 2);
  {
    var vs = (M) => {
      {
        let se = /* @__PURE__ */ F(() => Ln(n(re)));
        vc(M, {
          get x() {
            return n(re).x;
          },
          get y() {
            return n(re).y;
          },
          get items() {
            return n(se);
          },
          onclose: Fn
        });
      }
    };
    J(rn, (M) => {
      n(re) && M(vs);
    });
  }
  var Ha = m(rn, 2);
  let dl;
  var fl = f(Ha);
  {
    var Bc = (M) => {
      {
        let se = /* @__PURE__ */ F(() => n(z)?.text), ze = /* @__PURE__ */ F(() => n(z)?.retries.size ? { label: "Try again", run: vt } : null);
        _i(M, {
          error: !0,
          get text() {
            return n(se);
          },
          get action() {
            return n(ze);
          },
          onclose: () => y(z, null)
        });
      }
    };
    J(fl, (M) => {
      n(z) && M(Bc);
    });
  }
  var qc = m(fl, 2);
  {
    var Hc = (M) => {
      var se = zn(), ze = Ge(se);
      Ro(ze, () => n(N), (it) => {
        {
          let bt = /* @__PURE__ */ F(() => n(N)?.text), an = /* @__PURE__ */ F(() => n(N)?.undo ? { label: "Undo", run: n(N).undo } : null);
          _i(it, {
            get text() {
              return n(bt);
            },
            get action() {
              return n(an);
            },
            onclose: () => y(N, null)
          });
        }
      }), x(M, se);
    };
    J(qc, (M) => {
      n(N) && M(Hc);
    });
  }
  B(() => {
    E = qe(b, 1, "shell", null, E, { bare: n(o) === "grid" }), dl = qe(Ha, 1, "status", null, dl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(le) || n(_e) && !n(Z))
    });
  }), x(e, Da), St();
}
Ot(["click"]);
Uf();
nl();
gd(location.pathname === "/add" ? Hh : Cm, { target: document.getElementById("app") });
