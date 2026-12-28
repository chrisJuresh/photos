var Yo = Array.isArray, Uc = Array.prototype.indexOf, Ts = Array.prototype.includes, Ys = Array.from, Kc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Wc = Object.getOwnPropertyDescriptors, Gc = Object.prototype, Vc = Array.prototype, wi = Object.getPrototypeOf, vl = Object.isExtensible;
function Xc(e) {
  return typeof e == "function";
}
const xt = () => {
};
function Zc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function yi() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Uo(e, t, r = !1) {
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
const un = 2, Sa = 4, Us = 8, xi = 1 << 24, Hn = 16, Kn = 32, Er = 64, wo = 128, Un = 512, en = 1024, tn = 2048, nr = 4096, kn = 8192, Ln = 16384, oa = 32768, yo = 1 << 25, Tr = 65536, As = 1 << 17, Jc = 1 << 18, Pa = 1 << 19, Qc = 1 << 20, vr = 1 << 25, ra = 65536, Rs = 1 << 21, ya = 1 << 22, Ir = 1 << 23, $r = Symbol("$state"), $c = Symbol("legacy props"), eu = Symbol(""), ki = Symbol("attributes"), xo = Symbol("class"), ko = Symbol("style"), So = Symbol("text"), xs = Symbol("form reset"), ss = new class extends Error {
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
const vu = 1, gu = 2, Si = 4, pu = 8, mu = 16, bu = 1, _u = 4, wu = 8, yu = 16, xu = 1, ku = 2, Su = 4, Mi = 1, Mu = 2, Qt = Symbol("uninitialized"), Eu = "http://www.w3.org/1999/xhtml";
function Tu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Au() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ru() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ei(e) {
  return e === this.v;
}
function zu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ti(e) {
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
      Gi(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, vn = t.p, e ?? /** @type {T} */
  {};
}
function Ai() {
  return !0;
}
let Xr = [];
function Ri() {
  var e = Xr;
  Xr = [], Zc(e);
}
function Qn(e) {
  if (Xr.length === 0 && !$a) {
    var t = Xr;
    queueMicrotask(() => {
      t === Xr && Ri();
    });
  }
  Xr.push(e);
}
function Pu() {
  for (; Xr.length > 0; )
    Ri();
}
function zi(e) {
  var t = ht;
  if (t === null)
    return pt.f |= Ir, e;
  if ((t.f & oa) === 0 && (t.f & Sa) === 0)
    throw e;
  Nr(e, t);
}
function Nr(e, t) {
  if (!(t !== null && (t.f & Ln) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & wo) !== 0) {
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
function Ko(e) {
  (e.f & Un) !== 0 || e.deps === null ? Kt(e, en) : Kt(e, nr);
}
function Pi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & un) === 0 || (t.f & ra) === 0 || (t.f ^= ra, Pi(
        /** @type {Derived} */
        t.deps
      ));
}
function Ci(e, t, r) {
  (e.f & tn) !== 0 ? t.add(e) : (e.f & nr) !== 0 && r.add(e), Pi(e.deps), Kt(e, en);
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
function Li(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Qn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let gl = !1;
function Ou() {
  gl || (gl = !0, document.addEventListener(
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
  Wn(null), pr(null);
  try {
    return e();
  } finally {
    Wn(t), pr(r);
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
function Oi(e) {
  let t = 0, r = aa(0), a;
  return () => {
    Xo() && (n(r), Ks(() => (t === 0 && (a = $t(() => e(() => es(r)))), t += 1, () => {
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
  #b = Oi(() => (this.#d = aa(this.#g), () => {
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
      l.b = this, l.f |= wo, a(o);
    }, this.parent = /** @type {Effect} */
    ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = La(() => {
      this.#h();
    }, Fu);
  }
  #m() {
    try {
      this.#o = Bn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Qn(s), r && (this.#i = Bn(() => {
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
    t && (this.is_pending = !0, this.#r = Bn(() => t(this.#e)), Qn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Sr();
      r.append(a), this.#o = this.#v(() => Bn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ta(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Jo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Bn(() => r(this.#e));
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
    Ci(t, this.#f, this.#p);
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
    pr(this.#a), Wn(this.#a), Ma(this.#a.ctx);
    try {
      return Fr.ensure(), t();
    } catch (o) {
      return zi(o), null;
    } finally {
      pr(r), Wn(a), Ma(s);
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
    return this.#b(), n(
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
    this.#o && (An(this.#o), this.#o = null), this.#r && (An(this.#r), this.#r = null), this.#i && (An(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Bn(() => {
            var c = (
              /** @type {Effect} */
              ht
            );
            c.b = this, c.f |= wo, r(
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
    if ((c.f & Ln) === 0) {
      i();
      try {
        a([...l, ...v]);
      } catch (b) {
        Nr(b, c);
      }
      zs();
    }
  }
  var g = Ni();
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
    pr(e), Wn(t), Ma(r), o && (e.f & Ln) === 0 && (a?.activate(), a?.apply());
  };
}
function zs(e = !0) {
  pr(null), Wn(null), Ma(null), e && ft?.deactivate();
}
function Ni() {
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
    equals: Ei,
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
    ), u = yi();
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
        var g = Ni();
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
    const h = (v, b = void 0) => {
      g?.(), c.delete(u), b !== Va && (d.activate(), b ? (o.f |= Ir, Ea(o, b)) : ((o.f & Ir) !== 0 && (o.f ^= Ir), Ea(o, v)), d.deactivate());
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
  return Qi(t), t;
}
// @__NO_SIDE_EFFECTS__
function os(e) {
  const t = /* @__PURE__ */ ns(e);
  return t.equals = Ti, t;
}
function Yu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      An(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Wo(e) {
  var t, r = ht, a = e.parent;
  if (!Ar && a !== null && e.v !== Qt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ln | kn)) !== 0)
    return Tu(), e.v;
  pr(a);
  try {
    e.f &= ~ra, Yu(e), t = nc(e);
  } finally {
    pr(r);
  }
  return t;
}
function Ii(e) {
  var t = Wo(e);
  if (!e.equals(t) && (e.wv = ec(), (!ft?.is_fork || e.deps === null) && (ft !== null ? (ft.capture(e, t, !0), Mo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Kt(e, en);
    return;
  }
  Ar || ($n !== null ? (Xo() || ft?.is_fork) && $n.set(e, t) : Ko(e));
}
function Uu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mr(() => {
        t.ac.abort(ss), t.ac = null;
      }), t.fn !== null && (t.teardown = xt), rs(t, 0), Zo(t));
}
function Fi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ta(t);
}
let Qs = null, ha = null, ft = null, Mo = null, $n = null, Eo = null, $a = !1, $s = !1, ba = null, ks = null;
var pl = 0;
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
    ha === null ? Qs = ha = this : (ha.#t = this, this.#n = ha), ha = this;
  }
  #b() {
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
    this.#e = !0, pl++ > 1e3 && (this.#v(), Gu());
    for (const i of this.#c)
      this.#u.delete(i), Kt(i, tn), this.schedule(i);
    for (const i of this.#u)
      Kt(i, nr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ba = [], a = [], s = ks = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw Bi(i), this.#b() || this.discard(), u;
      }
    if (ft = null, s.length > 0) {
      var o = Fr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (ba = null, ks = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        ji(i, u);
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
    this.#l.clear(), Mo = this, ml(a), ml(r), Mo = null, this.#i?.resolve();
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
      var o = s.f, l = (o & (Kn | Er)) !== 0, c = l && (o & en) !== 0, i = c || (o & kn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= en : (o & Sa) !== 0 ? r.push(s) : cs(s) && ((o & Hn) !== 0 && this.#u.add(s), Ta(s));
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
            o & (ya | Hn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Kt(l, tn), this.schedule(l));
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
      Ci(t[r], this.#c, this.#u);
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
      $s = !0, ft = this, this.#m();
    } finally {
      pl = 0, Eo = null, ba = null, ks = null, $s = !1, ft = null, $n = null, ea.clear();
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
    for (let g = Qs; g !== null; g = g.#t) {
      var t = g.id < this.id, r = [];
      for (const [h, [v, b]] of this.current) {
        if (g.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && v !== a)
            g.current.set(h, [v, b]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, v] of this.async_deriveds) {
          const b = g.async_deriveds.get(h);
          b && v.promise.then(b.resolve).catch(b.reject);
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
                (v.f & (Hn | ya)) !== 0 ? g.schedule(v) : g.#h([v]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Di(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, v]) => {
            const b = this.current.get(h);
            return b ? b[0] !== v[0] || b[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Ln | kn | As)) === 0 && Go(h, u, c) && ((h.f & (ya | Hn)) !== 0 ? (Kt(h, tn), g.schedule(h)) : g.#c.add(h));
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
    return (this.#i ??= yi()).promise;
  }
  static ensure() {
    if (ft === null) {
      const t = ft = new Fr();
      !$s && !$a && Qn(() => {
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
    if (Eo = t, t.b?.is_pending && (t.f & (Sa | Us | xi)) !== 0 && (t.f & oa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ba !== null && r === ht && (pt === null || (pt.f & un) === 0))
        return;
      if ((a & (Er | Kn)) !== 0) {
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
    Nr(e, Eo);
  }
}
let wr = null;
function ml(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Ln | kn)) === 0 && cs(a) && (wr = /* @__PURE__ */ new Set(), Ta(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Xi(a), wr?.size > 0)) {
        ea.clear();
        for (const s of wr) {
          if ((s.f & (Ln | kn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            wr.has(l) && (wr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Ln | kn)) === 0 && Ta(i);
          }
        }
        wr.clear();
      }
    }
    wr = null;
  }
}
function Di(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & un) !== 0 ? Di(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ya | Hn)) !== 0 && (o & tn) === 0 && Go(s, t, a) && (Kt(s, tn), Vo(
        /** @type {Effect} */
        s
      ));
    }
}
function Go(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ts.call(t, s))
        return !0;
      if ((s.f & un) !== 0 && Go(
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
function Vo(e) {
  ft.schedule(e);
}
function ji(e, t) {
  if (!((e.f & Kn) !== 0 && (e.f & en) !== 0)) {
    (e.f & tn) !== 0 ? t.d.push(e) : (e.f & nr) !== 0 && t.m.push(e), Kt(e, en);
    for (var r = e.first; r !== null; )
      ji(r, t), r = r.next;
  }
}
function Bi(e) {
  Kt(e, en);
  for (var t = e.first; t !== null; )
    Bi(t), t = t.next;
}
let Ps = /* @__PURE__ */ new Set();
const ea = /* @__PURE__ */ new Map();
let qi = !1;
function aa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Ei,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const r = aa(e);
  return Qi(r), r;
}
// @__NO_SIDE_EFFECTS__
function Vu(e, t = !1, r = !0) {
  const a = aa(e);
  return t || (a.equals = Ti), a;
}
function y(e, t, r = !1) {
  pt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (pt.f & As) !== 0) && Ai() && (pt.f & (un | Hn | ya | As)) !== 0 && (gr === null || !gr.has(e)) && fu();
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
      (e.f & tn) !== 0 && Wo(s), $n === null && Ko(s);
    }
    e.wv = ec(), Hi(e, tn, r), ht !== null && (ht.f & en) !== 0 && (ht.f & (Kn | Er)) === 0 && (Dn === null ? ld([e]) : Dn.push(e)), !a.is_fork && Ps.size > 0 && !qi && Xu();
  }
  return t;
}
function Xu() {
  qi = !1;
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
function Hi(e, t, r) {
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
        $n?.delete(u), (c & ra) === 0 && (c & Un && (ht === null || (ht.f & Rs) === 0) && (l.f |= ra), Hi(u, nr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Hn) !== 0 && wr !== null && wr.add(d), r !== null ? r.push(d) : Vo(d);
      }
    }
}
function Ct(e) {
  if (typeof e != "object" || e === null || $r in e)
    return e;
  const t = wi(e);
  if (t !== Gc && t !== Vc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Yo(e), s = /* @__PURE__ */ $(0), o = na, l = (c) => {
    if (na === o)
      return c();
    var i = pt, u = na;
    Wn(null), wl(o);
    var d = c();
    return Wn(i), wl(u), d;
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
          var v = Ct(g ? c[i] : Qt), b = /* @__PURE__ */ $(v);
          return b;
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
            var b = r.get(v + "");
            b !== void 0 ? y(b, Qt) : v in c && (b = l(() => /* @__PURE__ */ $(Qt)), r.set(v + "", b));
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
function bl(e) {
  try {
    if (e !== null && typeof e == "object" && $r in e)
      return e[$r];
  } catch {
  }
  return e;
}
function Ju(e, t) {
  return Object.is(bl(e), bl(t));
}
var nn, Yi, Ui, Ki;
function Qu() {
  if (nn === void 0) {
    nn = window, Yi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Ui = wa(t, "firstChild").get, Ki = wa(t, "nextSibling").get, vl(e) && (e[xo] = void 0, e[ki] = null, e[ko] = void 0, e.__e = void 0), vl(r) && (r[So] = void 0);
  }
}
function Sr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function yr(e) {
  return (
    /** @type {TemplateNode | null} */
    Ui.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ls(e) {
  return (
    /** @type {TemplateNode | null} */
    Ki.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ yr(e);
}
function Ve(e, t = !1) {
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
function Wi() {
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
  r !== null && (r.f & kn) !== 0 && (e |= kn);
  var a = {
    ctx: vn,
    deps: null,
    nodes: null,
    f: e | tn | Un,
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
    ba !== null ? ba.push(a) : Fr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw An(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Pa) === 0 && (s = s.first, (e & Hn) !== 0 && (e & Tr) !== 0 && s !== null && (s.f |= Tr));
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
function Xo() {
  return pt !== null && !er;
}
function is(e) {
  const t = Rr(Us, null);
  return Kt(t, en), t.teardown = e, t;
}
function Lt(e) {
  td();
  var t = (
    /** @type {Effect} */
    ht.f
  ), r = !pt && (t & Kn) !== 0 && vn !== null && !vn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      vn
    );
    (a.e ??= []).push(e);
  } else
    return Gi(e);
}
function Gi(e) {
  return Rr(Sa | Qc, e);
}
function rd(e) {
  Fr.ensure();
  const t = Rr(Er | Pa, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ta(t, () => {
      An(t), a(void 0);
    }) : (An(t), a(void 0));
  });
}
function Ca(e) {
  return Rr(Sa, e);
}
function ad(e) {
  return Rr(ya | Pa, e);
}
function Ks(e, t = 0) {
  return Rr(Us | t, e);
}
function q(e, t = [], r = [], a = []) {
  Bu(a, t, r, (s) => {
    Rr(Us, () => {
      e(...s.map(n));
    });
  });
}
function La(e, t = 0) {
  var r = Rr(Hn | t, e);
  return r;
}
function Bn(e) {
  return Rr(Kn | Pa, e);
}
function Vi(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ar, a = pt;
    _l(!0), Wn(null);
    try {
      t.call(null);
    } finally {
      _l(r), Wn(a);
    }
  }
}
function Zo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && mr(() => {
      s.abort(ss);
    });
    var a = r.next;
    (r.f & Er) !== 0 ? r.parent = null : An(r, t), r = a;
  }
}
function sd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Kn) === 0 && An(t), t = r;
  }
}
function An(e, t = !0) {
  var r = !1;
  (t || (e.f & Jc) !== 0) && e.nodes !== null && e.nodes.end !== null && (od(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= yo, Zo(e, t && !r), rs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Vi(e), e.f ^= yo, e.f |= Ln;
  var s = e.parent;
  s !== null && s.first !== null && Xi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function od(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ls(e);
    e.remove(), e = r;
  }
}
function Xi(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ta(e, t, r = !0) {
  var a = [];
  Zi(e, a, !0);
  var s = () => {
    r && An(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Zi(e, t, r) {
  if ((e.f & kn) === 0) {
    e.f ^= kn;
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
        (s.f & Kn) !== 0 && (e.f & Hn) !== 0;
        Zi(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Cs(e) {
  Ji(e, !0);
}
function Ji(e, t) {
  if ((e.f & kn) !== 0) {
    e.f ^= kn, (e.f & en) === 0 && (Kt(e, tn), Fr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & Kn) !== 0;
      Ji(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Jo(e, t) {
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
function Wn(e) {
  pt = e;
}
let ht = null;
function pr(e) {
  ht = e;
}
let gr = null;
function Qi(e) {
  pt !== null && (gr ??= /* @__PURE__ */ new Set()).add(e);
}
let Tn = null, Cn = 0, Dn = null;
function ld(e) {
  Dn = e;
}
let $i = 1, Zr = 0, na = Zr;
function wl(e) {
  na = e;
}
function ec() {
  return ++$i;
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
      ) && Ii(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Un) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    $n === null && Kt(e, en);
  }
  return !1;
}
function tc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(gr !== null && gr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & un) !== 0 ? tc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Kt(o, tn) : (o.f & en) !== 0 && Kt(o, nr), Vo(
        /** @type {Effect} */
        o
      ));
    }
}
function nc(e) {
  var t = Tn, r = Cn, a = Dn, s = pt, o = gr, l = vn, c = er, i = na, u = e.f;
  Tn = /** @type {null | Value[]} */
  null, Cn = 0, Dn = null, pt = (u & (Kn | Er)) === 0 ? e : null, gr = null, Ma(e.ctx), er = !1, na = ++Zr, e.ac !== null && (mr(() => {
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
    if (Tn !== null) {
      var b;
      if (v || rs(e, Cn), h !== null && Cn > 0)
        for (h.length = Cn + Tn.length, b = 0; b < Tn.length; b++)
          h[Cn + b] = Tn[b];
      else
        e.deps = h = Tn;
      if (Xo() && (e.f & Un) !== 0)
        for (b = Cn; b < h.length; b++)
          (h[b].reactions ??= []).push(e);
    } else !v && h !== null && Cn < h.length && (rs(e, Cn), h.length = Cn);
    if (Ai() && Dn !== null && !er && h !== null && (e.f & (un | nr | tn)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      Dn.length; b++)
        tc(
          Dn[b],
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
      Dn !== null && (a === null ? a = Dn : a.push(.../** @type {Source[]} */
      Dn));
    }
    return (e.f & Ir) !== 0 && (e.f ^= Ir), g;
  } catch (w) {
    return zi(w);
  } finally {
    e.f ^= Rs, Tn = t, Cn = r, Dn = a, pt = s, gr = o, Ma(l), er = c, na = i;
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
  (Tn === null || !Ts.call(Tn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Un) !== 0 && (o.f ^= Un, o.f &= ~ra), o.v !== Qt && Ko(o), o.ac !== null && mr(() => {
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
  if ((t & Ln) === 0) {
    Kt(e, en);
    var r = ht, a = Ss;
    ht = e, Ss = (t & (Kn | Er)) === 0;
    try {
      (t & (Hn | xi)) !== 0 ? sd(e) : Zo(e), Vi(e);
      var s = nc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = $i;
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
    var a = ht !== null && (ht.f & Ln) !== 0;
    if (!a && (gr === null || !gr.has(e))) {
      var s = pt.deps;
      if ((pt.f & Rs) !== 0)
        e.rv < Zr && (e.rv = Zr, Tn === null && s !== null && s[Cn] === e ? Cn++ : Tn === null ? Tn = [e] : Tn.push(e));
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
      return ((l.f & en) === 0 && l.reactions !== null || ac(l)) && (c = Wo(l)), ea.set(l, c), c;
    }
    var i = (l.f & Un) === 0 && !er && pt !== null && (Ss || (pt.f & Un) !== 0), u = (l.f & oa) === 0;
    cs(l) && (i && (l.f |= Un), Ii(l)), i && !u && (Fi(l), rc(l));
  }
  if ($n?.has(e))
    return $n.get(e);
  if ((e.f & Ir) !== 0)
    throw e.v;
  return e.v;
}
function rc(e) {
  if (e.f |= Un, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & un) !== 0 && (t.f & Un) === 0 && (Fi(
        /** @type {Derived} */
        t
      ), rc(
        /** @type {Derived} */
        t
      ));
}
function ac(e) {
  if (e.v === Qt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ea.has(t) || (t.f & un) !== 0 && ac(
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
const Xa = Symbol("events"), sc = /* @__PURE__ */ new Set(), To = /* @__PURE__ */ new Set();
function oc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Ao.call(t, o), !o.cancelBubble)
      return mr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Qn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function dd(e, t, r, a = {}) {
  var s = oc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function It(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = oc(e, t, r, o);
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
    sc.add(e[t]);
  for (var r of To)
    r(e);
}
let yl = null;
function Ao(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  yl = e;
  var l = 0, c = yl === e && e[Xa];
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
    Wn(null), pr(null);
    try {
      for (var h, v = []; o !== null && o !== t; ) {
        try {
          var b = o[Xa]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && b.call(o, e);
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
      e[Xa] = t, delete e.currentTarget, Wn(d), pr(g);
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
function lc(e) {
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
  var r = (t & Mi) !== 0, a = (t & Mu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = lc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ yr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Yi ? document.importNode(s, !0) : s.cloneNode(!0)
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
  var a = !e.startsWith("<!>"), s = (t & Mi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        lc(o)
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
function Rn(e, t) {
  return /* @__PURE__ */ vd(e, t, "svg");
}
function ln(e = "") {
  {
    var t = Sr(e + "");
    return Aa(t, t), t;
  }
}
function Yn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Sr();
  return e.append(t, r), Aa(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ro = !0;
function j(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[So] ??= e.nodeValue) && (e[So] = r, e.nodeValue = `${r}`);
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
        var b = (
          /** @type {ComponentContext} */
          vn
        );
        o && (b.c = o), s && (a.$$events = s), Ro = l, i = e(v, a) || {}, Ro = !0, St();
      },
      c
    );
    var g = /* @__PURE__ */ new Set(), h = (v) => {
      for (var b = 0; b < v.length; b++) {
        var w = v[b];
        if (!g.has(w)) {
          g.add(w);
          var p = ud(w);
          for (const R of [t, document]) {
            var k = ps.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ps.set(R, k));
            var S = k.get(w);
            S === void 0 ? (R.addEventListener(w, Ao, { passive: p }), k.set(w, 1)) : k.set(w, S + 1);
          }
        }
      }
    };
    return h(Ys(sc)), To.add(h), () => {
      for (var v of g)
        for (const p of [t, document]) {
          var b = (
            /** @type {Map<string, number>} */
            ps.get(p)
          ), w = (
            /** @type {number} */
            b.get(v)
          );
          --w == 0 ? (p.removeEventListener(v, Ao), b.delete(v), b.size === 0 && ps.delete(p)) : b.set(v, w);
        }
      To.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return md.set(i, u), i;
}
let md = /* @__PURE__ */ new WeakMap();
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
        const c = this.#t.get(l);
        c && (An(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Jo(l, u), u.append(Sr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            An(l);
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
      r.includes(a) || (An(s.effect), this.#t.delete(a));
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
    ), s = Wi();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Sr();
        o.append(l), this.#t.set(t, {
          effect: Bn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Bn(() => r(this.anchor))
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
  var a = new Ws(e), s = r ? Tr : 0;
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
const bd = Symbol("NaN");
function zo(e, t, r) {
  var a = new Ws(e);
  La(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    bd), a.ensure(s, r);
  });
}
function Jn(e, t) {
  return t;
}
function _d(e, t, r) {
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
            Po(e, Ys(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
    Po(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Po(e, t, r = !0) {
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
      Jo(o, l);
    } else
      An(t[s], r);
  }
}
var xl;
function dt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & Si) !== 0;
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
      Yo(R) ? R : R == null ? [] : Ys(R)
    );
  }), h, v = /* @__PURE__ */ new Map(), b = !0;
  function w(R) {
    (S.effect.f & Ln) === 0 && (S.pending.delete(R), S.fallback = d, wd(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & vr) === 0 ? Cs(d) : (d.f ^= vr, Za(d, null, l)) : ta(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var k = La(() => {
    h = /** @type {V[]} */
    n(g);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      ft
    ), A = Wi(), N = 0; N < R; N += 1) {
      var K = h[N], H = a(K, N), C = b ? null : c.get(H);
      C ? (C.v && Ea(C.v, K), C.i && Ea(C.i, N), A && z.unskip_effect(C.e)) : (C = yd(
        c,
        b ? l : xl ??= Sr(),
        K,
        H,
        N,
        s,
        t,
        r
      ), b || (C.e.f |= vr), c.set(H, C)), O.add(H);
    }
    if (R === 0 && o && !d && (b ? d = Bn(() => o(l)) : (d = Bn(() => o(xl ??= Sr())), d.f |= vr)), R > O.size && au(), !b)
      if (v.set(z, O), A) {
        for (const [G, Y] of c)
          O.has(G) || z.skip_effect(Y.e);
        z.oncommit(w), z.ondiscard(p);
      } else
        w(z);
    n(g);
  }), S = { effect: k, items: c, pending: v, outrogroups: null, fallback: d };
  b = !1;
}
function Wa(e) {
  for (; e !== null && (e.f & Kn) === 0; )
    e = e.next;
  return e;
}
function wd(e, t, r, a, s) {
  var o = (a & pu) !== 0, l = t.length, c = e.items, i = Wa(e.effect.first), u, d = null, g, h = [], v = [], b, w, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      b = t[k], w = s(b, k), p = /** @type {EachItem} */
      c.get(w).e, (p.f & vr) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (b = t[k], w = s(b, k), p = /** @type {EachItem} */
    c.get(w).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & kn) !== 0 && (Cs(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & vr) !== 0)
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
          var z = h[0], A = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            Za(h[O], R, r);
          for (O = 0; O < v.length; O += 1)
            u.delete(v[O]);
          Lr(e, z.prev, A.next), Lr(e, d, z), Lr(e, A, R), i = R, d = A, k -= 1, h = [], v = [];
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
      C.pending.size === 0 && (Po(e, Ys(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var N = [];
    if (u !== void 0)
      for (p of u)
        (p.f & kn) === 0 && N.push(p);
    for (; i !== null; )
      (i.f & kn) === 0 && i !== e.fallback && N.push(i), i = Wa(i.next);
    var K = N.length;
    if (K > 0) {
      var H = (a & Si) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < K; k += 1)
          N[k].nodes?.a?.measure();
        for (k = 0; k < K; k += 1)
          N[k].nodes?.a?.fix();
      }
      _d(e, N, H);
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
    e: Bn(() => (o(t, i ?? r, u ?? s, c), () => {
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
  var a = new Ws(e);
  La(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
function xd(e, t, r) {
  var a = new Ws(e);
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
function ic() {
  const e = xr.now();
  xr.tasks.forEach((t) => {
    t.c(e) || (xr.tasks.delete(t), t.f());
  }), xr.tasks.size !== 0 && xr.tick(ic);
}
function Sd(e) {
  let t;
  return xr.tasks.size === 0 && xr.tick(ic), {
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
function kl(e) {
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
            var b = `translate(${o.left - v.left}px, ${o.top - v.top}px)`;
            h.transform = h.transform ? `${h.transform} ${b}` : b;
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
  function b() {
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
        b(),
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
        b(),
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
  if ((p.nodes.t ??= []).push(w), s && Ro) {
    var k = c;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Tr) !== 0; )
        for (; (S = S.parent) && (S.f & Hn) === 0; )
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
    var b = kl(d(0, 1));
    v.push(b, b);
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
        for (var A = Math.ceil(R / 16.666666666666668), N = 0; N <= A; N += 1) {
          var K = k + S * h(N / A), H = kl(d(K, 1 - K));
          O.push(H), z ||= H.overflow === "hidden";
        }
      z && (e.style.overflow = "hidden"), w = () => {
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
function cc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = cc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Ad() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = cc(e)) && (a && (a += " "), a += t);
  return a;
}
function Qo(e) {
  return typeof e == "object" ? Ad(e) : e ?? "";
}
const Sl = [...` 	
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
          (l === 0 || Sl.includes(a[l - 1])) && (c === a.length || Sl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function Ml(e, t = !1) {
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
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Ml(a)), s && (r += Ml(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function qe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[xo]
  );
  if (l !== r || l === void 0) {
    var c = Rd(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[xo] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function eo(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Nt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[ko]
  );
  if (s !== t) {
    var o = zd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[ko] = t;
  } else a && (Array.isArray(a) ? (eo(e, r?.[0], a[0]), eo(e, r?.[1], a[1], "important")) : eo(e, r, a));
  return a;
}
function Ja(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Yo(t))
      return Au();
    for (var a of e.options)
      a.selected = t.includes(El(a));
    return;
  }
  for (a of e.options) {
    var s = El(a);
    if (Ju(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function bs(e) {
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
function El(e) {
  return "__value" in e ? e.__value : e.value;
}
const Pd = Symbol("is custom element"), Cd = Symbol("is html"), Ld = tu ? "progress" : "PROGRESS";
function Or(e, t) {
  var r = $o(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Ld) || (e.value = t ?? "");
}
function Od(e, t) {
  var r = $o(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ie(e, t, r, a) {
  var s = $o(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[eu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Nd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function $o(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ki] ??= {
      [Pd]: e.nodeName.includes("-"),
      [Cd]: e.namespaceURI === Eu
    }
  );
}
var Tl = /* @__PURE__ */ new Map();
function Nd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Tl.get(t);
  if (r) return r;
  Tl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Wc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = wi(s);
  }
  return r;
}
function uc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Iu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = to(e) ? no(o) : o, r(o), ft !== null && a.add(ft), await Dr(), o !== (o = t())) {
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
  $t(t) == null && e.value && (r(to(e) ? no(e.value) : e.value), ft !== null && a.add(ft)), Ks(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ft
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
class el {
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
          el.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Id = /* @__PURE__ */ new el({
  box: "border-box"
});
function jr(e, t, r) {
  var a = Id.observe(e, () => r(e[t]));
  Ca(() => ($t(() => r(e[t])), a));
}
function ro(e, t) {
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
    return Ks(() => {
      l = c, c = [], $t(() => {
        ro(r(...c), e) || (t(e, ...c), l && ro(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & yo; )
        i = i.parent;
      const u = () => {
        c && ro(r(...c), e) && t(null, ...c);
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
  Ks(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Ca(s), is(() => {
    removeEventListener("scroll", s);
  });
}
function dc(e, t) {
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
  var v, b = !1;
  o ? [v, b] = Lu(() => (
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
  }, (r & _u) === 0)
    return w;
  if (g) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, z) {
        return arguments.length > 0 ? ((!z || p || b) && g(z ? w() : O), O) : w();
      })
    );
  }
  var k = !1, S = ((r & bu) !== 0 ? ns : os)(() => (k = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    ht
  );
  return (
    /** @type {() => V} */
    (function(O, z) {
      if (arguments.length > 0) {
        const A = z ? n(S) : o ? Ct(O) : O;
        return y(S, A), k = !0, c !== void 0 && (c = A), O;
      }
      return Ar && k || (R.f & Ln) !== 0 ? S.v : n(S);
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
function Al(e) {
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
  counts: (e, t) => hr("/api/triage/counts", { ...Al(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => hr("/api/triage/files"),
  screen: (e, t = {}) => hr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => hr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => hr("/api/triage/page", { ...Al(e), limit: r, ...t || {} }),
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
const Rl = ["B", "KB", "MB", "GB", "TB"];
function On(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Rl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Rl[r]}`;
}
function ut(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Hd, Yd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Mr(e, t = "long") {
  return (t === "long" ? Hd : Yd).format(Gs(e));
}
const Ud = new Intl.DateTimeFormat(void 0, { month: "long" }), tl = new Intl.DateTimeFormat(void 0, { month: "short" }), Kd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), fc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Gs(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Wd(e) {
  return e ? { name: tl.format(Gs(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Gd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Gs(e);
  return {
    month: tl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: fc.format(r)
  };
}
function Vd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Gs(e), s = e.slice(0, 4), o = Kd.format(a), l = fc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Ud : tl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const nl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], hc = "photos.days";
function Xd() {
  const e = localStorage.getItem(hc);
  return nl.some(({ value: t }) => t === e) ? e : "above";
}
function Zd(e) {
  return localStorage.setItem(hc, e), e;
}
async function _r(e, t) {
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
const zl = 2e3, jn = {
  status: () => _r(""),
  drives: () => _r("/drives"),
  shots: () => _r("/shots"),
  pick: () => _r("/pick", {}),
  scan: (e) => _r("/scan", e === void 0 ? {} : { source: e }),
  add: () => _r("/add", {}),
  stop: () => _r("/stop", {}),
  drop: () => _r("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += zl)
      await _r("/choose", { [e]: t.slice(r, r + zl) });
  }
}, Co = (e) => `/api/import/t/${e.s}.webp`, Jd = (e) => `/api/import/p/${e.s}.webp`, Qd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Os = (e) => Qd[e.hint], vc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Lo = (e) => e ? Mr(e) : "No reliable date";
function $d(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Vs(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Oo = (e, t, r = t + "s") => `${ut(e)} ${e === 1 ? t : r}`, No = (e, t) => [e && Oo(e, "photo"), t && Oo(t, "video")].filter(Boolean).join(" and "), Io = "http://www.w3.org/2000/svg", Vr = {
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
], Fo = /* @__PURE__ */ new Set();
let qn = { ...kr };
function tf() {
  return qn;
}
function ao(e) {
  qn = af(e), rl();
  for (const t of Fo) t(qn);
  return qn;
}
function nf(e) {
  return Fo.add(e), () => Fo.delete(e);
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
function Fn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Pl(e, t) {
  const r = 0.4 + cn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - cn(t, 0, 100) / 100) };
}
function Cl(e, t) {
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
    const b = v / u * (Math.PI / 2);
    d.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const g = [], h = (v, b, w, p) => {
    let k = Math.atan2(v, -b);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(p, w);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(Cl(S, r), 3);
    g.push(`rgba(255, 255, 255, ${R}) ${Ut(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, b, w] of sf)
    for (let p = 0; p <= u; p++) {
      const [k, S] = d[w ? u - p : p];
      h(v * (c + k), b * (i + S), v * k ** (a - 1), -b * S ** (a - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Ut(Cl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function rl() {
  const e = qn, t = document.documentElement.style, r = Pl(e.refFresnelRange, e.refFresnelHardness), a = Pl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Fn(e.tint)), t.setProperty("--glass-tint-light", Fn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Fn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Fn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Fn(e.control)), t.setProperty("--glass-ctl-light", Fn(e.controlLight)), t.setProperty("--glass-text-dark", Fn(e.ink)), t.setProperty("--glass-text-light", Fn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Fn(e.tally)), t.setProperty("--glass-tint-tally-light", Fn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Fn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Fn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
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
    const v = 1 - h / d, b = Math.asin(cn(v * v, 0, 1)), w = Math.asin(cn(Math.sin(b) / i, 0, 1));
    g[h] = Math.tan(b - w) * c;
  }
  return (h, v) => {
    const b = Math.max(-u(h, v), cf);
    if (b >= c) return null;
    const w = g[Math.round(b / c * d)];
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
  const b = v > 0 ? 127 / v : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    u[p] = 128 + cn(Math.round(g[w] * b), -127, 127), u[p + 1] = 128 + cn(Math.round(h[w] * b), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const so = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function oo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const ff = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, hf = 0;
function vf() {
  if (va) return va;
  const e = document.createElementNS(Io, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), va = document.createElementNS(Io, "defs"), e.appendChild(va), document.body.appendChild(e), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${ff}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function Vt(e) {
  const t = `glass-refract-${++hf}`, r = document.createElementNS(Io, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), vf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function g() {
    e.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), e.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function h() {
    const O = getComputedStyle(e), z = O.borderTopLeftRadius, A = Number.parseFloat(O.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: z.endsWith("px") ? Number.parseFloat(z) : qn.shapeRadius,
      shapeRoundness: A ? 2 ** A : qn.shapeRoundness
    };
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", of(a, s, h()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const O = h(), z = df(a, s, o, uf(a, s, O)), A = O.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${z.url}" result="map"/>` + oo(z.scale * (1 + A), so[0], "r") + oo(z.scale, so[1], "g") + oo(z.scale * (1 - A), so[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, g();
    const N = getComputedStyle(e).backdropFilter.includes("url(");
    N || (d = "", g()), e.classList.toggle("bends", N), u = i.map((K) => qn[K]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, b();
    }));
  }
  const p = new ResizeObserver(([O]) => {
    const z = O.borderBoxSize?.[0], A = z ? { w: Math.round(z.inlineSize), h: Math.round(z.blockSize) } : { w: Math.round(O.contentRect.width), h: Math.round(O.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, v(), w());
  });
  p.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), w();
  }
  S();
  const R = nf(() => {
    v(), i.map((O) => qn[O]).join(" ") !== u ? w() : g();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), p.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var gf = /* @__PURE__ */ P('<h2 class="svelte-6fjrsh"> </h2>'), pf = /* @__PURE__ */ P("<section><!> <!></section>");
function al(e, t) {
  let r = Q(t, "title", 3, ""), a = Q(t, "middle", 3, !1);
  var s = pf();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = gf(), g = f(d);
      q(() => j(g, r())), x(u, d);
    };
    J(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  us(i, () => t.children), Gt(s, (u) => Vt?.(u)), q(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var mf = /* @__PURE__ */ P('<span class="where svelte-7wjaef"> </span>'), bf = /* @__PURE__ */ Rn('<path d="m15 25 6.5 6.5L34 18"></path>'), _f = /* @__PURE__ */ Rn('<path d="M24 14v13M24 33.5v.1"></path>'), wf = /* @__PURE__ */ P(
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
    q(
      (d) => {
        ie(i, "title", t.batch.source), j(u, d);
      },
      [() => Vs(t.batch.source)]
    ), x(c, i);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      No(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && On(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && ut(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && ut(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && ut(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && ut(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && ut(n(s))
    ]
  ].filter((c) => c[1]));
  al(e, {
    middle: !0,
    children: (c, i) => {
      var u = Ef(), d = Ve(u);
      let g;
      var h = m(f(d));
      {
        var v = (K) => {
          var H = bf();
          x(K, H);
        }, b = (K) => {
          var H = _f();
          x(K, H);
        };
        J(h, (K) => {
          n(a).complete ? K(v) : K(b, -1);
        });
      }
      var w = m(d, 2);
      {
        var p = (K) => {
          var H = wf(), C = m(Ve(H), 2), G = m(f(C));
          r(G), x(K, H);
        }, k = (K) => {
          var H = yf(), C = m(Ve(H), 2), G = f(C);
          r(G), x(K, H);
        }, S = (K) => {
          var H = Sf(), C = m(Ve(H), 2), G = f(C), Y = m(G);
          r(Y);
          var ee = m(Y), ue = m(C, 2), Pe = f(ue);
          dt(Pe, 17, () => n(a).problems, (Z) => Z.name + Z.why, (Z, Le) => {
            var pe = xf(), ce = f(pe), ke = f(ce), re = m(ce, 2), be = f(re);
            q(() => {
              j(ke, n(Le).name), j(be, n(Le).why);
            }), x(Z, pe);
          });
          var oe = m(Pe, 2);
          {
            var ge = (Z) => {
              var Le = kf(), pe = f(Le);
              q((ce) => j(pe, `and ${ce ?? ""} more`), [
                () => ut(n(a).problem_count - n(a).problems.length)
              ]), x(Z, Le);
            };
            J(oe, (Z) => {
              n(a).problem_count > n(a).problems.length && Z(ge);
            });
          }
          q(
            (Z) => {
              j(G, `${Z ?? ""} in `), j(ee, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Oo(n(a).problem_count, "file")]
          ), x(K, H);
        };
        J(w, (K) => {
          n(a).complete ? K(p) : n(a).checked ? K(S, -1) : K(k, 1);
        });
      }
      var R = m(w, 2);
      dt(R, 21, () => n(l), ([K, H]) => K, (K, H) => {
        var C = /* @__PURE__ */ F(() => Qr(n(H), 2));
        let G = () => n(C)[0], Y = () => n(C)[1];
        var ee = Mf(), ue = f(ee), Pe = f(ue), oe = m(ue), ge = f(oe);
        q(() => {
          j(Pe, G()), j(ge, Y());
        }), x(K, ee);
      });
      var O = m(R, 2), z = f(O), A = m(z, 2), N = f(A);
      q(() => {
        g = qe(d, 0, "mark svelte-7wjaef", null, g, { bad: !n(a).complete }), j(N, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), X("click", z, function(...K) {
        t.onread?.apply(this, K);
      }), X("click", A, () => {
        t.onread(), location.assign("/");
      }), x(c, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Ot(["click"]);
const Af = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function sl(e) {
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
      c = v.find((b) => b.dataset.current === "true") ?? v[0];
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
function gc(e, t) {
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
  dt(i, 21, r, (d) => d.label, (d, g) => {
    var h = Rf(), v = f(h), b = f(v);
    q(() => j(b, n(g).label)), X("click", h, () => c(n(g))), x(d, h);
  }), gn(i, (d) => y(s, d), () => n(s)), Gt(i, (d) => Vt?.(d)), q(() => u = Nt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", i, function(...d) {
    sl?.apply(this, d);
  }), X("contextmenu", i, (d) => d.preventDefault()), rr(1, i, () => Ns, () => ({ duration: 140 })), rr(2, i, () => Ns, () => ({ duration: 90 })), x(e, i), St();
}
Ot(["keydown", "contextmenu", "click"]);
var Pf = /* @__PURE__ */ P('<button class="menu svelte-boz1c"> </button>'), Cf = /* @__PURE__ */ P('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function lo(e, t) {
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
      q(() => j(S, r())), X("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), x(p, k);
    };
    J(g, (p) => {
      r() && p(h);
    });
  }
  var v = m(g, 2);
  let b;
  var w = f(v);
  Gt(o, (p) => Vt?.(p)), gn(o, (p) => y(s, p), () => n(s)), q(() => {
    ie(o, "aria-label", t.title), j(i, t.title), b = qe(v, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), j(w, t.yes);
  }), It("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === n(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", v, function(...p) {
    t.onyes?.apply(this, p);
  }), x(e, o), St();
}
Ot(["click", "keydown"]);
const Wr = 236, Lf = 300, _a = 6, Ms = 8, Do = 12, Of = 42, Ll = 58, pc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function mc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: vc(r), items: [], twins: [] });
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
    s.length && (a = Ol(r, s, a, t)), s = [];
  }, l = mc(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    r.push({ day: c, top: a, height: Ll, indices: u }), a += Ll;
    for (const d of i) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Gr([g], t) < Wr * 0.8) {
        o();
        const b = [[]];
        for (const p of d.items)
          Gr([{ unit: d, items: b.at(-1) }], t) <= Wr && b.push([]), b.at(-1).push(p);
        const w = Gr([{ unit: d, items: b[0] }], t);
        b.forEach((p, k) => {
          const S = k === b.length - 1;
          a = Ol(r, [{ unit: d, items: p, first: !k, last: S }], a, t, w);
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
function bc(e, t) {
  return xa(e) || xa(t) ? Do : _a;
}
function Gr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= _a * (s.items.length - 1) + (xa(s) ? Ms * 2 : 0), o && (r -= bc(e[o - 1], s));
    for (const l of s.items) a += pc(l);
  }), a ? r / a : 1 / 0;
}
function Ol(e, t, r, a, s = 0) {
  const o = Gr(t, a), l = s ? Math.min(o, s) : o <= Lf ? o : Wr, c = Math.round(l), i = t.some(xa), { first: u, last: d } = t[0], g = i && u ? Of : 0, h = d ? Ms : _a;
  i && e.at(-1)?.panels?.length === 0 && (r += Do - _a);
  const v = [], b = [];
  let w = 0;
  t.forEach((k, S) => {
    S && (w += bc(t[S - 1], k));
    const R = Math.round(w);
    if (xa(k) && (w += Ms), k.items.forEach((O, z) => {
      z && (w += _a);
      const A = Math.round(w);
      w += pc(O) * l, v.push({ index: O.index, twin: O.twin, x: A, y: g, w: Math.round(w) - A, h: c });
    }), xa(k)) {
      w += Ms;
      const { g: O, size: z } = k.unit, A = s ? a : Math.round(w) - R;
      b.push({ g: O, size: z, x: R, w: A, h: g + c + h, label: u, last: d });
    }
  });
  const p = g + c + (i ? h : 0);
  return e.push({ top: r, height: p, tiles: v, panels: b }), r + p + (i ? d ? Do : 0 : _a);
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
function _c(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Df = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Nl(e, t, r, a = _c(t)) {
  const s = t.filter((l) => Es[e].has(l, a, r)), o = mc(s);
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
function wc(e) {
  try {
    const t = Uint8Array.from(atob(e), (Y) => Y.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, g = a >> 15, h = Math.max(3, g ? i ? 5 : 7 : a & 7), v = Math.max(3, g ? a & 7 : i ? 5 : 7);
    let b = i ? 6 : 5, w = 0;
    const p = (Y, ee, ue) => {
      const Pe = [];
      for (let oe = 0; oe < ee; oe++)
        for (let ge = oe ? 0 : 1; ge * ee < Y * (ee - oe); ge++) {
          const Z = t[b + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          Pe.push((Z / 7.5 - 1) * ue);
        }
      return Pe;
    }, k = p(h, v, c), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), O = h / v, z = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), N = document.createElement("canvas");
    N.width = z, N.height = A;
    const K = N.getContext("2d", { willReadFrequently: !0 }), H = K.createImageData(z, A), C = [], G = [];
    for (let Y = 0, ee = 0; Y < A; Y++)
      for (let ue = 0; ue < z; ue++, ee += 4) {
        let Pe = s, oe = o, ge = l;
        for (let ce = 0; ce < h; ce++) C[ce] = Math.cos(Math.PI / z * (ue + 0.5) * ce);
        for (let ce = 0; ce < v; ce++) G[ce] = Math.cos(Math.PI / A * (Y + 0.5) * ce);
        for (let ce = 0, ke = 0; ce < v; ce++)
          for (let re = ce ? 0 : 1; re * v < h * (v - ce); re++, ke++)
            Pe += k[ke] * C[re] * G[ce] * 2;
        for (let ce = 0, ke = 0; ce < 3; ce++)
          for (let re = ce ? 0 : 1; re < 3 - ce; re++, ke++) {
            const be = C[re] * G[ce] * 2;
            oe += S[ke] * be, ge += R[ke] * be;
          }
        const Z = Pe - 2 / 3 * oe, Le = (3 * Pe - Z + ge) / 2, pe = Le - ge;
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
  dt(i, 20, () => n(r), (v) => v, (v, b) => {
    var w = Bf();
    let p;
    var k = f(w);
    q(
      (S) => {
        p = qe(w, 1, "svelte-1q5l86f", null, p, S), j(k, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Os(t.shot) })
      ]
    ), x(v, w);
  });
  var u = m(i, 2), d = f(u);
  {
    var g = (v) => {
      var b = ln("Discard");
      x(v, b);
    }, h = (v) => {
      var b = qf(), w = Ve(b), p = f(w);
      q(() => j(p, t.shot.old ? "Turned down before" : "Discarded")), x(v, b);
    };
    J(d, (v) => {
      t.kept ? v(g) : v(h, -1);
    });
  }
  q(
    (v, b) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ie(a, "data-shot", t.shot.s), ie(a, "data-at", t.box.index), o = Nt(a, "", o, v), ie(l, "aria-label", t.shot.files[0]), ie(c, "src", b), ie(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${wc(t.shot.th)})` : null
      }),
      () => Co(t.shot)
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
const yc = "photos.theme", xc = "dark";
function ol() {
  return document.documentElement.dataset.theme === "light" ? "light" : xc;
}
function Uf() {
  const e = localStorage.getItem(yc), t = e === "dark" || e === "light" ? e : xc;
  return document.documentElement.dataset.theme = t, t;
}
function ll(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(yc, e), e;
}
var Kf = /* @__PURE__ */ Rn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Wf = /* @__PURE__ */ Rn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Gf = /* @__PURE__ */ P('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function jo(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(Ct(ol()));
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
  q(() => {
    ie(s, "title", n(a)), ie(s, "aria-label", n(a));
  }), X("click", s, () => y(r, ll(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), St();
}
Ot(["click"]);
var Vf = /* @__PURE__ */ P('<h1 class="svelte-1i8pk67">Add photos</h1>'), Xf = /* @__PURE__ */ P('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function kc(e, t) {
  kt(t, !0);
  let r = Q(t, "children", 3, void 0), a = Q(t, "wide", 3, !1), s = Q(t, "height", 15, 0);
  var o = Xf();
  let l;
  var c = f(o), i = f(c), u = f(i), d = m(i, 2), g = f(d);
  {
    var h = (p) => {
      var k = Yn(), S = Ve(k);
      us(S, r), x(p, k);
    }, v = (p) => {
      var k = Vf();
      x(p, k);
    };
    J(g, (p) => {
      r() ? p(h) : p(v, -1);
    });
  }
  var b = m(d, 2), w = f(b);
  jo(w, {}), Gt(c, (p) => Vt?.(p)), Ca(() => jr(c, "clientHeight", s)), q(() => l = qe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), X("click", u, () => location.assign("/")), x(e, o), St();
}
Ot(["click"]);
var Zf = /* @__PURE__ */ P('<span class="hint svelte-nogjv9"> </span>'), Jf = /* @__PURE__ */ P('<img alt="" decoding="sync" draggable="false"/>'), Qf = /* @__PURE__ */ P('<figcaption class="svelte-nogjv9">New</figcaption>'), $f = /* @__PURE__ */ P('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), eh = /* @__PURE__ */ P('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), th = /* @__PURE__ */ P('<span class="best svelte-nogjv9">Best</span> ', 1), nh = /* @__PURE__ */ P('<span class="which svelte-nogjv9"><!> alike</span>'), rh = /* @__PURE__ */ P('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ah = /* @__PURE__ */ P('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function sh(e, t) {
  kt(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((te) => te.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const te = t.members.findIndex((Ge) => Ge.g === n(a).g), Ee = t.members.filter((Ge) => Ge.g === n(a).g).length, Ye = Ee > r ? t.index : te + Math.floor((Ee - 1) / 2), Je = Math.max(0, Math.min(Ye - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Je, Je + r).map((Ge, Ie) => ({ item: Ge, at: Je + Ie }));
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
  var h = ah(), v = f(h), b = f(v), w = f(b), p = m(b, 2), k = f(p), S = m(p, 2);
  {
    var R = (te) => {
      var Ee = Zf(), Ye = f(Ee);
      q((Je) => j(Ye, Je), [() => Os(n(a))]), x(te, Ee);
    }, O = /* @__PURE__ */ F(() => Os(n(a)));
    J(S, (te) => {
      n(O) && te(R);
    });
  }
  var z = m(S, 4), A = f(z), N = m(z, 2);
  Gt(N, (te) => Vt?.(te));
  var K = m(v, 2), H = f(K);
  Gt(H, (te) => Vt?.(te));
  var C = m(H, 2);
  let G;
  var Y = f(C);
  dt(Y, 21, () => n(l), ({ item: te, at: Ee }) => te.s, (te, Ee) => {
    let Ye = () => n(Ee).item, Je = () => n(Ee).at;
    const Ge = /* @__PURE__ */ F(() => u(Ye()));
    var Ie = Jf();
    let Qe, xe;
    q(
      (Ce, Ne) => {
        ie(Ie, "src", Ce), Qe = qe(Ie, 1, "svelte-nogjv9", null, Qe, { now: Je() === t.index }), xe = Nt(Ie, "", xe, Ne);
      },
      [
        () => Jd(Ye()),
        () => ({
          width: `${n(Ge).w ?? ""}px`,
          height: `${n(Ge).h ?? ""}px`,
          "background-image": `url(${Co(Ye()) ?? ""})`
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
    var oe = (te) => {
      const Ee = /* @__PURE__ */ F(() => u(n(s)));
      var Ye = $f(), Je = f(Ye), Ge = f(Je);
      let Ie;
      var Qe = m(Je, 2), xe = f(Qe);
      q(
        (Ce) => {
          ie(Ge, "src", `/d/${n(s).s ?? ""}.webp`), Ie = Nt(Ge, "", Ie, {
            width: `${n(Ee).w ?? ""}px`,
            height: `${n(Ee).h ?? ""}px`
          }), j(xe, `Already in your library${Ce ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Lo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(te, Ye);
    };
    J(Pe, (te) => {
      n(s) && te(oe);
    });
  }
  var ge = m(Pe, 2);
  Gt(ge, (te) => Vt?.(te));
  var Z = m(K, 2), Le = f(Z);
  dt(Le, 21, () => n(o), ({ item: te, at: Ee }) => te.s, (te, Ee) => {
    let Ye = () => n(Ee).item, Je = () => n(Ee).at;
    var Ge = eh();
    let Ie;
    var Qe = f(Ge);
    q(
      (xe) => {
        Ie = qe(Ge, 1, "small svelte-nogjv9", null, Ie, {
          now: Je() === t.index,
          out: !t.kept[Ye().s],
          linked: Je() > 0 && t.members[Je() - 1].g === Ye().g
        }), ie(Ge, "aria-label", Ye().files[0]), ie(Qe, "src", xe);
      },
      [() => Co(Ye())]
    ), X("click", Ge, () => t.ongo(Je() - t.index)), x(te, Ge);
  }), gn(Le, (te) => y(g, te), () => n(g));
  var pe = m(Le, 2), ce = f(pe);
  {
    var ke = (te) => {
      var Ee = nh(), Ye = f(Ee);
      {
        var Je = (Ie) => {
          var Qe = th(), xe = m(Ve(Qe));
          q(() => j(xe, ` of ${t.group.length ?? ""}`)), x(Ie, Qe);
        }, Ge = (Ie) => {
          var Qe = ln();
          q((xe) => j(Qe, `${xe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(Ie, Qe);
        };
        J(Ye, (Ie) => {
          t.best ? Ie(Je) : Ie(Ge, -1);
        });
      }
      x(te, Ee);
    };
    J(ce, (te) => {
      t.group.length > 1 && te(ke);
    });
  }
  var re = m(ce, 2);
  let be;
  var _e = f(re), Se = m(re, 2), Te = f(Se), we = m(Te), $e = f(we), Ae = m(Se, 2);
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
  Gt(pe, (te) => Vt?.(te)), gn(h, (te) => y(d, te), () => n(d)), q(
    (te, Ee, Ye, Je) => {
      ie(h, "aria-label", n(a).files[0]), j(w, te), j(k, `${Ee ?? ""}${Ye ?? ""} · ${Je ?? ""}`), j(A, `${t.index + 1} of ${t.members.length ?? ""}`), H.disabled = t.index === 0, G = qe(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), ge.disabled = t.index === t.members.length - 1, be = qe(re, 1, "state svelte-nogjv9", null, be, { gone: !t.kept[n(a).s] }), j(_e, t.kept[n(a).s] ? "Keeping" : "Discarded"), j(Te, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), j($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Lo(vc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => On(n(a).bytes)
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
var oh = /* @__PURE__ */ P('<button> <span class="size svelte-1bn1j5r"> </span></button>'), lh = /* @__PURE__ */ P('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), ih = /* @__PURE__ */ P('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ch = /* @__PURE__ */ P("<div><!></div>"), uh = /* @__PURE__ */ P('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), dh = /* @__PURE__ */ P('<div class="row svelte-1bn1j5r"><!> <!></div>'), fh = /* @__PURE__ */ P('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), hh = /* @__PURE__ */ P('<p class="empty svelte-1bn1j5r"> </p>'), vh = /* @__PURE__ */ P('<p class="error svelte-1bn1j5r" role="alert"> </p>'), gh = /* @__PURE__ */ P('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Il = /* @__PURE__ */ P("<li> </li>"), ph = /* @__PURE__ */ P('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), mh = /* @__PURE__ */ P("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), bh = /* @__PURE__ */ P('<kbd class="svelte-1bn1j5r"> </kbd>'), _h = /* @__PURE__ */ P('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), wh = /* @__PURE__ */ P('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), yh = /* @__PURE__ */ P('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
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
  ), h = !1, v = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ $([]), p = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), O = /* @__PURE__ */ $(56);
  const z = /* @__PURE__ */ F(() => _c(n(s))), A = /* @__PURE__ */ F(() => new Set([...n(z).values()].filter((B) => B.length > 1).map((B) => io(B).s))), N = /* @__PURE__ */ F(() => Nf(n(u), n(k))), K = /* @__PURE__ */ F(() => n(N).rows.filter((B) => B.top + B.height > n(S) - a && B.top < n(S) + n(R) + a)), H = /* @__PURE__ */ F(() => {
    const B = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const T of n(s))
      n(o)[T.s] ? (B.keeping += 1, B.bytes += T.bytes, T.k === "video" && (B.videos += 1)) : T.old || (B.discarding += 1);
    return B;
  }), C = /* @__PURE__ */ F(() => No(n(H).keeping - n(H).videos, n(H).videos)), G = /* @__PURE__ */ F(() => Object.keys(Es).map((B) => [
    B,
    n(s).reduce((T, W) => T + (Es[B].has(W, n(z), n(o)) ? 1 : 0), 0)
  ]));
  async function Y() {
    try {
      y(s, Df((await jn.shots()).shots)), y(o, Object.fromEntries(n(s).map((B) => [B.s, B.keep])), !0), n(l) ? y(u, Nl(n(i), n(s), n(o))) : await oe(ue.view ?? n(i)), y(l, !0);
    } catch (B) {
      y(c, B.message, !0);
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
    const B = JSON.parse(sessionStorage.getItem(ee) ?? "{}");
    B.of === t.batch.created_at && (ue = B), Y();
  });
  async function oe(B) {
    Pe();
    const T = B === n(i) && n(l) ? 0 : ue[B] ?? 0;
    y(i, B, !0), y(u, Nl(B, n(s), n(o), n(z))), y(d, 0), y(g, h = !1, !0), await Dr(), scrollTo(0, T);
  }
  let ge = Promise.resolve();
  function Z(B) {
    for (const [T, W] of B) n(o)[T] = W;
    ge = ge.then(async () => {
      try {
        for (const T of [!0, !1]) {
          const W = B.filter((he) => he[1] === T).map((he) => he[0]);
          W.length && await jn.choose(T ? "keep" : "discard", W);
        }
        y(c, "");
      } catch (T) {
        await Y(), y(c, `That was not saved. ${T.message}`);
      }
    });
  }
  function Le(B) {
    const T = B.filter(([W, he]) => n(o)[W.s] !== he).map(([W, he]) => [W.s, he]);
    return T.length ? (y(w, [
      ...n(w),
      T.map(([W, he]) => [W, !he])
    ]), Z(T), !0) : !1;
  }
  function pe() {
    const B = n(w).at(-1);
    if (!B) return;
    y(w, n(w).slice(0, -1)), Z(B);
    const T = n(u).findIndex((W) => W.s === B[0][0]);
    T >= 0 && _e(T);
  }
  const ce = (B, T) => Le(n(z).get(B).map((W) => [W, T]));
  function ke(B) {
    const T = io(n(z).get(B));
    Le(n(z).get(B).map((W) => [W, W === T])), n(v) && n(u).includes(T) && _e(n(u).indexOf(T));
  }
  function re(B) {
    y(d, B, !0), h = y(v, !0);
  }
  function be(B) {
    const T = [
      { label: "Open", run: () => re(n(u).indexOf(B)) },
      {
        label: n(o)[B.s] ? "Discard" : "Keep",
        run: () => Le([[B, !n(o)[B.s]]])
      }
    ];
    return n(z).get(B.g).length < 2 ? T : [
      ...T,
      {
        label: "Keep only the best alike",
        run: () => ke(B.g)
      },
      { label: "Keep all alike", run: () => ce(B.g, !0) },
      { label: "Discard all alike", run: () => ce(B.g, !1) }
    ];
  }
  async function _e(B) {
    y(d, Math.min(Math.max(B, 0), n(u).length - 1), !0), y(g, h = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const T = Se(n(d));
    if (!T) return;
    const W = n(O) + 30;
    T.top < scrollY ? scrollTo({ top: T.top - 12 }) : T.top + T.height + W > scrollY + innerHeight - 90 && scrollTo({ top: T.top + T.height + W - innerHeight + 90 });
  }
  const Se = (B) => n(N).rows.find((T) => T.tiles?.some((W) => W.index === B));
  function Te() {
    const B = Se(n(d)), T = B && B.top + n(O) + 30 - scrollY;
    return h && B && T + B.height > n(O) && T < innerHeight;
  }
  function we(B) {
    if (!B.movementX && !B.movementY) return;
    const T = B.target.closest("[data-shot]");
    T && (y(d, Number(T.dataset.at), !0), h = !0, y(g, !1));
  }
  function $e(B) {
    if (n(b) || n(p) || !n(u).length || B.altKey || B.metaKey) return;
    const T = B.key.length === 1 ? B.key.toLowerCase() : B.key, W = n(u)[n(d)];
    if (B.ctrlKey) {
      if (T !== "z") return;
      pe();
    } else if (T === "Escape") y(v, !1);
    else if (T === "?") y(b, "keys");
    else if (T === "u") pe();
    else {
      if ((T === "Enter" || T === " ") && B.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Ae.has(T)) {
        if (!n(v) && !Te()) _e(te());
        else if (n(v) && (T === "ArrowUp" || T === "ArrowDown"))
          _e(Ff(n(u), n(d), T === "ArrowDown" ? 1 : -1));
        else if (T.startsWith("Arrow")) _e(If(n(N).rows, n(d), T));
        else if (T === "Enter" || T === " ")
          y(v, !n(v)), y(g, !0);
        else if (T === "a") ce(W.g, !0);
        else if (T === "b") ke(W.g);
        else if (T === "k") Le([[W, !0]]);
        else if ((T === "x" || T === "Delete") && B.shiftKey) ce(W.g, !1);
        else if (T === "x" || T === "Delete") {
          const he = n(o)[W.s];
          Le([[W, !he]]), he && n(v) && _e(n(d) + 1);
        }
      } else return;
    }
    !n(v) && !B.ctrlKey && T.length === 1 && y(g, h, !0), B.preventDefault();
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
  function Oe(B) {
    const T = B.filter((W) => n(u)[W].k === "video").length;
    return No(B.length - T, T);
  }
  function te() {
    return n(N).rows.find((T) => T.tiles?.some((W) => W.index !== void 0) && T.top >= scrollY)?.tiles.find((T) => T.index !== void 0).index ?? 0;
  }
  function Ee(B) {
    const T = n(z).get(B.g), W = T.filter((Me) => n(o)[Me.s]), he = B.size < T.length ? `${B.size} of ${T.length} alike` : `${T.length} alike`;
    return {
      several: T.length > 1,
      says: T.length > 1 ? he : "Like one you have",
      twin: T.length > 1 && T.some((Me) => Me.twin) ? "and like one you have" : "",
      keeping: W.length < T.length ? `keeping ${W.length ? ut(W.length) : "none"}` : "",
      best: W.length === 1 && W[0] === io(T),
      all: W.length === T.length,
      none: !W.length
    };
  }
  var Ye = yh();
  It("keydown", nn, $e), It("pagehide", nn, Pe);
  var Je = Ve(Ye);
  kc(Je, {
    wide: !0,
    get height() {
      return n(O);
    },
    set height(B) {
      y(O, B, !0);
    },
    children: (B, T) => {
      var W = Yn(), he = Ve(W);
      dt(he, 17, () => n(G), ([Me, je]) => Me, (Me, je) => {
        var Fe = /* @__PURE__ */ F(() => Qr(n(je), 2));
        let I = () => n(Fe)[0], D = () => n(Fe)[1];
        var ne = Yn(), me = Ve(ne);
        {
          var de = (ae) => {
            var ve = oh();
            let De;
            var Xe = f(ve), Ze = m(Xe), at = f(Ze);
            q(
              (Ke) => {
                De = qe(ve, 1, "menu", null, De, { on: n(i) === I() }), ie(ve, "aria-pressed", n(i) === I()), j(Xe, `${Es[I()].label ?? ""} `), j(at, Ke);
              },
              [() => ut(D())]
            ), X("click", ve, () => oe(I())), x(ae, ve);
          };
          J(me, (ae) => {
            (D() || I() === "all" || I() === n(i)) && ae(de);
          });
        }
        x(Me, ne);
      }), x(B, W);
    },
    $$slots: { default: !0 }
  });
  var Ge = m(Je, 2);
  let Ie;
  var Qe = f(Ge);
  let xe;
  dt(Qe, 21, () => n(K), (B) => B.top, (B, T) => {
    var W = Yn(), he = Ve(W);
    {
      var Me = (Fe) => {
        var I = dh();
        let D;
        var ne = f(I);
        dt(ne, 17, () => n(T).panels, (de) => de.x, (de, ae) => {
          var ve = ch();
          let De, Xe;
          var Ze = f(ve);
          {
            var at = (Ke) => {
              const et = /* @__PURE__ */ F(() => Ee(n(ae)));
              var wt = ih(), Mt = Ve(wt), zt = f(Mt), At = f(zt), Xt = m(zt, 2);
              {
                var mn = (qt) => {
                  var jt = ln();
                  q((le) => j(jt, le), [
                    () => [n(et).twin, n(et).keeping].filter(Boolean).join(", ")
                  ]), x(qt, jt);
                };
                J(Xt, (qt) => {
                  n(ae).w > 480 && qt(mn);
                });
              }
              var Pt = m(Mt, 2);
              {
                var ye = (qt) => {
                  var jt = lh(), le = Ve(jt), Be = m(le, 2), We = m(Be, 2);
                  q(() => {
                    le.disabled = n(et).best, Be.disabled = n(et).all, We.disabled = n(et).none;
                  }), X("click", le, () => ke(n(ae).g)), X("click", Be, () => ce(n(ae).g, !0)), X("click", We, () => ce(n(ae).g, !1)), x(qt, jt);
                };
                J(Pt, (qt) => {
                  n(et).several && qt(ye);
                });
              }
              q(() => j(At, n(et).says)), x(Ke, wt);
            };
            J(Ze, (Ke) => {
              n(ae).label && Ke(at);
            });
          }
          q(() => {
            De = qe(ve, 1, "panel svelte-1bn1j5r", null, De, { first: n(ae).label, last: n(ae).last }), Xe = Nt(ve, "", Xe, {
              left: `${n(ae).x ?? ""}px`,
              width: `${n(ae).w ?? ""}px`,
              height: `${n(ae).h ?? ""}px`
            });
          }), x(de, ve);
        });
        var me = m(ne, 2);
        dt(me, 17, () => n(T).tiles, (de) => de.twin ? `twin ${de.x}` : n(u)[de.index].s, (de, ae) => {
          var ve = Yn(), De = Ve(ve);
          {
            var Xe = (at) => {
              var Ke = uh();
              let et;
              var wt = f(Ke);
              q(() => {
                et = Nt(Ke, "", et, {
                  left: `${n(ae).x ?? ""}px`,
                  top: `${n(ae).y ?? ""}px`,
                  width: `${n(ae).w ?? ""}px`,
                  height: `${n(ae).h ?? ""}px`
                }), ie(wt, "src", `/t/${n(ae).twin.s ?? ""}.webp`);
              }), x(at, Ke);
            }, Ze = (at) => {
              const Ke = /* @__PURE__ */ F(() => n(u)[n(ae).index]);
              {
                let et = /* @__PURE__ */ F(() => n(A).has(n(Ke).s)), wt = /* @__PURE__ */ F(() => n(g) && n(d) === n(ae).index);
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
        }), q(() => D = Nt(I, "", D, {
          top: `${n(T).top ?? ""}px`,
          height: `${n(T).height ?? ""}px`
        })), x(Fe, I);
      }, je = (Fe) => {
        var I = fh();
        let D;
        var ne = f(I), me = m(ne), de = f(me);
        q(
          (ae, ve) => {
            D = Nt(I, "", D, { top: `${n(T).top ?? ""}px` }), j(ne, `${ae ?? ""} `), j(de, ve);
          },
          [
            () => Lo(n(T).day),
            () => Oe(n(T).indices)
          ]
        ), x(Fe, I);
      };
      J(he, (Fe) => {
        n(T).tiles ? Fe(Me) : Fe(je, -1);
      });
    }
    x(B, W);
  });
  var Ce = m(Qe, 2);
  {
    var Ne = (B) => {
      var T = hh(), W = f(T);
      q(() => j(W, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(B, T);
    };
    J(Ce, (B) => {
      n(l) && !n(u).length && B(Ne);
    });
  }
  var tt = m(Ge, 2);
  {
    var Ue = (B) => {
      var T = gh(), W = f(T);
      {
        var he = (at) => {
          var Ke = vh(), et = f(Ke);
          q(() => j(et, n(c) || r())), x(at, Ke);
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
      Gt(Me, (at) => Vt?.(at)), q(
        (at, Ke, et) => {
          Fe = Nt(je, "", Fe, at), j(D, Ke), me = qe(ne, 1, "svelte-1bn1j5r", null, me, { some: n(H).discarding }), j(de, et), De.disabled = !n(w).length, Xe.disabled = !n(l), j(Ze, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ut(n(s).length).length ?? ""}ch` }),
          () => ut(n(H).keeping),
          () => ut(n(H).discarding)
        ]
      ), X("click", ae, () => y(b, "cancel")), X("click", ve, () => y(b, "keys")), X("click", De, pe), X("click", Xe, () => y(b, "add")), x(B, T);
    };
    J(tt, (B) => {
      (n(l) || n(c)) && B(Ue);
    });
  }
  var He = m(tt, 2);
  {
    var st = (B) => {
      {
        let T = /* @__PURE__ */ F(() => be(n(p).shot));
        gc(B, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(T);
          },
          onclose: () => y(p, null)
        });
      }
    };
    J(He, (B) => {
      n(p) && B(st);
    });
  }
  var Et = m(He, 2);
  {
    var mt = (B) => {
      const T = /* @__PURE__ */ F(() => n(z).get(n(u)[n(d)].g));
      {
        let W = /* @__PURE__ */ F(() => n(A).has(n(u)[n(d)].s));
        sh(B, {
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
            return n(T);
          },
          ongo: (he) => _e(n(d) + he),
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
    J(Et, (B) => {
      n(v) && n(u)[n(d)] && B(mt);
    });
  }
  var vt = m(Et, 2);
  {
    var ot = (B) => {
      {
        let T = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), W = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}` : "Finish");
        lo(B, {
          get title() {
            return n(T);
          },
          get yes() {
            return n(W);
          },
          onno: () => y(b, ""),
          onyes: async () => {
            y(b, ""), await ge, t.onadd();
          },
          children: (he, Me) => {
            var je = ph(), Fe = f(je);
            {
              var I = (ve) => {
                var De = Il(), Xe = f(De);
                q((Ze) => j(Xe, `${Ze ?? ""} will be copied into the library.`), [() => On(n(H).bytes)]), x(ve, De);
              };
              J(Fe, (ve) => {
                n(C) && ve(I);
              });
            }
            var D = m(Fe, 2);
            {
              var ne = (ve) => {
                var De = Il(), Xe = f(De);
                q((Ze) => j(Xe, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => ut(n(H).discarding)]), x(ve, De);
              };
              J(D, (ve) => {
                n(H).discarding && ve(ne);
              });
            }
            var me = m(D, 2), de = m(f(me)), ae = f(de);
            q(
              (ve) => {
                ie(de, "title", t.batch.source), j(ae, ve);
              },
              [() => Vs(t.batch.source)]
            ), x(he, je);
          },
          $$slots: { default: !0 }
        });
      }
    }, Tt = (B) => {
      lo(B, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(b, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (T, W) => {
          var he = mh();
          x(T, he);
        },
        $$slots: { default: !0 }
      });
    }, ct = (B) => {
      lo(B, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(b, ""),
        onyes: () => y(b, ""),
        children: (T, W) => {
          var he = wh(), Me = Ve(he);
          dt(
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
              var me = _h(), de = Ve(me);
              dt(de, 20, () => D().split(" "), (De) => De, (De, Xe) => {
                var Ze = bh(), at = f(Ze);
                q(() => j(at, Xe)), x(De, Ze);
              });
              var ae = m(de, 2), ve = f(ae);
              q(() => j(ve, ne())), x(je, me);
            }
          ), x(T, he);
        },
        $$slots: { default: !0 }
      });
    };
    J(vt, (B) => {
      n(b) === "add" ? B(ot) : n(b) === "cancel" ? B(Tt, 1) : n(b) === "keys" && B(ct, 2);
    });
  }
  q(() => {
    Ie = Nt(Ge, "", Ie, { "padding-top": `${n(O) + 30}px` }), xe = Nt(Qe, "", xe, { height: `${n(N).height ?? ""}px` });
  }), Fd("y", () => n(S), (B) => y(S, B, !0)), dc("innerHeight", (B) => y(R, B, !0)), X("pointermove", Qe, we), jr(Qe, "clientWidth", (B) => y(k, B)), x(e, Ye), St();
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
    y(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    y(o, !0), y(c, "");
    try {
      const h = (await jn.pick()).path;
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
  al(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var b = Eh(), w = m(Ve(b), 2);
      dt(
        w,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var Y = kh(), ee = m(f(Y), 2), ue = f(ee), Pe = f(ue), oe = m(ue, 2), ge = f(oe), Z = m(ee, 2), Le = f(Z);
          q(
            (pe, ce) => {
              Y.disabled = !!n(l), ie(Y, "title", n(G).path), j(Pe, n(G).label || "Card"), j(ge, `${pe ?? ""} · ${ce ?? ""} on it`), j(Le, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => Vs(n(G).path, 40),
              () => On(n(G).used)
            ]
          ), X("click", Y, () => g(n(G).path)), x(C, Y);
        },
        (C) => {
          var G = Sh(), Y = f(G);
          q(() => j(Y, n(s) ? "Put a card in and it will show up here." : "")), x(C, G);
        }
      );
      var p = m(w, 2), k = m(f(p), 2), S = f(k);
      Li(S);
      var R = m(S, 2), O = f(R), z = m(R, 2);
      let A;
      var N = f(z);
      gn(z, (C) => y(i, C), () => n(i));
      var K = m(p, 2);
      {
        var H = (C) => {
          var G = Mh(), Y = f(G);
          q(() => j(Y, n(c) || r())), x(C, G);
        };
        J(K, (C) => {
          (n(c) || r()) && C(H);
        });
      }
      q(
        (C, G) => {
          ie(S, "title", n(a)), R.disabled = n(o), j(O, n(o) ? "Choosing…" : "Choose…"), A = qe(z, 1, "menu", null, A, C), z.disabled = G, j(N, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), It("submit", p, (C) => {
        C.preventDefault(), g(n(a));
      }), uc(S, () => n(a), (C) => y(a, C)), X("click", R, d), x(h, b);
    },
    $$slots: { default: !0 }
  }), St();
}
Ot(["click"]);
var Ah = /* @__PURE__ */ P('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Rh = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), zh = /* @__PURE__ */ P('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ph = /* @__PURE__ */ P('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Ch = /* @__PURE__ */ P('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Lh = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Oh = /* @__PURE__ */ P('<button class="menu">Cancel import</button>'), Nh = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Ih = /* @__PURE__ */ P('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Fh = /* @__PURE__ */ P('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(i) ? On(b) : ut(b), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), g = /* @__PURE__ */ F(() => n(d) > 0.05 ? $d(n(l).left) : ""), h = /* @__PURE__ */ F(() => a.filter(([b]) => b === "new" || t.batch?.counts[b])), v = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    al(e, {
      get title() {
        return n(b);
      },
      children: (w, p) => {
        var k = Fh(), S = Ve(k), R = f(S), O = m(S, 2);
        {
          var z = (A) => {
            var N = Ih(), K = Ve(N);
            zo(K, () => n(c), (pe) => {
              var ce = Ah();
              let ke;
              var re = f(ce);
              let be;
              q(
                (_e) => {
                  ke = qe(ce, 1, "track svelte-1p70u5a", null, ke, { unknown: t.running && !n(d) }), ie(ce, "aria-label", r[n(o)[n(c)]]), ie(ce, "aria-valuenow", _e), be = Nt(re, "", be, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(pe, ce);
            });
            var H = m(K, 2), C = f(H), G = f(C), Y = m(C, 2), ee = f(Y), ue = m(H, 2);
            dt(ue, 22, () => n(o), (pe) => pe, (pe, ce, ke) => {
              var re = zh();
              let be;
              var _e = f(re), Se = f(_e);
              {
                var Te = ($e) => {
                  var Ae = Rh();
                  x($e, Ae);
                };
                J(Se, ($e) => {
                  n(ke) < n(c) && $e(Te);
                });
              }
              var we = m(_e);
              q(() => {
                ie(re, "aria-current", n(ke) === n(c) ? "step" : void 0), be = qe(re, 1, "svelte-1p70u5a", null, be, {
                  done: n(ke) < n(c),
                  now: n(ke) === n(c),
                  still: !t.running
                }), j(we, ` ${r[ce] ?? ""}`);
              }), x(pe, re);
            });
            var Pe = m(ue, 2);
            {
              var oe = (pe) => {
                var ce = Ch(), ke = f(ce), re = f(ke), be = f(re), _e = m(re), Se = f(_e), Te = m(ke, 2);
                dt(Te, 17, () => n(h), ([we, $e]) => we, (we, $e) => {
                  var Ae = /* @__PURE__ */ F(() => Qr(n($e), 2));
                  let Oe = () => n(Ae)[0], te = () => n(Ae)[1];
                  var Ee = Ph(), Ye = f(Ee), Je = f(Ye), Ge = m(Ye), Ie = f(Ge);
                  q(
                    (Qe) => {
                      qe(Ee, 1, Qo(Oe()), "svelte-1p70u5a"), j(Je, Qe), j(Ie, te());
                    },
                    [
                      () => t.batch?.files ? ut(t.batch.counts[Oe()] ?? 0) : "–"
                    ]
                  ), x(we, Ee);
                }), q(
                  (we, $e) => {
                    j(be, we), j(Se, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ut(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${On(t.batch.bytes)}` : ""
                  ]
                ), x(pe, ce);
              };
              J(Pe, (pe) => {
                n(s) || pe(oe);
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
                var be = f(ke), _e = m(ke, 2);
                {
                  var Se = (we) => {
                    var $e = Oh();
                    X("click", $e, function(...Ae) {
                      t.oncancel?.apply(this, Ae);
                    }), x(we, $e);
                  };
                  J(_e, (we) => {
                    n(s) || we(Se);
                  });
                }
                var Te = m(_e, 2);
                q(
                  (we) => {
                    re = qe(ke, 1, "svelte-1p70u5a", null, re, we), j(be, n(v));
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
            q(
              (pe) => {
                j(G, `${pe ?? ""} `), j(ee, t.running ? n(g) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(A, N);
          };
          J(O, (A) => {
            t.running !== "drop" && A(z);
          });
        }
        q(
          (A) => {
            ie(S, "title", t.batch?.source), j(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? Vs(t.batch.source, 72) : ""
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
      y(r, await jn.status(), !0), y(a, "");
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
  var g = Yn(), h = Ve(g);
  {
    var v = (w) => {
      {
        let p = /* @__PURE__ */ F(() => n(r).error || n(a));
        xh(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(jn.add),
          oncancel: () => u(jn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, b = (w) => {
      var p = qh(), k = Ve(p);
      kc(k, {});
      var S = m(k, 2), R = f(S);
      {
        var O = (H) => {
          var C = jh(), G = f(C);
          q(() => j(G, n(a) || "Loading…")), x(H, C);
        }, z = (H) => {
          var C = Bh();
          x(H, C);
        }, A = (H) => {
          {
            let C = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Th(H, {
              onscan: (G) => u(() => jn.scan(G)),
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
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        J(R, (H) => {
          n(r) === null ? H(O) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? H(A, 2) : n(c) === "done" && !n(r).running ? H(N, 3) : H(K, -1) : H(z, 1);
        });
      }
      x(w, p);
    };
    J(h, (w) => {
      n(c) === "review" && !n(r).running ? w(v) : w(b, -1);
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
    this.#e = t, this.#n = Oi(r);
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
const Ra = "G:\\photos", Fl = [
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
function Sc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ra.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function il(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Gh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Dl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Fs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Dl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Dl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Vh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Mc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Vh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const _s = (e, t = xt, r = xt, a = xt, s = xt) => {
  var o = Xh(), l = f(o), c = f(l), i = m(l, 2), u = f(i), d = f(u), g = m(u, 2), h = f(g);
  q(
    (v, b) => {
      qe(l, 1, Qo(t()), "svelte-1vgp6n7"), j(c, r()), j(d, v), j(h, b);
    },
    [
      () => a() === void 0 ? "…" : ut(a()),
      () => a() === void 0 ? "" : On(s())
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
  _s(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = m(h, 2);
  _s(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = m(u, 2), w = m(f(b), 2), p = f(w);
  let k;
  var S = f(p);
  _s(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  _s(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var O = m(p, 2), z = f(O), A = m(w, 2);
  let N;
  var K = f(A);
  {
    var H = (ee) => {
      var ue = ln("This can take half a minute.");
      x(ee, ue);
    }, C = (ee) => {
      var ue = ln("Rules changed since this count. Recounting can take half a minute.");
      x(ee, ue);
    }, G = (ee) => {
      var ue = ln();
      q(() => j(ue, `Saved rules only, counted at ${s() ?? ""}.`)), x(ee, ue);
    }, Y = (ee) => {
      var ue = ln("Not counted yet.");
      x(ee, ue);
    };
    J(K, (ee) => {
      n(c) ? ee(H) : o() ? ee(C, 1) : a() ? ee(G, 2) : ee(Y, -1);
    });
  }
  q(() => {
    d = qe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = qe(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(c) }), O.disabled = n(c), j(z, n(c) ? "Counting…" : "Recount"), N = qe(A, 1, "svelte-1vgp6n7", null, N, { stale: o() });
  }), X("click", O, function(...ee) {
    t.onfiles?.apply(this, ee);
  }), x(e, i), St();
}
Ot(["click"]);
let jl = "";
var Qh = /* @__PURE__ */ P('<span class="badge"> </span>'), $h = /* @__PURE__ */ P('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), ev = /* @__PURE__ */ P('<button class="link">Clear</button>'), tv = /* @__PURE__ */ P('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), nv = /* @__PURE__ */ P('<span class="n"> </span>'), rv = /* @__PURE__ */ P('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), av = /* @__PURE__ */ P('<p class="quiet svelte-19tg5h7"> </p>'), sv = /* @__PURE__ */ P('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), ov = /* @__PURE__ */ P('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Ec(e, t) {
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
  }, c = (z) => {
    const [A, N] = [
      l[r()[z - 1]?.name],
      l[r()[z].name]
    ];
    return A !== void 0 && N !== void 0 && A !== N;
  };
  let i = /* @__PURE__ */ $(Ct(jl)), u = /* @__PURE__ */ $("");
  const d = (z) => a()[z] ?? [], g = /* @__PURE__ */ F(() => r().find((z) => z.name === n(i)) ?? r().find((z) => d(z.name).length > 0) ?? r().find((z) => z.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ F(() => (n(g)?.options ?? []).filter((z) => n(h).every((A) => z.label.toLowerCase().includes(A))));
  function b(z) {
    y(i, jl = z, !0), y(u, "");
  }
  function w(z) {
    z.key !== "Escape" || !n(u) || (z.preventDefault(), z.stopPropagation(), y(u, ""));
  }
  function p(z) {
    const A = d(n(g).name);
    s()(n(g).name, A.includes(z) ? A.filter((N) => N !== z) : [...A, z]);
  }
  var k = ov(), S = f(k);
  dt(S, 23, r, (z) => z.name, (z, A, N, K) => {
    const H = /* @__PURE__ */ F(() => d(n(A).name).length);
    var C = $h();
    let G;
    var Y = f(C), ee = f(Y), ue = m(Y, 2);
    {
      var Pe = (oe) => {
        var ge = Qh(), Z = f(ge);
        q(() => j(Z, n(H))), x(oe, ge);
      };
      J(ue, (oe) => {
        n(H) && oe(Pe);
      });
    }
    q(
      (oe) => {
        G = qe(C, 1, "item kind svelte-19tg5h7", null, G, oe), ie(C, "aria-selected", n(A) === n(g)), ie(C, "data-current", n(A) === n(g)), j(ee, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(g),
          starts: c(n(N))
        })
      ]
    ), X("click", C, () => b(n(A).name)), x(z, C);
  });
  var R = m(S, 2);
  {
    var O = (z) => {
      var A = sv(), N = f(A), K = f(N), H = f(K), C = m(K, 2);
      {
        var G = (oe) => {
          var ge = ev();
          X("click", ge, () => s()(n(g).name, [])), x(oe, ge);
        }, Y = /* @__PURE__ */ F(() => d(n(g).name).length);
        J(C, (oe) => {
          n(Y) && oe(G);
        });
      }
      var ee = m(N, 2);
      {
        var ue = (oe) => {
          var ge = tv();
          q(() => ie(ge, "aria-label", `Search ${n(g).title ?? ""}`)), X("keydown", ge, w), uc(ge, () => n(u), (Z) => y(u, Z)), x(oe, ge);
        };
        J(ee, (oe) => {
          n(g).options.length > o && oe(ue);
        });
      }
      var Pe = m(ee, 2);
      dt(
        Pe,
        21,
        () => n(v),
        (oe) => oe.value,
        (oe, ge) => {
          const Z = /* @__PURE__ */ F(() => d(n(g).name).includes(n(ge).value));
          var Le = rv();
          let pe;
          var ce = m(f(Le), 2), ke = f(ce), re = m(ce, 2);
          {
            var be = (_e) => {
              var Se = nv(), Te = f(Se);
              q((we) => j(Te, we), [() => ut(n(ge).count)]), x(_e, Se);
            };
            J(re, (_e) => {
              n(ge).count !== null && _e(be);
            });
          }
          q(() => {
            pe = qe(Le, 1, "item", null, pe, { on: n(Z) }), ie(Le, "aria-checked", n(Z)), ie(Le, "title", n(ge).label), j(ke, n(ge).label);
          }), X("click", Le, () => p(n(ge).value)), x(oe, Le);
        },
        (oe) => {
          var ge = av(), Z = f(ge);
          q((Le) => j(Z, Le), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(oe, ge);
        }
      ), q(() => {
        ie(A, "aria-label", n(g).title), j(H, n(g).title);
      }), x(z, A);
    };
    J(R, (z) => {
      n(g) && z(O);
    });
  }
  x(e, k), St();
}
Ot(["click", "keydown"]);
function Tc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function Ac(e, t) {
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
  us(l, () => t.children), gn(s, (c) => y(a, c), () => n(a)), Gt(s, (c) => Vt?.(c)), q(() => {
    ie(s, "aria-label", t.label), o = Nt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...c) {
    sl?.apply(this, c);
  }), rr(1, s, () => Ns, () => ({ duration: 180 })), rr(2, s, () => Ns, () => ({ duration: 110 })), x(e, s), St();
}
Ot(["keydown"]);
var iv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), cv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), uv = /* @__PURE__ */ P('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dv = /* @__PURE__ */ P("<!> <!>", 1), fv = /* @__PURE__ */ P('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hv = /* @__PURE__ */ P('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Rc(e, t) {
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
  let b;
  var w = m(h, 2);
  {
    var p = (R) => {
      var O = dv(), z = Ve(O);
      {
        var A = (H) => {
          var C = cv(), G = m(f(C), 2);
          dt(G, 21, () => n(l), (Y) => Y.value, (Y, ee) => {
            var ue = iv();
            let Pe;
            var oe = f(ue);
            q(() => {
              Pe = qe(ue, 1, "segment", null, Pe, { on: n(ee).value === n(c) }), ie(ue, "aria-checked", n(ee).value === n(c)), j(oe, n(ee).label);
            }), X("click", ue, () => d(n(ee).value)), x(Y, ue);
          }), x(H, C);
        };
        J(z, (H) => {
          n(l).length && H(A);
        });
      }
      var N = m(z, 2);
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
      var O = fv(), z = f(O), A = f(z), N = m(z, 2), K = f(N), H = m(K, 2);
      q(
        (C) => j(A, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ut(a().photos)]
      ), X("click", K, () => y(i, null)), X("click", H, () => {
        const C = n(i);
        y(i, null), o()(C);
      }), x(R, O);
    };
    J(k, (R) => {
      n(i) && R(S);
    });
  }
  q(() => {
    ie(h, "aria-checked", t.stacking.on), b = qe(v, 1, "switch", null, b, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), x(e, g), St();
}
Ot(["click"]);
const Yt = 4, ar = 220, zc = 340 / ar, Ds = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Bl = 384, vv = 0.9;
function gv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= Bl ? !1 : Math.max(t, r) * a >= Bl * vv;
}
const pv = 3;
function Xs(e, t) {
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
    for (; i < e.length && (u += sa(e[i]), d += sa(e[i]) * Xs(o, e[i]), i++, g = (r - Yt * (i - c - 1) + d) / u, !(g <= l)); )
      ;
    if (g > l && !a) break;
    s(c, i, Math.round(g > l * zc ? l : g)), c = i;
  }
  return c;
}
const cl = 28, Bo = 34, bv = 24, _v = 160 / ar, Pc = 300 / ar, wv = (e, t) => Math.min(t * _v, e * 0.3), yv = 4, ql = 64, Zs = 8;
function tr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Zs && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Hl = 2 ** 20;
function xv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(sa(e[i]) * Hl) / Hl;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Xs(a, e[i]), c.push(tr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const g = Yt * (u - i - 1) + (cl - Yt) * (d - 1);
      return (r - g + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function kv(e, t) {
  return e > t * Pc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Yl(e, t, r, a) {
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
  const i = a ? e.length : e.length - Zs, u = (w, p, k) => {
    const S = k > c * Pc;
    s(w, p, Math.round(S ? c : k), S);
  }, d = wv(r, c), { day: g, wide: h, fill: v } = xv(e, t, r, o, l);
  let b = t;
  for (; b < i; ) {
    const w = [];
    let p = b, k = !0;
    for (; p < i && p - b < ql; ) {
      const z = g(p), A = p > 0 && (p > t ? g(p - 1) : tr(e, p - 1, l)) === z;
      let N = p + 1;
      for (; N < i && g(N) === z; ) N++;
      if (A || v(p, N, 1) < d) break;
      if (N === i && !a) {
        k = !1;
        break;
      }
      w.push({ from: p, to: N }), p = N;
    }
    if (w.length) {
      if (!k || p === i && !a) return b;
      const z = Yl(w.length, d, c, (A, N) => v(w[A].from, w[N - 1].to, N - A));
      p - b >= ql && p < i && z.length > 2 && (z.length -= 2);
      for (const A of z) u(w[A.from].from, w[A.to - 1].to, A.height);
      b = w[z[z.length - 1].to - 1].to;
      continue;
    }
    if (!k) return b;
    const S = g(b);
    let R = b + 1;
    for (; R < i && g(R) === S; ) R++;
    for (; h(b, R) * c > r * yv; ) {
      let z = b + 1;
      for (; z < R && v(b, z, 1) > c; ) z++;
      u(b, z, v(b, z, 1)), b = z;
    }
    if (R === i && !a) return b;
    const O = b;
    for (const z of Yl(R - O, d, c, (A, N) => v(O + A, O + N, 1)))
      u(O + z.from, O + z.to, z.height);
    b = R;
  }
  return b;
}
const js = 28, Cc = 14;
function Mv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Zs;
  let u = t;
  for (; u < i; ) {
    let d = u, g = 0, h = r + Yt, v = 1 / 0;
    for (; d < i; ) {
      const w = sa(e[d]);
      if (g += w, h += w * Xs(o, e[d]) - Yt, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (h -= js + Yt + (d > u ? Cc : 0)), d++, v = h / g, v <= c) break;
    }
    if (v > c && !a) break;
    const b = v > c * zc;
    s(u, d, Math.round(b ? c : v), b), u = d;
  }
  return u;
}
function qo(e, t, r, a, s, o, l = null, c = !1, i = ar) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Yt : 0;
  const g = (h, v, b, w = !1) => {
    const p = [];
    for (let S = h; l && S < v; S++) {
      const R = tr(t, S, l), O = S > 0 ? tr(t, S - 1, l) : void 0;
      R !== O && p.push({ at: S, day: R, month: O === void 0 || R?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = p.length && !c ? Bo + (h > 0 ? bv : 0) : 0;
    e.push({ top: d + k, height: b, from: h, to: v, lead: k, loose: w, days: p, beside: c }), d += k + b + Yt;
  };
  return l ? (c ? Mv : Sv)(t, r, a, s, g, o, l, i) : mv(t, r, a, s, g, o, i);
}
function Br(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += js + Yt + (l > e.from ? Cc : 0) : l > e.from && (o += cl - Yt));
    const c = Xs(a, t[l]), i = Math.round(sa(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Yt;
  }
  return s;
}
function co(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Br(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Yt - js;
    return { ...o, beside: !0, leads: l === 0, x: c, w: js, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - cl / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - Bo, height: Bo };
  });
}
function Ev(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Ho(e, t) {
  return Ds[e] ? Ev(t, Ds[e].steps.length) : [];
}
function Lc(e, t, r, a) {
  const { steps: s, lean: o } = Ds[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, g = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: g(c), open: g(c + pv * (u + 1) / t) };
  });
}
function uo(e, t, r, a, s) {
  const o = xn(e, a.top, a.bottom);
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
const za = [95, 125, 165, ar, 290, 380], ul = za.flatMap((e, t) => t ? [Math.round(Math.sqrt(za[t - 1] * e)), e] : [e]);
function ka(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return ul.reduce((r, a) => t(a) < t(r) ? a : r);
}
const as = za[0], dl = za[za.length - 1], Oc = "photos.zoom";
function ts(e, t, r = za) {
  const a = ka(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Nc(e) {
  return 100 * Math.log(e / as) / Math.log(dl / as);
}
function Ic(e) {
  return Math.round(as * (dl / as) ** (e / 100));
}
function Tv() {
  const e = Number(localStorage.getItem(Oc));
  return e >= as && e <= dl ? e : ar;
}
function Av(e) {
  return localStorage.setItem(Oc, String(e)), e;
}
var Rv = /* @__PURE__ */ P('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), zv = /* @__PURE__ */ P('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ul(e, t) {
  kt(t, !0);
  const r = (g, h = xt, v = xt, b = xt, w = xt, p = xt, k = xt, S = xt, R = xt) => {
    const O = /* @__PURE__ */ F(() => ts(t.size, h()));
    var z = Rv(), A = f(z), N = f(A);
    q(() => {
      ie(z, "title", b()), ie(z, "aria-label", v()), ie(z, "aria-disabled", n(O) === null), ie(N, "x", w()), ie(N, "y", p()), ie(N, "width", k()), ie(N, "height", S()), ie(N, "rx", R());
    }), X("click", z, () => n(O) !== null && t.onzoom(n(O))), x(g, z);
  }, a = /* @__PURE__ */ F(() => Nc(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const v = ts(t.size, h, ul);
    v !== null && t.onzoom(v);
  }
  var o = zv(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var c = m(l, 2);
  let i;
  var u = m(f(c), 6), d = m(c, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (g) => {
      i = Nt(c, "", i, { "--at": n(a) / 100 }), ie(u, "aria-valuetext", `${g ?? ""} pixels tall`), Or(u, n(a));
    },
    [() => ka(t.size)]
  ), X("keydown", u, s), X("input", u, (g) => t.onzoom(Ic(g.currentTarget.valueAsNumber))), x(e, o), St();
}
Ot(["click", "keydown", "input"]);
var Pv = /* @__PURE__ */ P('<span class="badge"> </span>'), Cv = /* @__PURE__ */ P("Filters<!>", 1), Lv = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ P('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Nv = /* @__PURE__ */ P('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Iv = /* @__PURE__ */ P('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Fv = /* @__PURE__ */ P('<button class="link svelte-zne36e">Clear all</button>'), Dv = /* @__PURE__ */ P("<div><!> <!></div>"), jv = /* @__PURE__ */ P('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bv = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), Hv = /* @__PURE__ */ P('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Yv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Uv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Kv = /* @__PURE__ */ P('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wv = /* @__PURE__ */ P('<button class="menu go">Stack these</button>'), Gv = /* @__PURE__ */ P('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Vv = /* @__PURE__ */ P('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Xv = /* @__PURE__ */ P('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Zv = /* @__PURE__ */ P('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Jv(e, t) {
  kt(t, !0);
  const r = (D, ne = xt, me) => {
    let de = /* @__PURE__ */ os(() => Uo(me?.(), !1));
    var ae = Lv();
    let ve;
    var De = f(ae);
    {
      var Xe = (Ke) => {
        var et = ln();
        q(() => j(et, n(ce))), x(Ke, et);
      }, Ze = (Ke) => {
        var et = Cv(), wt = m(Ve(et));
        {
          var Mt = (zt) => {
            var At = Pv(), Xt = f(At);
            q(() => j(Xt, n(ke))), x(zt, At);
          };
          J(wt, (zt) => {
            n(ke) && zt(Mt);
          });
        }
        x(Ke, et);
      }, at = (Ke) => {
        var et = ln();
        q(() => j(et, c().on ? "Stacks" : "Stacks off")), x(Ke, et);
      };
      J(De, (Ke) => {
        ne() === "sort" ? Ke(Xe) : ne() === "filters" ? Ke(Ze, 1) : Ke(at, -1);
      });
    }
    q(() => {
      ve = qe(ae, 1, "menu svelte-zne36e", null, ve, { open: n(ee) === ne(), on: n(de) }), ie(ae, "aria-expanded", n(ee) === ne());
    }), X("click", ae, (Ke) => Ae(ne(), Ke)), x(D, ae);
  };
  let a = Q(t, "facets", 3, null), s = Q(t, "filters", 19, () => ({})), o = Q(t, "sort", 3, "newest"), l = Q(t, "dates", 3, null), c = Q(t, "stacking", 19, () => ({ on: !1, level: null })), i = Q(t, "total", 3, null), u = Q(t, "tiles", 3, null), d = Q(t, "stacked", 3, null), g = Q(t, "loading", 3, !1), h = Q(t, "day", 3, null), v = Q(t, "selecting", 3, !1), b = Q(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = Q(t, "onfilter", 3, () => {
  }), p = Q(t, "onsort", 3, () => {
  }), k = Q(t, "ondates", 3, () => {
  }), S = Q(t, "onstack", 3, () => {
  }), R = Q(t, "onzoom", 3, () => {
  }), O = Q(t, "onclear", 3, () => {
  }), z = Q(t, "onday", 3, () => {
  }), A = Q(t, "onleaveday", 3, () => {
  }), N = Q(t, "onselecting", 3, () => {
  }), K = Q(t, "oncopy", 3, () => {
  }), H = Q(t, "ondeselect", 3, () => {
  }), C = Q(t, "onstackthese", 3, null), G = Q(t, "fixing", 3, !1), Y = Q(t, "ontriage", 3, () => {
  }), ee = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), ue = /* @__PURE__ */ $(null), Pe = /* @__PURE__ */ $(0), oe = /* @__PURE__ */ $(null);
  const ge = /* @__PURE__ */ F(() => u() ?? i()), Z = /* @__PURE__ */ F(() => c().on ? d() ?? 0 : 0), Le = /* @__PURE__ */ F(() => Tc(a(), s())), pe = /* @__PURE__ */ F(() => a()?.sorts ?? []), ce = /* @__PURE__ */ F(() => n(pe).find((D) => D.value === o())?.label ?? o()), ke = /* @__PURE__ */ F(() => Object.values(s()).reduce((D, ne) => D + ne.length, 0)), re = /* @__PURE__ */ F(() => Ac(n(Le), s()));
  function be(D) {
    w()(D.dimension, s()[D.dimension].filter((ne) => ne !== D.value));
  }
  let _e = /* @__PURE__ */ $(!1);
  const Se = /* @__PURE__ */ F(() => n(ee) === "filters" ? n(_e) : n(re).length > 0), Te = { sort: 216, filters: 540, stacks: 304, more: 176 }, we = /* @__PURE__ */ F(() => Math.min(Te[n(ee)] ?? 0, n(Pe))), $e = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(oe)?.offsetLeft ?? 0) - 13, n(Pe) - n(we))));
  function Ae(D, ne) {
    y(oe, ne.currentTarget, !0), y(_e, n(re).length > 0), y(ee, n(ee) === D ? "" : D, !0);
  }
  function Oe() {
    y(ee, ""), n(oe)?.focus({ preventScroll: !0 });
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
  var Ge = Ve(Je), Ie = f(Ge), Qe = f(Ie);
  let xe;
  var Ce = f(Qe), Ne = f(Ce), tt = f(Ne), Ue = m(Ne, 2), He = f(Ue), st = m(Ue, 2);
  {
    var Et = (D) => {
      var ne = Ov(), me = m(Ve(ne), 2), de = f(me), ae = m(me, 2), ve = f(ae);
      q(
        (De) => {
          j(de, De), j(ve, n(Z) === 1 ? "stack" : "stacks");
        },
        [() => ut(n(Z))]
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
    var ct = (D) => {
      var ne = Nv(), me = Ve(ne), de = f(me), ae = m(me, 2), ve = f(ae), De = m(ve, 2), Xe = f(De), Ze = m(De, 2), at = m(ae, 2), Ke = f(at);
      r(Ke, () => "stacks", () => !c().on);
      var et = m(Ke, 2);
      Ul(et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = m(et, 2);
      jo(wt, {}), q(
        (Mt, zt, At) => {
          ie(ve, "title", Mt), ve.disabled = !h().previous, j(Xe, zt), ie(Ze, "title", At), Ze.disabled = !h().next;
        },
        [
          () => h().previous ? Mr(h().previous) : "No earlier photos",
          () => Mr(h().day),
          () => h().next ? Mr(h().next) : "No later photos"
        ]
      ), X("click", de, () => A()()), X("click", ve, () => z()(h().previous)), X("click", Ze, () => z()(h().next)), x(D, ne);
    }, B = (D) => {
      var ne = jv(), me = Ve(ne), de = f(me);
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
          let mn;
          var Pt = f(Xt);
          dt(Pt, 17, () => n(re), (jt) => jt.dimension + " " + jt.value, (jt, le) => {
            var Be = Iv(), We = f(Be), gt = f(We);
            q(() => {
              ie(Be, "title", `${n(le).title ?? ""}: ${n(le).label ?? ""}`), ie(Be, "aria-label", `Remove ${n(le).title ?? ""}: ${n(le).label ?? ""}`), j(gt, n(le).label);
            }), X("click", Be, () => be(n(le))), x(jt, Be);
          });
          var ye = m(Pt, 2);
          {
            var qt = (jt) => {
              var le = Fv();
              X("click", le, () => O()()), x(jt, le);
            };
            J(ye, (jt) => {
              n(re).length > 1 && jt(qt);
            });
          }
          q(() => mn = qe(Xt, 1, "chips svelte-zne36e", null, mn, { waiting: !n(Se) })), x(At, Xt);
        };
        J(Ze, (At) => {
          (n(re).length || n(Se)) && At(at);
        });
      }
      var Ke = m(me, 2), et = f(Ke);
      Ul(et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = m(et, 2);
      jo(wt, {});
      var Mt = m(wt, 2);
      let zt;
      q(() => {
        Xe = qe(De, 1, "menu svelte-zne36e", null, Xe, { on: v() }), ie(De, "aria-checked", v()), zt = qe(Mt, 1, "menu round svelte-zne36e", null, zt, { open: n(ee) === "more" }), ie(Mt, "aria-expanded", n(ee) === "more");
      }), X("click", De, () => N()(!v())), X("click", Mt, (At) => Ae("more", At)), x(D, ne);
    };
    J(Tt, (D) => {
      h() ? D(ct) : D(B, -1);
    });
  }
  Gt(vt, (D) => Vt?.(D));
  var T = m(vt, 2);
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
          var de = Yv(), ae = Ve(de);
          dt(ae, 23, () => n(pe), (Xe) => Xe.value, (Xe, Ze, at) => {
            var Ke = Bv();
            let et;
            var wt = f(Ke), Mt = f(wt);
            q(() => {
              et = qe(Ke, 1, "item svelte-zne36e", null, et, {
                pair: n(at) > 0 && n(at) % 2 === 0,
                on: n(Ze).value === o()
              }), ie(Ke, "aria-checked", n(Ze).value === o()), ie(Ke, "data-current", n(Ze).value === o()), j(Mt, n(Ze).label);
            }), X("click", Ke, () => {
              p()(n(Ze).value), Oe();
            }), x(Xe, Ke);
          });
          var ve = m(ae, 2);
          {
            var De = (Xe) => {
              var Ze = Hv(), at = m(f(Ze), 2);
              dt(at, 21, () => nl, (Ke) => Ke.value, (Ke, et) => {
                var wt = qv();
                let Mt;
                var zt = f(wt);
                q(() => {
                  Mt = qe(wt, 1, "segment", null, Mt, { on: n(et).value === l() }), ie(wt, "aria-checked", n(et).value === l()), j(zt, n(et).label);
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
          Ec(ne, {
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
            Rc(ne, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(de);
              },
              get selected() {
                return b();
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
    J(T, (D) => {
      n(ee) === "sort" ? D(W) : n(ee) === "filters" ? D(he, 1) : n(ee) === "stacks" ? D(Me, 2) : n(ee) === "more" && D(je, 3);
    });
  }
  gn(Ge, (D) => y(ue, D), () => n(ue));
  var Fe = m(Ge, 2);
  {
    var I = (D) => {
      var ne = Xv(), me = f(ne);
      {
        var de = (ve) => {
          var De = Gv(), Xe = Ve(De), Ze = f(Xe), at = f(Ze), Ke = m(Ze, 2), et = f(Ke), wt = m(Ke, 2);
          {
            var Mt = (Pt) => {
              var ye = Kv(), qt = m(Ve(ye), 2), jt = f(qt), le = m(qt, 2), Be = f(le);
              q(
                (We) => {
                  j(jt, We), j(Be, b().stacks === 1 ? "stack" : "stacks");
                },
                [() => ut(b().stacks)]
              ), x(Pt, ye);
            };
            J(wt, (Pt) => {
              b().stacks && Pt(Mt);
            });
          }
          var zt = m(Xe, 2);
          {
            var At = (Pt) => {
              var ye = Wv();
              q(() => ye.disabled = G()), X("click", ye, () => C()()), x(Pt, ye);
            };
            J(zt, (Pt) => {
              C() && Pt(At);
            });
          }
          var Xt = m(zt, 2), mn = m(Xt, 2);
          q(
            (Pt) => {
              j(at, Pt), j(et, b().photos === 1 ? "photo" : "photos");
            },
            [() => ut(b().photos)]
          ), X("click", Xt, () => K()()), X("click", mn, () => H()()), x(ve, De);
        }, ae = (ve) => {
          var De = Vv(), Xe = m(Ve(De), 2);
          X("click", Xe, () => N()(!1)), x(ve, De);
        };
        J(me, (ve) => {
          b().photos ? ve(de) : ve(ae, -1);
        });
      }
      Gt(ne, (ve) => Vt?.(ve)), rr(1, ne, () => Is, () => ({ duration: 180 })), rr(2, ne, () => Is, () => ({ duration: 120 })), x(D, ne);
    };
    J(Fe, (D) => {
      v() && !h() && D(I);
    });
  }
  q(
    (D) => {
      xe = qe(Qe, 1, "glass lifts tally svelte-zne36e", null, xe, { paired: c().on, loading: g() }), ie(Qe, "aria-busy", g()), j(tt, D), j(He, n(ge) === 1 ? "photo" : "photos"), ot = qe(vt, 1, "glass lifts bar svelte-zne36e", null, ot, { chipped: n(Se) });
    },
    [() => n(ge) === null ? "…" : ut(n(ge))]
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
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), v = parseFloat(o[`margin${d[0]}`]), b = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${c}: ${k * i}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * v}px;margin-${u[1]}: ${k * b}px;border-${u[0]}-width: ${k * w}px;border-${u[1]}-width: ${k * p}px;min-${c}: 0`
  };
}
var eg = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var a = eg(), s = f(a);
  q(() => ie(s, "d", r[t.name])), x(e, a);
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
  us(c, () => t.children), gn(o, (i) => y(a, i), () => n(a)), Gt(o, (i) => Vt?.(i)), q(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ie(o, "aria-label", t.label);
  }), X("keydown", o, function(...i) {
    sl?.apply(this, i);
  }), rr(1, o, () => s, () => ({ duration: 240 })), rr(2, o, () => s, () => ({ duration: 120 })), x(e, o), St();
}
Ot(["keydown"]);
var ng = /* @__PURE__ */ P('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function rg(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(!1);
  const a = /* @__PURE__ */ F(() => Nc(t.size) / 100);
  function s(w) {
    const p = ts(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = ng();
  let c, i;
  var u = f(l), d = f(u);
  Bs(d, { name: "smaller" });
  var g = m(u, 2), h = m(f(g), 4), v = m(g, 2), b = f(v);
  Bs(b, { name: "larger" }), q(
    (w, p) => {
      c = qe(l, 1, "zoom svelte-ta6yz", null, c, { held: n(r) }), i = Nt(l, "", i, { "--at": n(a) }), u.disabled = w, ie(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), Or(h, n(a) * 100), v.disabled = p;
    },
    [
      () => ts(t.size, -1) === null,
      () => ts(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", h, (w) => t.onzoom(Ic(w.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => y(r, !0)), X("pointerup", h, () => y(r, !1)), It("pointercancel", h, () => y(r, !1)), X("change", h, () => y(r, !1)), X("click", v, () => s(1)), x(e, l), St();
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
  let o = /* @__PURE__ */ os(() => Uo(s?.(), !1));
  var l = og(), c = f(l);
  Bs(c, {
    get name() {
      return t();
    }
  }), q(() => {
    ie(l, "aria-label", r()), l.disabled = n(o);
  }), X("click", l, function(...i) {
    a()?.apply(this, i);
  }), x(e, l);
}, Kl = (e, t = xt, r = xt, a = xt, s = xt) => {
  var o = cg();
  dt(o, 21, r, (l) => l.value, (l, c) => {
    var i = ig();
    let u;
    var d = f(i);
    q(() => {
      u = qe(i, 1, "segment svelte-cmxzsd", null, u, { on: n(c).value === a() }), ie(i, "aria-checked", n(c).value === a()), j(d, n(c).label);
    }), X("click", i, () => s()(n(c).value)), x(l, i);
  }), q(() => ie(o, "aria-label", t())), x(e, o);
};
var ag = /* @__PURE__ */ P('<span class="badge svelte-cmxzsd"> </span>'), sg = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <!></button>'), og = /* @__PURE__ */ P('<button class="tool svelte-cmxzsd"><!></button>'), lg = /* @__PURE__ */ P("<!> <!> <!>", 1), ig = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), cg = /* @__PURE__ */ P('<div class="segments" role="radiogroup" data-row=""></div>'), ug = /* @__PURE__ */ P('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), dg = /* @__PURE__ */ P('<div class="chips svelte-cmxzsd"></div>'), fg = /* @__PURE__ */ P('<small class="svelte-cmxzsd"> </small>'), hg = /* @__PURE__ */ P('<strong class="svelte-cmxzsd"> </strong> <!>', 1), vg = /* @__PURE__ */ P('<strong class="svelte-cmxzsd">Tap photos</strong>'), gg = /* @__PURE__ */ P('<button class="word go svelte-cmxzsd">Stack</button>'), pg = /* @__PURE__ */ P('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), mg = /* @__PURE__ */ P('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Wl = /* @__PURE__ */ P("<!> <!> <!> <!>", 1), bg = /* @__PURE__ */ P('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), _g = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), wg = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), yg = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><!></section>'), xg = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), kg = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Sg = /* @__PURE__ */ P('<div class="stacks svelte-cmxzsd"><!></div>'), Mg = /* @__PURE__ */ P('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Eg(e, t) {
  kt(t, !0);
  const r = (T, W = xt, he = xt, Me = xt, je) => {
    let Fe = /* @__PURE__ */ os(() => Uo(je?.(), 0));
    var I = sg();
    let D;
    var ne = f(I);
    Bs(ne, {
      get name() {
        return he();
      }
    });
    var me = m(ne, 2);
    {
      var de = (ae) => {
        var ve = ag(), De = f(ve);
        q(() => j(De, n(Fe))), x(ae, ve);
      };
      J(me, (ae) => {
        n(Fe) && ae(de);
      });
    }
    q(() => {
      D = qe(I, 1, "tool svelte-cmxzsd", null, D, { on: n(Y) === W() }), ie(I, "aria-label", Me()), ie(I, "aria-expanded", n(Y) === W());
    }), X("click", I, (ae) => $e(W(), ae)), x(T, I);
  }, a = (T) => {
    var W = lg(), he = Ve(W);
    r(he, () => "stacks", () => "stacks", () => "Stacks");
    var Me = m(he, 2);
    r(Me, () => "zoom", () => "zoom", () => "Zoom");
    var je = m(Me, 2);
    ga(je, () => n(oe) === "dark" ? "sun" : "moon", () => n(oe) === "dark" ? "White background" : "Black background", () => () => y(oe, ll(n(oe) === "dark" ? "light" : "dark"), !0)), x(T, W);
  };
  let s = Q(t, "facets", 3, null), o = Q(t, "filters", 19, () => ({})), l = Q(t, "sort", 3, "newest"), c = Q(t, "dates", 3, null), i = Q(t, "stacking", 19, () => ({ on: !1, level: null })), u = Q(t, "total", 3, null), d = Q(t, "tiles", 3, null), g = Q(t, "stacked", 3, null), h = Q(t, "loading", 3, !1), v = Q(t, "day", 3, null), b = Q(t, "selecting", 3, !1), w = Q(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = Q(t, "onfilter", 3, () => {
  }), k = Q(t, "onsort", 3, () => {
  }), S = Q(t, "ondates", 3, () => {
  }), R = Q(t, "onstack", 3, () => {
  }), O = Q(t, "onzoom", 3, () => {
  }), z = Q(t, "onclear", 3, () => {
  }), A = Q(t, "onday", 3, () => {
  }), N = Q(t, "onleaveday", 3, () => {
  }), K = Q(t, "onselecting", 3, () => {
  }), H = Q(t, "oncopy", 3, () => {
  }), C = Q(t, "onstackthese", 3, null), G = Q(t, "fixing", 3, !1), Y = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), ee = /* @__PURE__ */ $(0), ue = null, Pe = /* @__PURE__ */ $(null), oe = /* @__PURE__ */ $(Ct(ol()));
  const ge = /* @__PURE__ */ F(() => d() ?? u()), Z = /* @__PURE__ */ F(() => i().on ? g() ?? 0 : 0), Le = /* @__PURE__ */ F(() => Tc(s(), o())), pe = /* @__PURE__ */ F(() => Ac(n(Le), o())), ce = /* @__PURE__ */ F(() => b() && !v()), ke = (T, W) => `${ut(T)} ${T === 1 ? W : W + "s"}`, re = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, be = /* @__PURE__ */ F(() => s()?.sorts ?? []), _e = /* @__PURE__ */ F(() => n(be).flatMap((T, W) => W % 2 ? [] : [
    {
      name: re[T.value] ?? T.label,
      ways: n(be).slice(W, W + 2)
    }
  ])), Se = /* @__PURE__ */ F(() => n(_e).find(({ ways: T }) => T.some((W) => W.value === l()))), Te = /* @__PURE__ */ F(() => n(be).find((T) => T.value === l())?.label ?? "");
  function we(T) {
    p()(T.dimension, o()[T.dimension].filter((W) => W !== T.value));
  }
  function $e(T, W) {
    ue = W.currentTarget;
    const { left: he, width: Me } = ue.getBoundingClientRect();
    y(ee, he + Me / 2), y(Y, n(Y) === T ? "" : T, !0);
  }
  function Ae(T) {
    T.key !== "Escape" || !n(Y) || (y(Y, ""), ue?.focus({ preventScroll: !0 }));
  }
  function Oe(T) {
    !n(Y) || T.target.closest(".popover, .pill") || (T.preventDefault(), T.stopPropagation(), y(Y, ""));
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
    const T = document.documentElement.style, W = new ResizeObserver(() => T.setProperty("--header-h", `calc(${n(Pe).offsetHeight}px - var(--header-top))`));
    W.observe(n(Pe));
    for (const [he, Me] of Object.entries(te)) T.setProperty(he, Me);
    return () => {
      W.disconnect();
      for (const he in te) T.removeProperty(he);
    };
  });
  var Ee = Mg();
  It("keydown", nn, Ae), It("click", nn, Oe, !0);
  var Ye = Ve(Ee), Je = f(Ye);
  let Ge;
  var Ie = f(Je), Qe = m(Je, 2), xe = f(Qe), Ce = m(Qe, 2);
  {
    var Ne = (T) => {
      var W = dg();
      dt(W, 21, () => n(pe), (he) => he.dimension + " " + he.value, (he, Me) => {
        var je = ug(), Fe = f(je), I = f(Fe);
        q(() => {
          ie(je, "aria-label", `Remove ${n(Me).title ?? ""}: ${n(Me).label ?? ""}`), j(I, n(Me).label);
        }), X("click", je, () => we(n(Me))), x(he, je);
      }), x(T, W);
    };
    J(Ce, (T) => {
      n(pe).length && !v() && T(Ne);
    });
  }
  gn(Ye, (T) => y(Pe, T), () => n(Pe));
  var tt = m(Ye, 2);
  let Ue;
  var He = f(tt);
  {
    var st = (T) => {
      var W = mg(), he = Ve(W);
      ga(he, () => "close", () => "Stop selecting", () => () => K()(!1));
      var Me = m(he, 2), je = f(Me);
      {
        var Fe = (me) => {
          var de = hg(), ae = Ve(de), ve = f(ae), De = m(ae, 2);
          {
            var Xe = (Ze) => {
              var at = fg(), Ke = f(at);
              q((et) => j(Ke, et), [() => ke(w().stacks, "stack")]), x(Ze, at);
            };
            J(De, (Ze) => {
              w().stacks && Ze(Xe);
            });
          }
          q((Ze) => j(ve, Ze), [() => ke(w().photos, "photo")]), x(me, de);
        }, I = (me) => {
          var de = vg();
          x(me, de);
        };
        J(je, (me) => {
          w().photos ? me(Fe) : me(I, -1);
        });
      }
      var D = m(Me, 2);
      {
        var ne = (me) => {
          var de = pg(), ae = Ve(de), ve = m(ae, 2);
          {
            var De = (Xe) => {
              var Ze = gg();
              q(() => Ze.disabled = G()), X("click", Ze, () => C()()), x(Xe, Ze);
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
      x(T, W);
    }, Et = (T) => {
      var W = Wl(), he = Ve(W);
      ga(he, () => "close", () => "Back to all photos", () => () => N()());
      var Me = m(he, 2);
      ga(Me, () => "back", () => "Previous day", () => () => A()(v().previous), () => !v().previous);
      var je = m(Me, 2);
      ga(je, () => "next", () => "Next day", () => () => A()(v().next), () => !v().next);
      var Fe = m(je, 2);
      a(Fe), x(T, W);
    }, mt = (T) => {
      var W = Wl(), he = Ve(W);
      r(he, () => "filters", () => "filter", () => "Filters", () => n(pe).length);
      var Me = m(he, 2);
      r(Me, () => "sort", () => "sort", () => "Sort");
      var je = m(Me, 2);
      a(je);
      var Fe = m(je, 2);
      ga(Fe, () => "select", () => "Select", () => () => K()(!0)), x(T, W);
    };
    J(He, (T) => {
      n(ce) ? T(st) : v() ? T(Et, 1) : T(mt, -1);
    });
  }
  Gt(tt, (T) => Vt?.(T));
  var vt = m(tt, 2);
  {
    var ot = (T) => {
      ys(T, {
        label: "Filters",
        get from() {
          return n(ee);
        },
        children: (W, he) => {
          var Me = _g(), je = Ve(Me), Fe = m(f(je), 2);
          {
            var I = (me) => {
              var de = bg(), ae = Ve(de), ve = f(ae), De = m(ae, 2);
              q((Xe) => j(ve, Xe), [
                () => n(ge) === null ? "" : ke(n(ge), "photo")
              ]), X("click", De, () => z()()), x(me, de);
            };
            J(Fe, (me) => {
              n(pe).length && me(I);
            });
          }
          var D = m(je, 2), ne = f(D);
          Ec(ne, {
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
    }, Tt = (T) => {
      ys(T, {
        label: "Sort",
        get from() {
          return n(ee);
        },
        children: (W, he) => {
          var Me = kg(), je = m(Ve(Me), 2), Fe = f(je);
          dt(Fe, 21, () => n(_e), (de) => de.name, (de, ae) => {
            var ve = wg();
            let De;
            var Xe = f(ve), Ze = f(Xe);
            q(() => {
              De = qe(ve, 1, "item svelte-cmxzsd", null, De, { on: n(ae) === n(Se) }), ie(ve, "aria-checked", n(ae) === n(Se)), j(Ze, n(ae).name);
            }), X("click", ve, () => n(ae) !== n(Se) && k()(n(ae).ways[0].value)), x(de, ve);
          });
          var I = m(Fe, 2);
          {
            var D = (de) => {
              var ae = yg(), ve = f(ae);
              Kl(ve, () => "Order", () => n(Se).ways, l, k), x(de, ae);
            };
            J(I, (de) => {
              n(Se) && de(D);
            });
          }
          var ne = m(I, 2);
          {
            var me = (de) => {
              var ae = xg(), ve = m(f(ae), 2);
              Kl(ve, () => "Dates", () => nl, c, S), rr(3, ae, () => $v, () => ({ duration: 200 })), x(de, ae);
            };
            J(ne, (de) => {
              c() !== null && de(me);
            });
          }
          x(W, Me);
        },
        $$slots: { default: !0 }
      });
    }, ct = (T) => {
      ys(T, {
        label: "Stacks",
        get from() {
          return n(ee);
        },
        children: (W, he) => {
          var Me = Sg(), je = f(Me);
          {
            let Fe = /* @__PURE__ */ F(() => s()?.stacking), I = /* @__PURE__ */ F(() => !h() && u() !== null && u() === d());
            Rc(je, {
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
    }, B = (T) => {
      ys(T, {
        label: "Zoom",
        get from() {
          return n(ee);
        },
        slim: !0,
        children: (W, he) => {
          rg(W, {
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
    J(vt, (T) => {
      n(Y) === "filters" ? T(ot) : n(Y) === "sort" ? T(Tt, 1) : n(Y) === "stacks" ? T(ct, 2) : n(Y) === "zoom" && T(B, 3);
    });
  }
  q(
    (T, W) => {
      ie(Je, "aria-busy", h()), Ge = qe(Je, 1, "svelte-cmxzsd", null, Ge, { loading: h() }), j(Ie, T), j(xe, W), Ue = qe(tt, 1, "glass pill svelte-cmxzsd", null, Ue, { picking: n(ce) });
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
const Tg = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Gl = "That photo is no longer in the library.", Vl = "The file for that photo is not where it should be.", Ag = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Gl,
  "/api/reveal 404": Gl,
  "/api/reveal 403": Vl,
  "/api/reveal 409": Vl
};
function Rg(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Tg.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Ag[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function zg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Pg(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = zg } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var g = Cg(e), h = e.clientWidth / r.width / g, v = e.clientHeight / r.height / g, b = t.left + t.width * u, w = t.top + t.height * d, p = r.left + r.width * u, k = r.top + r.height * d, S = (b - p) * h, R = (w - k) * v, O = t.width / r.width, z = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (A, N) => {
      var K = N * S, H = N * R, C = A + N * O, G = A + N * z;
      return `transform: ${i} translate(${K}px, ${H}px) scale(${C}, ${G});`;
    }
  };
}
function Cg(e) {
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
function Lg(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Og(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Ng(e) {
  return { action: "remove", photos: [e.s] };
}
function Ig(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Fg(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Dg = 25;
function Xl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = sa(o) * r;
    s + Yt + l > t && (a.push([]), s = -Yt), a.at(-1).push(l), s += Yt + l;
  }
  return a;
}
function Zl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(sa)));
  const o = (d) => {
    const g = Xl(e, t, d).length;
    return g * d + Yt * (g - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Dg && a < s; d++) {
    const g = (a + s) / 2;
    o(g) ? a = g : s = g;
  }
  const l = Xl(e, t, a), c = (d) => d.reduce((g, h) => g + h, 0) + Yt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Yt * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = i;
    return d.map((v) => {
      const b = {
        x: Math.round(h),
        y: Math.round(u + g * (a + Yt)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return h += v + Yt, b;
    });
  });
}
function Jl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function jg(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const fo = (e) => {
  var t = Bg();
  x(e, t);
};
var Bg = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), qg = /* @__PURE__ */ P('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Hg = /* @__PURE__ */ P('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Yg = /* @__PURE__ */ P('<div class="picture svelte-5g1i2z"><!></div>'), Ug = /* @__PURE__ */ P('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Kg = /* @__PURE__ */ P('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Wg = /* @__PURE__ */ P('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Gg = /* @__PURE__ */ P("<div><!> <!></div>"), Vg = /* @__PURE__ */ P('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Xg = /* @__PURE__ */ P('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Zg = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Jg = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Qg = /* @__PURE__ */ P('<button class="reset svelte-5g1i2z" type="button"> </button>'), $g = /* @__PURE__ */ P('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function ep(e, t) {
  kt(t, !0);
  const r = (le, Be = xt) => {
    var We = qg(), gt = Ve(We), Wt = m(gt, 2);
    let Zt;
    q(
      (Gn) => {
        ie(gt, "src", `/t/${Be().s ?? ""}.webp`), ie(Wt, "src", `/d/${Be().s ?? ""}.webp`), ie(Wt, "decoding", n(Z) >= 0 ? "sync" : "async"), Zt = qe(Wt, 1, "svelte-5g1i2z", null, Zt, Gn);
      },
      [() => ({ loaded: n(ee).has(Be().id) })]
    ), It("load", Wt, () => y(ee, new Set(n(ee)).add(Be().id), !0)), x(le, We);
  };
  let a = Q(t, "frames", 19, () => []), s = Q(t, "cover", 3, null), o = Q(t, "origin", 3, null), l = Q(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = Q(t, "caption", 3, async () => null), i = Q(t, "onsameday", 3, null), u = Q(t, "name", 3, null), d = Q(t, "onfix", 3, () => {
  }), g = Q(t, "fixing", 3, !1), h = Q(t, "still", 3, !1), v = Q(t, "back", 3, !1), b = Q(t, "forward", 3, !1), w = Q(t, "onstep", 3, () => {
  }), p = Q(t, "onreveal", 3, () => {
  }), k = Q(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ $(Ct(document.documentElement.clientWidth)), R = /* @__PURE__ */ $(Ct(document.documentElement.clientHeight));
  const O = 84, z = 44, A = /* @__PURE__ */ F(() => n(S) < 640), N = /* @__PURE__ */ F(() => n(A) ? 64 : 28), K = /* @__PURE__ */ F(() => n(A) ? 12 : 72), H = /* @__PURE__ */ F(() => a().length > 1), C = /* @__PURE__ */ F(() => n(H) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ F(() => a().findIndex((le) => le.id === s()));
  let Y = /* @__PURE__ */ $(null), ee = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set()));
  const ue = /* @__PURE__ */ F(() => Math.max(0, n(S) - n(K) * 2)), Pe = /* @__PURE__ */ F(() => Math.max(0, n(R) - n(N) - O)), oe = /* @__PURE__ */ F(() => Zl(a(), n(ue), n(Pe)));
  let ge = /* @__PURE__ */ $(null);
  const Z = /* @__PURE__ */ F(() => jg(a(), n(ge))), Le = /* @__PURE__ */ F(() => n(oe).map((le, Be) => Be === n(Z) ? Zl([a()[Be]], n(ue), n(Pe))[0] : le)), pe = /* @__PURE__ */ F(() => n(Z) >= 0 ? `${n(Z) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ F(() => a()[n(Z) >= 0 ? n(Z) : Math.max(0, n(G))]);
  function ke(le, Be, We) {
    const gt = le.id === s() || We === n(Z) ? o() : l().get(le.id);
    return gt ? Jl(
      {
        x: gt.left - n(K),
        y: gt.top - n(be) - n(N),
        w: gt.width,
        h: gt.height
      },
      Be
    ) : null;
  }
  let re = window.scrollY, be = /* @__PURE__ */ $(0);
  Lt(() => {
    o(), re = window.scrollY;
  });
  let _e = /* @__PURE__ */ $(null);
  const Se = /* @__PURE__ */ F(() => n(ce)?.id);
  Lt(() => {
    const le = n(Se);
    let Be = !0;
    const We = setTimeout(
      async () => {
        const gt = await c()(le);
        Be && y(_e, gt, !0);
      },
      90
    );
    return () => {
      Be = !1, clearTimeout(We);
    };
  });
  const Te = 220, we = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ae = /* @__PURE__ */ $(null), Oe = null, te = 0;
  const Ee = (le) => n(Y)?.querySelectorAll(".frame")[le];
  function Ye() {
    Oe?.cancel(), Oe = null, y(Ae, null);
  }
  async function Je(le, Be) {
    const We = n(Y).querySelector(".frames").getBoundingClientRect(), gt = Ee(le).getBoundingClientRect();
    if (Ye(), y(ge, Be, !0), $e() || (y(Ae, a()[le].id, !0), await Dr(), !n(
      Y
      // closed meanwhile
    ))) return;
    const Wt = {
      x: gt.left - We.left,
      y: gt.top - We.top,
      w: gt.width,
      h: gt.height
    }, Zt = Ee(le)?.animate({ transform: [Jl(Wt, n(Le)[le]) ?? "none", "none"] }, {
      duration: Te,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Zt) return Ye();
    Oe = Zt, Zt.onfinish = () => Oe === Zt && Ye();
  }
  let Ge = !1;
  function Ie(le, Be) {
    n(st) || (Ge = Be, Je(le, { id: a()[le].id, at: le }), n(Y).focus({ preventScroll: !0 }));
  }
  async function Qe() {
    const le = n(Z);
    await Je(le, null), Ge && n(Y) && Ee(le)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function xe(le) {
    const Be = n(Z) + le;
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
    n(st) || (Ye(), y(be, window.scrollY - re), y(st, !0), Et = setTimeout(k(), He));
  }
  function vt(le, Be = !1) {
    if (n(st)) return;
    if (n(Z) < 0) {
      w()(le, Be);
      return;
    }
    const We = performance.now();
    Be && We - te < we || (te = We, xe(le));
  }
  function ot(le) {
    const Be = [...n(Y).querySelectorAll("button:not(:disabled)")].filter((Wt) => Wt.checkVisibility({ visibilityProperty: !0 })), We = Be.indexOf(document.activeElement), gt = We >= 0 || document.activeElement === n(Y);
    (le.shiftKey ? We > 0 : gt && We < Be.length - 1) || (le.preventDefault(), Be.at(le.shiftKey ? -1 : 0)?.focus());
  }
  function Tt(le) {
    if (!(le.altKey || le.ctrlKey || le.metaKey)) {
      if (le.key === "Tab") {
        ot(le);
        return;
      }
      if (le.key === "Escape") {
        n(Z) >= 0 && !n(st) ? Qe() : mt();
        return;
      }
      if ((le.key === "Enter" || le.key === " ") && le.target === n(Y)) {
        if (le.preventDefault(), le.repeat || !n(H)) return;
        n(Z) >= 0 ? Qe() : Ie(Math.max(0, n(G)), !1);
        return;
      }
      le.key !== "ArrowLeft" && le.key !== "ArrowRight" || (le.preventDefault(), vt(le.key === "ArrowLeft" ? -1 : 1, le.repeat));
    }
  }
  function ct(le) {
    le.button !== 0 || !n(Y).contains(le.target) || le.target.closest(".frame, .lane, .actions") || mt();
  }
  pn(() => (n(Y)?.focus(), Ue(), () => {
    Oe?.cancel(), clearTimeout(tt), clearTimeout(Et);
  }));
  var B = $g();
  It("keydown", nn, Tt), It("pointerdown", nn, ct), It("pointermove", nn, Ue);
  let T;
  Nt(B, "", {}, { "--leave": "220ms" });
  var W = f(B);
  let he, Me;
  dt(W, 31, a, (le) => le.id, (le, Be, We) => {
    var gt = Gg();
    let Wt, Zt;
    var Gn = f(gt);
    {
      var zr = (dn) => {
        var fn = Hg(), bn = f(fn);
        r(bn, () => n(Be)), q(() => ie(fn, "aria-label", n(We) === n(Z) ? "Back to the whole stack" : `Enlarge photo ${n(We) + 1} of ${a().length}${n(We) === n(G) ? ", the cover" : ""}`)), X("click", fn, (zn) => n(We) === n(Z) ? Qe() : Ie(n(We), zn.detail === 0)), x(dn, fn);
      }, la = (dn) => {
        var fn = Yg(), bn = f(fn);
        r(bn, () => n(Be)), x(dn, fn);
      };
      J(Gn, (dn) => {
        n(H) ? dn(zr) : dn(la, -1);
      });
    }
    var qr = m(Gn, 2);
    {
      var ia = (dn) => {
        var fn = Wg();
        let bn;
        var zn = f(fn);
        {
          var sr = (Vn) => {
            var bt = Ug(), Nn = f(bt);
            fo(Nn), x(Vn, bt);
          }, Oa = (Vn) => {
            var bt = Kg(), Nn = f(bt);
            fo(Nn), X("click", bt, () => d()("cover", n(Be))), x(Vn, bt);
          };
          J(zn, (Vn) => {
            n(We) === n(G) ? Vn(sr) : Vn(Oa, -1);
          });
        }
        var ca = m(zn, 2);
        q(() => bn = qe(fn, 1, "tools svelte-5g1i2z", null, bn, {
          small: n(Le)[n(We)].w < 264,
          tiny: n(Le)[n(We)].w < 130
        })), X("click", ca, () => d()("remove", n(Be))), x(dn, fn);
      };
      J(qr, (dn) => {
        n(H) && u() && dn(ia);
      });
    }
    q(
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
    ), Td(gt, () => Pg, () => ({ duration: n(Z) >= 0 || $e() ? 0 : 220 })), x(le, gt);
  });
  var je = m(W, 2);
  let Fe;
  var I = f(je);
  {
    var D = (le) => {
      var Be = Vg(), We = f(Be);
      q(() => j(We, n(pe))), x(le, Be);
    };
    J(I, (le) => {
      n(H) && le(D);
    });
  }
  var ne = m(I, 2), me = f(ne), de = m(ne, 2);
  {
    var ae = (le) => {
      var Be = Xg(), We = Ve(Be);
      let gt;
      var Wt = f(We);
      fo(Wt);
      var Zt = m(Wt, 1, !0), Gn = m(We, 2), zr = f(Gn);
      q(() => {
        gt = qe(We, 1, "crown svelte-5g1i2z", null, gt, { on: n(Z) === n(G) }), ie(We, "aria-disabled", n(Z) === n(G)), j(Zt, n(Z) === n(G) ? "Cover" : "Make cover"), j(zr, n(A) ? "Take out" : "Take out of stack");
      }), X("click", We, () => n(Z) !== n(G) && d()("cover", n(ce))), X("click", Gn, () => d()("remove", n(ce))), x(le, Be);
    }, ve = (le) => {
      var Be = Zg(), We = m(f(Be)), gt = f(We);
      q(
        (Wt) => {
          Be.disabled = !n(_e)?.day, j(gt, Wt);
        },
        [() => n(_e)?.day ? ut(n(_e).count) : ""]
      ), X("click", Be, () => i()(s())), x(le, Be);
    };
    J(de, (le) => {
      n(Z) >= 0 && u() ? le(ae) : i() && le(ve, 1);
    });
  }
  var De = m(de, 2);
  {
    var Xe = (le) => {
      var Be = Jg();
      q(() => ie(Be, "title", n(H) && n(Z) < 0 ? "Show the cover in its folder" : null)), X("click", Be, () => p()(n(ce))), x(le, Be);
    };
    J(De, (le) => {
      n(A) && n(Z) >= 0 || le(Xe);
    });
  }
  var Ze = m(De, 2);
  {
    var at = (le) => {
      var Be = Qg(), We = f(Be);
      q(() => j(We, n(H) ? "Reset stack" : "Put back in stack")), X("click", Be, () => d()("reset")), x(le, Be);
    }, Ke = /* @__PURE__ */ F(() => n(Z) < 0 && u() && (n(H) || Fg(u())));
    J(Ze, (le) => {
      n(Ke) && le(at);
    });
  }
  Gt(je, (le) => Vt?.(le));
  var et = m(je, 2);
  let wt, Mt;
  var zt = f(et);
  Gt(zt, (le) => Vt?.(le));
  var At = m(et, 2);
  let Xt, mn;
  var Pt = f(At);
  Gt(Pt, (le) => Vt?.(le));
  var ye = m(At, 2);
  let qt;
  var jt = f(ye);
  Gt(jt, (le) => Vt?.(le)), gn(B, (le) => y(Y, le), () => n(Y)), q(
    (le) => {
      T = qe(B, 1, "glass pane svelte-5g1i2z", null, T, {
        resting: n(Ne),
        leaving: n(st),
        still: h(),
        fixing: g()
      }), ie(B, "aria-label", n(C)), he = qe(W, 1, "frames svelte-5g1i2z", null, he, { one: n(Z) >= 0, moving: n(Ae) !== null }), Me = Nt(W, "", Me, { inset: `${n(N) ?? ""}px ${n(K) ?? ""}px 84px` }), Fe = qe(je, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: n(A) }), j(me, le), wt = qe(et, 1, "lane svelte-5g1i2z", null, wt, { narrow: n(A) }), Mt = Nt(et, "", Mt, {
        width: "44px",
        left: `${(n(A) ? n(K) : (n(K) - z) / 2) ?? ""}px`
      }), ie(zt, "title", `${n(Z) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ie(zt, "aria-label", n(Z) >= 0 ? "Previous in this stack" : "Previous"), zt.disabled = n(Z) >= 0 ? n(Z) === 0 : !v(), Xt = qe(At, 1, "lane svelte-5g1i2z", null, Xt, { narrow: n(A) }), mn = Nt(At, "", mn, {
        width: "44px",
        right: `${(n(A) ? n(K) : (n(K) - z) / 2) ?? ""}px`
      }), ie(Pt, "title", `${n(Z) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ie(Pt, "aria-label", n(Z) >= 0 ? "Next in this stack" : "Next"), Pt.disabled = n(Z) >= 0 ? n(Z) === a().length - 1 : !b(), qt = Nt(ye, "", qt, {
        width: "44px",
        right: `${(n(A) ? n(K) : (n(K) - z) / 2) ?? ""}px`
      }), ie(jt, "title", n(Z) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(_e)?.day ? Mr(n(_e).day, n(A) ? "short" : "long") : ""
    ]
  ), X("click", zt, () => vt(-1)), X("click", Pt, () => vt(1)), X("click", jt, mt), jr(B, "clientWidth", (le) => y(S, le)), jr(B, "clientHeight", (le) => y(R, le)), x(e, B), St();
}
Ot(["click"]);
var tp = /* @__PURE__ */ P('<span class="err svelte-uzy12d"> </span>'), np = /* @__PURE__ */ P('<span class="muted svelte-uzy12d"> </span>'), rp = /* @__PURE__ */ P(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), ap = /* @__PURE__ */ P('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function sp(e, t) {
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
  var l = ap(), c = f(l), i = f(c), u = m(c, 2);
  {
    var d = (h) => {
      var v = tp(), b = f(v);
      q(() => j(b, n(s))), x(h, v);
    }, g = (h) => {
      var v = Yn(), b = Ve(v);
      {
        var w = (k) => {
          var S = np(), R = f(S);
          q(
            (O) => j(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, p = (k) => {
          var S = rp(), R = f(S), O = f(R), z = m(R, 2), A = f(z);
          q(
            (N) => {
              j(O, N), j(A, n(r).command);
            },
            [() => ut(n(r).worklist)]
          ), x(k, S);
        };
        J(b, (k) => {
          n(r).worklist === 0 ? k(w) : k(p, -1);
        });
      }
      x(h, v);
    };
    J(u, (h) => {
      n(s) ? h(d) : n(r) && h(g, 1);
    });
  }
  q(() => {
    c.disabled = n(a), j(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), X("click", c, o), x(e, l), St();
}
Ot(["click"]);
var op = /* @__PURE__ */ P("<button> </button>"), lp = /* @__PURE__ */ P('<p class="bad svelte-1xjbga"> </p>'), ip = /* @__PURE__ */ P('<p class="muted svelte-1xjbga"> </p>'), cp = /* @__PURE__ */ Rn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), up = /* @__PURE__ */ Rn('<path d="m4 4 8 8M12 4l-8 8"></path>'), dp = /* @__PURE__ */ Rn('<circle cx="8" cy="8"></circle>'), fp = /* @__PURE__ */ P('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), hp = /* @__PURE__ */ P('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), vp = /* @__PURE__ */ P(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), gp = /* @__PURE__ */ P('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function pp(e, t) {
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
  var v = gp(), b = Ve(v), w = f(b), p = f(w), k = m(w, 2);
  {
    var S = (re) => {
      var be = op();
      let _e;
      var Se = f(be);
      q(() => {
        _e = qe(be, 1, "link svelte-1xjbga", null, _e, { bad: n(a).state === "failed" }), j(Se, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", be, () => y(s, !0)), x(re, be);
    };
    J(k, (re) => {
      n(a) && n(a).state !== "idle" && re(S);
    });
  }
  var R = m(b, 2), O = f(R), z = f(O), A = f(z), N = m(z, 2);
  {
    var K = (re) => {
      var be = lp(), _e = f(be);
      q(() => j(_e, n(o))), x(re, be);
    };
    J(N, (re) => {
      n(o) && re(K);
    });
  }
  var H = m(N, 2), C = f(H);
  {
    var G = (re) => {
      var be = ln();
      q(() => j(be, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(re, be);
    }, Y = (re) => {
      var be = ln("The grid now matches your rules.");
      x(re, be);
    }, ee = (re) => {
      var be = ln("This can take a few minutes. You can close this and it carries on.");
      x(re, be);
    };
    J(C, (re) => {
      n(a)?.state === "failed" ? re(G) : n(a)?.state === "done" ? re(Y, 1) : n(i) && re(ee, 2);
    });
  }
  var ue = m(H, 2);
  {
    var Pe = (re) => {
      var be = ip(), _e = f(be);
      q(() => j(_e, n(a).error)), x(re, be);
    };
    J(ue, (re) => {
      n(a)?.state === "failed" && re(Pe);
    });
  }
  var oe = m(ue, 2);
  dt(oe, 21, () => n(a)?.steps ?? [], Jn, (re, be) => {
    var _e = hp(), Se = f(_e), Te = f(Se), we = f(Te);
    {
      var $e = (Ce) => {
        var Ne = cp();
        x(Ce, Ne);
      }, Ae = (Ce) => {
        var Ne = up();
        x(Ce, Ne);
      }, Oe = (Ce) => {
        var Ne = dp();
        q(() => ie(Ne, "r", n(be).state === "running" ? 4 : 2)), x(Ce, Ne);
      };
      J(we, (Ce) => {
        n(be).state === "done" ? Ce($e) : n(be).state === "failed" ? Ce(Ae, 1) : Ce(Oe, -1);
      });
    }
    var te = m(Se, 2), Ee = f(te), Ye = m(Ee), Je = f(Ye), Ge = m(te, 2), Ie = f(Ge), Qe = m(Ge, 2);
    {
      var xe = (Ce) => {
        var Ne = fp(), tt = m(f(Ne), 2), Ue = f(tt);
        q(
          (He) => {
            Ne.open = n(be).state === "failed", j(Ue, He);
          },
          [() => n(be).log.join(`
`)]
        ), x(Ce, Ne);
      };
      J(Qe, (Ce) => {
        n(be).log.length && Ce(xe);
      });
    }
    q(() => {
      qe(_e, 1, Qo(n(be).state), "svelte-1xjbga"), j(Ee, r[n(be).name] ?? n(be).name), j(Je, `, ${n(be).state ?? ""}`), j(Ie, n(be).seconds === null ? "" : n(be).seconds + " s");
    }), x(re, _e);
  });
  var ge = m(oe, 2);
  {
    var Z = (re) => {
      var be = vp(), _e = m(f(be), 6), Se = f(_e);
      q(() => j(Se, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(re, be);
    };
    J(ge, (re) => {
      n(u) && re(Z);
    });
  }
  var Le = m(ge, 2), pe = f(Le), ce = f(pe), ke = m(pe, 2);
  Li(ke), gn(R, (re) => y(l, re), () => n(l)), q(() => {
    w.disabled = n(i), j(p, n(i) ? "Applying…" : "Apply to grid"), j(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), X("click", w, h), It("close", R, () => y(s, !1)), X("click", R, (re) => re.target === n(l) && y(s, !1)), X("click", ke, () => y(s, !1)), x(e, v), St();
}
Ot(["click"]);
var mp = /* @__PURE__ */ P('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ql = /* @__PURE__ */ P("<option> </option>"), bp = /* @__PURE__ */ P('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), _p = /* @__PURE__ */ P('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function wp(e, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ F(() => r() ? c[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(v) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, z = On(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const A = `${ut(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${z})`;
    return O > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function w(O, z) {
    const A = { ...r(), [O]: z };
    if (O === "column") {
      const N = c[z] ?? ["="];
      N.includes(A.op) || (A.op = N[0]), A.value = d.has(z) ? 0 : "";
    }
    O === "op" && z === "is null" && (A.value = null), O === "value" && d.has(A.column) && (A.value = Number(z) || 0), t.onedit(A);
  }
  var p = Yn(), k = Ve(p);
  {
    var S = (O) => {
      var z = mp(), A = f(z), N = f(A), K = m(A, 2);
      q((H) => j(N, `Showing ${H ?? ""}.`), [() => Fs(r()).toLowerCase()]), X("click", K, function(...H) {
        t.onclear?.apply(this, H);
      }), x(O, z);
    }, R = (O) => {
      var z = _p(), A = f(z), N = f(A), K = f(N);
      K.value = K.__value = "exclude";
      var H = m(K);
      H.value = H.__value = "include";
      var C;
      bs(N);
      var G = m(N, 2);
      dt(G, 21, () => l, Jn, (Ae, Oe) => {
        var te = Ql(), Ee = f(te), Ye = {};
        q(() => {
          j(Ee, i[n(Oe)]), Ye !== (Ye = n(Oe)) && (te.value = (te.__value = n(Oe)) ?? "");
        }), x(Ae, te);
      });
      var Y;
      bs(G);
      var ee = m(G, 2);
      dt(ee, 21, () => n(g), Jn, (Ae, Oe) => {
        var te = Ql(), Ee = f(te), Ye = {};
        q(() => {
          j(Ee, u[n(Oe)]), Ye !== (Ye = n(Oe)) && (te.value = (te.__value = n(Oe)) ?? "");
        }), x(Ae, te);
      });
      var ue;
      bs(ee);
      var Pe = m(ee, 2);
      {
        var oe = (Ae) => {
          var Oe = bp();
          q(() => Or(Oe, r().value ?? "")), X("input", Oe, (te) => w("value", te.currentTarget.value)), x(Ae, Oe);
        };
        J(Pe, (Ae) => {
          n(h) && Ae(oe);
        });
      }
      var ge = m(Pe, 2), Z = f(ge);
      Z.value = Z.__value = "end";
      var Le = m(Z);
      Le.value = Le.__value = "0";
      var pe;
      bs(ge);
      var ce = m(A, 2), ke = f(ce), re = f(ke), be = f(re), _e = m(re, 2), Se = f(_e), Te = m(ke, 2), we = f(Te), $e = m(Te, 2);
      q(
        (Ae, Oe, te) => {
          C !== (C = r().decision ?? "exclude") && (N.value = (N.__value = r().decision ?? "exclude") ?? "", Ja(N, r().decision ?? "exclude")), Y !== (Y = r().column) && (G.value = (G.__value = r().column) ?? "", Ja(G, r().column)), ue !== (ue = r().op) && (ee.value = (ee.__value = r().op) ?? "", Ja(ee, r().op)), pe !== (pe = Ae) && (ge.value = (ge.__value = Ae) ?? "", Ja(ge, Ae)), j(be, n(b)), ie(_e, "title", Oe), j(Se, te), Te.disabled = a(), j(we, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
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
      }), x(O, z);
    };
    J(k, (O) => {
      r() && t.screen.rule === !1 ? O(S) : r() && O(R, 1);
    });
  }
  x(e, p), St();
}
Ot(["click", "change", "input"]);
var yp = /* @__PURE__ */ P('<span class="svelte-aof9c2"> </span>'), xp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), kp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Sp = /* @__PURE__ */ P('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Mp(e, t) {
  kt(t, !0);
  let r = Q(t, "rules", 19, () => []), a = Q(t, "unmatched", 3, null), s = Q(t, "busy", 3, !1);
  var o = Sp(), l = f(o), c = m(f(l));
  {
    var i = (w) => {
      var p = yp(), k = f(p);
      q(() => j(k, r().length)), x(w, p);
    };
    J(c, (w) => {
      r().length && w(i);
    });
  }
  var u = m(l, 2), d = f(u), g = m(u, 2), h = f(g);
  dt(h, 19, r, (w) => w.id, (w, p, k) => {
    var S = xp(), R = f(S), O = f(R), z = m(R, 2), A = f(z), N = m(z, 2);
    let K;
    var H = f(N), C = m(N, 2), G = f(C), Y = m(C, 2), ee = f(Y), ue = m(ee, 2), Pe = m(ue, 2);
    q(
      (oe, ge, Z) => {
        j(O, n(k) + 1), ie(z, "title", n(p).predicate), j(A, oe), K = qe(N, 1, "dec svelte-aof9c2", null, K, { exclude: n(p).decision === "exclude" }), j(H, n(p).decision === "exclude" ? "Exclude" : "Keep"), j(G, `${ge ?? ""} files · ${Z ?? ""}`), ee.disabled = s() || n(k) === 0, ie(ee, "aria-label", `Move rule ${n(k) + 1} up`), ue.disabled = s() || n(k) === r().length - 1, ie(ue, "aria-label", `Move rule ${n(k) + 1} down`), Pe.disabled = s(), ie(Pe, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Fs(n(p).term),
        () => ut(n(p).paths),
        () => On(n(p).bytes)
      ]
    ), X("click", ee, () => t.onmove(n(p), n(k) - 1)), X("click", ue, () => t.onmove(n(p), n(k) + 1)), X("click", Pe, () => t.ondelete(n(p))), x(w, S);
  });
  var v = m(h, 2);
  {
    var b = (w) => {
      var p = kp(), k = m(f(p), 6), S = f(k);
      q((R, O) => j(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => ut(a().paths),
        () => On(a().bytes)
      ]), x(w, p);
    };
    J(v, (w) => {
      a() && w(b);
    });
  }
  q(() => j(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), St();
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
function Ep(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Tp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Tp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function $l(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function ho(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Ap(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Rp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Fc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Fc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function zp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Rp(e) + `
` + r;
}
function Pp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, g, h = null, v = !1, b = ar) {
      (!(u === a && d === s && h === o && v === l && b === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = v, c = b), e = i, !(a <= 0) && (r = qo(t, e, r, a, g, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = xn(t, i, i);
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
      const u = xn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, g) => Cp({ rows: t, items: e, width: a, look: s }, i, u, d, g)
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
function Cp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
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
  const b = (k) => Math.max(k.x - v, v - k.x - k.w, 0);
  return { at: Br(e[g], t, r, a).reduce(
    (k, S) => b(S) < b(k) ? S : k
  ).index, goal: v };
  function p(k) {
    return xn(e, k, k)[0];
  }
}
function Lp(e, t, r, a = null) {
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
function vo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Op = /* @__PURE__ */ P("<b> </b>"), Np = /* @__PURE__ */ P("<div><span> </span> <!></div>"), Ip = /* @__PURE__ */ P('<div role="presentation" aria-hidden="true"></div>');
function Fp(e, t) {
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
  const g = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ F(() => Lp(r(), n(g), n(l), n(d))), v = /* @__PURE__ */ F(() => n(h).rungs), b = /* @__PURE__ */ F(() => n(c) === null || !n(v).length ? null : vo(n(h), n(c))), w = /* @__PURE__ */ F(() => {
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
    G.button !== 0 || !n(v).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), y(i, !0), y(c, R(G), !0), k(vo(n(h), n(c))));
  }
  function z(G) {
    const Y = n(c);
    y(c, R(G), !0), n(i) && n(c) !== Y && k(vo(n(h), n(c)));
  }
  function A(G) {
    y(i, !1), y(c, null), G.pointerType !== "mouse" && y(u, !1);
  }
  function N() {
    n(i) || (y(u, !1), y(c, null));
  }
  var K = Ip();
  let H, C;
  dt(K, 21, () => r().length > 1 ? n(v) : [], (G) => G.year, (G, Y) => {
    const ee = /* @__PURE__ */ F(() => n(o)?.startsWith(n(Y).year));
    var ue = Np();
    let Pe, oe;
    var ge = f(ue);
    let Z;
    var Le = f(ge), pe = m(ge, 2);
    dt(pe, 17, () => n(Y).slots, Jn, (ce, ke, re) => {
      var be = Op();
      let _e;
      Nt(be, "", {}, { "--slot": re + 1 });
      var Se = f(be);
      q(
        (Te) => {
          _e = qe(be, 1, "svelte-13u5rpl", null, _e, Te), j(Se, n(ke) ? n(w)[re] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n(ee) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(b)?.day
          })
        ]
      ), x(ce, be);
    }), q(
      (ce, ke) => {
        Pe = qe(ue, 1, "rung svelte-13u5rpl", null, Pe, { open: n(h).named && n(Y).year === n(d) }), oe = Nt(ue, "", oe, { "--y": `${n(Y).y ?? ""}px` }), Z = qe(ge, 1, "svelte-13u5rpl", null, Z, ce), j(Le, ke);
      },
      [
        () => ({
          here: n(ee),
          aim: n(b)?.day.startsWith(n(Y).year)
        }),
        () => n(Y).year.slice(2)
      ]
    ), x(G, ue);
  }), q(() => {
    H = qe(K, 1, "edge svelte-13u5rpl", null, H, { using: n(u) }), ie(K, "hidden", a()), C = Nt(K, "", C, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), It("pointerenter", K, () => y(u, !0)), X("pointerdown", K, O), X("pointermove", K, z), X("pointerup", K, A), It("pointercancel", K, A), It("pointerleave", K, N), jr(K, "clientHeight", (G) => y(l, G)), x(e, K), St();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const Dp = 1.35, jp = 1.55, Bp = 1.1, qp = 25, Hp = 15;
function Yp({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? qp : Hp, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, g = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: g };
}
function ei(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = ul.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? jp : Dp));
  return r ? l.find((c) => s(r(c), r(e)) >= Bp) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const ti = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Up(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Kp({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Wp(e, t, r, a) {
  const s = (w, p) => {
    const k = w.rows[p];
    return Br(k, w.items, w.width, w.look).map(({ index: S, x: R, w: O, dy: z }) => ({
      index: S,
      x: R,
      y: k.top + z,
      w: O,
      h: k.height - z,
      top: k.top
    }));
  }, o = xn(e.rows, ...r), l = xn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Vp(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), g = [], h = ({ x: w, w: p }) => w + p <= 0 || w >= e.width, v = (w, [p, k]) => w.top + w.height >= p && w.top <= k;
  for (const [w, p] of u) {
    if (!v(e.rows[w], r) && !v(t.rows[p], a)) continue;
    const k = s(e, w), S = s(t, p), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), z = (A, N) => A[N - A[0].index];
    for (const A of k) {
      const { index: N } = A, K = N >= R && N <= O, H = N < R ? R : O, C = K ? z(S, N) : ni(A, z(k, H), z(S, H));
      g.push({ index: N, a: A, b: C, only: K ? 0 : -1, fade: K || h(C) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: N } = A;
      if (N >= R && N <= O) continue;
      const K = N < R ? R : O, H = ni(A, z(S, K), z(k, K));
      g.push({ index: N, a: H, b: A, only: 1, fade: h(H) ? 0 : 1 });
    }
  }
  const b = (w, p, k, S, R) => {
    const [O, z] = Hs(w.rows, c, i);
    for (let A = O; A <= z; A++) {
      if (S.has(A) || !v(w.rows[A], k)) continue;
      const N = Xp(w, p, S, A);
      for (const K of s(w, A)) {
        const H = N(K);
        g.push({ index: K.index, a: R < 0 ? K : H, b: R < 0 ? H : K, only: R, fade: R });
      }
    }
  };
  return b(e, t, r, u, -1), b(t, e, a, d, 1), g;
}
function Hs(e, t, r) {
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
function Gp(e, t, r) {
  let [a] = Hs(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Vp(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = Hs(e, r, a), [i, u] = Hs(t, r, a), d = [];
  for (let v = l, b = i; v <= c && b <= u; ) {
    const w = Math.min(e[v].to, t[b].to) - Math.max(e[v].from, t[b].from), p = Math.abs(e[v].top + e[v].height / 2 - s);
    w > 0 && d.push({ i: v, j: b, worth: w / (1 + 2 * p / o) }), e[v].to < t[b].to ? v++ : b++;
  }
  d.sort((v, b) => b.worth - v.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: v, j: b } of d)
    g.has(v) || h.has(b) || (g.set(v, b), h.set(b, v));
  return { ofA: g, ofB: h };
}
function ni(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Xp(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let v = a + h; e.rows[v] && Math.abs(v - a) < 12; v += h)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, g = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - c, top: h.top + g - c });
}
const Jr = 256, ri = Jr * Jr / 2, ma = 256, Zp = 128, Jp = 64, ai = 2, Qp = 2, $p = 5e3, e1 = 8, t1 = 16, n1 = 4, r1 = 5, si = 1, oi = [4, 4, 4, 4, 3, 2], go = 21, a1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, s1 = 12, o1 = `#version 300 es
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
}`, l1 = `#version 300 es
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
function li(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function ii(e, t, { x: r, y: a, w: s, h: o }) {
  return Lc(e, t, s, o).map(({ rest: l }) => {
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
function i1(e, t, r, a, s) {
  const o = s ? r - t * (1 + si) : t * si;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function c1(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, o1], [e.FRAGMENT_SHADER, l1]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function u1(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? c1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let v = 0, b = !1, w = !1;
  a.useProgram(o);
  const p = (xe) => a.getUniformLocation(o, xe), k = p("size"), S = p("from"), R = p("to"), O = p("turn"), z = p("spread"), A = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, A);
  for (const xe of oi.keys())
    a.enableVertexAttribArray(xe), a.vertexAttribDivisor(xe, 1);
  a.enable(a.BLEND);
  const N = [];
  let K = 0, H = !1, C = 0, G = 0;
  function Y() {
    for (; !w && !b && !H && K < ai && K + N.length < ai + Qp; ) {
      const xe = t.next(Jp);
      if (!xe.length) break;
      for (const Ce of xe) d.add(Ce);
      ue(xe);
    }
    w || K || N.length || (g.size && !b && !G && C < e1 && (G = setTimeout(ee, $p * 2 ** Math.min(C++, 4))), t.idle());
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
  let oe = 0;
  function ge() {
    !oe && !w && (oe = requestAnimationFrame(Z));
  }
  function Z() {
    if (oe = 0, w) return;
    for (; Pe.length && a.getSyncParameter(Pe[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Pe.shift());
    const xe = performance.now() + 2;
    let Ce = !1;
    for (; N.length && !b && Pe.length < n1 && performance.now() < xe; ) {
      const Ne = N[0], tt = v % ma;
      if (tt === 0 && !Le()) break;
      const Ue = Math.min(t1, Ne.hashes.length, ma - tt);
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
        Ne.data.subarray(0, Ue * ri)
      );
      for (const He of Ne.hashes.splice(0, Ue))
        u.set(He, v++), _e.has(He) && (Se = !0);
      Ne.data = Ne.data.subarray(Ue * ri), Ne.hashes.length || N.shift(), Pe.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ce = !0;
    }
    b && (N.length = 0), Ce && t.arrived(), N.length && ge(), Y();
  }
  function Le() {
    if (h.length >= Zp)
      return b = !0, !1;
    const xe = a.createTexture();
    return a.bindTexture(c, xe), a.texStorage3D(c, 1, l, Jr, Jr, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(xe), b = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(xe), !0);
  }
  let pe = 0, ce = 0, ke = 0, re = 0, be = !0;
  const _e = /* @__PURE__ */ new Set();
  let Se = !1, Te = "";
  function we() {
    const xe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (xe === Te && !be) return !1;
    Te = xe;
    const { rim: Ce, ink: Ne, drops: tt, shine: Ue, dim: He } = a1[Te];
    return a.uniform1f(p("px"), re), a.uniform4fv(p("rim"), Ce), a.uniform3fv(p("shadow"), Ne), a.uniform3fv(p("drops"), tt), a.uniform1f(p("shine"), Ue), a.uniform1f(p("dim"), He), !0;
  }
  function $e(xe, Ce, Ne) {
    Ce === ce && xe === ke && Ne === re || (ce = Ce, ke = xe, re = Ne, r.width = Math.round(xe * Ne), r.height = Math.round(Ce * Ne), r.style.width = xe + "px", r.style.height = Ce + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), be = !0);
  }
  function Ae({ rows: xe, items: Ce, width: Ne, look: tt, top: Ue, upward: He, vh: st, whole: Et, between: mt }) {
    if (w || Ne <= 0) return;
    const vt = window.devicePixelRatio || 1, ot = Math.min(st * r1, Math.ceil(Et), Math.floor(i / vt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(Ne, ot, vt), we() && (be = !0);
    const Tt = i1(Ue, st, ce, Et, He), ct = Ue - pe < st * (He ? 2 : 0.25) && pe > 0 || pe + ce - Ue - st < st * (He ? 0.25 : 2) && pe + ce < Et;
    if (!be && (!ct || Tt === pe)) return;
    be = !1, pe = Tt, r.style.transform = "translateY(" + pe + "px)", _e.clear(), Se = !1;
    const B = [], T = mt(pe, pe + ce);
    for (let he = T ? T[0] : 0; T && he <= T[1]; he++) {
      const { top: Me, height: je } = xe[he];
      for (const { index: Fe, x: I, w: D, dy: ne } of Br(xe[he], Ce, Ne, tt)) {
        const me = { x: I, y: Me + ne, w: D, h: je - ne };
        B.push({ index: Fe, a: me, b: me, fade: 0 });
      }
    }
    const W = Oe(B, Ce, tt, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, A), a.bufferData(a.ARRAY_BUFFER, W.data, a.STREAM_DRAW), te(W);
  }
  function Oe(xe, Ce, Ne, tt, Ue) {
    const He = re, st = [[], []];
    let Et = 0;
    const mt = (ct, B, T, W, he, Me, je) => {
      let Fe = u.get(ct.s);
      Fe === void 0 && (_e.add(ct.s), Fe = u.get(B.s), ct = B);
      const I = Fe === void 0 ? 0 : Math.floor(Fe / ma), [D, ne] = li(ct, W.w, W.h), [me, de] = W === he ? [D, ne] : li(ct, he.w, he.h), ae = st[je ? 0 : 1][Math.max(0, Me)] ??= /* @__PURE__ */ new Map();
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
        T[0],
        T[1],
        T[2],
        Math.min(W.shown ?? W.h, W.h) * He,
        Math.min(he.shown ?? he.h, he.h) * He
      ), Et++;
    };
    for (const { index: ct, a: B, b: T, fade: W } of xe) {
      const he = Ce[ct], Me = u.has(he.s) ? [0, 0, 0] : t.colour(he);
      if (!Me) {
        _e.add(he.s);
        continue;
      }
      const je = Ho(Ne, he);
      if (mt(he, he, Me, B, T, je.length ? 0 : -1, W), !je.length) continue;
      const Fe = ii(Ne, je.length, B), I = B === T ? Fe : ii(Ne, je.length, T);
      je.forEach((D, ne) => mt(D, he, Me, Fe[ne], I[ne], ne + 1, W));
    }
    for (const ct of st) ct.reverse();
    const vt = new Float32Array(Et * go);
    let ot = 0;
    for (const ct of st.flat())
      for (const B of ct?.values() ?? [])
        vt.set(B, ot), ot += B.length;
    const Tt = st.map(
      (ct) => ct.filter(Boolean).map(
        (B) => [...B].map(([T, W]) => ({ texture: T, floats: W.length }))
      )
    );
    return { data: vt, passes: Tt };
  }
  function te({ passes: xe }) {
    let Ce = 0;
    for (const Ne of xe)
      for (const tt of Ne) {
        Ne.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, s1 * re), Ee(Ce, tt.reduce((Ue, { floats: He }) => Ue + He, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, 0);
        for (const { texture: Ue, floats: He } of tt)
          a.bindTexture(c, h[Ue] ?? null), Ee(Ce, He), Ce += He;
      }
  }
  function Ee(xe, Ce) {
    let Ne = xe * 4;
    oi.forEach((tt, Ue) => {
      a.vertexAttribPointer(Ue, tt, a.FLOAT, !1, go * 4, Ne), Ne += tt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ce / go);
  }
  const Ye = a.createBuffer();
  let Je = null;
  function Ge(xe, Ce, Ne, { width: tt, top: Ue, vh: He }) {
    if (w) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(tt, Math.max(ce, He), st), (Ue < pe || Ue + He > pe + ce) && (pe = Ue < pe ? Ue : Ue + He - ce, r.style.transform = "translateY(" + pe + "px)"), we(), be = !0, a.bindBuffer(a.ARRAY_BUFFER, Ye), (Je?.near !== xe.near || Se) && (_e.clear(), Se = !1, Je = { near: xe.near, set: Oe(xe.near, xe.items, xe.look, ...xe.down) }, a.bufferData(a.ARRAY_BUFFER, Je.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ce[0] + Ue - pe) * st), a.uniform1f(R, (Ce[1] + Ue - pe) * st), a.uniform1f(O, Ne), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ce - Ue - He) * st), r.width, Math.ceil(He * st) + 1), te(Je.set), a.disable(a.SCISSOR_TEST);
  }
  function Ie() {
    Je = null, a.uniform1f(S, 0), a.uniform1f(O, 0), be = !0;
  }
  function Qe() {
    w = !0, clearTimeout(G), cancelAnimationFrame(oe), N.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (Qe(), t.lost());
  }), e.prepend(r), {
    paint: Ae,
    glide: Ge,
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
      be = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Se && (be = !0), Se;
    },
    destroy() {
      Qe(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const ci = 2500, d1 = 6e4, ui = 2, f1 = 200, di = 0.5, h1 = 2, v1 = 2, g1 = 3e3, p1 = 4, fi = 1, po = 2, hi = 4, m1 = 3e7, mo = 1.2, bo = 110, b1 = 40, _1 = 2200, vi = 120, w1 = 450, y1 = 4, En = /* @__PURE__ */ new WeakMap();
function x1(e) {
  return En.get(e).photo.getBoundingClientRect();
}
function k1(e) {
  const { cards: t } = En.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function S1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, g = 0, h = r.look ?? "plain", v = r.order ?? null, b = r.beside ?? !1, w = r.tall ?? ar, p = ka(w), k = 0, S = null, R = null, O = null, z = null, A = !1, N = !1, K = 0, H = 0, C = 0, G = r.onState || (() => {
  }), Y = !0, ee = 0, ue = !1, Pe = !1, oe = !1;
  function ge(_) {
    if (K <= 0) return;
    const E = s.length, L = ye ? ye.began : p;
    if (g = qo(s, a, g, K, _, h, v, b, L), s.length > E) {
      const U = s[s.length - 1];
      k = U.top + U.height + Yt;
      for (const V of s.slice(E)) o.push(...co(V, a, K, h));
    }
    Le();
  }
  function Z() {
    if (R === null || A || K <= 0 || g >= R) return 0;
    const _ = s.length ? g / s.length : Math.max(1, K / p), E = s.length ? k / s.length : p + Yt, L = Math.round((R - g) / _ * E);
    return Math.max(0, Math.min(L, m1 - k));
  }
  function Le() {
    e.style.height = k + Z() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function pe() {
    return window.scrollY - e.offsetTop;
  }
  function ce(_) {
    for (const V of [i, c])
      for (let fe = V.length - 1; fe >= 0; fe--)
        if (V[fe].classList.contains("stacked") === _) return V.splice(fe, 1)[0];
    const E = document.createElement("div");
    E.className = _ ? "tile stacked" : "tile", E.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => E.classList.add("loaded")), U.addEventListener("error", () => E.classList.add("missing")), L.appendChild(U), E.appendChild(L), En.set(E, { img: U, photo: L, cards: [], frames: [], sharp: null, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function ke(_, E, L = !1) {
    const U = En.get(E);
    for (const V of [U.img, ...U.cards.map((fe) => fe.firstChild)])
      V.complete || V.removeAttribute("src");
    if (Oe(U), U.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(_), U.kept = L && !E.contains(document.activeElement), U.kept) {
      i.push(E);
      return;
    }
    E.remove(), c.push(E);
  }
  function re(_) {
    const E = En.get(_);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((U) => U.firstChild.complete) && _.classList.add("dealt");
  }
  function be(_, E) {
    const L = En.get(_);
    for (; L.cards.length < E; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        U.classList.add("in"), re(_);
      }), V.addEventListener("error", () => re(_)), U.appendChild(V), _.insertBefore(U, _.firstChild), U.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(U);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function _e(_, E, L, U, V) {
    const fe = En.get(_);
    L.length && be(_, L.length), _.classList.remove("dealt"), fe.frames = L, fe.w = U, fe.h = V;
    for (const Re of fe.cards)
      Re.hidden || (Re.hidden = !0, Re.className = "print");
    fe.tally && (fe.tally.firstChild.data = String(E.n));
  }
  function Se(_, E) {
    const L = Lc(h, _.frames.length, _.w, _.h);
    _.frames.forEach((U, V) => {
      const fe = _.cards[V];
      fe.dataset.id = String(U.id), fe.className = E ? "print" : "print prompt", fe.style.setProperty("--rest", te(L[V].rest)), fe.style.setProperty("--open", te(L[V].open)), fe.hidden = !1, fe.firstChild.src = "/t/" + U.s + ".webp";
    });
  }
  const Te = /* @__PURE__ */ new Set();
  let we = 0;
  function $e(_ = pe()) {
    if (!r.sharp || !Y || ye || Ie >= mo) return;
    const E = window.innerHeight, L = [];
    for (const [U, V] of l) {
      const fe = En.get(V), Re = a[U];
      if (!fe.sharp && (Te.has(Re.s) || !gv(Re, fe.w, fe.h, devicePixelRatio))) continue;
      const nt = Math.abs(fe.y + fe.h / 2 - _ - E / 2) - fe.h / 2;
      fe.sharp && nt > E * 1.5 ? Oe(fe) : !fe.sharp && nt < E && L.push({ el: V, item: Re, away: nt });
    }
    L.sort((U, V) => U.away - V.away);
    for (const { el: U, item: V } of L.slice(0, y1 - we)) Ae(En.get(U), V.s);
  }
  async function Ae(_, E) {
    const L = new Image();
    _.sharp = L, L.alt = "", L.draggable = !1, L.src = "/d/" + E + ".webp", we++;
    try {
      await L.decode(), _.sharp === L && _.img.after(L);
    } catch {
      _.sharp === L && (_.sharp = null, Te.add(E));
    }
    we--, $e();
  }
  function Oe(_) {
    _.sharp && (_.sharp.remove(), _.sharp.complete || _.sharp.removeAttribute("src"), _.sharp = null);
  }
  const te = ({ y: _, s: E }) => `translateY(${_.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Ee = 0;
  function Ye(_ = pe()) {
    if (clearTimeout(Ee), Ee = 0, h === "plain" || !Y) return;
    const E = window.innerHeight, L = _ - E / 2, U = xn(s, L, L + E * 2);
    if (U)
      for (let V = s[U[0]].from; V < s[U[1]].to; V++) {
        const fe = En.get(l.get(V));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const Re = l.get(V).classList.contains("backed");
        Se(fe, Ie === 0 && !fe.kept && !Re && ct.has(V));
      }
  }
  let Je = 0, Ge = 0, Ie = 0;
  function Qe(_) {
    Ie < mo ? (Ye(_), $e(_)) : (clearTimeout(Ee), Ee = setTimeout(() => {
      Ie = 0, Ye(), $e();
    }, bo));
  }
  function xe(_, E, L, U, V, fe) {
    let Re = l.get(_);
    const nt = a[_];
    if (!Re) {
      const rt = Ho(h, nt);
      Re = ce(rt.length > 0), Re.dataset.index = String(_);
      const it = En.get(Re).img;
      _e(Re, nt, rt, U, V), it.fetchPriority = fe ? "high" : "low", Re.classList.remove("loaded", "missing"), it.src = "/t/" + nt.s + ".webp";
      const Dt = d?.has(nt.s) ?? !1;
      Re.classList.toggle("backed", Dt), Dt || u.push(_), r.fill && r.fill(Re, nt), Re.isConnected || e.appendChild(Re), l.set(_, Re);
    }
    En.get(Re).y = L, Re.style.width = U + "px", Re.style.height = V + "px", Re.style.transform = "translate(" + E + "px," + L + "px)";
  }
  function Ce(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function Ne(_, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (En.get(_).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function tt() {
    C = 0;
    const _ = performance.now() + p1, E = [];
    for (const U of u) {
      const V = l.get(U);
      V && !V.classList.contains("loaded") && E.push(U);
    }
    E.sort((U, V) => Number(ct.has(V)) - Number(ct.has(U)));
    let L = 0;
    for (; L < E.length && performance.now() < _; ) {
      const U = E[L++];
      Ne(l.get(U), a[U]);
    }
    u.length = 0;
    for (const U of E.slice(L)) u.push(U);
    u.length && (C = requestAnimationFrame(tt));
  }
  const Ue = /* @__PURE__ */ new Map(), He = [];
  let st = "";
  function Et(_, E) {
    const L = o.length ? xn(o, _ - E, _ + E * 2) : null, U = L ? L.join() : "";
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
  function mt(_, E) {
    _.style.width = E.w + "px", _.style.height = E.height + "px", _.style.transform = "translate(" + E.x + "px," + E.top + "px)", r.fillHead(_, E, ot(E.at));
  }
  function vt() {
    for (const _ of Ue.values())
      _.remove(), He.push(_);
    Ue.clear(), o.length = 0, st = "";
  }
  function ot(_) {
    const E = tr(a, _, v);
    let L = _ + 1;
    for (; L < a.length && tr(a, L, v) === E; ) L++;
    return a.slice(_, L);
  }
  let Tt = 0;
  const ct = /* @__PURE__ */ new Set();
  let B = 0, T = 0;
  function W(_, E, L) {
    cancelAnimationFrame(B), B = 0;
    const U = L || !d ? 1 / 0 : performance.now() + v1, V = s[_[0]].from, fe = s[_[1]].to, Re = [];
    for (const Rt of l.keys()) (Rt < V || Rt >= fe) && Re.push(Rt);
    const nt = [];
    for (let Rt = _[0]; Rt <= _[1]; Rt++) nt.push(Rt);
    const rt = window.innerHeight, it = (Rt) => Rt.top < E + rt && Rt.top + Rt.height > E, Dt = (Rt) => it(Rt) ? 0 : Rt.top < E === ue ? 1 : 2;
    nt.sort((Rt, rn) => Dt(s[Rt]) - Dt(s[rn]) || (ue ? rn - Rt : Rt - rn)), ct.clear();
    for (const Rt of nt) {
      if (!it(s[Rt])) break;
      for (let rn = s[Rt].from; rn < s[Rt].to; rn++) ct.add(rn);
    }
    let In = !1, qa = 0;
    const Ur = !je(E, rt);
    for (const Rt of nt) {
      const rn = s[Rt];
      if (!(l.has(rn.from) && l.has(rn.to - 1))) {
        if (!(Ur && it(rn)) && U < 1 / 0 && (In = qa++ >= h1 || performance.now() > U))
          break;
        for (let vs = rn.from; vs < rn.to && Re.length; vs++) {
          const Ha = Re.pop();
          ke(Ha, l.get(Ha), !0);
        }
        he(rn, it(rn));
      }
    }
    for (const Rt of i) Rt.remove();
    for (c.push(...i.splice(0)); Re.length && !(In ||= performance.now() > U); ) {
      const Rt = Re.pop();
      ke(Rt, l.get(Rt));
    }
    In && (B = requestAnimationFrame(() => Me())), u.length && !C && (C = requestAnimationFrame(tt));
  }
  function he(_, E) {
    for (const L of Br(_, a, K, h))
      xe(L.index, L.x, _.top + L.dy, L.w, _.height - L.dy, E);
  }
  function Me(_ = !1) {
    if (!Y || ye) return;
    const E = window.innerHeight, L = window.scrollY, U = L - e.offsetTop, V = performance.now();
    if (L !== Je) {
      ue = L > 0 && L < Je;
      const it = Math.max(1, V - Ge);
      Ie += (Math.abs(L - Je) / it - Ie) * (1 - Math.exp(-it / b1)), Je = ee = L, Ge = V;
    } else V - Ge >= bo && (Ie = 0);
    d?.paint({
      rows: s,
      items: a,
      width: K,
      look: h,
      top: U,
      upward: ue,
      vh: E,
      whole: k,
      between: (it, Dt) => xn(s, it, Dt)
    }), Et(U, E);
    const fe = je(U, E), Re = fe ? di : ue ? po : fi, nt = fe ? di : ue ? fi : po, rt = xn(s, U - E * Re, U + E * (1 + nt));
    if (rt) {
      if (L !== Tt && (Tt = L, Ze = ue ? Math.max(0, s[rt[0]].from - f1) : s[rt[0]].from), clearTimeout(T), !_ && Ie >= mo && fe) {
        clearTimeout(Ee), T = setTimeout(Me, bo);
        return;
      }
      W(rt, U, _), Qe(U);
    }
  }
  function je(_, E) {
    const L = d && xn(s, _, _ + E);
    if (!L) return !1;
    const U = s[L[0]].from, V = s[L[1]].to;
    let fe = 0;
    for (let Re = U; Re < V; Re++) d.has(a[Re].s) || fe++;
    return fe <= (V - U) * 0.1;
  }
  function Fe(_ = pe()) {
    return K <= 0 || !Y ? !1 : k - (_ + window.innerHeight) < ci;
  }
  function I() {
    return r.readAhead && Y && K > 0 && !A && a.length < d1;
  }
  function D() {
    I() ? de(!0) : d ? d.load() : ne();
  }
  function ne() {
    for (let _ = 0; _ < ui; _++) wt();
  }
  let me = Promise.resolve();
  function de(_ = !1) {
    return N || A || oe || (N = !0, me = ve(_)), me;
  }
  function ae(_) {
    typeof _.stacks == "number" ? (R = _.stacks, O = typeof _.total == "number" ? _.total : null, z = _.stacked ?? null) : typeof _.total == "number" && (R = _.total);
  }
  async function ve(_) {
    const E = H;
    let L = !1;
    G({ loading: !_, count: a.length, exhausted: A, total: R, tiles: O, stacked: z });
    try {
      do {
        const U = await r.fetchPage(S);
        if (E !== H) return;
        for (const V of U.photos) a.push(V);
        S = U.next, A = S === null, ae(U), ge(A), d?.spoil(), Me(), d?.load(), G({ loading: !_, count: a.length, exhausted: A, total: R, tiles: O, stacked: z });
      } while (!A && Fe());
    } catch (U) {
      L = !0, E === H && G({ error: String(U) });
    } finally {
      E === H && (N = !1, G({ loading: !1, count: a.length, exhausted: A, total: R, tiles: O, stacked: z }), L || D());
    }
  }
  const De = /* @__PURE__ */ new Set();
  let Xe = 0, Ze = 0;
  function at(_) {
    for (let E = 0; E < a.length; E++) {
      Ze >= a.length && (Ze = 0);
      const L = _(a[Ze]);
      if (L) return L;
      Ze++;
    }
    return null;
  }
  const Ke = () => at(({ s: _ }) => De.has(_) || d?.has(_) ? null : _);
  function et(_) {
    const E = /* @__PURE__ */ new Set(), L = ({ s: fe }) => !E.has(fe) && !d.asked(fe), U = (fe) => L(fe) ? fe.s : null, V = (fe) => Ho(h, fe).find(L)?.s;
    for (const fe of [U, V])
      for (let Re; E.size < _ && (Re = at(fe)); ) E.add(Re);
    return [...E];
  }
  async function wt() {
    if (!r.readAhead || Xe >= ui) return;
    Xe++;
    let _ = 0;
    for (let E; Y && !N && _ < 3 && (E = Ke()) !== null; ) {
      De.add(E);
      try {
        await (await fetch("/t/" + E + ".webp", { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, De.delete(E), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    Xe--;
  }
  let Mt = 0;
  function zt() {
    Y && (ee = window.scrollY, !Mt && (Mt = requestAnimationFrame(() => {
      Mt = 0;
      const _ = pe();
      Me(), bt && Pr(), Fe(_) && de();
    })));
  }
  let At = null;
  function Xt() {
    const _ = xn(s, pe(), pe() + window.innerHeight), E = [];
    if (_)
      for (const L of s.slice(_[0], _[1] + 1))
        for (let U = L.from; U < L.to; U++)
          E.push({ id: a[U].id, at: U, offset: L.top - pe() });
    return E;
  }
  function mn() {
    if (At?.y === window.scrollY) return [At.anchor];
    const _ = Xt(), E = _.filter((L) => L.offset >= e.offsetTop);
    return E.length ? E : _;
  }
  function Pt(_, E = null) {
    bn(), qt = null;
    const L = E ?? Xt();
    for (const [Re, nt] of Array.from(l)) ke(Re, nt);
    s.length = 0, vt(), u.length = 0, g = 0, k = 0, d?.spoil();
    const U = L.find((Re) => Re.offset >= e.offsetTop) ?? L[0];
    let V = At && At.y === window.scrollY ? At.anchor : U;
    if (_) {
      _();
      const Re = new Map(a.flatMap((rt, it) => (rt.m ?? [rt]).map((Dt) => [Dt.id, it]))), nt = L.filter((rt) => Re.has(rt.id)).map((rt) => ({ ...rt, at: Re.get(rt.id), by: Math.abs(Re.get(rt.id) - rt.at) }));
      V = nt.reduce((rt, it) => it.by < rt.by ? it : rt, nt[0]);
    }
    ge(A);
    const fe = V && s.find((Re) => Re.to > V.at);
    fe && window.scrollY > 0 ? (window.scrollTo(0, fe.top + e.offsetTop - V.offset), At = { anchor: V, y: window.scrollY }) : At = null, Me(!0), r.laid?.(), Fe() && de();
  }
  let ye = null, qt = null;
  const jt = () => Y && d !== null && je(pe(), window.innerHeight);
  function le(_, E) {
    const L = _.rows.find((U) => U.to > E.at) ?? _.rows[_.rows.length - 1];
    return _.middle = E.at < 0 ? 0 : L.top + L.height / 2, _;
  }
  function Be(_) {
    const E = -Zt(_), L = xn(_.rows, E, E + window.innerHeight) ?? [0, 0], { from: U } = _.rows[L[0]], { to: V } = _.rows[L[1]];
    return (fe) => Gp(We(fe).rows, U, V);
  }
  function We(_) {
    let E = ye.views.get(_);
    if (E) return E;
    E = _ === ye.began ? { rows: s, packed: g } : { rows: [] }, E.packed ??= qo(E.rows, a, 0, K, A, h, v, b, _);
    const L = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: _, items: a, width: K, look: h, whole: L.top + L.height + Yt }), ye.views.set(_, le(E, ye.anchor)), E;
  }
  function gt() {
    const _ = window.scrollY;
    if (!ye && qt?.y === _) return qt.anchor;
    if (_ <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [L] = xn(s, pe() + E, pe() + E), U = (fe) => Math.abs(fe.x + fe.w / 2 - K / 2), { index: V } = Br(s[L], a, K, h).reduce((fe, Re) => U(Re) < U(fe) ? Re : fe);
    return { at: V, y: s[L].top + s[L].height / 2 - pe() };
  }
  function Wt(_) {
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
      }, ye.a = We(p), clearTimeout(T), clearTimeout(Ee), cancelAnimationFrame(B);
    }
    ye.dragged = E - ye.since < vi, ye.since = E, w = _, p = ka(_);
  }
  const Zt = (_) => Kp({
    middle: _.middle,
    y: ye.anchor.y,
    whole: _.whole,
    head: ye.head,
    foot: A ? ye.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Gn(_) {
    const E = ye.dragged && _ - ye.since < vi;
    let L = E ? w : p;
    if (ye.b && !E) {
      const { a: { size: U }, b: { size: V } } = ye;
      if (L > Math.min(U, V) && L < Math.max(U, V)) {
        const fe = Be(ye.a);
        L = ti(fe(p), fe(U), fe(V)) < 0.5 ? U : V;
      }
    }
    for (Object.assign(ye, Yp(ye, L, Math.min(40, _ - ye.then), E), { then: _ }); ; ) {
      if (!ye.b) {
        const { size: V, a: fe } = ye;
        if (V === fe.size) return 0;
        const Re = V > fe.size ? Math.max(V, L) : Math.min(V, L), nt = ei(fe.size, Re, E ? Be(fe) : null);
        if (nt === null) return 0;
        ye.b = We(nt);
      }
      const U = ti(ye.size, ye.a.size, ye.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (ye.a = ye.b), ye.b = null;
    }
  }
  function zr() {
    const _ = performance.now(), E = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - ye.y) > E) {
      ye.anchor = gt();
      for (const Dt of ye.views.values()) le(Dt, ye.anchor);
      ye.near = ye.ahead = null;
    } else L !== ye.y && (ye.anchor = { ...ye.anchor, y: ye.anchor.y - (L - ye.y) });
    ye.y = L;
    const U = Gn(_), { a: V } = ye, fe = ye.b ?? V, Re = [V, fe].map(Zt), nt = (Dt) => Dt?.a === V && Dt.b === fe && Dt.spans.every(([In, qa], Ur) => -Re[Ur] >= In && E - Re[Ur] <= qa);
    nt(ye.near) ? ye.b && qr(E) : (ye.near = nt(ye.ahead) ? ye.ahead : la(V, fe, E), ye.ahead = null, ia());
    const { near: rt } = ye, it = L - ye.head;
    e.classList.add("zooming"), d.glide(rt, Re.map((Dt, In) => Dt + rt.down[In]), U, { width: K, top: it, vh: E }), fn(Re, U, it), !ye.b && ye.size === p && _ - ye.since > w1 ? zn() : ye.frame = requestAnimationFrame(zr);
  }
  function la(_, E, L) {
    const U = L * 0.4, V = [_, E].map(Zt).map((nt) => [-nt - U, L - nt + U]), fe = Wp(_, E, V[0], V[1]), Re = dn(E, 1, fe);
    return _ !== E && Re.push(...dn(_, 0, fe)), { a: _, b: E, near: fe, items: a, look: h, down: V.map(([nt]) => nt), spans: V, signs: Re };
  }
  function qr(_) {
    if (ye.ahead) return;
    const { a: E, b: L } = ye, U = L.size > E.size ? 1 / 0 : 0;
    let V = !1;
    const fe = Be(L), Re = ei(L.size, U, (nt) => ye.views.has(nt) ? fe(nt) : V ? U : (V = !0, fe(nt)));
    Re !== null && !V && (ye.ahead = la(L, We(Re), _));
  }
  function ia() {
    for (const { el: _ } of ye.signs) _.remove();
    ye.signs = ye.near.signs, e.append(...ye.signs.map(({ el: _ }) => _));
  }
  function dn(_, E, L) {
    const U = /* @__PURE__ */ new Map();
    for (const rt of L)
      (E ? rt.only >= 0 : rt.only < 0) && U.set(rt.index, rt);
    const V = [];
    if (!U.size) return V;
    const fe = Math.max(...U.keys()), Re = Math.min(...U.keys()), nt = _.rows.filter((rt) => rt.to > Re && rt.from <= fe);
    for (const rt of nt.flatMap((it) => co(it, a, K, h))) {
      const it = U.get(rt.at);
      if (!it) continue;
      const Dt = r.makeHead();
      Dt.classList.add("adrift"), mt(Dt, rt);
      const In = E ? it.b : it.a;
      V.push({ el: Dt, box: it, right: rt.x - In.x, down: rt.top - In.top });
    }
    return V;
  }
  function fn(_, E, L) {
    for (const { el: U, box: V, right: fe, down: Re } of ye.signs) {
      const nt = V.a.top + _[0], rt = V.a.x + (V.b.x - V.a.x) * E + fe, it = nt + (V.b.top + _[1] - nt) * E + Re + L;
      U.style.transform = "translate(" + rt.toFixed(2) + "px," + it.toFixed(2) + "px)", V.only && (U.style.opacity = Up(V.only, E).toFixed(3));
    }
  }
  function bn() {
    if (ye) {
      cancelAnimationFrame(ye.frame);
      for (const { el: _ } of ye.signs) _.remove();
      ye = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function zn() {
    const { a: _, anchor: E } = ye, L = Math.round(ye.head - Zt(_));
    if (bn(), _.rows !== s) {
      for (const [U, V] of Array.from(l)) ke(U, V);
      vt(), u.length = 0, s.length = 0;
      for (const U of _.rows) {
        s.push(U);
        for (const V of co(U, a, K, h)) o.push(V);
      }
      g = _.packed, k = _.whole, ge(A);
    }
    if (At = null, !Y) {
      ee = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), Je = ee = window.scrollY, Ge = performance.now(), Ie = 0, qt = { anchor: E, y: window.scrollY }, Me(), r.laid?.(), Fe() && de();
  }
  function sr() {
    ye && (ye.a = We(p), zn());
  }
  async function Oa() {
    const _ = ++H;
    N = !0, G({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const nt = xn(s, pe(), pe() + window.innerHeight * (1 + po));
      return nt ? s[nt[1]].to : 0;
    }, L = [], U = /* @__PURE__ */ new Map(), V = () => {
      if (!oe || window.scrollY <= 0) return L.length >= E();
      const nt = mn(), rt = nt.filter((it) => U.has(it.id)).map((it) => U.get(it.id));
      return rt.length * 2 > nt.length && L.length >= Math.max(...rt) + 2 * Xt().length;
    };
    let fe = null, Re = !1;
    try {
      do {
        const rt = await r.fetchPage(fe);
        if (_ !== H) return;
        for (const it of rt.photos) {
          if (oe) for (const Dt of it.m ?? [it]) U.set(Dt.id, L.length);
          L.push(it);
        }
        fe = rt.next, ae(rt);
      } while (fe !== null && !V());
      const nt = oe ? mn() : null;
      oe = !1, N = !1, S = fe, A = fe === null, Pt(() => {
        a.length = 0;
        for (const rt of L) a.push(rt);
      }, nt);
    } catch (nt) {
      Re = !0, _ === H && G({ error: String(nt) });
    } finally {
      _ === H && (Re && (N = !1), G({ loading: !1, count: a.length, exhausted: A, total: R, tiles: O, stacked: z }), Re || D());
    }
  }
  function ca() {
    if (!Y) return;
    const _ = e.clientWidth;
    _ === K || _ <= 0 || (K = _, Pt());
  }
  let Vn = !1, bt = null, Nn = 0, Pn = null, ua = !1;
  function Hr(_, E) {
    const L = e.getBoundingClientRect();
    return { x: _ - L.left, y: E - L.top };
  }
  function Na(_) {
    Pn || (Pn = document.createElement("div"), Pn.className = "marquee", e.appendChild(Pn)), Pn.hidden = !1, Pn.style.width = _.right - _.left + "px", Pn.style.height = _.bottom - _.top + "px", Pn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function Pr() {
    if (!bt) return;
    const { x: _, y: E } = Hr(bt.cx, bt.cy);
    if (!bt.live) {
      if (Math.abs(_ - bt.ax) < hi && Math.abs(E - bt.ay) < hi) return;
      bt.live = !0, r.sweepStart(bt.index === null ? null : a[bt.index], bt.index);
    }
    const L = {
      left: Math.min(bt.ax, _),
      right: Math.max(bt.ax, _),
      top: Math.min(bt.ay, E),
      bottom: Math.max(bt.ay, E)
    };
    Na(L), r.sweepMove(uo(s, a, K, L, h).map((U) => a[U]));
  }
  function Yr(_) {
    if (sr(), ua = !1, !Vn || _.button !== 0 || _.shiftKey) return;
    const { x: E, y: L } = Hr(_.clientX, _.clientY), V = uo(s, a, K, { left: E, top: L, right: E, bottom: L }, h);
    bt = {
      ax: E,
      ay: L,
      cx: _.clientX,
      cy: _.clientY,
      index: V.length ? V[0] : null,
      live: !1
    }, window.addEventListener("pointermove", da), window.addEventListener("pointerup", or), window.addEventListener("pointercancel", or);
  }
  function da(_) {
    bt && (bt.cx = _.clientX, bt.cy = _.clientY, !Nn && (Nn = requestAnimationFrame(() => {
      Nn = 0, Pr();
    })));
  }
  function or(_) {
    if (!bt) return;
    window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), cancelAnimationFrame(Nn), Nn = 0, bt.cx = _.clientX, bt.cy = _.clientY, Pr();
    const E = bt.live;
    bt = null, Pn && (Pn.hidden = !0), E && (ua = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Yr);
  function Ia(_) {
    const E = _.target.closest(".tile");
    if (E || !d) return E;
    const { x: L, y: U } = Hr(_.clientX, _.clientY), [V] = uo(s, a, K, { left: L, top: U, right: L, bottom: U }, h);
    return V === void 0 ? null : (Me(!0), l.get(V) ?? null);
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
    const L = Ia(_);
    if (!L || !e.contains(L)) return;
    const U = Number(L.dataset.index), V = a[U];
    V && r.activate && r.activate(V, _, L, U);
  }
  e.addEventListener("click", fa);
  function ds(_) {
    const E = En.get(_.target.closest(".tile"));
    for (const L of E?.cards ?? []) L.classList.remove("prompt");
  }
  e.addEventListener("pointerover", ds);
  function fs(_) {
    const E = r.menu && Ia(_);
    if (!E) return;
    const L = Number(E.dataset.index);
    a[L] && r.menu(a[L], _, E, L);
  }
  e.addEventListener("contextmenu", fs), window.addEventListener("scroll", zt, { passive: !0 });
  let Fa = 0;
  const Da = new ResizeObserver(() => {
    clearTimeout(Fa), Fa = setTimeout(ca, 100);
  });
  Da.observe(e);
  const ja = new IntersectionObserver(
    (_) => {
      Y && _.some((E) => E.isIntersecting) && de();
    },
    { rootMargin: "0px 0px " + ci + "px 0px" }
  );
  ja.observe(t);
  let Js = 3, Ba = 0;
  function hs() {
    !r.readAhead || Js-- <= 0 || (d = u1(e, {
      next: (_) => Y ? et(_) : [],
      colour: Ce,
      arrived: () => {
        d.freshen() && Me();
      },
      idle: ne,
      lost: () => {
        d = null, bn(), Pt(), D(), Ba = setTimeout(() => {
          hs(), D();
        }, g1);
      }
    }));
  }
  return K = e.clientWidth, de(), hs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, E = !1) {
      H++, bn(), v = _, b = E, N = !1, oe = !1;
      for (const [L, U] of Array.from(l)) ke(L, U);
      a.length = 0, s.length = 0, vt(), u.length = 0, g = 0, k = 0, At = qt = null, S = null, R = null, O = null, z = null, A = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), Me(), de();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const E = typeof _ == "number" ? _ : null;
      E !== R && (R = E, Le(), G({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, E] of Ue) r.fillHead(E, o[_], ot(o[_].at));
      if (r.fill)
        for (const [_, E] of l) r.fill(E, a[_]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, E = w, L = v, U = b) {
      const V = _ === h && L === v && U === b;
      if (!(V && E === w)) {
        if (V && (ye || jt())) {
          Wt(E);
          return;
        }
        h = _, w = E, p = ka(E), v = L, b = U, K = e.clientWidth, Pt(), D();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== Y && (Y = _, sr(), clearTimeout(Ee), _ && (window.scrollTo(0, ee), ca(), Me(!0), Pe ? this.refresh() : Fe() ? de() : D()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Pe = !Y, Pe ? Promise.resolve() : (me = Oa(), me);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return oe = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const E = (U) => U.id === _ || U.m?.some((V) => V.id === _);
      let L = 0;
      for (; ; ) {
        for (; L < a.length; L++) if (E(a[L])) return L;
        if (A) return -1;
        const U = a.length;
        if (await de(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      ye && (sr(), Me(!0));
      const E = l.get(_);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), _1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (sr(); _ >= g && !A; ) {
        const V = g;
        if (await de(), g === V) break;
      }
      const E = s.find((V) => V.to > _);
      if (!E) return null;
      const L = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - L)), Me(!0);
      const U = l.get(_);
      return U ? { item: a[_], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: sr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Vn = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const E = H, L = tr(a, _, v);
      let U = _;
      for (; U > 0 && tr(a, U - 1, v) === L; ) U--;
      for (; ; ) {
        const V = ot(U), fe = a.length;
        if (A || U + V.length < fe - Zs) return { from: U, day: L, items: V };
        if (await de(), E !== H || a.length === fe) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, E) {
      return a.slice(Math.min(_, E), Math.max(_, E) + 1);
    },
    destroy() {
      H++, Y = !1, e.removeEventListener("click", fa), e.removeEventListener("pointerover", ds), e.removeEventListener("contextmenu", fs), clearTimeout(Ee), e.removeEventListener("pointerdown", Yr), window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), window.removeEventListener("scroll", zt), Da.disconnect(), ja.disconnect(), clearTimeout(Fa), clearTimeout(T), clearTimeout(Ba), cancelAnimationFrame(B), cancelAnimationFrame(C), bn(), d?.destroy(), cancelAnimationFrame(Nn), Pn?.remove();
    }
  };
}
var M1 = /* @__PURE__ */ P('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function gi(e, t) {
  kt(t, !0);
  let r = Q(t, "key", 3, ""), a = Q(t, "grouped", 3, ""), s = Q(t, "total", 3, null), o = Q(t, "triage", 3, !1), l = Q(t, "look", 3, "plain"), c = Q(t, "tall", 3, ar), i = Q(t, "active", 3, !0), u = Q(t, "dated", 3, null), d = Q(t, "dates", 3, "above"), g = Q(t, "excludedDirs", 19, () => []), h = Q(t, "selecting", 3, !1), v = Q(t, "selectedKeys", 19, () => []), b = Q(t, "onActivate", 3, () => {
  }), w = Q(t, "onMenu", 3, null), p = Q(t, "onDay", 3, () => {
  }), k = Q(t, "onOverride", 3, async () => null), S = Q(t, "onExcludeFolder", 3, () => {
  }), R = Q(t, "onState", 3, () => {
  }), O = Q(t, "onSweepStart", 3, () => {
  }), z = Q(t, "onSweepMove", 3, () => {
  }), A = Q(t, "onSweepEnd", 3, () => {
  }), N = /* @__PURE__ */ $(null), K = /* @__PURE__ */ $(null), H = /* @__PURE__ */ $(null), C = null, G = "", Y = "";
  const ee = /* @__PURE__ */ F(() => new Set(v())), ue = { null: "exclude", exclude: "include", include: "clear" };
  function Pe(I) {
    const D = I.toLowerCase().startsWith(Ra.toLowerCase()) ? I.slice(Ra.length + 1) : I;
    return D.length > 64 ? "…" + D.slice(-64) : D;
  }
  function oe(I) {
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
      const ae = Sc(D.p ?? ""), ve = ae !== "" && il(g(), ae);
      me.hidden = ae === "", me.disabled = ve, me.dataset.state = ve ? "exclude" : "none", me.title = ve ? `Already excluded: ${ae}` : `Exclude everything in ${ae}, subfolders too`;
    }
    const de = I.querySelector(".chip");
    de && (de.dataset.state = D.o || "none", de.textContent = D.o === "exclude" ? "Excluded" : D.o === "include" ? "Kept" : "Exclude this file", de.title = D.o === "exclude" ? "You excluded this file. Click to keep it" : D.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const Z = /* @__PURE__ */ F(() => d() === "off" ? null : u()), Le = /* @__PURE__ */ F(() => d() === "beside"), pe = Pp();
  let ce = !0, ke = !1;
  function re() {
    if (ce && n(N).clientWidth > 0) {
      const I = ka(c());
      pe.update(C.itemsBetween(0, 1 / 0), n(N).clientWidth, l(), ke, n(Z), n(Le), I), ce = !1;
    }
    return pe;
  }
  const be = (I) => i() ? re().dayAt(I) : void 0;
  let _e = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Se() {
    ce = !0, n(Z) && requestIdleCallback(() => {
      n(N) && n(Z) && y(_e, re() && ke ? pe.months() : []);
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
      I.preventDefault(), I.repeat || b()(C.at(ne).item, D, ne, I.shiftKey);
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
    I.dataset.selected = n(ee).has(qs(D)) ? "on" : "off";
  }
  function Ge() {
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
    const at = h() ? ve.filter((et) => n(ee).has(qs(et))).length : 0, Ke = at ? at === ve.length ? "all" : "some" : "none";
    Xe.dataset.state = Ke, Xe.title = Ke === "all" ? "Deselect the whole day" : "Select the whole day", Xe.setAttribute("aria-label", `Select the whole day, ${Ze}`), Xe.setAttribute("aria-pressed", Ke === "some" ? "mixed" : String(Ke === "all"));
  }
  pn(() => (C = S1(n(N), n(K), {
    fetchPage: (I) => t.fetchPage(I),
    thumbHash: wc,
    average: jf,
    readAhead: !o(),
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? oe : Ye,
    fill: o() ? ge : Je,
    look: $t(() => l()),
    tall: $t(() => c()),
    order: $t(() => n(Z)),
    beside: $t(() => n(Le)),
    makeHead: Ge,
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
    sweepMove: (I) => z()(I),
    sweepEnd: () => A()(),
    activate: async (I, D, ne, me) => {
      if (D.target.closest(".dirchip")) {
        S()(I);
        return;
      }
      if (!D.target.closest(".chip")) {
        b()(I, ne, me, D.shiftKey);
        return;
      }
      const de = ue[I.o ?? "null"];
      I.o = await k()(I, de), ge(ne, I);
    }
  }), G = r(), Y = a(), C.setSweeping(h()), C.setActive(i()), o() || Ee(), () => C?.destroy())), Lt(() => {
    C?.setSweeping(h());
  }), Lt(() => {
    const I = r(), D = a(), ne = s(), me = i(), de = l(), ae = c(), ve = n(Z), De = n(Le);
    C && (C.setActive(me), me && (ce = !0, I !== G ? (G = I, y(_e, []), C.setLook(de, ae), C.reset(ve, De)) : (C.setLook(de, ae, ve, De), D !== Y && C.regroup()), Y = D, ne !== null && C.setTotal(ne)));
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
  var ct = {
    finishZoom: xe,
    walkTo: Ce,
    refresh: Ne,
    tileAt: tt,
    focusTile: Ue,
    indexOf: He,
    flash: st,
    itemsBetween: Et,
    dayAround: mt
  }, B = M1();
  It("resize", nn, () => ce = !0);
  var T = Ve(B);
  {
    var W = (I) => {
      {
        let D = /* @__PURE__ */ F(() => !i());
        Fp(I, {
          dayAt: be,
          get months() {
            return n(_e);
          },
          get hidden() {
            return n(D);
          }
        });
      }
    };
    J(T, (I) => {
      n(Z) && I(W);
    });
  }
  var he = m(T, 2);
  gn(he, (I) => y(H, I), () => n(H));
  var Me = m(he, 2);
  let je;
  var Fe = f(Me);
  return gn(Fe, (I) => y(K, I), () => n(K)), gn(Me, (I) => y(N, I), () => n(N)), q(() => {
    ie(he, "hidden", !i()), je = qe(Me, 1, "canvas", null, je, { selecting: h() }), ie(Me, "hidden", !i());
  }), x(e, B), St(ct);
}
const jc = "photos.stack", pi = { on: !0, level: null };
function E1(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...pi };
  }
  return t === null || typeof t != "object" ? { ...pi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function T1() {
  return E1(localStorage.getItem(jc));
}
function mi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(jc, JSON.stringify(r)), r;
}
function A1(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function bi(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var R1 = /* @__PURE__ */ P('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), z1 = /* @__PURE__ */ P('<th class="num svelte-1v3p82v"> </th>'), P1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), C1 = /* @__PURE__ */ P('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), L1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), O1 = /* @__PURE__ */ P('<button type="button" class="pick svelte-1v3p82v"> </button>'), N1 = /* @__PURE__ */ P('<td class="num svelte-1v3p82v"> </td>'), I1 = /* @__PURE__ */ P('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), F1 = /* @__PURE__ */ P('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function D1(e, t) {
  kt(t, !0);
  let r = Q(t, "rows", 19, () => []), a = Q(t, "rules", 19, () => []), s = Q(t, "root", 3, null), o = Q(t, "picked", 3, null), l = Q(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function i(b) {
    const w = t.screen.id === 0 && a().find((p) => p.predicate === b.key)?.term;
    return w ? Fs(w) : t.screen.label ? t.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((b) => [
    b.key,
    t.screen.rule === !1 ? null : Mc(a(), t.screen.toRule(b, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = Yn(), h = Ve(g);
  {
    var v = (b) => {
      var w = F1(), p = f(w), k = f(p), S = f(k);
      {
        var R = (H) => {
          var C = R1();
          x(H, C);
        };
        J(S, (H) => {
          n(c) && H(R);
        });
      }
      var O = m(S), z = f(O), A = m(O, 3);
      {
        var N = (H) => {
          var C = z1(), G = f(C);
          q(() => j(G, t.screen.heading[1])), x(H, C);
        };
        J(A, (H) => {
          t.screen.heading[1] && H(N);
        });
      }
      var K = m(p);
      dt(K, 21, r, Jn, (H, C, G) => {
        const Y = /* @__PURE__ */ F(() => n(u).get(n(C).key));
        var ee = I1();
        let ue;
        var Pe = f(ee);
        {
          var oe = (Ae) => {
            const Oe = /* @__PURE__ */ F(() => l().has(n(C).key));
            var te = C1(), Ee = f(te);
            let Ye;
            var Je = f(Ee);
            {
              var Ge = (Ie) => {
                var Qe = P1();
                x(Ie, Qe);
              };
              J(Je, (Ie) => {
                n(Oe) && Ie(Ge);
              });
            }
            q(
              (Ie) => {
                Ye = qe(Ee, 1, "check svelte-1v3p82v", null, Ye, { on: n(Oe) }), ie(Ee, "aria-checked", n(Oe)), ie(Ee, "aria-label", `Tick ${Ie ?? ""}`);
              },
              [() => i(n(C))]
            ), X("click", Ee, (Ie) => {
              Ie.stopPropagation(), t.oncheck(n(C), G, Ie.shiftKey);
            }), x(Ae, te);
          };
          J(Pe, (Ae) => {
            n(c) && Ae(oe);
          });
        }
        var ge = m(Pe), Z = f(ge), Le = f(Z);
        {
          var pe = (Ae) => {
            var Oe = L1(), te = f(Oe);
            q(() => {
              ie(Oe, "aria-label", d[n(Y)]), ie(te, "d", n(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Ae, Oe);
          };
          J(Le, (Ae) => {
            n(Y) && Ae(pe);
          });
        }
        var ce = m(Z, 2);
        {
          var ke = (Ae) => {
            var Oe = O1(), te = f(Oe);
            q(
              (Ee) => {
                ie(Oe, "aria-pressed", o() === n(C).key), j(te, Ee);
              },
              [() => i(n(C))]
            ), x(Ae, Oe);
          }, re = (Ae) => {
            var Oe = ln();
            q((te) => j(Oe, te), [() => i(n(C))]), x(Ae, Oe);
          };
          J(ce, (Ae) => {
            t.screen.sheet !== !1 ? Ae(ke) : Ae(re, -1);
          });
        }
        var be = m(ge), _e = f(be), Se = m(be), Te = f(Se), we = m(Se);
        {
          var $e = (Ae) => {
            var Oe = N1(), te = f(Oe);
            q(() => j(te, n(C).detail ?? "")), x(Ae, Oe);
          };
          J(we, (Ae) => {
            t.screen.heading[1] && Ae($e);
          });
        }
        q(
          (Ae, Oe) => {
            ue = qe(ee, 1, "svelte-1v3p82v", null, ue, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), qe(Z, 1, `mark ${n(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), ie(Z, "title", d[n(Y)] ?? ""), j(_e, Ae), j(Te, Oe);
          },
          [() => ut(n(C).paths), () => On(n(C).bytes)]
        ), X("click", ee, () => t.onpick(n(C))), x(H, ee);
      }), q(() => j(z, t.screen.heading[0] ?? "")), x(b, w);
    };
    J(h, (b) => {
      r().length && b(v);
    });
  }
  x(e, g), St();
}
Ot(["click"]);
var j1 = /* @__PURE__ */ Rn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), B1 = /* @__PURE__ */ P('<button class="menu svelte-1q6vvua"> </button>'), q1 = /* @__PURE__ */ P('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), H1 = /* @__PURE__ */ P('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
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
  var u = H1();
  let d;
  var g = f(u);
  {
    var h = (R) => {
      var O = j1();
      x(R, O);
    };
    J(g, (R) => {
      r() && R(h);
    });
  }
  var v = m(g, 2), b = f(v), w = m(v, 2);
  {
    var p = (R) => {
      var O = B1(), z = f(O);
      q(() => j(z, a().label)), X("click", O, () => {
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
      var O = q1();
      X("click", O, () => s()()), x(R, O);
    };
    J(k, (R) => {
      r() && R(S);
    });
  }
  Gt(u, (R) => Vt?.(R)), q(() => {
    d = qe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), j(b, t.text);
  }), It("pointerenter", u, c), It("pointerleave", u, i), X("focusin", u, c), X("focusout", u, i), rr(1, u, () => Is, () => ({ duration: 180 })), rr(2, u, () => Is, () => ({ duration: 120 })), x(e, u), St();
}
Ot(["focusin", "focusout", "click"]);
var Y1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), U1 = /* @__PURE__ */ P('<button class="twisty svelte-pucy57"><!></button>'), K1 = /* @__PURE__ */ P('<span class="twisty svelte-pucy57"></span>'), W1 = /* @__PURE__ */ P('<span class="name root svelte-pucy57"> </span>'), G1 = /* @__PURE__ */ P('<button class="name svelte-pucy57"> </button>'), V1 = /* @__PURE__ */ P('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), X1 = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Z1 = /* @__PURE__ */ P('<div class="note svelte-pucy57"> </div>'), J1 = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Q1 = /* @__PURE__ */ P('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), $1 = /* @__PURE__ */ P('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function em(e, t) {
  kt(t, !0);
  let r = Q(t, "version", 3, 0), a = Q(t, "excludedDirs", 19, () => []), s = Q(t, "picked", 3, null), o = Q(t, "busy", 3, !1), l = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set()));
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
  Lt(() => {
    const k = r();
    if (k !== h) {
      h = k, n(c).has(t.root) || y(c, new Set(n(c)).add(t.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const v = /* @__PURE__ */ F(() => {
    const k = [], S = (A, N, K, H, C, G) => {
      const Y = n(l).get(A), ee = n(c).has(A);
      if (k.push({
        key: A,
        name: N,
        depth: K,
        paths: H,
        bytes: C,
        deeper: G,
        expanded: ee,
        here: Y?.here ?? null,
        truncated: !!Y?.truncated,
        loading: n(i).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: il(a(), A)
      }), !(!ee || !Y))
        for (const ue of Y.children)
          S(ue.path, ue.name, K + 1, ue.paths, ue.bytes, ue.deeper);
    }, R = n(l).get(t.root), O = R ? R.children.reduce((A, N) => A + N.paths, 0) + R.here.paths : 0, z = R ? R.children.reduce((A, N) => A + N.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, z, !0), k;
  }), b = 8;
  var w = $1(), p = m(f(w), 2);
  dt(p, 17, () => n(v), (k) => k.key, (k, S) => {
    var R = Q1(), O = Ve(R);
    let z;
    var A = f(O);
    let N;
    var K = m(A, 2);
    {
      var H = (Se) => {
        var Te = U1(), we = f(Te);
        {
          var $e = (Oe) => {
            var te = ln("…");
            x(Oe, te);
          }, Ae = (Oe) => {
            var te = Y1(), Ee = f(te);
            q(() => ie(Ee, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Oe, te);
          };
          J(we, (Oe) => {
            n(S).loading ? Oe($e) : Oe(Ae, -1);
          });
        }
        q(() => {
          ie(Te, "aria-expanded", n(S).expanded), ie(Te, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ie(Te, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", Te, () => g(n(S).key)), x(Se, Te);
      }, C = (Se) => {
        var Te = K1();
        x(Se, Te);
      };
      J(K, (Se) => {
        n(S).deeper ? Se(H) : Se(C, -1);
      });
    }
    var G = m(K, 2);
    {
      var Y = (Se) => {
        var Te = W1(), we = f(Te);
        q(() => j(we, n(S).key)), x(Se, Te);
      }, ee = (Se) => {
        var Te = G1(), we = f(Te);
        q(() => {
          ie(Te, "title", `Show the kept files in ${n(S).key ?? ""}`), j(we, n(S).name);
        }), X("click", Te, () => t.onpick(n(S))), x(Se, Te);
      };
      J(G, (Se) => {
        n(S).depth === 0 ? Se(Y) : Se(ee, -1);
      });
    }
    var ue = m(G, 2), Pe = f(ue), oe = m(ue, 2), ge = f(oe), Z = m(oe, 2), Le = f(Z);
    {
      var pe = (Se) => {
        var Te = V1();
        q(() => {
          Te.disabled = o() || n(S).excluded, ie(Te, "aria-label", `Exclude ${n(S).name ?? ""}`), ie(Te, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", Te, () => t.onexclude(n(S))), x(Se, Te);
      };
      J(Le, (Se) => {
        n(S).depth > 0 && Se(pe);
      });
    }
    var ce = m(O, 2);
    {
      var ke = (Se) => {
        var Te = X1();
        let we;
        q(($e) => we = Nt(Te, "", we, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, b) * 11 + 24}px`
          })
        ]), x(Se, Te);
      }, re = (Se) => {
        var Te = Z1();
        let we;
        var $e = f(Te);
        q(
          (Ae, Oe, te) => {
            we = Nt(Te, "", we, Ae), j($e, `${Oe ?? ""} files directly inside · ${te ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, b) * 11 + 24}px`
            }),
            () => ut(n(S).here.paths),
            () => On(n(S).here.bytes)
          ]
        ), x(Se, Te);
      };
      J(ce, (Se) => {
        n(S).expanded && n(S).failed ? Se(ke) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Se(re, 1);
      });
    }
    var be = m(ce, 2);
    {
      var _e = (Se) => {
        var Te = J1();
        let we;
        q(($e) => we = Nt(Te, "", we, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, b) * 11 + 24}px`
          })
        ]), x(Se, Te);
      };
      J(be, (Se) => {
        n(S).truncated && Se(_e);
      });
    }
    q(
      (Se, Te, we) => {
        z = qe(O, 1, "row svelte-pucy57", null, z, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), N = Nt(A, "", N, Se), j(Pe, Te), j(ge, we);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, b) * 11}px` }),
        () => ut(n(S).paths),
        () => On(n(S).bytes)
      ]
    ), x(k, R);
  }), x(e, w), St();
}
Ot(["click"]);
var tm = /* @__PURE__ */ P('<button title="Back to its default">↺</button>'), nm = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), rm = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), am = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), sm = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), om = /* @__PURE__ */ P('<li><code class="svelte-1hh0fwb"> </code> </li>'), lm = /* @__PURE__ */ P(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), im = /* @__PURE__ */ P('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function cm(e, t) {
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
  let c = /* @__PURE__ */ $(Ct(tf())), i = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Ct(ol())), g = /* @__PURE__ */ $(Ct(window.innerWidth));
  const h = (Y) => n(d) === "light" ? Y.light : Y.dark, v = (Y) => Y in Vr ? Vr : kr, b = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, w = /* @__PURE__ */ F(() => JSON.stringify(n(c), null, 2));
  pn(() => {
    const Y = localStorage.getItem(r);
    if (Y)
      try {
        y(c, ao(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    rl();
  });
  function p(Y) {
    y(c, ao({ ...n(c), ...Y }), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function k(Y) {
    y(c, ao(Y), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function S(Y) {
    p({ [Y]: v(Y)[Y] });
  }
  function R() {
    y(d, ll(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var z = im();
  let A;
  var N = f(z), K = m(f(N), 4), H = f(K), C = m(N, 2);
  {
    var G = (Y) => {
      var ee = lm();
      {
        const Ye = (Ge, Ie = xt, Qe = xt, xe = xt) => {
          var Ce = tm();
          let Ne;
          q(() => {
            Ne = qe(Ce, 1, "undo svelte-1hh0fwb", null, Ne, { idle: !Qe() }), ie(Ce, "aria-label", `Reset ${Ie() ?? ""}`);
          }), X("click", Ce, function(...tt) {
            xe()?.apply(this, tt);
          }), x(Ge, Ce);
        };
        var ue = m(f(ee), 2);
        dt(ue, 17, () => a, Jn, (Ge, Ie) => {
          var Qe = rm(), xe = f(Qe), Ce = f(xe), Ne = m(xe, 2), tt = f(Ne), Ue = m(Ne, 2);
          dt(Ue, 17, () => n(Ie).rows, Jn, (He, st) => {
            var Et = /* @__PURE__ */ F(() => Qr(n(st), 5));
            let mt = () => n(Et)[0], vt = () => n(Et)[1], ot = () => n(Et)[2], Tt = () => n(Et)[3], ct = () => n(Et)[4];
            const B = /* @__PURE__ */ F(() => n(c)[mt()] !== v(mt())[mt()]), T = /* @__PURE__ */ F(() => typeof Tt() == "function" ? Tt()(n(g)) : Tt());
            var W = nm();
            let he;
            var Me = f(W), je = f(Me), Fe = m(Me, 2), I = m(Fe, 2), D = m(I, 2);
            Ye(D, vt, () => n(B), () => () => S(mt())), q(() => {
              he = qe(W, 1, "row svelte-1hh0fwb", null, he, { moved: n(B) }), j(je, vt()), ie(Fe, "min", ot()), ie(Fe, "max", n(T)), ie(Fe, "step", ct()), ie(Fe, "aria-label", vt()), Or(Fe, n(c)[mt()]), ie(I, "min", ot()), ie(I, "max", n(T)), ie(I, "step", ct()), ie(I, "aria-label", `${vt() ?? ""} value`), Or(I, n(c)[mt()]);
            }), X("input", Fe, (ne) => p({ [mt()]: Number(ne.currentTarget.value) })), X("input", I, (ne) => p({ [mt()]: Number(ne.currentTarget.value) })), x(He, W);
          }), q(() => {
            j(Ce, n(Ie).title), j(tt, n(Ie).note);
          }), x(Ge, Qe);
        });
        var Pe = m(ue, 2), oe = f(Pe), ge = m(Pe, 2), Z = f(ge), Le = m(ge, 2);
        dt(Le, 17, () => ef, Jn, (Ge, Ie) => {
          const Qe = /* @__PURE__ */ F(() => h(n(Ie))), xe = /* @__PURE__ */ F(() => n(c)[n(Qe)]), Ce = /* @__PURE__ */ F(() => n(Ie).base[n(Qe)]);
          var Ne = sm(), tt = f(Ne), Ue = f(tt), He = m(Ue), st = f(He), Et = m(tt, 2), mt = f(Et), vt = m(Et, 2);
          dt(vt, 17, () => o, Jn, (B, T) => {
            var W = /* @__PURE__ */ F(() => Qr(n(T), 3));
            let he = () => n(W)[0], Me = () => n(W)[1], je = () => n(W)[2];
            const Fe = /* @__PURE__ */ F(() => n(xe)[he()] !== n(Ce)[he()]);
            var I = am();
            let D;
            var ne = f(I), me = f(ne), de = m(ne, 2), ae = m(de, 2), ve = m(ae, 2);
            Ye(ve, Me, () => n(Fe), () => () => p({
              [n(Qe)]: { ...n(xe), [he()]: n(Ce)[he()] }
            })), q(() => {
              D = qe(I, 1, "row svelte-1hh0fwb", null, D, { moved: n(Fe) }), j(me, Me()), ie(de, "max", je()), ie(de, "step", je() === 1 ? 0.01 : 1), ie(de, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Me() ?? ""}`), Or(de, n(xe)[he()]), ie(ae, "max", je()), ie(ae, "step", je() === 1 ? 0.01 : 1), ie(ae, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Me() ?? ""} value`), Or(ae, n(xe)[he()]);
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
            })), x(B, I);
          });
          var ot = m(vt, 2);
          let Tt;
          var ct = f(ot);
          q(
            (B, T) => {
              j(Ue, `${s[n(Ie).dark].title ?? ""} `), j(st, n(d)), j(mt, s[n(Ie).dark].note), Tt = Nt(ot, "", Tt, B), j(ct, T);
            },
            [
              () => ({ background: b(n(xe)) }),
              () => b(n(xe))
            ]
          ), x(Ge, Ne);
        });
        var pe = m(Le, 2), ce = m(f(pe), 4);
        let Je;
        var ke = f(ce), re = f(ke), be = m(ke, 2);
        Ye(be, () => "Blur at the edge", () => n(c).blurEdge !== Vr.blurEdge, () => () => S("blurEdge"));
        var _e = m(pe, 2), Se = m(f(_e), 4);
        dt(Se, 21, () => l, Jn, (Ge, Ie) => {
          var Qe = /* @__PURE__ */ F(() => Qr(n(Ie), 2));
          let xe = () => n(Qe)[0], Ce = () => n(Qe)[1];
          var Ne = om(), tt = f(Ne), Ue = f(tt), He = m(tt);
          q(() => {
            j(Ue, xe()), j(He, ` — ${Ce() ?? ""}`);
          }), x(Ge, Ne);
        });
        var Te = m(_e, 2), we = m(f(Te), 4), $e = f(we), Ae = m($e, 2), Oe = m(Ae, 2), te = f(Oe), Ee = m(we, 2);
        q(() => {
          j(oe, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(Z, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Je = qe(ce, 1, "row toggle svelte-1hh0fwb", null, Je, { moved: n(c).blurEdge !== Vr.blurEdge }), Od(re, n(c).blurEdge), j(te, n(u) ? "Copied" : "Copy"), Or(Ee, n(w));
        }), X("click", ge, R), X("change", re, (Ge) => p({ blurEdge: Ge.currentTarget.checked })), X("click", $e, () => k(kr)), X("click", Ae, () => k(Vr)), X("click", Oe, O);
      }
      x(Y, ee);
    };
    J(C, (Y) => {
      n(i) && Y(G);
    });
  }
  q(() => {
    A = qe(z, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(i) }), ie(K, "title", n(i) ? "Fold away" : "Open"), j(H, n(i) ? "–" : "+");
  }), dc("innerWidth", (Y) => y(g, Y, !0)), X("click", K, () => y(i, !n(i))), x(e, z), St();
}
Ot(["click", "input", "change"]);
function _o(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var um = /* @__PURE__ */ P('<button><span class="n svelte-1n46o8q"> </span> </button>'), dm = /* @__PURE__ */ P("<h2> </h2>"), fm = /* @__PURE__ */ P('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), hm = /* @__PURE__ */ P('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), vm = /* @__PURE__ */ P('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), gm = /* @__PURE__ */ P('<div class="tablehead svelte-1n46o8q"><!></div>'), pm = /* @__PURE__ */ P('<div class="muted pad svelte-1n46o8q">Loading…</div>'), mm = /* @__PURE__ */ P("<!> <!> <!>", 1), bm = /* @__PURE__ */ P('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), _m = /* @__PURE__ */ P('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), wm = /* @__PURE__ */ P(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ym = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), xm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), km = /* @__PURE__ */ P('<div class="empty svelte-1n46o8q"><!></div>'), Sm = /* @__PURE__ */ P('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Mm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Em = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Tm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Am = /* @__PURE__ */ P('<div class="nothing svelte-1n46o8q"><!></div>'), Rm = /* @__PURE__ */ P('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function zm(e, t) {
  kt(t, !0);
  const r = location.pathname === "/tune", a = new Wh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => a.current ? Eg : Jv);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ $(Ct([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(null), w = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), z = /* @__PURE__ */ $(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), K = /* @__PURE__ */ $(0), H = /* @__PURE__ */ $(null), C = /* @__PURE__ */ $(Ct({})), G = /* @__PURE__ */ $("newest");
  const Y = /* @__PURE__ */ F(() => n(G) === "newest" || n(G) === "oldest");
  let ee = /* @__PURE__ */ $(Ct(
    Xd()
    // "above" their days, "beside" them, or "off"
  )), ue = /* @__PURE__ */ $(Ct(T1())), Pe = /* @__PURE__ */ $(Ct(
    Tv()
    // how large the photographs are drawn, remembered too
  )), oe = /* @__PURE__ */ $(null), ge = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(null), Le = /* @__PURE__ */ $(null), pe = /* @__PURE__ */ $(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ce = /* @__PURE__ */ F(() => n(Z) ? n(Le) : n(ge)), ke = /* @__PURE__ */ F(() => n(Z) ? n(pe) : n(z));
  let re = /* @__PURE__ */ $(null), be = /* @__PURE__ */ $(!1), _e = /* @__PURE__ */ $(Ct([])), Se = /* @__PURE__ */ $(null), Te = null;
  const we = /* @__PURE__ */ F(() => Fl[n(l)]), $e = /* @__PURE__ */ F(() => n(we).table !== !1), Ae = /* @__PURE__ */ F(() => n($e) || n(we).tree === !0), Oe = /* @__PURE__ */ F(() => n(we).sheet !== !1 && (n(d) !== null || !n(Ae))), te = /* @__PURE__ */ F(() => ({
    sort: n(G),
    ...Object.fromEntries(Object.entries(n(C)).filter(([, M]) => M.length > 0))
  })), Ee = /* @__PURE__ */ F(() => ({ ...n(te), ...bi(n(ue)) })), Ye = /* @__PURE__ */ F(() => n(C).kind?.length ? { kind: n(C).kind } : {}), Je = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(Z)?.day, ...n(Ye) })), Ge = /* @__PURE__ */ F(() => ({ ...n(Je), ...bi(n(ue)) })), Ie = /* @__PURE__ */ F(() => n(ue).on ? "deck" : "plain"), Qe = /* @__PURE__ */ F(() => n(_e).map((M) => M.key)), xe = /* @__PURE__ */ F(() => Ap(n(_e))), Ce = /* @__PURE__ */ F(() => Fc(n(ue)));
  Lt(() => {
    n(Ce), $t(() => {
      y(_e, [], !0), n(
        N
        // it would bring back stacks that are gone
      )?.undo && y(N, null);
    });
  }), Lt(() => {
    n(Ee), $t(() => {
      y(Se, null);
    });
  });
  const Ne = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, tt = /* @__PURE__ */ F(() => Ne(n(te))), Ue = /* @__PURE__ */ F(() => Ne(n(Ee))), He = /* @__PURE__ */ F(() => n(we).rule === !1 || n(g).size === 0 ? [] : n(i).filter((M) => n(g).has(M.key)).map((M) => n(we).toRule(M, n(c))).filter((M) => M && Mc(n(v)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Bd();
  function mt(M, se = null) {
    const { text: ze, again: lt } = Rg(M), _t = new Set(n(A)?.retries);
    se && lt && _t.add(se), y(A, { text: ze, retries: _t }, !0);
  }
  function vt() {
    const { retries: M } = n(A);
    y(A, null);
    for (const se of M) se();
  }
  async function ot(M, se = null) {
    try {
      return n(A)?.retries.size || y(A, null), await M();
    } catch (ze) {
      return mt(ze, se), null;
    }
  }
  function Tt(M, { undo: se = null } = {}) {
    y(N, { text: M, undo: se }, !0);
  }
  const ct = () => n(ce)?.refresh();
  async function B(M) {
    const se = await M;
    return n(A)?.retries.has(ct) && y(A, null), se;
  }
  function T({ error: M, ...se }) {
    return M && mt(M, ct), se;
  }
  const W = qd(
    () => {
      y(S, !0), ot(async () => {
        const M = n(d), se = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: ze, value: lt } = await Et(() => Ht.counts(M, se));
        ze || (y(v, lt, !0), y(b, M, !0));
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
      const se = A1(n(ue), M);
      se !== n(ue) && y(ue, mi(se), !0);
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
    const lt = new Set(n(g)), _t = !lt.has(M.key), an = ze && n(h) !== null ? n(i).findIndex((Ft) => Ft.key === n(h)) : -1, [hn, yt] = an < 0 ? [se, se] : an < se ? [an, se] : [se, an];
    for (let Ft = hn; Ft <= yt; Ft++)
      _t ? lt.add(n(i)[Ft].key) : lt.delete(n(i)[Ft].key);
    y(g, lt, !0), y(h, M.key, !0);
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
    if (!M || il(n(st), M)) return;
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
  const at = (M) => Ze(Sc(M.p ?? "")), Ke = (M) => Ze(M.key);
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
    const se = n(Ue), ze = M ? 1e3 : 200, lt = await B(Ht.photos({ limit: ze, ...n(Ee), ...M || {} }));
    return n(_e).length && se === n(Ue) && y(_e, Ep(n(_e), lt.photos.map(pa)), !0), lt;
  }
  const Xt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function mn(M, se, ze, lt = !1) {
    if (n(o) === "grid") {
      if (n(be) && !n(Z)) {
        if (lt && n(Se) !== null) {
          const _t = n(ge)?.itemsBetween(n(Se), ze) ?? [];
          y(_e, ho(n(_e), _t.map(pa), !ye(M)), !0);
        } else
          y(_e, $l(n(_e), pa(M)), !0);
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
      oe,
      {
        name: M.k ?? null,
        frames: Xt(M),
        cover: M.id,
        origin: se && x1(se),
        prints: se ? k1(se) : /* @__PURE__ */ new Map(),
        at: ze,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ye = (M) => n(_e).some((se) => se.key === qs(M));
  function qt(M, se) {
    Te = {
      from: n(_e),
      adding: M === null || !ye(M)
    }, se !== null && y(Se, se, !0);
  }
  function jt(M) {
    y(_e, ho(Te.from, M.map(pa), Te.adding), !0);
  }
  function le() {
    Te = null;
  }
  function Be() {
    y(_e, [], !0), y(Se, null);
  }
  function We() {
    const M = n(_e);
    Be(), !(M.length < 2) && Tt("Selection cleared", {
      undo: () => {
        y(be, !0), y(_e, M, !0);
      }
    });
  }
  function gt(M, se) {
    y(be, !0), y(_e, $l(n(_e), pa(M)), !0), y(Se, se, !0);
  }
  async function Wt(M, se = !1) {
    const ze = n(Ue), { from: lt, items: _t } = await n(ge)?.dayAround(M) ?? { from: M, items: [] };
    !_t.length || ze !== n(Ue) || (y(be, !0), y(_e, ho(n(_e), _t.map(pa), se || !_t.every(ye)), !0), y(Se, lt, !0));
  }
  function Zt(M, se) {
    n(be) ? Wt(se) : M && Yr({ day: M }, se);
  }
  const Gn = /* @__PURE__ */ F(() => n(oe) !== null && _o(n(oe).at, -1, n(ke).count, n(ke).exhausted) !== null), zr = /* @__PURE__ */ F(() => n(oe) !== null && _o(n(oe).at, 1, n(ke).count, n(ke).exhausted) !== null), la = 120;
  let qr = !1, ia = 0;
  async function dn(M, se = !1) {
    const ze = performance.now();
    if (!n(oe) || qr || se && ze - ia < la) return;
    const lt = _o(n(oe).at, M, n(ke).count, n(ke).exhausted);
    if (lt !== null) {
      ia = ze, qr = !0;
      try {
        const _t = await n(ce)?.walkTo(lt);
        if (!_t || !n(oe)) return;
        Pt(_t.item, _t.tile, lt), n(oe).still = !0;
      } finally {
        qr = !1;
      }
    }
  }
  Lt(() => {
    const M = n(oe)?.at;
    if (M === void 0) return;
    const se = setTimeout(
      () => {
        for (const ze of [M + 1, M - 1]) {
          const lt = ze >= 0 && ze < n(ke).count ? n(ce)?.tileAt(ze)?.item : null;
          lt && (new Image().src = `/d/${lt.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(se);
  });
  async function fn() {
    const M = n(oe)?.at ?? null;
    y(oe, null), await Dr(), M !== null && n(ce)?.focusTile(M);
  }
  function bn(M) {
    ot(() => Ht.revealPhoto(M.id));
  }
  let zn = /* @__PURE__ */ $(!1);
  async function sr(M) {
    if (n(zn)) return !1;
    y(zn, !0);
    try {
      return await ot(async () => (await Ht.fixStack(M), !0)) ? (n(
        Z
        // hidden, so it waits until it is shown
      ) && n(ge)?.refresh(), await n(ce)?.refresh(), !0) : !1;
    } finally {
      y(zn, !1);
    }
  }
  async function Oa(M, se) {
    const { frames: ze, cover: lt, taken: _t } = n(oe), an = M === "cover" ? Og(ze, se) : M === "remove" ? Ng(se) : Ig(ze, _t);
    if (!await sr(an) || (Tt(M === "reset" && ze.length === 1 ? "Put back in its stack" : ca[M]), !n(oe))) return;
    const hn = M === "remove" ? ze.filter((lr) => lr.id !== se.id) : ze, yt = M === "cover" ? se : hn.find((lr) => lr.id === lt) ?? hn[0], Ft = await n(ce)?.indexOf(yt.id) ?? -1;
    if (!n(oe)) return;
    if (Ft < 0) {
      y(oe, null);
      return;
    }
    const { item: Sn, tile: Cr } = n(ce).tileAt(Ft);
    Pt(Sn, Cr, Ft), n(oe).still = !0, n(oe).taken = M === "remove" ? [..._t, se.s] : M === "reset" ? [] : _t;
  }
  const ca = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Vn() {
    const [M] = n(_e)[0].ids, { photos: se } = n(xe);
    if (!await sr(Lg(n(_e)))) return;
    Be(), Tt(`Stacked ${ut(se)} photos`);
    const ze = await n(ge)?.indexOf(M) ?? -1;
    ze >= 0 && n(ge).flash(ze);
  }
  function bt(M, se, ze, lt, _t) {
    y(re, { item: M, tile: se, at: ze, x: lt, y: _t }, !0);
  }
  function Nn() {
    const M = n(re)?.at ?? null;
    y(re, null), M !== null && n(ce)?.focusTile(M);
  }
  function Pn({ item: M, tile: se, at: ze }) {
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
      ...n(be) && !n(Z) && n(Y) && n(ee) !== "off" ? [{ label: "Select whole day", run: () => Wt(ze, !0) }] : []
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
    const lt = M.photo ?? null;
    y(oe, null), Pr = se, n(
      ge
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Hr(ze.day)), y(Z, { ...ze, photo: lt }, !0);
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
    y(oe, null), y(re, null), n(Z) && (y(Z, null), await Dr(), Pr !== null && n(ge)?.flash(Pr), Pr = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), se = M ? await Na({ day: M }, fa) : null;
    if (!se) {
      Ia();
      return;
    }
    y(oe, null), y(re, null), y(Z, { ...se, photo: history.state?.photo ?? null }, !0);
  }
  pn(fa), Lt(() => {
    const M = n(Z)?.photo, se = n(Le);
    !M || !se || $t(async () => {
      const ze = await se.indexOf(M);
      ze < 0 || n(Z)?.photo !== M || (await se.walkTo(ze), se.flash(ze));
    });
  });
  const ds = (M) => B(Ht.photos({ limit: 500, ...n(Ge), ...M || {} }));
  async function fs() {
    const { photos: M } = n(xe);
    try {
      await navigator.clipboard.writeText(zp(
        {
          stacking: n(ue),
          sort: n(G),
          filters: n(C)
        },
        n(_e)
      )), Tt(`Copied the ${M === 1 ? "id" : "ids"} of ${ut(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      y(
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
    M.key !== "Escape" || n(o) !== "grid" || n(oe) || n(re) || document.querySelector(".popover") || (n(Z) ? or() : n(_e).length ? We() : y(be, !1));
  }
  Lt(() => {
    document.title = n(Z) ? `${Mr(n(Z).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Da = Rm();
  It("popstate", nn, fa), It("keydown", nn, Fa, !0);
  var ja = Ve(Da);
  {
    var Js = (M) => {
      var se = Yn(), ze = Ve(se);
      {
        let lt = /* @__PURE__ */ F(() => n(Y) ? n(ee) : null), _t = /* @__PURE__ */ F(() => n(ue).on && n(_e).length > 1 ? Vn : null);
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
              return n(lt);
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
              return n(be);
            },
            get selectedTally() {
              return n(xe);
            },
            onfilter: I,
            onsort: (yt) => y(G, yt, !0),
            ondates: (yt) => y(ee, Zd(yt), !0),
            onstack: (yt) => y(ue, mi(yt), !0),
            get size() {
              return n(Pe);
            },
            onzoom: (yt) => y(Pe, Av(yt), !0),
            onclear: () => y(C, {}, !0),
            onselecting: (yt) => {
              y(be, yt, !0), yt || We();
            },
            oncopy: fs,
            get onstackthese() {
              return n(_t);
            },
            get fixing() {
              return n(zn);
            },
            ondeselect: We,
            ontriage: () => y(o, "triage")
          });
        });
      }
      x(M, se);
    };
    J(ja, (M) => {
      n(o) === "grid" && M(Js);
    });
  }
  var Ba = m(ja, 2);
  {
    var hs = (M) => {
      cm(M, {});
    };
    J(Ba, (M) => {
      r && M(hs);
    });
  }
  var _ = m(Ba, 2);
  let E;
  var L = f(_);
  {
    var U = (M) => {
      var se = bm(), ze = f(se), lt = m(ze, 4);
      dt(lt, 21, () => Fl, Jn, (Jt, sn, ir) => {
        var Bt = um();
        let Mn;
        var Xn = f(Bt), br = f(Xn), on = m(Xn, 1, !0);
        q(() => {
          Mn = qe(Bt, 1, "nav svelte-1n46o8q", null, Mn, { on: ir === n(l) }), ie(Bt, "aria-current", ir === n(l) ? "page" : void 0), j(br, n(sn).id), j(on, n(sn).title);
        }), X("click", Bt, () => y(l, ir, !0)), x(Jt, Bt);
      });
      var _t = m(lt, 2);
      {
        var an = (Jt) => {
          var sn = dm(), ir = f(sn);
          q(() => j(ir, n(we).picker)), x(Jt, sn);
        };
        J(_t, (Jt) => {
          n(we).picker && Jt(an);
        });
      }
      var hn = m(_t, 2);
      {
        var yt = (Jt) => {
          var sn = mm(), ir = Ve(sn);
          {
            var Bt = (on) => {
              var _n = gm(), wn = f(_n);
              {
                var Zn = (ur) => {
                  var dr = fm(), yn = Ve(dr), fr = /* @__PURE__ */ F(() => ae.bind(null, !0)), Ya = m(yn, 2), Ua = f(Ya);
                  q(() => j(Ua, `in ${n(c) ?? ""}`)), X("click", yn, function(...Ka) {
                    n(fr)?.apply(this, Ka);
                  }), x(ur, dr);
                }, cr = (ur) => {
                  var dr = vm(), yn = Ve(dr), fr = f(yn), Ya = m(yn, 2);
                  {
                    var Ua = (Ka) => {
                      var Yc = hm();
                      x(Ka, Yc);
                    };
                    J(Ya, (Ka) => {
                      n(i)[0]?.scope === "whole inventory" && Ka(Ua);
                    });
                  }
                  q(() => j(fr, n(we).relive)), X("click", yn, () => Me(!0)), x(ur, dr);
                };
                J(wn, (ur) => {
                  n(we).drill && n(c) ? ur(Zn) : ur(cr, -1);
                });
              }
              x(on, _n);
            };
            J(ir, (on) => {
              (n(we).drill && n(c) || n(we).relive) && on(Bt);
            });
          }
          var Mn = m(ir, 2);
          {
            var Xn = (on) => {
              var _n = pm();
              x(on, _n);
            };
            J(Mn, (on) => {
              n(O) && on(Xn);
            });
          }
          var br = m(Mn, 2);
          {
            let on = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            D1(br, {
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
        var Sn = (Jt) => {
          em(Jt, {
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
          n(we).tree && Jt(Sn);
        });
      }
      var Cr = m(Ft, 2);
      {
        let Jt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), sn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        Mp(Cr, {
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
      pp(lr, { oncomplete: Mt }), X("click", ze, () => y(o, "grid")), x(M, se);
    };
    J(L, (M) => {
      n(o) === "triage" && M(U);
    });
  }
  var V = m(L, 2), fe = f(V);
  {
    var Re = (M) => {
      var se = Sm(), ze = Ve(se), lt = f(ze), _t = m(ze, 2), an = f(_t), hn = m(_t, 2);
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
          sp(Bt, {});
        };
        J(yt, (Bt) => {
          n(we).name === "dimensions" && Bt(Ft);
        });
      }
      var Sn = m(yt, 2);
      {
        var Cr = (Bt) => {
          var Mn = _m(), Xn = f(Mn), br = f(Xn), on = m(Xn, 2), _n = f(on);
          {
            var wn = (yn) => {
              var fr = ln("Already excluded.");
              x(yn, fr);
            }, Zn = (yn) => {
              var fr = ln();
              q(
                (Ya, Ua) => j(fr, `Saves ${Ya ?? ""} exclude ${n(He).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ua ?? ""}`),
                [
                  () => ut(n(He).length),
                  () => n(He).length < n(g).size ? ` ${ut(n(g).size - n(He).length)} already excluded.` : ""
                ]
              ), x(yn, fr);
            };
            J(_n, (yn) => {
              n(He).length ? yn(Zn, -1) : yn(wn);
            });
          }
          var cr = m(on, 2), ur = f(cr), dr = m(cr, 2);
          q(
            (yn, fr) => {
              j(br, `${yn ?? ""} ticked`), cr.disabled = n(R) || !n(He).length, j(ur, fr), dr.disabled = n(R);
            },
            [
              () => ut(n(g).size),
              () => n(R) ? "Saving…" : `Exclude ${ut(n(He).length)}`
            ]
          ), X("click", cr, Xe), X("click", dr, me), x(Bt, Mn);
        };
        J(Sn, (Bt) => {
          n(g).size && Bt(Cr);
        });
      }
      var lr = m(Sn, 2);
      {
        let Bt = /* @__PURE__ */ F(() => n(b) === n(d) ? n(v) : null);
        wp(lr, {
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
          var Mn = wm(), Xn = f(Mn), br = f(Xn);
          {
            var on = (wn) => {
              var Zn = ln("No kept files match.");
              x(wn, Zn);
            }, _n = (wn) => {
              var Zn = ln();
              q((cr) => j(Zn, `${cr ?? ""} files${n(z).loading ? " · loading…" : ""}`), [() => ut(n(z).total ?? n(z).count)]), x(wn, Zn);
            };
            J(br, (wn) => {
              n(z).exhausted && !n(z).count ? wn(on) : wn(_n, -1);
            });
          }
          x(Bt, Mn);
        }, ir = (Bt) => {
          var Mn = km(), Xn = f(Mn);
          {
            var br = (_n) => {
              var wn = ym();
              x(_n, wn);
            }, on = (_n) => {
              var wn = xm(), Zn = Ve(wn), cr = f(Zn), ur = m(Zn, 2), dr = f(ur);
              q(() => {
                j(cr, `${n(we).prompt ?? ""} on the left`), j(dr, `Its files appear here${n(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(_n, wn);
            };
            J(Xn, (_n) => {
              n(we).sheet === !1 ? _n(br) : _n(on, -1);
            });
          }
          x(Bt, Mn);
        };
        J(Jt, (Bt) => {
          n(Oe) ? Bt(sn) : Bt(ir, -1);
        });
      }
      q(() => {
        j(lt, n(we).title), j(an, n(we).blurb);
      }), x(M, se);
    };
    J(fe, (M) => {
      n(o) === "triage" && M(Re);
    });
  }
  var nt = m(fe, 2);
  {
    var rt = (M) => {
      var se = Yn(), ze = Ve(se);
      zo(ze, () => n(o), (lt) => {
        {
          let _t = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ce) : ""), an = /* @__PURE__ */ F(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), hn = /* @__PURE__ */ F(() => n(o) === "triage"), yt = /* @__PURE__ */ F(() => n(o) === "grid" && n(be)), Ft = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ie) : "plain"), Sn = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Pe) : void 0), Cr = /* @__PURE__ */ F(() => !n(Z)), lr = /* @__PURE__ */ F(() => n(o) === "grid" && n(Y) ? n(G) : null), Jt = /* @__PURE__ */ F(() => n(o) === "grid" ? bt : null);
          gn(
            gi(lt, {
              get key() {
                return n(tt);
              },
              get grouped() {
                return n(_t);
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
                return n(Sn);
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
              onActivate: mn,
              onOverride: zt,
              onExcludeFolder: at,
              onSweepStart: qt,
              onSweepMove: jt,
              onSweepEnd: le,
              onState: (sn) => y(z, { ...n(z), ...T(sn) }, !0)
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
  var it = m(nt, 2);
  {
    var Dt = (M) => {
      var se = Am(), ze = f(se);
      {
        var lt = (yt) => {
          var Ft = Mm(), Sn = m(Ve(Ft), 2);
          X("click", Sn, or), x(yt, Ft);
        }, _t = (yt) => {
          var Ft = Em(), Sn = m(Ve(Ft), 2);
          X("click", Sn, () => y(C, {}, !0)), x(yt, Ft);
        }, an = /* @__PURE__ */ F(() => Object.values(n(C)).some((yt) => yt.length)), hn = (yt) => {
          var Ft = Tm(), Sn = m(Ve(Ft), 2);
          X("click", Sn, () => location.assign("/add")), x(yt, Ft);
        };
        J(ze, (yt) => {
          n(Z) ? yt(lt) : n(an) ? yt(_t, 1) : yt(hn, -1);
        });
      }
      x(M, se);
    };
    J(it, (M) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && M(Dt);
    });
  }
  var In = m(it, 2);
  {
    var qa = (M) => {
      {
        let se = /* @__PURE__ */ F(() => JSON.stringify(n(Je)));
        gn(
          gi(M, {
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
            onMenu: bt,
            onActivate: mn,
            onState: (ze) => y(pe, { ...n(pe), ...T(ze) }, !0)
          }),
          (ze) => y(Le, ze, !0),
          () => n(Le)
        );
      }
    };
    J(In, (M) => {
      n(Z) && M(qa);
    });
  }
  var Ur = m(_, 2);
  {
    var Rt = (M) => {
      {
        let se = /* @__PURE__ */ F(() => n(Z) ? null : (ze) => Yr({ photo: ze }, n(oe).at));
        ep(M, {
          get frames() {
            return n(oe).frames;
          },
          get cover() {
            return n(oe).cover;
          },
          get origin() {
            return n(oe).origin;
          },
          get prints() {
            return n(oe).prints;
          },
          get name() {
            return n(oe).name;
          },
          get still() {
            return n(oe).still;
          },
          get fixing() {
            return n(zn);
          },
          onfix: Oa,
          caption: ua,
          get onsameday() {
            return n(se);
          },
          get back() {
            return n(Gn);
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
      n(oe) && M(Rt);
    });
  }
  var rn = m(Ur, 2);
  {
    var vs = (M) => {
      {
        let se = /* @__PURE__ */ F(() => Pn(n(re)));
        gc(M, {
          get x() {
            return n(re).x;
          },
          get y() {
            return n(re).y;
          },
          get items() {
            return n(se);
          },
          onclose: Nn
        });
      }
    };
    J(rn, (M) => {
      n(re) && M(vs);
    });
  }
  var Ha = m(rn, 2);
  let fl;
  var hl = f(Ha);
  {
    var Bc = (M) => {
      {
        let se = /* @__PURE__ */ F(() => n(A)?.text), ze = /* @__PURE__ */ F(() => n(A)?.retries.size ? { label: "Try again", run: vt } : null);
        _i(M, {
          error: !0,
          get text() {
            return n(se);
          },
          get action() {
            return n(ze);
          },
          onclose: () => y(A, null)
        });
      }
    };
    J(hl, (M) => {
      n(A) && M(Bc);
    });
  }
  var qc = m(hl, 2);
  {
    var Hc = (M) => {
      var se = Yn(), ze = Ve(se);
      zo(ze, () => n(N), (lt) => {
        {
          let _t = /* @__PURE__ */ F(() => n(N)?.text), an = /* @__PURE__ */ F(() => n(N)?.undo ? { label: "Undo", run: n(N).undo } : null);
          _i(lt, {
            get text() {
              return n(_t);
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
  q(() => {
    E = qe(_, 1, "shell", null, E, { bare: n(o) === "grid" }), fl = qe(Ha, 1, "status", null, fl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(oe) || n(be) && !n(Z))
    });
  }), x(e, Da), St();
}
Ot(["click"]);
Uf();
rl();
gd(location.pathname === "/add" ? Hh : zm, { target: document.getElementById("app") });
