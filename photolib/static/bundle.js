var Io = Array.isArray, Yc = Array.prototype.indexOf, xs = Array.prototype.includes, Fs = Array.from, Kc = Object.defineProperty, wa = Object.getOwnPropertyDescriptor, Uc = Object.getOwnPropertyDescriptors, Wc = Object.prototype, Gc = Array.prototype, pi = Object.getPrototypeOf, ul = Object.isExtensible;
function Vc(e) {
  return typeof e == "function";
}
const St = () => {
};
function Xc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function mi() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Fo(e, t, r = !1) {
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
const ln = 2, Sa = 4, Ds = 8, _i = 1 << 24, Yn = 16, Un = 32, Ar = 64, ho = 128, Kn = 512, Qt = 1024, $t = 2048, nr = 4096, Mn = 8192, Cn = 16384, ia = 32768, vo = 1 << 25, Rr = 65536, ks = 1 << 17, Zc = 1 << 18, Pa = 1 << 19, Jc = 1 << 20, vr = 1 << 25, sa = 65536, Ss = 1 << 21, ya = 1 << 22, Dr = 1 << 23, ta = Symbol("$state"), Qc = Symbol("legacy props"), $c = Symbol(""), bi = Symbol("attributes"), go = Symbol("class"), po = Symbol("style"), mo = Symbol("text"), ms = Symbol("form reset"), $a = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), eu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function tu(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function nu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ru(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function au(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function su() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ou(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function lu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function iu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function cu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function uu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function du() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function fu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const hu = 1, vu = 2, wi = 4, gu = 8, pu = 16, mu = 1, _u = 4, bu = 8, wu = 16, yu = 1, xu = 2, ku = 4, yi = 1, Su = 2, Zt = Symbol("uninitialized"), Mu = "http://www.w3.org/1999/xhtml";
function Eu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Tu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Au() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function xi(e) {
  return e === this.v;
}
function Ru(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ki(e) {
  return !Ru(e, this.v);
}
let vn = null;
function Ma(e) {
  vn = e;
}
function Mt(e, t = !1, r) {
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
function Et(e) {
  var t = (
    /** @type {ComponentContext} */
    vn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Yi(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, vn = t.p, e ?? /** @type {T} */
  {};
}
function Si() {
  return !0;
}
let Jr = [];
function Mi() {
  var e = Jr;
  Jr = [], Xc(e);
}
function Qn(e) {
  if (Jr.length === 0 && !Ga) {
    var t = Jr;
    queueMicrotask(() => {
      t === Jr && Mi();
    });
  }
  Jr.push(e);
}
function zu() {
  for (; Jr.length > 0; )
    Mi();
}
function Ei(e) {
  var t = ht;
  if (t === null)
    return bt.f |= Dr, e;
  if ((t.f & ia) === 0 && (t.f & Sa) === 0)
    throw e;
  Fr(e, t);
}
function Fr(e, t) {
  if (!(t !== null && (t.f & Cn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & ho) !== 0) {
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
const Pu = -7169;
function Kt(e, t) {
  e.f = e.f & Pu | t;
}
function Do(e) {
  (e.f & Kn) !== 0 || e.deps === null ? Kt(e, Qt) : Kt(e, nr);
}
function Ti(e) {
  if (e !== null)
    for (const t of e)
      (t.f & ln) === 0 || (t.f & sa) === 0 || (t.f ^= sa, Ti(
        /** @type {Derived} */
        t.deps
      ));
}
function Ai(e, t, r) {
  (e.f & $t) !== 0 ? t.add(e) : (e.f & nr) !== 0 && r.add(e), Ti(e.deps), Kt(e, Qt);
}
let us = !1;
function Cu(e) {
  var t = us;
  try {
    return us = !1, [e(), us];
  } finally {
    us = t;
  }
}
function Ri(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Qn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let dl = !1;
function Lu() {
  dl || (dl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ms]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ou(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  ns(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function mr(e) {
  var t = bt, r = ht;
  Wn(null), pr(null);
  try {
    return e();
  } finally {
    Wn(t), pr(r);
  }
}
function Nu(e, t, r, a = r) {
  e.addEventListener(t, () => mr(r));
  const s = (
    /** @type {any} */
    e[ms]
  );
  s ? e[ms] = () => {
    s(), a(!0);
  } : e[ms] = () => a(!0), Lu();
}
function zi(e) {
  let t = 0, r = oa(0), a;
  return () => {
    Ho() && (n(r), js(() => (t === 0 && (a = Jt(() => e(() => Va(r)))), t += 1, () => {
      Qn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Va(r));
      });
    })));
  };
}
var Iu = Rr | Pa;
function Fu(e, t, r, a) {
  new Du(e, t, r, a);
}
class Du {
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
  #_ = zi(() => (this.#d = oa(this.#g), () => {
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
      l.b = this, l.f |= ho, a(o);
    }, this.parent = /** @type {Effect} */
    ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = La(() => {
      this.#h();
    }, Iu);
  }
  #m() {
    try {
      this.#o = qn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    Qn(s), r && (this.#i = qn(() => {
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
        Au();
        return;
      }
      r = !0, a && fu(), this.#i !== null && ra(this.#i, () => {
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
    t && (this.is_pending = !0, this.#r = qn(() => t(this.#e)), Qn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Er();
      r.append(a), this.#o = this.#v(() => qn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ra(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = qn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ko(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = qn(() => r(this.#e));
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
    Ai(t, this.#f, this.#p);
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
    var r = ht, a = bt, s = vn;
    pr(this.#a), Wn(this.#a), Ma(this.#a.ctx);
    try {
      return jr.ensure(), t();
    } catch (o) {
      return Ei(o), null;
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
    this.#o && (zn(this.#o), this.#o = null), this.#r && (zn(this.#r), this.#r = null), this.#i && (zn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return qn(() => {
            var c = (
              /** @type {Effect} */
              ht
            );
            c.b = this, c.f |= ho, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Fr(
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
function ju(e, t, r, a) {
  const s = Za;
  var o = e.filter((v) => !v.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    ht
  ), i = Bu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((v) => v.promise)) : null;
  function d(v) {
    if ((c.f & Cn) === 0) {
      i();
      try {
        a([...l, ...v]);
      } catch (_) {
        Fr(_, c);
      }
      Ms();
    }
  }
  var g = Pi();
  if (r.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(r.map((v) => /* @__PURE__ */ qu(v))).then(d).catch((v) => Fr(v, c)).finally(g);
  }
  u ? u.then(() => {
    i(), h(), Ms();
  }) : h();
}
function Bu() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = bt, r = vn, a = (
    /** @type {Batch} */
    ft
  );
  return function(o = !0) {
    pr(e), Wn(t), Ma(r), o && (e.f & Cn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ms(e = !0) {
  pr(null), Wn(null), Ma(null), e && ft?.deactivate();
}
function Pi() {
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
function Za(e) {
  var t = ln | $t;
  return ht !== null && (ht.f |= Pa), {
    ctx: vn,
    deps: null,
    effects: null,
    equals: xi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Zt
    ),
    wv: 0,
    parent: ht,
    ac: null
  };
}
const Ha = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function qu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ht
  );
  a === null && nu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = oa(
    /** @type {V} */
    Zt
  ), l = !bt, c = /* @__PURE__ */ new Set();
  return rd(() => {
    var i = (
      /** @type {Effect} */
      ht
    ), u = mi();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (v) => {
        v !== $a && u.reject(v);
      }).finally(Ms);
    } catch (v) {
      u.reject(v), Ms();
    }
    var d = (
      /** @type {Batch} */
      ft
    );
    if (l) {
      if ((i.f & ia) !== 0)
        var g = Pi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Ha);
      else
        for (const v of c.values())
          v.reject(Ha);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const h = (v, _ = void 0) => {
      g?.(), c.delete(u), _ !== Ha && (d.activate(), _ ? (o.f |= Dr, Ea(o, _)) : ((o.f & Dr) !== 0 && (o.f ^= Dr), Ea(o, v)), d.deactivate());
    };
    u.promise.then(h, (v) => h(null, v || "unknown"));
  }), ns(() => {
    for (const i of c)
      i.reject(Ha);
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
  const t = /* @__PURE__ */ Za(e);
  return Vi(t), t;
}
// @__NO_SIDE_EFFECTS__
function es(e) {
  const t = /* @__PURE__ */ Za(e);
  return t.equals = ki, t;
}
function Hu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      zn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function jo(e) {
  var t, r = ht, a = e.parent;
  if (!zr && a !== null && e.v !== Zt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Cn | Mn)) !== 0)
    return Eu(), e.v;
  pr(a);
  try {
    e.f &= ~sa, Hu(e), t = Qi(e);
  } finally {
    pr(r);
  }
  return t;
}
function Ci(e) {
  var t = jo(e);
  if (!e.equals(t) && (e.wv = Zi(), (!ft?.is_fork || e.deps === null) && (ft !== null ? (ft.capture(e, t, !0), _o?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Kt(e, Qt);
    return;
  }
  zr || ($n !== null ? (Ho() || ft?.is_fork) && $n.set(e, t) : Do(e));
}
function Yu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mr(() => {
        t.ac.abort($a), t.ac = null;
      }), t.fn !== null && (t.teardown = St), Ja(t, 0), Yo(t));
}
function Li(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ta(t);
}
let Ws = null, ha = null, ft = null, _o = null, $n = null, bo = null, Ga = !1, Gs = !1, _a = null, _s = null;
var fl = 0;
let Ku = 1;
class jr {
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
    ha === null ? Ws = ha = this : (ha.#t = this, this.#n = ha), ha = this;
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
        Kt(s, $t), r(s);
      for (s of a.m)
        Kt(s, nr), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, fl++ > 1e3 && (this.#v(), Wu());
    for (const i of this.#c)
      this.#u.delete(i), Kt(i, $t), this.schedule(i);
    for (const i of this.#u)
      Kt(i, nr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = _a = [], a = [], s = _s = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw Ii(i), this.#_() || this.discard(), u;
      }
    if (ft = null, s.length > 0) {
      var o = jr.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (_a = null, _s = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        Ni(i, u);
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
    this.#l.clear(), _o = this, hl(a), hl(r), _o = null, this.#i?.resolve();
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
    t.f ^= Qt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Un | Ar)) !== 0, c = l && (o & Qt) !== 0, i = c || (o & Mn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= Qt : (o & Sa) !== 0 ? r.push(s) : rs(s) && ((o & Yn) !== 0 && this.#u.add(s), Ta(s));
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
      if (s !== null && !((a.f & ln) !== 0 && (a.f & ($t | nr)) === 0))
        for (const c of s) {
          var o = c.f;
          if ((o & ln) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var l = (
              /** @type {Effect} */
              c
            );
            o & (ya | Yn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Kt(l, $t), this.schedule(l));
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
      Ai(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Zt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Dr) === 0 && (this.current.set(t, [r, a]), $n?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    ft = this;
  }
  deactivate() {
    ft = null, $n = null;
  }
  flush() {
    try {
      Gs = !0, ft = this, this.#m();
    } finally {
      fl = 0, bo = null, _a = null, _s = null, Gs = !1, ft = null, $n = null, na.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Ha);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let g = Ws; g !== null; g = g.#t) {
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
                (v.f & (Yn | ya)) !== 0 ? g.schedule(v) : g.#h([v]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            Oi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, v]) => {
            const _ = this.current.get(h);
            return _ ? _[0] !== v[0] || _[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Cn | Mn | ks)) === 0 && Bo(h, u, c) && ((h.f & (ya | Yn)) !== 0 ? (Kt(h, $t), g.schedule(h)) : g.#c.add(h));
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
    return (this.#i ??= mi()).promise;
  }
  static ensure() {
    if (ft === null) {
      const t = ft = new jr();
      !Gs && !Ga && Qn(() => {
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
    if (bo = t, t.b?.is_pending && (t.f & (Sa | Ds | _i)) !== 0 && (t.f & ia) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (_a !== null && r === ht && (bt === null || (bt.f & ln) === 0))
        return;
      if ((a & (Ar | Un)) !== 0) {
        if ((a & Qt) === 0)
          return;
        r.f ^= Qt;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? Ws = r : t.#t = r, r === null ? ha = t : r.#n = t, this.linked = !1;
    }
  }
}
function Uu(e) {
  var t = Ga;
  Ga = !0;
  try {
    for (var r; ; ) {
      if (zu(), ft === null)
        return (
          /** @type {T} */
          r
        );
      ft.flush();
    }
  } finally {
    Ga = t;
  }
}
function Wu() {
  try {
    lu();
  } catch (e) {
    Fr(e, bo);
  }
}
let xr = null;
function hl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Cn | Mn)) === 0 && rs(a) && (xr = /* @__PURE__ */ new Set(), Ta(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ui(a), xr?.size > 0)) {
        na.clear();
        for (const s of xr) {
          if ((s.f & (Cn | Mn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            xr.has(l) && (xr.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Cn | Mn)) === 0 && Ta(i);
          }
        }
        xr.clear();
      }
    }
    xr = null;
  }
}
function Oi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & ln) !== 0 ? Oi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ya | Yn)) !== 0 && (o & $t) === 0 && Bo(s, t, a) && (Kt(s, $t), qo(
        /** @type {Effect} */
        s
      ));
    }
}
function Bo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (xs.call(t, s))
        return !0;
      if ((s.f & ln) !== 0 && Bo(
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
function qo(e) {
  ft.schedule(e);
}
function Ni(e, t) {
  if (!((e.f & Un) !== 0 && (e.f & Qt) !== 0)) {
    (e.f & $t) !== 0 ? t.d.push(e) : (e.f & nr) !== 0 && t.m.push(e), Kt(e, Qt);
    for (var r = e.first; r !== null; )
      Ni(r, t), r = r.next;
  }
}
function Ii(e) {
  Kt(e, Qt);
  for (var t = e.first; t !== null; )
    Ii(t), t = t.next;
}
let Es = /* @__PURE__ */ new Set();
const na = /* @__PURE__ */ new Map();
let Fi = !1;
function oa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: xi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ee(e, t) {
  const r = oa(e);
  return Vi(r), r;
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t = !1, r = !0) {
  const a = oa(e);
  return t || (a.equals = ki), a;
}
function w(e, t, r = !1) {
  bt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!er || (bt.f & ks) !== 0) && Si() && (bt.f & (ln | Yn | ya | ks)) !== 0 && (gr === null || !gr.has(e)) && du();
  let a = r ? Rt(t) : t;
  return Ea(e, a, _s);
}
function Ea(e, t, r = null) {
  if (!e.equals(t)) {
    na.set(e, zr ? t : e.v);
    var a = jr.ensure();
    if (a.capture(e, t), (e.f & ln) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & $t) !== 0 && jo(s), $n === null && Do(s);
    }
    e.wv = Zi(), Di(e, $t, r), ht !== null && (ht.f & Qt) !== 0 && (ht.f & (Un | Ar)) === 0 && (jn === null ? od([e]) : jn.push(e)), !a.is_fork && Es.size > 0 && !Fi && Vu();
  }
  return t;
}
function Vu() {
  Fi = !1;
  for (const e of Es) {
    (e.f & Qt) !== 0 && Kt(e, nr);
    let t;
    try {
      t = rs(e);
    } catch {
      t = !0;
    }
    t && Ta(e);
  }
  Es.clear();
}
function Xu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Va(e) {
  w(e, e.v + 1);
}
function Di(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & $t) === 0;
      if (i && Kt(l, t), (c & ks) !== 0)
        Es.add(
          /** @type {Effect} */
          l
        );
      else if ((c & ln) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        $n?.delete(u), (c & sa) === 0 && (c & Kn && (ht === null || (ht.f & Ss) === 0) && (l.f |= sa), Di(u, nr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & Yn) !== 0 && xr !== null && xr.add(d), r !== null ? r.push(d) : qo(d);
      }
    }
}
function Rt(e) {
  if (typeof e != "object" || e === null || ta in e)
    return e;
  const t = pi(e);
  if (t !== Wc && t !== Gc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Io(e), s = /* @__PURE__ */ ee(0), o = aa, l = (c) => {
    if (aa === o)
      return c();
    var i = bt, u = aa;
    Wn(null), pl(o);
    var d = c();
    return Wn(i), pl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && cu();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ ee(u.value);
          return r.set(i, g), g;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ ee(Zt));
            r.set(i, d), Va(s);
          }
        } else
          w(u, Zt), Va(s);
        return !0;
      },
      get(c, i, u) {
        if (i === ta)
          return e;
        var d = r.get(i), g = i in c;
        if (d === void 0 && (!g || wa(c, i)?.writable) && (d = l(() => {
          var v = Rt(g ? c[i] : Zt), _ = /* @__PURE__ */ ee(v);
          return _;
        }), r.set(i, d)), d !== void 0) {
          var h = n(d);
          return h === Zt ? void 0 : h;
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
          if (g !== void 0 && h !== Zt)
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
        var u = r.get(i), d = u !== void 0 && u.v !== Zt || Reflect.has(c, i);
        if (u !== void 0 || ht !== null && (!d || wa(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Rt(c[i]) : Zt, v = /* @__PURE__ */ ee(h);
            return v;
          }), r.set(i, u));
          var g = n(u);
          if (g === Zt)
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
            _ !== void 0 ? w(_, Zt) : v in c && (_ = l(() => /* @__PURE__ */ ee(Zt)), r.set(v + "", _));
          }
        if (g === void 0)
          (!h || wa(c, i)?.writable) && (g = l(() => /* @__PURE__ */ ee(void 0)), w(g, Rt(u)), r.set(i, g));
        else {
          h = g.v !== Zt;
          var b = l(() => Rt(u));
          w(g, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(c, i);
        if (p?.set && p.set.call(d, u), !h) {
          if (a && typeof i == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(i);
            Number.isInteger(S) && S >= k.v && w(k, S + 1);
          }
          Va(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((g) => {
          var h = r.get(g);
          return h === void 0 || h.v !== Zt;
        });
        for (var [u, d] of r)
          d.v !== Zt && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        uu();
      }
    }
  );
}
function vl(e) {
  try {
    if (e !== null && typeof e == "object" && ta in e)
      return e[ta];
  } catch {
  }
  return e;
}
function Zu(e, t) {
  return Object.is(vl(e), vl(t));
}
var en, ji, Bi, qi;
function Ju() {
  if (en === void 0) {
    en = window, ji = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Bi = wa(t, "firstChild").get, qi = wa(t, "nextSibling").get, ul(e) && (e[go] = void 0, e[bi] = null, e[po] = void 0, e.__e = void 0), ul(r) && (r[mo] = void 0);
  }
}
function Er(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function kr(e) {
  return (
    /** @type {TemplateNode | null} */
    Bi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ts(e) {
  return (
    /** @type {TemplateNode | null} */
    qi.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ kr(e);
}
function We(e, t = !1) {
  {
    var r = /* @__PURE__ */ kr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ts(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ts(a);
  return a;
}
function Qu(e) {
  e.textContent = "";
}
function Hi() {
  return !1;
}
function $u(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function ed(e) {
  ht === null && (bt === null && ou(), su()), zr && au();
}
function td(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Pr(e, t) {
  var r = ht;
  r !== null && (r.f & Mn) !== 0 && (e |= Mn);
  var a = {
    ctx: vn,
    deps: null,
    nodes: null,
    f: e | $t | Kn,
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
    _a !== null ? _a.push(a) : jr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ta(a);
    } catch (l) {
      throw zn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Pa) === 0 && (s = s.first, (e & Yn) !== 0 && (e & Rr) !== 0 && s !== null && (s.f |= Rr));
  }
  if (s !== null && (s.parent = r, r !== null && td(s, r), bt !== null && (bt.f & ln) !== 0 && (e & Ar) === 0)) {
    var o = (
      /** @type {Derived} */
      bt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Ho() {
  return bt !== null && !er;
}
function ns(e) {
  const t = Pr(Ds, null);
  return Kt(t, Qt), t.teardown = e, t;
}
function zt(e) {
  ed();
  var t = (
    /** @type {Effect} */
    ht.f
  ), r = !bt && (t & Un) !== 0 && vn !== null && !vn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      vn
    );
    (a.e ??= []).push(e);
  } else
    return Yi(e);
}
function Yi(e) {
  return Pr(Sa | Jc, e);
}
function nd(e) {
  jr.ensure();
  const t = Pr(Ar | Pa, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ra(t, () => {
      zn(t), a(void 0);
    }) : (zn(t), a(void 0));
  });
}
function Ca(e) {
  return Pr(Sa, e);
}
function rd(e) {
  return Pr(ya | Pa, e);
}
function js(e, t = 0) {
  return Pr(Ds | t, e);
}
function j(e, t = [], r = [], a = []) {
  ju(a, t, r, (s) => {
    Pr(Ds, () => {
      e(...s.map(n));
    });
  });
}
function La(e, t = 0) {
  var r = Pr(Yn | t, e);
  return r;
}
function qn(e) {
  return Pr(Un | Pa, e);
}
function Ki(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = zr, a = bt;
    gl(!0), Wn(null);
    try {
      t.call(null);
    } finally {
      gl(r), Wn(a);
    }
  }
}
function Yo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && mr(() => {
      s.abort($a);
    });
    var a = r.next;
    (r.f & Ar) !== 0 ? r.parent = null : zn(r, t), r = a;
  }
}
function ad(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Un) === 0 && zn(t), t = r;
  }
}
function zn(e, t = !0) {
  var r = !1;
  (t || (e.f & Zc) !== 0) && e.nodes !== null && e.nodes.end !== null && (sd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= vo, Yo(e, t && !r), Ja(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ki(e), e.f ^= vo, e.f |= Cn;
  var s = e.parent;
  s !== null && s.first !== null && Ui(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function sd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ts(e);
    e.remove(), e = r;
  }
}
function Ui(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ra(e, t, r = !0) {
  var a = [];
  Wi(e, a, !0);
  var s = () => {
    r && zn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Wi(e, t, r) {
  if ((e.f & Mn) === 0) {
    e.f ^= Mn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ar) === 0) {
        var l = (s.f & Rr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (e.f & Yn) !== 0;
        Wi(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ts(e) {
  Gi(e, !0);
}
function Gi(e, t) {
  if ((e.f & Mn) !== 0) {
    e.f ^= Mn, (e.f & Qt) === 0 && (Kt(e, $t), jr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Rr) !== 0 || (r.f & Un) !== 0;
      Gi(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Ko(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ts(r);
      t.append(r), r = s;
    }
}
let bs = !1, zr = !1;
function gl(e) {
  zr = e;
}
let bt = null, er = !1;
function Wn(e) {
  bt = e;
}
let ht = null;
function pr(e) {
  ht = e;
}
let gr = null;
function Vi(e) {
  bt !== null && (gr ??= /* @__PURE__ */ new Set()).add(e);
}
let An = null, Pn = 0, jn = null;
function od(e) {
  jn = e;
}
let Xi = 1, Qr = 0, aa = Qr;
function pl(e) {
  aa = e;
}
function Zi() {
  return ++Xi;
}
function rs(e) {
  var t = e.f;
  if ((t & $t) !== 0)
    return !0;
  if (t & ln && (e.f &= ~sa), (t & nr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (rs(
        /** @type {Derived} */
        o
      ) && Ci(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Kn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    $n === null && Kt(e, Qt);
  }
  return !1;
}
function Ji(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(gr !== null && gr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & ln) !== 0 ? Ji(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Kt(o, $t) : (o.f & Qt) !== 0 && Kt(o, nr), qo(
        /** @type {Effect} */
        o
      ));
    }
}
function Qi(e) {
  var t = An, r = Pn, a = jn, s = bt, o = gr, l = vn, c = er, i = aa, u = e.f;
  An = /** @type {null | Value[]} */
  null, Pn = 0, jn = null, bt = (u & (Un | Ar)) === 0 ? e : null, gr = null, Ma(e.ctx), er = !1, aa = ++Qr, e.ac !== null && (mr(() => {
    e.ac.abort($a);
  }), e.ac = null);
  try {
    e.f |= Ss;
    var d = (
      /** @type {Function} */
      e.fn
    ), g = d();
    e.f |= ia;
    var h = e.deps, v = ft?.is_fork;
    if (An !== null) {
      var _;
      if (v || Ja(e, Pn), h !== null && Pn > 0)
        for (h.length = Pn + An.length, _ = 0; _ < An.length; _++)
          h[Pn + _] = An[_];
      else
        e.deps = h = An;
      if (Ho() && (e.f & Kn) !== 0)
        for (_ = Pn; _ < h.length; _++)
          (h[_].reactions ??= []).push(e);
    } else !v && h !== null && Pn < h.length && (Ja(e, Pn), h.length = Pn);
    if (Si() && jn !== null && !er && h !== null && (e.f & (ln | nr | $t)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      jn.length; _++)
        Ji(
          jn[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Qr++, s.deps !== null)
        for (let b = 0; b < r; b += 1)
          s.deps[b].rv = Qr;
      if (t !== null)
        for (const b of t)
          b.rv = Qr;
      jn !== null && (a === null ? a = jn : a.push(.../** @type {Source[]} */
      jn));
    }
    return (e.f & Dr) !== 0 && (e.f ^= Dr), g;
  } catch (b) {
    return Ei(b);
  } finally {
    e.f ^= Ss, An = t, Pn = r, jn = a, bt = s, gr = o, Ma(l), er = c, aa = i;
  }
}
function ld(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Yc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & ln) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !xs.call(An, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Kn) !== 0 && (o.f ^= Kn, o.f &= ~sa), o.v !== Zt && Do(o), o.ac !== null && mr(() => {
      o.ac.abort($a), o.ac = null, Kt(o, $t);
    }), Yu(o), Ja(o, 0);
  }
}
function Ja(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      ld(e, r[a]);
}
function Ta(e) {
  var t = e.f;
  if ((t & Cn) === 0) {
    Kt(e, Qt);
    var r = ht, a = bs;
    ht = e, bs = (t & (Un | Ar)) === 0;
    try {
      (t & (Yn | _i)) !== 0 ? ad(e) : Yo(e), Ki(e);
      var s = Qi(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Xi;
      var o;
    } finally {
      bs = a, ht = r;
    }
  }
}
async function Br() {
  await Promise.resolve(), Uu();
}
function n(e) {
  var t = e.f, r = (t & ln) !== 0;
  if (bt !== null && !er) {
    var a = ht !== null && (ht.f & Cn) !== 0;
    if (!a && (gr === null || !gr.has(e))) {
      var s = bt.deps;
      if ((bt.f & Ss) !== 0)
        e.rv < Qr && (e.rv = Qr, An === null && s !== null && s[Pn] === e ? Pn++ : An === null ? An = [e] : An.push(e));
      else {
        bt.deps ??= [], xs.call(bt.deps, e) || bt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [bt] : xs.call(o, bt) || o.push(bt);
      }
    }
  }
  if (zr && na.has(e))
    return na.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (zr) {
      var c = l.v;
      return ((l.f & Qt) === 0 && l.reactions !== null || ec(l)) && (c = jo(l)), na.set(l, c), c;
    }
    var i = (l.f & Kn) === 0 && !er && bt !== null && (bs || (bt.f & Kn) !== 0), u = (l.f & ia) === 0;
    rs(l) && (i && (l.f |= Kn), Ci(l)), i && !u && (Li(l), $i(l));
  }
  if ($n?.has(e))
    return $n.get(e);
  if ((e.f & Dr) !== 0)
    throw e.v;
  return e.v;
}
function $i(e) {
  if (e.f |= Kn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & ln) !== 0 && (t.f & Kn) === 0 && (Li(
        /** @type {Derived} */
        t
      ), $i(
        /** @type {Derived} */
        t
      ));
}
function ec(e) {
  if (e.v === Zt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (na.has(t) || (t.f & ln) !== 0 && ec(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Jt(e) {
  var t = er;
  try {
    return er = !0, e();
  } finally {
    er = t;
  }
}
const id = ["touchstart", "touchmove"];
function cd(e) {
  return id.includes(e);
}
const Ya = Symbol("events"), tc = /* @__PURE__ */ new Set(), wo = /* @__PURE__ */ new Set();
function nc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || yo.call(t, o), !o.cancelBubble)
      return mr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Qn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function ud(e, t, r, a = {}) {
  var s = nc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Ot(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = nc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ns(() => {
    t.removeEventListener(e, l, o);
  });
}
function V(e, t, r) {
  (t[Ya] ??= {})[e] = r;
}
function Pt(e) {
  for (var t = 0; t < e.length; t++)
    tc.add(e[t]);
  for (var r of wo)
    r(e);
}
let ml = null;
function yo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ml = e;
  var l = 0, c = ml === e && e[Ya];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Ya] = t;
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
    var d = bt, g = ht;
    Wn(null), pr(null);
    try {
      for (var h, v = []; o !== null && o !== t; ) {
        try {
          var _ = o[Ya]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (b) {
          h ? v.push(b) : h = b;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of v)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      e[Ya] = t, delete e.currentTarget, Wn(d), pr(g);
    }
  }
}
const dd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function fd(e) {
  return (
    /** @type {string} */
    dd?.createHTML(e) ?? e
  );
}
function rc(e) {
  var t = $u("template");
  return t.innerHTML = fd(e.replaceAll("<!>", "<!---->")), t.content;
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
  var r = (t & yi) !== 0, a = (t & Su) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = rc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ kr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || ji ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(l)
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
function hd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & yi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        rc(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ kr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ kr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ kr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ kr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kr(u)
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
  return /* @__PURE__ */ hd(e, t, "svg");
}
function sn(e = "") {
  {
    var t = Er(e + "");
    return Aa(t, t), t;
  }
}
function Rn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Er();
  return e.append(t, r), Aa(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let xo = !0;
function D(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[mo] ??= e.nodeValue) && (e[mo] = r, e.nodeValue = `${r}`);
}
function vd(e, t) {
  return gd(e, t);
}
const ds = /* @__PURE__ */ new Map();
function gd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  Ju();
  var i = void 0, u = nd(() => {
    var d = r ?? t.appendChild(Er());
    Fu(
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
          vn
        );
        o && (_.c = o), s && (a.$$events = s), xo = l, i = e(v, a) || {}, xo = !0, Et();
      },
      c
    );
    var g = /* @__PURE__ */ new Set(), h = (v) => {
      for (var _ = 0; _ < v.length; _++) {
        var b = v[_];
        if (!g.has(b)) {
          g.add(b);
          var p = cd(b);
          for (const A of [t, document]) {
            var k = ds.get(A);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ds.set(A, k));
            var S = k.get(b);
            S === void 0 ? (A.addEventListener(b, yo, { passive: p }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return h(Fs(tc)), wo.add(h), () => {
      for (var v of g)
        for (const p of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            ds.get(p)
          ), b = (
            /** @type {number} */
            _.get(v)
          );
          --b == 0 ? (p.removeEventListener(v, yo), _.delete(v), _.size === 0 && ds.delete(p)) : _.set(v, b);
        }
      wo.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return pd.set(i, u), i;
}
let pd = /* @__PURE__ */ new WeakMap();
class Bs {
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
        Ts(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ts(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (zn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Ko(l, u), u.append(Er()), this.#t.set(o, { effect: l, fragment: u });
          } else
            zn(l);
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
      r.includes(a) || (zn(s.effect), this.#t.delete(a));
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
    ), s = Hi();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Er();
        o.append(l), this.#t.set(t, {
          effect: qn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          qn(() => r(this.anchor))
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
function Q(e, t, r = !1) {
  var a = new Bs(e), s = r ? Rr : 0;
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
const md = Symbol("NaN");
function ko(e, t, r) {
  var a = new Bs(e);
  La(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    md), a.ensure(s, r);
  });
}
function Sn(e, t) {
  return t;
}
function _d(e, t, r) {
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
            So(e, Fs(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      Qu(d), d.append(u), e.items.clear();
    }
    So(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function So(e, t, r = !0) {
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
      Ko(o, l);
    } else
      zn(t[s], r);
  }
}
var _l;
function lt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & wi) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Er());
  }
  var d = null, g = /* @__PURE__ */ es(() => {
    var A = r();
    return (
      /** @type {V[]} */
      Io(A) ? A : A == null ? [] : Fs(A)
    );
  }), h, v = /* @__PURE__ */ new Map(), _ = !0;
  function b(A) {
    (S.effect.f & Cn) === 0 && (S.pending.delete(A), S.fallback = d, bd(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & vr) === 0 ? Ts(d) : (d.f ^= vr, Ka(d, null, l)) : ra(d, () => {
      d = null;
    })));
  }
  function p(A) {
    S.pending.delete(A);
  }
  var k = La(() => {
    h = /** @type {V[]} */
    n(g);
    for (var A = h.length, L = /* @__PURE__ */ new Set(), E = (
      /** @type {Batch} */
      ft
    ), R = Hi(), O = 0; O < A; O += 1) {
      var K = h[O], q = a(K, O), C = _ ? null : c.get(q);
      C ? (C.v && Ea(C.v, K), C.i && Ea(C.i, O), R && E.unskip_effect(C.e)) : (C = wd(
        c,
        _ ? l : _l ??= Er(),
        K,
        q,
        O,
        s,
        t,
        r
      ), _ || (C.e.f |= vr), c.set(q, C)), L.add(q);
    }
    if (A === 0 && o && !d && (_ ? d = qn(() => o(l)) : (d = qn(() => o(_l ??= Er())), d.f |= vr)), A > L.size && ru(), !_)
      if (v.set(E, L), R) {
        for (const [G, Y] of c)
          L.has(G) || E.skip_effect(Y.e);
        E.oncommit(b), E.ondiscard(p);
      } else
        b(E);
    n(g);
  }), S = { effect: k, items: c, pending: v, outrogroups: null, fallback: d };
  _ = !1;
}
function Ba(e) {
  for (; e !== null && (e.f & Un) === 0; )
    e = e.next;
  return e;
}
function bd(e, t, r, a, s) {
  var o = (a & gu) !== 0, l = t.length, c = e.items, i = Ba(e.effect.first), u, d = null, g, h = [], v = [], _, b, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      _ = t[k], b = s(_, k), p = /** @type {EachItem} */
      c.get(b).e, (p.f & vr) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (_ = t[k], b = s(_, k), p = /** @type {EachItem} */
    c.get(b).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & Mn) !== 0 && (Ts(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & vr) !== 0)
      if (p.f ^= vr, p === i)
        Ka(p, null, r);
      else {
        var S = d ? d.next : i;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Nr(e, d, p), Nr(e, p, S), Ka(p, S, r), d = p, h = [], v = [], i = Ba(d.next);
        continue;
      }
    if (p !== i) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < v.length) {
          var A = v[0], L;
          d = A.prev;
          var E = h[0], R = h[h.length - 1];
          for (L = 0; L < h.length; L += 1)
            Ka(h[L], A, r);
          for (L = 0; L < v.length; L += 1)
            u.delete(v[L]);
          Nr(e, E.prev, R.next), Nr(e, d, E), Nr(e, R, A), i = A, d = R, k -= 1, h = [], v = [];
        } else
          u.delete(p), Ka(p, i, r), Nr(e, p.prev, p.next), Nr(e, p, d === null ? e.effect.first : d.next), Nr(e, d, p), d = p;
        continue;
      }
      for (h = [], v = []; i !== null && i !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(i), v.push(i), i = Ba(i.next);
      if (i === null)
        continue;
    }
    (p.f & vr) === 0 && h.push(p), d = p, i = Ba(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (So(e, Fs(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var O = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Mn) === 0 && O.push(p);
    for (; i !== null; )
      (i.f & Mn) === 0 && i !== e.fallback && O.push(i), i = Ba(i.next);
    var K = O.length;
    if (K > 0) {
      var q = (a & wi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < K; k += 1)
          O[k].nodes?.a?.measure();
        for (k = 0; k < K; k += 1)
          O[k].nodes?.a?.fix();
      }
      _d(e, O, q);
    }
  }
  o && Qn(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function wd(e, t, r, a, s, o, l, c) {
  var i = (l & hu) !== 0 ? (l & pu) === 0 ? /* @__PURE__ */ Gu(r, !1, !1) : oa(r) : null, u = (l & vu) !== 0 ? oa(s) : null;
  return {
    v: i,
    i: u,
    e: qn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function Ka(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & vr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ts(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Nr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function as(e, t, ...r) {
  var a = new Bs(e);
  La(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Rr);
}
function yd(e, t, r) {
  var a = new Bs(e);
  La(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Rr);
}
const xd = () => performance.now(), Sr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => xd(),
  tasks: /* @__PURE__ */ new Set()
};
function ac() {
  const e = Sr.now();
  Sr.tasks.forEach((t) => {
    t.c(e) || (Sr.tasks.delete(t), t.f());
  }), Sr.tasks.size !== 0 && Sr.tick(ac);
}
function kd(e) {
  let t;
  return Sr.tasks.size === 0 && Sr.tick(ac), {
    promise: new Promise((r) => {
      Sr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Sr.tasks.delete(t);
    }
  };
}
function fs(e, t) {
  mr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Sd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function bl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Sd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Md = (e) => e;
function Ed(e, t, r) {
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
        c = As(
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
  var s = (e & yu) !== 0, o = (e & xu) !== 0, l = s && o, c = (e & ku) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, v;
  function _() {
    return mr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var b = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        v?.abort(), v?.reset?.();
        return;
      }
      o || h?.abort(), h = As(
        t,
        _(),
        v,
        1,
        () => {
          fs(t, "introstart");
        },
        () => {
          fs(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, v = As(
        t,
        _(),
        h,
        0,
        () => {
          fs(t, "outrostart");
        },
        () => {
          fs(t, "outroend"), A?.();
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
  if ((p.nodes.t ??= []).push(b), s && xo) {
    var k = c;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Rr) !== 0; )
        for (; (S = S.parent) && (S.f & Yn) === 0; )
          ;
      k = !S || (S.f & ia) !== 0;
    }
    k && Ca(() => {
      Jt(() => b.in());
    });
  }
}
function As(e, t, r, a, s, o) {
  var l = a === 1;
  if (Vc(t)) {
    var c, i = !1;
    return Qn(() => {
      if (!i) {
        var k = t({ direction: l ? "in" : "out" });
        c = As(e, k, r, a, s, o);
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
      abort: St,
      deactivate: St,
      reset: St,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: g, easing: h = Md } = t;
  var v = [];
  if (l && r === void 0 && (g && g(0, 1), d)) {
    var _ = bl(d(0, 1));
    v.push(_, _);
  }
  var b = () => 1 - a, p = e.animate(v, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), L = [];
    if (A > 0) {
      var E = !1;
      if (d)
        for (var R = Math.ceil(A / 16.666666666666668), O = 0; O <= R; O += 1) {
          var K = k + S * h(O / R), q = bl(d(K, 1 - K));
          L.push(q), E ||= q.overflow === "hidden";
        }
      E && (e.style.overflow = "hidden"), b = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + S * h(C / A);
      }, g && kd(() => {
        if (p.playState !== "running") return !1;
        var C = b();
        return g(C, 1 - C), !0;
      });
    }
    p = e.animate(L, { duration: A, fill: "forwards" }), p.onfinish = () => {
      b = () => a, g?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = St);
    },
    deactivate: () => {
      o = St;
    },
    reset: () => {
      a === 0 && g?.(1, 0);
    },
    t: () => b()
  };
}
function Gt(e, t, r) {
  Ca(() => {
    var a = Jt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function sc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = sc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Td() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = sc(e)) && (a && (a += " "), a += t);
  return a;
}
function Uo(e) {
  return typeof e == "object" ? Td(e) : e ?? "";
}
const wl = [...` 	
\r\f \v\uFEFF`];
function Ad(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || wl.includes(a[l - 1])) && (c === a.length || wl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function yl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Rd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += yl(a)), s && (r += yl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function qe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[go]
  );
  if (l !== r || l === void 0) {
    var c = Ad(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[go] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Vs(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Lt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[po]
  );
  if (s !== t) {
    var o = Rd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[po] = t;
  } else a && (Array.isArray(a) ? (Vs(e, r?.[0], a[0]), Vs(e, r?.[1], a[1], "important")) : Vs(e, r, a));
  return a;
}
function Ua(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Io(t))
      return Tu();
    for (var a of e.options)
      a.selected = t.includes(xl(a));
    return;
  }
  for (a of e.options) {
    var s = xl(a);
    if (Zu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function hs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ua(e, e.__value);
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
  }), ns(() => {
    t.disconnect();
  });
}
function xl(e) {
  return "__value" in e ? e.__value : e.value;
}
const zd = Symbol("is custom element"), Pd = Symbol("is html"), Cd = eu ? "progress" : "PROGRESS";
function Ir(e, t) {
  var r = Wo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Cd) || (e.value = t ?? "");
}
function Ld(e, t) {
  var r = Wo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function le(e, t, r, a) {
  var s = Wo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[$c] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Od(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Wo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[bi] ??= {
      [zd]: e.nodeName.includes("-"),
      [Pd]: e.namespaceURI === Mu
    }
  );
}
var kl = /* @__PURE__ */ new Map();
function Od(e) {
  var t = e.getAttribute("is") || e.nodeName, r = kl.get(t);
  if (r) return r;
  kl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Uc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = pi(s);
  }
  return r;
}
function oc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Nu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Xs(e) ? Zs(o) : o, r(o), ft !== null && a.add(ft), await Br(), o !== (o = t())) {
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
  Jt(t) == null && e.value && (r(Xs(e) ? Zs(e.value) : e.value), ft !== null && a.add(ft)), js(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        ft
      );
      if (a.has(o))
        return;
    }
    Xs(e) && s === Zs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Xs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Zs(e) {
  return e === "" ? null : +e;
}
class Go {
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
          Go.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Nd = /* @__PURE__ */ new Go({
  box: "border-box"
});
function qr(e, t, r) {
  var a = Nd.observe(e, () => r(e[t]));
  Ca(() => (Jt(() => r(e[t])), a));
}
function Js(e, t) {
  return e === t || e?.[ta] === t;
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
    return js(() => {
      l = c, c = [], Jt(() => {
        Js(r(...c), e) || (t(e, ...c), l && Js(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & vo; )
        i = i.parent;
      const u = () => {
        c && Js(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Id(e, t, r = t) {
  var a = e === "x", s = () => mr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  js(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Ca(s), ns(() => {
    removeEventListener("scroll", s);
  });
}
function lc(e, t) {
  Ou(window, ["resize"], () => mr(() => t(window[e])));
}
function $(e, t, r, a) {
  var s = !0, o = (r & bu) !== 0, l = (r & wu) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Za(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? Jt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let g;
  if (o) {
    var h = ta in e || Qc in e;
    g = wa(e, t)?.set ?? (h && t in e ? (L) => e[t] = L : void 0);
  }
  var v, _ = !1;
  o ? [v, _] = Cu(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = d(), g && (iu(), g(v)));
  var b;
  if (b = () => {
    var L = (
      /** @type {V} */
      e[t]
    );
    return L === void 0 ? d() : (i = !0, L);
  }, (r & _u) === 0)
    return b;
  if (g) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(L, E) {
        return arguments.length > 0 ? ((!E || p || _) && g(E ? b() : L), L) : b();
      })
    );
  }
  var k = !1, S = ((r & mu) !== 0 ? Za : es)(() => (k = !1, b()));
  o && n(S);
  var A = (
    /** @type {Effect} */
    ht
  );
  return (
    /** @type {() => V} */
    (function(L, E) {
      if (arguments.length > 0) {
        const R = E ? n(S) : o ? Rt(L) : L;
        return w(S, R), k = !0, c !== void 0 && (c = R), L;
      }
      return zr && k || (A.f & Cn) !== 0 ? S.v : n(S);
    })
  );
}
function pn(e) {
  vn === null && tu(), zt(() => {
    const t = Jt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Fd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Fd);
function Dd(e) {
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
  const r = await fetch(e + Dd(t));
  if (!r.ok) {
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
function Sl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const qt = {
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
  counts: (e, t) => hr("/api/triage/counts", { ...Sl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => hr("/api/triage/files"),
  screen: (e, t = {}) => hr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => hr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => hr("/api/triage/page", { ...Sl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => hr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Gr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Gr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Gr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Gr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Gr("/api/stack", e),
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
  rebuildStatus: () => hr("/api/triage/rebuild")
};
function jd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Bd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Ml = ["B", "KB", "MB", "GB", "TB"];
function Ln(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Ml.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Ml[r]}`;
}
function dt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [qd, Hd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Tr(e, t = "long") {
  return (t === "long" ? qd : Hd).format(qs(e));
}
const Yd = new Intl.DateTimeFormat(void 0, { month: "long" }), Vo = new Intl.DateTimeFormat(void 0, { month: "short" }), Kd = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ic = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function qs(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Ud(e) {
  return e ? { name: Vo.format(qs(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Wd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = qs(e);
  return {
    month: Vo.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: ic.format(r)
  };
}
function Gd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = qs(e), s = e.slice(0, 4), o = Kd.format(a), l = ic.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Yd : Vo).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Xo = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], cc = "photos.days";
function Vd() {
  const e = localStorage.getItem(cc);
  return Xo.some(({ value: t }) => t === e) ? e : "above";
}
function Xd(e) {
  return localStorage.setItem(cc, e), e;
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
const El = 2e3, Bn = {
  status: () => yr(""),
  drives: () => yr("/drives"),
  shots: () => yr("/shots"),
  pick: () => yr("/pick", {}),
  scan: (e) => yr("/scan", e === void 0 ? {} : { source: e }),
  add: () => yr("/add", {}),
  stop: () => yr("/stop", {}),
  drop: () => yr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += El)
      await yr("/choose", { [e]: t.slice(r, r + El) });
  }
}, Mo = (e) => `/api/import/t/${e.s}.webp`, Zd = (e) => `/api/import/p/${e.s}.webp`, Jd = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Rs = (e) => Jd[e.hint], uc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Eo = (e) => e ? Tr(e) : "No reliable date";
function Qd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Hs(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const To = (e, t, r = t + "s") => `${dt(e)} ${e === 1 ? t : r}`, Ao = (e, t) => [e && To(e, "photo"), t && To(t, "video")].filter(Boolean).join(" and "), Ro = "http://www.w3.org/2000/svg", Zr = {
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
}, $d = [
  { dark: "tint", light: "tintLight", base: Zr },
  { dark: "sheet", light: "sheetLight", base: Mr },
  { dark: "control", light: "controlLight", base: Mr },
  { dark: "ink", light: "inkLight", base: Mr },
  { dark: "tally", light: "tallyLight", base: Mr },
  { dark: "tallyInk", light: "tallyInkLight", base: Mr }
], zo = /* @__PURE__ */ new Set();
let Hn = { ...Mr };
function ef() {
  return Hn;
}
function Qs(e) {
  Hn = rf(e), Zo();
  for (const t of zo) t(Hn);
  return Hn;
}
function tf(e) {
  return zo.add(e), () => zo.delete(e);
}
function Wa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function nf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: on(Wa(e.r, t.r), 0, 255),
    g: on(Wa(e.g, t.g), 0, 255),
    b: on(Wa(e.b, t.b), 0, 255),
    a: on(Wa(e.a, t.a), 0, 1)
  };
}
function rf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Mr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = nf(t[a], s) : r[a] = Wa(t[a], s);
  return r;
}
function Dn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Yt(a, 3)})`;
}
function Yt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Tl(e, t) {
  const r = 0.4 + on(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - on(t, 0, 100) / 100) };
}
function Al(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? on(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return on(o ** (0.1 + on(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const af = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function sf(e, t, r) {
  const a = on(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let v = 0; v <= u; v++) {
    const _ = v / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const g = [], h = (v, _, b, p) => {
    let k = Math.atan2(v, -_);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const A = Yt(Al(S, r), 3);
    g.push(`rgba(255, 255, 255, ${A}) ${Yt(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, _, b] of af)
    for (let p = 0; p <= u; p++) {
      const [k, S] = d[b ? u - p : p];
      h(v * (c + k), _ * (i + S), v * k ** (a - 1), -_ * S ** (a - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Yt(Al(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function Zo() {
  const e = Hn, t = document.documentElement.style, r = Tl(e.refFresnelRange, e.refFresnelHardness), a = Tl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Yt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Yt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(e.tint)), t.setProperty("--glass-tint-light", Dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(e.control)), t.setProperty("--glass-ctl-light", Dn(e.controlLight)), t.setProperty("--glass-text-dark", Dn(e.ink)), t.setProperty("--glass-text-light", Dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(e.tally)), t.setProperty("--glass-tint-tally-light", Dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Yt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Yt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Yt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Yt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Yt(e.shadowX)}px ${Yt(-e.shadowY)}px ${Yt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Yt(on(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Yt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Yt(Math.log2(on(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Yt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Yt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Yt(on(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Yt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Yt(a.blur)}px`);
}
function on(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function of(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const lf = 0.75;
function cf(e, t, r) {
  const a = e / 2, s = t / 2, o = on(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (h, v) => of(h - a, v - s, a, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const v = 1 - h / d, _ = Math.asin(on(v * v, 0, 1)), b = Math.asin(on(Math.sin(_) / i, 0, 1));
    g[h] = Math.tan(_ - b) * c;
  }
  return (h, v) => {
    const _ = Math.max(-u(h, v), lf);
    if (_ >= c) return null;
    const b = g[Math.round(_ / c * d)];
    if (b === 0) return null;
    const p = 0.75, k = u(h + p, v) - u(h - p, v), S = u(h, v + p) - u(h, v - p), A = Math.hypot(k, S);
    if (A === 0) return null;
    const L = -b / A;
    return { dx: k * L, dy: S * L };
  };
}
function uf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let v = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const k = a((p + 0.5) / r, (b + 0.5) / r);
      if (!k) continue;
      const S = b * s + p;
      g[S] = k.dx, h[S] = k.dy;
      const A = Math.hypot(k.dx, k.dy);
      A > v && (v = A);
    }
  const _ = v > 0 ? 127 / v : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + on(Math.round(g[b] * _), -127, 127), u[p + 1] = 128 + on(Math.round(h[b] * _), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const $s = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function eo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Yt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const df = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let va = null, ff = 0;
function hf() {
  if (va) return va;
  const e = document.createElementNS(Ro, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), va = document.createElementNS(Ro, "defs"), e.appendChild(va), document.body.appendChild(e), va.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${df}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, va;
}
function Vt(e) {
  const t = `glass-refract-${++ff}`, r = document.createElementNS(Ro, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), hf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function g() {
    e.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function h() {
    const L = getComputedStyle(e), E = L.borderTopLeftRadius, R = Number.parseFloat(L.getPropertyValue("--glass-roundness"));
    return {
      ...Hn,
      shapeRadius: E.endsWith("px") ? Number.parseFloat(E) : Hn.shapeRadius,
      shapeRoundness: R ? 2 ** R : Hn.shapeRoundness
    };
  }
  function v() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", sf(a, s, h()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const L = h(), E = uf(a, s, o, cf(a, s, L)), R = L.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + eo(E.scale * (1 + R), $s[0], "r") + eo(E.scale, $s[1], "g") + eo(E.scale * (1 - R), $s[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, g();
    const O = getComputedStyle(e).backdropFilter.includes("url(");
    O || (d = "", g()), e.classList.toggle("bends", O), u = i.map((K) => Hn[K]).join(" ");
  }
  function b() {
    c || (c = requestAnimationFrame(() => {
      c = 0, _();
    }));
  }
  const p = new ResizeObserver(([L]) => {
    const E = L.borderBoxSize?.[0], R = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(L.contentRect.width), h: Math.round(L.contentRect.height) };
    R.w === a && R.h === s || (a = R.w, s = R.h, v(), b());
  });
  p.observe(e);
  let k = null;
  function S() {
    k?.removeEventListener("change", S), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", S), b();
  }
  S();
  const A = tf(() => {
    v(), i.map((L) => Hn[L]).join(" ") !== u ? b() : g();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), A(), p.disconnect(), k.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var vf = /* @__PURE__ */ P('<h2 class="svelte-6fjrsh"> </h2>'), gf = /* @__PURE__ */ P("<section><!> <!></section>");
function Jo(e, t) {
  let r = $(t, "title", 3, ""), a = $(t, "middle", 3, !1);
  var s = gf();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = vf(), g = f(d);
      j(() => D(g, r())), x(u, d);
    };
    Q(l, (u) => {
      r() && u(c);
    });
  }
  var i = m(l, 2);
  as(i, () => t.children), Gt(s, (u) => Vt?.(u)), j(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var pf = /* @__PURE__ */ P('<span class="where svelte-7wjaef"> </span>'), mf = /* @__PURE__ */ mn('<path d="m15 25 6.5 6.5L34 18"></path>'), _f = /* @__PURE__ */ mn('<path d="M24 14v13M24 33.5v.1"></path>'), bf = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), wf = /* @__PURE__ */ P(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), yf = /* @__PURE__ */ P('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), xf = /* @__PURE__ */ P('<li class="dim svelte-7wjaef"> </li>'), kf = /* @__PURE__ */ P('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Sf = /* @__PURE__ */ P('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Mf = /* @__PURE__ */ P('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Ef(e, t) {
  Mt(t, !0);
  const r = (c) => {
    var i = pf(), u = f(i);
    j(
      (d) => {
        le(i, "title", t.batch.source), D(u, d);
      },
      [() => Hs(t.batch.source)]
    ), x(c, i);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      Ao(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Ln(n(a).bytes)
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
  Jo(e, {
    middle: !0,
    children: (c, i) => {
      var u = Mf(), d = We(u);
      let g;
      var h = m(f(d));
      {
        var v = (K) => {
          var q = mf();
          x(K, q);
        }, _ = (K) => {
          var q = _f();
          x(K, q);
        };
        Q(h, (K) => {
          n(a).complete ? K(v) : K(_, -1);
        });
      }
      var b = m(d, 2);
      {
        var p = (K) => {
          var q = bf(), C = m(We(q), 2), G = m(f(C));
          r(G), x(K, q);
        }, k = (K) => {
          var q = wf(), C = m(We(q), 2), G = f(C);
          r(G), x(K, q);
        }, S = (K) => {
          var q = kf(), C = m(We(q), 2), G = f(C), Y = m(G);
          r(Y);
          var te = m(Y), de = m(C, 2), Ce = f(de);
          lt(Ce, 17, () => n(a).problems, (X) => X.name + X.why, (X, Ne) => {
            var ge = yf(), ce = f(ge), ke = f(ce), re = m(ce, 2), pe = f(re);
            j(() => {
              D(ke, n(Ne).name), D(pe, n(Ne).why);
            }), x(X, ge);
          });
          var ie = m(Ce, 2);
          {
            var ve = (X) => {
              var Ne = xf(), ge = f(Ne);
              j((ce) => D(ge, `and ${ce ?? ""} more`), [
                () => dt(n(a).problem_count - n(a).problems.length)
              ]), x(X, Ne);
            };
            Q(ie, (X) => {
              n(a).problem_count > n(a).problems.length && X(ve);
            });
          }
          j(
            (X) => {
              D(G, `${X ?? ""} in `), D(te, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => To(n(a).problem_count, "file")]
          ), x(K, q);
        };
        Q(b, (K) => {
          n(a).complete ? K(p) : n(a).checked ? K(S, -1) : K(k, 1);
        });
      }
      var A = m(b, 2);
      lt(A, 21, () => n(l), ([K, q]) => K, (K, q) => {
        var C = /* @__PURE__ */ F(() => ea(n(q), 2));
        let G = () => n(C)[0], Y = () => n(C)[1];
        var te = Sf(), de = f(te), Ce = f(de), ie = m(de), ve = f(ie);
        j(() => {
          D(Ce, G()), D(ve, Y());
        }), x(K, te);
      });
      var L = m(A, 2), E = f(L), R = m(E, 2), O = f(R);
      j(() => {
        g = qe(d, 0, "mark svelte-7wjaef", null, g, { bad: !n(a).complete }), D(O, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", E, function(...K) {
        t.onread?.apply(this, K);
      }), V("click", R, () => {
        t.onread(), location.assign("/");
      }), x(c, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Pt(["click"]);
const Tf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Qo(e) {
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
  const o = qa(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = Tf[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = qa(d)[qa(d).indexOf(t) + u];
    else if (d) {
      const g = qa(d);
      c = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const g = [...r.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], v = h ? qa(h) : [];
      c = v.find((_) => _.dataset.current === "true") ?? v[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function qa(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function zs(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ps(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Af = /* @__PURE__ */ P('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Rf = /* @__PURE__ */ P('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function dc(e, t) {
  Mt(t, !0);
  let r = $(t, "items", 19, () => []), a = $(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
  zt(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var i = Rf();
  Ot("pointerdown", en, (d) => n(s) && !n(s).contains(d.target) && a()()), Ot("scroll", en, () => a()()), Ot("blur", en, () => a()()), Ot("keydown", en, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  lt(i, 21, r, (d) => d.label, (d, g) => {
    var h = Af(), v = f(h), _ = f(v);
    j(() => D(_, n(g).label)), V("click", h, () => c(n(g))), x(d, h);
  }), gn(i, (d) => w(s, d), () => n(s)), Gt(i, (d) => Vt?.(d)), j(() => u = Lt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), V("keydown", i, function(...d) {
    Qo?.apply(this, d);
  }), V("contextmenu", i, (d) => d.preventDefault()), rr(1, i, () => zs, () => ({ duration: 140 })), rr(2, i, () => zs, () => ({ duration: 90 })), x(e, i), Et();
}
Pt(["keydown", "contextmenu", "click"]);
var zf = /* @__PURE__ */ P('<button class="menu svelte-boz1c"> </button>'), Pf = /* @__PURE__ */ P('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function to(e, t) {
  Mt(t, !0);
  let r = $(t, "no", 3, "Keep reviewing"), a = $(t, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  zt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Pf(), l = f(o), c = f(l), i = f(c), u = m(c, 2);
  as(u, () => t.children);
  var d = m(u, 2), g = f(d);
  {
    var h = (p) => {
      var k = zf(), S = f(k);
      j(() => D(S, r())), V("click", k, function(...A) {
        t.onno?.apply(this, A);
      }), x(p, k);
    };
    Q(g, (p) => {
      r() && p(h);
    });
  }
  var v = m(g, 2);
  let _;
  var b = f(v);
  Gt(o, (p) => Vt?.(p)), gn(o, (p) => w(s, p), () => n(s)), j(() => {
    le(o, "aria-label", t.title), D(i, t.title), _ = qe(v, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), D(b, t.yes);
  }), Ot("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), V("click", o, (p) => p.target === n(s) && t.onno()), V("keydown", o, (p) => p.stopPropagation()), V("click", v, function(...p) {
    t.onyes?.apply(this, p);
  }), x(e, o), Et();
}
Pt(["click", "keydown"]);
const Vr = 236, Cf = 300, ba = 6, ws = 8, Po = 12, Lf = 42, Rl = 58, fc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function hc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: uc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Of(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = zl(r, s, a, t)), s = [];
  }, l = hc(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    r.push({ day: c, top: a, height: Rl, indices: u }), a += Rl;
    for (const d of i) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xr([g], t) < Vr * 0.8) {
        o();
        const _ = [[]];
        for (const p of d.items)
          Xr([{ unit: d, items: _.at(-1) }], t) <= Vr && _.push([]), _.at(-1).push(p);
        const b = Xr([{ unit: d, items: _[0] }], t);
        _.forEach((p, k) => {
          const S = k === _.length - 1;
          a = zl(r, [{ unit: d, items: p, first: !k, last: S }], a, t, b);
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
const xa = (e) => e.unit.items.length > 1;
function vc(e, t) {
  return xa(e) || xa(t) ? Po : ba;
}
function Xr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ba * (s.items.length - 1) + (xa(s) ? ws * 2 : 0), o && (r -= vc(e[o - 1], s));
    for (const l of s.items) a += fc(l);
  }), a ? r / a : 1 / 0;
}
function zl(e, t, r, a, s = 0) {
  const o = Xr(t, a), l = s ? Math.min(o, s) : o <= Cf ? o : Vr, c = Math.round(l), i = t.some(xa), { first: u, last: d } = t[0], g = i && u ? Lf : 0, h = d ? ws : ba;
  i && e.at(-1)?.panels?.length === 0 && (r += Po - ba);
  const v = [], _ = [];
  let b = 0;
  t.forEach((k, S) => {
    S && (b += vc(t[S - 1], k));
    const A = Math.round(b);
    if (xa(k) && (b += ws), k.items.forEach((L, E) => {
      E && (b += ba);
      const R = Math.round(b);
      b += fc(L) * l, v.push({ index: L.index, twin: L.twin, x: R, y: g, w: Math.round(b) - R, h: c });
    }), xa(k)) {
      b += ws;
      const { g: L, size: E } = k.unit, R = s ? a : Math.round(b) - A;
      _.push({ g: L, size: E, x: A, w: R, h: g + c + h, label: u, last: d });
    }
  });
  const p = g + c + (i ? h : 0);
  return e.push({ top: r, height: p, tiles: v, panels: _ }), r + p + (i ? d ? Po : 0 : ba);
}
function Nf(e, t, r) {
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
function If(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function no(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const ys = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function gc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Ff = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Pl(e, t, r, a = gc(t)) {
  const s = t.filter((l) => ys[e].has(l, a, r)), o = hc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function Df(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function pc(e) {
  try {
    const t = Uint8Array.from(atob(e), (Y) => Y.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, g = a >> 15, h = Math.max(3, g ? i ? 5 : 7 : a & 7), v = Math.max(3, g ? a & 7 : i ? 5 : 7);
    let _ = i ? 6 : 5, b = 0;
    const p = (Y, te, de) => {
      const Ce = [];
      for (let ie = 0; ie < te; ie++)
        for (let ve = ie ? 0 : 1; ve * te < Y * (te - ie); ve++) {
          const X = t[_ + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          Ce.push((X / 7.5 - 1) * de);
        }
      return Ce;
    }, k = p(h, v, c), S = p(3, 3, u * 1.25), A = p(3, 3, d * 1.25), L = h / v, E = Math.max(1, Math.round(L > 1 ? 32 : 32 * L)), R = Math.max(1, Math.round(L > 1 ? 32 / L : 32)), O = document.createElement("canvas");
    O.width = E, O.height = R;
    const K = O.getContext("2d", { willReadFrequently: !0 }), q = K.createImageData(E, R), C = [], G = [];
    for (let Y = 0, te = 0; Y < R; Y++)
      for (let de = 0; de < E; de++, te += 4) {
        let Ce = s, ie = o, ve = l;
        for (let ce = 0; ce < h; ce++) C[ce] = Math.cos(Math.PI / E * (de + 0.5) * ce);
        for (let ce = 0; ce < v; ce++) G[ce] = Math.cos(Math.PI / R * (Y + 0.5) * ce);
        for (let ce = 0, ke = 0; ce < v; ce++)
          for (let re = ce ? 0 : 1; re * v < h * (v - ce); re++, ke++)
            Ce += k[ke] * C[re] * G[ce] * 2;
        for (let ce = 0, ke = 0; ce < 3; ce++)
          for (let re = ce ? 0 : 1; re < 3 - ce; re++, ke++) {
            const pe = C[re] * G[ce] * 2;
            ie += S[ke] * pe, ve += A[ke] * pe;
          }
        const X = Ce - 2 / 3 * ie, Ne = (3 * Ce - X + ve) / 2, ge = Ne - ve;
        q.data[te] = Math.max(0, Math.min(255, Math.round(255 * Ne))), q.data[te + 1] = Math.max(0, Math.min(255, Math.round(255 * ge))), q.data[te + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), q.data[te + 3] = 255;
      }
    return K.putImageData(q, 0, 0), O.toDataURL();
  } catch {
    return null;
  }
}
var jf = /* @__PURE__ */ P("<span> </span>"), Bf = /* @__PURE__ */ P('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), qf = /* @__PURE__ */ P('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Hf(e, t) {
  Mt(t, !0);
  const r = /* @__PURE__ */ F(() => [
    t.best && "Best",
    Rs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = qf();
  let s, o;
  var l = f(a), c = f(l), i = m(l, 2);
  lt(i, 20, () => n(r), (v) => v, (v, _) => {
    var b = jf();
    let p;
    var k = f(b);
    j(
      (S) => {
        p = qe(b, 1, "svelte-1q5l86f", null, p, S), D(k, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Rs(t.shot) })
      ]
    ), x(v, b);
  });
  var u = m(i, 2), d = f(u);
  {
    var g = (v) => {
      var _ = sn("Discard");
      x(v, _);
    }, h = (v) => {
      var _ = Bf(), b = We(_), p = f(b);
      j(() => D(p, t.shot.old ? "Turned down before" : "Discarded")), x(v, _);
    };
    Q(d, (v) => {
      t.kept ? v(g) : v(h, -1);
    });
  }
  j(
    (v, _) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), le(a, "data-shot", t.shot.s), le(a, "data-at", t.box.index), o = Lt(a, "", o, v), le(l, "aria-label", t.shot.files[0]), le(c, "src", _), le(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${pc(t.shot.th)})` : null
      }),
      () => Mo(t.shot)
    ]
  ), V("contextmenu", a, function(...v) {
    t.onmenu?.apply(this, v);
  }), V("click", l, function(...v) {
    t.onopen?.apply(this, v);
  }), V("click", u, function(...v) {
    t.onflip?.apply(this, v);
  }), x(e, a), Et();
}
Pt(["contextmenu", "click"]);
const mc = "photos.theme", _c = "dark";
function $o() {
  return document.documentElement.dataset.theme === "light" ? "light" : _c;
}
function Yf() {
  const e = localStorage.getItem(mc), t = e === "dark" || e === "light" ? e : _c;
  return document.documentElement.dataset.theme = t, t;
}
function el(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(mc, e), e;
}
var Kf = /* @__PURE__ */ mn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Uf = /* @__PURE__ */ mn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Wf = /* @__PURE__ */ P('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Co(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(Rt($o()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Wf(), o = f(s), l = f(o);
  {
    var c = (u) => {
      var d = Kf();
      x(u, d);
    }, i = (u) => {
      var d = Uf();
      x(u, d);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  j(() => {
    le(s, "title", n(a)), le(s, "aria-label", n(a));
  }), V("click", s, () => w(r, el(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), Et();
}
Pt(["click"]);
var Gf = /* @__PURE__ */ P('<h1 class="svelte-1i8pk67">Add photos</h1>'), Vf = /* @__PURE__ */ P('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function bc(e, t) {
  Mt(t, !0);
  let r = $(t, "children", 3, void 0), a = $(t, "wide", 3, !1), s = $(t, "height", 15, 0);
  var o = Vf();
  let l;
  var c = f(o), i = f(c), u = f(i), d = m(i, 2), g = f(d);
  {
    var h = (p) => {
      var k = Rn(), S = We(k);
      as(S, r), x(p, k);
    }, v = (p) => {
      var k = Gf();
      x(p, k);
    };
    Q(g, (p) => {
      r() ? p(h) : p(v, -1);
    });
  }
  var _ = m(d, 2), b = f(_);
  Co(b, {}), Gt(c, (p) => Vt?.(p)), Ca(() => qr(c, "clientHeight", s)), j(() => l = qe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), x(e, o), Et();
}
Pt(["click"]);
var Xf = /* @__PURE__ */ P('<span class="hint svelte-nogjv9"> </span>'), Zf = /* @__PURE__ */ P('<img alt="" decoding="sync" draggable="false"/>'), Jf = /* @__PURE__ */ P('<figcaption class="svelte-nogjv9">New</figcaption>'), Qf = /* @__PURE__ */ P('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), $f = /* @__PURE__ */ P('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), eh = /* @__PURE__ */ P('<span class="best svelte-nogjv9">Best</span> ', 1), th = /* @__PURE__ */ P('<span class="which svelte-nogjv9"><!> alike</span>'), nh = /* @__PURE__ */ P('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), rh = /* @__PURE__ */ P('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function ah(e, t) {
  Mt(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((Z) => Z.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const Z = t.members.findIndex((Xe) => Xe.g === n(a).g), ze = t.members.filter((Xe) => Xe.g === n(a).g).length, Ue = ze > r ? t.index : Z + Math.floor((ze - 1) / 2), et = Math.max(0, Math.min(Ue - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(et, et + r).map((Xe, He) => ({ item: Xe, at: et + He }));
  }), l = /* @__PURE__ */ F(() => t.members.map((Z, ze) => ({ item: Z, at: ze })).filter(({ item: Z, at: ze }) => Math.abs(ze - t.index) < 2 || Z.g === n(a).g && Math.abs(ze - t.index) < 12));
  let c = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(0);
  function u(Z) {
    if (!Z.w || !Z.h) return { w: n(c), h: n(i) };
    const ze = Math.min(n(c) / Z.w, n(i) / Z.h);
    return { w: Math.round(Z.w * ze), h: Math.round(Z.h * ze) };
  }
  let d = /* @__PURE__ */ ee(null);
  zt(() => {
    n(d).showModal(), n(d).focus();
  });
  let g = /* @__PURE__ */ ee(null);
  zt(() => {
    t.index, n(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = rh(), v = f(h), _ = f(v), b = f(_), p = m(_, 2), k = f(p), S = m(p, 2);
  {
    var A = (Z) => {
      var ze = Xf(), Ue = f(ze);
      j((et) => D(Ue, et), [() => Rs(n(a))]), x(Z, ze);
    }, L = /* @__PURE__ */ F(() => Rs(n(a)));
    Q(S, (Z) => {
      n(L) && Z(A);
    });
  }
  var E = m(S, 4), R = f(E), O = m(E, 2);
  Gt(O, (Z) => Vt?.(Z));
  var K = m(v, 2), q = f(K);
  Gt(q, (Z) => Vt?.(Z));
  var C = m(q, 2);
  let G;
  var Y = f(C);
  lt(Y, 21, () => n(l), ({ item: Z, at: ze }) => Z.s, (Z, ze) => {
    let Ue = () => n(ze).item, et = () => n(ze).at;
    const Xe = /* @__PURE__ */ F(() => u(Ue()));
    var He = Zf();
    let Ke, xe;
    j(
      (Pe, Ie) => {
        le(He, "src", Pe), Ke = qe(He, 1, "svelte-nogjv9", null, Ke, { now: et() === t.index }), xe = Lt(He, "", xe, Ie);
      },
      [
        () => Zd(Ue()),
        () => ({
          width: `${n(Xe).w ?? ""}px`,
          height: `${n(Xe).h ?? ""}px`,
          "background-image": `url(${Mo(Ue()) ?? ""})`
        })
      ]
    ), x(Z, He);
  });
  var te = m(Y, 2);
  {
    var de = (Z) => {
      var ze = Jf();
      x(Z, ze);
    };
    Q(te, (Z) => {
      n(s) && Z(de);
    });
  }
  var Ce = m(C, 2);
  {
    var ie = (Z) => {
      const ze = /* @__PURE__ */ F(() => u(n(s)));
      var Ue = Qf(), et = f(Ue), Xe = f(et);
      let He;
      var Ke = m(et, 2), xe = f(Ke);
      j(
        (Pe) => {
          le(Xe, "src", `/d/${n(s).s ?? ""}.webp`), He = Lt(Xe, "", He, {
            width: `${n(ze).w ?? ""}px`,
            height: `${n(ze).h ?? ""}px`
          }), D(xe, `Already in your library${Pe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Eo(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(Z, Ue);
    };
    Q(Ce, (Z) => {
      n(s) && Z(ie);
    });
  }
  var ve = m(Ce, 2);
  Gt(ve, (Z) => Vt?.(Z));
  var X = m(K, 2), Ne = f(X);
  lt(Ne, 21, () => n(o), ({ item: Z, at: ze }) => Z.s, (Z, ze) => {
    let Ue = () => n(ze).item, et = () => n(ze).at;
    var Xe = $f();
    let He;
    var Ke = f(Xe);
    j(
      (xe) => {
        He = qe(Xe, 1, "small svelte-nogjv9", null, He, {
          now: et() === t.index,
          out: !t.kept[Ue().s],
          linked: et() > 0 && t.members[et() - 1].g === Ue().g
        }), le(Xe, "aria-label", Ue().files[0]), le(Ke, "src", xe);
      },
      [() => Mo(Ue())]
    ), V("click", Xe, () => t.ongo(et() - t.index)), x(Z, Xe);
  }), gn(Ne, (Z) => w(g, Z), () => n(g));
  var ge = m(Ne, 2), ce = f(ge);
  {
    var ke = (Z) => {
      var ze = th(), Ue = f(ze);
      {
        var et = (He) => {
          var Ke = eh(), xe = m(We(Ke));
          j(() => D(xe, ` of ${t.group.length ?? ""}`)), x(He, Ke);
        }, Xe = (He) => {
          var Ke = sn();
          j((xe) => D(Ke, `${xe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(He, Ke);
        };
        Q(Ue, (He) => {
          t.best ? He(et) : He(Xe, -1);
        });
      }
      x(Z, ze);
    };
    Q(ce, (Z) => {
      t.group.length > 1 && Z(ke);
    });
  }
  var re = m(ce, 2);
  let pe;
  var ye = f(re), Se = m(re, 2), Te = f(Se), me = m(Te), $e = f(me), Me = m(Se, 2);
  {
    var Le = (Z) => {
      var ze = nh();
      V("click", ze, function(...Ue) {
        t.onbest?.apply(this, Ue);
      }), x(Z, ze);
    };
    Q(Me, (Z) => {
      t.group.length > 1 && Z(Le);
    });
  }
  Gt(ge, (Z) => Vt?.(Z)), gn(h, (Z) => w(d, Z), () => n(d)), j(
    (Z, ze, Ue, et) => {
      le(h, "aria-label", n(a).files[0]), D(b, Z), D(k, `${ze ?? ""}${Ue ?? ""} · ${et ?? ""}`), D(R, `${t.index + 1} of ${t.members.length ?? ""}`), q.disabled = t.index === 0, G = qe(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), ve.disabled = t.index === t.members.length - 1, pe = qe(re, 1, "state svelte-nogjv9", null, pe, { gone: !t.kept[n(a).s] }), D(ye, t.kept[n(a).s] ? "Keeping" : "Discarded"), D(Te, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), D($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Eo(uc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Ln(n(a).bytes)
    ]
  ), Ot("cancel", h, (Z) => {
    Z.preventDefault(), t.onclose();
  }), Ot("wheel", h, (Z) => Z.preventDefault()), V("click", O, function(...Z) {
    t.onclose?.apply(this, Z);
  }), V("click", q, () => t.ongo(-1)), qr(Y, "clientWidth", (Z) => w(c, Z)), qr(Y, "clientHeight", (Z) => w(i, Z)), V("click", ve, () => t.ongo(1)), V("click", Se, function(...Z) {
    t.onflip?.apply(this, Z);
  }), x(e, h), Et();
}
Pt(["click"]);
var sh = /* @__PURE__ */ P('<button> <span class="size svelte-1bn1j5r"> </span></button>'), oh = /* @__PURE__ */ P('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), lh = /* @__PURE__ */ P('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ih = /* @__PURE__ */ P("<div><!></div>"), ch = /* @__PURE__ */ P('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), uh = /* @__PURE__ */ P('<div class="row svelte-1bn1j5r"><!> <!></div>'), dh = /* @__PURE__ */ P('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), fh = /* @__PURE__ */ P('<p class="empty svelte-1bn1j5r"> </p>'), hh = /* @__PURE__ */ P('<p class="error svelte-1bn1j5r" role="alert"> </p>'), vh = /* @__PURE__ */ P('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Cl = /* @__PURE__ */ P("<li> </li>"), gh = /* @__PURE__ */ P('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), ph = /* @__PURE__ */ P("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), mh = /* @__PURE__ */ P('<kbd class="svelte-1bn1j5r"> </kbd>'), _h = /* @__PURE__ */ P('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), bh = /* @__PURE__ */ P('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), wh = /* @__PURE__ */ P('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function yh(e, t) {
  Mt(t, !0);
  let r = $(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(Rt({})), l = /* @__PURE__ */ ee(!1), c = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), h = !1, v = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ ee([]), p = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ ee(0), S = /* @__PURE__ */ ee(0), A = /* @__PURE__ */ ee(800), L = /* @__PURE__ */ ee(56);
  const E = /* @__PURE__ */ F(() => gc(n(s))), R = /* @__PURE__ */ F(() => new Set([...n(E).values()].filter((B) => B.length > 1).map((B) => no(B).s))), O = /* @__PURE__ */ F(() => Of(n(u), n(k))), K = /* @__PURE__ */ F(() => n(O).rows.filter((B) => B.top + B.height > n(S) - a && B.top < n(S) + n(A) + a)), q = /* @__PURE__ */ F(() => {
    const B = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const T of n(s))
      n(o)[T.s] ? (B.keeping += 1, B.bytes += T.bytes, T.k === "video" && (B.videos += 1)) : T.old || (B.discarding += 1);
    return B;
  }), C = /* @__PURE__ */ F(() => Ao(n(q).keeping - n(q).videos, n(q).videos)), G = /* @__PURE__ */ F(() => Object.keys(ys).map((B) => [
    B,
    n(s).reduce((T, W) => T + (ys[B].has(W, n(E), n(o)) ? 1 : 0), 0)
  ]));
  async function Y() {
    try {
      w(s, Ff((await Bn.shots()).shots)), w(o, Object.fromEntries(n(s).map((B) => [B.s, B.keep])), !0), n(l) ? w(u, Pl(n(i), n(s), n(o))) : await ie(de.view ?? n(i)), w(l, !0);
    } catch (B) {
      w(c, B.message, !0);
    }
  }
  const te = "photos.import.places";
  let de = {};
  const Ce = () => {
    n(l) && (de = {
      ...de,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(te, JSON.stringify(de)));
  };
  pn(() => {
    const B = JSON.parse(sessionStorage.getItem(te) ?? "{}");
    B.of === t.batch.created_at && (de = B), Y();
  });
  async function ie(B) {
    Ce();
    const T = B === n(i) && n(l) ? 0 : de[B] ?? 0;
    w(i, B, !0), w(u, Pl(B, n(s), n(o), n(E))), w(d, 0), w(g, h = !1, !0), await Br(), scrollTo(0, T);
  }
  let ve = Promise.resolve();
  function X(B) {
    for (const [T, W] of B) n(o)[T] = W;
    ve = ve.then(async () => {
      try {
        for (const T of [!0, !1]) {
          const W = B.filter((ue) => ue[1] === T).map((ue) => ue[0]);
          W.length && await Bn.choose(T ? "keep" : "discard", W);
        }
        w(c, "");
      } catch (T) {
        await Y(), w(c, `That was not saved. ${T.message}`);
      }
    });
  }
  function Ne(B) {
    const T = B.filter(([W, ue]) => n(o)[W.s] !== ue).map(([W, ue]) => [W.s, ue]);
    return T.length ? (w(b, [
      ...n(b),
      T.map(([W, ue]) => [W, !ue])
    ]), X(T), !0) : !1;
  }
  function ge() {
    const B = n(b).at(-1);
    if (!B) return;
    w(b, n(b).slice(0, -1)), X(B);
    const T = n(u).findIndex((W) => W.s === B[0][0]);
    T >= 0 && ye(T);
  }
  const ce = (B, T) => Ne(n(E).get(B).map((W) => [W, T]));
  function ke(B) {
    const T = no(n(E).get(B));
    Ne(n(E).get(B).map((W) => [W, W === T])), n(v) && n(u).includes(T) && ye(n(u).indexOf(T));
  }
  function re(B) {
    w(d, B, !0), h = w(v, !0);
  }
  function pe(B) {
    const T = [
      { label: "Open", run: () => re(n(u).indexOf(B)) },
      {
        label: n(o)[B.s] ? "Discard" : "Keep",
        run: () => Ne([[B, !n(o)[B.s]]])
      }
    ];
    return n(E).get(B.g).length < 2 ? T : [
      ...T,
      {
        label: "Keep only the best alike",
        run: () => ke(B.g)
      },
      { label: "Keep all alike", run: () => ce(B.g, !0) },
      { label: "Discard all alike", run: () => ce(B.g, !1) }
    ];
  }
  async function ye(B) {
    w(d, Math.min(Math.max(B, 0), n(u).length - 1), !0), w(g, h = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Br();
    const T = Se(n(d));
    if (!T) return;
    const W = n(L) + 30;
    T.top < scrollY ? scrollTo({ top: T.top - 12 }) : T.top + T.height + W > scrollY + innerHeight - 90 && scrollTo({ top: T.top + T.height + W - innerHeight + 90 });
  }
  const Se = (B) => n(O).rows.find((T) => T.tiles?.some((W) => W.index === B));
  function Te() {
    const B = Se(n(d)), T = B && B.top + n(L) + 30 - scrollY;
    return h && B && T + B.height > n(L) && T < innerHeight;
  }
  function me(B) {
    if (!B.movementX && !B.movementY) return;
    const T = B.target.closest("[data-shot]");
    T && (w(d, Number(T.dataset.at), !0), h = !0, w(g, !1));
  }
  function $e(B) {
    if (n(_) || n(p) || !n(u).length || B.altKey || B.metaKey) return;
    const T = B.key.length === 1 ? B.key.toLowerCase() : B.key, W = n(u)[n(d)];
    if (B.ctrlKey) {
      if (T !== "z") return;
      ge();
    } else if (T === "Escape") w(v, !1);
    else if (T === "?") w(_, "keys");
    else if (T === "u") ge();
    else {
      if ((T === "Enter" || T === " ") && B.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Me.has(T)) {
        if (!n(v) && !Te()) ye(Z());
        else if (n(v) && (T === "ArrowUp" || T === "ArrowDown"))
          ye(If(n(u), n(d), T === "ArrowDown" ? 1 : -1));
        else if (T.startsWith("Arrow")) ye(Nf(n(O).rows, n(d), T));
        else if (T === "Enter" || T === " ")
          w(v, !n(v)), w(g, !0);
        else if (T === "a") ce(W.g, !0);
        else if (T === "b") ke(W.g);
        else if (T === "k") Ne([[W, !0]]);
        else if ((T === "x" || T === "Delete") && B.shiftKey) ce(W.g, !1);
        else if (T === "x" || T === "Delete") {
          const ue = n(o)[W.s];
          Ne([[W, !ue]]), ue && n(v) && ye(n(d) + 1);
        }
      } else return;
    }
    !n(v) && !B.ctrlKey && T.length === 1 && w(g, h, !0), B.preventDefault();
  }
  const Me = /* @__PURE__ */ new Set([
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
  function Le(B) {
    const T = B.filter((W) => n(u)[W].k === "video").length;
    return Ao(B.length - T, T);
  }
  function Z() {
    return n(O).rows.find((T) => T.tiles?.some((W) => W.index !== void 0) && T.top >= scrollY)?.tiles.find((T) => T.index !== void 0).index ?? 0;
  }
  function ze(B) {
    const T = n(E).get(B.g), W = T.filter((Ee) => n(o)[Ee.s]), ue = B.size < T.length ? `${B.size} of ${T.length} alike` : `${T.length} alike`;
    return {
      several: T.length > 1,
      says: T.length > 1 ? ue : "Like one you have",
      twin: T.length > 1 && T.some((Ee) => Ee.twin) ? "and like one you have" : "",
      keeping: W.length < T.length ? `keeping ${W.length ? dt(W.length) : "none"}` : "",
      best: W.length === 1 && W[0] === no(T),
      all: W.length === T.length,
      none: !W.length
    };
  }
  var Ue = wh();
  Ot("keydown", en, $e), Ot("pagehide", en, Ce);
  var et = We(Ue);
  bc(et, {
    wide: !0,
    get height() {
      return n(L);
    },
    set height(B) {
      w(L, B, !0);
    },
    children: (B, T) => {
      var W = Rn(), ue = We(W);
      lt(ue, 17, () => n(G), ([Ee, Fe]) => Ee, (Ee, Fe) => {
        var Ae = /* @__PURE__ */ F(() => ea(n(Fe), 2));
        let I = () => n(Ae)[0], H = () => n(Ae)[1];
        var ne = Rn(), be = We(ne);
        {
          var _e = (ae) => {
            var fe = sh();
            let De;
            var Ze = f(fe), Je = m(Ze), st = f(Je);
            j(
              (je) => {
                De = qe(fe, 1, "menu", null, De, { on: n(i) === I() }), le(fe, "aria-pressed", n(i) === I()), D(Ze, `${ys[I()].label ?? ""} `), D(st, je);
              },
              [() => dt(H())]
            ), V("click", fe, () => ie(I())), x(ae, fe);
          };
          Q(be, (ae) => {
            (H() || I() === "all" || I() === n(i)) && ae(_e);
          });
        }
        x(Ee, ne);
      }), x(B, W);
    },
    $$slots: { default: !0 }
  });
  var Xe = m(et, 2);
  let He;
  var Ke = f(Xe);
  let xe;
  lt(Ke, 21, () => n(K), (B) => B.top, (B, T) => {
    var W = Rn(), ue = We(W);
    {
      var Ee = (Ae) => {
        var I = uh();
        let H;
        var ne = f(I);
        lt(ne, 17, () => n(T).panels, (_e) => _e.x, (_e, ae) => {
          var fe = ih();
          let De, Ze;
          var Je = f(fe);
          {
            var st = (je) => {
              const Qe = /* @__PURE__ */ F(() => ze(n(ae)));
              var wt = lh(), xt = We(wt), he = f(xt), Nt = f(he), cn = m(he, 2);
              {
                var _n = (Wt) => {
                  var jt = sn();
                  j((oe) => D(jt, oe), [
                    () => [n(Qe).twin, n(Qe).keeping].filter(Boolean).join(", ")
                  ]), x(Wt, jt);
                };
                Q(cn, (Wt) => {
                  n(ae).w > 480 && Wt(_n);
                });
              }
              var Ct = m(xt, 2);
              {
                var Dt = (Wt) => {
                  var jt = oh(), oe = We(jt), Be = m(oe, 2), Ve = m(Be, 2);
                  j(() => {
                    oe.disabled = n(Qe).best, Be.disabled = n(Qe).all, Ve.disabled = n(Qe).none;
                  }), V("click", oe, () => ke(n(ae).g)), V("click", Be, () => ce(n(ae).g, !0)), V("click", Ve, () => ce(n(ae).g, !1)), x(Wt, jt);
                };
                Q(Ct, (Wt) => {
                  n(Qe).several && Wt(Dt);
                });
              }
              j(() => D(Nt, n(Qe).says)), x(je, wt);
            };
            Q(Je, (je) => {
              n(ae).label && je(st);
            });
          }
          j(() => {
            De = qe(fe, 1, "panel svelte-1bn1j5r", null, De, { first: n(ae).label, last: n(ae).last }), Ze = Lt(fe, "", Ze, {
              left: `${n(ae).x ?? ""}px`,
              width: `${n(ae).w ?? ""}px`,
              height: `${n(ae).h ?? ""}px`
            });
          }), x(_e, fe);
        });
        var be = m(ne, 2);
        lt(be, 17, () => n(T).tiles, (_e) => _e.twin ? `twin ${_e.x}` : n(u)[_e.index].s, (_e, ae) => {
          var fe = Rn(), De = We(fe);
          {
            var Ze = (st) => {
              var je = ch();
              let Qe;
              var wt = f(je);
              j(() => {
                Qe = Lt(je, "", Qe, {
                  left: `${n(ae).x ?? ""}px`,
                  top: `${n(ae).y ?? ""}px`,
                  width: `${n(ae).w ?? ""}px`,
                  height: `${n(ae).h ?? ""}px`
                }), le(wt, "src", `/t/${n(ae).twin.s ?? ""}.webp`);
              }), x(st, je);
            }, Je = (st) => {
              const je = /* @__PURE__ */ F(() => n(u)[n(ae).index]);
              {
                let Qe = /* @__PURE__ */ F(() => n(R).has(n(je).s)), wt = /* @__PURE__ */ F(() => n(g) && n(d) === n(ae).index);
                Hf(st, {
                  get shot() {
                    return n(je);
                  },
                  get box() {
                    return n(ae);
                  },
                  get kept() {
                    return n(o)[n(je).s];
                  },
                  get best() {
                    return n(Qe);
                  },
                  get focused() {
                    return n(wt);
                  },
                  onopen: () => re(n(ae).index),
                  onflip: () => Ne([[n(je), !n(o)[n(je).s]]]),
                  onmenu: (xt) => {
                    xt.preventDefault(), w(d, n(ae).index, !0), w(p, { x: xt.clientX, y: xt.clientY, shot: n(je) });
                  }
                });
              }
            };
            Q(De, (st) => {
              n(ae).twin ? st(Ze) : st(Je, -1);
            });
          }
          x(_e, fe);
        }), j(() => H = Lt(I, "", H, {
          top: `${n(T).top ?? ""}px`,
          height: `${n(T).height ?? ""}px`
        })), x(Ae, I);
      }, Fe = (Ae) => {
        var I = dh();
        let H;
        var ne = f(I), be = m(ne), _e = f(be);
        j(
          (ae, fe) => {
            H = Lt(I, "", H, { top: `${n(T).top ?? ""}px` }), D(ne, `${ae ?? ""} `), D(_e, fe);
          },
          [
            () => Eo(n(T).day),
            () => Le(n(T).indices)
          ]
        ), x(Ae, I);
      };
      Q(ue, (Ae) => {
        n(T).tiles ? Ae(Ee) : Ae(Fe, -1);
      });
    }
    x(B, W);
  });
  var Pe = m(Ke, 2);
  {
    var Ie = (B) => {
      var T = fh(), W = f(T);
      j(() => D(W, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(B, T);
    };
    Q(Pe, (B) => {
      n(l) && !n(u).length && B(Ie);
    });
  }
  var tt = m(Xe, 2);
  {
    var Ge = (B) => {
      var T = vh(), W = f(T);
      {
        var ue = (st) => {
          var je = hh(), Qe = f(je);
          j(() => D(Qe, n(c) || r())), x(st, je);
        };
        Q(W, (st) => {
          (n(c) || r()) && st(ue);
        });
      }
      var Ee = m(W, 2), Fe = f(Ee);
      let Ae;
      var I = m(f(Fe)), H = f(I), ne = m(I, 4);
      let be;
      var _e = f(ne), ae = m(Fe, 2), fe = m(ae, 2), De = m(fe, 2), Ze = m(De, 2), Je = f(Ze);
      Gt(Ee, (st) => Vt?.(st)), j(
        (st, je, Qe) => {
          Ae = Lt(Fe, "", Ae, st), D(H, je), be = qe(ne, 1, "svelte-1bn1j5r", null, be, { some: n(q).discarding }), D(_e, Qe), De.disabled = !n(b).length, Ze.disabled = !n(l), D(Je, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(n(s).length).length ?? ""}ch` }),
          () => dt(n(q).keeping),
          () => dt(n(q).discarding)
        ]
      ), V("click", ae, () => w(_, "cancel")), V("click", fe, () => w(_, "keys")), V("click", De, ge), V("click", Ze, () => w(_, "add")), x(B, T);
    };
    Q(tt, (B) => {
      (n(l) || n(c)) && B(Ge);
    });
  }
  var Ye = m(tt, 2);
  {
    var ot = (B) => {
      {
        let T = /* @__PURE__ */ F(() => pe(n(p).shot));
        dc(B, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(T);
          },
          onclose: () => w(p, null)
        });
      }
    };
    Q(Ye, (B) => {
      n(p) && B(ot);
    });
  }
  var pt = m(Ye, 2);
  {
    var vt = (B) => {
      const T = /* @__PURE__ */ F(() => n(E).get(n(u)[n(d)].g));
      {
        let W = /* @__PURE__ */ F(() => n(R).has(n(u)[n(d)].s));
        ah(B, {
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
          ongo: (ue) => ye(n(d) + ue),
          onflip: () => Ne([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ke(n(u)[n(d)].g),
          onclose: () => w(v, !1)
        });
      }
    };
    Q(pt, (B) => {
      n(v) && n(u)[n(d)] && B(vt);
    });
  }
  var gt = m(pt, 2);
  {
    var it = (B) => {
      {
        let T = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), W = /* @__PURE__ */ F(() => n(C) ? `Add ${n(C)}` : "Finish");
        to(B, {
          get title() {
            return n(T);
          },
          get yes() {
            return n(W);
          },
          onno: () => w(_, ""),
          onyes: async () => {
            w(_, ""), await ve, t.onadd();
          },
          children: (ue, Ee) => {
            var Fe = gh(), Ae = f(Fe);
            {
              var I = (fe) => {
                var De = Cl(), Ze = f(De);
                j((Je) => D(Ze, `${Je ?? ""} will be copied into the library.`), [() => Ln(n(q).bytes)]), x(fe, De);
              };
              Q(Ae, (fe) => {
                n(C) && fe(I);
              });
            }
            var H = m(Ae, 2);
            {
              var ne = (fe) => {
                var De = Cl(), Ze = f(De);
                j((Je) => D(Ze, `The ${Je ?? ""} discarded will be remembered as turned down.`), [() => dt(n(q).discarding)]), x(fe, De);
              };
              Q(H, (fe) => {
                n(q).discarding && fe(ne);
              });
            }
            var be = m(H, 2), _e = m(f(be)), ae = f(_e);
            j(
              (fe) => {
                le(_e, "title", t.batch.source), D(ae, fe);
              },
              [() => Hs(t.batch.source)]
            ), x(ue, Fe);
          },
          $$slots: { default: !0 }
        });
      }
    }, At = (B) => {
      to(B, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (T, W) => {
          var ue = ph();
          x(T, ue);
        },
        $$slots: { default: !0 }
      });
    }, at = (B) => {
      to(B, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(_, ""),
        onyes: () => w(_, ""),
        children: (T, W) => {
          var ue = bh(), Ee = We(ue);
          lt(
            Ee,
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
            ([Fe, Ae]) => Fe,
            (Fe, Ae) => {
              var I = /* @__PURE__ */ F(() => ea(Ae, 2));
              let H = () => n(I)[0], ne = () => n(I)[1];
              var be = _h(), _e = We(be);
              lt(_e, 20, () => H().split(" "), (De) => De, (De, Ze) => {
                var Je = mh(), st = f(Je);
                j(() => D(st, Ze)), x(De, Je);
              });
              var ae = m(_e, 2), fe = f(ae);
              j(() => D(fe, ne())), x(Fe, be);
            }
          ), x(T, ue);
        },
        $$slots: { default: !0 }
      });
    };
    Q(gt, (B) => {
      n(_) === "add" ? B(it) : n(_) === "cancel" ? B(At, 1) : n(_) === "keys" && B(at, 2);
    });
  }
  j(() => {
    He = Lt(Xe, "", He, { "padding-top": `${n(L) + 30}px` }), xe = Lt(Ke, "", xe, { height: `${n(O).height ?? ""}px` });
  }), Id("y", () => n(S), (B) => w(S, B, !0)), lc("innerHeight", (B) => w(A, B, !0)), V("pointermove", Ke, me), qr(Ke, "clientWidth", (B) => w(k, B)), x(e, Ue), Et();
}
Pt(["click", "pointermove"]);
var xh = /* @__PURE__ */ P('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), kh = /* @__PURE__ */ P('<div class="drive none svelte-n43wxv"> </div>'), Sh = /* @__PURE__ */ P('<p class="error svelte-n43wxv" role="alert"> </p>'), Mh = /* @__PURE__ */ P(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Eh(e, t) {
  Mt(t, !0);
  let r = $(t, "error", 3, ""), a = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(void 0);
  async function u() {
    w(s, (await Bn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    w(o, !0), w(c, "");
    try {
      const h = (await Bn.pick()).path;
      h && (w(a, h, !0), await Br(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      w(c, h.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function g(h) {
    w(l, h, !0), w(c, ""), await t.onscan(h), w(l, "");
  }
  Jo(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var _ = Mh(), b = m(We(_), 2);
      lt(
        b,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var Y = xh(), te = m(f(Y), 2), de = f(te), Ce = f(de), ie = m(de, 2), ve = f(ie), X = m(te, 2), Ne = f(X);
          j(
            (ge, ce) => {
              Y.disabled = !!n(l), le(Y, "title", n(G).path), D(Ce, n(G).label || "Card"), D(ve, `${ge ?? ""} · ${ce ?? ""} on it`), D(Ne, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => Hs(n(G).path, 40),
              () => Ln(n(G).used)
            ]
          ), V("click", Y, () => g(n(G).path)), x(C, Y);
        },
        (C) => {
          var G = kh(), Y = f(G);
          j(() => D(Y, n(s) ? "Put a card in and it will show up here." : "")), x(C, G);
        }
      );
      var p = m(b, 2), k = m(f(p), 2), S = f(k);
      Ri(S);
      var A = m(S, 2), L = f(A), E = m(A, 2);
      let R;
      var O = f(E);
      gn(E, (C) => w(i, C), () => n(i));
      var K = m(p, 2);
      {
        var q = (C) => {
          var G = Sh(), Y = f(G);
          j(() => D(Y, n(c) || r())), x(C, G);
        };
        Q(K, (C) => {
          (n(c) || r()) && C(q);
        });
      }
      j(
        (C, G) => {
          le(S, "title", n(a)), A.disabled = n(o), D(L, n(o) ? "Choosing…" : "Choose…"), R = qe(E, 1, "menu", null, R, C), E.disabled = G, D(O, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Ot("submit", p, (C) => {
        C.preventDefault(), g(n(a));
      }), oc(S, () => n(a), (C) => w(a, C)), V("click", A, d), x(h, _);
    },
    $$slots: { default: !0 }
  }), Et();
}
Pt(["click"]);
var Th = /* @__PURE__ */ P('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ah = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Rh = /* @__PURE__ */ P('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), zh = /* @__PURE__ */ P('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Ph = /* @__PURE__ */ P('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Ch = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Lh = /* @__PURE__ */ P('<button class="menu">Cancel import</button>'), Oh = /* @__PURE__ */ P('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Nh = /* @__PURE__ */ P('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ih = /* @__PURE__ */ P('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Fh(e, t) {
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(i) ? Ln(_) : dt(_), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), g = /* @__PURE__ */ F(() => n(d) > 0.05 ? Qd(n(l).left) : ""), h = /* @__PURE__ */ F(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), v = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Jo(e, {
      get title() {
        return n(_);
      },
      children: (b, p) => {
        var k = Ih(), S = We(k), A = f(S), L = m(S, 2);
        {
          var E = (R) => {
            var O = Nh(), K = We(O);
            ko(K, () => n(c), (ge) => {
              var ce = Th();
              let ke;
              var re = f(ce);
              let pe;
              j(
                (ye) => {
                  ke = qe(ce, 1, "track svelte-1p70u5a", null, ke, { unknown: t.running && !n(d) }), le(ce, "aria-label", r[n(o)[n(c)]]), le(ce, "aria-valuenow", ye), pe = Lt(re, "", pe, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(ge, ce);
            });
            var q = m(K, 2), C = f(q), G = f(C), Y = m(C, 2), te = f(Y), de = m(q, 2);
            lt(de, 22, () => n(o), (ge) => ge, (ge, ce, ke) => {
              var re = Rh();
              let pe;
              var ye = f(re), Se = f(ye);
              {
                var Te = ($e) => {
                  var Me = Ah();
                  x($e, Me);
                };
                Q(Se, ($e) => {
                  n(ke) < n(c) && $e(Te);
                });
              }
              var me = m(ye);
              j(() => {
                le(re, "aria-current", n(ke) === n(c) ? "step" : void 0), pe = qe(re, 1, "svelte-1p70u5a", null, pe, {
                  done: n(ke) < n(c),
                  now: n(ke) === n(c),
                  still: !t.running
                }), D(me, ` ${r[ce] ?? ""}`);
              }), x(ge, re);
            });
            var Ce = m(de, 2);
            {
              var ie = (ge) => {
                var ce = Ph(), ke = f(ce), re = f(ke), pe = f(re), ye = m(re), Se = f(ye), Te = m(ke, 2);
                lt(Te, 17, () => n(h), ([me, $e]) => me, (me, $e) => {
                  var Me = /* @__PURE__ */ F(() => ea(n($e), 2));
                  let Le = () => n(Me)[0], Z = () => n(Me)[1];
                  var ze = zh(), Ue = f(ze), et = f(Ue), Xe = m(Ue), He = f(Xe);
                  j(
                    (Ke) => {
                      qe(ze, 1, Uo(Le()), "svelte-1p70u5a"), D(et, Ke), D(He, Z());
                    },
                    [
                      () => t.batch?.files ? dt(t.batch.counts[Le()] ?? 0) : "–"
                    ]
                  ), x(me, ze);
                }), j(
                  (me, $e) => {
                    D(pe, me), D(Se, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? dt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Ln(t.batch.bytes)}` : ""
                  ]
                ), x(ge, ce);
              };
              Q(Ce, (ge) => {
                n(s) || ge(ie);
              });
            }
            var ve = m(Ce, 2);
            {
              var X = (ge) => {
                var ce = Ch(), ke = m(f(ce), 2);
                V("click", ke, function(...re) {
                  t.onstop?.apply(this, re);
                }), x(ge, ce);
              }, Ne = (ge) => {
                var ce = Oh(), ke = f(ce);
                let re;
                var pe = f(ke), ye = m(ke, 2);
                {
                  var Se = (me) => {
                    var $e = Lh();
                    V("click", $e, function(...Me) {
                      t.oncancel?.apply(this, Me);
                    }), x(me, $e);
                  };
                  Q(ye, (me) => {
                    n(s) || me(Se);
                  });
                }
                var Te = m(ye, 2);
                j(
                  (me) => {
                    re = qe(ke, 1, "svelte-1p70u5a", null, re, me), D(pe, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), V("click", Te, function(...me) {
                  t.oncontinue?.apply(this, me);
                }), x(ge, ce);
              };
              Q(ve, (ge) => {
                t.running ? ge(X) : ge(Ne, -1);
              });
            }
            j(
              (ge) => {
                D(G, `${ge ?? ""} `), D(te, t.running ? n(g) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(R, O);
          };
          Q(L, (R) => {
            t.running !== "drop" && R(E);
          });
        }
        j(
          (R) => {
            le(S, "title", t.batch?.source), D(A, `${R ?? ""} `);
          },
          [
            () => t.batch ? Hs(t.batch.source, 72) : ""
          ]
        ), x(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Pt(["click"]);
var Dh = /* @__PURE__ */ P('<p class="quiet svelte-1aecffl"> </p>'), jh = /* @__PURE__ */ P("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Bh = /* @__PURE__ */ P('<!> <main class="svelte-1aecffl"><!></main>', 1);
function qh(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(Rt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), c = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function i() {
    try {
      w(r, await Bn.status(), !0), w(a, "");
    } catch (b) {
      w(a, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await i();
    } catch (p) {
      await i(), w(a, p.message, !0);
    }
  }
  zt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = b ? `${b}…` : p ?? "Add photos";
  }), pn(() => {
    let b = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), b = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function d() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var g = Rn(), h = We(g);
  {
    var v = (b) => {
      {
        let p = /* @__PURE__ */ F(() => n(r).error || n(a));
        yh(b, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Bn.add),
          oncancel: () => u(Bn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, _ = (b) => {
      var p = Bh(), k = We(p);
      bc(k, {});
      var S = m(k, 2), A = f(S);
      {
        var L = (q) => {
          var C = Dh(), G = f(C);
          j(() => D(G, n(a) || "Loading…")), x(q, C);
        }, E = (q) => {
          var C = jh();
          x(q, C);
        }, R = (q) => {
          {
            let C = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Eh(q, {
              onscan: (G) => u(() => Bn.scan(G)),
              get error() {
                return n(C);
              }
            });
          }
        }, O = (q) => {
          Ef(q, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, K = (q) => {
          {
            let C = /* @__PURE__ */ F(() => n(c) === "start" ? null : n(l)), G = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Fh(q, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(G);
              },
              onstop: () => u(Bn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? Bn.add() : Bn.scan()),
              oncancel: () => u(Bn.drop)
            });
          }
        };
        Q(A, (q) => {
          n(r) === null ? q(L) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? q(R, 2) : n(c) === "done" && !n(r).running ? q(O, 3) : q(K, -1) : q(E, 1);
        });
      }
      x(b, p);
    };
    Q(h, (b) => {
      n(c) === "review" && !n(r).running ? b(v) : b(_, -1);
    });
  }
  x(e, g), Et();
}
class Hh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = zi(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Yh = /\(.+\)/, Kh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Uh extends Hh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = Yh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Kh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => ud(s, "change", o)
    );
  }
}
const Ra = "G:\\photos", Ll = [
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
function wc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ra.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function tl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Wh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const Ol = { width: "wide", height: "tall", long_edge: "on the long side" };
function Cs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in Ol)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Ol[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Gh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function yc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Gh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const vs = (e, t = St, r = St, a = St, s = St) => {
  var o = Vh(), l = f(o), c = f(l), i = m(l, 2), u = f(i), d = f(u), g = m(u, 2), h = f(g);
  j(
    (v, _) => {
      qe(l, 1, Uo(t()), "svelte-1vgp6n7"), D(c, r()), D(d, v), D(h, _);
    },
    [
      () => a() === void 0 ? "…" : dt(a()),
      () => a() === void 0 ? "" : Ln(s())
    ]
  ), x(e, o);
};
var Vh = /* @__PURE__ */ P('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Xh = /* @__PURE__ */ P('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Zh(e, t) {
  Mt(t, !0);
  let r = $(t, "counts", 3, null), a = $(t, "files", 3, null), s = $(t, "filesAt", 3, null), o = $(t, "stale", 3, !1), l = $(t, "busy", 3, !1);
  const c = /* @__PURE__ */ F(() => a() === "loading");
  var i = Xh(), u = f(i);
  let d;
  var g = m(f(u), 2), h = f(g);
  vs(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = m(h, 2);
  vs(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = m(u, 2), b = m(f(_), 2), p = f(b);
  let k;
  var S = f(p);
  vs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var A = m(S, 2);
  vs(A, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var L = m(p, 2), E = f(L), R = m(b, 2);
  let O;
  var K = f(R);
  {
    var q = (te) => {
      var de = sn("This can take half a minute.");
      x(te, de);
    }, C = (te) => {
      var de = sn("Rules changed since this count. Recounting can take half a minute.");
      x(te, de);
    }, G = (te) => {
      var de = sn();
      j(() => D(de, `Saved rules only, counted at ${s() ?? ""}.`)), x(te, de);
    }, Y = (te) => {
      var de = sn("Not counted yet.");
      x(te, de);
    };
    Q(K, (te) => {
      n(c) ? te(q) : o() ? te(C, 1) : a() ? te(G, 2) : te(Y, -1);
    });
  }
  j(() => {
    d = qe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = qe(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(c) }), L.disabled = n(c), D(E, n(c) ? "Counting…" : "Recount"), O = qe(R, 1, "svelte-1vgp6n7", null, O, { stale: o() });
  }), V("click", L, function(...te) {
    t.onfiles?.apply(this, te);
  }), x(e, i), Et();
}
Pt(["click"]);
let Nl = "";
var Jh = /* @__PURE__ */ P('<span class="badge"> </span>'), Qh = /* @__PURE__ */ P('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), $h = /* @__PURE__ */ P('<button class="link">Clear</button>'), ev = /* @__PURE__ */ P('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), tv = /* @__PURE__ */ P('<span class="n"> </span>'), nv = /* @__PURE__ */ P('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), rv = /* @__PURE__ */ P('<p class="quiet svelte-19tg5h7"> </p>'), av = /* @__PURE__ */ P('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), sv = /* @__PURE__ */ P('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function xc(e, t) {
  Mt(t, !0);
  let r = $(t, "dimensions", 19, () => []), a = $(t, "filters", 19, () => ({})), s = $(t, "onfilter", 3, () => {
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
  }, c = (E) => {
    const [R, O] = [
      l[r()[E - 1]?.name],
      l[r()[E].name]
    ];
    return R !== void 0 && O !== void 0 && R !== O;
  };
  let i = /* @__PURE__ */ ee(Rt(Nl)), u = /* @__PURE__ */ ee("");
  const d = (E) => a()[E] ?? [], g = /* @__PURE__ */ F(() => r().find((E) => E.name === n(i)) ?? r().find((E) => d(E.name).length > 0) ?? r().find((E) => E.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ F(() => (n(g)?.options ?? []).filter((E) => n(h).every((R) => E.label.toLowerCase().includes(R))));
  function _(E) {
    w(i, Nl = E, !0), w(u, "");
  }
  function b(E) {
    E.key !== "Escape" || !n(u) || (E.preventDefault(), E.stopPropagation(), w(u, ""));
  }
  function p(E) {
    const R = d(n(g).name);
    s()(n(g).name, R.includes(E) ? R.filter((O) => O !== E) : [...R, E]);
  }
  var k = sv(), S = f(k);
  lt(S, 23, r, (E) => E.name, (E, R, O, K) => {
    const q = /* @__PURE__ */ F(() => d(n(R).name).length);
    var C = Qh();
    let G;
    var Y = f(C), te = f(Y), de = m(Y, 2);
    {
      var Ce = (ie) => {
        var ve = Jh(), X = f(ve);
        j(() => D(X, n(q))), x(ie, ve);
      };
      Q(de, (ie) => {
        n(q) && ie(Ce);
      });
    }
    j(
      (ie) => {
        G = qe(C, 1, "item kind svelte-19tg5h7", null, G, ie), le(C, "aria-selected", n(R) === n(g)), le(C, "data-current", n(R) === n(g)), D(te, n(R).title);
      },
      [
        () => ({
          here: n(R) === n(g),
          starts: c(n(O))
        })
      ]
    ), V("click", C, () => _(n(R).name)), x(E, C);
  });
  var A = m(S, 2);
  {
    var L = (E) => {
      var R = av(), O = f(R), K = f(O), q = f(K), C = m(K, 2);
      {
        var G = (ie) => {
          var ve = $h();
          V("click", ve, () => s()(n(g).name, [])), x(ie, ve);
        }, Y = /* @__PURE__ */ F(() => d(n(g).name).length);
        Q(C, (ie) => {
          n(Y) && ie(G);
        });
      }
      var te = m(O, 2);
      {
        var de = (ie) => {
          var ve = ev();
          j(() => le(ve, "aria-label", `Search ${n(g).title ?? ""}`)), V("keydown", ve, b), oc(ve, () => n(u), (X) => w(u, X)), x(ie, ve);
        };
        Q(te, (ie) => {
          n(g).options.length > o && ie(de);
        });
      }
      var Ce = m(te, 2);
      lt(
        Ce,
        21,
        () => n(v),
        (ie) => ie.value,
        (ie, ve) => {
          const X = /* @__PURE__ */ F(() => d(n(g).name).includes(n(ve).value));
          var Ne = nv();
          let ge;
          var ce = m(f(Ne), 2), ke = f(ce), re = m(ce, 2);
          {
            var pe = (ye) => {
              var Se = tv(), Te = f(Se);
              j((me) => D(Te, me), [() => dt(n(ve).count)]), x(ye, Se);
            };
            Q(re, (ye) => {
              n(ve).count !== null && ye(pe);
            });
          }
          j(() => {
            ge = qe(Ne, 1, "item", null, ge, { on: n(X) }), le(Ne, "aria-checked", n(X)), le(Ne, "title", n(ve).label), D(ke, n(ve).label);
          }), V("click", Ne, () => p(n(ve).value)), x(ie, Ne);
        },
        (ie) => {
          var ve = rv(), X = f(ve);
          j((Ne) => D(X, Ne), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(ie, ve);
        }
      ), j(() => {
        le(R, "aria-label", n(g).title), D(q, n(g).title);
      }), x(E, R);
    };
    Q(A, (E) => {
      n(g) && E(L);
    });
  }
  x(e, k), Et();
}
Pt(["click", "keydown"]);
function kc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function Sc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
var ov = /* @__PURE__ */ P('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function gs(e, t) {
  Mt(t, !0);
  let r = $(t, "left", 3, 0), a = /* @__PURE__ */ ee(null);
  pn(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = ov();
  let o;
  var l = f(s);
  as(l, () => t.children), gn(s, (c) => w(a, c), () => n(a)), Gt(s, (c) => Vt?.(c)), j(() => {
    le(s, "aria-label", t.label), o = Lt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...c) {
    Qo?.apply(this, c);
  }), rr(1, s, () => zs, () => ({ duration: 180 })), rr(2, s, () => zs, () => ({ duration: 110 })), x(e, s), Et();
}
Pt(["keydown"]);
var lv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), iv = /* @__PURE__ */ P('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), cv = /* @__PURE__ */ P('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), uv = /* @__PURE__ */ P("<!> <!>", 1), dv = /* @__PURE__ */ P('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), fv = /* @__PURE__ */ P('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Mc(e, t) {
  Mt(t, !0);
  let r = $(t, "offered", 3, null), a = $(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = $(t, "none", 3, !1), o = $(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), c = /* @__PURE__ */ F(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ ee(null);
  function u(A) {
    const L = { ...t.stacking, ...A };
    a().photos > 0 ? w(i, L, !0) : o()(L);
  }
  function d(A) {
    A !== n(c) && u({ level: A === r().default ? null : A });
  }
  var g = fv(), h = f(g), v = m(f(h), 2);
  let _;
  var b = m(h, 2);
  {
    var p = (A) => {
      var L = uv(), E = We(L);
      {
        var R = (q) => {
          var C = iv(), G = m(f(C), 2);
          lt(G, 21, () => n(l), (Y) => Y.value, (Y, te) => {
            var de = lv();
            let Ce;
            var ie = f(de);
            j(() => {
              Ce = qe(de, 1, "segment", null, Ce, { on: n(te).value === n(c) }), le(de, "aria-checked", n(te).value === n(c)), D(ie, n(te).label);
            }), V("click", de, () => d(n(te).value)), x(Y, de);
          }), x(q, C);
        };
        Q(E, (q) => {
          n(l).length && q(R);
        });
      }
      var O = m(E, 2);
      {
        var K = (q) => {
          var C = cv();
          x(q, C);
        };
        Q(O, (q) => {
          s() && q(K);
        });
      }
      x(A, L);
    };
    Q(b, (A) => {
      t.stacking.on && A(p);
    });
  }
  var k = m(b, 2);
  {
    var S = (A) => {
      var L = dv(), E = f(L), R = f(E), O = m(E, 2), K = f(O), q = m(K, 2);
      j(
        (C) => D(R, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(a().photos)]
      ), V("click", K, () => w(i, null)), V("click", q, () => {
        const C = n(i);
        w(i, null), o()(C);
      }), x(A, L);
    };
    Q(k, (A) => {
      n(i) && A(S);
    });
  }
  j(() => {
    le(h, "aria-checked", t.stacking.on), _ = qe(v, 1, "switch", null, _, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), x(e, g), Et();
}
Pt(["click"]);
const Ht = 4, ar = 220, Ec = 340 / ar, Ls = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, hv = 3;
function Ys(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Ls[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function la(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function vv(e, t, r, a, s, o, l = ar) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, g = 1 / 0;
    for (; i < e.length && (u += la(e[i]), d += la(e[i]) * Ys(o, e[i]), i++, g = (r - Ht * (i - c - 1) + d) / u, !(g <= l)); )
      ;
    if (g > l && !a) break;
    s(c, i, Math.round(g > l * Ec ? l : g)), c = i;
  }
  return c;
}
const nl = 28, Lo = 34, gv = 24, pv = 160 / ar, Tc = 300 / ar, mv = (e, t) => Math.min(t * pv, e * 0.3), _v = 4, Il = 64, Ks = 8;
function tr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Ks && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Fl = 2 ** 20;
function bv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(la(e[i]) * Fl) / Fl;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Ys(a, e[i]), c.push(tr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const g = Ht * (u - i - 1) + (nl - Ht) * (d - 1);
      return (r - g + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function wv(e, t) {
  return e > t * Tc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Dl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + wv(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function yv(e, t, r, a, s, o, l, c = ar) {
  const i = a ? e.length : e.length - Ks, u = (b, p, k) => {
    const S = k > c * Tc;
    s(b, p, Math.round(S ? c : k), S);
  }, d = mv(r, c), { day: g, wide: h, fill: v } = bv(e, t, r, o, l);
  let _ = t;
  for (; _ < i; ) {
    const b = [];
    let p = _, k = !0;
    for (; p < i && p - _ < Il; ) {
      const E = g(p), R = p > 0 && (p > t ? g(p - 1) : tr(e, p - 1, l)) === E;
      let O = p + 1;
      for (; O < i && g(O) === E; ) O++;
      if (R || v(p, O, 1) < d) break;
      if (O === i && !a) {
        k = !1;
        break;
      }
      b.push({ from: p, to: O }), p = O;
    }
    if (b.length) {
      if (!k || p === i && !a) return _;
      const E = Dl(b.length, d, c, (R, O) => v(b[R].from, b[O - 1].to, O - R));
      p - _ >= Il && p < i && E.length > 2 && (E.length -= 2);
      for (const R of E) u(b[R.from].from, b[R.to - 1].to, R.height);
      _ = b[E[E.length - 1].to - 1].to;
      continue;
    }
    if (!k) return _;
    const S = g(_);
    let A = _ + 1;
    for (; A < i && g(A) === S; ) A++;
    for (; h(_, A) * c > r * _v; ) {
      let E = _ + 1;
      for (; E < A && v(_, E, 1) > c; ) E++;
      u(_, E, v(_, E, 1)), _ = E;
    }
    if (A === i && !a) return _;
    const L = _;
    for (const E of Dl(A - L, d, c, (R, O) => v(L + R, L + O, 1)))
      u(L + E.from, L + E.to, E.height);
    _ = A;
  }
  return _;
}
const Os = 28, Ac = 14;
function xv(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Ks;
  let u = t;
  for (; u < i; ) {
    let d = u, g = 0, h = r + Ht, v = 1 / 0;
    for (; d < i; ) {
      const b = la(e[d]);
      if (g += b, h += b * Ys(o, e[d]) - Ht, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (h -= Os + Ht + (d > u ? Ac : 0)), d++, v = h / g, v <= c) break;
    }
    if (v > c && !a) break;
    const _ = v > c * Ec;
    s(u, d, Math.round(_ ? c : v), _), u = d;
  }
  return u;
}
function Oo(e, t, r, a, s, o, l = null, c = !1, i = ar) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Ht : 0;
  const g = (h, v, _, b = !1) => {
    const p = [];
    for (let S = h; l && S < v; S++) {
      const A = tr(t, S, l), L = S > 0 ? tr(t, S - 1, l) : void 0;
      A !== L && p.push({ at: S, day: A, month: L === void 0 || A?.slice(0, 7) !== L?.slice(0, 7) });
    }
    const k = p.length && !c ? Lo + (h > 0 ? gv : 0) : 0;
    e.push({ top: d + k, height: _, from: h, to: v, lead: k, loose: b, days: p, beside: c }), d += k + _ + Ht;
  };
  return l ? (c ? xv : yv)(t, r, a, s, g, o, l, i) : vv(t, r, a, s, g, o, i);
}
function Hr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Os + Ht + (l > e.from ? Ac : 0) : l > e.from && (o += nl - Ht));
    const c = Ys(a, t[l]), i = Math.round(la(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Ht;
  }
  return s;
}
function ro(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Hr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Ht - Os;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Os, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - nl / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - Lo, height: Lo };
  });
}
function kv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function No(e, t) {
  return Ls[e] ? kv(t, Ls[e].steps.length) : [];
}
function Rc(e, t, r, a) {
  const { steps: s, lean: o } = Ls[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, g = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: g(c), open: g(c + hv * (u + 1) / t) };
  });
}
function ao(e, t, r, a, s) {
  const o = kn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Hr(i, t, r, s))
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
const za = [95, 125, 165, ar, 290, 380], rl = za.flatMap((e, t) => t ? [Math.round(Math.sqrt(za[t - 1] * e)), e] : [e]);
function ka(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return rl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const Qa = za[0], al = za[za.length - 1], zc = "photos.zoom";
function Xa(e, t, r = za) {
  const a = ka(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function Pc(e) {
  return 100 * Math.log(e / Qa) / Math.log(al / Qa);
}
function Cc(e) {
  return Math.round(Qa * (al / Qa) ** (e / 100));
}
function Sv() {
  const e = Number(localStorage.getItem(zc));
  return e >= Qa && e <= al ? e : ar;
}
function Mv(e) {
  return localStorage.setItem(zc, String(e)), e;
}
var Ev = /* @__PURE__ */ P('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Tv = /* @__PURE__ */ P('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function jl(e, t) {
  Mt(t, !0);
  const r = (g, h = St, v = St, _ = St, b = St, p = St, k = St, S = St, A = St) => {
    const L = /* @__PURE__ */ F(() => Xa(t.size, h()));
    var E = Ev(), R = f(E), O = f(R);
    j(() => {
      le(E, "title", _()), le(E, "aria-label", v()), le(E, "aria-disabled", n(L) === null), le(O, "x", b()), le(O, "y", p()), le(O, "width", k()), le(O, "height", S()), le(O, "rx", A());
    }), V("click", E, () => n(L) !== null && t.onzoom(n(L))), x(g, E);
  }, a = /* @__PURE__ */ F(() => Pc(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const v = Xa(t.size, h, rl);
    v !== null && t.onzoom(v);
  }
  var o = Tv(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var c = m(l, 2);
  let i;
  var u = m(f(c), 6), d = m(c, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), j(
    (g) => {
      i = Lt(c, "", i, { "--at": n(a) / 100 }), le(u, "aria-valuetext", `${g ?? ""} pixels tall`), Ir(u, n(a));
    },
    [() => ka(t.size)]
  ), V("keydown", u, s), V("input", u, (g) => t.onzoom(Cc(g.currentTarget.valueAsNumber))), x(e, o), Et();
}
Pt(["click", "keydown", "input"]);
var Av = /* @__PURE__ */ P('<span class="badge"> </span>'), Rv = /* @__PURE__ */ P("Filters<!>", 1), zv = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Pv = /* @__PURE__ */ P('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Cv = /* @__PURE__ */ P('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Lv = /* @__PURE__ */ P('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ov = /* @__PURE__ */ P('<button class="link svelte-zne36e">Clear all</button>'), Nv = /* @__PURE__ */ P("<div><!> <!></div>"), Iv = /* @__PURE__ */ P('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Fv = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Dv = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), jv = /* @__PURE__ */ P('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Bv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), qv = /* @__PURE__ */ P('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Hv = /* @__PURE__ */ P('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Yv = /* @__PURE__ */ P('<button class="menu go">Stack these</button>'), Kv = /* @__PURE__ */ P('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Uv = /* @__PURE__ */ P('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Wv = /* @__PURE__ */ P('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Gv = /* @__PURE__ */ P('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Vv(e, t) {
  Mt(t, !0);
  const r = (H, ne = St, be) => {
    let _e = /* @__PURE__ */ es(() => Fo(be?.(), !1));
    var ae = zv();
    let fe;
    var De = f(ae);
    {
      var Ze = (je) => {
        var Qe = sn();
        j(() => D(Qe, n(ce))), x(je, Qe);
      }, Je = (je) => {
        var Qe = Rv(), wt = m(We(Qe));
        {
          var xt = (he) => {
            var Nt = Av(), cn = f(Nt);
            j(() => D(cn, n(ke))), x(he, Nt);
          };
          Q(wt, (he) => {
            n(ke) && he(xt);
          });
        }
        x(je, Qe);
      }, st = (je) => {
        var Qe = sn();
        j(() => D(Qe, c().on ? "Stacks" : "Stacks off")), x(je, Qe);
      };
      Q(De, (je) => {
        ne() === "sort" ? je(Ze) : ne() === "filters" ? je(Je, 1) : je(st, -1);
      });
    }
    j(() => {
      fe = qe(ae, 1, "menu svelte-zne36e", null, fe, { open: n(te) === ne(), on: n(_e) }), le(ae, "aria-expanded", n(te) === ne());
    }), V("click", ae, (je) => Me(ne(), je)), x(H, ae);
  };
  let a = $(t, "facets", 3, null), s = $(t, "filters", 19, () => ({})), o = $(t, "sort", 3, "newest"), l = $(t, "dates", 3, null), c = $(t, "stacking", 19, () => ({ on: !1, level: null })), i = $(t, "total", 3, null), u = $(t, "tiles", 3, null), d = $(t, "stacked", 3, null), g = $(t, "loading", 3, !1), h = $(t, "day", 3, null), v = $(t, "selecting", 3, !1), _ = $(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = $(t, "onfilter", 3, () => {
  }), p = $(t, "onsort", 3, () => {
  }), k = $(t, "ondates", 3, () => {
  }), S = $(t, "onstack", 3, () => {
  }), A = $(t, "onzoom", 3, () => {
  }), L = $(t, "onclear", 3, () => {
  }), E = $(t, "onday", 3, () => {
  }), R = $(t, "onleaveday", 3, () => {
  }), O = $(t, "onselecting", 3, () => {
  }), K = $(t, "oncopy", 3, () => {
  }), q = $(t, "ondeselect", 3, () => {
  }), C = $(t, "onstackthese", 3, null), G = $(t, "fixing", 3, !1), Y = $(t, "ontriage", 3, () => {
  }), te = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), de = /* @__PURE__ */ ee(null), Ce = /* @__PURE__ */ ee(0), ie = /* @__PURE__ */ ee(null);
  const ve = /* @__PURE__ */ F(() => u() ?? i()), X = /* @__PURE__ */ F(() => c().on ? d() ?? 0 : 0), Ne = /* @__PURE__ */ F(() => kc(a(), s())), ge = /* @__PURE__ */ F(() => a()?.sorts ?? []), ce = /* @__PURE__ */ F(() => n(ge).find((H) => H.value === o())?.label ?? o()), ke = /* @__PURE__ */ F(() => Object.values(s()).reduce((H, ne) => H + ne.length, 0)), re = /* @__PURE__ */ F(() => Sc(n(Ne), s()));
  function pe(H) {
    b()(H.dimension, s()[H.dimension].filter((ne) => ne !== H.value));
  }
  let ye = /* @__PURE__ */ ee(!1);
  const Se = /* @__PURE__ */ F(() => n(te) === "filters" ? n(ye) : n(re).length > 0), Te = { sort: 216, filters: 540, stacks: 304, more: 176 }, me = /* @__PURE__ */ F(() => Math.min(Te[n(te)] ?? 0, n(Ce))), $e = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(ie)?.offsetLeft ?? 0) - 13, n(Ce) - n(me))));
  function Me(H, ne) {
    w(ie, ne.currentTarget, !0), w(ye, n(re).length > 0), w(te, n(te) === H ? "" : H, !0);
  }
  function Le() {
    w(te, ""), n(ie)?.focus({ preventScroll: !0 });
  }
  function Z(H) {
    H.key === "Escape" && n(te) && Le();
  }
  function ze(H) {
    n(te) && !H.target.closest(".popover, [aria-haspopup]") && w(te, "");
  }
  function Ue(H) {
    n(te) && !H.target.closest(".popover, [aria-haspopup]") && w(te, "");
  }
  zt(() => {
    h()?.day, w(te, "");
  }), pn(() => {
    const H = new ResizeObserver(([ne]) => {
      const be = Math.round(ne.borderBoxSize?.[0]?.blockSize ?? ne.contentRect.height);
      document.documentElement.style.setProperty("--header-h", be + "px");
    });
    return H.observe(n(de)), () => {
      H.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var et = Gv();
  Ot("keydown", en, Z), Ot("pointerdown", en, ze), Ot("focusin", en, Ue);
  var Xe = We(et), He = f(Xe), Ke = f(He);
  let xe;
  var Pe = f(Ke), Ie = f(Pe), tt = f(Ie), Ge = m(Ie, 2), Ye = f(Ge), ot = m(Ge, 2);
  {
    var pt = (H) => {
      var ne = Pv(), be = m(We(ne), 2), _e = f(be), ae = m(be, 2), fe = f(ae);
      j(
        (De) => {
          D(_e, De), D(fe, n(X) === 1 ? "stack" : "stacks");
        },
        [() => dt(n(X))]
      ), x(H, ne);
    };
    Q(ot, (H) => {
      n(X) && H(pt);
    });
  }
  Gt(Ke, (H) => Vt?.(H));
  var vt = m(He, 2), gt = f(vt);
  let it;
  var At = f(gt);
  {
    var at = (H) => {
      var ne = Cv(), be = We(ne), _e = f(be), ae = m(be, 2), fe = f(ae), De = m(fe, 2), Ze = f(De), Je = m(De, 2), st = m(ae, 2), je = f(st);
      r(je, () => "stacks", () => !c().on);
      var Qe = m(je, 2);
      jl(Qe, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var wt = m(Qe, 2);
      Co(wt, {}), j(
        (xt, he, Nt) => {
          le(fe, "title", xt), fe.disabled = !h().previous, D(Ze, he), le(Je, "title", Nt), Je.disabled = !h().next;
        },
        [
          () => h().previous ? Tr(h().previous) : "No earlier photos",
          () => Tr(h().day),
          () => h().next ? Tr(h().next) : "No later photos"
        ]
      ), V("click", _e, () => R()()), V("click", fe, () => E()(h().previous)), V("click", Je, () => E()(h().next)), x(H, ne);
    }, B = (H) => {
      var ne = Iv(), be = We(ne), _e = f(be);
      r(_e, () => "sort");
      var ae = m(_e, 2);
      r(ae, () => "filters", () => n(ke) > 0);
      var fe = m(ae, 2);
      r(fe, () => "stacks", () => !c().on);
      var De = m(fe, 2);
      let Ze;
      var Je = m(De, 2);
      {
        var st = (Nt) => {
          var cn = Nv();
          let _n;
          var Ct = f(cn);
          lt(Ct, 17, () => n(re), (jt) => jt.dimension + " " + jt.value, (jt, oe) => {
            var Be = Lv(), Ve = f(Be), mt = f(Ve);
            j(() => {
              le(Be, "title", `${n(oe).title ?? ""}: ${n(oe).label ?? ""}`), le(Be, "aria-label", `Remove ${n(oe).title ?? ""}: ${n(oe).label ?? ""}`), D(mt, n(oe).label);
            }), V("click", Be, () => pe(n(oe))), x(jt, Be);
          });
          var Dt = m(Ct, 2);
          {
            var Wt = (jt) => {
              var oe = Ov();
              V("click", oe, () => L()()), x(jt, oe);
            };
            Q(Dt, (jt) => {
              n(re).length > 1 && jt(Wt);
            });
          }
          j(() => _n = qe(cn, 1, "chips svelte-zne36e", null, _n, { waiting: !n(Se) })), x(Nt, cn);
        };
        Q(Je, (Nt) => {
          (n(re).length || n(Se)) && Nt(st);
        });
      }
      var je = m(be, 2), Qe = f(je);
      jl(Qe, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var wt = m(Qe, 2);
      Co(wt, {});
      var xt = m(wt, 2);
      let he;
      j(() => {
        Ze = qe(De, 1, "menu svelte-zne36e", null, Ze, { on: v() }), le(De, "aria-checked", v()), he = qe(xt, 1, "menu round svelte-zne36e", null, he, { open: n(te) === "more" }), le(xt, "aria-expanded", n(te) === "more");
      }), V("click", De, () => O()(!v())), V("click", xt, (Nt) => Me("more", Nt)), x(H, ne);
    };
    Q(At, (H) => {
      h() ? H(at) : H(B, -1);
    });
  }
  Gt(gt, (H) => Vt?.(H));
  var T = m(gt, 2);
  {
    var W = (H) => {
      gs(H, {
        label: "Sort",
        get left() {
          return n($e);
        },
        get width() {
          return n(me);
        },
        children: (ne, be) => {
          var _e = Bv(), ae = We(_e);
          lt(ae, 23, () => n(ge), (Ze) => Ze.value, (Ze, Je, st) => {
            var je = Fv();
            let Qe;
            var wt = f(je), xt = f(wt);
            j(() => {
              Qe = qe(je, 1, "item svelte-zne36e", null, Qe, {
                pair: n(st) > 0 && n(st) % 2 === 0,
                on: n(Je).value === o()
              }), le(je, "aria-checked", n(Je).value === o()), le(je, "data-current", n(Je).value === o()), D(xt, n(Je).label);
            }), V("click", je, () => {
              p()(n(Je).value), Le();
            }), x(Ze, je);
          });
          var fe = m(ae, 2);
          {
            var De = (Ze) => {
              var Je = jv(), st = m(f(Je), 2);
              lt(st, 21, () => Xo, (je) => je.value, (je, Qe) => {
                var wt = Dv();
                let xt;
                var he = f(wt);
                j(() => {
                  xt = qe(wt, 1, "segment", null, xt, { on: n(Qe).value === l() }), le(wt, "aria-checked", n(Qe).value === l()), D(he, n(Qe).label);
                }), V("click", wt, () => k()(n(Qe).value)), x(je, wt);
              }), x(Ze, Je);
            };
            Q(fe, (Ze) => {
              l() !== null && Ze(De);
            });
          }
          x(ne, _e);
        },
        $$slots: { default: !0 }
      });
    }, ue = (H) => {
      gs(H, {
        label: "Filters",
        get left() {
          return n($e);
        },
        get width() {
          return n(me);
        },
        children: (ne, be) => {
          xc(ne, {
            get dimensions() {
              return n(Ne);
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
    }, Ee = (H) => {
      gs(H, {
        label: "Stacks",
        get left() {
          return n($e);
        },
        get width() {
          return n(me);
        },
        children: (ne, be) => {
          {
            let _e = /* @__PURE__ */ F(() => a()?.stacking), ae = /* @__PURE__ */ F(() => !g() && i() !== null && i() === u());
            Mc(ne, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(_e);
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
    }, Fe = (H) => {
      gs(H, {
        label: "More",
        get left() {
          return n($e);
        },
        get width() {
          return n(me);
        },
        children: (ne, be) => {
          var _e = qv(), ae = f(_e), fe = m(ae, 2);
          V("click", ae, () => location.assign("/add")), V("click", fe, () => Y()()), x(ne, _e);
        },
        $$slots: { default: !0 }
      });
    };
    Q(T, (H) => {
      n(te) === "sort" ? H(W) : n(te) === "filters" ? H(ue, 1) : n(te) === "stacks" ? H(Ee, 2) : n(te) === "more" && H(Fe, 3);
    });
  }
  gn(Xe, (H) => w(de, H), () => n(de));
  var Ae = m(Xe, 2);
  {
    var I = (H) => {
      var ne = Wv(), be = f(ne);
      {
        var _e = (fe) => {
          var De = Kv(), Ze = We(De), Je = f(Ze), st = f(Je), je = m(Je, 2), Qe = f(je), wt = m(je, 2);
          {
            var xt = (Ct) => {
              var Dt = Hv(), Wt = m(We(Dt), 2), jt = f(Wt), oe = m(Wt, 2), Be = f(oe);
              j(
                (Ve) => {
                  D(jt, Ve), D(Be, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(_().stacks)]
              ), x(Ct, Dt);
            };
            Q(wt, (Ct) => {
              _().stacks && Ct(xt);
            });
          }
          var he = m(Ze, 2);
          {
            var Nt = (Ct) => {
              var Dt = Yv();
              j(() => Dt.disabled = G()), V("click", Dt, () => C()()), x(Ct, Dt);
            };
            Q(he, (Ct) => {
              C() && Ct(Nt);
            });
          }
          var cn = m(he, 2), _n = m(cn, 2);
          j(
            (Ct) => {
              D(st, Ct), D(Qe, _().photos === 1 ? "photo" : "photos");
            },
            [() => dt(_().photos)]
          ), V("click", cn, () => K()()), V("click", _n, () => q()()), x(fe, De);
        }, ae = (fe) => {
          var De = Uv(), Ze = m(We(De), 2);
          V("click", Ze, () => O()(!1)), x(fe, De);
        };
        Q(be, (fe) => {
          _().photos ? fe(_e) : fe(ae, -1);
        });
      }
      Gt(ne, (fe) => Vt?.(fe)), rr(1, ne, () => Ps, () => ({ duration: 180 })), rr(2, ne, () => Ps, () => ({ duration: 120 })), x(H, ne);
    };
    Q(Ae, (H) => {
      v() && !h() && H(I);
    });
  }
  j(
    (H) => {
      xe = qe(Ke, 1, "glass lifts tally svelte-zne36e", null, xe, { paired: c().on, loading: g() }), le(Ke, "aria-busy", g()), D(tt, H), D(Ye, n(ve) === 1 ? "photo" : "photos"), it = qe(gt, 1, "glass lifts bar svelte-zne36e", null, it, { chipped: n(Se) });
    },
    [() => n(ve) === null ? "…" : dt(n(ve))]
  ), qr(vt, "clientWidth", (H) => w(Ce, H)), x(e, et), Et();
}
Pt(["click"]);
function Xv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Zv(e, { delay: t = 0, duration: r = 400, easing: a = Xv, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, c = s === "y" ? "height" : "width", i = parseFloat(o[c]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), v = parseFloat(o[`margin${d[0]}`]), _ = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${c}: ${k * i}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * v}px;margin-${u[1]}: ${k * _}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * p}px;min-${c}: 0`
  };
}
var Jv = /* @__PURE__ */ mn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Lc(e, t) {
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
  var a = Jv(), s = f(a);
  j(() => le(s, "d", r[t.name])), x(e, a);
}
var Qv = /* @__PURE__ */ P('<div role="dialog" tabindex="-1"><!></div>');
function ps(e, t) {
  Mt(t, !0);
  let r = $(t, "slim", 3, !1), a = /* @__PURE__ */ ee(null);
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
  var o = Qv();
  let l;
  var c = f(o);
  as(c, () => t.children), gn(o, (i) => w(a, i), () => n(a)), Gt(o, (i) => Vt?.(i)), j(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), le(o, "aria-label", t.label);
  }), V("keydown", o, function(...i) {
    Qo?.apply(this, i);
  }), rr(1, o, () => s, () => ({ duration: 240 })), rr(2, o, () => s, () => ({ duration: 120 })), x(e, o), Et();
}
Pt(["keydown"]);
var $v = /* @__PURE__ */ mn('<rect width="4" height="4" rx="1.1"></rect>'), eg = /* @__PURE__ */ mn('<rect width="7.5" height="7.5" rx="2"></rect>'), tg = /* @__PURE__ */ P('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-ta6yz"></svg></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-ta6yz"></svg></button></div>');
function ng(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(!1);
  const a = /* @__PURE__ */ F(() => Pc(t.size) / 100);
  function s(b) {
    const p = Xa(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = tg();
  let c, i;
  var u = f(l), d = f(u);
  lt(d, 20, () => [4, 10, 16], Sn, (b, p) => {
    var k = Rn(), S = We(k);
    lt(S, 16, () => [4, 10, 16], Sn, (A, L) => {
      var E = $v();
      j(() => {
        le(E, "x", p), le(E, "y", L);
      }), x(A, E);
    }), x(b, k);
  });
  var g = m(u, 2), h = m(f(g), 4), v = m(g, 2), _ = f(v);
  lt(_, 20, () => [3.5, 13], Sn, (b, p) => {
    var k = Rn(), S = We(k);
    lt(S, 16, () => [3.5, 13], Sn, (A, L) => {
      var E = eg();
      j(() => {
        le(E, "x", p), le(E, "y", L);
      }), x(A, E);
    }), x(b, k);
  }), j(
    (b, p) => {
      c = qe(l, 1, "zoom svelte-ta6yz", null, c, { held: n(r) }), i = Lt(l, "", i, { "--at": n(a) }), u.disabled = b, le(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), Ir(h, n(a) * 100), v.disabled = p;
    },
    [
      () => Xa(t.size, -1) === null,
      () => Xa(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (b) => t.onzoom(Cc(b.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => w(r, !0)), V("pointerup", h, () => w(r, !1)), Ot("pointercancel", h, () => w(r, !1)), V("change", h, () => w(r, !1)), V("click", v, () => s(1)), x(e, l), Et();
}
Pt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ga = (e, t = St, r = St, a = St, s) => {
  let o = /* @__PURE__ */ es(() => Fo(s?.(), !1));
  var l = sg(), c = f(l);
  Lc(c, {
    get name() {
      return t();
    }
  }), j(() => {
    le(l, "aria-label", r()), l.disabled = n(o);
  }), V("click", l, function(...i) {
    a()?.apply(this, i);
  }), x(e, l);
}, Bl = (e, t = St, r = St, a = St, s = St) => {
  var o = ig();
  lt(o, 21, r, (l) => l.value, (l, c) => {
    var i = lg();
    let u;
    var d = f(i);
    j(() => {
      u = qe(i, 1, "segment svelte-cmxzsd", null, u, { on: n(c).value === a() }), le(i, "aria-checked", n(c).value === a()), D(d, n(c).label);
    }), V("click", i, () => s()(n(c).value)), x(l, i);
  }), j(() => le(o, "aria-label", t())), x(e, o);
};
var rg = /* @__PURE__ */ P('<span class="badge svelte-cmxzsd"> </span>'), ag = /* @__PURE__ */ P('<button aria-haspopup="dialog"><!> <!></button>'), sg = /* @__PURE__ */ P('<button class="tool svelte-cmxzsd"><!></button>'), og = /* @__PURE__ */ P("<!> <!> <!>", 1), lg = /* @__PURE__ */ P('<button role="radio" data-item=""> </button>'), ig = /* @__PURE__ */ P('<div class="segments" role="radiogroup" data-row=""></div>'), cg = /* @__PURE__ */ P('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ug = /* @__PURE__ */ P('<div class="chips svelte-cmxzsd"></div>'), dg = /* @__PURE__ */ P('<small class="svelte-cmxzsd"> </small>'), fg = /* @__PURE__ */ P('<strong class="svelte-cmxzsd"> </strong> <!>', 1), hg = /* @__PURE__ */ P('<strong class="svelte-cmxzsd">Tap photos</strong>'), vg = /* @__PURE__ */ P('<button class="word go svelte-cmxzsd">Stack</button>'), gg = /* @__PURE__ */ P('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), pg = /* @__PURE__ */ P('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), ql = /* @__PURE__ */ P("<!> <!> <!> <!>", 1), mg = /* @__PURE__ */ P('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), _g = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), bg = /* @__PURE__ */ P('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), wg = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><!></section>'), yg = /* @__PURE__ */ P('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), xg = /* @__PURE__ */ P('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), kg = /* @__PURE__ */ P('<div class="stacks svelte-cmxzsd"><!></div>'), Sg = /* @__PURE__ */ P('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Mg(e, t) {
  Mt(t, !0);
  const r = (T, W = St, ue = St, Ee = St, Fe) => {
    let Ae = /* @__PURE__ */ es(() => Fo(Fe?.(), 0));
    var I = ag();
    let H;
    var ne = f(I);
    Lc(ne, {
      get name() {
        return ue();
      }
    });
    var be = m(ne, 2);
    {
      var _e = (ae) => {
        var fe = rg(), De = f(fe);
        j(() => D(De, n(Ae))), x(ae, fe);
      };
      Q(be, (ae) => {
        n(Ae) && ae(_e);
      });
    }
    j(() => {
      H = qe(I, 1, "tool svelte-cmxzsd", null, H, { on: n(Y) === W() }), le(I, "aria-label", Ee()), le(I, "aria-expanded", n(Y) === W());
    }), V("click", I, (ae) => $e(W(), ae)), x(T, I);
  }, a = (T) => {
    var W = og(), ue = We(W);
    r(ue, () => "stacks", () => "stacks", () => "Stacks");
    var Ee = m(ue, 2);
    r(Ee, () => "zoom", () => "zoom", () => "Zoom");
    var Fe = m(Ee, 2);
    ga(Fe, () => n(ie) === "dark" ? "sun" : "moon", () => n(ie) === "dark" ? "White background" : "Black background", () => () => w(ie, el(n(ie) === "dark" ? "light" : "dark"), !0)), x(T, W);
  };
  let s = $(t, "facets", 3, null), o = $(t, "filters", 19, () => ({})), l = $(t, "sort", 3, "newest"), c = $(t, "dates", 3, null), i = $(t, "stacking", 19, () => ({ on: !1, level: null })), u = $(t, "total", 3, null), d = $(t, "tiles", 3, null), g = $(t, "stacked", 3, null), h = $(t, "loading", 3, !1), v = $(t, "day", 3, null), _ = $(t, "selecting", 3, !1), b = $(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = $(t, "onfilter", 3, () => {
  }), k = $(t, "onsort", 3, () => {
  }), S = $(t, "ondates", 3, () => {
  }), A = $(t, "onstack", 3, () => {
  }), L = $(t, "onzoom", 3, () => {
  }), E = $(t, "onclear", 3, () => {
  }), R = $(t, "onday", 3, () => {
  }), O = $(t, "onleaveday", 3, () => {
  }), K = $(t, "onselecting", 3, () => {
  }), q = $(t, "oncopy", 3, () => {
  }), C = $(t, "onstackthese", 3, null), G = $(t, "fixing", 3, !1), Y = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "stacks" | "zoom"
  ), te = /* @__PURE__ */ ee(0), de = null, Ce = /* @__PURE__ */ ee(null), ie = /* @__PURE__ */ ee(Rt($o()));
  const ve = /* @__PURE__ */ F(() => d() ?? u()), X = /* @__PURE__ */ F(() => i().on ? g() ?? 0 : 0), Ne = /* @__PURE__ */ F(() => kc(s(), o())), ge = /* @__PURE__ */ F(() => Sc(n(Ne), o())), ce = /* @__PURE__ */ F(() => _() && !v()), ke = (T, W) => `${dt(T)} ${T === 1 ? W : W + "s"}`, re = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Quality",
    sharpest: "Sharpness"
  }, pe = /* @__PURE__ */ F(() => s()?.sorts ?? []), ye = /* @__PURE__ */ F(() => n(pe).flatMap((T, W) => W % 2 ? [] : [
    {
      name: re[T.value] ?? T.label,
      ways: n(pe).slice(W, W + 2)
    }
  ])), Se = /* @__PURE__ */ F(() => n(ye).find(({ ways: T }) => T.some((W) => W.value === l()))), Te = /* @__PURE__ */ F(() => n(pe).find((T) => T.value === l())?.label ?? "");
  function me(T) {
    p()(T.dimension, o()[T.dimension].filter((W) => W !== T.value));
  }
  function $e(T, W) {
    de = W.currentTarget;
    const { left: ue, width: Ee } = de.getBoundingClientRect();
    w(te, ue + Ee / 2), w(Y, n(Y) === T ? "" : T, !0);
  }
  function Me(T) {
    T.key !== "Escape" || !n(Y) || (w(Y, ""), de?.focus({ preventScroll: !0 }));
  }
  function Le(T) {
    !n(Y) || T.target.closest(".popover, .pill") || (T.preventDefault(), T.stopPropagation(), w(Y, ""));
  }
  zt(() => {
    v()?.day, n(ce), w(Y, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", n(Y) ? "hidden" : "visible"));
  const Z = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  pn(() => {
    const T = document.documentElement.style, W = new ResizeObserver(() => T.setProperty("--header-h", `calc(${n(Ce).offsetHeight}px - var(--header-top))`));
    W.observe(n(Ce));
    for (const [ue, Ee] of Object.entries(Z)) T.setProperty(ue, Ee);
    return () => {
      W.disconnect();
      for (const ue in Z) T.removeProperty(ue);
    };
  });
  var ze = Sg();
  Ot("keydown", en, Me), Ot("click", en, Le, !0);
  var Ue = We(ze), et = f(Ue);
  let Xe;
  var He = f(et), Ke = m(et, 2), xe = f(Ke), Pe = m(Ke, 2);
  {
    var Ie = (T) => {
      var W = ug();
      lt(W, 21, () => n(ge), (ue) => ue.dimension + " " + ue.value, (ue, Ee) => {
        var Fe = cg(), Ae = f(Fe), I = f(Ae);
        j(() => {
          le(Fe, "aria-label", `Remove ${n(Ee).title ?? ""}: ${n(Ee).label ?? ""}`), D(I, n(Ee).label);
        }), V("click", Fe, () => me(n(Ee))), x(ue, Fe);
      }), x(T, W);
    };
    Q(Pe, (T) => {
      n(ge).length && !v() && T(Ie);
    });
  }
  gn(Ue, (T) => w(Ce, T), () => n(Ce));
  var tt = m(Ue, 2);
  let Ge;
  var Ye = f(tt);
  {
    var ot = (T) => {
      var W = pg(), ue = We(W);
      ga(ue, () => "close", () => "Stop selecting", () => () => K()(!1));
      var Ee = m(ue, 2), Fe = f(Ee);
      {
        var Ae = (be) => {
          var _e = fg(), ae = We(_e), fe = f(ae), De = m(ae, 2);
          {
            var Ze = (Je) => {
              var st = dg(), je = f(st);
              j((Qe) => D(je, Qe), [() => ke(b().stacks, "stack")]), x(Je, st);
            };
            Q(De, (Je) => {
              b().stacks && Je(Ze);
            });
          }
          j((Je) => D(fe, Je), [() => ke(b().photos, "photo")]), x(be, _e);
        }, I = (be) => {
          var _e = hg();
          x(be, _e);
        };
        Q(Fe, (be) => {
          b().photos ? be(Ae) : be(I, -1);
        });
      }
      var H = m(Ee, 2);
      {
        var ne = (be) => {
          var _e = gg(), ae = We(_e), fe = m(ae, 2);
          {
            var De = (Ze) => {
              var Je = vg();
              j(() => Je.disabled = G()), V("click", Je, () => C()()), x(Ze, Je);
            };
            Q(fe, (Ze) => {
              C() && Ze(De);
            });
          }
          V("click", ae, () => q()()), x(be, _e);
        };
        Q(H, (be) => {
          b().photos && be(ne);
        });
      }
      x(T, W);
    }, pt = (T) => {
      var W = ql(), ue = We(W);
      ga(ue, () => "close", () => "Back to all photos", () => () => O()());
      var Ee = m(ue, 2);
      ga(Ee, () => "back", () => "Previous day", () => () => R()(v().previous), () => !v().previous);
      var Fe = m(Ee, 2);
      ga(Fe, () => "next", () => "Next day", () => () => R()(v().next), () => !v().next);
      var Ae = m(Fe, 2);
      a(Ae), x(T, W);
    }, vt = (T) => {
      var W = ql(), ue = We(W);
      r(ue, () => "filters", () => "filter", () => "Filters", () => n(ge).length);
      var Ee = m(ue, 2);
      r(Ee, () => "sort", () => "sort", () => "Sort");
      var Fe = m(Ee, 2);
      a(Fe);
      var Ae = m(Fe, 2);
      ga(Ae, () => "select", () => "Select", () => () => K()(!0)), x(T, W);
    };
    Q(Ye, (T) => {
      n(ce) ? T(ot) : v() ? T(pt, 1) : T(vt, -1);
    });
  }
  Gt(tt, (T) => Vt?.(T));
  var gt = m(tt, 2);
  {
    var it = (T) => {
      ps(T, {
        label: "Filters",
        get from() {
          return n(te);
        },
        children: (W, ue) => {
          var Ee = _g(), Fe = We(Ee), Ae = m(f(Fe), 2);
          {
            var I = (be) => {
              var _e = mg(), ae = We(_e), fe = f(ae), De = m(ae, 2);
              j((Ze) => D(fe, Ze), [
                () => n(ve) === null ? "" : ke(n(ve), "photo")
              ]), V("click", De, () => E()()), x(be, _e);
            };
            Q(Ae, (be) => {
              n(ge).length && be(I);
            });
          }
          var H = m(Fe, 2), ne = f(H);
          xc(ne, {
            get dimensions() {
              return n(Ne);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), x(W, Ee);
        },
        $$slots: { default: !0 }
      });
    }, At = (T) => {
      ps(T, {
        label: "Sort",
        get from() {
          return n(te);
        },
        children: (W, ue) => {
          var Ee = xg(), Fe = m(We(Ee), 2), Ae = f(Fe);
          lt(Ae, 21, () => n(ye), (_e) => _e.name, (_e, ae) => {
            var fe = bg();
            let De;
            var Ze = f(fe), Je = f(Ze);
            j(() => {
              De = qe(fe, 1, "item svelte-cmxzsd", null, De, { on: n(ae) === n(Se) }), le(fe, "aria-checked", n(ae) === n(Se)), D(Je, n(ae).name);
            }), V("click", fe, () => n(ae) !== n(Se) && k()(n(ae).ways[0].value)), x(_e, fe);
          });
          var I = m(Ae, 2);
          {
            var H = (_e) => {
              var ae = wg(), fe = f(ae);
              Bl(fe, () => "Order", () => n(Se).ways, l, k), x(_e, ae);
            };
            Q(I, (_e) => {
              n(Se) && _e(H);
            });
          }
          var ne = m(I, 2);
          {
            var be = (_e) => {
              var ae = yg(), fe = m(f(ae), 2);
              Bl(fe, () => "Dates", () => Xo, c, S), rr(3, ae, () => Zv, () => ({ duration: 200 })), x(_e, ae);
            };
            Q(ne, (_e) => {
              c() !== null && _e(be);
            });
          }
          x(W, Ee);
        },
        $$slots: { default: !0 }
      });
    }, at = (T) => {
      ps(T, {
        label: "Stacks",
        get from() {
          return n(te);
        },
        children: (W, ue) => {
          var Ee = kg(), Fe = f(Ee);
          {
            let Ae = /* @__PURE__ */ F(() => s()?.stacking), I = /* @__PURE__ */ F(() => !h() && u() !== null && u() === d());
            Mc(Fe, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ae);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(I);
              },
              get onstack() {
                return A();
              }
            });
          }
          x(W, Ee);
        },
        $$slots: { default: !0 }
      });
    }, B = (T) => {
      ps(T, {
        label: "Zoom",
        get from() {
          return n(te);
        },
        slim: !0,
        children: (W, ue) => {
          ng(W, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return L();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Q(gt, (T) => {
      n(Y) === "filters" ? T(it) : n(Y) === "sort" ? T(At, 1) : n(Y) === "stacks" ? T(at, 2) : n(Y) === "zoom" && T(B, 3);
    });
  }
  j(
    (T, W) => {
      le(et, "aria-busy", h()), Xe = qe(et, 1, "svelte-cmxzsd", null, Xe, { loading: h() }), D(He, T), D(xe, W), Ge = qe(tt, 1, "glass pill svelte-cmxzsd", null, Ge, { picking: n(ce) });
    },
    [
      () => v() ? Tr(v().day, "short") : n(ve) === null ? "…" : ke(n(ve), "photo"),
      () => [
        v() ? n(ve) !== null && ke(n(ve), "photo") : n(Te),
        n(X) > 0 && ke(n(X), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(e, ze), Et();
}
Pt(["click"]);
const Eg = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Hl = "That photo is no longer in the library.", Yl = "The file for that photo is not where it should be.", Tg = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Hl,
  "/api/reveal 404": Hl,
  "/api/reveal 403": Yl,
  "/api/reveal 409": Yl
};
function Ag(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Eg.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Tg[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Rg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function zg(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (R) => Math.sqrt(R) * 120, easing: l = Rg } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var g = Pg(e), h = e.clientWidth / r.width / g, v = e.clientHeight / r.height / g, _ = t.left + t.width * u, b = t.top + t.height * d, p = r.left + r.width * u, k = r.top + r.height * d, S = (_ - p) * h, A = (b - k) * v, L = t.width / r.width, E = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + A * A)) : o,
    easing: l,
    css: (R, O) => {
      var K = O * S, q = O * A, C = R + O * L, G = R + O * E;
      return `transform: ${i} translate(${K}px, ${q}px) scale(${C}, ${G});`;
    }
  };
}
function Pg(e) {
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
function Cg(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Lg(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Og(e) {
  return { action: "remove", photos: [e.s] };
}
function Ng(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Ig(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Fg = 25;
function Kl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = la(o) * r;
    s + Ht + l > t && (a.push([]), s = -Ht), a.at(-1).push(l), s += Ht + l;
  }
  return a;
}
function Ul(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(la)));
  const o = (d) => {
    const g = Kl(e, t, d).length;
    return g * d + Ht * (g - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Fg && a < s; d++) {
    const g = (a + s) / 2;
    o(g) ? a = g : s = g;
  }
  const l = Kl(e, t, a), c = (d) => d.reduce((g, h) => g + h, 0) + Ht * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Ht * (l.length - 1)) / 2;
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
function Wl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Dg(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const so = (e) => {
  var t = jg();
  x(e, t);
};
var jg = /* @__PURE__ */ mn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Bg = /* @__PURE__ */ P('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), qg = /* @__PURE__ */ P('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Hg = /* @__PURE__ */ P('<div class="picture svelte-5g1i2z"><!></div>'), Yg = /* @__PURE__ */ P('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Kg = /* @__PURE__ */ P('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Ug = /* @__PURE__ */ P('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Wg = /* @__PURE__ */ P("<div><!> <!></div>"), Gg = /* @__PURE__ */ P('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Vg = /* @__PURE__ */ P('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Xg = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Zg = /* @__PURE__ */ P('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Jg = /* @__PURE__ */ P('<button class="reset svelte-5g1i2z" type="button"> </button>'), Qg = /* @__PURE__ */ P('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function $g(e, t) {
  Mt(t, !0);
  const r = (oe, Be = St) => {
    var Ve = Bg(), mt = We(Ve), Ut = m(mt, 2);
    let dn;
    j(
      (On) => {
        le(mt, "src", `/t/${Be().s ?? ""}.webp`), le(Ut, "src", `/d/${Be().s ?? ""}.webp`), le(Ut, "decoding", n(X) >= 0 ? "sync" : "async"), dn = qe(Ut, 1, "svelte-5g1i2z", null, dn, On);
      },
      [() => ({ loaded: n(te).has(Be().id) })]
    ), Ot("load", Ut, () => w(te, new Set(n(te)).add(Be().id), !0)), x(oe, Ve);
  };
  let a = $(t, "frames", 19, () => []), s = $(t, "cover", 3, null), o = $(t, "origin", 3, null), l = $(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = $(t, "caption", 3, async () => null), i = $(t, "onsameday", 3, null), u = $(t, "name", 3, null), d = $(t, "onfix", 3, () => {
  }), g = $(t, "fixing", 3, !1), h = $(t, "still", 3, !1), v = $(t, "back", 3, !1), _ = $(t, "forward", 3, !1), b = $(t, "onstep", 3, () => {
  }), p = $(t, "onreveal", 3, () => {
  }), k = $(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ ee(Rt(document.documentElement.clientWidth)), A = /* @__PURE__ */ ee(Rt(document.documentElement.clientHeight));
  const L = 84, E = 44, R = /* @__PURE__ */ F(() => n(S) < 640), O = /* @__PURE__ */ F(() => n(R) ? 64 : 28), K = /* @__PURE__ */ F(() => n(R) ? 12 : 72), q = /* @__PURE__ */ F(() => a().length > 1), C = /* @__PURE__ */ F(() => n(q) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ F(() => a().findIndex((oe) => oe.id === s()));
  let Y = /* @__PURE__ */ ee(null), te = /* @__PURE__ */ ee(Rt(/* @__PURE__ */ new Set()));
  const de = /* @__PURE__ */ F(() => Math.max(0, n(S) - n(K) * 2)), Ce = /* @__PURE__ */ F(() => Math.max(0, n(A) - n(O) - L)), ie = /* @__PURE__ */ F(() => Ul(a(), n(de), n(Ce)));
  let ve = /* @__PURE__ */ ee(null);
  const X = /* @__PURE__ */ F(() => Dg(a(), n(ve))), Ne = /* @__PURE__ */ F(() => n(ie).map((oe, Be) => Be === n(X) ? Ul([a()[Be]], n(de), n(Ce))[0] : oe)), ge = /* @__PURE__ */ F(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), ce = /* @__PURE__ */ F(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(G))]);
  function ke(oe, Be, Ve) {
    const mt = oe.id === s() || Ve === n(X) ? o() : l().get(oe.id);
    return mt ? Wl(
      {
        x: mt.left - n(K),
        y: mt.top - n(pe) - n(O),
        w: mt.width,
        h: mt.height
      },
      Be
    ) : null;
  }
  let re = window.scrollY, pe = /* @__PURE__ */ ee(0);
  zt(() => {
    o(), re = window.scrollY;
  });
  let ye = /* @__PURE__ */ ee(null);
  const Se = /* @__PURE__ */ F(() => n(ce)?.id);
  zt(() => {
    const oe = n(Se);
    let Be = !0;
    const Ve = setTimeout(
      async () => {
        const mt = await c()(oe);
        Be && w(ye, mt, !0);
      },
      90
    );
    return () => {
      Be = !1, clearTimeout(Ve);
    };
  });
  const Te = 220, me = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Me = /* @__PURE__ */ ee(null), Le = null, Z = 0;
  const ze = (oe) => n(Y)?.querySelectorAll(".frame")[oe];
  function Ue() {
    Le?.cancel(), Le = null, w(Me, null);
  }
  async function et(oe, Be) {
    const Ve = n(Y).querySelector(".frames").getBoundingClientRect(), mt = ze(oe).getBoundingClientRect();
    if (Ue(), w(ve, Be, !0), $e() || (w(Me, a()[oe].id, !0), await Br(), !n(
      Y
      // closed meanwhile
    ))) return;
    const Ut = {
      x: mt.left - Ve.left,
      y: mt.top - Ve.top,
      w: mt.width,
      h: mt.height
    }, dn = ze(oe)?.animate({ transform: [Wl(Ut, n(Ne)[oe]) ?? "none", "none"] }, {
      duration: Te,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!dn) return Ue();
    Le = dn, dn.onfinish = () => Le === dn && Ue();
  }
  let Xe = !1;
  function He(oe, Be) {
    n(ot) || (Xe = Be, et(oe, { id: a()[oe].id, at: oe }), n(Y).focus({ preventScroll: !0 }));
  }
  async function Ke() {
    const oe = n(X);
    await et(oe, null), Xe && n(Y) && ze(oe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function xe(oe) {
    const Be = n(X) + oe;
    Be < 0 || Be >= a().length || (Ue(), w(ve, { id: a()[Be].id, at: Be }, !0));
  }
  zt(() => {
    n(X), a().length < 2 && w(ve, null), Br().then(() => {
      document.activeElement === document.body && n(Y)?.focus({ preventScroll: !0 });
    });
  });
  const Pe = 1600;
  let Ie = /* @__PURE__ */ ee(!1), tt = 0;
  function Ge() {
    w(Ie, !1), clearTimeout(tt), tt = setTimeout(() => w(Ie, !0), Pe);
  }
  const Ye = 220;
  let ot = /* @__PURE__ */ ee(!1), pt = 0;
  function vt() {
    n(ot) || (Ue(), w(pe, window.scrollY - re), w(ot, !0), pt = setTimeout(k(), Ye));
  }
  function gt(oe, Be = !1) {
    if (n(ot)) return;
    if (n(X) < 0) {
      b()(oe, Be);
      return;
    }
    const Ve = performance.now();
    Be && Ve - Z < me || (Z = Ve, xe(oe));
  }
  function it(oe) {
    const Be = [...n(Y).querySelectorAll("button:not(:disabled)")].filter((Ut) => Ut.checkVisibility({ visibilityProperty: !0 })), Ve = Be.indexOf(document.activeElement), mt = Ve >= 0 || document.activeElement === n(Y);
    (oe.shiftKey ? Ve > 0 : mt && Ve < Be.length - 1) || (oe.preventDefault(), Be.at(oe.shiftKey ? -1 : 0)?.focus());
  }
  function At(oe) {
    if (!(oe.altKey || oe.ctrlKey || oe.metaKey)) {
      if (oe.key === "Tab") {
        it(oe);
        return;
      }
      if (oe.key === "Escape") {
        n(X) >= 0 && !n(ot) ? Ke() : vt();
        return;
      }
      if ((oe.key === "Enter" || oe.key === " ") && oe.target === n(Y)) {
        if (oe.preventDefault(), oe.repeat || !n(q)) return;
        n(X) >= 0 ? Ke() : He(Math.max(0, n(G)), !1);
        return;
      }
      oe.key !== "ArrowLeft" && oe.key !== "ArrowRight" || (oe.preventDefault(), gt(oe.key === "ArrowLeft" ? -1 : 1, oe.repeat));
    }
  }
  function at(oe) {
    oe.button !== 0 || !n(Y).contains(oe.target) || oe.target.closest(".frame, .lane, .actions") || vt();
  }
  pn(() => (n(Y)?.focus(), Ge(), () => {
    Le?.cancel(), clearTimeout(tt), clearTimeout(pt);
  }));
  var B = Qg();
  Ot("keydown", en, At), Ot("pointerdown", en, at), Ot("pointermove", en, Ge);
  let T;
  Lt(B, "", {}, { "--leave": "220ms" });
  var W = f(B);
  let ue, Ee;
  lt(W, 31, a, (oe) => oe.id, (oe, Be, Ve) => {
    var mt = Wg();
    let Ut, dn;
    var On = f(mt);
    {
      var Yr = (fn) => {
        var tn = qg(), Nn = f(tn);
        r(Nn, () => n(Be)), j(() => le(tn, "aria-label", n(Ve) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Ve) + 1} of ${a().length}${n(Ve) === n(G) ? ", the cover" : ""}`)), V("click", tn, (_t) => n(Ve) === n(X) ? Ke() : He(n(Ve), _t.detail === 0)), x(fn, tn);
      }, _r = (fn) => {
        var tn = Hg(), Nn = f(tn);
        r(Nn, () => n(Be)), x(fn, tn);
      };
      Q(On, (fn) => {
        n(q) ? fn(Yr) : fn(_r, -1);
      });
    }
    var Cr = m(On, 2);
    {
      var sr = (fn) => {
        var tn = Ug();
        let Nn;
        var _t = f(tn);
        {
          var Gn = (In) => {
            var Vn = Yg(), br = f(Vn);
            so(br), x(In, Vn);
          }, bn = (In) => {
            var Vn = Kg(), br = f(Vn);
            so(br), V("click", Vn, () => d()("cover", n(Be))), x(In, Vn);
          };
          Q(_t, (In) => {
            n(Ve) === n(G) ? In(Gn) : In(bn, -1);
          });
        }
        var Lr = m(_t, 2);
        j(() => Nn = qe(tn, 1, "tools svelte-5g1i2z", null, Nn, {
          small: n(Ne)[n(Ve)].w < 264,
          tiny: n(Ne)[n(Ve)].w < 130
        })), V("click", Lr, () => d()("remove", n(Be))), x(fn, tn);
      };
      Q(Cr, (fn) => {
        n(q) && u() && fn(sr);
      });
    }
    j(
      (fn, tn) => {
        Ut = qe(mt, 1, "frame svelte-5g1i2z", null, Ut, fn), dn = Lt(mt, "", dn, tn);
      },
      [
        () => ({
          cover: n(Ve) === n(G),
          large: n(Ve) === n(X),
          top: n(Be).id === n(Me),
          flies: n(Ve) === n(G) || l().has(n(Be).id) || n(ot) && n(Ve) === n(X)
        }),
        () => ({
          left: `${n(Ne)[n(Ve)].x ?? ""}px`,
          top: `${n(Ne)[n(Ve)].y ?? ""}px`,
          width: `${n(Ne)[n(Ve)].w ?? ""}px`,
          height: `${n(Ne)[n(Ve)].h ?? ""}px`,
          "--flight": ke(n(Be), n(Ne)[n(Ve)], n(Ve))
        })
      ]
    ), Ed(mt, () => zg, () => ({ duration: n(X) >= 0 || $e() ? 0 : 220 })), x(oe, mt);
  });
  var Fe = m(W, 2);
  let Ae;
  var I = f(Fe);
  {
    var H = (oe) => {
      var Be = Gg(), Ve = f(Be);
      j(() => D(Ve, n(ge))), x(oe, Be);
    };
    Q(I, (oe) => {
      n(q) && oe(H);
    });
  }
  var ne = m(I, 2), be = f(ne), _e = m(ne, 2);
  {
    var ae = (oe) => {
      var Be = Vg(), Ve = We(Be);
      let mt;
      var Ut = f(Ve);
      so(Ut);
      var dn = m(Ut, 1, !0), On = m(Ve, 2), Yr = f(On);
      j(() => {
        mt = qe(Ve, 1, "crown svelte-5g1i2z", null, mt, { on: n(X) === n(G) }), le(Ve, "aria-disabled", n(X) === n(G)), D(dn, n(X) === n(G) ? "Cover" : "Make cover"), D(Yr, n(R) ? "Take out" : "Take out of stack");
      }), V("click", Ve, () => n(X) !== n(G) && d()("cover", n(ce))), V("click", On, () => d()("remove", n(ce))), x(oe, Be);
    }, fe = (oe) => {
      var Be = Xg(), Ve = m(f(Be)), mt = f(Ve);
      j(
        (Ut) => {
          Be.disabled = !n(ye)?.day, D(mt, Ut);
        },
        [() => n(ye)?.day ? dt(n(ye).count) : ""]
      ), V("click", Be, () => i()(s())), x(oe, Be);
    };
    Q(_e, (oe) => {
      n(X) >= 0 && u() ? oe(ae) : i() && oe(fe, 1);
    });
  }
  var De = m(_e, 2);
  {
    var Ze = (oe) => {
      var Be = Zg();
      j(() => le(Be, "title", n(q) && n(X) < 0 ? "Show the cover in its folder" : null)), V("click", Be, () => p()(n(ce))), x(oe, Be);
    };
    Q(De, (oe) => {
      n(R) && n(X) >= 0 || oe(Ze);
    });
  }
  var Je = m(De, 2);
  {
    var st = (oe) => {
      var Be = Jg(), Ve = f(Be);
      j(() => D(Ve, n(q) ? "Reset stack" : "Put back in stack")), V("click", Be, () => d()("reset")), x(oe, Be);
    }, je = /* @__PURE__ */ F(() => n(X) < 0 && u() && (n(q) || Ig(u())));
    Q(Je, (oe) => {
      n(je) && oe(st);
    });
  }
  Gt(Fe, (oe) => Vt?.(oe));
  var Qe = m(Fe, 2);
  let wt, xt;
  var he = f(Qe);
  Gt(he, (oe) => Vt?.(oe));
  var Nt = m(Qe, 2);
  let cn, _n;
  var Ct = f(Nt);
  Gt(Ct, (oe) => Vt?.(oe));
  var Dt = m(Nt, 2);
  let Wt;
  var jt = f(Dt);
  Gt(jt, (oe) => Vt?.(oe)), gn(B, (oe) => w(Y, oe), () => n(Y)), j(
    (oe) => {
      T = qe(B, 1, "glass pane svelte-5g1i2z", null, T, {
        resting: n(Ie),
        leaving: n(ot),
        still: h(),
        fixing: g()
      }), le(B, "aria-label", n(C)), ue = qe(W, 1, "frames svelte-5g1i2z", null, ue, { one: n(X) >= 0, moving: n(Me) !== null }), Ee = Lt(W, "", Ee, { inset: `${n(O) ?? ""}px ${n(K) ?? ""}px 84px` }), Ae = qe(Fe, 1, "glass actions svelte-5g1i2z", null, Ae, { narrow: n(R) }), D(be, oe), wt = qe(Qe, 1, "lane svelte-5g1i2z", null, wt, { narrow: n(R) }), xt = Lt(Qe, "", xt, {
        width: "44px",
        left: `${(n(R) ? n(K) : (n(K) - E) / 2) ?? ""}px`
      }), le(he, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), le(he, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), he.disabled = n(X) >= 0 ? n(X) === 0 : !v(), cn = qe(Nt, 1, "lane svelte-5g1i2z", null, cn, { narrow: n(R) }), _n = Lt(Nt, "", _n, {
        width: "44px",
        right: `${(n(R) ? n(K) : (n(K) - E) / 2) ?? ""}px`
      }), le(Ct, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), le(Ct, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), Ct.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !_(), Wt = Lt(Dt, "", Wt, {
        width: "44px",
        right: `${(n(R) ? n(K) : (n(K) - E) / 2) ?? ""}px`
      }), le(jt, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(ye)?.day ? Tr(n(ye).day, n(R) ? "short" : "long") : ""
    ]
  ), V("click", he, () => gt(-1)), V("click", Ct, () => gt(1)), V("click", jt, vt), qr(B, "clientWidth", (oe) => w(S, oe)), qr(B, "clientHeight", (oe) => w(A, oe)), x(e, B), Et();
}
Pt(["click"]);
var ep = /* @__PURE__ */ P('<span class="err svelte-uzy12d"> </span>'), tp = /* @__PURE__ */ P('<span class="muted svelte-uzy12d"> </span>'), np = /* @__PURE__ */ P(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), rp = /* @__PURE__ */ P('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function ap(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await qt.probe(), !0);
    } catch (h) {
      w(s, String(h), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = rp(), c = f(l), i = f(c), u = m(c, 2);
  {
    var d = (h) => {
      var v = ep(), _ = f(v);
      j(() => D(_, n(s))), x(h, v);
    }, g = (h) => {
      var v = Rn(), _ = We(v);
      {
        var b = (k) => {
          var S = tp(), A = f(S);
          j(
            (L) => D(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${L ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(k, S);
        }, p = (k) => {
          var S = np(), A = f(S), L = f(A), E = m(A, 2), R = f(E);
          j(
            (O) => {
              D(L, O), D(R, n(r).command);
            },
            [() => dt(n(r).worklist)]
          ), x(k, S);
        };
        Q(_, (k) => {
          n(r).worklist === 0 ? k(b) : k(p, -1);
        });
      }
      x(h, v);
    };
    Q(u, (h) => {
      n(s) ? h(d) : n(r) && h(g, 1);
    });
  }
  j(() => {
    c.disabled = n(a), D(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), V("click", c, o), x(e, l), Et();
}
Pt(["click"]);
var sp = /* @__PURE__ */ P("<button> </button>"), op = /* @__PURE__ */ P('<p class="bad svelte-1xjbga"> </p>'), lp = /* @__PURE__ */ P('<p class="muted svelte-1xjbga"> </p>'), ip = /* @__PURE__ */ mn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), cp = /* @__PURE__ */ mn('<path d="m4 4 8 8M12 4l-8 8"></path>'), up = /* @__PURE__ */ mn('<circle cx="8" cy="8"></circle>'), dp = /* @__PURE__ */ P('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), fp = /* @__PURE__ */ P('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), hp = /* @__PURE__ */ P(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), vp = /* @__PURE__ */ P('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function gp(e, t) {
  Mt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(null);
  const i = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((re) => re.state === "failed"));
  zt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function g() {
    try {
      const re = await qt.rebuildStatus();
      w(a, re, !0), w(o, null), re.state === "done" && re.started_at !== n(c) && (w(c, re.started_at, !0), t.oncomplete?.());
    } catch (re) {
      w(o, String(re), !0);
    }
  }
  pn(() => {
    g();
  }), zt(() => {
    if (!n(i)) return;
    const re = setInterval(g, 700);
    return () => clearInterval(re);
  });
  async function h() {
    w(s, !0), w(o, null);
    try {
      w(a, await qt.rebuild(), !0);
    } catch (re) {
      w(o, String(re), !0);
    }
  }
  var v = vp(), _ = We(v), b = f(_), p = f(b), k = m(b, 2);
  {
    var S = (re) => {
      var pe = sp();
      let ye;
      var Se = f(pe);
      j(() => {
        ye = qe(pe, 1, "link svelte-1xjbga", null, ye, { bad: n(a).state === "failed" }), D(Se, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", pe, () => w(s, !0)), x(re, pe);
    };
    Q(k, (re) => {
      n(a) && n(a).state !== "idle" && re(S);
    });
  }
  var A = m(_, 2), L = f(A), E = f(L), R = f(E), O = m(E, 2);
  {
    var K = (re) => {
      var pe = op(), ye = f(pe);
      j(() => D(ye, n(o))), x(re, pe);
    };
    Q(O, (re) => {
      n(o) && re(K);
    });
  }
  var q = m(O, 2), C = f(q);
  {
    var G = (re) => {
      var pe = sn();
      j(() => D(pe, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(re, pe);
    }, Y = (re) => {
      var pe = sn("The grid now matches your rules.");
      x(re, pe);
    }, te = (re) => {
      var pe = sn("This can take a few minutes. You can close this and it carries on.");
      x(re, pe);
    };
    Q(C, (re) => {
      n(a)?.state === "failed" ? re(G) : n(a)?.state === "done" ? re(Y, 1) : n(i) && re(te, 2);
    });
  }
  var de = m(q, 2);
  {
    var Ce = (re) => {
      var pe = lp(), ye = f(pe);
      j(() => D(ye, n(a).error)), x(re, pe);
    };
    Q(de, (re) => {
      n(a)?.state === "failed" && re(Ce);
    });
  }
  var ie = m(de, 2);
  lt(ie, 21, () => n(a)?.steps ?? [], Sn, (re, pe) => {
    var ye = fp(), Se = f(ye), Te = f(Se), me = f(Te);
    {
      var $e = (Pe) => {
        var Ie = ip();
        x(Pe, Ie);
      }, Me = (Pe) => {
        var Ie = cp();
        x(Pe, Ie);
      }, Le = (Pe) => {
        var Ie = up();
        j(() => le(Ie, "r", n(pe).state === "running" ? 4 : 2)), x(Pe, Ie);
      };
      Q(me, (Pe) => {
        n(pe).state === "done" ? Pe($e) : n(pe).state === "failed" ? Pe(Me, 1) : Pe(Le, -1);
      });
    }
    var Z = m(Se, 2), ze = f(Z), Ue = m(ze), et = f(Ue), Xe = m(Z, 2), He = f(Xe), Ke = m(Xe, 2);
    {
      var xe = (Pe) => {
        var Ie = dp(), tt = m(f(Ie), 2), Ge = f(tt);
        j(
          (Ye) => {
            Ie.open = n(pe).state === "failed", D(Ge, Ye);
          },
          [() => n(pe).log.join(`
`)]
        ), x(Pe, Ie);
      };
      Q(Ke, (Pe) => {
        n(pe).log.length && Pe(xe);
      });
    }
    j(() => {
      qe(ye, 1, Uo(n(pe).state), "svelte-1xjbga"), D(ze, r[n(pe).name] ?? n(pe).name), D(et, `, ${n(pe).state ?? ""}`), D(He, n(pe).seconds === null ? "" : n(pe).seconds + " s");
    }), x(re, ye);
  });
  var ve = m(ie, 2);
  {
    var X = (re) => {
      var pe = hp(), ye = m(f(pe), 6), Se = f(ye);
      j(() => D(Se, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(re, pe);
    };
    Q(ve, (re) => {
      n(u) && re(X);
    });
  }
  var Ne = m(ve, 2), ge = f(Ne), ce = f(ge), ke = m(ge, 2);
  Ri(ke), gn(A, (re) => w(l, re), () => n(l)), j(() => {
    b.disabled = n(i), D(p, n(i) ? "Applying…" : "Apply to grid"), D(R, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), D(ce, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", b, h), Ot("close", A, () => w(s, !1)), V("click", A, (re) => re.target === n(l) && w(s, !1)), V("click", ke, () => w(s, !1)), x(e, v), Et();
}
Pt(["click"]);
var pp = /* @__PURE__ */ P('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Gl = /* @__PURE__ */ P("<option> </option>"), mp = /* @__PURE__ */ P('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), _p = /* @__PURE__ */ P('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function bp(e, t) {
  Mt(t, !0);
  let r = $(t, "candidate", 3, null), a = $(t, "saving", 3, !1), s = $(t, "counts", 3, null), o = $(t, "busy", 3, !1);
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
    const L = s().candidate_excluded_paths - s().excluded_paths, E = Ln(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!L) return "Changes nothing with your current rules.";
    const R = `${dt(Math.abs(L))} ${Math.abs(L) === 1 ? "file" : "files"} (${E})`;
    return L > 0 ? `Excludes ${R} more.` : `Brings back ${R}.`;
  });
  function b(L, E) {
    const R = { ...r(), [L]: E };
    if (L === "column") {
      const O = c[E] ?? ["="];
      O.includes(R.op) || (R.op = O[0]), R.value = d.has(E) ? 0 : "";
    }
    L === "op" && E === "is null" && (R.value = null), L === "value" && d.has(R.column) && (R.value = Number(E) || 0), t.onedit(R);
  }
  var p = Rn(), k = We(p);
  {
    var S = (L) => {
      var E = pp(), R = f(E), O = f(R), K = m(R, 2);
      j((q) => D(O, `Showing ${q ?? ""}.`), [() => Cs(r()).toLowerCase()]), V("click", K, function(...q) {
        t.onclear?.apply(this, q);
      }), x(L, E);
    }, A = (L) => {
      var E = _p(), R = f(E), O = f(R), K = f(O);
      K.value = K.__value = "exclude";
      var q = m(K);
      q.value = q.__value = "include";
      var C;
      hs(O);
      var G = m(O, 2);
      lt(G, 21, () => l, Sn, (Me, Le) => {
        var Z = Gl(), ze = f(Z), Ue = {};
        j(() => {
          D(ze, i[n(Le)]), Ue !== (Ue = n(Le)) && (Z.value = (Z.__value = n(Le)) ?? "");
        }), x(Me, Z);
      });
      var Y;
      hs(G);
      var te = m(G, 2);
      lt(te, 21, () => n(g), Sn, (Me, Le) => {
        var Z = Gl(), ze = f(Z), Ue = {};
        j(() => {
          D(ze, u[n(Le)]), Ue !== (Ue = n(Le)) && (Z.value = (Z.__value = n(Le)) ?? "");
        }), x(Me, Z);
      });
      var de;
      hs(te);
      var Ce = m(te, 2);
      {
        var ie = (Me) => {
          var Le = mp();
          j(() => Ir(Le, r().value ?? "")), V("input", Le, (Z) => b("value", Z.currentTarget.value)), x(Me, Le);
        };
        Q(Ce, (Me) => {
          n(h) && Me(ie);
        });
      }
      var ve = m(Ce, 2), X = f(ve);
      X.value = X.__value = "end";
      var Ne = m(X);
      Ne.value = Ne.__value = "0";
      var ge;
      hs(ve);
      var ce = m(R, 2), ke = f(ce), re = f(ke), pe = f(re), ye = m(re, 2), Se = f(ye), Te = m(ke, 2), me = f(Te), $e = m(Te, 2);
      j(
        (Me, Le, Z) => {
          C !== (C = r().decision ?? "exclude") && (O.value = (O.__value = r().decision ?? "exclude") ?? "", Ua(O, r().decision ?? "exclude")), Y !== (Y = r().column) && (G.value = (G.__value = r().column) ?? "", Ua(G, r().column)), de !== (de = r().op) && (te.value = (te.__value = r().op) ?? "", Ua(te, r().op)), ge !== (ge = Me) && (ve.value = (ve.__value = Me) ?? "", Ua(ve, Me)), D(pe, n(_)), le(ye, "title", Le), D(Se, Z), Te.disabled = a(), D(me, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Wh(r()),
          () => Cs(r())
        ]
      ), V("change", O, (Me) => b("decision", Me.currentTarget.value)), V("change", G, (Me) => b("column", Me.currentTarget.value)), V("change", te, (Me) => b("op", Me.currentTarget.value)), V("change", ve, (Me) => b("at", Me.currentTarget.value)), V("click", Te, function(...Me) {
        t.onconfirm?.apply(this, Me);
      }), V("click", $e, function(...Me) {
        t.onclear?.apply(this, Me);
      }), x(L, E);
    };
    Q(k, (L) => {
      r() && t.screen.rule === !1 ? L(S) : r() && L(A, 1);
    });
  }
  x(e, p), Et();
}
Pt(["click", "change", "input"]);
var wp = /* @__PURE__ */ P('<span class="svelte-aof9c2"> </span>'), yp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), xp = /* @__PURE__ */ P('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), kp = /* @__PURE__ */ P('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Sp(e, t) {
  Mt(t, !0);
  let r = $(t, "rules", 19, () => []), a = $(t, "unmatched", 3, null), s = $(t, "busy", 3, !1);
  var o = kp(), l = f(o), c = m(f(l));
  {
    var i = (b) => {
      var p = wp(), k = f(p);
      j(() => D(k, r().length)), x(b, p);
    };
    Q(c, (b) => {
      r().length && b(i);
    });
  }
  var u = m(l, 2), d = f(u), g = m(u, 2), h = f(g);
  lt(h, 19, r, (b) => b.id, (b, p, k) => {
    var S = yp(), A = f(S), L = f(A), E = m(A, 2), R = f(E), O = m(E, 2);
    let K;
    var q = f(O), C = m(O, 2), G = f(C), Y = m(C, 2), te = f(Y), de = m(te, 2), Ce = m(de, 2);
    j(
      (ie, ve, X) => {
        D(L, n(k) + 1), le(E, "title", n(p).predicate), D(R, ie), K = qe(O, 1, "dec svelte-aof9c2", null, K, { exclude: n(p).decision === "exclude" }), D(q, n(p).decision === "exclude" ? "Exclude" : "Keep"), D(G, `${ve ?? ""} files · ${X ?? ""}`), te.disabled = s() || n(k) === 0, le(te, "aria-label", `Move rule ${n(k) + 1} up`), de.disabled = s() || n(k) === r().length - 1, le(de, "aria-label", `Move rule ${n(k) + 1} down`), Ce.disabled = s(), le(Ce, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => Cs(n(p).term),
        () => dt(n(p).paths),
        () => Ln(n(p).bytes)
      ]
    ), V("click", te, () => t.onmove(n(p), n(k) - 1)), V("click", de, () => t.onmove(n(p), n(k) + 1)), V("click", Ce, () => t.ondelete(n(p))), x(b, S);
  });
  var v = m(h, 2);
  {
    var _ = (b) => {
      var p = xp(), k = m(f(p), 6), S = f(k);
      j((A, L) => D(S, `${A ?? ""} files · ${L ?? ""}`), [
        () => dt(a().paths),
        () => Ln(a().bytes)
      ]), x(b, p);
    };
    Q(v, (b) => {
      a() && b(_);
    });
  }
  j(() => D(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), Et();
}
Pt(["click"]);
function Ns(e) {
  return e.k ?? e.s;
}
function pa(e) {
  const t = e.m ?? [e];
  return {
    key: Ns(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Mp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Ep(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Ep(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Vl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function oo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Tp(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Ap(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Oc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Oc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Rp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Ap(e) + `
` + r;
}
function zp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, g, h = null, v = !1, _ = ar) {
      (!(u === a && d === s && h === o && v === l && _ === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = v, c = _), e = i, !(a <= 0) && (r = Oo(t, e, r, a, g, s, o, l, c));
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
    rowOf: (i) => t[Nc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = kn(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, g) => Pp({ rows: t, items: e, width: a, look: s }, i, u, d, g)
  };
}
function Nc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Pp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = Nc(e, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const h = Hr(e[d], t, r, a)[s - e[d].from], v = c ?? h.x + h.w / 2;
  if (g < 0 || g >= e.length) return { at: s, goal: v };
  const _ = (k) => Math.max(k.x - v, v - k.x - k.w, 0);
  return { at: Hr(e[g], t, r, a).reduce(
    (k, S) => _(S) < _(k) ? S : k
  ).index, goal: v };
  function p(k) {
    return kn(e, k, k)[0];
  }
}
function Cp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: b, top: p }, k) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: p, end: Math.max(p, Math.min(t, e[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const g = d ? s.find((b) => b.year === a) ?? s[0] : null, h = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let v = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: v, tall: u + (b === g ? 12 * i : 0), slots: Array(12).fill(null) }, k = b === g ? i : Math.max(0, u - i) / 12;
    for (const S of b.held) {
      const A = Number(S.day.slice(5, 7)) - 1, L = l ? 11 - A : A;
      p.slots[L] = { ...S, y: v + i + L * k, tall: k };
    }
    return v += p.tall, p;
  }), pitch: i, named: d, newest: l };
}
function lo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Lp = /* @__PURE__ */ P("<b> </b>"), Op = /* @__PURE__ */ P("<div><span> </span> <!></div>"), Np = /* @__PURE__ */ P('<div role="presentation" aria-hidden="true"></div>');
function Ip(e, t) {
  Mt(t, !0);
  let r = $(t, "months", 19, () => []), a = $(t, "hidden", 3, !1);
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
  const g = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ F(() => Cp(r(), n(g), n(l), n(d))), v = /* @__PURE__ */ F(() => n(h).rungs), _ = /* @__PURE__ */ F(() => n(c) === null || !n(v).length ? null : lo(n(h), n(c))), b = /* @__PURE__ */ F(() => {
    const G = Array.from({ length: 12 }, (Y, te) => Ud(`2001-${String(te + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? G.reverse() : G;
  });
  zt(() => {
    const G = n(o)?.slice(0, 4);
    if (n(i) || !G) return;
    const Y = setTimeout(() => w(d, G, !0), s);
    return () => clearTimeout(Y);
  });
  let p = null;
  zt(() => {
    a() || !r().length || (p = null, Jt(S));
  });
  function k({ day: G, top: Y }) {
    window.scrollTo(0, Y), p = { day: G, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const G = p ? p.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== n(o)?.slice(0, 7) && w(o, G, !0), n(o) && w(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), pn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const A = (G) => Math.max(0, Math.min(n(l), G.clientY - G.currentTarget.getBoundingClientRect().top));
  function L(G) {
    G.button !== 0 || !n(v).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), w(i, !0), w(c, A(G), !0), k(lo(n(h), n(c))));
  }
  function E(G) {
    const Y = n(c);
    w(c, A(G), !0), n(i) && n(c) !== Y && k(lo(n(h), n(c)));
  }
  function R(G) {
    w(i, !1), w(c, null), G.pointerType !== "mouse" && w(u, !1);
  }
  function O() {
    n(i) || (w(u, !1), w(c, null));
  }
  var K = Np();
  let q, C;
  lt(K, 21, () => r().length > 1 ? n(v) : [], (G) => G.year, (G, Y) => {
    const te = /* @__PURE__ */ F(() => n(o)?.startsWith(n(Y).year));
    var de = Op();
    let Ce, ie;
    var ve = f(de);
    let X;
    var Ne = f(ve), ge = m(ve, 2);
    lt(ge, 17, () => n(Y).slots, Sn, (ce, ke, re) => {
      var pe = Lp();
      let ye;
      Lt(pe, "", {}, { "--slot": re + 1 });
      var Se = f(pe);
      j(
        (Te) => {
          ye = qe(pe, 1, "svelte-13u5rpl", null, ye, Te), D(Se, n(ke) ? n(b)[re] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n(te) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(_)?.day
          })
        ]
      ), x(ce, pe);
    }), j(
      (ce, ke) => {
        Ce = qe(de, 1, "rung svelte-13u5rpl", null, Ce, { open: n(h).named && n(Y).year === n(d) }), ie = Lt(de, "", ie, { "--y": `${n(Y).y ?? ""}px` }), X = qe(ve, 1, "svelte-13u5rpl", null, X, ce), D(Ne, ke);
      },
      [
        () => ({
          here: n(te),
          aim: n(_)?.day.startsWith(n(Y).year)
        }),
        () => n(Y).year.slice(2)
      ]
    ), x(G, de);
  }), j(() => {
    q = qe(K, 1, "edge svelte-13u5rpl", null, q, { using: n(u) }), le(K, "hidden", a()), C = Lt(K, "", C, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), Ot("pointerenter", K, () => w(u, !0)), V("pointerdown", K, L), V("pointermove", K, E), V("pointerup", K, R), Ot("pointercancel", K, R), Ot("pointerleave", K, O), qr(K, "clientHeight", (G) => w(l, G)), x(e, K), Et();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const Fp = 1.35, Dp = 1.55, jp = 1.1, Bp = 25, qp = 15;
function Hp({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Bp : qp, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, g = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: g };
}
function Xl(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = rl.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? Dp : Fp));
  return r ? l.find((c) => s(r(c), r(e)) >= jp) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const Zl = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Yp(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Kp({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Up(e, t, r, a) {
  const s = (b, p) => {
    const k = b.rows[p];
    return Hr(k, b.items, b.width, b.look).map(({ index: S, x: A, w: L, dy: E }) => ({
      index: S,
      x: A,
      y: k.top + E,
      w: L,
      h: k.height - E,
      top: k.top
    }));
  }, o = kn(e.rows, ...r), l = kn(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Gp(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), g = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= e.width, v = (b, [p, k]) => b.top + b.height >= p && b.top <= k;
  for (const [b, p] of u) {
    if (!v(e.rows[b], r) && !v(t.rows[p], a)) continue;
    const k = s(e, b), S = s(t, p), A = Math.max(k[0].index, S[0].index), L = Math.min(k[k.length - 1].index, S[S.length - 1].index), E = (R, O) => R[O - R[0].index];
    for (const R of k) {
      const { index: O } = R, K = O >= A && O <= L, q = O < A ? A : L, C = K ? E(S, O) : Jl(R, E(k, q), E(S, q));
      g.push({ index: O, a: R, b: C, only: K ? 0 : -1, fade: K || h(C) ? 0 : -1 });
    }
    for (const R of S) {
      const { index: O } = R;
      if (O >= A && O <= L) continue;
      const K = O < A ? A : L, q = Jl(R, E(S, K), E(k, K));
      g.push({ index: O, a: q, b: R, only: 1, fade: h(q) ? 0 : 1 });
    }
  }
  const _ = (b, p, k, S, A) => {
    const [L, E] = Is(b.rows, c, i);
    for (let R = L; R <= E; R++) {
      if (S.has(R) || !v(b.rows[R], k)) continue;
      const O = Vp(b, p, S, R);
      for (const K of s(b, R)) {
        const q = O(K);
        g.push({ index: K.index, a: A < 0 ? K : q, b: A < 0 ? q : K, only: A, fade: A });
      }
    }
  };
  return _(e, t, r, u, -1), _(t, e, a, d, 1), g;
}
function Is(e, t, r) {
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
function Wp(e, t, r) {
  let [a] = Is(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Gp(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = Is(e, r, a), [i, u] = Is(t, r, a), d = [];
  for (let v = l, _ = i; v <= c && _ <= u; ) {
    const b = Math.min(e[v].to, t[_].to) - Math.max(e[v].from, t[_].from), p = Math.abs(e[v].top + e[v].height / 2 - s);
    b > 0 && d.push({ i: v, j: _, worth: b / (1 + 2 * p / o) }), e[v].to < t[_].to ? v++ : _++;
  }
  d.sort((v, _) => _.worth - v.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: v, j: _ } of d)
    g.has(v) || h.has(_) || (g.set(v, _), h.set(_, v));
  return { ofA: g, ofB: h };
}
function Jl(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Vp(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let v = a + h; e.rows[v] && Math.abs(v - a) < 12; v += h)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, g = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - c, top: h.top + g - c });
}
const $r = 256, Ql = $r * $r / 2, ma = 256, Xp = 128, Zp = 64, $l = 2, Jp = 2, Qp = 5e3, $p = 8, e1 = 16, t1 = 4, n1 = 5, ei = 1, ti = [4, 4, 4, 4, 3, 2], io = 21, r1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, a1 = 12, s1 = `#version 300 es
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
}`, o1 = `#version 300 es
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
function ni(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function ri(e, t, { x: r, y: a, w: s, h: o }) {
  return Rc(e, t, s, o).map(({ rest: l }) => {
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
function l1(e, t, r, a, s) {
  const o = s ? r - t * (1 + ei) : t * ei;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function i1(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, s1], [e.FRAGMENT_SHADER, o1]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function c1(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? i1(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let v = 0, _ = !1, b = !1;
  a.useProgram(o);
  const p = (xe) => a.getUniformLocation(o, xe), k = p("size"), S = p("from"), A = p("to"), L = p("turn"), E = p("spread"), R = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, R);
  for (const xe of ti.keys())
    a.enableVertexAttribArray(xe), a.vertexAttribDivisor(xe, 1);
  a.enable(a.BLEND);
  const O = [];
  let K = 0, q = !1, C = 0, G = 0;
  function Y() {
    for (; !b && !_ && !q && K < $l && K + O.length < $l + Jp; ) {
      const xe = t.next(Zp);
      if (!xe.length) break;
      for (const Pe of xe) d.add(Pe);
      de(xe);
    }
    b || K || O.length || (g.size && !_ && !G && C < $p && (G = setTimeout(te, Qp * 2 ** Math.min(C++, 4))), t.idle());
  }
  function te() {
    clearTimeout(G), G = 0, q = !1;
    for (const xe of g) d.delete(xe);
    g.clear(), Y();
  }
  async function de(xe) {
    K++;
    try {
      const Pe = await fetch("/g?s=" + xe.join("."));
      if (!Pe.ok) throw new Error(String(Pe.status));
      const Ie = new Uint8Array(await Pe.arrayBuffer()), tt = xe.filter((Ge, Ye) => Ie[Ye] === 1);
      tt.length && (O.push({ hashes: tt, data: Ie.subarray(xe.length) }), C = 0), xe.forEach((Ge, Ye) => Ie[Ye] === 1 || g.add(Ge));
    } catch {
      for (const Pe of xe) g.add(Pe);
      q = !0;
    }
    K--, !b && (O.length && ve(), Y());
  }
  const Ce = [];
  let ie = 0;
  function ve() {
    !ie && !b && (ie = requestAnimationFrame(X));
  }
  function X() {
    if (ie = 0, b) return;
    for (; Ce.length && a.getSyncParameter(Ce[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(Ce.shift());
    const xe = performance.now() + 2;
    let Pe = !1;
    for (; O.length && !_ && Ce.length < t1 && performance.now() < xe; ) {
      const Ie = O[0], tt = v % ma;
      if (tt === 0 && !Ne()) break;
      const Ge = Math.min(e1, Ie.hashes.length, ma - tt);
      a.bindTexture(c, h[Math.floor(v / ma)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        tt,
        $r,
        $r,
        Ge,
        l,
        Ie.data.subarray(0, Ge * Ql)
      );
      for (const Ye of Ie.hashes.splice(0, Ge))
        u.set(Ye, v++), ye.has(Ye) && (Se = !0);
      Ie.data = Ie.data.subarray(Ge * Ql), Ie.hashes.length || O.shift(), Ce.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Pe = !0;
    }
    _ && (O.length = 0), Pe && t.arrived(), O.length && ve(), Y();
  }
  function Ne() {
    if (h.length >= Xp)
      return _ = !0, !1;
    const xe = a.createTexture();
    return a.bindTexture(c, xe), a.texStorage3D(c, 1, l, $r, $r, ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(xe), _ = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(xe), !0);
  }
  let ge = 0, ce = 0, ke = 0, re = 0, pe = !0;
  const ye = /* @__PURE__ */ new Set();
  let Se = !1, Te = "";
  function me() {
    const xe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (xe === Te && !pe) return !1;
    Te = xe;
    const { rim: Pe, ink: Ie, drops: tt, shine: Ge, dim: Ye } = r1[Te];
    return a.uniform1f(p("px"), re), a.uniform4fv(p("rim"), Pe), a.uniform3fv(p("shadow"), Ie), a.uniform3fv(p("drops"), tt), a.uniform1f(p("shine"), Ge), a.uniform1f(p("dim"), Ye), !0;
  }
  function $e(xe, Pe, Ie) {
    Pe === ce && xe === ke && Ie === re || (ce = Pe, ke = xe, re = Ie, r.width = Math.round(xe * Ie), r.height = Math.round(Pe * Ie), r.style.width = xe + "px", r.style.height = Pe + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), pe = !0);
  }
  function Me({ rows: xe, items: Pe, width: Ie, look: tt, top: Ge, upward: Ye, vh: ot, whole: pt, between: vt }) {
    if (b || Ie <= 0) return;
    const gt = window.devicePixelRatio || 1, it = Math.min(ot * n1, Math.ceil(pt), Math.floor(i / gt));
    if (r.hidden = it <= 0, r.hidden) return;
    $e(Ie, it, gt), me() && (pe = !0);
    const At = l1(Ge, ot, ce, pt, Ye), at = Ge - ge < ot * (Ye ? 2 : 0.25) && ge > 0 || ge + ce - Ge - ot < ot * (Ye ? 0.25 : 2) && ge + ce < pt;
    if (!pe && (!at || At === ge)) return;
    pe = !1, ge = At, r.style.transform = "translateY(" + ge + "px)", ye.clear(), Se = !1;
    const B = [], T = vt(ge, ge + ce);
    for (let ue = T ? T[0] : 0; T && ue <= T[1]; ue++) {
      const { top: Ee, height: Fe } = xe[ue];
      for (const { index: Ae, x: I, w: H, dy: ne } of Hr(xe[ue], Pe, Ie, tt)) {
        const be = { x: I, y: Ee + ne, w: H, h: Fe - ne };
        B.push({ index: Ae, a: be, b: be, fade: 0 });
      }
    }
    const W = Le(B, Pe, tt, ge, ge);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, R), a.bufferData(a.ARRAY_BUFFER, W.data, a.STREAM_DRAW), Z(W);
  }
  function Le(xe, Pe, Ie, tt, Ge) {
    const Ye = re, ot = [[], []];
    let pt = 0;
    const vt = (at, B, T, W, ue, Ee, Fe) => {
      let Ae = u.get(at.s);
      Ae === void 0 && (ye.add(at.s), Ae = u.get(B.s), at = B);
      const I = Ae === void 0 ? 0 : Math.floor(Ae / ma), [H, ne] = ni(at, W.w, W.h), [be, _e] = W === ue ? [H, ne] : ni(at, ue.w, ue.h), ae = ot[Fe ? 0 : 1][Math.max(0, Ee)] ??= /* @__PURE__ */ new Map();
      let fe = ae.get(I);
      fe || ae.set(I, fe = []), fe.push(
        W.x * Ye,
        (W.y - tt) * Ye,
        W.w * Ye,
        W.h * Ye,
        ue.x * Ye,
        (ue.y - Ge) * Ye,
        ue.w * Ye,
        ue.h * Ye,
        H,
        ne,
        be,
        _e,
        Ae === void 0 ? -1 : Ae % ma,
        (Ee < 0 ? 3 : 5) * Ye,
        Ee,
        Fe,
        T[0],
        T[1],
        T[2],
        Math.min(W.shown ?? W.h, W.h) * Ye,
        Math.min(ue.shown ?? ue.h, ue.h) * Ye
      ), pt++;
    };
    for (const { index: at, a: B, b: T, fade: W } of xe) {
      const ue = Pe[at], Ee = u.has(ue.s) ? [0, 0, 0] : t.colour(ue);
      if (!Ee) {
        ye.add(ue.s);
        continue;
      }
      const Fe = No(Ie, ue);
      if (vt(ue, ue, Ee, B, T, Fe.length ? 0 : -1, W), !Fe.length) continue;
      const Ae = ri(Ie, Fe.length, B), I = B === T ? Ae : ri(Ie, Fe.length, T);
      Fe.forEach((H, ne) => vt(H, ue, Ee, Ae[ne], I[ne], ne + 1, W));
    }
    for (const at of ot) at.reverse();
    const gt = new Float32Array(pt * io);
    let it = 0;
    for (const at of ot.flat())
      for (const B of at?.values() ?? [])
        gt.set(B, it), it += B.length;
    const At = ot.map(
      (at) => at.filter(Boolean).map(
        (B) => [...B].map(([T, W]) => ({ texture: T, floats: W.length }))
      )
    );
    return { data: gt, passes: At };
  }
  function Z({ passes: xe }) {
    let Pe = 0;
    for (const Ie of xe)
      for (const tt of Ie) {
        Ie.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, a1 * re), ze(Pe, tt.reduce((Ge, { floats: Ye }) => Ge + Ye, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(E, 0);
        for (const { texture: Ge, floats: Ye } of tt)
          a.bindTexture(c, h[Ge] ?? null), ze(Pe, Ye), Pe += Ye;
      }
  }
  function ze(xe, Pe) {
    let Ie = xe * 4;
    ti.forEach((tt, Ge) => {
      a.vertexAttribPointer(Ge, tt, a.FLOAT, !1, io * 4, Ie), Ie += tt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Pe / io);
  }
  const Ue = a.createBuffer();
  let et = null;
  function Xe(xe, Pe, Ie, { width: tt, top: Ge, vh: Ye }) {
    if (b) return;
    const ot = window.devicePixelRatio || 1;
    r.hidden = !1, $e(tt, Math.max(ce, Ye), ot), (Ge < ge || Ge + Ye > ge + ce) && (ge = Ge < ge ? Ge : Ge + Ye - ce, r.style.transform = "translateY(" + ge + "px)"), me(), pe = !0, a.bindBuffer(a.ARRAY_BUFFER, Ue), (et?.near !== xe.near || Se) && (ye.clear(), Se = !1, et = { near: xe.near, set: Le(xe.near, xe.items, xe.look, ...xe.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Pe[0] + Ge - ge) * ot), a.uniform1f(A, (Pe[1] + Ge - ge) * ot), a.uniform1f(L, Ie), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ge + ce - Ge - Ye) * ot), r.width, Math.ceil(Ye * ot) + 1), Z(et.set), a.disable(a.SCISSOR_TEST);
  }
  function He() {
    et = null, a.uniform1f(S, 0), a.uniform1f(L, 0), pe = !0;
  }
  function Ke() {
    b = !0, clearTimeout(G), cancelAnimationFrame(ie), O.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    b || (Ke(), t.lost());
  }), e.prepend(r), {
    paint: Me,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: He,
    /** Whether a photograph's picture is here to draw. */
    has: (xe) => u.has(xe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (xe) => d.has(xe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      C = 0, q ? te() : Y();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      pe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Se && (pe = !0), Se;
    },
    destroy() {
      Ke(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const ai = 2500, u1 = 6e4, si = 2, d1 = 200, oi = 0.5, f1 = 2, h1 = 2, v1 = 3e3, g1 = 4, li = 1, co = 2, ii = 4, p1 = 3e7, ci = 1.2, uo = 110, m1 = 40, _1 = 2200, ui = 120, b1 = 450, Jn = /* @__PURE__ */ new WeakMap();
function w1(e) {
  return Jn.get(e).photo.getBoundingClientRect();
}
function y1(e) {
  const { cards: t } = Jn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function x1(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, g = 0, h = r.look ?? "plain", v = r.order ?? null, _ = r.beside ?? !1, b = r.tall ?? ar, p = ka(b), k = 0, S = null, A = null, L = null, E = null, R = !1, O = !1, K = 0, q = 0, C = 0, G = r.onState || (() => {
  }), Y = !0, te = 0, de = !1, Ce = !1, ie = !1;
  function ve(y) {
    if (K <= 0) return;
    const z = s.length, N = he ? he.began : p;
    if (g = Oo(s, a, g, K, y, h, v, _, N), s.length > z) {
      const U = s[s.length - 1];
      k = U.top + U.height + Ht;
      for (const J of s.slice(z)) o.push(...ro(J, a, K, h));
    }
    Ne();
  }
  function X() {
    if (A === null || R || K <= 0 || g >= A) return 0;
    const y = s.length ? g / s.length : Math.max(1, K / p), z = s.length ? k / s.length : p + Ht, N = Math.round((A - g) / y * z);
    return Math.max(0, Math.min(N, p1 - k));
  }
  function Ne() {
    e.style.height = k + X() + "px", t.style.top = Math.max(0, k - 1) + "px";
  }
  function ge() {
    return window.scrollY - e.offsetTop;
  }
  function ce(y) {
    for (const J of [i, c])
      for (let we = J.length - 1; we >= 0; we--)
        if (J[we].classList.contains("stacked") === y) return J.splice(we, 1)[0];
    const z = document.createElement("div");
    z.className = y ? "tile stacked" : "tile", z.tabIndex = -1;
    const N = document.createElement("div");
    N.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => z.classList.add("loaded")), U.addEventListener("error", () => z.classList.add("missing")), N.appendChild(U), z.appendChild(N), Jn.set(z, { img: U, photo: N, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(z), z;
  }
  function ke(y, z, N = !1) {
    const U = Jn.get(z);
    for (const J of [U.img, ...U.cards.map((we) => we.firstChild)])
      J.complete || J.removeAttribute("src");
    if (U.asked = !1, z.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(y), U.kept = N && !z.contains(document.activeElement), U.kept) {
      i.push(z);
      return;
    }
    z.remove(), c.push(z);
  }
  function re(y) {
    const z = Jn.get(y);
    if (!z.asked) return;
    z.cards.slice(0, z.frames.length).every((U) => U.firstChild.complete) && y.classList.add("dealt");
  }
  function pe(y, z) {
    const N = Jn.get(y);
    for (; N.cards.length < z; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        U.classList.add("in"), re(y);
      }), J.addEventListener("error", () => re(y)), U.appendChild(J), y.insertBefore(U, y.firstChild), U.style.setProperty("--deep", String(N.cards.length + 1)), N.cards.push(U);
    }
    N.tally || (N.tally = document.createElement("span"), N.tally.className = "tally-chip", N.tally.textContent = "0", N.photo.appendChild(N.tally));
  }
  function ye(y, z, N, U, J) {
    const we = Jn.get(y);
    N.length && pe(y, N.length), y.classList.remove("dealt"), we.frames = N, we.w = U, we.h = J;
    for (const Oe of we.cards)
      Oe.hidden || (Oe.hidden = !0, Oe.className = "print");
    we.tally && (we.tally.firstChild.data = String(z.n));
  }
  function Se(y, z) {
    const N = Rc(h, y.frames.length, y.w, y.h);
    y.frames.forEach((U, J) => {
      const we = y.cards[J];
      we.dataset.id = String(U.id), we.className = z ? "print" : "print prompt", we.style.setProperty("--rest", Te(N[J].rest)), we.style.setProperty("--open", Te(N[J].open)), we.hidden = !1, we.firstChild.src = "/t/" + U.s + ".webp";
    });
  }
  const Te = ({ y, s: z }) => `translateY(${y.toFixed(2)}px) scale(${z.toFixed(4)})`;
  let me = 0;
  function $e(y = ge()) {
    if (clearTimeout(me), me = 0, h === "plain" || !Y) return;
    const z = window.innerHeight, N = y - z / 2, U = kn(s, N, N + z * 2);
    if (U)
      for (let J = s[U[0]].from; J < s[U[1]].to; J++) {
        const we = Jn.get(l.get(J));
        if (!we || we.asked || (we.asked = !0, !we.frames.length)) continue;
        const Oe = l.get(J).classList.contains("backed");
        Se(we, Z === 0 && !we.kept && !Oe && pt.has(J));
      }
  }
  let Me = 0, Le = 0, Z = 0;
  function ze(y) {
    Z < ci ? $e(y) : (clearTimeout(me), me = setTimeout(() => {
      Z = 0, $e();
    }, uo));
  }
  function Ue(y, z, N, U, J, we) {
    let Oe = l.get(y);
    const rt = a[y];
    if (!Oe) {
      const nt = No(h, rt);
      Oe = ce(nt.length > 0), Oe.dataset.index = String(y);
      const ut = Jn.get(Oe).img;
      ye(Oe, rt, nt, U, J), ut.fetchPriority = we ? "high" : "low", Oe.classList.remove("loaded", "missing"), ut.src = "/t/" + rt.s + ".webp";
      const It = d?.has(rt.s) ?? !1;
      Oe.classList.toggle("backed", It), It || u.push(y), r.fill && r.fill(Oe, rt), Oe.isConnected || e.appendChild(Oe), l.set(y, Oe);
    }
    Oe.style.width = U + "px", Oe.style.height = J + "px", Oe.style.transform = "translate(" + z + "px," + N + "px)";
  }
  function et(y) {
    return y.tint === void 0 && (y.tint = y.th ? r.average(y.th) : null), y.tint;
  }
  function Xe(y, z) {
    z.th && (z.url === void 0 && (z.url = r.thumbHash(z.th)), z.url && (Jn.get(y).photo.style.backgroundImage = "url(" + z.url + ")"));
  }
  function He() {
    C = 0;
    const y = performance.now() + g1, z = [];
    for (const U of u) {
      const J = l.get(U);
      J && !J.classList.contains("loaded") && z.push(U);
    }
    z.sort((U, J) => Number(pt.has(J)) - Number(pt.has(U)));
    let N = 0;
    for (; N < z.length && performance.now() < y; ) {
      const U = z[N++];
      Xe(l.get(U), a[U]);
    }
    u.length = 0;
    for (const U of z.slice(N)) u.push(U);
    u.length && (C = requestAnimationFrame(He));
  }
  const Ke = /* @__PURE__ */ new Map(), xe = [];
  let Pe = "";
  function Ie(y, z) {
    const N = o.length ? kn(o, y - z, y + z * 2) : null, U = N ? N.join() : "";
    if (U !== Pe) {
      Pe = U;
      for (const [J, we] of Ke)
        N && J >= N[0] && J <= N[1] || (Ke.delete(J), we.remove(), xe.push(we));
      for (let J = N?.[0] ?? 0; N && J <= N[1]; J++) {
        if (Ke.has(J)) continue;
        const we = o[J], Oe = xe.pop() ?? r.makeHead();
        Oe.dataset.head = String(J), tt(Oe, we), e.appendChild(Oe), Ke.set(J, Oe);
      }
    }
  }
  function tt(y, z) {
    y.style.width = z.w + "px", y.style.height = z.height + "px", y.style.transform = "translate(" + z.x + "px," + z.top + "px)", r.fillHead(y, z, Ye(z.at));
  }
  function Ge() {
    for (const y of Ke.values())
      y.remove(), xe.push(y);
    Ke.clear(), o.length = 0, Pe = "";
  }
  function Ye(y) {
    const z = tr(a, y, v);
    let N = y + 1;
    for (; N < a.length && tr(a, N, v) === z; ) N++;
    return a.slice(y, N);
  }
  let ot = 0;
  const pt = /* @__PURE__ */ new Set();
  let vt = 0, gt = 0;
  function it(y, z, N) {
    cancelAnimationFrame(vt), vt = 0;
    const U = N || !d ? 1 / 0 : performance.now() + h1, J = s[y[0]].from, we = s[y[1]].to, Oe = [];
    for (const Tt of l.keys()) (Tt < J || Tt >= we) && Oe.push(Tt);
    const rt = [];
    for (let Tt = y[0]; Tt <= y[1]; Tt++) rt.push(Tt);
    const nt = window.innerHeight, ut = (Tt) => Tt.top < z + nt && Tt.top + Tt.height > z, It = (Tt) => ut(Tt) ? 0 : Tt.top < z === de ? 1 : 2;
    rt.sort((Tt, un) => It(s[Tt]) - It(s[un]) || (de ? un - Tt : Tt - un)), pt.clear();
    for (const Tt of rt) {
      if (!ut(s[Tt])) break;
      for (let un = s[Tt].from; un < s[Tt].to; un++) pt.add(un);
    }
    let Fn = !1, da = 0;
    const fa = !B(z, nt);
    for (const Tt of rt) {
      const un = s[Tt];
      if (!(l.has(un.from) && l.has(un.to - 1))) {
        if (!(fa && ut(un)) && U < 1 / 0 && (Fn = da++ >= f1 || performance.now() > U))
          break;
        for (let is = un.from; is < un.to && Oe.length; is++) {
          const cs = Oe.pop();
          ke(cs, l.get(cs), !0);
        }
        At(un, ut(un));
      }
    }
    for (const Tt of i) Tt.remove();
    for (c.push(...i.splice(0)); Oe.length && !(Fn ||= performance.now() > U); ) {
      const Tt = Oe.pop();
      ke(Tt, l.get(Tt));
    }
    Fn && (vt = requestAnimationFrame(() => at())), u.length && !C && (C = requestAnimationFrame(He));
  }
  function At(y, z) {
    for (const N of Hr(y, a, K, h))
      Ue(N.index, N.x, y.top + N.dy, N.w, y.height - N.dy, z);
  }
  function at(y = !1) {
    if (!Y || he) return;
    const z = window.innerHeight, N = window.scrollY, U = N - e.offsetTop, J = performance.now();
    if (N !== Me) {
      de = N > 0 && N < Me;
      const ut = Math.max(1, J - Le);
      Z += (Math.abs(N - Me) / ut - Z) * (1 - Math.exp(-ut / m1)), Me = te = N, Le = J;
    } else J - Le >= uo && (Z = 0);
    d?.paint({
      rows: s,
      items: a,
      width: K,
      look: h,
      top: U,
      upward: de,
      vh: z,
      whole: k,
      between: (ut, It) => kn(s, ut, It)
    }), Ie(U, z);
    const we = B(U, z), Oe = we ? oi : de ? co : li, rt = we ? oi : de ? li : co, nt = kn(s, U - z * Oe, U + z * (1 + rt));
    if (nt) {
      if (N !== ot && (ot = N, _e = de ? Math.max(0, s[nt[0]].from - d1) : s[nt[0]].from), clearTimeout(gt), !y && Z >= ci && we) {
        clearTimeout(me), gt = setTimeout(at, uo);
        return;
      }
      it(nt, U, y), ze(U);
    }
  }
  function B(y, z) {
    const N = d && kn(s, y, y + z);
    if (!N) return !1;
    const U = s[N[0]].from, J = s[N[1]].to;
    let we = 0;
    for (let Oe = U; Oe < J; Oe++) d.has(a[Oe].s) || we++;
    return we <= (J - U) * 0.1;
  }
  function T(y = ge()) {
    return K <= 0 || !Y ? !1 : k - (y + window.innerHeight) < ai;
  }
  function W() {
    return r.readAhead && Y && K > 0 && !R && a.length < u1;
  }
  function ue() {
    W() ? Ae(!0) : d ? d.load() : Ee();
  }
  function Ee() {
    for (let y = 0; y < si; y++) Ze();
  }
  let Fe = Promise.resolve();
  function Ae(y = !1) {
    return O || R || ie || (O = !0, Fe = H(y)), Fe;
  }
  function I(y) {
    typeof y.stacks == "number" ? (A = y.stacks, L = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (A = y.total);
  }
  async function H(y) {
    const z = q;
    let N = !1;
    G({ loading: !y, count: a.length, exhausted: R, total: A, tiles: L, stacked: E });
    try {
      do {
        const U = await r.fetchPage(S);
        if (z !== q) return;
        for (const J of U.photos) a.push(J);
        S = U.next, R = S === null, I(U), ve(R), d?.spoil(), at(), d?.load(), G({ loading: !y, count: a.length, exhausted: R, total: A, tiles: L, stacked: E });
      } while (!R && T());
    } catch (U) {
      N = !0, z === q && G({ error: String(U) });
    } finally {
      z === q && (O = !1, G({ loading: !1, count: a.length, exhausted: R, total: A, tiles: L, stacked: E }), N || ue());
    }
  }
  const ne = /* @__PURE__ */ new Set();
  let be = 0, _e = 0;
  function ae(y) {
    for (let z = 0; z < a.length; z++) {
      _e >= a.length && (_e = 0);
      const N = y(a[_e]);
      if (N) return N;
      _e++;
    }
    return null;
  }
  const fe = () => ae(({ s: y }) => ne.has(y) || d?.has(y) ? null : y);
  function De(y) {
    const z = /* @__PURE__ */ new Set(), N = ({ s: we }) => !z.has(we) && !d.asked(we), U = (we) => N(we) ? we.s : null, J = (we) => No(h, we).find(N)?.s;
    for (const we of [U, J])
      for (let Oe; z.size < y && (Oe = ae(we)); ) z.add(Oe);
    return [...z];
  }
  async function Ze() {
    if (!r.readAhead || be >= si) return;
    be++;
    let y = 0;
    for (let z; Y && !O && y < 3 && (z = fe()) !== null; ) {
      ne.add(z);
      try {
        await (await fetch("/t/" + z + ".webp", { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, ne.delete(z), await new Promise((N) => setTimeout(N, 1e3));
      }
    }
    be--;
  }
  let Je = 0;
  function st() {
    Y && (te = window.scrollY, !Je && (Je = requestAnimationFrame(() => {
      Je = 0;
      const y = ge();
      at(), _t && br(), T(y) && Ae();
    })));
  }
  let je = null;
  function Qe() {
    const y = kn(s, ge(), ge() + window.innerHeight), z = [];
    if (y)
      for (const N of s.slice(y[0], y[1] + 1))
        for (let U = N.from; U < N.to; U++)
          z.push({ id: a[U].id, at: U, offset: N.top - ge() });
    return z;
  }
  function wt() {
    if (je?.y === window.scrollY) return [je.anchor];
    const y = Qe(), z = y.filter((N) => N.offset >= e.offsetTop);
    return z.length ? z : y;
  }
  function xt(y, z = null) {
    _r(), Nt = null;
    const N = z ?? Qe();
    for (const [Oe, rt] of Array.from(l)) ke(Oe, rt);
    s.length = 0, Ge(), u.length = 0, g = 0, k = 0, d?.spoil();
    const U = N.find((Oe) => Oe.offset >= e.offsetTop) ?? N[0];
    let J = je && je.y === window.scrollY ? je.anchor : U;
    if (y) {
      y();
      const Oe = new Map(a.flatMap((nt, ut) => (nt.m ?? [nt]).map((It) => [It.id, ut]))), rt = N.filter((nt) => Oe.has(nt.id)).map((nt) => ({ ...nt, at: Oe.get(nt.id), by: Math.abs(Oe.get(nt.id) - nt.at) }));
      J = rt.reduce((nt, ut) => ut.by < nt.by ? ut : nt, rt[0]);
    }
    ve(R);
    const we = J && s.find((Oe) => Oe.to > J.at);
    we && window.scrollY > 0 ? (window.scrollTo(0, we.top + e.offsetTop - J.offset), je = { anchor: J, y: window.scrollY }) : je = null, at(!0), r.laid?.(), T() && Ae();
  }
  let he = null, Nt = null;
  const cn = () => Y && d !== null && B(ge(), window.innerHeight);
  function _n(y, z) {
    const N = y.rows.find((U) => U.to > z.at) ?? y.rows[y.rows.length - 1];
    return y.middle = z.at < 0 ? 0 : N.top + N.height / 2, y;
  }
  function Ct(y) {
    const z = -oe(y), N = kn(y.rows, z, z + window.innerHeight) ?? [0, 0], { from: U } = y.rows[N[0]], { to: J } = y.rows[N[1]];
    return (we) => Wp(Dt(we).rows, U, J);
  }
  function Dt(y) {
    let z = he.views.get(y);
    if (z) return z;
    z = y === he.began ? { rows: s, packed: g } : { rows: [] }, z.packed ??= Oo(z.rows, a, 0, K, R, h, v, _, y);
    const N = z.rows[z.rows.length - 1];
    return Object.assign(z, { size: y, items: a, width: K, look: h, whole: N.top + N.height + Ht }), he.views.set(y, _n(z, he.anchor)), z;
  }
  function Wt() {
    const y = window.scrollY;
    if (!he && Nt?.y === y) return Nt.anchor;
    if (y <= 0) return { at: -1, y: e.offsetTop };
    const z = (e.offsetTop + window.innerHeight) / 2, [N] = kn(s, ge() + z, ge() + z), U = (we) => Math.abs(we.x + we.w / 2 - K / 2), { index: J } = Hr(s[N], a, K, h).reduce((we, Oe) => U(Oe) < U(we) ? Oe : we);
    return { at: J, y: s[N].top + s[N].height / 2 - ge() };
  }
  function jt(y) {
    const z = performance.now();
    if (!he) {
      const N = Wt(), U = e.offsetTop;
      he = {
        began: p,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: N,
        size: p,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: z,
        head: U,
        foot: document.documentElement.scrollHeight - U - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Ve)
      }, he.a = Dt(p), clearTimeout(gt), clearTimeout(me), cancelAnimationFrame(vt);
    }
    he.dragged = z - he.since < ui, he.since = z, b = y, p = ka(y);
  }
  const oe = (y) => Kp({
    middle: y.middle,
    y: he.anchor.y,
    whole: y.whole,
    head: he.head,
    foot: R ? he.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Be(y) {
    const z = he.dragged && y - he.since < ui;
    let N = z ? b : p;
    if (he.b && !z) {
      const { a: { size: U }, b: { size: J } } = he;
      if (N > Math.min(U, J) && N < Math.max(U, J)) {
        const we = Ct(he.a);
        N = Zl(we(p), we(U), we(J)) < 0.5 ? U : J;
      }
    }
    for (Object.assign(he, Hp(he, N, Math.min(40, y - he.then), z), { then: y }); ; ) {
      if (!he.b) {
        const { size: J, a: we } = he;
        if (J === we.size) return 0;
        const Oe = J > we.size ? Math.max(J, N) : Math.min(J, N), rt = Xl(we.size, Oe, z ? Ct(we) : null);
        if (rt === null) return 0;
        he.b = Dt(rt);
      }
      const U = Zl(he.size, he.a.size, he.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (he.a = he.b), he.b = null;
    }
  }
  function Ve() {
    const y = performance.now(), z = window.innerHeight, N = window.scrollY;
    if (Math.abs(N - he.y) > z) {
      he.anchor = Wt();
      for (const It of he.views.values()) _n(It, he.anchor);
      he.near = he.ahead = null;
    } else N !== he.y && (he.anchor = { ...he.anchor, y: he.anchor.y - (N - he.y) });
    he.y = N;
    const U = Be(y), { a: J } = he, we = he.b ?? J, Oe = [J, we].map(oe), rt = (It) => It?.a === J && It.b === we && It.spans.every(([Fn, da], fa) => -Oe[fa] >= Fn && z - Oe[fa] <= da);
    rt(he.near) ? he.b && Ut(z) : (he.near = rt(he.ahead) ? he.ahead : mt(J, we, z), he.ahead = null, dn());
    const { near: nt } = he, ut = N - he.head;
    e.classList.add("zooming"), d.glide(nt, Oe.map((It, Fn) => It + nt.down[Fn]), U, { width: K, top: ut, vh: z }), Yr(Oe, U, ut), !he.b && he.size === p && y - he.since > b1 ? Cr() : he.frame = requestAnimationFrame(Ve);
  }
  function mt(y, z, N) {
    const U = N * 0.4, J = [y, z].map(oe).map((rt) => [-rt - U, N - rt + U]), we = Up(y, z, J[0], J[1]), Oe = On(z, 1, we);
    return y !== z && Oe.push(...On(y, 0, we)), { a: y, b: z, near: we, items: a, look: h, down: J.map(([rt]) => rt), spans: J, signs: Oe };
  }
  function Ut(y) {
    if (he.ahead) return;
    const { a: z, b: N } = he, U = N.size > z.size ? 1 / 0 : 0;
    let J = !1;
    const we = Ct(N), Oe = Xl(N.size, U, (rt) => he.views.has(rt) ? we(rt) : J ? U : (J = !0, we(rt)));
    Oe !== null && !J && (he.ahead = mt(N, Dt(Oe), y));
  }
  function dn() {
    for (const { el: y } of he.signs) y.remove();
    he.signs = he.near.signs, e.append(...he.signs.map(({ el: y }) => y));
  }
  function On(y, z, N) {
    const U = /* @__PURE__ */ new Map();
    for (const nt of N)
      (z ? nt.only >= 0 : nt.only < 0) && U.set(nt.index, nt);
    const J = [];
    if (!U.size) return J;
    const we = Math.max(...U.keys()), Oe = Math.min(...U.keys()), rt = y.rows.filter((nt) => nt.to > Oe && nt.from <= we);
    for (const nt of rt.flatMap((ut) => ro(ut, a, K, h))) {
      const ut = U.get(nt.at);
      if (!ut) continue;
      const It = r.makeHead();
      It.classList.add("adrift"), tt(It, nt);
      const Fn = z ? ut.b : ut.a;
      J.push({ el: It, box: ut, right: nt.x - Fn.x, down: nt.top - Fn.top });
    }
    return J;
  }
  function Yr(y, z, N) {
    for (const { el: U, box: J, right: we, down: Oe } of he.signs) {
      const rt = J.a.top + y[0], nt = J.a.x + (J.b.x - J.a.x) * z + we, ut = rt + (J.b.top + y[1] - rt) * z + Oe + N;
      U.style.transform = "translate(" + nt.toFixed(2) + "px," + ut.toFixed(2) + "px)", J.only && (U.style.opacity = Yp(J.only, z).toFixed(3));
    }
  }
  function _r() {
    if (he) {
      cancelAnimationFrame(he.frame);
      for (const { el: y } of he.signs) y.remove();
      he = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Cr() {
    const { a: y, anchor: z } = he, N = Math.round(he.head - oe(y));
    if (_r(), y.rows !== s) {
      for (const [U, J] of Array.from(l)) ke(U, J);
      Ge(), u.length = 0, s.length = 0;
      for (const U of y.rows) {
        s.push(U);
        for (const J of ro(U, a, K, h)) o.push(J);
      }
      g = y.packed, k = y.whole, ve(R);
    }
    if (je = null, !Y) {
      te = N;
      return;
    }
    window.scrollY !== N && window.scrollTo(0, N), Me = te = window.scrollY, Le = performance.now(), Z = 0, Nt = { anchor: z, y: window.scrollY }, at(), r.laid?.(), T() && Ae();
  }
  function sr() {
    he && (he.a = Dt(p), Cr());
  }
  async function fn() {
    const y = ++q;
    O = !0, G({ loading: !0 });
    const z = () => {
      if (!r.readAhead) return a.length;
      const rt = kn(s, ge(), ge() + window.innerHeight * (1 + co));
      return rt ? s[rt[1]].to : 0;
    }, N = [], U = /* @__PURE__ */ new Map(), J = () => {
      if (!ie || window.scrollY <= 0) return N.length >= z();
      const rt = wt(), nt = rt.filter((ut) => U.has(ut.id)).map((ut) => U.get(ut.id));
      return nt.length * 2 > rt.length && N.length >= Math.max(...nt) + 2 * Qe().length;
    };
    let we = null, Oe = !1;
    try {
      do {
        const nt = await r.fetchPage(we);
        if (y !== q) return;
        for (const ut of nt.photos) {
          if (ie) for (const It of ut.m ?? [ut]) U.set(It.id, N.length);
          N.push(ut);
        }
        we = nt.next, I(nt);
      } while (we !== null && !J());
      const rt = ie ? wt() : null;
      ie = !1, O = !1, S = we, R = we === null, xt(() => {
        a.length = 0;
        for (const nt of N) a.push(nt);
      }, rt);
    } catch (rt) {
      Oe = !0, y === q && G({ error: String(rt) });
    } finally {
      y === q && (Oe && (O = !1), G({ loading: !1, count: a.length, exhausted: R, total: A, tiles: L, stacked: E }), Oe || ue());
    }
  }
  function tn() {
    if (!Y) return;
    const y = e.clientWidth;
    y === K || y <= 0 || (K = y, xt());
  }
  let Nn = !1, _t = null, Gn = 0, bn = null, Lr = !1;
  function In(y, z) {
    const N = e.getBoundingClientRect();
    return { x: y - N.left, y: z - N.top };
  }
  function Vn(y) {
    bn || (bn = document.createElement("div"), bn.className = "marquee", e.appendChild(bn)), bn.hidden = !1, bn.style.width = y.right - y.left + "px", bn.style.height = y.bottom - y.top + "px", bn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function br() {
    if (!_t) return;
    const { x: y, y: z } = In(_t.cx, _t.cy);
    if (!_t.live) {
      if (Math.abs(y - _t.ax) < ii && Math.abs(z - _t.ay) < ii) return;
      _t.live = !0, r.sweepStart(_t.index === null ? null : a[_t.index], _t.index);
    }
    const N = {
      left: Math.min(_t.ax, y),
      right: Math.max(_t.ax, y),
      top: Math.min(_t.ay, z),
      bottom: Math.max(_t.ay, z)
    };
    Vn(N), r.sweepMove(ao(s, a, K, N, h).map((U) => a[U]));
  }
  function ss(y) {
    if (sr(), Lr = !1, !Nn || y.button !== 0 || y.shiftKey) return;
    const { x: z, y: N } = In(y.clientX, y.clientY), J = ao(s, a, K, { left: z, top: N, right: z, bottom: N }, h);
    _t = {
      ax: z,
      ay: N,
      cx: y.clientX,
      cy: y.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Oa), window.addEventListener("pointerup", or), window.addEventListener("pointercancel", or);
  }
  function Oa(y) {
    _t && (_t.cx = y.clientX, _t.cy = y.clientY, !Gn && (Gn = requestAnimationFrame(() => {
      Gn = 0, br();
    })));
  }
  function or(y) {
    if (!_t) return;
    window.removeEventListener("pointermove", Oa), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), cancelAnimationFrame(Gn), Gn = 0, _t.cx = y.clientX, _t.cy = y.clientY, br();
    const z = _t.live;
    _t = null, bn && (bn.hidden = !0), z && (Lr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ss);
  function ca(y) {
    const z = y.target.closest(".tile");
    if (z || !d) return z;
    const { x: N, y: U } = In(y.clientX, y.clientY), [J] = ao(s, a, K, { left: N, top: U, right: N, bottom: U }, h);
    return J === void 0 ? null : (at(!0), l.get(J) ?? null);
  }
  function Kr(y) {
    if (Lr) {
      Lr = !1;
      return;
    }
    const z = y.target.closest(".day");
    if (z) {
      r.head(o[Number(z.dataset.head)], y);
      return;
    }
    const N = ca(y);
    if (!N || !e.contains(N)) return;
    const U = Number(N.dataset.index), J = a[U];
    J && r.activate && r.activate(J, y, N, U);
  }
  e.addEventListener("click", Kr);
  function Ur(y) {
    const z = Jn.get(y.target.closest(".tile"));
    for (const N of z?.cards ?? []) N.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Ur);
  function Na(y) {
    const z = r.menu && ca(y);
    if (!z) return;
    const N = Number(z.dataset.index);
    a[N] && r.menu(a[N], y, z, N);
  }
  e.addEventListener("contextmenu", Na), window.addEventListener("scroll", st, { passive: !0 });
  let Wr = 0;
  const Ia = new ResizeObserver(() => {
    clearTimeout(Wr), Wr = setTimeout(tn, 100);
  });
  Ia.observe(e);
  const ua = new IntersectionObserver(
    (y) => {
      Y && y.some((z) => z.isIntersecting) && Ae();
    },
    { rootMargin: "0px 0px " + ai + "px 0px" }
  );
  ua.observe(t);
  let Us = 3, os = 0;
  function ls() {
    !r.readAhead || Us-- <= 0 || (d = c1(e, {
      next: (y) => Y ? De(y) : [],
      colour: et,
      arrived: () => {
        d.freshen() && at();
      },
      idle: Ee,
      lost: () => {
        d = null, _r(), xt(), ue(), os = setTimeout(() => {
          ls(), ue();
        }, v1);
      }
    }));
  }
  return K = e.clientWidth, Ae(), ls(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, z = !1) {
      q++, _r(), v = y, _ = z, O = !1, ie = !1;
      for (const [N, U] of Array.from(l)) ke(N, U);
      a.length = 0, s.length = 0, Ge(), u.length = 0, g = 0, k = 0, je = Nt = null, S = null, A = null, L = null, E = null, R = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), at(), Ae();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const z = typeof y == "number" ? y : null;
      z !== A && (A = z, Ne(), G({ total: A }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, z] of Ke) r.fillHead(z, o[y], Ye(o[y].at));
      if (r.fill)
        for (const [y, z] of l) r.fill(z, a[y]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, z = b, N = v, U = _) {
      const J = y === h && N === v && U === _;
      if (!(J && z === b)) {
        if (J && (he || cn())) {
          jt(z);
          return;
        }
        h = y, b = z, p = ka(z), v = N, _ = U, K = e.clientWidth, xt(), ue();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== Y && (Y = y, sr(), clearTimeout(me), y && (window.scrollTo(0, te), tn(), at(!0), Ce ? this.refresh() : T() ? Ae() : ue()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Ce = !Y, Ce ? Promise.resolve() : (Fe = fn(), Fe);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ie = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: a[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const z = (U) => U.id === y || U.m?.some((J) => J.id === y);
      let N = 0;
      for (; ; ) {
        for (; N < a.length; N++) if (z(a[N])) return N;
        if (R) return -1;
        const U = a.length;
        if (await Ae(), a.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      he && (sr(), at(!0));
      const z = l.get(y);
      z && (z.classList.add("found"), setTimeout(() => z.classList.remove("found"), _1));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (sr(); y >= g && !R; ) {
        const J = g;
        if (await Ae(), g === J) break;
      }
      const z = s.find((J) => J.to > y);
      if (!z) return null;
      const N = Math.max(0, (window.innerHeight - z.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + z.top - N)), at(!0);
      const U = l.get(y);
      return U ? { item: a[y], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: sr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Nn = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const z = q, N = tr(a, y, v);
      let U = y;
      for (; U > 0 && tr(a, U - 1, v) === N; ) U--;
      for (; ; ) {
        const J = Ye(U), we = a.length;
        if (R || U + J.length < we - Ks) return { from: U, day: N, items: J };
        if (await Ae(), z !== q || a.length === we) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, z) {
      return a.slice(Math.min(y, z), Math.max(y, z) + 1);
    },
    destroy() {
      q++, Y = !1, e.removeEventListener("click", Kr), e.removeEventListener("pointerover", Ur), e.removeEventListener("contextmenu", Na), clearTimeout(me), e.removeEventListener("pointerdown", ss), window.removeEventListener("pointermove", Oa), window.removeEventListener("pointerup", or), window.removeEventListener("pointercancel", or), window.removeEventListener("scroll", st), Ia.disconnect(), ua.disconnect(), clearTimeout(Wr), clearTimeout(gt), clearTimeout(os), cancelAnimationFrame(vt), cancelAnimationFrame(C), _r(), d?.destroy(), cancelAnimationFrame(Gn), bn?.remove();
    }
  };
}
var k1 = /* @__PURE__ */ P('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function di(e, t) {
  Mt(t, !0);
  let r = $(t, "key", 3, ""), a = $(t, "grouped", 3, ""), s = $(t, "total", 3, null), o = $(t, "triage", 3, !1), l = $(t, "look", 3, "plain"), c = $(t, "tall", 3, ar), i = $(t, "active", 3, !0), u = $(t, "dated", 3, null), d = $(t, "dates", 3, "above"), g = $(t, "excludedDirs", 19, () => []), h = $(t, "selecting", 3, !1), v = $(t, "selectedKeys", 19, () => []), _ = $(t, "onActivate", 3, () => {
  }), b = $(t, "onMenu", 3, null), p = $(t, "onDay", 3, () => {
  }), k = $(t, "onOverride", 3, async () => null), S = $(t, "onExcludeFolder", 3, () => {
  }), A = $(t, "onState", 3, () => {
  }), L = $(t, "onSweepStart", 3, () => {
  }), E = $(t, "onSweepMove", 3, () => {
  }), R = $(t, "onSweepEnd", 3, () => {
  }), O = /* @__PURE__ */ ee(null), K = /* @__PURE__ */ ee(null), q = /* @__PURE__ */ ee(null), C = null, G = "", Y = "";
  const te = /* @__PURE__ */ F(() => new Set(v())), de = { null: "exclude", exclude: "include", include: "clear" };
  function Ce(I) {
    const H = I.toLowerCase().startsWith(Ra.toLowerCase()) ? I.slice(Ra.length + 1) : I;
    return H.length > 64 ? "…" + H.slice(-64) : H;
  }
  function ie(I) {
    const H = document.createElement("div");
    H.className = "tile-path", I.appendChild(H);
    const ne = document.createElement("button");
    ne.className = "chip", ne.type = "button", I.appendChild(ne);
    const be = document.createElement("button");
    be.className = "dirchip", be.type = "button", be.textContent = "Exclude folder", I.appendChild(be);
  }
  function ve(I, H) {
    const ne = I.querySelector(".tile-path");
    ne && (ne.textContent = H.p ? Ce(H.p) : "");
    const be = I.querySelector(".dirchip");
    if (be) {
      const ae = wc(H.p ?? ""), fe = ae !== "" && tl(g(), ae);
      be.hidden = ae === "", be.disabled = fe, be.dataset.state = fe ? "exclude" : "none", be.title = fe ? `Already excluded: ${ae}` : `Exclude everything in ${ae}, subfolders too`;
    }
    const _e = I.querySelector(".chip");
    _e && (_e.dataset.state = H.o || "none", _e.textContent = H.o === "exclude" ? "Excluded" : H.o === "include" ? "Kept" : "Exclude this file", _e.title = H.o === "exclude" ? "You excluded this file. Click to keep it" : H.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const X = /* @__PURE__ */ F(() => d() === "off" ? null : u()), Ne = /* @__PURE__ */ F(() => d() === "beside"), ge = zp();
  let ce = !0, ke = !1;
  function re() {
    if (ce && n(O).clientWidth > 0) {
      const I = ka(c());
      ge.update(C.itemsBetween(0, 1 / 0), n(O).clientWidth, l(), ke, n(X), n(Ne), I), ce = !1;
    }
    return ge;
  }
  const pe = (I) => i() ? re().dayAt(I) : void 0;
  let ye = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Se() {
    ce = !0, n(X) && requestIdleCallback(() => {
      n(O) && n(X) && w(ye, re() && ke ? ge.months() : []);
    });
  }
  let Te = null;
  function me(I) {
    const H = I.target.closest(".tile");
    if (!H || I.ctrlKey || I.altKey || I.metaKey) return;
    const ne = Number(H.dataset.index);
    if (I.key === "Tab" && I.shiftKey) {
      n(q).tabIndex = -1, setTimeout(() => n(q).tabIndex = 0);
      return;
    }
    if (I.key === "Enter" || I.key === " " && h()) {
      I.preventDefault(), I.repeat || _()(C.at(ne).item, H, ne, I.shiftKey);
      return;
    }
    const be = re().step(ne, I.key, window.innerHeight - n(O).offsetTop, Te);
    be && (I.preventDefault(), Te = be.goal, be.at !== ne && $e(be.at));
  }
  async function $e(I) {
    Me(I), C.at(I).tile || await C.walkTo(I), C.focus(I);
  }
  function Me(I) {
    const { top: H, height: ne, lead: be } = ge.rowOf(I), _e = H - be, ae = ne + be, fe = h() ? 78 : 14, De = _e + ae + n(O).offsetTop + fe - window.innerHeight;
    window.scrollY > _e ? window.scrollTo(0, _e) : window.scrollY < De && window.scrollTo(0, De);
  }
  function Le() {
    C.finishZoom();
    const I = re().firstBelow(window.scrollY);
    I >= 0 && $e(I);
  }
  function Z(I) {
    const H = I.target.closest(".tile"), ne = H && C.at(Number(H.dataset.index)).item;
    if (!ne) return;
    const be = ne.d ? Tr(ne.d) : "No date";
    H.setAttribute("role", "button"), H.setAttribute("aria-label", ne.n > 1 ? `${be}, stack of ${ne.n}` : be);
  }
  function ze() {
    n(q).tabIndex = 0, n(q).addEventListener("focus", Le), n(O).addEventListener("keydown", me), n(O).addEventListener("pointerdown", () => Te = null), n(O).addEventListener("focusin", Z);
  }
  function Ue(I) {
    const H = document.createElement("span");
    H.className = "tick", I.appendChild(H);
  }
  function et(I, H) {
    I.dataset.selected = n(te).has(Ns(H)) ? "on" : "off";
  }
  function Xe() {
    const I = document.createElement("div");
    I.className = "day", I.setAttribute("role", "heading"), I.setAttribute("aria-level", "2");
    const H = document.createElement("button");
    H.type = "button", H.className = "day-name", H.tabIndex = -1;
    const ne = document.createElement("button");
    return ne.type = "button", ne.className = "day-all", ne.tabIndex = -1, I.append(H, ne), I;
  }
  function He(I, H, ne, be) {
    const _e = Wd(H, ne);
    I.replaceChildren(...["date", "weekday", "month", "year"].map((ae) => {
      const fe = document.createElement("span");
      return fe.className = ae, fe.textContent = _e[ae], fe;
    })), I.classList.toggle("first", ne), I.classList.toggle("leads", be);
  }
  function Ke(I, { day: H, month: ne, w: be, beside: _e, leads: ae }, fe) {
    I.classList.toggle("beside", _e === !0);
    const [De, Ze] = I.children;
    _e ? He(De, H, ne, ae) : De.replaceChildren(...Gd(H, ne, be).flatMap(([Qe, wt], xt) => {
      const he = document.createElement("strong");
      return he.textContent = Qe, [xt ? " · " : "", he, wt && " " + wt];
    }));
    const Je = H ? Tr(H) : "No date";
    De.title = h() || !H ? "" : `See only ${Je}`;
    const st = h() ? fe.filter((Qe) => n(te).has(Ns(Qe))).length : 0, je = st ? st === fe.length ? "all" : "some" : "none";
    Ze.dataset.state = je, Ze.title = je === "all" ? "Deselect the whole day" : "Select the whole day", Ze.setAttribute("aria-label", `Select the whole day, ${Je}`), Ze.setAttribute("aria-pressed", je === "some" ? "mixed" : String(je === "all"));
  }
  pn(() => (C = x1(n(O), n(K), {
    fetchPage: (I) => t.fetchPage(I),
    thumbHash: pc,
    average: Df,
    readAhead: !o(),
    extend: o() ? ie : Ue,
    fill: o() ? ve : et,
    look: Jt(() => l()),
    tall: Jt(() => c()),
    order: Jt(() => n(X)),
    beside: Jt(() => n(Ne)),
    makeHead: Xe,
    fillHead: Ke,
    head: ({ day: I, at: H }, ne) => {
      ne.target.closest(".day-all, .day-name") && p()(I, H);
    },
    laid: Se,
    menu: b() ? (I, H, ne, be) => {
      H.preventDefault(), b()(I, ne, be, H.clientX, H.clientY);
    } : null,
    onState: (I) => {
      ke = I.exhausted ?? ke, Se(), A()(I);
    },
    sweepStart: (I, H) => L()(I, H),
    sweepMove: (I) => E()(I),
    sweepEnd: () => R()(),
    activate: async (I, H, ne, be) => {
      if (H.target.closest(".dirchip")) {
        S()(I);
        return;
      }
      if (!H.target.closest(".chip")) {
        _()(I, ne, be, H.shiftKey);
        return;
      }
      const _e = de[I.o ?? "null"];
      I.o = await k()(I, _e), ve(ne, I);
    }
  }), G = r(), Y = a(), C.setSweeping(h()), C.setActive(i()), o() || ze(), () => C?.destroy())), zt(() => {
    C?.setSweeping(h());
  }), zt(() => {
    const I = r(), H = a(), ne = s(), be = i(), _e = l(), ae = c(), fe = n(X), De = n(Ne);
    C && (C.setActive(be), be && (ce = !0, I !== G ? (G = I, w(ye, []), C.setLook(_e, ae), C.reset(fe, De)) : (C.setLook(_e, ae, fe, De), H !== Y && C.regroup()), Y = H, ne !== null && C.setTotal(ne)));
  });
  function xe() {
    C?.finishZoom();
  }
  function Pe(I) {
    return C?.walkTo(I);
  }
  function Ie() {
    return C?.refresh();
  }
  function tt(I) {
    return C?.at(I);
  }
  function Ge(I) {
    C?.focus(I);
  }
  async function Ye(I) {
    return await C?.indexOf(I) ?? -1;
  }
  function ot(I) {
    C?.flash(I);
  }
  function pt(I, H) {
    return C?.itemsBetween(I, H) ?? [];
  }
  async function vt(I) {
    return await C?.dayAround(I) ?? { from: I, day: null, items: [] };
  }
  let gt = "";
  zt(() => {
    const I = g().join(`
`);
    !C || I === gt || (gt = I, C.refill());
  });
  let it = null, At = !1;
  zt(() => {
    const I = v(), H = h();
    !C || I === it && H === At || (it = I, At = H, C.refill());
  });
  var at = {
    finishZoom: xe,
    walkTo: Pe,
    refresh: Ie,
    tileAt: tt,
    focusTile: Ge,
    indexOf: Ye,
    flash: ot,
    itemsBetween: pt,
    dayAround: vt
  }, B = k1();
  Ot("resize", en, () => ce = !0);
  var T = We(B);
  {
    var W = (I) => {
      {
        let H = /* @__PURE__ */ F(() => !i());
        Ip(I, {
          dayAt: pe,
          get months() {
            return n(ye);
          },
          get hidden() {
            return n(H);
          }
        });
      }
    };
    Q(T, (I) => {
      n(X) && I(W);
    });
  }
  var ue = m(T, 2);
  gn(ue, (I) => w(q, I), () => n(q));
  var Ee = m(ue, 2);
  let Fe;
  var Ae = f(Ee);
  return gn(Ae, (I) => w(K, I), () => n(K)), gn(Ee, (I) => w(O, I), () => n(O)), j(() => {
    le(ue, "hidden", !i()), Fe = qe(Ee, 1, "canvas", null, Fe, { selecting: h() }), le(Ee, "hidden", !i());
  }), x(e, B), Et(at);
}
const Ic = "photos.stack", fi = { on: !0, level: null };
function S1(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...fi };
  }
  return t === null || typeof t != "object" ? { ...fi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function M1() {
  return S1(localStorage.getItem(Ic));
}
function hi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(Ic, JSON.stringify(r)), r;
}
function E1(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function vi(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var T1 = /* @__PURE__ */ P('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), A1 = /* @__PURE__ */ P('<th class="num svelte-1v3p82v"> </th>'), R1 = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), z1 = /* @__PURE__ */ P('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), P1 = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), C1 = /* @__PURE__ */ P('<button type="button" class="pick svelte-1v3p82v"> </button>'), L1 = /* @__PURE__ */ P('<td class="num svelte-1v3p82v"> </td>'), O1 = /* @__PURE__ */ P('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), N1 = /* @__PURE__ */ P('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function I1(e, t) {
  Mt(t, !0);
  let r = $(t, "rows", 19, () => []), a = $(t, "rules", 19, () => []), s = $(t, "root", 3, null), o = $(t, "picked", 3, null), l = $(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function i(_) {
    const b = t.screen.id === 0 && a().find((p) => p.predicate === _.key)?.term;
    return b ? Cs(b) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : yc(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = Rn(), h = We(g);
  {
    var v = (_) => {
      var b = N1(), p = f(b), k = f(p), S = f(k);
      {
        var A = (q) => {
          var C = T1();
          x(q, C);
        };
        Q(S, (q) => {
          n(c) && q(A);
        });
      }
      var L = m(S), E = f(L), R = m(L, 3);
      {
        var O = (q) => {
          var C = A1(), G = f(C);
          j(() => D(G, t.screen.heading[1])), x(q, C);
        };
        Q(R, (q) => {
          t.screen.heading[1] && q(O);
        });
      }
      var K = m(p);
      lt(K, 21, r, Sn, (q, C, G) => {
        const Y = /* @__PURE__ */ F(() => n(u).get(n(C).key));
        var te = O1();
        let de;
        var Ce = f(te);
        {
          var ie = (Me) => {
            const Le = /* @__PURE__ */ F(() => l().has(n(C).key));
            var Z = z1(), ze = f(Z);
            let Ue;
            var et = f(ze);
            {
              var Xe = (He) => {
                var Ke = R1();
                x(He, Ke);
              };
              Q(et, (He) => {
                n(Le) && He(Xe);
              });
            }
            j(
              (He) => {
                Ue = qe(ze, 1, "check svelte-1v3p82v", null, Ue, { on: n(Le) }), le(ze, "aria-checked", n(Le)), le(ze, "aria-label", `Tick ${He ?? ""}`);
              },
              [() => i(n(C))]
            ), V("click", ze, (He) => {
              He.stopPropagation(), t.oncheck(n(C), G, He.shiftKey);
            }), x(Me, Z);
          };
          Q(Ce, (Me) => {
            n(c) && Me(ie);
          });
        }
        var ve = m(Ce), X = f(ve), Ne = f(X);
        {
          var ge = (Me) => {
            var Le = P1(), Z = f(Le);
            j(() => {
              le(Le, "aria-label", d[n(Y)]), le(Z, "d", n(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(Me, Le);
          };
          Q(Ne, (Me) => {
            n(Y) && Me(ge);
          });
        }
        var ce = m(X, 2);
        {
          var ke = (Me) => {
            var Le = C1(), Z = f(Le);
            j(
              (ze) => {
                le(Le, "aria-pressed", o() === n(C).key), D(Z, ze);
              },
              [() => i(n(C))]
            ), x(Me, Le);
          }, re = (Me) => {
            var Le = sn();
            j((Z) => D(Le, Z), [() => i(n(C))]), x(Me, Le);
          };
          Q(ce, (Me) => {
            t.screen.sheet !== !1 ? Me(ke) : Me(re, -1);
          });
        }
        var pe = m(ve), ye = f(pe), Se = m(pe), Te = f(Se), me = m(Se);
        {
          var $e = (Me) => {
            var Le = L1(), Z = f(Le);
            j(() => D(Z, n(C).detail ?? "")), x(Me, Le);
          };
          Q(me, (Me) => {
            t.screen.heading[1] && Me($e);
          });
        }
        j(
          (Me, Le) => {
            de = qe(te, 1, "svelte-1v3p82v", null, de, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), qe(X, 1, `mark ${n(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), le(X, "title", d[n(Y)] ?? ""), D(ye, Me), D(Te, Le);
          },
          [() => dt(n(C).paths), () => Ln(n(C).bytes)]
        ), V("click", te, () => t.onpick(n(C))), x(q, te);
      }), j(() => D(E, t.screen.heading[0] ?? "")), x(_, b);
    };
    Q(h, (_) => {
      r().length && _(v);
    });
  }
  x(e, g), Et();
}
Pt(["click"]);
var F1 = /* @__PURE__ */ mn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), D1 = /* @__PURE__ */ P('<button class="menu svelte-1q6vvua"> </button>'), j1 = /* @__PURE__ */ P('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), B1 = /* @__PURE__ */ P('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function gi(e, t) {
  Mt(t, !0);
  let r = $(t, "error", 3, !1), a = $(t, "action", 3, null), s = $(t, "onclose", 3, () => {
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
  var u = B1();
  let d;
  var g = f(u);
  {
    var h = (A) => {
      var L = F1();
      x(A, L);
    };
    Q(g, (A) => {
      r() && A(h);
    });
  }
  var v = m(g, 2), _ = f(v), b = m(v, 2);
  {
    var p = (A) => {
      var L = D1(), E = f(L);
      j(() => D(E, a().label)), V("click", L, () => {
        a().run(), s()();
      }), x(A, L);
    };
    Q(b, (A) => {
      a() && A(p);
    });
  }
  var k = m(b, 2);
  {
    var S = (A) => {
      var L = j1();
      V("click", L, () => s()()), x(A, L);
    };
    Q(k, (A) => {
      r() && A(S);
    });
  }
  Gt(u, (A) => Vt?.(A)), j(() => {
    d = qe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), D(_, t.text);
  }), Ot("pointerenter", u, c), Ot("pointerleave", u, i), V("focusin", u, c), V("focusout", u, i), rr(1, u, () => Ps, () => ({ duration: 180 })), rr(2, u, () => Ps, () => ({ duration: 120 })), x(e, u), Et();
}
Pt(["focusin", "focusout", "click"]);
var q1 = /* @__PURE__ */ mn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), H1 = /* @__PURE__ */ P('<button class="twisty svelte-pucy57"><!></button>'), Y1 = /* @__PURE__ */ P('<span class="twisty svelte-pucy57"></span>'), K1 = /* @__PURE__ */ P('<span class="name root svelte-pucy57"> </span>'), U1 = /* @__PURE__ */ P('<button class="name svelte-pucy57"> </button>'), W1 = /* @__PURE__ */ P('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), G1 = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), V1 = /* @__PURE__ */ P('<div class="note svelte-pucy57"> </div>'), X1 = /* @__PURE__ */ P('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Z1 = /* @__PURE__ */ P('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), J1 = /* @__PURE__ */ P('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Q1(e, t) {
  Mt(t, !0);
  let r = $(t, "version", 3, 0), a = $(t, "excludedDirs", 19, () => []), s = $(t, "picked", 3, null), o = $(t, "busy", 3, !1), l = /* @__PURE__ */ ee(Rt(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ ee(Rt(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ ee(Rt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(Rt(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(i, new Set(n(i)).add(k), !0);
    const S = await t.onload(k), A = new Map(n(l)), L = new Set(n(u));
    S ? (A.set(k, S), L.delete(k)) : L.add(k), w(l, A, !0), w(u, L, !0), w(i, new Set([...n(i)].filter((E) => E !== k)), !0);
  }
  function g(k) {
    if (n(c).has(k)) {
      w(c, new Set([...n(c)].filter((S) => S !== k)), !0);
      return;
    }
    w(c, new Set(n(c)).add(k), !0), n(l).has(k) || d(k);
  }
  let h = -1;
  zt(() => {
    const k = r();
    if (k !== h) {
      h = k, n(c).has(t.root) || w(c, new Set(n(c)).add(t.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const v = /* @__PURE__ */ F(() => {
    const k = [], S = (R, O, K, q, C, G) => {
      const Y = n(l).get(R), te = n(c).has(R);
      if (k.push({
        key: R,
        name: O,
        depth: K,
        paths: q,
        bytes: C,
        deeper: G,
        expanded: te,
        here: Y?.here ?? null,
        truncated: !!Y?.truncated,
        loading: n(i).has(R),
        failed: n(u).has(R),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: tl(a(), R)
      }), !(!te || !Y))
        for (const de of Y.children)
          S(de.path, de.name, K + 1, de.paths, de.bytes, de.deeper);
    }, A = n(l).get(t.root), L = A ? A.children.reduce((R, O) => R + O.paths, 0) + A.here.paths : 0, E = A ? A.children.reduce((R, O) => R + O.bytes, 0) + A.here.bytes : 0;
    return S(t.root, t.root, 0, L, E, !0), k;
  }), _ = 8;
  var b = J1(), p = m(f(b), 2);
  lt(p, 17, () => n(v), (k) => k.key, (k, S) => {
    var A = Z1(), L = We(A);
    let E;
    var R = f(L);
    let O;
    var K = m(R, 2);
    {
      var q = (Se) => {
        var Te = H1(), me = f(Te);
        {
          var $e = (Le) => {
            var Z = sn("…");
            x(Le, Z);
          }, Me = (Le) => {
            var Z = q1(), ze = f(Z);
            j(() => le(ze, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Le, Z);
          };
          Q(me, (Le) => {
            n(S).loading ? Le($e) : Le(Me, -1);
          });
        }
        j(() => {
          le(Te, "aria-expanded", n(S).expanded), le(Te, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), le(Te, "title", n(S).expanded ? "Close" : "Open");
        }), V("click", Te, () => g(n(S).key)), x(Se, Te);
      }, C = (Se) => {
        var Te = Y1();
        x(Se, Te);
      };
      Q(K, (Se) => {
        n(S).deeper ? Se(q) : Se(C, -1);
      });
    }
    var G = m(K, 2);
    {
      var Y = (Se) => {
        var Te = K1(), me = f(Te);
        j(() => D(me, n(S).key)), x(Se, Te);
      }, te = (Se) => {
        var Te = U1(), me = f(Te);
        j(() => {
          le(Te, "title", `Show the kept files in ${n(S).key ?? ""}`), D(me, n(S).name);
        }), V("click", Te, () => t.onpick(n(S))), x(Se, Te);
      };
      Q(G, (Se) => {
        n(S).depth === 0 ? Se(Y) : Se(te, -1);
      });
    }
    var de = m(G, 2), Ce = f(de), ie = m(de, 2), ve = f(ie), X = m(ie, 2), Ne = f(X);
    {
      var ge = (Se) => {
        var Te = W1();
        j(() => {
          Te.disabled = o() || n(S).excluded, le(Te, "aria-label", `Exclude ${n(S).name ?? ""}`), le(Te, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), V("click", Te, () => t.onexclude(n(S))), x(Se, Te);
      };
      Q(Ne, (Se) => {
        n(S).depth > 0 && Se(ge);
      });
    }
    var ce = m(L, 2);
    {
      var ke = (Se) => {
        var Te = G1();
        let me;
        j(($e) => me = Lt(Te, "", me, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Se, Te);
      }, re = (Se) => {
        var Te = V1();
        let me;
        var $e = f(Te);
        j(
          (Me, Le, Z) => {
            me = Lt(Te, "", me, Me), D($e, `${Le ?? ""} files directly inside · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
            }),
            () => dt(n(S).here.paths),
            () => Ln(n(S).here.bytes)
          ]
        ), x(Se, Te);
      };
      Q(ce, (Se) => {
        n(S).expanded && n(S).failed ? Se(ke) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Se(re, 1);
      });
    }
    var pe = m(ce, 2);
    {
      var ye = (Se) => {
        var Te = X1();
        let me;
        j(($e) => me = Lt(Te, "", me, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), x(Se, Te);
      };
      Q(pe, (Se) => {
        n(S).truncated && Se(ye);
      });
    }
    j(
      (Se, Te, me) => {
        E = qe(L, 1, "row svelte-pucy57", null, E, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), O = Lt(R, "", O, Se), D(Ce, Te), D(ve, me);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, _) * 11}px` }),
        () => dt(n(S).paths),
        () => Ln(n(S).bytes)
      ]
    ), x(k, A);
  }), x(e, b), Et();
}
Pt(["click"]);
var $1 = /* @__PURE__ */ P('<button title="Back to its default">↺</button>'), em = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), tm = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), nm = /* @__PURE__ */ P('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), rm = /* @__PURE__ */ P('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), am = /* @__PURE__ */ P('<li><code class="svelte-1hh0fwb"> </code> </li>'), sm = /* @__PURE__ */ P(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), om = /* @__PURE__ */ P('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function lm(e, t) {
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
  let c = /* @__PURE__ */ ee(Rt(ef())), i = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(Rt($o())), g = /* @__PURE__ */ ee(Rt(window.innerWidth));
  const h = (Y) => n(d) === "light" ? Y.light : Y.dark, v = (Y) => Y in Zr ? Zr : Mr, _ = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, b = /* @__PURE__ */ F(() => JSON.stringify(n(c), null, 2));
  pn(() => {
    const Y = localStorage.getItem(r);
    if (Y)
      try {
        w(c, Qs(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    Zo();
  });
  function p(Y) {
    w(c, Qs({ ...n(c), ...Y }), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function k(Y) {
    w(c, Qs(Y), !0), localStorage.setItem(r, JSON.stringify(n(c))), w(u, !1);
  }
  function S(Y) {
    p({ [Y]: v(Y)[Y] });
  }
  function A() {
    w(d, el(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function L() {
    await navigator.clipboard.writeText(n(b)), w(u, !0);
  }
  var E = om();
  let R;
  var O = f(E), K = m(f(O), 4), q = f(K), C = m(O, 2);
  {
    var G = (Y) => {
      var te = sm();
      {
        const Ue = (Xe, He = St, Ke = St, xe = St) => {
          var Pe = $1();
          let Ie;
          j(() => {
            Ie = qe(Pe, 1, "undo svelte-1hh0fwb", null, Ie, { idle: !Ke() }), le(Pe, "aria-label", `Reset ${He() ?? ""}`);
          }), V("click", Pe, function(...tt) {
            xe()?.apply(this, tt);
          }), x(Xe, Pe);
        };
        var de = m(f(te), 2);
        lt(de, 17, () => a, Sn, (Xe, He) => {
          var Ke = tm(), xe = f(Ke), Pe = f(xe), Ie = m(xe, 2), tt = f(Ie), Ge = m(Ie, 2);
          lt(Ge, 17, () => n(He).rows, Sn, (Ye, ot) => {
            var pt = /* @__PURE__ */ F(() => ea(n(ot), 5));
            let vt = () => n(pt)[0], gt = () => n(pt)[1], it = () => n(pt)[2], At = () => n(pt)[3], at = () => n(pt)[4];
            const B = /* @__PURE__ */ F(() => n(c)[vt()] !== v(vt())[vt()]), T = /* @__PURE__ */ F(() => typeof At() == "function" ? At()(n(g)) : At());
            var W = em();
            let ue;
            var Ee = f(W), Fe = f(Ee), Ae = m(Ee, 2), I = m(Ae, 2), H = m(I, 2);
            Ue(H, gt, () => n(B), () => () => S(vt())), j(() => {
              ue = qe(W, 1, "row svelte-1hh0fwb", null, ue, { moved: n(B) }), D(Fe, gt()), le(Ae, "min", it()), le(Ae, "max", n(T)), le(Ae, "step", at()), le(Ae, "aria-label", gt()), Ir(Ae, n(c)[vt()]), le(I, "min", it()), le(I, "max", n(T)), le(I, "step", at()), le(I, "aria-label", `${gt() ?? ""} value`), Ir(I, n(c)[vt()]);
            }), V("input", Ae, (ne) => p({ [vt()]: Number(ne.currentTarget.value) })), V("input", I, (ne) => p({ [vt()]: Number(ne.currentTarget.value) })), x(Ye, W);
          }), j(() => {
            D(Pe, n(He).title), D(tt, n(He).note);
          }), x(Xe, Ke);
        });
        var Ce = m(de, 2), ie = f(Ce), ve = m(Ce, 2), X = f(ve), Ne = m(ve, 2);
        lt(Ne, 17, () => $d, Sn, (Xe, He) => {
          const Ke = /* @__PURE__ */ F(() => h(n(He))), xe = /* @__PURE__ */ F(() => n(c)[n(Ke)]), Pe = /* @__PURE__ */ F(() => n(He).base[n(Ke)]);
          var Ie = rm(), tt = f(Ie), Ge = f(tt), Ye = m(Ge), ot = f(Ye), pt = m(tt, 2), vt = f(pt), gt = m(pt, 2);
          lt(gt, 17, () => o, Sn, (B, T) => {
            var W = /* @__PURE__ */ F(() => ea(n(T), 3));
            let ue = () => n(W)[0], Ee = () => n(W)[1], Fe = () => n(W)[2];
            const Ae = /* @__PURE__ */ F(() => n(xe)[ue()] !== n(Pe)[ue()]);
            var I = nm();
            let H;
            var ne = f(I), be = f(ne), _e = m(ne, 2), ae = m(_e, 2), fe = m(ae, 2);
            Ue(fe, Ee, () => n(Ae), () => () => p({
              [n(Ke)]: { ...n(xe), [ue()]: n(Pe)[ue()] }
            })), j(() => {
              H = qe(I, 1, "row svelte-1hh0fwb", null, H, { moved: n(Ae) }), D(be, Ee()), le(_e, "max", Fe()), le(_e, "step", Fe() === 1 ? 0.01 : 1), le(_e, "aria-label", `${n(d) ?? ""} ${s[n(He).dark].title ?? ""} ${Ee() ?? ""}`), Ir(_e, n(xe)[ue()]), le(ae, "max", Fe()), le(ae, "step", Fe() === 1 ? 0.01 : 1), le(ae, "aria-label", `${n(d) ?? ""} ${s[n(He).dark].title ?? ""} ${Ee() ?? ""} value`), Ir(ae, n(xe)[ue()]);
            }), V("input", _e, (De) => p({
              [n(Ke)]: {
                ...n(xe),
                [ue()]: Number(De.currentTarget.value)
              }
            })), V("input", ae, (De) => p({
              [n(Ke)]: {
                ...n(xe),
                [ue()]: Number(De.currentTarget.value)
              }
            })), x(B, I);
          });
          var it = m(gt, 2);
          let At;
          var at = f(it);
          j(
            (B, T) => {
              D(Ge, `${s[n(He).dark].title ?? ""} `), D(ot, n(d)), D(vt, s[n(He).dark].note), At = Lt(it, "", At, B), D(at, T);
            },
            [
              () => ({ background: _(n(xe)) }),
              () => _(n(xe))
            ]
          ), x(Xe, Ie);
        });
        var ge = m(Ne, 2), ce = m(f(ge), 4);
        let et;
        var ke = f(ce), re = f(ke), pe = m(ke, 2);
        Ue(pe, () => "Blur at the edge", () => n(c).blurEdge !== Zr.blurEdge, () => () => S("blurEdge"));
        var ye = m(ge, 2), Se = m(f(ye), 4);
        lt(Se, 21, () => l, Sn, (Xe, He) => {
          var Ke = /* @__PURE__ */ F(() => ea(n(He), 2));
          let xe = () => n(Ke)[0], Pe = () => n(Ke)[1];
          var Ie = am(), tt = f(Ie), Ge = f(tt), Ye = m(tt);
          j(() => {
            D(Ge, xe()), D(Ye, ` — ${Pe() ?? ""}`);
          }), x(Xe, Ie);
        });
        var Te = m(ye, 2), me = m(f(Te), 4), $e = f(me), Me = m($e, 2), Le = m(Me, 2), Z = f(Le), ze = m(me, 2);
        j(() => {
          D(ie, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), D(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), et = qe(ce, 1, "row toggle svelte-1hh0fwb", null, et, { moved: n(c).blurEdge !== Zr.blurEdge }), Ld(re, n(c).blurEdge), D(Z, n(u) ? "Copied" : "Copy"), Ir(ze, n(b));
        }), V("click", ve, A), V("change", re, (Xe) => p({ blurEdge: Xe.currentTarget.checked })), V("click", $e, () => k(Mr)), V("click", Me, () => k(Zr)), V("click", Le, L);
      }
      x(Y, te);
    };
    Q(C, (Y) => {
      n(i) && Y(G);
    });
  }
  j(() => {
    R = qe(E, 1, "tuner svelte-1hh0fwb", null, R, { folded: !n(i) }), le(K, "title", n(i) ? "Fold away" : "Open"), D(q, n(i) ? "–" : "+");
  }), lc("innerWidth", (Y) => w(g, Y, !0)), V("click", K, () => w(i, !n(i))), x(e, E), Et();
}
Pt(["click", "input", "change"]);
function fo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var im = /* @__PURE__ */ P('<button><span class="n svelte-1n46o8q"> </span> </button>'), cm = /* @__PURE__ */ P("<h2> </h2>"), um = /* @__PURE__ */ P('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), dm = /* @__PURE__ */ P('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), fm = /* @__PURE__ */ P('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), hm = /* @__PURE__ */ P('<div class="tablehead svelte-1n46o8q"><!></div>'), vm = /* @__PURE__ */ P('<div class="muted pad svelte-1n46o8q">Loading…</div>'), gm = /* @__PURE__ */ P("<!> <!> <!>", 1), pm = /* @__PURE__ */ P('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), mm = /* @__PURE__ */ P('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), _m = /* @__PURE__ */ P(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), bm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), wm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), ym = /* @__PURE__ */ P('<div class="empty svelte-1n46o8q"><!></div>'), xm = /* @__PURE__ */ P('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), km = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Sm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Mm = /* @__PURE__ */ P('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Em = /* @__PURE__ */ P('<div class="nothing svelte-1n46o8q"><!></div>'), Tm = /* @__PURE__ */ P('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Am(e, t) {
  Mt(t, !0);
  const r = location.pathname === "/tune", a = new Uh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => a.current ? Mg : Vv);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ ee(Rt([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(Rt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ ee(null), v = /* @__PURE__ */ ee(null), _ = /* @__PURE__ */ ee(null), b = /* @__PURE__ */ ee(null), p = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(!1), S = /* @__PURE__ */ ee(!1), A = /* @__PURE__ */ ee(!1), L = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee(Rt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ ee(null), O = /* @__PURE__ */ ee(null), K = /* @__PURE__ */ ee(0), q = /* @__PURE__ */ ee(null), C = /* @__PURE__ */ ee(Rt({})), G = /* @__PURE__ */ ee("newest");
  const Y = /* @__PURE__ */ F(() => n(G) === "newest" || n(G) === "oldest");
  let te = /* @__PURE__ */ ee(Rt(
    Vd()
    // "above" their days, "beside" them, or "off"
  )), de = /* @__PURE__ */ ee(Rt(M1())), Ce = /* @__PURE__ */ ee(Rt(
    Sv()
    // how large the photographs are drawn, remembered too
  )), ie = /* @__PURE__ */ ee(null), ve = /* @__PURE__ */ ee(null), X = /* @__PURE__ */ ee(null), Ne = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(Rt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ce = /* @__PURE__ */ F(() => n(X) ? n(Ne) : n(ve)), ke = /* @__PURE__ */ F(() => n(X) ? n(ge) : n(E));
  let re = /* @__PURE__ */ ee(null), pe = /* @__PURE__ */ ee(!1), ye = /* @__PURE__ */ ee(Rt([])), Se = /* @__PURE__ */ ee(null), Te = null;
  const me = /* @__PURE__ */ F(() => Ll[n(l)]), $e = /* @__PURE__ */ F(() => n(me).table !== !1), Me = /* @__PURE__ */ F(() => n($e) || n(me).tree === !0), Le = /* @__PURE__ */ F(() => n(me).sheet !== !1 && (n(d) !== null || !n(Me))), Z = /* @__PURE__ */ F(() => ({
    sort: n(G),
    ...Object.fromEntries(Object.entries(n(C)).filter(([, M]) => M.length > 0))
  })), ze = /* @__PURE__ */ F(() => ({ ...n(Z), ...vi(n(de)) })), Ue = /* @__PURE__ */ F(() => n(C).kind?.length ? { kind: n(C).kind } : {}), et = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(X)?.day, ...n(Ue) })), Xe = /* @__PURE__ */ F(() => ({ ...n(et), ...vi(n(de)) })), He = /* @__PURE__ */ F(() => n(de).on ? "deck" : "plain"), Ke = /* @__PURE__ */ F(() => n(ye).map((M) => M.key)), xe = /* @__PURE__ */ F(() => Tp(n(ye))), Pe = /* @__PURE__ */ F(() => Oc(n(de)));
  zt(() => {
    n(Pe), Jt(() => {
      w(ye, [], !0), n(
        O
        // it would bring back stacks that are gone
      )?.undo && w(O, null);
    });
  }), zt(() => {
    n(ze), Jt(() => {
      w(Se, null);
    });
  });
  const Ie = (M) => n(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, tt = /* @__PURE__ */ F(() => Ie(n(Z))), Ge = /* @__PURE__ */ F(() => Ie(n(ze))), Ye = /* @__PURE__ */ F(() => n(me).rule === !1 || n(g).size === 0 ? [] : n(i).filter((M) => n(g).has(M.key)).map((M) => n(me).toRule(M, n(c))).filter((M) => M && yc(n(v)?.rules ?? [], M) !== "exclude")), ot = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), pt = jd();
  function vt(M, se = null) {
    const { text: Re, again: ct } = Ag(M), yt = new Set(n(R)?.retries);
    se && ct && yt.add(se), w(R, { text: Re, retries: yt }, !0);
  }
  function gt() {
    const { retries: M } = n(R);
    w(R, null);
    for (const se of M) se();
  }
  async function it(M, se = null) {
    try {
      return n(R)?.retries.size || w(R, null), await M();
    } catch (Re) {
      return vt(Re, se), null;
    }
  }
  function At(M, { undo: se = null } = {}) {
    w(O, { text: M, undo: se }, !0);
  }
  const at = () => n(ce)?.refresh();
  async function B(M) {
    const se = await M;
    return n(R)?.retries.has(at) && w(R, null), se;
  }
  function T({ error: M, ...se }) {
    return M && vt(M, at), se;
  }
  const W = Bd(
    () => {
      w(S, !0), it(async () => {
        const M = n(d), se = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Re, value: ct } = await pt(() => qt.counts(M, se));
        Re || (w(v, ct, !0), w(_, M, !0));
      }).finally(() => {
        w(S, !1);
      });
    },
    220
  );
  async function ue() {
    w(b, "loading");
    const M = await it(() => qt.files());
    w(b, M, !0), w(k, !1), w(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ee(M = !1) {
    if (n(o) !== "triage" || !n($e)) {
      w(i, [], !0);
      return;
    }
    w(L, !0);
    const se = n(me).name === "source_folder" && n(c) ? { root: n(c) } : {};
    M && (se.live = "1");
    const Re = await it(() => qt.screen(n(me).name, se));
    w(i, Re?.rows ?? [], !0), w(L, !1);
  }
  let Fe = !1;
  zt(() => {
    n(l), n(o), Jt(() => {
      w(u, null), w(d, null), w(c, null), be(), n(o) === "triage" && (Ee(), W.now(), Fe || (Fe = !0, ue()));
    });
  }), zt(() => {
    n(c), Jt(() => {
      n(o) === "triage" && (be(), Ee());
    });
  });
  async function Ae() {
    await it(
      async () => {
        w(q, await qt.facets(), !0);
      },
      Ae
    );
  }
  pn(Ae), zt(() => {
    if (!n(q)) return;
    const M = n(q).stacking?.levels ?? [];
    Jt(() => {
      const se = E1(n(de), M);
      se !== n(de) && w(de, hi(se), !0);
    });
  });
  function I(M, se) {
    w(C, { ...n(C), [M]: se }, !0);
  }
  function H(M) {
    if (n(me).sheet !== !1) {
      if (n(me).drill && !n(c)) {
        w(u, M.key, !0), w(
          d,
          {
            ...n(me).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(c, M.key, !0), W();
        return;
      }
      w(u, M.key, !0), w(
        d,
        {
          ...n(me).toRule(M, n(c)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), W();
    }
  }
  function ne(M, se, Re) {
    const ct = new Set(n(g)), yt = !ct.has(M.key), nn = Re && n(h) !== null ? n(i).findIndex((Ft) => Ft.key === n(h)) : -1, [hn, kt] = nn < 0 ? [se, se] : nn < se ? [nn, se] : [se, nn];
    for (let Ft = hn; Ft <= kt; Ft++)
      yt ? ct.add(n(i)[Ft].key) : ct.delete(n(i)[Ft].key);
    w(g, ct, !0), w(h, M.key, !0);
  }
  function be() {
    w(g, /* @__PURE__ */ new Set(), !0), w(h, null);
  }
  function _e(M) {
    w(d, M, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), W();
  }
  function ae(M = !1) {
    w(d, null), w(u, null), M && w(c, null), W.now();
  }
  async function fe() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Xu(K), await Ee(), W.now();
  }
  async function De() {
    if (!n(d)) return;
    w(A, !0);
    const M = n(d).at === "end" ? void 0 : 0, se = await it(() => qt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(me).id} ${n(me).title}`
      },
      M
    ));
    w(A, !1), se && (w(d, null), w(u, null), await fe());
  }
  async function Ze() {
    const M = n(Ye);
    if (!M.length) {
      be();
      return;
    }
    w(A, !0);
    for (const se of M)
      if (!await it(() => qt.addRule({
        column: se.column,
        op: se.op,
        value: se.value,
        decision: "exclude",
        note: `screen ${n(me).id} ${n(me).title}`
      }))) break;
    w(A, !1), be(), w(d, null), w(u, null), await fe();
  }
  async function Je(M) {
    if (!M || tl(n(ot), M)) return;
    w(A, !0);
    const se = await it(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(me).id} ${n(me).title}`
    }));
    w(A, !1), se && await fe();
  }
  const st = (M) => Je(wc(M.p ?? "")), je = (M) => Je(M.key);
  async function Qe(M) {
    w(A, !0), await it(() => qt.deleteRule(M.id)), w(A, !1), await fe();
  }
  async function wt(M, se) {
    w(A, !0), await it(() => qt.moveRule(M.id, se)), w(A, !1), await fe();
  }
  async function xt() {
    await it(async () => {
      w(q, await qt.facets(), !0);
    });
  }
  async function he(M, se) {
    const Re = await it(() => qt.override(M.s, se));
    return Re ? (w(k, !0), W(), Re.decision) : M.o ?? null;
  }
  async function Nt(M) {
    if (n(o) !== "grid") return qt.page(n(d), M);
    const se = n(Ge), Re = M ? 1e3 : 200, ct = await B(qt.photos({ limit: Re, ...n(ze), ...M || {} }));
    return n(ye).length && se === n(Ge) && w(ye, Mp(n(ye), ct.photos.map(pa)), !0), ct;
  }
  const cn = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function _n(M, se, Re, ct = !1) {
    if (n(o) === "grid") {
      if (n(pe) && !n(X)) {
        if (ct && n(Se) !== null) {
          const yt = n(ve)?.itemsBetween(n(Se), Re) ?? [];
          w(ye, oo(n(ye), yt.map(pa), !Dt(M)), !0);
        } else
          w(ye, Vl(n(ye), pa(M)), !0);
        w(Se, Re, !0);
        return;
      }
      Ct(M, se, Re);
      return;
    }
    it(() => qt.revealOrigin(M.id));
  }
  function Ct(M, se, Re) {
    w(
      ie,
      {
        name: M.k ?? null,
        frames: cn(M),
        cover: M.id,
        origin: se && w1(se),
        prints: se ? y1(se) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Dt = (M) => n(ye).some((se) => se.key === Ns(M));
  function Wt(M, se) {
    Te = {
      from: n(ye),
      adding: M === null || !Dt(M)
    }, se !== null && w(Se, se, !0);
  }
  function jt(M) {
    w(ye, oo(Te.from, M.map(pa), Te.adding), !0);
  }
  function oe() {
    Te = null;
  }
  function Be() {
    w(ye, [], !0), w(Se, null);
  }
  function Ve() {
    const M = n(ye);
    Be(), !(M.length < 2) && At("Selection cleared", {
      undo: () => {
        w(pe, !0), w(ye, M, !0);
      }
    });
  }
  function mt(M, se) {
    w(pe, !0), w(ye, Vl(n(ye), pa(M)), !0), w(Se, se, !0);
  }
  async function Ut(M, se = !1) {
    const Re = n(Ge), { from: ct, items: yt } = await n(ve)?.dayAround(M) ?? { from: M, items: [] };
    !yt.length || Re !== n(Ge) || (w(pe, !0), w(ye, oo(n(ye), yt.map(pa), se || !yt.every(Dt)), !0), w(Se, ct, !0));
  }
  function dn(M, se) {
    n(pe) ? Ut(se) : M && Ur({ day: M }, se);
  }
  const On = /* @__PURE__ */ F(() => n(ie) !== null && fo(n(ie).at, -1, n(ke).count, n(ke).exhausted) !== null), Yr = /* @__PURE__ */ F(() => n(ie) !== null && fo(n(ie).at, 1, n(ke).count, n(ke).exhausted) !== null), _r = 120;
  let Cr = !1, sr = 0;
  async function fn(M, se = !1) {
    const Re = performance.now();
    if (!n(ie) || Cr || se && Re - sr < _r) return;
    const ct = fo(n(ie).at, M, n(ke).count, n(ke).exhausted);
    if (ct !== null) {
      sr = Re, Cr = !0;
      try {
        const yt = await n(ce)?.walkTo(ct);
        if (!yt || !n(ie)) return;
        Ct(yt.item, yt.tile, ct), n(ie).still = !0;
      } finally {
        Cr = !1;
      }
    }
  }
  zt(() => {
    const M = n(ie)?.at;
    if (M === void 0) return;
    const se = setTimeout(
      () => {
        for (const Re of [M + 1, M - 1]) {
          const ct = Re >= 0 && Re < n(ke).count ? n(ce)?.tileAt(Re)?.item : null;
          ct && (new Image().src = `/d/${ct.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(se);
  });
  async function tn() {
    const M = n(ie)?.at ?? null;
    w(ie, null), await Br(), M !== null && n(ce)?.focusTile(M);
  }
  function Nn(M) {
    it(() => qt.revealPhoto(M.id));
  }
  let _t = /* @__PURE__ */ ee(!1);
  async function Gn(M) {
    if (n(_t)) return !1;
    w(_t, !0);
    try {
      return await it(async () => (await qt.fixStack(M), !0)) ? (n(
        X
        // hidden, so it waits until it is shown
      ) && n(ve)?.refresh(), await n(ce)?.refresh(), !0) : !1;
    } finally {
      w(_t, !1);
    }
  }
  async function bn(M, se) {
    const { frames: Re, cover: ct, taken: yt } = n(ie), nn = M === "cover" ? Lg(Re, se) : M === "remove" ? Og(se) : Ng(Re, yt);
    if (!await Gn(nn) || (At(M === "reset" && Re.length === 1 ? "Put back in its stack" : Lr[M]), !n(ie))) return;
    const hn = M === "remove" ? Re.filter((lr) => lr.id !== se.id) : Re, kt = M === "cover" ? se : hn.find((lr) => lr.id === ct) ?? hn[0], Ft = await n(ce)?.indexOf(kt.id) ?? -1;
    if (!n(ie)) return;
    if (Ft < 0) {
      w(ie, null);
      return;
    }
    const { item: En, tile: Or } = n(ce).tileAt(Ft);
    Ct(En, Or, Ft), n(ie).still = !0, n(ie).taken = M === "remove" ? [...yt, se.s] : M === "reset" ? [] : yt;
  }
  const Lr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function In() {
    const [M] = n(ye)[0].ids, { photos: se } = n(xe);
    if (!await Gn(Cg(n(ye)))) return;
    Be(), At(`Stacked ${dt(se)} photos`);
    const Re = await n(ve)?.indexOf(M) ?? -1;
    Re >= 0 && n(ve).flash(Re);
  }
  function Vn(M, se, Re, ct, yt) {
    w(re, { item: M, tile: se, at: Re, x: ct, y: yt }, !0);
  }
  function br() {
    const M = n(re)?.at ?? null;
    w(re, null), M !== null && n(ce)?.focusTile(M);
  }
  function ss({ item: M, tile: se, at: Re }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ct(M, se, Re)
      },
      ...n(X) ? [] : [
        {
          label: "Same day",
          run: () => Ur({ photo: M.id }, Re)
        }
      ],
      { label: "Show in folder", run: () => Nn(M) },
      ...n(X) ? [] : [
        {
          label: Dt(M) ? "Deselect" : "Select",
          run: () => mt(M, Re)
        }
      ],
      ...n(pe) && !n(X) && n(Y) && n(te) !== "off" ? [{ label: "Select whole day", run: () => Ut(Re, !0) }] : []
    ];
  }
  const Oa = (M) => qt.day({ photo: M, ...n(Ue) }).catch(() => null), or = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function ca(M, se) {
    const Re = await it(() => qt.day({ ...M, ...n(Ue) }), se);
    return Re && !Re.day && At("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let Kr = null;
  async function Ur(M, se) {
    const Re = await ca(M, () => Ur(M, se));
    if (!Re || n(X)) return;
    const ct = M.photo ?? null;
    w(ie, null), Kr = se, n(
      ve
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ct, entered: !0 }, "", or(Re.day)), w(X, { ...Re, photo: ct }, !0);
  }
  async function Na(M) {
    const se = await ca({ day: M }, () => Na(M));
    !se || !n(X) || (history.replaceState({ ...history.state, photo: null }, "", or(se.day)), w(X, { ...se, photo: null }, !0));
  }
  function Wr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", or(null)), Ia();
  }
  async function Ia() {
    w(ie, null), w(re, null), n(X) && (w(X, null), await Br(), Kr !== null && n(ve)?.flash(Kr), Kr = null);
  }
  async function ua() {
    const M = new URLSearchParams(location.search).get("day"), se = M ? await ca({ day: M }, ua) : null;
    if (!se) {
      Ia();
      return;
    }
    w(ie, null), w(re, null), w(X, { ...se, photo: history.state?.photo ?? null }, !0);
  }
  pn(ua), zt(() => {
    const M = n(X)?.photo, se = n(Ne);
    !M || !se || Jt(async () => {
      const Re = await se.indexOf(M);
      Re < 0 || n(X)?.photo !== M || (await se.walkTo(Re), se.flash(Re));
    });
  });
  const Us = (M) => B(qt.photos({ limit: 500, ...n(Xe), ...M || {} }));
  async function os() {
    const { photos: M } = n(xe);
    try {
      await navigator.clipboard.writeText(Rp(
        {
          stacking: n(de),
          sort: n(G),
          filters: n(C)
        },
        n(ye)
      )), At(`Copied the ${M === 1 ? "id" : "ids"} of ${dt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        R,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ls(M) {
    M.key !== "Escape" || n(o) !== "grid" || n(ie) || n(re) || document.querySelector(".popover") || (n(X) ? Wr() : n(ye).length ? Ve() : w(pe, !1));
  }
  zt(() => {
    document.title = n(X) ? `${Tr(n(X).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var y = Tm();
  Ot("popstate", en, ua), Ot("keydown", en, ls, !0);
  var z = We(y);
  {
    var N = (M) => {
      var se = Rn(), Re = We(se);
      {
        let ct = /* @__PURE__ */ F(() => n(Y) ? n(te) : null), yt = /* @__PURE__ */ F(() => n(de).on && n(ye).length > 1 ? In : null);
        yd(Re, () => n(s), (nn, hn) => {
          hn(nn, {
            get facets() {
              return n(q);
            },
            get filters() {
              return n(C);
            },
            get sort() {
              return n(G);
            },
            get dates() {
              return n(ct);
            },
            get stacking() {
              return n(de);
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
              return n(X);
            },
            onday: Na,
            onleaveday: Wr,
            get selecting() {
              return n(pe);
            },
            get selectedTally() {
              return n(xe);
            },
            onfilter: I,
            onsort: (kt) => w(G, kt, !0),
            ondates: (kt) => w(te, Xd(kt), !0),
            onstack: (kt) => w(de, hi(kt), !0),
            get size() {
              return n(Ce);
            },
            onzoom: (kt) => w(Ce, Mv(kt), !0),
            onclear: () => w(C, {}, !0),
            onselecting: (kt) => {
              w(pe, kt, !0), kt || Ve();
            },
            oncopy: os,
            get onstackthese() {
              return n(yt);
            },
            get fixing() {
              return n(_t);
            },
            ondeselect: Ve,
            ontriage: () => w(o, "triage")
          });
        });
      }
      x(M, se);
    };
    Q(z, (M) => {
      n(o) === "grid" && M(N);
    });
  }
  var U = m(z, 2);
  {
    var J = (M) => {
      lm(M, {});
    };
    Q(U, (M) => {
      r && M(J);
    });
  }
  var we = m(U, 2);
  let Oe;
  var rt = f(we);
  {
    var nt = (M) => {
      var se = pm(), Re = f(se), ct = m(Re, 4);
      lt(ct, 21, () => Ll, Sn, (Xt, rn, ir) => {
        var Bt = im();
        let Tn;
        var Xn = f(Bt), wr = f(Xn), an = m(Xn, 1, !0);
        j(() => {
          Tn = qe(Bt, 1, "nav svelte-1n46o8q", null, Tn, { on: ir === n(l) }), le(Bt, "aria-current", ir === n(l) ? "page" : void 0), D(wr, n(rn).id), D(an, n(rn).title);
        }), V("click", Bt, () => w(l, ir, !0)), x(Xt, Bt);
      });
      var yt = m(ct, 2);
      {
        var nn = (Xt) => {
          var rn = cm(), ir = f(rn);
          j(() => D(ir, n(me).picker)), x(Xt, rn);
        };
        Q(yt, (Xt) => {
          n(me).picker && Xt(nn);
        });
      }
      var hn = m(yt, 2);
      {
        var kt = (Xt) => {
          var rn = gm(), ir = We(rn);
          {
            var Bt = (an) => {
              var wn = hm(), yn = f(wn);
              {
                var Zn = (ur) => {
                  var dr = um(), xn = We(dr), fr = /* @__PURE__ */ F(() => ae.bind(null, !0)), Fa = m(xn, 2), Da = f(Fa);
                  j(() => D(Da, `in ${n(c) ?? ""}`)), V("click", xn, function(...ja) {
                    n(fr)?.apply(this, ja);
                  }), x(ur, dr);
                }, cr = (ur) => {
                  var dr = fm(), xn = We(dr), fr = f(xn), Fa = m(xn, 2);
                  {
                    var Da = (ja) => {
                      var Hc = dm();
                      x(ja, Hc);
                    };
                    Q(Fa, (ja) => {
                      n(i)[0]?.scope === "whole inventory" && ja(Da);
                    });
                  }
                  j(() => D(fr, n(me).relive)), V("click", xn, () => Ee(!0)), x(ur, dr);
                };
                Q(yn, (ur) => {
                  n(me).drill && n(c) ? ur(Zn) : ur(cr, -1);
                });
              }
              x(an, wn);
            };
            Q(ir, (an) => {
              (n(me).drill && n(c) || n(me).relive) && an(Bt);
            });
          }
          var Tn = m(ir, 2);
          {
            var Xn = (an) => {
              var wn = vm();
              x(an, wn);
            };
            Q(Tn, (an) => {
              n(L) && an(Xn);
            });
          }
          var wr = m(Tn, 2);
          {
            let an = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            I1(wr, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(me);
              },
              get root() {
                return n(c);
              },
              get checked() {
                return n(g);
              },
              get rules() {
                return n(an);
              },
              get picked() {
                return n(u);
              },
              onpick: H,
              oncheck: ne
            });
          }
          x(Xt, rn);
        };
        Q(hn, (Xt) => {
          n($e) && Xt(kt);
        });
      }
      var Ft = m(hn, 2);
      {
        var En = (Xt) => {
          Q1(Xt, {
            get root() {
              return Ra;
            },
            get version() {
              return n(K);
            },
            get excludedDirs() {
              return n(ot);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(A);
            },
            onload: (rn) => it(() => qt.tree(rn)),
            onpick: H,
            onexclude: je
          });
        };
        Q(Ft, (Xt) => {
          n(me).tree && Xt(En);
        });
      }
      var Or = m(Ft, 2);
      {
        let Xt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), rn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        Sp(Or, {
          get rules() {
            return n(Xt);
          },
          get unmatched() {
            return n(rn);
          },
          get busy() {
            return n(A);
          },
          ondelete: Qe,
          onmove: wt
        });
      }
      var lr = m(Or, 2);
      gp(lr, { oncomplete: xt }), V("click", Re, () => w(o, "grid")), x(M, se);
    };
    Q(rt, (M) => {
      n(o) === "triage" && M(nt);
    });
  }
  var ut = m(rt, 2), It = f(ut);
  {
    var Fn = (M) => {
      var se = xm(), Re = We(se), ct = f(Re), yt = m(Re, 2), nn = f(yt), hn = m(yt, 2);
      Zh(hn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(b);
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
        onfiles: ue
      });
      var kt = m(hn, 2);
      {
        var Ft = (Bt) => {
          ap(Bt, {});
        };
        Q(kt, (Bt) => {
          n(me).name === "dimensions" && Bt(Ft);
        });
      }
      var En = m(kt, 2);
      {
        var Or = (Bt) => {
          var Tn = mm(), Xn = f(Tn), wr = f(Xn), an = m(Xn, 2), wn = f(an);
          {
            var yn = (xn) => {
              var fr = sn("Already excluded.");
              x(xn, fr);
            }, Zn = (xn) => {
              var fr = sn();
              j(
                (Fa, Da) => D(fr, `Saves ${Fa ?? ""} exclude ${n(Ye).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Da ?? ""}`),
                [
                  () => dt(n(Ye).length),
                  () => n(Ye).length < n(g).size ? ` ${dt(n(g).size - n(Ye).length)} already excluded.` : ""
                ]
              ), x(xn, fr);
            };
            Q(wn, (xn) => {
              n(Ye).length ? xn(Zn, -1) : xn(yn);
            });
          }
          var cr = m(an, 2), ur = f(cr), dr = m(cr, 2);
          j(
            (xn, fr) => {
              D(wr, `${xn ?? ""} ticked`), cr.disabled = n(A) || !n(Ye).length, D(ur, fr), dr.disabled = n(A);
            },
            [
              () => dt(n(g).size),
              () => n(A) ? "Saving…" : `Exclude ${dt(n(Ye).length)}`
            ]
          ), V("click", cr, Ze), V("click", dr, be), x(Bt, Tn);
        };
        Q(En, (Bt) => {
          n(g).size && Bt(Or);
        });
      }
      var lr = m(En, 2);
      {
        let Bt = /* @__PURE__ */ F(() => n(_) === n(d) ? n(v) : null);
        bp(lr, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(me);
          },
          get saving() {
            return n(A);
          },
          get counts() {
            return n(Bt);
          },
          get busy() {
            return n(S);
          },
          onedit: _e,
          onconfirm: De,
          onclear: ae
        });
      }
      var Xt = m(lr, 2);
      {
        var rn = (Bt) => {
          var Tn = _m(), Xn = f(Tn), wr = f(Xn);
          {
            var an = (yn) => {
              var Zn = sn("No kept files match.");
              x(yn, Zn);
            }, wn = (yn) => {
              var Zn = sn();
              j((cr) => D(Zn, `${cr ?? ""} files${n(E).loading ? " · loading…" : ""}`), [() => dt(n(E).total ?? n(E).count)]), x(yn, Zn);
            };
            Q(wr, (yn) => {
              n(E).exhausted && !n(E).count ? yn(an) : yn(wn, -1);
            });
          }
          x(Bt, Tn);
        }, ir = (Bt) => {
          var Tn = ym(), Xn = f(Tn);
          {
            var wr = (wn) => {
              var yn = bm();
              x(wn, yn);
            }, an = (wn) => {
              var yn = wm(), Zn = We(yn), cr = f(Zn), ur = m(Zn, 2), dr = f(ur);
              j(() => {
                D(cr, `${n(me).prompt ?? ""} on the left`), D(dr, `Its files appear here${n(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(wn, yn);
            };
            Q(Xn, (wn) => {
              n(me).sheet === !1 ? wn(wr) : wn(an, -1);
            });
          }
          x(Bt, Tn);
        };
        Q(Xt, (Bt) => {
          n(Le) ? Bt(rn) : Bt(ir, -1);
        });
      }
      j(() => {
        D(ct, n(me).title), D(nn, n(me).blurb);
      }), x(M, se);
    };
    Q(It, (M) => {
      n(o) === "triage" && M(Fn);
    });
  }
  var da = m(It, 2);
  {
    var fa = (M) => {
      var se = Rn(), Re = We(se);
      ko(Re, () => n(o), (ct) => {
        {
          let yt = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Pe) : ""), nn = /* @__PURE__ */ F(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), hn = /* @__PURE__ */ F(() => n(o) === "triage"), kt = /* @__PURE__ */ F(() => n(o) === "grid" && n(pe)), Ft = /* @__PURE__ */ F(() => n(o) === "grid" ? n(He) : "plain"), En = /* @__PURE__ */ F(() => n(o) === "grid" ? n(Ce) : void 0), Or = /* @__PURE__ */ F(() => !n(X)), lr = /* @__PURE__ */ F(() => n(o) === "grid" && n(Y) ? n(G) : null), Xt = /* @__PURE__ */ F(() => n(o) === "grid" ? Vn : null);
          gn(
            di(ct, {
              get key() {
                return n(tt);
              },
              get grouped() {
                return n(yt);
              },
              fetchPage: Nt,
              get total() {
                return n(nn);
              },
              get triage() {
                return n(hn);
              },
              get excludedDirs() {
                return n(ot);
              },
              get selecting() {
                return n(kt);
              },
              get selectedKeys() {
                return n(Ke);
              },
              get look() {
                return n(Ft);
              },
              get tall() {
                return n(En);
              },
              get active() {
                return n(Or);
              },
              get dated() {
                return n(lr);
              },
              get dates() {
                return n(te);
              },
              onDay: dn,
              get onMenu() {
                return n(Xt);
              },
              onActivate: _n,
              onOverride: he,
              onExcludeFolder: st,
              onSweepStart: Wt,
              onSweepMove: jt,
              onSweepEnd: oe,
              onState: (rn) => w(E, { ...n(E), ...T(rn) }, !0)
            }),
            (rn) => w(ve, rn, !0),
            () => n(ve)
          );
        }
      }), x(M, se);
    };
    Q(da, (M) => {
      (n(Le) || n(o) === "grid") && M(fa);
    });
  }
  var Tt = m(da, 2);
  {
    var un = (M) => {
      var se = Em(), Re = f(se);
      {
        var ct = (kt) => {
          var Ft = km(), En = m(We(Ft), 2);
          V("click", En, Wr), x(kt, Ft);
        }, yt = (kt) => {
          var Ft = Sm(), En = m(We(Ft), 2);
          V("click", En, () => w(C, {}, !0)), x(kt, Ft);
        }, nn = /* @__PURE__ */ F(() => Object.values(n(C)).some((kt) => kt.length)), hn = (kt) => {
          var Ft = Mm(), En = m(We(Ft), 2);
          V("click", En, () => location.assign("/add")), x(kt, Ft);
        };
        Q(Re, (kt) => {
          n(X) ? kt(ct) : n(nn) ? kt(yt, 1) : kt(hn, -1);
        });
      }
      x(M, se);
    };
    Q(Tt, (M) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && M(un);
    });
  }
  var is = m(Tt, 2);
  {
    var cs = (M) => {
      {
        let se = /* @__PURE__ */ F(() => JSON.stringify(n(et)));
        gn(
          di(M, {
            get key() {
              return n(se);
            },
            get grouped() {
              return n(Pe);
            },
            fetchPage: Us,
            get look() {
              return n(He);
            },
            get tall() {
              return n(Ce);
            },
            onMenu: Vn,
            onActivate: _n,
            onState: (Re) => w(ge, { ...n(ge), ...T(Re) }, !0)
          }),
          (Re) => w(Ne, Re, !0),
          () => n(Ne)
        );
      }
    };
    Q(is, (M) => {
      n(X) && M(cs);
    });
  }
  var sl = m(we, 2);
  {
    var Fc = (M) => {
      {
        let se = /* @__PURE__ */ F(() => n(X) ? null : (Re) => Ur({ photo: Re }, n(ie).at));
        $g(M, {
          get frames() {
            return n(ie).frames;
          },
          get cover() {
            return n(ie).cover;
          },
          get origin() {
            return n(ie).origin;
          },
          get prints() {
            return n(ie).prints;
          },
          get name() {
            return n(ie).name;
          },
          get still() {
            return n(ie).still;
          },
          get fixing() {
            return n(_t);
          },
          onfix: bn,
          caption: Oa,
          get onsameday() {
            return n(se);
          },
          get back() {
            return n(On);
          },
          get forward() {
            return n(Yr);
          },
          onstep: fn,
          onreveal: Nn,
          onclose: tn
        });
      }
    };
    Q(sl, (M) => {
      n(ie) && M(Fc);
    });
  }
  var ol = m(sl, 2);
  {
    var Dc = (M) => {
      {
        let se = /* @__PURE__ */ F(() => ss(n(re)));
        dc(M, {
          get x() {
            return n(re).x;
          },
          get y() {
            return n(re).y;
          },
          get items() {
            return n(se);
          },
          onclose: br
        });
      }
    };
    Q(ol, (M) => {
      n(re) && M(Dc);
    });
  }
  var ll = m(ol, 2);
  let il;
  var cl = f(ll);
  {
    var jc = (M) => {
      {
        let se = /* @__PURE__ */ F(() => n(R)?.text), Re = /* @__PURE__ */ F(() => n(R)?.retries.size ? { label: "Try again", run: gt } : null);
        gi(M, {
          error: !0,
          get text() {
            return n(se);
          },
          get action() {
            return n(Re);
          },
          onclose: () => w(R, null)
        });
      }
    };
    Q(cl, (M) => {
      n(R) && M(jc);
    });
  }
  var Bc = m(cl, 2);
  {
    var qc = (M) => {
      var se = Rn(), Re = We(se);
      ko(Re, () => n(O), (ct) => {
        {
          let yt = /* @__PURE__ */ F(() => n(O)?.text), nn = /* @__PURE__ */ F(() => n(O)?.undo ? { label: "Undo", run: n(O).undo } : null);
          gi(ct, {
            get text() {
              return n(yt);
            },
            get action() {
              return n(nn);
            },
            onclose: () => w(O, null)
          });
        }
      }), x(M, se);
    };
    Q(Bc, (M) => {
      n(O) && M(qc);
    });
  }
  j(() => {
    Oe = qe(we, 1, "shell", null, Oe, { bare: n(o) === "grid" }), il = qe(ll, 1, "status", null, il, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ie) || n(pe) && !n(X))
    });
  }), x(e, y), Et();
}
Pt(["click"]);
Yf();
Zo();
vd(location.pathname === "/add" ? qh : Am, { target: document.getElementById("app") });
