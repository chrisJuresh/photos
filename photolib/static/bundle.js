var ms = Array.isArray, ti = Array.prototype.indexOf, ya = Array.prototype.includes, Oa = Array.from, ni = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, ri = Object.getOwnPropertyDescriptors, ai = Object.prototype, si = Array.prototype, Oo = Object.getPrototypeOf, Ks = Object.isExtensible;
function oi(e) {
  return typeof e == "function";
}
const Mn = () => {
};
function li(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Lo() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function ii(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Cr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const Bt = 2, Lr = 4, La = 8, No = 1 << 24, un = 16, fn = 32, Un = 64, ts = 128, dn = 512, Lt = 1024, Nt = 2048, yn = 4096, $t = 8192, an = 16384, gr = 32768, ns = 1 << 25, er = 65536, xa = 1 << 17, ci = 1 << 18, Dr = 1 << 19, ui = 1 << 20, Rn = 1 << 25, hr = 65536, ka = 1 << 21, Or = 1 << 22, $n = 1 << 23, ur = Symbol("$state"), di = Symbol("legacy props"), fi = Symbol(""), jo = Symbol("attributes"), rs = Symbol("class"), as = Symbol("style"), ss = Symbol("text"), ba = Symbol("form reset"), sa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), vi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function hi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function pi() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function gi(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function _i(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function bi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function mi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function wi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function yi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function xi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ki() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Si() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ei() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ti = 1, Mi = 2, Io = 4, Ai = 8, Ri = 16, Pi = 1, Ci = 4, Oi = 8, Li = 16, Ni = 1, ji = 2, Ii = 4, Fo = 1, Fi = 2, Ct = Symbol("uninitialized"), zi = "http://www.w3.org/1999/xhtml";
function Di() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function qi() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Bi() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function zo(e) {
  return e === this.v;
}
function Hi(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Do(e) {
  return !Hi(e, this.v);
}
let Gt = null;
function Nr(e) {
  Gt = e;
}
function ft(e, t = !1, r) {
  Gt = {
    p: Gt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      Ye
    ),
    l: null
  };
}
function vt(e) {
  var t = (
    /** @type {ComponentContext} */
    Gt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      rl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Gt = t.p, e ?? /** @type {T} */
  {};
}
function qo() {
  return !0;
}
let lr = [];
function Bo() {
  var e = lr;
  lr = [], li(e);
}
function bn(e) {
  if (lr.length === 0 && !Qr) {
    var t = lr;
    queueMicrotask(() => {
      t === lr && Bo();
    });
  }
  lr.push(e);
}
function Ui() {
  for (; lr.length > 0; )
    Bo();
}
function Ho(e) {
  var t = Ye;
  if (t === null)
    return Xe.f |= $n, e;
  if ((t.f & gr) === 0 && (t.f & Lr) === 0)
    throw e;
  Zn(e, t);
}
function Zn(e, t) {
  if (!(t !== null && (t.f & an) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & ts) !== 0) {
        if ((t.f & gr) === 0)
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
const Yi = -7169;
function Et(e, t) {
  e.f = e.f & Yi | t;
}
function ws(e) {
  (e.f & dn) !== 0 || e.deps === null ? Et(e, Lt) : Et(e, yn);
}
function Uo(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Bt) === 0 || (t.f & hr) === 0 || (t.f ^= hr, Uo(
        /** @type {Derived} */
        t.deps
      ));
}
function Yo(e, t, r) {
  (e.f & Nt) !== 0 ? t.add(e) : (e.f & yn) !== 0 && r.add(e), Uo(e.deps), Et(e, Lt);
}
let va = !1;
function Ki(e) {
  var t = va;
  try {
    return va = !1, [e(), va];
  } finally {
    va = t;
  }
}
function Wi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, bn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ws = !1;
function Gi() {
  Ws || (Ws = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ba]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Xi(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  la(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function jn(e) {
  var t = Xe, r = Ye;
  vn(null), Ln(null);
  try {
    return e();
  } finally {
    vn(t), Ln(r);
  }
}
function Vi(e, t, r, a = r) {
  e.addEventListener(t, () => jn(r));
  const s = (
    /** @type {any} */
    e[ba]
  );
  s ? e[ba] = () => {
    s(), a(!0);
  } : e[ba] = () => a(!0), Gi();
}
function Ji(e) {
  let t = 0, r = pr(0), a;
  return () => {
    Es() && (n(r), Na(() => (t === 0 && (a = Qt(() => e(() => Zr(r)))), t += 1, () => {
      bn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Zr(r));
      });
    })));
  };
}
var Qi = er | Dr;
function Zi(e, t, r, a) {
  new $i(e, t, r, a);
}
class $i {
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
  #b = Ji(() => (this.#d = pr(this.#p), () => {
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
        Ye
      );
      l.b = this, l.f |= ts, a(o);
    }, this.parent = /** @type {Effect} */
    Ye.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = ia(() => {
      this.#v();
    }, Qi);
  }
  #_() {
    try {
      this.#o = cn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    bn(s), r && (this.#i = cn(() => {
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
  #m(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Bi();
        return;
      }
      r = !0, a && Ei(), this.#i !== null && fr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Zn(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = cn(() => t(this.#e)), bn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Hn();
      r.append(a), this.#o = this.#h(() => cn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, fr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        He
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = cn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ms(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = cn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          He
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
    Yo(t, this.#f, this.#g);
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
  #h(t) {
    var r = Ye, a = Xe, s = Gt;
    Ln(this.#a), vn(this.#a), Nr(this.#a.ctx);
    try {
      return tr.ensure(), t();
    } catch (o) {
      return Ho(o), null;
    } finally {
      Ln(r), vn(a), Nr(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && fr(this.#n, () => {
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
  update_pending_count(t, r) {
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, bn(() => {
      this.#u = !1, this.#d && jr(this.#d, this.#p);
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
    He?.is_fork ? (this.#o && He.skip_effect(this.#o), this.#n && He.skip_effect(this.#n), this.#i && He.skip_effect(this.#i), He.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (nn(this.#o), this.#o = null), this.#n && (nn(this.#n), this.#n = null), this.#i && (nn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#m(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return cn(() => {
            var i = (
              /** @type {Effect} */
              Ye
            );
            i.b = this, i.f |= ts, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Zn(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    bn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Zn(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Zn(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function ec(e, t, r, a) {
  const s = ta;
  var o = e.filter((h) => !h.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ye
  ), c = tc(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((h) => h.promise)) : null;
  function f(h) {
    if ((i.f & an) === 0) {
      c();
      try {
        a([...l, ...h]);
      } catch (m) {
        Zn(m, i);
      }
      Sa();
    }
  }
  var g = Ko();
  if (r.length === 0) {
    u.then(() => f([])).finally(g);
    return;
  }
  function p() {
    Promise.all(r.map((h) => /* @__PURE__ */ nc(h))).then(f).catch((h) => Zn(h, i)).finally(g);
  }
  u ? u.then(() => {
    c(), p(), Sa();
  }) : p();
}
function tc() {
  var e = (
    /** @type {Effect} */
    Ye
  ), t = Xe, r = Gt, a = (
    /** @type {Batch} */
    He
  );
  return function(o = !0) {
    Ln(e), vn(t), Nr(r), o && (e.f & an) === 0 && (a?.activate(), a?.apply());
  };
}
function Sa(e = !0) {
  Ln(null), vn(null), Nr(null), e && He?.deactivate();
}
function Ko() {
  var e = (
    /** @type {Effect} */
    Ye
  ), t = e.b, r = (
    /** @type {Batch} */
    He
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function ta(e) {
  var t = Bt | Nt;
  return Ye !== null && (Ye.f |= Dr), {
    ctx: Gt,
    deps: null,
    effects: null,
    equals: zo,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ct
    ),
    wv: 0,
    parent: Ye,
    ac: null
  };
}
const Wr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function nc(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    Ye
  );
  a === null && pi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = pr(
    /** @type {V} */
    Ct
  ), l = !Xe, i = /* @__PURE__ */ new Set();
  return bc(() => {
    var c = (
      /** @type {Effect} */
      Ye
    ), u = Lo();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (h) => {
        h !== sa && u.reject(h);
      }).finally(Sa);
    } catch (h) {
      u.reject(h), Sa();
    }
    var f = (
      /** @type {Batch} */
      He
    );
    if (l) {
      if ((c.f & gr) !== 0)
        var g = Ko();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(c)?.reject(Wr);
      else
        for (const h of i.values())
          h.reject(Wr);
      i.add(u), f.async_deriveds.set(c, u);
    }
    const p = (h, m = void 0) => {
      g?.(), i.delete(u), m !== Wr && (f.activate(), m ? (o.f |= $n, jr(o, m)) : ((o.f & $n) !== 0 && (o.f ^= $n), jr(o, h)), f.deactivate());
    };
    u.promise.then(p, (h) => p(null, h || "unknown"));
  }), la(() => {
    for (const c of i)
      c.reject(Wr);
  }), new Promise((c) => {
    function u(f) {
      function g() {
        f === s ? c(o) : u(s);
      }
      f.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(e) {
  const t = /* @__PURE__ */ ta(e);
  return il(t), t;
}
// @__NO_SIDE_EFFECTS__
function ys(e) {
  const t = /* @__PURE__ */ ta(e);
  return t.equals = Do, t;
}
function rc(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      nn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function xs(e) {
  var t, r = Ye, a = e.parent;
  if (!Yn && a !== null && e.v !== Ct && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (an | $t)) !== 0)
    return Di(), e.v;
  Ln(a);
  try {
    e.f &= ~hr, rc(e), t = fl(e);
  } finally {
    Ln(r);
  }
  return t;
}
function Wo(e) {
  var t = xs(e);
  if (!e.equals(t) && (e.wv = ul(), (!He?.is_fork || e.deps === null) && (He !== null ? (He.capture(e, t, !0), os?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Et(e, Lt);
    return;
  }
  Yn || (mn !== null ? (Es() || He?.is_fork) && mn.set(e, t) : ws(e));
}
function ac(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && jn(() => {
        t.ac.abort(sa), t.ac = null;
      }), t.fn !== null && (t.teardown = Mn), na(t, 0), Ts(t));
}
function Go(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ir(t);
}
let za = null, xr = null, He = null, os = null, mn = null, ls = null, Qr = !1, Da = !1, Ar = null, ma = null;
var Gs = 0;
let sc = 1;
class tr {
  id = sc++;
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
    xr === null ? za = xr = this : (xr.#t = this, this.#r = xr), xr = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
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
        Et(s, Nt), r(s);
      for (s of a.m)
        Et(s, yn), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Gs++ > 1e3 && (this.#h(), lc());
    for (const c of this.#c)
      this.#u.delete(c), Et(c, Nt), this.schedule(c);
    for (const c of this.#u)
      Et(c, yn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Ar = [], a = [], s = ma = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Jo(c), this.#b() || this.discard(), u;
      }
    if (He = null, s.length > 0) {
      var o = tr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ar = null, ma = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Vo(c, u);
      s.length > 0 && /** @type {unknown} */
      He.#_();
      return;
    }
    const l = this.#m();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), os = this, Xs(a), Xs(r), os = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      He
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= Lt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (fn | Un)) !== 0, i = l && (o & Lt) !== 0, c = i || (o & $t) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Lt : (o & Lr) !== 0 ? r.push(s) : ca(s) && ((o & un) !== 0 && this.#u.add(s), Ir(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var f = s.next;
        if (f !== null) {
          s = f;
          break;
        }
        s = s.parent;
      }
    }
  }
  #m() {
    for (var t = this.#r; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
            return t;
      }
      t = t.#r;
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
      if (s !== null && !((a.f & Bt) !== 0 && (a.f & (Nt | yn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Bt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Or | un) && !this.async_deriveds.has(l) && (this.#u.delete(l), Et(l, Nt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), He = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Yo(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Ct && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & $n) === 0 && (this.current.set(t, [r, a]), mn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    He = this;
  }
  deactivate() {
    He = null, mn = null;
  }
  flush() {
    try {
      Da = !0, He = this, this.#_();
    } finally {
      Gs = 0, ls = null, Ar = null, ma = null, Da = !1, He = null, mn = null, dr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Wr);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let g = za; g !== null; g = g.#t) {
      var t = g.id < this.id, r = [];
      for (const [p, [h, m]] of this.current) {
        if (g.current.has(p)) {
          var a = (
            /** @type {[any, boolean]} */
            g.current.get(p)[0]
          );
          if (t && h !== a)
            g.current.set(p, [h, m]);
          else
            continue;
        }
        r.push(p);
      }
      if (t)
        for (const [p, h] of this.async_deriveds) {
          const m = g.async_deriveds.get(p);
          m && h.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...g.current.keys()].filter(
        (p) => !/** @type {[any, boolean]} */
        g.current.get(p)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((p) => !this.current.has(p));
        if (o.length === 0)
          t && g.discard();
        else if (r.length > 0) {
          if (t)
            for (const p of this.#g)
              g.unskip_effect(p, (h) => {
                (h.f & (un | Or)) !== 0 ? g.schedule(h) : g.#v([h]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Xo(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([p, h]) => {
            const m = this.current.get(p);
            return m ? m[0] !== h[0] || m[1] !== h[1] : !0;
          }).map(([p]) => p);
          if (u.length > 0)
            for (const p of this.#p)
              (p.f & (an | $t | xa)) === 0 && ks(p, u, i) && ((p.f & (Or | un)) !== 0 ? (Et(p, Nt), g.schedule(p)) : g.#c.add(p));
          if (g.#s.length > 0 && !g.#d) {
            g.apply();
            for (var f of g.#s)
              g.#y(f, [], []);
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
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, bn(() => {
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
    return (this.#i ??= Lo()).promise;
  }
  static ensure() {
    if (He === null) {
      const t = He = new tr();
      !Da && !Qr && bn(() => {
        t.#e || t.flush();
      });
    }
    return He;
  }
  apply() {
    {
      mn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (ls = t, t.b?.is_pending && (t.f & (Lr | La | No)) !== 0 && (t.f & gr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Ar !== null && r === Ye && (Xe === null || (Xe.f & Bt) === 0))
        return;
      if ((a & (Un | fn)) !== 0) {
        if ((a & Lt) === 0)
          return;
        r.f ^= Lt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? za = r : t.#t = r, r === null ? xr = t : r.#r = t, this.linked = !1;
    }
  }
}
function oc(e) {
  var t = Qr;
  Qr = !0;
  try {
    for (var r; ; ) {
      if (Ui(), He === null)
        return (
          /** @type {T} */
          r
        );
      He.flush();
    }
  } finally {
    Qr = t;
  }
}
function lc() {
  try {
    wi();
  } catch (e) {
    Zn(e, ls);
  }
}
let zn = null;
function Xs(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (an | $t)) === 0 && ca(a) && (zn = /* @__PURE__ */ new Set(), Ir(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && sl(a), zn?.size > 0)) {
        dr.clear();
        for (const s of zn) {
          if ((s.f & (an | $t)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            zn.has(l) && (zn.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (an | $t)) === 0 && Ir(c);
          }
        }
        zn.clear();
      }
    }
    zn = null;
  }
}
function Xo(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & Bt) !== 0 ? Xo(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Or | un)) !== 0 && (o & Nt) === 0 && ks(s, t, a) && (Et(s, Nt), Ss(
        /** @type {Effect} */
        s
      ));
    }
}
function ks(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ya.call(t, s))
        return !0;
      if ((s.f & Bt) !== 0 && ks(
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
function Ss(e) {
  He.schedule(e);
}
function Vo(e, t) {
  if (!((e.f & fn) !== 0 && (e.f & Lt) !== 0)) {
    (e.f & Nt) !== 0 ? t.d.push(e) : (e.f & yn) !== 0 && t.m.push(e), Et(e, Lt);
    for (var r = e.first; r !== null; )
      Vo(r, t), r = r.next;
  }
}
function Jo(e) {
  Et(e, Lt);
  for (var t = e.first; t !== null; )
    Jo(t), t = t.next;
}
let Ea = /* @__PURE__ */ new Set();
const dr = /* @__PURE__ */ new Map();
let Qo = !1;
function pr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: zo,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const r = pr(e);
  return il(r), r;
}
// @__NO_SIDE_EFFECTS__
function ic(e, t = !1, r = !0) {
  const a = pr(e);
  return t || (a.equals = Do), a;
}
function w(e, t, r = !1) {
  Xe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!wn || (Xe.f & xa) !== 0) && qo() && (Xe.f & (Bt | un | Or | xa)) !== 0 && (On === null || !On.has(e)) && Si();
  let a = r ? lt(t) : t;
  return jr(e, a, ma);
}
function jr(e, t, r = null) {
  if (!e.equals(t)) {
    dr.set(e, Yn ? t : e.v);
    var a = tr.ensure();
    if (a.capture(e, t), (e.f & Bt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Nt) !== 0 && xs(s), mn === null && ws(s);
    }
    e.wv = ul(), Zo(e, Nt, r), Ye !== null && (Ye.f & Lt) !== 0 && (Ye.f & (fn | Un)) === 0 && (on === null ? yc([e]) : on.push(e)), !a.is_fork && Ea.size > 0 && !Qo && cc();
  }
  return t;
}
function cc() {
  Qo = !1;
  for (const e of Ea) {
    (e.f & Lt) !== 0 && Et(e, yn);
    let t;
    try {
      t = ca(e);
    } catch {
      t = !0;
    }
    t && Ir(e);
  }
  Ea.clear();
}
function uc(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return w(e, r), a;
}
function Zr(e) {
  w(e, e.v + 1);
}
function Zo(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Nt) === 0;
      if (c && Et(l, t), (i & xa) !== 0)
        Ea.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Bt) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        mn?.delete(u), (i & hr) === 0 && (i & dn && (Ye === null || (Ye.f & ka) === 0) && (l.f |= hr), Zo(u, yn, r));
      } else if (c) {
        var f = (
          /** @type {Effect} */
          l
        );
        (i & un) !== 0 && zn !== null && zn.add(f), r !== null ? r.push(f) : Ss(f);
      }
    }
}
function lt(e) {
  if (typeof e != "object" || e === null || ur in e)
    return e;
  const t = Oo(e);
  if (t !== ai && t !== si)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ms(e), s = /* @__PURE__ */ $(0), o = vr, l = (i) => {
    if (vr === o)
      return i();
    var c = Xe, u = vr;
    vn(null), Qs(o);
    var f = i();
    return vn(c), Qs(u), f;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && xi();
        var f = r.get(c);
        return f === void 0 ? l(() => {
          var g = /* @__PURE__ */ $(u.value);
          return r.set(c, g), g;
        }) : w(f, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const f = l(() => /* @__PURE__ */ $(Ct));
            r.set(c, f), Zr(s);
          }
        } else
          w(u, Ct), Zr(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ur)
          return e;
        var f = r.get(c), g = c in i;
        if (f === void 0 && (!g || Pr(i, c)?.writable) && (f = l(() => {
          var h = lt(g ? i[c] : Ct), m = /* @__PURE__ */ $(h);
          return m;
        }), r.set(c, f)), f !== void 0) {
          var p = n(f);
          return p === Ct ? void 0 : p;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var f = r.get(c);
          f && (u.value = n(f));
        } else if (u === void 0) {
          var g = r.get(c), p = g?.v;
          if (g !== void 0 && p !== Ct)
            return {
              enumerable: !0,
              configurable: !0,
              value: p,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === ur)
          return !0;
        var u = r.get(c), f = u !== void 0 && u.v !== Ct || Reflect.has(i, c);
        if (u !== void 0 || Ye !== null && (!f || Pr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var p = f ? lt(i[c]) : Ct, h = /* @__PURE__ */ $(p);
            return h;
          }), r.set(c, u));
          var g = n(u);
          if (g === Ct)
            return !1;
        }
        return f;
      },
      set(i, c, u, f) {
        var g = r.get(c), p = c in i;
        if (a && c === "length")
          for (var h = u; h < /** @type {Source<number>} */
          g.v; h += 1) {
            var m = r.get(h + "");
            m !== void 0 ? w(m, Ct) : h in i && (m = l(() => /* @__PURE__ */ $(Ct)), r.set(h + "", m));
          }
        if (g === void 0)
          (!p || Pr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ $(void 0)), w(g, lt(u)), r.set(c, g));
        else {
          p = g.v !== Ct;
          var y = l(() => lt(u));
          w(g, y);
        }
        var _ = Reflect.getOwnPropertyDescriptor(i, c);
        if (_?.set && _.set.call(f, u), !p) {
          if (a && typeof c == "string") {
            var b = (
              /** @type {Source<number>} */
              r.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= b.v && w(b, M + 1);
          }
          Zr(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var p = r.get(g);
          return p === void 0 || p.v !== Ct;
        });
        for (var [u, f] of r)
          f.v !== Ct && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        ki();
      }
    }
  );
}
function Vs(e) {
  try {
    if (e !== null && typeof e == "object" && ur in e)
      return e[ur];
  } catch {
  }
  return e;
}
function dc(e, t) {
  return Object.is(Vs(e), Vs(t));
}
var Zt, $o, el, tl;
function fc() {
  if (Zt === void 0) {
    Zt = window, $o = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    el = Pr(t, "firstChild").get, tl = Pr(t, "nextSibling").get, Ks(e) && (e[rs] = void 0, e[jo] = null, e[as] = void 0, e.__e = void 0), Ks(r) && (r[ss] = void 0);
  }
}
function Hn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Dn(e) {
  return (
    /** @type {TemplateNode | null} */
    el.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function oa(e) {
  return (
    /** @type {TemplateNode | null} */
    tl.call(e)
  );
}
function d(e, t) {
  return /* @__PURE__ */ Dn(e);
}
function Be(e, t = !1) {
  {
    var r = /* @__PURE__ */ Dn(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ oa(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ oa(a);
  return a;
}
function vc(e) {
  e.textContent = "";
}
function nl() {
  return !1;
}
function hc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function pc(e) {
  Ye === null && (Xe === null && mi(), bi()), Yn && _i();
}
function gc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Kn(e, t) {
  var r = Ye;
  r !== null && (r.f & $t) !== 0 && (e |= $t);
  var a = {
    ctx: Gt,
    deps: null,
    nodes: null,
    f: e | Nt | dn,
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
  He?.register_created_effect(a);
  var s = a;
  if ((e & Lr) !== 0)
    Ar !== null ? Ar.push(a) : tr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ir(a);
    } catch (l) {
      throw nn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Dr) === 0 && (s = s.first, (e & un) !== 0 && (e & er) !== 0 && s !== null && (s.f |= er));
  }
  if (s !== null && (s.parent = r, r !== null && gc(s, r), Xe !== null && (Xe.f & Bt) !== 0 && (e & Un) === 0)) {
    var o = (
      /** @type {Derived} */
      Xe
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Es() {
  return Xe !== null && !wn;
}
function la(e) {
  const t = Kn(La, null);
  return Et(t, Lt), t.teardown = e, t;
}
function Ot(e) {
  pc();
  var t = (
    /** @type {Effect} */
    Ye.f
  ), r = !Xe && (t & fn) !== 0 && Gt !== null && !Gt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Gt
    );
    (a.e ??= []).push(e);
  } else
    return rl(e);
}
function rl(e) {
  return Kn(Lr | ui, e);
}
function _c(e) {
  tr.ensure();
  const t = Kn(Un | Dr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? fr(t, () => {
      nn(t), a(void 0);
    }) : (nn(t), a(void 0));
  });
}
function qr(e) {
  return Kn(Lr, e);
}
function bc(e) {
  return Kn(Or | Dr, e);
}
function Na(e, t = 0) {
  return Kn(La | t, e);
}
function j(e, t = [], r = [], a = []) {
  ec(a, t, r, (s) => {
    Kn(La, () => {
      e(...s.map(n));
    });
  });
}
function ia(e, t = 0) {
  var r = Kn(un | t, e);
  return r;
}
function cn(e) {
  return Kn(fn | Dr, e);
}
function al(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Yn, a = Xe;
    Js(!0), vn(null);
    try {
      t.call(null);
    } finally {
      Js(r), vn(a);
    }
  }
}
function Ts(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && jn(() => {
      s.abort(sa);
    });
    var a = r.next;
    (r.f & Un) !== 0 ? r.parent = null : nn(r, t), r = a;
  }
}
function mc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & fn) === 0 && nn(t), t = r;
  }
}
function nn(e, t = !0) {
  var r = !1;
  (t || (e.f & ci) !== 0) && e.nodes !== null && e.nodes.end !== null && (wc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= ns, Ts(e, t && !r), na(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  al(e), e.f ^= ns, e.f |= an;
  var s = e.parent;
  s !== null && s.first !== null && sl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function wc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ oa(e);
    e.remove(), e = r;
  }
}
function sl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function fr(e, t, r = !0) {
  var a = [];
  ol(e, a, !0);
  var s = () => {
    r && nn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function ol(e, t, r) {
  if ((e.f & $t) === 0) {
    e.f ^= $t;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Un) === 0) {
        var l = (s.f & er) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & fn) !== 0 && (e.f & un) !== 0;
        ol(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ta(e) {
  ll(e, !0);
}
function ll(e, t) {
  if ((e.f & $t) !== 0) {
    e.f ^= $t, (e.f & Lt) === 0 && (Et(e, Nt), tr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & er) !== 0 || (r.f & fn) !== 0;
      ll(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Ms(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ oa(r);
      t.append(r), r = s;
    }
}
let wa = !1, Yn = !1;
function Js(e) {
  Yn = e;
}
let Xe = null, wn = !1;
function vn(e) {
  Xe = e;
}
let Ye = null;
function Ln(e) {
  Ye = e;
}
let On = null;
function il(e) {
  Xe !== null && (On ??= /* @__PURE__ */ new Set()).add(e);
}
let tn = null, rn = 0, on = null;
function yc(e) {
  on = e;
}
let cl = 1, ir = 0, vr = ir;
function Qs(e) {
  vr = e;
}
function ul() {
  return ++cl;
}
function ca(e) {
  var t = e.f;
  if ((t & Nt) !== 0)
    return !0;
  if (t & Bt && (e.f &= ~hr), (t & yn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ca(
        /** @type {Derived} */
        o
      ) && Wo(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & dn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    mn === null && Et(e, Lt);
  }
  return !1;
}
function dl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(On !== null && On.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Bt) !== 0 ? dl(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Et(o, Nt) : (o.f & Lt) !== 0 && Et(o, yn), Ss(
        /** @type {Effect} */
        o
      ));
    }
}
function fl(e) {
  var t = tn, r = rn, a = on, s = Xe, o = On, l = Gt, i = wn, c = vr, u = e.f;
  tn = /** @type {null | Value[]} */
  null, rn = 0, on = null, Xe = (u & (fn | Un)) === 0 ? e : null, On = null, Nr(e.ctx), wn = !1, vr = ++ir, e.ac !== null && (jn(() => {
    e.ac.abort(sa);
  }), e.ac = null);
  try {
    e.f |= ka;
    var f = (
      /** @type {Function} */
      e.fn
    ), g = f();
    e.f |= gr;
    var p = e.deps, h = He?.is_fork;
    if (tn !== null) {
      var m;
      if (h || na(e, rn), p !== null && rn > 0)
        for (p.length = rn + tn.length, m = 0; m < tn.length; m++)
          p[rn + m] = tn[m];
      else
        e.deps = p = tn;
      if (Es() && (e.f & dn) !== 0)
        for (m = rn; m < p.length; m++)
          (p[m].reactions ??= []).push(e);
    } else !h && p !== null && rn < p.length && (na(e, rn), p.length = rn);
    if (qo() && on !== null && !wn && p !== null && (e.f & (Bt | yn | Nt)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      on.length; m++)
        dl(
          on[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (ir++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = ir;
      if (t !== null)
        for (const y of t)
          y.rv = ir;
      on !== null && (a === null ? a = on : a.push(.../** @type {Source[]} */
      on));
    }
    return (e.f & $n) !== 0 && (e.f ^= $n), g;
  } catch (y) {
    return Ho(y);
  } finally {
    e.f ^= ka, tn = t, rn = r, on = a, Xe = s, On = o, Nr(l), wn = i, vr = c;
  }
}
function xc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = ti.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & Bt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (tn === null || !ya.call(tn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & dn) !== 0 && (o.f ^= dn, o.f &= ~hr), o.v !== Ct && ws(o), o.ac !== null && jn(() => {
      o.ac.abort(sa), o.ac = null, Et(o, Nt);
    }), ac(o), na(o, 0);
  }
}
function na(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      xc(e, r[a]);
}
function Ir(e) {
  var t = e.f;
  if ((t & an) === 0) {
    Et(e, Lt);
    var r = Ye, a = wa;
    Ye = e, wa = (t & (fn | Un)) === 0;
    try {
      (t & (un | No)) !== 0 ? mc(e) : Ts(e), al(e);
      var s = fl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = cl;
      var o;
    } finally {
      wa = a, Ye = r;
    }
  }
}
async function Ma() {
  await Promise.resolve(), oc();
}
function n(e) {
  var t = e.f, r = (t & Bt) !== 0;
  if (Xe !== null && !wn) {
    var a = Ye !== null && (Ye.f & an) !== 0;
    if (!a && (On === null || !On.has(e))) {
      var s = Xe.deps;
      if ((Xe.f & ka) !== 0)
        e.rv < ir && (e.rv = ir, tn === null && s !== null && s[rn] === e ? rn++ : tn === null ? tn = [e] : tn.push(e));
      else {
        Xe.deps ??= [], ya.call(Xe.deps, e) || Xe.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Xe] : ya.call(o, Xe) || o.push(Xe);
      }
    }
  }
  if (Yn && dr.has(e))
    return dr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Yn) {
      var i = l.v;
      return ((l.f & Lt) === 0 && l.reactions !== null || hl(l)) && (i = xs(l)), dr.set(l, i), i;
    }
    var c = (l.f & dn) === 0 && !wn && Xe !== null && (wa || (Xe.f & dn) !== 0), u = (l.f & gr) === 0;
    ca(l) && (c && (l.f |= dn), Wo(l)), c && !u && (Go(l), vl(l));
  }
  if (mn?.has(e))
    return mn.get(e);
  if ((e.f & $n) !== 0)
    throw e.v;
  return e.v;
}
function vl(e) {
  if (e.f |= dn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Bt) !== 0 && (t.f & dn) === 0 && (Go(
        /** @type {Derived} */
        t
      ), vl(
        /** @type {Derived} */
        t
      ));
}
function hl(e) {
  if (e.v === Ct) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (dr.has(t) || (t.f & Bt) !== 0 && hl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Qt(e) {
  var t = wn;
  try {
    return wn = !0, e();
  } finally {
    wn = t;
  }
}
const kc = ["touchstart", "touchmove"];
function Sc(e) {
  return kc.includes(e);
}
const Gr = Symbol("events"), pl = /* @__PURE__ */ new Set(), is = /* @__PURE__ */ new Set();
function Ec(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || cs.call(t, o), !o.cancelBubble)
      return jn(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? bn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Wt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Ec(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && la(() => {
    t.removeEventListener(e, l, o);
  });
}
function ee(e, t, r) {
  (t[Gr] ??= {})[e] = r;
}
function bt(e) {
  for (var t = 0; t < e.length; t++)
    pl.add(e[t]);
  for (var r of is)
    r(e);
}
let Zs = null;
function cs(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Zs = e;
  var l = 0, i = Zs === e && e[Gr];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Gr] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    ni(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var f = Xe, g = Ye;
    vn(null), Ln(null);
    try {
      for (var p, h = []; o !== null && o !== t; ) {
        try {
          var m = o[Gr]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (y) {
          p ? h.push(y) : p = y;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (p) {
        for (let y of h)
          queueMicrotask(() => {
            throw y;
          });
        throw p;
      }
    } finally {
      e[Gr] = t, delete e.currentTarget, vn(f), Ln(g);
    }
  }
}
const Tc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Mc(e) {
  return (
    /** @type {string} */
    Tc?.createHTML(e) ?? e
  );
}
function gl(e) {
  var t = hc("template");
  return t.innerHTML = Mc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Fr(e, t) {
  var r = (
    /** @type {Effect} */
    Ye
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
  var r = (t & Fo) !== 0, a = (t & Fi) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = gl(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Dn(s)));
    var l = (
      /** @type {TemplateNode} */
      a || $o ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Dn(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Fr(i, c);
    } else
      Fr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Ac(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Fo) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        gl(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Dn(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Dn(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Dn(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Dn(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Dn(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Fr(f, g);
    } else
      Fr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function _l(e, t) {
  return /* @__PURE__ */ Ac(e, t, "svg");
}
function Pn(e = "") {
  {
    var t = Hn(e + "");
    return Fr(t, t), t;
  }
}
function Cn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Hn();
  return e.append(t, r), Fr(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let us = !0;
function E(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[ss] ??= e.nodeValue) && (e[ss] = r, e.nodeValue = `${r}`);
}
function Rc(e, t) {
  return Pc(e, t);
}
const ha = /* @__PURE__ */ new Map();
function Pc(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  fc();
  var c = void 0, u = _c(() => {
    var f = r ?? t.appendChild(Hn());
    Zi(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        ft({});
        var m = (
          /** @type {ComponentContext} */
          Gt
        );
        o && (m.c = o), s && (a.$$events = s), us = l, c = e(h, a) || {}, us = !0, vt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), p = (h) => {
      for (var m = 0; m < h.length; m++) {
        var y = h[m];
        if (!g.has(y)) {
          g.add(y);
          var _ = Sc(y);
          for (const A of [t, document]) {
            var b = ha.get(A);
            b === void 0 && (b = /* @__PURE__ */ new Map(), ha.set(A, b));
            var M = b.get(y);
            M === void 0 ? (A.addEventListener(y, cs, { passive: _ }), b.set(y, 1)) : b.set(y, M + 1);
          }
        }
      }
    };
    return p(Oa(pl)), is.add(p), () => {
      for (var h of g)
        for (const _ of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ha.get(_)
          ), y = (
            /** @type {number} */
            m.get(h)
          );
          --y == 0 ? (_.removeEventListener(h, cs), m.delete(h), m.size === 0 && ha.delete(_)) : m.set(h, y);
        }
      is.delete(p), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return Cc.set(c, u), c;
}
let Cc = /* @__PURE__ */ new WeakMap();
class As {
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
      ), a = this.#r.get(r);
      if (a)
        Ta(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ta(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (nn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Ms(l, u), u.append(Hn()), this.#t.set(o, { effect: l, fragment: u });
          } else
            nn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), fr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (nn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      He
    ), s = nl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Hn();
        o.append(l), this.#t.set(t, {
          effect: cn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          cn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#r)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function Q(e, t, r = !1) {
  var a = new As(e), s = r ? er : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  ia(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Oc = Symbol("NaN");
function bl(e, t, r) {
  var a = new As(e);
  ia(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Oc), a.ensure(s, r);
  });
}
function An(e, t) {
  return t;
}
function Lc(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    fr(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ds(e, Oa(o.done)), p.delete(o), p.size === 0 && (e.outrogroups = null);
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
      ), f = (
        /** @type {Element} */
        u.parentNode
      );
      vc(f), f.append(u), e.items.clear();
    }
    ds(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ds(e, t, r = !0) {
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
      o.f |= Rn;
      const l = document.createDocumentFragment();
      Ms(o, l);
    } else
      nn(t[s], r);
  }
}
var $s;
function et(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Io) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Hn());
  }
  var f = null, g = /* @__PURE__ */ ys(() => {
    var A = r();
    return (
      /** @type {V[]} */
      ms(A) ? A : A == null ? [] : Oa(A)
    );
  }), p, h = /* @__PURE__ */ new Map(), m = !0;
  function y(A) {
    (M.effect.f & an) === 0 && (M.pending.delete(A), M.fallback = f, Nc(M, p, l, t, a), f !== null && (p.length === 0 ? (f.f & Rn) === 0 ? Ta(f) : (f.f ^= Rn, Xr(f, null, l)) : fr(f, () => {
      f = null;
    })));
  }
  function _(A) {
    M.pending.delete(A);
  }
  var b = ia(() => {
    p = /** @type {V[]} */
    n(g);
    for (var A = p.length, R = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      He
    ), G = nl(), Z = 0; Z < A; Z += 1) {
      var ae = p[Z], L = a(ae, Z), C = m ? null : i.get(L);
      C ? (C.v && jr(C.v, ae), C.i && jr(C.i, Z), G && N.unskip_effect(C.e)) : (C = jc(
        i,
        m ? l : $s ??= Hn(),
        ae,
        L,
        Z,
        s,
        t,
        r
      ), m || (C.e.f |= Rn), i.set(L, C)), R.add(L);
    }
    if (A === 0 && o && !f && (m ? f = cn(() => o(l)) : (f = cn(() => o($s ??= Hn())), f.f |= Rn)), A > R.size && gi(), !m)
      if (h.set(N, R), G) {
        for (const [F, D] of i)
          R.has(F) || N.skip_effect(D.e);
        N.oncommit(y), N.ondiscard(_);
      } else
        y(N);
    n(g);
  }), M = { effect: b, items: i, pending: h, outrogroups: null, fallback: f };
  m = !1;
}
function Ur(e) {
  for (; e !== null && (e.f & fn) === 0; )
    e = e.next;
  return e;
}
function Nc(e, t, r, a, s) {
  var o = (a & Ai) !== 0, l = t.length, i = e.items, c = Ur(e.effect.first), u, f = null, g, p = [], h = [], m, y, _, b;
  if (o)
    for (b = 0; b < l; b += 1)
      m = t[b], y = s(m, b), _ = /** @type {EachItem} */
      i.get(y).e, (_.f & Rn) === 0 && (_.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(_));
  for (b = 0; b < l; b += 1) {
    if (m = t[b], y = s(m, b), _ = /** @type {EachItem} */
    i.get(y).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(_), C.done.delete(_);
    if ((_.f & $t) !== 0 && (Ta(_), o && (_.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & Rn) !== 0)
      if (_.f ^= Rn, _ === c)
        Xr(_, null, r);
      else {
        var M = f ? f.next : c;
        _ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Qn(e, f, _), Qn(e, _, M), Xr(_, M, r), f = _, p = [], h = [], c = Ur(f.next);
        continue;
      }
    if (_ !== c) {
      if (u !== void 0 && u.has(_)) {
        if (p.length < h.length) {
          var A = h[0], R;
          f = A.prev;
          var N = p[0], G = p[p.length - 1];
          for (R = 0; R < p.length; R += 1)
            Xr(p[R], A, r);
          for (R = 0; R < h.length; R += 1)
            u.delete(h[R]);
          Qn(e, N.prev, G.next), Qn(e, f, N), Qn(e, G, A), c = A, f = G, b -= 1, p = [], h = [];
        } else
          u.delete(_), Xr(_, c, r), Qn(e, _.prev, _.next), Qn(e, _, f === null ? e.effect.first : f.next), Qn(e, f, _), f = _;
        continue;
      }
      for (p = [], h = []; c !== null && c !== _; )
        (u ??= /* @__PURE__ */ new Set()).add(c), h.push(c), c = Ur(c.next);
      if (c === null)
        continue;
    }
    (_.f & Rn) === 0 && p.push(_), f = _, c = Ur(_.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (ds(e, Oa(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var Z = [];
    if (u !== void 0)
      for (_ of u)
        (_.f & $t) === 0 && Z.push(_);
    for (; c !== null; )
      (c.f & $t) === 0 && c !== e.fallback && Z.push(c), c = Ur(c.next);
    var ae = Z.length;
    if (ae > 0) {
      var L = (a & Io) !== 0 && l === 0 ? r : null;
      if (o) {
        for (b = 0; b < ae; b += 1)
          Z[b].nodes?.a?.measure();
        for (b = 0; b < ae; b += 1)
          Z[b].nodes?.a?.fix();
      }
      Lc(e, Z, L);
    }
  }
  o && bn(() => {
    if (g !== void 0)
      for (_ of g)
        _.nodes?.a?.apply();
  });
}
function jc(e, t, r, a, s, o, l, i) {
  var c = (l & Ti) !== 0 ? (l & Ri) === 0 ? /* @__PURE__ */ ic(r, !1, !1) : pr(r) : null, u = (l & Mi) !== 0 ? pr(s) : null;
  return {
    v: c,
    i: u,
    e: cn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function Xr(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & Rn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ oa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Qn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Rs(e, t, ...r) {
  var a = new As(e);
  ia(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, er);
}
const Ic = () => performance.now(), qn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ic(),
  tasks: /* @__PURE__ */ new Set()
};
function ml() {
  const e = qn.now();
  qn.tasks.forEach((t) => {
    t.c(e) || (qn.tasks.delete(t), t.f());
  }), qn.tasks.size !== 0 && qn.tick(ml);
}
function Fc(e) {
  let t;
  return qn.tasks.size === 0 && qn.tick(ml), {
    promise: new Promise((r) => {
      qn.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      qn.tasks.delete(t);
    }
  };
}
function pa(e, t) {
  jn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function zc(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function eo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = zc(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Dc = (e) => e;
function Aa(e, t, r, a) {
  var s = (e & Ni) !== 0, o = (e & ji) !== 0, l = s && o, i = (e & Ii) !== 0, c = l ? "both" : s ? "in" : "out", u, f = t.inert, g = t.style.overflow, p, h;
  function m() {
    return jn(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var y = {
    is_global: i,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      o || p?.abort(), p = fs(
        t,
        m(),
        h,
        1,
        () => {
          pa(t, "introstart");
        },
        () => {
          pa(t, "introend"), p?.abort(), p = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, h = fs(
        t,
        m(),
        p,
        0,
        () => {
          pa(t, "outrostart");
        },
        () => {
          pa(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      p?.abort(), h?.abort();
    }
  }, _ = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ye
  );
  if ((_.nodes.t ??= []).push(y), s && us) {
    var b = i;
    if (!b) {
      for (var M = (
        /** @type {Effect | null} */
        _.parent
      ); M && (M.f & er) !== 0; )
        for (; (M = M.parent) && (M.f & un) === 0; )
          ;
      b = !M || (M.f & gr) !== 0;
    }
    b && qr(() => {
      Qt(() => y.in());
    });
  }
}
function fs(e, t, r, a, s, o) {
  var l = a === 1;
  if (oi(t)) {
    var i, c = !1;
    return bn(() => {
      if (!c) {
        var b = t({ direction: l ? "in" : "out" });
        i = fs(e, b, r, a, s, o);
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
      abort: Mn,
      deactivate: Mn,
      reset: Mn,
      t: () => a
    };
  const { delay: u = 0, css: f, tick: g, easing: p = Dc } = t;
  var h = [];
  if (l && r === void 0 && (g && g(0, 1), f)) {
    var m = eo(f(0, 1));
    h.push(m, m);
  }
  var y = () => 1 - a, _ = e.animate(h, { duration: u, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var b = r?.t() ?? 1 - a;
    r?.abort();
    var M = a - b, A = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), R = [];
    if (A > 0) {
      var N = !1;
      if (f)
        for (var G = Math.ceil(A / 16.666666666666668), Z = 0; Z <= G; Z += 1) {
          var ae = b + M * p(Z / G), L = eo(f(ae, 1 - ae));
          R.push(L), N ||= L.overflow === "hidden";
        }
      N && (e.style.overflow = "hidden"), y = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return b + M * p(C / A);
      }, g && Fc(() => {
        if (_.playState !== "running") return !1;
        var C = y();
        return g(C, 1 - C), !0;
      });
    }
    _ = e.animate(R, { duration: A, fill: "forwards" }), _.onfinish = () => {
      y = () => a, g?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = Mn);
    },
    deactivate: () => {
      o = Mn;
    },
    reset: () => {
      a === 0 && g?.(1, 0);
    },
    t: () => y()
  };
}
function xn(e, t, r) {
  qr(() => {
    var a = Qt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function wl(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = wl(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function qc() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = wl(e)) && (a && (a += " "), a += t);
  return a;
}
function Bc(e) {
  return typeof e == "object" ? qc(e) : e ?? "";
}
const to = [...` 	
\r\f \v\uFEFF`];
function Hc(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || to.includes(a[l - 1])) && (i === a.length || to.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function no(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Uc(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += no(a)), s && (r += no(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[rs]
  );
  if (l !== r || l === void 0) {
    var i = Hc(r, a, o);
    i == null ? e.removeAttribute("class") : e.className = i, e[rs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function qa(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Rt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[as]
  );
  if (s !== t) {
    var o = Uc(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[as] = t;
  } else a && (Array.isArray(a) ? (qa(e, r?.[0], a[0]), qa(e, r?.[1], a[1], "important")) : qa(e, r, a));
  return a;
}
function Vr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ms(t))
      return qi();
    for (var a of e.options)
      a.selected = t.includes(ro(a));
    return;
  }
  for (a of e.options) {
    var s = ro(a);
    if (dc(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ga(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Vr(e, e.__value);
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
  }), la(() => {
    t.disconnect();
  });
}
function ro(e) {
  return "__value" in e ? e.__value : e.value;
}
const Yc = Symbol("is custom element"), Kc = Symbol("is html"), Wc = vi ? "progress" : "PROGRESS";
function Er(e, t) {
  var r = Ps(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Wc) || (e.value = t ?? "");
}
function Gc(e, t) {
  var r = Ps(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Ce(e, t, r, a) {
  var s = Ps(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[fi] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Xc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Ps(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[jo] ??= {
      [Yc]: e.nodeName.includes("-"),
      [Kc]: e.namespaceURI === zi
    }
  );
}
var ao = /* @__PURE__ */ new Map();
function Xc(e) {
  var t = e.getAttribute("is") || e.nodeName, r = ao.get(t);
  if (r) return r;
  ao.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = ri(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Oo(s);
  }
  return r;
}
function yl(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Vi(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Ba(e) ? Ha(o) : o, r(o), He !== null && a.add(He), await Ma(), o !== (o = t())) {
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
  Qt(t) == null && e.value && (r(Ba(e) ? Ha(e.value) : e.value), He !== null && a.add(He)), Na(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        He
      );
      if (a.has(o))
        return;
    }
    Ba(e) && s === Ha(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Ba(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ha(e) {
  return e === "" ? null : +e;
}
class Cs {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          Cs.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Vc = /* @__PURE__ */ new Cs({
  box: "border-box"
});
function ra(e, t, r) {
  var a = Vc.observe(e, () => r(e[t]));
  qr(() => (Qt(() => r(e[t])), a));
}
function Ua(e, t) {
  return e === t || e?.[ur] === t;
}
function Nn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Gt.r
  ), o = (
    /** @type {Effect} */
    Ye
  );
  return qr(() => {
    var l, i;
    return Na(() => {
      l = i, i = [], Qt(() => {
        Ua(r(...i), e) || (t(e, ...i), l && Ua(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & ns; )
        c = c.parent;
      const u = () => {
        i && Ua(r(...i), e) && t(null, ...i);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
function Jc(e, t, r = t) {
  var a = e === "x", s = () => jn(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Na(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), qr(s), la(() => {
    removeEventListener("scroll", s);
  });
}
function xl(e, t) {
  Xi(window, ["resize"], () => jn(() => t(window[e])));
}
function oe(e, t, r, a) {
  var s = !0, o = (r & Oi) !== 0, l = (r & Li) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => l && s ? (u ??= /* @__PURE__ */ ta(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? Qt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let g;
  if (o) {
    var p = ur in e || di in e;
    g = Pr(e, t)?.set ?? (p && t in e ? (R) => e[t] = R : void 0);
  }
  var h, m = !1;
  o ? [h, m] = Ki(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), g && (yi(), g(h)));
  var y;
  if (y = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? f() : (c = !0, R);
  }, (r & Ci) === 0)
    return y;
  if (g) {
    var _ = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, N) {
        return arguments.length > 0 ? ((!N || _ || m) && g(N ? y() : R), R) : y();
      })
    );
  }
  var b = !1, M = ((r & Pi) !== 0 ? ta : ys)(() => (b = !1, y()));
  o && n(M);
  var A = (
    /** @type {Effect} */
    Ye
  );
  return (
    /** @type {() => V} */
    (function(R, N) {
      if (arguments.length > 0) {
        const G = N ? n(M) : o ? lt(R) : R;
        return w(M, G), b = !0, i !== void 0 && (i = G), R;
      }
      return Yn && b || (A.f & an) !== 0 ? M.v : n(M);
    })
  );
}
function hn(e) {
  Gt === null && hi(), Ot(() => {
    const t = Qt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Qc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Qc);
function Zc(e) {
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
async function En(e, t = {}) {
  const r = await fetch(e + Zc(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function nr(e, t) {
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
function so(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const yt = {
  // --- reads
  photos: (e) => En("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => En("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => En("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => En("/api/triage/counts", { ...so(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => En("/api/triage/files"),
  screen: (e, t = {}) => En("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => En("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => En("/api/triage/page", { ...so(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => En("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => nr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => nr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => nr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => nr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => nr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => nr("/api/reveal", { id: e }),
  revealOrigin: (e) => nr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => En("/api/triage/rebuild")
};
function $c() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function eu(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const oo = ["B", "KB", "MB", "GB", "TB"];
function Ut(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < oo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${oo[r]}`;
}
function We(e) {
  return (Number(e) || 0).toLocaleString();
}
function $r(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function Fn(e, t) {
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
const lo = 2e3, ln = {
  status: () => Fn(""),
  drives: () => Fn("/drives"),
  shots: () => Fn("/shots"),
  pick: () => Fn("/pick", {}),
  scan: (e) => Fn("/scan", e === void 0 ? {} : { source: e }),
  add: () => Fn("/add", {}),
  stop: () => Fn("/stop", {}),
  drop: () => Fn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += lo)
      await Fn("/choose", { [e]: t.slice(r, r + lo) });
  }
}, kl = (e) => `/api/import/t/${e.s}.webp`, io = (e) => `/api/import/p/${e.s}.webp`, tu = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ra = (e) => tu[e.hint], Sl = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", vs = (e) => e ? $r(e) : "No reliable date";
function nu(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const sr = (e, t, r = t + "s") => `${We(e)} ${e === 1 ? t : r}`, hs = (e, t) => [e && sr(e, "photo"), t && sr(t, "video")].filter(Boolean).join(" and ");
var kr = /* @__PURE__ */ T('<li class="svelte-7wjaef"> </li>'), ru = /* @__PURE__ */ T(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), au = /* @__PURE__ */ T(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), su = /* @__PURE__ */ T('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), ou = /* @__PURE__ */ T('<p class="why svelte-7wjaef"> </p>'), lu = /* @__PURE__ */ T('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), iu = /* @__PURE__ */ T('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function cu(e, t) {
  ft(t, !0);
  const r = /* @__PURE__ */ Y(() => t.batch.summary), a = /* @__PURE__ */ Y(() => hs(n(r).photos, n(r).videos)), s = /* @__PURE__ */ Y(() => Object.values(n(r).other).reduce((I, B) => I + B, 0)), o = /* @__PURE__ */ Y(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var l = iu(), i = d(l), c = d(i), u = v(i, 2), f = d(u);
  {
    var g = (I) => {
      var B = kr(), W = d(B);
      j((re) => E(W, `${re ?? ""} copied into the library and checked`), [() => Ut(n(r).bytes)]), x(I, B);
    };
    Q(f, (I) => {
      n(r).bytes && I(g);
    });
  }
  var p = v(f, 2);
  {
    var h = (I) => {
      var B = kr(), W = d(B);
      j((re) => E(W, `${re ?? ""} turned down, and remembered for next time`), [() => We(n(r).discarded)]), x(I, B);
    };
    Q(p, (I) => {
      n(r).discarded && I(h);
    });
  }
  var m = v(p, 2);
  {
    var y = (I) => {
      var B = kr(), W = d(B);
      j((re) => E(W, `${re ?? ""} already in the library`), [() => sr(n(r).library, "file was", "files were")]), x(I, B);
    };
    Q(m, (I) => {
      n(r).library && I(y);
    });
  }
  var _ = v(m, 2);
  {
    var b = (I) => {
      var B = kr(), W = d(B);
      j((re) => E(W, `${re ?? ""} you turned down before`), [() => sr(n(r).turned_down, "file", "files")]), x(I, B);
    };
    Q(_, (I) => {
      n(r).turned_down && I(b);
    });
  }
  var M = v(_, 2);
  {
    var A = (I) => {
      var B = kr(), W = d(B);
      j((re) => E(W, `${re ?? ""} of another here`), [
        () => sr(n(r).repeats, "file was a repeat", "files were repeats")
      ]), x(I, B);
    };
    Q(M, (I) => {
      n(r).repeats && I(A);
    });
  }
  var R = v(M, 2);
  {
    var N = (I) => {
      var B = kr(), W = d(B);
      j((re) => E(W, `${re ?? ""} (${n(o) ?? ""})`), [
        () => sr(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), x(I, B);
    };
    Q(R, (I) => {
      n(s) && I(N);
    });
  }
  var G = v(u, 2);
  {
    var Z = (I) => {
      var B = ru(), W = v(d(B), 2), re = d(W);
      j(() => E(re, t.batch.source)), x(I, B);
    }, ae = (I) => {
      var B = au(), W = v(d(B), 2), re = d(W);
      j(() => E(re, t.batch.source)), x(I, B);
    }, L = (I) => {
      var B = lu(), W = Be(B), re = v(d(W)), he = v(re), pe = d(he), xe = v(he), de = v(W, 2), P = d(de);
      et(P, 17, () => n(r).problems, (J) => J.name + J.why, (J, ue) => {
        var q = su(), ie = d(q), Te = d(ie), Ae = v(ie, 2), ve = d(Ae);
        j(() => {
          E(Te, n(ue).name), E(ve, n(ue).why);
        }), x(J, q);
      });
      var U = v(P, 2);
      {
        var K = (J) => {
          var ue = ou(), q = d(ue);
          j((ie) => E(q, `and ${ie ?? ""} more`), [
            () => We(n(r).problem_count - n(r).problems.length)
          ]), x(J, ue);
        };
        Q(U, (J) => {
          n(r).problem_count > n(r).problems.length && J(K);
        });
      }
      j(
        (J) => {
          E(re, ` ${J ?? ""} in `), E(pe, t.batch.source), E(xe, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => sr(n(r).problem_count, "file")]
      ), x(I, B);
    };
    Q(G, (I) => {
      n(r).complete ? I(Z) : n(r).checked ? I(L, -1) : I(ae, 1);
    });
  }
  var C = v(G, 2), F = d(C), D = v(F, 2);
  j(() => E(c, n(a) ? `${n(a)} added` : "Nothing new was added")), ee("click", F, function(...I) {
    t.onread?.apply(this, I);
  }), ee("click", D, function(...I) {
    t.onread?.apply(this, I);
  }), x(e, l), vt();
}
bt(["click"]);
const ps = "http://www.w3.org/2000/svg", or = {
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
}, Bn = {
  ...or,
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
  tallyHeight: 42,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, uu = [
  { dark: "tint", light: "tintLight", base: or },
  { dark: "sheet", light: "sheetLight", base: Bn },
  { dark: "control", light: "controlLight", base: Bn },
  { dark: "ink", light: "inkLight", base: Bn },
  { dark: "tally", light: "tallyLight", base: Bn },
  { dark: "tallyInk", light: "tallyInkLight", base: Bn }
], gs = /* @__PURE__ */ new Set();
let _n = { ...Bn };
function du() {
  return _n;
}
function Ya(e) {
  _n = hu(e), Os();
  for (const t of gs) t(_n);
  return _n;
}
function fu(e) {
  return gs.add(e), () => gs.delete(e);
}
function Jr(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function vu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: qt(Jr(e.r, t.r), 0, 255),
    g: qt(Jr(e.g, t.g), 0, 255),
    b: qt(Jr(e.b, t.b), 0, 255),
    a: qt(Jr(e.a, t.a), 0, 1)
  };
}
function hu(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Bn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = vu(t[a], s) : r[a] = Jr(t[a], s);
  return r;
}
function sn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${St(a, 3)})`;
}
function St(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function co(e, t) {
  const r = 0.4 + qt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - qt(t, 0, 100) / 100) };
}
function uo(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? qt(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qt(o ** (0.1 + qt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const pu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function gu(e, t, r) {
  const a = qt(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, f = [];
  for (let h = 0; h <= u; h++) {
    const m = h / u * (Math.PI / 2);
    f.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const g = [], p = (h, m, y, _) => {
    let b = Math.atan2(h, -m);
    b < 0 && (b += Math.PI * 2);
    let M = Math.atan2(_, y);
    M < 0 && (M += Math.PI * 2);
    const A = St(uo(M, r), 3);
    g.push(`rgba(255, 255, 255, ${A}) ${St(b / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -o, 0, 1);
  for (const [h, m, y] of pu)
    for (let _ = 0; _ <= u; _++) {
      const [b, M] = f[y ? u - _ : _];
      p(h * (i + b), m * (c + M), h * b ** (a - 1), -m * M ** (a - 1));
    }
  return g.push(`rgba(255, 255, 255, ${St(uo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function Os() {
  const e = _n, t = document.documentElement.style, r = co(e.refFresnelRange, e.refFresnelHardness), a = co(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${St(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${St(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", sn(e.tint)), t.setProperty("--glass-tint-light", sn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", sn(e.sheet)), t.setProperty("--glass-tint-sheet-light", sn(e.sheetLight)), t.setProperty("--glass-ctl-dark", sn(e.control)), t.setProperty("--glass-ctl-light", sn(e.controlLight)), t.setProperty("--glass-text-dark", sn(e.ink)), t.setProperty("--glass-text-light", sn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", sn(e.tally)), t.setProperty("--glass-tint-tally-light", sn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", sn(e.tallyInk)), t.setProperty("--glass-text-tally-light", sn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${St(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${St(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${St(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${St(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${St(e.shadowX)}px ${St(-e.shadowY)}px ${St(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(St(qt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${St(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(St(Math.log2(qt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${St(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${St(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${St(qt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${St(a.width)}px`), t.setProperty("--glass-glare-blur", `${St(a.blur)}px`);
}
function qt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function _u(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), f = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + f - s;
}
function bu(e, t, r) {
  const a = e / 2, s = t / 2, o = qt(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (p, h) => _u(p - a, h - s, a, s, l, o), f = 256, g = new Float32Array(f + 1);
  for (let p = 0; p <= f; p++) {
    const h = 1 - p / f, m = Math.asin(qt(h * h, 0, 1)), y = Math.asin(qt(Math.sin(m) / c, 0, 1));
    g[p] = Math.tan(m - y) * i;
  }
  return (p, h) => {
    const m = -u(p, h);
    if (m < 0 || m >= i) return null;
    const y = g[Math.round(m / i * f)];
    if (y === 0) return null;
    const _ = 0.75, b = u(p + _, h) - u(p - _, h), M = u(p, h + _) - u(p, h - _), A = Math.hypot(b, M);
    if (A === 0) return null;
    const R = -y / A;
    return { dx: b * R, dy: M * R };
  };
}
function mu(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d", { willReadFrequently: !0 }), o = s.createImageData(e, t), l = o.data, i = e * t, c = new Float32Array(i), u = new Float32Array(i);
  let f = 0;
  for (let p = 0; p < t; p++)
    for (let h = 0; h < e; h++) {
      const m = r(h + 0.5, p + 0.5);
      if (!m) continue;
      const y = p * e + h;
      c[y] = m.dx, u[y] = m.dy;
      const _ = Math.hypot(m.dx, m.dy);
      _ > f && (f = _);
    }
  const g = f > 0 ? 127 / f : 0;
  for (let p = 0; p < i; p++) {
    const h = p * 4;
    l[h] = 128 + qt(Math.round(c[p] * g), -127, 127), l[h + 1] = 128 + qt(Math.round(u[p] * g), -127, 127), l[h + 2] = 128, l[h + 3] = 255;
  }
  return s.putImageData(o, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const Ka = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Wa(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${St(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Yr = null, wu = 0;
function yu() {
  if (Yr) return Yr;
  const e = document.createElementNS(ps, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Yr = document.createElementNS(ps, "defs"), e.appendChild(Yr), document.body.appendChild(e), Yr;
}
function kn(e) {
  const t = `glass-refract-${++wu}`, r = document.createElementNS(ps, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), yu().appendChild(r);
  let a = 0, s = 0, o = 0, l = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, u = "";
  function f() {
    e.style.setProperty("--glass-pre", _n.blurEdge ? "" : u), e.style.setProperty("--glass-post", _n.blurEdge ? u : "");
  }
  function g() {
    const b = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return b.endsWith("px") ? { ..._n, shapeRadius: Number.parseFloat(b) } : _n;
  }
  function p() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", gu(a, s, g()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const b = g(), M = mu(a, s, bu(a, s, b)), A = b.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${M.url}" result="map"/>` + Wa(M.scale * (1 + A), Ka[0], "r") + Wa(M.scale, Ka[1], "g") + Wa(M.scale * (1 - A), Ka[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++o}`, u = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (u = "", f()), c = i.map((R) => _n[R]).join(" ");
  }
  function m() {
    l || (l = requestAnimationFrame(() => {
      l = 0, h();
    }));
  }
  const y = new ResizeObserver(([b]) => {
    const M = b.borderBoxSize?.[0], A = M ? { w: Math.round(M.inlineSize), h: Math.round(M.blockSize) } : { w: Math.round(b.contentRect.width), h: Math.round(b.contentRect.height) };
    A.w === a && A.h === s || (a = A.w, s = A.h, p(), m());
  });
  y.observe(e);
  const _ = fu(() => {
    p(), i.map((b) => _n[b]).join(" ") !== c ? m() : f();
  });
  return {
    destroy() {
      l && cancelAnimationFrame(l), _(), y.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const xu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function El(e) {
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
  const o = Kr(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = xu[e.key] ?? [];
    if (!c) return;
    const f = t.closest("[data-row]");
    if (f && c === "x") i = Kr(f)[Kr(f).indexOf(t) + u];
    else if (f) {
      const g = Kr(f);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...r.querySelectorAll("[data-col]")], p = g[g.indexOf(s) + u], h = p ? Kr(p) : [];
      i = h.find((m) => m.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function Kr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Pa(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var ku = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Su = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Tl(e, t) {
  ft(t, !0);
  let r = oe(t, "items", 19, () => []), a = oe(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Ot(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), hn(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function i(f) {
    a()(), f.run();
  }
  var c = Su();
  Wt("pointerdown", Zt, (f) => n(s) && !n(s).contains(f.target) && a()()), Wt("scroll", Zt, () => a()()), Wt("blur", Zt, () => a()()), Wt("keydown", Zt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let u;
  et(c, 21, r, (f) => f.label, (f, g) => {
    var p = ku(), h = d(p), m = d(h);
    j(() => E(m, n(g).label)), ee("click", p, () => i(n(g))), x(f, p);
  }), Nn(c, (f) => w(s, f), () => n(s)), xn(c, (f) => kn?.(f)), j(() => u = Rt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), ee("keydown", c, function(...f) {
    El?.apply(this, f);
  }), ee("contextmenu", c, (f) => f.preventDefault()), Aa(1, c, () => Pa, () => ({ duration: 140 })), Aa(2, c, () => Pa, () => ({ duration: 90 })), x(e, c), vt();
}
bt(["keydown", "contextmenu", "click"]);
var Eu = /* @__PURE__ */ T('<button class="menu">Back</button>'), Tu = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Ga(e, t) {
  ft(t, !0);
  let r = oe(t, "back", 3, !0), a = /* @__PURE__ */ $(void 0);
  Ot(() => n(a).showModal());
  var s = Tu(), o = d(s), l = d(o), i = v(o, 2);
  Rs(i, () => t.children);
  var c = v(i, 2), u = d(c);
  {
    var f = (h) => {
      var m = Eu();
      ee("click", m, function(...y) {
        t.onno?.apply(this, y);
      }), x(h, m);
    };
    Q(u, (h) => {
      r() && h(f);
    });
  }
  var g = v(u, 2), p = d(g);
  xn(s, (h) => kn?.(h)), Nn(s, (h) => w(a, h), () => n(a)), j(() => {
    E(l, t.title), E(p, t.yes);
  }), Wt("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), ee("keydown", s, (h) => h.stopPropagation()), ee("click", g, function(...h) {
    t.onyes?.apply(this, h);
  }), x(e, s), vt();
}
bt(["keydown", "click"]);
const rr = 236, Mu = 300, Ca = 6, Tr = 8, Ml = 12, Au = 38, fo = 58, Al = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Ru(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Sl(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Pu(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = vo(r, s, a, t)), s = [];
  }, l = Ru(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((f) => f.day === i), u = c.flatMap((f) => f.items.flatMap((g) => g.index ?? []));
    r.push({ day: i, top: a, height: fo, indices: u }), a += fo;
    for (const f of c) {
      const g = { unit: f, items: f.items, first: !0 };
      if (Mr([g], t) < rr * 0.8) {
        o();
        let m = [], y = !0;
        for (const _ of f.items)
          m.push(_), Mr([{ unit: f, items: m }], t) <= rr && (a = vo(r, [{ unit: f, items: m, first: y }], a, t), m = [], y = !1);
        m.length && (s = [{ unit: f, items: m, first: y }]), o();
        continue;
      }
      const p = Mr(s, t), h = Mr([...s, g], t);
      s.length && h < rr && rr / h > p / rr && o(), s.push(g), Mr(s, t) <= rr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const cr = (e) => e.unit.items.length > 1;
function Rl(e, t) {
  return cr(e) || cr(t) ? Ml : Ca;
}
function Mr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Ca * (s.items.length - 1) + (cr(s) ? Tr * 2 : 0), o && (r -= Rl(e[o - 1], s));
    for (const l of s.items) a += Al(l);
  }), a ? r / a : 1 / 0;
}
function vo(e, t, r, a) {
  const s = Mr(t, a), o = s <= Mu ? s : rr, l = Math.round(o), i = t.some(cr), c = i ? t.some((h) => cr(h) && h.first) ? Au : Tr : 0, u = [], f = [];
  let g = 0;
  t.forEach((h, m) => {
    m && (g += Rl(t[m - 1], h));
    const y = Math.round(g);
    if (cr(h) && (g += Tr), h.items.forEach((_, b) => {
      b && (g += Ca);
      const M = Math.round(g);
      g += Al(_) * o, u.push({ index: _.index, twin: _.twin, x: M, y: c, w: Math.round(g) - M, h: l });
    }), cr(h)) {
      g += Tr;
      const { g: _, size: b } = h.unit;
      f.push({ g: _, size: b, x: y, w: Math.round(g) - y, h: c + l + Tr, label: h.first });
    }
  });
  const p = c + l + (i ? Tr : 0);
  return e.push({ top: r, height: p, tiles: u, panels: f }), r + p + (i ? Ml : Ca);
}
function Cu(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function ho(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const _s = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Pl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const po = (e, t, r) => {
  const a = Pl(t);
  return t.filter((s) => _s[e].has(s, a, r));
};
function Ou(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Cl(e) {
  try {
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, g = a >> 15, p = Math.max(3, g ? c ? 5 : 7 : a & 7), h = Math.max(3, g ? a & 7 : c ? 5 : 7);
    let m = c ? 6 : 5, y = 0;
    const _ = (D, I, B) => {
      const W = [];
      for (let re = 0; re < I; re++)
        for (let he = re ? 0 : 1; he * I < D * (I - re); he++) {
          const pe = t[m + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          W.push((pe / 7.5 - 1) * B);
        }
      return W;
    }, b = _(p, h, i), M = _(3, 3, u * 1.25), A = _(3, 3, f * 1.25), R = p / h, N = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), G = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), Z = document.createElement("canvas");
    Z.width = N, Z.height = G;
    const ae = Z.getContext("2d", { willReadFrequently: !0 }), L = ae.createImageData(N, G), C = [], F = [];
    for (let D = 0, I = 0; D < G; D++)
      for (let B = 0; B < N; B++, I += 4) {
        let W = s, re = o, he = l;
        for (let P = 0; P < p; P++) C[P] = Math.cos(Math.PI / N * (B + 0.5) * P);
        for (let P = 0; P < h; P++) F[P] = Math.cos(Math.PI / G * (D + 0.5) * P);
        for (let P = 0, U = 0; P < h; P++)
          for (let K = P ? 0 : 1; K * h < p * (h - P); K++, U++)
            W += b[U] * C[K] * F[P] * 2;
        for (let P = 0, U = 0; P < 3; P++)
          for (let K = P ? 0 : 1; K < 3 - P; K++, U++) {
            const J = C[K] * F[P] * 2;
            re += M[U] * J, he += A[U] * J;
          }
        const pe = W - 2 / 3 * re, xe = (3 * W - pe + he) / 2, de = xe - he;
        L.data[I] = Math.max(0, Math.min(255, Math.round(255 * xe))), L.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * de))), L.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * pe))), L.data[I + 3] = 255;
      }
    return ae.putImageData(L, 0, 0), Z.toDataURL();
  } catch {
    return null;
  }
}
var Lu = /* @__PURE__ */ T("<span> </span>"), Nu = /* @__PURE__ */ T('<span class="gone svelte-1q5l86f"> </span>'), ju = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function Iu(e, t) {
  ft(t, !0);
  const r = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    Ra(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = ju();
  let s, o;
  var l = d(a), i = d(l), c = v(l, 2);
  et(c, 20, () => n(r), (h) => h, (h, m) => {
    var y = Lu();
    let _;
    var b = d(y);
    j(
      (M) => {
        _ = je(y, 1, "svelte-1q5l86f", null, _, M), E(b, m);
      },
      [
        () => ({ best: m === "Best", hint: m === Ra(t.shot) })
      ]
    ), x(h, y);
  });
  var u = v(c, 2);
  {
    var f = (h) => {
      var m = Nu(), y = d(m);
      j(() => E(y, t.shot.old ? "Turned down before" : "Discarded")), x(h, m);
    };
    Q(u, (h) => {
      t.kept || h(f);
    });
  }
  var g = v(u, 2), p = d(g);
  j(
    (h, m) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Ce(a, "data-shot", t.shot.s), o = Rt(a, "", o, h), Ce(l, "aria-label", t.shot.files[0]), Ce(i, "src", m), Ce(g, "title", t.kept ? "Discard (X)" : "Keep (K)"), E(p, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Cl(t.shot.th)})` : null
      }),
      () => kl(t.shot)
    ]
  ), ee("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), ee("click", l, function(...h) {
    t.onopen?.apply(this, h);
  }), ee("click", g, function(...h) {
    t.onflip?.apply(this, h);
  }), x(e, a), vt();
}
bt(["contextmenu", "click"]);
const Ol = "photos.theme", Ll = "dark";
function Nl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ll;
}
function Fu() {
  const e = localStorage.getItem(Ol), t = e === "dark" || e === "light" ? e : Ll;
  return document.documentElement.dataset.theme = t, t;
}
function jl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ol, e), e;
}
var zu = /* @__PURE__ */ _l('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Du = /* @__PURE__ */ _l('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), qu = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function bs(e, t) {
  ft(t, !0);
  let r = /* @__PURE__ */ $(lt(Nl()));
  const a = /* @__PURE__ */ Y(() => n(r) === "dark" ? "White background" : "Black background");
  var s = qu(), o = d(s), l = d(o);
  {
    var i = (u) => {
      var f = zu();
      x(u, f);
    }, c = (u) => {
      var f = Du();
      x(u, f);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    Ce(s, "title", n(a)), Ce(s, "aria-label", n(a));
  }), ee("click", s, () => w(r, jl(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), vt();
}
bt(["click"]);
var Bu = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), Hu = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Il(e, t) {
  ft(t, !0);
  let r = oe(t, "children", 3, void 0), a = oe(t, "wide", 3, !1), s = oe(t, "height", 15, 0);
  var o = Hu();
  let l;
  var i = d(o), c = d(i), u = d(c), f = v(c, 2), g = d(f);
  {
    var p = (_) => {
      var b = Cn(), M = Be(b);
      Rs(M, r), x(_, b);
    }, h = (_) => {
      var b = Bu();
      x(_, b);
    };
    Q(g, (_) => {
      r() ? _(p) : _(h, -1);
    });
  }
  var m = v(f, 2), y = d(m);
  bs(y, {}), xn(i, (_) => kn?.(_)), qr(() => ra(i, "clientHeight", s)), j(() => l = je(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), ee("click", u, () => location.assign("/")), x(e, o), vt();
}
bt(["click"]);
var Uu = /* @__PURE__ */ T("<span> </span>"), Yu = /* @__PURE__ */ T('<span class="tag hint svelte-nogjv9"> </span>'), Ku = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Wu = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Gu = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Xu = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Vu = /* @__PURE__ */ T('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Ju = /* @__PURE__ */ T('<link rel="preload" as="image"/>'), Qu = /* @__PURE__ */ T('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Zu(e, t) {
  ft(t, !0);
  const r = /* @__PURE__ */ Y(() => t.members[t.index]), a = /* @__PURE__ */ Y(() => t.members.map((ve, se) => ({ item: ve, at: se })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ Y(() => t.members[t.index + 1]);
  let o = /* @__PURE__ */ $(null);
  Ot(() => {
    t.index, n(o)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var l = Qu(), i = d(l), c = d(i), u = d(c), f = d(u), g = v(u, 2), p = d(g), h = v(c, 2);
  {
    var m = (ve) => {
      var se = Uu();
      let we;
      var Re = d(se);
      j(() => {
        we = je(se, 1, "tag svelte-nogjv9", null, we, { best: t.best }), E(Re, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), x(ve, se);
    };
    Q(h, (ve) => {
      t.groupSize > 1 && ve(m);
    });
  }
  var y = v(h, 2);
  {
    var _ = (ve) => {
      var se = Yu(), we = d(se);
      j((Re) => E(we, Re), [() => Ra(n(r))]), x(ve, se);
    }, b = /* @__PURE__ */ Y(() => Ra(n(r)));
    Q(y, (ve) => {
      n(b) && ve(_);
    });
  }
  var M = v(y, 4), A = d(M), R = v(M, 2), N = v(i, 2);
  let G;
  var Z = d(N), ae = v(Z, 2);
  let L;
  var C = d(ae);
  bl(C, () => n(r).s, (ve) => {
    var se = Ku();
    j((we) => Ce(se, "src", we), [() => io(n(r))]), x(ve, se);
  });
  var F = v(C, 2);
  {
    var D = (ve) => {
      var se = Wu();
      x(ve, se);
    };
    Q(F, (ve) => {
      n(r).twin && ve(D);
    });
  }
  var I = v(ae, 2);
  {
    var B = (ve) => {
      var se = Gu(), we = d(se), Re = v(we, 2), Ie = d(Re);
      j(
        ($e) => {
          Ce(we, "src", `/d/${n(r).twin.s ?? ""}.webp`), E(Ie, `Already in your library${$e ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${vs(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), x(ve, se);
    };
    Q(I, (ve) => {
      n(r).twin && ve(B);
    });
  }
  var W = v(I, 2), re = v(N, 2), he = d(re);
  et(he, 21, () => n(a), ({ item: ve, at: se }) => ve.s, (ve, se) => {
    let we = () => n(se).item, Re = () => n(se).at;
    var Ie = Xu();
    let $e;
    var Je = d(Ie);
    j(
      (ge) => {
        $e = je(Ie, 1, "small svelte-nogjv9", null, $e, {
          now: Re() === t.index,
          out: !t.kept[we().s],
          linked: Re() > 0 && t.members[Re() - 1].g === we().g
        }), Ce(Ie, "aria-label", we().files[0]), Ce(Je, "src", ge);
      },
      [() => kl(we())]
    ), ee("click", Ie, () => t.ongo(Re() - t.index)), x(ve, Ie);
  }), Nn(he, (ve) => w(o, ve), () => n(o));
  var pe = v(he, 2), xe = d(pe);
  let de;
  var P = d(xe), U = v(xe, 2), K = d(U), J = v(K), ue = d(J), q = v(U, 2);
  {
    var ie = (ve) => {
      var se = Vu();
      ee("click", se, function(...we) {
        t.onbest?.apply(this, we);
      }), x(ve, se);
    };
    Q(q, (ve) => {
      t.groupSize > 1 && ve(ie);
    });
  }
  var Te = v(re, 2);
  {
    var Ae = (ve) => {
      var se = Ju();
      j((we) => Ce(se, "href", we), [() => io(n(s))]), x(ve, se);
    };
    Q(Te, (ve) => {
      n(s) && ve(Ae);
    });
  }
  j(
    (ve, se, we, Re) => {
      Ce(l, "aria-label", n(r).files[0]), E(f, ve), E(p, `${se ?? ""}${we ?? ""} · ${Re ?? ""}`), E(A, `${t.index + 1} of ${t.members.length ?? ""}`), G = je(N, 1, "stage svelte-nogjv9", null, G, { pair: n(r).twin }), Z.disabled = t.index === 0, L = je(ae, 1, "svelte-nogjv9", null, L, { out: !t.kept[n(r).s] }), W.disabled = !n(s), de = je(xe, 1, "state svelte-nogjv9", null, de, { gone: !t.kept[n(r).s] }), E(P, t.kept[n(r).s] ? "Keeping" : "Discarded"), E(K, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), E(ue, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => vs(Sl(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => Ut(n(r).bytes)
    ]
  ), ee("click", R, function(...ve) {
    t.onclose?.apply(this, ve);
  }), ee("click", Z, () => t.ongo(-1)), ee("click", W, () => t.ongo(1)), ee("click", U, function(...ve) {
    t.onflip?.apply(this, ve);
  }), x(e, l), vt();
}
bt(["click"]);
var $u = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ed = /* @__PURE__ */ T('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), td = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"> </span> <!>', 1), nd = /* @__PURE__ */ T('<div class="panel svelte-1bn1j5r"><!></div>'), rd = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), ad = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), sd = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), od = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), ld = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), id = /* @__PURE__ */ T('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), cd = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), ud = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), dd = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), fd = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl>'), vd = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function hd(e, t) {
  ft(t, !0);
  let r = oe(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(lt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), f = /* @__PURE__ */ $(0), g = /* @__PURE__ */ $(
    !1
    // no ring until a key has been used
  ), p = /* @__PURE__ */ $(!1), h = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ $([]), y = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), _ = /* @__PURE__ */ $(0), b = /* @__PURE__ */ $(0), M = /* @__PURE__ */ $(800), A = /* @__PURE__ */ $(56);
  const R = /* @__PURE__ */ Y(() => Pl(n(s))), N = /* @__PURE__ */ Y(() => new Set([...n(R).values()].filter((O) => O.length > 1).map((O) => ho(O).s))), G = /* @__PURE__ */ Y(() => Pu(n(u), n(_))), Z = /* @__PURE__ */ Y(() => n(G).rows.filter((O) => O.top + O.height > n(b) - a && O.top < n(b) + n(M) + a)), ae = /* @__PURE__ */ Y(() => {
    const O = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const H of n(s))
      n(o)[H.s] ? (O.keeping += 1, O.bytes += H.bytes, H.k === "video" && (O.videos += 1)) : H.old || (O.discarding += 1);
    return O;
  }), L = /* @__PURE__ */ Y(() => hs(n(ae).keeping - n(ae).videos, n(ae).videos)), C = /* @__PURE__ */ Y(() => Object.keys(_s).map((O) => [O, po(O, n(s), n(o)).length]));
  async function F() {
    try {
      w(s, (await ln.shots()).shots), w(o, Object.fromEntries(n(s).map((O) => [O.s, O.keep])), !0), D(n(c)), w(l, !0);
    } catch (O) {
      w(i, O.message, !0);
    }
  }
  hn(F);
  function D(O) {
    w(c, O, !0), w(u, po(O, n(s), n(o))), w(f, 0), w(g, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function B(O) {
    for (const [H, le] of O) n(o)[H] = le;
    I = I.then(async () => {
      try {
        for (const H of [!0, !1]) {
          const le = O.filter((me) => me[1] === H).map((me) => me[0]);
          le.length && await ln.choose(H ? "keep" : "discard", le);
        }
        w(i, "");
      } catch (H) {
        await F(), w(i, `That was not saved. ${H.message}`);
      }
    });
  }
  function W(O) {
    const H = O.filter(([le, me]) => n(o)[le.s] !== me).map(([le, me]) => [le.s, me]);
    return H.length ? (w(m, [
      ...n(m),
      H.map(([le, me]) => [le, !me])
    ]), B(H), !0) : !1;
  }
  function re() {
    const O = n(m).at(-1);
    if (!O) return;
    w(m, n(m).slice(0, -1)), B(O);
    const H = n(u).findIndex((le) => le.s === O[0][0]);
    H >= 0 && de(H);
  }
  const he = (O, H) => W(n(R).get(O).map((le) => [le, H]));
  function pe(O) {
    const H = ho(n(R).get(O));
    W(n(R).get(O).map((le) => [le, le === H]));
  }
  function xe(O) {
    const H = [
      { label: "Open", run: () => w(p, !0) },
      {
        label: n(o)[O.s] ? "Discard" : "Keep",
        run: () => W([[O, !n(o)[O.s]]])
      }
    ];
    return n(R).get(O.g).length < 2 ? H : [
      ...H,
      {
        label: "Keep only the best alike",
        run: () => pe(O.g)
      },
      { label: "Keep all alike", run: () => he(O.g, !0) },
      { label: "Discard all alike", run: () => he(O.g, !1) }
    ];
  }
  async function de(O) {
    w(f, Math.min(Math.max(O, 0), n(u).length - 1), !0), w(g, !0), await Ma();
    const H = n(G).rows.find((me) => me.tiles?.some((Pe) => Pe.index === n(f)));
    if (!H) return;
    const le = n(A) + 30;
    H.top < scrollY ? scrollTo({ top: H.top - 12 }) : H.top + H.height + le > scrollY + innerHeight - 90 && scrollTo({ top: H.top + H.height + le - innerHeight + 90 });
  }
  function P(O) {
    if (n(h) || n(y) || !n(u).length || O.altKey || O.metaKey) return;
    const H = O.key.length === 1 ? O.key.toLowerCase() : O.key, le = n(u)[n(f)];
    if (O.ctrlKey) {
      if (H !== "z") return;
      re();
    } else if (H.startsWith("Arrow")) {
      if (n(p) && (H === "ArrowUp" || H === "ArrowDown")) return;
      !n(g) && !n(p) ? de(K()) : de(Cu(n(G).rows, n(f), H));
    } else if (H === "Enter" || H === " ") {
      if (O.target.closest?.("button, a") && !n(p)) return;
      w(p, !n(p)), w(g, !0);
    } else if (H === "Escape") w(p, !1);
    else if (H === "?") w(h, "keys");
    else if (H === "u") re();
    else if (H === "a") he(le.g, !0);
    else if (H === "b") pe(le.g);
    else if (H === "k") W([[le, !0]]);
    else if ((H === "x" || H === "Delete") && O.shiftKey) he(le.g, !1);
    else if (H === "x" || H === "Delete") {
      const me = n(o)[le.s];
      W([[le, !me]]), me && n(p) && de(n(f) + 1);
    } else return;
    O.preventDefault();
  }
  function U(O) {
    const H = O.filter((le) => n(u)[le].k === "video").length;
    return hs(O.length - H, H);
  }
  function K() {
    return n(G).rows.find((H) => H.tiles?.some((le) => le.index !== void 0) && H.top >= scrollY)?.tiles.find((H) => H.index !== void 0).index ?? 0;
  }
  const J = (O) => {
    const H = n(R).get(O.g).some((le) => le.twin);
    return O.size === 1 ? "Like one you have" : `${O.size} alike${H ? ", and like one you have" : ""}`;
  };
  var ue = vd();
  Wt("keydown", Zt, P);
  var q = Be(ue);
  Il(q, {
    wide: !0,
    get height() {
      return n(A);
    },
    set height(O) {
      w(A, O, !0);
    },
    children: (O, H) => {
      var le = Cn(), me = Be(le);
      et(me, 17, () => n(C), ([Pe, ze]) => Pe, (Pe, ze) => {
        var Fe = /* @__PURE__ */ Y(() => Cr(n(ze), 2));
        let X = () => n(Fe)[0], ce = () => n(Fe)[1];
        var ke = Cn(), Se = Be(ke);
        {
          var Oe = (ye) => {
            var Ne = $u();
            let ot;
            var ct = d(Ne), nt = v(ct), Ke = d(nt);
            j(
              (rt) => {
                ot = je(Ne, 1, "menu", null, ot, { on: n(c) === X() }), E(ct, `${_s[X()].label ?? ""} `), E(Ke, rt);
              },
              [() => We(ce())]
            ), ee("click", Ne, () => D(X())), x(ye, Ne);
          };
          Q(Se, (ye) => {
            (ce() || X() === "all" || X() === n(c)) && ye(Oe);
          });
        }
        x(Pe, ke);
      }), x(O, le);
    },
    $$slots: { default: !0 }
  });
  var ie = v(q, 2);
  let Te;
  var Ae = d(ie);
  let ve;
  et(Ae, 21, () => n(Z), (O) => O.top, (O, H) => {
    var le = Cn(), me = Be(le);
    {
      var Pe = (Fe) => {
        var X = ad();
        let ce;
        var ke = d(X);
        et(ke, 17, () => n(H).panels, (Oe) => Oe.x, (Oe, ye) => {
          var Ne = nd();
          let ot;
          var ct = d(Ne);
          {
            var nt = (Ke) => {
              var rt = td(), pt = Be(rt), Xt = d(pt), kt = v(pt, 2);
              {
                var _t = (It) => {
                  var k = ed(), z = Be(k), V = v(z, 2), te = v(V, 2);
                  ee("click", z, () => pe(n(ye).g)), ee("click", V, () => he(n(ye).g, !0)), ee("click", te, () => he(n(ye).g, !1)), x(It, k);
                };
                Q(kt, (It) => {
                  n(ye).size > 1 && It(_t);
                });
              }
              j((It) => E(Xt, It), [() => J(n(ye))]), x(Ke, rt);
            };
            Q(ct, (Ke) => {
              n(ye).label && Ke(nt);
            });
          }
          j(() => ot = Rt(Ne, "", ot, {
            left: `${n(ye).x ?? ""}px`,
            width: `${n(ye).w ?? ""}px`,
            height: `${n(ye).h ?? ""}px`
          })), x(Oe, Ne);
        });
        var Se = v(ke, 2);
        et(Se, 17, () => n(H).tiles, (Oe) => Oe.twin ? `twin ${Oe.x}` : n(u)[Oe.index].s, (Oe, ye) => {
          var Ne = Cn(), ot = Be(Ne);
          {
            var ct = (Ke) => {
              var rt = rd();
              let pt;
              var Xt = d(rt);
              j(() => {
                pt = Rt(rt, "", pt, {
                  left: `${n(ye).x ?? ""}px`,
                  top: `${n(ye).y ?? ""}px`,
                  width: `${n(ye).w ?? ""}px`,
                  height: `${n(ye).h ?? ""}px`
                }), Ce(Xt, "src", `/t/${n(ye).twin.s ?? ""}.webp`);
              }), x(Ke, rt);
            }, nt = (Ke) => {
              const rt = /* @__PURE__ */ Y(() => n(u)[n(ye).index]);
              {
                let pt = /* @__PURE__ */ Y(() => n(N).has(n(rt).s)), Xt = /* @__PURE__ */ Y(() => n(g) && n(f) === n(ye).index);
                Iu(Ke, {
                  get shot() {
                    return n(rt);
                  },
                  get box() {
                    return n(ye);
                  },
                  get kept() {
                    return n(o)[n(rt).s];
                  },
                  get best() {
                    return n(pt);
                  },
                  get focused() {
                    return n(Xt);
                  },
                  onopen: () => {
                    w(f, n(ye).index, !0), w(p, !0);
                  },
                  onflip: () => W([[n(rt), !n(o)[n(rt).s]]]),
                  onmenu: (kt) => {
                    kt.preventDefault(), w(f, n(ye).index, !0), w(y, { x: kt.clientX, y: kt.clientY, shot: n(rt) });
                  }
                });
              }
            };
            Q(ot, (Ke) => {
              n(ye).twin ? Ke(ct) : Ke(nt, -1);
            });
          }
          x(Oe, Ne);
        }), j(() => ce = Rt(X, "", ce, {
          top: `${n(H).top ?? ""}px`,
          height: `${n(H).height ?? ""}px`
        })), x(Fe, X);
      }, ze = (Fe) => {
        var X = sd();
        let ce;
        var ke = d(X), Se = v(ke), Oe = d(Se);
        j(
          (ye, Ne) => {
            ce = Rt(X, "", ce, { top: `${n(H).top ?? ""}px` }), E(ke, `${ye ?? ""} `), E(Oe, Ne);
          },
          [
            () => vs(n(H).day),
            () => U(n(H).indices)
          ]
        ), x(Fe, X);
      };
      Q(me, (Fe) => {
        n(H).tiles ? Fe(Pe) : Fe(ze, -1);
      });
    }
    x(O, le);
  });
  var se = v(Ae, 2);
  {
    var we = (O) => {
      var H = od(), le = d(H);
      j(() => E(le, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(O, H);
    };
    Q(se, (O) => {
      n(l) && !n(u).length && O(we);
    });
  }
  var Re = v(ie, 2), Ie = d(Re);
  {
    var $e = (O) => {
      var H = ld(), le = d(H);
      j(() => E(le, n(i) || r())), x(O, H);
    };
    Q(Ie, (O) => {
      (n(i) || r()) && O($e);
    });
  }
  var Je = v(Ie, 2), ge = d(Je), Me = v(d(ge)), Qe = d(Me), Ue = v(Me, 4);
  let Ve;
  var Ge = d(Ue), Ze = v(ge, 2), it = v(Ze, 2), st = v(it, 2), ht = v(st, 2), gt = d(ht);
  xn(Je, (O) => kn?.(O));
  var tt = v(Re, 2);
  {
    var Tt = (O) => {
      {
        let H = /* @__PURE__ */ Y(() => xe(n(y).shot));
        Tl(O, {
          get x() {
            return n(y).x;
          },
          get y() {
            return n(y).y;
          },
          get items() {
            return n(H);
          },
          onclose: () => w(y, null)
        });
      }
    };
    Q(tt, (O) => {
      n(y) && O(Tt);
    });
  }
  var xt = v(tt, 2);
  {
    var jt = (O) => {
      {
        let H = /* @__PURE__ */ Y(() => n(N).has(n(u)[n(f)].s)), le = /* @__PURE__ */ Y(() => n(R).get(n(u)[n(f)].g).length);
        Zu(O, {
          get members() {
            return n(u);
          },
          get index() {
            return n(f);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(H);
          },
          get groupSize() {
            return n(le);
          },
          ongo: (me) => de(n(f) + me),
          onflip: () => W([
            [
              n(u)[n(f)],
              !n(o)[n(u)[n(f)].s]
            ]
          ]),
          onbest: () => pe(n(u)[n(f)].g),
          onclose: () => w(p, !1)
        });
      }
    };
    Q(xt, (O) => {
      n(p) && n(u)[n(f)] && O(jt);
    });
  }
  var Mt = v(xt, 2);
  {
    var fe = (O) => {
      {
        let H = /* @__PURE__ */ Y(() => n(L) ? `Add ${n(L)}?` : "Finish without adding any?"), le = /* @__PURE__ */ Y(() => n(L) ? "Add to library" : "Finish");
        Ga(O, {
          get title() {
            return n(H);
          },
          get yes() {
            return n(le);
          },
          onno: () => w(h, ""),
          onyes: async () => {
            w(h, ""), await I, t.onadd();
          },
          children: (me, Pe) => {
            var ze = id(), Fe = d(ze);
            {
              var X = (ye) => {
                var Ne = Pn();
                j((ot) => E(Ne, `${ot ?? ""} will be copied into the library.`), [() => Ut(n(ae).bytes)]), x(ye, Ne);
              };
              Q(Fe, (ye) => {
                n(L) && ye(X);
              });
            }
            var ce = v(Fe, 2);
            {
              var ke = (ye) => {
                var Ne = Pn();
                j((ot) => E(Ne, `The ${ot ?? ""} discarded will be remembered as turned down.`), [() => We(n(ae).discarding)]), x(ye, Ne);
              };
              Q(ce, (ye) => {
                n(ae).discarding && ye(ke);
              });
            }
            var Se = v(ce, 2), Oe = d(Se);
            j(() => E(Oe, t.batch.source)), x(me, ze);
          },
          $$slots: { default: !0 }
        });
      }
    }, Le = (O) => {
      Ga(O, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => w(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (H, le) => {
          var me = cd();
          x(H, me);
        },
        $$slots: { default: !0 }
      });
    }, De = (O) => {
      Ga(O, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => w(h, ""),
        onyes: () => w(h, ""),
        children: (H, le) => {
          var me = fd();
          et(
            me,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([Pe, ze]) => Pe,
            (Pe, ze) => {
              var Fe = /* @__PURE__ */ Y(() => Cr(ze, 2));
              let X = () => n(Fe)[0], ce = () => n(Fe)[1];
              var ke = dd(), Se = Be(ke);
              et(Se, 20, () => X().split(" "), (Ne) => Ne, (Ne, ot) => {
                var ct = ud(), nt = d(ct);
                j(() => E(nt, ot)), x(Ne, ct);
              });
              var Oe = v(Se, 2), ye = d(Oe);
              j(() => E(ye, ce())), x(Pe, ke);
            }
          ), x(H, me);
        },
        $$slots: { default: !0 }
      });
    };
    Q(Mt, (O) => {
      n(h) === "add" ? O(fe) : n(h) === "cancel" ? O(Le, 1) : n(h) === "keys" && O(De, 2);
    });
  }
  j(
    (O, H) => {
      Te = Rt(ie, "", Te, { "padding-top": `${n(A) + 30}px` }), ve = Rt(Ae, "", ve, { height: `${n(G).height ?? ""}px` }), E(Qe, O), Ve = je(Ue, 1, "svelte-1bn1j5r", null, Ve, { some: n(ae).discarding }), E(Ge, H), Ze.disabled = !n(m).length, ht.disabled = !n(l), E(gt, n(L) ? `Add ${n(L)}` : "Finish");
    },
    [
      () => We(n(ae).keeping),
      () => We(n(ae).discarding)
    ]
  ), Jc("y", () => n(b), (O) => w(b, O, !0)), xl("innerHeight", (O) => w(M, O, !0)), ra(Ae, "clientWidth", (O) => w(_, O)), ee("click", Ze, re), ee("click", it, () => w(h, "keys")), ee("click", st, () => w(h, "cancel")), ee("click", ht, () => w(h, "add")), x(e, ue), vt();
}
bt(["click"]);
var pd = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), gd = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), _d = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), bd = /* @__PURE__ */ T(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function md(e, t) {
  ft(t, !0);
  let r = oe(t, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(lt([])), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $("");
  async function c() {
    w(s, (await ln.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  hn(() => {
    c();
    const N = setInterval(c, 4e3);
    return () => clearInterval(N);
  });
  async function u() {
    w(o, !0), w(i, "");
    try {
      w(a, (await ln.pick()).path ?? n(a), !0);
    } catch (N) {
      w(i, N.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function f(N) {
    w(l, !0), await t.onscan(N), w(l, !1);
  }
  var g = bd(), p = v(d(g), 4);
  et(
    p,
    17,
    () => n(s),
    (N) => N.path,
    (N, G) => {
      var Z = pd(), ae = v(d(Z), 2), L = d(ae), C = v(L), F = d(C), D = v(ae, 2), I = d(D);
      j(
        (B) => {
          Z.disabled = n(l), E(L, `${(n(G).label || "Card") ?? ""} `), E(F, n(G).path), E(I, `${B ?? ""} on it`);
        },
        [() => Ut(n(G).used)]
      ), ee("click", Z, () => f(n(G).path)), x(N, Z);
    },
    (N) => {
      var G = gd();
      x(N, G);
    }
  );
  var h = v(p, 2), m = d(h);
  Wi(m);
  var y = v(m, 2), _ = d(y), b = v(y, 2), M = d(b), A = v(h, 2);
  {
    var R = (N) => {
      var G = _d(), Z = d(G);
      j(() => E(Z, n(i) || r())), x(N, G);
    };
    Q(A, (N) => {
      (n(i) || r()) && N(R);
    });
  }
  j(
    (N) => {
      y.disabled = n(o), E(_, n(o) ? "Choosing…" : "Browse…"), b.disabled = N, E(M, n(l) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(l)]
  ), Wt("submit", h, (N) => {
    N.preventDefault(), f(n(a));
  }), yl(m, () => n(a), (N) => w(a, N)), ee("click", y, u), x(e, g), vt();
}
bt(["click"]);
var wd = /* @__PURE__ */ T('<p class="source mono svelte-1p70u5a"> </p>'), yd = /* @__PURE__ */ T("<p>Cancelling…</p>"), xd = /* @__PURE__ */ T('<span class="figures svelte-1p70u5a"> </span>'), kd = /* @__PURE__ */ T('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), Sd = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), Ed = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Td = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Md = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), Ad = /* @__PURE__ */ T('<button class="svelte-1p70u5a">Cancel this import</button>'), Rd = /* @__PURE__ */ T('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), Pd = /* @__PURE__ */ T('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Cd = /* @__PURE__ */ T('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function Od(e, t) {
  ft(t, !0);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => t.batch?.progress ?? null), i = /* @__PURE__ */ Y(() => n(o).indexOf(n(l)?.step)), c = /* @__PURE__ */ Y(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (R) => n(c) ? Ut(R) : We(R), f = /* @__PURE__ */ Y(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null);
  var g = Cd(), p = d(g), h = d(p), m = d(h), y = v(h, 2);
  {
    var _ = (R) => {
      var N = wd(), G = d(N);
      j(() => E(G, t.batch.source)), x(R, N);
    };
    Q(y, (R) => {
      t.batch && R(_);
    });
  }
  var b = v(p, 2);
  {
    var M = (R) => {
      var N = yd();
      x(R, N);
    }, A = (R) => {
      var N = Pd(), G = Be(N);
      et(G, 22, () => n(o), (D) => D, (D, I, B) => {
        var W = Sd(), re = Be(W);
        let he;
        var pe = d(re), xe = d(pe), de = v(pe, 2), P = d(de), U = v(de, 2);
        {
          var K = (q) => {
            var ie = xd(), Te = d(ie);
            j((Ae, ve) => E(Te, `${Ae ?? ""} of ${ve ?? ""}`), [
              () => u(n(l).done),
              () => u(n(l).total)
            ]), x(q, ie);
          };
          Q(U, (q) => {
            n(B) === n(i) && n(l).total && q(K);
          });
        }
        var J = v(re, 2);
        {
          var ue = (q) => {
            var ie = kd(), Te = Be(ie);
            let Ae;
            var ve = d(Te);
            let se;
            var we = v(Te, 2), Re = d(we);
            j(
              (Ie) => {
                Ae = je(Te, 1, "track svelte-1p70u5a", null, Ae, { unknown: n(f) === null }), se = Rt(ve, "", se, { width: `${(n(f) ?? 0.3) * 100}%` }), E(Re, `${Ie ?? ""} `);
              },
              [() => nu(n(l).left)]
            ), x(q, ie);
          };
          Q(J, (q) => {
            n(B) === n(i) && t.running && q(ue);
          });
        }
        j(() => {
          he = je(re, 1, "svelte-1p70u5a", null, he, { done: n(B) < n(i), now: n(B) === n(i) }), E(xe, n(B) < n(i) ? "✓" : ""), E(P, r[I]);
        }), x(D, W);
      });
      var Z = v(G, 2);
      {
        var ae = (D) => {
          var I = Td(), B = d(I), W = d(B), re = d(W), he = v(W), pe = d(he), xe = v(B, 2);
          et(xe, 17, () => a, ([de, P]) => de, (de, P) => {
            var U = /* @__PURE__ */ Y(() => Cr(n(P), 2));
            let K = () => n(U)[0], J = () => n(U)[1];
            var ue = Cn(), q = Be(ue);
            {
              var ie = (Te) => {
                var Ae = Ed(), ve = d(Ae), se = d(ve), we = v(ve), Re = d(we);
                j(
                  (Ie) => {
                    je(Ae, 1, Bc(K()), "svelte-1p70u5a"), E(se, Ie), E(Re, J());
                  },
                  [() => We(t.batch.counts[K()] ?? 0)]
                ), x(Te, Ae);
              };
              Q(q, (Te) => {
                (t.batch.counts[K()] || K() === "new") && Te(ie);
              });
            }
            x(de, ue);
          }), j(
            (de, P) => {
              E(re, de), E(pe, `found, ${P ?? ""}`);
            },
            [
              () => We(t.batch.files),
              () => Ut(t.batch.bytes)
            ]
          ), x(D, I);
        };
        Q(Z, (D) => {
          t.batch && !n(s) && t.batch.files && D(ae);
        });
      }
      var L = v(Z, 2);
      {
        var C = (D) => {
          var I = Md(), B = v(d(I), 2);
          ee("click", B, function(...W) {
            t.onstop?.apply(this, W);
          }), x(D, I);
        }, F = (D) => {
          var I = Rd(), B = Be(I), W = d(B), re = v(B, 2), he = d(re), pe = v(he, 2);
          {
            var xe = (de) => {
              var P = Ad();
              ee("click", P, function(...U) {
                t.oncancel?.apply(this, U);
              }), x(de, P);
            };
            Q(pe, (de) => {
              n(s) || de(xe);
            });
          }
          j(() => E(W, t.error || "This was interrupted. Everything done so far is kept.")), ee("click", he, function(...de) {
            t.oncontinue?.apply(this, de);
          }), x(D, I);
        };
        Q(L, (D) => {
          t.running ? D(C) : D(F, -1);
        });
      }
      x(R, N);
    };
    Q(b, (R) => {
      t.running === "drop" ? R(M) : R(A, -1);
    });
  }
  j(() => E(m, n(s) ? "Adding your photos" : "Looking for new photos")), x(e, g), vt();
}
bt(["click"]);
var Ld = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Nd = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), jd = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Id(e, t) {
  ft(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(lt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), i = /* @__PURE__ */ Y(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      w(r, await ln.status(), !0), w(a, "");
    } catch (y) {
      w(a, y.message, !0);
    }
  }
  async function u(y) {
    try {
      await y(), await c();
    } catch (_) {
      await c(), w(a, _.message, !0);
    }
  }
  hn(() => {
    document.title = "Add photos";
    let y = 0;
    const _ = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), y = setTimeout(_, n(r)?.running ? 600 : 5e3);
    };
    return _(), () => clearTimeout(y);
  });
  function f() {
    w(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var g = Cn(), p = Be(g);
  {
    var h = (y) => {
      {
        let _ = /* @__PURE__ */ Y(() => n(r).error || n(a));
        hd(y, {
          get batch() {
            return n(l);
          },
          onadd: () => u(ln.add),
          oncancel: () => u(ln.drop),
          get error() {
            return n(_);
          }
        });
      }
    }, m = (y) => {
      var _ = jd(), b = Be(_);
      Il(b, {});
      var M = v(b, 2), A = d(M);
      {
        var R = (L) => {
          var C = Ld(), F = d(C);
          j(() => E(F, n(a) || "Loading…")), x(L, C);
        }, N = (L) => {
          var C = Nd();
          x(L, C);
        }, G = (L) => {
          {
            let C = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            md(L, {
              onscan: (F) => u(() => ln.scan(F)),
              get error() {
                return n(C);
              }
            });
          }
        }, Z = (L) => {
          cu(L, {
            get batch() {
              return n(l);
            },
            onread: f
          });
        }, ae = (L) => {
          {
            let C = /* @__PURE__ */ Y(() => n(i) === "start" ? null : n(l)), F = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            Od(L, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => u(ln.stop),
              oncontinue: () => u(() => n(i) === "adding" ? ln.add() : ln.scan()),
              oncancel: () => u(ln.drop)
            });
          }
        };
        Q(A, (L) => {
          n(r) === null ? L(R) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? L(G, 2) : n(i) === "done" && !n(r).running ? L(Z, 3) : L(ae, -1) : L(N, 1);
        });
      }
      x(y, _);
    };
    Q(p, (y) => {
      n(i) === "review" && !n(r).running ? y(h) : y(m, -1);
    });
  }
  x(e, g), vt();
}
const zr = "G:\\photos", go = [
  {
    id: 0,
    name: "no_image_content",
    title: "No image content",
    blurb: "Every exclude rule in the set, and what each one takes. Shown so that nothing is invisible — it starts as the nine categorical prefilter rules and grows as you work.",
    sheet: !1,
    rule: !1,
    heading: ["rule", "decision"],
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Container directories",
    blurb: "The biggest single win. node_modules, .git, site-packages, .venv, .cache, AppData, vendor, browser profiles — `home-chris arch backup` is 1,077,495 files and is the target.",
    heading: ["directory name", "directories"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Re-cost against current rules (~2-3 s)",
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every extension still kept, with count and bytes. .gif, .webp and .bmp resolve in one click each.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Dimensions",
    blurb: "The filter that actually kills the 54,899 .png. Nearly all UI and web assets die at a long edge of 512 or less.",
    heading: ["long edge", ""],
    // Bands are cumulative because that is what one `long_edge <= N` rule
    // means: picking <=512 takes <=256 and <=64 with it. Saying so on the row
    // is cheaper than a range predicate nobody asked for.
    note: "Bands are cumulative: <=512 includes <=256 and <=64.",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact-dimension clusters",
    blurb: "Screenshots pile up hard at your screen and phone resolutions. This is what separates 'these 4,000 are all 1920x1080' in one action.",
    heading: ["width x height", ""],
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "EXIF camera presence",
    blurb: "A sort, not a filter. Messaging apps strip EXIF, so the absence of a camera tag is not evidence of anything — use it to order the remainder for review, folder by folder.",
    rule: !1,
    heading: ["camera tag", ""],
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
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
    blurb: "The eight trees, then the second level. Accept lumix\\DCIM and usb f\\DCIM (189 GB, pure camera) wholesale; scrutinise the backup trees.",
    heading: ["folder", ""],
    drill: !0,
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${zr}\\${t}\\${e.key}` : `${zr}\\${e.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "The remainder, as a plain contact sheet. Nothing reaches the vault without having been seen at thumbnail scale at least once.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Directory tree",
    blurb: "What is left of the folder structure, expanded one level at a time. A folder only appears while it still holds something, so excluding one removes it from the tree — which is what makes this readable as a shrinking list of places still to decide. Biggest first, not alphabetical.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function Fl(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = zr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ls(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Fd(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function zd(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function zl(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && zd(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var Dd = /* @__PURE__ */ T('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), qd = /* @__PURE__ */ T('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Bd = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7">…</div>'), Hd = /* @__PURE__ */ T('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), Ud = /* @__PURE__ */ T('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Yd = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7"> </div>'), Kd = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Wd(e, t) {
  ft(t, !0);
  let r = oe(t, "counts", 3, null), a = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), o = oe(t, "stale", 3, !1), l = oe(t, "candidate", 3, null), i = oe(t, "busy", 3, !1);
  const c = /* @__PURE__ */ Y(() => r() && l() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var u = Kd(), f = d(u);
  let g;
  var p = v(d(f), 2);
  {
    var h = (L) => {
      var C = qd(), F = Be(C), D = d(F), I = d(D), B = v(D, 2), W = d(B), re = v(B, 4), he = d(re), pe = v(re, 2), xe = d(pe), de = v(F, 2);
      {
        var P = (U) => {
          var K = Dd(), J = v(d(K), 2), ue = d(J), q = v(J, 2), ie = d(q), Te = v(q, 4), Ae = d(Te), ve = v(Te, 2), se = d(ve), we = v(ve, 2), Re = d(we);
          j(
            (Ie, $e, Je, ge, Me) => {
              E(ue, `kept ${Ie ?? ""}`), E(ie, $e), E(Ae, `excluded ${Je ?? ""}`), E(se, ge), E(Re, `${n(c) >= 0 ? "+" : ""}${Me ?? ""} excluded`);
            },
            [
              () => We(r().candidate_kept_paths),
              () => Ut(r().candidate_kept_bytes),
              () => We(r().candidate_excluded_paths),
              () => Ut(r().candidate_excluded_bytes),
              () => We(n(c))
            ]
          ), x(U, K);
        };
        Q(de, (U) => {
          l() && U(P);
        });
      }
      j(
        (U, K, J, ue) => {
          E(I, `kept ${U ?? ""}`), E(W, K), E(he, `excluded ${J ?? ""}`), E(xe, ue);
        },
        [
          () => We(r().kept_paths),
          () => Ut(r().kept_bytes),
          () => We(r().excluded_paths),
          () => Ut(r().excluded_bytes)
        ]
      ), x(L, C);
    }, m = (L) => {
      var C = Bd();
      x(L, C);
    };
    Q(p, (L) => {
      r() ? L(h) : L(m, -1);
    });
  }
  var y = v(f, 2);
  let _;
  var b = d(y), M = v(d(b), 3), A = d(M), R = v(M, 2);
  {
    var N = (L) => {
      var C = Hd();
      x(L, C);
    };
    Q(R, (L) => {
      o() && a() && a() !== "loading" && L(N);
    });
  }
  var G = v(b, 2);
  {
    var Z = (L) => {
      var C = Ud(), F = Be(C);
      let D;
      var I = d(F), B = d(I), W = v(I, 2), re = d(W), he = v(W, 4), pe = d(he), xe = v(he, 2), de = d(xe), P = v(F, 2), U = d(P);
      j(
        (K, J, ue, q) => {
          D = je(F, 1, "line svelte-1vgp6n7", null, D, { outdated: o() }), E(B, `kept ${K ?? ""}`), E(re, J), E(pe, `excluded ${ue ?? ""}`), E(de, q), E(U, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => We(a().kept_files),
          () => Ut(a().kept_bytes),
          () => We(a().excluded_files),
          () => Ut(a().excluded_bytes)
        ]
      ), x(L, C);
    }, ae = (L) => {
      var C = Yd(), F = d(C);
      j(() => E(F, a() === "loading" ? "counting…" : "not counted yet")), x(L, C);
    };
    Q(G, (L) => {
      a() && a() !== "loading" ? L(Z) : L(ae, -1);
    });
  }
  j(() => {
    g = je(f, 1, "block svelte-1vgp6n7", null, g, { busy: i() }), _ = je(y, 1, "block svelte-1vgp6n7", null, _, { busy: a() === "loading" }), M.disabled = a() === "loading", E(A, a() === "loading" ? "counting…" : "recount");
  }), ee("click", M, function(...L) {
    t.onfiles?.apply(this, L);
  }), x(e, u), vt();
}
bt(["click"]);
let _o = "";
var Gd = /* @__PURE__ */ T('<span class="badge"> </span>'), Xd = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Vd = /* @__PURE__ */ T('<button class="link">Clear</button>'), Jd = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Qd = /* @__PURE__ */ T('<span class="n"> </span>'), Zd = /* @__PURE__ */ T('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), $d = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), ef = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), tf = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function nf(e, t) {
  ft(t, !0);
  let r = oe(t, "dimensions", 19, () => []), a = oe(t, "filters", 19, () => ({})), s = oe(t, "photos", 3, null), o = oe(t, "onfilter", 3, () => {
  }), l = oe(t, "onclear", 3, () => {
  });
  const i = 12;
  let c = /* @__PURE__ */ $(lt(_o)), u = /* @__PURE__ */ $("");
  const f = (C) => a()[C] ?? [], g = /* @__PURE__ */ Y(() => r().some((C) => f(C.name).length > 0)), p = /* @__PURE__ */ Y(() => r().find((C) => C.name === n(c)) ?? r().find((C) => f(C.name).length > 0) ?? r()[0]), h = /* @__PURE__ */ Y(() => n(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ Y(() => (n(p)?.options ?? []).filter((C) => n(h).every((F) => C.label.toLowerCase().includes(F))));
  function y(C) {
    w(c, _o = C, !0), w(u, "");
  }
  function _(C) {
    const F = f(n(p).name);
    o()(n(p).name, F.includes(C) ? F.filter((D) => D !== C) : [...F, C]);
  }
  var b = tf(), M = Be(b), A = d(M);
  et(A, 21, r, (C) => C.name, (C, F) => {
    const D = /* @__PURE__ */ Y(() => f(n(F).name).length);
    var I = Xd();
    let B;
    var W = d(I), re = d(W), he = v(W, 2);
    {
      var pe = (xe) => {
        var de = Gd(), P = d(de);
        j(() => E(P, n(D))), x(xe, de);
      };
      Q(he, (xe) => {
        n(D) && xe(pe);
      });
    }
    j(() => {
      B = je(I, 1, "item kind svelte-19tg5h7", null, B, { here: n(F) === n(p) }), Ce(I, "aria-selected", n(F) === n(p)), Ce(I, "data-current", n(F) === n(p)), E(re, n(F).title);
    }), ee("click", I, () => y(n(F).name)), x(C, I);
  });
  var R = v(A, 2);
  {
    var N = (C) => {
      var F = ef(), D = d(F), I = d(D), B = d(I), W = v(I, 2);
      {
        var re = (P) => {
          var U = Vd();
          ee("click", U, () => o()(n(p).name, [])), x(P, U);
        }, he = /* @__PURE__ */ Y(() => f(n(p).name).length);
        Q(W, (P) => {
          n(he) && P(re);
        });
      }
      var pe = v(D, 2);
      {
        var xe = (P) => {
          var U = Jd();
          j(() => Ce(U, "aria-label", `Search ${n(p).title ?? ""}`)), yl(U, () => n(u), (K) => w(u, K)), x(P, U);
        };
        Q(pe, (P) => {
          n(p).options.length > i && P(xe);
        });
      }
      var de = v(pe, 2);
      et(
        de,
        21,
        () => n(m),
        (P) => P.value,
        (P, U) => {
          const K = /* @__PURE__ */ Y(() => f(n(p).name).includes(n(U).value));
          var J = Zd();
          let ue;
          var q = v(d(J), 2), ie = d(q), Te = v(q, 2);
          {
            var Ae = (ve) => {
              var se = Qd(), we = d(se);
              j((Re) => E(we, Re), [() => We(n(U).count)]), x(ve, se);
            };
            Q(Te, (ve) => {
              n(U).count !== null && ve(Ae);
            });
          }
          j(() => {
            ue = je(J, 1, "item", null, ue, { on: n(K) }), Ce(J, "aria-checked", n(K)), Ce(J, "title", n(U).label), E(ie, n(U).label);
          }), ee("click", J, () => _(n(U).value)), x(P, J);
        },
        (P) => {
          var U = $d(), K = d(U);
          j(() => E(K, n(u) ? "No match" : "Nothing here")), x(P, U);
        }
      ), j(() => {
        Ce(F, "aria-label", n(p).title), E(B, n(p).title);
      }), x(C, F);
    };
    Q(R, (C) => {
      n(p) && C(N);
    });
  }
  var G = v(M, 2), Z = d(G), ae = d(Z), L = v(Z, 2);
  j(
    (C) => {
      E(ae, C), L.disabled = !n(g);
    },
    [
      () => s() === null ? "" : `${We(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), ee("click", L, () => l()()), x(e, b), vt();
}
bt(["click"]);
var rf = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Xa(e, t) {
  ft(t, !0);
  let r = oe(t, "left", 3, 0), a = /* @__PURE__ */ $(null);
  hn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = rf();
  let o;
  var l = d(s);
  Rs(l, () => t.children), Nn(s, (i) => w(a, i), () => n(a)), xn(s, (i) => kn?.(i)), j(() => {
    Ce(s, "aria-label", t.label), o = Rt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...i) {
    El?.apply(this, i);
  }), Aa(1, s, () => Pa, () => ({ duration: 180 })), Aa(2, s, () => Pa, () => ({ duration: 110 })), x(e, s), vt();
}
bt(["keydown"]);
const Dl = "photos.stack", Ns = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Va = { on: !0, look: Ns[0].value, level: null };
function af(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Va };
  }
  return t === null || typeof t != "object" ? { ...Va } : {
    on: t.on !== !1,
    look: Ns.some((r) => r.value === t.look) ? t.look : Va.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function sf() {
  return af(localStorage.getItem(Dl));
}
function bo({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Dl, JSON.stringify(a)), a;
}
function of(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function mo(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var lf = /* @__PURE__ */ T('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), cf = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), uf = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), df = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), ff = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), vf = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hf = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function pf(e, t) {
  ft(t, !0);
  let r = oe(t, "offered", 3, null), a = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), o = oe(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => r()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(A) {
    const R = { ...t.stacking, ...A };
    a().photos > 0 ? w(c, R, !0) : o()(R);
  }
  function f(A) {
    A !== n(i) && u({ level: A === r().default ? null : A });
  }
  var g = hf(), p = d(g), h = v(d(p), 2);
  let m;
  var y = v(p, 2);
  {
    var _ = (A) => {
      var R = ff(), N = Be(R), G = v(d(N), 2);
      et(G, 21, () => Ns, (F) => F.value, (F, D) => {
        var I = lf();
        let B;
        var W = d(I), re = v(W);
        j(() => {
          B = je(I, 1, "look svelte-qfl0n1", null, B, { on: t.stacking.look === n(D).value }), Ce(I, "aria-checked", t.stacking.look === n(D).value), je(W, 1, `mini ${n(D).value ?? ""}`, "svelte-qfl0n1"), E(re, ` ${n(D).label ?? ""}`);
        }), ee("click", I, () => o()({ ...t.stacking, look: n(D).value })), x(F, I);
      });
      var Z = v(N, 2);
      {
        var ae = (F) => {
          var D = uf(), I = v(d(D), 2);
          et(I, 21, () => n(l), (B) => B.value, (B, W) => {
            var re = cf();
            let he;
            var pe = d(re);
            j(() => {
              he = je(re, 1, "segment svelte-qfl0n1", null, he, { on: n(W).value === n(i) }), Ce(re, "aria-checked", n(W).value === n(i)), E(pe, n(W).label);
            }), ee("click", re, () => f(n(W).value)), x(B, re);
          }), x(F, D);
        };
        Q(Z, (F) => {
          n(l).length && F(ae);
        });
      }
      var L = v(Z, 2);
      {
        var C = (F) => {
          var D = df();
          x(F, D);
        };
        Q(L, (F) => {
          s() && F(C);
        });
      }
      x(A, R);
    };
    Q(y, (A) => {
      t.stacking.on && A(_);
    });
  }
  var b = v(y, 2);
  {
    var M = (A) => {
      var R = vf(), N = d(R), G = d(N), Z = v(N, 2), ae = d(Z), L = v(ae, 2);
      j(
        (C) => E(G, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => We(a().photos)]
      ), ee("click", ae, () => w(c, null)), ee("click", L, () => {
        const C = n(c);
        w(c, null), o()(C);
      }), x(A, R);
    };
    Q(b, (A) => {
      n(c) && A(M);
    });
  }
  j(() => {
    Ce(p, "aria-checked", t.stacking.on), m = je(h, 1, "switch svelte-qfl0n1", null, m, { on: t.stacking.on });
  }), ee("click", p, () => u({ on: !t.stacking.on })), x(e, g), vt();
}
bt(["click"]);
var gf = /* @__PURE__ */ T('<span class="badge"> </span>'), _f = /* @__PURE__ */ T("Filters<!>", 1), bf = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), mf = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), wf = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), yf = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), xf = /* @__PURE__ */ T('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), kf = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), Sf = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Ef = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Tf = /* @__PURE__ */ T('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), Mf = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), Af = /* @__PURE__ */ T('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), Rf = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Pf(e, t) {
  ft(t, !0);
  const r = (fe, Le = Mn, De) => {
    let O = /* @__PURE__ */ ys(() => ii(De?.(), !1));
    var H = bf();
    let le;
    var me = d(H);
    {
      var Pe = (X) => {
        var ce = Pn();
        j(() => E(ce, n(pe))), x(X, ce);
      }, ze = (X) => {
        var ce = _f(), ke = v(Be(ce));
        {
          var Se = (Oe) => {
            var ye = gf(), Ne = d(ye);
            j(() => E(Ne, n(xe))), x(Oe, ye);
          };
          Q(ke, (Oe) => {
            n(xe) && Oe(Se);
          });
        }
        x(X, ce);
      }, Fe = (X) => {
        var ce = Pn("Stacks");
        x(X, ce);
      };
      Q(me, (X) => {
        Le() === "sort" ? X(Pe) : Le() === "filters" ? X(ze, 1) : X(Fe, -1);
      });
    }
    j(() => {
      le = je(H, 1, "menu svelte-zne36e", null, le, { open: n(C) === Le(), on: n(O) }), Ce(H, "aria-expanded", n(C) === Le());
    }), ee("click", H, (X) => ue(Le(), X)), x(fe, H);
  };
  let a = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), o = oe(t, "sort", 3, "newest"), l = oe(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = oe(t, "total", 3, null), c = oe(t, "tiles", 3, null), u = oe(t, "stacked", 3, null), f = oe(t, "loading", 3, !1), g = oe(t, "day", 3, null), p = oe(t, "selecting", 3, !1), h = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = oe(t, "onfilter", 3, () => {
  }), y = oe(t, "onsort", 3, () => {
  }), _ = oe(t, "onstack", 3, () => {
  }), b = oe(t, "onclear", 3, () => {
  }), M = oe(t, "onday", 3, () => {
  }), A = oe(t, "onleaveday", 3, () => {
  }), R = oe(t, "onselecting", 3, () => {
  }), N = oe(t, "onshare", 3, () => {
  }), G = oe(t, "ondeselect", 3, () => {
  }), Z = oe(t, "onstackthese", 3, null), ae = oe(t, "fixing", 3, !1), L = oe(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), F = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(0), I = /* @__PURE__ */ $(null);
  const B = /* @__PURE__ */ Y(() => c() ?? i()), W = /* @__PURE__ */ Y(() => l().on ? u() ?? 0 : 0), re = /* @__PURE__ */ Y(() => (a()?.dimensions ?? []).filter((fe) => fe.options.length > 0 || s()[fe.name]?.length)), he = /* @__PURE__ */ Y(() => a()?.sorts ?? []), pe = /* @__PURE__ */ Y(() => n(he).find((fe) => fe.value === o())?.label ?? o()), xe = /* @__PURE__ */ Y(() => Object.values(s()).reduce((fe, Le) => fe + Le.length, 0)), de = /* @__PURE__ */ Y(() => n(re).flatMap((fe) => (s()[fe.name] ?? []).map((Le) => ({
    dimension: fe.name,
    value: Le,
    title: fe.title,
    label: fe.options.find((De) => De.value === Le)?.label ?? String(Le)
  }))));
  function P(fe) {
    m()(fe.dimension, s()[fe.dimension].filter((Le) => Le !== fe.value));
  }
  const U = { sort: 216, filters: 540, stacks: 304 }, K = /* @__PURE__ */ Y(() => Math.min(U[n(C)] ?? 0, n(D))), J = /* @__PURE__ */ Y(() => Math.max(0, Math.min((n(I)?.offsetLeft ?? 0) - 12, n(D) - n(K))));
  function ue(fe, Le) {
    w(I, Le.currentTarget, !0), w(C, n(C) === fe ? "" : fe, !0);
  }
  function q() {
    w(C, ""), n(I)?.focus({ preventScroll: !0 });
  }
  function ie(fe) {
    fe.key === "Escape" && n(C) && q();
  }
  function Te(fe) {
    n(C) && !fe.target.closest(".popover, [aria-haspopup]") && w(C, "");
  }
  function Ae(fe) {
    n(C) && !fe.target.closest(".popover, [aria-haspopup]") && w(C, "");
  }
  Ot(() => {
    g()?.day, w(C, "");
  }), hn(() => {
    const fe = new ResizeObserver(([Le]) => {
      const De = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", De + "px");
    });
    return fe.observe(n(F)), () => {
      fe.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ve = Rf();
  Wt("keydown", Zt, ie), Wt("pointerdown", Zt, Te), Wt("focusin", Zt, Ae);
  var se = Be(ve), we = d(se), Re = d(we);
  let Ie;
  var $e = d(Re), Je = d($e), ge = v($e, 2), Me = d(ge), Qe = v(ge, 2);
  {
    var Ue = (fe) => {
      var Le = mf(), De = v(Be(Le), 2), O = d(De), H = v(De, 2), le = d(H);
      j(
        (me) => {
          E(O, me), E(le, n(W) === 1 ? "stack" : "stacks");
        },
        [() => We(n(W))]
      ), x(fe, Le);
    };
    Q(Qe, (fe) => {
      n(W) && fe(Ue);
    });
  }
  xn(Re, (fe) => kn?.(fe));
  var Ve = v(we, 2), Ge = d(Ve);
  let Ze;
  var it = d(Ge);
  {
    var st = (fe) => {
      var Le = wf(), De = Be(Le), O = d(De), H = v(De, 2), le = d(H), me = v(le, 2), Pe = d(me), ze = v(me, 2), Fe = v(H, 2), X = d(Fe);
      r(X, () => "stacks", () => l().on);
      var ce = v(X, 2);
      bs(ce, {}), j(
        (ke, Se, Oe) => {
          Ce(le, "title", ke), le.disabled = !g().previous, E(Pe, Se), Ce(ze, "title", Oe), ze.disabled = !g().next;
        },
        [
          () => g().previous ? $r(g().previous) : "No earlier photos",
          () => $r(g().day),
          () => g().next ? $r(g().next) : "No later photos"
        ]
      ), ee("click", O, () => A()()), ee("click", le, () => M()(g().previous)), ee("click", ze, () => M()(g().next)), x(fe, Le);
    }, ht = (fe) => {
      var Le = kf(), De = Be(Le), O = d(De);
      r(O, () => "sort");
      var H = v(O, 2);
      r(H, () => "filters", () => n(xe) > 0);
      var le = v(H, 2);
      r(le, () => "stacks", () => l().on);
      var me = v(le, 2);
      let Pe;
      var ze = v(me, 2);
      {
        var Fe = (Oe) => {
          var ye = xf(), Ne = d(ye);
          et(Ne, 17, () => n(de), (ct) => ct.dimension + " " + ct.value, (ct, nt) => {
            var Ke = yf(), rt = d(Ke), pt = d(rt);
            j(() => {
              Ce(Ke, "title", `${n(nt).title ?? ""}: ${n(nt).label ?? ""}`), Ce(Ke, "aria-label", `Remove ${n(nt).title ?? ""}: ${n(nt).label ?? ""}`), E(pt, n(nt).label);
            }), ee("click", Ke, () => P(n(nt))), x(ct, Ke);
          });
          var ot = v(Ne, 2);
          ee("click", ot, () => b()()), x(Oe, ye);
        };
        Q(ze, (Oe) => {
          n(de).length && Oe(Fe);
        });
      }
      var X = v(De, 2), ce = d(X);
      bs(ce, {});
      var ke = v(ce, 2), Se = v(ke, 2);
      j(() => {
        Pe = je(me, 1, "menu svelte-zne36e", null, Pe, { on: p() }), Ce(me, "aria-checked", p());
      }), ee("click", me, () => R()(!p())), ee("click", ke, () => location.assign("/add")), ee("click", Se, () => L()()), x(fe, Le);
    };
    Q(it, (fe) => {
      g() ? fe(st) : fe(ht, -1);
    });
  }
  xn(Ge, (fe) => kn?.(fe));
  var gt = v(Ge, 2);
  {
    var tt = (fe) => {
      Xa(fe, {
        label: "Sort",
        get left() {
          return n(J);
        },
        get width() {
          return n(K);
        },
        children: (Le, De) => {
          var O = Ef();
          et(O, 21, () => n(he), (H) => H.value, (H, le) => {
            var me = Sf();
            let Pe;
            var ze = d(me), Fe = d(ze);
            j(() => {
              Pe = je(me, 1, "item", null, Pe, { on: n(le).value === o() }), Ce(me, "aria-checked", n(le).value === o()), Ce(me, "data-current", n(le).value === o()), E(Fe, n(le).label);
            }), ee("click", me, () => {
              y()(n(le).value), q();
            }), x(H, me);
          }), x(Le, O);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (fe) => {
      Xa(fe, {
        label: "Filters",
        get left() {
          return n(J);
        },
        get width() {
          return n(K);
        },
        children: (Le, De) => {
          nf(Le, {
            get dimensions() {
              return n(re);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(B);
            },
            get onfilter() {
              return m();
            },
            get onclear() {
              return b();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, xt = (fe) => {
      Xa(fe, {
        label: "Stacks",
        get left() {
          return n(J);
        },
        get width() {
          return n(K);
        },
        children: (Le, De) => {
          {
            let O = /* @__PURE__ */ Y(() => a()?.stacking), H = /* @__PURE__ */ Y(() => !f() && i() !== null && i() === c());
            pf(Le, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(O);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(H);
              },
              get onstack() {
                return _();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    Q(gt, (fe) => {
      n(C) === "sort" ? fe(tt) : n(C) === "filters" ? fe(Tt, 1) : n(C) === "stacks" && fe(xt, 2);
    });
  }
  Nn(se, (fe) => w(F, fe), () => n(F));
  var jt = v(se, 2);
  {
    var Mt = (fe) => {
      var Le = Af(), De = d(Le), O = d(De);
      {
        var H = (Se) => {
          var Oe = Tf(), ye = Be(Oe), Ne = d(ye), ot = v(ye, 2), ct = d(ot);
          j(
            (nt) => {
              E(Ne, nt), E(ct, h().stacks === 1 ? "stack" : "stacks");
            },
            [() => We(h().stacks)]
          ), x(Se, Oe);
        };
        Q(O, (Se) => {
          h().stacks && Se(H);
        });
      }
      var le = v(O, 2), me = d(le), Pe = v(le, 2), ze = d(Pe), Fe = v(De, 2);
      {
        var X = (Se) => {
          var Oe = Mf();
          j(() => Oe.disabled = ae()), ee("click", Oe, () => Z()()), x(Se, Oe);
        };
        Q(Fe, (Se) => {
          Z() && Se(X);
        });
      }
      var ce = v(Fe, 2), ke = v(ce, 2);
      xn(Le, (Se) => kn?.(Se)), j(
        (Se) => {
          E(me, Se), E(ze, h().photos === 1 ? "photo" : "photos");
        },
        [() => We(h().photos)]
      ), ee("click", ce, () => N()()), ee("click", ke, () => G()()), x(fe, Le);
    };
    Q(jt, (fe) => {
      h().photos && !g() && fe(Mt);
    });
  }
  j(
    (fe) => {
      Ie = je(Re, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: n(W) > 0, loading: f() }), Ce(Re, "aria-busy", f()), E(Je, fe), E(Me, n(B) === 1 ? "photo" : "photos"), Ze = je(Ge, 1, "glass lifts bar svelte-zne36e", null, Ze, { chipped: n(de).length > 0 });
    },
    [() => n(B) === null ? "…" : We(n(B))]
  ), ra(Ve, "clientWidth", (fe) => w(D, fe)), x(e, ve), vt();
}
bt(["click"]);
function Cf(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Of(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Lf(e) {
  return { action: "remove", photos: [e.s] };
}
function Nf(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function jf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const gn = 4, ea = 220, If = 340, js = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Ff = 3;
function ql(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (js[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function aa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function zf(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, f = 1 / 0;
    for (; i < e.length && (c += aa(e[i]), u += aa(e[i]) * ql(o, e[i]), i++, f = (r - gn * (i - l - 1) + u) / c, !(f <= ea)); )
      ;
    if (f > ea && !a) break;
    s(l, i, Math.round(f > If ? ea : f)), l = i;
  }
  return l;
}
function Is(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    const i = ql(a, t[l]), c = Math.round(aa(t[l]) * (e.height - i)), u = l === e.to - 1 && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + gn;
  }
  return s;
}
function Df(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function qf(e, t, r, a) {
  const { steps: s, lean: o } = js[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const f = 1 - 2 * i * l / r, g = (p) => ({ y: -p - a * (1 - f) / 2, s: f });
    return { rest: g(i), open: g(i + Ff * (u + 1) / t) };
  });
}
function Ja(e, t, r, a, s) {
  const o = ar(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Is(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function ar(e, t, r) {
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
var Bf = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt=""/>'), Hf = /* @__PURE__ */ T('<span class="is svelte-5g1i2z">Cover</span>'), Uf = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Yf = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), Kf = /* @__PURE__ */ T('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Wf = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Gf = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), Xf = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Vf(e, t) {
  ft(t, !0);
  let r = oe(t, "frames", 19, () => []), a = oe(t, "cover", 3, null), s = oe(t, "origin", 3, null), o = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), l = oe(t, "caption", 3, async () => null), i = oe(t, "onsameday", 3, null), c = oe(t, "name", 3, null), u = oe(t, "onfix", 3, () => {
  }), f = oe(t, "fixing", 3, !1), g = oe(t, "still", 3, !1), p = oe(t, "back", 3, !1), h = oe(t, "forward", 3, !1), m = oe(t, "onstep", 3, () => {
  }), y = oe(t, "onreveal", 3, () => {
  }), _ = oe(t, "onclose", 3, () => {
  }), b = /* @__PURE__ */ $(lt(document.documentElement.clientWidth)), M = /* @__PURE__ */ $(lt(document.documentElement.clientHeight));
  const A = 84, R = 44, N = /* @__PURE__ */ Y(() => n(b) < 640), G = /* @__PURE__ */ Y(() => n(N) ? 64 : 28), Z = /* @__PURE__ */ Y(() => n(N) ? 12 : 72), ae = /* @__PURE__ */ Y(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), L = /* @__PURE__ */ Y(() => r().findIndex((X) => X.id === a()));
  let C = /* @__PURE__ */ $(null), F = /* @__PURE__ */ $(lt(/* @__PURE__ */ new Set()));
  const D = 4, I = 25, B = { x: 0, y: 0, w: 0, h: 0 }, W = /* @__PURE__ */ Y(() => Math.max(0, n(b) - n(Z) * 2)), re = /* @__PURE__ */ Y(() => Math.max(0, n(M) - n(G) - A)), he = /* @__PURE__ */ Y(() => n(W) > 0 && n(re) > 0 ? P(r(), n(W), n(re)) : r().map(() => B));
  function pe(X, ce, ke) {
    const Se = [];
    let Oe = 0, ye = 0;
    for (let Ne = 0; Ne < X.length; Ne++)
      ye += aa(X[Ne]), ye * ke + gn * (Ne - Oe) >= ce && (Se.push({ from: Oe, to: Ne + 1, sum: ye }), Oe = Ne + 1, ye = 0);
    return Oe < X.length && Se.push({ from: Oe, to: X.length, sum: ye }), Se;
  }
  function xe(X, ce, ke) {
    return X.map((Se, Oe) => {
      const ye = (ce - gn * (Se.to - Se.from - 1)) / Se.sum;
      return Oe === X.length - 1 && ye > ke ? ke : ye;
    });
  }
  function de(X, ce, ke) {
    return xe(X, ce, ke).reduce((Se, Oe) => Se + Oe, 0) + gn * (X.length - 1);
  }
  function P(X, ce, ke) {
    let Se = D, Oe = Math.max(D, ke);
    for (let nt = 0; nt < I; nt++) {
      const Ke = (Se + Oe) / 2;
      de(pe(X, ce, Ke), ce, Ke) <= ke ? Se = Ke : Oe = Ke;
    }
    const ye = pe(X, ce, Se), Ne = xe(ye, ce, Se), ot = [];
    let ct = (ke - (Ne.reduce((nt, Ke) => nt + Ke, 0) + gn * (ye.length - 1))) / 2;
    return ye.forEach((nt, Ke) => {
      const rt = Ne[Ke], pt = [];
      for (let _t = nt.from; _t < nt.to; _t++) pt.push(aa(X[_t]) * rt);
      const Xt = pt.reduce((_t, It) => _t + It, 0) + gn * (pt.length - 1);
      let kt = (ce - Xt) / 2;
      for (const _t of pt)
        ot.push({
          x: Math.round(kt),
          y: Math.round(ct),
          w: Math.round(_t),
          h: Math.round(rt)
        }), kt += _t + gn;
      ct += rt + gn;
    }), ot;
  }
  function U(X, ce) {
    const ke = X.id === a() ? s() : o().get(X.id);
    if (!ke || !ce.w || !ce.h) return null;
    const Se = ke.left + ke.width / 2 - (n(Z) + ce.x + ce.w / 2), Oe = ke.top - n(J) + ke.height / 2 - (n(G) + ce.y + ce.h / 2);
    return `translate(${Se}px, ${Oe}px) scale(${ke.width / ce.w}, ${ke.height / ce.h})`;
  }
  let K = window.scrollY, J = /* @__PURE__ */ $(0);
  Ot(() => {
    s(), K = window.scrollY;
  });
  let ue = /* @__PURE__ */ $(null);
  Ot(() => {
    const X = a();
    w(ue, null);
    const ce = setTimeout(
      async () => {
        const ke = await l()(X);
        X === a() && w(ue, ke, !0);
      },
      90
    );
    return () => clearTimeout(ce);
  });
  const q = 1600;
  let ie = /* @__PURE__ */ $(!1), Te = 0;
  function Ae() {
    w(ie, !1), clearTimeout(Te), Te = setTimeout(() => w(ie, !0), q);
  }
  const ve = 220;
  let se = /* @__PURE__ */ $(!1), we = 0;
  function Re() {
    n(se) || (w(J, window.scrollY - K), w(se, !0), we = setTimeout(_(), ve));
  }
  function Ie(X, ce = !1) {
    n(se) || m()(X, ce);
  }
  function $e(X) {
    if (X.key === "Escape") {
      Re();
      return;
    }
    X.key !== "ArrowLeft" && X.key !== "ArrowRight" || (X.preventDefault(), Ie(X.key === "ArrowLeft" ? -1 : 1, X.repeat));
  }
  function Je(X) {
    X.target.closest(".frame, .lane, .actions") || Re();
  }
  function ge(X) {
    n(se) || (y()(X), Re());
  }
  hn(() => (n(C)?.focus(), Ae(), () => {
    clearTimeout(Te), clearTimeout(we);
  }));
  var Me = Xf();
  Wt("keydown", Zt, $e), Wt("pointerdown", Zt, Je), Wt("pointermove", Zt, Ae);
  let Qe;
  Rt(Me, "", {}, { "--leave": "220ms" });
  var Ue = d(Me);
  let Ve;
  et(Ue, 23, r, (X) => X.id, (X, ce, ke) => {
    var Se = Kf();
    let Oe, ye;
    var Ne = d(Se), ot = d(Ne);
    {
      var ct = (kt) => {
        var _t = Bf();
        j(() => Ce(_t, "src", `/t/${n(ce).s ?? ""}.webp`)), x(kt, _t);
      }, nt = /* @__PURE__ */ Y(() => n(ke) === n(L) || o().has(n(ce).id));
      Q(ot, (kt) => {
        n(nt) && kt(ct);
      });
    }
    var Ke = v(ot, 2);
    let rt;
    var pt = v(Ne, 2);
    {
      var Xt = (kt) => {
        var _t = Yf();
        let It;
        var k = d(_t);
        {
          var z = (_e) => {
            var be = Hf();
            x(_e, be);
          }, V = (_e) => {
            var be = Uf();
            j(() => be.disabled = f()), ee("click", be, () => u()("cover", n(ce))), x(_e, be);
          };
          Q(k, (_e) => {
            n(ke) === n(L) ? _e(z) : _e(V, -1);
          });
        }
        var te = v(k, 2);
        j(() => {
          It = je(_t, 1, "tools svelte-5g1i2z", null, It, { small: n(he)[n(ke)].w < 236 }), te.disabled = f();
        }), ee("click", te, () => u()("remove", n(ce))), x(kt, _t);
      };
      Q(pt, (kt) => {
        r().length > 1 && c() && kt(Xt);
      });
    }
    j(
      (kt, _t, It) => {
        Oe = je(Se, 1, "frame svelte-5g1i2z", null, Oe, kt), ye = Rt(Se, "", ye, _t), Ce(Ke, "src", `/d/${n(ce).s ?? ""}.webp`), rt = je(Ke, 1, "svelte-5g1i2z", null, rt, It);
      },
      [
        () => ({
          cover: n(ke) === n(L),
          flies: n(ke) === n(L) || o().has(n(ce).id)
        }),
        () => ({
          left: `${n(he)[n(ke)].x ?? ""}px`,
          top: `${n(he)[n(ke)].y ?? ""}px`,
          width: `${n(he)[n(ke)].w ?? ""}px`,
          height: `${n(he)[n(ke)].h ?? ""}px`,
          "--flight": U(n(ce), n(he)[n(ke)])
        }),
        () => ({ loaded: n(F).has(n(ce).id) })
      ]
    ), ee("click", Ne, () => ge(n(ce))), Wt("load", Ke, () => w(F, new Set(n(F)).add(n(ce).id), !0)), x(X, Se);
  });
  var Ge = v(Ue, 2);
  let Ze;
  var it = d(Ge), st = d(it), ht = v(it, 2);
  {
    var gt = (X) => {
      var ce = Wf(), ke = v(d(ce)), Se = d(ke);
      j(
        (Oe) => {
          ce.disabled = !n(ue)?.day, E(Se, Oe);
        },
        [() => n(ue)?.day ? We(n(ue).count) : ""]
      ), ee("click", ce, () => i()(a())), x(X, ce);
    };
    Q(ht, (X) => {
      i() && X(gt);
    });
  }
  var tt = v(ht, 2), Tt = v(tt, 2);
  {
    var xt = (X) => {
      var ce = Gf(), ke = d(ce);
      j(() => {
        ce.disabled = f(), E(ke, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), ee("click", ce, () => u()("reset")), x(X, ce);
    }, jt = /* @__PURE__ */ Y(() => c() && (r().length > 1 || jf(c())));
    Q(Tt, (X) => {
      n(jt) && X(xt);
    });
  }
  var Mt = v(Ge, 2);
  let fe, Le;
  var De = d(Mt);
  xn(De, (X) => kn?.(X));
  var O = v(Mt, 2);
  let H, le;
  var me = d(O);
  xn(me, (X) => kn?.(X));
  var Pe = v(O, 2);
  let ze;
  var Fe = d(Pe);
  xn(Fe, (X) => kn?.(X)), Nn(Me, (X) => w(C, X), () => n(C)), j(
    (X) => {
      Qe = je(Me, 1, "glass pane svelte-5g1i2z", null, Qe, {
        resting: n(ie),
        leaving: n(se),
        still: g()
      }), Ce(Me, "aria-label", n(ae)), Ve = Rt(Ue, "", Ve, { inset: `${n(G) ?? ""}px ${n(Z) ?? ""}px 84px` }), Ze = je(Ge, 1, "glass actions svelte-5g1i2z", null, Ze, { narrow: n(N) }), E(st, X), fe = je(Mt, 1, "lane svelte-5g1i2z", null, fe, { narrow: n(N) }), Le = Rt(Mt, "", Le, {
        width: "44px",
        left: `${(n(N) ? n(Z) : (n(Z) - R) / 2) ?? ""}px`
      }), De.disabled = !p(), H = je(O, 1, "lane svelte-5g1i2z", null, H, { narrow: n(N) }), le = Rt(O, "", le, {
        width: "44px",
        right: `${(n(N) ? n(Z) : (n(Z) - R) / 2) ?? ""}px`
      }), me.disabled = !h(), ze = Rt(Pe, "", ze, {
        width: "44px",
        right: `${(n(N) ? n(Z) : (n(Z) - R) / 2) ?? ""}px`
      });
    },
    [
      () => n(ue)?.day ? $r(n(ue).day, n(N) ? "short" : "long") : ""
    ]
  ), ee("click", tt, () => ge(r()[Math.max(0, n(L))])), ee("click", De, () => Ie(-1)), ee("click", me, () => Ie(1)), ee("click", Fe, Re), ra(Me, "clientWidth", (X) => w(b, X)), ra(Me, "clientHeight", (X) => w(M, X)), x(e, Me), vt();
}
bt(["click"]);
var Jf = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Qf = /* @__PURE__ */ T(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Zf = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), $f = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), ev = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function tv(e, t) {
  ft(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    w(a, !0), w(s, null);
    try {
      w(r, await yt.probe(), !0);
    } catch (h) {
      w(s, String(h), !0);
    } finally {
      w(a, !1);
    }
  }
  var l = ev(), i = d(l), c = d(i), u = v(i, 2);
  {
    var f = (h) => {
      var m = Jf(), y = d(m);
      j(() => E(y, n(s))), x(h, m);
    }, g = (h) => {
      var m = Cn(), y = Be(m);
      {
        var _ = (M) => {
          var A = Qf(), R = v(d(A), 2);
          j(
            (N) => E(R, ` above are formats the header
        reader cannot measure (${N ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), x(M, A);
        }, b = (M) => {
          var A = Zf(), R = d(A), N = d(R), G = v(R, 2), Z = d(G);
          j(
            (ae) => {
              E(N, ae), E(Z, n(r).command);
            },
            [() => We(n(r).worklist)]
          ), x(M, A);
        };
        Q(y, (M) => {
          n(r).worklist === 0 ? M(_) : M(b, -1);
        });
      }
      x(h, m);
    }, p = (h) => {
      var m = $f(), y = d(m);
      j(() => E(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), x(h, m);
    };
    Q(u, (h) => {
      n(s) ? h(f) : n(r) ? h(g, 1) : h(p, -1);
    });
  }
  j(() => {
    i.disabled = n(a), E(c, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), ee("click", i, o), x(e, l), vt();
}
bt(["click"]);
var nv = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), rv = /* @__PURE__ */ T('<pre class="svelte-1xjbga"> </pre>'), av = /* @__PURE__ */ T('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), sv = /* @__PURE__ */ T(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), ov = /* @__PURE__ */ T('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), lv = /* @__PURE__ */ T('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), iv = /* @__PURE__ */ T(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), cv = /* @__PURE__ */ T('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), uv = /* @__PURE__ */ T(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function dv(e, t) {
  ft(t, !0);
  const r = {
    snapshot: "snapshot the triage state",
    tiles: "rebuild the tiles",
    stacks: "gather the stacks",
    pack: "ready them for scrolling"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ Y(() => n(a)?.state === "running"), c = /* @__PURE__ */ Y(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function u() {
    try {
      const A = await yt.rebuildStatus();
      w(a, A, !0), w(o, null), A.state === "done" && A.started_at !== n(l) && (w(l, A.started_at, !0), t.oncomplete?.());
    } catch (A) {
      w(o, String(A), !0);
    }
  }
  hn(() => {
    u();
  }), Ot(() => {
    if (!n(i)) return;
    const A = setInterval(u, 700);
    return () => clearInterval(A);
  });
  async function f() {
    w(s, !0), w(o, null);
    try {
      w(a, await yt.rebuild(), !0);
    } catch (A) {
      w(o, String(A), !0);
    }
  }
  function g(A) {
    A.key === "Escape" && w(s, !1);
  }
  var p = uv();
  Wt("keydown", Zt, g);
  var h = Be(p), m = d(h), y = d(m), _ = v(m, 2), b = v(h, 2);
  {
    var M = (A) => {
      var R = cv(), N = Be(R), G = v(N, 2), Z = d(G), ae = v(d(Z), 4), L = d(ae), C = v(ae, 2), F = v(Z, 2);
      {
        var D = (de) => {
          var P = nv(), U = d(P);
          j(() => E(U, n(o))), x(de, P);
        };
        Q(F, (de) => {
          n(o) && de(D);
        });
      }
      var I = v(F, 2);
      et(I, 17, () => n(a)?.steps ?? [], An, (de, P) => {
        var U = av();
        let K;
        var J = d(U), ue = d(J), q = d(ue);
        {
          var ie = (ge) => {
            var Me = Pn("✓");
            x(ge, Me);
          }, Te = (ge) => {
            var Me = Pn("✕");
            x(ge, Me);
          }, Ae = (ge) => {
            var Me = Pn("·");
            x(ge, Me);
          }, ve = (ge) => {
            var Me = Pn(" ");
            x(ge, Me);
          };
          Q(q, (ge) => {
            n(P).state === "done" ? ge(ie) : n(P).state === "failed" ? ge(Te, 1) : n(P).state === "running" ? ge(Ae, 2) : ge(ve, -1);
          });
        }
        var se = v(ue, 2), we = d(se), Re = v(se, 4), Ie = d(Re), $e = v(J, 2);
        {
          var Je = (ge) => {
            var Me = rv(), Qe = d(Me);
            j((Ue) => E(Qe, Ue), [() => n(P).log.join(`
`)]), x(ge, Me);
          };
          Q($e, (ge) => {
            n(P).log.length && ge(Je);
          });
        }
        j(() => {
          K = je(U, 1, "step svelte-1xjbga", null, K, {
            on: n(P).state === "running",
            bad: n(P).state === "failed"
          }), E(we, r[n(P).name] ?? n(P).name), E(Ie, n(P).seconds === null ? "" : n(P).seconds + "s");
        }), x(de, U);
      });
      var B = v(I, 2);
      {
        var W = (de) => {
          var P = sv(), U = Be(P), K = d(U);
          j(() => E(K, n(a).error)), x(de, P);
        }, re = (de) => {
          var P = ov();
          x(de, P);
        }, he = (de) => {
          var P = lv();
          x(de, P);
        };
        Q(B, (de) => {
          n(a)?.state === "failed" ? de(W) : n(a)?.state === "done" ? de(re, 1) : n(i) && de(he, 2);
        });
      }
      var pe = v(B, 2);
      {
        var xe = (de) => {
          var P = iv(), U = v(d(P), 6), K = d(U);
          j(() => E(K, `python -m photolib.restore_state ${n(c) ?? ""}`)), x(de, P);
        };
        Q(pe, (de) => {
          n(c) && de(xe);
        });
      }
      j(() => E(L, `${n(a)?.seconds ?? 0 ?? ""}s`)), ee("click", N, () => w(s, !1)), ee("click", C, () => w(s, !1)), x(A, R);
    };
    Q(b, (A) => {
      n(s) && A(M);
    });
  }
  j(() => {
    m.disabled = n(i), E(y, n(i) ? "applying…" : "Apply to grid"), _.disabled = !n(a) || n(a).state === "idle";
  }), ee("click", m, f), ee("click", _, () => w(s, !0)), x(e, p), vt();
}
bt(["click"]);
var fv = /* @__PURE__ */ T('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), wo = /* @__PURE__ */ T("<option> </option>"), vv = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), hv = /* @__PURE__ */ T('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), pv = /* @__PURE__ */ T('<div class="none muted svelte-bqi9ky"> </div>'), gv = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><!></div>');
function _v(e, t) {
  ft(t, !0);
  let r = oe(t, "candidate", 3, null), a = oe(t, "saving", 3, !1);
  const s = [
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
  ], o = {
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
  }, l = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), i = /* @__PURE__ */ Y(() => r() ? o[r().column] ?? ["="] : ["="]), c = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null");
  function u(y, _) {
    const b = { ...r(), [y]: _ };
    if (y === "column") {
      const M = o[_] ?? ["="];
      M.includes(b.op) || (b.op = M[0]), b.value = l.has(_) ? 0 : "";
    }
    y === "op" && _ === "is null" && (b.value = null), y === "value" && l.has(b.column) && (b.value = Number(_) || 0), t.onedit(b);
  }
  var f = gv(), g = d(f);
  {
    var p = (y) => {
      var _ = fv(), b = d(_), M = d(b), A = v(b, 2), R = d(A);
      j(() => {
        E(M, `${t.screen.title ?? ""} does not save a rule.`), E(R, t.screen.blurb);
      }), x(y, _);
    }, h = (y) => {
      var _ = hv(), b = Be(_), M = d(b);
      et(M, 21, () => s, An, (P, U) => {
        var K = wo(), J = d(K), ue = {};
        j(() => {
          E(J, n(U)), ue !== (ue = n(U)) && (K.value = (K.__value = n(U)) ?? "");
        }), x(P, K);
      });
      var A;
      ga(M);
      var R = v(M, 2);
      et(R, 21, () => n(i), An, (P, U) => {
        var K = wo(), J = d(K), ue = {};
        j(() => {
          E(J, n(U)), ue !== (ue = n(U)) && (K.value = (K.__value = n(U)) ?? "");
        }), x(P, K);
      });
      var N;
      ga(R);
      var G = v(R, 2);
      {
        var Z = (P) => {
          var U = vv();
          j(() => Er(U, r().value ?? "")), ee("input", U, (K) => u("value", K.currentTarget.value)), x(P, U);
        };
        Q(G, (P) => {
          n(c) && P(Z);
        });
      }
      var ae = v(G, 2), L = d(ae);
      L.value = L.__value = "exclude";
      var C = v(L);
      C.value = C.__value = "include";
      var F;
      ga(ae);
      var D = v(ae, 2), I = d(D);
      I.value = I.__value = "end";
      var B = v(I);
      B.value = B.__value = "0";
      var W;
      ga(D);
      var re = v(D, 2), he = d(re), pe = v(re, 2), xe = v(b, 2), de = d(xe);
      j(
        (P, U) => {
          A !== (A = r().column) && (M.value = (M.__value = r().column) ?? "", Vr(M, r().column)), N !== (N = r().op) && (R.value = (R.__value = r().op) ?? "", Vr(R, r().op)), F !== (F = r().decision ?? "exclude") && (ae.value = (ae.__value = r().decision ?? "exclude") ?? "", Vr(ae, r().decision ?? "exclude")), W !== (W = P) && (D.value = (D.__value = P) ?? "", Vr(D, P)), re.disabled = a(), E(he, a() ? "saving…" : "Confirm"), E(de, `${U ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => Fd(r())
        ]
      ), ee("change", M, (P) => u("column", P.currentTarget.value)), ee("change", R, (P) => u("op", P.currentTarget.value)), ee("change", ae, (P) => u("decision", P.currentTarget.value)), ee("change", D, (P) => u("at", P.currentTarget.value)), ee("click", re, function(...P) {
        t.onconfirm?.apply(this, P);
      }), ee("click", pe, function(...P) {
        t.onclear?.apply(this, P);
      }), x(y, _);
    }, m = (y) => {
      var _ = pv(), b = d(_);
      j(() => E(b, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), x(y, _);
    };
    Q(g, (y) => {
      t.screen.rule === !1 ? y(p) : r() ? y(h, 1) : y(m, -1);
    });
  }
  x(e, f), vt();
}
bt(["change", "input", "click"]);
var bv = /* @__PURE__ */ T('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), mv = /* @__PURE__ */ T('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), wv = /* @__PURE__ */ T('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), yv = /* @__PURE__ */ T('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function xv(e, t) {
  ft(t, !0);
  let r = oe(t, "rules", 19, () => []), a = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var o = yv(), l = d(o), i = v(d(l)), c = d(i), u = v(l, 2);
  {
    var f = (m) => {
      var y = bv();
      x(m, y);
    };
    Q(u, (m) => {
      r().length === 0 && m(f);
    });
  }
  var g = v(u, 2);
  et(g, 19, r, (m) => m.id, (m, y, _) => {
    var b = mv();
    let M;
    var A = d(b), R = d(A), N = d(R), G = v(R, 2), Z = d(G), ae = v(G, 2), L = d(ae), C = v(A, 2), F = d(C), D = d(F), I = v(F, 2), B = d(I), W = v(I, 4), re = v(W, 2), he = v(re, 2);
    j(
      (pe, xe) => {
        M = je(b, 1, "rule svelte-aof9c2", null, M, { exclude: n(y).decision === "exclude" }), E(N, n(_)), E(Z, n(y).predicate), E(L, n(y).decision), E(D, `${pe ?? ""} paths`), E(B, xe), W.disabled = s() || n(_) === 0, re.disabled = s() || n(_) === r().length - 1, he.disabled = s();
      },
      [
        () => We(n(y).paths),
        () => Ut(n(y).bytes)
      ]
    ), ee("click", W, () => t.onmove(n(y), n(_) - 1)), ee("click", re, () => t.onmove(n(y), n(_) + 1)), ee("click", he, () => t.ondelete(n(y))), x(m, b);
  });
  var p = v(g, 2);
  {
    var h = (m) => {
      var y = wv(), _ = v(d(y), 2), b = d(_), M = d(b), A = v(b, 2), R = d(A);
      j(
        (N, G) => {
          E(M, `${N ?? ""} paths`), E(R, G);
        },
        [
          () => We(a().paths),
          () => Ut(a().bytes)
        ]
      ), x(m, y);
    };
    Q(p, (m) => {
      a() && m(h);
    });
  }
  j(() => E(c, `${r().length ?? ""} rules · top-down, first match wins`)), x(e, o), vt();
}
bt(["click"]);
function Fs(e) {
  return e.k ?? e.s;
}
function _a(e) {
  const t = e.m ?? [e];
  return {
    key: Fs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function kv(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Sv(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Sv(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Ev(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function yo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Tv(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Mv(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Bl(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Bl(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Av(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Mv(e) + `
` + r;
}
const Rr = 256, xo = Rr * Rr / 2, Sr = 256, Rv = 128, Pv = 64, ko = 2, Cv = 2, Ov = 5e3, Lv = 8, Nv = 16, jv = 4, Iv = 5, So = 1, Qa = 11, Fv = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
uniform vec2 size;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 p = (box.xy + corner * box.zw) / size;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  at = vec3((corner - 0.5) * look.xy + 0.5, look.z);
  spot = (corner - 0.5) * box.zw;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, zv = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
out vec4 ink;
void main() {
  highp vec2 q = abs(spot) - extent + radius;
  float edge = length(max(q, 0.0)) - radius;
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  ink = vec4(c * cover, cover);
}`;
function Dv(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function qv(e, t, r, a, s) {
  const o = s ? r - t * (1 + So) : t * So;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Bv(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Fv], [e.FRAGMENT_SHADER, zv]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Hv(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Bv(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), p = [];
  let h = 0, m = !1, y = !1;
  a.useProgram(o);
  const _ = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const U of [0, 1, 2])
    a.enableVertexAttribArray(U), a.vertexAttribDivisor(U, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const b = [];
  let M = 0, A = !1, R = 0, N = 0;
  function G() {
    for (; !y && !m && !A && M < ko && M + b.length < ko + Cv; ) {
      const U = [];
      for (let K; U.length < Pv && (K = t.next()) !== null; )
        f.add(K), U.push(K);
      if (!U.length) break;
      ae(U);
    }
    y || M || b.length || (g.size && !m && !N && R < Lv && (N = setTimeout(Z, Ov * 2 ** Math.min(R++, 4))), t.idle());
  }
  function Z() {
    clearTimeout(N), N = 0, A = !1, g.size && (xe = !0);
    for (const U of g) f.delete(U);
    g.clear(), G();
  }
  async function ae(U) {
    M++;
    try {
      const K = await fetch("/g?s=" + U.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const J = new Uint8Array(await K.arrayBuffer()), ue = U.filter((q, ie) => J[ie] === 1);
      ue.length && (b.push({ hashes: ue, data: J.subarray(U.length) }), R = 0), U.forEach((q, ie) => J[ie] === 1 || g.add(q));
    } catch {
      for (const K of U) g.add(K);
      A = !0;
    }
    M--, !y && (b.length && F(), G());
  }
  const L = [];
  let C = 0;
  function F() {
    !C && !y && (C = requestAnimationFrame(D));
  }
  function D() {
    if (C = 0, y) return;
    for (; L.length && a.getSyncParameter(L[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(L.shift());
    const U = performance.now() + 2;
    let K = !1;
    for (; b.length && !m && L.length < jv && performance.now() < U; ) {
      const J = b[0], ue = h % Sr;
      if (ue === 0 && !I()) break;
      const q = Math.min(Nv, J.hashes.length, Sr - ue);
      a.bindTexture(i, p[Math.floor(h / Sr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ue,
        Rr,
        Rr,
        q,
        l,
        J.data.subarray(0, q * xo)
      );
      for (const ie of J.hashes.splice(0, q)) u.set(ie, h++);
      J.data = J.data.subarray(q * xo), J.hashes.length || b.shift(), L.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), K = !0;
    }
    m && (b.length = 0), K && t.arrived(), b.length && F(), G();
  }
  function I() {
    if (p.length >= Rv)
      return m = !0, !1;
    const U = a.createTexture();
    return a.bindTexture(i, U), a.texStorage3D(i, 1, l, Rr, Rr, Sr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(U), m = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), p.push(U), !0);
  }
  let B = 0, W = 0, re = 0, he = 0, pe = !0, xe = !0;
  function de({ rows: U, items: K, width: J, look: ue, top: q, upward: ie, vh: Te, whole: Ae, between: ve }) {
    if (y || J <= 0) return;
    const se = window.devicePixelRatio || 1, we = Math.min(Te * Iv, Math.ceil(Ae), Math.floor(c / se));
    if (r.hidden = we <= 0, r.hidden) return;
    (we !== W || J !== re || se !== he) && (W = we, re = J, he = se, r.width = Math.round(J * se), r.height = Math.round(we * se), r.style.width = J + "px", r.style.height = we + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(_, r.width, r.height), pe = !0);
    const Re = qv(q, Te, W, Ae, ie), Ie = q - B < Te * (ie ? 2 : 0.25) && B > 0 || B + W - q - Te < Te * (ie ? 0.25 : 2) && B + W < Ae;
    if (!pe && (!Ie || Re === B)) return;
    pe = !1, B = Re, r.style.transform = "translateY(" + B + "px)";
    const $e = /* @__PURE__ */ new Map();
    let Je = 0;
    xe = !1;
    const ge = ve(B, B + W);
    for (let Ve = ge ? ge[0] : 0; ge && Ve <= ge[1]; Ve++) {
      const Ge = U[Ve];
      for (const Ze of Is(Ge, K, J, ue)) {
        const it = K[Ze.index], st = u.get(it.s), ht = Ge.height - Ze.dy;
        let gt = -1, tt = [0, 0, 0], Tt = 0;
        if (st === void 0) {
          if (g.has(it.s) || (xe = !0), tt = t.colour(it), !tt) continue;
        } else
          gt = st % Sr, Tt = Math.floor(st / Sr);
        const [xt, jt] = Dv(it, Ze.w, ht), Mt = (ue !== "plain" && it.m?.length > 1 ? 5 : 3) * se;
        let fe = $e.get(Tt);
        fe || $e.set(Tt, fe = []), fe.push(
          Ze.x * se,
          (Ge.top + Ze.dy - B) * se,
          Ze.w * se,
          ht * se,
          xt,
          jt,
          gt,
          Mt,
          tt[0],
          tt[1],
          tt[2]
        ), Je++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Je) return;
    const Me = new Float32Array(Je * Qa);
    let Qe = 0;
    for (const Ve of $e.values())
      Me.set(Ve, Qe), Qe += Ve.length;
    a.bufferData(a.ARRAY_BUFFER, Me, a.STREAM_DRAW);
    let Ue = 0;
    for (const [Ve, Ge] of $e) {
      const Ze = Qa * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, Ze, Ue), a.vertexAttribPointer(1, 4, a.FLOAT, !1, Ze, Ue + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, Ze, Ue + 32), a.bindTexture(i, p[Ve] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ge.length / Qa), Ue += Ge.length * 4;
    }
  }
  function P() {
    y = !0, clearTimeout(N), cancelAnimationFrame(C), b.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    y || (P(), t.lost());
  }), e.prepend(r), {
    paint: de,
    /** Whether a photograph's picture is here to draw. */
    has: (U) => u.has(U),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (U) => f.has(U),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      R = 0, A ? Z() : G();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      pe = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return xe && (pe = !0), xe;
    },
    destroy() {
      P(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Eo = 2500, Uv = 6e4, To = 2, Yv = 200, Mo = 0.5, Kv = 2, Wv = 2, Gv = 3e3, Xv = 4, Ao = 1, Za = 2, Ro = 4, Vv = 3e7, Po = 1.2, $a = 110, Jv = 40, Qv = 2200, Zv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Tn = /* @__PURE__ */ new WeakMap();
function $v(e) {
  return Tn.get(e).photo.getBoundingClientRect();
}
function eh(e) {
  const { cards: t } = Tn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function th(e, t, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, f = 0, g = r.look ?? "plain", p = 0, h = null, m = null, y = null, _ = null, b = !1, M = !1, A = 0, R = 0, N = 0, G = r.onState || (() => {
  }), Z = !0, ae = 0, L = !1, C = !1;
  function F(k) {
    A <= 0 || (f = zf(a, f, A, k, (z, V, te) => {
      s.push({ top: p, height: te, from: z, to: V }), p += te + gn;
    }, g), I());
  }
  function D() {
    if (m === null || b || A <= 0 || f >= m) return 0;
    const k = s.length ? f / s.length : Math.max(1, A / ea), z = s.length ? p / s.length : ea + gn, V = Math.round((m - f) / k * z);
    return Math.max(0, Math.min(V, Vv - p));
  }
  function I() {
    e.style.height = p + D() + "px", t.style.top = Math.max(0, p - 1) + "px";
  }
  function B() {
    return window.scrollY - e.offsetTop;
  }
  function W(k) {
    for (const _e of [i, l])
      for (let be = _e.length - 1; be >= 0; be--)
        if (_e[be].classList.contains("stacked") === k) return _e.splice(be, 1)[0];
    const z = document.createElement("div");
    z.className = k ? "tile stacked" : "tile", z.tabIndex = -1;
    const V = document.createElement("div");
    V.className = "tile-photo";
    const te = document.createElement("img");
    return te.decoding = "async", te.draggable = !1, te.addEventListener("load", () => z.classList.add("loaded")), te.addEventListener("error", () => z.classList.add("missing")), V.appendChild(te), z.appendChild(V), Tn.set(z, { img: te, photo: V, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(z), z;
  }
  function re(k, z, V = !1) {
    const te = Tn.get(z);
    for (const _e of [te.img, ...te.cards.map((be) => be.firstChild)])
      _e.complete || _e.removeAttribute("src");
    if (te.asked = !1, z.classList.remove("loaded", "missing", "error", "found"), te.photo.style.backgroundImage = "", o.delete(k), te.kept = V && !z.contains(document.activeElement), te.kept) {
      i.push(z);
      return;
    }
    z.remove(), l.push(z);
  }
  function he(k, z) {
    const V = Tn.get(k);
    for (; V.cards.length < z; ) {
      const te = document.createElement("div");
      te.className = "print", te.hidden = !0;
      const _e = document.createElement("img");
      _e.decoding = "async", _e.draggable = !1, _e.fetchPriority = "low", _e.addEventListener("load", () => te.classList.add("in")), te.appendChild(_e), k.insertBefore(te, k.firstChild), te.style.setProperty("--deep", String(V.cards.length + 1)), V.cards.push(te);
    }
    V.tally || (V.tally = document.createElement("span"), V.tally.className = "tally-chip", V.tally.innerHTML = Zv + "<span>0</span>", V.photo.appendChild(V.tally));
  }
  const pe = (k) => g === "plain" ? [] : Df(k, js[g].steps.length);
  function xe(k, z, V, te, _e) {
    const be = Tn.get(k);
    V.length && he(k, V.length), be.frames = V, be.w = te, be.h = _e;
    for (const qe of be.cards)
      qe.hidden || (qe.hidden = !0, qe.className = "print");
    be.tally && (be.tally.lastChild.firstChild.data = String(z.n));
  }
  function de(k, z) {
    const V = qf(g, k.frames.length, k.w, k.h);
    k.frames.forEach((te, _e) => {
      const be = k.cards[_e];
      be.dataset.id = String(te.id), be.className = z ? "print" : "print prompt", be.style.setProperty("--rest", P(V[_e].rest)), be.style.setProperty("--open", P(V[_e].open)), be.hidden = !1, be.firstChild.src = "/t/" + te.s + ".webp";
    });
  }
  const P = ({ y: k, s: z }) => `translateY(${k.toFixed(2)}px) scale(${z.toFixed(4)})`;
  let U = 0;
  function K(k = B()) {
    if (clearTimeout(U), U = 0, g === "plain" || !Z) return;
    const z = window.innerHeight, V = k - z / 2, te = ar(s, V, V + z * 2);
    if (te)
      for (let _e = s[te[0]].from; _e < s[te[1]].to; _e++) {
        const be = Tn.get(o.get(_e));
        !be || be.asked || (be.asked = !0, be.frames.length && de(be, q === 0 && !be.kept && Re.has(_e)));
      }
  }
  let J = 0, ue = 0, q = 0;
  function ie(k) {
    q < Po ? K(k) : (clearTimeout(U), U = setTimeout(() => {
      q = 0, K();
    }, $a));
  }
  function Te(k, z, V, te, _e, be) {
    let qe = o.get(k);
    const ut = a[k];
    if (!qe) {
      const Ft = pe(ut);
      qe = W(Ft.length > 0), qe.dataset.index = String(k);
      const Ht = Tn.get(qe).img;
      xe(qe, ut, Ft, te, _e), Ht.fetchPriority = be ? "high" : "low", qe.classList.remove("loaded", "missing"), Ht.src = "/t/" + ut.s + ".webp";
      const In = u?.has(ut.s) ?? !1;
      qe.classList.toggle("backed", In), In || c.push(k), r.fill && r.fill(qe, ut), qe.isConnected || e.appendChild(qe), o.set(k, qe);
    }
    qe.style.width = te + "px", qe.style.height = _e + "px", qe.style.transform = "translate(" + z + "px," + V + "px)";
  }
  function Ae(k) {
    return k.tint === void 0 && (k.tint = k.th ? r.average(k.th) : null), k.tint;
  }
  function ve(k, z) {
    z.th && (z.url === void 0 && (z.url = r.thumbHash(z.th)), z.url && (Tn.get(k).photo.style.backgroundImage = "url(" + z.url + ")"));
  }
  function se() {
    N = 0;
    const k = performance.now() + Xv, z = [];
    for (const te of c) {
      const _e = o.get(te);
      _e && !_e.classList.contains("loaded") && z.push(te);
    }
    z.sort((te, _e) => Number(Re.has(_e)) - Number(Re.has(te)));
    let V = 0;
    for (; V < z.length && performance.now() < k; ) {
      const te = z[V++];
      ve(o.get(te), a[te]);
    }
    c.length = 0;
    for (const te of z.slice(V)) c.push(te);
    c.length && (N = requestAnimationFrame(se));
  }
  let we = 0;
  const Re = /* @__PURE__ */ new Set();
  let Ie = 0, $e = 0;
  function Je(k, z, V) {
    cancelAnimationFrame(Ie), Ie = 0;
    const te = V || !u ? 1 / 0 : performance.now() + Wv, _e = s[k[0]].from, be = s[k[1]].to, qe = [];
    for (const at of o.keys()) (at < _e || at >= be) && qe.push(at);
    const ut = [];
    for (let at = k[0]; at <= k[1]; at++) ut.push(at);
    const Ft = window.innerHeight, Ht = (at) => at.top < z + Ft && at.top + at.height > z, In = (at) => Ht(at) ? 0 : at.top < z === L ? 1 : 2;
    ut.sort((at, zt) => In(s[at]) - In(s[zt]) || (L ? zt - at : at - zt)), Re.clear();
    for (const at of ut) {
      if (!Ht(s[at])) break;
      for (let zt = s[at].from; zt < s[at].to; zt++) Re.add(zt);
    }
    let Br = !1, ua = 0;
    const da = !Qe(z, Ft);
    for (const at of ut) {
      const zt = s[at];
      if (!(o.has(zt.from) && o.has(zt.to - 1))) {
        if (!(da && Ht(zt)) && te < 1 / 0 && (Br = ua++ >= Kv || performance.now() > te))
          break;
        for (let fa = zt.from; fa < zt.to && qe.length; fa++) {
          const _r = qe.pop();
          re(_r, o.get(_r), !0);
        }
        ge(zt, Ht(zt));
      }
    }
    for (const at of i) at.remove();
    for (l.push(...i.splice(0)); qe.length && !(Br ||= performance.now() > te); ) {
      const at = qe.pop();
      re(at, o.get(at));
    }
    Br && (Ie = requestAnimationFrame(() => Me())), c.length && !N && (N = requestAnimationFrame(se));
  }
  function ge(k, z) {
    for (const V of Is(k, a, A, g))
      Te(V.index, V.x, k.top + V.dy, V.w, k.height - V.dy, z);
  }
  function Me(k = !1) {
    if (!Z) return;
    const z = window.innerHeight, V = window.scrollY, te = V - e.offsetTop, _e = performance.now();
    if (V !== J) {
      L = V > 0 && V < J;
      const Ht = Math.max(1, _e - ue);
      q += (Math.abs(V - J) / Ht - q) * (1 - Math.exp(-Ht / Jv)), J = ae = V, ue = _e;
    } else _e - ue >= $a && (q = 0);
    u?.paint({
      rows: s,
      items: a,
      width: A,
      look: g,
      top: te,
      upward: L,
      vh: z,
      whole: p,
      between: (Ht, In) => ar(s, Ht, In)
    });
    const be = Qe(te, z), qe = be ? Mo : L ? Za : Ao, ut = be ? Mo : L ? Ao : Za, Ft = ar(s, te - z * qe, te + z * (1 + ut));
    if (Ft) {
      if (V !== we && (we = V, xt = L ? Math.max(0, s[Ft[0]].from - Yv) : s[Ft[0]].from), clearTimeout($e), !k && q >= Po && be) {
        clearTimeout(U), $e = setTimeout(Me, $a);
        return;
      }
      Je(Ft, te, k), ie(te);
    }
  }
  function Qe(k, z) {
    const V = u && ar(s, k, k + z);
    if (!V) return !1;
    const te = s[V[0]].from, _e = s[V[1]].to;
    let be = 0;
    for (let qe = te; qe < _e; qe++) u.has(a[qe].s) || be++;
    return be <= (_e - te) * 0.1;
  }
  function Ue(k = B()) {
    return A <= 0 || !Z ? !1 : p - (k + window.innerHeight) < Eo;
  }
  function Ve() {
    return r.readAhead && Z && A > 0 && !b && a.length < Uv;
  }
  function Ge() {
    Ve() ? st(!0) : u ? u.load() : Ze();
  }
  function Ze() {
    for (let k = 0; k < To; k++) fe();
  }
  let it = Promise.resolve();
  function st(k = !1) {
    return M || b || (M = !0, it = gt(k)), it;
  }
  function ht(k) {
    typeof k.stacks == "number" ? (m = k.stacks, y = typeof k.total == "number" ? k.total : null, _ = k.stacked ?? null) : typeof k.total == "number" && (m = k.total);
  }
  async function gt(k) {
    const z = R;
    let V = !1;
    G({ loading: !k, count: a.length, exhausted: b, total: m, tiles: y, stacked: _ });
    try {
      do {
        const te = await r.fetchPage(h);
        if (z !== R) return;
        for (const _e of te.photos) a.push(_e);
        h = te.next, b = h === null, ht(te), F(b), u?.spoil(), Me(), u?.load(), G({ loading: !k, count: a.length, exhausted: b, total: m, tiles: y, stacked: _ });
      } while (!b && Ue());
    } catch (te) {
      V = !0, z === R && G({ error: String(te) });
    } finally {
      z === R && (M = !1, G({ loading: !1, count: a.length, exhausted: b, total: m, tiles: y, stacked: _ }), V || Ge());
    }
  }
  const tt = /* @__PURE__ */ new Set();
  let Tt = 0, xt = 0;
  function jt(k) {
    for (let z = 0; z < a.length; z++) {
      xt >= a.length && (xt = 0);
      const { s: V } = a[xt++];
      if (!k(V)) return V;
    }
    return null;
  }
  const Mt = () => jt((k) => tt.has(k) || u?.has(k));
  async function fe() {
    if (!r.readAhead || Tt >= To) return;
    Tt++;
    let k = 0;
    for (let z; Z && !M && k < 3 && (z = Mt()) !== null; ) {
      tt.add(z);
      try {
        await (await fetch("/t/" + z + ".webp", { priority: "low" })).arrayBuffer(), k = 0;
      } catch {
        k++, tt.delete(z), await new Promise((V) => setTimeout(V, 1e3));
      }
    }
    Tt--;
  }
  let Le = 0;
  function De() {
    Z && (ae = window.scrollY, !Le && (Le = requestAnimationFrame(() => {
      Le = 0;
      const k = B();
      Me(), Pe && Se(), Ue(k) && st();
    })));
  }
  function O(k) {
    const z = ar(s, B(), B() + window.innerHeight), V = [];
    if (z)
      for (const be of s.slice(z[0], z[1] + 1))
        for (let qe = be.from; qe < be.to; qe++)
          V.push({ id: a[qe].id, at: qe, offset: be.top - B() });
    for (const [be, qe] of Array.from(o)) re(be, qe);
    s.length = 0, c.length = 0, f = 0, p = 0, u?.spoil();
    let te = V[0];
    if (k) {
      k();
      const be = new Map(a.flatMap((ut, Ft) => (ut.m ?? [ut]).map((Ht) => [Ht.id, Ft]))), qe = V.filter((ut) => be.has(ut.id)).map((ut) => ({ ...ut, at: be.get(ut.id), by: Math.abs(be.get(ut.id) - ut.at) }));
      te = qe.reduce((ut, Ft) => Ft.by < ut.by ? Ft : ut, qe[0]);
    }
    F(b);
    const _e = te && s.find((be) => be.to > te.at);
    _e && window.scrollY > 0 && window.scrollTo(0, _e.top + e.offsetTop - te.offset), Me(!0), Ue() && st();
  }
  async function H() {
    const k = ++R;
    M = !0, G({ loading: !0 });
    const z = () => {
      if (!r.readAhead) return a.length;
      const be = ar(s, B(), B() + window.innerHeight * (1 + Za));
      return be ? s[be[1]].to : 0;
    }, V = [];
    let te = null, _e = !1;
    try {
      do {
        const be = await r.fetchPage(te);
        if (k !== R) return;
        V.push(...be.photos), te = be.next, ht(be);
      } while (te !== null && V.length < z());
      M = !1, h = te, b = te === null, O(() => {
        a.length = 0;
        for (const be of V) a.push(be);
      });
    } catch (be) {
      _e = !0, k === R && G({ error: String(be) });
    } finally {
      k === R && (_e && (M = !1), G({ loading: !1, count: a.length, exhausted: b, total: m, tiles: y, stacked: _ }), _e || Ge());
    }
  }
  function le() {
    if (!Z) return;
    const k = e.clientWidth;
    k === A || k <= 0 || (A = k, O());
  }
  let me = !1, Pe = null, ze = 0, Fe = null, X = !1;
  function ce(k, z) {
    const V = e.getBoundingClientRect();
    return { x: k - V.left, y: z - V.top };
  }
  function ke(k) {
    Fe || (Fe = document.createElement("div"), Fe.className = "marquee", e.appendChild(Fe)), Fe.hidden = !1, Fe.style.width = k.right - k.left + "px", Fe.style.height = k.bottom - k.top + "px", Fe.style.transform = "translate(" + k.left + "px," + k.top + "px)";
  }
  function Se() {
    if (!Pe) return;
    const { x: k, y: z } = ce(Pe.cx, Pe.cy);
    if (!Pe.live) {
      if (Math.abs(k - Pe.ax) < Ro && Math.abs(z - Pe.ay) < Ro) return;
      Pe.live = !0, r.sweepStart(Pe.index === null ? null : a[Pe.index], Pe.index);
    }
    const V = {
      left: Math.min(Pe.ax, k),
      right: Math.max(Pe.ax, k),
      top: Math.min(Pe.ay, z),
      bottom: Math.max(Pe.ay, z)
    };
    ke(V), r.sweepMove(Ja(s, a, A, V, g).map((te) => a[te]));
  }
  function Oe(k) {
    if (X = !1, !me || k.button !== 0 || k.shiftKey) return;
    const { x: z, y: V } = ce(k.clientX, k.clientY), _e = Ja(s, a, A, { left: z, top: V, right: z, bottom: V }, g);
    Pe = {
      ax: z,
      ay: V,
      cx: k.clientX,
      cy: k.clientY,
      index: _e.length ? _e[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ye), window.addEventListener("pointerup", Ne), window.addEventListener("pointercancel", Ne);
  }
  function ye(k) {
    Pe && (Pe.cx = k.clientX, Pe.cy = k.clientY, !ze && (ze = requestAnimationFrame(() => {
      ze = 0, Se();
    })));
  }
  function Ne(k) {
    if (!Pe) return;
    window.removeEventListener("pointermove", ye), window.removeEventListener("pointerup", Ne), window.removeEventListener("pointercancel", Ne), cancelAnimationFrame(ze), ze = 0, Pe.cx = k.clientX, Pe.cy = k.clientY, Se();
    const z = Pe.live;
    Pe = null, Fe && (Fe.hidden = !0), z && (X = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Oe);
  function ot(k) {
    const z = k.target.closest(".tile");
    if (z || !u) return z;
    const { x: V, y: te } = ce(k.clientX, k.clientY), [_e] = Ja(s, a, A, { left: V, top: te, right: V, bottom: te }, g);
    return _e === void 0 ? null : (Me(!0), o.get(_e) ?? null);
  }
  function ct(k) {
    if (X) {
      X = !1;
      return;
    }
    const z = ot(k);
    if (!z || !e.contains(z)) return;
    const V = Number(z.dataset.index), te = a[V];
    te && r.activate && r.activate(te, k, z, V);
  }
  e.addEventListener("click", ct);
  function nt(k) {
    const z = Tn.get(k.target.closest(".tile"));
    for (const V of z?.cards ?? []) V.classList.remove("prompt");
  }
  e.addEventListener("pointerover", nt);
  function Ke(k) {
    const z = r.menu && ot(k);
    if (!z) return;
    const V = Number(z.dataset.index);
    a[V] && r.menu(a[V], k, z, V);
  }
  e.addEventListener("contextmenu", Ke), window.addEventListener("scroll", De, { passive: !0 });
  let rt = 0;
  const pt = new ResizeObserver(() => {
    clearTimeout(rt), rt = setTimeout(le, 100);
  });
  pt.observe(e);
  const Xt = new IntersectionObserver(
    (k) => {
      Z && k.some((z) => z.isIntersecting) && st();
    },
    { rootMargin: "0px 0px " + Eo + "px 0px" }
  );
  Xt.observe(t);
  let kt = 3, _t = 0;
  function It() {
    !r.readAhead || kt-- <= 0 || (u = Hv(e, {
      next: () => Z ? jt(u.asked) : null,
      colour: Ae,
      arrived: () => {
        u.freshen() && Me();
      },
      idle: Ze,
      lost: () => {
        u = null, O(), Ge(), _t = setTimeout(() => {
          It(), Ge();
        }, Gv);
      }
    }));
  }
  return A = e.clientWidth, st(), It(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      R++, M = !1;
      for (const [k, z] of Array.from(o)) re(k, z);
      a.length = 0, s.length = 0, c.length = 0, f = 0, p = 0, h = null, m = null, y = null, _ = null, b = !1, e.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Me(), st();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(k) {
      const z = typeof k == "number" ? k : null;
      z !== m && (m = z, I(), G({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [k, z] of o) r.fill(z, a[k]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(k) {
      k !== g && (g = k, A = e.clientWidth, O());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(k) {
      k !== Z && (Z = k, clearTimeout(U), k && (window.scrollTo(0, ae), le(), Me(!0), C ? this.refresh() : Ue() ? st() : Ge()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return C = !Z, C ? Promise.resolve() : (it = H(), it);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(k) {
      return { item: a[k], tile: o.get(k) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(k) {
      const z = (te) => te.id === k || te.m?.some((_e) => _e.id === k);
      let V = 0;
      for (; ; ) {
        for (; V < a.length; V++) if (z(a[V])) return V;
        if (b) return -1;
        const te = a.length;
        if (await st(), a.length === te) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(k) {
      const z = o.get(k);
      z && (z.classList.add("found"), setTimeout(() => z.classList.remove("found"), Qv));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(k) {
      for (; k >= f && !b; ) {
        const _e = f;
        if (await st(), f === _e) break;
      }
      const z = s.find((_e) => _e.to > k);
      if (!z) return null;
      const V = Math.max(0, (window.innerHeight - z.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + z.top - V)), Me(!0);
      const te = o.get(k);
      return te ? { item: a[k], tile: te } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(k) {
      o.get(k)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(k) {
      me = k;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(k, z) {
      return a.slice(Math.min(k, z), Math.max(k, z) + 1);
    },
    destroy() {
      R++, Z = !1, e.removeEventListener("click", ct), e.removeEventListener("pointerover", nt), e.removeEventListener("contextmenu", Ke), clearTimeout(U), e.removeEventListener("pointerdown", Oe), window.removeEventListener("pointermove", ye), window.removeEventListener("pointerup", Ne), window.removeEventListener("pointercancel", Ne), window.removeEventListener("scroll", De), pt.disconnect(), Xt.disconnect(), clearTimeout(rt), clearTimeout($e), clearTimeout(_t), cancelAnimationFrame(Ie), cancelAnimationFrame(N), u?.destroy(), cancelAnimationFrame(ze), Fe?.remove();
    }
  };
}
var nh = /* @__PURE__ */ T('<main><div class="sentinel"></div></main>');
function Co(e, t) {
  ft(t, !0);
  let r = oe(t, "key", 3, ""), a = oe(t, "total", 3, null), s = oe(t, "triage", 3, !1), o = oe(t, "look", 3, "plain"), l = oe(t, "active", 3, !0), i = oe(t, "excludedDirs", 19, () => []), c = oe(t, "selecting", 3, !1), u = oe(t, "selectedKeys", 19, () => []), f = oe(t, "onActivate", 3, () => {
  }), g = oe(t, "onMenu", 3, null), p = oe(t, "onOverride", 3, async () => null), h = oe(t, "onExcludeFolder", 3, () => {
  }), m = oe(t, "onState", 3, () => {
  }), y = oe(t, "onSweepStart", 3, () => {
  }), _ = oe(t, "onSweepMove", 3, () => {
  }), b = oe(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ $(null), A = /* @__PURE__ */ $(null), R = null, N = "";
  const G = /* @__PURE__ */ Y(() => new Set(u())), Z = { null: "exclude", exclude: "include", include: "clear" };
  function ae(q) {
    const ie = q.toLowerCase().startsWith(zr.toLowerCase()) ? q.slice(zr.length + 1) : q;
    return ie.length > 64 ? "…" + ie.slice(-64) : ie;
  }
  function L(q) {
    const ie = document.createElement("div");
    ie.className = "tile-path", q.appendChild(ie);
    const Te = document.createElement("button");
    Te.className = "chip", Te.type = "button", q.appendChild(Te);
    const Ae = document.createElement("button");
    Ae.className = "dirchip", Ae.type = "button", Ae.textContent = "dir", q.appendChild(Ae);
  }
  function C(q, ie) {
    const Te = q.querySelector(".tile-path");
    Te && (Te.textContent = ie.p ? ae(ie.p) : "");
    const Ae = q.querySelector(".dirchip");
    if (Ae) {
      const se = Fl(ie.p ?? ""), we = se !== "" && Ls(i(), se);
      Ae.hidden = se === "", Ae.disabled = we, Ae.dataset.state = we ? "exclude" : "none", Ae.title = we ? `already excluded: ${se}` : `exclude everything under ${se}, subfolders included — one exclude rule at the end of the order`;
    }
    const ve = q.querySelector(".chip");
    ve && (ve.dataset.state = ie.o || "none", ve.textContent = ie.o === "exclude" ? "drop" : ie.o === "include" ? "keep" : "·", ve.title = ie.o === "exclude" ? "overridden: excluded — click to keep" : ie.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function F(q) {
    const ie = document.createElement("span");
    ie.className = "tick", q.appendChild(ie);
  }
  function D(q, ie) {
    q.dataset.selected = n(G).has(Fs(ie)) ? "on" : "off";
  }
  hn(() => (R = th(n(M), n(A), {
    fetchPage: (q) => t.fetchPage(q),
    thumbHash: Cl,
    average: Ou,
    readAhead: !s(),
    extend: s() ? L : F,
    fill: s() ? C : D,
    look: Qt(() => o()),
    menu: g() ? (q, ie, Te, Ae) => {
      ie.preventDefault(), g()(q, Te, Ae, ie.clientX, ie.clientY);
    } : null,
    onState: (q) => m()(q),
    sweepStart: (q, ie) => y()(q, ie),
    sweepMove: (q) => _()(q),
    sweepEnd: () => b()(),
    activate: async (q, ie, Te, Ae) => {
      if (ie.target.closest(".dirchip")) {
        h()(q);
        return;
      }
      if (!ie.target.closest(".chip")) {
        f()(q, Te, Ae, ie.shiftKey);
        return;
      }
      const ve = Z[q.o ?? "null"];
      q.o = await p()(q, ve), C(Te, q);
    }
  }), N = r(), R.setSweeping(c()), R.setActive(l()), () => R?.destroy())), Ot(() => {
    R?.setSweeping(c());
  }), Ot(() => {
    const q = r(), ie = a(), Te = l(), Ae = o();
    R && (R.setActive(Te), Te && (R.setLook(Ae), q !== N && (N = q, R.reset()), ie !== null && R.setTotal(ie)));
  });
  function I(q) {
    return R?.walkTo(q);
  }
  function B() {
    return R?.refresh();
  }
  function W(q) {
    return R?.at(q);
  }
  function re(q) {
    R?.focus(q);
  }
  async function he(q) {
    return await R?.indexOf(q) ?? -1;
  }
  function pe(q) {
    R?.flash(q);
  }
  function xe(q, ie) {
    return R?.itemsBetween(q, ie) ?? [];
  }
  let de = "";
  Ot(() => {
    const q = i().join(`
`);
    !R || q === de || (de = q, R.refill());
  });
  let P = null;
  Ot(() => {
    const q = u();
    !R || q === P || (P = q, R.refill());
  });
  var U = {
    walkTo: I,
    refresh: B,
    tileAt: W,
    focusTile: re,
    indexOf: he,
    flash: pe,
    itemsBetween: xe
  }, K = nh();
  let J;
  var ue = d(K);
  return Nn(ue, (q) => w(A, q), () => n(A)), Nn(K, (q) => w(M, q), () => n(M)), j(() => {
    J = je(K, 1, "canvas", null, J, { selecting: c(), framed: o() === "framed" }), Ce(K, "hidden", !l());
  }), x(e, K), vt(U);
}
var rh = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), ah = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), sh = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), oh = /* @__PURE__ */ T('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), lh = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), ih = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ch = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function uh(e, t) {
  ft(t, !0);
  let r = oe(t, "rows", 19, () => []), a = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), o = oe(t, "picked", 3, null), l = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function c(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : zl(a(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, g = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var p = Cn(), h = Be(p);
  {
    var m = (y) => {
      var _ = ch(), b = d(_), M = d(b), A = d(M);
      {
        var R = (C) => {
          var F = rh();
          x(C, F);
        };
        Q(A, (C) => {
          n(i) && C(R);
        });
      }
      var N = v(A), G = d(N), Z = v(N, 3);
      {
        var ae = (C) => {
          var F = ah(), D = d(F);
          j(() => E(D, t.screen.heading[1])), x(C, F);
        };
        Q(Z, (C) => {
          t.screen.heading[1] && C(ae);
        });
      }
      var L = v(b);
      et(L, 21, r, An, (C, F, D) => {
        const I = /* @__PURE__ */ Y(() => n(u).get(n(F).key));
        var B = ih();
        let W;
        var re = d(B);
        {
          var he = (se) => {
            const we = /* @__PURE__ */ Y(() => l().has(n(F).key));
            var Re = sh(), Ie = d(Re);
            let $e;
            var Je = d(Ie);
            j(
              (ge) => {
                $e = je(Ie, 1, "tick svelte-1v3p82v", null, $e, { on: n(we) }), Ce(Ie, "aria-checked", n(we)), Ce(Ie, "aria-label", `select ${ge ?? ""}`), E(Je, n(we) ? "✓" : "");
              },
              [() => c(n(F))]
            ), ee("click", Ie, (ge) => {
              ge.stopPropagation(), t.oncheck(n(F), D, ge.shiftKey);
            }), x(se, Re);
          };
          Q(re, (se) => {
            n(i) && se(he);
          });
        }
        var pe = v(re), xe = d(pe);
        let de;
        var P = d(xe), U = v(xe), K = v(U);
        {
          var J = (se) => {
            var we = oh();
            x(se, we);
          };
          Q(K, (se) => {
            n(F).scope === "whole inventory" && se(J);
          });
        }
        var ue = v(pe), q = d(ue), ie = v(ue), Te = d(ie), Ae = v(ie);
        {
          var ve = (se) => {
            var we = lh(), Re = d(we);
            j(() => E(Re, n(F).detail ?? "")), x(se, we);
          };
          Q(Ae, (se) => {
            t.screen.heading[1] && se(ve);
          });
        }
        j(
          (se, we, Re) => {
            W = je(B, 1, "svelte-1v3p82v", null, W, {
              picked: o() === n(F).key,
              clickable: t.screen.sheet !== !1
            }), de = je(xe, 1, "mark svelte-1v3p82v", null, de, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Ce(xe, "title", g[n(I)] ?? ""), E(P, f[n(I)] ?? ""), E(U, `${se ?? ""} `), E(q, we), E(Te, Re);
          },
          [
            () => c(n(F)),
            () => We(n(F).paths),
            () => Ut(n(F).bytes)
          ]
        ), ee("click", B, () => t.onpick(n(F))), x(C, B);
      }), j(() => E(G, t.screen.heading[0] ?? "")), x(y, _);
    };
    Q(h, (y) => {
      r().length && y(m);
    });
  }
  x(e, p), vt();
}
bt(["click"]);
var dh = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"> </button>'), fh = /* @__PURE__ */ T('<span class="twisty leaf svelte-pucy57">·</span>'), vh = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), hh = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), ph = /* @__PURE__ */ T('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), gh = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), _h = /* @__PURE__ */ T('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), bh = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), mh = /* @__PURE__ */ T('<div class="tree svelte-pucy57"></div>');
function wh(e, t) {
  ft(t, !0);
  let r = oe(t, "version", 3, 0), a = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), o = oe(t, "busy", 3, !1), l = /* @__PURE__ */ $(lt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(lt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(lt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(lt(/* @__PURE__ */ new Set()));
  async function f(_) {
    w(c, new Set(n(c)).add(_), !0);
    const b = await t.onload(_), M = new Map(n(l)), A = new Set(n(u));
    b ? (M.set(_, b), A.delete(_)) : A.add(_), w(l, M, !0), w(u, A, !0), w(c, new Set([...n(c)].filter((R) => R !== _)), !0);
  }
  function g(_) {
    if (n(i).has(_)) {
      w(i, new Set([...n(i)].filter((b) => b !== _)), !0);
      return;
    }
    w(i, new Set(n(i)).add(_), !0), n(l).has(_) || f(_);
  }
  let p = -1;
  Ot(() => {
    const _ = r();
    if (_ !== p) {
      p = _, n(i).has(t.root) || w(i, new Set(n(i)).add(t.root), !0);
      for (const b of n(i)) f(b);
    }
  });
  const h = /* @__PURE__ */ Y(() => {
    const _ = [], b = (N, G, Z, ae, L, C) => {
      const F = n(l).get(N), D = n(i).has(N);
      if (_.push({
        key: N,
        name: G,
        depth: Z,
        paths: ae,
        bytes: L,
        deeper: C,
        expanded: D,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(c).has(N),
        failed: n(u).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ls(a(), N)
      }), !(!D || !F))
        for (const I of F.children)
          b(I.path, I.name, Z + 1, I.paths, I.bytes, I.deeper);
    }, M = n(l).get(t.root), A = M ? M.children.reduce((N, G) => N + G.paths, 0) + M.here.paths : 0, R = M ? M.children.reduce((N, G) => N + G.bytes, 0) + M.here.bytes : 0;
    return b(t.root, t.root, 0, A, R, !0), _;
  }), m = 8;
  var y = mh();
  et(y, 21, () => n(h), (_) => _.key, (_, b) => {
    var M = bh(), A = Be(M);
    let R;
    var N = d(A);
    let G;
    var Z = v(N, 2);
    {
      var ae = (K) => {
        var J = dh(), ue = d(J);
        j(() => {
          Ce(J, "aria-expanded", n(b).expanded), Ce(J, "aria-label", `${n(b).expanded ? "collapse" : "expand"} ${n(b).name ?? ""}`), Ce(J, "title", n(b).expanded ? "collapse" : "expand"), E(ue, n(b).loading ? "·" : n(b).expanded ? "▾" : "▸");
        }), ee("click", J, () => g(n(b).key)), x(K, J);
      }, L = (K) => {
        var J = fh();
        x(K, J);
      };
      Q(Z, (K) => {
        n(b).deeper ? K(ae) : K(L, -1);
      });
    }
    var C = v(Z, 2);
    {
      var F = (K) => {
        var J = vh(), ue = d(J);
        j(() => E(ue, n(b).key)), x(K, J);
      }, D = (K) => {
        var J = hh(), ue = d(J);
        j(() => {
          Ce(J, "title", `Show every kept file under ${n(b).key ?? ""}`), E(ue, n(b).name);
        }), ee("click", J, () => t.onpick(n(b))), x(K, J);
      };
      Q(C, (K) => {
        n(b).depth === 0 ? K(F) : K(D, -1);
      });
    }
    var I = v(C, 2), B = d(I), W = v(I, 2), re = d(W), he = v(W, 2), pe = v(A, 2);
    {
      var xe = (K) => {
        var J = ph();
        let ue;
        j((q) => ue = Rt(J, "", ue, q), [
          () => ({
            "padding-left": `${Math.min(n(b).depth, m) * 11 + 18}px`
          })
        ]), x(K, J);
      }, de = (K) => {
        var J = gh();
        let ue;
        var q = d(J);
        j(
          (ie, Te, Ae) => {
            ue = Rt(J, "", ue, ie), E(q, `${Te ?? ""} directly here · ${Ae ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(b).depth, m) * 11 + 18}px`
            }),
            () => We(n(b).here.paths),
            () => Ut(n(b).here.bytes)
          ]
        ), x(K, J);
      };
      Q(pe, (K) => {
        n(b).expanded && n(b).failed ? K(xe) : n(b).expanded && n(b).here && n(b).here.paths > 0 && K(de, 1);
      });
    }
    var P = v(pe, 2);
    {
      var U = (K) => {
        var J = _h();
        let ue;
        j((q) => ue = Rt(J, "", ue, q), [
          () => ({
            "padding-left": `${Math.min(n(b).depth, m) * 11 + 18}px`
          })
        ]), x(K, J);
      };
      Q(P, (K) => {
        n(b).truncated && K(U);
      });
    }
    j(
      (K, J, ue) => {
        R = je(A, 1, "row svelte-pucy57", null, R, {
          picked: s() === n(b).key,
          gone: n(b).excluded
        }), G = Rt(N, "", G, K), E(B, J), E(re, ue), he.disabled = o() || n(b).excluded || n(b).depth === 0, Ce(he, "title", n(b).depth === 0 ? "The library root is not excludable from here." : n(b).excluded ? "already excluded" : `Exclude everything under ${n(b).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(b).depth, m) * 11}px` }),
        () => We(n(b).paths),
        () => Ut(n(b).bytes)
      ]
    ), ee("click", he, () => t.onexclude(n(b))), x(_, M);
  }), x(e, y), vt();
}
bt(["click"]);
var yh = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), xh = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), kh = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Sh = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Eh = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Th = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), Mh = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Ah = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Rh(e, t) {
  ft(t, !0);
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
        ["headerSide", "Sides", 0, (D) => Math.floor(D / 2), 1],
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
  let i = /* @__PURE__ */ $(lt(du())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), f = /* @__PURE__ */ $(lt(Nl())), g = /* @__PURE__ */ $(lt(window.innerWidth));
  const p = (D) => n(f) === "light" ? D.light : D.dark, h = (D) => D in or ? or : Bn, m = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, y = /* @__PURE__ */ Y(() => JSON.stringify(n(i), null, 2));
  hn(() => {
    const D = localStorage.getItem(r);
    if (D)
      try {
        w(i, Ya(JSON.parse(D)), !0);
        return;
      } catch {
      }
    Os();
  });
  function _(D) {
    w(i, Ya({ ...n(i), ...D }), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(u, !1);
  }
  function b(D) {
    w(i, Ya(D), !0), localStorage.setItem(r, JSON.stringify(n(i))), w(u, !1);
  }
  function M(D) {
    _({ [D]: h(D)[D] });
  }
  function A() {
    w(f, jl(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(n(y)), w(u, !0);
  }
  var N = Ah();
  let G;
  var Z = d(N), ae = v(d(Z), 4), L = d(ae), C = v(Z, 2);
  {
    var F = (D) => {
      var I = Mh();
      {
        const Ie = (Je, ge = Mn, Me = Mn, Qe = Mn) => {
          var Ue = yh();
          let Ve;
          j(() => {
            Ve = je(Ue, 1, "undo svelte-1hh0fwb", null, Ve, { idle: !Me() }), Ce(Ue, "aria-label", `Reset ${ge() ?? ""}`);
          }), ee("click", Ue, function(...Ge) {
            Qe()?.apply(this, Ge);
          }), x(Je, Ue);
        };
        var B = v(d(I), 2);
        et(B, 17, () => a, An, (Je, ge) => {
          var Me = kh(), Qe = d(Me), Ue = d(Qe), Ve = v(Qe, 2), Ge = d(Ve), Ze = v(Ve, 2);
          et(Ze, 17, () => n(ge).rows, An, (it, st) => {
            var ht = /* @__PURE__ */ Y(() => Cr(n(st), 5));
            let gt = () => n(ht)[0], tt = () => n(ht)[1], Tt = () => n(ht)[2], xt = () => n(ht)[3], jt = () => n(ht)[4];
            const Mt = /* @__PURE__ */ Y(() => n(i)[gt()] !== h(gt())[gt()]), fe = /* @__PURE__ */ Y(() => typeof xt() == "function" ? xt()(n(g)) : xt());
            var Le = xh();
            let De;
            var O = d(Le), H = d(O), le = v(O, 2), me = v(le, 2), Pe = v(me, 2);
            Ie(Pe, tt, () => n(Mt), () => () => M(gt())), j(() => {
              De = je(Le, 1, "row svelte-1hh0fwb", null, De, { moved: n(Mt) }), E(H, tt()), Ce(le, "min", Tt()), Ce(le, "max", n(fe)), Ce(le, "step", jt()), Ce(le, "aria-label", tt()), Er(le, n(i)[gt()]), Ce(me, "min", Tt()), Ce(me, "max", n(fe)), Ce(me, "step", jt()), Ce(me, "aria-label", `${tt() ?? ""} value`), Er(me, n(i)[gt()]);
            }), ee("input", le, (ze) => _({ [gt()]: Number(ze.currentTarget.value) })), ee("input", me, (ze) => _({ [gt()]: Number(ze.currentTarget.value) })), x(it, Le);
          }), j(() => {
            E(Ue, n(ge).title), E(Ge, n(ge).note);
          }), x(Je, Me);
        });
        var W = v(B, 2), re = d(W), he = v(W, 2), pe = d(he), xe = v(he, 2);
        et(xe, 17, () => uu, An, (Je, ge) => {
          const Me = /* @__PURE__ */ Y(() => p(n(ge))), Qe = /* @__PURE__ */ Y(() => n(i)[n(Me)]), Ue = /* @__PURE__ */ Y(() => n(ge).base[n(Me)]);
          var Ve = Eh(), Ge = d(Ve), Ze = d(Ge), it = v(Ze), st = d(it), ht = v(Ge, 2), gt = d(ht), tt = v(ht, 2);
          et(tt, 17, () => o, An, (Mt, fe) => {
            var Le = /* @__PURE__ */ Y(() => Cr(n(fe), 3));
            let De = () => n(Le)[0], O = () => n(Le)[1], H = () => n(Le)[2];
            const le = /* @__PURE__ */ Y(() => n(Qe)[De()] !== n(Ue)[De()]);
            var me = Sh();
            let Pe;
            var ze = d(me), Fe = d(ze), X = v(ze, 2), ce = v(X, 2), ke = v(ce, 2);
            Ie(ke, O, () => n(le), () => () => _({
              [n(Me)]: { ...n(Qe), [De()]: n(Ue)[De()] }
            })), j(() => {
              Pe = je(me, 1, "row svelte-1hh0fwb", null, Pe, { moved: n(le) }), E(Fe, O()), Ce(X, "max", H()), Ce(X, "step", H() === 1 ? 0.01 : 1), Ce(X, "aria-label", `${n(f) ?? ""} ${s[n(ge).dark].title ?? ""} ${O() ?? ""}`), Er(X, n(Qe)[De()]), Ce(ce, "max", H()), Ce(ce, "step", H() === 1 ? 0.01 : 1), Ce(ce, "aria-label", `${n(f) ?? ""} ${s[n(ge).dark].title ?? ""} ${O() ?? ""} value`), Er(ce, n(Qe)[De()]);
            }), ee("input", X, (Se) => _({
              [n(Me)]: {
                ...n(Qe),
                [De()]: Number(Se.currentTarget.value)
              }
            })), ee("input", ce, (Se) => _({
              [n(Me)]: {
                ...n(Qe),
                [De()]: Number(Se.currentTarget.value)
              }
            })), x(Mt, me);
          });
          var Tt = v(tt, 2);
          let xt;
          var jt = d(Tt);
          j(
            (Mt, fe) => {
              E(Ze, `${s[n(ge).dark].title ?? ""} `), E(st, n(f)), E(gt, s[n(ge).dark].note), xt = Rt(Tt, "", xt, Mt), E(jt, fe);
            },
            [
              () => ({ background: m(n(Qe)) }),
              () => m(n(Qe))
            ]
          ), x(Je, Ve);
        });
        var de = v(xe, 2), P = v(d(de), 4);
        let $e;
        var U = d(P), K = d(U), J = v(U, 2);
        Ie(J, () => "Blur at the edge", () => n(i).blurEdge !== or.blurEdge, () => () => M("blurEdge"));
        var ue = v(de, 2), q = v(d(ue), 4);
        et(q, 21, () => l, An, (Je, ge) => {
          var Me = /* @__PURE__ */ Y(() => Cr(n(ge), 2));
          let Qe = () => n(Me)[0], Ue = () => n(Me)[1];
          var Ve = Th(), Ge = d(Ve), Ze = d(Ge), it = v(Ge);
          j(() => {
            E(Ze, Qe()), E(it, ` — ${Ue() ?? ""}`);
          }), x(Je, Ve);
        });
        var ie = v(ue, 2), Te = v(d(ie), 4), Ae = d(Te), ve = v(Ae, 2), se = v(ve, 2), we = d(se), Re = v(Te, 2);
        j(() => {
          E(re, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), E(pe, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), $e = je(P, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: n(i).blurEdge !== or.blurEdge }), Gc(K, n(i).blurEdge), E(we, n(u) ? "Copied" : "Copy"), Er(Re, n(y));
        }), ee("click", he, A), ee("change", K, (Je) => _({ blurEdge: Je.currentTarget.checked })), ee("click", Ae, () => b(Bn)), ee("click", ve, () => b(or)), ee("click", se, R);
      }
      x(D, I);
    };
    Q(C, (D) => {
      n(c) && D(F);
    });
  }
  j(() => {
    G = je(N, 1, "tuner svelte-1hh0fwb", null, G, { folded: !n(c) }), Ce(ae, "title", n(c) ? "Fold away" : "Open"), E(L, n(c) ? "–" : "+");
  }), xl("innerWidth", (D) => w(g, D, !0)), ee("click", ae, () => w(c, !n(c))), x(e, N), vt();
}
bt(["click", "input", "change"]);
function es(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Ph = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), Ch = /* @__PURE__ */ T('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), Oh = /* @__PURE__ */ T('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), Lh = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">loading…</div>'), Nh = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), jh = /* @__PURE__ */ T('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), Ih = /* @__PURE__ */ T('<p class="blurb"> </p>'), Fh = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), zh = /* @__PURE__ */ T('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), Dh = /* @__PURE__ */ T('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), qh = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), Bh = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Hh = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Uh = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), Yh = /* @__PURE__ */ T("<div> </div>"), Kh = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function Wh(e, t) {
  ft(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ $("grid"), s = /* @__PURE__ */ $(0), o = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ $(lt([])), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null), u = /* @__PURE__ */ $(lt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(!1), y = /* @__PURE__ */ $(!1), _ = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(!1), M = /* @__PURE__ */ $(lt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ $(null), R = /* @__PURE__ */ $(0), N = /* @__PURE__ */ $(null), G = /* @__PURE__ */ $(lt({})), Z = /* @__PURE__ */ $("newest"), ae = /* @__PURE__ */ $(lt(sf())), L = /* @__PURE__ */ $(null), C = /* @__PURE__ */ $(null), F = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(lt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const B = /* @__PURE__ */ Y(() => n(F) ? n(D) : n(C)), W = /* @__PURE__ */ Y(() => n(F) ? n(I) : n(M));
  let re = /* @__PURE__ */ $(null), he = /* @__PURE__ */ $(!1), pe = /* @__PURE__ */ $(lt([])), xe = /* @__PURE__ */ $(null), de = null;
  const P = /* @__PURE__ */ Y(() => go[n(s)]), U = /* @__PURE__ */ Y(() => n(P).table !== !1), K = /* @__PURE__ */ Y(() => n(U) || n(P).tree === !0), J = /* @__PURE__ */ Y(() => n(P).sheet !== !1 && (n(c) !== null || !n(K))), ue = /* @__PURE__ */ Y(() => ({
    sort: n(Z),
    ...mo(n(ae)),
    ...Object.fromEntries(Object.entries(n(G)).filter(([, S]) => S.length > 0))
  })), q = /* @__PURE__ */ Y(() => n(G).kind?.length ? { kind: n(G).kind } : {}), ie = /* @__PURE__ */ Y(() => ({
    sort: "oldest",
    day: n(F)?.day,
    ...mo(n(ae)),
    ...n(q)
  })), Te = /* @__PURE__ */ Y(() => n(ae).on ? n(ae).look : "plain"), Ae = /* @__PURE__ */ Y(() => n(pe).map((S) => S.key)), ve = /* @__PURE__ */ Y(() => Tv(n(pe))), se = /* @__PURE__ */ Y(() => Bl(n(ae)));
  Ot(() => {
    n(se), Qt(() => {
      w(pe, [], !0);
    });
  }), Ot(() => {
    n(ue), Qt(() => {
      w(xe, null);
    });
  });
  const we = /* @__PURE__ */ Y(() => n(a) === "grid" ? `grid:${JSON.stringify(n(ue))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Re = /* @__PURE__ */ Y(() => n(P).rule === !1 || n(u).size === 0 ? [] : n(l).filter((S) => n(u).has(S.key)).map((S) => n(P).toRule(S, n(o))).filter((S) => S && zl(n(g)?.rules ?? [], S) !== "exclude")), Ie = /* @__PURE__ */ Y(() => (n(g)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), $e = $c();
  function Je(S) {
    w(A, String(S), !0);
  }
  async function ge(S) {
    try {
      return w(A, null), await S();
    } catch (ne) {
      return Je(ne), null;
    }
  }
  const Me = eu(
    () => {
      w(y, !0), ge(async () => {
        const S = n(c)?.at === "end" || n(c)?.at === void 0 ? void 0 : 0, { stale: ne, value: Ee } = await $e(() => yt.counts(n(c), S));
        ne || w(g, Ee, !0);
      }).finally(() => {
        w(y, !1);
      });
    },
    220
  );
  async function Qe() {
    w(p, "loading");
    const S = await ge(() => yt.files());
    w(p, S, !0), w(m, !1), w(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ue(S = !1) {
    if (n(a) !== "triage" || !n(U)) {
      w(l, [], !0);
      return;
    }
    w(b, !0);
    const ne = n(P).name === "source_folder" && n(o) ? { root: n(o) } : {};
    S && (ne.live = "1");
    const Ee = await ge(() => yt.screen(n(P).name, ne));
    w(l, Ee?.rows ?? [], !0), w(b, !1);
  }
  let Ve = !1;
  Ot(() => {
    n(s), n(a), Qt(() => {
      w(i, null), w(c, null), w(o, null), st(), n(a) === "triage" && (Ue(), Me.now(), Ve || (Ve = !0, Qe()));
    });
  }), Ot(() => {
    n(o), Qt(() => {
      n(a) === "triage" && (st(), Ue());
    });
  }), hn(() => {
    ge(async () => {
      w(N, await yt.facets(), !0);
    });
  }), Ot(() => {
    if (!n(N)) return;
    const S = n(N).stacking?.levels ?? [];
    Qt(() => {
      const ne = of(n(ae), S);
      ne !== n(ae) && w(ae, bo(ne), !0);
    });
  });
  function Ge(S, ne) {
    w(G, { ...n(G), [S]: ne }, !0);
  }
  function Ze(S) {
    if (n(P).sheet !== !1) {
      if (n(P).drill && !n(o)) {
        w(i, S.key, !0), w(
          c,
          {
            ...n(P).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(o, S.key, !0);
        return;
      }
      w(i, S.key, !0), w(
        c,
        {
          ...n(P).toRule(S, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Me();
    }
  }
  function it(S, ne, Ee) {
    const dt = new Set(n(u)), mt = !dt.has(S.key), Vt = Ee && n(f) !== null ? n(l).findIndex((At) => At.key === n(f)) : -1, [Pt, Yt] = Vt < 0 ? [ne, ne] : Vt < ne ? [Vt, ne] : [ne, Vt];
    for (let At = Pt; At <= Yt; At++)
      mt ? dt.add(n(l)[At].key) : dt.delete(n(l)[At].key);
    w(u, dt, !0), w(f, S.key, !0);
  }
  function st() {
    w(u, /* @__PURE__ */ new Set(), !0), w(f, null);
  }
  function ht(S) {
    w(c, S, !0), w(
      i,
      null
      // it no longer corresponds to a row
    ), Me();
  }
  function gt(S = !1) {
    w(c, null), w(i, null), S && w(o, null), Me.now();
  }
  async function tt() {
    w(
      m,
      !0
      // the distinct-content number now says so on its face
    ), uc(R), await Ue(), Me.now();
  }
  async function Tt() {
    if (!n(c)) return;
    w(_, !0);
    const S = n(c).at === "end" ? void 0 : 0, ne = await ge(() => yt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(P).id} ${n(P).title}`
      },
      S
    ));
    w(_, !1), ne && (w(c, null), w(i, null), await tt());
  }
  async function xt() {
    const S = n(Re);
    if (!S.length) {
      st();
      return;
    }
    w(_, !0);
    for (const ne of S)
      if (!await ge(() => yt.addRule({
        column: ne.column,
        op: ne.op,
        value: ne.value,
        decision: "exclude",
        note: `screen ${n(P).id} ${n(P).title}`
      }))) break;
    w(_, !1), st(), w(c, null), w(i, null), await tt();
  }
  async function jt(S) {
    if (!S || Ls(n(Ie), S)) return;
    w(_, !0);
    const ne = await ge(() => yt.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${n(P).id} ${n(P).title}`
    }));
    w(_, !1), ne && await tt();
  }
  const Mt = (S) => jt(Fl(S.p ?? "")), fe = (S) => jt(S.key);
  async function Le(S) {
    w(_, !0), await ge(() => yt.deleteRule(S.id)), w(_, !1), await tt();
  }
  async function De(S, ne) {
    w(_, !0), await ge(() => yt.moveRule(S.id, ne)), w(_, !1), await tt();
  }
  async function O() {
    await ge(async () => {
      w(N, await yt.facets(), !0);
    });
  }
  async function H(S, ne) {
    const Ee = await ge(() => yt.override(S.s, ne));
    return Ee ? (w(m, !0), Me(), Ee.decision) : S.o ?? null;
  }
  async function le(S) {
    if (n(a) !== "grid") return yt.page(n(c), S);
    const ne = n(we), Ee = S ? 1e3 : 200, dt = await yt.photos({ limit: Ee, ...n(ue), ...S || {} });
    return n(pe).length && ne === n(we) && w(pe, kv(n(pe), dt.photos.map(_a)), !0), dt;
  }
  const me = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function Pe(S, ne, Ee, dt = !1) {
    if (n(a) === "grid") {
      if (n(he) && !n(F)) {
        if (dt && n(xe) !== null) {
          const mt = n(C)?.itemsBetween(n(xe), Ee) ?? [];
          w(pe, yo(n(pe), mt.map(_a), !Fe(S)), !0);
        } else
          w(pe, Ev(n(pe), _a(S)), !0);
        w(xe, Ee, !0);
        return;
      }
      ze(S, ne, Ee);
      return;
    }
    ge(() => yt.revealOrigin(S.id));
  }
  function ze(S, ne, Ee) {
    w(
      L,
      {
        name: S.k ?? null,
        frames: me(S),
        cover: S.id,
        origin: ne && $v(ne),
        prints: ne ? eh(ne) : /* @__PURE__ */ new Map(),
        at: Ee,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const Fe = (S) => n(pe).some((ne) => ne.key === Fs(S));
  function X(S, ne) {
    de = {
      from: n(pe),
      adding: S === null || !Fe(S)
    }, ne !== null && w(xe, ne, !0);
  }
  function ce(S) {
    w(pe, yo(de.from, S.map(_a), de.adding), !0);
  }
  function ke() {
    de = null;
  }
  function Se() {
    w(pe, [], !0), w(xe, null);
  }
  const Oe = /* @__PURE__ */ Y(() => n(L) !== null && es(n(L).at, -1, n(W).count, n(W).exhausted) !== null), ye = /* @__PURE__ */ Y(() => n(L) !== null && es(n(L).at, 1, n(W).count, n(W).exhausted) !== null), Ne = 120;
  let ot = !1, ct = 0;
  async function nt(S, ne = !1) {
    const Ee = performance.now();
    if (!n(L) || ot || ne && Ee - ct < Ne) return;
    const dt = es(n(L).at, S, n(W).count, n(W).exhausted);
    if (dt !== null) {
      ct = Ee, ot = !0;
      try {
        const mt = await n(B)?.walkTo(dt);
        if (!mt || !n(L)) return;
        ze(mt.item, mt.tile, dt);
      } finally {
        ot = !1;
      }
    }
  }
  async function Ke() {
    const S = n(L)?.at ?? null;
    w(L, null), await Ma(), S !== null && n(B)?.focusTile(S);
  }
  function rt(S) {
    ge(() => yt.revealPhoto(S.id));
  }
  let pt = /* @__PURE__ */ $(!1);
  async function Xt(S) {
    if (n(pt)) return !1;
    w(pt, !0);
    try {
      return await ge(async () => (await yt.fixStack(S), !0)) ? (n(
        F
        // hidden, so it waits until it is shown
      ) && n(C)?.refresh(), await n(B)?.refresh(), !0) : !1;
    } finally {
      w(pt, !1);
    }
  }
  async function kt(S, ne) {
    const { frames: Ee, cover: dt, taken: mt } = n(L), Vt = S === "cover" ? Of(Ee, ne) : S === "remove" ? Lf(ne) : Nf(Ee, mt);
    if (!await Xt(Vt) || !n(L)) return;
    const Pt = S === "remove" ? Ee.filter((Dt) => Dt.id !== ne.id) : Ee, Yt = S === "cover" ? ne : Pt.find((Dt) => Dt.id === dt) ?? Pt[0], At = await n(B)?.indexOf(Yt.id) ?? -1;
    if (!n(L)) return;
    if (At < 0) {
      w(L, null);
      return;
    }
    const { item: Wn, tile: Sn } = n(B).tileAt(At);
    ze(Wn, Sn, At), n(L).still = !0, n(L).taken = S === "remove" ? [...mt, ne.s] : S === "reset" ? [] : mt;
  }
  async function _t() {
    const [S] = n(pe)[0].ids;
    if (!await Xt(Cf(n(pe)))) return;
    Se();
    const ne = await n(C)?.indexOf(S) ?? -1;
    ne >= 0 && n(C).flash(ne);
  }
  function It(S, ne, Ee, dt, mt) {
    w(re, { item: S, tile: ne, at: Ee, x: dt, y: mt }, !0);
  }
  function k({ item: S, tile: ne, at: Ee }) {
    return [
      { label: "Open", run: () => ze(S, ne, Ee) },
      ...n(F) ? [] : [{ label: "Same day", run: () => be(S.id, Ee) }],
      { label: "Show in folder", run: () => rt(S) }
    ];
  }
  const z = (S) => yt.day({ photo: S, ...n(q) }).catch(() => null), V = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function te(S) {
    const ne = await ge(() => yt.day({ ...S, ...n(q) }));
    return ne && !ne.day && Je("That photo has no date, so it is not in any day."), ne?.day ? ne : null;
  }
  let _e = null;
  async function be(S, ne) {
    const Ee = await te({ photo: S });
    !Ee || n(F) || (w(L, null), _e = ne, history.pushState({ photo: S, entered: !0 }, "", V(Ee.day)), w(F, { ...Ee, photo: S }, !0));
  }
  async function qe(S) {
    const ne = await te({ day: S });
    !ne || !n(F) || (history.replaceState({ ...history.state, photo: null }, "", V(ne.day)), w(F, { ...ne, photo: null }, !0));
  }
  function ut() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", V(null)), Ft();
  }
  async function Ft() {
    w(L, null), w(re, null), n(F) && (w(F, null), await Ma(), _e !== null && n(C)?.flash(_e), _e = null);
  }
  async function Ht() {
    const S = new URLSearchParams(location.search).get("day"), ne = S ? await te({ day: S }) : null;
    if (!ne) {
      Ft();
      return;
    }
    w(L, null), w(re, null), w(F, { ...ne, photo: history.state?.photo ?? null }, !0);
  }
  hn(Ht), Ot(() => {
    const S = n(F)?.photo, ne = n(D);
    !S || !ne || Qt(async () => {
      const Ee = await ne.indexOf(S);
      Ee < 0 || n(F)?.photo !== S || (await ne.walkTo(Ee), ne.flash(Ee));
    });
  });
  const In = (S) => yt.photos({ limit: 500, ...n(ie), ...S || {} });
  function Br() {
    ge(() => navigator.clipboard.writeText(Av(
      {
        stacking: n(ae),
        sort: n(Z),
        filters: n(G)
      },
      n(pe)
    )));
  }
  var ua = Kh();
  Wt("popstate", Zt, Ht);
  var da = Be(ua);
  {
    var at = (S) => {
      {
        let ne = /* @__PURE__ */ Y(() => n(ae).on && n(pe).length > 1 ? _t : null);
        Pf(S, {
          get facets() {
            return n(N);
          },
          get filters() {
            return n(G);
          },
          get sort() {
            return n(Z);
          },
          get stacking() {
            return n(ae);
          },
          get total() {
            return n(W).total;
          },
          get tiles() {
            return n(W).tiles;
          },
          get stacked() {
            return n(W).stacked;
          },
          get loading() {
            return n(W).loading;
          },
          get day() {
            return n(F);
          },
          onday: qe,
          onleaveday: ut,
          get selecting() {
            return n(he);
          },
          get selectedTally() {
            return n(ve);
          },
          onfilter: Ge,
          onsort: (Ee) => w(Z, Ee, !0),
          onstack: (Ee) => w(ae, bo(Ee), !0),
          onclear: () => w(G, {}, !0),
          onselecting: (Ee) => {
            w(he, Ee, !0), Ee || Se();
          },
          onshare: Br,
          get onstackthese() {
            return n(ne);
          },
          get fixing() {
            return n(pt);
          },
          ondeselect: Se,
          ontriage: () => w(a, "triage")
        });
      }
    };
    Q(da, (S) => {
      n(a) === "grid" && S(at);
    });
  }
  var zt = v(da, 2);
  {
    var fa = (S) => {
      Rh(S, {});
    };
    Q(zt, (S) => {
      r && S(fa);
    });
  }
  var _r = v(zt, 2);
  let zs;
  var Ds = d(_r);
  {
    var Hl = (S) => {
      var ne = jh(), Ee = d(ne), dt = d(Ee), mt = v(Ee, 2);
      et(mt, 21, () => go, An, (Dt, pn, Gn) => {
        var Xn = Ph();
        let br;
        var mr = d(Xn), wt = d(mr), en = v(mr, 1, !0);
        j(() => {
          br = je(Xn, 1, "nav svelte-1n46o8q", null, br, { on: Gn === n(s) }), E(wt, n(pn).id), E(en, n(pn).title);
        }), ee("click", Xn, () => w(s, Gn, !0)), x(Dt, Xn);
      });
      var Vt = v(mt, 2);
      {
        var Pt = (Dt) => {
          var pn = Nh(), Gn = Be(pn), Xn = d(Gn);
          {
            var br = (Kt) => {
              var Jt = Ch(), wr = Be(Jt), Hr = /* @__PURE__ */ Y(() => gt.bind(null, !0)), ja = v(wr, 2), Ia = d(ja);
              j(() => E(Ia, `inside ${n(o) ?? ""}`)), ee("click", wr, function(...Fa) {
                n(Hr)?.apply(this, Fa);
              }), x(Kt, Jt);
            }, mr = (Kt) => {
              var Jt = Oh(), wr = d(Jt);
              j(() => E(wr, n(P).relive)), ee("click", Jt, () => Ue(!0)), x(Kt, Jt);
            };
            Q(Xn, (Kt) => {
              n(P).drill && n(o) ? Kt(br) : n(P).relive && Kt(mr, 1);
            });
          }
          var wt = v(Gn, 2);
          {
            var en = (Kt) => {
              var Jt = Lh();
              x(Kt, Jt);
            };
            Q(wt, (Kt) => {
              n(b) && Kt(en);
            });
          }
          var Vn = v(wt, 2);
          {
            let Kt = /* @__PURE__ */ Y(() => n(g)?.rules ?? []);
            uh(Vn, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(P);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Kt);
              },
              get picked() {
                return n(i);
              },
              onpick: Ze,
              oncheck: it
            });
          }
          x(Dt, pn);
        };
        Q(Vt, (Dt) => {
          n(U) && Dt(Pt);
        });
      }
      var Yt = v(Vt, 2);
      {
        var At = (Dt) => {
          wh(Dt, {
            get root() {
              return zr;
            },
            get version() {
              return n(R);
            },
            get excludedDirs() {
              return n(Ie);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(_);
            },
            onload: (pn) => ge(() => yt.tree(pn)),
            onpick: Ze,
            onexclude: fe
          });
        };
        Q(Yt, (Dt) => {
          n(P).tree && Dt(At);
        });
      }
      var Wn = v(Yt, 2);
      {
        let Dt = /* @__PURE__ */ Y(() => n(g)?.rules ?? []), pn = /* @__PURE__ */ Y(() => n(g)?.unmatched ?? null);
        xv(Wn, {
          get rules() {
            return n(Dt);
          },
          get unmatched() {
            return n(pn);
          },
          get busy() {
            return n(_);
          },
          ondelete: Le,
          onmove: De
        });
      }
      var Sn = v(Wn, 2);
      dv(Sn, { oncomplete: O }), ee("click", dt, () => w(a, "grid")), x(S, ne);
    };
    Q(Ds, (S) => {
      n(a) === "triage" && S(Hl);
    });
  }
  var Ul = v(Ds, 2), qs = d(Ul);
  {
    var Yl = (S) => {
      var ne = qh(), Ee = Be(ne), dt = d(Ee), mt = v(Ee, 2), Vt = d(mt), Pt = v(mt, 2);
      {
        var Yt = (wt) => {
          var en = Ih(), Vn = d(en);
          j(() => E(Vn, n(P).note)), x(wt, en);
        };
        Q(Pt, (wt) => {
          n(P).note && wt(Yt);
        });
      }
      var At = v(Pt, 2);
      {
        var Wn = (wt) => {
          tv(wt, {
            get screen() {
              return n(P);
            }
          });
        };
        Q(At, (wt) => {
          n(P).name === "dimensions" && wt(Wn);
        });
      }
      var Sn = v(At, 2);
      Wd(Sn, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(p);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(m);
        },
        get candidate() {
          return n(c);
        },
        get busy() {
          return n(y);
        },
        onfiles: Qe
      });
      var Dt = v(Sn, 2);
      {
        var pn = (wt) => {
          var en = Fh(), Vn = d(en), Kt = d(Vn), Jt = v(Vn, 2), wr = d(Jt), Hr = v(Jt, 2), ja = v(Hr, 2), Ia = d(ja);
          {
            var Fa = (Jn) => {
              var yr = Pn("already excluded — nothing left to write");
              x(Jn, yr);
            }, $l = (Jn) => {
              var yr = Pn();
              j((ei) => E(yr, `one exclude rule each, at the end of the order${ei ?? ""}`), [
                () => n(Re).length < n(u).size ? ` · ${We(n(u).size - n(Re).length)} already excluded, skipped` : ""
              ]), x(Jn, yr);
            };
            Q(Ia, (Jn) => {
              n(Re).length ? Jn($l, -1) : Jn(Fa);
            });
          }
          j(
            (Jn, yr) => {
              E(Kt, `${Jn ?? ""} ticked`), Jt.disabled = n(_) || !n(Re).length, E(wr, yr), Hr.disabled = n(_);
            },
            [
              () => We(n(u).size),
              () => n(_) ? "saving…" : `Exclude ${We(n(Re).length)}`
            ]
          ), ee("click", Jt, xt), ee("click", Hr, st), x(wt, en);
        };
        Q(Dt, (wt) => {
          n(u).size && wt(pn);
        });
      }
      var Gn = v(Dt, 2);
      _v(Gn, {
        get candidate() {
          return n(c);
        },
        get screen() {
          return n(P);
        },
        get saving() {
          return n(_);
        },
        onedit: ht,
        onconfirm: Tt,
        onclear: gt
      });
      var Xn = v(Gn, 2);
      {
        var br = (wt) => {
          var en = zh(), Vn = d(en);
          j((Kt, Jt) => E(Vn, `${Kt ?? ""}${Jt ?? ""} loaded${n(M).exhausted ? " · all of them" : ""}${n(M).loading ? " · loading…" : ""} `), [
            () => We(n(M).count),
            () => n(M).total ? " of " + We(n(M).total) : ""
          ]), x(wt, en);
        }, mr = (wt) => {
          var en = Dh();
          x(wt, en);
        };
        Q(Xn, (wt) => {
          n(J) ? wt(br) : n(P).sheet === !1 && wt(mr, 1);
        });
      }
      j(() => {
        E(dt, `${n(P).id ?? ""} · ${n(P).title ?? ""}`), E(Vt, n(P).blurb);
      }), x(S, ne);
    };
    Q(qs, (S) => {
      n(a) === "triage" && S(Yl);
    });
  }
  var Bs = v(qs, 2);
  {
    var Kl = (S) => {
      var ne = Cn(), Ee = Be(ne);
      bl(Ee, () => n(a), (dt) => {
        {
          let mt = /* @__PURE__ */ Y(() => n(a) === "grid" ? null : n(g)?.page_paths ?? null), Vt = /* @__PURE__ */ Y(() => n(a) === "triage"), Pt = /* @__PURE__ */ Y(() => n(a) === "grid" && n(he)), Yt = /* @__PURE__ */ Y(() => n(a) === "grid" ? n(Te) : "plain"), At = /* @__PURE__ */ Y(() => !n(F)), Wn = /* @__PURE__ */ Y(() => n(a) === "grid" ? It : null);
          Nn(
            Co(dt, {
              get key() {
                return n(we);
              },
              fetchPage: le,
              get total() {
                return n(mt);
              },
              get triage() {
                return n(Vt);
              },
              get excludedDirs() {
                return n(Ie);
              },
              get selecting() {
                return n(Pt);
              },
              get selectedKeys() {
                return n(Ae);
              },
              get look() {
                return n(Yt);
              },
              get active() {
                return n(At);
              },
              get onMenu() {
                return n(Wn);
              },
              onActivate: Pe,
              onOverride: H,
              onExcludeFolder: Mt,
              onSweepStart: X,
              onSweepMove: ce,
              onSweepEnd: ke,
              onState: (Sn) => w(M, { ...n(M), ...Sn }, !0)
            }),
            (Sn) => w(C, Sn, !0),
            () => n(C)
          );
        }
      }), x(S, ne);
    };
    Q(Bs, (S) => {
      (n(J) || n(a) === "grid") && S(Kl);
    });
  }
  var Hs = v(Bs, 2);
  {
    var Wl = (S) => {
      var ne = Uh(), Ee = d(ne);
      {
        var dt = (Pt) => {
          var Yt = Bh(), At = v(Be(Yt), 2);
          ee("click", At, () => w(G, {}, !0)), x(Pt, Yt);
        }, mt = /* @__PURE__ */ Y(() => Object.values(n(G)).some((Pt) => Pt.length) && !n(F)), Vt = (Pt) => {
          var Yt = Hh(), At = v(Be(Yt), 2);
          ee("click", At, () => location.assign("/add")), x(Pt, Yt);
        };
        Q(Ee, (Pt) => {
          n(mt) ? Pt(dt) : Pt(Vt, -1);
        });
      }
      x(S, ne);
    };
    Q(Hs, (S) => {
      n(a) === "grid" && n(W).total === 0 && !n(W).loading && S(Wl);
    });
  }
  var Gl = v(Hs, 2);
  {
    var Xl = (S) => {
      {
        let ne = /* @__PURE__ */ Y(() => JSON.stringify(n(ie)));
        Nn(
          Co(S, {
            get key() {
              return n(ne);
            },
            fetchPage: In,
            get look() {
              return n(Te);
            },
            onMenu: It,
            onActivate: Pe,
            onState: (Ee) => w(I, { ...n(I), ...Ee }, !0)
          }),
          (Ee) => w(D, Ee, !0),
          () => n(D)
        );
      }
    };
    Q(Gl, (S) => {
      n(F) && S(Xl);
    });
  }
  var Us = v(_r, 2);
  {
    var Vl = (S) => {
      {
        let ne = /* @__PURE__ */ Y(() => n(F) ? null : (Ee) => be(Ee, n(L).at));
        Vf(S, {
          get frames() {
            return n(L).frames;
          },
          get cover() {
            return n(L).cover;
          },
          get origin() {
            return n(L).origin;
          },
          get prints() {
            return n(L).prints;
          },
          get name() {
            return n(L).name;
          },
          get still() {
            return n(L).still;
          },
          get fixing() {
            return n(pt);
          },
          onfix: kt,
          caption: z,
          get onsameday() {
            return n(ne);
          },
          get back() {
            return n(Oe);
          },
          get forward() {
            return n(ye);
          },
          onstep: nt,
          onreveal: rt,
          onclose: Ke
        });
      }
    };
    Q(Us, (S) => {
      n(L) && S(Vl);
    });
  }
  var Ys = v(Us, 2);
  {
    var Jl = (S) => {
      {
        let ne = /* @__PURE__ */ Y(() => k(n(re)));
        Tl(S, {
          get x() {
            return n(re).x;
          },
          get y() {
            return n(re).y;
          },
          get items() {
            return n(ne);
          },
          onclose: () => w(re, null)
        });
      }
    };
    Q(Ys, (S) => {
      n(re) && S(Jl);
    });
  }
  var Ql = v(Ys, 2);
  {
    var Zl = (S) => {
      var ne = Yh();
      let Ee;
      var dt = d(ne);
      j(() => {
        Ee = je(ne, 1, "status", null, Ee, { bare: n(a) === "grid" }), E(dt, n(A));
      }), x(S, ne);
    };
    Q(Ql, (S) => {
      n(A) && S(Zl);
    });
  }
  j(() => zs = je(_r, 1, "shell", null, zs, { bare: n(a) === "grid" })), x(e, ua), vt();
}
bt(["click"]);
Fu();
Os();
Rc(location.pathname === "/add" ? Id : Wh, { target: document.getElementById("app") });
