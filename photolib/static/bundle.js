var ks = Array.isArray, yi = Array.prototype.indexOf, ka = Array.prototype.includes, La = Array.from, xi = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, ki = Object.getOwnPropertyDescriptors, Si = Object.prototype, Ei = Array.prototype, Xo = Object.getPrototypeOf, no = Object.isExtensible;
function Ti(e) {
  return typeof e == "function";
}
const Rn = () => {
};
function Mi(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Vo() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Ai(e, t, r = !1) {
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
const Bt = 2, Nr = 4, Na = 8, Jo = 1 << 24, fn = 16, gn = 32, Yn = 64, as = 128, vn = 512, jt = 1024, Ft = 2048, En = 4096, Zt = 8192, sn = 16384, gr = 32768, ss = 1 << 25, er = 65536, Sa = 1 << 17, Ri = 1 << 18, Br = 1 << 19, Pi = 1 << 20, Cn = 1 << 25, hr = 65536, Ea = 1 << 21, Or = 1 << 22, $n = 1 << 23, ur = Symbol("$state"), Ci = Symbol("legacy props"), Oi = Symbol(""), Qo = Symbol("attributes"), os = Symbol("class"), ls = Symbol("style"), is = Symbol("text"), wa = Symbol("form reset"), ua = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Li = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ni(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ii() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ji(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Fi(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Di() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function zi(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function qi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Bi(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Hi() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ui() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Yi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Wi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ki = 1, Gi = 2, Zo = 4, Xi = 8, Vi = 16, Ji = 1, Qi = 4, Zi = 8, $i = 16, ec = 1, tc = 2, nc = 4, $o = 1, rc = 2, It = Symbol("uninitialized"), ac = "http://www.w3.org/1999/xhtml";
function sc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function oc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function lc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function el(e) {
  return e === this.v;
}
function ic(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function tl(e) {
  return !ic(e, this.v);
}
let Vt = null;
function Ir(e) {
  Vt = e;
}
function ht(e, t = !1, r) {
  Vt = {
    p: Vt,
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
function pt(e) {
  var t = (
    /** @type {ComponentContext} */
    Vt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      ml(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Vt = t.p, e ?? /** @type {T} */
  {};
}
function nl() {
  return !0;
}
let lr = [];
function rl() {
  var e = lr;
  lr = [], Mi(e);
}
function yn(e) {
  if (lr.length === 0 && !ra) {
    var t = lr;
    queueMicrotask(() => {
      t === lr && rl();
    });
  }
  lr.push(e);
}
function cc() {
  for (; lr.length > 0; )
    rl();
}
function al(e) {
  var t = Ye;
  if (t === null)
    return Xe.f |= $n, e;
  if ((t.f & gr) === 0 && (t.f & Nr) === 0)
    throw e;
  Zn(e, t);
}
function Zn(e, t) {
  if (!(t !== null && (t.f & sn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & as) !== 0) {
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
const uc = -7169;
function At(e, t) {
  e.f = e.f & uc | t;
}
function Ss(e) {
  (e.f & vn) !== 0 || e.deps === null ? At(e, jt) : At(e, En);
}
function sl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Bt) === 0 || (t.f & hr) === 0 || (t.f ^= hr, sl(
        /** @type {Derived} */
        t.deps
      ));
}
function ol(e, t, r) {
  (e.f & Ft) !== 0 ? t.add(e) : (e.f & En) !== 0 && r.add(e), sl(e.deps), At(e, jt);
}
let pa = !1;
function dc(e) {
  var t = pa;
  try {
    return pa = !1, [e(), pa];
  } finally {
    pa = t;
  }
}
function fc(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, yn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let ro = !1;
function vc() {
  ro || (ro = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[wa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function hc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  fa(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function jn(e) {
  var t = Xe, r = Ye;
  _n(null), Nn(null);
  try {
    return e();
  } finally {
    _n(t), Nn(r);
  }
}
function pc(e, t, r, a = r) {
  e.addEventListener(t, () => jn(r));
  const s = (
    /** @type {any} */
    e[wa]
  );
  s ? e[wa] = () => {
    s(), a(!0);
  } : e[wa] = () => a(!0), vc();
}
function gc(e) {
  let t = 0, r = pr(0), a;
  return () => {
    Rs() && (n(r), Ia(() => (t === 0 && (a = Qt(() => e(() => aa(r)))), t += 1, () => {
      yn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, aa(r));
      });
    })));
  };
}
var _c = er | Br;
function bc(e, t, r, a) {
  new mc(e, t, r, a);
}
class mc {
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
  #b = gc(() => (this.#d = pr(this.#p), () => {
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
      l.b = this, l.f |= as, a(o);
    }, this.parent = /** @type {Effect} */
    Ye.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = va(() => {
      this.#v();
    }, _c);
  }
  #_() {
    try {
      this.#o = dn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    yn(s), r && (this.#i = dn(() => {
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
        lc();
        return;
      }
      r = !0, a && Wi(), this.#i !== null && fr(this.#i, () => {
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
    t && (this.is_pending = !0, this.#n = dn(() => t(this.#e)), yn(() => {
      var r = this.#s = document.createDocumentFragment(), a = Un();
      r.append(a), this.#o = this.#h(() => dn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, fr(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = dn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Cs(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = dn(() => r(this.#e));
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
    ol(t, this.#f, this.#g);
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
    var r = Ye, a = Xe, s = Vt;
    Nn(this.#a), _n(this.#a), Ir(this.#a.ctx);
    try {
      return tr.ensure(), t();
    } catch (o) {
      return al(o), null;
    } finally {
      Nn(r), _n(a), Ir(s);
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, yn(() => {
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
          return dn(() => {
            var i = (
              /** @type {Effect} */
              Ye
            );
            i.b = this, i.f |= as, r(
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
    yn(() => {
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
function wc(e, t, r, a) {
  const s = oa;
  var o = e.filter((h) => !h.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ye
  ), c = yc(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((h) => h.promise)) : null;
  function f(h) {
    if ((i.f & sn) === 0) {
      c();
      try {
        a([...l, ...h]);
      } catch (m) {
        Zn(m, i);
      }
      Ta();
    }
  }
  var p = ll();
  if (r.length === 0) {
    u.then(() => f([])).finally(p);
    return;
  }
  function _() {
    Promise.all(r.map((h) => /* @__PURE__ */ xc(h))).then(f).catch((h) => Zn(h, i)).finally(p);
  }
  u ? u.then(() => {
    c(), _(), Ta();
  }) : _();
}
function yc() {
  var e = (
    /** @type {Effect} */
    Ye
  ), t = Xe, r = Vt, a = (
    /** @type {Batch} */
    He
  );
  return function(o = !0) {
    Nn(e), _n(t), Ir(r), o && (e.f & sn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ta(e = !0) {
  Nn(null), _n(null), Ir(null), e && He?.deactivate();
}
function ll() {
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
function oa(e) {
  var t = Bt | Ft;
  return Ye !== null && (Ye.f |= Br), {
    ctx: Vt,
    deps: null,
    effects: null,
    equals: el,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      It
    ),
    wv: 0,
    parent: Ye,
    ac: null
  };
}
const Zr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function xc(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    Ye
  );
  a === null && Ii();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = pr(
    /** @type {V} */
    It
  ), l = !Xe, i = /* @__PURE__ */ new Set();
  return Dc(() => {
    var c = (
      /** @type {Effect} */
      Ye
    ), u = Vo();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (h) => {
        h !== ua && u.reject(h);
      }).finally(Ta);
    } catch (h) {
      u.reject(h), Ta();
    }
    var f = (
      /** @type {Batch} */
      He
    );
    if (l) {
      if ((c.f & gr) !== 0)
        var p = ll();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(c)?.reject(Zr);
      else
        for (const h of i.values())
          h.reject(Zr);
      i.add(u), f.async_deriveds.set(c, u);
    }
    const _ = (h, m = void 0) => {
      p?.(), i.delete(u), m !== Zr && (f.activate(), m ? (o.f |= $n, jr(o, m)) : ((o.f & $n) !== 0 && (o.f ^= $n), jr(o, h)), f.deactivate());
    };
    u.promise.then(_, (h) => _(null, h || "unknown"));
  }), fa(() => {
    for (const c of i)
      c.reject(Zr);
  }), new Promise((c) => {
    function u(f) {
      function p() {
        f === s ? c(o) : u(s);
      }
      f.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(e) {
  const t = /* @__PURE__ */ oa(e);
  return Sl(t), t;
}
// @__NO_SIDE_EFFECTS__
function Es(e) {
  const t = /* @__PURE__ */ oa(e);
  return t.equals = tl, t;
}
function kc(e) {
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
function Ts(e) {
  var t, r = Ye, a = e.parent;
  if (!Wn && a !== null && e.v !== It && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (sn | Zt)) !== 0)
    return sc(), e.v;
  Nn(a);
  try {
    e.f &= ~hr, kc(e), t = Al(e);
  } finally {
    Nn(r);
  }
  return t;
}
function il(e) {
  var t = Ts(e);
  if (!e.equals(t) && (e.wv = Tl(), (!He?.is_fork || e.deps === null) && (He !== null ? (He.capture(e, t, !0), cs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    At(e, jt);
    return;
  }
  Wn || (xn !== null ? (Rs() || He?.is_fork) && xn.set(e, t) : Ss(e));
}
function Sc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && jn(() => {
        t.ac.abort(ua), t.ac = null;
      }), t.fn !== null && (t.teardown = Rn), la(t, 0), Ps(t));
}
function cl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Fr(t);
}
let Ha = null, xr = null, He = null, cs = null, xn = null, us = null, ra = !1, Ua = !1, Ar = null, ya = null;
var ao = 0;
let Ec = 1;
class tr {
  id = Ec++;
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
    xr === null ? Ha = xr = this : (xr.#t = this, this.#r = xr), xr = this;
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
        At(s, Ft), r(s);
      for (s of a.m)
        At(s, En), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, ao++ > 1e3 && (this.#h(), Mc());
    for (const c of this.#c)
      this.#u.delete(c), At(c, Ft), this.schedule(c);
    for (const c of this.#u)
      At(c, En), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Ar = [], a = [], s = ya = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw fl(c), this.#b() || this.discard(), u;
      }
    if (He = null, s.length > 0) {
      var o = tr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ar = null, ya = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        dl(c, u);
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
    this.#l.clear(), cs = this, so(a), so(r), cs = null, this.#i?.resolve();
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
    t.f ^= jt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (gn | Yn)) !== 0, i = l && (o & jt) !== 0, c = i || (o & Zt) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= jt : (o & Nr) !== 0 ? r.push(s) : ha(s) && ((o & fn) !== 0 && this.#u.add(s), Fr(s));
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
      if (s !== null && !((a.f & Bt) !== 0 && (a.f & (Ft | En)) === 0))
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
            o & (Or | fn) && !this.async_deriveds.has(l) && (this.#u.delete(l), At(l, Ft), this.schedule(l));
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
      ol(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== It && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & $n) === 0 && (this.current.set(t, [r, a]), xn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    He = this;
  }
  deactivate() {
    He = null, xn = null;
  }
  flush() {
    try {
      Ua = !0, He = this, this.#_();
    } finally {
      ao = 0, us = null, Ar = null, ya = null, Ua = !1, He = null, xn = null, dr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Zr);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let p = Ha; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [_, [h, m]] of this.current) {
        if (p.current.has(_)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(_)[0]
          );
          if (t && h !== a)
            p.current.set(_, [h, m]);
          else
            continue;
        }
        r.push(_);
      }
      if (t)
        for (const [_, h] of this.async_deriveds) {
          const m = p.async_deriveds.get(_);
          m && h.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...p.current.keys()].filter(
        (_) => !/** @type {[any, boolean]} */
        p.current.get(_)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((_) => !this.current.has(_));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const _ of this.#g)
              p.unskip_effect(_, (h) => {
                (h.f & (fn | Or)) !== 0 ? p.schedule(h) : p.#v([h]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            ul(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([_, h]) => {
            const m = this.current.get(_);
            return m ? m[0] !== h[0] || m[1] !== h[1] : !0;
          }).map(([_]) => _);
          if (u.length > 0)
            for (const _ of this.#p)
              (_.f & (sn | Zt | Sa)) === 0 && Ms(_, u, i) && ((_.f & (Or | fn)) !== 0 ? (At(_, Ft), p.schedule(_)) : p.#c.add(_));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var f of p.#s)
              p.#y(f, [], []);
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
    this.#d || (this.#d = !0, yn(() => {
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
    return (this.#i ??= Vo()).promise;
  }
  static ensure() {
    if (He === null) {
      const t = He = new tr();
      !Ua && !ra && yn(() => {
        t.#e || t.flush();
      });
    }
    return He;
  }
  apply() {
    {
      xn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (us = t, t.b?.is_pending && (t.f & (Nr | Na | Jo)) !== 0 && (t.f & gr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Ar !== null && r === Ye && (Xe === null || (Xe.f & Bt) === 0))
        return;
      if ((a & (Yn | gn)) !== 0) {
        if ((a & jt) === 0)
          return;
        r.f ^= jt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Ha = r : t.#t = r, r === null ? xr = t : r.#r = t, this.linked = !1;
    }
  }
}
function Tc(e) {
  var t = ra;
  ra = !0;
  try {
    for (var r; ; ) {
      if (cc(), He === null)
        return (
          /** @type {T} */
          r
        );
      He.flush();
    }
  } finally {
    ra = t;
  }
}
function Mc() {
  try {
    qi();
  } catch (e) {
    Zn(e, us);
  }
}
let zn = null;
function so(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (sn | Zt)) === 0 && ha(a) && (zn = /* @__PURE__ */ new Set(), Fr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && yl(a), zn?.size > 0)) {
        dr.clear();
        for (const s of zn) {
          if ((s.f & (sn | Zt)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            zn.has(l) && (zn.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (sn | Zt)) === 0 && Fr(c);
          }
        }
        zn.clear();
      }
    }
    zn = null;
  }
}
function ul(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & Bt) !== 0 ? ul(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Or | fn)) !== 0 && (o & Ft) === 0 && Ms(s, t, a) && (At(s, Ft), As(
        /** @type {Effect} */
        s
      ));
    }
}
function Ms(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ka.call(t, s))
        return !0;
      if ((s.f & Bt) !== 0 && Ms(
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
function As(e) {
  He.schedule(e);
}
function dl(e, t) {
  if (!((e.f & gn) !== 0 && (e.f & jt) !== 0)) {
    (e.f & Ft) !== 0 ? t.d.push(e) : (e.f & En) !== 0 && t.m.push(e), At(e, jt);
    for (var r = e.first; r !== null; )
      dl(r, t), r = r.next;
  }
}
function fl(e) {
  At(e, jt);
  for (var t = e.first; t !== null; )
    fl(t), t = t.next;
}
let Ma = /* @__PURE__ */ new Set();
const dr = /* @__PURE__ */ new Map();
let vl = !1;
function pr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: el,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ne(e, t) {
  const r = pr(e);
  return Sl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ac(e, t = !1, r = !0) {
  const a = pr(e);
  return t || (a.equals = tl), a;
}
function b(e, t, r = !1) {
  Xe !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!kn || (Xe.f & Sa) !== 0) && nl() && (Xe.f & (Bt | fn | Or | Sa)) !== 0 && (Ln === null || !Ln.has(e)) && Yi();
  let a = r ? vt(t) : t;
  return jr(e, a, ya);
}
function jr(e, t, r = null) {
  if (!e.equals(t)) {
    dr.set(e, Wn ? t : e.v);
    var a = tr.ensure();
    if (a.capture(e, t), (e.f & Bt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Ft) !== 0 && Ts(s), xn === null && Ss(s);
    }
    e.wv = Tl(), hl(e, Ft, r), Ye !== null && (Ye.f & jt) !== 0 && (Ye.f & (gn | Yn)) === 0 && (cn === null ? Bc([e]) : cn.push(e)), !a.is_fork && Ma.size > 0 && !vl && Rc();
  }
  return t;
}
function Rc() {
  vl = !1;
  for (const e of Ma) {
    (e.f & jt) !== 0 && At(e, En);
    let t;
    try {
      t = ha(e);
    } catch {
      t = !0;
    }
    t && Fr(e);
  }
  Ma.clear();
}
function Pc(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function aa(e) {
  b(e, e.v + 1);
}
function hl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Ft) === 0;
      if (c && At(l, t), (i & Sa) !== 0)
        Ma.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Bt) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        xn?.delete(u), (i & hr) === 0 && (i & vn && (Ye === null || (Ye.f & Ea) === 0) && (l.f |= hr), hl(u, En, r));
      } else if (c) {
        var f = (
          /** @type {Effect} */
          l
        );
        (i & fn) !== 0 && zn !== null && zn.add(f), r !== null ? r.push(f) : As(f);
      }
    }
}
function vt(e) {
  if (typeof e != "object" || e === null || ur in e)
    return e;
  const t = Xo(e);
  if (t !== Si && t !== Ei)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ks(e), s = /* @__PURE__ */ ne(0), o = vr, l = (i) => {
    if (vr === o)
      return i();
    var c = Xe, u = vr;
    _n(null), io(o);
    var f = i();
    return _n(c), io(u), f;
  };
  return a && r.set("length", /* @__PURE__ */ ne(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Hi();
        var f = r.get(c);
        return f === void 0 ? l(() => {
          var p = /* @__PURE__ */ ne(u.value);
          return r.set(c, p), p;
        }) : b(f, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const f = l(() => /* @__PURE__ */ ne(It));
            r.set(c, f), aa(s);
          }
        } else
          b(u, It), aa(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ur)
          return e;
        var f = r.get(c), p = c in i;
        if (f === void 0 && (!p || Pr(i, c)?.writable) && (f = l(() => {
          var h = vt(p ? i[c] : It), m = /* @__PURE__ */ ne(h);
          return m;
        }), r.set(c, f)), f !== void 0) {
          var _ = n(f);
          return _ === It ? void 0 : _;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var f = r.get(c);
          f && (u.value = n(f));
        } else if (u === void 0) {
          var p = r.get(c), _ = p?.v;
          if (p !== void 0 && _ !== It)
            return {
              enumerable: !0,
              configurable: !0,
              value: _,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === ur)
          return !0;
        var u = r.get(c), f = u !== void 0 && u.v !== It || Reflect.has(i, c);
        if (u !== void 0 || Ye !== null && (!f || Pr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var _ = f ? vt(i[c]) : It, h = /* @__PURE__ */ ne(_);
            return h;
          }), r.set(c, u));
          var p = n(u);
          if (p === It)
            return !1;
        }
        return f;
      },
      set(i, c, u, f) {
        var p = r.get(c), _ = c in i;
        if (a && c === "length")
          for (var h = u; h < /** @type {Source<number>} */
          p.v; h += 1) {
            var m = r.get(h + "");
            m !== void 0 ? b(m, It) : h in i && (m = l(() => /* @__PURE__ */ ne(It)), r.set(h + "", m));
          }
        if (p === void 0)
          (!_ || Pr(i, c)?.writable) && (p = l(() => /* @__PURE__ */ ne(void 0)), b(p, vt(u)), r.set(c, p));
        else {
          _ = p.v !== It;
          var k = l(() => vt(u));
          b(p, k);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(f, u), !_) {
          if (a && typeof c == "string") {
            var w = (
              /** @type {Source<number>} */
              r.get("length")
            ), C = Number(c);
            Number.isInteger(C) && C >= w.v && b(w, C + 1);
          }
          aa(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var _ = r.get(p);
          return _ === void 0 || _.v !== It;
        });
        for (var [u, f] of r)
          f.v !== It && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Ui();
      }
    }
  );
}
function oo(e) {
  try {
    if (e !== null && typeof e == "object" && ur in e)
      return e[ur];
  } catch {
  }
  return e;
}
function Cc(e, t) {
  return Object.is(oo(e), oo(t));
}
var Xt, pl, gl, _l;
function Oc() {
  if (Xt === void 0) {
    Xt = window, pl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    gl = Pr(t, "firstChild").get, _l = Pr(t, "nextSibling").get, no(e) && (e[os] = void 0, e[Qo] = null, e[ls] = void 0, e.__e = void 0), no(r) && (r[is] = void 0);
  }
}
function Un(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function qn(e) {
  return (
    /** @type {TemplateNode | null} */
    gl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function da(e) {
  return (
    /** @type {TemplateNode | null} */
    _l.call(e)
  );
}
function d(e, t) {
  return /* @__PURE__ */ qn(e);
}
function De(e, t = !1) {
  {
    var r = /* @__PURE__ */ qn(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ da(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ da(a);
  return a;
}
function Lc(e) {
  e.textContent = "";
}
function bl() {
  return !1;
}
function Nc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Ic(e) {
  Ye === null && (Xe === null && zi(), Di()), Wn && Fi();
}
function jc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Kn(e, t) {
  var r = Ye;
  r !== null && (r.f & Zt) !== 0 && (e |= Zt);
  var a = {
    ctx: Vt,
    deps: null,
    nodes: null,
    f: e | Ft | vn,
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
  if ((e & Nr) !== 0)
    Ar !== null ? Ar.push(a) : tr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Fr(a);
    } catch (l) {
      throw nn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Br) === 0 && (s = s.first, (e & fn) !== 0 && (e & er) !== 0 && s !== null && (s.f |= er));
  }
  if (s !== null && (s.parent = r, r !== null && jc(s, r), Xe !== null && (Xe.f & Bt) !== 0 && (e & Yn) === 0)) {
    var o = (
      /** @type {Derived} */
      Xe
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Rs() {
  return Xe !== null && !kn;
}
function fa(e) {
  const t = Kn(Na, null);
  return At(t, jt), t.teardown = e, t;
}
function Lt(e) {
  Ic();
  var t = (
    /** @type {Effect} */
    Ye.f
  ), r = !Xe && (t & gn) !== 0 && Vt !== null && !Vt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Vt
    );
    (a.e ??= []).push(e);
  } else
    return ml(e);
}
function ml(e) {
  return Kn(Nr | Pi, e);
}
function Fc(e) {
  tr.ensure();
  const t = Kn(Yn | Br, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? fr(t, () => {
      nn(t), a(void 0);
    }) : (nn(t), a(void 0));
  });
}
function Hr(e) {
  return Kn(Nr, e);
}
function Dc(e) {
  return Kn(Or | Br, e);
}
function Ia(e, t = 0) {
  return Kn(Na | t, e);
}
function N(e, t = [], r = [], a = []) {
  wc(a, t, r, (s) => {
    Kn(Na, () => {
      e(...s.map(n));
    });
  });
}
function va(e, t = 0) {
  var r = Kn(fn | t, e);
  return r;
}
function dn(e) {
  return Kn(gn | Br, e);
}
function wl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Wn, a = Xe;
    lo(!0), _n(null);
    try {
      t.call(null);
    } finally {
      lo(r), _n(a);
    }
  }
}
function Ps(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && jn(() => {
      s.abort(ua);
    });
    var a = r.next;
    (r.f & Yn) !== 0 ? r.parent = null : nn(r, t), r = a;
  }
}
function zc(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & gn) === 0 && nn(t), t = r;
  }
}
function nn(e, t = !0) {
  var r = !1;
  (t || (e.f & Ri) !== 0) && e.nodes !== null && e.nodes.end !== null && (qc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= ss, Ps(e, t && !r), la(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  wl(e), e.f ^= ss, e.f |= sn;
  var s = e.parent;
  s !== null && s.first !== null && yl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function qc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ da(e);
    e.remove(), e = r;
  }
}
function yl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function fr(e, t, r = !0) {
  var a = [];
  xl(e, a, !0);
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
function xl(e, t, r) {
  if ((e.f & Zt) === 0) {
    e.f ^= Zt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Yn) === 0) {
        var l = (s.f & er) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & gn) !== 0 && (e.f & fn) !== 0;
        xl(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Aa(e) {
  kl(e, !0);
}
function kl(e, t) {
  if ((e.f & Zt) !== 0) {
    e.f ^= Zt, (e.f & jt) === 0 && (At(e, Ft), tr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & er) !== 0 || (r.f & gn) !== 0;
      kl(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Cs(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ da(r);
      t.append(r), r = s;
    }
}
let xa = !1, Wn = !1;
function lo(e) {
  Wn = e;
}
let Xe = null, kn = !1;
function _n(e) {
  Xe = e;
}
let Ye = null;
function Nn(e) {
  Ye = e;
}
let Ln = null;
function Sl(e) {
  Xe !== null && (Ln ??= /* @__PURE__ */ new Set()).add(e);
}
let tn = null, an = 0, cn = null;
function Bc(e) {
  cn = e;
}
let El = 1, ir = 0, vr = ir;
function io(e) {
  vr = e;
}
function Tl() {
  return ++El;
}
function ha(e) {
  var t = e.f;
  if ((t & Ft) !== 0)
    return !0;
  if (t & Bt && (e.f &= ~hr), (t & En) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ha(
        /** @type {Derived} */
        o
      ) && il(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & vn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    xn === null && At(e, jt);
  }
  return !1;
}
function Ml(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(Ln !== null && Ln.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Bt) !== 0 ? Ml(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? At(o, Ft) : (o.f & jt) !== 0 && At(o, En), As(
        /** @type {Effect} */
        o
      ));
    }
}
function Al(e) {
  var t = tn, r = an, a = cn, s = Xe, o = Ln, l = Vt, i = kn, c = vr, u = e.f;
  tn = /** @type {null | Value[]} */
  null, an = 0, cn = null, Xe = (u & (gn | Yn)) === 0 ? e : null, Ln = null, Ir(e.ctx), kn = !1, vr = ++ir, e.ac !== null && (jn(() => {
    e.ac.abort(ua);
  }), e.ac = null);
  try {
    e.f |= Ea;
    var f = (
      /** @type {Function} */
      e.fn
    ), p = f();
    e.f |= gr;
    var _ = e.deps, h = He?.is_fork;
    if (tn !== null) {
      var m;
      if (h || la(e, an), _ !== null && an > 0)
        for (_.length = an + tn.length, m = 0; m < tn.length; m++)
          _[an + m] = tn[m];
      else
        e.deps = _ = tn;
      if (Rs() && (e.f & vn) !== 0)
        for (m = an; m < _.length; m++)
          (_[m].reactions ??= []).push(e);
    } else !h && _ !== null && an < _.length && (la(e, an), _.length = an);
    if (nl() && cn !== null && !kn && _ !== null && (e.f & (Bt | En | Ft)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      cn.length; m++)
        Ml(
          cn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (ir++, s.deps !== null)
        for (let k = 0; k < r; k += 1)
          s.deps[k].rv = ir;
      if (t !== null)
        for (const k of t)
          k.rv = ir;
      cn !== null && (a === null ? a = cn : a.push(.../** @type {Source[]} */
      cn));
    }
    return (e.f & $n) !== 0 && (e.f ^= $n), p;
  } catch (k) {
    return al(k);
  } finally {
    e.f ^= Ea, tn = t, an = r, cn = a, Xe = s, Ln = o, Ir(l), kn = i, vr = c;
  }
}
function Hc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = yi.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & Bt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (tn === null || !ka.call(tn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & vn) !== 0 && (o.f ^= vn, o.f &= ~hr), o.v !== It && Ss(o), o.ac !== null && jn(() => {
      o.ac.abort(ua), o.ac = null, At(o, Ft);
    }), Sc(o), la(o, 0);
  }
}
function la(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Hc(e, r[a]);
}
function Fr(e) {
  var t = e.f;
  if ((t & sn) === 0) {
    At(e, jt);
    var r = Ye, a = xa;
    Ye = e, xa = (t & (gn | Yn)) === 0;
    try {
      (t & (fn | Jo)) !== 0 ? zc(e) : Ps(e), wl(e);
      var s = Al(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = El;
      var o;
    } finally {
      xa = a, Ye = r;
    }
  }
}
async function Ra() {
  await Promise.resolve(), Tc();
}
function n(e) {
  var t = e.f, r = (t & Bt) !== 0;
  if (Xe !== null && !kn) {
    var a = Ye !== null && (Ye.f & sn) !== 0;
    if (!a && (Ln === null || !Ln.has(e))) {
      var s = Xe.deps;
      if ((Xe.f & Ea) !== 0)
        e.rv < ir && (e.rv = ir, tn === null && s !== null && s[an] === e ? an++ : tn === null ? tn = [e] : tn.push(e));
      else {
        Xe.deps ??= [], ka.call(Xe.deps, e) || Xe.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Xe] : ka.call(o, Xe) || o.push(Xe);
      }
    }
  }
  if (Wn && dr.has(e))
    return dr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Wn) {
      var i = l.v;
      return ((l.f & jt) === 0 && l.reactions !== null || Pl(l)) && (i = Ts(l)), dr.set(l, i), i;
    }
    var c = (l.f & vn) === 0 && !kn && Xe !== null && (xa || (Xe.f & vn) !== 0), u = (l.f & gr) === 0;
    ha(l) && (c && (l.f |= vn), il(l)), c && !u && (cl(l), Rl(l));
  }
  if (xn?.has(e))
    return xn.get(e);
  if ((e.f & $n) !== 0)
    throw e.v;
  return e.v;
}
function Rl(e) {
  if (e.f |= vn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Bt) !== 0 && (t.f & vn) === 0 && (cl(
        /** @type {Derived} */
        t
      ), Rl(
        /** @type {Derived} */
        t
      ));
}
function Pl(e) {
  if (e.v === It) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (dr.has(t) || (t.f & Bt) !== 0 && Pl(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Qt(e) {
  var t = kn;
  try {
    return kn = !0, e();
  } finally {
    kn = t;
  }
}
const Uc = ["touchstart", "touchmove"];
function Yc(e) {
  return Uc.includes(e);
}
const $r = Symbol("events"), Cl = /* @__PURE__ */ new Set(), ds = /* @__PURE__ */ new Set();
function Wc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || fs.call(t, o), !o.cancelBubble)
      return jn(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? yn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Dt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Wc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && fa(() => {
    t.removeEventListener(e, l, o);
  });
}
function Q(e, t, r) {
  (t[$r] ??= {})[e] = r;
}
function wt(e) {
  for (var t = 0; t < e.length; t++)
    Cl.add(e[t]);
  for (var r of ds)
    r(e);
}
let co = null;
function fs(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  co = e;
  var l = 0, i = co === e && e[$r];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[$r] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    xi(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var f = Xe, p = Ye;
    _n(null), Nn(null);
    try {
      for (var _, h = []; o !== null && o !== t; ) {
        try {
          var m = o[$r]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (k) {
          _ ? h.push(k) : _ = k;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (_) {
        for (let k of h)
          queueMicrotask(() => {
            throw k;
          });
        throw _;
      }
    } finally {
      e[$r] = t, delete e.currentTarget, _n(f), Nn(p);
    }
  }
}
const Kc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Gc(e) {
  return (
    /** @type {string} */
    Kc?.createHTML(e) ?? e
  );
}
function Ol(e) {
  var t = Nc("template");
  return t.innerHTML = Gc(e.replaceAll("<!>", "<!---->")), t.content;
}
function Dr(e, t) {
  var r = (
    /** @type {Effect} */
    Ye
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(e, t) {
  var r = (t & $o) !== 0, a = (t & rc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ol(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ qn(s)));
    var l = (
      /** @type {TemplateNode} */
      a || pl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ qn(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Dr(i, c);
    } else
      Dr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Xc(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & $o) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Ol(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ qn(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ qn(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ qn(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ qn(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ qn(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Dr(f, p);
    } else
      Dr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Os(e, t) {
  return /* @__PURE__ */ Xc(e, t, "svg");
}
function On(e = "") {
  {
    var t = Un(e + "");
    return Dr(t, t), t;
  }
}
function Sn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Un();
  return e.append(t, r), Dr(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let vs = !0;
function R(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[is] ??= e.nodeValue) && (e[is] = r, e.nodeValue = `${r}`);
}
function Vc(e, t) {
  return Jc(e, t);
}
const ga = /* @__PURE__ */ new Map();
function Jc(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Oc();
  var c = void 0, u = Fc(() => {
    var f = r ?? t.appendChild(Un());
    bc(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        ht({});
        var m = (
          /** @type {ComponentContext} */
          Vt
        );
        o && (m.c = o), s && (a.$$events = s), vs = l, c = e(h, a) || {}, vs = !0, pt();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), _ = (h) => {
      for (var m = 0; m < h.length; m++) {
        var k = h[m];
        if (!p.has(k)) {
          p.add(k);
          var g = Yc(k);
          for (const E of [t, document]) {
            var w = ga.get(E);
            w === void 0 && (w = /* @__PURE__ */ new Map(), ga.set(E, w));
            var C = w.get(k);
            C === void 0 ? (E.addEventListener(k, fs, { passive: g }), w.set(k, 1)) : w.set(k, C + 1);
          }
        }
      }
    };
    return _(La(Cl)), ds.add(_), () => {
      for (var h of p)
        for (const g of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ga.get(g)
          ), k = (
            /** @type {number} */
            m.get(h)
          );
          --k == 0 ? (g.removeEventListener(h, fs), m.delete(h), m.size === 0 && ga.delete(g)) : m.set(h, k);
        }
      ds.delete(_), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return Qc.set(c, u), c;
}
let Qc = /* @__PURE__ */ new WeakMap();
class Ls {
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
        Aa(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Aa(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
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
            Cs(l, u), u.append(Un()), this.#t.set(o, { effect: l, fragment: u });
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
    ), s = bl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Un();
        o.append(l), this.#t.set(t, {
          effect: dn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          dn(() => r(this.anchor))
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
function G(e, t, r = !1) {
  var a = new Ls(e), s = r ? er : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  va(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Zc = Symbol("NaN");
function hs(e, t, r) {
  var a = new Ls(e);
  va(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Zc), a.ensure(s, r);
  });
}
function Pn(e, t) {
  return t;
}
function $c(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    fr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var _ = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ps(e, La(o.done)), _.delete(o), _.size === 0 && (e.outrogroups = null);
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
      Lc(f), f.append(u), e.items.clear();
    }
    ps(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ps(e, t, r = !0) {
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
      o.f |= Cn;
      const l = document.createDocumentFragment();
      Cs(o, l);
    } else
      nn(t[s], r);
  }
}
var uo;
function at(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Zo) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Un());
  }
  var f = null, p = /* @__PURE__ */ Es(() => {
    var E = r();
    return (
      /** @type {V[]} */
      ks(E) ? E : E == null ? [] : La(E)
    );
  }), _, h = /* @__PURE__ */ new Map(), m = !0;
  function k(E) {
    (C.effect.f & sn) === 0 && (C.pending.delete(E), C.fallback = f, eu(C, _, l, t, a), f !== null && (_.length === 0 ? (f.f & Cn) === 0 ? Aa(f) : (f.f ^= Cn, ea(f, null, l)) : fr(f, () => {
      f = null;
    })));
  }
  function g(E) {
    C.pending.delete(E);
  }
  var w = va(() => {
    _ = /** @type {V[]} */
    n(p);
    for (var E = _.length, T = /* @__PURE__ */ new Set(), P = (
      /** @type {Batch} */
      He
    ), H = bl(), Y = 0; Y < E; Y += 1) {
      var ce = _[Y], z = a(ce, Y), O = m ? null : i.get(z);
      O ? (O.v && jr(O.v, ce), O.i && jr(O.i, Y), H && P.unskip_effect(O.e)) : (O = tu(
        i,
        m ? l : uo ??= Un(),
        ce,
        z,
        Y,
        s,
        t,
        r
      ), m || (O.e.f |= Cn), i.set(z, O)), T.add(z);
    }
    if (E === 0 && o && !f && (m ? f = dn(() => o(l)) : (f = dn(() => o(uo ??= Un())), f.f |= Cn)), E > T.size && ji(), !m)
      if (h.set(P, T), H) {
        for (const [$, L] of i)
          T.has($) || P.skip_effect(L.e);
        P.oncommit(k), P.ondiscard(g);
      } else
        k(P);
    n(p);
  }), C = { effect: w, items: i, pending: h, outrogroups: null, fallback: f };
  m = !1;
}
function Xr(e) {
  for (; e !== null && (e.f & gn) === 0; )
    e = e.next;
  return e;
}
function eu(e, t, r, a, s) {
  var o = (a & Xi) !== 0, l = t.length, i = e.items, c = Xr(e.effect.first), u, f = null, p, _ = [], h = [], m, k, g, w;
  if (o)
    for (w = 0; w < l; w += 1)
      m = t[w], k = s(m, w), g = /** @type {EachItem} */
      i.get(k).e, (g.f & Cn) === 0 && (g.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(g));
  for (w = 0; w < l; w += 1) {
    if (m = t[w], k = s(m, w), g = /** @type {EachItem} */
    i.get(k).e, e.outrogroups !== null)
      for (const O of e.outrogroups)
        O.pending.delete(g), O.done.delete(g);
    if ((g.f & Zt) !== 0 && (Aa(g), o && (g.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Cn) !== 0)
      if (g.f ^= Cn, g === c)
        ea(g, null, r);
      else {
        var C = f ? f.next : c;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Qn(e, f, g), Qn(e, g, C), ea(g, C, r), f = g, _ = [], h = [], c = Xr(f.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (_.length < h.length) {
          var E = h[0], T;
          f = E.prev;
          var P = _[0], H = _[_.length - 1];
          for (T = 0; T < _.length; T += 1)
            ea(_[T], E, r);
          for (T = 0; T < h.length; T += 1)
            u.delete(h[T]);
          Qn(e, P.prev, H.next), Qn(e, f, P), Qn(e, H, E), c = E, f = H, w -= 1, _ = [], h = [];
        } else
          u.delete(g), ea(g, c, r), Qn(e, g.prev, g.next), Qn(e, g, f === null ? e.effect.first : f.next), Qn(e, f, g), f = g;
        continue;
      }
      for (_ = [], h = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), h.push(c), c = Xr(c.next);
      if (c === null)
        continue;
    }
    (g.f & Cn) === 0 && _.push(g), f = g, c = Xr(g.next);
  }
  if (e.outrogroups !== null) {
    for (const O of e.outrogroups)
      O.pending.size === 0 && (ps(e, La(O.done)), e.outrogroups?.delete(O));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var Y = [];
    if (u !== void 0)
      for (g of u)
        (g.f & Zt) === 0 && Y.push(g);
    for (; c !== null; )
      (c.f & Zt) === 0 && c !== e.fallback && Y.push(c), c = Xr(c.next);
    var ce = Y.length;
    if (ce > 0) {
      var z = (a & Zo) !== 0 && l === 0 ? r : null;
      if (o) {
        for (w = 0; w < ce; w += 1)
          Y[w].nodes?.a?.measure();
        for (w = 0; w < ce; w += 1)
          Y[w].nodes?.a?.fix();
      }
      $c(e, Y, z);
    }
  }
  o && yn(() => {
    if (p !== void 0)
      for (g of p)
        g.nodes?.a?.apply();
  });
}
function tu(e, t, r, a, s, o, l, i) {
  var c = (l & Ki) !== 0 ? (l & Vi) === 0 ? /* @__PURE__ */ Ac(r, !1, !1) : pr(r) : null, u = (l & Gi) !== 0 ? pr(s) : null;
  return {
    v: c,
    i: u,
    e: dn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ea(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & Cn) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ da(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Qn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ns(e, t, ...r) {
  var a = new Ls(e);
  va(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, er);
}
const nu = () => performance.now(), Bn = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => nu(),
  tasks: /* @__PURE__ */ new Set()
};
function Ll() {
  const e = Bn.now();
  Bn.tasks.forEach((t) => {
    t.c(e) || (Bn.tasks.delete(t), t.f());
  }), Bn.tasks.size !== 0 && Bn.tick(Ll);
}
function ru(e) {
  let t;
  return Bn.tasks.size === 0 && Bn.tick(Ll), {
    promise: new Promise((r) => {
      Bn.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Bn.tasks.delete(t);
    }
  };
}
function _a(e, t) {
  jn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function au(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function fo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = au(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const su = (e) => e;
function zr(e, t, r, a) {
  var s = (e & ec) !== 0, o = (e & tc) !== 0, l = s && o, i = (e & nc) !== 0, c = l ? "both" : s ? "in" : "out", u, f = t.inert, p = t.style.overflow, _, h;
  function m() {
    return jn(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var k = {
    is_global: i,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      o || _?.abort(), _ = gs(
        t,
        m(),
        h,
        1,
        () => {
          _a(t, "introstart");
        },
        () => {
          _a(t, "introend"), _?.abort(), _ = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      t.inert = !0, h = gs(
        t,
        m(),
        _,
        0,
        () => {
          _a(t, "outrostart");
        },
        () => {
          _a(t, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      _?.abort(), h?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ye
  );
  if ((g.nodes.t ??= []).push(k), s && vs) {
    var w = i;
    if (!w) {
      for (var C = (
        /** @type {Effect | null} */
        g.parent
      ); C && (C.f & er) !== 0; )
        for (; (C = C.parent) && (C.f & fn) === 0; )
          ;
      w = !C || (C.f & gr) !== 0;
    }
    w && Hr(() => {
      Qt(() => k.in());
    });
  }
}
function gs(e, t, r, a, s, o) {
  var l = a === 1;
  if (Ti(t)) {
    var i, c = !1;
    return yn(() => {
      if (!c) {
        var w = t({ direction: l ? "in" : "out" });
        i = gs(e, w, r, a, s, o);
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
      abort: Rn,
      deactivate: Rn,
      reset: Rn,
      t: () => a
    };
  const { delay: u = 0, css: f, tick: p, easing: _ = su } = t;
  var h = [];
  if (l && r === void 0 && (p && p(0, 1), f)) {
    var m = fo(f(0, 1));
    h.push(m, m);
  }
  var k = () => 1 - a, g = e.animate(h, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var w = r?.t() ?? 1 - a;
    r?.abort();
    var C = a - w, E = (
      /** @type {number} */
      t.duration * Math.abs(C)
    ), T = [];
    if (E > 0) {
      var P = !1;
      if (f)
        for (var H = Math.ceil(E / 16.666666666666668), Y = 0; Y <= H; Y += 1) {
          var ce = w + C * _(Y / H), z = fo(f(ce, 1 - ce));
          T.push(z), P ||= z.overflow === "hidden";
        }
      P && (e.style.overflow = "hidden"), k = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return w + C * _(O / E);
      }, p && ru(() => {
        if (g.playState !== "running") return !1;
        var O = k();
        return p(O, 1 - O), !0;
      });
    }
    g = e.animate(T, { duration: E, fill: "forwards" }), g.onfinish = () => {
      k = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Rn);
    },
    deactivate: () => {
      o = Rn;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
    },
    t: () => k()
  };
}
function hn(e, t, r) {
  Hr(() => {
    var a = Qt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Nl(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Nl(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function ou() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Nl(e)) && (a && (a += " "), a += t);
  return a;
}
function lu(e) {
  return typeof e == "object" ? ou(e) : e ?? "";
}
const vo = [...` 	
\r\f \v\uFEFF`];
function iu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || vo.includes(a[l - 1])) && (i === a.length || vo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function ho(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function cu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ho(a)), s && (r += ho(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ie(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[os]
  );
  if (l !== r || l === void 0) {
    var i = iu(r, a, o);
    i == null ? e.removeAttribute("class") : e.className = i, e[os] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function Ya(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Ot(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[ls]
  );
  if (s !== t) {
    var o = cu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[ls] = t;
  } else a && (Array.isArray(a) ? (Ya(e, r?.[0], a[0]), Ya(e, r?.[1], a[1], "important")) : Ya(e, r, a));
  return a;
}
function ta(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ks(t))
      return oc();
    for (var a of e.options)
      a.selected = t.includes(po(a));
    return;
  }
  for (a of e.options) {
    var s = po(a);
    if (Cc(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ba(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ta(e, e.__value);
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
  }), fa(() => {
    t.disconnect();
  });
}
function po(e) {
  return "__value" in e ? e.__value : e.value;
}
const uu = Symbol("is custom element"), du = Symbol("is html"), fu = Li ? "progress" : "PROGRESS";
function Er(e, t) {
  var r = Is(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== fu) || (e.value = t ?? "");
}
function vu(e, t) {
  var r = Is(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Me(e, t, r, a) {
  var s = Is(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Oi] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && hu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Is(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Qo] ??= {
      [uu]: e.nodeName.includes("-"),
      [du]: e.namespaceURI === ac
    }
  );
}
var go = /* @__PURE__ */ new Map();
function hu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = go.get(t);
  if (r) return r;
  go.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = ki(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Xo(s);
  }
  return r;
}
function Il(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  pc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Wa(e) ? Ka(o) : o, r(o), He !== null && a.add(He), await Ra(), o !== (o = t())) {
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
  Qt(t) == null && e.value && (r(Wa(e) ? Ka(e.value) : e.value), He !== null && a.add(He)), Ia(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        He
      );
      if (a.has(o))
        return;
    }
    Wa(e) && s === Ka(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Wa(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Ka(e) {
  return e === "" ? null : +e;
}
class js {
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
          js.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var pu = /* @__PURE__ */ new js({
  box: "border-box"
});
function ia(e, t, r) {
  var a = pu.observe(e, () => r(e[t]));
  Hr(() => (Qt(() => r(e[t])), a));
}
function Ga(e, t) {
  return e === t || e?.[ur] === t;
}
function In(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Vt.r
  ), o = (
    /** @type {Effect} */
    Ye
  );
  return Hr(() => {
    var l, i;
    return Ia(() => {
      l = i, i = [], Qt(() => {
        Ga(r(...i), e) || (t(e, ...i), l && Ga(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & ss; )
        c = c.parent;
      const u = () => {
        i && Ga(r(...i), e) && t(null, ...i);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), e;
}
function gu(e, t, r = t) {
  var a = e === "x", s = () => jn(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Ia(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Hr(s), fa(() => {
    removeEventListener("scroll", s);
  });
}
function jl(e, t) {
  hc(window, ["resize"], () => jn(() => t(window[e])));
}
function oe(e, t, r, a) {
  var s = !0, o = (r & Zi) !== 0, l = (r & $i) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => l && s ? (u ??= /* @__PURE__ */ oa(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? Qt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let p;
  if (o) {
    var _ = ur in e || Ci in e;
    p = Pr(e, t)?.set ?? (_ && t in e ? (T) => e[t] = T : void 0);
  }
  var h, m = !1;
  o ? [h, m] = dc(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), p && (Bi(), p(h)));
  var k;
  if (k = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? f() : (c = !0, T);
  }, (r & Qi) === 0)
    return k;
  if (p) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, P) {
        return arguments.length > 0 ? ((!P || g || m) && p(P ? k() : T), T) : k();
      })
    );
  }
  var w = !1, C = ((r & Ji) !== 0 ? oa : Es)(() => (w = !1, k()));
  o && n(C);
  var E = (
    /** @type {Effect} */
    Ye
  );
  return (
    /** @type {() => V} */
    (function(T, P) {
      if (arguments.length > 0) {
        const H = P ? n(C) : o ? vt(T) : T;
        return b(C, H), w = !0, i !== void 0 && (i = H), T;
      }
      return Wn && w || (E.f & sn) !== 0 ? C.v : n(C);
    })
  );
}
function on(e) {
  Vt === null && Ni(), Lt(() => {
    const t = Qt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const _u = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(_u);
function bu(e) {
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
async function Mn(e, t = {}) {
  const r = await fetch(e + bu(t));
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
function _o(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Et = {
  // --- reads
  photos: (e) => Mn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Mn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => Mn("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => Mn("/api/triage/counts", { ..._o(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Mn("/api/triage/files"),
  screen: (e, t = {}) => Mn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => Mn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => Mn("/api/triage/page", { ..._o(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Mn("/api/triage/probe"),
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
  rebuildStatus: () => Mn("/api/triage/rebuild")
};
function mu() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function wu(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const bo = ["B", "KB", "MB", "GB", "TB"];
function Kt(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < bo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${bo[r]}`;
}
function Ue(e) {
  return (Number(e) || 0).toLocaleString();
}
function Lr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function Dn(e, t) {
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
const mo = 2e3, un = {
  status: () => Dn(""),
  drives: () => Dn("/drives"),
  shots: () => Dn("/shots"),
  pick: () => Dn("/pick", {}),
  scan: (e) => Dn("/scan", e === void 0 ? {} : { source: e }),
  add: () => Dn("/add", {}),
  stop: () => Dn("/stop", {}),
  drop: () => Dn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += mo)
      await Dn("/choose", { [e]: t.slice(r, r + mo) });
  }
}, Fl = (e) => `/api/import/t/${e.s}.webp`, wo = (e) => `/api/import/p/${e.s}.webp`, yu = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Pa = (e) => yu[e.hint], Dl = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", _s = (e) => e ? Lr(e) : "No reliable date";
function xu(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const sr = (e, t, r = t + "s") => `${Ue(e)} ${e === 1 ? t : r}`, bs = (e, t) => [e && sr(e, "photo"), t && sr(t, "video")].filter(Boolean).join(" and ");
var kr = /* @__PURE__ */ M('<li class="svelte-7wjaef"> </li>'), ku = /* @__PURE__ */ M(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Su = /* @__PURE__ */ M(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Eu = /* @__PURE__ */ M('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Tu = /* @__PURE__ */ M('<p class="why svelte-7wjaef"> </p>'), Mu = /* @__PURE__ */ M('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Au = /* @__PURE__ */ M('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function Ru(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ B(() => t.batch.summary), a = /* @__PURE__ */ B(() => bs(n(r).photos, n(r).videos)), s = /* @__PURE__ */ B(() => Object.values(n(r).other).reduce((F, W) => F + W, 0)), o = /* @__PURE__ */ B(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var l = Au(), i = d(l), c = d(i), u = v(i, 2), f = d(u);
  {
    var p = (F) => {
      var W = kr(), te = d(W);
      N((K) => R(te, `${K ?? ""} copied into the library and checked`), [() => Kt(n(r).bytes)]), y(F, W);
    };
    G(f, (F) => {
      n(r).bytes && F(p);
    });
  }
  var _ = v(f, 2);
  {
    var h = (F) => {
      var W = kr(), te = d(W);
      N((K) => R(te, `${K ?? ""} turned down, and remembered for next time`), [() => Ue(n(r).discarded)]), y(F, W);
    };
    G(_, (F) => {
      n(r).discarded && F(h);
    });
  }
  var m = v(_, 2);
  {
    var k = (F) => {
      var W = kr(), te = d(W);
      N((K) => R(te, `${K ?? ""} already in the library`), [() => sr(n(r).library, "file was", "files were")]), y(F, W);
    };
    G(m, (F) => {
      n(r).library && F(k);
    });
  }
  var g = v(m, 2);
  {
    var w = (F) => {
      var W = kr(), te = d(W);
      N((K) => R(te, `${K ?? ""} you turned down before`), [() => sr(n(r).turned_down, "file", "files")]), y(F, W);
    };
    G(g, (F) => {
      n(r).turned_down && F(w);
    });
  }
  var C = v(g, 2);
  {
    var E = (F) => {
      var W = kr(), te = d(W);
      N((K) => R(te, `${K ?? ""} of another here`), [
        () => sr(n(r).repeats, "file was a repeat", "files were repeats")
      ]), y(F, W);
    };
    G(C, (F) => {
      n(r).repeats && F(E);
    });
  }
  var T = v(C, 2);
  {
    var P = (F) => {
      var W = kr(), te = d(W);
      N((K) => R(te, `${K ?? ""} (${n(o) ?? ""})`), [
        () => sr(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), y(F, W);
    };
    G(T, (F) => {
      n(s) && F(P);
    });
  }
  var H = v(u, 2);
  {
    var Y = (F) => {
      var W = ku(), te = v(d(W), 2), K = d(te);
      N(() => R(K, t.batch.source)), y(F, W);
    }, ce = (F) => {
      var W = Su(), te = v(d(W), 2), K = d(te);
      N(() => R(K, t.batch.source)), y(F, W);
    }, z = (F) => {
      var W = Mu(), te = De(W), K = v(d(te)), se = v(K), _e = d(se), ve = v(se), fe = v(te, 2), U = d(fe);
      at(U, 17, () => n(r).problems, (re) => re.name + re.why, (re, de) => {
        var q = Eu(), le = d(q), Ee = d(le), Ae = v(le, 2), pe = d(Ae);
        N(() => {
          R(Ee, n(de).name), R(pe, n(de).why);
        }), y(re, q);
      });
      var I = v(U, 2);
      {
        var X = (re) => {
          var de = Tu(), q = d(de);
          N((le) => R(q, `and ${le ?? ""} more`), [
            () => Ue(n(r).problem_count - n(r).problems.length)
          ]), y(re, de);
        };
        G(I, (re) => {
          n(r).problem_count > n(r).problems.length && re(X);
        });
      }
      N(
        (re) => {
          R(K, ` ${re ?? ""} in `), R(_e, t.batch.source), R(ve, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => sr(n(r).problem_count, "file")]
      ), y(F, W);
    };
    G(H, (F) => {
      n(r).complete ? F(Y) : n(r).checked ? F(z, -1) : F(ce, 1);
    });
  }
  var O = v(H, 2), $ = d(O), L = v($, 2);
  N(() => R(c, n(a) ? `${n(a)} added` : "Nothing new was added")), Q("click", $, function(...F) {
    t.onread?.apply(this, F);
  }), Q("click", L, function(...F) {
    t.onread?.apply(this, F);
  }), y(e, l), pt();
}
wt(["click"]);
const ms = "http://www.w3.org/2000/svg", or = {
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
}, Hn = {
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
}, Pu = [
  { dark: "tint", light: "tintLight", base: or },
  { dark: "sheet", light: "sheetLight", base: Hn },
  { dark: "control", light: "controlLight", base: Hn },
  { dark: "ink", light: "inkLight", base: Hn },
  { dark: "tally", light: "tallyLight", base: Hn },
  { dark: "tallyInk", light: "tallyInkLight", base: Hn }
], ws = /* @__PURE__ */ new Set();
let wn = { ...Hn };
function Cu() {
  return wn;
}
function Xa(e) {
  wn = Nu(e), Fs();
  for (const t of ws) t(wn);
  return wn;
}
function Ou(e) {
  return ws.add(e), () => ws.delete(e);
}
function na(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Lu(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: qt(na(e.r, t.r), 0, 255),
    g: qt(na(e.g, t.g), 0, 255),
    b: qt(na(e.b, t.b), 0, 255),
    a: qt(na(e.a, t.a), 0, 1)
  };
}
function Nu(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Hn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Lu(t[a], s) : r[a] = na(t[a], s);
  return r;
}
function ln({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Mt(a, 3)})`;
}
function Mt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function yo(e, t) {
  const r = 0.4 + qt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - qt(t, 0, 100) / 100) };
}
function xo(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? qt(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qt(o ** (0.1 + qt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Iu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ju(e, t, r) {
  const a = qt(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, f = [];
  for (let h = 0; h <= u; h++) {
    const m = h / u * (Math.PI / 2);
    f.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const p = [], _ = (h, m, k, g) => {
    let w = Math.atan2(h, -m);
    w < 0 && (w += Math.PI * 2);
    let C = Math.atan2(g, k);
    C < 0 && (C += Math.PI * 2);
    const E = Mt(xo(C, r), 3);
    p.push(`rgba(255, 255, 255, ${E}) ${Mt(w / (Math.PI * 2) * 100, 2)}%`);
  };
  _(0, -o, 0, 1);
  for (const [h, m, k] of Iu)
    for (let g = 0; g <= u; g++) {
      const [w, C] = f[k ? u - g : g];
      _(h * (i + w), m * (c + C), h * w ** (a - 1), -m * C ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Mt(xo(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Fs() {
  const e = wn, t = document.documentElement.style, r = yo(e.refFresnelRange, e.refFresnelHardness), a = yo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Mt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Mt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", ln(e.tint)), t.setProperty("--glass-tint-light", ln(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", ln(e.sheet)), t.setProperty("--glass-tint-sheet-light", ln(e.sheetLight)), t.setProperty("--glass-ctl-dark", ln(e.control)), t.setProperty("--glass-ctl-light", ln(e.controlLight)), t.setProperty("--glass-text-dark", ln(e.ink)), t.setProperty("--glass-text-light", ln(e.inkLight)), t.setProperty("--glass-tint-tally-dark", ln(e.tally)), t.setProperty("--glass-tint-tally-light", ln(e.tallyLight)), t.setProperty("--glass-text-tally-dark", ln(e.tallyInk)), t.setProperty("--glass-text-tally-light", ln(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Mt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Mt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Mt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Mt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Mt(e.shadowX)}px ${Mt(-e.shadowY)}px ${Mt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Mt(qt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Mt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Mt(Math.log2(qt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Mt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Mt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Mt(qt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Mt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Mt(a.blur)}px`);
}
function qt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Fu(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), f = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + f - s;
}
function Du(e, t, r) {
  const a = e / 2, s = t / 2, o = qt(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (_, h) => Fu(_ - a, h - s, a, s, l, o), f = 256, p = new Float32Array(f + 1);
  for (let _ = 0; _ <= f; _++) {
    const h = 1 - _ / f, m = Math.asin(qt(h * h, 0, 1)), k = Math.asin(qt(Math.sin(m) / c, 0, 1));
    p[_] = Math.tan(m - k) * i;
  }
  return (_, h) => {
    const m = -u(_, h);
    if (m < 0 || m >= i) return null;
    const k = p[Math.round(m / i * f)];
    if (k === 0) return null;
    const g = 0.75, w = u(_ + g, h) - u(_ - g, h), C = u(_, h + g) - u(_, h - g), E = Math.hypot(w, C);
    if (E === 0) return null;
    const T = -k / E;
    return { dx: w * T, dy: C * T };
  };
}
function zu(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d", { willReadFrequently: !0 }), o = s.createImageData(e, t), l = o.data, i = e * t, c = new Float32Array(i), u = new Float32Array(i);
  let f = 0;
  for (let _ = 0; _ < t; _++)
    for (let h = 0; h < e; h++) {
      const m = r(h + 0.5, _ + 0.5);
      if (!m) continue;
      const k = _ * e + h;
      c[k] = m.dx, u[k] = m.dy;
      const g = Math.hypot(m.dx, m.dy);
      g > f && (f = g);
    }
  const p = f > 0 ? 127 / f : 0;
  for (let _ = 0; _ < i; _++) {
    const h = _ * 4;
    l[h] = 128 + qt(Math.round(c[_] * p), -127, 127), l[h + 1] = 128 + qt(Math.round(u[_] * p), -127, 127), l[h + 2] = 128, l[h + 3] = 255;
  }
  return s.putImageData(o, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const Va = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ja(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Mt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Vr = null, qu = 0;
function Bu() {
  if (Vr) return Vr;
  const e = document.createElementNS(ms, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Vr = document.createElementNS(ms, "defs"), e.appendChild(Vr), document.body.appendChild(e), Vr;
}
function pn(e) {
  const t = `glass-refract-${++qu}`, r = document.createElementNS(ms, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Bu().appendChild(r);
  let a = 0, s = 0, o = 0, l = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, u = "";
  function f() {
    e.style.setProperty("--glass-pre", wn.blurEdge ? "" : u), e.style.setProperty("--glass-post", wn.blurEdge ? u : "");
  }
  function p() {
    const w = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return w.endsWith("px") ? { ...wn, shapeRadius: Number.parseFloat(w) } : wn;
  }
  function _() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", ju(a, s, p()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const w = p(), C = zu(a, s, Du(a, s, w)), E = w.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${C.url}" result="map"/>` + Ja(C.scale * (1 + E), Va[0], "r") + Ja(C.scale, Va[1], "g") + Ja(C.scale * (1 - E), Va[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++o}`, u = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (u = "", f()), c = i.map((T) => wn[T]).join(" ");
  }
  function m() {
    l || (l = requestAnimationFrame(() => {
      l = 0, h();
    }));
  }
  const k = new ResizeObserver(([w]) => {
    const C = w.borderBoxSize?.[0], E = C ? { w: Math.round(C.inlineSize), h: Math.round(C.blockSize) } : { w: Math.round(w.contentRect.width), h: Math.round(w.contentRect.height) };
    E.w === a && E.h === s || (a = E.w, s = E.h, _(), m());
  });
  k.observe(e);
  const g = Ou(() => {
    _(), i.map((w) => wn[w]).join(" ") !== c ? m() : f();
  });
  return {
    destroy() {
      l && cancelAnimationFrame(l), g(), k.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const Hu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function zl(e) {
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
  const o = Jr(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hu[e.key] ?? [];
    if (!c) return;
    const f = t.closest("[data-row]");
    if (f && c === "x") i = Jr(f)[Jr(f).indexOf(t) + u];
    else if (f) {
      const p = Jr(f);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], _ = p[p.indexOf(s) + u], h = _ ? Jr(_) : [];
      i = h.find((m) => m.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function Jr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ca(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ko(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Uu = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Yu = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ql(e, t) {
  ht(t, !0);
  let r = oe(t, "items", 19, () => []), a = oe(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ne(null), o = /* @__PURE__ */ ne(0), l = /* @__PURE__ */ ne(0);
  Lt(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), on(() => {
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
  var c = Yu();
  Dt("pointerdown", Xt, (f) => n(s) && !n(s).contains(f.target) && a()()), Dt("scroll", Xt, () => a()()), Dt("blur", Xt, () => a()()), Dt("keydown", Xt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let u;
  at(c, 21, r, (f) => f.label, (f, p) => {
    var _ = Uu(), h = d(_), m = d(h);
    N(() => R(m, n(p).label)), Q("click", _, () => i(n(p))), y(f, _);
  }), In(c, (f) => b(s, f), () => n(s)), hn(c, (f) => pn?.(f)), N(() => u = Ot(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Q("keydown", c, function(...f) {
    zl?.apply(this, f);
  }), Q("contextmenu", c, (f) => f.preventDefault()), zr(1, c, () => Ca, () => ({ duration: 140 })), zr(2, c, () => Ca, () => ({ duration: 90 })), y(e, c), pt();
}
wt(["keydown", "contextmenu", "click"]);
var Wu = /* @__PURE__ */ M('<button class="menu">Back</button>'), Ku = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Qa(e, t) {
  ht(t, !0);
  let r = oe(t, "back", 3, !0), a = /* @__PURE__ */ ne(void 0);
  Lt(() => n(a).showModal());
  var s = Ku(), o = d(s), l = d(o), i = v(o, 2);
  Ns(i, () => t.children);
  var c = v(i, 2), u = d(c);
  {
    var f = (h) => {
      var m = Wu();
      Q("click", m, function(...k) {
        t.onno?.apply(this, k);
      }), y(h, m);
    };
    G(u, (h) => {
      r() && h(f);
    });
  }
  var p = v(u, 2), _ = d(p);
  hn(s, (h) => pn?.(h)), In(s, (h) => b(a, h), () => n(a)), N(() => {
    R(l, t.title), R(_, t.yes);
  }), Dt("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", p, function(...h) {
    t.onyes?.apply(this, h);
  }), y(e, s), pt();
}
wt(["keydown", "click"]);
const rr = 236, Gu = 300, Oa = 6, Tr = 8, Bl = 12, Xu = 38, So = 58, Hl = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Vu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Dl(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Ju(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Eo(r, s, a, t)), s = [];
  }, l = Vu(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((f) => f.day === i), u = c.flatMap((f) => f.items.flatMap((p) => p.index ?? []));
    r.push({ day: i, top: a, height: So, indices: u }), a += So;
    for (const f of c) {
      const p = { unit: f, items: f.items, first: !0 };
      if (Mr([p], t) < rr * 0.8) {
        o();
        let m = [], k = !0;
        for (const g of f.items)
          m.push(g), Mr([{ unit: f, items: m }], t) <= rr && (a = Eo(r, [{ unit: f, items: m, first: k }], a, t), m = [], k = !1);
        m.length && (s = [{ unit: f, items: m, first: k }]), o();
        continue;
      }
      const _ = Mr(s, t), h = Mr([...s, p], t);
      s.length && h < rr && rr / h > _ / rr && o(), s.push(p), Mr(s, t) <= rr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const cr = (e) => e.unit.items.length > 1;
function Ul(e, t) {
  return cr(e) || cr(t) ? Bl : Oa;
}
function Mr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Oa * (s.items.length - 1) + (cr(s) ? Tr * 2 : 0), o && (r -= Ul(e[o - 1], s));
    for (const l of s.items) a += Hl(l);
  }), a ? r / a : 1 / 0;
}
function Eo(e, t, r, a) {
  const s = Mr(t, a), o = s <= Gu ? s : rr, l = Math.round(o), i = t.some(cr), c = i ? t.some((h) => cr(h) && h.first) ? Xu : Tr : 0, u = [], f = [];
  let p = 0;
  t.forEach((h, m) => {
    m && (p += Ul(t[m - 1], h));
    const k = Math.round(p);
    if (cr(h) && (p += Tr), h.items.forEach((g, w) => {
      w && (p += Oa);
      const C = Math.round(p);
      p += Hl(g) * o, u.push({ index: g.index, twin: g.twin, x: C, y: c, w: Math.round(p) - C, h: l });
    }), cr(h)) {
      p += Tr;
      const { g, size: w } = h.unit;
      f.push({ g, size: w, x: k, w: Math.round(p) - k, h: c + l + Tr, label: h.first });
    }
  });
  const _ = c + l + (i ? Tr : 0);
  return e.push({ top: r, height: _, tiles: u, panels: f }), r + _ + (i ? Bl : Oa);
}
function Qu(e, t, r) {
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
function To(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const ys = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Yl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const Mo = (e, t, r) => {
  const a = Yl(t);
  return t.filter((s) => ys[e].has(s, a, r));
};
function Zu(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Wl(e) {
  try {
    const t = Uint8Array.from(atob(e), (L) => L.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, p = a >> 15, _ = Math.max(3, p ? c ? 5 : 7 : a & 7), h = Math.max(3, p ? a & 7 : c ? 5 : 7);
    let m = c ? 6 : 5, k = 0;
    const g = (L, F, W) => {
      const te = [];
      for (let K = 0; K < F; K++)
        for (let se = K ? 0 : 1; se * F < L * (F - K); se++) {
          const _e = t[m + (k >> 1)] >> ((k++ & 1) << 2) & 15;
          te.push((_e / 7.5 - 1) * W);
        }
      return te;
    }, w = g(_, h, i), C = g(3, 3, u * 1.25), E = g(3, 3, f * 1.25), T = _ / h, P = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), H = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), Y = document.createElement("canvas");
    Y.width = P, Y.height = H;
    const ce = Y.getContext("2d", { willReadFrequently: !0 }), z = ce.createImageData(P, H), O = [], $ = [];
    for (let L = 0, F = 0; L < H; L++)
      for (let W = 0; W < P; W++, F += 4) {
        let te = s, K = o, se = l;
        for (let U = 0; U < _; U++) O[U] = Math.cos(Math.PI / P * (W + 0.5) * U);
        for (let U = 0; U < h; U++) $[U] = Math.cos(Math.PI / H * (L + 0.5) * U);
        for (let U = 0, I = 0; U < h; U++)
          for (let X = U ? 0 : 1; X * h < _ * (h - U); X++, I++)
            te += w[I] * O[X] * $[U] * 2;
        for (let U = 0, I = 0; U < 3; U++)
          for (let X = U ? 0 : 1; X < 3 - U; X++, I++) {
            const re = O[X] * $[U] * 2;
            K += C[I] * re, se += E[I] * re;
          }
        const _e = te - 2 / 3 * K, ve = (3 * te - _e + se) / 2, fe = ve - se;
        z.data[F] = Math.max(0, Math.min(255, Math.round(255 * ve))), z.data[F + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), z.data[F + 2] = Math.max(0, Math.min(255, Math.round(255 * _e))), z.data[F + 3] = 255;
      }
    return ce.putImageData(z, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var $u = /* @__PURE__ */ M("<span> </span>"), ed = /* @__PURE__ */ M('<span class="gone svelte-1q5l86f"> </span>'), td = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function nd(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ B(() => [
    t.best && "Best",
    Pa(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = td();
  let s, o;
  var l = d(a), i = d(l), c = v(l, 2);
  at(c, 20, () => n(r), (h) => h, (h, m) => {
    var k = $u();
    let g;
    var w = d(k);
    N(
      (C) => {
        g = Ie(k, 1, "svelte-1q5l86f", null, g, C), R(w, m);
      },
      [
        () => ({ best: m === "Best", hint: m === Pa(t.shot) })
      ]
    ), y(h, k);
  });
  var u = v(c, 2);
  {
    var f = (h) => {
      var m = ed(), k = d(m);
      N(() => R(k, t.shot.old ? "Turned down before" : "Discarded")), y(h, m);
    };
    G(u, (h) => {
      t.kept || h(f);
    });
  }
  var p = v(u, 2), _ = d(p);
  N(
    (h, m) => {
      s = Ie(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Me(a, "data-shot", t.shot.s), o = Ot(a, "", o, h), Me(l, "aria-label", t.shot.files[0]), Me(i, "src", m), Me(p, "title", t.kept ? "Discard (X)" : "Keep (K)"), R(_, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Wl(t.shot.th)})` : null
      }),
      () => Fl(t.shot)
    ]
  ), Q("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", l, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", p, function(...h) {
    t.onflip?.apply(this, h);
  }), y(e, a), pt();
}
wt(["contextmenu", "click"]);
const Kl = "photos.theme", Gl = "dark";
function Xl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Gl;
}
function rd() {
  const e = localStorage.getItem(Kl), t = e === "dark" || e === "light" ? e : Gl;
  return document.documentElement.dataset.theme = t, t;
}
function Vl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Kl, e), e;
}
var ad = /* @__PURE__ */ Os('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), sd = /* @__PURE__ */ Os('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), od = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function xs(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ ne(vt(Xl()));
  const a = /* @__PURE__ */ B(() => n(r) === "dark" ? "White background" : "Black background");
  var s = od(), o = d(s), l = d(o);
  {
    var i = (u) => {
      var f = ad();
      y(u, f);
    }, c = (u) => {
      var f = sd();
      y(u, f);
    };
    G(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  N(() => {
    Me(s, "title", n(a)), Me(s, "aria-label", n(a));
  }), Q("click", s, () => b(r, Vl(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), pt();
}
wt(["click"]);
var ld = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67">Add photos</h1>'), id = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Jl(e, t) {
  ht(t, !0);
  let r = oe(t, "children", 3, void 0), a = oe(t, "wide", 3, !1), s = oe(t, "height", 15, 0);
  var o = id();
  let l;
  var i = d(o), c = d(i), u = d(c), f = v(c, 2), p = d(f);
  {
    var _ = (g) => {
      var w = Sn(), C = De(w);
      Ns(C, r), y(g, w);
    }, h = (g) => {
      var w = ld();
      y(g, w);
    };
    G(p, (g) => {
      r() ? g(_) : g(h, -1);
    });
  }
  var m = v(f, 2), k = d(m);
  xs(k, {}), hn(i, (g) => pn?.(g)), Hr(() => ia(i, "clientHeight", s)), N(() => l = Ie(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Q("click", u, () => location.assign("/")), y(e, o), pt();
}
wt(["click"]);
var cd = /* @__PURE__ */ M("<span> </span>"), ud = /* @__PURE__ */ M('<span class="tag hint svelte-nogjv9"> </span>'), dd = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-nogjv9"/>'), fd = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), vd = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), hd = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), pd = /* @__PURE__ */ M('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), gd = /* @__PURE__ */ M('<link rel="preload" as="image"/>'), _d = /* @__PURE__ */ M('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function bd(e, t) {
  ht(t, !0);
  const r = /* @__PURE__ */ B(() => t.members[t.index]), a = /* @__PURE__ */ B(() => t.members.map((pe, ue) => ({ item: pe, at: ue })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ B(() => t.members[t.index + 1]);
  let o = /* @__PURE__ */ ne(null);
  Lt(() => {
    t.index, n(o)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var l = _d(), i = d(l), c = d(i), u = d(c), f = d(u), p = v(u, 2), _ = d(p), h = v(c, 2);
  {
    var m = (pe) => {
      var ue = cd();
      let Te;
      var Ne = d(ue);
      N(() => {
        Te = Ie(ue, 1, "tag svelte-nogjv9", null, Te, { best: t.best }), R(Ne, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), y(pe, ue);
    };
    G(h, (pe) => {
      t.groupSize > 1 && pe(m);
    });
  }
  var k = v(h, 2);
  {
    var g = (pe) => {
      var ue = ud(), Te = d(ue);
      N((Ne) => R(Te, Ne), [() => Pa(n(r))]), y(pe, ue);
    }, w = /* @__PURE__ */ B(() => Pa(n(r)));
    G(k, (pe) => {
      n(w) && pe(g);
    });
  }
  var C = v(k, 4), E = d(C), T = v(C, 2), P = v(i, 2);
  let H;
  var Y = d(P), ce = v(Y, 2);
  let z;
  var O = d(ce);
  hs(O, () => n(r).s, (pe) => {
    var ue = dd();
    N((Te) => Me(ue, "src", Te), [() => wo(n(r))]), y(pe, ue);
  });
  var $ = v(O, 2);
  {
    var L = (pe) => {
      var ue = fd();
      y(pe, ue);
    };
    G($, (pe) => {
      n(r).twin && pe(L);
    });
  }
  var F = v(ce, 2);
  {
    var W = (pe) => {
      var ue = vd(), Te = d(ue), Ne = v(Te, 2), je = d(Ne);
      N(
        (Ve) => {
          Me(Te, "src", `/d/${n(r).twin.s ?? ""}.webp`), R(je, `Already in your library${Ve ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${_s(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), y(pe, ue);
    };
    G(F, (pe) => {
      n(r).twin && pe(W);
    });
  }
  var te = v(F, 2), K = v(P, 2), se = d(K);
  at(se, 21, () => n(a), ({ item: pe, at: ue }) => pe.s, (pe, ue) => {
    let Te = () => n(ue).item, Ne = () => n(ue).at;
    var je = hd();
    let Ve;
    var Ke = d(je);
    N(
      (Re) => {
        Ve = Ie(je, 1, "small svelte-nogjv9", null, Ve, {
          now: Ne() === t.index,
          out: !t.kept[Te().s],
          linked: Ne() > 0 && t.members[Ne() - 1].g === Te().g
        }), Me(je, "aria-label", Te().files[0]), Me(Ke, "src", Re);
      },
      [() => Fl(Te())]
    ), Q("click", je, () => t.ongo(Ne() - t.index)), y(pe, je);
  }), In(se, (pe) => b(o, pe), () => n(o));
  var _e = v(se, 2), ve = d(_e);
  let fe;
  var U = d(ve), I = v(ve, 2), X = d(I), re = v(X), de = d(re), q = v(I, 2);
  {
    var le = (pe) => {
      var ue = pd();
      Q("click", ue, function(...Te) {
        t.onbest?.apply(this, Te);
      }), y(pe, ue);
    };
    G(q, (pe) => {
      t.groupSize > 1 && pe(le);
    });
  }
  var Ee = v(K, 2);
  {
    var Ae = (pe) => {
      var ue = gd();
      N((Te) => Me(ue, "href", Te), [() => wo(n(s))]), y(pe, ue);
    };
    G(Ee, (pe) => {
      n(s) && pe(Ae);
    });
  }
  N(
    (pe, ue, Te, Ne) => {
      Me(l, "aria-label", n(r).files[0]), R(f, pe), R(_, `${ue ?? ""}${Te ?? ""} · ${Ne ?? ""}`), R(E, `${t.index + 1} of ${t.members.length ?? ""}`), H = Ie(P, 1, "stage svelte-nogjv9", null, H, { pair: n(r).twin }), Y.disabled = t.index === 0, z = Ie(ce, 1, "svelte-nogjv9", null, z, { out: !t.kept[n(r).s] }), te.disabled = !n(s), fe = Ie(ve, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[n(r).s] }), R(U, t.kept[n(r).s] ? "Keeping" : "Discarded"), R(X, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), R(de, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => _s(Dl(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => Kt(n(r).bytes)
    ]
  ), Q("click", T, function(...pe) {
    t.onclose?.apply(this, pe);
  }), Q("click", Y, () => t.ongo(-1)), Q("click", te, () => t.ongo(1)), Q("click", I, function(...pe) {
    t.onflip?.apply(this, pe);
  }), y(e, l), pt();
}
wt(["click"]);
var md = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), wd = /* @__PURE__ */ M('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), yd = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"> </span> <!>', 1), xd = /* @__PURE__ */ M('<div class="panel svelte-1bn1j5r"><!></div>'), kd = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Sd = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ed = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Td = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Md = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Ad = /* @__PURE__ */ M('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Rd = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Pd = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Cd = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Od = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl>'), Ld = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function Nd(e, t) {
  ht(t, !0);
  let r = oe(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ne([]), o = /* @__PURE__ */ ne(vt({})), l = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne("all"), u = /* @__PURE__ */ ne([]), f = /* @__PURE__ */ ne(0), p = /* @__PURE__ */ ne(
    !1
    // no ring until a key has been used
  ), _ = /* @__PURE__ */ ne(!1), h = /* @__PURE__ */ ne(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ne([]), k = /* @__PURE__ */ ne(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ ne(0), w = /* @__PURE__ */ ne(0), C = /* @__PURE__ */ ne(800), E = /* @__PURE__ */ ne(56);
  const T = /* @__PURE__ */ B(() => Yl(n(s))), P = /* @__PURE__ */ B(() => new Set([...n(T).values()].filter((D) => D.length > 1).map((D) => To(D).s))), H = /* @__PURE__ */ B(() => Ju(n(u), n(g))), Y = /* @__PURE__ */ B(() => n(H).rows.filter((D) => D.top + D.height > n(w) - a && D.top < n(w) + n(C) + a)), ce = /* @__PURE__ */ B(() => {
    const D = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const A of n(s))
      n(o)[A.s] ? (D.keeping += 1, D.bytes += A.bytes, A.k === "video" && (D.videos += 1)) : A.old || (D.discarding += 1);
    return D;
  }), z = /* @__PURE__ */ B(() => bs(n(ce).keeping - n(ce).videos, n(ce).videos)), O = /* @__PURE__ */ B(() => Object.keys(ys).map((D) => [D, Mo(D, n(s), n(o)).length]));
  async function $() {
    try {
      b(s, (await un.shots()).shots), b(o, Object.fromEntries(n(s).map((D) => [D.s, D.keep])), !0), L(n(c)), b(l, !0);
    } catch (D) {
      b(i, D.message, !0);
    }
  }
  on($);
  function L(D) {
    b(c, D, !0), b(u, Mo(D, n(s), n(o))), b(f, 0), b(p, !1), scrollTo(0, 0);
  }
  let F = Promise.resolve();
  function W(D) {
    for (const [A, ee] of D) n(o)[A] = ee;
    F = F.then(async () => {
      try {
        for (const A of [!0, !1]) {
          const ee = D.filter((we) => we[1] === A).map((we) => we[0]);
          ee.length && await un.choose(A ? "keep" : "discard", ee);
        }
        b(i, "");
      } catch (A) {
        await $(), b(i, `That was not saved. ${A.message}`);
      }
    });
  }
  function te(D) {
    const A = D.filter(([ee, we]) => n(o)[ee.s] !== we).map(([ee, we]) => [ee.s, we]);
    return A.length ? (b(m, [
      ...n(m),
      A.map(([ee, we]) => [ee, !we])
    ]), W(A), !0) : !1;
  }
  function K() {
    const D = n(m).at(-1);
    if (!D) return;
    b(m, n(m).slice(0, -1)), W(D);
    const A = n(u).findIndex((ee) => ee.s === D[0][0]);
    A >= 0 && fe(A);
  }
  const se = (D, A) => te(n(T).get(D).map((ee) => [ee, A]));
  function _e(D) {
    const A = To(n(T).get(D));
    te(n(T).get(D).map((ee) => [ee, ee === A]));
  }
  function ve(D) {
    const A = [
      { label: "Open", run: () => b(_, !0) },
      {
        label: n(o)[D.s] ? "Discard" : "Keep",
        run: () => te([[D, !n(o)[D.s]]])
      }
    ];
    return n(T).get(D.g).length < 2 ? A : [
      ...A,
      {
        label: "Keep only the best alike",
        run: () => _e(D.g)
      },
      { label: "Keep all alike", run: () => se(D.g, !0) },
      { label: "Discard all alike", run: () => se(D.g, !1) }
    ];
  }
  async function fe(D) {
    b(f, Math.min(Math.max(D, 0), n(u).length - 1), !0), b(p, !0), await Ra();
    const A = n(H).rows.find((we) => we.tiles?.some((xe) => xe.index === n(f)));
    if (!A) return;
    const ee = n(E) + 30;
    A.top < scrollY ? scrollTo({ top: A.top - 12 }) : A.top + A.height + ee > scrollY + innerHeight - 90 && scrollTo({ top: A.top + A.height + ee - innerHeight + 90 });
  }
  function U(D) {
    if (n(h) || n(k) || !n(u).length || D.altKey || D.metaKey) return;
    const A = D.key.length === 1 ? D.key.toLowerCase() : D.key, ee = n(u)[n(f)];
    if (D.ctrlKey) {
      if (A !== "z") return;
      K();
    } else if (A.startsWith("Arrow")) {
      if (n(_) && (A === "ArrowUp" || A === "ArrowDown")) return;
      !n(p) && !n(_) ? fe(X()) : fe(Qu(n(H).rows, n(f), A));
    } else if (A === "Enter" || A === " ") {
      if (D.target.closest?.("button, a") && !n(_)) return;
      b(_, !n(_)), b(p, !0);
    } else if (A === "Escape") b(_, !1);
    else if (A === "?") b(h, "keys");
    else if (A === "u") K();
    else if (A === "a") se(ee.g, !0);
    else if (A === "b") _e(ee.g);
    else if (A === "k") te([[ee, !0]]);
    else if ((A === "x" || A === "Delete") && D.shiftKey) se(ee.g, !1);
    else if (A === "x" || A === "Delete") {
      const we = n(o)[ee.s];
      te([[ee, !we]]), we && n(_) && fe(n(f) + 1);
    } else return;
    D.preventDefault();
  }
  function I(D) {
    const A = D.filter((ee) => n(u)[ee].k === "video").length;
    return bs(D.length - A, A);
  }
  function X() {
    return n(H).rows.find((A) => A.tiles?.some((ee) => ee.index !== void 0) && A.top >= scrollY)?.tiles.find((A) => A.index !== void 0).index ?? 0;
  }
  const re = (D) => {
    const A = n(T).get(D.g).some((ee) => ee.twin);
    return D.size === 1 ? "Like one you have" : `${D.size} alike${A ? ", and like one you have" : ""}`;
  };
  var de = Ld();
  Dt("keydown", Xt, U);
  var q = De(de);
  Jl(q, {
    wide: !0,
    get height() {
      return n(E);
    },
    set height(D) {
      b(E, D, !0);
    },
    children: (D, A) => {
      var ee = Sn(), we = De(ee);
      at(we, 17, () => n(O), ([xe, Oe]) => xe, (xe, Oe) => {
        var Se = /* @__PURE__ */ B(() => Cr(n(Oe), 2));
        let V = () => n(Se)[0], ie = () => n(Se)[1];
        var ye = Sn(), Le = De(ye);
        {
          var ke = (ge) => {
            var Pe = md();
            let nt;
            var Je = d(Pe), st = v(Je), Be = d(st);
            N(
              (Ge) => {
                nt = Ie(Pe, 1, "menu", null, nt, { on: n(c) === V() }), R(Je, `${ys[V()].label ?? ""} `), R(Be, Ge);
              },
              [() => Ue(ie())]
            ), Q("click", Pe, () => L(V())), y(ge, Pe);
          };
          G(Le, (ge) => {
            (ie() || V() === "all" || V() === n(c)) && ge(ke);
          });
        }
        y(xe, ye);
      }), y(D, ee);
    },
    $$slots: { default: !0 }
  });
  var le = v(q, 2);
  let Ee;
  var Ae = d(le);
  let pe;
  at(Ae, 21, () => n(Y), (D) => D.top, (D, A) => {
    var ee = Sn(), we = De(ee);
    {
      var xe = (Se) => {
        var V = Sd();
        let ie;
        var ye = d(V);
        at(ye, 17, () => n(A).panels, (ke) => ke.x, (ke, ge) => {
          var Pe = xd();
          let nt;
          var Je = d(Pe);
          {
            var st = (Be) => {
              var Ge = yd(), ot = De(Ge), kt = d(ot), Qe = v(ot, 2);
              {
                var We = (gt) => {
                  var S = wd(), j = De(S), Z = v(j, 2), ae = v(Z, 2);
                  Q("click", j, () => _e(n(ge).g)), Q("click", Z, () => se(n(ge).g, !0)), Q("click", ae, () => se(n(ge).g, !1)), y(gt, S);
                };
                G(Qe, (gt) => {
                  n(ge).size > 1 && gt(We);
                });
              }
              N((gt) => R(kt, gt), [() => re(n(ge))]), y(Be, Ge);
            };
            G(Je, (Be) => {
              n(ge).label && Be(st);
            });
          }
          N(() => nt = Ot(Pe, "", nt, {
            left: `${n(ge).x ?? ""}px`,
            width: `${n(ge).w ?? ""}px`,
            height: `${n(ge).h ?? ""}px`
          })), y(ke, Pe);
        });
        var Le = v(ye, 2);
        at(Le, 17, () => n(A).tiles, (ke) => ke.twin ? `twin ${ke.x}` : n(u)[ke.index].s, (ke, ge) => {
          var Pe = Sn(), nt = De(Pe);
          {
            var Je = (Be) => {
              var Ge = kd();
              let ot;
              var kt = d(Ge);
              N(() => {
                ot = Ot(Ge, "", ot, {
                  left: `${n(ge).x ?? ""}px`,
                  top: `${n(ge).y ?? ""}px`,
                  width: `${n(ge).w ?? ""}px`,
                  height: `${n(ge).h ?? ""}px`
                }), Me(kt, "src", `/t/${n(ge).twin.s ?? ""}.webp`);
              }), y(Be, Ge);
            }, st = (Be) => {
              const Ge = /* @__PURE__ */ B(() => n(u)[n(ge).index]);
              {
                let ot = /* @__PURE__ */ B(() => n(P).has(n(Ge).s)), kt = /* @__PURE__ */ B(() => n(p) && n(f) === n(ge).index);
                nd(Be, {
                  get shot() {
                    return n(Ge);
                  },
                  get box() {
                    return n(ge);
                  },
                  get kept() {
                    return n(o)[n(Ge).s];
                  },
                  get best() {
                    return n(ot);
                  },
                  get focused() {
                    return n(kt);
                  },
                  onopen: () => {
                    b(f, n(ge).index, !0), b(_, !0);
                  },
                  onflip: () => te([[n(Ge), !n(o)[n(Ge).s]]]),
                  onmenu: (Qe) => {
                    Qe.preventDefault(), b(f, n(ge).index, !0), b(k, { x: Qe.clientX, y: Qe.clientY, shot: n(Ge) });
                  }
                });
              }
            };
            G(nt, (Be) => {
              n(ge).twin ? Be(Je) : Be(st, -1);
            });
          }
          y(ke, Pe);
        }), N(() => ie = Ot(V, "", ie, {
          top: `${n(A).top ?? ""}px`,
          height: `${n(A).height ?? ""}px`
        })), y(Se, V);
      }, Oe = (Se) => {
        var V = Ed();
        let ie;
        var ye = d(V), Le = v(ye), ke = d(Le);
        N(
          (ge, Pe) => {
            ie = Ot(V, "", ie, { top: `${n(A).top ?? ""}px` }), R(ye, `${ge ?? ""} `), R(ke, Pe);
          },
          [
            () => _s(n(A).day),
            () => I(n(A).indices)
          ]
        ), y(Se, V);
      };
      G(we, (Se) => {
        n(A).tiles ? Se(xe) : Se(Oe, -1);
      });
    }
    y(D, ee);
  });
  var ue = v(Ae, 2);
  {
    var Te = (D) => {
      var A = Td(), ee = d(A);
      N(() => R(ee, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(D, A);
    };
    G(ue, (D) => {
      n(l) && !n(u).length && D(Te);
    });
  }
  var Ne = v(le, 2), je = d(Ne);
  {
    var Ve = (D) => {
      var A = Md(), ee = d(A);
      N(() => R(ee, n(i) || r())), y(D, A);
    };
    G(je, (D) => {
      (n(i) || r()) && D(Ve);
    });
  }
  var Ke = v(je, 2), Re = d(Ke), Ce = v(d(Re)), Fe = d(Ce), qe = v(Ce, 4);
  let $e;
  var et = d(qe), rt = v(Re, 2), tt = v(rt, 2), lt = v(tt, 2), it = v(lt, 2), yt = d(it);
  hn(Ke, (D) => pn?.(D));
  var ut = v(Ne, 2);
  {
    var Rt = (D) => {
      {
        let A = /* @__PURE__ */ B(() => ve(n(k).shot));
        ql(D, {
          get x() {
            return n(k).x;
          },
          get y() {
            return n(k).y;
          },
          get items() {
            return n(A);
          },
          onclose: () => b(k, null)
        });
      }
    };
    G(ut, (D) => {
      n(k) && D(Rt);
    });
  }
  var xt = v(ut, 2);
  {
    var Ht = (D) => {
      {
        let A = /* @__PURE__ */ B(() => n(P).has(n(u)[n(f)].s)), ee = /* @__PURE__ */ B(() => n(T).get(n(u)[n(f)].g).length);
        bd(D, {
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
            return n(A);
          },
          get groupSize() {
            return n(ee);
          },
          ongo: (we) => fe(n(f) + we),
          onflip: () => te([
            [
              n(u)[n(f)],
              !n(o)[n(u)[n(f)].s]
            ]
          ]),
          onbest: () => _e(n(u)[n(f)].g),
          onclose: () => b(_, !1)
        });
      }
    };
    G(xt, (D) => {
      n(_) && n(u)[n(f)] && D(Ht);
    });
  }
  var mt = v(xt, 2);
  {
    var Pt = (D) => {
      {
        let A = /* @__PURE__ */ B(() => n(z) ? `Add ${n(z)}?` : "Finish without adding any?"), ee = /* @__PURE__ */ B(() => n(z) ? "Add to library" : "Finish");
        Qa(D, {
          get title() {
            return n(A);
          },
          get yes() {
            return n(ee);
          },
          onno: () => b(h, ""),
          onyes: async () => {
            b(h, ""), await F, t.onadd();
          },
          children: (we, xe) => {
            var Oe = Ad(), Se = d(Oe);
            {
              var V = (ge) => {
                var Pe = On();
                N((nt) => R(Pe, `${nt ?? ""} will be copied into the library.`), [() => Kt(n(ce).bytes)]), y(ge, Pe);
              };
              G(Se, (ge) => {
                n(z) && ge(V);
              });
            }
            var ie = v(Se, 2);
            {
              var ye = (ge) => {
                var Pe = On();
                N((nt) => R(Pe, `The ${nt ?? ""} discarded will be remembered as turned down.`), [() => Ue(n(ce).discarding)]), y(ge, Pe);
              };
              G(ie, (ge) => {
                n(ce).discarding && ge(ye);
              });
            }
            var Le = v(ie, 2), ke = d(Le);
            N(() => R(ke, t.batch.source)), y(we, Oe);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ct = (D) => {
      Qa(D, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (A, ee) => {
          var we = Rd();
          y(A, we);
        },
        $$slots: { default: !0 }
      });
    }, dt = (D) => {
      Qa(D, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => b(h, ""),
        onyes: () => b(h, ""),
        children: (A, ee) => {
          var we = Od();
          at(
            we,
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
            ([xe, Oe]) => xe,
            (xe, Oe) => {
              var Se = /* @__PURE__ */ B(() => Cr(Oe, 2));
              let V = () => n(Se)[0], ie = () => n(Se)[1];
              var ye = Cd(), Le = De(ye);
              at(Le, 20, () => V().split(" "), (Pe) => Pe, (Pe, nt) => {
                var Je = Pd(), st = d(Je);
                N(() => R(st, nt)), y(Pe, Je);
              });
              var ke = v(Le, 2), ge = d(ke);
              N(() => R(ge, ie())), y(xe, ye);
            }
          ), y(A, we);
        },
        $$slots: { default: !0 }
      });
    };
    G(mt, (D) => {
      n(h) === "add" ? D(Pt) : n(h) === "cancel" ? D(Ct, 1) : n(h) === "keys" && D(dt, 2);
    });
  }
  N(
    (D, A) => {
      Ee = Ot(le, "", Ee, { "padding-top": `${n(E) + 30}px` }), pe = Ot(Ae, "", pe, { height: `${n(H).height ?? ""}px` }), R(Fe, D), $e = Ie(qe, 1, "svelte-1bn1j5r", null, $e, { some: n(ce).discarding }), R(et, A), rt.disabled = !n(m).length, it.disabled = !n(l), R(yt, n(z) ? `Add ${n(z)}` : "Finish");
    },
    [
      () => Ue(n(ce).keeping),
      () => Ue(n(ce).discarding)
    ]
  ), gu("y", () => n(w), (D) => b(w, D, !0)), jl("innerHeight", (D) => b(C, D, !0)), ia(Ae, "clientWidth", (D) => b(g, D)), Q("click", rt, K), Q("click", tt, () => b(h, "keys")), Q("click", lt, () => b(h, "cancel")), Q("click", it, () => b(h, "add")), y(e, de), pt();
}
wt(["click"]);
var Id = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), jd = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Fd = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Dd = /* @__PURE__ */ M(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function zd(e, t) {
  ht(t, !0);
  let r = oe(t, "error", 3, ""), a = /* @__PURE__ */ ne(""), s = /* @__PURE__ */ ne(vt([])), o = /* @__PURE__ */ ne(!1), l = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne("");
  async function c() {
    b(s, (await un.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  on(() => {
    c();
    const P = setInterval(c, 4e3);
    return () => clearInterval(P);
  });
  async function u() {
    b(o, !0), b(i, "");
    try {
      b(a, (await un.pick()).path ?? n(a), !0);
    } catch (P) {
      b(i, P.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function f(P) {
    b(l, !0), await t.onscan(P), b(l, !1);
  }
  var p = Dd(), _ = v(d(p), 4);
  at(
    _,
    17,
    () => n(s),
    (P) => P.path,
    (P, H) => {
      var Y = Id(), ce = v(d(Y), 2), z = d(ce), O = v(z), $ = d(O), L = v(ce, 2), F = d(L);
      N(
        (W) => {
          Y.disabled = n(l), R(z, `${(n(H).label || "Card") ?? ""} `), R($, n(H).path), R(F, `${W ?? ""} on it`);
        },
        [() => Kt(n(H).used)]
      ), Q("click", Y, () => f(n(H).path)), y(P, Y);
    },
    (P) => {
      var H = jd();
      y(P, H);
    }
  );
  var h = v(_, 2), m = d(h);
  fc(m);
  var k = v(m, 2), g = d(k), w = v(k, 2), C = d(w), E = v(h, 2);
  {
    var T = (P) => {
      var H = Fd(), Y = d(H);
      N(() => R(Y, n(i) || r())), y(P, H);
    };
    G(E, (P) => {
      (n(i) || r()) && P(T);
    });
  }
  N(
    (P) => {
      k.disabled = n(o), R(g, n(o) ? "Choosing…" : "Browse…"), w.disabled = P, R(C, n(l) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(l)]
  ), Dt("submit", h, (P) => {
    P.preventDefault(), f(n(a));
  }), Il(m, () => n(a), (P) => b(a, P)), Q("click", k, u), y(e, p), pt();
}
wt(["click"]);
var qd = /* @__PURE__ */ M('<p class="source mono svelte-1p70u5a"> </p>'), Bd = /* @__PURE__ */ M("<p>Cancelling…</p>"), Hd = /* @__PURE__ */ M('<span class="figures svelte-1p70u5a"> </span>'), Ud = /* @__PURE__ */ M('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), Yd = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), Wd = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Kd = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Gd = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), Xd = /* @__PURE__ */ M('<button class="svelte-1p70u5a">Cancel this import</button>'), Vd = /* @__PURE__ */ M('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), Jd = /* @__PURE__ */ M('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Qd = /* @__PURE__ */ M('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function Zd(e, t) {
  ht(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => t.batch?.progress ?? null), i = /* @__PURE__ */ B(() => n(o).indexOf(n(l)?.step)), c = /* @__PURE__ */ B(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (T) => n(c) ? Kt(T) : Ue(T), f = /* @__PURE__ */ B(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null);
  var p = Qd(), _ = d(p), h = d(_), m = d(h), k = v(h, 2);
  {
    var g = (T) => {
      var P = qd(), H = d(P);
      N(() => R(H, t.batch.source)), y(T, P);
    };
    G(k, (T) => {
      t.batch && T(g);
    });
  }
  var w = v(_, 2);
  {
    var C = (T) => {
      var P = Bd();
      y(T, P);
    }, E = (T) => {
      var P = Jd(), H = De(P);
      at(H, 22, () => n(o), (L) => L, (L, F, W) => {
        var te = Yd(), K = De(te);
        let se;
        var _e = d(K), ve = d(_e), fe = v(_e, 2), U = d(fe), I = v(fe, 2);
        {
          var X = (q) => {
            var le = Hd(), Ee = d(le);
            N((Ae, pe) => R(Ee, `${Ae ?? ""} of ${pe ?? ""}`), [
              () => u(n(l).done),
              () => u(n(l).total)
            ]), y(q, le);
          };
          G(I, (q) => {
            n(W) === n(i) && n(l).total && q(X);
          });
        }
        var re = v(K, 2);
        {
          var de = (q) => {
            var le = Ud(), Ee = De(le);
            let Ae;
            var pe = d(Ee);
            let ue;
            var Te = v(Ee, 2), Ne = d(Te);
            N(
              (je) => {
                Ae = Ie(Ee, 1, "track svelte-1p70u5a", null, Ae, { unknown: n(f) === null }), ue = Ot(pe, "", ue, { width: `${(n(f) ?? 0.3) * 100}%` }), R(Ne, `${je ?? ""} `);
              },
              [() => xu(n(l).left)]
            ), y(q, le);
          };
          G(re, (q) => {
            n(W) === n(i) && t.running && q(de);
          });
        }
        N(() => {
          se = Ie(K, 1, "svelte-1p70u5a", null, se, { done: n(W) < n(i), now: n(W) === n(i) }), R(ve, n(W) < n(i) ? "✓" : ""), R(U, r[F]);
        }), y(L, te);
      });
      var Y = v(H, 2);
      {
        var ce = (L) => {
          var F = Kd(), W = d(F), te = d(W), K = d(te), se = v(te), _e = d(se), ve = v(W, 2);
          at(ve, 17, () => a, ([fe, U]) => fe, (fe, U) => {
            var I = /* @__PURE__ */ B(() => Cr(n(U), 2));
            let X = () => n(I)[0], re = () => n(I)[1];
            var de = Sn(), q = De(de);
            {
              var le = (Ee) => {
                var Ae = Wd(), pe = d(Ae), ue = d(pe), Te = v(pe), Ne = d(Te);
                N(
                  (je) => {
                    Ie(Ae, 1, lu(X()), "svelte-1p70u5a"), R(ue, je), R(Ne, re());
                  },
                  [() => Ue(t.batch.counts[X()] ?? 0)]
                ), y(Ee, Ae);
              };
              G(q, (Ee) => {
                (t.batch.counts[X()] || X() === "new") && Ee(le);
              });
            }
            y(fe, de);
          }), N(
            (fe, U) => {
              R(K, fe), R(_e, `found, ${U ?? ""}`);
            },
            [
              () => Ue(t.batch.files),
              () => Kt(t.batch.bytes)
            ]
          ), y(L, F);
        };
        G(Y, (L) => {
          t.batch && !n(s) && t.batch.files && L(ce);
        });
      }
      var z = v(Y, 2);
      {
        var O = (L) => {
          var F = Gd(), W = v(d(F), 2);
          Q("click", W, function(...te) {
            t.onstop?.apply(this, te);
          }), y(L, F);
        }, $ = (L) => {
          var F = Vd(), W = De(F), te = d(W), K = v(W, 2), se = d(K), _e = v(se, 2);
          {
            var ve = (fe) => {
              var U = Xd();
              Q("click", U, function(...I) {
                t.oncancel?.apply(this, I);
              }), y(fe, U);
            };
            G(_e, (fe) => {
              n(s) || fe(ve);
            });
          }
          N(() => R(te, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", se, function(...fe) {
            t.oncontinue?.apply(this, fe);
          }), y(L, F);
        };
        G(z, (L) => {
          t.running ? L(O) : L($, -1);
        });
      }
      y(T, P);
    };
    G(w, (T) => {
      t.running === "drop" ? T(C) : T(E, -1);
    });
  }
  N(() => R(m, n(s) ? "Adding your photos" : "Looking for new photos")), y(e, p), pt();
}
wt(["click"]);
var $d = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), ef = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), tf = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function nf(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ne(vt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => n(r)?.batch ?? null), i = /* @__PURE__ */ B(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      b(r, await un.status(), !0), b(a, "");
    } catch (k) {
      b(a, k.message, !0);
    }
  }
  async function u(k) {
    try {
      await k(), await c();
    } catch (g) {
      await c(), b(a, g.message, !0);
    }
  }
  on(() => {
    document.title = "Add photos";
    let k = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), k = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(k);
  });
  function f() {
    b(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = Sn(), _ = De(p);
  {
    var h = (k) => {
      {
        let g = /* @__PURE__ */ B(() => n(r).error || n(a));
        Nd(k, {
          get batch() {
            return n(l);
          },
          onadd: () => u(un.add),
          oncancel: () => u(un.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, m = (k) => {
      var g = tf(), w = De(g);
      Jl(w, {});
      var C = v(w, 2), E = d(C);
      {
        var T = (z) => {
          var O = $d(), $ = d(O);
          N(() => R($, n(a) || "Loading…")), y(z, O);
        }, P = (z) => {
          var O = ef();
          y(z, O);
        }, H = (z) => {
          {
            let O = /* @__PURE__ */ B(() => n(a) || n(r).error);
            zd(z, {
              onscan: ($) => u(() => un.scan($)),
              get error() {
                return n(O);
              }
            });
          }
        }, Y = (z) => {
          Ru(z, {
            get batch() {
              return n(l);
            },
            onread: f
          });
        }, ce = (z) => {
          {
            let O = /* @__PURE__ */ B(() => n(i) === "start" ? null : n(l)), $ = /* @__PURE__ */ B(() => n(a) || n(r).error);
            Zd(z, {
              get batch() {
                return n(O);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n($);
              },
              onstop: () => u(un.stop),
              oncontinue: () => u(() => n(i) === "adding" ? un.add() : un.scan()),
              oncancel: () => u(un.drop)
            });
          }
        };
        G(E, (z) => {
          n(r) === null ? z(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? z(H, 2) : n(i) === "done" && !n(r).running ? z(Y, 3) : z(ce, -1) : z(P, 1);
        });
      }
      y(k, g);
    };
    G(_, (k) => {
      n(i) === "review" && !n(r).running ? k(h) : k(m, -1);
    });
  }
  y(e, p), pt();
}
const qr = "G:\\photos", Ao = [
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
      value: t ? `${qr}\\${t}\\${e.key}` : `${qr}\\${e.key}`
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
function Ql(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = qr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ds(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function rf(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function af(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Zl(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && af(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var sf = /* @__PURE__ */ M('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), of = /* @__PURE__ */ M('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), lf = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7">…</div>'), cf = /* @__PURE__ */ M('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), uf = /* @__PURE__ */ M('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), df = /* @__PURE__ */ M('<div class="line muted svelte-1vgp6n7"> </div>'), ff = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function vf(e, t) {
  ht(t, !0);
  let r = oe(t, "counts", 3, null), a = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), o = oe(t, "stale", 3, !1), l = oe(t, "candidate", 3, null), i = oe(t, "busy", 3, !1);
  const c = /* @__PURE__ */ B(() => r() && l() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var u = ff(), f = d(u);
  let p;
  var _ = v(d(f), 2);
  {
    var h = (z) => {
      var O = of(), $ = De(O), L = d($), F = d(L), W = v(L, 2), te = d(W), K = v(W, 4), se = d(K), _e = v(K, 2), ve = d(_e), fe = v($, 2);
      {
        var U = (I) => {
          var X = sf(), re = v(d(X), 2), de = d(re), q = v(re, 2), le = d(q), Ee = v(q, 4), Ae = d(Ee), pe = v(Ee, 2), ue = d(pe), Te = v(pe, 2), Ne = d(Te);
          N(
            (je, Ve, Ke, Re, Ce) => {
              R(de, `kept ${je ?? ""}`), R(le, Ve), R(Ae, `excluded ${Ke ?? ""}`), R(ue, Re), R(Ne, `${n(c) >= 0 ? "+" : ""}${Ce ?? ""} excluded`);
            },
            [
              () => Ue(r().candidate_kept_paths),
              () => Kt(r().candidate_kept_bytes),
              () => Ue(r().candidate_excluded_paths),
              () => Kt(r().candidate_excluded_bytes),
              () => Ue(n(c))
            ]
          ), y(I, X);
        };
        G(fe, (I) => {
          l() && I(U);
        });
      }
      N(
        (I, X, re, de) => {
          R(F, `kept ${I ?? ""}`), R(te, X), R(se, `excluded ${re ?? ""}`), R(ve, de);
        },
        [
          () => Ue(r().kept_paths),
          () => Kt(r().kept_bytes),
          () => Ue(r().excluded_paths),
          () => Kt(r().excluded_bytes)
        ]
      ), y(z, O);
    }, m = (z) => {
      var O = lf();
      y(z, O);
    };
    G(_, (z) => {
      r() ? z(h) : z(m, -1);
    });
  }
  var k = v(f, 2);
  let g;
  var w = d(k), C = v(d(w), 3), E = d(C), T = v(C, 2);
  {
    var P = (z) => {
      var O = cf();
      y(z, O);
    };
    G(T, (z) => {
      o() && a() && a() !== "loading" && z(P);
    });
  }
  var H = v(w, 2);
  {
    var Y = (z) => {
      var O = uf(), $ = De(O);
      let L;
      var F = d($), W = d(F), te = v(F, 2), K = d(te), se = v(te, 4), _e = d(se), ve = v(se, 2), fe = d(ve), U = v($, 2), I = d(U);
      N(
        (X, re, de, q) => {
          L = Ie($, 1, "line svelte-1vgp6n7", null, L, { outdated: o() }), R(W, `kept ${X ?? ""}`), R(K, re), R(_e, `excluded ${de ?? ""}`), R(fe, q), R(I, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => Ue(a().kept_files),
          () => Kt(a().kept_bytes),
          () => Ue(a().excluded_files),
          () => Kt(a().excluded_bytes)
        ]
      ), y(z, O);
    }, ce = (z) => {
      var O = df(), $ = d(O);
      N(() => R($, a() === "loading" ? "counting…" : "not counted yet")), y(z, O);
    };
    G(H, (z) => {
      a() && a() !== "loading" ? z(Y) : z(ce, -1);
    });
  }
  N(() => {
    p = Ie(f, 1, "block svelte-1vgp6n7", null, p, { busy: i() }), g = Ie(k, 1, "block svelte-1vgp6n7", null, g, { busy: a() === "loading" }), C.disabled = a() === "loading", R(E, a() === "loading" ? "counting…" : "recount");
  }), Q("click", C, function(...z) {
    t.onfiles?.apply(this, z);
  }), y(e, u), pt();
}
wt(["click"]);
let Ro = "";
var hf = /* @__PURE__ */ M('<span class="badge"> </span>'), pf = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), gf = /* @__PURE__ */ M('<button class="link">Clear</button>'), _f = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), bf = /* @__PURE__ */ M('<span class="n"> </span>'), mf = /* @__PURE__ */ M('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), wf = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), yf = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), xf = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function kf(e, t) {
  ht(t, !0);
  let r = oe(t, "dimensions", 19, () => []), a = oe(t, "filters", 19, () => ({})), s = oe(t, "onfilter", 3, () => {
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
  }, i = (P) => {
    const [H, Y] = [
      l[r()[P - 1]?.name],
      l[r()[P].name]
    ];
    return H !== void 0 && Y !== void 0 && H !== Y;
  };
  let c = /* @__PURE__ */ ne(vt(Ro)), u = /* @__PURE__ */ ne("");
  const f = (P) => a()[P] ?? [], p = /* @__PURE__ */ B(() => r().find((P) => P.name === n(c)) ?? r().find((P) => f(P.name).length > 0) ?? r().find((P) => P.options.length > 3) ?? // a list worth a look
  r()[0]), _ = /* @__PURE__ */ B(() => n(u).trim().toLowerCase().split(/\s+/)), h = /* @__PURE__ */ B(() => (n(p)?.options ?? []).filter((P) => n(_).every((H) => P.label.toLowerCase().includes(H))));
  function m(P) {
    b(c, Ro = P, !0), b(u, "");
  }
  function k(P) {
    P.key !== "Escape" || !n(u) || (P.preventDefault(), P.stopPropagation(), b(u, ""));
  }
  function g(P) {
    const H = f(n(p).name);
    s()(n(p).name, H.includes(P) ? H.filter((Y) => Y !== P) : [...H, P]);
  }
  var w = xf(), C = d(w);
  at(C, 23, r, (P) => P.name, (P, H, Y, ce) => {
    const z = /* @__PURE__ */ B(() => f(n(H).name).length);
    var O = pf();
    let $;
    var L = d(O), F = d(L), W = v(L, 2);
    {
      var te = (K) => {
        var se = hf(), _e = d(se);
        N(() => R(_e, n(z))), y(K, se);
      };
      G(W, (K) => {
        n(z) && K(te);
      });
    }
    N(
      (K) => {
        $ = Ie(O, 1, "item kind svelte-19tg5h7", null, $, K), Me(O, "aria-selected", n(H) === n(p)), Me(O, "data-current", n(H) === n(p)), R(F, n(H).title);
      },
      [
        () => ({
          here: n(H) === n(p),
          starts: i(n(Y))
        })
      ]
    ), Q("click", O, () => m(n(H).name)), y(P, O);
  });
  var E = v(C, 2);
  {
    var T = (P) => {
      var H = yf(), Y = d(H), ce = d(Y), z = d(ce), O = v(ce, 2);
      {
        var $ = (K) => {
          var se = gf();
          Q("click", se, () => s()(n(p).name, [])), y(K, se);
        }, L = /* @__PURE__ */ B(() => f(n(p).name).length);
        G(O, (K) => {
          n(L) && K($);
        });
      }
      var F = v(Y, 2);
      {
        var W = (K) => {
          var se = _f();
          N(() => Me(se, "aria-label", `Search ${n(p).title ?? ""}`)), Q("keydown", se, k), Il(se, () => n(u), (_e) => b(u, _e)), y(K, se);
        };
        G(F, (K) => {
          n(p).options.length > o && K(W);
        });
      }
      var te = v(F, 2);
      at(
        te,
        21,
        () => n(h),
        (K) => K.value,
        (K, se) => {
          const _e = /* @__PURE__ */ B(() => f(n(p).name).includes(n(se).value));
          var ve = mf();
          let fe;
          var U = v(d(ve), 2), I = d(U), X = v(U, 2);
          {
            var re = (de) => {
              var q = bf(), le = d(q);
              N((Ee) => R(le, Ee), [() => Ue(n(se).count)]), y(de, q);
            };
            G(X, (de) => {
              n(se).count !== null && de(re);
            });
          }
          N(() => {
            fe = Ie(ve, 1, "item", null, fe, { on: n(_e) }), Me(ve, "aria-checked", n(_e)), Me(ve, "title", n(se).label), R(I, n(se).label);
          }), Q("click", ve, () => g(n(se).value)), y(K, ve);
        },
        (K) => {
          var se = wf(), _e = d(se);
          N((ve) => R(_e, ve), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(K, se);
        }
      ), N(() => {
        Me(H, "aria-label", n(p).title), R(z, n(p).title);
      }), y(P, H);
    };
    G(E, (P) => {
      n(p) && P(T);
    });
  }
  y(e, w), pt();
}
wt(["click", "keydown"]);
var Sf = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ma(e, t) {
  ht(t, !0);
  let r = oe(t, "left", 3, 0), a = /* @__PURE__ */ ne(null);
  on(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Sf();
  let o;
  var l = d(s);
  Ns(l, () => t.children), In(s, (i) => b(a, i), () => n(a)), hn(s, (i) => pn?.(i)), N(() => {
    Me(s, "aria-label", t.label), o = Ot(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    zl?.apply(this, i);
  }), zr(1, s, () => Ca, () => ({ duration: 180 })), zr(2, s, () => Ca, () => ({ duration: 110 })), y(e, s), pt();
}
wt(["keydown"]);
const $l = "photos.stack", zs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Za = { on: !0, look: zs[0].value, level: null };
function Ef(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Za };
  }
  return t === null || typeof t != "object" ? { ...Za } : {
    on: t.on !== !1,
    look: zs.some((r) => r.value === t.look) ? t.look : Za.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Tf() {
  return Ef(localStorage.getItem($l));
}
function Po({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem($l, JSON.stringify(a)), a;
}
function Mf(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Co(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Af = /* @__PURE__ */ M('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Rf = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Pf = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Cf = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Of = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Lf = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Nf = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function If(e, t) {
  ht(t, !0);
  let r = oe(t, "offered", 3, null), a = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), o = oe(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => r()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ne(null);
  function u(E) {
    const T = { ...t.stacking, ...E };
    a().photos > 0 ? b(c, T, !0) : o()(T);
  }
  function f(E) {
    E !== n(i) && u({ level: E === r().default ? null : E });
  }
  var p = Nf(), _ = d(p), h = v(d(_), 2);
  let m;
  var k = v(_, 2);
  {
    var g = (E) => {
      var T = Of(), P = De(T), H = v(d(P), 2);
      at(H, 21, () => zs, ($) => $.value, ($, L) => {
        var F = Af();
        let W;
        var te = d(F), K = v(te);
        N(() => {
          W = Ie(F, 1, "look svelte-qfl0n1", null, W, { on: t.stacking.look === n(L).value }), Me(F, "aria-checked", t.stacking.look === n(L).value), Ie(te, 1, `mini ${n(L).value ?? ""}`, "svelte-qfl0n1"), R(K, ` ${n(L).label ?? ""}`);
        }), Q("click", F, () => o()({ ...t.stacking, look: n(L).value })), y($, F);
      });
      var Y = v(P, 2);
      {
        var ce = ($) => {
          var L = Pf(), F = v(d(L), 2);
          at(F, 21, () => n(l), (W) => W.value, (W, te) => {
            var K = Rf();
            let se;
            var _e = d(K);
            N(() => {
              se = Ie(K, 1, "segment svelte-qfl0n1", null, se, { on: n(te).value === n(i) }), Me(K, "aria-checked", n(te).value === n(i)), R(_e, n(te).label);
            }), Q("click", K, () => f(n(te).value)), y(W, K);
          }), y($, L);
        };
        G(Y, ($) => {
          n(l).length && $(ce);
        });
      }
      var z = v(Y, 2);
      {
        var O = ($) => {
          var L = Cf();
          y($, L);
        };
        G(z, ($) => {
          s() && $(O);
        });
      }
      y(E, T);
    };
    G(k, (E) => {
      t.stacking.on && E(g);
    });
  }
  var w = v(k, 2);
  {
    var C = (E) => {
      var T = Lf(), P = d(T), H = d(P), Y = v(P, 2), ce = d(Y), z = v(ce, 2);
      N(
        (O) => R(H, `This clears your selection of ${O ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => Ue(a().photos)]
      ), Q("click", ce, () => b(c, null)), Q("click", z, () => {
        const O = n(c);
        b(c, null), o()(O);
      }), y(E, T);
    };
    G(w, (E) => {
      n(c) && E(C);
    });
  }
  N(() => {
    Me(_, "aria-checked", t.stacking.on), m = Ie(h, 1, "switch svelte-qfl0n1", null, m, { on: t.stacking.on });
  }), Q("click", _, () => u({ on: !t.stacking.on })), y(e, p), pt();
}
wt(["click"]);
var jf = /* @__PURE__ */ M('<span class="badge"> </span>'), Ff = /* @__PURE__ */ M("Filters<!>", 1), Df = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), zf = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), qf = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Bf = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Hf = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Uf = /* @__PURE__ */ M("<div><!> <!></div>"), Yf = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Wf = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Kf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Gf = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Xf = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Vf = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), Jf = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Qf = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Zf = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), $f = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function ev(e, t) {
  ht(t, !0);
  const r = (A, ee = Rn, we) => {
    let xe = /* @__PURE__ */ Es(() => Ai(we?.(), !1));
    var Oe = Df();
    let Se;
    var V = d(Oe);
    {
      var ie = (ke) => {
        var ge = On();
        N(() => R(ge, n(ve))), y(ke, ge);
      }, ye = (ke) => {
        var ge = Ff(), Pe = v(De(ge));
        {
          var nt = (Je) => {
            var st = jf(), Be = d(st);
            N(() => R(Be, n(fe))), y(Je, st);
          };
          G(Pe, (Je) => {
            n(fe) && Je(nt);
          });
        }
        y(ke, ge);
      }, Le = (ke) => {
        var ge = On();
        N(() => R(ge, l().on ? "Stacks" : "Stacks off")), y(ke, ge);
      };
      G(V, (ke) => {
        ee() === "sort" ? ke(ie) : ee() === "filters" ? ke(ye, 1) : ke(Le, -1);
      });
    }
    N(() => {
      Se = Ie(Oe, 1, "menu svelte-zne36e", null, Se, { open: n(O) === ee(), on: n(xe) }), Me(Oe, "aria-expanded", n(O) === ee());
    }), Q("click", Oe, (ke) => Ee(ee(), ke)), y(A, Oe);
  };
  let a = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), o = oe(t, "sort", 3, "newest"), l = oe(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = oe(t, "total", 3, null), c = oe(t, "tiles", 3, null), u = oe(t, "stacked", 3, null), f = oe(t, "loading", 3, !1), p = oe(t, "day", 3, null), _ = oe(t, "selecting", 3, !1), h = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = oe(t, "onfilter", 3, () => {
  }), k = oe(t, "onsort", 3, () => {
  }), g = oe(t, "onstack", 3, () => {
  }), w = oe(t, "onclear", 3, () => {
  }), C = oe(t, "onday", 3, () => {
  }), E = oe(t, "onleaveday", 3, () => {
  }), T = oe(t, "onselecting", 3, () => {
  }), P = oe(t, "oncopy", 3, () => {
  }), H = oe(t, "ondeselect", 3, () => {
  }), Y = oe(t, "onstackthese", 3, null), ce = oe(t, "fixing", 3, !1), z = oe(t, "ontriage", 3, () => {
  }), O = /* @__PURE__ */ ne(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), $ = /* @__PURE__ */ ne(null), L = /* @__PURE__ */ ne(0), F = /* @__PURE__ */ ne(null);
  const W = /* @__PURE__ */ B(() => c() ?? i()), te = /* @__PURE__ */ B(() => l().on ? u() ?? 0 : 0), K = ({ options: A }) => A.length > 1 || A.length === 1 && A[0].count < a().total, se = /* @__PURE__ */ B(() => (a()?.dimensions ?? []).filter((A) => K(A) || s()[A.name]?.length)), _e = /* @__PURE__ */ B(() => a()?.sorts ?? []), ve = /* @__PURE__ */ B(() => n(_e).find((A) => A.value === o())?.label ?? o()), fe = /* @__PURE__ */ B(() => Object.values(s()).reduce((A, ee) => A + ee.length, 0)), U = /* @__PURE__ */ B(() => n(se).flatMap((A) => (s()[A.name] ?? []).map((ee) => ({
    dimension: A.name,
    value: ee,
    title: A.title,
    label: A.options.find((we) => we.value === ee)?.label ?? String(ee)
  }))));
  function I(A) {
    m()(A.dimension, s()[A.dimension].filter((ee) => ee !== A.value));
  }
  let X = /* @__PURE__ */ ne(!1);
  const re = /* @__PURE__ */ B(() => n(O) === "filters" ? n(X) : n(U).length > 0), de = { sort: 216, filters: 540, stacks: 304, more: 176 }, q = /* @__PURE__ */ B(() => Math.min(de[n(O)] ?? 0, n(L))), le = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(F)?.offsetLeft ?? 0) - 12, n(L) - n(q))));
  function Ee(A, ee) {
    b(F, ee.currentTarget, !0), b(X, n(U).length > 0), b(O, n(O) === A ? "" : A, !0);
  }
  function Ae() {
    b(O, ""), n(F)?.focus({ preventScroll: !0 });
  }
  function pe(A) {
    A.key === "Escape" && n(O) && Ae();
  }
  function ue(A) {
    n(O) && !A.target.closest(".popover, [aria-haspopup]") && b(O, "");
  }
  function Te(A) {
    n(O) && !A.target.closest(".popover, [aria-haspopup]") && b(O, "");
  }
  Lt(() => {
    p()?.day, b(O, "");
  }), on(() => {
    const A = new ResizeObserver(([ee]) => {
      const we = Math.round(ee.borderBoxSize?.[0]?.blockSize ?? ee.contentRect.height);
      document.documentElement.style.setProperty("--header-h", we + "px");
    });
    return A.observe(n($)), () => {
      A.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ne = $f();
  Dt("keydown", Xt, pe), Dt("pointerdown", Xt, ue), Dt("focusin", Xt, Te);
  var je = De(Ne), Ve = d(je), Ke = d(Ve);
  let Re;
  var Ce = d(Ke), Fe = d(Ce), qe = v(Ce, 2), $e = d(qe), et = v(qe, 2);
  {
    var rt = (A) => {
      var ee = zf(), we = v(De(ee), 2), xe = d(we), Oe = v(we, 2), Se = d(Oe);
      N(
        (V) => {
          R(xe, V), R(Se, n(te) === 1 ? "stack" : "stacks");
        },
        [() => Ue(n(te))]
      ), y(A, ee);
    };
    G(et, (A) => {
      n(te) && A(rt);
    });
  }
  hn(Ke, (A) => pn?.(A));
  var tt = v(Ve, 2), lt = d(tt);
  let it;
  var yt = d(lt);
  {
    var ut = (A) => {
      var ee = qf(), we = De(ee), xe = d(we), Oe = v(we, 2), Se = d(Oe), V = v(Se, 2), ie = d(V), ye = v(V, 2), Le = v(Oe, 2), ke = d(Le);
      r(ke, () => "stacks", () => !l().on);
      var ge = v(ke, 2);
      xs(ge, {}), N(
        (Pe, nt, Je) => {
          Me(Se, "title", Pe), Se.disabled = !p().previous, R(ie, nt), Me(ye, "title", Je), ye.disabled = !p().next;
        },
        [
          () => p().previous ? Lr(p().previous) : "No earlier photos",
          () => Lr(p().day),
          () => p().next ? Lr(p().next) : "No later photos"
        ]
      ), Q("click", xe, () => E()()), Q("click", Se, () => C()(p().previous)), Q("click", ye, () => C()(p().next)), y(A, ee);
    }, Rt = (A) => {
      var ee = Yf(), we = De(ee), xe = d(we);
      r(xe, () => "sort");
      var Oe = v(xe, 2);
      r(Oe, () => "filters", () => n(fe) > 0);
      var Se = v(Oe, 2);
      r(Se, () => "stacks", () => !l().on);
      var V = v(Se, 2);
      let ie;
      var ye = v(V, 2);
      {
        var Le = (Je) => {
          var st = Uf();
          let Be;
          var Ge = d(st);
          at(Ge, 17, () => n(U), (Qe) => Qe.dimension + " " + Qe.value, (Qe, We) => {
            var gt = Bf(), S = d(gt), j = d(S);
            N(() => {
              Me(gt, "title", `${n(We).title ?? ""}: ${n(We).label ?? ""}`), Me(gt, "aria-label", `Remove ${n(We).title ?? ""}: ${n(We).label ?? ""}`), R(j, n(We).label);
            }), Q("click", gt, () => I(n(We))), y(Qe, gt);
          });
          var ot = v(Ge, 2);
          {
            var kt = (Qe) => {
              var We = Hf();
              Q("click", We, () => w()()), y(Qe, We);
            };
            G(ot, (Qe) => {
              n(U).length > 1 && Qe(kt);
            });
          }
          N(() => Be = Ie(st, 1, "chips svelte-zne36e", null, Be, { waiting: !n(re) })), y(Je, st);
        };
        G(ye, (Je) => {
          (n(U).length || n(re)) && Je(Le);
        });
      }
      var ke = v(we, 2), ge = d(ke);
      xs(ge, {});
      var Pe = v(ge, 2);
      let nt;
      N(() => {
        ie = Ie(V, 1, "menu svelte-zne36e", null, ie, { on: _() }), Me(V, "aria-checked", _()), nt = Ie(Pe, 1, "menu round svelte-zne36e", null, nt, { open: n(O) === "more" }), Me(Pe, "aria-expanded", n(O) === "more");
      }), Q("click", V, () => T()(!_())), Q("click", Pe, (Je) => Ee("more", Je)), y(A, ee);
    };
    G(yt, (A) => {
      p() ? A(ut) : A(Rt, -1);
    });
  }
  hn(lt, (A) => pn?.(A));
  var xt = v(lt, 2);
  {
    var Ht = (A) => {
      ma(A, {
        label: "Sort",
        get left() {
          return n(le);
        },
        get width() {
          return n(q);
        },
        children: (ee, we) => {
          var xe = Kf();
          at(xe, 23, () => n(_e), (Oe) => Oe.value, (Oe, Se, V) => {
            var ie = Wf();
            let ye;
            var Le = d(ie), ke = d(Le);
            N(() => {
              ye = Ie(ie, 1, "item svelte-zne36e", null, ye, {
                pair: n(V) > 0 && n(V) % 2 === 0,
                on: n(Se).value === o()
              }), Me(ie, "aria-checked", n(Se).value === o()), Me(ie, "data-current", n(Se).value === o()), R(ke, n(Se).label);
            }), Q("click", ie, () => {
              k()(n(Se).value), Ae();
            }), y(Oe, ie);
          }), y(ee, xe);
        },
        $$slots: { default: !0 }
      });
    }, mt = (A) => {
      ma(A, {
        label: "Filters",
        get left() {
          return n(le);
        },
        get width() {
          return n(q);
        },
        children: (ee, we) => {
          kf(ee, {
            get dimensions() {
              return n(se);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Pt = (A) => {
      ma(A, {
        label: "Stacks",
        get left() {
          return n(le);
        },
        get width() {
          return n(q);
        },
        children: (ee, we) => {
          {
            let xe = /* @__PURE__ */ B(() => a()?.stacking), Oe = /* @__PURE__ */ B(() => !f() && i() !== null && i() === c());
            If(ee, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(xe);
              },
              get selected() {
                return h();
              },
              get none() {
                return n(Oe);
              },
              get onstack() {
                return g();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ct = (A) => {
      ma(A, {
        label: "More",
        get left() {
          return n(le);
        },
        get width() {
          return n(q);
        },
        children: (ee, we) => {
          var xe = Gf(), Oe = d(xe), Se = v(Oe, 2);
          Q("click", Oe, () => location.assign("/add")), Q("click", Se, () => z()()), y(ee, xe);
        },
        $$slots: { default: !0 }
      });
    };
    G(xt, (A) => {
      n(O) === "sort" ? A(Ht) : n(O) === "filters" ? A(mt, 1) : n(O) === "stacks" ? A(Pt, 2) : n(O) === "more" && A(Ct, 3);
    });
  }
  In(je, (A) => b($, A), () => n($));
  var dt = v(je, 2);
  {
    var D = (A) => {
      var ee = Zf(), we = d(ee);
      {
        var xe = (Se) => {
          var V = Jf(), ie = De(V), ye = d(ie), Le = d(ye), ke = v(ye, 2), ge = d(ke), Pe = v(ke, 2);
          {
            var nt = (ot) => {
              var kt = Xf(), Qe = v(De(kt), 2), We = d(Qe), gt = v(Qe, 2), S = d(gt);
              N(
                (j) => {
                  R(We, j), R(S, h().stacks === 1 ? "stack" : "stacks");
                },
                [() => Ue(h().stacks)]
              ), y(ot, kt);
            };
            G(Pe, (ot) => {
              h().stacks && ot(nt);
            });
          }
          var Je = v(ie, 2);
          {
            var st = (ot) => {
              var kt = Vf();
              N(() => kt.disabled = ce()), Q("click", kt, () => Y()()), y(ot, kt);
            };
            G(Je, (ot) => {
              Y() && ot(st);
            });
          }
          var Be = v(Je, 2), Ge = v(Be, 2);
          N(
            (ot) => {
              R(Le, ot), R(ge, h().photos === 1 ? "photo" : "photos");
            },
            [() => Ue(h().photos)]
          ), Q("click", Be, () => P()()), Q("click", Ge, () => H()()), y(Se, V);
        }, Oe = (Se) => {
          var V = Qf(), ie = v(De(V), 2);
          Q("click", ie, () => T()(!1)), y(Se, V);
        };
        G(we, (Se) => {
          h().photos ? Se(xe) : Se(Oe, -1);
        });
      }
      hn(ee, (Se) => pn?.(Se)), y(A, ee);
    };
    G(dt, (A) => {
      _() && !p() && A(D);
    });
  }
  N(
    (A) => {
      Re = Ie(Ke, 1, "glass lifts tally svelte-zne36e", null, Re, { paired: l().on, loading: f() }), Me(Ke, "aria-busy", f()), R(Fe, A), R($e, n(W) === 1 ? "photo" : "photos"), it = Ie(lt, 1, "glass lifts bar svelte-zne36e", null, it, { chipped: n(re) });
    },
    [() => n(W) === null ? "…" : Ue(n(W))]
  ), ia(tt, "clientWidth", (A) => b(L, A)), y(e, Ne), pt();
}
wt(["click"]);
const tv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Oo = "That photo is no longer in the library.", Lo = "The file for that photo is not where it should be.", nv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Oo,
  "/api/reveal 404": Oo,
  "/api/reveal 403": Lo,
  "/api/reveal 409": Lo
};
function rv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = tv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: nv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function av(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function sv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function ov(e) {
  return { action: "remove", photos: [e.s] };
}
function lv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function iv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const mn = 4, sa = 220, cv = 340, qs = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, uv = 3;
function ei(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (qs[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ca(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function dv(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, f = 1 / 0;
    for (; i < e.length && (c += ca(e[i]), u += ca(e[i]) * ei(o, e[i]), i++, f = (r - mn * (i - l - 1) + u) / c, !(f <= sa)); )
      ;
    if (f > sa && !a) break;
    s(l, i, Math.round(f > cv ? sa : f)), l = i;
  }
  return l;
}
function Bs(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    const i = ei(a, t[l]), c = Math.round(ca(t[l]) * (e.height - i)), u = l === e.to - 1 && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + mn;
  }
  return s;
}
function fv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function vv(e, t, r, a) {
  const { steps: s, lean: o } = qs[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const f = 1 - 2 * i * l / r, p = (_) => ({ y: -_ - a * (1 - f) / 2, s: f });
    return { rest: p(i), open: p(i + uv * (u + 1) / t) };
  });
}
function $a(e, t, r, a, s) {
  const o = ar(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Bs(c, t, r, s))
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
var hv = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt=""/>'), pv = /* @__PURE__ */ M('<span class="is svelte-5g1i2z">Cover</span>'), gv = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), _v = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), bv = /* @__PURE__ */ M('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), mv = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), wv = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), yv = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function xv(e, t) {
  ht(t, !0);
  let r = oe(t, "frames", 19, () => []), a = oe(t, "cover", 3, null), s = oe(t, "origin", 3, null), o = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), l = oe(t, "caption", 3, async () => null), i = oe(t, "onsameday", 3, null), c = oe(t, "name", 3, null), u = oe(t, "onfix", 3, () => {
  }), f = oe(t, "fixing", 3, !1), p = oe(t, "still", 3, !1), _ = oe(t, "back", 3, !1), h = oe(t, "forward", 3, !1), m = oe(t, "onstep", 3, () => {
  }), k = oe(t, "onreveal", 3, () => {
  }), g = oe(t, "onclose", 3, () => {
  }), w = /* @__PURE__ */ ne(vt(document.documentElement.clientWidth)), C = /* @__PURE__ */ ne(vt(document.documentElement.clientHeight));
  const E = 84, T = 44, P = /* @__PURE__ */ B(() => n(w) < 640), H = /* @__PURE__ */ B(() => n(P) ? 64 : 28), Y = /* @__PURE__ */ B(() => n(P) ? 12 : 72), ce = /* @__PURE__ */ B(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), z = /* @__PURE__ */ B(() => r().findIndex((V) => V.id === a()));
  let O = /* @__PURE__ */ ne(null), $ = /* @__PURE__ */ ne(vt(/* @__PURE__ */ new Set()));
  const L = 4, F = 25, W = { x: 0, y: 0, w: 0, h: 0 }, te = /* @__PURE__ */ B(() => Math.max(0, n(w) - n(Y) * 2)), K = /* @__PURE__ */ B(() => Math.max(0, n(C) - n(H) - E)), se = /* @__PURE__ */ B(() => n(te) > 0 && n(K) > 0 ? U(r(), n(te), n(K)) : r().map(() => W));
  function _e(V, ie, ye) {
    const Le = [];
    let ke = 0, ge = 0;
    for (let Pe = 0; Pe < V.length; Pe++)
      ge += ca(V[Pe]), ge * ye + mn * (Pe - ke) >= ie && (Le.push({ from: ke, to: Pe + 1, sum: ge }), ke = Pe + 1, ge = 0);
    return ke < V.length && Le.push({ from: ke, to: V.length, sum: ge }), Le;
  }
  function ve(V, ie, ye) {
    return V.map((Le, ke) => {
      const ge = (ie - mn * (Le.to - Le.from - 1)) / Le.sum;
      return ke === V.length - 1 && ge > ye ? ye : ge;
    });
  }
  function fe(V, ie, ye) {
    return ve(V, ie, ye).reduce((Le, ke) => Le + ke, 0) + mn * (V.length - 1);
  }
  function U(V, ie, ye) {
    let Le = L, ke = Math.max(L, ye);
    for (let st = 0; st < F; st++) {
      const Be = (Le + ke) / 2;
      fe(_e(V, ie, Be), ie, Be) <= ye ? Le = Be : ke = Be;
    }
    const ge = _e(V, ie, Le), Pe = ve(ge, ie, Le), nt = [];
    let Je = (ye - (Pe.reduce((st, Be) => st + Be, 0) + mn * (ge.length - 1))) / 2;
    return ge.forEach((st, Be) => {
      const Ge = Pe[Be], ot = [];
      for (let We = st.from; We < st.to; We++) ot.push(ca(V[We]) * Ge);
      const kt = ot.reduce((We, gt) => We + gt, 0) + mn * (ot.length - 1);
      let Qe = (ie - kt) / 2;
      for (const We of ot)
        nt.push({
          x: Math.round(Qe),
          y: Math.round(Je),
          w: Math.round(We),
          h: Math.round(Ge)
        }), Qe += We + mn;
      Je += Ge + mn;
    }), nt;
  }
  function I(V, ie) {
    const ye = V.id === a() ? s() : o().get(V.id);
    if (!ye || !ie.w || !ie.h) return null;
    const Le = ye.left + ye.width / 2 - (n(Y) + ie.x + ie.w / 2), ke = ye.top - n(re) + ye.height / 2 - (n(H) + ie.y + ie.h / 2);
    return `translate(${Le}px, ${ke}px) scale(${ye.width / ie.w}, ${ye.height / ie.h})`;
  }
  let X = window.scrollY, re = /* @__PURE__ */ ne(0);
  Lt(() => {
    s(), X = window.scrollY;
  });
  let de = /* @__PURE__ */ ne(null);
  Lt(() => {
    const V = a();
    b(de, null);
    const ie = setTimeout(
      async () => {
        const ye = await l()(V);
        V === a() && b(de, ye, !0);
      },
      90
    );
    return () => clearTimeout(ie);
  });
  const q = 1600;
  let le = /* @__PURE__ */ ne(!1), Ee = 0;
  function Ae() {
    b(le, !1), clearTimeout(Ee), Ee = setTimeout(() => b(le, !0), q);
  }
  const pe = 220;
  let ue = /* @__PURE__ */ ne(!1), Te = 0;
  function Ne() {
    n(ue) || (b(re, window.scrollY - X), b(ue, !0), Te = setTimeout(g(), pe));
  }
  function je(V, ie = !1) {
    n(ue) || m()(V, ie);
  }
  function Ve(V) {
    if (V.key === "Escape") {
      Ne();
      return;
    }
    V.key !== "ArrowLeft" && V.key !== "ArrowRight" || (V.preventDefault(), je(V.key === "ArrowLeft" ? -1 : 1, V.repeat));
  }
  function Ke(V) {
    V.target.closest(".frame, .lane, .actions") || Ne();
  }
  function Re(V) {
    n(ue) || (k()(V), Ne());
  }
  on(() => (n(O)?.focus(), Ae(), () => {
    clearTimeout(Ee), clearTimeout(Te);
  }));
  var Ce = yv();
  Dt("keydown", Xt, Ve), Dt("pointerdown", Xt, Ke), Dt("pointermove", Xt, Ae);
  let Fe;
  Ot(Ce, "", {}, { "--leave": "220ms" });
  var qe = d(Ce);
  let $e;
  at(qe, 23, r, (V) => V.id, (V, ie, ye) => {
    var Le = bv();
    let ke, ge;
    var Pe = d(Le), nt = d(Pe);
    {
      var Je = (Qe) => {
        var We = hv();
        N(() => Me(We, "src", `/t/${n(ie).s ?? ""}.webp`)), y(Qe, We);
      }, st = /* @__PURE__ */ B(() => n(ye) === n(z) || o().has(n(ie).id));
      G(nt, (Qe) => {
        n(st) && Qe(Je);
      });
    }
    var Be = v(nt, 2);
    let Ge;
    var ot = v(Pe, 2);
    {
      var kt = (Qe) => {
        var We = _v();
        let gt;
        var S = d(We);
        {
          var j = (be) => {
            var me = pv();
            y(be, me);
          }, Z = (be) => {
            var me = gv();
            N(() => me.disabled = f()), Q("click", me, () => u()("cover", n(ie))), y(be, me);
          };
          G(S, (be) => {
            n(ye) === n(z) ? be(j) : be(Z, -1);
          });
        }
        var ae = v(S, 2);
        N(() => {
          gt = Ie(We, 1, "tools svelte-5g1i2z", null, gt, { small: n(se)[n(ye)].w < 236 }), ae.disabled = f();
        }), Q("click", ae, () => u()("remove", n(ie))), y(Qe, We);
      };
      G(ot, (Qe) => {
        r().length > 1 && c() && Qe(kt);
      });
    }
    N(
      (Qe, We, gt) => {
        ke = Ie(Le, 1, "frame svelte-5g1i2z", null, ke, Qe), ge = Ot(Le, "", ge, We), Me(Be, "src", `/d/${n(ie).s ?? ""}.webp`), Ge = Ie(Be, 1, "svelte-5g1i2z", null, Ge, gt);
      },
      [
        () => ({
          cover: n(ye) === n(z),
          flies: n(ye) === n(z) || o().has(n(ie).id)
        }),
        () => ({
          left: `${n(se)[n(ye)].x ?? ""}px`,
          top: `${n(se)[n(ye)].y ?? ""}px`,
          width: `${n(se)[n(ye)].w ?? ""}px`,
          height: `${n(se)[n(ye)].h ?? ""}px`,
          "--flight": I(n(ie), n(se)[n(ye)])
        }),
        () => ({ loaded: n($).has(n(ie).id) })
      ]
    ), Q("click", Pe, () => Re(n(ie))), Dt("load", Be, () => b($, new Set(n($)).add(n(ie).id), !0)), y(V, Le);
  });
  var et = v(qe, 2);
  let rt;
  var tt = d(et), lt = d(tt), it = v(tt, 2);
  {
    var yt = (V) => {
      var ie = mv(), ye = v(d(ie)), Le = d(ye);
      N(
        (ke) => {
          ie.disabled = !n(de)?.day, R(Le, ke);
        },
        [() => n(de)?.day ? Ue(n(de).count) : ""]
      ), Q("click", ie, () => i()(a())), y(V, ie);
    };
    G(it, (V) => {
      i() && V(yt);
    });
  }
  var ut = v(it, 2), Rt = v(ut, 2);
  {
    var xt = (V) => {
      var ie = wv(), ye = d(ie);
      N(() => {
        ie.disabled = f(), R(ye, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", ie, () => u()("reset")), y(V, ie);
    }, Ht = /* @__PURE__ */ B(() => c() && (r().length > 1 || iv(c())));
    G(Rt, (V) => {
      n(Ht) && V(xt);
    });
  }
  var mt = v(et, 2);
  let Pt, Ct;
  var dt = d(mt);
  hn(dt, (V) => pn?.(V));
  var D = v(mt, 2);
  let A, ee;
  var we = d(D);
  hn(we, (V) => pn?.(V));
  var xe = v(D, 2);
  let Oe;
  var Se = d(xe);
  hn(Se, (V) => pn?.(V)), In(Ce, (V) => b(O, V), () => n(O)), N(
    (V) => {
      Fe = Ie(Ce, 1, "glass pane svelte-5g1i2z", null, Fe, {
        resting: n(le),
        leaving: n(ue),
        still: p()
      }), Me(Ce, "aria-label", n(ce)), $e = Ot(qe, "", $e, { inset: `${n(H) ?? ""}px ${n(Y) ?? ""}px 84px` }), rt = Ie(et, 1, "glass actions svelte-5g1i2z", null, rt, { narrow: n(P) }), R(lt, V), Pt = Ie(mt, 1, "lane svelte-5g1i2z", null, Pt, { narrow: n(P) }), Ct = Ot(mt, "", Ct, {
        width: "44px",
        left: `${(n(P) ? n(Y) : (n(Y) - T) / 2) ?? ""}px`
      }), dt.disabled = !_(), A = Ie(D, 1, "lane svelte-5g1i2z", null, A, { narrow: n(P) }), ee = Ot(D, "", ee, {
        width: "44px",
        right: `${(n(P) ? n(Y) : (n(Y) - T) / 2) ?? ""}px`
      }), we.disabled = !h(), Oe = Ot(xe, "", Oe, {
        width: "44px",
        right: `${(n(P) ? n(Y) : (n(Y) - T) / 2) ?? ""}px`
      });
    },
    [
      () => n(de)?.day ? Lr(n(de).day, n(P) ? "short" : "long") : ""
    ]
  ), Q("click", ut, () => Re(r()[Math.max(0, n(z))])), Q("click", dt, () => je(-1)), Q("click", we, () => je(1)), Q("click", Se, Ne), ia(Ce, "clientWidth", (V) => b(w, V)), ia(Ce, "clientHeight", (V) => b(C, V)), y(e, Ce), pt();
}
wt(["click"]);
var kv = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), Sv = /* @__PURE__ */ M(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Ev = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), Tv = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Mv = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Av(e, t) {
  ht(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne(!1), s = /* @__PURE__ */ ne(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await Et.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Mv(), i = d(l), c = d(i), u = v(i, 2);
  {
    var f = (h) => {
      var m = kv(), k = d(m);
      N(() => R(k, n(s))), y(h, m);
    }, p = (h) => {
      var m = Sn(), k = De(m);
      {
        var g = (C) => {
          var E = Sv(), T = v(d(E), 2);
          N(
            (P) => R(T, ` above are formats the header
        reader cannot measure (${P ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), y(C, E);
        }, w = (C) => {
          var E = Ev(), T = d(E), P = d(T), H = v(T, 2), Y = d(H);
          N(
            (ce) => {
              R(P, ce), R(Y, n(r).command);
            },
            [() => Ue(n(r).worklist)]
          ), y(C, E);
        };
        G(k, (C) => {
          n(r).worklist === 0 ? C(g) : C(w, -1);
        });
      }
      y(h, m);
    }, _ = (h) => {
      var m = Tv(), k = d(m);
      N(() => R(k, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), y(h, m);
    };
    G(u, (h) => {
      n(s) ? h(f) : n(r) ? h(p, 1) : h(_, -1);
    });
  }
  N(() => {
    i.disabled = n(a), R(c, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", i, o), y(e, l), pt();
}
wt(["click"]);
var Rv = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), Pv = /* @__PURE__ */ M('<pre class="svelte-1xjbga"> </pre>'), Cv = /* @__PURE__ */ M('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), Ov = /* @__PURE__ */ M(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), Lv = /* @__PURE__ */ M('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), Nv = /* @__PURE__ */ M('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), Iv = /* @__PURE__ */ M(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), jv = /* @__PURE__ */ M('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), Fv = /* @__PURE__ */ M(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function Dv(e, t) {
  ht(t, !0);
  const r = {
    snapshot: "snapshot the triage state",
    tiles: "rebuild the tiles",
    stacks: "gather the stacks",
    pack: "ready them for scrolling"
  };
  let a = /* @__PURE__ */ ne(null), s = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(null), l = /* @__PURE__ */ ne(null);
  const i = /* @__PURE__ */ B(() => n(a)?.state === "running"), c = /* @__PURE__ */ B(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null);
  async function u() {
    try {
      const E = await Et.rebuildStatus();
      b(a, E, !0), b(o, null), E.state === "done" && E.started_at !== n(l) && (b(l, E.started_at, !0), t.oncomplete?.());
    } catch (E) {
      b(o, String(E), !0);
    }
  }
  on(() => {
    u();
  }), Lt(() => {
    if (!n(i)) return;
    const E = setInterval(u, 700);
    return () => clearInterval(E);
  });
  async function f() {
    b(s, !0), b(o, null);
    try {
      b(a, await Et.rebuild(), !0);
    } catch (E) {
      b(o, String(E), !0);
    }
  }
  function p(E) {
    E.key === "Escape" && b(s, !1);
  }
  var _ = Fv();
  Dt("keydown", Xt, p);
  var h = De(_), m = d(h), k = d(m), g = v(m, 2), w = v(h, 2);
  {
    var C = (E) => {
      var T = jv(), P = De(T), H = v(P, 2), Y = d(H), ce = v(d(Y), 4), z = d(ce), O = v(ce, 2), $ = v(Y, 2);
      {
        var L = (fe) => {
          var U = Rv(), I = d(U);
          N(() => R(I, n(o))), y(fe, U);
        };
        G($, (fe) => {
          n(o) && fe(L);
        });
      }
      var F = v($, 2);
      at(F, 17, () => n(a)?.steps ?? [], Pn, (fe, U) => {
        var I = Cv();
        let X;
        var re = d(I), de = d(re), q = d(de);
        {
          var le = (Re) => {
            var Ce = On("✓");
            y(Re, Ce);
          }, Ee = (Re) => {
            var Ce = On("✕");
            y(Re, Ce);
          }, Ae = (Re) => {
            var Ce = On("·");
            y(Re, Ce);
          }, pe = (Re) => {
            var Ce = On(" ");
            y(Re, Ce);
          };
          G(q, (Re) => {
            n(U).state === "done" ? Re(le) : n(U).state === "failed" ? Re(Ee, 1) : n(U).state === "running" ? Re(Ae, 2) : Re(pe, -1);
          });
        }
        var ue = v(de, 2), Te = d(ue), Ne = v(ue, 4), je = d(Ne), Ve = v(re, 2);
        {
          var Ke = (Re) => {
            var Ce = Pv(), Fe = d(Ce);
            N((qe) => R(Fe, qe), [() => n(U).log.join(`
`)]), y(Re, Ce);
          };
          G(Ve, (Re) => {
            n(U).log.length && Re(Ke);
          });
        }
        N(() => {
          X = Ie(I, 1, "step svelte-1xjbga", null, X, {
            on: n(U).state === "running",
            bad: n(U).state === "failed"
          }), R(Te, r[n(U).name] ?? n(U).name), R(je, n(U).seconds === null ? "" : n(U).seconds + "s");
        }), y(fe, I);
      });
      var W = v(F, 2);
      {
        var te = (fe) => {
          var U = Ov(), I = De(U), X = d(I);
          N(() => R(X, n(a).error)), y(fe, U);
        }, K = (fe) => {
          var U = Lv();
          y(fe, U);
        }, se = (fe) => {
          var U = Nv();
          y(fe, U);
        };
        G(W, (fe) => {
          n(a)?.state === "failed" ? fe(te) : n(a)?.state === "done" ? fe(K, 1) : n(i) && fe(se, 2);
        });
      }
      var _e = v(W, 2);
      {
        var ve = (fe) => {
          var U = Iv(), I = v(d(U), 6), X = d(I);
          N(() => R(X, `python -m photolib.restore_state ${n(c) ?? ""}`)), y(fe, U);
        };
        G(_e, (fe) => {
          n(c) && fe(ve);
        });
      }
      N(() => R(z, `${n(a)?.seconds ?? 0 ?? ""}s`)), Q("click", P, () => b(s, !1)), Q("click", O, () => b(s, !1)), y(E, T);
    };
    G(w, (E) => {
      n(s) && E(C);
    });
  }
  N(() => {
    m.disabled = n(i), R(k, n(i) ? "applying…" : "Apply to grid"), g.disabled = !n(a) || n(a).state === "idle";
  }), Q("click", m, f), Q("click", g, () => b(s, !0)), y(e, _), pt();
}
wt(["click"]);
var zv = /* @__PURE__ */ M('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), No = /* @__PURE__ */ M("<option> </option>"), qv = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), Bv = /* @__PURE__ */ M('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), Hv = /* @__PURE__ */ M('<div class="none muted svelte-bqi9ky"> </div>'), Uv = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><!></div>');
function Yv(e, t) {
  ht(t, !0);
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
  }, l = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), i = /* @__PURE__ */ B(() => r() ? o[r().column] ?? ["="] : ["="]), c = /* @__PURE__ */ B(() => !!r() && r().op !== "is null");
  function u(k, g) {
    const w = { ...r(), [k]: g };
    if (k === "column") {
      const C = o[g] ?? ["="];
      C.includes(w.op) || (w.op = C[0]), w.value = l.has(g) ? 0 : "";
    }
    k === "op" && g === "is null" && (w.value = null), k === "value" && l.has(w.column) && (w.value = Number(g) || 0), t.onedit(w);
  }
  var f = Uv(), p = d(f);
  {
    var _ = (k) => {
      var g = zv(), w = d(g), C = d(w), E = v(w, 2), T = d(E);
      N(() => {
        R(C, `${t.screen.title ?? ""} does not save a rule.`), R(T, t.screen.blurb);
      }), y(k, g);
    }, h = (k) => {
      var g = Bv(), w = De(g), C = d(w);
      at(C, 21, () => s, Pn, (U, I) => {
        var X = No(), re = d(X), de = {};
        N(() => {
          R(re, n(I)), de !== (de = n(I)) && (X.value = (X.__value = n(I)) ?? "");
        }), y(U, X);
      });
      var E;
      ba(C);
      var T = v(C, 2);
      at(T, 21, () => n(i), Pn, (U, I) => {
        var X = No(), re = d(X), de = {};
        N(() => {
          R(re, n(I)), de !== (de = n(I)) && (X.value = (X.__value = n(I)) ?? "");
        }), y(U, X);
      });
      var P;
      ba(T);
      var H = v(T, 2);
      {
        var Y = (U) => {
          var I = qv();
          N(() => Er(I, r().value ?? "")), Q("input", I, (X) => u("value", X.currentTarget.value)), y(U, I);
        };
        G(H, (U) => {
          n(c) && U(Y);
        });
      }
      var ce = v(H, 2), z = d(ce);
      z.value = z.__value = "exclude";
      var O = v(z);
      O.value = O.__value = "include";
      var $;
      ba(ce);
      var L = v(ce, 2), F = d(L);
      F.value = F.__value = "end";
      var W = v(F);
      W.value = W.__value = "0";
      var te;
      ba(L);
      var K = v(L, 2), se = d(K), _e = v(K, 2), ve = v(w, 2), fe = d(ve);
      N(
        (U, I) => {
          E !== (E = r().column) && (C.value = (C.__value = r().column) ?? "", ta(C, r().column)), P !== (P = r().op) && (T.value = (T.__value = r().op) ?? "", ta(T, r().op)), $ !== ($ = r().decision ?? "exclude") && (ce.value = (ce.__value = r().decision ?? "exclude") ?? "", ta(ce, r().decision ?? "exclude")), te !== (te = U) && (L.value = (L.__value = U) ?? "", ta(L, U)), K.disabled = a(), R(se, a() ? "saving…" : "Confirm"), R(fe, `${I ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => rf(r())
        ]
      ), Q("change", C, (U) => u("column", U.currentTarget.value)), Q("change", T, (U) => u("op", U.currentTarget.value)), Q("change", ce, (U) => u("decision", U.currentTarget.value)), Q("change", L, (U) => u("at", U.currentTarget.value)), Q("click", K, function(...U) {
        t.onconfirm?.apply(this, U);
      }), Q("click", _e, function(...U) {
        t.onclear?.apply(this, U);
      }), y(k, g);
    }, m = (k) => {
      var g = Hv(), w = d(g);
      N(() => R(w, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), y(k, g);
    };
    G(p, (k) => {
      t.screen.rule === !1 ? k(_) : r() ? k(h, 1) : k(m, -1);
    });
  }
  y(e, f), pt();
}
wt(["change", "input", "click"]);
var Wv = /* @__PURE__ */ M('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Kv = /* @__PURE__ */ M('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), Gv = /* @__PURE__ */ M('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), Xv = /* @__PURE__ */ M('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function Vv(e, t) {
  ht(t, !0);
  let r = oe(t, "rules", 19, () => []), a = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var o = Xv(), l = d(o), i = v(d(l)), c = d(i), u = v(l, 2);
  {
    var f = (m) => {
      var k = Wv();
      y(m, k);
    };
    G(u, (m) => {
      r().length === 0 && m(f);
    });
  }
  var p = v(u, 2);
  at(p, 19, r, (m) => m.id, (m, k, g) => {
    var w = Kv();
    let C;
    var E = d(w), T = d(E), P = d(T), H = v(T, 2), Y = d(H), ce = v(H, 2), z = d(ce), O = v(E, 2), $ = d(O), L = d($), F = v($, 2), W = d(F), te = v(F, 4), K = v(te, 2), se = v(K, 2);
    N(
      (_e, ve) => {
        C = Ie(w, 1, "rule svelte-aof9c2", null, C, { exclude: n(k).decision === "exclude" }), R(P, n(g)), R(Y, n(k).predicate), R(z, n(k).decision), R(L, `${_e ?? ""} paths`), R(W, ve), te.disabled = s() || n(g) === 0, K.disabled = s() || n(g) === r().length - 1, se.disabled = s();
      },
      [
        () => Ue(n(k).paths),
        () => Kt(n(k).bytes)
      ]
    ), Q("click", te, () => t.onmove(n(k), n(g) - 1)), Q("click", K, () => t.onmove(n(k), n(g) + 1)), Q("click", se, () => t.ondelete(n(k))), y(m, w);
  });
  var _ = v(p, 2);
  {
    var h = (m) => {
      var k = Gv(), g = v(d(k), 2), w = d(g), C = d(w), E = v(w, 2), T = d(E);
      N(
        (P, H) => {
          R(C, `${P ?? ""} paths`), R(T, H);
        },
        [
          () => Ue(a().paths),
          () => Kt(a().bytes)
        ]
      ), y(m, k);
    };
    G(_, (m) => {
      a() && m(h);
    });
  }
  N(() => R(c, `${r().length ?? ""} rules · top-down, first match wins`)), y(e, o), pt();
}
wt(["click"]);
function Hs(e) {
  return e.k ?? e.s;
}
function Qr(e) {
  const t = e.m ?? [e];
  return {
    key: Hs(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function Jv(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Qv(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Qv(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Io(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function jo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Zv(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function $v(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${ti(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ti(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function eh(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return $v(e) + `
` + r;
}
const Rr = 256, Fo = Rr * Rr / 2, Sr = 256, th = 128, nh = 64, Do = 2, rh = 2, ah = 5e3, sh = 8, oh = 16, lh = 4, ih = 5, zo = 1, es = 11, ch = `#version 300 es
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
}`, uh = `#version 300 es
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
function dh(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function fh(e, t, r, a, s) {
  const o = s ? r - t * (1 + zo) : t * zo;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function vh(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, ch], [e.FRAGMENT_SHADER, uh]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function hh(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? vh(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), _ = [];
  let h = 0, m = !1, k = !1;
  a.useProgram(o);
  const g = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const I of [0, 1, 2])
    a.enableVertexAttribArray(I), a.vertexAttribDivisor(I, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const w = [];
  let C = 0, E = !1, T = 0, P = 0;
  function H() {
    for (; !k && !m && !E && C < Do && C + w.length < Do + rh; ) {
      const I = [];
      for (let X; I.length < nh && (X = t.next()) !== null; )
        f.add(X), I.push(X);
      if (!I.length) break;
      ce(I);
    }
    k || C || w.length || (p.size && !m && !P && T < sh && (P = setTimeout(Y, ah * 2 ** Math.min(T++, 4))), t.idle());
  }
  function Y() {
    clearTimeout(P), P = 0, E = !1, p.size && (ve = !0);
    for (const I of p) f.delete(I);
    p.clear(), H();
  }
  async function ce(I) {
    C++;
    try {
      const X = await fetch("/g?s=" + I.join("."));
      if (!X.ok) throw new Error(String(X.status));
      const re = new Uint8Array(await X.arrayBuffer()), de = I.filter((q, le) => re[le] === 1);
      de.length && (w.push({ hashes: de, data: re.subarray(I.length) }), T = 0), I.forEach((q, le) => re[le] === 1 || p.add(q));
    } catch {
      for (const X of I) p.add(X);
      E = !0;
    }
    C--, !k && (w.length && $(), H());
  }
  const z = [];
  let O = 0;
  function $() {
    !O && !k && (O = requestAnimationFrame(L));
  }
  function L() {
    if (O = 0, k) return;
    for (; z.length && a.getSyncParameter(z[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(z.shift());
    const I = performance.now() + 2;
    let X = !1;
    for (; w.length && !m && z.length < lh && performance.now() < I; ) {
      const re = w[0], de = h % Sr;
      if (de === 0 && !F()) break;
      const q = Math.min(oh, re.hashes.length, Sr - de);
      a.bindTexture(i, _[Math.floor(h / Sr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        de,
        Rr,
        Rr,
        q,
        l,
        re.data.subarray(0, q * Fo)
      );
      for (const le of re.hashes.splice(0, q)) u.set(le, h++);
      re.data = re.data.subarray(q * Fo), re.hashes.length || w.shift(), z.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), X = !0;
    }
    m && (w.length = 0), X && t.arrived(), w.length && $(), H();
  }
  function F() {
    if (_.length >= th)
      return m = !0, !1;
    const I = a.createTexture();
    return a.bindTexture(i, I), a.texStorage3D(i, 1, l, Rr, Rr, Sr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(I), m = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), _.push(I), !0);
  }
  let W = 0, te = 0, K = 0, se = 0, _e = !0, ve = !0;
  function fe({ rows: I, items: X, width: re, look: de, top: q, upward: le, vh: Ee, whole: Ae, between: pe }) {
    if (k || re <= 0) return;
    const ue = window.devicePixelRatio || 1, Te = Math.min(Ee * ih, Math.ceil(Ae), Math.floor(c / ue));
    if (r.hidden = Te <= 0, r.hidden) return;
    (Te !== te || re !== K || ue !== se) && (te = Te, K = re, se = ue, r.width = Math.round(re * ue), r.height = Math.round(Te * ue), r.style.width = re + "px", r.style.height = Te + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(g, r.width, r.height), _e = !0);
    const Ne = fh(q, Ee, te, Ae, le), je = q - W < Ee * (le ? 2 : 0.25) && W > 0 || W + te - q - Ee < Ee * (le ? 0.25 : 2) && W + te < Ae;
    if (!_e && (!je || Ne === W)) return;
    _e = !1, W = Ne, r.style.transform = "translateY(" + W + "px)";
    const Ve = /* @__PURE__ */ new Map();
    let Ke = 0;
    ve = !1;
    const Re = pe(W, W + te);
    for (let $e = Re ? Re[0] : 0; Re && $e <= Re[1]; $e++) {
      const et = I[$e];
      for (const rt of Bs(et, X, re, de)) {
        const tt = X[rt.index], lt = u.get(tt.s), it = et.height - rt.dy;
        let yt = -1, ut = [0, 0, 0], Rt = 0;
        if (lt === void 0) {
          if (p.has(tt.s) || (ve = !0), ut = t.colour(tt), !ut) continue;
        } else
          yt = lt % Sr, Rt = Math.floor(lt / Sr);
        const [xt, Ht] = dh(tt, rt.w, it), mt = (de !== "plain" && tt.m?.length > 1 ? 5 : 3) * ue;
        let Pt = Ve.get(Rt);
        Pt || Ve.set(Rt, Pt = []), Pt.push(
          rt.x * ue,
          (et.top + rt.dy - W) * ue,
          rt.w * ue,
          it * ue,
          xt,
          Ht,
          yt,
          mt,
          ut[0],
          ut[1],
          ut[2]
        ), Ke++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Ke) return;
    const Ce = new Float32Array(Ke * es);
    let Fe = 0;
    for (const $e of Ve.values())
      Ce.set($e, Fe), Fe += $e.length;
    a.bufferData(a.ARRAY_BUFFER, Ce, a.STREAM_DRAW);
    let qe = 0;
    for (const [$e, et] of Ve) {
      const rt = es * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, rt, qe), a.vertexAttribPointer(1, 4, a.FLOAT, !1, rt, qe + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, rt, qe + 32), a.bindTexture(i, _[$e] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, et.length / es), qe += et.length * 4;
    }
  }
  function U() {
    k = !0, clearTimeout(P), cancelAnimationFrame(O), w.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    k || (U(), t.lost());
  }), e.prepend(r), {
    paint: fe,
    /** Whether a photograph's picture is here to draw. */
    has: (I) => u.has(I),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (I) => f.has(I),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      T = 0, E ? Y() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      _e = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return ve && (_e = !0), ve;
    },
    destroy() {
      U(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const qo = 2500, ph = 6e4, Bo = 2, gh = 200, Ho = 0.5, _h = 2, bh = 2, mh = 3e3, wh = 4, Uo = 1, ts = 2, Yo = 4, yh = 3e7, Wo = 1.2, ns = 110, xh = 40, kh = 2200, Sh = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', An = /* @__PURE__ */ new WeakMap();
function Eh(e) {
  return An.get(e).photo.getBoundingClientRect();
}
function Th(e) {
  const { cards: t } = An.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Mh(e, t, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, f = 0, p = r.look ?? "plain", _ = 0, h = null, m = null, k = null, g = null, w = !1, C = !1, E = 0, T = 0, P = 0, H = r.onState || (() => {
  }), Y = !0, ce = 0, z = !1, O = !1;
  function $(S) {
    E <= 0 || (f = dv(a, f, E, S, (j, Z, ae) => {
      s.push({ top: _, height: ae, from: j, to: Z }), _ += ae + mn;
    }, p), F());
  }
  function L() {
    if (m === null || w || E <= 0 || f >= m) return 0;
    const S = s.length ? f / s.length : Math.max(1, E / sa), j = s.length ? _ / s.length : sa + mn, Z = Math.round((m - f) / S * j);
    return Math.max(0, Math.min(Z, yh - _));
  }
  function F() {
    e.style.height = _ + L() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function W() {
    return window.scrollY - e.offsetTop;
  }
  function te(S) {
    for (const be of [i, l])
      for (let me = be.length - 1; me >= 0; me--)
        if (be[me].classList.contains("stacked") === S) return be.splice(me, 1)[0];
    const j = document.createElement("div");
    j.className = S ? "tile stacked" : "tile", j.tabIndex = -1;
    const Z = document.createElement("div");
    Z.className = "tile-photo";
    const ae = document.createElement("img");
    return ae.decoding = "async", ae.draggable = !1, ae.addEventListener("load", () => j.classList.add("loaded")), ae.addEventListener("error", () => j.classList.add("missing")), Z.appendChild(ae), j.appendChild(Z), An.set(j, { img: ae, photo: Z, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(j), j;
  }
  function K(S, j, Z = !1) {
    const ae = An.get(j);
    for (const be of [ae.img, ...ae.cards.map((me) => me.firstChild)])
      be.complete || be.removeAttribute("src");
    if (ae.asked = !1, j.classList.remove("loaded", "missing", "error", "found"), ae.photo.style.backgroundImage = "", o.delete(S), ae.kept = Z && !j.contains(document.activeElement), ae.kept) {
      i.push(j);
      return;
    }
    j.remove(), l.push(j);
  }
  function se(S, j) {
    const Z = An.get(S);
    for (; Z.cards.length < j; ) {
      const ae = document.createElement("div");
      ae.className = "print", ae.hidden = !0;
      const be = document.createElement("img");
      be.decoding = "async", be.draggable = !1, be.fetchPriority = "low", be.addEventListener("load", () => ae.classList.add("in")), ae.appendChild(be), S.insertBefore(ae, S.firstChild), ae.style.setProperty("--deep", String(Z.cards.length + 1)), Z.cards.push(ae);
    }
    Z.tally || (Z.tally = document.createElement("span"), Z.tally.className = "tally-chip", Z.tally.innerHTML = Sh + "<span>0</span>", Z.photo.appendChild(Z.tally));
  }
  const _e = (S) => p === "plain" ? [] : fv(S, qs[p].steps.length);
  function ve(S, j, Z, ae, be) {
    const me = An.get(S);
    Z.length && se(S, Z.length), me.frames = Z, me.w = ae, me.h = be;
    for (const ze of me.cards)
      ze.hidden || (ze.hidden = !0, ze.className = "print");
    me.tally && (me.tally.lastChild.firstChild.data = String(j.n));
  }
  function fe(S, j) {
    const Z = vv(p, S.frames.length, S.w, S.h);
    S.frames.forEach((ae, be) => {
      const me = S.cards[be];
      me.dataset.id = String(ae.id), me.className = j ? "print" : "print prompt", me.style.setProperty("--rest", U(Z[be].rest)), me.style.setProperty("--open", U(Z[be].open)), me.hidden = !1, me.firstChild.src = "/t/" + ae.s + ".webp";
    });
  }
  const U = ({ y: S, s: j }) => `translateY(${S.toFixed(2)}px) scale(${j.toFixed(4)})`;
  let I = 0;
  function X(S = W()) {
    if (clearTimeout(I), I = 0, p === "plain" || !Y) return;
    const j = window.innerHeight, Z = S - j / 2, ae = ar(s, Z, Z + j * 2);
    if (ae)
      for (let be = s[ae[0]].from; be < s[ae[1]].to; be++) {
        const me = An.get(o.get(be));
        !me || me.asked || (me.asked = !0, me.frames.length && fe(me, q === 0 && !me.kept && Ne.has(be)));
      }
  }
  let re = 0, de = 0, q = 0;
  function le(S) {
    q < Wo ? X(S) : (clearTimeout(I), I = setTimeout(() => {
      q = 0, X();
    }, ns));
  }
  function Ee(S, j, Z, ae, be, me) {
    let ze = o.get(S);
    const _t = a[S];
    if (!ze) {
      const Ut = _e(_t);
      ze = te(Ut.length > 0), ze.dataset.index = String(S);
      const Yt = An.get(ze).img;
      ve(ze, _t, Ut, ae, be), Yt.fetchPriority = me ? "high" : "low", ze.classList.remove("loaded", "missing"), Yt.src = "/t/" + _t.s + ".webp";
      const Fn = u?.has(_t.s) ?? !1;
      ze.classList.toggle("backed", Fn), Fn || c.push(S), r.fill && r.fill(ze, _t), ze.isConnected || e.appendChild(ze), o.set(S, ze);
    }
    ze.style.width = ae + "px", ze.style.height = be + "px", ze.style.transform = "translate(" + j + "px," + Z + "px)";
  }
  function Ae(S) {
    return S.tint === void 0 && (S.tint = S.th ? r.average(S.th) : null), S.tint;
  }
  function pe(S, j) {
    j.th && (j.url === void 0 && (j.url = r.thumbHash(j.th)), j.url && (An.get(S).photo.style.backgroundImage = "url(" + j.url + ")"));
  }
  function ue() {
    P = 0;
    const S = performance.now() + wh, j = [];
    for (const ae of c) {
      const be = o.get(ae);
      be && !be.classList.contains("loaded") && j.push(ae);
    }
    j.sort((ae, be) => Number(Ne.has(be)) - Number(Ne.has(ae)));
    let Z = 0;
    for (; Z < j.length && performance.now() < S; ) {
      const ae = j[Z++];
      pe(o.get(ae), a[ae]);
    }
    c.length = 0;
    for (const ae of j.slice(Z)) c.push(ae);
    c.length && (P = requestAnimationFrame(ue));
  }
  let Te = 0;
  const Ne = /* @__PURE__ */ new Set();
  let je = 0, Ve = 0;
  function Ke(S, j, Z) {
    cancelAnimationFrame(je), je = 0;
    const ae = Z || !u ? 1 / 0 : performance.now() + bh, be = s[S[0]].from, me = s[S[1]].to, ze = [];
    for (const Ze of o.keys()) (Ze < be || Ze >= me) && ze.push(Ze);
    const _t = [];
    for (let Ze = S[0]; Ze <= S[1]; Ze++) _t.push(Ze);
    const Ut = window.innerHeight, Yt = (Ze) => Ze.top < j + Ut && Ze.top + Ze.height > j, Fn = (Ze) => Yt(Ze) ? 0 : Ze.top < j === z ? 1 : 2;
    _t.sort((Ze, Nt) => Fn(s[Ze]) - Fn(s[Nt]) || (z ? Nt - Ze : Ze - Nt)), Ne.clear();
    for (const Ze of _t) {
      if (!Yt(s[Ze])) break;
      for (let Nt = s[Ze].from; Nt < s[Ze].to; Nt++) Ne.add(Nt);
    }
    let Ur = !1, Yr = 0;
    const Wr = !Fe(j, Ut);
    for (const Ze of _t) {
      const Nt = s[Ze];
      if (!(o.has(Nt.from) && o.has(Nt.to - 1))) {
        if (!(Wr && Yt(Nt)) && ae < 1 / 0 && (Ur = Yr++ >= _h || performance.now() > ae))
          break;
        for (let Kr = Nt.from; Kr < Nt.to && ze.length; Kr++) {
          const _r = ze.pop();
          K(_r, o.get(_r), !0);
        }
        Re(Nt, Yt(Nt));
      }
    }
    for (const Ze of i) Ze.remove();
    for (l.push(...i.splice(0)); ze.length && !(Ur ||= performance.now() > ae); ) {
      const Ze = ze.pop();
      K(Ze, o.get(Ze));
    }
    Ur && (je = requestAnimationFrame(() => Ce())), c.length && !P && (P = requestAnimationFrame(ue));
  }
  function Re(S, j) {
    for (const Z of Bs(S, a, E, p))
      Ee(Z.index, Z.x, S.top + Z.dy, Z.w, S.height - Z.dy, j);
  }
  function Ce(S = !1) {
    if (!Y) return;
    const j = window.innerHeight, Z = window.scrollY, ae = Z - e.offsetTop, be = performance.now();
    if (Z !== re) {
      z = Z > 0 && Z < re;
      const Yt = Math.max(1, be - de);
      q += (Math.abs(Z - re) / Yt - q) * (1 - Math.exp(-Yt / xh)), re = ce = Z, de = be;
    } else be - de >= ns && (q = 0);
    u?.paint({
      rows: s,
      items: a,
      width: E,
      look: p,
      top: ae,
      upward: z,
      vh: j,
      whole: _,
      between: (Yt, Fn) => ar(s, Yt, Fn)
    });
    const me = Fe(ae, j), ze = me ? Ho : z ? ts : Uo, _t = me ? Ho : z ? Uo : ts, Ut = ar(s, ae - j * ze, ae + j * (1 + _t));
    if (Ut) {
      if (Z !== Te && (Te = Z, xt = z ? Math.max(0, s[Ut[0]].from - gh) : s[Ut[0]].from), clearTimeout(Ve), !S && q >= Wo && me) {
        clearTimeout(I), Ve = setTimeout(Ce, ns);
        return;
      }
      Ke(Ut, ae, S), le(ae);
    }
  }
  function Fe(S, j) {
    const Z = u && ar(s, S, S + j);
    if (!Z) return !1;
    const ae = s[Z[0]].from, be = s[Z[1]].to;
    let me = 0;
    for (let ze = ae; ze < be; ze++) u.has(a[ze].s) || me++;
    return me <= (be - ae) * 0.1;
  }
  function qe(S = W()) {
    return E <= 0 || !Y ? !1 : _ - (S + window.innerHeight) < qo;
  }
  function $e() {
    return r.readAhead && Y && E > 0 && !w && a.length < ph;
  }
  function et() {
    $e() ? lt(!0) : u ? u.load() : rt();
  }
  function rt() {
    for (let S = 0; S < Bo; S++) Pt();
  }
  let tt = Promise.resolve();
  function lt(S = !1) {
    return C || w || (C = !0, tt = yt(S)), tt;
  }
  function it(S) {
    typeof S.stacks == "number" ? (m = S.stacks, k = typeof S.total == "number" ? S.total : null, g = S.stacked ?? null) : typeof S.total == "number" && (m = S.total);
  }
  async function yt(S) {
    const j = T;
    let Z = !1;
    H({ loading: !S, count: a.length, exhausted: w, total: m, tiles: k, stacked: g });
    try {
      do {
        const ae = await r.fetchPage(h);
        if (j !== T) return;
        for (const be of ae.photos) a.push(be);
        h = ae.next, w = h === null, it(ae), $(w), u?.spoil(), Ce(), u?.load(), H({ loading: !S, count: a.length, exhausted: w, total: m, tiles: k, stacked: g });
      } while (!w && qe());
    } catch (ae) {
      Z = !0, j === T && H({ error: String(ae) });
    } finally {
      j === T && (C = !1, H({ loading: !1, count: a.length, exhausted: w, total: m, tiles: k, stacked: g }), Z || et());
    }
  }
  const ut = /* @__PURE__ */ new Set();
  let Rt = 0, xt = 0;
  function Ht(S) {
    for (let j = 0; j < a.length; j++) {
      xt >= a.length && (xt = 0);
      const { s: Z } = a[xt++];
      if (!S(Z)) return Z;
    }
    return null;
  }
  const mt = () => Ht((S) => ut.has(S) || u?.has(S));
  async function Pt() {
    if (!r.readAhead || Rt >= Bo) return;
    Rt++;
    let S = 0;
    for (let j; Y && !C && S < 3 && (j = mt()) !== null; ) {
      ut.add(j);
      try {
        await (await fetch("/t/" + j + ".webp", { priority: "low" })).arrayBuffer(), S = 0;
      } catch {
        S++, ut.delete(j), await new Promise((Z) => setTimeout(Z, 1e3));
      }
    }
    Rt--;
  }
  let Ct = 0;
  function dt() {
    Y && (ce = window.scrollY, !Ct && (Ct = requestAnimationFrame(() => {
      Ct = 0;
      const S = W();
      Ce(), xe && Le(), qe(S) && lt();
    })));
  }
  function D(S) {
    const j = ar(s, W(), W() + window.innerHeight), Z = [];
    if (j)
      for (const me of s.slice(j[0], j[1] + 1))
        for (let ze = me.from; ze < me.to; ze++)
          Z.push({ id: a[ze].id, at: ze, offset: me.top - W() });
    for (const [me, ze] of Array.from(o)) K(me, ze);
    s.length = 0, c.length = 0, f = 0, _ = 0, u?.spoil();
    let ae = Z[0];
    if (S) {
      S();
      const me = new Map(a.flatMap((_t, Ut) => (_t.m ?? [_t]).map((Yt) => [Yt.id, Ut]))), ze = Z.filter((_t) => me.has(_t.id)).map((_t) => ({ ..._t, at: me.get(_t.id), by: Math.abs(me.get(_t.id) - _t.at) }));
      ae = ze.reduce((_t, Ut) => Ut.by < _t.by ? Ut : _t, ze[0]);
    }
    $(w);
    const be = ae && s.find((me) => me.to > ae.at);
    be && window.scrollY > 0 && window.scrollTo(0, be.top + e.offsetTop - ae.offset), Ce(!0), qe() && lt();
  }
  async function A() {
    const S = ++T;
    C = !0, H({ loading: !0 });
    const j = () => {
      if (!r.readAhead) return a.length;
      const me = ar(s, W(), W() + window.innerHeight * (1 + ts));
      return me ? s[me[1]].to : 0;
    }, Z = [];
    let ae = null, be = !1;
    try {
      do {
        const me = await r.fetchPage(ae);
        if (S !== T) return;
        Z.push(...me.photos), ae = me.next, it(me);
      } while (ae !== null && Z.length < j());
      C = !1, h = ae, w = ae === null, D(() => {
        a.length = 0;
        for (const me of Z) a.push(me);
      });
    } catch (me) {
      be = !0, S === T && H({ error: String(me) });
    } finally {
      S === T && (be && (C = !1), H({ loading: !1, count: a.length, exhausted: w, total: m, tiles: k, stacked: g }), be || et());
    }
  }
  function ee() {
    if (!Y) return;
    const S = e.clientWidth;
    S === E || S <= 0 || (E = S, D());
  }
  let we = !1, xe = null, Oe = 0, Se = null, V = !1;
  function ie(S, j) {
    const Z = e.getBoundingClientRect();
    return { x: S - Z.left, y: j - Z.top };
  }
  function ye(S) {
    Se || (Se = document.createElement("div"), Se.className = "marquee", e.appendChild(Se)), Se.hidden = !1, Se.style.width = S.right - S.left + "px", Se.style.height = S.bottom - S.top + "px", Se.style.transform = "translate(" + S.left + "px," + S.top + "px)";
  }
  function Le() {
    if (!xe) return;
    const { x: S, y: j } = ie(xe.cx, xe.cy);
    if (!xe.live) {
      if (Math.abs(S - xe.ax) < Yo && Math.abs(j - xe.ay) < Yo) return;
      xe.live = !0, r.sweepStart(xe.index === null ? null : a[xe.index], xe.index);
    }
    const Z = {
      left: Math.min(xe.ax, S),
      right: Math.max(xe.ax, S),
      top: Math.min(xe.ay, j),
      bottom: Math.max(xe.ay, j)
    };
    ye(Z), r.sweepMove($a(s, a, E, Z, p).map((ae) => a[ae]));
  }
  function ke(S) {
    if (V = !1, !we || S.button !== 0 || S.shiftKey) return;
    const { x: j, y: Z } = ie(S.clientX, S.clientY), be = $a(s, a, E, { left: j, top: Z, right: j, bottom: Z }, p);
    xe = {
      ax: j,
      ay: Z,
      cx: S.clientX,
      cy: S.clientY,
      index: be.length ? be[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ge), window.addEventListener("pointerup", Pe), window.addEventListener("pointercancel", Pe);
  }
  function ge(S) {
    xe && (xe.cx = S.clientX, xe.cy = S.clientY, !Oe && (Oe = requestAnimationFrame(() => {
      Oe = 0, Le();
    })));
  }
  function Pe(S) {
    if (!xe) return;
    window.removeEventListener("pointermove", ge), window.removeEventListener("pointerup", Pe), window.removeEventListener("pointercancel", Pe), cancelAnimationFrame(Oe), Oe = 0, xe.cx = S.clientX, xe.cy = S.clientY, Le();
    const j = xe.live;
    xe = null, Se && (Se.hidden = !0), j && (V = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ke);
  function nt(S) {
    const j = S.target.closest(".tile");
    if (j || !u) return j;
    const { x: Z, y: ae } = ie(S.clientX, S.clientY), [be] = $a(s, a, E, { left: Z, top: ae, right: Z, bottom: ae }, p);
    return be === void 0 ? null : (Ce(!0), o.get(be) ?? null);
  }
  function Je(S) {
    if (V) {
      V = !1;
      return;
    }
    const j = nt(S);
    if (!j || !e.contains(j)) return;
    const Z = Number(j.dataset.index), ae = a[Z];
    ae && r.activate && r.activate(ae, S, j, Z);
  }
  e.addEventListener("click", Je);
  function st(S) {
    const j = An.get(S.target.closest(".tile"));
    for (const Z of j?.cards ?? []) Z.classList.remove("prompt");
  }
  e.addEventListener("pointerover", st);
  function Be(S) {
    const j = r.menu && nt(S);
    if (!j) return;
    const Z = Number(j.dataset.index);
    a[Z] && r.menu(a[Z], S, j, Z);
  }
  e.addEventListener("contextmenu", Be), window.addEventListener("scroll", dt, { passive: !0 });
  let Ge = 0;
  const ot = new ResizeObserver(() => {
    clearTimeout(Ge), Ge = setTimeout(ee, 100);
  });
  ot.observe(e);
  const kt = new IntersectionObserver(
    (S) => {
      Y && S.some((j) => j.isIntersecting) && lt();
    },
    { rootMargin: "0px 0px " + qo + "px 0px" }
  );
  kt.observe(t);
  let Qe = 3, We = 0;
  function gt() {
    !r.readAhead || Qe-- <= 0 || (u = hh(e, {
      next: () => Y ? Ht(u.asked) : null,
      colour: Ae,
      arrived: () => {
        u.freshen() && Ce();
      },
      idle: rt,
      lost: () => {
        u = null, D(), et(), We = setTimeout(() => {
          gt(), et();
        }, mh);
      }
    }));
  }
  return E = e.clientWidth, lt(), gt(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      T++, C = !1;
      for (const [S, j] of Array.from(o)) K(S, j);
      a.length = 0, s.length = 0, c.length = 0, f = 0, _ = 0, h = null, m = null, k = null, g = null, w = !1, e.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Ce(), lt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(S) {
      const j = typeof S == "number" ? S : null;
      j !== m && (m = j, F(), H({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [S, j] of o) r.fill(j, a[S]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(S) {
      S !== p && (p = S, E = e.clientWidth, D());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(S) {
      S !== Y && (Y = S, clearTimeout(I), S && (window.scrollTo(0, ce), ee(), Ce(!0), O ? this.refresh() : qe() ? lt() : et()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return O = !Y, O ? Promise.resolve() : (tt = A(), tt);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(S) {
      return { item: a[S], tile: o.get(S) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(S) {
      const j = (ae) => ae.id === S || ae.m?.some((be) => be.id === S);
      let Z = 0;
      for (; ; ) {
        for (; Z < a.length; Z++) if (j(a[Z])) return Z;
        if (w) return -1;
        const ae = a.length;
        if (await lt(), a.length === ae) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(S) {
      const j = o.get(S);
      j && (j.classList.add("found"), setTimeout(() => j.classList.remove("found"), kh));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(S) {
      for (; S >= f && !w; ) {
        const be = f;
        if (await lt(), f === be) break;
      }
      const j = s.find((be) => be.to > S);
      if (!j) return null;
      const Z = Math.max(0, (window.innerHeight - j.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + j.top - Z)), Ce(!0);
      const ae = o.get(S);
      return ae ? { item: a[S], tile: ae } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(S) {
      o.get(S)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(S) {
      we = S;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(S, j) {
      return a.slice(Math.min(S, j), Math.max(S, j) + 1);
    },
    destroy() {
      T++, Y = !1, e.removeEventListener("click", Je), e.removeEventListener("pointerover", st), e.removeEventListener("contextmenu", Be), clearTimeout(I), e.removeEventListener("pointerdown", ke), window.removeEventListener("pointermove", ge), window.removeEventListener("pointerup", Pe), window.removeEventListener("pointercancel", Pe), window.removeEventListener("scroll", dt), ot.disconnect(), kt.disconnect(), clearTimeout(Ge), clearTimeout(Ve), clearTimeout(We), cancelAnimationFrame(je), cancelAnimationFrame(P), u?.destroy(), cancelAnimationFrame(Oe), Se?.remove();
    }
  };
}
var Ah = /* @__PURE__ */ M('<main><div class="sentinel"></div></main>');
function Ko(e, t) {
  ht(t, !0);
  let r = oe(t, "key", 3, ""), a = oe(t, "total", 3, null), s = oe(t, "triage", 3, !1), o = oe(t, "look", 3, "plain"), l = oe(t, "active", 3, !0), i = oe(t, "excludedDirs", 19, () => []), c = oe(t, "selecting", 3, !1), u = oe(t, "selectedKeys", 19, () => []), f = oe(t, "onActivate", 3, () => {
  }), p = oe(t, "onMenu", 3, null), _ = oe(t, "onOverride", 3, async () => null), h = oe(t, "onExcludeFolder", 3, () => {
  }), m = oe(t, "onState", 3, () => {
  }), k = oe(t, "onSweepStart", 3, () => {
  }), g = oe(t, "onSweepMove", 3, () => {
  }), w = oe(t, "onSweepEnd", 3, () => {
  }), C = /* @__PURE__ */ ne(null), E = /* @__PURE__ */ ne(null), T = null, P = "";
  const H = /* @__PURE__ */ B(() => new Set(u())), Y = { null: "exclude", exclude: "include", include: "clear" };
  function ce(q) {
    const le = q.toLowerCase().startsWith(qr.toLowerCase()) ? q.slice(qr.length + 1) : q;
    return le.length > 64 ? "…" + le.slice(-64) : le;
  }
  function z(q) {
    const le = document.createElement("div");
    le.className = "tile-path", q.appendChild(le);
    const Ee = document.createElement("button");
    Ee.className = "chip", Ee.type = "button", q.appendChild(Ee);
    const Ae = document.createElement("button");
    Ae.className = "dirchip", Ae.type = "button", Ae.textContent = "dir", q.appendChild(Ae);
  }
  function O(q, le) {
    const Ee = q.querySelector(".tile-path");
    Ee && (Ee.textContent = le.p ? ce(le.p) : "");
    const Ae = q.querySelector(".dirchip");
    if (Ae) {
      const ue = Ql(le.p ?? ""), Te = ue !== "" && Ds(i(), ue);
      Ae.hidden = ue === "", Ae.disabled = Te, Ae.dataset.state = Te ? "exclude" : "none", Ae.title = Te ? `already excluded: ${ue}` : `exclude everything under ${ue}, subfolders included — one exclude rule at the end of the order`;
    }
    const pe = q.querySelector(".chip");
    pe && (pe.dataset.state = le.o || "none", pe.textContent = le.o === "exclude" ? "drop" : le.o === "include" ? "keep" : "·", pe.title = le.o === "exclude" ? "overridden: excluded — click to keep" : le.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function $(q) {
    const le = document.createElement("span");
    le.className = "tick", q.appendChild(le);
  }
  function L(q, le) {
    q.dataset.selected = n(H).has(Hs(le)) ? "on" : "off";
  }
  on(() => (T = Mh(n(C), n(E), {
    fetchPage: (q) => t.fetchPage(q),
    thumbHash: Wl,
    average: Zu,
    readAhead: !s(),
    extend: s() ? z : $,
    fill: s() ? O : L,
    look: Qt(() => o()),
    menu: p() ? (q, le, Ee, Ae) => {
      le.preventDefault(), p()(q, Ee, Ae, le.clientX, le.clientY);
    } : null,
    onState: (q) => m()(q),
    sweepStart: (q, le) => k()(q, le),
    sweepMove: (q) => g()(q),
    sweepEnd: () => w()(),
    activate: async (q, le, Ee, Ae) => {
      if (le.target.closest(".dirchip")) {
        h()(q);
        return;
      }
      if (!le.target.closest(".chip")) {
        f()(q, Ee, Ae, le.shiftKey);
        return;
      }
      const pe = Y[q.o ?? "null"];
      q.o = await _()(q, pe), O(Ee, q);
    }
  }), P = r(), T.setSweeping(c()), T.setActive(l()), () => T?.destroy())), Lt(() => {
    T?.setSweeping(c());
  }), Lt(() => {
    const q = r(), le = a(), Ee = l(), Ae = o();
    T && (T.setActive(Ee), Ee && (T.setLook(Ae), q !== P && (P = q, T.reset()), le !== null && T.setTotal(le)));
  });
  function F(q) {
    return T?.walkTo(q);
  }
  function W() {
    return T?.refresh();
  }
  function te(q) {
    return T?.at(q);
  }
  function K(q) {
    T?.focus(q);
  }
  async function se(q) {
    return await T?.indexOf(q) ?? -1;
  }
  function _e(q) {
    T?.flash(q);
  }
  function ve(q, le) {
    return T?.itemsBetween(q, le) ?? [];
  }
  let fe = "";
  Lt(() => {
    const q = i().join(`
`);
    !T || q === fe || (fe = q, T.refill());
  });
  let U = null;
  Lt(() => {
    const q = u();
    !T || q === U || (U = q, T.refill());
  });
  var I = {
    walkTo: F,
    refresh: W,
    tileAt: te,
    focusTile: K,
    indexOf: se,
    flash: _e,
    itemsBetween: ve
  }, X = Ah();
  let re;
  var de = d(X);
  return In(de, (q) => b(E, q), () => n(E)), In(X, (q) => b(C, q), () => n(C)), N(() => {
    re = Ie(X, 1, "canvas", null, re, { selecting: c(), framed: o() === "framed" }), Me(X, "hidden", !l());
  }), y(e, X), pt(I);
}
var Rh = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ph = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Ch = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Oh = /* @__PURE__ */ M('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Lh = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Nh = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Ih = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function jh(e, t) {
  ht(t, !0);
  let r = oe(t, "rows", 19, () => []), a = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), o = oe(t, "picked", 3, null), l = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function c(k) {
    return t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(r().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Zl(a(), t.screen.toRule(k, s()))
  ]))), f = { exclude: "✕", include: "✓" }, p = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var _ = Sn(), h = De(_);
  {
    var m = (k) => {
      var g = Ih(), w = d(g), C = d(w), E = d(C);
      {
        var T = (O) => {
          var $ = Rh();
          y(O, $);
        };
        G(E, (O) => {
          n(i) && O(T);
        });
      }
      var P = v(E), H = d(P), Y = v(P, 3);
      {
        var ce = (O) => {
          var $ = Ph(), L = d($);
          N(() => R(L, t.screen.heading[1])), y(O, $);
        };
        G(Y, (O) => {
          t.screen.heading[1] && O(ce);
        });
      }
      var z = v(w);
      at(z, 21, r, Pn, (O, $, L) => {
        const F = /* @__PURE__ */ B(() => n(u).get(n($).key));
        var W = Nh();
        let te;
        var K = d(W);
        {
          var se = (ue) => {
            const Te = /* @__PURE__ */ B(() => l().has(n($).key));
            var Ne = Ch(), je = d(Ne);
            let Ve;
            var Ke = d(je);
            N(
              (Re) => {
                Ve = Ie(je, 1, "tick svelte-1v3p82v", null, Ve, { on: n(Te) }), Me(je, "aria-checked", n(Te)), Me(je, "aria-label", `select ${Re ?? ""}`), R(Ke, n(Te) ? "✓" : "");
              },
              [() => c(n($))]
            ), Q("click", je, (Re) => {
              Re.stopPropagation(), t.oncheck(n($), L, Re.shiftKey);
            }), y(ue, Ne);
          };
          G(K, (ue) => {
            n(i) && ue(se);
          });
        }
        var _e = v(K), ve = d(_e);
        let fe;
        var U = d(ve), I = v(ve), X = v(I);
        {
          var re = (ue) => {
            var Te = Oh();
            y(ue, Te);
          };
          G(X, (ue) => {
            n($).scope === "whole inventory" && ue(re);
          });
        }
        var de = v(_e), q = d(de), le = v(de), Ee = d(le), Ae = v(le);
        {
          var pe = (ue) => {
            var Te = Lh(), Ne = d(Te);
            N(() => R(Ne, n($).detail ?? "")), y(ue, Te);
          };
          G(Ae, (ue) => {
            t.screen.heading[1] && ue(pe);
          });
        }
        N(
          (ue, Te, Ne) => {
            te = Ie(W, 1, "svelte-1v3p82v", null, te, {
              picked: o() === n($).key,
              clickable: t.screen.sheet !== !1
            }), fe = Ie(ve, 1, "mark svelte-1v3p82v", null, fe, {
              exclude: n(F) === "exclude",
              include: n(F) === "include"
            }), Me(ve, "title", p[n(F)] ?? ""), R(U, f[n(F)] ?? ""), R(I, `${ue ?? ""} `), R(q, Te), R(Ee, Ne);
          },
          [
            () => c(n($)),
            () => Ue(n($).paths),
            () => Kt(n($).bytes)
          ]
        ), Q("click", W, () => t.onpick(n($))), y(O, W);
      }), N(() => R(H, t.screen.heading[0] ?? "")), y(k, g);
    };
    G(h, (k) => {
      r().length && k(m);
    });
  }
  y(e, _), pt();
}
wt(["click"]);
var Fh = /* @__PURE__ */ Os('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Dh = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), zh = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), qh = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Go(e, t) {
  ht(t, !0);
  let r = oe(t, "error", 3, !1), a = oe(t, "action", 3, null), s = oe(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  on(() => (c(), i));
  var u = qh();
  let f;
  var p = d(u);
  {
    var _ = (E) => {
      var T = Fh();
      y(E, T);
    };
    G(p, (E) => {
      r() && E(_);
    });
  }
  var h = v(p, 2), m = d(h), k = v(h, 2);
  {
    var g = (E) => {
      var T = Dh(), P = d(T);
      N(() => R(P, a().label)), Q("click", T, () => {
        a().run(), s()();
      }), y(E, T);
    };
    G(k, (E) => {
      a() && E(g);
    });
  }
  var w = v(k, 2);
  {
    var C = (E) => {
      var T = zh();
      Q("click", T, () => s()()), y(E, T);
    };
    G(w, (E) => {
      r() && E(C);
    });
  }
  hn(u, (E) => pn?.(E)), N(() => {
    f = Ie(u, 1, "glass foot toast svelte-1q6vvua", null, f, { error: r() }), R(m, t.text);
  }), Dt("pointerenter", u, i), Dt("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), zr(1, u, () => ko, () => ({ duration: 180 })), zr(2, u, () => ko, () => ({ duration: 120 })), y(e, u), pt();
}
wt(["focusin", "focusout", "click"]);
var Bh = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"> </button>'), Hh = /* @__PURE__ */ M('<span class="twisty leaf svelte-pucy57">·</span>'), Uh = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Yh = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Wh = /* @__PURE__ */ M('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Kh = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Gh = /* @__PURE__ */ M('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Xh = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Vh = /* @__PURE__ */ M('<div class="tree svelte-pucy57"></div>');
function Jh(e, t) {
  ht(t, !0);
  let r = oe(t, "version", 3, 0), a = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), o = oe(t, "busy", 3, !1), l = /* @__PURE__ */ ne(vt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ne(vt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ne(vt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ne(vt(/* @__PURE__ */ new Set()));
  async function f(g) {
    b(c, new Set(n(c)).add(g), !0);
    const w = await t.onload(g), C = new Map(n(l)), E = new Set(n(u));
    w ? (C.set(g, w), E.delete(g)) : E.add(g), b(l, C, !0), b(u, E, !0), b(c, new Set([...n(c)].filter((T) => T !== g)), !0);
  }
  function p(g) {
    if (n(i).has(g)) {
      b(i, new Set([...n(i)].filter((w) => w !== g)), !0);
      return;
    }
    b(i, new Set(n(i)).add(g), !0), n(l).has(g) || f(g);
  }
  let _ = -1;
  Lt(() => {
    const g = r();
    if (g !== _) {
      _ = g, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const w of n(i)) f(w);
    }
  });
  const h = /* @__PURE__ */ B(() => {
    const g = [], w = (P, H, Y, ce, z, O) => {
      const $ = n(l).get(P), L = n(i).has(P);
      if (g.push({
        key: P,
        name: H,
        depth: Y,
        paths: ce,
        bytes: z,
        deeper: O,
        expanded: L,
        here: $?.here ?? null,
        truncated: !!$?.truncated,
        loading: n(c).has(P),
        failed: n(u).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ds(a(), P)
      }), !(!L || !$))
        for (const F of $.children)
          w(F.path, F.name, Y + 1, F.paths, F.bytes, F.deeper);
    }, C = n(l).get(t.root), E = C ? C.children.reduce((P, H) => P + H.paths, 0) + C.here.paths : 0, T = C ? C.children.reduce((P, H) => P + H.bytes, 0) + C.here.bytes : 0;
    return w(t.root, t.root, 0, E, T, !0), g;
  }), m = 8;
  var k = Vh();
  at(k, 21, () => n(h), (g) => g.key, (g, w) => {
    var C = Xh(), E = De(C);
    let T;
    var P = d(E);
    let H;
    var Y = v(P, 2);
    {
      var ce = (X) => {
        var re = Bh(), de = d(re);
        N(() => {
          Me(re, "aria-expanded", n(w).expanded), Me(re, "aria-label", `${n(w).expanded ? "collapse" : "expand"} ${n(w).name ?? ""}`), Me(re, "title", n(w).expanded ? "collapse" : "expand"), R(de, n(w).loading ? "·" : n(w).expanded ? "▾" : "▸");
        }), Q("click", re, () => p(n(w).key)), y(X, re);
      }, z = (X) => {
        var re = Hh();
        y(X, re);
      };
      G(Y, (X) => {
        n(w).deeper ? X(ce) : X(z, -1);
      });
    }
    var O = v(Y, 2);
    {
      var $ = (X) => {
        var re = Uh(), de = d(re);
        N(() => R(de, n(w).key)), y(X, re);
      }, L = (X) => {
        var re = Yh(), de = d(re);
        N(() => {
          Me(re, "title", `Show every kept file under ${n(w).key ?? ""}`), R(de, n(w).name);
        }), Q("click", re, () => t.onpick(n(w))), y(X, re);
      };
      G(O, (X) => {
        n(w).depth === 0 ? X($) : X(L, -1);
      });
    }
    var F = v(O, 2), W = d(F), te = v(F, 2), K = d(te), se = v(te, 2), _e = v(E, 2);
    {
      var ve = (X) => {
        var re = Wh();
        let de;
        N((q) => de = Ot(re, "", de, q), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(X, re);
      }, fe = (X) => {
        var re = Kh();
        let de;
        var q = d(re);
        N(
          (le, Ee, Ae) => {
            de = Ot(re, "", de, le), R(q, `${Ee ?? ""} directly here · ${Ae ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
            }),
            () => Ue(n(w).here.paths),
            () => Kt(n(w).here.bytes)
          ]
        ), y(X, re);
      };
      G(_e, (X) => {
        n(w).expanded && n(w).failed ? X(ve) : n(w).expanded && n(w).here && n(w).here.paths > 0 && X(fe, 1);
      });
    }
    var U = v(_e, 2);
    {
      var I = (X) => {
        var re = Gh();
        let de;
        N((q) => de = Ot(re, "", de, q), [
          () => ({
            "padding-left": `${Math.min(n(w).depth, m) * 11 + 18}px`
          })
        ]), y(X, re);
      };
      G(U, (X) => {
        n(w).truncated && X(I);
      });
    }
    N(
      (X, re, de) => {
        T = Ie(E, 1, "row svelte-pucy57", null, T, {
          picked: s() === n(w).key,
          gone: n(w).excluded
        }), H = Ot(P, "", H, X), R(W, re), R(K, de), se.disabled = o() || n(w).excluded || n(w).depth === 0, Me(se, "title", n(w).depth === 0 ? "The library root is not excludable from here." : n(w).excluded ? "already excluded" : `Exclude everything under ${n(w).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(w).depth, m) * 11}px` }),
        () => Ue(n(w).paths),
        () => Kt(n(w).bytes)
      ]
    ), Q("click", se, () => t.onexclude(n(w))), y(g, C);
  }), y(e, k), pt();
}
wt(["click"]);
var Qh = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Zh = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), $h = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), ep = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), tp = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), np = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), rp = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), ap = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function sp(e, t) {
  ht(t, !0);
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
        ["headerSide", "Sides", 0, (L) => Math.floor(L / 2), 1],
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
  let i = /* @__PURE__ */ ne(vt(Cu())), c = /* @__PURE__ */ ne(!0), u = /* @__PURE__ */ ne(!1), f = /* @__PURE__ */ ne(vt(Xl())), p = /* @__PURE__ */ ne(vt(window.innerWidth));
  const _ = (L) => n(f) === "light" ? L.light : L.dark, h = (L) => L in or ? or : Hn, m = (L) => `rgba(${L.r}, ${L.g}, ${L.b}, ${L.a})`, k = /* @__PURE__ */ B(() => JSON.stringify(n(i), null, 2));
  on(() => {
    const L = localStorage.getItem(r);
    if (L)
      try {
        b(i, Xa(JSON.parse(L)), !0);
        return;
      } catch {
      }
    Fs();
  });
  function g(L) {
    b(i, Xa({ ...n(i), ...L }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function w(L) {
    b(i, Xa(L), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function C(L) {
    g({ [L]: h(L)[L] });
  }
  function E() {
    b(f, Vl(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(k)), b(u, !0);
  }
  var P = ap();
  let H;
  var Y = d(P), ce = v(d(Y), 4), z = d(ce), O = v(Y, 2);
  {
    var $ = (L) => {
      var F = rp();
      {
        const je = (Ke, Re = Rn, Ce = Rn, Fe = Rn) => {
          var qe = Qh();
          let $e;
          N(() => {
            $e = Ie(qe, 1, "undo svelte-1hh0fwb", null, $e, { idle: !Ce() }), Me(qe, "aria-label", `Reset ${Re() ?? ""}`);
          }), Q("click", qe, function(...et) {
            Fe()?.apply(this, et);
          }), y(Ke, qe);
        };
        var W = v(d(F), 2);
        at(W, 17, () => a, Pn, (Ke, Re) => {
          var Ce = $h(), Fe = d(Ce), qe = d(Fe), $e = v(Fe, 2), et = d($e), rt = v($e, 2);
          at(rt, 17, () => n(Re).rows, Pn, (tt, lt) => {
            var it = /* @__PURE__ */ B(() => Cr(n(lt), 5));
            let yt = () => n(it)[0], ut = () => n(it)[1], Rt = () => n(it)[2], xt = () => n(it)[3], Ht = () => n(it)[4];
            const mt = /* @__PURE__ */ B(() => n(i)[yt()] !== h(yt())[yt()]), Pt = /* @__PURE__ */ B(() => typeof xt() == "function" ? xt()(n(p)) : xt());
            var Ct = Zh();
            let dt;
            var D = d(Ct), A = d(D), ee = v(D, 2), we = v(ee, 2), xe = v(we, 2);
            je(xe, ut, () => n(mt), () => () => C(yt())), N(() => {
              dt = Ie(Ct, 1, "row svelte-1hh0fwb", null, dt, { moved: n(mt) }), R(A, ut()), Me(ee, "min", Rt()), Me(ee, "max", n(Pt)), Me(ee, "step", Ht()), Me(ee, "aria-label", ut()), Er(ee, n(i)[yt()]), Me(we, "min", Rt()), Me(we, "max", n(Pt)), Me(we, "step", Ht()), Me(we, "aria-label", `${ut() ?? ""} value`), Er(we, n(i)[yt()]);
            }), Q("input", ee, (Oe) => g({ [yt()]: Number(Oe.currentTarget.value) })), Q("input", we, (Oe) => g({ [yt()]: Number(Oe.currentTarget.value) })), y(tt, Ct);
          }), N(() => {
            R(qe, n(Re).title), R(et, n(Re).note);
          }), y(Ke, Ce);
        });
        var te = v(W, 2), K = d(te), se = v(te, 2), _e = d(se), ve = v(se, 2);
        at(ve, 17, () => Pu, Pn, (Ke, Re) => {
          const Ce = /* @__PURE__ */ B(() => _(n(Re))), Fe = /* @__PURE__ */ B(() => n(i)[n(Ce)]), qe = /* @__PURE__ */ B(() => n(Re).base[n(Ce)]);
          var $e = tp(), et = d($e), rt = d(et), tt = v(rt), lt = d(tt), it = v(et, 2), yt = d(it), ut = v(it, 2);
          at(ut, 17, () => o, Pn, (mt, Pt) => {
            var Ct = /* @__PURE__ */ B(() => Cr(n(Pt), 3));
            let dt = () => n(Ct)[0], D = () => n(Ct)[1], A = () => n(Ct)[2];
            const ee = /* @__PURE__ */ B(() => n(Fe)[dt()] !== n(qe)[dt()]);
            var we = ep();
            let xe;
            var Oe = d(we), Se = d(Oe), V = v(Oe, 2), ie = v(V, 2), ye = v(ie, 2);
            je(ye, D, () => n(ee), () => () => g({
              [n(Ce)]: { ...n(Fe), [dt()]: n(qe)[dt()] }
            })), N(() => {
              xe = Ie(we, 1, "row svelte-1hh0fwb", null, xe, { moved: n(ee) }), R(Se, D()), Me(V, "max", A()), Me(V, "step", A() === 1 ? 0.01 : 1), Me(V, "aria-label", `${n(f) ?? ""} ${s[n(Re).dark].title ?? ""} ${D() ?? ""}`), Er(V, n(Fe)[dt()]), Me(ie, "max", A()), Me(ie, "step", A() === 1 ? 0.01 : 1), Me(ie, "aria-label", `${n(f) ?? ""} ${s[n(Re).dark].title ?? ""} ${D() ?? ""} value`), Er(ie, n(Fe)[dt()]);
            }), Q("input", V, (Le) => g({
              [n(Ce)]: {
                ...n(Fe),
                [dt()]: Number(Le.currentTarget.value)
              }
            })), Q("input", ie, (Le) => g({
              [n(Ce)]: {
                ...n(Fe),
                [dt()]: Number(Le.currentTarget.value)
              }
            })), y(mt, we);
          });
          var Rt = v(ut, 2);
          let xt;
          var Ht = d(Rt);
          N(
            (mt, Pt) => {
              R(rt, `${s[n(Re).dark].title ?? ""} `), R(lt, n(f)), R(yt, s[n(Re).dark].note), xt = Ot(Rt, "", xt, mt), R(Ht, Pt);
            },
            [
              () => ({ background: m(n(Fe)) }),
              () => m(n(Fe))
            ]
          ), y(Ke, $e);
        });
        var fe = v(ve, 2), U = v(d(fe), 4);
        let Ve;
        var I = d(U), X = d(I), re = v(I, 2);
        je(re, () => "Blur at the edge", () => n(i).blurEdge !== or.blurEdge, () => () => C("blurEdge"));
        var de = v(fe, 2), q = v(d(de), 4);
        at(q, 21, () => l, Pn, (Ke, Re) => {
          var Ce = /* @__PURE__ */ B(() => Cr(n(Re), 2));
          let Fe = () => n(Ce)[0], qe = () => n(Ce)[1];
          var $e = np(), et = d($e), rt = d(et), tt = v(et);
          N(() => {
            R(rt, Fe()), R(tt, ` — ${qe() ?? ""}`);
          }), y(Ke, $e);
        });
        var le = v(de, 2), Ee = v(d(le), 4), Ae = d(Ee), pe = v(Ae, 2), ue = v(pe, 2), Te = d(ue), Ne = v(Ee, 2);
        N(() => {
          R(K, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), R(_e, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), Ve = Ie(U, 1, "row toggle svelte-1hh0fwb", null, Ve, { moved: n(i).blurEdge !== or.blurEdge }), vu(X, n(i).blurEdge), R(Te, n(u) ? "Copied" : "Copy"), Er(Ne, n(k));
        }), Q("click", se, E), Q("change", X, (Ke) => g({ blurEdge: Ke.currentTarget.checked })), Q("click", Ae, () => w(Hn)), Q("click", pe, () => w(or)), Q("click", ue, T);
      }
      y(L, F);
    };
    G(O, (L) => {
      n(c) && L($);
    });
  }
  N(() => {
    H = Ie(P, 1, "tuner svelte-1hh0fwb", null, H, { folded: !n(c) }), Me(ce, "title", n(c) ? "Fold away" : "Open"), R(z, n(c) ? "–" : "+");
  }), jl("innerWidth", (L) => b(p, L, !0)), Q("click", ce, () => b(c, !n(c))), y(e, P), pt();
}
wt(["click", "input", "change"]);
function rs(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var op = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), lp = /* @__PURE__ */ M('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), ip = /* @__PURE__ */ M('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), cp = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">loading…</div>'), up = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), dp = /* @__PURE__ */ M('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), fp = /* @__PURE__ */ M('<p class="blurb"> </p>'), vp = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), hp = /* @__PURE__ */ M('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), pp = /* @__PURE__ */ M('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), gp = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), _p = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), bp = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), mp = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), wp = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), yp = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!>  <div aria-live="polite"><!> <!></div>', 1);
function xp(e, t) {
  ht(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ ne("grid"), s = /* @__PURE__ */ ne(0), o = /* @__PURE__ */ ne(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ ne(vt([])), i = /* @__PURE__ */ ne(null), c = /* @__PURE__ */ ne(null), u = /* @__PURE__ */ ne(vt(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ ne(null), p = /* @__PURE__ */ ne(null), _ = /* @__PURE__ */ ne(null), h = /* @__PURE__ */ ne(null), m = /* @__PURE__ */ ne(!1), k = /* @__PURE__ */ ne(!1), g = /* @__PURE__ */ ne(!1), w = /* @__PURE__ */ ne(!1), C = /* @__PURE__ */ ne(vt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ ne(null), T = /* @__PURE__ */ ne(null), P = /* @__PURE__ */ ne(0), H = /* @__PURE__ */ ne(null), Y = /* @__PURE__ */ ne(vt({})), ce = /* @__PURE__ */ ne("newest"), z = /* @__PURE__ */ ne(vt(Tf())), O = /* @__PURE__ */ ne(null), $ = /* @__PURE__ */ ne(null), L = /* @__PURE__ */ ne(null), F = /* @__PURE__ */ ne(null), W = /* @__PURE__ */ ne(vt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const te = /* @__PURE__ */ B(() => n(L) ? n(F) : n($)), K = /* @__PURE__ */ B(() => n(L) ? n(W) : n(C));
  let se = /* @__PURE__ */ ne(null), _e = /* @__PURE__ */ ne(!1), ve = /* @__PURE__ */ ne(vt([])), fe = /* @__PURE__ */ ne(null), U = null;
  const I = /* @__PURE__ */ B(() => Ao[n(s)]), X = /* @__PURE__ */ B(() => n(I).table !== !1), re = /* @__PURE__ */ B(() => n(X) || n(I).tree === !0), de = /* @__PURE__ */ B(() => n(I).sheet !== !1 && (n(c) !== null || !n(re))), q = /* @__PURE__ */ B(() => ({
    sort: n(ce),
    ...Co(n(z)),
    ...Object.fromEntries(Object.entries(n(Y)).filter(([, x]) => x.length > 0))
  })), le = /* @__PURE__ */ B(() => n(Y).kind?.length ? { kind: n(Y).kind } : {}), Ee = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(L)?.day,
    ...Co(n(z)),
    ...n(le)
  })), Ae = /* @__PURE__ */ B(() => n(z).on ? n(z).look : "plain"), pe = /* @__PURE__ */ B(() => n(ve).map((x) => x.key)), ue = /* @__PURE__ */ B(() => Zv(n(ve))), Te = /* @__PURE__ */ B(() => ti(n(z)));
  Lt(() => {
    n(Te), Qt(() => {
      b(ve, [], !0), n(
        T
        // it would bring back stacks that are gone
      )?.undo && b(T, null);
    });
  }), Lt(() => {
    n(q), Qt(() => {
      b(fe, null);
    });
  });
  const Ne = /* @__PURE__ */ B(() => n(a) === "grid" ? `grid:${JSON.stringify(n(q))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), je = /* @__PURE__ */ B(() => n(I).rule === !1 || n(u).size === 0 ? [] : n(l).filter((x) => n(u).has(x.key)).map((x) => n(I).toRule(x, n(o))).filter((x) => x && Zl(n(p)?.rules ?? [], x) !== "exclude")), Ve = /* @__PURE__ */ B(() => (n(p)?.rules ?? []).filter((x) => x.decision === "exclude" && x.term?.column === "dir_under").map((x) => String(x.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ke = mu();
  function Re(x, J = null) {
    const { text: he, again: ct } = rv(x), ft = new Set(n(E)?.retries);
    J && ct && ft.add(J), b(E, { text: he, retries: ft }, !0);
  }
  function Ce() {
    const { retries: x } = n(E);
    b(E, null);
    for (const J of x) J();
  }
  async function Fe(x, J = null) {
    try {
      return n(E)?.retries.size || b(E, null), await x();
    } catch (he) {
      return Re(he, J), null;
    }
  }
  function qe(x, { undo: J = null } = {}) {
    b(T, { text: x, undo: J }, !0);
  }
  const $e = () => n(te)?.refresh();
  async function et(x) {
    const J = await x;
    return n(E)?.retries.has($e) && b(E, null), J;
  }
  function rt({ error: x, ...J }) {
    return x && Re(x, $e), J;
  }
  const tt = wu(
    () => {
      b(k, !0), Fe(async () => {
        const x = n(c)?.at === "end" || n(c)?.at === void 0 ? void 0 : 0, { stale: J, value: he } = await Ke(() => Et.counts(n(c), x));
        J || b(p, he, !0);
      }).finally(() => {
        b(k, !1);
      });
    },
    220
  );
  async function lt() {
    b(_, "loading");
    const x = await Fe(() => Et.files());
    b(_, x, !0), b(m, !1), b(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function it(x = !1) {
    if (n(a) !== "triage" || !n(X)) {
      b(l, [], !0);
      return;
    }
    b(w, !0);
    const J = n(I).name === "source_folder" && n(o) ? { root: n(o) } : {};
    x && (J.live = "1");
    const he = await Fe(() => Et.screen(n(I).name, J));
    b(l, he?.rows ?? [], !0), b(w, !1);
  }
  let yt = !1;
  Lt(() => {
    n(s), n(a), Qt(() => {
      b(i, null), b(c, null), b(o, null), mt(), n(a) === "triage" && (it(), tt.now(), yt || (yt = !0, lt()));
    });
  }), Lt(() => {
    n(o), Qt(() => {
      n(a) === "triage" && (mt(), it());
    });
  });
  async function ut() {
    await Fe(
      async () => {
        b(H, await Et.facets(), !0);
      },
      ut
    );
  }
  on(ut), Lt(() => {
    if (!n(H)) return;
    const x = n(H).stacking?.levels ?? [];
    Qt(() => {
      const J = Mf(n(z), x);
      J !== n(z) && b(z, Po(J), !0);
    });
  });
  function Rt(x, J) {
    b(Y, { ...n(Y), [x]: J }, !0);
  }
  function xt(x) {
    if (n(I).sheet !== !1) {
      if (n(I).drill && !n(o)) {
        b(i, x.key, !0), b(
          c,
          {
            ...n(I).toRule(x, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, x.key, !0);
        return;
      }
      b(i, x.key, !0), b(
        c,
        {
          ...n(I).toRule(x, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), tt();
    }
  }
  function Ht(x, J, he) {
    const ct = new Set(n(u)), ft = !ct.has(x.key), Wt = he && n(f) !== null ? n(l).findIndex((bt) => bt.key === n(f)) : -1, [rn, Tt] = Wt < 0 ? [J, J] : Wt < J ? [Wt, J] : [J, Wt];
    for (let bt = rn; bt <= Tt; bt++)
      ft ? ct.add(n(l)[bt].key) : ct.delete(n(l)[bt].key);
    b(u, ct, !0), b(f, x.key, !0);
  }
  function mt() {
    b(u, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function Pt(x) {
    b(c, x, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), tt();
  }
  function Ct(x = !1) {
    b(c, null), b(i, null), x && b(o, null), tt.now();
  }
  async function dt() {
    b(
      m,
      !0
      // the distinct-content number now says so on its face
    ), Pc(P), await it(), tt.now();
  }
  async function D() {
    if (!n(c)) return;
    b(g, !0);
    const x = n(c).at === "end" ? void 0 : 0, J = await Fe(() => Et.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(I).id} ${n(I).title}`
      },
      x
    ));
    b(g, !1), J && (b(c, null), b(i, null), await dt());
  }
  async function A() {
    const x = n(je);
    if (!x.length) {
      mt();
      return;
    }
    b(g, !0);
    for (const J of x)
      if (!await Fe(() => Et.addRule({
        column: J.column,
        op: J.op,
        value: J.value,
        decision: "exclude",
        note: `screen ${n(I).id} ${n(I).title}`
      }))) break;
    b(g, !1), mt(), b(c, null), b(i, null), await dt();
  }
  async function ee(x) {
    if (!x || Ds(n(Ve), x)) return;
    b(g, !0);
    const J = await Fe(() => Et.addRule({
      column: "dir_under",
      op: "=",
      value: x,
      decision: "exclude",
      note: `screen ${n(I).id} ${n(I).title}`
    }));
    b(g, !1), J && await dt();
  }
  const we = (x) => ee(Ql(x.p ?? "")), xe = (x) => ee(x.key);
  async function Oe(x) {
    b(g, !0), await Fe(() => Et.deleteRule(x.id)), b(g, !1), await dt();
  }
  async function Se(x, J) {
    b(g, !0), await Fe(() => Et.moveRule(x.id, J)), b(g, !1), await dt();
  }
  async function V() {
    await Fe(async () => {
      b(H, await Et.facets(), !0);
    });
  }
  async function ie(x, J) {
    const he = await Fe(() => Et.override(x.s, J));
    return he ? (b(m, !0), tt(), he.decision) : x.o ?? null;
  }
  async function ye(x) {
    if (n(a) !== "grid") return Et.page(n(c), x);
    const J = n(Ne), he = x ? 1e3 : 200, ct = await et(Et.photos({ limit: he, ...n(q), ...x || {} }));
    return n(ve).length && J === n(Ne) && b(ve, Jv(n(ve), ct.photos.map(Qr)), !0), ct;
  }
  const Le = (x) => x.m ?? [{ id: x.id, s: x.s, w: x.w, h: x.h }];
  function ke(x, J, he, ct = !1) {
    if (n(a) === "grid") {
      if (n(_e) && !n(L)) {
        if (ct && n(fe) !== null) {
          const ft = n($)?.itemsBetween(n(fe), he) ?? [];
          b(ve, jo(n(ve), ft.map(Qr), !Pe(x)), !0);
        } else
          b(ve, Io(n(ve), Qr(x)), !0);
        b(fe, he, !0);
        return;
      }
      ge(x, J, he);
      return;
    }
    Fe(() => Et.revealOrigin(x.id));
  }
  function ge(x, J, he) {
    b(
      O,
      {
        name: x.k ?? null,
        frames: Le(x),
        cover: x.id,
        origin: J && Eh(J),
        prints: J ? Th(J) : /* @__PURE__ */ new Map(),
        at: he,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether this is the same stack redrawn, which has already arrived.
        still: !1
      },
      !0
    );
  }
  const Pe = (x) => n(ve).some((J) => J.key === Hs(x));
  function nt(x, J) {
    U = {
      from: n(ve),
      adding: x === null || !Pe(x)
    }, J !== null && b(fe, J, !0);
  }
  function Je(x) {
    b(ve, jo(U.from, x.map(Qr), U.adding), !0);
  }
  function st() {
    U = null;
  }
  function Be() {
    b(ve, [], !0), b(fe, null);
  }
  function Ge() {
    const x = n(ve);
    Be(), !(x.length < 2) && qe("Selection cleared", {
      undo: () => {
        b(_e, !0), b(ve, x, !0);
      }
    });
  }
  function ot(x, J) {
    b(_e, !0), b(ve, Io(n(ve), Qr(x)), !0), b(fe, J, !0);
  }
  const kt = /* @__PURE__ */ B(() => n(O) !== null && rs(n(O).at, -1, n(K).count, n(K).exhausted) !== null), Qe = /* @__PURE__ */ B(() => n(O) !== null && rs(n(O).at, 1, n(K).count, n(K).exhausted) !== null), We = 120;
  let gt = !1, S = 0;
  async function j(x, J = !1) {
    const he = performance.now();
    if (!n(O) || gt || J && he - S < We) return;
    const ct = rs(n(O).at, x, n(K).count, n(K).exhausted);
    if (ct !== null) {
      S = he, gt = !0;
      try {
        const ft = await n(te)?.walkTo(ct);
        if (!ft || !n(O)) return;
        ge(ft.item, ft.tile, ct);
      } finally {
        gt = !1;
      }
    }
  }
  async function Z() {
    const x = n(O)?.at ?? null;
    b(O, null), await Ra(), x !== null && n(te)?.focusTile(x);
  }
  function ae(x) {
    Fe(() => Et.revealPhoto(x.id));
  }
  let be = /* @__PURE__ */ ne(!1);
  async function me(x) {
    if (n(be)) return !1;
    b(be, !0);
    try {
      return await Fe(async () => (await Et.fixStack(x), !0)) ? (n(
        L
        // hidden, so it waits until it is shown
      ) && n($)?.refresh(), await n(te)?.refresh(), !0) : !1;
    } finally {
      b(be, !1);
    }
  }
  async function ze(x, J) {
    const { frames: he, cover: ct, taken: ft } = n(O), Wt = x === "cover" ? sv(he, J) : x === "remove" ? ov(J) : lv(he, ft);
    if (!await me(Wt) || (qe(x === "reset" && he.length === 1 ? "Put back in its stack" : _t[x]), !n(O))) return;
    const rn = x === "remove" ? he.filter((zt) => zt.id !== J.id) : he, Tt = x === "cover" ? J : rn.find((zt) => zt.id === ct) ?? rn[0], bt = await n(te)?.indexOf(Tt.id) ?? -1;
    if (!n(O)) return;
    if (bt < 0) {
      b(O, null);
      return;
    }
    const { item: $t, tile: Tn } = n(te).tileAt(bt);
    ge($t, Tn, bt), n(O).still = !0, n(O).taken = x === "remove" ? [...ft, J.s] : x === "reset" ? [] : ft;
  }
  const _t = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Ut() {
    const [x] = n(ve)[0].ids, { photos: J } = n(ue);
    if (!await me(av(n(ve)))) return;
    Be(), qe(`Stacked ${Ue(J)} photos`);
    const he = await n($)?.indexOf(x) ?? -1;
    he >= 0 && n($).flash(he);
  }
  function Yt(x, J, he, ct, ft) {
    b(se, { item: x, tile: J, at: he, x: ct, y: ft }, !0);
  }
  function Fn({ item: x, tile: J, at: he }) {
    return [
      {
        label: x.m?.length > 1 ? "Open stack" : "Open",
        run: () => ge(x, J, he)
      },
      ...n(L) ? [] : [{ label: "Same day", run: () => Nt(x.id, he) }],
      { label: "Show in folder", run: () => ae(x) },
      ...n(L) ? [] : [
        {
          label: Pe(x) ? "Deselect" : "Select",
          run: () => ot(x, he)
        }
      ]
    ];
  }
  const Ur = (x) => Et.day({ photo: x, ...n(le) }).catch(() => null), Yr = (x) => location.pathname + (x ? `?day=${x}` : "");
  async function Wr(x, J) {
    const he = await Fe(() => Et.day({ ...x, ...n(le) }), J);
    return he && !he.day && qe("That photo has no date, so it is not in any day"), he?.day ? he : null;
  }
  let Ze = null;
  async function Nt(x, J) {
    const he = await Wr({ photo: x }, () => Nt(x, J));
    !he || n(L) || (b(O, null), Ze = J, history.pushState({ photo: x, entered: !0 }, "", Yr(he.day)), b(L, { ...he, photo: x }, !0));
  }
  async function Kr(x) {
    const J = await Wr({ day: x }, () => Kr(x));
    !J || !n(L) || (history.replaceState({ ...history.state, photo: null }, "", Yr(J.day)), b(L, { ...J, photo: null }, !0));
  }
  function _r() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), Us();
  }
  async function Us() {
    b(O, null), b(se, null), n(L) && (b(L, null), await Ra(), Ze !== null && n($)?.flash(Ze), Ze = null);
  }
  async function ja() {
    const x = new URLSearchParams(location.search).get("day"), J = x ? await Wr({ day: x }, ja) : null;
    if (!J) {
      Us();
      return;
    }
    b(O, null), b(se, null), b(L, { ...J, photo: history.state?.photo ?? null }, !0);
  }
  on(ja), Lt(() => {
    const x = n(L)?.photo, J = n(F);
    !x || !J || Qt(async () => {
      const he = await J.indexOf(x);
      he < 0 || n(L)?.photo !== x || (await J.walkTo(he), J.flash(he));
    });
  });
  const ni = (x) => et(Et.photos({ limit: 500, ...n(Ee), ...x || {} }));
  async function ri() {
    const { photos: x } = n(ue);
    try {
      await navigator.clipboard.writeText(eh(
        {
          stacking: n(z),
          sort: n(ce),
          filters: n(Y)
        },
        n(ve)
      )), qe(`Copied the ${x === 1 ? "id" : "ids"} of ${Ue(x)} ${x === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        E,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ai(x) {
    x.key !== "Escape" || n(a) !== "grid" || n(O) || n(se) || document.querySelector(".popover") || (n(L) ? _r() : n(ve).length ? Ge() : b(_e, !1));
  }
  Lt(() => {
    document.title = n(L) ? `${Lr(n(L).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ys = yp();
  Dt("popstate", Xt, ja), Dt("keydown", Xt, ai, !0);
  var Ws = De(Ys);
  {
    var si = (x) => {
      {
        let J = /* @__PURE__ */ B(() => n(z).on && n(ve).length > 1 ? Ut : null);
        ev(x, {
          get facets() {
            return n(H);
          },
          get filters() {
            return n(Y);
          },
          get sort() {
            return n(ce);
          },
          get stacking() {
            return n(z);
          },
          get total() {
            return n(K).total;
          },
          get tiles() {
            return n(K).tiles;
          },
          get stacked() {
            return n(K).stacked;
          },
          get loading() {
            return n(K).loading;
          },
          get day() {
            return n(L);
          },
          onday: Kr,
          onleaveday: _r,
          get selecting() {
            return n(_e);
          },
          get selectedTally() {
            return n(ue);
          },
          onfilter: Rt,
          onsort: (he) => b(ce, he, !0),
          onstack: (he) => b(z, Po(he), !0),
          onclear: () => b(Y, {}, !0),
          onselecting: (he) => {
            b(_e, he, !0), he || Ge();
          },
          oncopy: ri,
          get onstackthese() {
            return n(J);
          },
          get fixing() {
            return n(be);
          },
          ondeselect: Ge,
          ontriage: () => b(a, "triage")
        });
      }
    };
    G(Ws, (x) => {
      n(a) === "grid" && x(si);
    });
  }
  var Ks = v(Ws, 2);
  {
    var oi = (x) => {
      sp(x, {});
    };
    G(Ks, (x) => {
      r && x(oi);
    });
  }
  var Fa = v(Ks, 2);
  let Gs;
  var Xs = d(Fa);
  {
    var li = (x) => {
      var J = dp(), he = d(J), ct = d(he), ft = v(he, 2);
      at(ft, 21, () => Ao, Pn, (zt, bn, Gn) => {
        var Xn = op();
        let br;
        var mr = d(Xn), St = d(mr), en = v(mr, 1, !0);
        N(() => {
          br = Ie(Xn, 1, "nav svelte-1n46o8q", null, br, { on: Gn === n(s) }), R(St, n(bn).id), R(en, n(bn).title);
        }), Q("click", Xn, () => b(s, Gn, !0)), y(zt, Xn);
      });
      var Wt = v(ft, 2);
      {
        var rn = (zt) => {
          var bn = up(), Gn = De(bn), Xn = d(Gn);
          {
            var br = (Gt) => {
              var Jt = lp(), wr = De(Jt), Gr = /* @__PURE__ */ B(() => Ct.bind(null, !0)), za = v(wr, 2), qa = d(za);
              N(() => R(qa, `inside ${n(o) ?? ""}`)), Q("click", wr, function(...Ba) {
                n(Gr)?.apply(this, Ba);
              }), y(Gt, Jt);
            }, mr = (Gt) => {
              var Jt = ip(), wr = d(Jt);
              N(() => R(wr, n(I).relive)), Q("click", Jt, () => it(!0)), y(Gt, Jt);
            };
            G(Xn, (Gt) => {
              n(I).drill && n(o) ? Gt(br) : n(I).relive && Gt(mr, 1);
            });
          }
          var St = v(Gn, 2);
          {
            var en = (Gt) => {
              var Jt = cp();
              y(Gt, Jt);
            };
            G(St, (Gt) => {
              n(w) && Gt(en);
            });
          }
          var Vn = v(St, 2);
          {
            let Gt = /* @__PURE__ */ B(() => n(p)?.rules ?? []);
            jh(Vn, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(I);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Gt);
              },
              get picked() {
                return n(i);
              },
              onpick: xt,
              oncheck: Ht
            });
          }
          y(zt, bn);
        };
        G(Wt, (zt) => {
          n(X) && zt(rn);
        });
      }
      var Tt = v(Wt, 2);
      {
        var bt = (zt) => {
          Jh(zt, {
            get root() {
              return qr;
            },
            get version() {
              return n(P);
            },
            get excludedDirs() {
              return n(Ve);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(g);
            },
            onload: (bn) => Fe(() => Et.tree(bn)),
            onpick: xt,
            onexclude: xe
          });
        };
        G(Tt, (zt) => {
          n(I).tree && zt(bt);
        });
      }
      var $t = v(Tt, 2);
      {
        let zt = /* @__PURE__ */ B(() => n(p)?.rules ?? []), bn = /* @__PURE__ */ B(() => n(p)?.unmatched ?? null);
        Vv($t, {
          get rules() {
            return n(zt);
          },
          get unmatched() {
            return n(bn);
          },
          get busy() {
            return n(g);
          },
          ondelete: Oe,
          onmove: Se
        });
      }
      var Tn = v($t, 2);
      Dv(Tn, { oncomplete: V }), Q("click", ct, () => b(a, "grid")), y(x, J);
    };
    G(Xs, (x) => {
      n(a) === "triage" && x(li);
    });
  }
  var ii = v(Xs, 2), Vs = d(ii);
  {
    var ci = (x) => {
      var J = gp(), he = De(J), ct = d(he), ft = v(he, 2), Wt = d(ft), rn = v(ft, 2);
      {
        var Tt = (St) => {
          var en = fp(), Vn = d(en);
          N(() => R(Vn, n(I).note)), y(St, en);
        };
        G(rn, (St) => {
          n(I).note && St(Tt);
        });
      }
      var bt = v(rn, 2);
      {
        var $t = (St) => {
          Av(St, {
            get screen() {
              return n(I);
            }
          });
        };
        G(bt, (St) => {
          n(I).name === "dimensions" && St($t);
        });
      }
      var Tn = v(bt, 2);
      vf(Tn, {
        get counts() {
          return n(p);
        },
        get files() {
          return n(_);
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
          return n(k);
        },
        onfiles: lt
      });
      var zt = v(Tn, 2);
      {
        var bn = (St) => {
          var en = vp(), Vn = d(en), Gt = d(Vn), Jt = v(Vn, 2), wr = d(Jt), Gr = v(Jt, 2), za = v(Gr, 2), qa = d(za);
          {
            var Ba = (Jn) => {
              var yr = On("already excluded — nothing left to write");
              y(Jn, yr);
            }, mi = (Jn) => {
              var yr = On();
              N((wi) => R(yr, `one exclude rule each, at the end of the order${wi ?? ""}`), [
                () => n(je).length < n(u).size ? ` · ${Ue(n(u).size - n(je).length)} already excluded, skipped` : ""
              ]), y(Jn, yr);
            };
            G(qa, (Jn) => {
              n(je).length ? Jn(mi, -1) : Jn(Ba);
            });
          }
          N(
            (Jn, yr) => {
              R(Gt, `${Jn ?? ""} ticked`), Jt.disabled = n(g) || !n(je).length, R(wr, yr), Gr.disabled = n(g);
            },
            [
              () => Ue(n(u).size),
              () => n(g) ? "saving…" : `Exclude ${Ue(n(je).length)}`
            ]
          ), Q("click", Jt, A), Q("click", Gr, mt), y(St, en);
        };
        G(zt, (St) => {
          n(u).size && St(bn);
        });
      }
      var Gn = v(zt, 2);
      Yv(Gn, {
        get candidate() {
          return n(c);
        },
        get screen() {
          return n(I);
        },
        get saving() {
          return n(g);
        },
        onedit: Pt,
        onconfirm: D,
        onclear: Ct
      });
      var Xn = v(Gn, 2);
      {
        var br = (St) => {
          var en = hp(), Vn = d(en);
          N((Gt, Jt) => R(Vn, `${Gt ?? ""}${Jt ?? ""} loaded${n(C).exhausted ? " · all of them" : ""}${n(C).loading ? " · loading…" : ""} `), [
            () => Ue(n(C).count),
            () => n(C).total ? " of " + Ue(n(C).total) : ""
          ]), y(St, en);
        }, mr = (St) => {
          var en = pp();
          y(St, en);
        };
        G(Xn, (St) => {
          n(de) ? St(br) : n(I).sheet === !1 && St(mr, 1);
        });
      }
      N(() => {
        R(ct, `${n(I).id ?? ""} · ${n(I).title ?? ""}`), R(Wt, n(I).blurb);
      }), y(x, J);
    };
    G(Vs, (x) => {
      n(a) === "triage" && x(ci);
    });
  }
  var Js = v(Vs, 2);
  {
    var ui = (x) => {
      var J = Sn(), he = De(J);
      hs(he, () => n(a), (ct) => {
        {
          let ft = /* @__PURE__ */ B(() => n(a) === "grid" ? null : n(p)?.page_paths ?? null), Wt = /* @__PURE__ */ B(() => n(a) === "triage"), rn = /* @__PURE__ */ B(() => n(a) === "grid" && n(_e)), Tt = /* @__PURE__ */ B(() => n(a) === "grid" ? n(Ae) : "plain"), bt = /* @__PURE__ */ B(() => !n(L)), $t = /* @__PURE__ */ B(() => n(a) === "grid" ? Yt : null);
          In(
            Ko(ct, {
              get key() {
                return n(Ne);
              },
              fetchPage: ye,
              get total() {
                return n(ft);
              },
              get triage() {
                return n(Wt);
              },
              get excludedDirs() {
                return n(Ve);
              },
              get selecting() {
                return n(rn);
              },
              get selectedKeys() {
                return n(pe);
              },
              get look() {
                return n(Tt);
              },
              get active() {
                return n(bt);
              },
              get onMenu() {
                return n($t);
              },
              onActivate: ke,
              onOverride: ie,
              onExcludeFolder: we,
              onSweepStart: nt,
              onSweepMove: Je,
              onSweepEnd: st,
              onState: (Tn) => b(C, { ...n(C), ...rt(Tn) }, !0)
            }),
            (Tn) => b($, Tn, !0),
            () => n($)
          );
        }
      }), y(x, J);
    };
    G(Js, (x) => {
      (n(de) || n(a) === "grid") && x(ui);
    });
  }
  var Qs = v(Js, 2);
  {
    var di = (x) => {
      var J = wp(), he = d(J);
      {
        var ct = (Tt) => {
          var bt = _p(), $t = v(De(bt), 2);
          Q("click", $t, _r), y(Tt, bt);
        }, ft = (Tt) => {
          var bt = bp(), $t = v(De(bt), 2);
          Q("click", $t, () => b(Y, {}, !0)), y(Tt, bt);
        }, Wt = /* @__PURE__ */ B(() => Object.values(n(Y)).some((Tt) => Tt.length)), rn = (Tt) => {
          var bt = mp(), $t = v(De(bt), 2);
          Q("click", $t, () => location.assign("/add")), y(Tt, bt);
        };
        G(he, (Tt) => {
          n(L) ? Tt(ct) : n(Wt) ? Tt(ft, 1) : Tt(rn, -1);
        });
      }
      y(x, J);
    };
    G(Qs, (x) => {
      n(a) === "grid" && n(K).total === 0 && !n(K).loading && x(di);
    });
  }
  var fi = v(Qs, 2);
  {
    var vi = (x) => {
      {
        let J = /* @__PURE__ */ B(() => JSON.stringify(n(Ee)));
        In(
          Ko(x, {
            get key() {
              return n(J);
            },
            fetchPage: ni,
            get look() {
              return n(Ae);
            },
            onMenu: Yt,
            onActivate: ke,
            onState: (he) => b(W, { ...n(W), ...rt(he) }, !0)
          }),
          (he) => b(F, he, !0),
          () => n(F)
        );
      }
    };
    G(fi, (x) => {
      n(L) && x(vi);
    });
  }
  var Zs = v(Fa, 2);
  {
    var hi = (x) => {
      {
        let J = /* @__PURE__ */ B(() => n(L) ? null : (he) => Nt(he, n(O).at));
        xv(x, {
          get frames() {
            return n(O).frames;
          },
          get cover() {
            return n(O).cover;
          },
          get origin() {
            return n(O).origin;
          },
          get prints() {
            return n(O).prints;
          },
          get name() {
            return n(O).name;
          },
          get still() {
            return n(O).still;
          },
          get fixing() {
            return n(be);
          },
          onfix: ze,
          caption: Ur,
          get onsameday() {
            return n(J);
          },
          get back() {
            return n(kt);
          },
          get forward() {
            return n(Qe);
          },
          onstep: j,
          onreveal: ae,
          onclose: Z
        });
      }
    };
    G(Zs, (x) => {
      n(O) && x(hi);
    });
  }
  var $s = v(Zs, 2);
  {
    var pi = (x) => {
      {
        let J = /* @__PURE__ */ B(() => Fn(n(se)));
        ql(x, {
          get x() {
            return n(se).x;
          },
          get y() {
            return n(se).y;
          },
          get items() {
            return n(J);
          },
          onclose: () => b(se, null)
        });
      }
    };
    G($s, (x) => {
      n(se) && x(pi);
    });
  }
  var Da = v($s, 2);
  let eo;
  var to = d(Da);
  {
    var gi = (x) => {
      {
        let J = /* @__PURE__ */ B(() => n(E)?.text), he = /* @__PURE__ */ B(() => n(E)?.retries.size ? { label: "Try again", run: Ce } : null);
        Go(x, {
          error: !0,
          get text() {
            return n(J);
          },
          get action() {
            return n(he);
          },
          onclose: () => b(E, null)
        });
      }
    };
    G(to, (x) => {
      n(E) && x(gi);
    });
  }
  var _i = v(to, 2);
  {
    var bi = (x) => {
      var J = Sn(), he = De(J);
      hs(he, () => n(T), (ct) => {
        {
          let ft = /* @__PURE__ */ B(() => n(T)?.text), Wt = /* @__PURE__ */ B(() => n(T)?.undo ? { label: "Undo", run: n(T).undo } : null);
          Go(ct, {
            get text() {
              return n(ft);
            },
            get action() {
              return n(Wt);
            },
            onclose: () => b(T, null)
          });
        }
      }), y(x, J);
    };
    G(_i, (x) => {
      n(T) && x(bi);
    });
  }
  N(() => {
    Gs = Ie(Fa, 1, "shell", null, Gs, { bare: n(a) === "grid" }), eo = Ie(Da, 1, "status", null, eo, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(O) || n(_e) && !n(L))
    });
  }), Q("pointerdown", Da, (x) => x.stopPropagation()), y(e, Ys), pt();
}
wt(["click", "pointerdown"]);
rd();
Fs();
Vc(location.pathname === "/add" ? nf : xp, { target: document.getElementById("app") });
