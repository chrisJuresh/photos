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
const vu = 1, pu = 2, Si = 4, gu = 8, mu = 16, _u = 1, bu = 4, wu = 8, yu = 16, xu = 1, ku = 2, Su = 4, Mi = 1, Mu = 2, Qt = Symbol("uninitialized"), Eu = "http://www.w3.org/1999/xhtml";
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
    return gt.f |= Ir, e;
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
let ps = !1;
function Lu(e) {
  var t = ps;
  try {
    return ps = !1, [e(), ps];
  } finally {
    ps = t;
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
let pl = !1;
function Ou() {
  pl || (pl = !0, document.addEventListener(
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
  var t = gt, r = ht;
  Wn(null), gr(null);
  try {
    return e();
  } finally {
    Wn(t), gr(r);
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
  #_ = Oi(() => (this.#d = aa(this.#p), () => {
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
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Bn(() => {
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
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Ci(t, this.#f, this.#g);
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
    var r = ht, a = gt, s = vn;
    gr(this.#a), Wn(this.#a), Ma(this.#a.ctx);
    try {
      return Fr.ensure(), t();
    } catch (o) {
      return zi(o), null;
    } finally {
      gr(r), Wn(a), Ma(s);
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Qn(() => {
      this.#u = !1, this.#d && Ea(this.#d, this.#p);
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
    this.#o && (An(this.#o), this.#o = null), this.#r && (An(this.#r), this.#r = null), this.#i && (An(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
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
      } catch (_) {
        Nr(_, c);
      }
      zs();
    }
  }
  var p = Ni();
  if (r.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function h() {
    Promise.all(r.map((v) => /* @__PURE__ */ Hu(v))).then(d).catch((v) => Nr(v, c)).finally(p);
  }
  u ? u.then(() => {
    i(), h(), zs();
  }) : h();
}
function qu() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = gt, r = vn, a = (
    /** @type {Batch} */
    ft
  );
  return function(o = !0) {
    gr(e), Wn(t), Ma(r), o && (e.f & Ln) === 0 && (a?.activate(), a?.apply());
  };
}
function zs(e = !0) {
  gr(null), Wn(null), Ma(null), e && ft?.deactivate();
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
  ), l = !gt, c = /* @__PURE__ */ new Set();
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
        var p = Ni();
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
      p?.(), c.delete(u), _ !== Va && (d.activate(), _ ? (o.f |= Ir, Ea(o, _)) : ((o.f & Ir) !== 0 && (o.f ^= Ir), Ea(o, v)), d.deactivate());
    };
    u.promise.then(h, (v) => h(null, v || "unknown"));
  }), is(() => {
    for (const i of c)
      i.reject(Va);
  }), new Promise((i) => {
    function u(d) {
      function p() {
        d === s ? i(o) : u(s);
      }
      d.then(p, p);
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
  gr(a);
  try {
    e.f &= ~ra, Yu(e), t = nc(e);
  } finally {
    gr(r);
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
let Qs = null, ha = null, ft = null, Mo = null, $n = null, Eo = null, $a = !1, $s = !1, _a = null, ks = null;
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
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#g.delete(t);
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
    this.#g.add(t);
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
        throw Bi(i), this.#_() || this.discard(), u;
      }
    if (ft = null, s.length > 0) {
      var o = Fr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (_a = null, ks = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        ji(i, u);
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
      gl = 0, Eo = null, _a = null, ks = null, $s = !1, ft = null, $n = null, ea.clear();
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
    this.#p.push(t);
  }
  #w() {
    for (let p = Qs; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [h, [v, _]] of this.current) {
        if (p.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(h)[0]
          );
          if (t && v !== a)
            p.current.set(h, [v, _]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, v] of this.async_deriveds) {
          const _ = p.async_deriveds.get(h);
          _ && v.promise.then(_.resolve).catch(_.reject);
        }
      var s = [...p.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        p.current.get(h)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#g)
              p.unskip_effect(h, (v) => {
                (v.f & (Hn | ya)) !== 0 ? p.schedule(v) : p.#h([v]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Di(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([h, v]) => {
            const _ = this.current.get(h);
            return _ ? _[0] !== v[0] || _[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#p)
              (h.f & (Ln | kn | As)) === 0 && Go(h, u, c) && ((h.f & (ya | Hn)) !== 0 ? (Kt(h, tn), p.schedule(h)) : p.#c.add(h));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var d of p.#s)
              p.#y(d, [], []);
            p.#s = [];
          }
          p.deactivate();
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
      if (_a !== null && r === ht && (gt === null || (gt.f & un) === 0))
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
  gt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (gt.f & As) !== 0) && Ai() && (gt.f & (un | Hn | ya | As)) !== 0 && (pr === null || !pr.has(e)) && fu();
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
    var i = gt, u = na;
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
          var p = /* @__PURE__ */ $(u.value);
          return r.set(i, p), p;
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
        var d = r.get(i), p = i in c;
        if (d === void 0 && (!p || wa(c, i)?.writable) && (d = l(() => {
          var v = Ct(p ? c[i] : Qt), _ = /* @__PURE__ */ $(v);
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
          var p = r.get(i), h = p?.v;
          if (p !== void 0 && h !== Qt)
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
          var p = n(u);
          if (p === Qt)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var p = r.get(i), h = i in c;
        if (a && i === "length")
          for (var v = u; v < /** @type {Source<number>} */
          p.v; v += 1) {
            var _ = r.get(v + "");
            _ !== void 0 ? y(_, Qt) : v in c && (_ = l(() => /* @__PURE__ */ $(Qt)), r.set(v + "", _));
          }
        if (p === void 0)
          (!h || wa(c, i)?.writable) && (p = l(() => /* @__PURE__ */ $(void 0)), y(p, Ct(u)), r.set(i, p));
        else {
          h = p.v !== Qt;
          var w = l(() => Ct(u));
          y(p, w);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(d, u), !h) {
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
        var i = Reflect.ownKeys(c).filter((p) => {
          var h = r.get(p);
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
function _l(e) {
  try {
    if (e !== null && typeof e == "object" && $r in e)
      return e[$r];
  } catch {
  }
  return e;
}
function Ju(e, t) {
  return Object.is(_l(e), _l(t));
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
  ht === null && (gt === null && lu(), ou()), Ar && su();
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
    _a !== null ? _a.push(a) : Fr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw An(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Pa) === 0 && (s = s.first, (e & Hn) !== 0 && (e & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && nd(s, r), gt !== null && (gt.f & un) !== 0 && (e & Er) === 0)) {
    var o = (
      /** @type {Derived} */
      gt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Xo() {
  return gt !== null && !er;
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
  ), r = !gt && (t & Kn) !== 0 && vn !== null && !vn.i;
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
    const r = Ar, a = gt;
    bl(!0), Wn(null);
    try {
      t.call(null);
    } finally {
      bl(r), Wn(a);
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
function bl(e) {
  Ar = e;
}
let gt = null, er = !1;
function Wn(e) {
  gt = e;
}
let ht = null;
function gr(e) {
  ht = e;
}
let pr = null;
function Qi(e) {
  gt !== null && (pr ??= /* @__PURE__ */ new Set()).add(e);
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
  if (a !== null && !(pr !== null && pr.has(e)))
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
  var t = Tn, r = Cn, a = Dn, s = gt, o = pr, l = vn, c = er, i = na, u = e.f;
  Tn = /** @type {null | Value[]} */
  null, Cn = 0, Dn = null, gt = (u & (Kn | Er)) === 0 ? e : null, pr = null, Ma(e.ctx), er = !1, na = ++Zr, e.ac !== null && (mr(() => {
    e.ac.abort(ss);
  }), e.ac = null);
  try {
    e.f |= Rs;
    var d = (
      /** @type {Function} */
      e.fn
    ), p = d();
    e.f |= oa;
    var h = e.deps, v = ft?.is_fork;
    if (Tn !== null) {
      var _;
      if (v || rs(e, Cn), h !== null && Cn > 0)
        for (h.length = Cn + Tn.length, _ = 0; _ < Tn.length; _++)
          h[Cn + _] = Tn[_];
      else
        e.deps = h = Tn;
      if (Xo() && (e.f & Un) !== 0)
        for (_ = Cn; _ < h.length; _++)
          (h[_].reactions ??= []).push(e);
    } else !v && h !== null && Cn < h.length && (rs(e, Cn), h.length = Cn);
    if (Ai() && Dn !== null && !er && h !== null && (e.f & (un | nr | tn)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      Dn.length; _++)
        tc(
          Dn[_],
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
    return (e.f & Ir) !== 0 && (e.f ^= Ir), p;
  } catch (w) {
    return zi(w);
  } finally {
    e.f ^= Rs, Tn = t, Cn = r, Dn = a, gt = s, pr = o, Ma(l), er = c, na = i;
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
  if (gt !== null && !er) {
    var a = ht !== null && (ht.f & Ln) !== 0;
    if (!a && (pr === null || !pr.has(e))) {
      var s = gt.deps;
      if ((gt.f & Rs) !== 0)
        e.rv < Zr && (e.rv = Zr, Tn === null && s !== null && s[Cn] === e ? Cn++ : Tn === null ? Tn = [e] : Tn.push(e));
      else {
        gt.deps ??= [], Ts.call(gt.deps, e) || gt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [gt] : Ts.call(o, gt) || o.push(gt);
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
    var i = (l.f & Un) === 0 && !er && gt !== null && (Ss || (gt.f & Un) !== 0), u = (l.f & oa) === 0;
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
    var d = gt, p = ht;
    Wn(null), gr(null);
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
      e[Xa] = t, delete e.currentTarget, Wn(d), gr(p);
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
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Aa(d, p);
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
function D(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[So] ??= e.nodeValue) && (e[So] = r, e.nodeValue = `${r}`);
}
function pd(e, t) {
  return gd(e, t);
}
const gs = /* @__PURE__ */ new Map();
function gd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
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
        o && (_.c = o), s && (a.$$events = s), Ro = l, i = e(v, a) || {}, Ro = !0, St();
      },
      c
    );
    var p = /* @__PURE__ */ new Set(), h = (v) => {
      for (var _ = 0; _ < v.length; _++) {
        var w = v[_];
        if (!p.has(w)) {
          p.add(w);
          var g = ud(w);
          for (const R of [t, document]) {
            var k = gs.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), gs.set(R, k));
            var S = k.get(w);
            S === void 0 ? (R.addEventListener(w, Ao, { passive: g }), k.set(w, 1)) : k.set(w, S + 1);
          }
        }
      }
    };
    return h(Ys(sc)), To.add(h), () => {
      for (var v of p)
        for (const g of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            gs.get(g)
          ), w = (
            /** @type {number} */
            _.get(v)
          );
          --w == 0 ? (g.removeEventListener(v, Ao), _.delete(v), _.size === 0 && gs.delete(g)) : _.set(v, w);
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
const _d = Symbol("NaN");
function zo(e, t, r) {
  var a = new Ws(e);
  La(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    _d), a.ensure(s, r);
  });
}
function Jn(e, t) {
  return t;
}
function bd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let p = t[c];
    ta(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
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
  var d = null, p = /* @__PURE__ */ os(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Yo(R) ? R : R == null ? [] : Ys(R)
    );
  }), h, v = /* @__PURE__ */ new Map(), _ = !0;
  function w(R) {
    (S.effect.f & Ln) === 0 && (S.pending.delete(R), S.fallback = d, wd(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & vr) === 0 ? Cs(d) : (d.f ^= vr, Za(d, null, l)) : ta(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var k = La(() => {
    h = /** @type {V[]} */
    n(p);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      ft
    ), A = Wi(), N = 0; N < R; N += 1) {
      var K = h[N], H = a(K, N), C = _ ? null : c.get(H);
      C ? (C.v && Ea(C.v, K), C.i && Ea(C.i, N), A && z.unskip_effect(C.e)) : (C = yd(
        c,
        _ ? l : xl ??= Sr(),
        K,
        H,
        N,
        s,
        t,
        r
      ), _ || (C.e.f |= vr), c.set(H, C)), O.add(H);
    }
    if (R === 0 && o && !d && (_ ? d = Bn(() => o(l)) : (d = Bn(() => o(xl ??= Sr())), d.f |= vr)), R > O.size && au(), !_)
      if (v.set(z, O), A) {
        for (const [G, Y] of c)
          O.has(G) || z.skip_effect(Y.e);
        z.oncommit(w), z.ondiscard(g);
      } else
        w(z);
    n(p);
  }), S = { effect: k, items: c, pending: v, outrogroups: null, fallback: d };
  _ = !1;
}
function Wa(e) {
  for (; e !== null && (e.f & Kn) === 0; )
    e = e.next;
  return e;
}
function wd(e, t, r, a, s) {
  var o = (a & gu) !== 0, l = t.length, c = e.items, i = Wa(e.effect.first), u, d = null, p, h = [], v = [], _, w, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      _ = t[k], w = s(_, k), g = /** @type {EachItem} */
      c.get(w).e, (g.f & vr) === 0 && (g.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (_ = t[k], w = s(_, k), g = /** @type {EachItem} */
    c.get(w).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(g), C.done.delete(g);
    if ((g.f & kn) !== 0 && (Cs(g), o && (g.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & vr) !== 0)
      if (g.f ^= vr, g === i)
        Za(g, null, r);
      else {
        var S = d ? d.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Lr(e, d, g), Lr(e, g, S), Za(g, S, r), d = g, h = [], v = [], i = Wa(d.next);
        continue;
      }
    if (g !== i) {
      if (u !== void 0 && u.has(g)) {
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
          u.delete(g), Za(g, i, r), Lr(e, g.prev, g.next), Lr(e, g, d === null ? e.effect.first : d.next), Lr(e, d, g), d = g;
        continue;
      }
      for (h = [], v = []; i !== null && i !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(i), v.push(i), i = Wa(i.next);
      if (i === null)
        continue;
    }
    (g.f & vr) === 0 && h.push(g), d = g, i = Wa(g.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (Po(e, Ys(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var N = [];
    if (u !== void 0)
      for (g of u)
        (g.f & kn) === 0 && N.push(g);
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
      bd(e, N, H);
    }
  }
  o && Qn(() => {
    if (p !== void 0)
      for (g of p)
        g.nodes?.a?.apply();
  });
}
function yd(e, t, r, a, s, o, l, c) {
  var i = (l & vu) !== 0 ? (l & mu) === 0 ? /* @__PURE__ */ Vu(r, !1, !1) : aa(r) : null, u = (l & pu) !== 0 ? aa(s) : null;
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
        var { position: u, width: d, height: p } = getComputedStyle(e);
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
          }, h.position = "absolute", h.width = d, h.height = p;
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
  var s = (e & xu) !== 0, o = (e & ku) !== 0, l = s && o, c = (e & Su) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, h, v;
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
          ms(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = p;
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
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ht
  );
  if ((g.nodes.t ??= []).push(w), s && Ro) {
    var k = c;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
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
  const { delay: u = 0, css: d, tick: p, easing: h = Ed } = t;
  var v = [];
  if (l && r === void 0 && (p && p(0, 1), d)) {
    var _ = kl(d(0, 1));
    v.push(_, _);
  }
  var w = () => 1 - a, g = e.animate(v, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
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
          g.currentTime
        );
        return k + S * h(C / R);
      }, p && Sd(() => {
        if (g.playState !== "running") return !1;
        var C = w();
        return p(C, 1 - C), !0;
      });
    }
    g = e.animate(O, { duration: R, fill: "forwards" }), g.onfinish = () => {
      w = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = xt);
    },
    deactivate: () => {
      o = xt;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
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
function pn(e = {}, t, r, a) {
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
  let p;
  if (o) {
    var h = $r in e || $c in e;
    p = wa(e, t)?.set ?? (h && t in e ? (O) => e[t] = O : void 0);
  }
  var v, _ = !1;
  o ? [v, _] = Lu(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = d(), p && (cu(), p(v)));
  var w;
  if (w = () => {
    var O = (
      /** @type {V} */
      e[t]
    );
    return O === void 0 ? d() : (i = !0, O);
  }, (r & bu) === 0)
    return w;
  if (p) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, z) {
        return arguments.length > 0 ? ((!z || g || _) && p(z ? w() : O), O) : w();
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
    (function(O, z) {
      if (arguments.length > 0) {
        const A = z ? n(S) : o ? Ct(O) : O;
        return y(S, A), k = !0, c !== void 0 && (c = A), O;
      }
      return Ar && k || (R.f & Ln) !== 0 ? S.v : n(S);
    })
  );
}
function gn(e) {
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
const zl = 2e3, jn = {
  status: () => br(""),
  drives: () => br("/drives"),
  shots: () => br("/shots"),
  pick: () => br("/pick", {}),
  scan: (e) => br("/scan", e === void 0 ? {} : { source: e }),
  add: () => br("/add", {}),
  stop: () => br("/stop", {}),
  drop: () => br("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += zl)
      await br("/choose", { [e]: t.slice(r, r + zl) });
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
    const _ = v / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const p = [], h = (v, _, w, g) => {
    let k = Math.atan2(v, -_);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(g, w);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(Cl(S, r), 3);
    p.push(`rgba(255, 255, 255, ${R}) ${Ut(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, _, w] of sf)
    for (let g = 0; g <= u; g++) {
      const [k, S] = d[w ? u - g : g];
      h(v * (c + k), _ * (i + S), v * k ** (a - 1), -_ * S ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Ut(Cl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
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
  const a = e / 2, s = t / 2, o = cn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (h, v) => lf(h - a, v - s, a, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const v = 1 - h / d, _ = Math.asin(cn(v * v, 0, 1)), w = Math.asin(cn(Math.sin(_) / i, 0, 1));
    p[h] = Math.tan(_ - w) * c;
  }
  return (h, v) => {
    const _ = Math.max(-u(h, v), cf);
    if (_ >= c) return null;
    const w = p[Math.round(_ / c * d)];
    if (w === 0) return null;
    const g = 0.75, k = u(h + g, v) - u(h - g, v), S = u(h, v + g) - u(h, v - g), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -w / R;
    return { dx: k * O, dy: S * O };
  };
}
function df(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, p = new Float32Array(d), h = new Float32Array(d);
  let v = 0;
  for (let w = 0; w < o; w++)
    for (let g = 0; g < s; g++) {
      const k = a((g + 0.5) / r, (w + 0.5) / r);
      if (!k) continue;
      const S = w * s + g;
      p[S] = k.dx, h[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > v && (v = R);
    }
  const _ = v > 0 ? 127 / v : 0;
  for (let w = 0; w < d; w++) {
    const g = w * 4;
    u[g] = 128 + cn(Math.round(p[w] * _), -127, 127), u[g + 1] = 128 + cn(Math.round(h[w] * _), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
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
  function p() {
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
  function _() {
    if (a < 2 || s < 2) return;
    const O = h(), z = df(a, s, o, uf(a, s, O)), A = O.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${z.url}" result="map"/>` + oo(z.scale * (1 + A), so[0], "r") + oo(z.scale, so[1], "g") + oo(z.scale * (1 - A), so[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, p();
    const N = getComputedStyle(e).backdropFilter.includes("url(");
    N || (d = "", p()), e.classList.toggle("bends", N), u = i.map((K) => qn[K]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, _();
    }));
  }
  const g = new ResizeObserver(([O]) => {
    const z = O.borderBoxSize?.[0], A = z ? { w: Math.round(z.inlineSize), h: Math.round(z.blockSize) } : { w: Math.round(O.contentRect.width), h: Math.round(O.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, v(), w());
  });
  g.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), w();
  }
  S();
  const R = nf(() => {
    v(), i.map((O) => qn[O]).join(" ") !== u ? w() : p();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), g.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var pf = /* @__PURE__ */ P('<h2 class="svelte-6fjrsh"> </h2>'), gf = /* @__PURE__ */ P("<section><!> <!></section>");
function al(e, t) {
  let r = Q(t, "title", 3, ""), a = Q(t, "middle", 3, !1);
  var s = gf();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = pf(), p = f(d);
      q(() => D(p, r())), x(u, d);
    };
    J(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  us(i, () => t.children), Gt(s, (u) => Vt?.(u)), q(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var mf = /* @__PURE__ */ P('<span class="where svelte-7wjaef"> </span>'), _f = /* @__PURE__ */ Rn('<path d="m15 25 6.5 6.5L34 18"></path>'), bf = /* @__PURE__ */ Rn('<path d="M24 14v13M24 33.5v.1"></path>'), wf = /* @__PURE__ */ P(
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
        ie(i, "title", t.batch.source), D(u, d);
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
      let p;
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
        var g = (K) => {
          var H = wf(), C = m(Ve(H), 2), G = m(f(C));
          r(G), x(K, H);
        }, k = (K) => {
          var H = yf(), C = m(Ve(H), 2), G = f(C);
          r(G), x(K, H);
        }, S = (K) => {
          var H = Sf(), C = m(Ve(H), 2), G = f(C), Y = m(G);
          r(Y);
          var re = m(Y), ue = m(C, 2), Pe = f(ue);
          dt(Pe, 17, () => n(a).problems, (Z) => Z.name + Z.why, (Z, Le) => {
            var ge = xf(), ce = f(ge), ke = f(ce), ne = m(ce, 2), _e = f(ne);
            q(() => {
              D(ke, n(Le).name), D(_e, n(Le).why);
            }), x(Z, ge);
          });
          var se = m(Pe, 2);
          {
            var he = (Z) => {
              var Le = kf(), ge = f(Le);
              q((ce) => D(ge, `and ${ce ?? ""} more`), [
                () => ut(n(a).problem_count - n(a).problems.length)
              ]), x(Z, Le);
            };
            J(se, (Z) => {
              n(a).problem_count > n(a).problems.length && Z(he);
            });
          }
          q(
            (Z) => {
              D(G, `${Z ?? ""} in `), D(re, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Oo(n(a).problem_count, "file")]
          ), x(K, H);
        };
        J(w, (K) => {
          n(a).complete ? K(g) : n(a).checked ? K(S, -1) : K(k, 1);
        });
      }
      var R = m(w, 2);
      dt(R, 21, () => n(l), ([K, H]) => K, (K, H) => {
        var C = /* @__PURE__ */ F(() => Qr(n(H), 2));
        let G = () => n(C)[0], Y = () => n(C)[1];
        var re = Mf(), ue = f(re), Pe = f(ue), se = m(ue), he = f(se);
        q(() => {
          D(Pe, G()), D(he, Y());
        }), x(K, re);
      });
      var O = m(R, 2), z = f(O), A = m(z, 2), N = f(A);
      q(() => {
        p = qe(d, 0, "mark svelte-7wjaef", null, p, { bad: !n(a).complete }), D(N, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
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
      const p = Ga(d);
      c = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], h = p[p.indexOf(s) + u], v = h ? Ga(h) : [];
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
function pc(e, t) {
  kt(t, !0);
  let r = Q(t, "items", 19, () => []), a = Q(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Lt(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), gn(() => {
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
  dt(i, 21, r, (d) => d.label, (d, p) => {
    var h = Rf(), v = f(h), _ = f(v);
    q(() => D(_, n(p).label)), X("click", h, () => c(n(p))), x(d, h);
  }), pn(i, (d) => y(s, d), () => n(s)), Gt(i, (d) => Vt?.(d)), q(() => u = Nt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", i, function(...d) {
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
  var d = m(u, 2), p = f(d);
  {
    var h = (g) => {
      var k = Pf(), S = f(k);
      q(() => D(S, r())), X("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), x(g, k);
    };
    J(p, (g) => {
      r() && g(h);
    });
  }
  var v = m(p, 2);
  let _;
  var w = f(v);
  Gt(o, (g) => Vt?.(g)), pn(o, (g) => y(s, g), () => n(s)), q(() => {
    ie(o, "aria-label", t.title), D(i, t.title), _ = qe(v, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), D(w, t.yes);
  }), It("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), X("click", o, (g) => g.target === n(s) && t.onno()), X("keydown", o, (g) => g.stopPropagation()), X("click", v, function(...g) {
    t.onyes?.apply(this, g);
  }), x(e, o), St();
}
Ot(["click", "keydown"]);
const Wr = 236, Lf = 300, ba = 6, Ms = 8, Do = 12, Of = 42, Ll = 58, gc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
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
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    r.push({ day: c, top: a, height: Ll, indices: u }), a += Ll;
    for (const d of i) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Gr([p], t) < Wr * 0.8) {
        o();
        const _ = [[]];
        for (const g of d.items)
          Gr([{ unit: d, items: _.at(-1) }], t) <= Wr && _.push([]), _.at(-1).push(g);
        const w = Gr([{ unit: d, items: _[0] }], t);
        _.forEach((g, k) => {
          const S = k === _.length - 1;
          a = Ol(r, [{ unit: d, items: g, first: !k, last: S }], a, t, w);
        });
        continue;
      }
      const h = Gr(s, t), v = Gr([...s, p], t);
      s.length && v < Wr && Wr / v > h / Wr && o(), s.push(p), Gr(s, t) <= Wr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const xa = (e) => e.unit.items.length > 1;
function _c(e, t) {
  return xa(e) || xa(t) ? Do : ba;
}
function Gr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ba * (s.items.length - 1) + (xa(s) ? Ms * 2 : 0), o && (r -= _c(e[o - 1], s));
    for (const l of s.items) a += gc(l);
  }), a ? r / a : 1 / 0;
}
function Ol(e, t, r, a, s = 0) {
  const o = Gr(t, a), l = s ? Math.min(o, s) : o <= Lf ? o : Wr, c = Math.round(l), i = t.some(xa), { first: u, last: d } = t[0], p = i && u ? Of : 0, h = d ? Ms : ba;
  i && e.at(-1)?.panels?.length === 0 && (r += Do - ba);
  const v = [], _ = [];
  let w = 0;
  t.forEach((k, S) => {
    S && (w += _c(t[S - 1], k));
    const R = Math.round(w);
    if (xa(k) && (w += Ms), k.items.forEach((O, z) => {
      z && (w += ba);
      const A = Math.round(w);
      w += gc(O) * l, v.push({ index: O.index, twin: O.twin, x: A, y: p, w: Math.round(w) - A, h: c });
    }), xa(k)) {
      w += Ms;
      const { g: O, size: z } = k.unit, A = s ? a : Math.round(w) - R;
      _.push({ g: O, size: z, x: R, w: A, h: p + c + h, label: u, last: d });
    }
  });
  const g = p + c + (i ? h : 0);
  return e.push({ top: r, height: g, tiles: v, panels: _ }), r + g + (i ? d ? Do : 0 : ba);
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
function bc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Df = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Nl(e, t, r, a = bc(t)) {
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
    const t = Uint8Array.from(atob(e), (Y) => Y.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, p = a >> 15, h = Math.max(3, p ? i ? 5 : 7 : a & 7), v = Math.max(3, p ? a & 7 : i ? 5 : 7);
    let _ = i ? 6 : 5, w = 0;
    const g = (Y, re, ue) => {
      const Pe = [];
      for (let se = 0; se < re; se++)
        for (let he = se ? 0 : 1; he * re < Y * (re - se); he++) {
          const Z = t[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          Pe.push((Z / 7.5 - 1) * ue);
        }
      return Pe;
    }, k = g(h, v, c), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), O = h / v, z = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), N = document.createElement("canvas");
    N.width = z, N.height = A;
    const K = N.getContext("2d", { willReadFrequently: !0 }), H = K.createImageData(z, A), C = [], G = [];
    for (let Y = 0, re = 0; Y < A; Y++)
      for (let ue = 0; ue < z; ue++, re += 4) {
        let Pe = s, se = o, he = l;
        for (let ce = 0; ce < h; ce++) C[ce] = Math.cos(Math.PI / z * (ue + 0.5) * ce);
        for (let ce = 0; ce < v; ce++) G[ce] = Math.cos(Math.PI / A * (Y + 0.5) * ce);
        for (let ce = 0, ke = 0; ce < v; ce++)
          for (let ne = ce ? 0 : 1; ne * v < h * (v - ce); ne++, ke++)
            Pe += k[ke] * C[ne] * G[ce] * 2;
        for (let ce = 0, ke = 0; ce < 3; ce++)
          for (let ne = ce ? 0 : 1; ne < 3 - ce; ne++, ke++) {
            const _e = C[ne] * G[ce] * 2;
            se += S[ke] * _e, he += R[ke] * _e;
          }
        const Z = Pe - 2 / 3 * se, Le = (3 * Pe - Z + he) / 2, ge = Le - he;
        H.data[re] = Math.max(0, Math.min(255, Math.round(255 * Le))), H.data[re + 1] = Math.max(0, Math.min(255, Math.round(255 * ge))), H.data[re + 2] = Math.max(0, Math.min(255, Math.round(255 * Z))), H.data[re + 3] = 255;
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
  dt(i, 20, () => n(r), (v) => v, (v, _) => {
    var w = Bf();
    let g;
    var k = f(w);
    q(
      (S) => {
        g = qe(w, 1, "svelte-1q5l86f", null, g, S), D(k, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Os(t.shot) })
      ]
    ), x(v, w);
  });
  var u = m(i, 2), d = f(u);
  {
    var p = (v) => {
      var _ = ln("Discard");
      x(v, _);
    }, h = (v) => {
      var _ = qf(), w = Ve(_), g = f(w);
      q(() => D(g, t.shot.old ? "Turned down before" : "Discarded")), x(v, _);
    };
    J(d, (v) => {
      t.kept ? v(p) : v(h, -1);
    });
  }
  q(
    (v, _) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ie(a, "data-shot", t.shot.s), ie(a, "data-at", t.box.index), o = Nt(a, "", o, v), ie(l, "aria-label", t.shot.files[0]), ie(c, "src", _), ie(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  var c = f(o), i = f(c), u = f(i), d = m(i, 2), p = f(d);
  {
    var h = (g) => {
      var k = Yn(), S = Ve(k);
      us(S, r), x(g, k);
    }, v = (g) => {
      var k = Vf();
      x(g, k);
    };
    J(p, (g) => {
      r() ? g(h) : g(v, -1);
    });
  }
  var _ = m(d, 2), w = f(_);
  jo(w, {}), Gt(c, (g) => Vt?.(g)), Ca(() => jr(c, "clientHeight", s)), q(() => l = qe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), X("click", u, () => location.assign("/")), x(e, o), St();
}
Ot(["click"]);
var Zf = /* @__PURE__ */ P('<span class="hint svelte-nogjv9"> </span>'), Jf = /* @__PURE__ */ P('<img alt="" decoding="sync" draggable="false"/>'), Qf = /* @__PURE__ */ P('<figcaption class="svelte-nogjv9">New</figcaption>'), $f = /* @__PURE__ */ P('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), eh = /* @__PURE__ */ P('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), th = /* @__PURE__ */ P('<span class="best svelte-nogjv9">Best</span> ', 1), nh = /* @__PURE__ */ P('<span class="which svelte-nogjv9"><!> alike</span>'), rh = /* @__PURE__ */ P('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ah = /* @__PURE__ */ P('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function sh(e, t) {
  kt(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((ee) => ee.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const ee = t.members.findIndex((Ge) => Ge.g === n(a).g), Ee = t.members.filter((Ge) => Ge.g === n(a).g).length, Ye = Ee > r ? t.index : ee + Math.floor((Ee - 1) / 2), Je = Math.max(0, Math.min(Ye - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Je, Je + r).map((Ge, Ie) => ({ item: Ge, at: Je + Ie }));
  }), l = /* @__PURE__ */ F(() => t.members.map((ee, Ee) => ({ item: ee, at: Ee })).filter(({ item: ee, at: Ee }) => Math.abs(Ee - t.index) < 2 || ee.g === n(a).g && Math.abs(Ee - t.index) < 12));
  let c = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(0);
  function u(ee) {
    if (!ee.w || !ee.h) return { w: n(c), h: n(i) };
    const Ee = Math.min(n(c) / ee.w, n(i) / ee.h);
    return { w: Math.round(ee.w * Ee), h: Math.round(ee.h * Ee) };
  }
  let d = /* @__PURE__ */ $(null);
  Lt(() => {
    n(d).showModal(), n(d).focus();
  });
  let p = /* @__PURE__ */ $(null);
  Lt(() => {
    t.index, n(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = ah(), v = f(h), _ = f(v), w = f(_), g = m(_, 2), k = f(g), S = m(g, 2);
  {
    var R = (ee) => {
      var Ee = Zf(), Ye = f(Ee);
      q((Je) => D(Ye, Je), [() => Os(n(a))]), x(ee, Ee);
    }, O = /* @__PURE__ */ F(() => Os(n(a)));
    J(S, (ee) => {
      n(O) && ee(R);
    });
  }
  var z = m(S, 4), A = f(z), N = m(z, 2);
  Gt(N, (ee) => Vt?.(ee));
  var K = m(v, 2), H = f(K);
  Gt(H, (ee) => Vt?.(ee));
  var C = m(H, 2);
  let G;
  var Y = f(C);
  dt(Y, 21, () => n(l), ({ item: ee, at: Ee }) => ee.s, (ee, Ee) => {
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
    ), x(ee, Ie);
  });
  var re = m(Y, 2);
  {
    var ue = (ee) => {
      var Ee = Qf();
      x(ee, Ee);
    };
    J(re, (ee) => {
      n(s) && ee(ue);
    });
  }
  var Pe = m(C, 2);
  {
    var se = (ee) => {
      const Ee = /* @__PURE__ */ F(() => u(n(s)));
      var Ye = $f(), Je = f(Ye), Ge = f(Je);
      let Ie;
      var Qe = m(Je, 2), xe = f(Qe);
      q(
        (Ce) => {
          ie(Ge, "src", `/d/${n(s).s ?? ""}.webp`), Ie = Nt(Ge, "", Ie, {
            width: `${n(Ee).w ?? ""}px`,
            height: `${n(Ee).h ?? ""}px`
          }), D(xe, `Already in your library${Ce ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Lo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(ee, Ye);
    };
    J(Pe, (ee) => {
      n(s) && ee(se);
    });
  }
  var he = m(Pe, 2);
  Gt(he, (ee) => Vt?.(ee));
  var Z = m(K, 2), Le = f(Z);
  dt(Le, 21, () => n(o), ({ item: ee, at: Ee }) => ee.s, (ee, Ee) => {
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
    ), X("click", Ge, () => t.ongo(Je() - t.index)), x(ee, Ge);
  }), pn(Le, (ee) => y(p, ee), () => n(p));
  var ge = m(Le, 2), ce = f(ge);
  {
    var ke = (ee) => {
      var Ee = nh(), Ye = f(Ee);
      {
        var Je = (Ie) => {
          var Qe = th(), xe = m(Ve(Qe));
          q(() => D(xe, ` of ${t.group.length ?? ""}`)), x(Ie, Qe);
        }, Ge = (Ie) => {
          var Qe = ln();
          q((xe) => D(Qe, `${xe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(Ie, Qe);
        };
        J(Ye, (Ie) => {
          t.best ? Ie(Je) : Ie(Ge, -1);
        });
      }
      x(ee, Ee);
    };
    J(ce, (ee) => {
      t.group.length > 1 && ee(ke);
    });
  }
  var ne = m(ce, 2);
  let _e;
  var be = f(ne), Se = m(ne, 2), Te = f(Se), we = m(Te), $e = f(we), Ae = m(Se, 2);
  {
    var Oe = (ee) => {
      var Ee = rh();
      X("click", Ee, function(...Ye) {
        t.onbest?.apply(this, Ye);
      }), x(ee, Ee);
    };
    J(Ae, (ee) => {
      t.group.length > 1 && ee(Oe);
    });
  }
  Gt(ge, (ee) => Vt?.(ee)), pn(h, (ee) => y(d, ee), () => n(d)), q(
    (ee, Ee, Ye, Je) => {
      ie(h, "aria-label", n(a).files[0]), D(w, ee), D(k, `${Ee ?? ""}${Ye ?? ""} · ${Je ?? ""}`), D(A, `${t.index + 1} of ${t.members.length ?? ""}`), H.disabled = t.index === 0, G = qe(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), he.disabled = t.index === t.members.length - 1, _e = qe(ne, 1, "state svelte-nogjv9", null, _e, { gone: !t.kept[n(a).s] }), D(be, t.kept[n(a).s] ? "Keeping" : "Discarded"), D(Te, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), D($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Lo(vc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => On(n(a).bytes)
    ]
  ), It("cancel", h, (ee) => {
    ee.preventDefault(), t.onclose();
  }), It("wheel", h, (ee) => ee.preventDefault()), X("click", N, function(...ee) {
    t.onclose?.apply(this, ee);
  }), X("click", H, () => t.ongo(-1)), jr(Y, "clientWidth", (ee) => y(c, ee)), jr(Y, "clientHeight", (ee) => y(i, ee)), X("click", he, () => t.ongo(1)), X("click", Se, function(...ee) {
    t.onflip?.apply(this, ee);
  }), x(e, h), St();
}
Ot(["click"]);
var oh = /* @__PURE__ */ P('<button> <span class="size svelte-1bn1j5r"> </span></button>'), lh = /* @__PURE__ */ P('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), ih = /* @__PURE__ */ P('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ch = /* @__PURE__ */ P("<div><!></div>"), uh = /* @__PURE__ */ P('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), dh = /* @__PURE__ */ P('<div class="row svelte-1bn1j5r"><!> <!></div>'), fh = /* @__PURE__ */ P('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), hh = /* @__PURE__ */ P('<p class="empty svelte-1bn1j5r"> </p>'), vh = /* @__PURE__ */ P('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ph = /* @__PURE__ */ P('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Il = /* @__PURE__ */ P("<li> </li>"), gh = /* @__PURE__ */ P('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), mh = /* @__PURE__ */ P("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), _h = /* @__PURE__ */ P('<kbd class="svelte-1bn1j5r"> </kbd>'), bh = /* @__PURE__ */ P('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), wh = /* @__PURE__ */ P('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), yh = /* @__PURE__ */ P('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function xh(e, t) {
  kt(t, !0);
  let r = Q(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Ct({})), l = /* @__PURE__ */ $(!1), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), h = !1, v = /* @__PURE__ */ $(!1), _ = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ $([]), g = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), O = /* @__PURE__ */ $(56);
  const z = /* @__PURE__ */ F(() => bc(n(s))), A = /* @__PURE__ */ F(() => new Set([...n(z).values()].filter((B) => B.length > 1).map((B) => io(B).s))), N = /* @__PURE__ */ F(() => Nf(n(u), n(k))), K = /* @__PURE__ */ F(() => n(N).rows.filter((B) => B.top + B.height > n(S) - a && B.top < n(S) + n(R) + a)), H = /* @__PURE__ */ F(() => {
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
      y(s, Df((await jn.shots()).shots)), y(o, Object.fromEntries(n(s).map((B) => [B.s, B.keep])), !0), n(l) ? y(u, Nl(n(i), n(s), n(o))) : await se(ue.view ?? n(i)), y(l, !0);
    } catch (B) {
      y(c, B.message, !0);
    }
  }
  const re = "photos.import.places";
  let ue = {};
  const Pe = () => {
    n(l) && (ue = {
      ...ue,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(re, JSON.stringify(ue)));
  };
  gn(() => {
    const B = JSON.parse(sessionStorage.getItem(re) ?? "{}");
    B.of === t.batch.created_at && (ue = B), Y();
  });
  async function se(B) {
    Pe();
    const T = B === n(i) && n(l) ? 0 : ue[B] ?? 0;
    y(i, B, !0), y(u, Nl(B, n(s), n(o), n(z))), y(d, 0), y(p, h = !1, !0), await Dr(), scrollTo(0, T);
  }
  let he = Promise.resolve();
  function Z(B) {
    for (const [T, W] of B) n(o)[T] = W;
    he = he.then(async () => {
      try {
        for (const T of [!0, !1]) {
          const W = B.filter((ve) => ve[1] === T).map((ve) => ve[0]);
          W.length && await jn.choose(T ? "keep" : "discard", W);
        }
        y(c, "");
      } catch (T) {
        await Y(), y(c, `That was not saved. ${T.message}`);
      }
    });
  }
  function Le(B) {
    const T = B.filter(([W, ve]) => n(o)[W.s] !== ve).map(([W, ve]) => [W.s, ve]);
    return T.length ? (y(w, [
      ...n(w),
      T.map(([W, ve]) => [W, !ve])
    ]), Z(T), !0) : !1;
  }
  function ge() {
    const B = n(w).at(-1);
    if (!B) return;
    y(w, n(w).slice(0, -1)), Z(B);
    const T = n(u).findIndex((W) => W.s === B[0][0]);
    T >= 0 && be(T);
  }
  const ce = (B, T) => Le(n(z).get(B).map((W) => [W, T]));
  function ke(B) {
    const T = io(n(z).get(B));
    Le(n(z).get(B).map((W) => [W, W === T])), n(v) && n(u).includes(T) && be(n(u).indexOf(T));
  }
  function ne(B) {
    y(d, B, !0), h = y(v, !0);
  }
  function _e(B) {
    const T = [
      { label: "Open", run: () => ne(n(u).indexOf(B)) },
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
  async function be(B) {
    y(d, Math.min(Math.max(B, 0), n(u).length - 1), !0), y(p, h = !0, !0), n(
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
    T && (y(d, Number(T.dataset.at), !0), h = !0, y(p, !1));
  }
  function $e(B) {
    if (n(_) || n(g) || !n(u).length || B.altKey || B.metaKey) return;
    const T = B.key.length === 1 ? B.key.toLowerCase() : B.key, W = n(u)[n(d)];
    if (B.ctrlKey) {
      if (T !== "z") return;
      ge();
    } else if (T === "Escape") y(v, !1);
    else if (T === "?") y(_, "keys");
    else if (T === "u") ge();
    else {
      if ((T === "Enter" || T === " ") && B.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Ae.has(T)) {
        if (!n(v) && !Te()) be(ee());
        else if (n(v) && (T === "ArrowUp" || T === "ArrowDown"))
          be(Ff(n(u), n(d), T === "ArrowDown" ? 1 : -1));
        else if (T.startsWith("Arrow")) be(If(n(N).rows, n(d), T));
        else if (T === "Enter" || T === " ")
          y(v, !n(v)), y(p, !0);
        else if (T === "a") ce(W.g, !0);
        else if (T === "b") ke(W.g);
        else if (T === "k") Le([[W, !0]]);
        else if ((T === "x" || T === "Delete") && B.shiftKey) ce(W.g, !1);
        else if (T === "x" || T === "Delete") {
          const ve = n(o)[W.s];
          Le([[W, !ve]]), ve && n(v) && be(n(d) + 1);
        }
      } else return;
    }
    !n(v) && !B.ctrlKey && T.length === 1 && y(p, h, !0), B.preventDefault();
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
  function ee() {
    return n(N).rows.find((T) => T.tiles?.some((W) => W.index !== void 0) && T.top >= scrollY)?.tiles.find((T) => T.index !== void 0).index ?? 0;
  }
  function Ee(B) {
    const T = n(z).get(B.g), W = T.filter((Me) => n(o)[Me.s]), ve = B.size < T.length ? `${B.size} of ${T.length} alike` : `${T.length} alike`;
    return {
      several: T.length > 1,
      says: T.length > 1 ? ve : "Like one you have",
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
      var W = Yn(), ve = Ve(W);
      dt(ve, 17, () => n(G), ([Me, je]) => Me, (Me, je) => {
        var Fe = /* @__PURE__ */ F(() => Qr(n(je), 2));
        let I = () => n(Fe)[0], j = () => n(Fe)[1];
        var te = Yn(), me = Ve(te);
        {
          var de = (ae) => {
            var pe = oh();
            let De;
            var Xe = f(pe), Ze = m(Xe), at = f(Ze);
            q(
              (Ke) => {
                De = qe(pe, 1, "menu", null, De, { on: n(i) === I() }), ie(pe, "aria-pressed", n(i) === I()), D(Xe, `${Es[I()].label ?? ""} `), D(at, Ke);
              },
              [() => ut(j())]
            ), X("click", pe, () => se(I())), x(ae, pe);
          };
          J(me, (ae) => {
            (j() || I() === "all" || I() === n(i)) && ae(de);
          });
        }
        x(Me, te);
      }), x(B, W);
    },
    $$slots: { default: !0 }
  });
  var Ge = m(Je, 2);
  let Ie;
  var Qe = f(Ge);
  let xe;
  dt(Qe, 21, () => n(K), (B) => B.top, (B, T) => {
    var W = Yn(), ve = Ve(W);
    {
      var Me = (Fe) => {
        var I = dh();
        let j;
        var te = f(I);
        dt(te, 17, () => n(T).panels, (de) => de.x, (de, ae) => {
          var pe = ch();
          let De, Xe;
          var Ze = f(pe);
          {
            var at = (Ke) => {
              const et = /* @__PURE__ */ F(() => Ee(n(ae)));
              var wt = ih(), Mt = Ve(wt), zt = f(Mt), At = f(zt), Xt = m(zt, 2);
              {
                var mn = (qt) => {
                  var jt = ln();
                  q((le) => D(jt, le), [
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
              q(() => D(At, n(et).says)), x(Ke, wt);
            };
            J(Ze, (Ke) => {
              n(ae).label && Ke(at);
            });
          }
          q(() => {
            De = qe(pe, 1, "panel svelte-1bn1j5r", null, De, { first: n(ae).label, last: n(ae).last }), Xe = Nt(pe, "", Xe, {
              left: `${n(ae).x ?? ""}px`,
              width: `${n(ae).w ?? ""}px`,
              height: `${n(ae).h ?? ""}px`
            });
          }), x(de, pe);
        });
        var me = m(te, 2);
        dt(me, 17, () => n(T).tiles, (de) => de.twin ? `twin ${de.x}` : n(u)[de.index].s, (de, ae) => {
          var pe = Yn(), De = Ve(pe);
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
                let et = /* @__PURE__ */ F(() => n(A).has(n(Ke).s)), wt = /* @__PURE__ */ F(() => n(p) && n(d) === n(ae).index);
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
                  onopen: () => ne(n(ae).index),
                  onflip: () => Le([[n(Ke), !n(o)[n(Ke).s]]]),
                  onmenu: (Mt) => {
                    Mt.preventDefault(), y(d, n(ae).index, !0), y(g, { x: Mt.clientX, y: Mt.clientY, shot: n(Ke) });
                  }
                });
              }
            };
            J(De, (at) => {
              n(ae).twin ? at(Xe) : at(Ze, -1);
            });
          }
          x(de, pe);
        }), q(() => j = Nt(I, "", j, {
          top: `${n(T).top ?? ""}px`,
          height: `${n(T).height ?? ""}px`
        })), x(Fe, I);
      }, je = (Fe) => {
        var I = fh();
        let j;
        var te = f(I), me = m(te), de = f(me);
        q(
          (ae, pe) => {
            j = Nt(I, "", j, { top: `${n(T).top ?? ""}px` }), D(te, `${ae ?? ""} `), D(de, pe);
          },
          [
            () => Lo(n(T).day),
            () => Oe(n(T).indices)
          ]
        ), x(Fe, I);
      };
      J(ve, (Fe) => {
        n(T).tiles ? Fe(Me) : Fe(je, -1);
      });
    }
    x(B, W);
  });
  var Ce = m(Qe, 2);
  {
    var Ne = (B) => {
      var T = hh(), W = f(T);
      q(() => D(W, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(B, T);
    };
    J(Ce, (B) => {
      n(l) && !n(u).length && B(Ne);
    });
  }
  var tt = m(Ge, 2);
  {
    var Ue = (B) => {
      var T = ph(), W = f(T);
      {
        var ve = (at) => {
          var Ke = vh(), et = f(Ke);
          q(() => D(et, n(c) || r())), x(at, Ke);
        };
        J(W, (at) => {
          (n(c) || r()) && at(ve);
        });
      }
      var Me = m(W, 2), je = f(Me);
      let Fe;
      var I = m(f(je)), j = f(I), te = m(I, 4);
      let me;
      var de = f(te), ae = m(je, 2), pe = m(ae, 2), De = m(pe, 2), Xe = m(De, 2), Ze = f(Xe);
      Gt(Me, (at) => Vt?.(at)), q(
        (at, Ke, et) => {
          Fe = Nt(je, "", Fe, at), D(j, Ke), me = qe(te, 1, "svelte-1bn1j5r", null, me, { some: n(H).discarding }), D(de, et), De.disabled = !n(w).length, Xe.disabled = !n(l), D(Ze, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ut(n(s).length).length ?? ""}ch` }),
          () => ut(n(H).keeping),
          () => ut(n(H).discarding)
        ]
      ), X("click", ae, () => y(_, "cancel")), X("click", pe, () => y(_, "keys")), X("click", De, ge), X("click", Xe, () => y(_, "add")), x(B, T);
    };
    J(tt, (B) => {
      (n(l) || n(c)) && B(Ue);
    });
  }
  var He = m(tt, 2);
  {
    var st = (B) => {
      {
        let T = /* @__PURE__ */ F(() => _e(n(g).shot));
        pc(B, {
          get x() {
            return n(g).x;
          },
          get y() {
            return n(g).y;
          },
          get items() {
            return n(T);
          },
          onclose: () => y(g, null)
        });
      }
    };
    J(He, (B) => {
      n(g) && B(st);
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
          ongo: (ve) => be(n(d) + ve),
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
          onno: () => y(_, ""),
          onyes: async () => {
            y(_, ""), await he, t.onadd();
          },
          children: (ve, Me) => {
            var je = gh(), Fe = f(je);
            {
              var I = (pe) => {
                var De = Il(), Xe = f(De);
                q((Ze) => D(Xe, `${Ze ?? ""} will be copied into the library.`), [() => On(n(H).bytes)]), x(pe, De);
              };
              J(Fe, (pe) => {
                n(C) && pe(I);
              });
            }
            var j = m(Fe, 2);
            {
              var te = (pe) => {
                var De = Il(), Xe = f(De);
                q((Ze) => D(Xe, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => ut(n(H).discarding)]), x(pe, De);
              };
              J(j, (pe) => {
                n(H).discarding && pe(te);
              });
            }
            var me = m(j, 2), de = m(f(me)), ae = f(de);
            q(
              (pe) => {
                ie(de, "title", t.batch.source), D(ae, pe);
              },
              [() => Vs(t.batch.source)]
            ), x(ve, je);
          },
          $$slots: { default: !0 }
        });
      }
    }, Tt = (B) => {
      lo(B, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (T, W) => {
          var ve = mh();
          x(T, ve);
        },
        $$slots: { default: !0 }
      });
    }, ct = (B) => {
      lo(B, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(_, ""),
        onyes: () => y(_, ""),
        children: (T, W) => {
          var ve = wh(), Me = Ve(ve);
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
              let j = () => n(I)[0], te = () => n(I)[1];
              var me = bh(), de = Ve(me);
              dt(de, 20, () => j().split(" "), (De) => De, (De, Xe) => {
                var Ze = _h(), at = f(Ze);
                q(() => D(at, Xe)), x(De, Ze);
              });
              var ae = m(de, 2), pe = f(ae);
              q(() => D(pe, te())), x(je, me);
            }
          ), x(T, ve);
        },
        $$slots: { default: !0 }
      });
    };
    J(vt, (B) => {
      n(_) === "add" ? B(ot) : n(_) === "cancel" ? B(Tt, 1) : n(_) === "keys" && B(ct, 2);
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
  gn(() => {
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
  async function p(h) {
    y(l, h, !0), y(c, ""), await t.onscan(h), y(l, "");
  }
  al(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var _ = Eh(), w = m(Ve(_), 2);
      dt(
        w,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var Y = kh(), re = m(f(Y), 2), ue = f(re), Pe = f(ue), se = m(ue, 2), he = f(se), Z = m(re, 2), Le = f(Z);
          q(
            (ge, ce) => {
              Y.disabled = !!n(l), ie(Y, "title", n(G).path), D(Pe, n(G).label || "Card"), D(he, `${ge ?? ""} · ${ce ?? ""} on it`), D(Le, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => Vs(n(G).path, 40),
              () => On(n(G).used)
            ]
          ), X("click", Y, () => p(n(G).path)), x(C, Y);
        },
        (C) => {
          var G = Sh(), Y = f(G);
          q(() => D(Y, n(s) ? "Put a card in and it will show up here." : "")), x(C, G);
        }
      );
      var g = m(w, 2), k = m(f(g), 2), S = f(k);
      Li(S);
      var R = m(S, 2), O = f(R), z = m(R, 2);
      let A;
      var N = f(z);
      pn(z, (C) => y(i, C), () => n(i));
      var K = m(g, 2);
      {
        var H = (C) => {
          var G = Mh(), Y = f(G);
          q(() => D(Y, n(c) || r())), x(C, G);
        };
        J(K, (C) => {
          (n(c) || r()) && C(H);
        });
      }
      q(
        (C, G) => {
          ie(S, "title", n(a)), R.disabled = n(o), D(O, n(o) ? "Choosing…" : "Choose…"), A = qe(z, 1, "menu", null, A, C), z.disabled = G, D(N, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), It("submit", g, (C) => {
        C.preventDefault(), p(n(a));
      }), uc(S, () => n(a), (C) => y(a, C)), X("click", R, d), x(h, _);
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(i) ? On(_) : ut(_), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), p = /* @__PURE__ */ F(() => n(d) > 0.05 ? $d(n(l).left) : ""), h = /* @__PURE__ */ F(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), v = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    al(e, {
      get title() {
        return n(_);
      },
      children: (w, g) => {
        var k = Fh(), S = Ve(k), R = f(S), O = m(S, 2);
        {
          var z = (A) => {
            var N = Ih(), K = Ve(N);
            zo(K, () => n(c), (ge) => {
              var ce = Ah();
              let ke;
              var ne = f(ce);
              let _e;
              q(
                (be) => {
                  ke = qe(ce, 1, "track svelte-1p70u5a", null, ke, { unknown: t.running && !n(d) }), ie(ce, "aria-label", r[n(o)[n(c)]]), ie(ce, "aria-valuenow", be), _e = Nt(ne, "", _e, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(ge, ce);
            });
            var H = m(K, 2), C = f(H), G = f(C), Y = m(C, 2), re = f(Y), ue = m(H, 2);
            dt(ue, 22, () => n(o), (ge) => ge, (ge, ce, ke) => {
              var ne = zh();
              let _e;
              var be = f(ne), Se = f(be);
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
              q(() => {
                ie(ne, "aria-current", n(ke) === n(c) ? "step" : void 0), _e = qe(ne, 1, "svelte-1p70u5a", null, _e, {
                  done: n(ke) < n(c),
                  now: n(ke) === n(c),
                  still: !t.running
                }), D(we, ` ${r[ce] ?? ""}`);
              }), x(ge, ne);
            });
            var Pe = m(ue, 2);
            {
              var se = (ge) => {
                var ce = Ch(), ke = f(ce), ne = f(ke), _e = f(ne), be = m(ne), Se = f(be), Te = m(ke, 2);
                dt(Te, 17, () => n(h), ([we, $e]) => we, (we, $e) => {
                  var Ae = /* @__PURE__ */ F(() => Qr(n($e), 2));
                  let Oe = () => n(Ae)[0], ee = () => n(Ae)[1];
                  var Ee = Ph(), Ye = f(Ee), Je = f(Ye), Ge = m(Ye), Ie = f(Ge);
                  q(
                    (Qe) => {
                      qe(Ee, 1, Qo(Oe()), "svelte-1p70u5a"), D(Je, Qe), D(Ie, ee());
                    },
                    [
                      () => t.batch?.files ? ut(t.batch.counts[Oe()] ?? 0) : "–"
                    ]
                  ), x(we, Ee);
                }), q(
                  (we, $e) => {
                    D(_e, we), D(Se, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ut(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${On(t.batch.bytes)}` : ""
                  ]
                ), x(ge, ce);
              };
              J(Pe, (ge) => {
                n(s) || ge(se);
              });
            }
            var he = m(Pe, 2);
            {
              var Z = (ge) => {
                var ce = Lh(), ke = m(f(ce), 2);
                X("click", ke, function(...ne) {
                  t.onstop?.apply(this, ne);
                }), x(ge, ce);
              }, Le = (ge) => {
                var ce = Nh(), ke = f(ce);
                let ne;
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
                q(
                  (we) => {
                    ne = qe(ke, 1, "svelte-1p70u5a", null, ne, we), D(_e, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), X("click", Te, function(...we) {
                  t.oncontinue?.apply(this, we);
                }), x(ge, ce);
              };
              J(he, (ge) => {
                t.running ? ge(Z) : ge(Le, -1);
              });
            }
            q(
              (ge) => {
                D(G, `${ge ?? ""} `), D(re, t.running ? n(p) : "");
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
            ie(S, "title", t.batch?.source), D(R, `${A ?? ""} `);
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
    } catch (g) {
      await i(), y(a, g.message, !0);
    }
  }
  Lt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], g = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = w ? `${w}…` : g ?? "Add photos";
  }), gn(() => {
    let w = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), w = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = Yn(), h = Ve(p);
  {
    var v = (w) => {
      {
        let g = /* @__PURE__ */ F(() => n(r).error || n(a));
        xh(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(jn.add),
          oncancel: () => u(jn.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, _ = (w) => {
      var g = qh(), k = Ve(g);
      kc(k, {});
      var S = m(k, 2), R = f(S);
      {
        var O = (H) => {
          var C = jh(), G = f(C);
          q(() => D(G, n(a) || "Loading…")), x(H, C);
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
      x(w, g);
    };
    J(h, (w) => {
      n(c) === "review" && !n(r).running ? w(v) : w(_, -1);
    });
  }
  x(e, p), St();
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
const bs = (e, t = xt, r = xt, a = xt, s = xt) => {
  var o = Xh(), l = f(o), c = f(l), i = m(l, 2), u = f(i), d = f(u), p = m(u, 2), h = f(p);
  q(
    (v, _) => {
      qe(l, 1, Qo(t()), "svelte-1vgp6n7"), D(c, r()), D(d, v), D(h, _);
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
  var p = m(f(u), 2), h = f(p);
  bs(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = m(h, 2);
  bs(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = m(u, 2), w = m(f(_), 2), g = f(w);
  let k;
  var S = f(g);
  bs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  bs(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var O = m(g, 2), z = f(O), A = m(w, 2);
  let N;
  var K = f(A);
  {
    var H = (re) => {
      var ue = ln("This can take half a minute.");
      x(re, ue);
    }, C = (re) => {
      var ue = ln("Rules changed since this count. Recounting can take half a minute.");
      x(re, ue);
    }, G = (re) => {
      var ue = ln();
      q(() => D(ue, `Saved rules only, counted at ${s() ?? ""}.`)), x(re, ue);
    }, Y = (re) => {
      var ue = ln("Not counted yet.");
      x(re, ue);
    };
    J(K, (re) => {
      n(c) ? re(H) : o() ? re(C, 1) : a() ? re(G, 2) : re(Y, -1);
    });
  }
  q(() => {
    d = qe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = qe(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(c) }), O.disabled = n(c), D(z, n(c) ? "Counting…" : "Recount"), N = qe(A, 1, "svelte-1vgp6n7", null, N, { stale: o() });
  }), X("click", O, function(...re) {
    t.onfiles?.apply(this, re);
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
  const d = (z) => a()[z] ?? [], p = /* @__PURE__ */ F(() => r().find((z) => z.name === n(i)) ?? r().find((z) => d(z.name).length > 0) ?? r().find((z) => z.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ F(() => (n(p)?.options ?? []).filter((z) => n(h).every((A) => z.label.toLowerCase().includes(A))));
  function _(z) {
    y(i, jl = z, !0), y(u, "");
  }
  function w(z) {
    z.key !== "Escape" || !n(u) || (z.preventDefault(), z.stopPropagation(), y(u, ""));
  }
  function g(z) {
    const A = d(n(p).name);
    s()(n(p).name, A.includes(z) ? A.filter((N) => N !== z) : [...A, z]);
  }
  var k = ov(), S = f(k);
  dt(S, 23, r, (z) => z.name, (z, A, N, K) => {
    const H = /* @__PURE__ */ F(() => d(n(A).name).length);
    var C = $h();
    let G;
    var Y = f(C), re = f(Y), ue = m(Y, 2);
    {
      var Pe = (se) => {
        var he = Qh(), Z = f(he);
        q(() => D(Z, n(H))), x(se, he);
      };
      J(ue, (se) => {
        n(H) && se(Pe);
      });
    }
    q(
      (se) => {
        G = qe(C, 1, "item kind svelte-19tg5h7", null, G, se), ie(C, "aria-selected", n(A) === n(p)), ie(C, "data-current", n(A) === n(p)), D(re, n(A).title);
      },
      [
        () => ({
          here: n(A) === n(p),
          starts: c(n(N))
        })
      ]
    ), X("click", C, () => _(n(A).name)), x(z, C);
  });
  var R = m(S, 2);
  {
    var O = (z) => {
      var A = sv(), N = f(A), K = f(N), H = f(K), C = m(K, 2);
      {
        var G = (se) => {
          var he = ev();
          X("click", he, () => s()(n(p).name, [])), x(se, he);
        }, Y = /* @__PURE__ */ F(() => d(n(p).name).length);
        J(C, (se) => {
          n(Y) && se(G);
        });
      }
      var re = m(N, 2);
      {
        var ue = (se) => {
          var he = tv();
          q(() => ie(he, "aria-label", `Search ${n(p).title ?? ""}`)), X("keydown", he, w), uc(he, () => n(u), (Z) => y(u, Z)), x(se, he);
        };
        J(re, (se) => {
          n(p).options.length > o && se(ue);
        });
      }
      var Pe = m(re, 2);
      dt(
        Pe,
        21,
        () => n(v),
        (se) => se.value,
        (se, he) => {
          const Z = /* @__PURE__ */ F(() => d(n(p).name).includes(n(he).value));
          var Le = rv();
          let ge;
          var ce = m(f(Le), 2), ke = f(ce), ne = m(ce, 2);
          {
            var _e = (be) => {
              var Se = nv(), Te = f(Se);
              q((we) => D(Te, we), [() => ut(n(he).count)]), x(be, Se);
            };
            J(ne, (be) => {
              n(he).count !== null && be(_e);
            });
          }
          q(() => {
            ge = qe(Le, 1, "item", null, ge, { on: n(Z) }), ie(Le, "aria-checked", n(Z)), ie(Le, "title", n(he).label), D(ke, n(he).label);
          }), X("click", Le, () => g(n(he).value)), x(se, Le);
        },
        (se) => {
          var he = av(), Z = f(he);
          q((Le) => D(Z, Le), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(se, he);
        }
      ), q(() => {
        ie(A, "aria-label", n(p).title), D(H, n(p).title);
      }), x(z, A);
    };
    J(R, (z) => {
      n(p) && z(O);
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
  gn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = lv();
  let o;
  var l = f(s);
  us(l, () => t.children), pn(s, (c) => y(a, c), () => n(a)), Gt(s, (c) => Vt?.(c)), q(() => {
    ie(s, "aria-label", t.label), o = Nt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...c) {
    sl?.apply(this, c);
  }), rr(1, s, () => Ns, () => ({ duration: 180 })), rr(2, s, () => Ns, () => ({ duration: 110 })), x(e, s), St();
}
Ot(["keydown"]);
var iv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), cv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), uv = /* @__PURE__ */ P('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dv = /* @__PURE__ */ P("<!> <!>", 1), fv = /* @__PURE__ */ P('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hv = /* @__PURE__ */ P('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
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
  var p = hv(), h = f(p), v = m(f(h), 2);
  let _;
  var w = m(h, 2);
  {
    var g = (R) => {
      var O = dv(), z = Ve(O);
      {
        var A = (H) => {
          var C = cv(), G = m(f(C), 2);
          dt(G, 21, () => n(l), (ue) => ue.value, (ue, Pe) => {
            var se = iv();
            let he;
            var Z = f(se);
            q(() => {
              he = qe(se, 1, "segment", null, he, { on: n(Pe).value === n(c) }), ie(se, "aria-checked", n(Pe).value === n(c)), D(Z, n(Pe).label);
            }), X("click", se, () => d(n(Pe).value)), x(ue, se);
          });
          var Y = m(G, 2), re = f(Y);
          q((ue) => D(re, ue), [
            () => n(l).find((ue) => ue.value === n(c))?.hint ?? ""
          ]), x(H, C);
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
      t.stacking.on && R(g);
    });
  }
  var k = m(w, 2);
  {
    var S = (R) => {
      var O = fv(), z = f(O), A = f(z), N = m(z, 2), K = f(N), H = m(K, 2);
      q(
        (C) => D(A, `This clears your selection of ${C ?? ""}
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
    ie(h, "aria-checked", t.stacking.on), _ = qe(v, 1, "switch", null, _, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), x(e, p), St();
}
Ot(["click"]);
const Yt = 4, ar = 220, zc = 340 / ar, Ds = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Bl = 384, vv = 0.9;
function pv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= Bl ? !1 : Math.max(t, r) * a >= Bl * vv;
}
const gv = 3;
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
    let i = c, u = 0, d = 0, p = 1 / 0;
    for (; i < e.length && (u += sa(e[i]), d += sa(e[i]) * Xs(o, e[i]), i++, p = (r - Yt * (i - c - 1) + d) / u, !(p <= l)); )
      ;
    if (p > l && !a) break;
    s(c, i, Math.round(p > l * zc ? l : p)), c = i;
  }
  return c;
}
const cl = 28, Bo = 34, _v = 24, bv = 160 / ar, Pc = 300 / ar, wv = (e, t) => Math.min(t * bv, e * 0.3), yv = 4, ql = 64, Zs = 8;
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
      const p = Yt * (u - i - 1) + (cl - Yt) * (d - 1);
      return (r - p + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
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
  const i = a ? e.length : e.length - Zs, u = (w, g, k) => {
    const S = k > c * Pc;
    s(w, g, Math.round(S ? c : k), S);
  }, d = wv(r, c), { day: p, wide: h, fill: v } = xv(e, t, r, o, l);
  let _ = t;
  for (; _ < i; ) {
    const w = [];
    let g = _, k = !0;
    for (; g < i && g - _ < ql; ) {
      const z = p(g), A = g > 0 && (g > t ? p(g - 1) : tr(e, g - 1, l)) === z;
      let N = g + 1;
      for (; N < i && p(N) === z; ) N++;
      if (A || v(g, N, 1) < d) break;
      if (N === i && !a) {
        k = !1;
        break;
      }
      w.push({ from: g, to: N }), g = N;
    }
    if (w.length) {
      if (!k || g === i && !a) return _;
      const z = Yl(w.length, d, c, (A, N) => v(w[A].from, w[N - 1].to, N - A));
      g - _ >= ql && g < i && z.length > 2 && (z.length -= 2);
      for (const A of z) u(w[A.from].from, w[A.to - 1].to, A.height);
      _ = w[z[z.length - 1].to - 1].to;
      continue;
    }
    if (!k) return _;
    const S = p(_);
    let R = _ + 1;
    for (; R < i && p(R) === S; ) R++;
    for (; h(_, R) * c > r * yv; ) {
      let z = _ + 1;
      for (; z < R && v(_, z, 1) > c; ) z++;
      u(_, z, v(_, z, 1)), _ = z;
    }
    if (R === i && !a) return _;
    const O = _;
    for (const z of Yl(R - O, d, c, (A, N) => v(O + A, O + N, 1)))
      u(O + z.from, O + z.to, z.height);
    _ = R;
  }
  return _;
}
const js = 28, Cc = 14;
function Mv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Zs;
  let u = t;
  for (; u < i; ) {
    let d = u, p = 0, h = r + Yt, v = 1 / 0;
    for (; d < i; ) {
      const w = sa(e[d]);
      if (p += w, h += w * Xs(o, e[d]) - Yt, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (h -= js + Yt + (d > u ? Cc : 0)), d++, v = h / p, v <= c) break;
    }
    if (v > c && !a) break;
    const _ = v > c * zc;
    s(u, d, Math.round(_ ? c : v), _), u = d;
  }
  return u;
}
function qo(e, t, r, a, s, o, l = null, c = !1, i = ar) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Yt : 0;
  const p = (h, v, _, w = !1) => {
    const g = [];
    for (let S = h; l && S < v; S++) {
      const R = tr(t, S, l), O = S > 0 ? tr(t, S - 1, l) : void 0;
      R !== O && g.push({ at: S, day: R, month: O === void 0 || R?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = g.length && !c ? Bo + (h > 0 ? _v : 0) : 0;
    e.push({ top: d + k, height: _, from: h, to: v, lead: k, loose: w, days: g, beside: c }), d += k + _ + Yt;
  };
  return l ? (c ? Mv : Sv)(t, r, a, s, p, o, l, i) : mv(t, r, a, s, p, o, i);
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
    const d = 1 - 2 * c * l / r, p = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: p(c), open: p(c + gv * (u + 1) / t) };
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
  const r = (p, h = xt, v = xt, _ = xt, w = xt, g = xt, k = xt, S = xt, R = xt) => {
    const O = /* @__PURE__ */ F(() => ts(t.size, h()));
    var z = Rv(), A = f(z), N = f(A);
    q(() => {
      ie(z, "title", _()), ie(z, "aria-label", v()), ie(z, "aria-disabled", n(O) === null), ie(N, "x", w()), ie(N, "y", g()), ie(N, "width", k()), ie(N, "height", S()), ie(N, "rx", R());
    }), X("click", z, () => n(O) !== null && t.onzoom(n(O))), x(p, z);
  }, a = /* @__PURE__ */ F(() => Nc(t.size));
  function s(p) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!h) return;
    p.preventDefault();
    const v = ts(t.size, h, ul);
    v !== null && t.onzoom(v);
  }
  var o = zv(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var c = m(l, 2);
  let i;
  var u = m(f(c), 6), d = m(c, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (p) => {
      i = Nt(c, "", i, { "--at": n(a) / 100 }), ie(u, "aria-valuetext", `${p ?? ""} pixels tall`), Or(u, n(a));
    },
    [() => ka(t.size)]
  ), X("keydown", u, s), X("input", u, (p) => t.onzoom(Ic(p.currentTarget.valueAsNumber))), x(e, o), St();
}
Ot(["click", "keydown", "input"]);
var Pv = /* @__PURE__ */ P('<span class="badge"> </span>'), Cv = /* @__PURE__ */ P("Filters<!>", 1), Lv = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ov = /* @__PURE__ */ P('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Nv = /* @__PURE__ */ P('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Iv = /* @__PURE__ */ P('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Fv = /* @__PURE__ */ P('<button class="link svelte-zne36e">Clear all</button>'), Dv = /* @__PURE__ */ P("<div><!> <!></div>"), jv = /* @__PURE__ */ P('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bv = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), Hv = /* @__PURE__ */ P('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Yv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Uv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Kv = /* @__PURE__ */ P('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wv = /* @__PURE__ */ P('<button class="menu go">Stack these</button>'), Gv = /* @__PURE__ */ P('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Vv = /* @__PURE__ */ P('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Xv = /* @__PURE__ */ P('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Zv = /* @__PURE__ */ P('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Jv(e, t) {
  kt(t, !0);
  const r = (j, te = xt, me) => {
    let de = /* @__PURE__ */ os(() => Uo(me?.(), !1));
    var ae = Lv();
    let pe;
    var De = f(ae);
    {
      var Xe = (Ke) => {
        var et = ln();
        q(() => D(et, n(ce))), x(Ke, et);
      }, Ze = (Ke) => {
        var et = Cv(), wt = m(Ve(et));
        {
          var Mt = (zt) => {
            var At = Pv(), Xt = f(At);
            q(() => D(Xt, n(ke))), x(zt, At);
          };
          J(wt, (zt) => {
            n(ke) && zt(Mt);
          });
        }
        x(Ke, et);
      }, at = (Ke) => {
        var et = ln();
        q(() => D(et, c().on ? "Stacks" : "Stacks off")), x(Ke, et);
      };
      J(De, (Ke) => {
        te() === "sort" ? Ke(Xe) : te() === "filters" ? Ke(Ze, 1) : Ke(at, -1);
      });
    }
    q(() => {
      pe = qe(ae, 1, "menu svelte-zne36e", null, pe, { open: n(re) === te(), on: n(de) }), ie(ae, "aria-expanded", n(re) === te());
    }), X("click", ae, (Ke) => Ae(te(), Ke)), x(j, ae);
  };
  let a = Q(t, "facets", 3, null), s = Q(t, "filters", 19, () => ({})), o = Q(t, "sort", 3, "newest"), l = Q(t, "dates", 3, null), c = Q(t, "stacking", 19, () => ({ on: !1, level: null })), i = Q(t, "total", 3, null), u = Q(t, "tiles", 3, null), d = Q(t, "stacked", 3, null), p = Q(t, "loading", 3, !1), h = Q(t, "day", 3, null), v = Q(t, "selecting", 3, !1), _ = Q(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = Q(t, "onfilter", 3, () => {
  }), g = Q(t, "onsort", 3, () => {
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
  }), re = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), ue = /* @__PURE__ */ $(null), Pe = /* @__PURE__ */ $(0), se = /* @__PURE__ */ $(null);
  const he = /* @__PURE__ */ F(() => u() ?? i()), Z = /* @__PURE__ */ F(() => c().on ? d() ?? 0 : 0), Le = /* @__PURE__ */ F(() => Tc(a(), s())), ge = /* @__PURE__ */ F(() => a()?.sorts ?? []), ce = /* @__PURE__ */ F(() => n(ge).find((j) => j.value === o())?.label ?? o()), ke = /* @__PURE__ */ F(() => Object.values(s()).reduce((j, te) => j + te.length, 0)), ne = /* @__PURE__ */ F(() => Ac(n(Le), s()));
  function _e(j) {
    w()(j.dimension, s()[j.dimension].filter((te) => te !== j.value));
  }
  let be = /* @__PURE__ */ $(!1);
  const Se = /* @__PURE__ */ F(() => n(re) === "filters" ? n(be) : n(ne).length > 0), Te = { sort: 216, filters: 540, stacks: 304, more: 176 }, we = /* @__PURE__ */ F(() => Math.min(Te[n(re)] ?? 0, n(Pe))), $e = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(se)?.offsetLeft ?? 0) - 13, n(Pe) - n(we))));
  function Ae(j, te) {
    y(se, te.currentTarget, !0), y(be, n(ne).length > 0), y(re, n(re) === j ? "" : j, !0);
  }
  function Oe() {
    y(re, ""), n(se)?.focus({ preventScroll: !0 });
  }
  function ee(j) {
    j.key === "Escape" && n(re) && Oe();
  }
  function Ee(j) {
    n(re) && !j.target.closest(".popover, [aria-haspopup]") && y(re, "");
  }
  function Ye(j) {
    n(re) && !j.target.closest(".popover, [aria-haspopup]") && y(re, "");
  }
  Lt(() => {
    h()?.day, y(re, "");
  }), gn(() => {
    const j = new ResizeObserver(([te]) => {
      const me = Math.round(te.borderBoxSize?.[0]?.blockSize ?? te.contentRect.height);
      document.documentElement.style.setProperty("--header-h", me + "px");
    });
    return j.observe(n(ue)), () => {
      j.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Je = Zv();
  It("keydown", nn, ee), It("pointerdown", nn, Ee), It("focusin", nn, Ye);
  var Ge = Ve(Je), Ie = f(Ge), Qe = f(Ie);
  let xe;
  var Ce = f(Qe), Ne = f(Ce), tt = f(Ne), Ue = m(Ne, 2), He = f(Ue), st = m(Ue, 2);
  {
    var Et = (j) => {
      var te = Ov(), me = m(Ve(te), 2), de = f(me), ae = m(me, 2), pe = f(ae);
      q(
        (De) => {
          D(de, De), D(pe, n(Z) === 1 ? "stack" : "stacks");
        },
        [() => ut(n(Z))]
      ), x(j, te);
    };
    J(st, (j) => {
      n(Z) && j(Et);
    });
  }
  Gt(Qe, (j) => Vt?.(j));
  var mt = m(Ie, 2), vt = f(mt);
  let ot;
  var Tt = f(vt);
  {
    var ct = (j) => {
      var te = Nv(), me = Ve(te), de = f(me), ae = m(me, 2), pe = f(ae), De = m(pe, 2), Xe = f(De), Ze = m(De, 2), at = m(ae, 2), Ke = f(at);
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
          ie(pe, "title", Mt), pe.disabled = !h().previous, D(Xe, zt), ie(Ze, "title", At), Ze.disabled = !h().next;
        },
        [
          () => h().previous ? Mr(h().previous) : "No earlier photos",
          () => Mr(h().day),
          () => h().next ? Mr(h().next) : "No later photos"
        ]
      ), X("click", de, () => A()()), X("click", pe, () => z()(h().previous)), X("click", Ze, () => z()(h().next)), x(j, te);
    }, B = (j) => {
      var te = jv(), me = Ve(te), de = f(me);
      r(de, () => "sort");
      var ae = m(de, 2);
      r(ae, () => "filters", () => n(ke) > 0);
      var pe = m(ae, 2);
      r(pe, () => "stacks", () => !c().on);
      var De = m(pe, 2);
      let Xe;
      var Ze = m(De, 2);
      {
        var at = (At) => {
          var Xt = Dv();
          let mn;
          var Pt = f(Xt);
          dt(Pt, 17, () => n(ne), (jt) => jt.dimension + " " + jt.value, (jt, le) => {
            var Be = Iv(), We = f(Be), pt = f(We);
            q(() => {
              ie(Be, "title", `${n(le).title ?? ""}: ${n(le).label ?? ""}`), ie(Be, "aria-label", `Remove ${n(le).title ?? ""}: ${n(le).label ?? ""}`), D(pt, n(le).label);
            }), X("click", Be, () => _e(n(le))), x(jt, Be);
          });
          var ye = m(Pt, 2);
          {
            var qt = (jt) => {
              var le = Fv();
              X("click", le, () => O()()), x(jt, le);
            };
            J(ye, (jt) => {
              n(ne).length > 1 && jt(qt);
            });
          }
          q(() => mn = qe(Xt, 1, "chips svelte-zne36e", null, mn, { waiting: !n(Se) })), x(At, Xt);
        };
        J(Ze, (At) => {
          (n(ne).length || n(Se)) && At(at);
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
        Xe = qe(De, 1, "menu svelte-zne36e", null, Xe, { on: v() }), ie(De, "aria-checked", v()), zt = qe(Mt, 1, "menu round svelte-zne36e", null, zt, { open: n(re) === "more" }), ie(Mt, "aria-expanded", n(re) === "more");
      }), X("click", De, () => N()(!v())), X("click", Mt, (At) => Ae("more", At)), x(j, te);
    };
    J(Tt, (j) => {
      h() ? j(ct) : j(B, -1);
    });
  }
  Gt(vt, (j) => Vt?.(j));
  var T = m(vt, 2);
  {
    var W = (j) => {
      ws(j, {
        label: "Sort",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (te, me) => {
          var de = Yv(), ae = Ve(de);
          dt(ae, 23, () => n(ge), (Xe) => Xe.value, (Xe, Ze, at) => {
            var Ke = Bv();
            let et;
            var wt = f(Ke), Mt = f(wt);
            q(() => {
              et = qe(Ke, 1, "item svelte-zne36e", null, et, {
                pair: n(at) > 0 && n(at) % 2 === 0,
                on: n(Ze).value === o()
              }), ie(Ke, "aria-checked", n(Ze).value === o()), ie(Ke, "data-current", n(Ze).value === o()), D(Mt, n(Ze).label);
            }), X("click", Ke, () => {
              g()(n(Ze).value), Oe();
            }), x(Xe, Ke);
          });
          var pe = m(ae, 2);
          {
            var De = (Xe) => {
              var Ze = Hv(), at = m(f(Ze), 2);
              dt(at, 21, () => nl, (Ke) => Ke.value, (Ke, et) => {
                var wt = qv();
                let Mt;
                var zt = f(wt);
                q(() => {
                  Mt = qe(wt, 1, "segment", null, Mt, { on: n(et).value === l() }), ie(wt, "aria-checked", n(et).value === l()), D(zt, n(et).label);
                }), X("click", wt, () => k()(n(et).value)), x(Ke, wt);
              }), x(Xe, Ze);
            };
            J(pe, (Xe) => {
              l() !== null && Xe(De);
            });
          }
          x(te, de);
        },
        $$slots: { default: !0 }
      });
    }, ve = (j) => {
      ws(j, {
        label: "Filters",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (te, me) => {
          Ec(te, {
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
    }, Me = (j) => {
      ws(j, {
        label: "Stacks",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (te, me) => {
          {
            let de = /* @__PURE__ */ F(() => a()?.stacking), ae = /* @__PURE__ */ F(() => !p() && i() !== null && i() === u());
            Rc(te, {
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
    }, je = (j) => {
      ws(j, {
        label: "More",
        get left() {
          return n($e);
        },
        get width() {
          return n(we);
        },
        children: (te, me) => {
          var de = Uv(), ae = f(de), pe = m(ae, 2);
          X("click", ae, () => location.assign("/add")), X("click", pe, () => Y()()), x(te, de);
        },
        $$slots: { default: !0 }
      });
    };
    J(T, (j) => {
      n(re) === "sort" ? j(W) : n(re) === "filters" ? j(ve, 1) : n(re) === "stacks" ? j(Me, 2) : n(re) === "more" && j(je, 3);
    });
  }
  pn(Ge, (j) => y(ue, j), () => n(ue));
  var Fe = m(Ge, 2);
  {
    var I = (j) => {
      var te = Xv(), me = f(te);
      {
        var de = (pe) => {
          var De = Gv(), Xe = Ve(De), Ze = f(Xe), at = f(Ze), Ke = m(Ze, 2), et = f(Ke), wt = m(Ke, 2);
          {
            var Mt = (Pt) => {
              var ye = Kv(), qt = m(Ve(ye), 2), jt = f(qt), le = m(qt, 2), Be = f(le);
              q(
                (We) => {
                  D(jt, We), D(Be, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => ut(_().stacks)]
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
              q(() => ye.disabled = G()), X("click", ye, () => C()()), x(Pt, ye);
            };
            J(zt, (Pt) => {
              C() && Pt(At);
            });
          }
          var Xt = m(zt, 2), mn = m(Xt, 2);
          q(
            (Pt) => {
              D(at, Pt), D(et, _().photos === 1 ? "photo" : "photos");
            },
            [() => ut(_().photos)]
          ), X("click", Xt, () => K()()), X("click", mn, () => H()()), x(pe, De);
        }, ae = (pe) => {
          var De = Vv(), Xe = m(Ve(De), 2);
          X("click", Xe, () => N()(!1)), x(pe, De);
        };
        J(me, (pe) => {
          _().photos ? pe(de) : pe(ae, -1);
        });
      }
      Gt(te, (pe) => Vt?.(pe)), rr(1, te, () => Is, () => ({ duration: 180 })), rr(2, te, () => Is, () => ({ duration: 120 })), x(j, te);
    };
    J(Fe, (j) => {
      v() && !h() && j(I);
    });
  }
  q(
    (j) => {
      xe = qe(Qe, 1, "glass lifts tally svelte-zne36e", null, xe, { paired: c().on, loading: p() }), ie(Qe, "aria-busy", p()), D(tt, j), D(He, n(he) === 1 ? "photo" : "photos"), ot = qe(vt, 1, "glass lifts bar svelte-zne36e", null, ot, { chipped: n(Se) });
    },
    [() => n(he) === null ? "…" : ut(n(he))]
  ), jr(mt, "clientWidth", (j) => y(Pe, j)), x(e, Je), St();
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
  ), p = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), v = parseFloat(o[`margin${d[0]}`]), _ = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${c}: ${k * i}px;padding-${u[0]}: ${k * p}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * v}px;margin-${u[1]}: ${k * _}px;border-${u[0]}-width: ${k * w}px;border-${u[1]}-width: ${k * g}px;min-${c}: 0`
  };
}
var ep = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var a = ep(), s = f(a);
  q(() => ie(s, "d", r[t.name])), x(e, a);
}
var tp = /* @__PURE__ */ P('<div role="dialog" tabindex="-1"><!></div>');
function ys(e, t) {
  kt(t, !0);
  let r = Q(t, "slim", 3, !1), a = /* @__PURE__ */ $(null);
  gn(() => n(a).focus({ preventScroll: !0 }));
  function s(i, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return i.style.transformOrigin = `${t.from - i.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const h = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = tp();
  let l;
  var c = f(o);
  us(c, () => t.children), pn(o, (i) => y(a, i), () => n(a)), Gt(o, (i) => Vt?.(i)), q(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ie(o, "aria-label", t.label);
  }), X("keydown", o, function(...i) {
    sl?.apply(this, i);
  }), rr(1, o, () => s, () => ({ duration: 240 })), rr(2, o, () => s, () => ({ duration: 120 })), x(e, o), St();
}
Ot(["keydown"]);
var np = /* @__PURE__ */ P('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function rp(e, t) {
  kt(t, !0);
  let r = /* @__PURE__ */ $(!1);
  const a = /* @__PURE__ */ F(() => Nc(t.size) / 100);
  function s(w) {
    const g = ts(t.size, w);
    g !== null && t.onzoom(g);
  }
  function o(w) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    g && (w.preventDefault(), w.stopPropagation(), s(g));
  }
  var l = np();
  let c, i;
  var u = f(l), d = f(u);
  Bs(d, { name: "smaller" });
  var p = m(u, 2), h = m(f(p), 4), v = m(p, 2), _ = f(v);
  Bs(_, { name: "larger" }), q(
    (w, g) => {
      c = qe(l, 1, "zoom svelte-ta6yz", null, c, { held: n(r) }), i = Nt(l, "", i, { "--at": n(a) }), u.disabled = w, ie(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), Or(h, n(a) * 100), v.disabled = g;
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
const pa = (e, t = xt, r = xt, a = xt, s) => {
  let o = /* @__PURE__ */ os(() => Uo(s?.(), !1));
  var l = op(), c = f(l);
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
  var o = cp();
  dt(o, 21, r, (l) => l.value, (l, c) => {
    var i = ip();
    let u;
    var d = f(i);
    q(() => {
      u = qe(i, 1, "segment svelte-cmxzsd", null, u, { on: n(c).value === a() }), ie(i, "aria-checked", n(c).value === a()), D(d, n(c).label);
    }), X("click", i, () => s()(n(c).value)), x(l, i);
  }), q(() => ie(o, "aria-label", t())), x(e, o);
};
var ap = /* @__PURE__ */ P('<span class="badge svelte-cmxzsd"> </span>'), sp = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <!></button>'), op = /* @__PURE__ */ P('<button class="tool svelte-cmxzsd"><!></button>'), lp = /* @__PURE__ */ P("<!> <!> <!>", 1), ip = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), cp = /* @__PURE__ */ P('<div class="segments" role="radiogroup" data-row=""></div>'), up = /* @__PURE__ */ P('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), dp = /* @__PURE__ */ P('<div class="chips svelte-cmxzsd"></div>'), fp = /* @__PURE__ */ P('<small class="svelte-cmxzsd"> </small>'), hp = /* @__PURE__ */ P('<strong class="svelte-cmxzsd"> </strong> <!>', 1), vp = /* @__PURE__ */ P('<strong class="svelte-cmxzsd">Tap photos</strong>'), pp = /* @__PURE__ */ P('<button class="word go svelte-cmxzsd">Stack</button>'), gp = /* @__PURE__ */ P('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), mp = /* @__PURE__ */ P('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Wl = /* @__PURE__ */ P("<!> <!> <!> <!>", 1), _p = /* @__PURE__ */ P('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), bp = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), wp = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), yp = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><!></section>'), xp = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), kp = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Sp = /* @__PURE__ */ P('<div class="stacks svelte-cmxzsd"><!></div>'), Mp = /* @__PURE__ */ P('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Ep(e, t) {
  kt(t, !0);
  const r = (T, W = xt, ve = xt, Me = xt, je) => {
    let Fe = /* @__PURE__ */ os(() => Uo(je?.(), 0));
    var I = sp();
    let j;
    var te = f(I);
    Bs(te, {
      get name() {
        return ve();
      }
    });
    var me = m(te, 2);
    {
      var de = (ae) => {
        var pe = ap(), De = f(pe);
        q(() => D(De, n(Fe))), x(ae, pe);
      };
      J(me, (ae) => {
        n(Fe) && ae(de);
      });
    }
    q(() => {
      j = qe(I, 1, "tool svelte-cmxzsd", null, j, { on: n(Y) === W() }), ie(I, "aria-label", Me()), ie(I, "aria-expanded", n(Y) === W());
    }), X("click", I, (ae) => $e(W(), ae)), x(T, I);
  }, a = (T) => {
    var W = lp(), ve = Ve(W);
    r(ve, () => "stacks", () => "stacks", () => "Stacks");
    var Me = m(ve, 2);
    r(Me, () => "zoom", () => "zoom", () => "Zoom");
    var je = m(Me, 2);
    pa(je, () => n(se) === "dark" ? "sun" : "moon", () => n(se) === "dark" ? "White background" : "Black background", () => () => y(se, ll(n(se) === "dark" ? "light" : "dark"), !0)), x(T, W);
  };
  let s = Q(t, "facets", 3, null), o = Q(t, "filters", 19, () => ({})), l = Q(t, "sort", 3, "newest"), c = Q(t, "dates", 3, null), i = Q(t, "stacking", 19, () => ({ on: !1, level: null })), u = Q(t, "total", 3, null), d = Q(t, "tiles", 3, null), p = Q(t, "stacked", 3, null), h = Q(t, "loading", 3, !1), v = Q(t, "day", 3, null), _ = Q(t, "selecting", 3, !1), w = Q(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = Q(t, "onfilter", 3, () => {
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
  ), re = /* @__PURE__ */ $(0), ue = null, Pe = /* @__PURE__ */ $(null), se = /* @__PURE__ */ $(Ct(ol()));
  const he = /* @__PURE__ */ F(() => d() ?? u()), Z = /* @__PURE__ */ F(() => i().on ? p() ?? 0 : 0), Le = /* @__PURE__ */ F(() => Tc(s(), o())), ge = /* @__PURE__ */ F(() => Ac(n(Le), o())), ce = /* @__PURE__ */ F(() => _() && !v()), ke = (T, W) => `${ut(T)} ${T === 1 ? W : W + "s"}`, ne = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, _e = /* @__PURE__ */ F(() => s()?.sorts ?? []), be = /* @__PURE__ */ F(() => n(_e).flatMap((T, W) => W % 2 ? [] : [
    {
      name: ne[T.value] ?? T.label,
      ways: n(_e).slice(W, W + 2)
    }
  ])), Se = /* @__PURE__ */ F(() => n(be).find(({ ways: T }) => T.some((W) => W.value === l()))), Te = /* @__PURE__ */ F(() => n(_e).find((T) => T.value === l())?.label ?? "");
  function we(T) {
    g()(T.dimension, o()[T.dimension].filter((W) => W !== T.value));
  }
  function $e(T, W) {
    ue = W.currentTarget;
    const { left: ve, width: Me } = ue.getBoundingClientRect();
    y(re, ve + Me / 2), y(Y, n(Y) === T ? "" : T, !0);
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
  const ee = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  gn(() => {
    const T = document.documentElement.style, W = new ResizeObserver(() => T.setProperty("--header-h", `calc(${n(Pe).offsetHeight}px - var(--header-top))`));
    W.observe(n(Pe));
    for (const [ve, Me] of Object.entries(ee)) T.setProperty(ve, Me);
    return () => {
      W.disconnect();
      for (const ve in ee) T.removeProperty(ve);
    };
  });
  var Ee = Mp();
  It("keydown", nn, Ae), It("click", nn, Oe, !0);
  var Ye = Ve(Ee), Je = f(Ye);
  let Ge;
  var Ie = f(Je), Qe = m(Je, 2), xe = f(Qe), Ce = m(Qe, 2);
  {
    var Ne = (T) => {
      var W = dp();
      dt(W, 21, () => n(ge), (ve) => ve.dimension + " " + ve.value, (ve, Me) => {
        var je = up(), Fe = f(je), I = f(Fe);
        q(() => {
          ie(je, "aria-label", `Remove ${n(Me).title ?? ""}: ${n(Me).label ?? ""}`), D(I, n(Me).label);
        }), X("click", je, () => we(n(Me))), x(ve, je);
      }), x(T, W);
    };
    J(Ce, (T) => {
      n(ge).length && !v() && T(Ne);
    });
  }
  pn(Ye, (T) => y(Pe, T), () => n(Pe));
  var tt = m(Ye, 2);
  let Ue;
  var He = f(tt);
  {
    var st = (T) => {
      var W = mp(), ve = Ve(W);
      pa(ve, () => "close", () => "Stop selecting", () => () => K()(!1));
      var Me = m(ve, 2), je = f(Me);
      {
        var Fe = (me) => {
          var de = hp(), ae = Ve(de), pe = f(ae), De = m(ae, 2);
          {
            var Xe = (Ze) => {
              var at = fp(), Ke = f(at);
              q((et) => D(Ke, et), [() => ke(w().stacks, "stack")]), x(Ze, at);
            };
            J(De, (Ze) => {
              w().stacks && Ze(Xe);
            });
          }
          q((Ze) => D(pe, Ze), [() => ke(w().photos, "photo")]), x(me, de);
        }, I = (me) => {
          var de = vp();
          x(me, de);
        };
        J(je, (me) => {
          w().photos ? me(Fe) : me(I, -1);
        });
      }
      var j = m(Me, 2);
      {
        var te = (me) => {
          var de = gp(), ae = Ve(de), pe = m(ae, 2);
          {
            var De = (Xe) => {
              var Ze = pp();
              q(() => Ze.disabled = G()), X("click", Ze, () => C()()), x(Xe, Ze);
            };
            J(pe, (Xe) => {
              C() && Xe(De);
            });
          }
          X("click", ae, () => H()()), x(me, de);
        };
        J(j, (me) => {
          w().photos && me(te);
        });
      }
      x(T, W);
    }, Et = (T) => {
      var W = Wl(), ve = Ve(W);
      pa(ve, () => "close", () => "Back to all photos", () => () => N()());
      var Me = m(ve, 2);
      pa(Me, () => "back", () => "Previous day", () => () => A()(v().previous), () => !v().previous);
      var je = m(Me, 2);
      pa(je, () => "next", () => "Next day", () => () => A()(v().next), () => !v().next);
      var Fe = m(je, 2);
      a(Fe), x(T, W);
    }, mt = (T) => {
      var W = Wl(), ve = Ve(W);
      r(ve, () => "filters", () => "filter", () => "Filters", () => n(ge).length);
      var Me = m(ve, 2);
      r(Me, () => "sort", () => "sort", () => "Sort");
      var je = m(Me, 2);
      a(je);
      var Fe = m(je, 2);
      pa(Fe, () => "select", () => "Select", () => () => K()(!0)), x(T, W);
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
          return n(re);
        },
        children: (W, ve) => {
          var Me = bp(), je = Ve(Me), Fe = m(f(je), 2);
          {
            var I = (me) => {
              var de = _p(), ae = Ve(de), pe = f(ae), De = m(ae, 2);
              q((Xe) => D(pe, Xe), [
                () => n(he) === null ? "" : ke(n(he), "photo")
              ]), X("click", De, () => z()()), x(me, de);
            };
            J(Fe, (me) => {
              n(ge).length && me(I);
            });
          }
          var j = m(je, 2), te = f(j);
          Ec(te, {
            get dimensions() {
              return n(Le);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), x(W, Me);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (T) => {
      ys(T, {
        label: "Sort",
        get from() {
          return n(re);
        },
        children: (W, ve) => {
          var Me = kp(), je = m(Ve(Me), 2), Fe = f(je);
          dt(Fe, 21, () => n(be), (de) => de.name, (de, ae) => {
            var pe = wp();
            let De;
            var Xe = f(pe), Ze = f(Xe);
            q(() => {
              De = qe(pe, 1, "item svelte-cmxzsd", null, De, { on: n(ae) === n(Se) }), ie(pe, "aria-checked", n(ae) === n(Se)), D(Ze, n(ae).name);
            }), X("click", pe, () => n(ae) !== n(Se) && k()(n(ae).ways[0].value)), x(de, pe);
          });
          var I = m(Fe, 2);
          {
            var j = (de) => {
              var ae = yp(), pe = f(ae);
              Kl(pe, () => "Order", () => n(Se).ways, l, k), x(de, ae);
            };
            J(I, (de) => {
              n(Se) && de(j);
            });
          }
          var te = m(I, 2);
          {
            var me = (de) => {
              var ae = xp(), pe = m(f(ae), 2);
              Kl(pe, () => "Dates", () => nl, c, S), rr(3, ae, () => $v, () => ({ duration: 200 })), x(de, ae);
            };
            J(te, (de) => {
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
          return n(re);
        },
        children: (W, ve) => {
          var Me = Sp(), je = f(Me);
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
          return n(re);
        },
        slim: !0,
        children: (W, ve) => {
          rp(W, {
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
      ie(Je, "aria-busy", h()), Ge = qe(Je, 1, "svelte-cmxzsd", null, Ge, { loading: h() }), D(Ie, T), D(xe, W), Ue = qe(tt, 1, "glass pill svelte-cmxzsd", null, Ue, { picking: n(ce) });
    },
    [
      () => v() ? Mr(v().day, "short") : n(he) === null ? "…" : ke(n(he), "photo"),
      () => [
        v() ? n(he) !== null && ke(n(he), "photo") : n(Te),
        n(Z) > 0 && ke(n(Z), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(e, Ee), St();
}
Ot(["click"]);
const Tp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Gl = "That photo is no longer in the library.", Vl = "The file for that photo is not where it should be.", Ap = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Gl,
  "/api/reveal 404": Gl,
  "/api/reveal 403": Vl,
  "/api/reveal 409": Vl
};
function Rp(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Tp.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Ap[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function zp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Pp(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = zp } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var p = Cp(e), h = e.clientWidth / r.width / p, v = e.clientHeight / r.height / p, _ = t.left + t.width * u, w = t.top + t.height * d, g = r.left + r.width * u, k = r.top + r.height * d, S = (_ - g) * h, R = (w - k) * v, O = t.width / r.width, z = t.height / r.height;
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
function Cp(e) {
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
function Lp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Op(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Np(e) {
  return { action: "remove", photos: [e.s] };
}
function Ip(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Fp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Dp = 25;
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
    const p = Xl(e, t, d).length;
    return p * d + Yt * (p - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Dp && a < s; d++) {
    const p = (a + s) / 2;
    o(p) ? a = p : s = p;
  }
  const l = Xl(e, t, a), c = (d) => d.reduce((p, h) => p + h, 0) + Yt * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Yt * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let h = i;
    return d.map((v) => {
      const _ = {
        x: Math.round(h),
        y: Math.round(u + p * (a + Yt)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return h += v + Yt, _;
    });
  });
}
function Jl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function jp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const fo = (e) => {
  var t = Bp();
  x(e, t);
};
var Bp = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), qp = /* @__PURE__ */ P('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Hp = /* @__PURE__ */ P('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Yp = /* @__PURE__ */ P('<div class="picture svelte-5g1i2z"><!></div>'), Up = /* @__PURE__ */ P('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Kp = /* @__PURE__ */ P('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Wp = /* @__PURE__ */ P('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Gp = /* @__PURE__ */ P("<div><!> <!></div>"), Vp = /* @__PURE__ */ P('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Xp = /* @__PURE__ */ P('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Zp = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Jp = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Qp = /* @__PURE__ */ P('<button class="reset svelte-5g1i2z" type="button"> </button>'), $p = /* @__PURE__ */ P('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function eg(e, t) {
  kt(t, !0);
  const r = (le, Be = xt) => {
    var We = qp(), pt = Ve(We), Wt = m(pt, 2);
    let Zt;
    q(
      (Gn) => {
        ie(pt, "src", `/t/${Be().s ?? ""}.webp`), ie(Wt, "src", `/d/${Be().s ?? ""}.webp`), ie(Wt, "decoding", n(Z) >= 0 ? "sync" : "async"), Zt = qe(Wt, 1, "svelte-5g1i2z", null, Zt, Gn);
      },
      [() => ({ loaded: n(re).has(Be().id) })]
    ), It("load", Wt, () => y(re, new Set(n(re)).add(Be().id), !0)), x(le, We);
  };
  let a = Q(t, "frames", 19, () => []), s = Q(t, "cover", 3, null), o = Q(t, "origin", 3, null), l = Q(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = Q(t, "caption", 3, async () => null), i = Q(t, "onsameday", 3, null), u = Q(t, "name", 3, null), d = Q(t, "onfix", 3, () => {
  }), p = Q(t, "fixing", 3, !1), h = Q(t, "still", 3, !1), v = Q(t, "back", 3, !1), _ = Q(t, "forward", 3, !1), w = Q(t, "onstep", 3, () => {
  }), g = Q(t, "onreveal", 3, () => {
  }), k = Q(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ $(Ct(document.documentElement.clientWidth)), R = /* @__PURE__ */ $(Ct(document.documentElement.clientHeight));
  const O = 84, z = 44, A = /* @__PURE__ */ F(() => n(S) < 640), N = /* @__PURE__ */ F(() => n(A) ? 64 : 28), K = /* @__PURE__ */ F(() => n(A) ? 12 : 72), H = /* @__PURE__ */ F(() => a().length > 1), C = /* @__PURE__ */ F(() => n(H) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ F(() => a().findIndex((le) => le.id === s()));
  let Y = /* @__PURE__ */ $(null), re = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set()));
  const ue = /* @__PURE__ */ F(() => Math.max(0, n(S) - n(K) * 2)), Pe = /* @__PURE__ */ F(() => Math.max(0, n(R) - n(N) - O)), se = /* @__PURE__ */ F(() => Zl(a(), n(ue), n(Pe)));
  let he = /* @__PURE__ */ $(null);
  const Z = /* @__PURE__ */ F(() => jp(a(), n(he))), Le = /* @__PURE__ */ F(() => n(se).map((le, Be) => Be === n(Z) ? Zl([a()[Be]], n(ue), n(Pe))[0] : le)), ge = /* @__PURE__ */ F(() => n(Z) >= 0 ? `${n(Z) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ F(() => a()[n(Z) >= 0 ? n(Z) : Math.max(0, n(G))]);
  function ke(le, Be, We) {
    const pt = le.id === s() || We === n(Z) ? o() : l().get(le.id);
    return pt ? Jl(
      {
        x: pt.left - n(K),
        y: pt.top - n(_e) - n(N),
        w: pt.width,
        h: pt.height
      },
      Be
    ) : null;
  }
  let ne = window.scrollY, _e = /* @__PURE__ */ $(0);
  Lt(() => {
    o(), ne = window.scrollY;
  });
  let be = /* @__PURE__ */ $(null);
  const Se = /* @__PURE__ */ F(() => n(ce)?.id);
  Lt(() => {
    const le = n(Se);
    let Be = !0;
    const We = setTimeout(
      async () => {
        const pt = await c()(le);
        Be && y(be, pt, !0);
      },
      90
    );
    return () => {
      Be = !1, clearTimeout(We);
    };
  });
  const Te = 220, we = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ae = /* @__PURE__ */ $(null), Oe = null, ee = 0;
  const Ee = (le) => n(Y)?.querySelectorAll(".frame")[le];
  function Ye() {
    Oe?.cancel(), Oe = null, y(Ae, null);
  }
  async function Je(le, Be) {
    const We = n(Y).querySelector(".frames").getBoundingClientRect(), pt = Ee(le).getBoundingClientRect();
    if (Ye(), y(he, Be, !0), $e() || (y(Ae, a()[le].id, !0), await Dr(), !n(
      Y
      // closed meanwhile
    ))) return;
    const Wt = {
      x: pt.left - We.left,
      y: pt.top - We.top,
      w: pt.width,
      h: pt.height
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
    Be < 0 || Be >= a().length || (Ye(), y(he, { id: a()[Be].id, at: Be }, !0));
  }
  Lt(() => {
    n(Z), a().length < 2 && y(he, null), Dr().then(() => {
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
    n(st) || (Ye(), y(_e, window.scrollY - ne), y(st, !0), Et = setTimeout(k(), He));
  }
  function vt(le, Be = !1) {
    if (n(st)) return;
    if (n(Z) < 0) {
      w()(le, Be);
      return;
    }
    const We = performance.now();
    Be && We - ee < we || (ee = We, xe(le));
  }
  function ot(le) {
    const Be = [...n(Y).querySelectorAll("button:not(:disabled)")].filter((Wt) => Wt.checkVisibility({ visibilityProperty: !0 })), We = Be.indexOf(document.activeElement), pt = We >= 0 || document.activeElement === n(Y);
    (le.shiftKey ? We > 0 : pt && We < Be.length - 1) || (le.preventDefault(), Be.at(le.shiftKey ? -1 : 0)?.focus());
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
  gn(() => (n(Y)?.focus(), Ue(), () => {
    Oe?.cancel(), clearTimeout(tt), clearTimeout(Et);
  }));
  var B = $p();
  It("keydown", nn, Tt), It("pointerdown", nn, ct), It("pointermove", nn, Ue);
  let T;
  Nt(B, "", {}, { "--leave": "220ms" });
  var W = f(B);
  let ve, Me;
  dt(W, 31, a, (le) => le.id, (le, Be, We) => {
    var pt = Gp();
    let Wt, Zt;
    var Gn = f(pt);
    {
      var zr = (dn) => {
        var fn = Hp(), _n = f(fn);
        r(_n, () => n(Be)), q(() => ie(fn, "aria-label", n(We) === n(Z) ? "Back to the whole stack" : `Enlarge photo ${n(We) + 1} of ${a().length}${n(We) === n(G) ? ", the cover" : ""}`)), X("click", fn, (zn) => n(We) === n(Z) ? Qe() : Ie(n(We), zn.detail === 0)), x(dn, fn);
      }, la = (dn) => {
        var fn = Yp(), _n = f(fn);
        r(_n, () => n(Be)), x(dn, fn);
      };
      J(Gn, (dn) => {
        n(H) ? dn(zr) : dn(la, -1);
      });
    }
    var qr = m(Gn, 2);
    {
      var ia = (dn) => {
        var fn = Wp();
        let _n;
        var zn = f(fn);
        {
          var sr = (Vn) => {
            var _t = Up(), Nn = f(_t);
            fo(Nn), x(Vn, _t);
          }, Oa = (Vn) => {
            var _t = Kp(), Nn = f(_t);
            fo(Nn), X("click", _t, () => d()("cover", n(Be))), x(Vn, _t);
          };
          J(zn, (Vn) => {
            n(We) === n(G) ? Vn(sr) : Vn(Oa, -1);
          });
        }
        var ca = m(zn, 2);
        q(() => _n = qe(fn, 1, "tools svelte-5g1i2z", null, _n, {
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
        Wt = qe(pt, 1, "frame svelte-5g1i2z", null, Wt, dn), Zt = Nt(pt, "", Zt, fn);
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
    ), Td(pt, () => Pp, () => ({ duration: n(Z) >= 0 || $e() ? 0 : 220 })), x(le, pt);
  });
  var je = m(W, 2);
  let Fe;
  var I = f(je);
  {
    var j = (le) => {
      var Be = Vp(), We = f(Be);
      q(() => D(We, n(ge))), x(le, Be);
    };
    J(I, (le) => {
      n(H) && le(j);
    });
  }
  var te = m(I, 2), me = f(te), de = m(te, 2);
  {
    var ae = (le) => {
      var Be = Xp(), We = Ve(Be);
      let pt;
      var Wt = f(We);
      fo(Wt);
      var Zt = m(Wt, 1, !0), Gn = m(We, 2), zr = f(Gn);
      q(() => {
        pt = qe(We, 1, "crown svelte-5g1i2z", null, pt, { on: n(Z) === n(G) }), ie(We, "aria-disabled", n(Z) === n(G)), D(Zt, n(Z) === n(G) ? "Cover" : "Make cover"), D(zr, n(A) ? "Take out" : "Take out of stack");
      }), X("click", We, () => n(Z) !== n(G) && d()("cover", n(ce))), X("click", Gn, () => d()("remove", n(ce))), x(le, Be);
    }, pe = (le) => {
      var Be = Zp(), We = m(f(Be)), pt = f(We);
      q(
        (Wt) => {
          Be.disabled = !n(be)?.day, D(pt, Wt);
        },
        [() => n(be)?.day ? ut(n(be).count) : ""]
      ), X("click", Be, () => i()(s())), x(le, Be);
    };
    J(de, (le) => {
      n(Z) >= 0 && u() ? le(ae) : i() && le(pe, 1);
    });
  }
  var De = m(de, 2);
  {
    var Xe = (le) => {
      var Be = Jp();
      q(() => ie(Be, "title", n(H) && n(Z) < 0 ? "Show the cover in its folder" : null)), X("click", Be, () => g()(n(ce))), x(le, Be);
    };
    J(De, (le) => {
      n(A) && n(Z) >= 0 || le(Xe);
    });
  }
  var Ze = m(De, 2);
  {
    var at = (le) => {
      var Be = Qp(), We = f(Be);
      q(() => D(We, n(H) ? "Reset stack" : "Put back in stack")), X("click", Be, () => d()("reset")), x(le, Be);
    }, Ke = /* @__PURE__ */ F(() => n(Z) < 0 && u() && (n(H) || Fp(u())));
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
  Gt(jt, (le) => Vt?.(le)), pn(B, (le) => y(Y, le), () => n(Y)), q(
    (le) => {
      T = qe(B, 1, "glass pane svelte-5g1i2z", null, T, {
        resting: n(Ne),
        leaving: n(st),
        still: h(),
        fixing: p()
      }), ie(B, "aria-label", n(C)), ve = qe(W, 1, "frames svelte-5g1i2z", null, ve, { one: n(Z) >= 0, moving: n(Ae) !== null }), Me = Nt(W, "", Me, { inset: `${n(N) ?? ""}px ${n(K) ?? ""}px 84px` }), Fe = qe(je, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: n(A) }), D(me, le), wt = qe(et, 1, "lane svelte-5g1i2z", null, wt, { narrow: n(A) }), Mt = Nt(et, "", Mt, {
        width: "44px",
        left: `${(n(A) ? n(K) : (n(K) - z) / 2) ?? ""}px`
      }), ie(zt, "title", `${n(Z) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ie(zt, "aria-label", n(Z) >= 0 ? "Previous in this stack" : "Previous"), zt.disabled = n(Z) >= 0 ? n(Z) === 0 : !v(), Xt = qe(At, 1, "lane svelte-5g1i2z", null, Xt, { narrow: n(A) }), mn = Nt(At, "", mn, {
        width: "44px",
        right: `${(n(A) ? n(K) : (n(K) - z) / 2) ?? ""}px`
      }), ie(Pt, "title", `${n(Z) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ie(Pt, "aria-label", n(Z) >= 0 ? "Next in this stack" : "Next"), Pt.disabled = n(Z) >= 0 ? n(Z) === a().length - 1 : !_(), qt = Nt(ye, "", qt, {
        width: "44px",
        right: `${(n(A) ? n(K) : (n(K) - z) / 2) ?? ""}px`
      }), ie(jt, "title", n(Z) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(be)?.day ? Mr(n(be).day, n(A) ? "short" : "long") : ""
    ]
  ), X("click", zt, () => vt(-1)), X("click", Pt, () => vt(1)), X("click", jt, mt), jr(B, "clientWidth", (le) => y(S, le)), jr(B, "clientHeight", (le) => y(R, le)), x(e, B), St();
}
Ot(["click"]);
var tg = /* @__PURE__ */ P('<span class="err svelte-uzy12d"> </span>'), ng = /* @__PURE__ */ P('<span class="muted svelte-uzy12d"> </span>'), rg = /* @__PURE__ */ P(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), ag = /* @__PURE__ */ P('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function sg(e, t) {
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
  var l = ag(), c = f(l), i = f(c), u = m(c, 2);
  {
    var d = (h) => {
      var v = tg(), _ = f(v);
      q(() => D(_, n(s))), x(h, v);
    }, p = (h) => {
      var v = Yn(), _ = Ve(v);
      {
        var w = (k) => {
          var S = ng(), R = f(S);
          q(
            (O) => D(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, g = (k) => {
          var S = rg(), R = f(S), O = f(R), z = m(R, 2), A = f(z);
          q(
            (N) => {
              D(O, N), D(A, n(r).command);
            },
            [() => ut(n(r).worklist)]
          ), x(k, S);
        };
        J(_, (k) => {
          n(r).worklist === 0 ? k(w) : k(g, -1);
        });
      }
      x(h, v);
    };
    J(u, (h) => {
      n(s) ? h(d) : n(r) && h(p, 1);
    });
  }
  q(() => {
    c.disabled = n(a), D(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), X("click", c, o), x(e, l), St();
}
Ot(["click"]);
var og = /* @__PURE__ */ P("<button> </button>"), lg = /* @__PURE__ */ P('<p class="bad svelte-1xjbga"> </p>'), ig = /* @__PURE__ */ P('<p class="muted svelte-1xjbga"> </p>'), cg = /* @__PURE__ */ Rn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), ug = /* @__PURE__ */ Rn('<path d="m4 4 8 8M12 4l-8 8"></path>'), dg = /* @__PURE__ */ Rn('<circle cx="8" cy="8"></circle>'), fg = /* @__PURE__ */ P('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), hg = /* @__PURE__ */ P('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), vg = /* @__PURE__ */ P(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), pg = /* @__PURE__ */ P('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function gg(e, t) {
  kt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((ne) => ne.state === "failed"));
  Lt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function p() {
    try {
      const ne = await Ht.rebuildStatus();
      y(a, ne, !0), y(o, null), ne.state === "done" && ne.started_at !== n(c) && (y(c, ne.started_at, !0), t.oncomplete?.());
    } catch (ne) {
      y(o, String(ne), !0);
    }
  }
  gn(() => {
    p();
  }), Lt(() => {
    if (!n(i)) return;
    const ne = setInterval(p, 700);
    return () => clearInterval(ne);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(a, await Ht.rebuild(), !0);
    } catch (ne) {
      y(o, String(ne), !0);
    }
  }
  var v = pg(), _ = Ve(v), w = f(_), g = f(w), k = m(w, 2);
  {
    var S = (ne) => {
      var _e = og();
      let be;
      var Se = f(_e);
      q(() => {
        be = qe(_e, 1, "link svelte-1xjbga", null, be, { bad: n(a).state === "failed" }), D(Se, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", _e, () => y(s, !0)), x(ne, _e);
    };
    J(k, (ne) => {
      n(a) && n(a).state !== "idle" && ne(S);
    });
  }
  var R = m(_, 2), O = f(R), z = f(O), A = f(z), N = m(z, 2);
  {
    var K = (ne) => {
      var _e = lg(), be = f(_e);
      q(() => D(be, n(o))), x(ne, _e);
    };
    J(N, (ne) => {
      n(o) && ne(K);
    });
  }
  var H = m(N, 2), C = f(H);
  {
    var G = (ne) => {
      var _e = ln();
      q(() => D(_e, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(ne, _e);
    }, Y = (ne) => {
      var _e = ln("The grid now matches your rules.");
      x(ne, _e);
    }, re = (ne) => {
      var _e = ln("This can take a few minutes. You can close this and it carries on.");
      x(ne, _e);
    };
    J(C, (ne) => {
      n(a)?.state === "failed" ? ne(G) : n(a)?.state === "done" ? ne(Y, 1) : n(i) && ne(re, 2);
    });
  }
  var ue = m(H, 2);
  {
    var Pe = (ne) => {
      var _e = ig(), be = f(_e);
      q(() => D(be, n(a).error)), x(ne, _e);
    };
    J(ue, (ne) => {
      n(a)?.state === "failed" && ne(Pe);
    });
  }
  var se = m(ue, 2);
  dt(se, 21, () => n(a)?.steps ?? [], Jn, (ne, _e) => {
    var be = hg(), Se = f(be), Te = f(Se), we = f(Te);
    {
      var $e = (Ce) => {
        var Ne = cg();
        x(Ce, Ne);
      }, Ae = (Ce) => {
        var Ne = ug();
        x(Ce, Ne);
      }, Oe = (Ce) => {
        var Ne = dg();
        q(() => ie(Ne, "r", n(_e).state === "running" ? 4 : 2)), x(Ce, Ne);
      };
      J(we, (Ce) => {
        n(_e).state === "done" ? Ce($e) : n(_e).state === "failed" ? Ce(Ae, 1) : Ce(Oe, -1);
      });
    }
    var ee = m(Se, 2), Ee = f(ee), Ye = m(Ee), Je = f(Ye), Ge = m(ee, 2), Ie = f(Ge), Qe = m(Ge, 2);
    {
      var xe = (Ce) => {
        var Ne = fg(), tt = m(f(Ne), 2), Ue = f(tt);
        q(
          (He) => {
            Ne.open = n(_e).state === "failed", D(Ue, He);
          },
          [() => n(_e).log.join(`
`)]
        ), x(Ce, Ne);
      };
      J(Qe, (Ce) => {
        n(_e).log.length && Ce(xe);
      });
    }
    q(() => {
      qe(be, 1, Qo(n(_e).state), "svelte-1xjbga"), D(Ee, r[n(_e).name] ?? n(_e).name), D(Je, `, ${n(_e).state ?? ""}`), D(Ie, n(_e).seconds === null ? "" : n(_e).seconds + " s");
    }), x(ne, be);
  });
  var he = m(se, 2);
  {
    var Z = (ne) => {
      var _e = vg(), be = m(f(_e), 6), Se = f(be);
      q(() => D(Se, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(ne, _e);
    };
    J(he, (ne) => {
      n(u) && ne(Z);
    });
  }
  var Le = m(he, 2), ge = f(Le), ce = f(ge), ke = m(ge, 2);
  Li(ke), pn(R, (ne) => y(l, ne), () => n(l)), q(() => {
    w.disabled = n(i), D(g, n(i) ? "Applying…" : "Apply to grid"), D(A, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), D(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), X("click", w, h), It("close", R, () => y(s, !1)), X("click", R, (ne) => ne.target === n(l) && y(s, !1)), X("click", ke, () => y(s, !1)), x(e, v), St();
}
Ot(["click"]);
var mg = /* @__PURE__ */ P('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ql = /* @__PURE__ */ P("<option> </option>"), _g = /* @__PURE__ */ P('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), bg = /* @__PURE__ */ P('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function wg(e, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ F(() => r() ? c[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ F(() => {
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
  var g = Yn(), k = Ve(g);
  {
    var S = (O) => {
      var z = mg(), A = f(z), N = f(A), K = m(A, 2);
      q((H) => D(N, `Showing ${H ?? ""}.`), [() => Fs(r()).toLowerCase()]), X("click", K, function(...H) {
        t.onclear?.apply(this, H);
      }), x(O, z);
    }, R = (O) => {
      var z = bg(), A = f(z), N = f(A), K = f(N);
      K.value = K.__value = "exclude";
      var H = m(K);
      H.value = H.__value = "include";
      var C;
      _s(N);
      var G = m(N, 2);
      dt(G, 21, () => l, Jn, (Ae, Oe) => {
        var ee = Ql(), Ee = f(ee), Ye = {};
        q(() => {
          D(Ee, i[n(Oe)]), Ye !== (Ye = n(Oe)) && (ee.value = (ee.__value = n(Oe)) ?? "");
        }), x(Ae, ee);
      });
      var Y;
      _s(G);
      var re = m(G, 2);
      dt(re, 21, () => n(p), Jn, (Ae, Oe) => {
        var ee = Ql(), Ee = f(ee), Ye = {};
        q(() => {
          D(Ee, u[n(Oe)]), Ye !== (Ye = n(Oe)) && (ee.value = (ee.__value = n(Oe)) ?? "");
        }), x(Ae, ee);
      });
      var ue;
      _s(re);
      var Pe = m(re, 2);
      {
        var se = (Ae) => {
          var Oe = _g();
          q(() => Or(Oe, r().value ?? "")), X("input", Oe, (ee) => w("value", ee.currentTarget.value)), x(Ae, Oe);
        };
        J(Pe, (Ae) => {
          n(h) && Ae(se);
        });
      }
      var he = m(Pe, 2), Z = f(he);
      Z.value = Z.__value = "end";
      var Le = m(Z);
      Le.value = Le.__value = "0";
      var ge;
      _s(he);
      var ce = m(A, 2), ke = f(ce), ne = f(ke), _e = f(ne), be = m(ne, 2), Se = f(be), Te = m(ke, 2), we = f(Te), $e = m(Te, 2);
      q(
        (Ae, Oe, ee) => {
          C !== (C = r().decision ?? "exclude") && (N.value = (N.__value = r().decision ?? "exclude") ?? "", Ja(N, r().decision ?? "exclude")), Y !== (Y = r().column) && (G.value = (G.__value = r().column) ?? "", Ja(G, r().column)), ue !== (ue = r().op) && (re.value = (re.__value = r().op) ?? "", Ja(re, r().op)), ge !== (ge = Ae) && (he.value = (he.__value = Ae) ?? "", Ja(he, Ae)), D(_e, n(_)), ie(be, "title", Oe), D(Se, ee), Te.disabled = a(), D(we, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Gh(r()),
          () => Fs(r())
        ]
      ), X("change", N, (Ae) => w("decision", Ae.currentTarget.value)), X("change", G, (Ae) => w("column", Ae.currentTarget.value)), X("change", re, (Ae) => w("op", Ae.currentTarget.value)), X("change", he, (Ae) => w("at", Ae.currentTarget.value)), X("click", Te, function(...Ae) {
        t.onconfirm?.apply(this, Ae);
      }), X("click", $e, function(...Ae) {
        t.onclear?.apply(this, Ae);
      }), x(O, z);
    };
    J(k, (O) => {
      r() && t.screen.rule === !1 ? O(S) : r() && O(R, 1);
    });
  }
  x(e, g), St();
}
Ot(["click", "change", "input"]);
var yg = /* @__PURE__ */ P('<span class="svelte-aof9c2"> </span>'), xg = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), kg = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Sg = /* @__PURE__ */ P('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Mg(e, t) {
  kt(t, !0);
  let r = Q(t, "rules", 19, () => []), a = Q(t, "unmatched", 3, null), s = Q(t, "busy", 3, !1);
  var o = Sg(), l = f(o), c = m(f(l));
  {
    var i = (w) => {
      var g = yg(), k = f(g);
      q(() => D(k, r().length)), x(w, g);
    };
    J(c, (w) => {
      r().length && w(i);
    });
  }
  var u = m(l, 2), d = f(u), p = m(u, 2), h = f(p);
  dt(h, 19, r, (w) => w.id, (w, g, k) => {
    var S = xg(), R = f(S), O = f(R), z = m(R, 2), A = f(z), N = m(z, 2);
    let K;
    var H = f(N), C = m(N, 2), G = f(C), Y = m(C, 2), re = f(Y), ue = m(re, 2), Pe = m(ue, 2);
    q(
      (se, he, Z) => {
        D(O, n(k) + 1), ie(z, "title", n(g).predicate), D(A, se), K = qe(N, 1, "dec svelte-aof9c2", null, K, { exclude: n(g).decision === "exclude" }), D(H, n(g).decision === "exclude" ? "Exclude" : "Keep"), D(G, `${he ?? ""} files · ${Z ?? ""}`), re.disabled = s() || n(k) === 0, ie(re, "aria-label", `Move rule ${n(k) + 1} up`), ue.disabled = s() || n(k) === r().length - 1, ie(ue, "aria-label", `Move rule ${n(k) + 1} down`), Pe.disabled = s(), ie(Pe, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Fs(n(g).term),
        () => ut(n(g).paths),
        () => On(n(g).bytes)
      ]
    ), X("click", re, () => t.onmove(n(g), n(k) - 1)), X("click", ue, () => t.onmove(n(g), n(k) + 1)), X("click", Pe, () => t.ondelete(n(g))), x(w, S);
  });
  var v = m(h, 2);
  {
    var _ = (w) => {
      var g = kg(), k = m(f(g), 6), S = f(k);
      q((R, O) => D(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => ut(a().paths),
        () => On(a().bytes)
      ]), x(w, g);
    };
    J(v, (w) => {
      a() && w(_);
    });
  }
  q(() => D(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), St();
}
Ot(["click"]);
function qs(e) {
  return e.k ?? e.s;
}
function ga(e) {
  const t = e.m ?? [e];
  return {
    key: qs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Eg(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Tg(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Tg(e, t) {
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
function Ag(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Rg(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Fc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Fc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function zg(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Rg(e) + `
` + r;
}
function Pg() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, p, h = null, v = !1, _ = ar) {
      (!(u === a && d === s && h === o && v === l && _ === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = v, c = _), e = i, !(a <= 0) && (r = qo(t, e, r, a, p, s, o, l, c));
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
    step: (i, u, d, p) => Cg({ rows: t, items: e, width: a, look: s }, i, u, d, p)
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
function Cg({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = Dc(e, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, g(e[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, g(e[d].top + l));
  else return null;
  const h = Br(e[d], t, r, a)[s - e[d].from], v = c ?? h.x + h.w / 2;
  if (p < 0 || p >= e.length) return { at: s, goal: v };
  const _ = (k) => Math.max(k.x - v, v - k.x - k.w, 0);
  return { at: Br(e[p], t, r, a).reduce(
    (k, S) => _(S) < _(k) ? S : k
  ).index, goal: v };
  function g(k) {
    return xn(e, k, k)[0];
  }
}
function Lg(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: g }, k) => {
    if (!w) return;
    const S = w.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: w, top: g, end: Math.max(g, Math.min(t, e[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const p = d ? s.find((w) => w.year === a) ?? s[0] : null, h = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let v = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((w) => {
    const g = { year: w.year, y: v, tall: u + (w === p ? 12 * i : 0), slots: Array(12).fill(null) }, k = w === p ? i : Math.max(0, u - i) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      g.slots[O] = { ...S, y: v + i + O * k, tall: k };
    }
    return v += g.tall, g;
  }), pitch: i, named: d, newest: l };
}
function vo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Og = /* @__PURE__ */ P("<b> </b>"), Ng = /* @__PURE__ */ P("<div><span> </span> <!></div>"), Ig = /* @__PURE__ */ P('<div role="presentation" aria-hidden="true"></div>');
function Fg(e, t) {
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
  const p = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ F(() => Lg(r(), n(p), n(l), n(d))), v = /* @__PURE__ */ F(() => n(h).rungs), _ = /* @__PURE__ */ F(() => n(c) === null || !n(v).length ? null : vo(n(h), n(c))), w = /* @__PURE__ */ F(() => {
    const G = Array.from({ length: 12 }, (Y, re) => Wd(`2001-${String(re + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? G.reverse() : G;
  });
  Lt(() => {
    const G = n(o)?.slice(0, 4);
    if (n(i) || !G) return;
    const Y = setTimeout(() => y(d, G, !0), s);
    return () => clearTimeout(Y);
  });
  let g = null;
  Lt(() => {
    a() || !r().length || (g = null, $t(S));
  });
  function k({ day: G, top: Y }) {
    window.scrollTo(0, Y), g = { day: G, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const G = g ? g.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, G, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Lt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), gn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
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
  var K = Ig();
  let H, C;
  dt(K, 21, () => r().length > 1 ? n(v) : [], (G) => G.year, (G, Y) => {
    const re = /* @__PURE__ */ F(() => n(o)?.startsWith(n(Y).year));
    var ue = Ng();
    let Pe, se;
    var he = f(ue);
    let Z;
    var Le = f(he), ge = m(he, 2);
    dt(ge, 17, () => n(Y).slots, Jn, (ce, ke, ne) => {
      var _e = Og();
      let be;
      Nt(_e, "", {}, { "--slot": ne + 1 });
      var Se = f(_e);
      q(
        (Te) => {
          be = qe(_e, 1, "svelte-13u5rpl", null, be, Te), D(Se, n(ke) ? n(w)[ne] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n(re) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(_)?.day
          })
        ]
      ), x(ce, _e);
    }), q(
      (ce, ke) => {
        Pe = qe(ue, 1, "rung svelte-13u5rpl", null, Pe, { open: n(h).named && n(Y).year === n(d) }), se = Nt(ue, "", se, { "--y": `${n(Y).y ?? ""}px` }), Z = qe(he, 1, "svelte-13u5rpl", null, Z, ce), D(Le, ke);
      },
      [
        () => ({
          here: n(re),
          aim: n(_)?.day.startsWith(n(Y).year)
        }),
        () => n(Y).year.slice(2)
      ]
    ), x(G, ue);
  }), q(() => {
    H = qe(K, 1, "edge svelte-13u5rpl", null, H, { using: n(u) }), ie(K, "hidden", a()), C = Nt(K, "", C, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), It("pointerenter", K, () => y(u, !0)), X("pointerdown", K, O), X("pointermove", K, z), X("pointerup", K, A), It("pointercancel", K, A), It("pointerleave", K, N), jr(K, "clientHeight", (G) => y(l, G)), x(e, K), St();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const Dg = 1.35, jg = 1.55, Bg = 1.1, qg = 25, Hg = 15;
function Yg({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? qg : Hg, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, p = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: p };
}
function ei(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = ul.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? jg : Dg));
  return r ? l.find((c) => s(r(c), r(e)) >= Bg) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const ti = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Ug(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Kg({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Wg(e, t, r, a) {
  const s = (w, g) => {
    const k = w.rows[g];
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
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Vg(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), p = [], h = ({ x: w, w: g }) => w + g <= 0 || w >= e.width, v = (w, [g, k]) => w.top + w.height >= g && w.top <= k;
  for (const [w, g] of u) {
    if (!v(e.rows[w], r) && !v(t.rows[g], a)) continue;
    const k = s(e, w), S = s(t, g), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), z = (A, N) => A[N - A[0].index];
    for (const A of k) {
      const { index: N } = A, K = N >= R && N <= O, H = N < R ? R : O, C = K ? z(S, N) : ni(A, z(k, H), z(S, H));
      p.push({ index: N, a: A, b: C, only: K ? 0 : -1, fade: K || h(C) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: N } = A;
      if (N >= R && N <= O) continue;
      const K = N < R ? R : O, H = ni(A, z(S, K), z(k, K));
      p.push({ index: N, a: H, b: A, only: 1, fade: h(H) ? 0 : 1 });
    }
  }
  const _ = (w, g, k, S, R) => {
    const [O, z] = Hs(w.rows, c, i);
    for (let A = O; A <= z; A++) {
      if (S.has(A) || !v(w.rows[A], k)) continue;
      const N = Xg(w, g, S, A);
      for (const K of s(w, A)) {
        const H = N(K);
        p.push({ index: K.index, a: R < 0 ? K : H, b: R < 0 ? H : K, only: R, fade: R });
      }
    }
  };
  return _(e, t, r, u, -1), _(t, e, a, d, 1), p;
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
function Gg(e, t, r) {
  let [a] = Hs(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Vg(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = Hs(e, r, a), [i, u] = Hs(t, r, a), d = [];
  for (let v = l, _ = i; v <= c && _ <= u; ) {
    const w = Math.min(e[v].to, t[_].to) - Math.max(e[v].from, t[_].from), g = Math.abs(e[v].top + e[v].height / 2 - s);
    w > 0 && d.push({ i: v, j: _, worth: w / (1 + 2 * g / o) }), e[v].to < t[_].to ? v++ : _++;
  }
  d.sort((v, _) => _.worth - v.worth);
  const p = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: v, j: _ } of d)
    p.has(v) || h.has(_) || (p.set(v, _), h.set(_, v));
  return { ofA: p, ofB: h };
}
function ni(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Xg(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let v = a + h; e.rows[v] && Math.abs(v - a) < 12; v += h)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, p = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({ ...h, y: h.y + p - c, top: h.top + p - c });
}
const Jr = 256, ri = Jr * Jr / 2, ma = 256, Zg = 128, Jg = 64, ai = 2, Qg = 2, $g = 5e3, e1 = 8, t1 = 16, n1 = 4, r1 = 5, si = 1, oi = [4, 4, 4, 4, 3, 2], po = 21, a1 = {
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
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), h = [];
  let v = 0, _ = !1, w = !1;
  a.useProgram(o);
  const g = (xe) => a.getUniformLocation(o, xe), k = g("size"), S = g("from"), R = g("to"), O = g("turn"), z = g("spread"), A = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, A);
  for (const xe of oi.keys())
    a.enableVertexAttribArray(xe), a.vertexAttribDivisor(xe, 1);
  a.enable(a.BLEND);
  const N = [];
  let K = 0, H = !1, C = 0, G = 0;
  function Y() {
    for (; !w && !_ && !H && K < ai && K + N.length < ai + Qg; ) {
      const xe = t.next(Jg);
      if (!xe.length) break;
      for (const Ce of xe) d.add(Ce);
      ue(xe);
    }
    w || K || N.length || (p.size && !_ && !G && C < e1 && (G = setTimeout(re, $g * 2 ** Math.min(C++, 4))), t.idle());
  }
  function re() {
    clearTimeout(G), G = 0, H = !1;
    for (const xe of p) d.delete(xe);
    p.clear(), Y();
  }
  async function ue(xe) {
    K++;
    try {
      const Ce = await fetch("/g?s=" + xe.join("."));
      if (!Ce.ok) throw new Error(String(Ce.status));
      const Ne = new Uint8Array(await Ce.arrayBuffer()), tt = xe.filter((Ue, He) => Ne[He] === 1);
      tt.length && (N.push({ hashes: tt, data: Ne.subarray(xe.length) }), C = 0), xe.forEach((Ue, He) => Ne[He] === 1 || p.add(Ue));
    } catch {
      for (const Ce of xe) p.add(Ce);
      H = !0;
    }
    K--, !w && (N.length && he(), Y());
  }
  const Pe = [];
  let se = 0;
  function he() {
    !se && !w && (se = requestAnimationFrame(Z));
  }
  function Z() {
    if (se = 0, w) return;
    for (; Pe.length && a.getSyncParameter(Pe[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Pe.shift());
    const xe = performance.now() + 2;
    let Ce = !1;
    for (; N.length && !_ && Pe.length < n1 && performance.now() < xe; ) {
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
        u.set(He, v++), be.has(He) && (Se = !0);
      Ne.data = Ne.data.subarray(Ue * ri), Ne.hashes.length || N.shift(), Pe.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ce = !0;
    }
    _ && (N.length = 0), Ce && t.arrived(), N.length && he(), Y();
  }
  function Le() {
    if (h.length >= Zg)
      return _ = !0, !1;
    const xe = a.createTexture();
    return a.bindTexture(c, xe), a.texStorage3D(c, 1, l, Jr, Jr, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(xe), _ = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(xe), !0);
  }
  let ge = 0, ce = 0, ke = 0, ne = 0, _e = !0;
  const be = /* @__PURE__ */ new Set();
  let Se = !1, Te = "";
  function we() {
    const xe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (xe === Te && !_e) return !1;
    Te = xe;
    const { rim: Ce, ink: Ne, drops: tt, shine: Ue, dim: He } = a1[Te];
    return a.uniform1f(g("px"), ne), a.uniform4fv(g("rim"), Ce), a.uniform3fv(g("shadow"), Ne), a.uniform3fv(g("drops"), tt), a.uniform1f(g("shine"), Ue), a.uniform1f(g("dim"), He), !0;
  }
  function $e(xe, Ce, Ne) {
    Ce === ce && xe === ke && Ne === ne || (ce = Ce, ke = xe, ne = Ne, r.width = Math.round(xe * Ne), r.height = Math.round(Ce * Ne), r.style.width = xe + "px", r.style.height = Ce + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), _e = !0);
  }
  function Ae({ rows: xe, items: Ce, width: Ne, look: tt, top: Ue, upward: He, vh: st, whole: Et, between: mt }) {
    if (w || Ne <= 0) return;
    const vt = window.devicePixelRatio || 1, ot = Math.min(st * r1, Math.ceil(Et), Math.floor(i / vt));
    if (r.hidden = ot <= 0, r.hidden) return;
    $e(Ne, ot, vt), we() && (_e = !0);
    const Tt = i1(Ue, st, ce, Et, He), ct = Ue - ge < st * (He ? 2 : 0.25) && ge > 0 || ge + ce - Ue - st < st * (He ? 0.25 : 2) && ge + ce < Et;
    if (!_e && (!ct || Tt === ge)) return;
    _e = !1, ge = Tt, r.style.transform = "translateY(" + ge + "px)", be.clear(), Se = !1;
    const B = [], T = mt(ge, ge + ce);
    for (let ve = T ? T[0] : 0; T && ve <= T[1]; ve++) {
      const { top: Me, height: je } = xe[ve];
      for (const { index: Fe, x: I, w: j, dy: te } of Br(xe[ve], Ce, Ne, tt)) {
        const me = { x: I, y: Me + te, w: j, h: je - te };
        B.push({ index: Fe, a: me, b: me, fade: 0 });
      }
    }
    const W = Oe(B, Ce, tt, ge, ge);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, A), a.bufferData(a.ARRAY_BUFFER, W.data, a.STREAM_DRAW), ee(W);
  }
  function Oe(xe, Ce, Ne, tt, Ue) {
    const He = ne, st = [[], []];
    let Et = 0;
    const mt = (ct, B, T, W, ve, Me, je) => {
      let Fe = u.get(ct.s);
      Fe === void 0 && (be.add(ct.s), Fe = u.get(B.s), ct = B);
      const I = Fe === void 0 ? 0 : Math.floor(Fe / ma), [j, te] = li(ct, W.w, W.h), [me, de] = W === ve ? [j, te] : li(ct, ve.w, ve.h), ae = st[je ? 0 : 1][Math.max(0, Me)] ??= /* @__PURE__ */ new Map();
      let pe = ae.get(I);
      pe || ae.set(I, pe = []), pe.push(
        W.x * He,
        (W.y - tt) * He,
        W.w * He,
        W.h * He,
        ve.x * He,
        (ve.y - Ue) * He,
        ve.w * He,
        ve.h * He,
        j,
        te,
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
        Math.min(ve.shown ?? ve.h, ve.h) * He
      ), Et++;
    };
    for (const { index: ct, a: B, b: T, fade: W } of xe) {
      const ve = Ce[ct], Me = u.has(ve.s) ? [0, 0, 0] : t.colour(ve);
      if (!Me) {
        be.add(ve.s);
        continue;
      }
      const je = Ho(Ne, ve);
      if (mt(ve, ve, Me, B, T, je.length ? 0 : -1, W), !je.length) continue;
      const Fe = ii(Ne, je.length, B), I = B === T ? Fe : ii(Ne, je.length, T);
      je.forEach((j, te) => mt(j, ve, Me, Fe[te], I[te], te + 1, W));
    }
    for (const ct of st) ct.reverse();
    const vt = new Float32Array(Et * po);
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
  function ee({ passes: xe }) {
    let Ce = 0;
    for (const Ne of xe)
      for (const tt of Ne) {
        Ne.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, s1 * ne), Ee(Ce, tt.reduce((Ue, { floats: He }) => Ue + He, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, 0);
        for (const { texture: Ue, floats: He } of tt)
          a.bindTexture(c, h[Ue] ?? null), Ee(Ce, He), Ce += He;
      }
  }
  function Ee(xe, Ce) {
    let Ne = xe * 4;
    oi.forEach((tt, Ue) => {
      a.vertexAttribPointer(Ue, tt, a.FLOAT, !1, po * 4, Ne), Ne += tt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ce / po);
  }
  const Ye = a.createBuffer();
  let Je = null;
  function Ge(xe, Ce, Ne, { width: tt, top: Ue, vh: He }) {
    if (w) return;
    const st = window.devicePixelRatio || 1;
    r.hidden = !1, $e(tt, Math.max(ce, He), st), (Ue < ge || Ue + He > ge + ce) && (ge = Ue < ge ? Ue : Ue + He - ce, r.style.transform = "translateY(" + ge + "px)"), we(), _e = !0, a.bindBuffer(a.ARRAY_BUFFER, Ye), (Je?.near !== xe.near || Se) && (be.clear(), Se = !1, Je = { near: xe.near, set: Oe(xe.near, xe.items, xe.look, ...xe.down) }, a.bufferData(a.ARRAY_BUFFER, Je.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Ce[0] + Ue - ge) * st), a.uniform1f(R, (Ce[1] + Ue - ge) * st), a.uniform1f(O, Ne), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ge + ce - Ue - He) * st), r.width, Math.ceil(He * st) + 1), ee(Je.set), a.disable(a.SCISSOR_TEST);
  }
  function Ie() {
    Je = null, a.uniform1f(S, 0), a.uniform1f(O, 0), _e = !0;
  }
  function Qe() {
    w = !0, clearTimeout(G), cancelAnimationFrame(se), N.length = 0, u.clear(), r.remove();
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
      C = 0, H ? re() : Y();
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
const ci = 2500, d1 = 6e4, ui = 2, f1 = 200, di = 0.5, h1 = 2, v1 = 2, p1 = 3e3, g1 = 4, fi = 1, go = 2, hi = 4, m1 = 3e7, mo = 1.2, _o = 110, _1 = 40, b1 = 2200, vi = 120, w1 = 450, y1 = 4, En = /* @__PURE__ */ new WeakMap();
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
  let d = null, p = 0, h = r.look ?? "plain", v = r.order ?? null, _ = r.beside ?? !1, w = r.tall ?? ar, g = ka(w), k = 0, S = null, R = null, O = null, z = null, A = !1, N = !1, K = 0, H = 0, C = 0, G = r.onState || (() => {
  }), Y = !0, re = 0, ue = !1, Pe = !1, se = !1;
  function he(b) {
    if (K <= 0) return;
    const E = s.length, L = ye ? ye.began : g;
    if (p = qo(s, a, p, K, b, h, v, _, L), s.length > E) {
      const U = s[s.length - 1];
      k = U.top + U.height + Yt;
      for (const V of s.slice(E)) o.push(...co(V, a, K, h));
    }
    Le();
  }
  function Z() {
    if (R === null || A || K <= 0 || p >= R) return 0;
    const b = s.length ? p / s.length : Math.max(1, K / g), E = s.length ? k / s.length : g + Yt, L = Math.round((R - p) / b * E);
    return Math.max(0, Math.min(L, m1 - k));
  }
  function Le() {
    e.style.height = k + Z() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function ge() {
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
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => E.classList.add("loaded")), U.addEventListener("error", () => E.classList.add("missing")), L.appendChild(U), E.appendChild(L), En.set(E, { img: U, photo: L, cards: [], frames: [], sharp: null, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(E), E;
  }
  function ke(b, E, L = !1) {
    const U = En.get(E);
    for (const V of [U.img, ...U.cards.map((fe) => fe.firstChild)])
      V.complete || V.removeAttribute("src");
    if (Oe(U), U.asked = !1, E.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(b), U.kept = L && !E.contains(document.activeElement), U.kept) {
      i.push(E);
      return;
    }
    E.remove(), c.push(E);
  }
  function ne(b) {
    const E = En.get(b);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((U) => U.firstChild.complete) && b.classList.add("dealt");
  }
  function _e(b, E) {
    const L = En.get(b);
    for (; L.cards.length < E; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        U.classList.add("in"), ne(b);
      }), V.addEventListener("error", () => ne(b)), U.appendChild(V), b.insertBefore(U, b.firstChild), U.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(U);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function be(b, E, L, U, V) {
    const fe = En.get(b);
    L.length && _e(b, L.length), b.classList.remove("dealt"), fe.frames = L, fe.w = U, fe.h = V;
    for (const Re of fe.cards)
      Re.hidden || (Re.hidden = !0, Re.className = "print");
    fe.tally && (fe.tally.firstChild.data = String(E.n));
  }
  function Se(b, E) {
    const L = Lc(h, b.frames.length, b.w, b.h);
    b.frames.forEach((U, V) => {
      const fe = b.cards[V];
      fe.dataset.id = String(U.id), fe.className = E ? "print" : "print prompt", fe.style.setProperty("--rest", ee(L[V].rest)), fe.style.setProperty("--open", ee(L[V].open)), fe.hidden = !1, fe.firstChild.src = "/t/" + U.s + ".webp";
    });
  }
  const Te = /* @__PURE__ */ new Set();
  let we = 0;
  function $e(b = ge()) {
    if (!r.sharp || !Y || ye || Ie >= mo) return;
    const E = window.innerHeight, L = [];
    for (const [U, V] of l) {
      const fe = En.get(V), Re = a[U];
      if (!fe.sharp && (Te.has(Re.s) || !pv(Re, fe.w, fe.h, devicePixelRatio))) continue;
      const nt = Math.abs(fe.y + fe.h / 2 - b - E / 2) - fe.h / 2;
      fe.sharp && nt > E * 1.5 ? Oe(fe) : !fe.sharp && nt < E && L.push({ el: V, item: Re, away: nt });
    }
    L.sort((U, V) => U.away - V.away);
    for (const { el: U, item: V } of L.slice(0, y1 - we)) Ae(En.get(U), V.s);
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
  const ee = ({ y: b, s: E }) => `translateY(${b.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Ee = 0;
  function Ye(b = ge()) {
    if (clearTimeout(Ee), Ee = 0, h === "plain" || !Y) return;
    const E = window.innerHeight, L = b - E / 2, U = xn(s, L, L + E * 2);
    if (U)
      for (let V = s[U[0]].from; V < s[U[1]].to; V++) {
        const fe = En.get(l.get(V));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const Re = l.get(V).classList.contains("backed");
        Se(fe, Ie === 0 && !fe.kept && !Re && ct.has(V));
      }
  }
  let Je = 0, Ge = 0, Ie = 0;
  function Qe(b) {
    Ie < mo ? (Ye(b), $e(b)) : (clearTimeout(Ee), Ee = setTimeout(() => {
      Ie = 0, Ye(), $e();
    }, _o));
  }
  function xe(b, E, L, U, V, fe) {
    let Re = l.get(b);
    const nt = a[b];
    if (!Re) {
      const rt = Ho(h, nt);
      Re = ce(rt.length > 0), Re.dataset.index = String(b);
      const it = En.get(Re).img;
      be(Re, nt, rt, U, V), it.fetchPriority = fe ? "high" : "low", Re.classList.remove("loaded", "missing"), it.src = "/t/" + nt.s + ".webp";
      const Dt = d?.has(nt.s) ?? !1;
      Re.classList.toggle("backed", Dt), Dt || u.push(b), r.fill && r.fill(Re, nt), Re.isConnected || e.appendChild(Re), l.set(b, Re);
    }
    En.get(Re).y = L, Re.style.width = U + "px", Re.style.height = V + "px", Re.style.transform = "translate(" + E + "px," + L + "px)";
  }
  function Ce(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function Ne(b, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (En.get(b).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function tt() {
    C = 0;
    const b = performance.now() + g1, E = [];
    for (const U of u) {
      const V = l.get(U);
      V && !V.classList.contains("loaded") && E.push(U);
    }
    E.sort((U, V) => Number(ct.has(V)) - Number(ct.has(U)));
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
    const L = o.length ? xn(o, b - E, b + E * 2) : null, U = L ? L.join() : "";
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
  const ct = /* @__PURE__ */ new Set();
  let B = 0, T = 0;
  function W(b, E, L) {
    cancelAnimationFrame(B), B = 0;
    const U = L || !d ? 1 / 0 : performance.now() + v1, V = s[b[0]].from, fe = s[b[1]].to, Re = [];
    for (const Rt of l.keys()) (Rt < V || Rt >= fe) && Re.push(Rt);
    const nt = [];
    for (let Rt = b[0]; Rt <= b[1]; Rt++) nt.push(Rt);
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
        ve(rn, it(rn));
      }
    }
    for (const Rt of i) Rt.remove();
    for (c.push(...i.splice(0)); Re.length && !(In ||= performance.now() > U); ) {
      const Rt = Re.pop();
      ke(Rt, l.get(Rt));
    }
    In && (B = requestAnimationFrame(() => Me())), u.length && !C && (C = requestAnimationFrame(tt));
  }
  function ve(b, E) {
    for (const L of Br(b, a, K, h))
      xe(L.index, L.x, b.top + L.dy, L.w, b.height - L.dy, E);
  }
  function Me(b = !1) {
    if (!Y || ye) return;
    const E = window.innerHeight, L = window.scrollY, U = L - e.offsetTop, V = performance.now();
    if (L !== Je) {
      ue = L > 0 && L < Je;
      const it = Math.max(1, V - Ge);
      Ie += (Math.abs(L - Je) / it - Ie) * (1 - Math.exp(-it / _1)), Je = re = L, Ge = V;
    } else V - Ge >= _o && (Ie = 0);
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
    const fe = je(U, E), Re = fe ? di : ue ? go : fi, nt = fe ? di : ue ? fi : go, rt = xn(s, U - E * Re, U + E * (1 + nt));
    if (rt) {
      if (L !== Tt && (Tt = L, Ze = ue ? Math.max(0, s[rt[0]].from - f1) : s[rt[0]].from), clearTimeout(T), !b && Ie >= mo && fe) {
        clearTimeout(Ee), T = setTimeout(Me, _o);
        return;
      }
      W(rt, U, b), Qe(U);
    }
  }
  function je(b, E) {
    const L = d && xn(s, b, b + E);
    if (!L) return !1;
    const U = s[L[0]].from, V = s[L[1]].to;
    let fe = 0;
    for (let Re = U; Re < V; Re++) d.has(a[Re].s) || fe++;
    return fe <= (V - U) * 0.1;
  }
  function Fe(b = ge()) {
    return K <= 0 || !Y ? !1 : k - (b + window.innerHeight) < ci;
  }
  function I() {
    return r.readAhead && Y && K > 0 && !A && a.length < d1;
  }
  function j() {
    I() ? de(!0) : d ? d.load() : te();
  }
  function te() {
    for (let b = 0; b < ui; b++) wt();
  }
  let me = Promise.resolve();
  function de(b = !1) {
    return N || A || se || (N = !0, me = pe(b)), me;
  }
  function ae(b) {
    typeof b.stacks == "number" ? (R = b.stacks, O = typeof b.total == "number" ? b.total : null, z = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function pe(b) {
    const E = H;
    let L = !1;
    G({ loading: !b, count: a.length, exhausted: A, total: R, tiles: O, stacked: z });
    try {
      do {
        const U = await r.fetchPage(S);
        if (E !== H) return;
        for (const V of U.photos) a.push(V);
        S = U.next, A = S === null, ae(U), he(A), d?.spoil(), Me(), d?.load(), G({ loading: !b, count: a.length, exhausted: A, total: R, tiles: O, stacked: z });
      } while (!A && Fe());
    } catch (U) {
      L = !0, E === H && G({ error: String(U) });
    } finally {
      E === H && (N = !1, G({ loading: !1, count: a.length, exhausted: A, total: R, tiles: O, stacked: z }), L || j());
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
    const E = /* @__PURE__ */ new Set(), L = ({ s: fe }) => !E.has(fe) && !d.asked(fe), U = (fe) => L(fe) ? fe.s : null, V = (fe) => Ho(h, fe).find(L)?.s;
    for (const fe of [U, V])
      for (let Re; E.size < b && (Re = at(fe)); ) E.add(Re);
    return [...E];
  }
  async function wt() {
    if (!r.readAhead || Xe >= ui) return;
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
    Y && (re = window.scrollY, !Mt && (Mt = requestAnimationFrame(() => {
      Mt = 0;
      const b = ge();
      Me(), _t && Pr(), Fe(b) && de();
    })));
  }
  let At = null;
  function Xt() {
    const b = xn(s, ge(), ge() + window.innerHeight), E = [];
    if (b)
      for (const L of s.slice(b[0], b[1] + 1))
        for (let U = L.from; U < L.to; U++)
          E.push({ id: a[U].id, at: U, offset: L.top - ge() });
    return E;
  }
  function mn() {
    if (At?.y === window.scrollY) return [At.anchor];
    const b = Xt(), E = b.filter((L) => L.offset >= e.offsetTop);
    return E.length ? E : b;
  }
  function Pt(b, E = null) {
    _n(), qt = null;
    const L = E ?? Xt();
    for (const [Re, nt] of Array.from(l)) ke(Re, nt);
    s.length = 0, vt(), u.length = 0, p = 0, k = 0, d?.spoil();
    const U = L.find((Re) => Re.offset >= e.offsetTop) ?? L[0];
    let V = At && At.y === window.scrollY ? At.anchor : U;
    if (b) {
      b();
      const Re = new Map(a.flatMap((rt, it) => (rt.m ?? [rt]).map((Dt) => [Dt.id, it]))), nt = L.filter((rt) => Re.has(rt.id)).map((rt) => ({ ...rt, at: Re.get(rt.id), by: Math.abs(Re.get(rt.id) - rt.at) }));
      V = nt.reduce((rt, it) => it.by < rt.by ? it : rt, nt[0]);
    }
    he(A);
    const fe = V && s.find((Re) => Re.to > V.at);
    fe && window.scrollY > 0 ? (window.scrollTo(0, fe.top + e.offsetTop - V.offset), At = { anchor: V, y: window.scrollY }) : At = null, Me(!0), r.laid?.(), Fe() && de();
  }
  let ye = null, qt = null;
  const jt = () => Y && d !== null && je(ge(), window.innerHeight);
  function le(b, E) {
    const L = b.rows.find((U) => U.to > E.at) ?? b.rows[b.rows.length - 1];
    return b.middle = E.at < 0 ? 0 : L.top + L.height / 2, b;
  }
  function Be(b) {
    const E = -Zt(b), L = xn(b.rows, E, E + window.innerHeight) ?? [0, 0], { from: U } = b.rows[L[0]], { to: V } = b.rows[L[1]];
    return (fe) => Gg(We(fe).rows, U, V);
  }
  function We(b) {
    let E = ye.views.get(b);
    if (E) return E;
    E = b === ye.began ? { rows: s, packed: p } : { rows: [] }, E.packed ??= qo(E.rows, a, 0, K, A, h, v, _, b);
    const L = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: b, items: a, width: K, look: h, whole: L.top + L.height + Yt }), ye.views.set(b, le(E, ye.anchor)), E;
  }
  function pt() {
    const b = window.scrollY;
    if (!ye && qt?.y === b) return qt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [L] = xn(s, ge() + E, ge() + E), U = (fe) => Math.abs(fe.x + fe.w / 2 - K / 2), { index: V } = Br(s[L], a, K, h).reduce((fe, Re) => U(Re) < U(fe) ? Re : fe);
    return { at: V, y: s[L].top + s[L].height / 2 - ge() };
  }
  function Wt(b) {
    const E = performance.now();
    if (!ye) {
      const L = pt(), U = e.offsetTop;
      ye = {
        began: g,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: L,
        size: g,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: U,
        foot: document.documentElement.scrollHeight - U - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(zr)
      }, ye.a = We(g), clearTimeout(T), clearTimeout(Ee), cancelAnimationFrame(B);
    }
    ye.dragged = E - ye.since < vi, ye.since = E, w = b, g = ka(b);
  }
  const Zt = (b) => Kg({
    middle: b.middle,
    y: ye.anchor.y,
    whole: b.whole,
    head: ye.head,
    foot: A ? ye.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Gn(b) {
    const E = ye.dragged && b - ye.since < vi;
    let L = E ? w : g;
    if (ye.b && !E) {
      const { a: { size: U }, b: { size: V } } = ye;
      if (L > Math.min(U, V) && L < Math.max(U, V)) {
        const fe = Be(ye.a);
        L = ti(fe(g), fe(U), fe(V)) < 0.5 ? U : V;
      }
    }
    for (Object.assign(ye, Yg(ye, L, Math.min(40, b - ye.then), E), { then: b }); ; ) {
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
    const b = performance.now(), E = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - ye.y) > E) {
      ye.anchor = pt();
      for (const Dt of ye.views.values()) le(Dt, ye.anchor);
      ye.near = ye.ahead = null;
    } else L !== ye.y && (ye.anchor = { ...ye.anchor, y: ye.anchor.y - (L - ye.y) });
    ye.y = L;
    const U = Gn(b), { a: V } = ye, fe = ye.b ?? V, Re = [V, fe].map(Zt), nt = (Dt) => Dt?.a === V && Dt.b === fe && Dt.spans.every(([In, qa], Ur) => -Re[Ur] >= In && E - Re[Ur] <= qa);
    nt(ye.near) ? ye.b && qr(E) : (ye.near = nt(ye.ahead) ? ye.ahead : la(V, fe, E), ye.ahead = null, ia());
    const { near: rt } = ye, it = L - ye.head;
    e.classList.add("zooming"), d.glide(rt, Re.map((Dt, In) => Dt + rt.down[In]), U, { width: K, top: it, vh: E }), fn(Re, U, it), !ye.b && ye.size === g && b - ye.since > w1 ? zn() : ye.frame = requestAnimationFrame(zr);
  }
  function la(b, E, L) {
    const U = L * 0.4, V = [b, E].map(Zt).map((nt) => [-nt - U, L - nt + U]), fe = Wg(b, E, V[0], V[1]), Re = dn(E, 1, fe);
    return b !== E && Re.push(...dn(b, 0, fe)), { a: b, b: E, near: fe, items: a, look: h, down: V.map(([nt]) => nt), spans: V, signs: Re };
  }
  function qr(b) {
    if (ye.ahead) return;
    const { a: E, b: L } = ye, U = L.size > E.size ? 1 / 0 : 0;
    let V = !1;
    const fe = Be(L), Re = ei(L.size, U, (nt) => ye.views.has(nt) ? fe(nt) : V ? U : (V = !0, fe(nt)));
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
  function fn(b, E, L) {
    for (const { el: U, box: V, right: fe, down: Re } of ye.signs) {
      const nt = V.a.top + b[0], rt = V.a.x + (V.b.x - V.a.x) * E + fe, it = nt + (V.b.top + b[1] - nt) * E + Re + L;
      U.style.transform = "translate(" + rt.toFixed(2) + "px," + it.toFixed(2) + "px)", V.only && (U.style.opacity = Ug(V.only, E).toFixed(3));
    }
  }
  function _n() {
    if (ye) {
      cancelAnimationFrame(ye.frame);
      for (const { el: b } of ye.signs) b.remove();
      ye = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function zn() {
    const { a: b, anchor: E } = ye, L = Math.round(ye.head - Zt(b));
    if (_n(), b.rows !== s) {
      for (const [U, V] of Array.from(l)) ke(U, V);
      vt(), u.length = 0, s.length = 0;
      for (const U of b.rows) {
        s.push(U);
        for (const V of co(U, a, K, h)) o.push(V);
      }
      p = b.packed, k = b.whole, he(A);
    }
    if (At = null, !Y) {
      re = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), Je = re = window.scrollY, Ge = performance.now(), Ie = 0, qt = { anchor: E, y: window.scrollY }, Me(), r.laid?.(), Fe() && de();
  }
  function sr() {
    ye && (ye.a = We(g), zn());
  }
  async function Oa() {
    const b = ++H;
    N = !0, G({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const nt = xn(s, ge(), ge() + window.innerHeight * (1 + go));
      return nt ? s[nt[1]].to : 0;
    }, L = [], U = /* @__PURE__ */ new Map(), V = () => {
      if (!se || window.scrollY <= 0) return L.length >= E();
      const nt = mn(), rt = nt.filter((it) => U.has(it.id)).map((it) => U.get(it.id));
      return rt.length * 2 > nt.length && L.length >= Math.max(...rt) + 2 * Xt().length;
    };
    let fe = null, Re = !1;
    try {
      do {
        const rt = await r.fetchPage(fe);
        if (b !== H) return;
        for (const it of rt.photos) {
          if (se) for (const Dt of it.m ?? [it]) U.set(Dt.id, L.length);
          L.push(it);
        }
        fe = rt.next, ae(rt);
      } while (fe !== null && !V());
      const nt = se ? mn() : null;
      se = !1, N = !1, S = fe, A = fe === null, Pt(() => {
        a.length = 0;
        for (const rt of L) a.push(rt);
      }, nt);
    } catch (nt) {
      Re = !0, b === H && G({ error: String(nt) });
    } finally {
      b === H && (Re && (N = !1), G({ loading: !1, count: a.length, exhausted: A, total: R, tiles: O, stacked: z }), Re || j());
    }
  }
  function ca() {
    if (!Y) return;
    const b = e.clientWidth;
    b === K || b <= 0 || (K = b, Pt());
  }
  let Vn = !1, _t = null, Nn = 0, Pn = null, ua = !1;
  function Hr(b, E) {
    const L = e.getBoundingClientRect();
    return { x: b - L.left, y: E - L.top };
  }
  function Na(b) {
    Pn || (Pn = document.createElement("div"), Pn.className = "marquee", e.appendChild(Pn)), Pn.hidden = !1, Pn.style.width = b.right - b.left + "px", Pn.style.height = b.bottom - b.top + "px", Pn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Pr() {
    if (!_t) return;
    const { x: b, y: E } = Hr(_t.cx, _t.cy);
    if (!_t.live) {
      if (Math.abs(b - _t.ax) < hi && Math.abs(E - _t.ay) < hi) return;
      _t.live = !0, r.sweepStart(_t.index === null ? null : a[_t.index], _t.index);
    }
    const L = {
      left: Math.min(_t.ax, b),
      right: Math.max(_t.ax, b),
      top: Math.min(_t.ay, E),
      bottom: Math.max(_t.ay, E)
    };
    Na(L), r.sweepMove(uo(s, a, K, L, h).map((U) => a[U]));
  }
  function Yr(b) {
    if (sr(), ua = !1, !Vn || b.button !== 0 || b.shiftKey) return;
    const { x: E, y: L } = Hr(b.clientX, b.clientY), V = uo(s, a, K, { left: E, top: L, right: E, bottom: L }, h);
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
    _t && (_t.cx = b.clientX, _t.cy = b.clientY, !Nn && (Nn = requestAnimationFrame(() => {
      Nn = 0, Pr();
    })));
  }
  function or(b) {
    if (!_t) return;
    window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), cancelAnimationFrame(Nn), Nn = 0, _t.cx = b.clientX, _t.cy = b.clientY, Pr();
    const E = _t.live;
    _t = null, Pn && (Pn.hidden = !0), E && (ua = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Yr);
  function Ia(b) {
    const E = b.target.closest(".tile");
    if (E || !d) return E;
    const { x: L, y: U } = Hr(b.clientX, b.clientY), [V] = uo(s, a, K, { left: L, top: U, right: L, bottom: U }, h);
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
    const E = En.get(b.target.closest(".tile"));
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
    { rootMargin: "0px 0px " + ci + "px 0px" }
  );
  ja.observe(t);
  let Js = 3, Ba = 0;
  function hs() {
    !r.readAhead || Js-- <= 0 || (d = u1(e, {
      next: (b) => Y ? et(b) : [],
      colour: Ce,
      arrived: () => {
        d.freshen() && Me();
      },
      idle: te,
      lost: () => {
        d = null, _n(), Pt(), j(), Ba = setTimeout(() => {
          hs(), j();
        }, p1);
      }
    }));
  }
  return K = e.clientWidth, de(), hs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, E = !1) {
      H++, _n(), v = b, _ = E, N = !1, se = !1;
      for (const [L, U] of Array.from(l)) ke(L, U);
      a.length = 0, s.length = 0, vt(), u.length = 0, p = 0, k = 0, At = qt = null, S = null, R = null, O = null, z = null, A = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), Me(), de();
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
        h = b, w = E, g = ka(E), v = L, _ = U, K = e.clientWidth, Pt(), j();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== Y && (Y = b, sr(), clearTimeout(Ee), b && (window.scrollTo(0, re), ca(), Me(!0), Pe ? this.refresh() : Fe() ? de() : j()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Pe = !Y, Pe ? Promise.resolve() : (me = Oa(), me);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return se = !0, this.refresh();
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
        if (A) return -1;
        const U = a.length;
        if (await de(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      ye && (sr(), Me(!0));
      const E = l.get(b);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), b1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (sr(); b >= p && !A; ) {
        const V = p;
        if (await de(), p === V) break;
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
      Vn = b;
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
        if (A || U + V.length < fe - Zs) return { from: U, day: L, items: V };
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
      H++, Y = !1, e.removeEventListener("click", fa), e.removeEventListener("pointerover", ds), e.removeEventListener("contextmenu", fs), clearTimeout(Ee), e.removeEventListener("pointerdown", Yr), window.removeEventListener("pointermove", da), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), window.removeEventListener("scroll", zt), Da.disconnect(), ja.disconnect(), clearTimeout(Fa), clearTimeout(T), clearTimeout(Ba), cancelAnimationFrame(B), cancelAnimationFrame(C), _n(), d?.destroy(), cancelAnimationFrame(Nn), Pn?.remove();
    }
  };
}
var M1 = /* @__PURE__ */ P('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function pi(e, t) {
  kt(t, !0);
  let r = Q(t, "key", 3, ""), a = Q(t, "grouped", 3, ""), s = Q(t, "total", 3, null), o = Q(t, "triage", 3, !1), l = Q(t, "look", 3, "plain"), c = Q(t, "tall", 3, ar), i = Q(t, "active", 3, !0), u = Q(t, "dated", 3, null), d = Q(t, "dates", 3, "above"), p = Q(t, "excludedDirs", 19, () => []), h = Q(t, "selecting", 3, !1), v = Q(t, "selectedKeys", 19, () => []), _ = Q(t, "onActivate", 3, () => {
  }), w = Q(t, "onMenu", 3, null), g = Q(t, "onDay", 3, () => {
  }), k = Q(t, "onOverride", 3, async () => null), S = Q(t, "onExcludeFolder", 3, () => {
  }), R = Q(t, "onState", 3, () => {
  }), O = Q(t, "onSweepStart", 3, () => {
  }), z = Q(t, "onSweepMove", 3, () => {
  }), A = Q(t, "onSweepEnd", 3, () => {
  }), N = /* @__PURE__ */ $(null), K = /* @__PURE__ */ $(null), H = /* @__PURE__ */ $(null), C = null, G = "", Y = "";
  const re = /* @__PURE__ */ F(() => new Set(v())), ue = { null: "exclude", exclude: "include", include: "clear" };
  function Pe(I) {
    const j = I.toLowerCase().startsWith(Ra.toLowerCase()) ? I.slice(Ra.length + 1) : I;
    return j.length > 64 ? "…" + j.slice(-64) : j;
  }
  function se(I) {
    const j = document.createElement("div");
    j.className = "tile-path", I.appendChild(j);
    const te = document.createElement("button");
    te.className = "chip", te.type = "button", I.appendChild(te);
    const me = document.createElement("button");
    me.className = "dirchip", me.type = "button", me.textContent = "Exclude folder", I.appendChild(me);
  }
  function he(I, j) {
    const te = I.querySelector(".tile-path");
    te && (te.textContent = j.p ? Pe(j.p) : "");
    const me = I.querySelector(".dirchip");
    if (me) {
      const ae = Sc(j.p ?? ""), pe = ae !== "" && il(p(), ae);
      me.hidden = ae === "", me.disabled = pe, me.dataset.state = pe ? "exclude" : "none", me.title = pe ? `Already excluded: ${ae}` : `Exclude everything in ${ae}, subfolders too`;
    }
    const de = I.querySelector(".chip");
    de && (de.dataset.state = j.o || "none", de.textContent = j.o === "exclude" ? "Excluded" : j.o === "include" ? "Kept" : "Exclude this file", de.title = j.o === "exclude" ? "You excluded this file. Click to keep it" : j.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const Z = /* @__PURE__ */ F(() => d() === "off" ? null : u()), Le = /* @__PURE__ */ F(() => d() === "beside"), ge = Pg();
  let ce = !0, ke = !1;
  function ne() {
    if (ce && n(N).clientWidth > 0) {
      const I = ka(c());
      ge.update(C.itemsBetween(0, 1 / 0), n(N).clientWidth, l(), ke, n(Z), n(Le), I), ce = !1;
    }
    return ge;
  }
  const _e = (I) => i() ? ne().dayAt(I) : void 0;
  let be = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Se() {
    ce = !0, n(Z) && requestIdleCallback(() => {
      n(N) && n(Z) && y(be, ne() && ke ? ge.months() : []);
    });
  }
  let Te = null;
  function we(I) {
    const j = I.target.closest(".tile");
    if (!j || I.ctrlKey || I.altKey || I.metaKey) return;
    const te = Number(j.dataset.index);
    if (I.key === "Tab" && I.shiftKey) {
      n(H).tabIndex = -1, setTimeout(() => n(H).tabIndex = 0);
      return;
    }
    if (I.key === "Enter" || I.key === " " && h()) {
      I.preventDefault(), I.repeat || _()(C.at(te).item, j, te, I.shiftKey);
      return;
    }
    const me = ne().step(te, I.key, window.innerHeight - n(N).offsetTop, Te);
    me && (I.preventDefault(), Te = me.goal, me.at !== te && $e(me.at));
  }
  async function $e(I) {
    Ae(I), C.at(I).tile || await C.walkTo(I), C.focus(I);
  }
  function Ae(I) {
    const { top: j, height: te, lead: me } = ge.rowOf(I), de = j - me, ae = te + me, pe = h() ? 78 : 14, De = de + ae + n(N).offsetTop + pe - window.innerHeight;
    window.scrollY > de ? window.scrollTo(0, de) : window.scrollY < De && window.scrollTo(0, De);
  }
  function Oe() {
    C.finishZoom();
    const I = ne().firstBelow(window.scrollY);
    I >= 0 && $e(I);
  }
  function ee(I) {
    const j = I.target.closest(".tile"), te = j && C.at(Number(j.dataset.index)).item;
    if (!te) return;
    const me = te.d ? Mr(te.d) : "No date";
    j.setAttribute("role", "button"), j.setAttribute("aria-label", te.n > 1 ? `${me}, stack of ${te.n}` : me);
  }
  function Ee() {
    n(H).tabIndex = 0, n(H).addEventListener("focus", Oe), n(N).addEventListener("keydown", we), n(N).addEventListener("pointerdown", () => Te = null), n(N).addEventListener("focusin", ee);
  }
  function Ye(I) {
    const j = document.createElement("span");
    j.className = "tick", I.appendChild(j);
  }
  function Je(I, j) {
    I.dataset.selected = n(re).has(qs(j)) ? "on" : "off";
  }
  function Ge() {
    const I = document.createElement("div");
    I.className = "day", I.setAttribute("role", "heading"), I.setAttribute("aria-level", "2");
    const j = document.createElement("button");
    j.type = "button", j.className = "day-name", j.tabIndex = -1;
    const te = document.createElement("button");
    return te.type = "button", te.className = "day-all", te.tabIndex = -1, I.append(j, te), I;
  }
  function Ie(I, j, te, me) {
    const de = Gd(j, te);
    I.replaceChildren(...["date", "weekday", "month", "year"].map((ae) => {
      const pe = document.createElement("span");
      return pe.className = ae, pe.textContent = de[ae], pe;
    })), I.classList.toggle("first", te), I.classList.toggle("leads", me);
  }
  function Qe(I, { day: j, month: te, w: me, beside: de, leads: ae }, pe) {
    I.classList.toggle("beside", de === !0);
    const [De, Xe] = I.children;
    de ? Ie(De, j, te, ae) : De.replaceChildren(...Vd(j, te, me).flatMap(([et, wt], Mt) => {
      const zt = document.createElement("strong");
      return zt.textContent = et, [Mt ? " · " : "", zt, wt && " " + wt];
    }));
    const Ze = j ? Mr(j) : "No date";
    De.title = h() || !j ? "" : `See only ${Ze}`;
    const at = h() ? pe.filter((et) => n(re).has(qs(et))).length : 0, Ke = at ? at === pe.length ? "all" : "some" : "none";
    Xe.dataset.state = Ke, Xe.title = Ke === "all" ? "Deselect the whole day" : "Select the whole day", Xe.setAttribute("aria-label", `Select the whole day, ${Ze}`), Xe.setAttribute("aria-pressed", Ke === "some" ? "mixed" : String(Ke === "all"));
  }
  gn(() => (C = S1(n(N), n(K), {
    fetchPage: (I) => t.fetchPage(I),
    thumbHash: wc,
    average: jf,
    readAhead: !o(),
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? se : Ye,
    fill: o() ? he : Je,
    look: $t(() => l()),
    tall: $t(() => c()),
    order: $t(() => n(Z)),
    beside: $t(() => n(Le)),
    makeHead: Ge,
    fillHead: Qe,
    head: ({ day: I, at: j }, te) => {
      te.target.closest(".day-all, .day-name") && g()(I, j);
    },
    laid: Se,
    menu: w() ? (I, j, te, me) => {
      j.preventDefault(), w()(I, te, me, j.clientX, j.clientY);
    } : null,
    onState: (I) => {
      ke = I.exhausted ?? ke, Se(), R()(I);
    },
    sweepStart: (I, j) => O()(I, j),
    sweepMove: (I) => z()(I),
    sweepEnd: () => A()(),
    activate: async (I, j, te, me) => {
      if (j.target.closest(".dirchip")) {
        S()(I);
        return;
      }
      if (!j.target.closest(".chip")) {
        _()(I, te, me, j.shiftKey);
        return;
      }
      const de = ue[I.o ?? "null"];
      I.o = await k()(I, de), he(te, I);
    }
  }), G = r(), Y = a(), C.setSweeping(h()), C.setActive(i()), o() || Ee(), () => C?.destroy())), Lt(() => {
    C?.setSweeping(h());
  }), Lt(() => {
    const I = r(), j = a(), te = s(), me = i(), de = l(), ae = c(), pe = n(Z), De = n(Le);
    C && (C.setActive(me), me && (ce = !0, I !== G ? (G = I, y(be, []), C.setLook(de, ae), C.reset(pe, De)) : (C.setLook(de, ae, pe, De), j !== Y && C.regroup()), Y = j, te !== null && C.setTotal(te)));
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
  function Et(I, j) {
    return C?.itemsBetween(I, j) ?? [];
  }
  async function mt(I) {
    return await C?.dayAround(I) ?? { from: I, day: null, items: [] };
  }
  let vt = "";
  Lt(() => {
    const I = p().join(`
`);
    !C || I === vt || (vt = I, C.refill());
  });
  let ot = null, Tt = !1;
  Lt(() => {
    const I = v(), j = h();
    !C || I === ot && j === Tt || (ot = I, Tt = j, C.refill());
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
        let j = /* @__PURE__ */ F(() => !i());
        Fg(I, {
          dayAt: _e,
          get months() {
            return n(be);
          },
          get hidden() {
            return n(j);
          }
        });
      }
    };
    J(T, (I) => {
      n(Z) && I(W);
    });
  }
  var ve = m(T, 2);
  pn(ve, (I) => y(H, I), () => n(H));
  var Me = m(ve, 2);
  let je;
  var Fe = f(Me);
  return pn(Fe, (I) => y(K, I), () => n(K)), pn(Me, (I) => y(N, I), () => n(N)), q(() => {
    ie(ve, "hidden", !i()), je = qe(Me, 1, "canvas", null, je, { selecting: h() }), ie(Me, "hidden", !i());
  }), x(e, B), St(ct);
}
const jc = "photos.stack", gi = { on: !0, level: null };
function E1(e) {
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
function _i(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var R1 = /* @__PURE__ */ P('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), z1 = /* @__PURE__ */ P('<th class="num svelte-1v3p82v"> </th>'), P1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), C1 = /* @__PURE__ */ P('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), L1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), O1 = /* @__PURE__ */ P('<button type="button" class="pick svelte-1v3p82v"> </button>'), N1 = /* @__PURE__ */ P('<td class="num svelte-1v3p82v"> </td>'), I1 = /* @__PURE__ */ P('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), F1 = /* @__PURE__ */ P('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function D1(e, t) {
  kt(t, !0);
  let r = Q(t, "rows", 19, () => []), a = Q(t, "rules", 19, () => []), s = Q(t, "root", 3, null), o = Q(t, "picked", 3, null), l = Q(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function i(_) {
    const w = t.screen.id === 0 && a().find((g) => g.predicate === _.key)?.term;
    return w ? Fs(w) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : Mc(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = Yn(), h = Ve(p);
  {
    var v = (_) => {
      var w = F1(), g = f(w), k = f(g), S = f(k);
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
          q(() => D(G, t.screen.heading[1])), x(H, C);
        };
        J(A, (H) => {
          t.screen.heading[1] && H(N);
        });
      }
      var K = m(g);
      dt(K, 21, r, Jn, (H, C, G) => {
        const Y = /* @__PURE__ */ F(() => n(u).get(n(C).key));
        var re = I1();
        let ue;
        var Pe = f(re);
        {
          var se = (Ae) => {
            const Oe = /* @__PURE__ */ F(() => l().has(n(C).key));
            var ee = C1(), Ee = f(ee);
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
            }), x(Ae, ee);
          };
          J(Pe, (Ae) => {
            n(c) && Ae(se);
          });
        }
        var he = m(Pe), Z = f(he), Le = f(Z);
        {
          var ge = (Ae) => {
            var Oe = L1(), ee = f(Oe);
            q(() => {
              ie(Oe, "aria-label", d[n(Y)]), ie(ee, "d", n(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Ae, Oe);
          };
          J(Le, (Ae) => {
            n(Y) && Ae(ge);
          });
        }
        var ce = m(Z, 2);
        {
          var ke = (Ae) => {
            var Oe = O1(), ee = f(Oe);
            q(
              (Ee) => {
                ie(Oe, "aria-pressed", o() === n(C).key), D(ee, Ee);
              },
              [() => i(n(C))]
            ), x(Ae, Oe);
          }, ne = (Ae) => {
            var Oe = ln();
            q((ee) => D(Oe, ee), [() => i(n(C))]), x(Ae, Oe);
          };
          J(ce, (Ae) => {
            t.screen.sheet !== !1 ? Ae(ke) : Ae(ne, -1);
          });
        }
        var _e = m(he), be = f(_e), Se = m(_e), Te = f(Se), we = m(Se);
        {
          var $e = (Ae) => {
            var Oe = N1(), ee = f(Oe);
            q(() => D(ee, n(C).detail ?? "")), x(Ae, Oe);
          };
          J(we, (Ae) => {
            t.screen.heading[1] && Ae($e);
          });
        }
        q(
          (Ae, Oe) => {
            ue = qe(re, 1, "svelte-1v3p82v", null, ue, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), qe(Z, 1, `mark ${n(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), ie(Z, "title", d[n(Y)] ?? ""), D(be, Ae), D(Te, Oe);
          },
          [() => ut(n(C).paths), () => On(n(C).bytes)]
        ), X("click", re, () => t.onpick(n(C))), x(H, re);
      }), q(() => D(z, t.screen.heading[0] ?? "")), x(_, w);
    };
    J(h, (_) => {
      r().length && _(v);
    });
  }
  x(e, p), St();
}
Ot(["click"]);
var j1 = /* @__PURE__ */ Rn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), B1 = /* @__PURE__ */ P('<button class="menu svelte-1q6vvua"> </button>'), q1 = /* @__PURE__ */ P('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), H1 = /* @__PURE__ */ P('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function bi(e, t) {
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
  gn(() => (i(), c));
  var u = H1();
  let d;
  var p = f(u);
  {
    var h = (R) => {
      var O = j1();
      x(R, O);
    };
    J(p, (R) => {
      r() && R(h);
    });
  }
  var v = m(p, 2), _ = f(v), w = m(v, 2);
  {
    var g = (R) => {
      var O = B1(), z = f(O);
      q(() => D(z, a().label)), X("click", O, () => {
        a().run(), s()();
      }), x(R, O);
    };
    J(w, (R) => {
      a() && R(g);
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
    d = qe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), D(_, t.text);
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
  function p(k) {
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
      const Y = n(l).get(A), re = n(c).has(A);
      if (k.push({
        key: A,
        name: N,
        depth: K,
        paths: H,
        bytes: C,
        deeper: G,
        expanded: re,
        here: Y?.here ?? null,
        truncated: !!Y?.truncated,
        loading: n(i).has(A),
        failed: n(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: il(a(), A)
      }), !(!re || !Y))
        for (const ue of Y.children)
          S(ue.path, ue.name, K + 1, ue.paths, ue.bytes, ue.deeper);
    }, R = n(l).get(t.root), O = R ? R.children.reduce((A, N) => A + N.paths, 0) + R.here.paths : 0, z = R ? R.children.reduce((A, N) => A + N.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, z, !0), k;
  }), _ = 8;
  var w = $1(), g = m(f(w), 2);
  dt(g, 17, () => n(v), (k) => k.key, (k, S) => {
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
            var ee = ln("…");
            x(Oe, ee);
          }, Ae = (Oe) => {
            var ee = Y1(), Ee = f(ee);
            q(() => ie(Ee, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Oe, ee);
          };
          J(we, (Oe) => {
            n(S).loading ? Oe($e) : Oe(Ae, -1);
          });
        }
        q(() => {
          ie(Te, "aria-expanded", n(S).expanded), ie(Te, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ie(Te, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", Te, () => p(n(S).key)), x(Se, Te);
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
        q(() => D(we, n(S).key)), x(Se, Te);
      }, re = (Se) => {
        var Te = G1(), we = f(Te);
        q(() => {
          ie(Te, "title", `Show the kept files in ${n(S).key ?? ""}`), D(we, n(S).name);
        }), X("click", Te, () => t.onpick(n(S))), x(Se, Te);
      };
      J(G, (Se) => {
        n(S).depth === 0 ? Se(Y) : Se(re, -1);
      });
    }
    var ue = m(G, 2), Pe = f(ue), se = m(ue, 2), he = f(se), Z = m(se, 2), Le = f(Z);
    {
      var ge = (Se) => {
        var Te = V1();
        q(() => {
          Te.disabled = o() || n(S).excluded, ie(Te, "aria-label", `Exclude ${n(S).name ?? ""}`), ie(Te, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", Te, () => t.onexclude(n(S))), x(Se, Te);
      };
      J(Le, (Se) => {
        n(S).depth > 0 && Se(ge);
      });
    }
    var ce = m(O, 2);
    {
      var ke = (Se) => {
        var Te = X1();
        let we;
        q(($e) => we = Nt(Te, "", we, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Se, Te);
      }, ne = (Se) => {
        var Te = Z1();
        let we;
        var $e = f(Te);
        q(
          (Ae, Oe, ee) => {
            we = Nt(Te, "", we, Ae), D($e, `${Oe ?? ""} files directly inside · ${ee ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
            }),
            () => ut(n(S).here.paths),
            () => On(n(S).here.bytes)
          ]
        ), x(Se, Te);
      };
      J(ce, (Se) => {
        n(S).expanded && n(S).failed ? Se(ke) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Se(ne, 1);
      });
    }
    var _e = m(ce, 2);
    {
      var be = (Se) => {
        var Te = J1();
        let we;
        q(($e) => we = Nt(Te, "", we, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Se, Te);
      };
      J(_e, (Se) => {
        n(S).truncated && Se(be);
      });
    }
    q(
      (Se, Te, we) => {
        z = qe(O, 1, "row svelte-pucy57", null, z, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), N = Nt(A, "", N, Se), D(Pe, Te), D(he, we);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, _) * 11}px` }),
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
  let c = /* @__PURE__ */ $(Ct(tf())), i = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Ct(ol())), p = /* @__PURE__ */ $(Ct(window.innerWidth));
  const h = (Y) => n(d) === "light" ? Y.light : Y.dark, v = (Y) => Y in Vr ? Vr : kr, _ = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, w = /* @__PURE__ */ F(() => JSON.stringify(n(c), null, 2));
  gn(() => {
    const Y = localStorage.getItem(r);
    if (Y)
      try {
        y(c, ao(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    rl();
  });
  function g(Y) {
    y(c, ao({ ...n(c), ...Y }), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function k(Y) {
    y(c, ao(Y), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function S(Y) {
    g({ [Y]: v(Y)[Y] });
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
      var re = lm();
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
        var ue = m(f(re), 2);
        dt(ue, 17, () => a, Jn, (Ge, Ie) => {
          var Qe = rm(), xe = f(Qe), Ce = f(xe), Ne = m(xe, 2), tt = f(Ne), Ue = m(Ne, 2);
          dt(Ue, 17, () => n(Ie).rows, Jn, (He, st) => {
            var Et = /* @__PURE__ */ F(() => Qr(n(st), 5));
            let mt = () => n(Et)[0], vt = () => n(Et)[1], ot = () => n(Et)[2], Tt = () => n(Et)[3], ct = () => n(Et)[4];
            const B = /* @__PURE__ */ F(() => n(c)[mt()] !== v(mt())[mt()]), T = /* @__PURE__ */ F(() => typeof Tt() == "function" ? Tt()(n(p)) : Tt());
            var W = nm();
            let ve;
            var Me = f(W), je = f(Me), Fe = m(Me, 2), I = m(Fe, 2), j = m(I, 2);
            Ye(j, vt, () => n(B), () => () => S(mt())), q(() => {
              ve = qe(W, 1, "row svelte-1hh0fwb", null, ve, { moved: n(B) }), D(je, vt()), ie(Fe, "min", ot()), ie(Fe, "max", n(T)), ie(Fe, "step", ct()), ie(Fe, "aria-label", vt()), Or(Fe, n(c)[mt()]), ie(I, "min", ot()), ie(I, "max", n(T)), ie(I, "step", ct()), ie(I, "aria-label", `${vt() ?? ""} value`), Or(I, n(c)[mt()]);
            }), X("input", Fe, (te) => g({ [mt()]: Number(te.currentTarget.value) })), X("input", I, (te) => g({ [mt()]: Number(te.currentTarget.value) })), x(He, W);
          }), q(() => {
            D(Ce, n(Ie).title), D(tt, n(Ie).note);
          }), x(Ge, Qe);
        });
        var Pe = m(ue, 2), se = f(Pe), he = m(Pe, 2), Z = f(he), Le = m(he, 2);
        dt(Le, 17, () => ef, Jn, (Ge, Ie) => {
          const Qe = /* @__PURE__ */ F(() => h(n(Ie))), xe = /* @__PURE__ */ F(() => n(c)[n(Qe)]), Ce = /* @__PURE__ */ F(() => n(Ie).base[n(Qe)]);
          var Ne = sm(), tt = f(Ne), Ue = f(tt), He = m(Ue), st = f(He), Et = m(tt, 2), mt = f(Et), vt = m(Et, 2);
          dt(vt, 17, () => o, Jn, (B, T) => {
            var W = /* @__PURE__ */ F(() => Qr(n(T), 3));
            let ve = () => n(W)[0], Me = () => n(W)[1], je = () => n(W)[2];
            const Fe = /* @__PURE__ */ F(() => n(xe)[ve()] !== n(Ce)[ve()]);
            var I = am();
            let j;
            var te = f(I), me = f(te), de = m(te, 2), ae = m(de, 2), pe = m(ae, 2);
            Ye(pe, Me, () => n(Fe), () => () => g({
              [n(Qe)]: { ...n(xe), [ve()]: n(Ce)[ve()] }
            })), q(() => {
              j = qe(I, 1, "row svelte-1hh0fwb", null, j, { moved: n(Fe) }), D(me, Me()), ie(de, "max", je()), ie(de, "step", je() === 1 ? 0.01 : 1), ie(de, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Me() ?? ""}`), Or(de, n(xe)[ve()]), ie(ae, "max", je()), ie(ae, "step", je() === 1 ? 0.01 : 1), ie(ae, "aria-label", `${n(d) ?? ""} ${s[n(Ie).dark].title ?? ""} ${Me() ?? ""} value`), Or(ae, n(xe)[ve()]);
            }), X("input", de, (De) => g({
              [n(Qe)]: {
                ...n(xe),
                [ve()]: Number(De.currentTarget.value)
              }
            })), X("input", ae, (De) => g({
              [n(Qe)]: {
                ...n(xe),
                [ve()]: Number(De.currentTarget.value)
              }
            })), x(B, I);
          });
          var ot = m(vt, 2);
          let Tt;
          var ct = f(ot);
          q(
            (B, T) => {
              D(Ue, `${s[n(Ie).dark].title ?? ""} `), D(st, n(d)), D(mt, s[n(Ie).dark].note), Tt = Nt(ot, "", Tt, B), D(ct, T);
            },
            [
              () => ({ background: _(n(xe)) }),
              () => _(n(xe))
            ]
          ), x(Ge, Ne);
        });
        var ge = m(Le, 2), ce = m(f(ge), 4);
        let Je;
        var ke = f(ce), ne = f(ke), _e = m(ke, 2);
        Ye(_e, () => "Blur at the edge", () => n(c).blurEdge !== Vr.blurEdge, () => () => S("blurEdge"));
        var be = m(ge, 2), Se = m(f(be), 4);
        dt(Se, 21, () => l, Jn, (Ge, Ie) => {
          var Qe = /* @__PURE__ */ F(() => Qr(n(Ie), 2));
          let xe = () => n(Qe)[0], Ce = () => n(Qe)[1];
          var Ne = om(), tt = f(Ne), Ue = f(tt), He = m(tt);
          q(() => {
            D(Ue, xe()), D(He, ` — ${Ce() ?? ""}`);
          }), x(Ge, Ne);
        });
        var Te = m(be, 2), we = m(f(Te), 4), $e = f(we), Ae = m($e, 2), Oe = m(Ae, 2), ee = f(Oe), Ee = m(we, 2);
        q(() => {
          D(se, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), D(Z, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Je = qe(ce, 1, "row toggle svelte-1hh0fwb", null, Je, { moved: n(c).blurEdge !== Vr.blurEdge }), Od(ne, n(c).blurEdge), D(ee, n(u) ? "Copied" : "Copy"), Or(Ee, n(w));
        }), X("click", he, R), X("change", ne, (Ge) => g({ blurEdge: Ge.currentTarget.checked })), X("click", $e, () => k(kr)), X("click", Ae, () => k(Vr)), X("click", Oe, O);
      }
      x(Y, re);
    };
    J(C, (Y) => {
      n(i) && Y(G);
    });
  }
  q(() => {
    A = qe(z, 1, "tuner svelte-1hh0fwb", null, A, { folded: !n(i) }), ie(K, "title", n(i) ? "Fold away" : "Open"), D(H, n(i) ? "–" : "+");
  }), dc("innerWidth", (Y) => y(p, Y, !0)), X("click", K, () => y(i, !n(i))), x(e, z), St();
}
Ot(["click", "input", "change"]);
function bo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var um = /* @__PURE__ */ P('<button><span class="n svelte-1n46o8q"> </span> </button>'), dm = /* @__PURE__ */ P("<h2> </h2>"), fm = /* @__PURE__ */ P('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), hm = /* @__PURE__ */ P('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), vm = /* @__PURE__ */ P('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), pm = /* @__PURE__ */ P('<div class="tablehead svelte-1n46o8q"><!></div>'), gm = /* @__PURE__ */ P('<div class="muted pad svelte-1n46o8q">Loading…</div>'), mm = /* @__PURE__ */ P("<!> <!> <!>", 1), _m = /* @__PURE__ */ P('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), bm = /* @__PURE__ */ P('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), wm = /* @__PURE__ */ P(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ym = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), xm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), km = /* @__PURE__ */ P('<div class="empty svelte-1n46o8q"><!></div>'), Sm = /* @__PURE__ */ P('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Mm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Em = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Tm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Am = /* @__PURE__ */ P('<div class="nothing svelte-1n46o8q"><!></div>'), Rm = /* @__PURE__ */ P('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function zm(e, t) {
  kt(t, !0);
  const r = location.pathname === "/tune", a = new Wh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => a.current ? Ep : Jv);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ $(Ct([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(Ct(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(null), w = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), z = /* @__PURE__ */ $(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), K = /* @__PURE__ */ $(0), H = /* @__PURE__ */ $(null), C = /* @__PURE__ */ $(Ct({})), G = /* @__PURE__ */ $("newest");
  const Y = /* @__PURE__ */ F(() => n(G) === "newest" || n(G) === "oldest");
  let re = /* @__PURE__ */ $(Ct(
    Xd()
    // "above" their days, "beside" them, or "off"
  )), ue = /* @__PURE__ */ $(Ct(T1())), Pe = /* @__PURE__ */ $(Ct(
    Tv()
    // how large the photographs are drawn, remembered too
  )), se = /* @__PURE__ */ $(null), he = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(null), Le = /* @__PURE__ */ $(null), ge = /* @__PURE__ */ $(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ce = /* @__PURE__ */ F(() => n(Z) ? n(Le) : n(he)), ke = /* @__PURE__ */ F(() => n(Z) ? n(ge) : n(z));
  let ne = /* @__PURE__ */ $(null), _e = /* @__PURE__ */ $(!1), be = /* @__PURE__ */ $(Ct([])), Se = /* @__PURE__ */ $(null), Te = null;
  const we = /* @__PURE__ */ F(() => Fl[n(l)]), $e = /* @__PURE__ */ F(() => n(we).table !== !1), Ae = /* @__PURE__ */ F(() => n($e) || n(we).tree === !0), Oe = /* @__PURE__ */ F(() => n(we).sheet !== !1 && (n(d) !== null || !n(Ae))), ee = /* @__PURE__ */ F(() => ({
    sort: n(G),
    ...Object.fromEntries(Object.entries(n(C)).filter(([, M]) => M.length > 0))
  })), Ee = /* @__PURE__ */ F(() => ({ ...n(ee), ..._i(n(ue)) })), Ye = /* @__PURE__ */ F(() => n(C).kind?.length ? { kind: n(C).kind } : {}), Je = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(Z)?.day, ...n(Ye) })), Ge = /* @__PURE__ */ F(() => ({ ...n(Je), ..._i(n(ue)) })), Ie = /* @__PURE__ */ F(() => n(ue).on ? "deck" : "plain"), Qe = /* @__PURE__ */ F(() => n(be).map((M) => M.key)), xe = /* @__PURE__ */ F(() => Ag(n(be))), Ce = /* @__PURE__ */ F(() => Fc(n(ue)));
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
  const Ne = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, tt = /* @__PURE__ */ F(() => Ne(n(ee))), Ue = /* @__PURE__ */ F(() => Ne(n(Ee))), He = /* @__PURE__ */ F(() => n(we).rule === !1 || n(p).size === 0 ? [] : n(i).filter((M) => n(p).has(M.key)).map((M) => n(we).toRule(M, n(c))).filter((M) => M && Mc(n(v)?.rules ?? [], M) !== "exclude")), st = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Bd();
  function mt(M, oe = null) {
    const { text: ze, again: lt } = Rp(M), bt = new Set(n(A)?.retries);
    oe && lt && bt.add(oe), y(A, { text: ze, retries: bt }, !0);
  }
  function vt() {
    const { retries: M } = n(A);
    y(A, null);
    for (const oe of M) oe();
  }
  async function ot(M, oe = null) {
    try {
      return n(A)?.retries.size || y(A, null), await M();
    } catch (ze) {
      return mt(ze, oe), null;
    }
  }
  function Tt(M, { undo: oe = null } = {}) {
    y(N, { text: M, undo: oe }, !0);
  }
  const ct = () => n(ce)?.refresh();
  async function B(M) {
    const oe = await M;
    return n(A)?.retries.has(ct) && y(A, null), oe;
  }
  function T({ error: M, ...oe }) {
    return M && mt(M, ct), oe;
  }
  const W = qd(
    () => {
      y(S, !0), ot(async () => {
        const M = n(d), oe = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: ze, value: lt } = await Et(() => Ht.counts(M, oe));
        ze || (y(v, lt, !0), y(_, M, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function ve() {
    y(w, "loading");
    const M = await ot(() => Ht.files());
    y(w, M, !0), y(k, !1), y(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Me(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      y(i, [], !0);
      return;
    }
    y(O, !0);
    const oe = n(we).name === "source_folder" && n(c) ? { root: n(c) } : {};
    M && (oe.live = "1");
    const ze = await ot(() => Ht.screen(n(we).name, oe));
    y(i, ze?.rows ?? [], !0), y(O, !1);
  }
  let je = !1;
  Lt(() => {
    n(l), n(o), $t(() => {
      y(u, null), y(d, null), y(c, null), me(), n(o) === "triage" && (Me(), W.now(), je || (je = !0, ve()));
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
  gn(Fe), Lt(() => {
    if (!n(H)) return;
    const M = n(H).stacking?.levels ?? [];
    $t(() => {
      const oe = A1(n(ue), M);
      oe !== n(ue) && y(ue, mi(oe), !0);
    });
  });
  function I(M, oe) {
    y(C, { ...n(C), [M]: oe }, !0);
  }
  function j(M) {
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
  function te(M, oe, ze) {
    const lt = new Set(n(p)), bt = !lt.has(M.key), an = ze && n(h) !== null ? n(i).findIndex((Ft) => Ft.key === n(h)) : -1, [hn, yt] = an < 0 ? [oe, oe] : an < oe ? [an, oe] : [oe, an];
    for (let Ft = hn; Ft <= yt; Ft++)
      bt ? lt.add(n(i)[Ft].key) : lt.delete(n(i)[Ft].key);
    y(p, lt, !0), y(h, M.key, !0);
  }
  function me() {
    y(p, /* @__PURE__ */ new Set(), !0), y(h, null);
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
  async function pe() {
    y(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Zu(K), await Me(), W.now();
  }
  async function De() {
    if (!n(d)) return;
    y(R, !0);
    const M = n(d).at === "end" ? void 0 : 0, oe = await ot(() => Ht.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(we).id} ${n(we).title}`
      },
      M
    ));
    y(R, !1), oe && (y(d, null), y(u, null), await pe());
  }
  async function Xe() {
    const M = n(He);
    if (!M.length) {
      me();
      return;
    }
    y(R, !0);
    for (const oe of M)
      if (!await ot(() => Ht.addRule({
        column: oe.column,
        op: oe.op,
        value: oe.value,
        decision: "exclude",
        note: `screen ${n(we).id} ${n(we).title}`
      }))) break;
    y(R, !1), me(), y(d, null), y(u, null), await pe();
  }
  async function Ze(M) {
    if (!M || il(n(st), M)) return;
    y(R, !0);
    const oe = await ot(() => Ht.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(we).id} ${n(we).title}`
    }));
    y(R, !1), oe && await pe();
  }
  const at = (M) => Ze(Sc(M.p ?? "")), Ke = (M) => Ze(M.key);
  async function et(M) {
    y(R, !0), await ot(() => Ht.deleteRule(M.id)), y(R, !1), await pe();
  }
  async function wt(M, oe) {
    y(R, !0), await ot(() => Ht.moveRule(M.id, oe)), y(R, !1), await pe();
  }
  async function Mt() {
    await ot(async () => {
      y(H, await Ht.facets(), !0);
    });
  }
  async function zt(M, oe) {
    const ze = await ot(() => Ht.override(M.s, oe));
    return ze ? (y(k, !0), W(), ze.decision) : M.o ?? null;
  }
  async function At(M) {
    if (n(o) !== "grid") return Ht.page(n(d), M);
    const oe = n(Ue), ze = M ? 1e3 : 200, lt = await B(Ht.photos({ limit: ze, ...n(Ee), ...M || {} }));
    return n(be).length && oe === n(Ue) && y(be, Eg(n(be), lt.photos.map(ga)), !0), lt;
  }
  const Xt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function mn(M, oe, ze, lt = !1) {
    if (n(o) === "grid") {
      if (n(_e) && !n(Z)) {
        if (lt && n(Se) !== null) {
          const bt = n(he)?.itemsBetween(n(Se), ze) ?? [];
          y(be, ho(n(be), bt.map(ga), !ye(M)), !0);
        } else
          y(be, $l(n(be), ga(M)), !0);
        y(Se, ze, !0);
        return;
      }
      Pt(M, oe, ze);
      return;
    }
    ot(() => Ht.revealOrigin(M.id));
  }
  function Pt(M, oe, ze) {
    y(
      se,
      {
        name: M.k ?? null,
        frames: Xt(M),
        cover: M.id,
        origin: oe && x1(oe),
        prints: oe ? k1(oe) : /* @__PURE__ */ new Map(),
        at: ze,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ye = (M) => n(be).some((oe) => oe.key === qs(M));
  function qt(M, oe) {
    Te = {
      from: n(be),
      adding: M === null || !ye(M)
    }, oe !== null && y(Se, oe, !0);
  }
  function jt(M) {
    y(be, ho(Te.from, M.map(ga), Te.adding), !0);
  }
  function le() {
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
  function pt(M, oe) {
    y(_e, !0), y(be, $l(n(be), ga(M)), !0), y(Se, oe, !0);
  }
  async function Wt(M, oe = !1) {
    const ze = n(Ue), { from: lt, items: bt } = await n(he)?.dayAround(M) ?? { from: M, items: [] };
    !bt.length || ze !== n(Ue) || (y(_e, !0), y(be, ho(n(be), bt.map(ga), oe || !bt.every(ye)), !0), y(Se, lt, !0));
  }
  function Zt(M, oe) {
    n(_e) ? Wt(oe) : M && Yr({ day: M }, oe);
  }
  const Gn = /* @__PURE__ */ F(() => n(se) !== null && bo(n(se).at, -1, n(ke).count, n(ke).exhausted) !== null), zr = /* @__PURE__ */ F(() => n(se) !== null && bo(n(se).at, 1, n(ke).count, n(ke).exhausted) !== null), la = 120;
  let qr = !1, ia = 0;
  async function dn(M, oe = !1) {
    const ze = performance.now();
    if (!n(se) || qr || oe && ze - ia < la) return;
    const lt = bo(n(se).at, M, n(ke).count, n(ke).exhausted);
    if (lt !== null) {
      ia = ze, qr = !0;
      try {
        const bt = await n(ce)?.walkTo(lt);
        if (!bt || !n(se)) return;
        Pt(bt.item, bt.tile, lt), n(se).still = !0;
      } finally {
        qr = !1;
      }
    }
  }
  Lt(() => {
    const M = n(se)?.at;
    if (M === void 0) return;
    const oe = setTimeout(
      () => {
        for (const ze of [M + 1, M - 1]) {
          const lt = ze >= 0 && ze < n(ke).count ? n(ce)?.tileAt(ze)?.item : null;
          lt && (new Image().src = `/d/${lt.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(oe);
  });
  async function fn() {
    const M = n(se)?.at ?? null;
    y(se, null), await Dr(), M !== null && n(ce)?.focusTile(M);
  }
  function _n(M) {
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
      ) && n(he)?.refresh(), await n(ce)?.refresh(), !0) : !1;
    } finally {
      y(zn, !1);
    }
  }
  async function Oa(M, oe) {
    const { frames: ze, cover: lt, taken: bt } = n(se), an = M === "cover" ? Op(ze, oe) : M === "remove" ? Np(oe) : Ip(ze, bt);
    if (!await sr(an) || (Tt(M === "reset" && ze.length === 1 ? "Put back in its stack" : ca[M]), !n(se))) return;
    const hn = M === "remove" ? ze.filter((lr) => lr.id !== oe.id) : ze, yt = M === "cover" ? oe : hn.find((lr) => lr.id === lt) ?? hn[0], Ft = await n(ce)?.indexOf(yt.id) ?? -1;
    if (!n(se)) return;
    if (Ft < 0) {
      y(se, null);
      return;
    }
    const { item: Sn, tile: Cr } = n(ce).tileAt(Ft);
    Pt(Sn, Cr, Ft), n(se).still = !0, n(se).taken = M === "remove" ? [...bt, oe.s] : M === "reset" ? [] : bt;
  }
  const ca = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Vn() {
    const [M] = n(be)[0].ids, { photos: oe } = n(xe);
    if (!await sr(Lp(n(be)))) return;
    Be(), Tt(`Stacked ${ut(oe)} photos`);
    const ze = await n(he)?.indexOf(M) ?? -1;
    ze >= 0 && n(he).flash(ze);
  }
  function _t(M, oe, ze, lt, bt) {
    y(ne, { item: M, tile: oe, at: ze, x: lt, y: bt }, !0);
  }
  function Nn() {
    const M = n(ne)?.at ?? null;
    y(ne, null), M !== null && n(ce)?.focusTile(M);
  }
  function Pn({ item: M, tile: oe, at: ze }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Pt(M, oe, ze)
      },
      ...n(Z) ? [] : [
        {
          label: "Same day",
          run: () => Yr({ photo: M.id }, ze)
        }
      ],
      { label: "Show in folder", run: () => _n(M) },
      ...n(Z) ? [] : [
        {
          label: ye(M) ? "Deselect" : "Select",
          run: () => pt(M, ze)
        }
      ],
      ...n(_e) && !n(Z) && n(Y) && n(re) !== "off" ? [{ label: "Select whole day", run: () => Wt(ze, !0) }] : []
    ];
  }
  const ua = (M) => Ht.day({ photo: M, ...n(Ye) }).catch(() => null), Hr = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Na(M, oe) {
    const ze = await ot(() => Ht.day({ ...M, ...n(Ye) }), oe);
    return ze && !ze.day && Tt("That photo has no date, so it is not in any day"), ze?.day ? ze : null;
  }
  let Pr = null;
  async function Yr(M, oe) {
    const ze = await Na(M, () => Yr(M, oe));
    if (!ze || n(Z)) return;
    const lt = M.photo ?? null;
    y(se, null), Pr = oe, n(
      he
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Hr(ze.day)), y(Z, { ...ze, photo: lt }, !0);
  }
  async function da(M) {
    const oe = await Na({ day: M }, () => da(M));
    !oe || !n(Z) || (history.replaceState({ ...history.state, photo: null }, "", Hr(oe.day)), y(Z, { ...oe, photo: null }, !0));
  }
  function or() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Hr(null)), Ia();
  }
  async function Ia() {
    y(se, null), y(ne, null), n(Z) && (y(Z, null), await Dr(), Pr !== null && n(he)?.flash(Pr), Pr = null);
  }
  async function fa() {
    const M = new URLSearchParams(location.search).get("day"), oe = M ? await Na({ day: M }, fa) : null;
    if (!oe) {
      Ia();
      return;
    }
    y(se, null), y(ne, null), y(Z, { ...oe, photo: history.state?.photo ?? null }, !0);
  }
  gn(fa), Lt(() => {
    const M = n(Z)?.photo, oe = n(Le);
    !M || !oe || $t(async () => {
      const ze = await oe.indexOf(M);
      ze < 0 || n(Z)?.photo !== M || (await oe.walkTo(ze), oe.flash(ze));
    });
  });
  const ds = (M) => B(Ht.photos({ limit: 500, ...n(Ge), ...M || {} }));
  async function fs() {
    const { photos: M } = n(xe);
    try {
      await navigator.clipboard.writeText(zg(
        {
          stacking: n(ue),
          sort: n(G),
          filters: n(C)
        },
        n(be)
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
    M.key !== "Escape" || n(o) !== "grid" || n(se) || n(ne) || document.querySelector(".popover") || (n(Z) ? or() : n(be).length ? We() : y(_e, !1));
  }
  Lt(() => {
    document.title = n(Z) ? `${Mr(n(Z).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Da = Rm();
  It("popstate", nn, fa), It("keydown", nn, Fa, !0);
  var ja = Ve(Da);
  {
    var Js = (M) => {
      var oe = Yn(), ze = Ve(oe);
      {
        let lt = /* @__PURE__ */ F(() => n(Y) ? n(re) : null), bt = /* @__PURE__ */ F(() => n(ue).on && n(be).length > 1 ? Vn : null);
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
              return n(_e);
            },
            get selectedTally() {
              return n(xe);
            },
            onfilter: I,
            onsort: (yt) => y(G, yt, !0),
            ondates: (yt) => y(re, Zd(yt), !0),
            onstack: (yt) => y(ue, mi(yt), !0),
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
              return n(zn);
            },
            ondeselect: We,
            ontriage: () => y(o, "triage")
          });
        });
      }
      x(M, oe);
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
  var b = m(Ba, 2);
  let E;
  var L = f(b);
  {
    var U = (M) => {
      var oe = _m(), ze = f(oe), lt = m(ze, 4);
      dt(lt, 21, () => Fl, Jn, (Jt, sn, ir) => {
        var Bt = um();
        let Mn;
        var Xn = f(Bt), _r = f(Xn), on = m(Xn, 1, !0);
        q(() => {
          Mn = qe(Bt, 1, "nav svelte-1n46o8q", null, Mn, { on: ir === n(l) }), ie(Bt, "aria-current", ir === n(l) ? "page" : void 0), D(_r, n(sn).id), D(on, n(sn).title);
        }), X("click", Bt, () => y(l, ir, !0)), x(Jt, Bt);
      });
      var bt = m(lt, 2);
      {
        var an = (Jt) => {
          var sn = dm(), ir = f(sn);
          q(() => D(ir, n(we).picker)), x(Jt, sn);
        };
        J(bt, (Jt) => {
          n(we).picker && Jt(an);
        });
      }
      var hn = m(bt, 2);
      {
        var yt = (Jt) => {
          var sn = mm(), ir = Ve(sn);
          {
            var Bt = (on) => {
              var bn = pm(), wn = f(bn);
              {
                var Zn = (ur) => {
                  var dr = fm(), yn = Ve(dr), fr = /* @__PURE__ */ F(() => ae.bind(null, !0)), Ya = m(yn, 2), Ua = f(Ya);
                  q(() => D(Ua, `in ${n(c) ?? ""}`)), X("click", yn, function(...Ka) {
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
                  q(() => D(fr, n(we).relive)), X("click", yn, () => Me(!0)), x(ur, dr);
                };
                J(wn, (ur) => {
                  n(we).drill && n(c) ? ur(Zn) : ur(cr, -1);
                });
              }
              x(on, bn);
            };
            J(ir, (on) => {
              (n(we).drill && n(c) || n(we).relive) && on(Bt);
            });
          }
          var Mn = m(ir, 2);
          {
            var Xn = (on) => {
              var bn = gm();
              x(on, bn);
            };
            J(Mn, (on) => {
              n(O) && on(Xn);
            });
          }
          var _r = m(Mn, 2);
          {
            let on = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            D1(_r, {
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
                return n(p);
              },
              get rules() {
                return n(on);
              },
              get picked() {
                return n(u);
              },
              onpick: j,
              oncheck: te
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
            onpick: j,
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
        Mg(Cr, {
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
      gg(lr, { oncomplete: Mt }), X("click", ze, () => y(o, "grid")), x(M, oe);
    };
    J(L, (M) => {
      n(o) === "triage" && M(U);
    });
  }
  var V = m(L, 2), fe = f(V);
  {
    var Re = (M) => {
      var oe = Sm(), ze = Ve(oe), lt = f(ze), bt = m(ze, 2), an = f(bt), hn = m(bt, 2);
      Jh(hn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(w);
        },
        get filesAt() {
          return n(g);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: ve
      });
      var yt = m(hn, 2);
      {
        var Ft = (Bt) => {
          sg(Bt, {});
        };
        J(yt, (Bt) => {
          n(we).name === "dimensions" && Bt(Ft);
        });
      }
      var Sn = m(yt, 2);
      {
        var Cr = (Bt) => {
          var Mn = bm(), Xn = f(Mn), _r = f(Xn), on = m(Xn, 2), bn = f(on);
          {
            var wn = (yn) => {
              var fr = ln("Already excluded.");
              x(yn, fr);
            }, Zn = (yn) => {
              var fr = ln();
              q(
                (Ya, Ua) => D(fr, `Saves ${Ya ?? ""} exclude ${n(He).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ua ?? ""}`),
                [
                  () => ut(n(He).length),
                  () => n(He).length < n(p).size ? ` ${ut(n(p).size - n(He).length)} already excluded.` : ""
                ]
              ), x(yn, fr);
            };
            J(bn, (yn) => {
              n(He).length ? yn(Zn, -1) : yn(wn);
            });
          }
          var cr = m(on, 2), ur = f(cr), dr = m(cr, 2);
          q(
            (yn, fr) => {
              D(_r, `${yn ?? ""} ticked`), cr.disabled = n(R) || !n(He).length, D(ur, fr), dr.disabled = n(R);
            },
            [
              () => ut(n(p).size),
              () => n(R) ? "Saving…" : `Exclude ${ut(n(He).length)}`
            ]
          ), X("click", cr, Xe), X("click", dr, me), x(Bt, Mn);
        };
        J(Sn, (Bt) => {
          n(p).size && Bt(Cr);
        });
      }
      var lr = m(Sn, 2);
      {
        let Bt = /* @__PURE__ */ F(() => n(_) === n(d) ? n(v) : null);
        wg(lr, {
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
          var Mn = wm(), Xn = f(Mn), _r = f(Xn);
          {
            var on = (wn) => {
              var Zn = ln("No kept files match.");
              x(wn, Zn);
            }, bn = (wn) => {
              var Zn = ln();
              q((cr) => D(Zn, `${cr ?? ""} files${n(z).loading ? " · loading…" : ""}`), [() => ut(n(z).total ?? n(z).count)]), x(wn, Zn);
            };
            J(_r, (wn) => {
              n(z).exhausted && !n(z).count ? wn(on) : wn(bn, -1);
            });
          }
          x(Bt, Mn);
        }, ir = (Bt) => {
          var Mn = km(), Xn = f(Mn);
          {
            var _r = (bn) => {
              var wn = ym();
              x(bn, wn);
            }, on = (bn) => {
              var wn = xm(), Zn = Ve(wn), cr = f(Zn), ur = m(Zn, 2), dr = f(ur);
              q(() => {
                D(cr, `${n(we).prompt ?? ""} on the left`), D(dr, `Its files appear here${n(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(bn, wn);
            };
            J(Xn, (bn) => {
              n(we).sheet === !1 ? bn(_r) : bn(on, -1);
            });
          }
          x(Bt, Mn);
        };
        J(Jt, (Bt) => {
          n(Oe) ? Bt(sn) : Bt(ir, -1);
        });
      }
      q(() => {
        D(lt, n(we).title), D(an, n(we).blurb);
      }), x(M, oe);
    };
    J(fe, (M) => {
      n(o) === "triage" && M(Re);
    });
  }
  var nt = m(fe, 2);
  {
    var rt = (M) => {
      var oe = Yn(), ze = Ve(oe);
      zo(ze, () => n(o), (lt) => {
        {
          let bt = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ce) : ""), an = /* @__PURE__ */ F(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), hn = /* @__PURE__ */ F(() => n(o) === "triage"), yt = /* @__PURE__ */ F(() => n(o) === "grid" && n(_e)), Ft = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ie) : "plain"), Sn = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Pe) : void 0), Cr = /* @__PURE__ */ F(() => !n(Z)), lr = /* @__PURE__ */ F(() => n(o) === "grid" && n(Y) ? n(G) : null), Jt = /* @__PURE__ */ F(() => n(o) === "grid" ? _t : null);
          pn(
            pi(lt, {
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
                return n(Sn);
              },
              get active() {
                return n(Cr);
              },
              get dated() {
                return n(lr);
              },
              get dates() {
                return n(re);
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
            (sn) => y(he, sn, !0),
            () => n(he)
          );
        }
      }), x(M, oe);
    };
    J(nt, (M) => {
      (n(Oe) || n(o) === "grid") && M(rt);
    });
  }
  var it = m(nt, 2);
  {
    var Dt = (M) => {
      var oe = Am(), ze = f(oe);
      {
        var lt = (yt) => {
          var Ft = Mm(), Sn = m(Ve(Ft), 2);
          X("click", Sn, or), x(yt, Ft);
        }, bt = (yt) => {
          var Ft = Em(), Sn = m(Ve(Ft), 2);
          X("click", Sn, () => y(C, {}, !0)), x(yt, Ft);
        }, an = /* @__PURE__ */ F(() => Object.values(n(C)).some((yt) => yt.length)), hn = (yt) => {
          var Ft = Tm(), Sn = m(Ve(Ft), 2);
          X("click", Sn, () => location.assign("/add")), x(yt, Ft);
        };
        J(ze, (yt) => {
          n(Z) ? yt(lt) : n(an) ? yt(bt, 1) : yt(hn, -1);
        });
      }
      x(M, oe);
    };
    J(it, (M) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && M(Dt);
    });
  }
  var In = m(it, 2);
  {
    var qa = (M) => {
      {
        let oe = /* @__PURE__ */ F(() => JSON.stringify(n(Je)));
        pn(
          pi(M, {
            get key() {
              return n(oe);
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
            onActivate: mn,
            onState: (ze) => y(ge, { ...n(ge), ...T(ze) }, !0)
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
  var Ur = m(b, 2);
  {
    var Rt = (M) => {
      {
        let oe = /* @__PURE__ */ F(() => n(Z) ? null : (ze) => Yr({ photo: ze }, n(se).at));
        eg(M, {
          get frames() {
            return n(se).frames;
          },
          get cover() {
            return n(se).cover;
          },
          get origin() {
            return n(se).origin;
          },
          get prints() {
            return n(se).prints;
          },
          get name() {
            return n(se).name;
          },
          get still() {
            return n(se).still;
          },
          get fixing() {
            return n(zn);
          },
          onfix: Oa,
          caption: ua,
          get onsameday() {
            return n(oe);
          },
          get back() {
            return n(Gn);
          },
          get forward() {
            return n(zr);
          },
          onstep: dn,
          onreveal: _n,
          onclose: fn
        });
      }
    };
    J(Ur, (M) => {
      n(se) && M(Rt);
    });
  }
  var rn = m(Ur, 2);
  {
    var vs = (M) => {
      {
        let oe = /* @__PURE__ */ F(() => Pn(n(ne)));
        pc(M, {
          get x() {
            return n(ne).x;
          },
          get y() {
            return n(ne).y;
          },
          get items() {
            return n(oe);
          },
          onclose: Nn
        });
      }
    };
    J(rn, (M) => {
      n(ne) && M(vs);
    });
  }
  var Ha = m(rn, 2);
  let fl;
  var hl = f(Ha);
  {
    var Bc = (M) => {
      {
        let oe = /* @__PURE__ */ F(() => n(A)?.text), ze = /* @__PURE__ */ F(() => n(A)?.retries.size ? { label: "Try again", run: vt } : null);
        bi(M, {
          error: !0,
          get text() {
            return n(oe);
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
      var oe = Yn(), ze = Ve(oe);
      zo(ze, () => n(N), (lt) => {
        {
          let bt = /* @__PURE__ */ F(() => n(N)?.text), an = /* @__PURE__ */ F(() => n(N)?.undo ? { label: "Undo", run: n(N).undo } : null);
          bi(lt, {
            get text() {
              return n(bt);
            },
            get action() {
              return n(an);
            },
            onclose: () => y(N, null)
          });
        }
      }), x(M, oe);
    };
    J(qc, (M) => {
      n(N) && M(Hc);
    });
  }
  q(() => {
    E = qe(b, 1, "shell", null, E, { bare: n(o) === "grid" }), fl = qe(Ha, 1, "status", null, fl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(se) || n(_e) && !n(Z))
    });
  }), x(e, Da), St();
}
Ot(["click"]);
Uf();
rl();
pd(location.pathname === "/add" ? Hh : zm, { target: document.getElementById("app") });
