var Ro = Array.isArray, Sc = Array.prototype.indexOf, ps = Array.prototype.includes, Ps = Array.from, Ec = Object.defineProperty, ha = Object.getOwnPropertyDescriptor, Mc = Object.getOwnPropertyDescriptors, Tc = Object.prototype, Ac = Array.prototype, ri = Object.getPrototypeOf, $o = Object.isExtensible;
function Rc(e) {
  return typeof e == "function";
}
const qt = () => {
};
function Pc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ai() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Cc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Xr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const un = 2, ga = 4, Cs = 8, si = 1 << 24, qn = 16, Yn = 32, Sr = 64, so = 128, Hn = 512, en = 1024, tn = 2048, nr = 4096, wn = 8192, Ln = 16384, na = 32768, oo = 1 << 25, Lr = 65536, gs = 1 << 17, Lc = 1 << 18, ka = 1 << 19, Oc = 1 << 20, dr = 1 << 25, $r = 65536, ms = 1 << 21, va = 1 << 22, Pr = 1 << 23, Vr = Symbol("$state"), zc = Symbol("legacy props"), Nc = Symbol(""), oi = Symbol("attributes"), lo = Symbol("class"), io = Symbol("style"), co = Symbol("text"), us = Symbol("form reset"), Xa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Ic = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Dc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Fc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function jc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Bc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function qc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Hc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Yc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Kc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Uc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Wc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Gc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Xc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Vc = 1, Zc = 2, li = 4, Jc = 8, Qc = 16, $c = 1, eu = 4, tu = 8, nu = 16, ru = 1, au = 2, su = 4, ii = 1, ou = 2, Qt = Symbol("uninitialized"), lu = "http://www.w3.org/1999/xhtml";
function iu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function cu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function uu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ci(e) {
  return e === this.v;
}
function du(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function ui(e) {
  return !du(e, this.v);
}
let hn = null;
function ma(e) {
  hn = e;
}
function xt(e, t = !1, r) {
  hn = {
    p: hn,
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
function kt(e) {
  var t = (
    /** @type {ComponentContext} */
    hn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Ri(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, hn = t.p, e ?? /** @type {T} */
  {};
}
function di() {
  return !0;
}
let Ur = [];
function fi() {
  var e = Ur;
  Ur = [], Pc(e);
}
function Jn(e) {
  if (Ur.length === 0 && !Ha) {
    var t = Ur;
    queueMicrotask(() => {
      t === Ur && fi();
    });
  }
  Ur.push(e);
}
function fu() {
  for (; Ur.length > 0; )
    fi();
}
function hi(e) {
  var t = ht;
  if (t === null)
    return gt.f |= Pr, e;
  if ((t.f & na) === 0 && (t.f & ga) === 0)
    throw e;
  Rr(e, t);
}
function Rr(e, t) {
  if (!(t !== null && (t.f & Ln) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & so) !== 0) {
        if ((t.f & na) === 0)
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
const hu = -7169;
function Wt(e, t) {
  e.f = e.f & hu | t;
}
function Po(e) {
  (e.f & Hn) !== 0 || e.deps === null ? Wt(e, en) : Wt(e, nr);
}
function vi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & un) === 0 || (t.f & $r) === 0 || (t.f ^= $r, vi(
        /** @type {Derived} */
        t.deps
      ));
}
function pi(e, t, r) {
  (e.f & tn) !== 0 ? t.add(e) : (e.f & nr) !== 0 && r.add(e), vi(e.deps), Wt(e, en);
}
let as = !1;
function vu(e) {
  var t = as;
  try {
    return as = !1, [e(), as];
  } finally {
    as = t;
  }
}
function gi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Jn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let el = !1;
function pu() {
  el || (el = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[us]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function gu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Za(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function vr(e) {
  var t = gt, r = ht;
  Kn(null), hr(null);
  try {
    return e();
  } finally {
    Kn(t), hr(r);
  }
}
function mu(e, t, r, a = r) {
  e.addEventListener(t, () => vr(r));
  const s = (
    /** @type {any} */
    e[us]
  );
  s ? e[us] = () => {
    s(), a(!0);
  } : e[us] = () => a(!0), pu();
}
function bu(e) {
  let t = 0, r = ea(0), a;
  return () => {
    No() && (n(r), Ls(() => (t === 0 && (a = $t(() => e(() => Ya(r)))), t += 1, () => {
      Jn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Ya(r));
      });
    })));
  };
}
var _u = Lr | ka;
function wu(e, t, r, a) {
  new yu(e, t, r, a);
}
class yu {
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
  #b = bu(() => (this.#d = ea(this.#p), () => {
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
      l.b = this, l.f |= so, a(o);
    }, this.parent = /** @type {Effect} */
    ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ja(() => {
      this.#h();
    }, _u);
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
    Jn(s), r && (this.#i = Bn(() => {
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
        uu();
        return;
      }
      r = !0, a && Xc(), this.#i !== null && Jr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Rr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Bn(() => t(this.#e)), Jn(() => {
      var r = this.#s = document.createDocumentFragment(), a = kr();
      r.append(a), this.#o = this.#v(() => Bn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Jr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        dt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Do(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Bn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          dt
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
    pi(t, this.#f, this.#g);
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
    var r = ht, a = gt, s = hn;
    hr(this.#a), Kn(this.#a), ma(this.#a.ctx);
    try {
      return Or.ensure(), t();
    } catch (o) {
      return hi(o), null;
    } finally {
      hr(r), Kn(a), ma(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Jr(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
      this.#u = !1, this.#d && ba(this.#d, this.#p);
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
    dt?.is_fork ? (this.#o && dt.skip_effect(this.#o), this.#n && dt.skip_effect(this.#n), this.#i && dt.skip_effect(this.#i), dt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Mn(this.#o), this.#o = null), this.#n && (Mn(this.#n), this.#n = null), this.#i && (Mn(this.#i), this.#i = null);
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
            c.b = this, c.f |= so, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (c) {
          return Rr(
            c,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Jn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Rr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Rr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function xu(e, t, r, a) {
  const s = Ua;
  var o = e.filter((p) => !p.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var c = (
    /** @type {Effect} */
    ht
  ), i = ku(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((c.f & Ln) === 0) {
      i();
      try {
        a([...l, ...p]);
      } catch (m) {
        Rr(m, c);
      }
      bs();
    }
  }
  var v = mi();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((p) => /* @__PURE__ */ Su(p))).then(d).catch((p) => Rr(p, c)).finally(v);
  }
  u ? u.then(() => {
    i(), h(), bs();
  }) : h();
}
function ku() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = gt, r = hn, a = (
    /** @type {Batch} */
    dt
  );
  return function(o = !0) {
    hr(e), Kn(t), ma(r), o && (e.f & Ln) === 0 && (a?.activate(), a?.apply());
  };
}
function bs(e = !0) {
  hr(null), Kn(null), ma(null), e && dt?.deactivate();
}
function mi() {
  var e = (
    /** @type {Effect} */
    ht
  ), t = e.b, r = (
    /** @type {Batch} */
    dt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ua(e) {
  var t = un | tn;
  return ht !== null && (ht.f |= ka), {
    ctx: hn,
    deps: null,
    effects: null,
    equals: ci,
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
const Da = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Su(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ht
  );
  a === null && Fc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ea(
    /** @type {V} */
    Qt
  ), l = !gt, c = /* @__PURE__ */ new Set();
  return Bu(() => {
    var i = (
      /** @type {Effect} */
      ht
    ), u = ai();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (p) => {
        p !== Xa && u.reject(p);
      }).finally(bs);
    } catch (p) {
      u.reject(p), bs();
    }
    var d = (
      /** @type {Batch} */
      dt
    );
    if (l) {
      if ((i.f & na) !== 0)
        var v = mi();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(i)?.reject(Da);
      else
        for (const p of c.values())
          p.reject(Da);
      c.add(u), d.async_deriveds.set(i, u);
    }
    const h = (p, m = void 0) => {
      v?.(), c.delete(u), m !== Da && (d.activate(), m ? (o.f |= Pr, ba(o, m)) : ((o.f & Pr) !== 0 && (o.f ^= Pr), ba(o, p)), d.deactivate());
    };
    u.promise.then(h, (p) => h(null, p || "unknown"));
  }), Za(() => {
    for (const i of c)
      i.reject(Da);
  }), new Promise((i) => {
    function u(d) {
      function v() {
        d === s ? i(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(e) {
  const t = /* @__PURE__ */ Ua(e);
  return zi(t), t;
}
// @__NO_SIDE_EFFECTS__
function Co(e) {
  const t = /* @__PURE__ */ Ua(e);
  return t.equals = ui, t;
}
function Eu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Mn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Lo(e) {
  var t, r = ht, a = e.parent;
  if (!Er && a !== null && e.v !== Qt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ln | wn)) !== 0)
    return iu(), e.v;
  hr(a);
  try {
    e.f &= ~$r, Eu(e), t = Fi(e);
  } finally {
    hr(r);
  }
  return t;
}
function bi(e) {
  var t = Lo(e);
  if (!e.equals(t) && (e.wv = Ii(), (!dt?.is_fork || e.deps === null) && (dt !== null ? (dt.capture(e, t, !0), uo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Wt(e, en);
    return;
  }
  Er || (Qn !== null ? (No() || dt?.is_fork) && Qn.set(e, t) : Po(e));
}
function Mu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && vr(() => {
        t.ac.abort(Xa), t.ac = null;
      }), t.fn !== null && (t.teardown = qt), Wa(t, 0), Io(t));
}
function _i(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && _a(t);
}
let Fs = null, la = null, dt = null, uo = null, Qn = null, fo = null, Ha = !1, js = !1, da = null, ds = null;
var tl = 0;
let Tu = 1;
class Or {
  id = Tu++;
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
    la === null ? Fs = la = this : (la.#t = this, this.#r = la), la = this;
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
        Wt(s, tn), r(s);
      for (s of a.m)
        Wt(s, nr), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, tl++ > 1e3 && (this.#v(), Ru());
    for (const i of this.#c)
      this.#u.delete(i), Wt(i, tn), this.schedule(i);
    for (const i of this.#u)
      Wt(i, nr), this.schedule(i);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = da = [], a = [], s = ds = [];
    for (const i of t)
      try {
        this.#y(i, r, a);
      } catch (u) {
        throw xi(i), this.#b() || this.discard(), u;
      }
    if (dt = null, s.length > 0) {
      var o = Or.ensure();
      for (const i of s)
        o.schedule(i);
    }
    if (da = null, ds = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [i, u] of this.#f)
        yi(i, u);
      s.length > 0 && /** @type {unknown} */
      dt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const i of this.#l) i(this);
    this.#l.clear(), uo = this, nl(a), nl(r), uo = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      dt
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
      var o = s.f, l = (o & (Yn | Sr)) !== 0, c = l && (o & en) !== 0, i = c || (o & wn) !== 0 || this.#f.has(s);
      if (!i && s.fn !== null) {
        l ? s.f ^= en : (o & ga) !== 0 ? r.push(s) : Qa(s) && ((o & qn) !== 0 && this.#u.add(s), _a(s));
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
            o & (va | qn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Wt(l, tn), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), dt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      pi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Qt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Pr) === 0 && (this.current.set(t, [r, a]), Qn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    dt = this;
  }
  deactivate() {
    dt = null, Qn = null;
  }
  flush() {
    try {
      js = !0, dt = this, this.#m();
    } finally {
      tl = 0, fo = null, da = null, ds = null, js = !1, dt = null, Qn = null, Zr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Da);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = Fs; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [h, [p, m]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (t && p !== a)
            v.current.set(h, [p, m]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const m = v.async_deriveds.get(h);
          m && p.promise.then(m.resolve).catch(m.reject);
        }
      var s = [...v.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        v.current.get(h)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#g)
              v.unskip_effect(h, (p) => {
                (p.f & (qn | va)) !== 0 ? v.schedule(p) : v.#h([p]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var i of r)
            wi(i, o, l, c);
          c = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, p]) => {
            const m = this.current.get(h);
            return m ? m[0] !== p[0] || m[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#p)
              (h.f & (Ln | wn | gs)) === 0 && Oo(h, u, c) && ((h.f & (va | qn)) !== 0 ? (Wt(h, tn), v.schedule(h)) : v.#c.add(h));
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
    this.#d || (this.#d = !0, Jn(() => {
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
    return (this.#i ??= ai()).promise;
  }
  static ensure() {
    if (dt === null) {
      const t = dt = new Or();
      !js && !Ha && Jn(() => {
        t.#e || t.flush();
      });
    }
    return dt;
  }
  apply() {
    {
      Qn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (fo = t, t.b?.is_pending && (t.f & (ga | Cs | si)) !== 0 && (t.f & na) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (da !== null && r === ht && (gt === null || (gt.f & un) === 0))
        return;
      if ((a & (Sr | Yn)) !== 0) {
        if ((a & en) === 0)
          return;
        r.f ^= en;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? Fs = r : t.#t = r, r === null ? la = t : r.#r = t, this.linked = !1;
    }
  }
}
function Au(e) {
  var t = Ha;
  Ha = !0;
  try {
    for (var r; ; ) {
      if (fu(), dt === null)
        return (
          /** @type {T} */
          r
        );
      dt.flush();
    }
  } finally {
    Ha = t;
  }
}
function Ru() {
  try {
    Yc();
  } catch (e) {
    Rr(e, fo);
  }
}
let _r = null;
function nl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Ln | wn)) === 0 && Qa(a) && (_r = /* @__PURE__ */ new Set(), _a(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ci(a), _r?.size > 0)) {
        Zr.clear();
        for (const s of _r) {
          if ((s.f & (Ln | wn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            _r.has(l) && (_r.delete(l), o.push(l)), l = l.parent;
          for (let c = o.length - 1; c >= 0; c--) {
            const i = o[c];
            (i.f & (Ln | wn)) === 0 && _a(i);
          }
        }
        _r.clear();
      }
    }
    _r = null;
  }
}
function wi(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & un) !== 0 ? wi(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (va | qn)) !== 0 && (o & tn) === 0 && Oo(s, t, a) && (Wt(s, tn), zo(
        /** @type {Effect} */
        s
      ));
    }
}
function Oo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (ps.call(t, s))
        return !0;
      if ((s.f & un) !== 0 && Oo(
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
function zo(e) {
  dt.schedule(e);
}
function yi(e, t) {
  if (!((e.f & Yn) !== 0 && (e.f & en) !== 0)) {
    (e.f & tn) !== 0 ? t.d.push(e) : (e.f & nr) !== 0 && t.m.push(e), Wt(e, en);
    for (var r = e.first; r !== null; )
      yi(r, t), r = r.next;
  }
}
function xi(e) {
  Wt(e, en);
  for (var t = e.first; t !== null; )
    xi(t), t = t.next;
}
let _s = /* @__PURE__ */ new Set();
const Zr = /* @__PURE__ */ new Map();
let ki = !1;
function ea(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: ci,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const r = ea(e);
  return zi(r), r;
}
// @__NO_SIDE_EFFECTS__
function Pu(e, t = !1, r = !0) {
  const a = ea(e);
  return t || (a.equals = ui), a;
}
function y(e, t, r = !1) {
  gt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (gt.f & gs) !== 0) && di() && (gt.f & (un | qn | va | gs)) !== 0 && (fr === null || !fr.has(e)) && Gc();
  let a = r ? St(t) : t;
  return ba(e, a, ds);
}
function ba(e, t, r = null) {
  if (!e.equals(t)) {
    Zr.set(e, Er ? t : e.v);
    var a = Or.ensure();
    if (a.capture(e, t), (e.f & un) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & tn) !== 0 && Lo(s), Qn === null && Po(s);
    }
    e.wv = Ii(), Si(e, tn, r), ht !== null && (ht.f & en) !== 0 && (ht.f & (Yn | Sr)) === 0 && (Fn === null ? Yu([e]) : Fn.push(e)), !a.is_fork && _s.size > 0 && !ki && Cu();
  }
  return t;
}
function Cu() {
  ki = !1;
  for (const e of _s) {
    (e.f & en) !== 0 && Wt(e, nr);
    let t;
    try {
      t = Qa(e);
    } catch {
      t = !0;
    }
    t && _a(e);
  }
  _s.clear();
}
function Lu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function Ya(e) {
  y(e, e.v + 1);
}
function Si(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], c = l.f, i = (c & tn) === 0;
      if (i && Wt(l, t), (c & gs) !== 0)
        _s.add(
          /** @type {Effect} */
          l
        );
      else if ((c & un) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (c & $r) === 0 && (c & Hn && (ht === null || (ht.f & ms) === 0) && (l.f |= $r), Si(u, nr, r));
      } else if (i) {
        var d = (
          /** @type {Effect} */
          l
        );
        (c & qn) !== 0 && _r !== null && _r.add(d), r !== null ? r.push(d) : zo(d);
      }
    }
}
function St(e) {
  if (typeof e != "object" || e === null || Vr in e)
    return e;
  const t = ri(e);
  if (t !== Tc && t !== Ac)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Ro(e), s = /* @__PURE__ */ $(0), o = Qr, l = (c) => {
    if (Qr === o)
      return c();
    var i = gt, u = Qr;
    Kn(null), sl(o);
    var d = c();
    return Kn(i), sl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, i, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Uc();
        var d = r.get(i);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ $(u.value);
          return r.set(i, v), v;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(c, i) {
        var u = r.get(i);
        if (u === void 0) {
          if (i in c) {
            const d = l(() => /* @__PURE__ */ $(Qt));
            r.set(i, d), Ya(s);
          }
        } else
          y(u, Qt), Ya(s);
        return !0;
      },
      get(c, i, u) {
        if (i === Vr)
          return e;
        var d = r.get(i), v = i in c;
        if (d === void 0 && (!v || ha(c, i)?.writable) && (d = l(() => {
          var p = St(v ? c[i] : Qt), m = /* @__PURE__ */ $(p);
          return m;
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
          var v = r.get(i), h = v?.v;
          if (v !== void 0 && h !== Qt)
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
        if (i === Vr)
          return !0;
        var u = r.get(i), d = u !== void 0 && u.v !== Qt || Reflect.has(c, i);
        if (u !== void 0 || ht !== null && (!d || ha(c, i)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? St(c[i]) : Qt, p = /* @__PURE__ */ $(h);
            return p;
          }), r.set(i, u));
          var v = n(u);
          if (v === Qt)
            return !1;
        }
        return d;
      },
      set(c, i, u, d) {
        var v = r.get(i), h = i in c;
        if (a && i === "length")
          for (var p = u; p < /** @type {Source<number>} */
          v.v; p += 1) {
            var m = r.get(p + "");
            m !== void 0 ? y(m, Qt) : p in c && (m = l(() => /* @__PURE__ */ $(Qt)), r.set(p + "", m));
          }
        if (v === void 0)
          (!h || ha(c, i)?.writable) && (v = l(() => /* @__PURE__ */ $(void 0)), y(v, St(u)), r.set(i, v));
        else {
          h = v.v !== Qt;
          var w = l(() => St(u));
          y(v, w);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, i);
        if (g?.set && g.set.call(d, u), !h) {
          if (a && typeof i == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(i);
            Number.isInteger(S) && S >= x.v && y(x, S + 1);
          }
          Ya(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var i = Reflect.ownKeys(c).filter((v) => {
          var h = r.get(v);
          return h === void 0 || h.v !== Qt;
        });
        for (var [u, d] of r)
          d.v !== Qt && !(u in c) && i.push(u);
        return i;
      },
      setPrototypeOf() {
        Wc();
      }
    }
  );
}
function rl(e) {
  try {
    if (e !== null && typeof e == "object" && Vr in e)
      return e[Vr];
  } catch {
  }
  return e;
}
function Ou(e, t) {
  return Object.is(rl(e), rl(t));
}
var dn, Ei, Mi, Ti;
function zu() {
  if (dn === void 0) {
    dn = window, Ei = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Mi = ha(t, "firstChild").get, Ti = ha(t, "nextSibling").get, $o(e) && (e[lo] = void 0, e[oi] = null, e[io] = void 0, e.__e = void 0), $o(r) && (r[co] = void 0);
  }
}
function kr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function wr(e) {
  return (
    /** @type {TemplateNode | null} */
    Mi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Va(e) {
  return (
    /** @type {TemplateNode | null} */
    Ti.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ wr(e);
}
function $e(e, t = !1) {
  {
    var r = /* @__PURE__ */ wr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Va(r) : r;
  }
}
function b(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Va(a);
  return a;
}
function Nu(e) {
  e.textContent = "";
}
function Ai() {
  return !1;
}
function Iu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Du(e) {
  ht === null && (gt === null && Hc(), qc()), Er && Bc();
}
function Fu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Mr(e, t) {
  var r = ht;
  r !== null && (r.f & wn) !== 0 && (e |= wn);
  var a = {
    ctx: hn,
    deps: null,
    nodes: null,
    f: e | tn | Hn,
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
  dt?.register_created_effect(a);
  var s = a;
  if ((e & ga) !== 0)
    da !== null ? da.push(a) : Or.ensure().schedule(a);
  else if (t !== null) {
    try {
      _a(a);
    } catch (l) {
      throw Mn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ka) === 0 && (s = s.first, (e & qn) !== 0 && (e & Lr) !== 0 && s !== null && (s.f |= Lr));
  }
  if (s !== null && (s.parent = r, r !== null && Fu(s, r), gt !== null && (gt.f & un) !== 0 && (e & Sr) === 0)) {
    var o = (
      /** @type {Derived} */
      gt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function No() {
  return gt !== null && !$n;
}
function Za(e) {
  const t = Mr(Cs, null);
  return Wt(t, en), t.teardown = e, t;
}
function Mt(e) {
  Du();
  var t = (
    /** @type {Effect} */
    ht.f
  ), r = !gt && (t & Yn) !== 0 && hn !== null && !hn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      hn
    );
    (a.e ??= []).push(e);
  } else
    return Ri(e);
}
function Ri(e) {
  return Mr(ga | Oc, e);
}
function ju(e) {
  Or.ensure();
  const t = Mr(Sr | ka, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Jr(t, () => {
      Mn(t), a(void 0);
    }) : (Mn(t), a(void 0));
  });
}
function Sa(e) {
  return Mr(ga, e);
}
function Bu(e) {
  return Mr(va | ka, e);
}
function Ls(e, t = 0) {
  return Mr(Cs | t, e);
}
function H(e, t = [], r = [], a = []) {
  xu(a, t, r, (s) => {
    Mr(Cs, () => {
      e(...s.map(n));
    });
  });
}
function Ja(e, t = 0) {
  var r = Mr(qn | t, e);
  return r;
}
function Bn(e) {
  return Mr(Yn | ka, e);
}
function Pi(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Er, a = gt;
    al(!0), Kn(null);
    try {
      t.call(null);
    } finally {
      al(r), Kn(a);
    }
  }
}
function Io(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && vr(() => {
      s.abort(Xa);
    });
    var a = r.next;
    (r.f & Sr) !== 0 ? r.parent = null : Mn(r, t), r = a;
  }
}
function qu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Yn) === 0 && Mn(t), t = r;
  }
}
function Mn(e, t = !0) {
  var r = !1;
  (t || (e.f & Lc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Hu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= oo, Io(e, t && !r), Wa(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Pi(e), e.f ^= oo, e.f |= Ln;
  var s = e.parent;
  s !== null && s.first !== null && Ci(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Hu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Va(e);
    e.remove(), e = r;
  }
}
function Ci(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Jr(e, t, r = !0) {
  var a = [];
  Li(e, a, !0);
  var s = () => {
    r && Mn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var c of a)
      c.out(l);
  } else
    s();
}
function Li(e, t, r) {
  if ((e.f & wn) === 0) {
    e.f ^= wn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Sr) === 0) {
        var l = (s.f & Lr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Yn) !== 0 && (e.f & qn) !== 0;
        Li(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function ws(e) {
  Oi(e, !0);
}
function Oi(e, t) {
  if ((e.f & wn) !== 0) {
    e.f ^= wn, (e.f & en) === 0 && (Wt(e, tn), Or.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Lr) !== 0 || (r.f & Yn) !== 0;
      Oi(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Do(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Va(r);
      t.append(r), r = s;
    }
}
let fs = !1, Er = !1;
function al(e) {
  Er = e;
}
let gt = null, $n = !1;
function Kn(e) {
  gt = e;
}
let ht = null;
function hr(e) {
  ht = e;
}
let fr = null;
function zi(e) {
  gt !== null && (fr ??= /* @__PURE__ */ new Set()).add(e);
}
let En = null, Cn = 0, Fn = null;
function Yu(e) {
  Fn = e;
}
let Ni = 1, Wr = 0, Qr = Wr;
function sl(e) {
  Qr = e;
}
function Ii() {
  return ++Ni;
}
function Qa(e) {
  var t = e.f;
  if ((t & tn) !== 0)
    return !0;
  if (t & un && (e.f &= ~$r), (t & nr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Qa(
        /** @type {Derived} */
        o
      ) && bi(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Hn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Wt(e, en);
  }
  return !1;
}
function Di(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(fr !== null && fr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & un) !== 0 ? Di(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Wt(o, tn) : (o.f & en) !== 0 && Wt(o, nr), zo(
        /** @type {Effect} */
        o
      ));
    }
}
function Fi(e) {
  var t = En, r = Cn, a = Fn, s = gt, o = fr, l = hn, c = $n, i = Qr, u = e.f;
  En = /** @type {null | Value[]} */
  null, Cn = 0, Fn = null, gt = (u & (Yn | Sr)) === 0 ? e : null, fr = null, ma(e.ctx), $n = !1, Qr = ++Wr, e.ac !== null && (vr(() => {
    e.ac.abort(Xa);
  }), e.ac = null);
  try {
    e.f |= ms;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= na;
    var h = e.deps, p = dt?.is_fork;
    if (En !== null) {
      var m;
      if (p || Wa(e, Cn), h !== null && Cn > 0)
        for (h.length = Cn + En.length, m = 0; m < En.length; m++)
          h[Cn + m] = En[m];
      else
        e.deps = h = En;
      if (No() && (e.f & Hn) !== 0)
        for (m = Cn; m < h.length; m++)
          (h[m].reactions ??= []).push(e);
    } else !p && h !== null && Cn < h.length && (Wa(e, Cn), h.length = Cn);
    if (di() && Fn !== null && !$n && h !== null && (e.f & (un | nr | tn)) === 0)
      for (m = 0; m < /** @type {Source[]} */
      Fn.length; m++)
        Di(
          Fn[m],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Wr++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Wr;
      if (t !== null)
        for (const w of t)
          w.rv = Wr;
      Fn !== null && (a === null ? a = Fn : a.push(.../** @type {Source[]} */
      Fn));
    }
    return (e.f & Pr) !== 0 && (e.f ^= Pr), v;
  } catch (w) {
    return hi(w);
  } finally {
    e.f ^= ms, En = t, Cn = r, Fn = a, gt = s, fr = o, ma(l), $n = c, Qr = i;
  }
}
function Ku(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Sc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & un) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !ps.call(En, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Hn) !== 0 && (o.f ^= Hn, o.f &= ~$r), o.v !== Qt && Po(o), o.ac !== null && vr(() => {
      o.ac.abort(Xa), o.ac = null, Wt(o, tn);
    }), Mu(o), Wa(o, 0);
  }
}
function Wa(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Ku(e, r[a]);
}
function _a(e) {
  var t = e.f;
  if ((t & Ln) === 0) {
    Wt(e, en);
    var r = ht, a = fs;
    ht = e, fs = (t & (Yn | Sr)) === 0;
    try {
      (t & (qn | si)) !== 0 ? qu(e) : Io(e), Pi(e);
      var s = Fi(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ni;
      var o;
    } finally {
      fs = a, ht = r;
    }
  }
}
async function zr() {
  await Promise.resolve(), Au();
}
function n(e) {
  var t = e.f, r = (t & un) !== 0;
  if (gt !== null && !$n) {
    var a = ht !== null && (ht.f & Ln) !== 0;
    if (!a && (fr === null || !fr.has(e))) {
      var s = gt.deps;
      if ((gt.f & ms) !== 0)
        e.rv < Wr && (e.rv = Wr, En === null && s !== null && s[Cn] === e ? Cn++ : En === null ? En = [e] : En.push(e));
      else {
        gt.deps ??= [], ps.call(gt.deps, e) || gt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [gt] : ps.call(o, gt) || o.push(gt);
      }
    }
  }
  if (Er && Zr.has(e))
    return Zr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Er) {
      var c = l.v;
      return ((l.f & en) === 0 && l.reactions !== null || Bi(l)) && (c = Lo(l)), Zr.set(l, c), c;
    }
    var i = (l.f & Hn) === 0 && !$n && gt !== null && (fs || (gt.f & Hn) !== 0), u = (l.f & na) === 0;
    Qa(l) && (i && (l.f |= Hn), bi(l)), i && !u && (_i(l), ji(l));
  }
  if (Qn?.has(e))
    return Qn.get(e);
  if ((e.f & Pr) !== 0)
    throw e.v;
  return e.v;
}
function ji(e) {
  if (e.f |= Hn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & un) !== 0 && (t.f & Hn) === 0 && (_i(
        /** @type {Derived} */
        t
      ), ji(
        /** @type {Derived} */
        t
      ));
}
function Bi(e) {
  if (e.v === Qt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Zr.has(t) || (t.f & un) !== 0 && Bi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function $t(e) {
  var t = $n;
  try {
    return $n = !0, e();
  } finally {
    $n = t;
  }
}
const Uu = ["touchstart", "touchmove"];
function Wu(e) {
  return Uu.includes(e);
}
const Fa = Symbol("events"), qi = /* @__PURE__ */ new Set(), ho = /* @__PURE__ */ new Set();
function Gu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || vo.call(t, o), !o.cancelBubble)
      return vr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Jn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Lt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Gu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Za(() => {
    t.removeEventListener(e, l, o);
  });
}
function ee(e, t, r) {
  (t[Fa] ??= {})[e] = r;
}
function Rt(e) {
  for (var t = 0; t < e.length; t++)
    qi.add(e[t]);
  for (var r of ho)
    r(e);
}
let ol = null;
function vo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ol = e;
  var l = 0, c = ol === e && e[Fa];
  if (c) {
    var i = s.indexOf(c);
    if (i !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Fa] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    i <= u && (l = i);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Ec(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = gt, v = ht;
    Kn(null), hr(null);
    try {
      for (var h, p = []; o !== null && o !== t; ) {
        try {
          var m = o[Fa]?.[a];
          m != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && m.call(o, e);
        } catch (w) {
          h ? p.push(w) : h = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let w of p)
          queueMicrotask(() => {
            throw w;
          });
        throw h;
      }
    } finally {
      e[Fa] = t, delete e.currentTarget, Kn(d), hr(v);
    }
  }
}
const Xu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Vu(e) {
  return (
    /** @type {string} */
    Xu?.createHTML(e) ?? e
  );
}
function Hi(e) {
  var t = Iu("template");
  return t.innerHTML = Vu(e.replaceAll("<!>", "<!---->")), t.content;
}
function wa(e, t) {
  var r = (
    /** @type {Effect} */
    ht
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function L(e, t) {
  var r = (t & ii) !== 0, a = (t & ou) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Hi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ wr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Ei ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wr(l)
      ), i = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      wa(c, i);
    } else
      wa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Zu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & ii) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var c = (
        /** @type {DocumentFragment} */
        Hi(o)
      ), i = (
        /** @type {Element} */
        /* @__PURE__ */ wr(c)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ wr(i); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ wr(i)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ wr(i);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      wa(d, v);
    } else
      wa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function zn(e, t) {
  return /* @__PURE__ */ Zu(e, t, "svg");
}
function sn(e = "") {
  {
    var t = kr(e + "");
    return wa(t, t), t;
  }
}
function er() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = kr();
  return e.append(t, r), wa(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let po = !0;
function F(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[co] ??= e.nodeValue) && (e[co] = r, e.nodeValue = `${r}`);
}
function Ju(e, t) {
  return Qu(e, t);
}
const ss = /* @__PURE__ */ new Map();
function Qu(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: c }) {
  zu();
  var i = void 0, u = ju(() => {
    var d = r ?? t.appendChild(kr());
    wu(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        xt({});
        var m = (
          /** @type {ComponentContext} */
          hn
        );
        o && (m.c = o), s && (a.$$events = s), po = l, i = e(p, a) || {}, po = !0, kt();
      },
      c
    );
    var v = /* @__PURE__ */ new Set(), h = (p) => {
      for (var m = 0; m < p.length; m++) {
        var w = p[m];
        if (!v.has(w)) {
          v.add(w);
          var g = Wu(w);
          for (const R of [t, document]) {
            var x = ss.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), ss.set(R, x));
            var S = x.get(w);
            S === void 0 ? (R.addEventListener(w, vo, { passive: g }), x.set(w, 1)) : x.set(w, S + 1);
          }
        }
      }
    };
    return h(Ps(qi)), ho.add(h), () => {
      for (var p of v)
        for (const g of [t, document]) {
          var m = (
            /** @type {Map<string, number>} */
            ss.get(g)
          ), w = (
            /** @type {number} */
            m.get(p)
          );
          --w == 0 ? (g.removeEventListener(p, vo), m.delete(p), m.size === 0 && ss.delete(g)) : m.set(p, w);
        }
      ho.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return $u.set(i, u), i;
}
let $u = /* @__PURE__ */ new WeakMap();
class Fo {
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
        ws(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ws(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const c = this.#t.get(l);
        c && (Mn(c.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Do(l, u), u.append(kr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Mn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Jr(l, c, !1)) : c();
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
      r.includes(a) || (Mn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      dt
    ), s = Ai();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = kr();
        o.append(l), this.#t.set(t, {
          effect: Bn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Bn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [c, i] of this.#r)
        c === t ? a.unskip_effect(i) : a.skip_effect(i);
      for (const [c, i] of this.#t)
        c === t ? a.unskip_effect(i.effect) : a.skip_effect(i.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function te(e, t, r = !1) {
  var a = new Fo(e), s = r ? Lr : 0;
  function o(l, c) {
    a.ensure(l, c);
  }
  Ja(() => {
    var l = !1;
    t((c, i = 0) => {
      l = !0, o(i, c);
    }), l || o(-1, null);
  }, s);
}
const ed = Symbol("NaN");
function go(e, t, r) {
  var a = new Fo(e);
  Ja(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    ed), a.ensure(s, r);
  });
}
function Zn(e, t) {
  return t;
}
function td(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, c = 0; c < s; c++) {
    let v = t[c];
    Jr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            mo(e, Ps(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      Nu(d), d.append(u), e.items.clear();
    }
    mo(e, t, !i);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function mo(e, t, r = !0) {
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
      o.f |= dr;
      const l = document.createDocumentFragment();
      Do(o, l);
    } else
      Mn(t[s], r);
  }
}
var ll;
function vt(e, t, r, a, s, o = null) {
  var l = e, c = /* @__PURE__ */ new Map(), i = (t & li) !== 0;
  if (i) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(kr());
  }
  var d = null, v = /* @__PURE__ */ Co(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Ro(R) ? R : R == null ? [] : Ps(R)
    );
  }), h, p = /* @__PURE__ */ new Map(), m = !0;
  function w(R) {
    (S.effect.f & Ln) === 0 && (S.pending.delete(R), S.fallback = d, nd(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & dr) === 0 ? ws(d) : (d.f ^= dr, ja(d, null, l)) : Jr(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var x = Ja(() => {
    h = /** @type {V[]} */
    n(v);
    for (var R = h.length, P = /* @__PURE__ */ new Set(), A = (
      /** @type {Batch} */
      dt
    ), M = Ai(), N = 0; N < R; N += 1) {
      var z = h[N], C = a(z, N), q = m ? null : c.get(C);
      q ? (q.v && ba(q.v, z), q.i && ba(q.i, N), M && A.unskip_effect(q.e)) : (q = rd(
        c,
        m ? l : ll ??= kr(),
        z,
        C,
        N,
        s,
        t,
        r
      ), m || (q.e.f |= dr), c.set(C, q)), P.add(C);
    }
    if (R === 0 && o && !d && (m ? d = Bn(() => o(l)) : (d = Bn(() => o(ll ??= kr())), d.f |= dr)), R > P.size && jc(), !m)
      if (p.set(A, P), M) {
        for (const [K, D] of c)
          P.has(K) || A.skip_effect(D.e);
        A.oncommit(w), A.ondiscard(g);
      } else
        w(A);
    n(v);
  }), S = { effect: x, items: c, pending: p, outrogroups: null, fallback: d };
  m = !1;
}
function Na(e) {
  for (; e !== null && (e.f & Yn) === 0; )
    e = e.next;
  return e;
}
function nd(e, t, r, a, s) {
  var o = (a & Jc) !== 0, l = t.length, c = e.items, i = Na(e.effect.first), u, d = null, v, h = [], p = [], m, w, g, x;
  if (o)
    for (x = 0; x < l; x += 1)
      m = t[x], w = s(m, x), g = /** @type {EachItem} */
      c.get(w).e, (g.f & dr) === 0 && (g.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(g));
  for (x = 0; x < l; x += 1) {
    if (m = t[x], w = s(m, x), g = /** @type {EachItem} */
    c.get(w).e, e.outrogroups !== null)
      for (const q of e.outrogroups)
        q.pending.delete(g), q.done.delete(g);
    if ((g.f & wn) !== 0 && (ws(g), o && (g.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & dr) !== 0)
      if (g.f ^= dr, g === i)
        ja(g, null, r);
      else {
        var S = d ? d.next : i;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Ar(e, d, g), Ar(e, g, S), ja(g, S, r), d = g, h = [], p = [], i = Na(d.next);
        continue;
      }
    if (g !== i) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < p.length) {
          var R = p[0], P;
          d = R.prev;
          var A = h[0], M = h[h.length - 1];
          for (P = 0; P < h.length; P += 1)
            ja(h[P], R, r);
          for (P = 0; P < p.length; P += 1)
            u.delete(p[P]);
          Ar(e, A.prev, M.next), Ar(e, d, A), Ar(e, M, R), i = R, d = M, x -= 1, h = [], p = [];
        } else
          u.delete(g), ja(g, i, r), Ar(e, g.prev, g.next), Ar(e, g, d === null ? e.effect.first : d.next), Ar(e, d, g), d = g;
        continue;
      }
      for (h = [], p = []; i !== null && i !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(i), p.push(i), i = Na(i.next);
      if (i === null)
        continue;
    }
    (g.f & dr) === 0 && h.push(g), d = g, i = Na(g.next);
  }
  if (e.outrogroups !== null) {
    for (const q of e.outrogroups)
      q.pending.size === 0 && (mo(e, Ps(q.done)), e.outrogroups?.delete(q));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (i !== null || u !== void 0) {
    var N = [];
    if (u !== void 0)
      for (g of u)
        (g.f & wn) === 0 && N.push(g);
    for (; i !== null; )
      (i.f & wn) === 0 && i !== e.fallback && N.push(i), i = Na(i.next);
    var z = N.length;
    if (z > 0) {
      var C = (a & li) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < z; x += 1)
          N[x].nodes?.a?.measure();
        for (x = 0; x < z; x += 1)
          N[x].nodes?.a?.fix();
      }
      td(e, N, C);
    }
  }
  o && Jn(() => {
    if (v !== void 0)
      for (g of v)
        g.nodes?.a?.apply();
  });
}
function rd(e, t, r, a, s, o, l, c) {
  var i = (l & Vc) !== 0 ? (l & Qc) === 0 ? /* @__PURE__ */ Pu(r, !1, !1) : ea(r) : null, u = (l & Zc) !== 0 ? ea(s) : null;
  return {
    v: i,
    i: u,
    e: Bn(() => (o(t, i ?? r, u ?? s, c), () => {
      e.delete(a);
    }))
  };
}
function ja(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & dr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Va(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Ar(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Os(e, t, ...r) {
  var a = new Fo(e);
  Ja(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Lr);
}
const ad = () => performance.now(), yr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => ad(),
  tasks: /* @__PURE__ */ new Set()
};
function Yi() {
  const e = yr.now();
  yr.tasks.forEach((t) => {
    t.c(e) || (yr.tasks.delete(t), t.f());
  }), yr.tasks.size !== 0 && yr.tick(Yi);
}
function sd(e) {
  let t;
  return yr.tasks.size === 0 && yr.tick(Yi), {
    promise: new Promise((r) => {
      yr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      yr.tasks.delete(t);
    }
  };
}
function os(e, t) {
  vr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function od(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function il(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = od(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ld = (e) => e;
function id(e, t, r) {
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
        c = ys(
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
        var { position: u, width: d, height: v } = getComputedStyle(e);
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
          }, h.position = "absolute", h.width = d, h.height = v;
          var p = e.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var m = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            h.transform = h.transform ? `${h.transform} ${m}` : m;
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
function Nr(e, t, r, a) {
  var s = (e & ru) !== 0, o = (e & au) !== 0, l = s && o, c = (e & su) !== 0, i = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, h, p;
  function m() {
    return vr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: i
    }));
  }
  var w = {
    is_global: c,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || h?.abort(), h = ys(
        t,
        m(),
        p,
        1,
        () => {
          os(t, "introstart");
        },
        () => {
          os(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, p = ys(
        t,
        m(),
        h,
        0,
        () => {
          os(t, "outrostart");
        },
        () => {
          os(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ht
  );
  if ((g.nodes.t ??= []).push(w), s && po) {
    var x = c;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & Lr) !== 0; )
        for (; (S = S.parent) && (S.f & qn) === 0; )
          ;
      x = !S || (S.f & na) !== 0;
    }
    x && Sa(() => {
      $t(() => w.in());
    });
  }
}
function ys(e, t, r, a, s, o) {
  var l = a === 1;
  if (Rc(t)) {
    var c, i = !1;
    return Jn(() => {
      if (!i) {
        var x = t({ direction: l ? "in" : "out" });
        c = ys(e, x, r, a, s, o);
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
      abort: qt,
      deactivate: qt,
      reset: qt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = ld } = t;
  var p = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var m = il(d(0, 1));
    p.push(m, m);
  }
  var w = () => 1 - a, g = e.animate(p, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), P = [];
    if (R > 0) {
      var A = !1;
      if (d)
        for (var M = Math.ceil(R / 16.666666666666668), N = 0; N <= M; N += 1) {
          var z = x + S * h(N / M), C = il(d(z, 1 - z));
          P.push(C), A ||= C.overflow === "hidden";
        }
      A && (e.style.overflow = "hidden"), w = () => {
        var q = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return x + S * h(q / R);
      }, v && sd(() => {
        if (g.playState !== "running") return !1;
        var q = w();
        return v(q, 1 - q), !0;
      });
    }
    g = e.animate(P, { duration: R, fill: "forwards" }), g.onfinish = () => {
      w = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = qt);
    },
    deactivate: () => {
      o = qt;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => w()
  };
}
function on(e, t, r) {
  Sa(() => {
    var a = $t(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Ki(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Ki(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function cd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Ki(e)) && (a && (a += " "), a += t);
  return a;
}
function jo(e) {
  return typeof e == "object" ? cd(e) : e ?? "";
}
const cl = [...` 	
\r\f \v\uFEFF`];
function ud(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var c = l + o;
          (l === 0 || cl.includes(a[l - 1])) && (c === a.length || cl.includes(a[c])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(c + 1) : l = c;
        }
  }
  return a === "" ? null : a;
}
function ul(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function dd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ul(a)), s && (r += ul(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Fe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[lo]
  );
  if (l !== r || l === void 0) {
    var c = ud(r, a, o);
    c == null ? e.removeAttribute("class") : t ? e.className = c : e.setAttribute("class", c), e[lo] = r;
  } else if (o && s !== o)
    for (var i in o) {
      var u = !!o[i];
      (s == null || u !== !!s[i]) && e.classList.toggle(i, u);
    }
  return o;
}
function Bs(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Tt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[io]
  );
  if (s !== t) {
    var o = dd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[io] = t;
  } else a && (Array.isArray(a) ? (Bs(e, r?.[0], a[0]), Bs(e, r?.[1], a[1], "important")) : Bs(e, r, a));
  return a;
}
function Ba(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Ro(t))
      return cu();
    for (var a of e.options)
      a.selected = t.includes(dl(a));
    return;
  }
  for (a of e.options) {
    var s = dl(a);
    if (Ou(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ls(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Ba(e, e.__value);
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
  }), Za(() => {
    t.disconnect();
  });
}
function dl(e) {
  return "__value" in e ? e.__value : e.value;
}
const fd = Symbol("is custom element"), hd = Symbol("is html"), vd = Ic ? "progress" : "PROGRESS";
function Yr(e, t) {
  var r = Bo(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== vd) || (e.value = t ?? "");
}
function pd(e, t) {
  var r = Bo(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function fe(e, t, r, a) {
  var s = Bo(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Nc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && gd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Bo(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[oi] ??= {
      [fd]: e.nodeName.includes("-"),
      [hd]: e.namespaceURI === lu
    }
  );
}
var fl = /* @__PURE__ */ new Map();
function gd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = fl.get(t);
  if (r) return r;
  fl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Mc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ri(s);
  }
  return r;
}
function Ui(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  mu(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = qs(e) ? Hs(o) : o, r(o), dt !== null && a.add(dt), await zr(), o !== (o = t())) {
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
  $t(t) == null && e.value && (r(qs(e) ? Hs(e.value) : e.value), dt !== null && a.add(dt)), Ls(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        dt
      );
      if (a.has(o))
        return;
    }
    qs(e) && s === Hs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function qs(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Hs(e) {
  return e === "" ? null : +e;
}
class qo {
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
          qo.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var md = /* @__PURE__ */ new qo({
  box: "border-box"
});
function Ir(e, t, r) {
  var a = md.observe(e, () => r(e[t]));
  Sa(() => ($t(() => r(e[t])), a));
}
function Ys(e, t) {
  return e === t || e?.[Vr] === t;
}
function Tn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    hn.r
  ), o = (
    /** @type {Effect} */
    ht
  );
  return Sa(() => {
    var l, c;
    return Ls(() => {
      l = c, c = [], $t(() => {
        Ys(r(...c), e) || (t(e, ...c), l && Ys(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let i = o;
      for (; i !== s && i.parent !== null && i.parent.f & oo; )
        i = i.parent;
      const u = () => {
        c && Ys(r(...c), e) && t(null, ...c);
      }, d = i.teardown;
      i.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function bd(e, t, r = t) {
  var a = e === "x", s = () => vr(() => {
    o = !0, clearTimeout(l), l = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, c = () => {
    o = !1;
  }, i = !0;
  Ls(() => {
    var u = t();
    i ? i = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(c, 100));
  }), Sa(s), Za(() => {
    removeEventListener("scroll", s);
  });
}
function Wi(e, t) {
  gu(window, ["resize"], () => vr(() => t(window[e])));
}
function ce(e, t, r, a) {
  var s = !0, o = (r & tu) !== 0, l = (r & nu) !== 0, c = (
    /** @type {V} */
    a
  ), i = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ua(
    /** @type {() => V} */
    a
  ), n(u)) : (i && (i = !1, c = l ? $t(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let v;
  if (o) {
    var h = Vr in e || zc in e;
    v = ha(e, t)?.set ?? (h && t in e ? (P) => e[t] = P : void 0);
  }
  var p, m = !1;
  o ? [p, m] = vu(() => (
    /** @type {V} */
    e[t]
  )) : p = /** @type {V} */
  e[t], p === void 0 && a !== void 0 && (p = d(), v && (Kc(), v(p)));
  var w;
  if (w = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? d() : (i = !0, P);
  }, (r & eu) === 0)
    return w;
  if (v) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, A) {
        return arguments.length > 0 ? ((!A || g || m) && v(A ? w() : P), P) : w();
      })
    );
  }
  var x = !1, S = ((r & $c) !== 0 ? Ua : Co)(() => (x = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    ht
  );
  return (
    /** @type {() => V} */
    (function(P, A) {
      if (arguments.length > 0) {
        const M = A ? n(S) : o ? St(P) : P;
        return y(S, M), x = !0, c !== void 0 && (c = M), P;
      }
      return Er && x || (R.f & Ln) !== 0 ? S.v : n(S);
    })
  );
}
function An(e) {
  hn === null && Dc(), Mt(() => {
    const t = $t(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const _d = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(_d);
function wd(e) {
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
async function ur(e, t = {}) {
  const r = await fetch(e + wd(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Br(e, t) {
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
function hl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (e) => ur("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ur("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => ur("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => ur("/api/triage/counts", { ...hl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ur("/api/triage/files"),
  screen: (e, t = {}) => ur("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => ur("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => ur("/api/triage/page", { ...hl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ur("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Br("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Br("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Br("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Br("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Br("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Br("/api/reveal", { id: e }),
  revealOrigin: (e) => Br("/api/reveal", { origin: e }),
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
  rebuildStatus: () => ur("/api/triage/rebuild")
};
function yd() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function xd(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const vl = ["B", "KB", "MB", "GB", "TB"];
function On(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < vl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${vl[r]}`;
}
function ft(e) {
  return (Number(e) || 0).toLocaleString();
}
const [kd, Sd] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Cr(e, t = "long") {
  return (t === "long" ? kd : Sd).format(zs(e));
}
const Ed = new Intl.DateTimeFormat(void 0, { month: "long" }), Ho = new Intl.DateTimeFormat(void 0, { month: "short" }), Md = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Gi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function zs(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Td(e) {
  return e ? { name: Ho.format(zs(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Ad(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = zs(e);
  return {
    month: Ho.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Gi.format(r)
  };
}
function Rd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = zs(e), s = e.slice(0, 4), o = Md.format(a), l = Gi.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Ed : Ho).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Xi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Vi = "photos.days";
function Pd() {
  const e = localStorage.getItem(Vi);
  return Xi.some(({ value: t }) => t === e) ? e : "above";
}
function Cd(e) {
  return localStorage.setItem(Vi, e), e;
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
const pl = 2e3, jn = {
  status: () => br(""),
  drives: () => br("/drives"),
  shots: () => br("/shots"),
  pick: () => br("/pick", {}),
  scan: (e) => br("/scan", e === void 0 ? {} : { source: e }),
  add: () => br("/add", {}),
  stop: () => br("/stop", {}),
  drop: () => br("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += pl)
      await br("/choose", { [e]: t.slice(r, r + pl) });
  }
}, bo = (e) => `/api/import/t/${e.s}.webp`, Ld = (e) => `/api/import/p/${e.s}.webp`, Od = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, xs = (e) => Od[e.hint], Zi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", _o = (e) => e ? Cr(e) : "No reliable date";
function zd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Ns(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const wo = (e, t, r = t + "s") => `${ft(e)} ${e === 1 ? t : r}`, yo = (e, t) => [e && wo(e, "photo"), t && wo(t, "video")].filter(Boolean).join(" and "), xo = "http://www.w3.org/2000/svg", Kr = {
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
}, xr = {
  ...Kr,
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
}, Nd = [
  { dark: "tint", light: "tintLight", base: Kr },
  { dark: "sheet", light: "sheetLight", base: xr },
  { dark: "control", light: "controlLight", base: xr },
  { dark: "ink", light: "inkLight", base: xr },
  { dark: "tally", light: "tallyLight", base: xr },
  { dark: "tallyInk", light: "tallyInkLight", base: xr }
], ko = /* @__PURE__ */ new Set();
let Vn = { ...xr };
function Id() {
  return Vn;
}
function Ks(e) {
  Vn = jd(e), Yo();
  for (const t of ko) t(Vn);
  return Vn;
}
function Dd(e) {
  return ko.add(e), () => ko.delete(e);
}
function qa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Fd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: ln(qa(e.r, t.r), 0, 255),
    g: ln(qa(e.g, t.g), 0, 255),
    b: ln(qa(e.b, t.b), 0, 255),
    a: ln(qa(e.a, t.a), 0, 1)
  };
}
function jd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(xr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Fd(t[a], s) : r[a] = qa(t[a], s);
  return r;
}
function Dn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Ut(a, 3)})`;
}
function Ut(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function gl(e, t) {
  const r = 0.4 + ln(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - ln(t, 0, 100) / 100) };
}
function ml(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? ln(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return ln(o ** (0.1 + ln(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Bd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function qd(e, t, r) {
  const a = ln(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), c = s - l, i = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const m = p / u * (Math.PI / 2);
    d.push([l * Math.cos(m) ** (2 / a), l * Math.sin(m) ** (2 / a)]);
  }
  const v = [], h = (p, m, w, g) => {
    let x = Math.atan2(p, -m);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(g, w);
    S < 0 && (S += Math.PI * 2);
    const R = Ut(ml(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Ut(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [p, m, w] of Bd)
    for (let g = 0; g <= u; g++) {
      const [x, S] = d[w ? u - g : g];
      h(p * (c + x), m * (i + S), p * x ** (a - 1), -m * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Ut(ml(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Yo() {
  const e = Vn, t = document.documentElement.style, r = gl(e.refFresnelRange, e.refFresnelHardness), a = gl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Ut(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Ut(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(e.tint)), t.setProperty("--glass-tint-light", Dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(e.control)), t.setProperty("--glass-ctl-light", Dn(e.controlLight)), t.setProperty("--glass-text-dark", Dn(e.ink)), t.setProperty("--glass-text-light", Dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(e.tally)), t.setProperty("--glass-tint-tally-light", Dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Ut(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Ut(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Ut(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Ut(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Ut(e.shadowX)}px ${Ut(-e.shadowY)}px ${Ut(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Ut(ln(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Ut(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Ut(Math.log2(ln(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Ut(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Ut(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Ut(ln(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Ut(a.width)}px`), t.setProperty("--glass-glare-blur", `${Ut(a.blur)}px`);
}
function ln(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Hd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, c = Math.abs(t) - a + s, i = Math.max(l, 0), u = Math.max(c, 0), d = o === 2 ? Math.hypot(i, u) : (i ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, c), 0) + d - s;
}
const Yd = 0.75;
function Kd(e, t, r) {
  const a = e / 2, s = t / 2, o = ln(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), i = Math.max(1.0001, r.refFactor), u = (h, p) => Hd(h - a, p - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const p = 1 - h / d, m = Math.asin(ln(p * p, 0, 1)), w = Math.asin(ln(Math.sin(m) / i, 0, 1));
    v[h] = Math.tan(m - w) * c;
  }
  return (h, p) => {
    const m = Math.max(-u(h, p), Yd);
    if (m >= c) return null;
    const w = v[Math.round(m / c * d)];
    if (w === 0) return null;
    const g = 0.75, x = u(h + g, p) - u(h - g, p), S = u(h, p + g) - u(h, p - g), R = Math.hypot(x, S);
    if (R === 0) return null;
    const P = -w / R;
    return { dx: x * P, dy: S * P };
  };
}
function Ud(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const c = l.getContext("2d", { willReadFrequently: !0 }), i = c.createImageData(s, o), u = i.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let p = 0;
  for (let w = 0; w < o; w++)
    for (let g = 0; g < s; g++) {
      const x = a((g + 0.5) / r, (w + 0.5) / r);
      if (!x) continue;
      const S = w * s + g;
      v[S] = x.dx, h[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > p && (p = R);
    }
  const m = p > 0 ? 127 / p : 0;
  for (let w = 0; w < d; w++) {
    const g = w * 4;
    u[g] = 128 + ln(Math.round(v[w] * m), -127, 127), u[g + 1] = 128 + ln(Math.round(h[w] * m), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return c.putImageData(i, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const Us = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ws(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Ut(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Wd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ia = null, Gd = 0;
function Xd() {
  if (ia) return ia;
  const e = document.createElementNS(xo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ia = document.createElementNS(xo, "defs"), e.appendChild(ia), document.body.appendChild(e), ia.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Wd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ia;
}
function cn(e) {
  const t = `glass-refract-${++Gd}`, r = document.createElementNS(xo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Xd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, c = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Vn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Vn.blurEdge ? d : "");
  }
  function h() {
    const P = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return P.endsWith("px") ? { ...Vn, shapeRadius: Number.parseFloat(P) } : Vn;
  }
  function p() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", qd(a, s, h()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const P = h(), A = Ud(a, s, o, Kd(a, s, P)), M = P.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + Ws(A.scale * (1 + M), Us[0], "r") + Ws(A.scale, Us[1], "g") + Ws(A.scale * (1 - M), Us[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const N = getComputedStyle(e).backdropFilter.includes("url(");
    N || (d = "", v()), e.classList.toggle("bends", N), u = i.map((z) => Vn[z]).join(" ");
  }
  function w() {
    c || (c = requestAnimationFrame(() => {
      c = 0, m();
    }));
  }
  const g = new ResizeObserver(([P]) => {
    const A = P.borderBoxSize?.[0], M = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(P.contentRect.width), h: Math.round(P.contentRect.height) };
    M.w === a && M.h === s || (a = M.w, s = M.h, p(), w());
  });
  g.observe(e);
  let x = null;
  function S() {
    x?.removeEventListener("change", S), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", S), w();
  }
  S();
  const R = Dd(() => {
    p(), i.map((P) => Vn[P]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      c && cancelAnimationFrame(c), R(), g.disconnect(), x.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Vd = /* @__PURE__ */ L('<h2 class="svelte-6fjrsh"> </h2>'), Zd = /* @__PURE__ */ L("<section><!> <!></section>");
function Ko(e, t) {
  let r = ce(t, "title", 3, ""), a = ce(t, "middle", 3, !1);
  var s = Zd();
  let o;
  var l = f(s);
  {
    var c = (u) => {
      var d = Vd(), v = f(d);
      H(() => F(v, r())), k(u, d);
    };
    te(l, (u) => {
      r() && u(c);
    });
  }
  var i = b(l, 2);
  Os(i, () => t.children), on(s, (u) => cn?.(u)), H(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var Jd = /* @__PURE__ */ L('<span class="where svelte-7wjaef"> </span>'), Qd = /* @__PURE__ */ zn('<path d="m15 25 6.5 6.5L34 18"></path>'), $d = /* @__PURE__ */ zn('<path d="M24 14v13M24 33.5v.1"></path>'), ef = /* @__PURE__ */ L(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), tf = /* @__PURE__ */ L(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), nf = /* @__PURE__ */ L('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), rf = /* @__PURE__ */ L('<li class="dim svelte-7wjaef"> </li>'), af = /* @__PURE__ */ L('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), sf = /* @__PURE__ */ L('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), of = /* @__PURE__ */ L('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function lf(e, t) {
  xt(t, !0);
  const r = (c) => {
    var i = Jd(), u = f(i);
    H(
      (d) => {
        fe(i, "title", t.batch.source), F(u, d);
      },
      [() => Ns(t.batch.source)]
    ), k(c, i);
  }, a = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(n(a).other).reduce((c, i) => c + i, 0)), o = /* @__PURE__ */ B(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      yo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && On(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && ft(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && ft(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && ft(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && ft(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && ft(n(s))
    ]
  ].filter((c) => c[1]));
  Ko(e, {
    middle: !0,
    children: (c, i) => {
      var u = of(), d = $e(u);
      let v;
      var h = b(f(d));
      {
        var p = (z) => {
          var C = Qd();
          k(z, C);
        }, m = (z) => {
          var C = $d();
          k(z, C);
        };
        te(h, (z) => {
          n(a).complete ? z(p) : z(m, -1);
        });
      }
      var w = b(d, 2);
      {
        var g = (z) => {
          var C = ef(), q = b($e(C), 2), K = b(f(q));
          r(K), k(z, C);
        }, x = (z) => {
          var C = tf(), q = b($e(C), 2), K = f(q);
          r(K), k(z, C);
        }, S = (z) => {
          var C = af(), q = b($e(C), 2), K = f(q), D = b(K);
          r(D);
          var J = b(D), Z = b(q, 2), xe = f(Z);
          vt(xe, 17, () => n(a).problems, (ie) => ie.name + ie.why, (ie, _e) => {
            var pe = nf(), ae = f(pe), Ee = f(ae), W = b(ae, 2), he = f(W);
            H(() => {
              F(Ee, n(_e).name), F(he, n(_e).why);
            }), k(ie, pe);
          });
          var oe = b(xe, 2);
          {
            var ge = (ie) => {
              var _e = rf(), pe = f(_e);
              H((ae) => F(pe, `and ${ae ?? ""} more`), [
                () => ft(n(a).problem_count - n(a).problems.length)
              ]), k(ie, _e);
            };
            te(oe, (ie) => {
              n(a).problem_count > n(a).problems.length && ie(ge);
            });
          }
          H(
            (ie) => {
              F(K, `${ie ?? ""} in `), F(J, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => wo(n(a).problem_count, "file")]
          ), k(z, C);
        };
        te(w, (z) => {
          n(a).complete ? z(g) : n(a).checked ? z(S, -1) : z(x, 1);
        });
      }
      var R = b(w, 2);
      vt(R, 21, () => n(l), ([z, C]) => z, (z, C) => {
        var q = /* @__PURE__ */ B(() => Xr(n(C), 2));
        let K = () => n(q)[0], D = () => n(q)[1];
        var J = sf(), Z = f(J), xe = f(Z), oe = b(Z), ge = f(oe);
        H(() => {
          F(xe, K()), F(ge, D());
        }), k(z, J);
      });
      var P = b(R, 2), A = f(P), M = b(A, 2), N = f(M);
      H(() => {
        v = Fe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), F(N, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), ee("click", A, function(...z) {
        t.onread?.apply(this, z);
      }), ee("click", M, () => {
        t.onread(), location.assign("/");
      }), k(c, u);
    },
    $$slots: { default: !0 }
  }), kt();
}
Rt(["click"]);
const cf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Ji(e) {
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
  const o = Ia(s), l = o.indexOf(t);
  let c;
  if (e.key === "Home") c = o[0];
  else if (e.key === "End") c = o[o.length - 1];
  else {
    const [i, u] = cf[e.key] ?? [];
    if (!i) return;
    const d = t.closest("[data-row]");
    if (d && i === "x") c = Ia(d)[Ia(d).indexOf(t) + u];
    else if (d) {
      const v = Ia(d);
      c = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (i === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], p = h ? Ia(h) : [];
      c = p.find((m) => m.dataset.current === "true") ?? p[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Ia(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ks(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ss(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var uf = /* @__PURE__ */ L('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), df = /* @__PURE__ */ L('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Qi(e, t) {
  xt(t, !0);
  let r = ce(t, "items", 19, () => []), a = ce(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Mt(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), An(() => {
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
  var i = df();
  Lt("pointerdown", dn, (d) => n(s) && !n(s).contains(d.target) && a()()), Lt("scroll", dn, () => a()()), Lt("blur", dn, () => a()()), Lt("keydown", dn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  vt(i, 21, r, (d) => d.label, (d, v) => {
    var h = uf(), p = f(h), m = f(p);
    H(() => F(m, n(v).label)), ee("click", h, () => c(n(v))), k(d, h);
  }), Tn(i, (d) => y(s, d), () => n(s)), on(i, (d) => cn?.(d)), H(() => u = Tt(i, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), ee("keydown", i, function(...d) {
    Ji?.apply(this, d);
  }), ee("contextmenu", i, (d) => d.preventDefault()), Nr(1, i, () => ks, () => ({ duration: 140 })), Nr(2, i, () => ks, () => ({ duration: 90 })), k(e, i), kt();
}
Rt(["keydown", "contextmenu", "click"]);
var ff = /* @__PURE__ */ L('<button class="menu svelte-boz1c"> </button>'), hf = /* @__PURE__ */ L('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Gs(e, t) {
  xt(t, !0);
  let r = ce(t, "no", 3, "Keep reviewing"), a = ce(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Mt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = hf(), l = f(o), c = f(l), i = f(c), u = b(c, 2);
  Os(u, () => t.children);
  var d = b(u, 2), v = f(d);
  {
    var h = (g) => {
      var x = ff(), S = f(x);
      H(() => F(S, r())), ee("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), k(g, x);
    };
    te(v, (g) => {
      r() && g(h);
    });
  }
  var p = b(v, 2);
  let m;
  var w = f(p);
  on(o, (g) => cn?.(g)), Tn(o, (g) => y(s, g), () => n(s)), H(() => {
    fe(o, "aria-label", t.title), F(i, t.title), m = Fe(p, 1, "menu svelte-boz1c", null, m, { go: !a(), lasting: a() }), F(w, t.yes);
  }), Lt("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), ee("click", o, (g) => g.target === n(s) && t.onno()), ee("keydown", o, (g) => g.stopPropagation()), ee("click", p, function(...g) {
    t.onyes?.apply(this, g);
  }), k(e, o), kt();
}
Rt(["click", "keydown"]);
const qr = 236, vf = 300, fa = 6, hs = 8, So = 12, pf = 42, bl = 58, $i = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function ec(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Zi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function gf(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = _l(r, s, a, t)), s = [];
  }, l = ec(e);
  for (const c of new Set(l.map((i) => i.day))) {
    const i = l.filter((d) => d.day === c), u = i.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: c, top: a, height: bl, indices: u }), a += bl;
    for (const d of i) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Hr([v], t) < qr * 0.8) {
        o();
        const m = [[]];
        for (const g of d.items)
          Hr([{ unit: d, items: m.at(-1) }], t) <= qr && m.push([]), m.at(-1).push(g);
        const w = Hr([{ unit: d, items: m[0] }], t);
        m.forEach((g, x) => {
          const S = x === m.length - 1;
          a = _l(r, [{ unit: d, items: g, first: !x, last: S }], a, t, w);
        });
        continue;
      }
      const h = Hr(s, t), p = Hr([...s, v], t);
      s.length && p < qr && qr / p > h / qr && o(), s.push(v), Hr(s, t) <= qr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const pa = (e) => e.unit.items.length > 1;
function tc(e, t) {
  return pa(e) || pa(t) ? So : fa;
}
function Hr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= fa * (s.items.length - 1) + (pa(s) ? hs * 2 : 0), o && (r -= tc(e[o - 1], s));
    for (const l of s.items) a += $i(l);
  }), a ? r / a : 1 / 0;
}
function _l(e, t, r, a, s = 0) {
  const o = Hr(t, a), l = s ? Math.min(o, s) : o <= vf ? o : qr, c = Math.round(l), i = t.some(pa), { first: u, last: d } = t[0], v = i && u ? pf : 0, h = d ? hs : fa;
  i && e.at(-1)?.panels?.length === 0 && (r += So - fa);
  const p = [], m = [];
  let w = 0;
  t.forEach((x, S) => {
    S && (w += tc(t[S - 1], x));
    const R = Math.round(w);
    if (pa(x) && (w += hs), x.items.forEach((P, A) => {
      A && (w += fa);
      const M = Math.round(w);
      w += $i(P) * l, p.push({ index: P.index, twin: P.twin, x: M, y: v, w: Math.round(w) - M, h: c });
    }), pa(x)) {
      w += hs;
      const { g: P, size: A } = x.unit, M = s ? a : Math.round(w) - R;
      m.push({ g: P, size: A, x: R, w: M, h: v + c + h, label: u, last: d });
    }
  });
  const g = v + c + (i ? h : 0);
  return e.push({ top: r, height: g, tiles: p, panels: m }), r + g + (i ? d ? So : 0 : fa);
}
function mf(e, t, r) {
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
function bf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Xs(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const vs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function nc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const _f = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function wl(e, t, r, a = nc(t)) {
  const s = t.filter((l) => vs[e].has(l, a, r)), o = ec(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((c) => c.day === l).flatMap((c) => c.items.flatMap((i) => s[i.index] ?? []))
  );
}
function wf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, c = (3 * a - l + o) / 2;
    return [c, c - o, l].map((i) => Math.min(1, Math.max(0, i)));
  } catch {
    return null;
  }
}
function rc(e) {
  try {
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, i = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? i ? 5 : 7 : a & 7), p = Math.max(3, v ? a & 7 : i ? 5 : 7);
    let m = i ? 6 : 5, w = 0;
    const g = (D, J, Z) => {
      const xe = [];
      for (let oe = 0; oe < J; oe++)
        for (let ge = oe ? 0 : 1; ge * J < D * (J - oe); ge++) {
          const ie = t[m + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          xe.push((ie / 7.5 - 1) * Z);
        }
      return xe;
    }, x = g(h, p, c), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), P = h / p, A = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), M = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), N = document.createElement("canvas");
    N.width = A, N.height = M;
    const z = N.getContext("2d", { willReadFrequently: !0 }), C = z.createImageData(A, M), q = [], K = [];
    for (let D = 0, J = 0; D < M; D++)
      for (let Z = 0; Z < A; Z++, J += 4) {
        let xe = s, oe = o, ge = l;
        for (let ae = 0; ae < h; ae++) q[ae] = Math.cos(Math.PI / A * (Z + 0.5) * ae);
        for (let ae = 0; ae < p; ae++) K[ae] = Math.cos(Math.PI / M * (D + 0.5) * ae);
        for (let ae = 0, Ee = 0; ae < p; ae++)
          for (let W = ae ? 0 : 1; W * p < h * (p - ae); W++, Ee++)
            xe += x[Ee] * q[W] * K[ae] * 2;
        for (let ae = 0, Ee = 0; ae < 3; ae++)
          for (let W = ae ? 0 : 1; W < 3 - ae; W++, Ee++) {
            const he = q[W] * K[ae] * 2;
            oe += S[Ee] * he, ge += R[Ee] * he;
          }
        const ie = xe - 2 / 3 * oe, _e = (3 * xe - ie + ge) / 2, pe = _e - ge;
        C.data[J] = Math.max(0, Math.min(255, Math.round(255 * _e))), C.data[J + 1] = Math.max(0, Math.min(255, Math.round(255 * pe))), C.data[J + 2] = Math.max(0, Math.min(255, Math.round(255 * ie))), C.data[J + 3] = 255;
      }
    return z.putImageData(C, 0, 0), N.toDataURL();
  } catch {
    return null;
  }
}
var yf = /* @__PURE__ */ L("<span> </span>"), xf = /* @__PURE__ */ L('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), kf = /* @__PURE__ */ L('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Sf(e, t) {
  xt(t, !0);
  const r = /* @__PURE__ */ B(() => [
    t.best && "Best",
    xs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = kf();
  let s, o;
  var l = f(a), c = f(l), i = b(l, 2);
  vt(i, 20, () => n(r), (p) => p, (p, m) => {
    var w = yf();
    let g;
    var x = f(w);
    H(
      (S) => {
        g = Fe(w, 1, "svelte-1q5l86f", null, g, S), F(x, m);
      },
      [
        () => ({ best: m === "Best", hint: m === xs(t.shot) })
      ]
    ), k(p, w);
  });
  var u = b(i, 2), d = f(u);
  {
    var v = (p) => {
      var m = sn("Discard");
      k(p, m);
    }, h = (p) => {
      var m = xf(), w = $e(m), g = f(w);
      H(() => F(g, t.shot.old ? "Turned down before" : "Discarded")), k(p, m);
    };
    te(d, (p) => {
      t.kept ? p(v) : p(h, -1);
    });
  }
  H(
    (p, m) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), fe(a, "data-shot", t.shot.s), fe(a, "data-at", t.box.index), o = Tt(a, "", o, p), fe(l, "aria-label", t.shot.files[0]), fe(c, "src", m), fe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${rc(t.shot.th)})` : null
      }),
      () => bo(t.shot)
    ]
  ), ee("contextmenu", a, function(...p) {
    t.onmenu?.apply(this, p);
  }), ee("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), ee("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), k(e, a), kt();
}
Rt(["contextmenu", "click"]);
const ac = "photos.theme", sc = "dark";
function oc() {
  return document.documentElement.dataset.theme === "light" ? "light" : sc;
}
function Ef() {
  const e = localStorage.getItem(ac), t = e === "dark" || e === "light" ? e : sc;
  return document.documentElement.dataset.theme = t, t;
}
function lc(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(ac, e), e;
}
var Mf = /* @__PURE__ */ zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Tf = /* @__PURE__ */ zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Af = /* @__PURE__ */ L('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Eo(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ $(St(oc()));
  const a = /* @__PURE__ */ B(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Af(), o = f(s), l = f(o);
  {
    var c = (u) => {
      var d = Mf();
      k(u, d);
    }, i = (u) => {
      var d = Tf();
      k(u, d);
    };
    te(l, (u) => {
      n(r) === "dark" ? u(c) : u(i, -1);
    });
  }
  H(() => {
    fe(s, "title", n(a)), fe(s, "aria-label", n(a));
  }), ee("click", s, () => y(r, lc(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), kt();
}
Rt(["click"]);
var Rf = /* @__PURE__ */ L('<h1 class="svelte-1i8pk67">Add photos</h1>'), Pf = /* @__PURE__ */ L('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function ic(e, t) {
  xt(t, !0);
  let r = ce(t, "children", 3, void 0), a = ce(t, "wide", 3, !1), s = ce(t, "height", 15, 0);
  var o = Pf();
  let l;
  var c = f(o), i = f(c), u = f(i), d = b(i, 2), v = f(d);
  {
    var h = (g) => {
      var x = er(), S = $e(x);
      Os(S, r), k(g, x);
    }, p = (g) => {
      var x = Rf();
      k(g, x);
    };
    te(v, (g) => {
      r() ? g(h) : g(p, -1);
    });
  }
  var m = b(d, 2), w = f(m);
  Eo(w, {}), on(c, (g) => cn?.(g)), Sa(() => Ir(c, "clientHeight", s)), H(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), ee("click", u, () => location.assign("/")), k(e, o), kt();
}
Rt(["click"]);
var Cf = /* @__PURE__ */ L('<span class="hint svelte-nogjv9"> </span>'), Lf = /* @__PURE__ */ L('<img alt="" decoding="sync" draggable="false"/>'), Of = /* @__PURE__ */ L('<figcaption class="svelte-nogjv9">New</figcaption>'), zf = /* @__PURE__ */ L('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Nf = /* @__PURE__ */ L('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), If = /* @__PURE__ */ L('<span class="best svelte-nogjv9">Best</span> ', 1), Df = /* @__PURE__ */ L('<span class="which svelte-nogjv9"><!> alike</span>'), Ff = /* @__PURE__ */ L('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), jf = /* @__PURE__ */ L('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Bf(e, t) {
  xt(t, !0);
  const r = 15, a = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => n(a).twin ?? t.group.find((Q) => Q.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const Q = t.members.findIndex((Ge) => Ge.g === n(a).g), Pe = t.members.filter((Ge) => Ge.g === n(a).g).length, We = Pe > r ? t.index : Q + Math.floor((Pe - 1) / 2), rt = Math.max(0, Math.min(We - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(rt, rt + r).map((Ge, Ce) => ({ item: Ge, at: rt + Ce }));
  }), l = /* @__PURE__ */ B(() => t.members.map((Q, Pe) => ({ item: Q, at: Pe })).filter(({ item: Q, at: Pe }) => Math.abs(Pe - t.index) < 2 || Q.g === n(a).g && Math.abs(Pe - t.index) < 12));
  let c = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(0);
  function u(Q) {
    if (!Q.w || !Q.h) return { w: n(c), h: n(i) };
    const Pe = Math.min(n(c) / Q.w, n(i) / Q.h);
    return { w: Math.round(Q.w * Pe), h: Math.round(Q.h * Pe) };
  }
  let d = /* @__PURE__ */ $(null);
  Mt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ $(null);
  Mt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = jf(), p = f(h), m = f(p), w = f(m), g = b(m, 2), x = f(g), S = b(g, 2);
  {
    var R = (Q) => {
      var Pe = Cf(), We = f(Pe);
      H((rt) => F(We, rt), [() => xs(n(a))]), k(Q, Pe);
    }, P = /* @__PURE__ */ B(() => xs(n(a)));
    te(S, (Q) => {
      n(P) && Q(R);
    });
  }
  var A = b(S, 4), M = f(A), N = b(A, 2);
  on(N, (Q) => cn?.(Q));
  var z = b(p, 2), C = f(z);
  on(C, (Q) => cn?.(Q));
  var q = b(C, 2);
  let K;
  var D = f(q);
  vt(D, 21, () => n(l), ({ item: Q, at: Pe }) => Q.s, (Q, Pe) => {
    let We = () => n(Pe).item, rt = () => n(Pe).at;
    const Ge = /* @__PURE__ */ B(() => u(We()));
    var Ce = Lf();
    let He, Je;
    H(
      (me, Oe) => {
        fe(Ce, "src", me), He = Fe(Ce, 1, "svelte-nogjv9", null, He, { now: rt() === t.index }), Je = Tt(Ce, "", Je, Oe);
      },
      [
        () => Ld(We()),
        () => ({
          width: `${n(Ge).w ?? ""}px`,
          height: `${n(Ge).h ?? ""}px`,
          "background-image": `url(${bo(We()) ?? ""})`
        })
      ]
    ), k(Q, Ce);
  });
  var J = b(D, 2);
  {
    var Z = (Q) => {
      var Pe = Of();
      k(Q, Pe);
    };
    te(J, (Q) => {
      n(s) && Q(Z);
    });
  }
  var xe = b(q, 2);
  {
    var oe = (Q) => {
      const Pe = /* @__PURE__ */ B(() => u(n(s)));
      var We = zf(), rt = f(We), Ge = f(rt);
      let Ce;
      var He = b(rt, 2), Je = f(He);
      H(
        (me) => {
          fe(Ge, "src", `/d/${n(s).s ?? ""}.webp`), Ce = Tt(Ge, "", Ce, {
            width: `${n(Pe).w ?? ""}px`,
            height: `${n(Pe).h ?? ""}px`
          }), F(Je, `Already in your library${me ?? ""}`);
        },
        [
          () => n(s).t ? `, ${_o(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(Q, We);
    };
    te(xe, (Q) => {
      n(s) && Q(oe);
    });
  }
  var ge = b(xe, 2);
  on(ge, (Q) => cn?.(Q));
  var ie = b(z, 2), _e = f(ie);
  vt(_e, 21, () => n(o), ({ item: Q, at: Pe }) => Q.s, (Q, Pe) => {
    let We = () => n(Pe).item, rt = () => n(Pe).at;
    var Ge = Nf();
    let Ce;
    var He = f(Ge);
    H(
      (Je) => {
        Ce = Fe(Ge, 1, "small svelte-nogjv9", null, Ce, {
          now: rt() === t.index,
          out: !t.kept[We().s],
          linked: rt() > 0 && t.members[rt() - 1].g === We().g
        }), fe(Ge, "aria-label", We().files[0]), fe(He, "src", Je);
      },
      [() => bo(We())]
    ), ee("click", Ge, () => t.ongo(rt() - t.index)), k(Q, Ge);
  }), Tn(_e, (Q) => y(v, Q), () => n(v));
  var pe = b(_e, 2), ae = f(pe);
  {
    var Ee = (Q) => {
      var Pe = Df(), We = f(Pe);
      {
        var rt = (Ce) => {
          var He = If(), Je = b($e(He));
          H(() => F(Je, ` of ${t.group.length ?? ""}`)), k(Ce, He);
        }, Ge = (Ce) => {
          var He = sn();
          H((Je) => F(He, `${Je ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Ce, He);
        };
        te(We, (Ce) => {
          t.best ? Ce(rt) : Ce(Ge, -1);
        });
      }
      k(Q, Pe);
    };
    te(ae, (Q) => {
      t.group.length > 1 && Q(Ee);
    });
  }
  var W = b(ae, 2);
  let he;
  var Re = f(W), le = b(W, 2), ye = f(le), qe = b(ye), Ze = f(qe), we = b(le, 2);
  {
    var Se = (Q) => {
      var Pe = Ff();
      ee("click", Pe, function(...We) {
        t.onbest?.apply(this, We);
      }), k(Q, Pe);
    };
    te(we, (Q) => {
      t.group.length > 1 && Q(Se);
    });
  }
  on(pe, (Q) => cn?.(Q)), Tn(h, (Q) => y(d, Q), () => n(d)), H(
    (Q, Pe, We, rt) => {
      fe(h, "aria-label", n(a).files[0]), F(w, Q), F(x, `${Pe ?? ""}${We ?? ""} · ${rt ?? ""}`), F(M, `${t.index + 1} of ${t.members.length ?? ""}`), C.disabled = t.index === 0, K = Fe(q, 1, "svelte-nogjv9", null, K, { out: !t.kept[n(a).s] }), ge.disabled = t.index === t.members.length - 1, he = Fe(W, 1, "state svelte-nogjv9", null, he, { gone: !t.kept[n(a).s] }), F(Re, t.kept[n(a).s] ? "Keeping" : "Discarded"), F(ye, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), F(Ze, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => _o(Zi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => On(n(a).bytes)
    ]
  ), Lt("cancel", h, (Q) => {
    Q.preventDefault(), t.onclose();
  }), Lt("wheel", h, (Q) => Q.preventDefault()), ee("click", N, function(...Q) {
    t.onclose?.apply(this, Q);
  }), ee("click", C, () => t.ongo(-1)), Ir(D, "clientWidth", (Q) => y(c, Q)), Ir(D, "clientHeight", (Q) => y(i, Q)), ee("click", ge, () => t.ongo(1)), ee("click", le, function(...Q) {
    t.onflip?.apply(this, Q);
  }), k(e, h), kt();
}
Rt(["click"]);
var qf = /* @__PURE__ */ L('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Hf = /* @__PURE__ */ L('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Yf = /* @__PURE__ */ L('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Kf = /* @__PURE__ */ L("<div><!></div>"), Uf = /* @__PURE__ */ L('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Wf = /* @__PURE__ */ L('<div class="row svelte-1bn1j5r"><!> <!></div>'), Gf = /* @__PURE__ */ L('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Xf = /* @__PURE__ */ L('<p class="empty svelte-1bn1j5r"> </p>'), Vf = /* @__PURE__ */ L('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Zf = /* @__PURE__ */ L('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), yl = /* @__PURE__ */ L("<li> </li>"), Jf = /* @__PURE__ */ L('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Qf = /* @__PURE__ */ L("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), $f = /* @__PURE__ */ L('<kbd class="svelte-1bn1j5r"> </kbd>'), eh = /* @__PURE__ */ L('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), th = /* @__PURE__ */ L('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), nh = /* @__PURE__ */ L('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function rh(e, t) {
  xt(t, !0);
  let r = ce(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(St({})), l = /* @__PURE__ */ $(!1), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), h = !1, p = /* @__PURE__ */ $(!1), m = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ $([]), g = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), P = /* @__PURE__ */ $(56);
  const A = /* @__PURE__ */ B(() => nc(n(s))), M = /* @__PURE__ */ B(() => new Set([...n(A).values()].filter((I) => I.length > 1).map((I) => Xs(I).s))), N = /* @__PURE__ */ B(() => gf(n(u), n(x))), z = /* @__PURE__ */ B(() => n(N).rows.filter((I) => I.top + I.height > n(S) - a && I.top < n(S) + n(R) + a)), C = /* @__PURE__ */ B(() => {
    const I = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const U of n(s))
      n(o)[U.s] ? (I.keeping += 1, I.bytes += U.bytes, U.k === "video" && (I.videos += 1)) : U.old || (I.discarding += 1);
    return I;
  }), q = /* @__PURE__ */ B(() => yo(n(C).keeping - n(C).videos, n(C).videos)), K = /* @__PURE__ */ B(() => Object.keys(vs).map((I) => [
    I,
    n(s).reduce((U, ue) => U + (vs[I].has(ue, n(A), n(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      y(s, _f((await jn.shots()).shots)), y(o, Object.fromEntries(n(s).map((I) => [I.s, I.keep])), !0), n(l) ? y(u, wl(n(i), n(s), n(o))) : await oe(Z.view ?? n(i)), y(l, !0);
    } catch (I) {
      y(c, I.message, !0);
    }
  }
  const J = "photos.import.places";
  let Z = {};
  const xe = () => {
    n(l) && (Z = {
      ...Z,
      of: t.batch.created_at,
      view: n(i),
      [n(i)]: scrollY
    }, sessionStorage.setItem(J, JSON.stringify(Z)));
  };
  An(() => {
    const I = JSON.parse(sessionStorage.getItem(J) ?? "{}");
    I.of === t.batch.created_at && (Z = I), D();
  });
  async function oe(I) {
    xe();
    const U = I === n(i) && n(l) ? 0 : Z[I] ?? 0;
    y(i, I, !0), y(u, wl(I, n(s), n(o), n(A))), y(d, 0), y(v, h = !1, !0), await zr(), scrollTo(0, U);
  }
  let ge = Promise.resolve();
  function ie(I) {
    for (const [U, ue] of I) n(o)[U] = ue;
    ge = ge.then(async () => {
      try {
        for (const U of [!0, !1]) {
          const ue = I.filter((ze) => ze[1] === U).map((ze) => ze[0]);
          ue.length && await jn.choose(U ? "keep" : "discard", ue);
        }
        y(c, "");
      } catch (U) {
        await D(), y(c, `That was not saved. ${U.message}`);
      }
    });
  }
  function _e(I) {
    const U = I.filter(([ue, ze]) => n(o)[ue.s] !== ze).map(([ue, ze]) => [ue.s, ze]);
    return U.length ? (y(w, [
      ...n(w),
      U.map(([ue, ze]) => [ue, !ze])
    ]), ie(U), !0) : !1;
  }
  function pe() {
    const I = n(w).at(-1);
    if (!I) return;
    y(w, n(w).slice(0, -1)), ie(I);
    const U = n(u).findIndex((ue) => ue.s === I[0][0]);
    U >= 0 && Re(U);
  }
  const ae = (I, U) => _e(n(A).get(I).map((ue) => [ue, U]));
  function Ee(I) {
    const U = Xs(n(A).get(I));
    _e(n(A).get(I).map((ue) => [ue, ue === U])), n(p) && n(u).includes(U) && Re(n(u).indexOf(U));
  }
  function W(I) {
    y(d, I, !0), h = y(p, !0);
  }
  function he(I) {
    const U = [
      { label: "Open", run: () => W(n(u).indexOf(I)) },
      {
        label: n(o)[I.s] ? "Discard" : "Keep",
        run: () => _e([[I, !n(o)[I.s]]])
      }
    ];
    return n(A).get(I.g).length < 2 ? U : [
      ...U,
      {
        label: "Keep only the best alike",
        run: () => Ee(I.g)
      },
      { label: "Keep all alike", run: () => ae(I.g, !0) },
      { label: "Discard all alike", run: () => ae(I.g, !1) }
    ];
  }
  async function Re(I) {
    y(d, Math.min(Math.max(I, 0), n(u).length - 1), !0), y(v, h = !0, !0), n(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await zr();
    const U = le(n(d));
    if (!U) return;
    const ue = n(P) + 30;
    U.top < scrollY ? scrollTo({ top: U.top - 12 }) : U.top + U.height + ue > scrollY + innerHeight - 90 && scrollTo({ top: U.top + U.height + ue - innerHeight + 90 });
  }
  const le = (I) => n(N).rows.find((U) => U.tiles?.some((ue) => ue.index === I));
  function ye() {
    const I = le(n(d)), U = I && I.top + n(P) + 30 - scrollY;
    return h && I && U + I.height > n(P) && U < innerHeight;
  }
  function qe(I) {
    if (!I.movementX && !I.movementY) return;
    const U = I.target.closest("[data-shot]");
    U && (y(d, Number(U.dataset.at), !0), h = !0, y(v, !1));
  }
  function Ze(I) {
    if (n(m) || n(g) || !n(u).length || I.altKey || I.metaKey) return;
    const U = I.key.length === 1 ? I.key.toLowerCase() : I.key, ue = n(u)[n(d)];
    if (I.ctrlKey) {
      if (U !== "z") return;
      pe();
    } else if (U === "Escape") y(p, !1);
    else if (U === "?") y(m, "keys");
    else if (U === "u") pe();
    else {
      if ((U === "Enter" || U === " ") && I.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (we.has(U)) {
        if (!n(p) && !ye()) Re(Q());
        else if (n(p) && (U === "ArrowUp" || U === "ArrowDown"))
          Re(bf(n(u), n(d), U === "ArrowDown" ? 1 : -1));
        else if (U.startsWith("Arrow")) Re(mf(n(N).rows, n(d), U));
        else if (U === "Enter" || U === " ")
          y(p, !n(p)), y(v, !0);
        else if (U === "a") ae(ue.g, !0);
        else if (U === "b") Ee(ue.g);
        else if (U === "k") _e([[ue, !0]]);
        else if ((U === "x" || U === "Delete") && I.shiftKey) ae(ue.g, !1);
        else if (U === "x" || U === "Delete") {
          const ze = n(o)[ue.s];
          _e([[ue, !ze]]), ze && n(p) && Re(n(d) + 1);
        }
      } else return;
    }
    !n(p) && !I.ctrlKey && U.length === 1 && y(v, h, !0), I.preventDefault();
  }
  const we = /* @__PURE__ */ new Set([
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
  function Se(I) {
    const U = I.filter((ue) => n(u)[ue].k === "video").length;
    return yo(I.length - U, U);
  }
  function Q() {
    return n(N).rows.find((U) => U.tiles?.some((ue) => ue.index !== void 0) && U.top >= scrollY)?.tiles.find((U) => U.index !== void 0).index ?? 0;
  }
  function Pe(I) {
    const U = n(A).get(I.g), ue = U.filter((De) => n(o)[De.s]), ze = I.size < U.length ? `${I.size} of ${U.length} alike` : `${U.length} alike`;
    return {
      several: U.length > 1,
      says: U.length > 1 ? ze : "Like one you have",
      twin: U.length > 1 && U.some((De) => De.twin) ? "and like one you have" : "",
      keeping: ue.length < U.length ? `keeping ${ue.length ? ft(ue.length) : "none"}` : "",
      best: ue.length === 1 && ue[0] === Xs(U),
      all: ue.length === U.length,
      none: !ue.length
    };
  }
  var We = nh();
  Lt("keydown", dn, Ze), Lt("pagehide", dn, xe);
  var rt = $e(We);
  ic(rt, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(I) {
      y(P, I, !0);
    },
    children: (I, U) => {
      var ue = er(), ze = $e(ue);
      vt(ze, 17, () => n(K), ([De, j]) => De, (De, j) => {
        var re = /* @__PURE__ */ B(() => Xr(n(j), 2));
        let ve = () => n(re)[0], Ne = () => n(re)[1];
        var V = er(), be = $e(V);
        {
          var Me = (Te) => {
            var Ie = qf();
            let je;
            var et = f(Ie), at = b(et), Ve = f(at);
            H(
              (st) => {
                je = Fe(Ie, 1, "menu", null, je, { on: n(i) === ve() }), fe(Ie, "aria-pressed", n(i) === ve()), F(et, `${vs[ve()].label ?? ""} `), F(Ve, st);
              },
              [() => ft(Ne())]
            ), ee("click", Ie, () => oe(ve())), k(Te, Ie);
          };
          te(be, (Te) => {
            (Ne() || ve() === "all" || ve() === n(i)) && Te(Me);
          });
        }
        k(De, V);
      }), k(I, ue);
    },
    $$slots: { default: !0 }
  });
  var Ge = b(rt, 2);
  let Ce;
  var He = f(Ge);
  let Je;
  vt(He, 21, () => n(z), (I) => I.top, (I, U) => {
    var ue = er(), ze = $e(ue);
    {
      var De = (re) => {
        var ve = Wf();
        let Ne;
        var V = f(ve);
        vt(V, 17, () => n(U).panels, (Me) => Me.x, (Me, Te) => {
          var Ie = Kf();
          let je, et;
          var at = f(Ie);
          {
            var Ve = (st) => {
              const G = /* @__PURE__ */ B(() => Pe(n(Te)));
              var tt = Yf(), bt = $e(tt), Et = f(bt), Pt = f(Et), zt = b(Et, 2);
              {
                var Zt = (It) => {
                  var Jt = sn();
                  H((se) => F(Jt, se), [
                    () => [n(G).twin, n(G).keeping].filter(Boolean).join(", ")
                  ]), k(It, Jt);
                };
                te(zt, (It) => {
                  n(Te).w > 480 && It(Zt);
                });
              }
              var nn = b(bt, 2);
              {
                var Nt = (It) => {
                  var Jt = Hf(), se = $e(Jt), Le = b(se, 2), Ke = b(Le, 2);
                  H(() => {
                    se.disabled = n(G).best, Le.disabled = n(G).all, Ke.disabled = n(G).none;
                  }), ee("click", se, () => Ee(n(Te).g)), ee("click", Le, () => ae(n(Te).g, !0)), ee("click", Ke, () => ae(n(Te).g, !1)), k(It, Jt);
                };
                te(nn, (It) => {
                  n(G).several && It(Nt);
                });
              }
              H(() => F(Pt, n(G).says)), k(st, tt);
            };
            te(at, (st) => {
              n(Te).label && st(Ve);
            });
          }
          H(() => {
            je = Fe(Ie, 1, "panel svelte-1bn1j5r", null, je, { first: n(Te).label, last: n(Te).last }), et = Tt(Ie, "", et, {
              left: `${n(Te).x ?? ""}px`,
              width: `${n(Te).w ?? ""}px`,
              height: `${n(Te).h ?? ""}px`
            });
          }), k(Me, Ie);
        });
        var be = b(V, 2);
        vt(be, 17, () => n(U).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, Te) => {
          var Ie = er(), je = $e(Ie);
          {
            var et = (Ve) => {
              var st = Uf();
              let G;
              var tt = f(st);
              H(() => {
                G = Tt(st, "", G, {
                  left: `${n(Te).x ?? ""}px`,
                  top: `${n(Te).y ?? ""}px`,
                  width: `${n(Te).w ?? ""}px`,
                  height: `${n(Te).h ?? ""}px`
                }), fe(tt, "src", `/t/${n(Te).twin.s ?? ""}.webp`);
              }), k(Ve, st);
            }, at = (Ve) => {
              const st = /* @__PURE__ */ B(() => n(u)[n(Te).index]);
              {
                let G = /* @__PURE__ */ B(() => n(M).has(n(st).s)), tt = /* @__PURE__ */ B(() => n(v) && n(d) === n(Te).index);
                Sf(Ve, {
                  get shot() {
                    return n(st);
                  },
                  get box() {
                    return n(Te);
                  },
                  get kept() {
                    return n(o)[n(st).s];
                  },
                  get best() {
                    return n(G);
                  },
                  get focused() {
                    return n(tt);
                  },
                  onopen: () => W(n(Te).index),
                  onflip: () => _e([[n(st), !n(o)[n(st).s]]]),
                  onmenu: (bt) => {
                    bt.preventDefault(), y(d, n(Te).index, !0), y(g, { x: bt.clientX, y: bt.clientY, shot: n(st) });
                  }
                });
              }
            };
            te(je, (Ve) => {
              n(Te).twin ? Ve(et) : Ve(at, -1);
            });
          }
          k(Me, Ie);
        }), H(() => Ne = Tt(ve, "", Ne, {
          top: `${n(U).top ?? ""}px`,
          height: `${n(U).height ?? ""}px`
        })), k(re, ve);
      }, j = (re) => {
        var ve = Gf();
        let Ne;
        var V = f(ve), be = b(V), Me = f(be);
        H(
          (Te, Ie) => {
            Ne = Tt(ve, "", Ne, { top: `${n(U).top ?? ""}px` }), F(V, `${Te ?? ""} `), F(Me, Ie);
          },
          [
            () => _o(n(U).day),
            () => Se(n(U).indices)
          ]
        ), k(re, ve);
      };
      te(ze, (re) => {
        n(U).tiles ? re(De) : re(j, -1);
      });
    }
    k(I, ue);
  });
  var me = b(He, 2);
  {
    var Oe = (I) => {
      var U = Xf(), ue = f(U);
      H(() => F(ue, n(i) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(I, U);
    };
    te(me, (I) => {
      n(l) && !n(u).length && I(Oe);
    });
  }
  var Be = b(Ge, 2);
  {
    var Ue = (I) => {
      var U = Zf(), ue = f(U);
      {
        var ze = (Ve) => {
          var st = Vf(), G = f(st);
          H(() => F(G, n(c) || r())), k(Ve, st);
        };
        te(ue, (Ve) => {
          (n(c) || r()) && Ve(ze);
        });
      }
      var De = b(ue, 2), j = f(De);
      let re;
      var ve = b(f(j)), Ne = f(ve), V = b(ve, 4);
      let be;
      var Me = f(V), Te = b(j, 2), Ie = b(Te, 2), je = b(Ie, 2), et = b(je, 2), at = f(et);
      on(De, (Ve) => cn?.(Ve)), H(
        (Ve, st, G) => {
          re = Tt(j, "", re, Ve), F(Ne, st), be = Fe(V, 1, "svelte-1bn1j5r", null, be, { some: n(C).discarding }), F(Me, G), je.disabled = !n(w).length, et.disabled = !n(l), F(at, n(q) ? `Add ${n(q)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(n(s).length).length ?? ""}ch` }),
          () => ft(n(C).keeping),
          () => ft(n(C).discarding)
        ]
      ), ee("click", Te, () => y(m, "cancel")), ee("click", Ie, () => y(m, "keys")), ee("click", je, pe), ee("click", et, () => y(m, "add")), k(I, U);
    };
    te(Be, (I) => {
      (n(l) || n(c)) && I(Ue);
    });
  }
  var Xe = b(Be, 2);
  {
    var Ye = (I) => {
      {
        let U = /* @__PURE__ */ B(() => he(n(g).shot));
        Qi(I, {
          get x() {
            return n(g).x;
          },
          get y() {
            return n(g).y;
          },
          get items() {
            return n(U);
          },
          onclose: () => y(g, null)
        });
      }
    };
    te(Xe, (I) => {
      n(g) && I(Ye);
    });
  }
  var nt = b(Xe, 2);
  {
    var pt = (I) => {
      const U = /* @__PURE__ */ B(() => n(A).get(n(u)[n(d)].g));
      {
        let ue = /* @__PURE__ */ B(() => n(M).has(n(u)[n(d)].s));
        Bf(I, {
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
            return n(ue);
          },
          get group() {
            return n(U);
          },
          ongo: (ze) => Re(n(d) + ze),
          onflip: () => _e([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Ee(n(u)[n(d)].g),
          onclose: () => y(p, !1)
        });
      }
    };
    te(nt, (I) => {
      n(p) && n(u)[n(d)] && I(pt);
    });
  }
  var mt = b(nt, 2);
  {
    var At = (I) => {
      {
        let U = /* @__PURE__ */ B(() => n(q) ? `Add ${n(q)}?` : "Finish without adding any?"), ue = /* @__PURE__ */ B(() => n(q) ? `Add ${n(q)}` : "Finish");
        Gs(I, {
          get title() {
            return n(U);
          },
          get yes() {
            return n(ue);
          },
          onno: () => y(m, ""),
          onyes: async () => {
            y(m, ""), await ge, t.onadd();
          },
          children: (ze, De) => {
            var j = Jf(), re = f(j);
            {
              var ve = (Ie) => {
                var je = yl(), et = f(je);
                H((at) => F(et, `${at ?? ""} will be copied into the library.`), [() => On(n(C).bytes)]), k(Ie, je);
              };
              te(re, (Ie) => {
                n(q) && Ie(ve);
              });
            }
            var Ne = b(re, 2);
            {
              var V = (Ie) => {
                var je = yl(), et = f(je);
                H((at) => F(et, `The ${at ?? ""} discarded will be remembered as turned down.`), [() => ft(n(C).discarding)]), k(Ie, je);
              };
              te(Ne, (Ie) => {
                n(C).discarding && Ie(V);
              });
            }
            var be = b(Ne, 2), Me = b(f(be)), Te = f(Me);
            H(
              (Ie) => {
                fe(Me, "title", t.batch.source), F(Te, Ie);
              },
              [() => Ns(t.batch.source)]
            ), k(ze, j);
          },
          $$slots: { default: !0 }
        });
      }
    }, it = (I) => {
      Gs(I, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(m, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (U, ue) => {
          var ze = Qf();
          k(U, ze);
        },
        $$slots: { default: !0 }
      });
    }, Ot = (I) => {
      Gs(I, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(m, ""),
        onyes: () => y(m, ""),
        children: (U, ue) => {
          var ze = th(), De = $e(ze);
          vt(
            De,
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
            ([j, re]) => j,
            (j, re) => {
              var ve = /* @__PURE__ */ B(() => Xr(re, 2));
              let Ne = () => n(ve)[0], V = () => n(ve)[1];
              var be = eh(), Me = $e(be);
              vt(Me, 20, () => Ne().split(" "), (je) => je, (je, et) => {
                var at = $f(), Ve = f(at);
                H(() => F(Ve, et)), k(je, at);
              });
              var Te = b(Me, 2), Ie = f(Te);
              H(() => F(Ie, V())), k(j, be);
            }
          ), k(U, ze);
        },
        $$slots: { default: !0 }
      });
    };
    te(mt, (I) => {
      n(m) === "add" ? I(At) : n(m) === "cancel" ? I(it, 1) : n(m) === "keys" && I(Ot, 2);
    });
  }
  H(() => {
    Ce = Tt(Ge, "", Ce, { "padding-top": `${n(P) + 30}px` }), Je = Tt(He, "", Je, { height: `${n(N).height ?? ""}px` });
  }), bd("y", () => n(S), (I) => y(S, I, !0)), Wi("innerHeight", (I) => y(R, I, !0)), ee("pointermove", He, qe), Ir(He, "clientWidth", (I) => y(x, I)), k(e, We), kt();
}
Rt(["click", "pointermove"]);
var ah = /* @__PURE__ */ L('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), sh = /* @__PURE__ */ L('<div class="drive none svelte-n43wxv"> </div>'), oh = /* @__PURE__ */ L('<p class="error svelte-n43wxv" role="alert"> </p>'), lh = /* @__PURE__ */ L(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function ih(e, t) {
  xt(t, !0);
  let r = ce(t, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(void 0);
  async function u() {
    y(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  An(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    y(o, !0), y(c, "");
    try {
      const h = (await jn.pick()).path;
      h && (y(a, h, !0), await zr(), n(
        i
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      y(c, h.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function v(h) {
    y(l, h, !0), y(c, ""), await t.onscan(h), y(l, "");
  }
  Ko(e, {
    title: "Where are the new photos?",
    children: (h, p) => {
      var m = lh(), w = b($e(m), 2);
      vt(
        w,
        17,
        () => n(s) ?? [],
        (q) => q.path,
        (q, K) => {
          var D = ah(), J = b(f(D), 2), Z = f(J), xe = f(Z), oe = b(Z, 2), ge = f(oe), ie = b(J, 2), _e = f(ie);
          H(
            (pe, ae) => {
              D.disabled = !!n(l), fe(D, "title", n(K).path), F(xe, n(K).label || "Card"), F(ge, `${pe ?? ""} · ${ae ?? ""} on it`), F(_e, n(l) === n(K).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ns(n(K).path, 40),
              () => On(n(K).used)
            ]
          ), ee("click", D, () => v(n(K).path)), k(q, D);
        },
        (q) => {
          var K = sh(), D = f(K);
          H(() => F(D, n(s) ? "Put a card in and it will show up here." : "")), k(q, K);
        }
      );
      var g = b(w, 2), x = b(f(g), 2), S = f(x);
      gi(S);
      var R = b(S, 2), P = f(R), A = b(R, 2);
      let M;
      var N = f(A);
      Tn(A, (q) => y(i, q), () => n(i));
      var z = b(g, 2);
      {
        var C = (q) => {
          var K = oh(), D = f(K);
          H(() => F(D, n(c) || r())), k(q, K);
        };
        te(z, (q) => {
          (n(c) || r()) && q(C);
        });
      }
      H(
        (q, K) => {
          fe(S, "title", n(a)), R.disabled = n(o), F(P, n(o) ? "Choosing…" : "Choose…"), M = Fe(A, 1, "menu", null, M, q), A.disabled = K, F(N, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Lt("submit", g, (q) => {
        q.preventDefault(), v(n(a));
      }), Ui(S, () => n(a), (q) => y(a, q)), ee("click", R, d), k(h, m);
    },
    $$slots: { default: !0 }
  }), kt();
}
Rt(["click"]);
var ch = /* @__PURE__ */ L('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), uh = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), dh = /* @__PURE__ */ L('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), fh = /* @__PURE__ */ L('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), hh = /* @__PURE__ */ L('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), vh = /* @__PURE__ */ L('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), ph = /* @__PURE__ */ L('<button class="menu">Cancel import</button>'), gh = /* @__PURE__ */ L('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), mh = /* @__PURE__ */ L('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), bh = /* @__PURE__ */ L('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function _h(e, t) {
  xt(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), c = /* @__PURE__ */ B(() => n(l) ? n(o).indexOf(n(l).step) : 0), i = /* @__PURE__ */ B(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (m) => n(i) ? On(m) : ft(m), d = /* @__PURE__ */ B(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ B(() => n(d) > 0.05 ? zd(n(l).left) : ""), h = /* @__PURE__ */ B(() => a.filter(([m]) => m === "new" || t.batch?.counts[m])), p = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let m = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ko(e, {
      get title() {
        return n(m);
      },
      children: (w, g) => {
        var x = bh(), S = $e(x), R = f(S), P = b(S, 2);
        {
          var A = (M) => {
            var N = mh(), z = $e(N);
            go(z, () => n(c), (pe) => {
              var ae = ch();
              let Ee;
              var W = f(ae);
              let he;
              H(
                (Re) => {
                  Ee = Fe(ae, 1, "track svelte-1p70u5a", null, Ee, { unknown: t.running && !n(d) }), fe(ae, "aria-label", r[n(o)[n(c)]]), fe(ae, "aria-valuenow", Re), he = Tt(W, "", he, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(pe, ae);
            });
            var C = b(z, 2), q = f(C), K = f(q), D = b(q, 2), J = f(D), Z = b(C, 2);
            vt(Z, 22, () => n(o), (pe) => pe, (pe, ae, Ee) => {
              var W = dh();
              let he;
              var Re = f(W), le = f(Re);
              {
                var ye = (Ze) => {
                  var we = uh();
                  k(Ze, we);
                };
                te(le, (Ze) => {
                  n(Ee) < n(c) && Ze(ye);
                });
              }
              var qe = b(Re);
              H(() => {
                fe(W, "aria-current", n(Ee) === n(c) ? "step" : void 0), he = Fe(W, 1, "svelte-1p70u5a", null, he, {
                  done: n(Ee) < n(c),
                  now: n(Ee) === n(c),
                  still: !t.running
                }), F(qe, ` ${r[ae] ?? ""}`);
              }), k(pe, W);
            });
            var xe = b(Z, 2);
            {
              var oe = (pe) => {
                var ae = hh(), Ee = f(ae), W = f(Ee), he = f(W), Re = b(W), le = f(Re), ye = b(Ee, 2);
                vt(ye, 17, () => n(h), ([qe, Ze]) => qe, (qe, Ze) => {
                  var we = /* @__PURE__ */ B(() => Xr(n(Ze), 2));
                  let Se = () => n(we)[0], Q = () => n(we)[1];
                  var Pe = fh(), We = f(Pe), rt = f(We), Ge = b(We), Ce = f(Ge);
                  H(
                    (He) => {
                      Fe(Pe, 1, jo(Se()), "svelte-1p70u5a"), F(rt, He), F(Ce, Q());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[Se()] ?? 0) : "–"
                    ]
                  ), k(qe, Pe);
                }), H(
                  (qe, Ze) => {
                    F(he, qe), F(le, `found${Ze ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${On(t.batch.bytes)}` : ""
                  ]
                ), k(pe, ae);
              };
              te(xe, (pe) => {
                n(s) || pe(oe);
              });
            }
            var ge = b(xe, 2);
            {
              var ie = (pe) => {
                var ae = vh(), Ee = b(f(ae), 2);
                ee("click", Ee, function(...W) {
                  t.onstop?.apply(this, W);
                }), k(pe, ae);
              }, _e = (pe) => {
                var ae = gh(), Ee = f(ae);
                let W;
                var he = f(Ee), Re = b(Ee, 2);
                {
                  var le = (qe) => {
                    var Ze = ph();
                    ee("click", Ze, function(...we) {
                      t.oncancel?.apply(this, we);
                    }), k(qe, Ze);
                  };
                  te(Re, (qe) => {
                    n(s) || qe(le);
                  });
                }
                var ye = b(Re, 2);
                H(
                  (qe) => {
                    W = Fe(Ee, 1, "svelte-1p70u5a", null, W, qe), F(he, n(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(p)) })
                  ]
                ), ee("click", ye, function(...qe) {
                  t.oncontinue?.apply(this, qe);
                }), k(pe, ae);
              };
              te(ge, (pe) => {
                t.running ? pe(ie) : pe(_e, -1);
              });
            }
            H(
              (pe) => {
                F(K, `${pe ?? ""} `), F(J, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(M, N);
          };
          te(P, (M) => {
            t.running !== "drop" && M(A);
          });
        }
        H(
          (M) => {
            fe(S, "title", t.batch?.source), F(R, `${M ?? ""} `);
          },
          [
            () => t.batch ? Ns(t.batch.source, 72) : ""
          ]
        ), k(w, x);
      },
      $$slots: { default: !0 }
    });
  }
  kt();
}
Rt(["click"]);
var wh = /* @__PURE__ */ L('<p class="quiet svelte-1aecffl"> </p>'), yh = /* @__PURE__ */ L("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), xh = /* @__PURE__ */ L('<!> <main class="svelte-1aecffl"><!></main>', 1);
function kh(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(St(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => n(r)?.batch ?? null), c = /* @__PURE__ */ B(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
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
  Mt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], g = { review: "Ready to review", done: "Photos added" }[n(c)];
    document.title = w ? `${w}…` : g ?? "Add photos";
  }), An(() => {
    let w = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await i(), w = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(w);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = er(), h = $e(v);
  {
    var p = (w) => {
      {
        let g = /* @__PURE__ */ B(() => n(r).error || n(a));
        rh(w, {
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
    }, m = (w) => {
      var g = xh(), x = $e(g);
      ic(x, {});
      var S = b(x, 2), R = f(S);
      {
        var P = (C) => {
          var q = wh(), K = f(q);
          H(() => F(K, n(a) || "Loading…")), k(C, q);
        }, A = (C) => {
          var q = yh();
          k(C, q);
        }, M = (C) => {
          {
            let q = /* @__PURE__ */ B(() => n(a) || n(r).error);
            ih(C, {
              onscan: (K) => u(() => jn.scan(K)),
              get error() {
                return n(q);
              }
            });
          }
        }, N = (C) => {
          lf(C, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, z = (C) => {
          {
            let q = /* @__PURE__ */ B(() => n(c) === "start" ? null : n(l)), K = /* @__PURE__ */ B(() => n(a) || n(r).error);
            _h(C, {
              get batch() {
                return n(q);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(K);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => n(c) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        te(R, (C) => {
          n(r) === null ? C(P) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? C(M, 2) : n(c) === "done" && !n(r).running ? C(N, 3) : C(z, -1) : C(A, 1);
        });
      }
      k(w, g);
    };
    te(h, (w) => {
      n(c) === "review" && !n(r).running ? w(p) : w(m, -1);
    });
  }
  k(e, v), kt();
}
const ya = "G:\\photos", xl = [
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
      value: t ? `${ya}\\${t}\\${e.key}` : `${ya}\\${e.key}`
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
function cc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = ya.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Uo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Sh(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const kl = { width: "wide", height: "tall", long_edge: "on the long side" };
function Es(e) {
  const { column: t, op: r, value: a } = e;
  if (t in kl)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${kl[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Eh(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function uc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Eh(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const is = (e, t = qt, r = qt, a = qt, s = qt) => {
  var o = Mh(), l = f(o), c = f(l), i = b(l, 2), u = f(i), d = f(u), v = b(u, 2), h = f(v);
  H(
    (p, m) => {
      Fe(l, 1, jo(t()), "svelte-1vgp6n7"), F(c, r()), F(d, p), F(h, m);
    },
    [
      () => a() === void 0 ? "…" : ft(a()),
      () => a() === void 0 ? "" : On(s())
    ]
  ), k(e, o);
};
var Mh = /* @__PURE__ */ L('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Th = /* @__PURE__ */ L('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Ah(e, t) {
  xt(t, !0);
  let r = ce(t, "counts", 3, null), a = ce(t, "files", 3, null), s = ce(t, "filesAt", 3, null), o = ce(t, "stale", 3, !1), l = ce(t, "busy", 3, !1);
  const c = /* @__PURE__ */ B(() => a() === "loading");
  var i = Th(), u = f(i);
  let d;
  var v = b(f(u), 2), h = f(v);
  is(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var p = b(h, 2);
  is(p, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var m = b(u, 2), w = b(f(m), 2), g = f(w);
  let x;
  var S = f(g);
  is(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = b(S, 2);
  is(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = b(g, 2), A = f(P), M = b(w, 2);
  let N;
  var z = f(M);
  {
    var C = (J) => {
      var Z = sn("This can take half a minute.");
      k(J, Z);
    }, q = (J) => {
      var Z = sn("Rules changed since this count. Recounting can take half a minute.");
      k(J, Z);
    }, K = (J) => {
      var Z = sn();
      H(() => F(Z, `Saved rules only, counted at ${s() ?? ""}.`)), k(J, Z);
    }, D = (J) => {
      var Z = sn("Not counted yet.");
      k(J, Z);
    };
    te(z, (J) => {
      n(c) ? J(C) : o() ? J(q, 1) : a() ? J(K, 2) : J(D, -1);
    });
  }
  H(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Fe(g, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(c) }), P.disabled = n(c), F(A, n(c) ? "Counting…" : "Recount"), N = Fe(M, 1, "svelte-1vgp6n7", null, N, { stale: o() });
  }), ee("click", P, function(...J) {
    t.onfiles?.apply(this, J);
  }), k(e, i), kt();
}
Rt(["click"]);
let Sl = "";
var Rh = /* @__PURE__ */ L('<span class="badge"> </span>'), Ph = /* @__PURE__ */ L('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ch = /* @__PURE__ */ L('<button class="link">Clear</button>'), Lh = /* @__PURE__ */ L('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Oh = /* @__PURE__ */ L('<span class="n"> </span>'), zh = /* @__PURE__ */ L('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Nh = /* @__PURE__ */ L('<p class="quiet svelte-19tg5h7"> </p>'), Ih = /* @__PURE__ */ L('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Dh = /* @__PURE__ */ L('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Fh(e, t) {
  xt(t, !0);
  let r = ce(t, "dimensions", 19, () => []), a = ce(t, "filters", 19, () => ({})), s = ce(t, "onfilter", 3, () => {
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
  }, c = (A) => {
    const [M, N] = [
      l[r()[A - 1]?.name],
      l[r()[A].name]
    ];
    return M !== void 0 && N !== void 0 && M !== N;
  };
  let i = /* @__PURE__ */ $(St(Sl)), u = /* @__PURE__ */ $("");
  const d = (A) => a()[A] ?? [], v = /* @__PURE__ */ B(() => r().find((A) => A.name === n(i)) ?? r().find((A) => d(A.name).length > 0) ?? r().find((A) => A.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ B(() => n(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ B(() => (n(v)?.options ?? []).filter((A) => n(h).every((M) => A.label.toLowerCase().includes(M))));
  function m(A) {
    y(i, Sl = A, !0), y(u, "");
  }
  function w(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), y(u, ""));
  }
  function g(A) {
    const M = d(n(v).name);
    s()(n(v).name, M.includes(A) ? M.filter((N) => N !== A) : [...M, A]);
  }
  var x = Dh(), S = f(x);
  vt(S, 23, r, (A) => A.name, (A, M, N, z) => {
    const C = /* @__PURE__ */ B(() => d(n(M).name).length);
    var q = Ph();
    let K;
    var D = f(q), J = f(D), Z = b(D, 2);
    {
      var xe = (oe) => {
        var ge = Rh(), ie = f(ge);
        H(() => F(ie, n(C))), k(oe, ge);
      };
      te(Z, (oe) => {
        n(C) && oe(xe);
      });
    }
    H(
      (oe) => {
        K = Fe(q, 1, "item kind svelte-19tg5h7", null, K, oe), fe(q, "aria-selected", n(M) === n(v)), fe(q, "data-current", n(M) === n(v)), F(J, n(M).title);
      },
      [
        () => ({
          here: n(M) === n(v),
          starts: c(n(N))
        })
      ]
    ), ee("click", q, () => m(n(M).name)), k(A, q);
  });
  var R = b(S, 2);
  {
    var P = (A) => {
      var M = Ih(), N = f(M), z = f(N), C = f(z), q = b(z, 2);
      {
        var K = (oe) => {
          var ge = Ch();
          ee("click", ge, () => s()(n(v).name, [])), k(oe, ge);
        }, D = /* @__PURE__ */ B(() => d(n(v).name).length);
        te(q, (oe) => {
          n(D) && oe(K);
        });
      }
      var J = b(N, 2);
      {
        var Z = (oe) => {
          var ge = Lh();
          H(() => fe(ge, "aria-label", `Search ${n(v).title ?? ""}`)), ee("keydown", ge, w), Ui(ge, () => n(u), (ie) => y(u, ie)), k(oe, ge);
        };
        te(J, (oe) => {
          n(v).options.length > o && oe(Z);
        });
      }
      var xe = b(J, 2);
      vt(
        xe,
        21,
        () => n(p),
        (oe) => oe.value,
        (oe, ge) => {
          const ie = /* @__PURE__ */ B(() => d(n(v).name).includes(n(ge).value));
          var _e = zh();
          let pe;
          var ae = b(f(_e), 2), Ee = f(ae), W = b(ae, 2);
          {
            var he = (Re) => {
              var le = Oh(), ye = f(le);
              H((qe) => F(ye, qe), [() => ft(n(ge).count)]), k(Re, le);
            };
            te(W, (Re) => {
              n(ge).count !== null && Re(he);
            });
          }
          H(() => {
            pe = Fe(_e, 1, "item", null, pe, { on: n(ie) }), fe(_e, "aria-checked", n(ie)), fe(_e, "title", n(ge).label), F(Ee, n(ge).label);
          }), ee("click", _e, () => g(n(ge).value)), k(oe, _e);
        },
        (oe) => {
          var ge = Nh(), ie = f(ge);
          H((_e) => F(ie, _e), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(oe, ge);
        }
      ), H(() => {
        fe(M, "aria-label", n(v).title), F(C, n(v).title);
      }), k(A, M);
    };
    te(R, (A) => {
      n(v) && A(P);
    });
  }
  k(e, x), kt();
}
Rt(["click", "keydown"]);
var jh = /* @__PURE__ */ L('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function cs(e, t) {
  xt(t, !0);
  let r = ce(t, "left", 3, 0), a = /* @__PURE__ */ $(null);
  An(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = jh();
  let o;
  var l = f(s);
  Os(l, () => t.children), Tn(s, (c) => y(a, c), () => n(a)), on(s, (c) => cn?.(c)), H(() => {
    fe(s, "aria-label", t.label), o = Tt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...c) {
    Ji?.apply(this, c);
  }), Nr(1, s, () => ks, () => ({ duration: 180 })), Nr(2, s, () => ks, () => ({ duration: 110 })), k(e, s), kt();
}
Rt(["keydown"]);
const dc = "photos.stack", Wo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Vs = { on: !0, look: Wo[0].value, level: null };
function Bh(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Vs };
  }
  return t === null || typeof t != "object" ? { ...Vs } : {
    on: t.on !== !1,
    look: Wo.some((r) => r.value === t.look) ? t.look : Vs.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function qh() {
  return Bh(localStorage.getItem(dc));
}
function El({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(dc, JSON.stringify(a)), a;
}
function Hh(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ml(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Yh = /* @__PURE__ */ L('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Kh = /* @__PURE__ */ L('<button role="radio" data-item=""> </button>'), Uh = /* @__PURE__ */ L('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Wh = /* @__PURE__ */ L('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Gh = /* @__PURE__ */ L('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Xh = /* @__PURE__ */ L('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Vh = /* @__PURE__ */ L('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Zh(e, t) {
  xt(t, !0);
  let r = ce(t, "offered", 3, null), a = ce(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ce(t, "none", 3, !1), o = ce(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => r()?.levels ?? []), c = /* @__PURE__ */ B(() => t.stacking.level ?? r()?.default);
  let i = /* @__PURE__ */ $(null);
  function u(R) {
    const P = { ...t.stacking, ...R };
    a().photos > 0 ? y(i, P, !0) : o()(P);
  }
  function d(R) {
    R !== n(c) && u({ level: R === r().default ? null : R });
  }
  var v = Vh(), h = f(v), p = b(f(h), 2);
  let m;
  var w = b(h, 2);
  {
    var g = (R) => {
      var P = Gh(), A = $e(P), M = b(f(A), 2);
      vt(M, 21, () => Wo, (K) => K.value, (K, D) => {
        var J = Yh();
        let Z;
        var xe = f(J), oe = b(xe);
        H(() => {
          Z = Fe(J, 1, "look svelte-qfl0n1", null, Z, { on: t.stacking.look === n(D).value }), fe(J, "aria-checked", t.stacking.look === n(D).value), Fe(xe, 1, `mini ${n(D).value ?? ""}`, "svelte-qfl0n1"), F(oe, ` ${n(D).label ?? ""}`);
        }), ee("click", J, () => o()({ ...t.stacking, look: n(D).value })), k(K, J);
      });
      var N = b(A, 2);
      {
        var z = (K) => {
          var D = Uh(), J = b(f(D), 2);
          vt(J, 21, () => n(l), (Z) => Z.value, (Z, xe) => {
            var oe = Kh();
            let ge;
            var ie = f(oe);
            H(() => {
              ge = Fe(oe, 1, "segment", null, ge, { on: n(xe).value === n(c) }), fe(oe, "aria-checked", n(xe).value === n(c)), F(ie, n(xe).label);
            }), ee("click", oe, () => d(n(xe).value)), k(Z, oe);
          }), k(K, D);
        };
        te(N, (K) => {
          n(l).length && K(z);
        });
      }
      var C = b(N, 2);
      {
        var q = (K) => {
          var D = Wh();
          k(K, D);
        };
        te(C, (K) => {
          s() && K(q);
        });
      }
      k(R, P);
    };
    te(w, (R) => {
      t.stacking.on && R(g);
    });
  }
  var x = b(w, 2);
  {
    var S = (R) => {
      var P = Xh(), A = f(P), M = f(A), N = b(A, 2), z = f(N), C = b(z, 2);
      H(
        (q) => F(M, `This clears your selection of ${q ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(a().photos)]
      ), ee("click", z, () => y(i, null)), ee("click", C, () => {
        const q = n(i);
        y(i, null), o()(q);
      }), k(R, P);
    };
    te(x, (R) => {
      n(i) && R(S);
    });
  }
  H(() => {
    fe(h, "aria-checked", t.stacking.on), m = Fe(p, 1, "switch", null, m, { on: t.stacking.on });
  }), ee("click", h, () => u({ on: !t.stacking.on })), k(e, v), kt();
}
Rt(["click"]);
const Ht = 4, rr = 220, fc = 340 / rr, Ms = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Jh = 3;
function Is(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Ms[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ta(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Qh(e, t, r, a, s, o, l = rr) {
  let c = t;
  for (; c < e.length; ) {
    let i = c, u = 0, d = 0, v = 1 / 0;
    for (; i < e.length && (u += ta(e[i]), d += ta(e[i]) * Is(o, e[i]), i++, v = (r - Ht * (i - c - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(c, i, Math.round(v > l * fc ? l : v)), c = i;
  }
  return c;
}
const Go = 28, Mo = 34, $h = 24, ev = 160 / rr, hc = 300 / rr, tv = (e, t) => Math.min(t * ev, e * 0.3), nv = 4, Tl = 64, Ds = 8;
function tr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Ds && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const Al = 2 ** 20;
function rv(e, t, r, a, s) {
  const o = new Float64Array(e.length - t + 1), l = new Float64Array(o.length), c = [];
  for (let i = t; i < e.length; i++) {
    const u = Math.round(ta(e[i]) * Al) / Al;
    o[i - t + 1] = o[i - t] + u, l[i - t + 1] = l[i - t] + u * Is(a, e[i]), c.push(tr(e, i, s));
  }
  return {
    day: (i) => c[i - t],
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (i, u) => o[u - t] - o[i - t],
    /** `a` up to `b` on one row, `held` days of them: the height that fills it. */
    fill(i, u, d) {
      const v = Ht * (u - i - 1) + (Go - Ht) * (d - 1);
      return (r - v + l[u - t] - l[i - t]) / (o[u - t] - o[i - t]);
    }
  };
}
function av(e, t) {
  return e > t * hc ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function Rl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let c = l - 1; c >= 0; c--) {
      const i = a(c, l);
      if (i < t && c < l - 1) break;
      const u = s[c].cost + av(i, r);
      u < s[l].cost && (s[l] = { cost: u, from: c, height: i });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function sv(e, t, r, a, s, o, l, c = rr) {
  const i = a ? e.length : e.length - Ds, u = (w, g, x) => {
    const S = x > c * hc;
    s(w, g, Math.round(S ? c : x), S);
  }, d = tv(r, c), { day: v, wide: h, fill: p } = rv(e, t, r, o, l);
  let m = t;
  for (; m < i; ) {
    const w = [];
    let g = m, x = !0;
    for (; g < i && g - m < Tl; ) {
      const A = v(g), M = g > 0 && (g > t ? v(g - 1) : tr(e, g - 1, l)) === A;
      let N = g + 1;
      for (; N < i && v(N) === A; ) N++;
      if (M || p(g, N, 1) < d) break;
      if (N === i && !a) {
        x = !1;
        break;
      }
      w.push({ from: g, to: N }), g = N;
    }
    if (w.length) {
      if (!x || g === i && !a) return m;
      const A = Rl(w.length, d, c, (M, N) => p(w[M].from, w[N - 1].to, N - M));
      g - m >= Tl && g < i && A.length > 2 && (A.length -= 2);
      for (const M of A) u(w[M.from].from, w[M.to - 1].to, M.height);
      m = w[A[A.length - 1].to - 1].to;
      continue;
    }
    if (!x) return m;
    const S = v(m);
    let R = m + 1;
    for (; R < i && v(R) === S; ) R++;
    for (; h(m, R) * c > r * nv; ) {
      let A = m + 1;
      for (; A < R && p(m, A, 1) > c; ) A++;
      u(m, A, p(m, A, 1)), m = A;
    }
    if (R === i && !a) return m;
    const P = m;
    for (const A of Rl(R - P, d, c, (M, N) => p(P + M, P + N, 1)))
      u(P + A.from, P + A.to, A.height);
    m = R;
  }
  return m;
}
const Ts = 28, vc = 14;
function ov(e, t, r, a, s, o, l, c) {
  const i = a ? e.length : e.length - Ds;
  let u = t;
  for (; u < i; ) {
    let d = u, v = 0, h = r + Ht, p = 1 / 0;
    for (; d < i; ) {
      const w = ta(e[d]);
      if (v += w, h += w * Is(o, e[d]) - Ht, (d === 0 || tr(e, d, l) !== tr(e, d - 1, l)) && (h -= Ts + Ht + (d > u ? vc : 0)), d++, p = h / v, p <= c) break;
    }
    if (p > c && !a) break;
    const m = p > c * fc;
    s(u, d, Math.round(m ? c : p), m), u = d;
  }
  return u;
}
function To(e, t, r, a, s, o, l = null, c = !1, i = rr) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Ht : 0;
  const v = (h, p, m, w = !1) => {
    const g = [];
    for (let S = h; l && S < p; S++) {
      const R = tr(t, S, l), P = S > 0 ? tr(t, S - 1, l) : void 0;
      R !== P && g.push({ at: S, day: R, month: P === void 0 || R?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const x = g.length && !c ? Mo + (h > 0 ? $h : 0) : 0;
    e.push({ top: d + x, height: m, from: h, to: p, lead: x, loose: w, days: g, beside: c }), d += x + m + Ht;
  };
  return l ? (c ? ov : sv)(t, r, a, s, v, o, l, i) : Qh(t, r, a, s, v, o, i);
}
function Dr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Ts + Ht + (l > e.from ? vc : 0) : l > e.from && (o += Go - Ht));
    const c = Is(a, t[l]), i = Math.round(ta(t[l]) * (e.height - c)), u = l === e.to - 1 && !e.loose && o + i > r * 0.8 ? r - o : i;
    s.push({ index: l, x: o, w: u, dy: c }), o += u + Ht;
  }
  return s;
}
function Zs(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Dr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const c = s[o.at - e.from].x - Ht - Ts;
    return { ...o, beside: !0, leads: l === 0, x: c, w: Ts, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const c = s[o.at - e.from], i = e.days[l + 1], u = i ? s[i.at - e.from].x - Go / 2 : r;
    return { ...o, x: c.x, w: u - c.x, top: e.top - Mo, height: Mo };
  });
}
function lv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Ao(e, t) {
  return Ms[e] ? lv(t, Ms[e].steps.length) : [];
}
function pc(e, t, r, a) {
  const { steps: s, lean: o } = Ms[e], l = Math.min(o, r * 0.1 / s.reduce((i, u) => i + u, 0));
  let c = 0;
  return s.slice(0, t).map((i, u) => {
    c += i;
    const d = 1 - 2 * c * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(c), open: v(c + Jh * (u + 1) / t) };
  });
}
function Js(e, t, r, a, s) {
  const o = _n(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let c = o[0]; c <= o[1]; c++) {
    const i = e[c];
    if (!(i.top > a.bottom || i.top + i.height < a.top))
      for (const u of Dr(i, t, r, s))
        i.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function _n(e, t, r) {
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
const xa = [95, 125, 165, rr, 290, 380], Xo = xa.flatMap((e, t) => t ? [Math.round(Math.sqrt(xa[t - 1] * e)), e] : [e]);
function Ka(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Xo.reduce((r, a) => t(a) < t(r) ? a : r);
}
const Ga = xa[0], Vo = xa[xa.length - 1], gc = "photos.zoom";
function Pl(e, t, r = xa) {
  return (t > 0 ? r.find((a) => a > e) : r.filter((a) => a < e).at(-1)) ?? null;
}
function iv(e) {
  return 100 * Math.log(e / Ga) / Math.log(Vo / Ga);
}
function cv(e) {
  return Math.round(Ga * (Vo / Ga) ** (e / 100));
}
function uv() {
  const e = Number(localStorage.getItem(gc));
  return e >= Ga && e <= Vo ? e : rr;
}
function dv(e) {
  return localStorage.setItem(gc, String(e)), e;
}
var fv = /* @__PURE__ */ L('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), hv = /* @__PURE__ */ L('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Cl(e, t) {
  xt(t, !0);
  const r = (h, p = qt, m = qt, w = qt, g = qt, x = qt, S = qt, R = qt, P = qt) => {
    const A = /* @__PURE__ */ B(() => Pl(n(s), p()));
    var M = fv(), N = f(M), z = f(N);
    H(() => {
      fe(M, "title", w()), fe(M, "aria-label", m()), fe(M, "aria-disabled", n(A) === null), fe(z, "x", g()), fe(z, "y", x()), fe(z, "width", S()), fe(z, "height", R()), fe(z, "rx", P());
    }), ee("click", M, () => n(A) !== null && t.onzoom(n(A))), k(h, M);
  }, a = /* @__PURE__ */ B(() => iv(t.size)), s = /* @__PURE__ */ B(() => Ka(t.size));
  function o(h) {
    const p = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!p) return;
    h.preventDefault();
    const m = Pl(n(s), p, Xo);
    m !== null && t.onzoom(m);
  }
  var l = hv(), c = f(l);
  r(c, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = b(c, 2);
  let u;
  var d = b(f(i), 6), v = b(i, 2);
  r(v, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(() => {
    u = Tt(i, "", u, { "--at": n(a) / 100 }), fe(d, "aria-valuetext", `${n(s) ?? ""} pixels tall`), Yr(d, n(a));
  }), ee("keydown", d, o), ee("input", d, (h) => t.onzoom(cv(h.currentTarget.valueAsNumber))), k(e, l), kt();
}
Rt(["click", "keydown", "input"]);
var vv = /* @__PURE__ */ L('<span class="badge"> </span>'), pv = /* @__PURE__ */ L("Filters<!>", 1), gv = /* @__PURE__ */ L('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), mv = /* @__PURE__ */ L('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), bv = /* @__PURE__ */ L('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), _v = /* @__PURE__ */ L('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), wv = /* @__PURE__ */ L('<button class="link svelte-zne36e">Clear all</button>'), yv = /* @__PURE__ */ L("<div><!> <!></div>"), xv = /* @__PURE__ */ L('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), kv = /* @__PURE__ */ L('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Sv = /* @__PURE__ */ L('<button role="radio" data-item=""> </button>'), Ev = /* @__PURE__ */ L('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Mv = /* @__PURE__ */ L('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Tv = /* @__PURE__ */ L('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Av = /* @__PURE__ */ L('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rv = /* @__PURE__ */ L('<button class="menu go">Stack these</button>'), Pv = /* @__PURE__ */ L('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Cv = /* @__PURE__ */ L('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Lv = /* @__PURE__ */ L('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Ov = /* @__PURE__ */ L('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function zv(e, t) {
  xt(t, !0);
  const r = (V, be = qt, Me) => {
    let Te = /* @__PURE__ */ Co(() => Cc(Me?.(), !1));
    var Ie = gv();
    let je;
    var et = f(Ie);
    {
      var at = (G) => {
        var tt = sn();
        H(() => F(tt, n(Ee))), k(G, tt);
      }, Ve = (G) => {
        var tt = pv(), bt = b($e(tt));
        {
          var Et = (Pt) => {
            var zt = vv(), Zt = f(zt);
            H(() => F(Zt, n(W))), k(Pt, zt);
          };
          te(bt, (Pt) => {
            n(W) && Pt(Et);
          });
        }
        k(G, tt);
      }, st = (G) => {
        var tt = sn();
        H(() => F(tt, c().on ? "Stacks" : "Stacks off")), k(G, tt);
      };
      te(et, (G) => {
        be() === "sort" ? G(at) : be() === "filters" ? G(Ve, 1) : G(st, -1);
      });
    }
    H(() => {
      je = Fe(Ie, 1, "menu svelte-zne36e", null, je, { open: n(J) === be(), on: n(Te) }), fe(Ie, "aria-expanded", n(J) === be());
    }), ee("click", Ie, (G) => Se(be(), G)), k(V, Ie);
  };
  let a = ce(t, "facets", 3, null), s = ce(t, "filters", 19, () => ({})), o = ce(t, "sort", 3, "newest"), l = ce(t, "dates", 3, null), c = ce(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ce(t, "total", 3, null), u = ce(t, "tiles", 3, null), d = ce(t, "stacked", 3, null), v = ce(t, "loading", 3, !1), h = ce(t, "day", 3, null), p = ce(t, "selecting", 3, !1), m = ce(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = ce(t, "onfilter", 3, () => {
  }), g = ce(t, "onsort", 3, () => {
  }), x = ce(t, "ondates", 3, () => {
  }), S = ce(t, "onstack", 3, () => {
  }), R = ce(t, "onzoom", 3, () => {
  }), P = ce(t, "onclear", 3, () => {
  }), A = ce(t, "onday", 3, () => {
  }), M = ce(t, "onleaveday", 3, () => {
  }), N = ce(t, "onselecting", 3, () => {
  }), z = ce(t, "oncopy", 3, () => {
  }), C = ce(t, "ondeselect", 3, () => {
  }), q = ce(t, "onstackthese", 3, null), K = ce(t, "fixing", 3, !1), D = ce(t, "ontriage", 3, () => {
  }), J = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), Z = /* @__PURE__ */ $(null), xe = /* @__PURE__ */ $(0), oe = /* @__PURE__ */ $(null);
  const ge = /* @__PURE__ */ B(() => u() ?? i()), ie = /* @__PURE__ */ B(() => c().on ? d() ?? 0 : 0), _e = ({ options: V }) => V.length > 1 || V.length === 1 && V[0].count < a().total, pe = /* @__PURE__ */ B(() => (a()?.dimensions ?? []).filter((V) => _e(V) || s()[V.name]?.length)), ae = /* @__PURE__ */ B(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ B(() => n(ae).find((V) => V.value === o())?.label ?? o()), W = /* @__PURE__ */ B(() => Object.values(s()).reduce((V, be) => V + be.length, 0)), he = /* @__PURE__ */ B(() => n(pe).flatMap((V) => (s()[V.name] ?? []).map((be) => ({
    dimension: V.name,
    value: be,
    title: V.title,
    label: V.options.find((Me) => Me.value === be)?.label ?? String(be)
  }))));
  function Re(V) {
    w()(V.dimension, s()[V.dimension].filter((be) => be !== V.value));
  }
  let le = /* @__PURE__ */ $(!1);
  const ye = /* @__PURE__ */ B(() => n(J) === "filters" ? n(le) : n(he).length > 0), qe = { sort: 216, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ B(() => Math.min(qe[n(J)] ?? 0, n(xe))), we = /* @__PURE__ */ B(() => Math.max(0, Math.min((n(oe)?.offsetLeft ?? 0) - 13, n(xe) - n(Ze))));
  function Se(V, be) {
    y(oe, be.currentTarget, !0), y(le, n(he).length > 0), y(J, n(J) === V ? "" : V, !0);
  }
  function Q() {
    y(J, ""), n(oe)?.focus({ preventScroll: !0 });
  }
  function Pe(V) {
    V.key === "Escape" && n(J) && Q();
  }
  function We(V) {
    n(J) && !V.target.closest(".popover, [aria-haspopup]") && y(J, "");
  }
  function rt(V) {
    n(J) && !V.target.closest(".popover, [aria-haspopup]") && y(J, "");
  }
  Mt(() => {
    h()?.day, y(J, "");
  }), An(() => {
    const V = new ResizeObserver(([be]) => {
      const Me = Math.round(be.borderBoxSize?.[0]?.blockSize ?? be.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Me + "px");
    });
    return V.observe(n(Z)), () => {
      V.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Ge = Ov();
  Lt("keydown", dn, Pe), Lt("pointerdown", dn, We), Lt("focusin", dn, rt);
  var Ce = $e(Ge), He = f(Ce), Je = f(He);
  let me;
  var Oe = f(Je), Be = f(Oe), Ue = f(Be), Xe = b(Be, 2), Ye = f(Xe), nt = b(Xe, 2);
  {
    var pt = (V) => {
      var be = mv(), Me = b($e(be), 2), Te = f(Me), Ie = b(Me, 2), je = f(Ie);
      H(
        (et) => {
          F(Te, et), F(je, n(ie) === 1 ? "stack" : "stacks");
        },
        [() => ft(n(ie))]
      ), k(V, be);
    };
    te(nt, (V) => {
      n(ie) && V(pt);
    });
  }
  on(Je, (V) => cn?.(V));
  var mt = b(He, 2), At = f(mt);
  let it;
  var Ot = f(At);
  {
    var I = (V) => {
      var be = bv(), Me = $e(be), Te = f(Me), Ie = b(Me, 2), je = f(Ie), et = b(je, 2), at = f(et), Ve = b(et, 2), st = b(Ie, 2), G = f(st);
      r(G, () => "stacks", () => !c().on);
      var tt = b(G, 2);
      Cl(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var bt = b(tt, 2);
      Eo(bt, {}), H(
        (Et, Pt, zt) => {
          fe(je, "title", Et), je.disabled = !h().previous, F(at, Pt), fe(Ve, "title", zt), Ve.disabled = !h().next;
        },
        [
          () => h().previous ? Cr(h().previous) : "No earlier photos",
          () => Cr(h().day),
          () => h().next ? Cr(h().next) : "No later photos"
        ]
      ), ee("click", Te, () => M()()), ee("click", je, () => A()(h().previous)), ee("click", Ve, () => A()(h().next)), k(V, be);
    }, U = (V) => {
      var be = xv(), Me = $e(be), Te = f(Me);
      r(Te, () => "sort");
      var Ie = b(Te, 2);
      r(Ie, () => "filters", () => n(W) > 0);
      var je = b(Ie, 2);
      r(je, () => "stacks", () => !c().on);
      var et = b(je, 2);
      let at;
      var Ve = b(et, 2);
      {
        var st = (zt) => {
          var Zt = yv();
          let nn;
          var Nt = f(Zt);
          vt(Nt, 17, () => n(he), (se) => se.dimension + " " + se.value, (se, Le) => {
            var Ke = _v(), ct = f(Ke), Ft = f(ct);
            H(() => {
              fe(Ke, "title", `${n(Le).title ?? ""}: ${n(Le).label ?? ""}`), fe(Ke, "aria-label", `Remove ${n(Le).title ?? ""}: ${n(Le).label ?? ""}`), F(Ft, n(Le).label);
            }), ee("click", Ke, () => Re(n(Le))), k(se, Ke);
          });
          var It = b(Nt, 2);
          {
            var Jt = (se) => {
              var Le = wv();
              ee("click", Le, () => P()()), k(se, Le);
            };
            te(It, (se) => {
              n(he).length > 1 && se(Jt);
            });
          }
          H(() => nn = Fe(Zt, 1, "chips svelte-zne36e", null, nn, { waiting: !n(ye) })), k(zt, Zt);
        };
        te(Ve, (zt) => {
          (n(he).length || n(ye)) && zt(st);
        });
      }
      var G = b(Me, 2), tt = f(G);
      Cl(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var bt = b(tt, 2);
      Eo(bt, {});
      var Et = b(bt, 2);
      let Pt;
      H(() => {
        at = Fe(et, 1, "menu svelte-zne36e", null, at, { on: p() }), fe(et, "aria-checked", p()), Pt = Fe(Et, 1, "menu round svelte-zne36e", null, Pt, { open: n(J) === "more" }), fe(Et, "aria-expanded", n(J) === "more");
      }), ee("click", et, () => N()(!p())), ee("click", Et, (zt) => Se("more", zt)), k(V, be);
    };
    te(Ot, (V) => {
      h() ? V(I) : V(U, -1);
    });
  }
  on(At, (V) => cn?.(V));
  var ue = b(At, 2);
  {
    var ze = (V) => {
      cs(V, {
        label: "Sort",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ze);
        },
        children: (be, Me) => {
          var Te = Mv(), Ie = $e(Te);
          vt(Ie, 23, () => n(ae), (at) => at.value, (at, Ve, st) => {
            var G = kv();
            let tt;
            var bt = f(G), Et = f(bt);
            H(() => {
              tt = Fe(G, 1, "item svelte-zne36e", null, tt, {
                pair: n(st) > 0 && n(st) % 2 === 0,
                on: n(Ve).value === o()
              }), fe(G, "aria-checked", n(Ve).value === o()), fe(G, "data-current", n(Ve).value === o()), F(Et, n(Ve).label);
            }), ee("click", G, () => {
              g()(n(Ve).value), Q();
            }), k(at, G);
          });
          var je = b(Ie, 2);
          {
            var et = (at) => {
              var Ve = Ev(), st = b(f(Ve), 2);
              vt(st, 21, () => Xi, (G) => G.value, (G, tt) => {
                var bt = Sv();
                let Et;
                var Pt = f(bt);
                H(() => {
                  Et = Fe(bt, 1, "segment", null, Et, { on: n(tt).value === l() }), fe(bt, "aria-checked", n(tt).value === l()), F(Pt, n(tt).label);
                }), ee("click", bt, () => x()(n(tt).value)), k(G, bt);
              }), k(at, Ve);
            };
            te(je, (at) => {
              l() !== null && at(et);
            });
          }
          k(be, Te);
        },
        $$slots: { default: !0 }
      });
    }, De = (V) => {
      cs(V, {
        label: "Filters",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ze);
        },
        children: (be, Me) => {
          Fh(be, {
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
    }, j = (V) => {
      cs(V, {
        label: "Stacks",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ze);
        },
        children: (be, Me) => {
          {
            let Te = /* @__PURE__ */ B(() => a()?.stacking), Ie = /* @__PURE__ */ B(() => !v() && i() !== null && i() === u());
            Zh(be, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Te);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Ie);
              },
              get onstack() {
                return S();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, re = (V) => {
      cs(V, {
        label: "More",
        get left() {
          return n(we);
        },
        get width() {
          return n(Ze);
        },
        children: (be, Me) => {
          var Te = Tv(), Ie = f(Te), je = b(Ie, 2);
          ee("click", Ie, () => location.assign("/add")), ee("click", je, () => D()()), k(be, Te);
        },
        $$slots: { default: !0 }
      });
    };
    te(ue, (V) => {
      n(J) === "sort" ? V(ze) : n(J) === "filters" ? V(De, 1) : n(J) === "stacks" ? V(j, 2) : n(J) === "more" && V(re, 3);
    });
  }
  Tn(Ce, (V) => y(Z, V), () => n(Z));
  var ve = b(Ce, 2);
  {
    var Ne = (V) => {
      var be = Lv(), Me = f(be);
      {
        var Te = (je) => {
          var et = Pv(), at = $e(et), Ve = f(at), st = f(Ve), G = b(Ve, 2), tt = f(G), bt = b(G, 2);
          {
            var Et = (Nt) => {
              var It = Av(), Jt = b($e(It), 2), se = f(Jt), Le = b(Jt, 2), Ke = f(Le);
              H(
                (ct) => {
                  F(se, ct), F(Ke, m().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(m().stacks)]
              ), k(Nt, It);
            };
            te(bt, (Nt) => {
              m().stacks && Nt(Et);
            });
          }
          var Pt = b(at, 2);
          {
            var zt = (Nt) => {
              var It = Rv();
              H(() => It.disabled = K()), ee("click", It, () => q()()), k(Nt, It);
            };
            te(Pt, (Nt) => {
              q() && Nt(zt);
            });
          }
          var Zt = b(Pt, 2), nn = b(Zt, 2);
          H(
            (Nt) => {
              F(st, Nt), F(tt, m().photos === 1 ? "photo" : "photos");
            },
            [() => ft(m().photos)]
          ), ee("click", Zt, () => z()()), ee("click", nn, () => C()()), k(je, et);
        }, Ie = (je) => {
          var et = Cv(), at = b($e(et), 2);
          ee("click", at, () => N()(!1)), k(je, et);
        };
        te(Me, (je) => {
          m().photos ? je(Te) : je(Ie, -1);
        });
      }
      on(be, (je) => cn?.(je)), Nr(1, be, () => Ss, () => ({ duration: 180 })), Nr(2, be, () => Ss, () => ({ duration: 120 })), k(V, be);
    };
    te(ve, (V) => {
      p() && !h() && V(Ne);
    });
  }
  H(
    (V) => {
      me = Fe(Je, 1, "glass lifts tally svelte-zne36e", null, me, { paired: c().on, loading: v() }), fe(Je, "aria-busy", v()), F(Ue, V), F(Ye, n(ge) === 1 ? "photo" : "photos"), it = Fe(At, 1, "glass lifts bar svelte-zne36e", null, it, { chipped: n(ye) });
    },
    [() => n(ge) === null ? "…" : ft(n(ge))]
  ), Ir(mt, "clientWidth", (V) => y(xe, V)), k(e, Ge), kt();
}
Rt(["click"]);
const Nv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ll = "That photo is no longer in the library.", Ol = "The file for that photo is not where it should be.", Iv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ll,
  "/api/reveal 404": Ll,
  "/api/reveal 403": Ol,
  "/api/reveal 409": Ol
};
function Dv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Nv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Iv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Fv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function jv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (M) => Math.sqrt(M) * 120, easing: l = Fv } = a, c = getComputedStyle(e), i = c.transform === "none" ? "" : c.transform, [u, d] = c.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Bv(e), h = e.clientWidth / r.width / v, p = e.clientHeight / r.height / v, m = t.left + t.width * u, w = t.top + t.height * d, g = r.left + r.width * u, x = r.top + r.height * d, S = (m - g) * h, R = (w - x) * p, P = t.width / r.width, A = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (M, N) => {
      var z = N * S, C = N * R, q = M + N * P, K = M + N * A;
      return `transform: ${i} translate(${z}px, ${C}px) scale(${q}, ${K});`;
    }
  };
}
function Bv(e) {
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
function qv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Hv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Yv(e) {
  return { action: "remove", photos: [e.s] };
}
function Kv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Uv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Wv = 25;
function zl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ta(o) * r;
    s + Ht + l > t && (a.push([]), s = -Ht), a.at(-1).push(l), s += Ht + l;
  }
  return a;
}
function Nl(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(ta)));
  const o = (d) => {
    const v = zl(e, t, d).length;
    return v * d + Ht * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Wv && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = zl(e, t, a), c = (d) => d.reduce((v, h) => v + h, 0) + Ht * (d.length - 1), i = (t - Math.max(...l.map(c))) / 2, u = (r - l.length * a - Ht * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = i;
    return d.map((p) => {
      const m = {
        x: Math.round(h),
        y: Math.round(u + v * (a + Ht)),
        w: Math.round(p),
        h: Math.round(a)
      };
      return h += p + Ht, m;
    });
  });
}
function Il(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Gv(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Qs = (e) => {
  var t = Xv();
  k(e, t);
};
var Xv = /* @__PURE__ */ zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Vv = /* @__PURE__ */ L('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Zv = /* @__PURE__ */ L('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Jv = /* @__PURE__ */ L('<div class="picture svelte-5g1i2z"><!></div>'), Qv = /* @__PURE__ */ L('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), $v = /* @__PURE__ */ L('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), ep = /* @__PURE__ */ L('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), tp = /* @__PURE__ */ L("<div><!> <!></div>"), np = /* @__PURE__ */ L('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), rp = /* @__PURE__ */ L('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), ap = /* @__PURE__ */ L('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), sp = /* @__PURE__ */ L('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), op = /* @__PURE__ */ L('<button class="reset svelte-5g1i2z" type="button"> </button>'), lp = /* @__PURE__ */ L('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function ip(e, t) {
  xt(t, !0);
  const r = (se, Le = qt) => {
    var Ke = Vv(), ct = $e(Ke), Ft = b(ct, 2);
    let Vt;
    H(
      (Nn) => {
        fe(ct, "src", `/t/${Le().s ?? ""}.webp`), fe(Ft, "src", `/d/${Le().s ?? ""}.webp`), fe(Ft, "decoding", n(ie) >= 0 ? "sync" : "async"), Vt = Fe(Ft, 1, "svelte-5g1i2z", null, Vt, Nn);
      },
      [() => ({ loaded: n(J).has(Le().id) })]
    ), Lt("load", Ft, () => y(J, new Set(n(J)).add(Le().id), !0)), k(se, Ke);
  };
  let a = ce(t, "frames", 19, () => []), s = ce(t, "cover", 3, null), o = ce(t, "origin", 3, null), l = ce(t, "prints", 19, () => /* @__PURE__ */ new Map()), c = ce(t, "caption", 3, async () => null), i = ce(t, "onsameday", 3, null), u = ce(t, "name", 3, null), d = ce(t, "onfix", 3, () => {
  }), v = ce(t, "fixing", 3, !1), h = ce(t, "still", 3, !1), p = ce(t, "back", 3, !1), m = ce(t, "forward", 3, !1), w = ce(t, "onstep", 3, () => {
  }), g = ce(t, "onreveal", 3, () => {
  }), x = ce(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ $(St(document.documentElement.clientWidth)), R = /* @__PURE__ */ $(St(document.documentElement.clientHeight));
  const P = 84, A = 44, M = /* @__PURE__ */ B(() => n(S) < 640), N = /* @__PURE__ */ B(() => n(M) ? 64 : 28), z = /* @__PURE__ */ B(() => n(M) ? 12 : 72), C = /* @__PURE__ */ B(() => a().length > 1), q = /* @__PURE__ */ B(() => n(C) ? `${a().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ B(() => a().findIndex((se) => se.id === s()));
  let D = /* @__PURE__ */ $(null), J = /* @__PURE__ */ $(St(/* @__PURE__ */ new Set()));
  const Z = /* @__PURE__ */ B(() => Math.max(0, n(S) - n(z) * 2)), xe = /* @__PURE__ */ B(() => Math.max(0, n(R) - n(N) - P)), oe = /* @__PURE__ */ B(() => Nl(a(), n(Z), n(xe)));
  let ge = /* @__PURE__ */ $(null);
  const ie = /* @__PURE__ */ B(() => Gv(a(), n(ge))), _e = /* @__PURE__ */ B(() => n(oe).map((se, Le) => Le === n(ie) ? Nl([a()[Le]], n(Z), n(xe))[0] : se)), pe = /* @__PURE__ */ B(() => n(ie) >= 0 ? `${n(ie) + 1} of ${a().length}` : `${a().length} photos`), ae = /* @__PURE__ */ B(() => a()[n(ie) >= 0 ? n(ie) : Math.max(0, n(K))]);
  function Ee(se, Le, Ke) {
    const ct = se.id === s() || Ke === n(ie) ? o() : l().get(se.id);
    return ct ? Il(
      {
        x: ct.left - n(z),
        y: ct.top - n(he) - n(N),
        w: ct.width,
        h: ct.height
      },
      Le
    ) : null;
  }
  let W = window.scrollY, he = /* @__PURE__ */ $(0);
  Mt(() => {
    o(), W = window.scrollY;
  });
  let Re = /* @__PURE__ */ $(null);
  const le = /* @__PURE__ */ B(() => n(ae)?.id);
  Mt(() => {
    const se = n(le);
    let Le = !0;
    const Ke = setTimeout(
      async () => {
        const ct = await c()(se);
        Le && y(Re, ct, !0);
      },
      90
    );
    return () => {
      Le = !1, clearTimeout(Ke);
    };
  });
  const ye = 220, qe = 110, Ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let we = /* @__PURE__ */ $(null), Se = null, Q = 0;
  const Pe = (se) => n(D)?.querySelectorAll(".frame")[se];
  function We() {
    Se?.cancel(), Se = null, y(we, null);
  }
  async function rt(se, Le) {
    const Ke = n(D).querySelector(".frames").getBoundingClientRect(), ct = Pe(se).getBoundingClientRect();
    if (We(), y(ge, Le, !0), Ze() || (y(we, a()[se].id, !0), await zr(), !n(
      D
      // closed meanwhile
    ))) return;
    const Ft = {
      x: ct.left - Ke.left,
      y: ct.top - Ke.top,
      w: ct.width,
      h: ct.height
    }, Vt = Pe(se)?.animate({ transform: [Il(Ft, n(_e)[se]) ?? "none", "none"] }, {
      duration: ye,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return We();
    Se = Vt, Vt.onfinish = () => Se === Vt && We();
  }
  let Ge = !1;
  function Ce(se, Le) {
    n(Ye) || (Ge = Le, rt(se, { id: a()[se].id, at: se }), n(D).focus({ preventScroll: !0 }));
  }
  async function He() {
    const se = n(ie);
    await rt(se, null), Ge && n(D) && Pe(se)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Je(se) {
    const Le = n(ie) + se;
    Le < 0 || Le >= a().length || (We(), y(ge, { id: a()[Le].id, at: Le }, !0));
  }
  Mt(() => {
    n(ie), a().length < 2 && y(ge, null), zr().then(() => {
      document.activeElement === document.body && n(D)?.focus({ preventScroll: !0 });
    });
  });
  const me = 1600;
  let Oe = /* @__PURE__ */ $(!1), Be = 0;
  function Ue() {
    y(Oe, !1), clearTimeout(Be), Be = setTimeout(() => y(Oe, !0), me);
  }
  const Xe = 220;
  let Ye = /* @__PURE__ */ $(!1), nt = 0;
  function pt() {
    n(Ye) || (We(), y(he, window.scrollY - W), y(Ye, !0), nt = setTimeout(x(), Xe));
  }
  function mt(se, Le = !1) {
    if (n(Ye)) return;
    if (n(ie) < 0) {
      w()(se, Le);
      return;
    }
    const Ke = performance.now();
    Le && Ke - Q < qe || (Q = Ke, Je(se));
  }
  function At(se) {
    const Le = [...n(D).querySelectorAll("button:not(:disabled)")].filter((Ft) => Ft.checkVisibility({ visibilityProperty: !0 })), Ke = Le.indexOf(document.activeElement), ct = Ke >= 0 || document.activeElement === n(D);
    (se.shiftKey ? Ke > 0 : ct && Ke < Le.length - 1) || (se.preventDefault(), Le.at(se.shiftKey ? -1 : 0)?.focus());
  }
  function it(se) {
    if (!(se.altKey || se.ctrlKey || se.metaKey)) {
      if (se.key === "Tab") {
        At(se);
        return;
      }
      if (se.key === "Escape") {
        n(ie) >= 0 && !n(Ye) ? He() : pt();
        return;
      }
      if ((se.key === "Enter" || se.key === " ") && se.target === n(D)) {
        if (se.preventDefault(), se.repeat || !n(C)) return;
        n(ie) >= 0 ? He() : Ce(Math.max(0, n(K)), !1);
        return;
      }
      se.key !== "ArrowLeft" && se.key !== "ArrowRight" || (se.preventDefault(), mt(se.key === "ArrowLeft" ? -1 : 1, se.repeat));
    }
  }
  function Ot(se) {
    se.button !== 0 || !n(D).contains(se.target) || se.target.closest(".frame, .lane, .actions") || pt();
  }
  An(() => (n(D)?.focus(), Ue(), () => {
    Se?.cancel(), clearTimeout(Be), clearTimeout(nt);
  }));
  var I = lp();
  Lt("keydown", dn, it), Lt("pointerdown", dn, Ot), Lt("pointermove", dn, Ue);
  let U;
  Tt(I, "", {}, { "--leave": "220ms" });
  var ue = f(I);
  let ze, De;
  vt(ue, 31, a, (se) => se.id, (se, Le, Ke) => {
    var ct = tp();
    let Ft, Vt;
    var Nn = f(ct);
    {
      var In = (ut) => {
        var Yt = Zv(), Gt = f(Yt);
        r(Gt, () => n(Le)), H(() => fe(Yt, "aria-label", n(Ke) === n(ie) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(K) ? ", the cover" : ""}`)), ee("click", Yt, (Un) => n(Ke) === n(ie) ? He() : Ce(n(Ke), Un.detail === 0)), k(ut, Yt);
      }, pr = (ut) => {
        var Yt = Jv(), Gt = f(Yt);
        r(Gt, () => n(Le)), k(ut, Yt);
      };
      te(Nn, (ut) => {
        n(C) ? ut(In) : ut(pr, -1);
      });
    }
    var Fr = b(Nn, 2);
    {
      var ra = (ut) => {
        var Yt = ep();
        let Gt;
        var Un = f(Yt);
        {
          var jr = (Rn) => {
            var vn = Qv(), pn = f(vn);
            Qs(pn), k(Rn, vn);
          }, Ea = (Rn) => {
            var vn = $v(), pn = f(vn);
            Qs(pn), ee("click", vn, () => d()("cover", n(Le))), k(Rn, vn);
          };
          te(Un, (Rn) => {
            n(Ke) === n(K) ? Rn(jr) : Rn(Ea, -1);
          });
        }
        var gr = b(Un, 2);
        H(() => Gt = Fe(Yt, 1, "tools svelte-5g1i2z", null, Gt, {
          small: n(_e)[n(Ke)].w < 264,
          tiny: n(_e)[n(Ke)].w < 130
        })), ee("click", gr, () => d()("remove", n(Le))), k(ut, Yt);
      };
      te(Fr, (ut) => {
        n(C) && u() && ut(ra);
      });
    }
    H(
      (ut, Yt) => {
        Ft = Fe(ct, 1, "frame svelte-5g1i2z", null, Ft, ut), Vt = Tt(ct, "", Vt, Yt);
      },
      [
        () => ({
          cover: n(Ke) === n(K),
          large: n(Ke) === n(ie),
          top: n(Le).id === n(we),
          flies: n(Ke) === n(K) || l().has(n(Le).id) || n(Ye) && n(Ke) === n(ie)
        }),
        () => ({
          left: `${n(_e)[n(Ke)].x ?? ""}px`,
          top: `${n(_e)[n(Ke)].y ?? ""}px`,
          width: `${n(_e)[n(Ke)].w ?? ""}px`,
          height: `${n(_e)[n(Ke)].h ?? ""}px`,
          "--flight": Ee(n(Le), n(_e)[n(Ke)], n(Ke))
        })
      ]
    ), id(ct, () => jv, () => ({ duration: n(ie) >= 0 || Ze() ? 0 : 220 })), k(se, ct);
  });
  var j = b(ue, 2);
  let re;
  var ve = f(j);
  {
    var Ne = (se) => {
      var Le = np(), Ke = f(Le);
      H(() => F(Ke, n(pe))), k(se, Le);
    };
    te(ve, (se) => {
      n(C) && se(Ne);
    });
  }
  var V = b(ve, 2), be = f(V), Me = b(V, 2);
  {
    var Te = (se) => {
      var Le = rp(), Ke = $e(Le);
      let ct;
      var Ft = f(Ke);
      Qs(Ft);
      var Vt = b(Ft, 1, !0), Nn = b(Ke, 2), In = f(Nn);
      H(() => {
        ct = Fe(Ke, 1, "crown svelte-5g1i2z", null, ct, { on: n(ie) === n(K) }), fe(Ke, "aria-disabled", n(ie) === n(K)), F(Vt, n(ie) === n(K) ? "Cover" : "Make cover"), F(In, n(M) ? "Take out" : "Take out of stack");
      }), ee("click", Ke, () => n(ie) !== n(K) && d()("cover", n(ae))), ee("click", Nn, () => d()("remove", n(ae))), k(se, Le);
    }, Ie = (se) => {
      var Le = ap(), Ke = b(f(Le)), ct = f(Ke);
      H(
        (Ft) => {
          Le.disabled = !n(Re)?.day, F(ct, Ft);
        },
        [() => n(Re)?.day ? ft(n(Re).count) : ""]
      ), ee("click", Le, () => i()(s())), k(se, Le);
    };
    te(Me, (se) => {
      n(ie) >= 0 && u() ? se(Te) : i() && se(Ie, 1);
    });
  }
  var je = b(Me, 2);
  {
    var et = (se) => {
      var Le = sp();
      H(() => fe(Le, "title", n(C) && n(ie) < 0 ? "Show the cover in its folder" : null)), ee("click", Le, () => g()(n(ae))), k(se, Le);
    };
    te(je, (se) => {
      n(M) && n(ie) >= 0 || se(et);
    });
  }
  var at = b(je, 2);
  {
    var Ve = (se) => {
      var Le = op(), Ke = f(Le);
      H(() => F(Ke, n(C) ? "Reset stack" : "Put back in stack")), ee("click", Le, () => d()("reset")), k(se, Le);
    }, st = /* @__PURE__ */ B(() => n(ie) < 0 && u() && (n(C) || Uv(u())));
    te(at, (se) => {
      n(st) && se(Ve);
    });
  }
  on(j, (se) => cn?.(se));
  var G = b(j, 2);
  let tt, bt;
  var Et = f(G);
  on(Et, (se) => cn?.(se));
  var Pt = b(G, 2);
  let zt, Zt;
  var nn = f(Pt);
  on(nn, (se) => cn?.(se));
  var Nt = b(Pt, 2);
  let It;
  var Jt = f(Nt);
  on(Jt, (se) => cn?.(se)), Tn(I, (se) => y(D, se), () => n(D)), H(
    (se) => {
      U = Fe(I, 1, "glass pane svelte-5g1i2z", null, U, {
        resting: n(Oe),
        leaving: n(Ye),
        still: h(),
        fixing: v()
      }), fe(I, "aria-label", n(q)), ze = Fe(ue, 1, "frames svelte-5g1i2z", null, ze, { one: n(ie) >= 0, moving: n(we) !== null }), De = Tt(ue, "", De, { inset: `${n(N) ?? ""}px ${n(z) ?? ""}px 84px` }), re = Fe(j, 1, "glass actions svelte-5g1i2z", null, re, { narrow: n(M) }), F(be, se), tt = Fe(G, 1, "lane svelte-5g1i2z", null, tt, { narrow: n(M) }), bt = Tt(G, "", bt, {
        width: "44px",
        left: `${(n(M) ? n(z) : (n(z) - A) / 2) ?? ""}px`
      }), fe(Et, "title", `${n(ie) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(Et, "aria-label", n(ie) >= 0 ? "Previous in this stack" : "Previous"), Et.disabled = n(ie) >= 0 ? n(ie) === 0 : !p(), zt = Fe(Pt, 1, "lane svelte-5g1i2z", null, zt, { narrow: n(M) }), Zt = Tt(Pt, "", Zt, {
        width: "44px",
        right: `${(n(M) ? n(z) : (n(z) - A) / 2) ?? ""}px`
      }), fe(nn, "title", `${n(ie) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(nn, "aria-label", n(ie) >= 0 ? "Next in this stack" : "Next"), nn.disabled = n(ie) >= 0 ? n(ie) === a().length - 1 : !m(), It = Tt(Nt, "", It, {
        width: "44px",
        right: `${(n(M) ? n(z) : (n(z) - A) / 2) ?? ""}px`
      }), fe(Jt, "title", n(ie) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Re)?.day ? Cr(n(Re).day, n(M) ? "short" : "long") : ""
    ]
  ), ee("click", Et, () => mt(-1)), ee("click", nn, () => mt(1)), ee("click", Jt, pt), Ir(I, "clientWidth", (se) => y(S, se)), Ir(I, "clientHeight", (se) => y(R, se)), k(e, I), kt();
}
Rt(["click"]);
var cp = /* @__PURE__ */ L('<span class="err svelte-uzy12d"> </span>'), up = /* @__PURE__ */ L('<span class="muted svelte-uzy12d"> </span>'), dp = /* @__PURE__ */ L(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), fp = /* @__PURE__ */ L('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function hp(e, t) {
  xt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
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
  var l = fp(), c = f(l), i = f(c), u = b(c, 2);
  {
    var d = (h) => {
      var p = cp(), m = f(p);
      H(() => F(m, n(s))), k(h, p);
    }, v = (h) => {
      var p = er(), m = $e(p);
      {
        var w = (x) => {
          var S = up(), R = f(S);
          H(
            (P) => F(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(x, S);
        }, g = (x) => {
          var S = dp(), R = f(S), P = f(R), A = b(R, 2), M = f(A);
          H(
            (N) => {
              F(P, N), F(M, n(r).command);
            },
            [() => ft(n(r).worklist)]
          ), k(x, S);
        };
        te(m, (x) => {
          n(r).worklist === 0 ? x(w) : x(g, -1);
        });
      }
      k(h, p);
    };
    te(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  H(() => {
    c.disabled = n(a), F(i, n(a) ? "Checking…" : "Check for unmeasured files");
  }), ee("click", c, o), k(e, l), kt();
}
Rt(["click"]);
var vp = /* @__PURE__ */ L("<button> </button>"), pp = /* @__PURE__ */ L('<p class="bad svelte-1xjbga"> </p>'), gp = /* @__PURE__ */ L('<p class="muted svelte-1xjbga"> </p>'), mp = /* @__PURE__ */ zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), bp = /* @__PURE__ */ zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), _p = /* @__PURE__ */ zn('<circle cx="8" cy="8"></circle>'), wp = /* @__PURE__ */ L('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), yp = /* @__PURE__ */ L('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), xp = /* @__PURE__ */ L(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), kp = /* @__PURE__ */ L('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Sp(e, t) {
  xt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(null);
  const i = /* @__PURE__ */ B(() => n(a)?.state === "running"), u = /* @__PURE__ */ B(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => n(a)?.steps.find((W) => W.state === "failed"));
  Mt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const W = await Bt.rebuildStatus();
      y(a, W, !0), y(o, null), W.state === "done" && W.started_at !== n(c) && (y(c, W.started_at, !0), t.oncomplete?.());
    } catch (W) {
      y(o, String(W), !0);
    }
  }
  An(() => {
    v();
  }), Mt(() => {
    if (!n(i)) return;
    const W = setInterval(v, 700);
    return () => clearInterval(W);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(a, await Bt.rebuild(), !0);
    } catch (W) {
      y(o, String(W), !0);
    }
  }
  var p = kp(), m = $e(p), w = f(m), g = f(w), x = b(w, 2);
  {
    var S = (W) => {
      var he = vp();
      let Re;
      var le = f(he);
      H(() => {
        Re = Fe(he, 1, "link svelte-1xjbga", null, Re, { bad: n(a).state === "failed" }), F(le, n(i) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), ee("click", he, () => y(s, !0)), k(W, he);
    };
    te(x, (W) => {
      n(a) && n(a).state !== "idle" && W(S);
    });
  }
  var R = b(m, 2), P = f(R), A = f(P), M = f(A), N = b(A, 2);
  {
    var z = (W) => {
      var he = pp(), Re = f(he);
      H(() => F(Re, n(o))), k(W, he);
    };
    te(N, (W) => {
      n(o) && W(z);
    });
  }
  var C = b(N, 2), q = f(C);
  {
    var K = (W) => {
      var he = sn();
      H(() => F(he, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(W, he);
    }, D = (W) => {
      var he = sn("The grid now matches your rules.");
      k(W, he);
    }, J = (W) => {
      var he = sn("This can take a few minutes. You can close this and it carries on.");
      k(W, he);
    };
    te(q, (W) => {
      n(a)?.state === "failed" ? W(K) : n(a)?.state === "done" ? W(D, 1) : n(i) && W(J, 2);
    });
  }
  var Z = b(C, 2);
  {
    var xe = (W) => {
      var he = gp(), Re = f(he);
      H(() => F(Re, n(a).error)), k(W, he);
    };
    te(Z, (W) => {
      n(a)?.state === "failed" && W(xe);
    });
  }
  var oe = b(Z, 2);
  vt(oe, 21, () => n(a)?.steps ?? [], Zn, (W, he) => {
    var Re = yp(), le = f(Re), ye = f(le), qe = f(ye);
    {
      var Ze = (me) => {
        var Oe = mp();
        k(me, Oe);
      }, we = (me) => {
        var Oe = bp();
        k(me, Oe);
      }, Se = (me) => {
        var Oe = _p();
        H(() => fe(Oe, "r", n(he).state === "running" ? 4 : 2)), k(me, Oe);
      };
      te(qe, (me) => {
        n(he).state === "done" ? me(Ze) : n(he).state === "failed" ? me(we, 1) : me(Se, -1);
      });
    }
    var Q = b(le, 2), Pe = f(Q), We = b(Pe), rt = f(We), Ge = b(Q, 2), Ce = f(Ge), He = b(Ge, 2);
    {
      var Je = (me) => {
        var Oe = wp(), Be = b(f(Oe), 2), Ue = f(Be);
        H(
          (Xe) => {
            Oe.open = n(he).state === "failed", F(Ue, Xe);
          },
          [() => n(he).log.join(`
`)]
        ), k(me, Oe);
      };
      te(He, (me) => {
        n(he).log.length && me(Je);
      });
    }
    H(() => {
      Fe(Re, 1, jo(n(he).state), "svelte-1xjbga"), F(Pe, r[n(he).name] ?? n(he).name), F(rt, `, ${n(he).state ?? ""}`), F(Ce, n(he).seconds === null ? "" : n(he).seconds + " s");
    }), k(W, Re);
  });
  var ge = b(oe, 2);
  {
    var ie = (W) => {
      var he = xp(), Re = b(f(he), 6), le = f(Re);
      H(() => F(le, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(W, he);
    };
    te(ge, (W) => {
      n(u) && W(ie);
    });
  }
  var _e = b(ge, 2), pe = f(_e), ae = f(pe), Ee = b(pe, 2);
  gi(Ee), Tn(R, (W) => y(l, W), () => n(l)), H(() => {
    w.disabled = n(i), F(g, n(i) ? "Applying…" : "Apply to grid"), F(M, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), F(ae, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), ee("click", w, h), Lt("close", R, () => y(s, !1)), ee("click", R, (W) => W.target === n(l) && y(s, !1)), ee("click", Ee, () => y(s, !1)), k(e, p), kt();
}
Rt(["click"]);
var Ep = /* @__PURE__ */ L('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Dl = /* @__PURE__ */ L("<option> </option>"), Mp = /* @__PURE__ */ L('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Tp = /* @__PURE__ */ L('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Ap(e, t) {
  xt(t, !0);
  let r = ce(t, "candidate", 3, null), a = ce(t, "saving", 3, !1), s = ce(t, "counts", 3, null), o = ce(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ B(() => r() ? c[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ B(() => !!r() && r().op !== "is null"), p = /* @__PURE__ */ B(() => (r()?.decision ?? "exclude") === "exclude"), m = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : n(p) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, A = On(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const M = `${ft(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${A})`;
    return P > 0 ? `Excludes ${M} more.` : `Brings back ${M}.`;
  });
  function w(P, A) {
    const M = { ...r(), [P]: A };
    if (P === "column") {
      const N = c[A] ?? ["="];
      N.includes(M.op) || (M.op = N[0]), M.value = d.has(A) ? 0 : "";
    }
    P === "op" && A === "is null" && (M.value = null), P === "value" && d.has(M.column) && (M.value = Number(A) || 0), t.onedit(M);
  }
  var g = er(), x = $e(g);
  {
    var S = (P) => {
      var A = Ep(), M = f(A), N = f(M), z = b(M, 2);
      H((C) => F(N, `Showing ${C ?? ""}.`), [() => Es(r()).toLowerCase()]), ee("click", z, function(...C) {
        t.onclear?.apply(this, C);
      }), k(P, A);
    }, R = (P) => {
      var A = Tp(), M = f(A), N = f(M), z = f(N);
      z.value = z.__value = "exclude";
      var C = b(z);
      C.value = C.__value = "include";
      var q;
      ls(N);
      var K = b(N, 2);
      vt(K, 21, () => l, Zn, (we, Se) => {
        var Q = Dl(), Pe = f(Q), We = {};
        H(() => {
          F(Pe, i[n(Se)]), We !== (We = n(Se)) && (Q.value = (Q.__value = n(Se)) ?? "");
        }), k(we, Q);
      });
      var D;
      ls(K);
      var J = b(K, 2);
      vt(J, 21, () => n(v), Zn, (we, Se) => {
        var Q = Dl(), Pe = f(Q), We = {};
        H(() => {
          F(Pe, u[n(Se)]), We !== (We = n(Se)) && (Q.value = (Q.__value = n(Se)) ?? "");
        }), k(we, Q);
      });
      var Z;
      ls(J);
      var xe = b(J, 2);
      {
        var oe = (we) => {
          var Se = Mp();
          H(() => Yr(Se, r().value ?? "")), ee("input", Se, (Q) => w("value", Q.currentTarget.value)), k(we, Se);
        };
        te(xe, (we) => {
          n(h) && we(oe);
        });
      }
      var ge = b(xe, 2), ie = f(ge);
      ie.value = ie.__value = "end";
      var _e = b(ie);
      _e.value = _e.__value = "0";
      var pe;
      ls(ge);
      var ae = b(M, 2), Ee = f(ae), W = f(Ee), he = f(W), Re = b(W, 2), le = f(Re), ye = b(Ee, 2), qe = f(ye), Ze = b(ye, 2);
      H(
        (we, Se, Q) => {
          q !== (q = r().decision ?? "exclude") && (N.value = (N.__value = r().decision ?? "exclude") ?? "", Ba(N, r().decision ?? "exclude")), D !== (D = r().column) && (K.value = (K.__value = r().column) ?? "", Ba(K, r().column)), Z !== (Z = r().op) && (J.value = (J.__value = r().op) ?? "", Ba(J, r().op)), pe !== (pe = we) && (ge.value = (ge.__value = we) ?? "", Ba(ge, we)), F(he, n(m)), fe(Re, "title", Se), F(le, Q), ye.disabled = a(), F(qe, a() ? "Saving…" : n(p) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Sh(r()),
          () => Es(r())
        ]
      ), ee("change", N, (we) => w("decision", we.currentTarget.value)), ee("change", K, (we) => w("column", we.currentTarget.value)), ee("change", J, (we) => w("op", we.currentTarget.value)), ee("change", ge, (we) => w("at", we.currentTarget.value)), ee("click", ye, function(...we) {
        t.onconfirm?.apply(this, we);
      }), ee("click", Ze, function(...we) {
        t.onclear?.apply(this, we);
      }), k(P, A);
    };
    te(x, (P) => {
      r() && t.screen.rule === !1 ? P(S) : r() && P(R, 1);
    });
  }
  k(e, g), kt();
}
Rt(["click", "change", "input"]);
var Rp = /* @__PURE__ */ L('<span class="svelte-aof9c2"> </span>'), Pp = /* @__PURE__ */ L('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Cp = /* @__PURE__ */ L('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Lp = /* @__PURE__ */ L('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Op(e, t) {
  xt(t, !0);
  let r = ce(t, "rules", 19, () => []), a = ce(t, "unmatched", 3, null), s = ce(t, "busy", 3, !1);
  var o = Lp(), l = f(o), c = b(f(l));
  {
    var i = (w) => {
      var g = Rp(), x = f(g);
      H(() => F(x, r().length)), k(w, g);
    };
    te(c, (w) => {
      r().length && w(i);
    });
  }
  var u = b(l, 2), d = f(u), v = b(u, 2), h = f(v);
  vt(h, 19, r, (w) => w.id, (w, g, x) => {
    var S = Pp(), R = f(S), P = f(R), A = b(R, 2), M = f(A), N = b(A, 2);
    let z;
    var C = f(N), q = b(N, 2), K = f(q), D = b(q, 2), J = f(D), Z = b(J, 2), xe = b(Z, 2);
    H(
      (oe, ge, ie) => {
        F(P, n(x) + 1), fe(A, "title", n(g).predicate), F(M, oe), z = Fe(N, 1, "dec svelte-aof9c2", null, z, { exclude: n(g).decision === "exclude" }), F(C, n(g).decision === "exclude" ? "Exclude" : "Keep"), F(K, `${ge ?? ""} files · ${ie ?? ""}`), J.disabled = s() || n(x) === 0, fe(J, "aria-label", `Move rule ${n(x) + 1} up`), Z.disabled = s() || n(x) === r().length - 1, fe(Z, "aria-label", `Move rule ${n(x) + 1} down`), xe.disabled = s(), fe(xe, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Es(n(g).term),
        () => ft(n(g).paths),
        () => On(n(g).bytes)
      ]
    ), ee("click", J, () => t.onmove(n(g), n(x) - 1)), ee("click", Z, () => t.onmove(n(g), n(x) + 1)), ee("click", xe, () => t.ondelete(n(g))), k(w, S);
  });
  var p = b(h, 2);
  {
    var m = (w) => {
      var g = Cp(), x = b(f(g), 6), S = f(x);
      H((R, P) => F(S, `${R ?? ""} files · ${P ?? ""}`), [
        () => ft(a().paths),
        () => On(a().bytes)
      ]), k(w, g);
    };
    te(p, (w) => {
      a() && w(m);
    });
  }
  H(() => F(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), kt();
}
Rt(["click"]);
function As(e) {
  return e.k ?? e.s;
}
function ca(e) {
  const t = e.m ?? [e];
  return {
    key: As(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function zp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || Np(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function Np(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Fl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function $s(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function Ip(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Dp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${mc(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function mc(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Fp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Dp(e) + `
` + r;
}
function jp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, c = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(i, u, d, v, h = null, p = !1, m = rr) {
      (!(u === a && d === s && h === o && p === l && m === c) || i[0] !== e[0] || i.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = p, c = m), e = i, !(a <= 0) && (r = To(t, e, r, a, v, s, o, l, c));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(i) {
      const u = _n(t, i, i);
      return u ? tr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (i) => (i.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: i.top - i.lead }))
    ),
    /** The row an item is in. */
    rowOf: (i) => t[bc(t, i)],
    /** The first item whose whole row is below `y`. */
    firstBelow(i) {
      const u = _n(t, i, i);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < i ? t[u[0] + 1] ?? d : d).from;
    },
    step: (i, u, d, v) => Bp({ rows: t, items: e, width: a, look: s }, i, u, d, v)
  };
}
function bc(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function Bp({ rows: e, items: t, width: r, look: a }, s, o, l, c = null) {
  const i = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: i }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(i, u)), goal: null };
  const d = bc(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, g(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, g(e[d].top + l));
  else return null;
  const h = Dr(e[d], t, r, a)[s - e[d].from], p = c ?? h.x + h.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: p };
  const m = (x) => Math.max(x.x - p, p - x.x - x.w, 0);
  return { at: Dr(e[v], t, r, a).reduce(
    (x, S) => m(S) < m(x) ? S : x
  ).index, goal: p };
  function g(x) {
    return _n(e, x, x)[0];
  }
}
function qp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: g }, x) => {
    if (!w) return;
    const S = w.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: w, top: g, end: Math.max(g, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, c = s.length;
  let i = Math.max(12, Math.min(16, Math.floor((r - c * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * i) / c));
  const d = u >= 14;
  d || (i = 14, u = Math.min(36, r / c));
  const v = d ? s.find((w) => w.year === a) ?? s[0] : null, h = c * u + (d ? 12 * i : 0) - Math.max(0, u - i);
  let p = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((w) => {
    const g = { year: w.year, y: p, tall: u + (w === v ? 12 * i : 0), slots: Array(12).fill(null) }, x = w === v ? i : Math.max(0, u - i) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, P = l ? 11 - R : R;
      g.slots[P] = { ...S, y: p + i + P * x, tall: x };
    }
    return p += g.tall, g;
  }), pitch: i, named: d, newest: l };
}
function eo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Hp = /* @__PURE__ */ L("<b> </b>"), Yp = /* @__PURE__ */ L("<div><span> </span> <!></div>"), Kp = /* @__PURE__ */ L('<div role="presentation" aria-hidden="true"></div>');
function Up(e, t) {
  xt(t, !0);
  let r = ce(t, "months", 19, () => []), a = ce(t, "hidden", 3, !1);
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
  const v = /* @__PURE__ */ B(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ B(() => qp(r(), n(v), n(l), n(d))), p = /* @__PURE__ */ B(() => n(h).rungs), m = /* @__PURE__ */ B(() => n(c) === null || !n(p).length ? null : eo(n(h), n(c))), w = /* @__PURE__ */ B(() => {
    const K = Array.from({ length: 12 }, (D, J) => Td(`2001-${String(J + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? K.reverse() : K;
  });
  Mt(() => {
    const K = n(o)?.slice(0, 4);
    if (n(i) || !K) return;
    const D = setTimeout(() => y(d, K, !0), s);
    return () => clearTimeout(D);
  });
  let g = null;
  Mt(() => {
    a() || !r().length || (g = null, $t(S));
  });
  function x({ day: K, top: D }) {
    window.scrollTo(0, D), g = { day: K, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const K = g ? g.day : t.dayAt(window.scrollY);
    K !== void 0 && K?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, K, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Mt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), An(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (K) => Math.max(0, Math.min(n(l), K.clientY - K.currentTarget.getBoundingClientRect().top));
  function P(K) {
    K.button !== 0 || !n(p).length || (K.preventDefault(), K.currentTarget.setPointerCapture(K.pointerId), y(i, !0), y(c, R(K), !0), x(eo(n(h), n(c))));
  }
  function A(K) {
    const D = n(c);
    y(c, R(K), !0), n(i) && n(c) !== D && x(eo(n(h), n(c)));
  }
  function M(K) {
    y(i, !1), y(c, null), K.pointerType !== "mouse" && y(u, !1);
  }
  function N() {
    n(i) || (y(u, !1), y(c, null));
  }
  var z = Kp();
  let C, q;
  vt(z, 21, () => r().length > 1 ? n(p) : [], (K) => K.year, (K, D) => {
    const J = /* @__PURE__ */ B(() => n(o)?.startsWith(n(D).year));
    var Z = Yp();
    let xe, oe;
    var ge = f(Z);
    let ie;
    var _e = f(ge), pe = b(ge, 2);
    vt(pe, 17, () => n(D).slots, Zn, (ae, Ee, W) => {
      var he = Hp();
      let Re;
      Tt(he, "", {}, { "--slot": W + 1 });
      var le = f(he);
      H(
        (ye) => {
          Re = Fe(he, 1, "svelte-13u5rpl", null, Re, ye), F(le, n(Ee) ? n(w)[W] : "");
        },
        [
          () => ({
            none: !n(Ee),
            here: n(J) && n(Ee)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Ee) && n(Ee).day === n(m)?.day
          })
        ]
      ), k(ae, he);
    }), H(
      (ae, Ee) => {
        xe = Fe(Z, 1, "rung svelte-13u5rpl", null, xe, { open: n(h).named && n(D).year === n(d) }), oe = Tt(Z, "", oe, { "--y": `${n(D).y ?? ""}px` }), ie = Fe(ge, 1, "svelte-13u5rpl", null, ie, ae), F(_e, Ee);
      },
      [
        () => ({
          here: n(J),
          aim: n(m)?.day.startsWith(n(D).year)
        }),
        () => n(D).year.slice(2)
      ]
    ), k(K, Z);
  }), H(() => {
    C = Fe(z, 1, "edge svelte-13u5rpl", null, C, { using: n(u) }), fe(z, "hidden", a()), q = Tt(z, "", q, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), Lt("pointerenter", z, () => y(u, !0)), ee("pointerdown", z, P), ee("pointermove", z, A), ee("pointerup", z, M), Lt("pointercancel", z, M), Lt("pointerleave", z, N), Ir(z, "clientHeight", (K) => y(l, K)), k(e, z), kt();
}
Rt(["pointerdown", "pointermove", "pointerup"]);
const Wp = 1.35, Gp = 1.55, Xp = 1.1, Vp = 25, Zp = 15;
function Jp({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Vp : Zp, l = a / 1e3, c = Math.log(e / r), i = (t + o * c) * l, u = Math.exp(-o * l), d = (c + i) * u, v = (t - o * i) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function jl(e, t, r = null) {
  const a = t > e, s = (c, i) => a ? c / i : i / c, o = Xo.filter((c) => s(c, e) > 1);
  a || o.reverse();
  const l = o.filter((c) => s(c, e) <= (r ? Gp : Wp));
  return r ? l.find((c) => s(r(c), r(e)) >= Xp) ?? l.at(-1) ?? null : l.filter((c) => s(t, c) >= 1).at(-1) ?? l[0] ?? null;
}
const Bl = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Qp(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function $p({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function eg(e, t, r, a) {
  const s = (w, g) => {
    const x = w.rows[g];
    return Dr(x, w.items, w.width, w.look).map(({ index: S, x: R, w: P, dy: A }) => ({
      index: S,
      x: R,
      y: x.top + A,
      w: P,
      h: x.height - A,
      top: x.top
    }));
  }, o = _n(e.rows, ...r), l = _n(t.rows, ...a);
  if (!o || !l) return [];
  const c = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), i = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = ng(e.rows, t.rows, c, i, e.middle, r[1] - r[0]), v = [], h = ({ x: w, w: g }) => w + g <= 0 || w >= e.width, p = (w, [g, x]) => w.top + w.height >= g && w.top <= x;
  for (const [w, g] of u) {
    if (!p(e.rows[w], r) && !p(t.rows[g], a)) continue;
    const x = s(e, w), S = s(t, g), R = Math.max(x[0].index, S[0].index), P = Math.min(x[x.length - 1].index, S[S.length - 1].index), A = (M, N) => M[N - M[0].index];
    for (const M of x) {
      const { index: N } = M, z = N >= R && N <= P, C = N < R ? R : P, q = z ? A(S, N) : ql(M, A(x, C), A(S, C));
      v.push({ index: N, a: M, b: q, only: z ? 0 : -1, fade: z || h(q) ? 0 : -1 });
    }
    for (const M of S) {
      const { index: N } = M;
      if (N >= R && N <= P) continue;
      const z = N < R ? R : P, C = ql(M, A(S, z), A(x, z));
      v.push({ index: N, a: C, b: M, only: 1, fade: h(C) ? 0 : 1 });
    }
  }
  const m = (w, g, x, S, R) => {
    const [P, A] = Rs(w.rows, c, i);
    for (let M = P; M <= A; M++) {
      if (S.has(M) || !p(w.rows[M], x)) continue;
      const N = rg(w, g, S, M);
      for (const z of s(w, M)) {
        const C = N(z);
        v.push({ index: z.index, a: R < 0 ? z : C, b: R < 0 ? C : z, only: R, fade: R });
      }
    }
  };
  return m(e, t, r, u, -1), m(t, e, a, d, 1), v;
}
function Rs(e, t, r) {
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
function tg(e, t, r) {
  let [a] = Rs(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function ng(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, c] = Rs(e, r, a), [i, u] = Rs(t, r, a), d = [];
  for (let p = l, m = i; p <= c && m <= u; ) {
    const w = Math.min(e[p].to, t[m].to) - Math.max(e[p].from, t[m].from), g = Math.abs(e[p].top + e[p].height / 2 - s);
    w > 0 && d.push({ i: p, j: m, worth: w / (1 + 2 * g / o) }), e[p].to < t[m].to ? p++ : m++;
  }
  d.sort((p, m) => m.worth - p.worth);
  const v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: p, j: m } of d)
    v.has(p) || h.has(m) || (v.set(p, m), h.set(m, p));
  return { ofA: v, ofB: h };
}
function ql(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function rg(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let p = a + h; e.rows[p] && Math.abs(p - a) < 12; p += h)
      if (r.has(p)) return { here: o(e.rows[p]), there: o(t.rows[r.get(p)]) };
    return null;
  }, c = o(e.rows[a]), i = l(-1), u = l(1), d = i ?? u ?? { here: e.middle, there: t.middle }, v = i && u ? i.there + (u.there - i.there) * (c - i.here) / (u.here - i.here) : d.there + (c - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - c, top: h.top + v - c });
}
const Gr = 256, Hl = Gr * Gr / 2, ua = 256, ag = 128, sg = 64, Yl = 2, og = 2, lg = 5e3, ig = 8, cg = 16, ug = 4, dg = 5, Kl = 1, Ul = [4, 4, 4, 4, 3, 2], to = 21, fg = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, hg = 3, vg = 12, pg = `#version 300 es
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
}`, gg = `#version 300 es
#define SIDE ${Gr}.0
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
uniform float frame;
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
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Wl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Gl(e, t, { x: r, y: a, w: s, h: o }) {
  return pc(e, t, s, o).map(({ rest: l }) => {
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
function mg(e, t, r, a, s) {
  const o = s ? r - t * (1 + Kl) : t * Kl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function bg(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, pg], [e.FRAGMENT_SHADER, gg]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function _g(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? bg(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, c = a.TEXTURE_2D_ARRAY, i = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let p = 0, m = !1, w = !1;
  a.useProgram(o);
  const g = (me) => a.getUniformLocation(o, me), x = g("size"), S = g("from"), R = g("to"), P = g("turn"), A = g("spread"), M = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, M);
  for (const me of Ul.keys())
    a.enableVertexAttribArray(me), a.vertexAttribDivisor(me, 1);
  a.enable(a.BLEND);
  const N = [];
  let z = 0, C = !1, q = 0, K = 0;
  function D() {
    for (; !w && !m && !C && z < Yl && z + N.length < Yl + og; ) {
      const me = t.next(sg);
      if (!me.length) break;
      for (const Oe of me) d.add(Oe);
      Z(me);
    }
    w || z || N.length || (v.size && !m && !K && q < ig && (K = setTimeout(J, lg * 2 ** Math.min(q++, 4))), t.idle());
  }
  function J() {
    clearTimeout(K), K = 0, C = !1;
    for (const me of v) d.delete(me);
    v.clear(), D();
  }
  async function Z(me) {
    z++;
    try {
      const Oe = await fetch("/g?s=" + me.join("."));
      if (!Oe.ok) throw new Error(String(Oe.status));
      const Be = new Uint8Array(await Oe.arrayBuffer()), Ue = me.filter((Xe, Ye) => Be[Ye] === 1);
      Ue.length && (N.push({ hashes: Ue, data: Be.subarray(me.length) }), q = 0), me.forEach((Xe, Ye) => Be[Ye] === 1 || v.add(Xe));
    } catch {
      for (const Oe of me) v.add(Oe);
      C = !0;
    }
    z--, !w && (N.length && ge(), D());
  }
  const xe = [];
  let oe = 0;
  function ge() {
    !oe && !w && (oe = requestAnimationFrame(ie));
  }
  function ie() {
    if (oe = 0, w) return;
    for (; xe.length && a.getSyncParameter(xe[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(xe.shift());
    const me = performance.now() + 2;
    let Oe = !1;
    for (; N.length && !m && xe.length < ug && performance.now() < me; ) {
      const Be = N[0], Ue = p % ua;
      if (Ue === 0 && !_e()) break;
      const Xe = Math.min(cg, Be.hashes.length, ua - Ue);
      a.bindTexture(c, h[Math.floor(p / ua)]), a.compressedTexSubImage3D(
        c,
        0,
        0,
        0,
        Ue,
        Gr,
        Gr,
        Xe,
        l,
        Be.data.subarray(0, Xe * Hl)
      );
      for (const Ye of Be.hashes.splice(0, Xe))
        u.set(Ye, p++), Re.has(Ye) && (le = !0);
      Be.data = Be.data.subarray(Xe * Hl), Be.hashes.length || N.shift(), xe.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Oe = !0;
    }
    m && (N.length = 0), Oe && t.arrived(), N.length && ge(), D();
  }
  function _e() {
    if (h.length >= ag)
      return m = !0, !1;
    const me = a.createTexture();
    return a.bindTexture(c, me), a.texStorage3D(c, 1, l, Gr, Gr, ua), a.getError() !== a.NO_ERROR ? (a.deleteTexture(me), m = !0, !1) : (a.texParameteri(c, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(c, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(c, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(me), !0);
  }
  let pe = 0, ae = 0, Ee = 0, W = 0, he = !0;
  const Re = /* @__PURE__ */ new Set();
  let le = !1, ye = "", qe = null;
  function Ze(me) {
    const Oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Oe === ye && qe === (me === "framed") && !he) return !1;
    ye = Oe, qe = me === "framed";
    const { rim: Be, ink: Ue, drops: Xe, shine: Ye, dim: nt } = fg[ye];
    return a.uniform1f(g("px"), W), a.uniform4fv(g("rim"), Be), a.uniform3fv(g("shadow"), Ue), a.uniform3fv(g("drops"), Xe), a.uniform1f(g("shine"), Ye), a.uniform1f(g("dim"), nt), a.uniform1f(g("frame"), qe ? hg * W : 0), !0;
  }
  function we(me, Oe, Be) {
    Oe === ae && me === Ee && Be === W || (ae = Oe, Ee = me, W = Be, r.width = Math.round(me * Be), r.height = Math.round(Oe * Be), r.style.width = me + "px", r.style.height = Oe + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), he = !0);
  }
  function Se({ rows: me, items: Oe, width: Be, look: Ue, top: Xe, upward: Ye, vh: nt, whole: pt, between: mt }) {
    if (w || Be <= 0) return;
    const At = window.devicePixelRatio || 1, it = Math.min(nt * dg, Math.ceil(pt), Math.floor(i / At));
    if (r.hidden = it <= 0, r.hidden) return;
    we(Be, it, At), Ze(Ue) && (he = !0);
    const Ot = mg(Xe, nt, ae, pt, Ye), I = Xe - pe < nt * (Ye ? 2 : 0.25) && pe > 0 || pe + ae - Xe - nt < nt * (Ye ? 0.25 : 2) && pe + ae < pt;
    if (!he && (!I || Ot === pe)) return;
    he = !1, pe = Ot, r.style.transform = "translateY(" + pe + "px)", Re.clear(), le = !1;
    const U = [], ue = mt(pe, pe + ae);
    for (let De = ue ? ue[0] : 0; ue && De <= ue[1]; De++) {
      const { top: j, height: re } = me[De];
      for (const { index: ve, x: Ne, w: V, dy: be } of Dr(me[De], Oe, Be, Ue)) {
        const Me = { x: Ne, y: j + be, w: V, h: re - be };
        U.push({ index: ve, a: Me, b: Me, fade: 0 });
      }
    }
    const ze = Q(U, Oe, Ue, pe, pe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, M), a.bufferData(a.ARRAY_BUFFER, ze.data, a.STREAM_DRAW), Pe(ze);
  }
  function Q(me, Oe, Be, Ue, Xe) {
    const Ye = W, nt = [[], []];
    let pt = 0;
    const mt = (I, U, ue, ze, De, j, re) => {
      let ve = u.get(I.s);
      ve === void 0 && (Re.add(I.s), ve = u.get(U.s), I = U);
      const Ne = ve === void 0 ? 0 : Math.floor(ve / ua), [V, be] = Wl(I, ze.w, ze.h), [Me, Te] = ze === De ? [V, be] : Wl(I, De.w, De.h), Ie = nt[re ? 0 : 1][Math.max(0, j)] ??= /* @__PURE__ */ new Map();
      let je = Ie.get(Ne);
      je || Ie.set(Ne, je = []), je.push(
        ze.x * Ye,
        (ze.y - Ue) * Ye,
        ze.w * Ye,
        ze.h * Ye,
        De.x * Ye,
        (De.y - Xe) * Ye,
        De.w * Ye,
        De.h * Ye,
        V,
        be,
        Me,
        Te,
        ve === void 0 ? -1 : ve % ua,
        (j < 0 ? 3 : 5) * Ye,
        j,
        re,
        ue[0],
        ue[1],
        ue[2],
        Math.min(ze.shown ?? ze.h, ze.h) * Ye,
        Math.min(De.shown ?? De.h, De.h) * Ye
      ), pt++;
    };
    for (const { index: I, a: U, b: ue, fade: ze } of me) {
      const De = Oe[I], j = u.has(De.s) ? [0, 0, 0] : t.colour(De);
      if (!j) {
        Re.add(De.s);
        continue;
      }
      const re = Ao(Be, De);
      if (mt(De, De, j, U, ue, re.length ? 0 : -1, ze), !re.length) continue;
      const ve = Gl(Be, re.length, U), Ne = U === ue ? ve : Gl(Be, re.length, ue);
      re.forEach((V, be) => mt(V, De, j, ve[be], Ne[be], be + 1, ze));
    }
    for (const I of nt) I.reverse();
    const At = new Float32Array(pt * to);
    let it = 0;
    for (const I of nt.flat())
      for (const U of I?.values() ?? [])
        At.set(U, it), it += U.length;
    const Ot = nt.map(
      (I) => I.filter(Boolean).map(
        (U) => [...U].map(([ue, ze]) => ({ texture: ue, floats: ze.length }))
      )
    );
    return { data: At, passes: Ot };
  }
  function Pe({ passes: me }) {
    let Oe = 0;
    for (const Be of me)
      for (const Ue of Be) {
        Be.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(A, vg * W), We(Oe, Ue.reduce((Xe, { floats: Ye }) => Xe + Ye, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(A, 0);
        for (const { texture: Xe, floats: Ye } of Ue)
          a.bindTexture(c, h[Xe] ?? null), We(Oe, Ye), Oe += Ye;
      }
  }
  function We(me, Oe) {
    let Be = me * 4;
    Ul.forEach((Ue, Xe) => {
      a.vertexAttribPointer(Xe, Ue, a.FLOAT, !1, to * 4, Be), Be += Ue * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Oe / to);
  }
  const rt = a.createBuffer();
  let Ge = null;
  function Ce(me, Oe, Be, { width: Ue, top: Xe, vh: Ye }) {
    if (w) return;
    const nt = window.devicePixelRatio || 1;
    r.hidden = !1, we(Ue, Math.max(ae, Ye), nt), (Xe < pe || Xe + Ye > pe + ae) && (pe = Xe < pe ? Xe : Xe + Ye - ae, r.style.transform = "translateY(" + pe + "px)"), Ze(me.look), he = !0, a.bindBuffer(a.ARRAY_BUFFER, rt), (Ge?.near !== me.near || le) && (Re.clear(), le = !1, Ge = { near: me.near, set: Q(me.near, me.items, me.look, ...me.down) }, a.bufferData(a.ARRAY_BUFFER, Ge.set.data, a.STATIC_DRAW)), a.uniform1f(S, (Oe[0] + Xe - pe) * nt), a.uniform1f(R, (Oe[1] + Xe - pe) * nt), a.uniform1f(P, Be), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((pe + ae - Xe - Ye) * nt), r.width, Math.ceil(Ye * nt) + 1), Pe(Ge.set), a.disable(a.SCISSOR_TEST);
  }
  function He() {
    Ge = null, a.uniform1f(S, 0), a.uniform1f(P, 0), he = !0;
  }
  function Je() {
    w = !0, clearTimeout(K), cancelAnimationFrame(oe), N.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (Je(), t.lost());
  }), e.prepend(r), {
    paint: Se,
    glide: Ce,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: He,
    /** Whether a photograph's picture is here to draw. */
    has: (me) => u.has(me),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (me) => d.has(me),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      q = 0, C ? J() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      he = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return le && (he = !0), le;
    },
    destroy() {
      Je(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Xl = 2500, wg = 6e4, Vl = 2, yg = 200, Zl = 0.5, xg = 2, kg = 2, Sg = 3e3, Eg = 4, Jl = 1, no = 2, Ql = 4, Mg = 3e7, $l = 1.2, ro = 110, Tg = 40, Ag = 2200, ei = 120, Rg = 450, Xn = /* @__PURE__ */ new WeakMap();
function Pg(e) {
  return Xn.get(e).photo.getBoundingClientRect();
}
function Cg(e) {
  const { cards: t } = Xn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Lg(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), c = [], i = [], u = [];
  let d = null, v = 0, h = r.look ?? "plain", p = r.order ?? null, m = r.beside ?? !1, w = r.tall ?? rr, g = Ka(w), x = 0, S = null, R = null, P = null, A = null, M = !1, N = !1, z = 0, C = 0, q = 0, K = r.onState || (() => {
  }), D = !0, J = 0, Z = !1, xe = !1;
  function oe(_) {
    if (z <= 0) return;
    const T = s.length, O = G ? G.began : g;
    if (v = To(s, a, v, z, _, h, p, m, O), s.length > T) {
      const Y = s[s.length - 1];
      x = Y.top + Y.height + Ht;
      for (const X of s.slice(T)) o.push(...Zs(X, a, z, h));
    }
    ie();
  }
  function ge() {
    if (R === null || M || z <= 0 || v >= R) return 0;
    const _ = s.length ? v / s.length : Math.max(1, z / g), T = s.length ? x / s.length : g + Ht, O = Math.round((R - v) / _ * T);
    return Math.max(0, Math.min(O, Mg - x));
  }
  function ie() {
    e.style.height = x + ge() + "px", t.style.top = Math.max(0, x - 1) + "px";
  }
  function _e() {
    return window.scrollY - e.offsetTop;
  }
  function pe(_) {
    for (const X of [i, c])
      for (let de = X.length - 1; de >= 0; de--)
        if (X[de].classList.contains("stacked") === _) return X.splice(de, 1)[0];
    const T = document.createElement("div");
    T.className = _ ? "tile stacked" : "tile", T.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => T.classList.add("loaded")), Y.addEventListener("error", () => T.classList.add("missing")), O.appendChild(Y), T.appendChild(O), Xn.set(T, { img: Y, photo: O, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(T), T;
  }
  function ae(_, T, O = !1) {
    const Y = Xn.get(T);
    for (const X of [Y.img, ...Y.cards.map((de) => de.firstChild)])
      X.complete || X.removeAttribute("src");
    if (Y.asked = !1, T.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(_), Y.kept = O && !T.contains(document.activeElement), Y.kept) {
      i.push(T);
      return;
    }
    T.remove(), c.push(T);
  }
  function Ee(_) {
    const T = Xn.get(_);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((Y) => Y.firstChild.complete) && _.classList.add("dealt");
  }
  function W(_, T) {
    const O = Xn.get(_);
    for (; O.cards.length < T; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const X = document.createElement("img");
      X.decoding = "async", X.draggable = !1, X.fetchPriority = "low", X.addEventListener("load", () => {
        Y.classList.add("in"), Ee(_);
      }), X.addEventListener("error", () => Ee(_)), Y.appendChild(X), _.insertBefore(Y, _.firstChild), Y.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(Y);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function he(_, T, O, Y, X) {
    const de = Xn.get(_);
    O.length && W(_, O.length), _.classList.remove("dealt"), de.frames = O, de.w = Y, de.h = X;
    for (const Ae of de.cards)
      Ae.hidden || (Ae.hidden = !0, Ae.className = "print");
    de.tally && (de.tally.firstChild.data = String(T.n));
  }
  function Re(_, T) {
    const O = pc(h, _.frames.length, _.w, _.h);
    _.frames.forEach((Y, X) => {
      const de = _.cards[X];
      de.dataset.id = String(Y.id), de.className = T ? "print" : "print prompt", de.style.setProperty("--rest", le(O[X].rest)), de.style.setProperty("--open", le(O[X].open)), de.hidden = !1, de.firstChild.src = "/t/" + Y.s + ".webp";
    });
  }
  const le = ({ y: _, s: T }) => `translateY(${_.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let ye = 0;
  function qe(_ = _e()) {
    if (clearTimeout(ye), ye = 0, h === "plain" || !D) return;
    const T = window.innerHeight, O = _ - T / 2, Y = _n(s, O, O + T * 2);
    if (Y)
      for (let X = s[Y[0]].from; X < s[Y[1]].to; X++) {
        const de = Xn.get(l.get(X));
        if (!de || de.asked || (de.asked = !0, !de.frames.length)) continue;
        const Ae = l.get(X).classList.contains("backed");
        Re(de, Se === 0 && !de.kept && !Ae && Ye.has(X));
      }
  }
  let Ze = 0, we = 0, Se = 0;
  function Q(_) {
    Se < $l ? qe(_) : (clearTimeout(ye), ye = setTimeout(() => {
      Se = 0, qe();
    }, ro));
  }
  function Pe(_, T, O, Y, X, de) {
    let Ae = l.get(_);
    const ot = a[_];
    if (!Ae) {
      const lt = Ao(h, ot);
      Ae = pe(lt.length > 0), Ae.dataset.index = String(_);
      const _t = Xn.get(Ae).img;
      he(Ae, ot, lt, Y, X), _t.fetchPriority = de ? "high" : "low", Ae.classList.remove("loaded", "missing"), _t.src = "/t/" + ot.s + ".webp";
      const jt = d?.has(ot.s) ?? !1;
      Ae.classList.toggle("backed", jt), jt || u.push(_), r.fill && r.fill(Ae, ot), Ae.isConnected || e.appendChild(Ae), l.set(_, Ae);
    }
    Ae.style.width = Y + "px", Ae.style.height = X + "px", Ae.style.transform = "translate(" + T + "px," + O + "px)";
  }
  function We(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function rt(_, T) {
    T.th && (T.url === void 0 && (T.url = r.thumbHash(T.th)), T.url && (Xn.get(_).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ge() {
    q = 0;
    const _ = performance.now() + Eg, T = [];
    for (const Y of u) {
      const X = l.get(Y);
      X && !X.classList.contains("loaded") && T.push(Y);
    }
    T.sort((Y, X) => Number(Ye.has(X)) - Number(Ye.has(Y)));
    let O = 0;
    for (; O < T.length && performance.now() < _; ) {
      const Y = T[O++];
      rt(l.get(Y), a[Y]);
    }
    u.length = 0;
    for (const Y of T.slice(O)) u.push(Y);
    u.length && (q = requestAnimationFrame(Ge));
  }
  const Ce = /* @__PURE__ */ new Map(), He = [];
  let Je = "";
  function me(_, T) {
    const O = o.length ? _n(o, _ - T, _ + T * 2) : null, Y = O ? O.join() : "";
    if (Y !== Je) {
      Je = Y;
      for (const [X, de] of Ce)
        O && X >= O[0] && X <= O[1] || (Ce.delete(X), de.remove(), He.push(de));
      for (let X = O?.[0] ?? 0; O && X <= O[1]; X++) {
        if (Ce.has(X)) continue;
        const de = o[X], Ae = He.pop() ?? r.makeHead();
        Ae.dataset.head = String(X), Oe(Ae, de), e.appendChild(Ae), Ce.set(X, Ae);
      }
    }
  }
  function Oe(_, T) {
    _.style.width = T.w + "px", _.style.height = T.height + "px", _.style.transform = "translate(" + T.x + "px," + T.top + "px)", r.fillHead(_, T, Ue(T.at));
  }
  function Be() {
    for (const _ of Ce.values())
      _.remove(), He.push(_);
    Ce.clear(), o.length = 0, Je = "";
  }
  function Ue(_) {
    const T = tr(a, _, p);
    let O = _ + 1;
    for (; O < a.length && tr(a, O, p) === T; ) O++;
    return a.slice(_, O);
  }
  let Xe = 0;
  const Ye = /* @__PURE__ */ new Set();
  let nt = 0, pt = 0;
  function mt(_, T, O) {
    cancelAnimationFrame(nt), nt = 0;
    const Y = O || !d ? 1 / 0 : performance.now() + kg, X = s[_[0]].from, de = s[_[1]].to, Ae = [];
    for (const yt of l.keys()) (yt < X || yt >= de) && Ae.push(yt);
    const ot = [];
    for (let yt = _[0]; yt <= _[1]; yt++) ot.push(yt);
    const lt = window.innerHeight, _t = (yt) => yt.top < T + lt && yt.top + yt.height > T, jt = (yt) => _t(yt) ? 0 : yt.top < T === Z ? 1 : 2;
    ot.sort((yt, rn) => jt(s[yt]) - jt(s[rn]) || (Z ? rn - yt : yt - rn)), Ye.clear();
    for (const yt of ot) {
      if (!_t(s[yt])) break;
      for (let rn = s[yt].from; rn < s[yt].to; rn++) Ye.add(rn);
    }
    let Pn = !1, Pa = 0;
    const oa = !Ot(T, lt);
    for (const yt of ot) {
      const rn = s[yt];
      if (!(l.has(rn.from) && l.has(rn.to - 1))) {
        if (!(oa && _t(rn)) && Y < 1 / 0 && (Pn = Pa++ >= xg || performance.now() > Y))
          break;
        for (let rs = rn.from; rs < rn.to && Ae.length; rs++) {
          const Ca = Ae.pop();
          ae(Ca, l.get(Ca), !0);
        }
        At(rn, _t(rn));
      }
    }
    for (const yt of i) yt.remove();
    for (c.push(...i.splice(0)); Ae.length && !(Pn ||= performance.now() > Y); ) {
      const yt = Ae.pop();
      ae(yt, l.get(yt));
    }
    Pn && (nt = requestAnimationFrame(() => it())), u.length && !q && (q = requestAnimationFrame(Ge));
  }
  function At(_, T) {
    for (const O of Dr(_, a, z, h))
      Pe(O.index, O.x, _.top + O.dy, O.w, _.height - O.dy, T);
  }
  function it(_ = !1) {
    if (!D || G) return;
    const T = window.innerHeight, O = window.scrollY, Y = O - e.offsetTop, X = performance.now();
    if (O !== Ze) {
      Z = O > 0 && O < Ze;
      const _t = Math.max(1, X - we);
      Se += (Math.abs(O - Ze) / _t - Se) * (1 - Math.exp(-_t / Tg)), Ze = J = O, we = X;
    } else X - we >= ro && (Se = 0);
    d?.paint({
      rows: s,
      items: a,
      width: z,
      look: h,
      top: Y,
      upward: Z,
      vh: T,
      whole: x,
      between: (_t, jt) => _n(s, _t, jt)
    }), me(Y, T);
    const de = Ot(Y, T), Ae = de ? Zl : Z ? no : Jl, ot = de ? Zl : Z ? Jl : no, lt = _n(s, Y - T * Ae, Y + T * (1 + ot));
    if (lt) {
      if (O !== Xe && (Xe = O, be = Z ? Math.max(0, s[lt[0]].from - yg) : s[lt[0]].from), clearTimeout(pt), !_ && Se >= $l && de) {
        clearTimeout(ye), pt = setTimeout(it, ro);
        return;
      }
      mt(lt, Y, _), Q(Y);
    }
  }
  function Ot(_, T) {
    const O = d && _n(s, _, _ + T);
    if (!O) return !1;
    const Y = s[O[0]].from, X = s[O[1]].to;
    let de = 0;
    for (let Ae = Y; Ae < X; Ae++) d.has(a[Ae].s) || de++;
    return de <= (X - Y) * 0.1;
  }
  function I(_ = _e()) {
    return z <= 0 || !D ? !1 : x - (_ + window.innerHeight) < Xl;
  }
  function U() {
    return r.readAhead && D && z > 0 && !M && a.length < wg;
  }
  function ue() {
    U() ? j(!0) : d ? d.load() : ze();
  }
  function ze() {
    for (let _ = 0; _ < Vl; _++) je();
  }
  let De = Promise.resolve();
  function j(_ = !1) {
    return N || M || (N = !0, De = ve(_)), De;
  }
  function re(_) {
    typeof _.stacks == "number" ? (R = _.stacks, P = typeof _.total == "number" ? _.total : null, A = _.stacked ?? null) : typeof _.total == "number" && (R = _.total);
  }
  async function ve(_) {
    const T = C;
    let O = !1;
    K({ loading: !_, count: a.length, exhausted: M, total: R, tiles: P, stacked: A });
    try {
      do {
        const Y = await r.fetchPage(S);
        if (T !== C) return;
        for (const X of Y.photos) a.push(X);
        S = Y.next, M = S === null, re(Y), oe(M), d?.spoil(), it(), d?.load(), K({ loading: !_, count: a.length, exhausted: M, total: R, tiles: P, stacked: A });
      } while (!M && I());
    } catch (Y) {
      O = !0, T === C && K({ error: String(Y) });
    } finally {
      T === C && (N = !1, K({ loading: !1, count: a.length, exhausted: M, total: R, tiles: P, stacked: A }), O || ue());
    }
  }
  const Ne = /* @__PURE__ */ new Set();
  let V = 0, be = 0;
  function Me(_) {
    for (let T = 0; T < a.length; T++) {
      be >= a.length && (be = 0);
      const O = _(a[be]);
      if (O) return O;
      be++;
    }
    return null;
  }
  const Te = () => Me(({ s: _ }) => Ne.has(_) || d?.has(_) ? null : _);
  function Ie(_) {
    const T = /* @__PURE__ */ new Set(), O = ({ s: de }) => !T.has(de) && !d.asked(de), Y = (de) => O(de) ? de.s : null, X = (de) => Ao(h, de).find(O)?.s;
    for (const de of [Y, X])
      for (let Ae; T.size < _ && (Ae = Me(de)); ) T.add(Ae);
    return [...T];
  }
  async function je() {
    if (!r.readAhead || V >= Vl) return;
    V++;
    let _ = 0;
    for (let T; D && !N && _ < 3 && (T = Te()) !== null; ) {
      Ne.add(T);
      try {
        await (await fetch("/t/" + T + ".webp", { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Ne.delete(T), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    V--;
  }
  let et = 0;
  function at() {
    D && (J = window.scrollY, !et && (et = requestAnimationFrame(() => {
      et = 0;
      const _ = _e();
      it(), ut && gr(), I(_) && j();
    })));
  }
  let Ve = null;
  function st(_) {
    Vt(), tt = null;
    const T = _n(s, _e(), _e() + window.innerHeight), O = [];
    if (T)
      for (const Ae of s.slice(T[0], T[1] + 1))
        for (let ot = Ae.from; ot < Ae.to; ot++)
          O.push({ id: a[ot].id, at: ot, offset: Ae.top - _e() });
    for (const [Ae, ot] of Array.from(l)) ae(Ae, ot);
    s.length = 0, Be(), u.length = 0, v = 0, x = 0, d?.spoil();
    const Y = O.find((Ae) => Ae.offset >= e.offsetTop) ?? O[0];
    let X = Ve && Ve.y === window.scrollY ? Ve.anchor : Y;
    if (_) {
      _();
      const Ae = new Map(a.flatMap((lt, _t) => (lt.m ?? [lt]).map((jt) => [jt.id, _t]))), ot = O.filter((lt) => Ae.has(lt.id)).map((lt) => ({ ...lt, at: Ae.get(lt.id), by: Math.abs(Ae.get(lt.id) - lt.at) }));
      X = ot.reduce((lt, _t) => _t.by < lt.by ? _t : lt, ot[0]);
    }
    oe(M);
    const de = X && s.find((Ae) => Ae.to > X.at);
    de && window.scrollY > 0 ? (window.scrollTo(0, de.top + e.offsetTop - X.offset), Ve = { anchor: X, y: window.scrollY }) : Ve = null, it(!0), r.laid?.(), I() && j();
  }
  let G = null, tt = null;
  const bt = () => D && d !== null && Ot(_e(), window.innerHeight);
  function Et(_, T) {
    const O = _.rows.find((Y) => Y.to > T.at) ?? _.rows[_.rows.length - 1];
    return _.middle = T.at < 0 ? 0 : O.top + O.height / 2, _;
  }
  function Pt(_) {
    const T = -Nt(_), O = _n(_.rows, T, T + window.innerHeight) ?? [0, 0], { from: Y } = _.rows[O[0]], { to: X } = _.rows[O[1]];
    return (de) => tg(zt(de).rows, Y, X);
  }
  function zt(_) {
    let T = G.views.get(_);
    if (T) return T;
    T = _ === G.began ? { rows: s, packed: v } : { rows: [] }, T.packed ??= To(T.rows, a, 0, z, M, h, p, m, _);
    const O = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: _, items: a, width: z, look: h, whole: O.top + O.height + Ht }), G.views.set(_, Et(T, G.anchor)), T;
  }
  function Zt() {
    const _ = window.scrollY;
    if (!G && tt?.y === _) return tt.anchor;
    if (_ <= 0) return { at: -1, y: e.offsetTop };
    const T = (e.offsetTop + window.innerHeight) / 2, [O] = _n(s, _e() + T, _e() + T), Y = (de) => Math.abs(de.x + de.w / 2 - z / 2), { index: X } = Dr(s[O], a, z, h).reduce((de, Ae) => Y(Ae) < Y(de) ? Ae : de);
    return { at: X, y: s[O].top + s[O].height / 2 - _e() };
  }
  function nn(_) {
    const T = performance.now();
    if (!G) {
      const O = Zt(), Y = e.offsetTop;
      G = {
        began: g,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: g,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Jt)
      }, G.a = zt(g), clearTimeout(pt), clearTimeout(ye), cancelAnimationFrame(nt);
    }
    G.dragged = T - G.since < ei, G.since = T, w = _, g = Ka(_);
  }
  const Nt = (_) => $p({
    middle: _.middle,
    y: G.anchor.y,
    whole: _.whole,
    head: G.head,
    foot: M ? G.foot : 1 / 0,
    vh: window.innerHeight
  });
  function It(_) {
    const T = G.dragged && _ - G.since < ei;
    let O = T ? w : g;
    if (G.b && !T) {
      const { a: { size: Y }, b: { size: X } } = G;
      if (O > Math.min(Y, X) && O < Math.max(Y, X)) {
        const de = Pt(G.a);
        O = Bl(de(g), de(Y), de(X)) < 0.5 ? Y : X;
      }
    }
    for (Object.assign(G, Jp(G, O, Math.min(40, _ - G.then), T), { then: _ }); ; ) {
      if (!G.b) {
        const { size: X, a: de } = G;
        if (X === de.size) return 0;
        const Ae = X > de.size ? Math.max(X, O) : Math.min(X, O), ot = jl(de.size, Ae, T ? Pt(de) : null);
        if (ot === null) return 0;
        G.b = zt(ot);
      }
      const Y = Bl(G.size, G.a.size, G.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (G.a = G.b), G.b = null;
    }
  }
  function Jt() {
    const _ = performance.now(), T = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - G.y) > T) {
      G.anchor = Zt();
      for (const jt of G.views.values()) Et(jt, G.anchor);
      G.near = G.ahead = null;
    } else O !== G.y && (G.anchor = { ...G.anchor, y: G.anchor.y - (O - G.y) });
    G.y = O;
    const Y = It(_), { a: X } = G, de = G.b ?? X, Ae = [X, de].map(Nt), ot = (jt) => jt?.a === X && jt.b === de && jt.spans.every(([Pn, Pa], oa) => -Ae[oa] >= Pn && T - Ae[oa] <= Pa);
    ot(G.near) ? G.b && Le(T) : (G.near = ot(G.ahead) ? G.ahead : se(X, de, T), G.ahead = null, Ke());
    const { near: lt } = G, _t = O - G.head;
    e.classList.add("zooming"), d.glide(lt, Ae.map((jt, Pn) => jt + lt.down[Pn]), Y, { width: z, top: _t, vh: T }), Ft(Ae, Y, _t), !G.b && G.size === g && _ - G.since > Rg ? Nn() : G.frame = requestAnimationFrame(Jt);
  }
  function se(_, T, O) {
    const Y = O * 0.4, X = [_, T].map(Nt).map((ot) => [-ot - Y, O - ot + Y]), de = eg(_, T, X[0], X[1]), Ae = ct(T, 1, de);
    return _ !== T && Ae.push(...ct(_, 0, de)), { a: _, b: T, near: de, items: a, look: h, down: X.map(([ot]) => ot), spans: X, signs: Ae };
  }
  function Le(_) {
    if (G.ahead) return;
    const { a: T, b: O } = G, Y = O.size > T.size ? 1 / 0 : 0;
    let X = !1;
    const de = Pt(O), Ae = jl(O.size, Y, (ot) => G.views.has(ot) ? de(ot) : X ? Y : (X = !0, de(ot)));
    Ae !== null && !X && (G.ahead = se(O, zt(Ae), _));
  }
  function Ke() {
    for (const { el: _ } of G.signs) _.remove();
    G.signs = G.near.signs, e.append(...G.signs.map(({ el: _ }) => _));
  }
  function ct(_, T, O) {
    const Y = /* @__PURE__ */ new Map();
    for (const lt of O)
      (T ? lt.only >= 0 : lt.only < 0) && Y.set(lt.index, lt);
    const X = [];
    if (!Y.size) return X;
    const de = Math.max(...Y.keys()), Ae = Math.min(...Y.keys()), ot = _.rows.filter((lt) => lt.to > Ae && lt.from <= de);
    for (const lt of ot.flatMap((_t) => Zs(_t, a, z, h))) {
      const _t = Y.get(lt.at);
      if (!_t) continue;
      const jt = r.makeHead();
      jt.classList.add("adrift"), Oe(jt, lt);
      const Pn = T ? _t.b : _t.a;
      X.push({ el: jt, box: _t, right: lt.x - Pn.x, down: lt.top - Pn.top });
    }
    return X;
  }
  function Ft(_, T, O) {
    for (const { el: Y, box: X, right: de, down: Ae } of G.signs) {
      const ot = X.a.top + _[0], lt = X.a.x + (X.b.x - X.a.x) * T + de, _t = ot + (X.b.top + _[1] - ot) * T + Ae + O;
      Y.style.transform = "translate(" + lt.toFixed(2) + "px," + _t.toFixed(2) + "px)", X.only && (Y.style.opacity = Qp(X.only, T).toFixed(3));
    }
  }
  function Vt() {
    if (G) {
      cancelAnimationFrame(G.frame);
      for (const { el: _ } of G.signs) _.remove();
      G = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function Nn() {
    const { a: _, anchor: T } = G, O = Math.round(G.head - Nt(_));
    if (Vt(), _.rows !== s) {
      for (const [Y, X] of Array.from(l)) ae(Y, X);
      Be(), u.length = 0, s.length = 0;
      for (const Y of _.rows) {
        s.push(Y);
        for (const X of Zs(Y, a, z, h)) o.push(X);
      }
      v = _.packed, x = _.whole, oe(M);
    }
    if (Ve = null, !D) {
      J = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), Ze = J = window.scrollY, we = performance.now(), Se = 0, tt = { anchor: T, y: window.scrollY }, it(), r.laid?.(), I() && j();
  }
  function In() {
    G && (G.a = zt(g), Nn());
  }
  async function pr() {
    const _ = ++C;
    N = !0, K({ loading: !0 });
    const T = () => {
      if (!r.readAhead) return a.length;
      const de = _n(s, _e(), _e() + window.innerHeight * (1 + no));
      return de ? s[de[1]].to : 0;
    }, O = [];
    let Y = null, X = !1;
    try {
      do {
        const de = await r.fetchPage(Y);
        if (_ !== C) return;
        O.push(...de.photos), Y = de.next, re(de);
      } while (Y !== null && O.length < T());
      N = !1, S = Y, M = Y === null, st(() => {
        a.length = 0;
        for (const de of O) a.push(de);
      });
    } catch (de) {
      X = !0, _ === C && K({ error: String(de) });
    } finally {
      _ === C && (X && (N = !1), K({ loading: !1, count: a.length, exhausted: M, total: R, tiles: P, stacked: A }), X || ue());
    }
  }
  function Fr() {
    if (!D) return;
    const _ = e.clientWidth;
    _ === z || _ <= 0 || (z = _, st());
  }
  let ra = !1, ut = null, Yt = 0, Gt = null, Un = !1;
  function jr(_, T) {
    const O = e.getBoundingClientRect();
    return { x: _ - O.left, y: T - O.top };
  }
  function Ea(_) {
    Gt || (Gt = document.createElement("div"), Gt.className = "marquee", e.appendChild(Gt)), Gt.hidden = !1, Gt.style.width = _.right - _.left + "px", Gt.style.height = _.bottom - _.top + "px", Gt.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function gr() {
    if (!ut) return;
    const { x: _, y: T } = jr(ut.cx, ut.cy);
    if (!ut.live) {
      if (Math.abs(_ - ut.ax) < Ql && Math.abs(T - ut.ay) < Ql) return;
      ut.live = !0, r.sweepStart(ut.index === null ? null : a[ut.index], ut.index);
    }
    const O = {
      left: Math.min(ut.ax, _),
      right: Math.max(ut.ax, _),
      top: Math.min(ut.ay, T),
      bottom: Math.max(ut.ay, T)
    };
    Ea(O), r.sweepMove(Js(s, a, z, O, h).map((Y) => a[Y]));
  }
  function Rn(_) {
    if (In(), Un = !1, !ra || _.button !== 0 || _.shiftKey) return;
    const { x: T, y: O } = jr(_.clientX, _.clientY), X = Js(s, a, z, { left: T, top: O, right: T, bottom: O }, h);
    ut = {
      ax: T,
      ay: O,
      cx: _.clientX,
      cy: _.clientY,
      index: X.length ? X[0] : null,
      live: !1
    }, window.addEventListener("pointermove", vn), window.addEventListener("pointerup", pn), window.addEventListener("pointercancel", pn);
  }
  function vn(_) {
    ut && (ut.cx = _.clientX, ut.cy = _.clientY, !Yt && (Yt = requestAnimationFrame(() => {
      Yt = 0, gr();
    })));
  }
  function pn(_) {
    if (!ut) return;
    window.removeEventListener("pointermove", vn), window.removeEventListener("pointerup", pn), window.removeEventListener("pointercancel", pn), cancelAnimationFrame(Yt), Yt = 0, ut.cx = _.clientX, ut.cy = _.clientY, gr();
    const T = ut.live;
    ut = null, Gt && (Gt.hidden = !0), T && (Un = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Rn);
  function Ma(_) {
    const T = _.target.closest(".tile");
    if (T || !d) return T;
    const { x: O, y: Y } = jr(_.clientX, _.clientY), [X] = Js(s, a, z, { left: O, top: Y, right: O, bottom: Y }, h);
    return X === void 0 ? null : (it(!0), l.get(X) ?? null);
  }
  function aa(_) {
    if (Un) {
      Un = !1;
      return;
    }
    const T = _.target.closest(".day");
    if (T) {
      r.head(o[Number(T.dataset.head)], _);
      return;
    }
    const O = Ma(_);
    if (!O || !e.contains(O)) return;
    const Y = Number(O.dataset.index), X = a[Y];
    X && r.activate && r.activate(X, _, O, Y);
  }
  e.addEventListener("click", aa);
  function Ta(_) {
    const T = Xn.get(_.target.closest(".tile"));
    for (const O of T?.cards ?? []) O.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Ta);
  function sa(_) {
    const T = r.menu && Ma(_);
    if (!T) return;
    const O = Number(T.dataset.index);
    a[O] && r.menu(a[O], _, T, O);
  }
  e.addEventListener("contextmenu", sa), window.addEventListener("scroll", at, { passive: !0 });
  let Aa = 0;
  const $a = new ResizeObserver(() => {
    clearTimeout(Aa), Aa = setTimeout(Fr, 100);
  });
  $a.observe(e);
  const es = new IntersectionObserver(
    (_) => {
      D && _.some((T) => T.isIntersecting) && j();
    },
    { rootMargin: "0px 0px " + Xl + "px 0px" }
  );
  es.observe(t);
  let ts = 3, Ra = 0;
  function ns() {
    !r.readAhead || ts-- <= 0 || (d = _g(e, {
      next: (_) => D ? Ie(_) : [],
      colour: We,
      arrived: () => {
        d.freshen() && it();
      },
      idle: ze,
      lost: () => {
        d = null, Vt(), st(), ue(), Ra = setTimeout(() => {
          ns(), ue();
        }, Sg);
      }
    }));
  }
  return z = e.clientWidth, j(), ns(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, T = !1) {
      C++, Vt(), p = _, m = T, N = !1;
      for (const [O, Y] of Array.from(l)) ae(O, Y);
      a.length = 0, s.length = 0, Be(), u.length = 0, v = 0, x = 0, Ve = tt = null, S = null, R = null, P = null, A = null, M = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), it(), j();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const T = typeof _ == "number" ? _ : null;
      T !== R && (R = T, ie(), K({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, T] of Ce) r.fillHead(T, o[_], Ue(o[_].at));
      if (r.fill)
        for (const [_, T] of l) r.fill(T, a[_]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, T = w, O = p, Y = m) {
      const X = _ === h && O === p && Y === m;
      if (!(X && T === w)) {
        if (X && (G || bt())) {
          nn(T);
          return;
        }
        h = _, w = T, g = Ka(T), p = O, m = Y, z = e.clientWidth, st(), ue();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== D && (D = _, In(), clearTimeout(ye), _ && (window.scrollTo(0, J), Fr(), it(!0), xe ? this.refresh() : I() ? j() : ue()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return xe = !D, xe ? Promise.resolve() : (De = pr(), De);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const T = (Y) => Y.id === _ || Y.m?.some((X) => X.id === _);
      let O = 0;
      for (; ; ) {
        for (; O < a.length; O++) if (T(a[O])) return O;
        if (M) return -1;
        const Y = a.length;
        if (await j(), a.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      G && (In(), it(!0));
      const T = l.get(_);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Ag));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (In(); _ >= v && !M; ) {
        const X = v;
        if (await j(), v === X) break;
      }
      const T = s.find((X) => X.to > _);
      if (!T) return null;
      const O = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + T.top - O)), it(!0);
      const Y = l.get(_);
      return Y ? { item: a[_], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: In,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      ra = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const T = C, O = tr(a, _, p);
      let Y = _;
      for (; Y > 0 && tr(a, Y - 1, p) === O; ) Y--;
      for (; ; ) {
        const X = Ue(Y), de = a.length;
        if (M || Y + X.length < de - Ds) return { from: Y, day: O, items: X };
        if (await j(), T !== C || a.length === de) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, T) {
      return a.slice(Math.min(_, T), Math.max(_, T) + 1);
    },
    destroy() {
      C++, D = !1, e.removeEventListener("click", aa), e.removeEventListener("pointerover", Ta), e.removeEventListener("contextmenu", sa), clearTimeout(ye), e.removeEventListener("pointerdown", Rn), window.removeEventListener("pointermove", vn), window.removeEventListener("pointerup", pn), window.removeEventListener("pointercancel", pn), window.removeEventListener("scroll", at), $a.disconnect(), es.disconnect(), clearTimeout(Aa), clearTimeout(pt), clearTimeout(Ra), cancelAnimationFrame(nt), cancelAnimationFrame(q), Vt(), d?.destroy(), cancelAnimationFrame(Yt), Gt?.remove();
    }
  };
}
var Og = /* @__PURE__ */ L('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function ti(e, t) {
  xt(t, !0);
  let r = ce(t, "key", 3, ""), a = ce(t, "total", 3, null), s = ce(t, "triage", 3, !1), o = ce(t, "look", 3, "plain"), l = ce(t, "tall", 3, rr), c = ce(t, "active", 3, !0), i = ce(t, "dated", 3, null), u = ce(t, "dates", 3, "above"), d = ce(t, "excludedDirs", 19, () => []), v = ce(t, "selecting", 3, !1), h = ce(t, "selectedKeys", 19, () => []), p = ce(t, "onActivate", 3, () => {
  }), m = ce(t, "onMenu", 3, null), w = ce(t, "onDay", 3, () => {
  }), g = ce(t, "onOverride", 3, async () => null), x = ce(t, "onExcludeFolder", 3, () => {
  }), S = ce(t, "onState", 3, () => {
  }), R = ce(t, "onSweepStart", 3, () => {
  }), P = ce(t, "onSweepMove", 3, () => {
  }), A = ce(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), z = /* @__PURE__ */ $(null), C = null, q = "";
  const K = /* @__PURE__ */ B(() => new Set(h())), D = { null: "exclude", exclude: "include", include: "clear" };
  function J(j) {
    const re = j.toLowerCase().startsWith(ya.toLowerCase()) ? j.slice(ya.length + 1) : j;
    return re.length > 64 ? "…" + re.slice(-64) : re;
  }
  function Z(j) {
    const re = document.createElement("div");
    re.className = "tile-path", j.appendChild(re);
    const ve = document.createElement("button");
    ve.className = "chip", ve.type = "button", j.appendChild(ve);
    const Ne = document.createElement("button");
    Ne.className = "dirchip", Ne.type = "button", Ne.textContent = "Exclude folder", j.appendChild(Ne);
  }
  function xe(j, re) {
    const ve = j.querySelector(".tile-path");
    ve && (ve.textContent = re.p ? J(re.p) : "");
    const Ne = j.querySelector(".dirchip");
    if (Ne) {
      const be = cc(re.p ?? ""), Me = be !== "" && Uo(d(), be);
      Ne.hidden = be === "", Ne.disabled = Me, Ne.dataset.state = Me ? "exclude" : "none", Ne.title = Me ? `Already excluded: ${be}` : `Exclude everything in ${be}, subfolders too`;
    }
    const V = j.querySelector(".chip");
    V && (V.dataset.state = re.o || "none", V.textContent = re.o === "exclude" ? "Excluded" : re.o === "include" ? "Kept" : "Exclude this file", V.title = re.o === "exclude" ? "You excluded this file. Click to keep it" : re.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ B(() => u() === "off" ? null : i()), ge = /* @__PURE__ */ B(() => u() === "beside"), ie = jp();
  let _e = !0, pe = !1;
  function ae() {
    if (_e && n(M).clientWidth > 0) {
      const j = Ka(l());
      ie.update(C.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), pe, n(oe), n(ge), j), _e = !1;
    }
    return ie;
  }
  const Ee = (j) => c() ? ae().dayAt(j) : void 0;
  let W = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function he() {
    _e = !0, n(oe) && requestIdleCallback(() => {
      n(M) && n(oe) && y(W, ae() && pe ? ie.months() : []);
    });
  }
  let Re = null;
  function le(j) {
    const re = j.target.closest(".tile");
    if (!re || j.ctrlKey || j.altKey || j.metaKey) return;
    const ve = Number(re.dataset.index);
    if (j.key === "Tab" && j.shiftKey) {
      n(z).tabIndex = -1, setTimeout(() => n(z).tabIndex = 0);
      return;
    }
    if (j.key === "Enter" || j.key === " " && v()) {
      j.preventDefault(), j.repeat || p()(C.at(ve).item, re, ve, j.shiftKey);
      return;
    }
    const Ne = ae().step(ve, j.key, window.innerHeight - n(M).offsetTop, Re);
    Ne && (j.preventDefault(), Re = Ne.goal, Ne.at !== ve && ye(Ne.at));
  }
  async function ye(j) {
    qe(j), C.at(j).tile || await C.walkTo(j), C.focus(j);
  }
  function qe(j) {
    const { top: re, height: ve, lead: Ne } = ie.rowOf(j), V = re - Ne, be = ve + Ne, Me = v() ? 78 : 14, Te = V + be + n(M).offsetTop + Me - window.innerHeight;
    window.scrollY > V ? window.scrollTo(0, V) : window.scrollY < Te && window.scrollTo(0, Te);
  }
  function Ze() {
    C.finishZoom();
    const j = ae().firstBelow(window.scrollY);
    j >= 0 && ye(j);
  }
  function we(j) {
    const re = j.target.closest(".tile"), ve = re && C.at(Number(re.dataset.index)).item;
    if (!ve) return;
    const Ne = ve.d ? Cr(ve.d) : "No date";
    re.setAttribute("role", "button"), re.setAttribute("aria-label", ve.n > 1 ? `${Ne}, stack of ${ve.n}` : Ne);
  }
  function Se() {
    n(z).tabIndex = 0, n(z).addEventListener("focus", Ze), n(M).addEventListener("keydown", le), n(M).addEventListener("pointerdown", () => Re = null), n(M).addEventListener("focusin", we);
  }
  function Q(j) {
    const re = document.createElement("span");
    re.className = "tick", j.appendChild(re);
  }
  function Pe(j, re) {
    j.dataset.selected = n(K).has(As(re)) ? "on" : "off";
  }
  function We() {
    const j = document.createElement("div");
    j.className = "day", j.setAttribute("role", "heading"), j.setAttribute("aria-level", "2");
    const re = document.createElement("button");
    re.type = "button", re.className = "day-name", re.tabIndex = -1;
    const ve = document.createElement("button");
    return ve.type = "button", ve.className = "day-all", ve.tabIndex = -1, j.append(re, ve), j;
  }
  function rt(j, re, ve, Ne) {
    const V = Ad(re, ve);
    j.replaceChildren(...["date", "weekday", "month", "year"].map((be) => {
      const Me = document.createElement("span");
      return Me.className = be, Me.textContent = V[be], Me;
    })), j.classList.toggle("first", ve), j.classList.toggle("leads", Ne);
  }
  function Ge(j, { day: re, month: ve, w: Ne, beside: V, leads: be }, Me) {
    j.classList.toggle("beside", V === !0);
    const [Te, Ie] = j.children;
    V ? rt(Te, re, ve, be) : Te.replaceChildren(...Rd(re, ve, Ne).flatMap(([Ve, st], G) => {
      const tt = document.createElement("strong");
      return tt.textContent = Ve, [G ? " · " : "", tt, st && " " + st];
    }));
    const je = re ? Cr(re) : "No date";
    Te.title = v() || !re ? "" : `See only ${je}`;
    const et = v() ? Me.filter((Ve) => n(K).has(As(Ve))).length : 0, at = et ? et === Me.length ? "all" : "some" : "none";
    Ie.dataset.state = at, Ie.title = at === "all" ? "Deselect the whole day" : "Select the whole day", Ie.setAttribute("aria-label", `Select the whole day, ${je}`), Ie.setAttribute("aria-pressed", at === "some" ? "mixed" : String(at === "all"));
  }
  An(() => (C = Lg(n(M), n(N), {
    fetchPage: (j) => t.fetchPage(j),
    thumbHash: rc,
    average: wf,
    readAhead: !s(),
    extend: s() ? Z : Q,
    fill: s() ? xe : Pe,
    look: $t(() => o()),
    tall: $t(() => l()),
    order: $t(() => n(oe)),
    beside: $t(() => n(ge)),
    makeHead: We,
    fillHead: Ge,
    head: ({ day: j, at: re }, ve) => {
      ve.target.closest(".day-all, .day-name") && w()(j, re);
    },
    laid: he,
    menu: m() ? (j, re, ve, Ne) => {
      re.preventDefault(), m()(j, ve, Ne, re.clientX, re.clientY);
    } : null,
    onState: (j) => {
      pe = j.exhausted ?? pe, he(), S()(j);
    },
    sweepStart: (j, re) => R()(j, re),
    sweepMove: (j) => P()(j),
    sweepEnd: () => A()(),
    activate: async (j, re, ve, Ne) => {
      if (re.target.closest(".dirchip")) {
        x()(j);
        return;
      }
      if (!re.target.closest(".chip")) {
        p()(j, ve, Ne, re.shiftKey);
        return;
      }
      const V = D[j.o ?? "null"];
      j.o = await g()(j, V), xe(ve, j);
    }
  }), q = r(), C.setSweeping(v()), C.setActive(c()), s() || Se(), () => C?.destroy())), Mt(() => {
    C?.setSweeping(v());
  }), Mt(() => {
    const j = r(), re = a(), ve = c(), Ne = o(), V = l(), be = n(oe), Me = n(ge);
    C && (C.setActive(ve), ve && (_e = !0, j !== q ? (q = j, y(W, []), C.setLook(Ne, V), C.reset(be, Me)) : C.setLook(Ne, V, be, Me), re !== null && C.setTotal(re)));
  });
  function Ce() {
    C?.finishZoom();
  }
  function He(j) {
    return C?.walkTo(j);
  }
  function Je() {
    return C?.refresh();
  }
  function me(j) {
    return C?.at(j);
  }
  function Oe(j) {
    C?.focus(j);
  }
  async function Be(j) {
    return await C?.indexOf(j) ?? -1;
  }
  function Ue(j) {
    C?.flash(j);
  }
  function Xe(j, re) {
    return C?.itemsBetween(j, re) ?? [];
  }
  async function Ye(j) {
    return await C?.dayAround(j) ?? { from: j, day: null, items: [] };
  }
  let nt = "";
  Mt(() => {
    const j = d().join(`
`);
    !C || j === nt || (nt = j, C.refill());
  });
  let pt = null, mt = !1;
  Mt(() => {
    const j = h(), re = v();
    !C || j === pt && re === mt || (pt = j, mt = re, C.refill());
  });
  var At = {
    finishZoom: Ce,
    walkTo: He,
    refresh: Je,
    tileAt: me,
    focusTile: Oe,
    indexOf: Be,
    flash: Ue,
    itemsBetween: Xe,
    dayAround: Ye
  }, it = Og();
  Lt("resize", dn, () => _e = !0);
  var Ot = $e(it);
  {
    var I = (j) => {
      {
        let re = /* @__PURE__ */ B(() => !c());
        Up(j, {
          dayAt: Ee,
          get months() {
            return n(W);
          },
          get hidden() {
            return n(re);
          }
        });
      }
    };
    te(Ot, (j) => {
      n(oe) && j(I);
    });
  }
  var U = b(Ot, 2);
  Tn(U, (j) => y(z, j), () => n(z));
  var ue = b(U, 2);
  let ze;
  var De = f(ue);
  return Tn(De, (j) => y(N, j), () => n(N)), Tn(ue, (j) => y(M, j), () => n(M)), H(() => {
    fe(U, "hidden", !c()), ze = Fe(ue, 1, "canvas", null, ze, { selecting: v(), framed: o() === "framed" }), fe(ue, "hidden", !c());
  }), k(e, it), kt(At);
}
var zg = /* @__PURE__ */ L('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ng = /* @__PURE__ */ L('<th class="num svelte-1v3p82v"> </th>'), Ig = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Dg = /* @__PURE__ */ L('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Fg = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), jg = /* @__PURE__ */ L('<button type="button" class="pick svelte-1v3p82v"> </button>'), Bg = /* @__PURE__ */ L('<td class="num svelte-1v3p82v"> </td>'), qg = /* @__PURE__ */ L('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Hg = /* @__PURE__ */ L('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Yg(e, t) {
  xt(t, !0);
  let r = ce(t, "rows", 19, () => []), a = ce(t, "rules", 19, () => []), s = ce(t, "root", 3, null), o = ce(t, "picked", 3, null), l = ce(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function i(m) {
    const w = t.screen.id === 0 && a().find((g) => g.predicate === m.key)?.term;
    return w ? Es(w) : t.screen.label ? t.screen.label(m) : m.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(r().map((m) => [
    m.key,
    t.screen.rule === !1 ? null : uc(a(), t.screen.toRule(m, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = er(), h = $e(v);
  {
    var p = (m) => {
      var w = Hg(), g = f(w), x = f(g), S = f(x);
      {
        var R = (C) => {
          var q = zg();
          k(C, q);
        };
        te(S, (C) => {
          n(c) && C(R);
        });
      }
      var P = b(S), A = f(P), M = b(P, 3);
      {
        var N = (C) => {
          var q = Ng(), K = f(q);
          H(() => F(K, t.screen.heading[1])), k(C, q);
        };
        te(M, (C) => {
          t.screen.heading[1] && C(N);
        });
      }
      var z = b(g);
      vt(z, 21, r, Zn, (C, q, K) => {
        const D = /* @__PURE__ */ B(() => n(u).get(n(q).key));
        var J = qg();
        let Z;
        var xe = f(J);
        {
          var oe = (we) => {
            const Se = /* @__PURE__ */ B(() => l().has(n(q).key));
            var Q = Dg(), Pe = f(Q);
            let We;
            var rt = f(Pe);
            {
              var Ge = (Ce) => {
                var He = Ig();
                k(Ce, He);
              };
              te(rt, (Ce) => {
                n(Se) && Ce(Ge);
              });
            }
            H(
              (Ce) => {
                We = Fe(Pe, 1, "check svelte-1v3p82v", null, We, { on: n(Se) }), fe(Pe, "aria-checked", n(Se)), fe(Pe, "aria-label", `Tick ${Ce ?? ""}`);
              },
              [() => i(n(q))]
            ), ee("click", Pe, (Ce) => {
              Ce.stopPropagation(), t.oncheck(n(q), K, Ce.shiftKey);
            }), k(we, Q);
          };
          te(xe, (we) => {
            n(c) && we(oe);
          });
        }
        var ge = b(xe), ie = f(ge), _e = f(ie);
        {
          var pe = (we) => {
            var Se = Fg(), Q = f(Se);
            H(() => {
              fe(Se, "aria-label", d[n(D)]), fe(Q, "d", n(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(we, Se);
          };
          te(_e, (we) => {
            n(D) && we(pe);
          });
        }
        var ae = b(ie, 2);
        {
          var Ee = (we) => {
            var Se = jg(), Q = f(Se);
            H(
              (Pe) => {
                fe(Se, "aria-pressed", o() === n(q).key), F(Q, Pe);
              },
              [() => i(n(q))]
            ), k(we, Se);
          }, W = (we) => {
            var Se = sn();
            H((Q) => F(Se, Q), [() => i(n(q))]), k(we, Se);
          };
          te(ae, (we) => {
            t.screen.sheet !== !1 ? we(Ee) : we(W, -1);
          });
        }
        var he = b(ge), Re = f(he), le = b(he), ye = f(le), qe = b(le);
        {
          var Ze = (we) => {
            var Se = Bg(), Q = f(Se);
            H(() => F(Q, n(q).detail ?? "")), k(we, Se);
          };
          te(qe, (we) => {
            t.screen.heading[1] && we(Ze);
          });
        }
        H(
          (we, Se) => {
            Z = Fe(J, 1, "svelte-1v3p82v", null, Z, {
              picked: o() === n(q).key,
              clickable: t.screen.sheet !== !1
            }), Fe(ie, 1, `mark ${n(D) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(ie, "title", d[n(D)] ?? ""), F(Re, we), F(ye, Se);
          },
          [() => ft(n(q).paths), () => On(n(q).bytes)]
        ), ee("click", J, () => t.onpick(n(q))), k(C, J);
      }), H(() => F(A, t.screen.heading[0] ?? "")), k(m, w);
    };
    te(h, (m) => {
      r().length && m(p);
    });
  }
  k(e, v), kt();
}
Rt(["click"]);
var Kg = /* @__PURE__ */ zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ug = /* @__PURE__ */ L('<button class="menu svelte-1q6vvua"> </button>'), Wg = /* @__PURE__ */ L('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Gg = /* @__PURE__ */ L('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ni(e, t) {
  xt(t, !0);
  let r = ce(t, "error", 3, !1), a = ce(t, "action", 3, null), s = ce(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function c() {
    clearTimeout(l);
  }
  function i() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  An(() => (i(), c));
  var u = Gg();
  let d;
  var v = f(u);
  {
    var h = (R) => {
      var P = Kg();
      k(R, P);
    };
    te(v, (R) => {
      r() && R(h);
    });
  }
  var p = b(v, 2), m = f(p), w = b(p, 2);
  {
    var g = (R) => {
      var P = Ug(), A = f(P);
      H(() => F(A, a().label)), ee("click", P, () => {
        a().run(), s()();
      }), k(R, P);
    };
    te(w, (R) => {
      a() && R(g);
    });
  }
  var x = b(w, 2);
  {
    var S = (R) => {
      var P = Wg();
      ee("click", P, () => s()()), k(R, P);
    };
    te(x, (R) => {
      r() && R(S);
    });
  }
  on(u, (R) => cn?.(R)), H(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), F(m, t.text);
  }), Lt("pointerenter", u, c), Lt("pointerleave", u, i), ee("focusin", u, c), ee("focusout", u, i), Nr(1, u, () => Ss, () => ({ duration: 180 })), Nr(2, u, () => Ss, () => ({ duration: 120 })), k(e, u), kt();
}
Rt(["focusin", "focusout", "click"]);
var Xg = /* @__PURE__ */ zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Vg = /* @__PURE__ */ L('<button class="twisty svelte-pucy57"><!></button>'), Zg = /* @__PURE__ */ L('<span class="twisty svelte-pucy57"></span>'), Jg = /* @__PURE__ */ L('<span class="name root svelte-pucy57"> </span>'), Qg = /* @__PURE__ */ L('<button class="name svelte-pucy57"> </button>'), $g = /* @__PURE__ */ L('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), e1 = /* @__PURE__ */ L('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), t1 = /* @__PURE__ */ L('<div class="note svelte-pucy57"> </div>'), n1 = /* @__PURE__ */ L('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), r1 = /* @__PURE__ */ L('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), a1 = /* @__PURE__ */ L('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function s1(e, t) {
  xt(t, !0);
  let r = ce(t, "version", 3, 0), a = ce(t, "excludedDirs", 19, () => []), s = ce(t, "picked", 3, null), o = ce(t, "busy", 3, !1), l = /* @__PURE__ */ $(St(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ $(St(/* @__PURE__ */ new Set())), i = /* @__PURE__ */ $(St(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(St(/* @__PURE__ */ new Set()));
  async function d(x) {
    y(i, new Set(n(i)).add(x), !0);
    const S = await t.onload(x), R = new Map(n(l)), P = new Set(n(u));
    S ? (R.set(x, S), P.delete(x)) : P.add(x), y(l, R, !0), y(u, P, !0), y(i, new Set([...n(i)].filter((A) => A !== x)), !0);
  }
  function v(x) {
    if (n(c).has(x)) {
      y(c, new Set([...n(c)].filter((S) => S !== x)), !0);
      return;
    }
    y(c, new Set(n(c)).add(x), !0), n(l).has(x) || d(x);
  }
  let h = -1;
  Mt(() => {
    const x = r();
    if (x !== h) {
      h = x, n(c).has(t.root) || y(c, new Set(n(c)).add(t.root), !0);
      for (const S of n(c)) d(S);
    }
  });
  const p = /* @__PURE__ */ B(() => {
    const x = [], S = (M, N, z, C, q, K) => {
      const D = n(l).get(M), J = n(c).has(M);
      if (x.push({
        key: M,
        name: N,
        depth: z,
        paths: C,
        bytes: q,
        deeper: K,
        expanded: J,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(i).has(M),
        failed: n(u).has(M),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Uo(a(), M)
      }), !(!J || !D))
        for (const Z of D.children)
          S(Z.path, Z.name, z + 1, Z.paths, Z.bytes, Z.deeper);
    }, R = n(l).get(t.root), P = R ? R.children.reduce((M, N) => M + N.paths, 0) + R.here.paths : 0, A = R ? R.children.reduce((M, N) => M + N.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, P, A, !0), x;
  }), m = 8;
  var w = a1(), g = b(f(w), 2);
  vt(g, 17, () => n(p), (x) => x.key, (x, S) => {
    var R = r1(), P = $e(R);
    let A;
    var M = f(P);
    let N;
    var z = b(M, 2);
    {
      var C = (le) => {
        var ye = Vg(), qe = f(ye);
        {
          var Ze = (Se) => {
            var Q = sn("…");
            k(Se, Q);
          }, we = (Se) => {
            var Q = Xg(), Pe = f(Q);
            H(() => fe(Pe, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Se, Q);
          };
          te(qe, (Se) => {
            n(S).loading ? Se(Ze) : Se(we, -1);
          });
        }
        H(() => {
          fe(ye, "aria-expanded", n(S).expanded), fe(ye, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), fe(ye, "title", n(S).expanded ? "Close" : "Open");
        }), ee("click", ye, () => v(n(S).key)), k(le, ye);
      }, q = (le) => {
        var ye = Zg();
        k(le, ye);
      };
      te(z, (le) => {
        n(S).deeper ? le(C) : le(q, -1);
      });
    }
    var K = b(z, 2);
    {
      var D = (le) => {
        var ye = Jg(), qe = f(ye);
        H(() => F(qe, n(S).key)), k(le, ye);
      }, J = (le) => {
        var ye = Qg(), qe = f(ye);
        H(() => {
          fe(ye, "title", `Show the kept files in ${n(S).key ?? ""}`), F(qe, n(S).name);
        }), ee("click", ye, () => t.onpick(n(S))), k(le, ye);
      };
      te(K, (le) => {
        n(S).depth === 0 ? le(D) : le(J, -1);
      });
    }
    var Z = b(K, 2), xe = f(Z), oe = b(Z, 2), ge = f(oe), ie = b(oe, 2), _e = f(ie);
    {
      var pe = (le) => {
        var ye = $g();
        H(() => {
          ye.disabled = o() || n(S).excluded, fe(ye, "aria-label", `Exclude ${n(S).name ?? ""}`), fe(ye, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), ee("click", ye, () => t.onexclude(n(S))), k(le, ye);
      };
      te(_e, (le) => {
        n(S).depth > 0 && le(pe);
      });
    }
    var ae = b(P, 2);
    {
      var Ee = (le) => {
        var ye = e1();
        let qe;
        H((Ze) => qe = Tt(ye, "", qe, Ze), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, m) * 11 + 24}px`
          })
        ]), k(le, ye);
      }, W = (le) => {
        var ye = t1();
        let qe;
        var Ze = f(ye);
        H(
          (we, Se, Q) => {
            qe = Tt(ye, "", qe, we), F(Ze, `${Se ?? ""} files directly inside · ${Q ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, m) * 11 + 24}px`
            }),
            () => ft(n(S).here.paths),
            () => On(n(S).here.bytes)
          ]
        ), k(le, ye);
      };
      te(ae, (le) => {
        n(S).expanded && n(S).failed ? le(Ee) : n(S).expanded && n(S).here && n(S).here.paths > 0 && le(W, 1);
      });
    }
    var he = b(ae, 2);
    {
      var Re = (le) => {
        var ye = n1();
        let qe;
        H((Ze) => qe = Tt(ye, "", qe, Ze), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, m) * 11 + 24}px`
          })
        ]), k(le, ye);
      };
      te(he, (le) => {
        n(S).truncated && le(Re);
      });
    }
    H(
      (le, ye, qe) => {
        A = Fe(P, 1, "row svelte-pucy57", null, A, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), N = Tt(M, "", N, le), F(xe, ye), F(ge, qe);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, m) * 11}px` }),
        () => ft(n(S).paths),
        () => On(n(S).bytes)
      ]
    ), k(x, R);
  }), k(e, w), kt();
}
Rt(["click"]);
var o1 = /* @__PURE__ */ L('<button title="Back to its default">↺</button>'), l1 = /* @__PURE__ */ L('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), i1 = /* @__PURE__ */ L('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), c1 = /* @__PURE__ */ L('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), u1 = /* @__PURE__ */ L('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), d1 = /* @__PURE__ */ L('<li><code class="svelte-1hh0fwb"> </code> </li>'), f1 = /* @__PURE__ */ L(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), h1 = /* @__PURE__ */ L('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function v1(e, t) {
  xt(t, !0);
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
  let c = /* @__PURE__ */ $(St(Id())), i = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(St(oc())), v = /* @__PURE__ */ $(St(window.innerWidth));
  const h = (D) => n(d) === "light" ? D.light : D.dark, p = (D) => D in Kr ? Kr : xr, m = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, w = /* @__PURE__ */ B(() => JSON.stringify(n(c), null, 2));
  An(() => {
    const D = localStorage.getItem(r);
    if (D)
      try {
        y(c, Ks(JSON.parse(D)), !0);
        return;
      } catch {
      }
    Yo();
  });
  function g(D) {
    y(c, Ks({ ...n(c), ...D }), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function x(D) {
    y(c, Ks(D), !0), localStorage.setItem(r, JSON.stringify(n(c))), y(u, !1);
  }
  function S(D) {
    g({ [D]: p(D)[D] });
  }
  function R() {
    y(d, lc(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(w)), y(u, !0);
  }
  var A = h1();
  let M;
  var N = f(A), z = b(f(N), 4), C = f(z), q = b(N, 2);
  {
    var K = (D) => {
      var J = f1();
      {
        const We = (Ge, Ce = qt, He = qt, Je = qt) => {
          var me = o1();
          let Oe;
          H(() => {
            Oe = Fe(me, 1, "undo svelte-1hh0fwb", null, Oe, { idle: !He() }), fe(me, "aria-label", `Reset ${Ce() ?? ""}`);
          }), ee("click", me, function(...Be) {
            Je()?.apply(this, Be);
          }), k(Ge, me);
        };
        var Z = b(f(J), 2);
        vt(Z, 17, () => a, Zn, (Ge, Ce) => {
          var He = i1(), Je = f(He), me = f(Je), Oe = b(Je, 2), Be = f(Oe), Ue = b(Oe, 2);
          vt(Ue, 17, () => n(Ce).rows, Zn, (Xe, Ye) => {
            var nt = /* @__PURE__ */ B(() => Xr(n(Ye), 5));
            let pt = () => n(nt)[0], mt = () => n(nt)[1], At = () => n(nt)[2], it = () => n(nt)[3], Ot = () => n(nt)[4];
            const I = /* @__PURE__ */ B(() => n(c)[pt()] !== p(pt())[pt()]), U = /* @__PURE__ */ B(() => typeof it() == "function" ? it()(n(v)) : it());
            var ue = l1();
            let ze;
            var De = f(ue), j = f(De), re = b(De, 2), ve = b(re, 2), Ne = b(ve, 2);
            We(Ne, mt, () => n(I), () => () => S(pt())), H(() => {
              ze = Fe(ue, 1, "row svelte-1hh0fwb", null, ze, { moved: n(I) }), F(j, mt()), fe(re, "min", At()), fe(re, "max", n(U)), fe(re, "step", Ot()), fe(re, "aria-label", mt()), Yr(re, n(c)[pt()]), fe(ve, "min", At()), fe(ve, "max", n(U)), fe(ve, "step", Ot()), fe(ve, "aria-label", `${mt() ?? ""} value`), Yr(ve, n(c)[pt()]);
            }), ee("input", re, (V) => g({ [pt()]: Number(V.currentTarget.value) })), ee("input", ve, (V) => g({ [pt()]: Number(V.currentTarget.value) })), k(Xe, ue);
          }), H(() => {
            F(me, n(Ce).title), F(Be, n(Ce).note);
          }), k(Ge, He);
        });
        var xe = b(Z, 2), oe = f(xe), ge = b(xe, 2), ie = f(ge), _e = b(ge, 2);
        vt(_e, 17, () => Nd, Zn, (Ge, Ce) => {
          const He = /* @__PURE__ */ B(() => h(n(Ce))), Je = /* @__PURE__ */ B(() => n(c)[n(He)]), me = /* @__PURE__ */ B(() => n(Ce).base[n(He)]);
          var Oe = u1(), Be = f(Oe), Ue = f(Be), Xe = b(Ue), Ye = f(Xe), nt = b(Be, 2), pt = f(nt), mt = b(nt, 2);
          vt(mt, 17, () => o, Zn, (I, U) => {
            var ue = /* @__PURE__ */ B(() => Xr(n(U), 3));
            let ze = () => n(ue)[0], De = () => n(ue)[1], j = () => n(ue)[2];
            const re = /* @__PURE__ */ B(() => n(Je)[ze()] !== n(me)[ze()]);
            var ve = c1();
            let Ne;
            var V = f(ve), be = f(V), Me = b(V, 2), Te = b(Me, 2), Ie = b(Te, 2);
            We(Ie, De, () => n(re), () => () => g({
              [n(He)]: { ...n(Je), [ze()]: n(me)[ze()] }
            })), H(() => {
              Ne = Fe(ve, 1, "row svelte-1hh0fwb", null, Ne, { moved: n(re) }), F(be, De()), fe(Me, "max", j()), fe(Me, "step", j() === 1 ? 0.01 : 1), fe(Me, "aria-label", `${n(d) ?? ""} ${s[n(Ce).dark].title ?? ""} ${De() ?? ""}`), Yr(Me, n(Je)[ze()]), fe(Te, "max", j()), fe(Te, "step", j() === 1 ? 0.01 : 1), fe(Te, "aria-label", `${n(d) ?? ""} ${s[n(Ce).dark].title ?? ""} ${De() ?? ""} value`), Yr(Te, n(Je)[ze()]);
            }), ee("input", Me, (je) => g({
              [n(He)]: {
                ...n(Je),
                [ze()]: Number(je.currentTarget.value)
              }
            })), ee("input", Te, (je) => g({
              [n(He)]: {
                ...n(Je),
                [ze()]: Number(je.currentTarget.value)
              }
            })), k(I, ve);
          });
          var At = b(mt, 2);
          let it;
          var Ot = f(At);
          H(
            (I, U) => {
              F(Ue, `${s[n(Ce).dark].title ?? ""} `), F(Ye, n(d)), F(pt, s[n(Ce).dark].note), it = Tt(At, "", it, I), F(Ot, U);
            },
            [
              () => ({ background: m(n(Je)) }),
              () => m(n(Je))
            ]
          ), k(Ge, Oe);
        });
        var pe = b(_e, 2), ae = b(f(pe), 4);
        let rt;
        var Ee = f(ae), W = f(Ee), he = b(Ee, 2);
        We(he, () => "Blur at the edge", () => n(c).blurEdge !== Kr.blurEdge, () => () => S("blurEdge"));
        var Re = b(pe, 2), le = b(f(Re), 4);
        vt(le, 21, () => l, Zn, (Ge, Ce) => {
          var He = /* @__PURE__ */ B(() => Xr(n(Ce), 2));
          let Je = () => n(He)[0], me = () => n(He)[1];
          var Oe = d1(), Be = f(Oe), Ue = f(Be), Xe = b(Be);
          H(() => {
            F(Ue, Je()), F(Xe, ` — ${me() ?? ""}`);
          }), k(Ge, Oe);
        });
        var ye = b(Re, 2), qe = b(f(ye), 4), Ze = f(qe), we = b(Ze, 2), Se = b(we, 2), Q = f(Se), Pe = b(qe, 2);
        H(() => {
          F(oe, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), F(ie, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), rt = Fe(ae, 1, "row toggle svelte-1hh0fwb", null, rt, { moved: n(c).blurEdge !== Kr.blurEdge }), pd(W, n(c).blurEdge), F(Q, n(u) ? "Copied" : "Copy"), Yr(Pe, n(w));
        }), ee("click", ge, R), ee("change", W, (Ge) => g({ blurEdge: Ge.currentTarget.checked })), ee("click", Ze, () => x(xr)), ee("click", we, () => x(Kr)), ee("click", Se, P);
      }
      k(D, J);
    };
    te(q, (D) => {
      n(i) && D(K);
    });
  }
  H(() => {
    M = Fe(A, 1, "tuner svelte-1hh0fwb", null, M, { folded: !n(i) }), fe(z, "title", n(i) ? "Fold away" : "Open"), F(C, n(i) ? "–" : "+");
  }), Wi("innerWidth", (D) => y(v, D, !0)), ee("click", z, () => y(i, !n(i))), k(e, A), kt();
}
Rt(["click", "input", "change"]);
function ao(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var p1 = /* @__PURE__ */ L('<button><span class="n svelte-1n46o8q"> </span> </button>'), g1 = /* @__PURE__ */ L("<h2> </h2>"), m1 = /* @__PURE__ */ L('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), b1 = /* @__PURE__ */ L('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), _1 = /* @__PURE__ */ L('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), w1 = /* @__PURE__ */ L('<div class="tablehead svelte-1n46o8q"><!></div>'), y1 = /* @__PURE__ */ L('<div class="muted pad svelte-1n46o8q">Loading…</div>'), x1 = /* @__PURE__ */ L("<!> <!> <!>", 1), k1 = /* @__PURE__ */ L('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), S1 = /* @__PURE__ */ L('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), E1 = /* @__PURE__ */ L(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), M1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), T1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), A1 = /* @__PURE__ */ L('<div class="empty svelte-1n46o8q"><!></div>'), R1 = /* @__PURE__ */ L('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), P1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), C1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), L1 = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), O1 = /* @__PURE__ */ L('<div class="nothing svelte-1n46o8q"><!></div>'), z1 = /* @__PURE__ */ L('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function N1(e, t) {
  xt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ $("grid"), s = /* @__PURE__ */ $(0), o = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ $(St([])), c = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), u = /* @__PURE__ */ $(St(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), w = /* @__PURE__ */ $(!1), g = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(St({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ $(null), A = /* @__PURE__ */ $(null), M = /* @__PURE__ */ $(0), N = /* @__PURE__ */ $(null), z = /* @__PURE__ */ $(St({})), C = /* @__PURE__ */ $("newest");
  const q = /* @__PURE__ */ B(() => n(C) === "newest" || n(C) === "oldest");
  let K = /* @__PURE__ */ $(St(
    Pd()
    // "above" their days, "beside" them, or "off"
  )), D = /* @__PURE__ */ $(St(qh())), J = /* @__PURE__ */ $(St(
    uv()
    // how large the photographs are drawn, remembered too
  )), Z = /* @__PURE__ */ $(null), xe = /* @__PURE__ */ $(null), oe = /* @__PURE__ */ $(null), ge = /* @__PURE__ */ $(null), ie = /* @__PURE__ */ $(St({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const _e = /* @__PURE__ */ B(() => n(oe) ? n(ge) : n(xe)), pe = /* @__PURE__ */ B(() => n(oe) ? n(ie) : n(R));
  let ae = /* @__PURE__ */ $(null), Ee = /* @__PURE__ */ $(!1), W = /* @__PURE__ */ $(St([])), he = /* @__PURE__ */ $(null), Re = null;
  const le = /* @__PURE__ */ B(() => xl[n(s)]), ye = /* @__PURE__ */ B(() => n(le).table !== !1), qe = /* @__PURE__ */ B(() => n(ye) || n(le).tree === !0), Ze = /* @__PURE__ */ B(() => n(le).sheet !== !1 && (n(i) !== null || !n(qe))), we = /* @__PURE__ */ B(() => ({
    sort: n(C),
    ...Ml(n(D)),
    ...Object.fromEntries(Object.entries(n(z)).filter(([, E]) => E.length > 0))
  })), Se = /* @__PURE__ */ B(() => n(z).kind?.length ? { kind: n(z).kind } : {}), Q = /* @__PURE__ */ B(() => ({
    sort: "oldest",
    day: n(oe)?.day,
    ...Ml(n(D)),
    ...n(Se)
  })), Pe = /* @__PURE__ */ B(() => n(D).on ? n(D).look : "plain"), We = /* @__PURE__ */ B(() => n(W).map((E) => E.key)), rt = /* @__PURE__ */ B(() => Ip(n(W))), Ge = /* @__PURE__ */ B(() => mc(n(D)));
  Mt(() => {
    n(Ge), $t(() => {
      y(W, [], !0), n(
        A
        // it would bring back stacks that are gone
      )?.undo && y(A, null);
    });
  }), Mt(() => {
    n(we), $t(() => {
      y(he, null);
    });
  });
  const Ce = /* @__PURE__ */ B(() => n(a) === "grid" ? `grid:${JSON.stringify(n(we))}` : `triage:${n(s)}:${JSON.stringify(n(i))}`), He = /* @__PURE__ */ B(() => n(le).rule === !1 || n(u).size === 0 ? [] : n(l).filter((E) => n(u).has(E.key)).map((E) => n(le).toRule(E, n(o))).filter((E) => E && uc(n(v)?.rules ?? [], E) !== "exclude")), Je = /* @__PURE__ */ B(() => (n(v)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), me = yd();
  function Oe(E, ne = null) {
    const { text: ke, again: Qe } = Dv(E), wt = new Set(n(P)?.retries);
    ne && Qe && wt.add(ne), y(P, { text: ke, retries: wt }, !0);
  }
  function Be() {
    const { retries: E } = n(P);
    y(P, null);
    for (const ne of E) ne();
  }
  async function Ue(E, ne = null) {
    try {
      return n(P)?.retries.size || y(P, null), await E();
    } catch (ke) {
      return Oe(ke, ne), null;
    }
  }
  function Xe(E, { undo: ne = null } = {}) {
    y(A, { text: E, undo: ne }, !0);
  }
  const Ye = () => n(_e)?.refresh();
  async function nt(E) {
    const ne = await E;
    return n(P)?.retries.has(Ye) && y(P, null), ne;
  }
  function pt({ error: E, ...ne }) {
    return E && Oe(E, Ye), ne;
  }
  const mt = xd(
    () => {
      y(g, !0), Ue(async () => {
        const E = n(i), ne = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: ke, value: Qe } = await me(() => Bt.counts(E, ne));
        ke || (y(v, Qe, !0), y(h, E, !0));
      }).finally(() => {
        y(g, !1);
      });
    },
    220
  );
  async function At() {
    y(p, "loading");
    const E = await Ue(() => Bt.files());
    y(p, E, !0), y(w, !1), y(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function it(E = !1) {
    if (n(a) !== "triage" || !n(ye)) {
      y(l, [], !0);
      return;
    }
    y(S, !0);
    const ne = n(le).name === "source_folder" && n(o) ? { root: n(o) } : {};
    E && (ne.live = "1");
    const ke = await Ue(() => Bt.screen(n(le).name, ne));
    y(l, ke?.rows ?? [], !0), y(S, !1);
  }
  let Ot = !1;
  Mt(() => {
    n(s), n(a), $t(() => {
      y(c, null), y(i, null), y(o, null), De(), n(a) === "triage" && (it(), mt.now(), Ot || (Ot = !0, At()));
    });
  }), Mt(() => {
    n(o), $t(() => {
      n(a) === "triage" && (De(), it());
    });
  });
  async function I() {
    await Ue(
      async () => {
        y(N, await Bt.facets(), !0);
      },
      I
    );
  }
  An(I), Mt(() => {
    if (!n(N)) return;
    const E = n(N).stacking?.levels ?? [];
    $t(() => {
      const ne = Hh(n(D), E);
      ne !== n(D) && y(D, El(ne), !0);
    });
  });
  function U(E, ne) {
    y(z, { ...n(z), [E]: ne }, !0);
  }
  function ue(E) {
    if (n(le).sheet !== !1) {
      if (n(le).drill && !n(o)) {
        y(c, E.key, !0), y(
          i,
          {
            ...n(le).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(o, E.key, !0), mt();
        return;
      }
      y(c, E.key, !0), y(
        i,
        {
          ...n(le).toRule(E, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), mt();
    }
  }
  function ze(E, ne, ke) {
    const Qe = new Set(n(u)), wt = !Qe.has(E.key), fn = ke && n(d) !== null ? n(l).findIndex((Ct) => Ct.key === n(d)) : -1, [yn, Kt] = fn < 0 ? [ne, ne] : fn < ne ? [fn, ne] : [ne, fn];
    for (let Ct = yn; Ct <= Kt; Ct++)
      wt ? Qe.add(n(l)[Ct].key) : Qe.delete(n(l)[Ct].key);
    y(u, Qe, !0), y(d, E.key, !0);
  }
  function De() {
    y(u, /* @__PURE__ */ new Set(), !0), y(d, null);
  }
  function j(E) {
    y(i, E, !0), y(
      c,
      null
      // it no longer corresponds to a row
    ), mt();
  }
  function re(E = !1) {
    y(i, null), y(c, null), E && y(o, null), mt.now();
  }
  async function ve() {
    y(
      w,
      !0
      // the distinct-content number now says so on its face
    ), Lu(M), await it(), mt.now();
  }
  async function Ne() {
    if (!n(i)) return;
    y(x, !0);
    const E = n(i).at === "end" ? void 0 : 0, ne = await Ue(() => Bt.addRule(
      {
        column: n(i).column,
        op: n(i).op,
        value: n(i).value,
        decision: n(i).decision ?? "exclude",
        note: `screen ${n(le).id} ${n(le).title}`
      },
      E
    ));
    y(x, !1), ne && (y(i, null), y(c, null), await ve());
  }
  async function V() {
    const E = n(He);
    if (!E.length) {
      De();
      return;
    }
    y(x, !0);
    for (const ne of E)
      if (!await Ue(() => Bt.addRule({
        column: ne.column,
        op: ne.op,
        value: ne.value,
        decision: "exclude",
        note: `screen ${n(le).id} ${n(le).title}`
      }))) break;
    y(x, !1), De(), y(i, null), y(c, null), await ve();
  }
  async function be(E) {
    if (!E || Uo(n(Je), E)) return;
    y(x, !0);
    const ne = await Ue(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(le).id} ${n(le).title}`
    }));
    y(x, !1), ne && await ve();
  }
  const Me = (E) => be(cc(E.p ?? "")), Te = (E) => be(E.key);
  async function Ie(E) {
    y(x, !0), await Ue(() => Bt.deleteRule(E.id)), y(x, !1), await ve();
  }
  async function je(E, ne) {
    y(x, !0), await Ue(() => Bt.moveRule(E.id, ne)), y(x, !1), await ve();
  }
  async function et() {
    await Ue(async () => {
      y(N, await Bt.facets(), !0);
    });
  }
  async function at(E, ne) {
    const ke = await Ue(() => Bt.override(E.s, ne));
    return ke ? (y(w, !0), mt(), ke.decision) : E.o ?? null;
  }
  async function Ve(E) {
    if (n(a) !== "grid") return Bt.page(n(i), E);
    const ne = n(Ce), ke = E ? 1e3 : 200, Qe = await nt(Bt.photos({ limit: ke, ...n(we), ...E || {} }));
    return n(W).length && ne === n(Ce) && y(W, zp(n(W), Qe.photos.map(ca)), !0), Qe;
  }
  const st = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function G(E, ne, ke, Qe = !1) {
    if (n(a) === "grid") {
      if (n(Ee) && !n(oe)) {
        if (Qe && n(he) !== null) {
          const wt = n(xe)?.itemsBetween(n(he), ke) ?? [];
          y(W, $s(n(W), wt.map(ca), !bt(E)), !0);
        } else
          y(W, Fl(n(W), ca(E)), !0);
        y(he, ke, !0);
        return;
      }
      tt(E, ne, ke);
      return;
    }
    Ue(() => Bt.revealOrigin(E.id));
  }
  function tt(E, ne, ke) {
    y(
      Z,
      {
        name: E.k ?? null,
        frames: st(E),
        cover: E.id,
        origin: ne && Pg(ne),
        prints: ne ? Cg(ne) : /* @__PURE__ */ new Map(),
        at: ke,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const bt = (E) => n(W).some((ne) => ne.key === As(E));
  function Et(E, ne) {
    Re = {
      from: n(W),
      adding: E === null || !bt(E)
    }, ne !== null && y(he, ne, !0);
  }
  function Pt(E) {
    y(W, $s(Re.from, E.map(ca), Re.adding), !0);
  }
  function zt() {
    Re = null;
  }
  function Zt() {
    y(W, [], !0), y(he, null);
  }
  function nn() {
    const E = n(W);
    Zt(), !(E.length < 2) && Xe("Selection cleared", {
      undo: () => {
        y(Ee, !0), y(W, E, !0);
      }
    });
  }
  function Nt(E, ne) {
    y(Ee, !0), y(W, Fl(n(W), ca(E)), !0), y(he, ne, !0);
  }
  async function It(E, ne = !1) {
    const ke = n(Ce), { from: Qe, items: wt } = await n(xe)?.dayAround(E) ?? { from: E, items: [] };
    !wt.length || ke !== n(Ce) || (y(Ee, !0), y(W, $s(n(W), wt.map(ca), ne || !wt.every(bt)), !0), y(he, Qe, !0));
  }
  function Jt(E, ne) {
    n(Ee) ? It(ne) : E && pn({ day: E }, ne);
  }
  const se = /* @__PURE__ */ B(() => n(Z) !== null && ao(n(Z).at, -1, n(pe).count, n(pe).exhausted) !== null), Le = /* @__PURE__ */ B(() => n(Z) !== null && ao(n(Z).at, 1, n(pe).count, n(pe).exhausted) !== null), Ke = 120;
  let ct = !1, Ft = 0;
  async function Vt(E, ne = !1) {
    const ke = performance.now();
    if (!n(Z) || ct || ne && ke - Ft < Ke) return;
    const Qe = ao(n(Z).at, E, n(pe).count, n(pe).exhausted);
    if (Qe !== null) {
      Ft = ke, ct = !0;
      try {
        const wt = await n(_e)?.walkTo(Qe);
        if (!wt || !n(Z)) return;
        tt(wt.item, wt.tile, Qe), n(Z).still = !0;
      } finally {
        ct = !1;
      }
    }
  }
  Mt(() => {
    const E = n(Z)?.at;
    if (E === void 0) return;
    const ne = setTimeout(
      () => {
        for (const ke of [E + 1, E - 1]) {
          const Qe = ke >= 0 && ke < n(pe).count ? n(_e)?.tileAt(ke)?.item : null;
          Qe && (new Image().src = `/d/${Qe.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ne);
  });
  async function Nn() {
    const E = n(Z)?.at ?? null;
    y(Z, null), await zr(), E !== null && n(_e)?.focusTile(E);
  }
  function In(E) {
    Ue(() => Bt.revealPhoto(E.id));
  }
  let pr = /* @__PURE__ */ $(!1);
  async function Fr(E) {
    if (n(pr)) return !1;
    y(pr, !0);
    try {
      return await Ue(async () => (await Bt.fixStack(E), !0)) ? (n(
        oe
        // hidden, so it waits until it is shown
      ) && n(xe)?.refresh(), await n(_e)?.refresh(), !0) : !1;
    } finally {
      y(pr, !1);
    }
  }
  async function ra(E, ne) {
    const { frames: ke, cover: Qe, taken: wt } = n(Z), fn = E === "cover" ? Hv(ke, ne) : E === "remove" ? Yv(ne) : Kv(ke, wt);
    if (!await Fr(fn) || (Xe(E === "reset" && ke.length === 1 ? "Put back in its stack" : ut[E]), !n(Z))) return;
    const yn = E === "remove" ? ke.filter((ar) => ar.id !== ne.id) : ke, Kt = E === "cover" ? ne : yn.find((ar) => ar.id === Qe) ?? yn[0], Ct = await n(_e)?.indexOf(Kt.id) ?? -1;
    if (!n(Z)) return;
    if (Ct < 0) {
      y(Z, null);
      return;
    }
    const { item: xn, tile: Tr } = n(_e).tileAt(Ct);
    tt(xn, Tr, Ct), n(Z).still = !0, n(Z).taken = E === "remove" ? [...wt, ne.s] : E === "reset" ? [] : wt;
  }
  const ut = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Yt() {
    const [E] = n(W)[0].ids, { photos: ne } = n(rt);
    if (!await Fr(qv(n(W)))) return;
    Zt(), Xe(`Stacked ${ft(ne)} photos`);
    const ke = await n(xe)?.indexOf(E) ?? -1;
    ke >= 0 && n(xe).flash(ke);
  }
  function Gt(E, ne, ke, Qe, wt) {
    y(ae, { item: E, tile: ne, at: ke, x: Qe, y: wt }, !0);
  }
  function Un() {
    const E = n(ae)?.at ?? null;
    y(ae, null), E !== null && n(_e)?.focusTile(E);
  }
  function jr({ item: E, tile: ne, at: ke }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => tt(E, ne, ke)
      },
      ...n(oe) ? [] : [
        {
          label: "Same day",
          run: () => pn({ photo: E.id }, ke)
        }
      ],
      { label: "Show in folder", run: () => In(E) },
      ...n(oe) ? [] : [
        {
          label: bt(E) ? "Deselect" : "Select",
          run: () => Nt(E, ke)
        }
      ],
      ...n(Ee) && !n(oe) && n(q) && n(K) !== "off" ? [{ label: "Select whole day", run: () => It(ke, !0) }] : []
    ];
  }
  const Ea = (E) => Bt.day({ photo: E, ...n(Se) }).catch(() => null), gr = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Rn(E, ne) {
    const ke = await Ue(() => Bt.day({ ...E, ...n(Se) }), ne);
    return ke && !ke.day && Xe("That photo has no date, so it is not in any day"), ke?.day ? ke : null;
  }
  let vn = null;
  async function pn(E, ne) {
    const ke = await Rn(E, () => pn(E, ne));
    if (!ke || n(oe)) return;
    const Qe = E.photo ?? null;
    y(Z, null), vn = ne, n(
      xe
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Qe, entered: !0 }, "", gr(ke.day)), y(oe, { ...ke, photo: Qe }, !0);
  }
  async function Ma(E) {
    const ne = await Rn({ day: E }, () => Ma(E));
    !ne || !n(oe) || (history.replaceState({ ...history.state, photo: null }, "", gr(ne.day)), y(oe, { ...ne, photo: null }, !0));
  }
  function aa() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", gr(null)), Ta();
  }
  async function Ta() {
    y(Z, null), y(ae, null), n(oe) && (y(oe, null), await zr(), vn !== null && n(xe)?.flash(vn), vn = null);
  }
  async function sa() {
    const E = new URLSearchParams(location.search).get("day"), ne = E ? await Rn({ day: E }, sa) : null;
    if (!ne) {
      Ta();
      return;
    }
    y(Z, null), y(ae, null), y(oe, { ...ne, photo: history.state?.photo ?? null }, !0);
  }
  An(sa), Mt(() => {
    const E = n(oe)?.photo, ne = n(ge);
    !E || !ne || $t(async () => {
      const ke = await ne.indexOf(E);
      ke < 0 || n(oe)?.photo !== E || (await ne.walkTo(ke), ne.flash(ke));
    });
  });
  const Aa = (E) => nt(Bt.photos({ limit: 500, ...n(Q), ...E || {} }));
  async function $a() {
    const { photos: E } = n(rt);
    try {
      await navigator.clipboard.writeText(Fp(
        {
          stacking: n(D),
          sort: n(C),
          filters: n(z)
        },
        n(W)
      )), Xe(`Copied the ${E === 1 ? "id" : "ids"} of ${ft(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        P,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function es(E) {
    E.key !== "Escape" || n(a) !== "grid" || n(Z) || n(ae) || document.querySelector(".popover") || (n(oe) ? aa() : n(W).length ? nn() : y(Ee, !1));
  }
  Mt(() => {
    document.title = n(oe) ? `${Cr(n(oe).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var ts = z1();
  Lt("popstate", dn, sa), Lt("keydown", dn, es, !0);
  var Ra = $e(ts);
  {
    var ns = (E) => {
      {
        let ne = /* @__PURE__ */ B(() => n(q) ? n(K) : null), ke = /* @__PURE__ */ B(() => n(D).on && n(W).length > 1 ? Yt : null);
        zv(E, {
          get facets() {
            return n(N);
          },
          get filters() {
            return n(z);
          },
          get sort() {
            return n(C);
          },
          get dates() {
            return n(ne);
          },
          get stacking() {
            return n(D);
          },
          get total() {
            return n(pe).total;
          },
          get tiles() {
            return n(pe).tiles;
          },
          get stacked() {
            return n(pe).stacked;
          },
          get loading() {
            return n(pe).loading;
          },
          get day() {
            return n(oe);
          },
          onday: Ma,
          onleaveday: aa,
          get selecting() {
            return n(Ee);
          },
          get selectedTally() {
            return n(rt);
          },
          onfilter: U,
          onsort: (Qe) => y(C, Qe, !0),
          ondates: (Qe) => y(K, Cd(Qe), !0),
          onstack: (Qe) => y(D, El(Qe), !0),
          get size() {
            return n(J);
          },
          onzoom: (Qe) => y(J, dv(Qe), !0),
          onclear: () => y(z, {}, !0),
          onselecting: (Qe) => {
            y(Ee, Qe, !0), Qe || nn();
          },
          oncopy: $a,
          get onstackthese() {
            return n(ke);
          },
          get fixing() {
            return n(pr);
          },
          ondeselect: nn,
          ontriage: () => y(a, "triage")
        });
      }
    };
    te(Ra, (E) => {
      n(a) === "grid" && E(ns);
    });
  }
  var _ = b(Ra, 2);
  {
    var T = (E) => {
      v1(E, {});
    };
    te(_, (E) => {
      r && E(T);
    });
  }
  var O = b(_, 2);
  let Y;
  var X = f(O);
  {
    var de = (E) => {
      var ne = k1(), ke = f(ne), Qe = b(ke, 4);
      vt(Qe, 21, () => xl, Zn, (Xt, kn, sr) => {
        var Dt = p1();
        let Sn;
        var Wn = f(Dt), mr = f(Wn), an = b(Wn, 1, !0);
        H(() => {
          Sn = Fe(Dt, 1, "nav svelte-1n46o8q", null, Sn, { on: sr === n(s) }), fe(Dt, "aria-current", sr === n(s) ? "page" : void 0), F(mr, n(kn).id), F(an, n(kn).title);
        }), ee("click", Dt, () => y(s, sr, !0)), k(Xt, Dt);
      });
      var wt = b(Qe, 2);
      {
        var fn = (Xt) => {
          var kn = g1(), sr = f(kn);
          H(() => F(sr, n(le).picker)), k(Xt, kn);
        };
        te(wt, (Xt) => {
          n(le).picker && Xt(fn);
        });
      }
      var yn = b(wt, 2);
      {
        var Kt = (Xt) => {
          var kn = x1(), sr = $e(kn);
          {
            var Dt = (an) => {
              var gn = w1(), mn = f(gn);
              {
                var Gn = (lr) => {
                  var ir = m1(), bn = $e(ir), cr = /* @__PURE__ */ B(() => re.bind(null, !0)), La = b(bn, 2), Oa = f(La);
                  H(() => F(Oa, `in ${n(o) ?? ""}`)), ee("click", bn, function(...za) {
                    n(cr)?.apply(this, za);
                  }), k(lr, ir);
                }, or = (lr) => {
                  var ir = _1(), bn = $e(ir), cr = f(bn), La = b(bn, 2);
                  {
                    var Oa = (za) => {
                      var kc = b1();
                      k(za, kc);
                    };
                    te(La, (za) => {
                      n(l)[0]?.scope === "whole inventory" && za(Oa);
                    });
                  }
                  H(() => F(cr, n(le).relive)), ee("click", bn, () => it(!0)), k(lr, ir);
                };
                te(mn, (lr) => {
                  n(le).drill && n(o) ? lr(Gn) : lr(or, -1);
                });
              }
              k(an, gn);
            };
            te(sr, (an) => {
              (n(le).drill && n(o) || n(le).relive) && an(Dt);
            });
          }
          var Sn = b(sr, 2);
          {
            var Wn = (an) => {
              var gn = y1();
              k(an, gn);
            };
            te(Sn, (an) => {
              n(S) && an(Wn);
            });
          }
          var mr = b(Sn, 2);
          {
            let an = /* @__PURE__ */ B(() => n(v)?.rules ?? []);
            Yg(mr, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(le);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(an);
              },
              get picked() {
                return n(c);
              },
              onpick: ue,
              oncheck: ze
            });
          }
          k(Xt, kn);
        };
        te(yn, (Xt) => {
          n(ye) && Xt(Kt);
        });
      }
      var Ct = b(yn, 2);
      {
        var xn = (Xt) => {
          s1(Xt, {
            get root() {
              return ya;
            },
            get version() {
              return n(M);
            },
            get excludedDirs() {
              return n(Je);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(x);
            },
            onload: (kn) => Ue(() => Bt.tree(kn)),
            onpick: ue,
            onexclude: Te
          });
        };
        te(Ct, (Xt) => {
          n(le).tree && Xt(xn);
        });
      }
      var Tr = b(Ct, 2);
      {
        let Xt = /* @__PURE__ */ B(() => n(v)?.rules ?? []), kn = /* @__PURE__ */ B(() => n(v)?.unmatched ?? null);
        Op(Tr, {
          get rules() {
            return n(Xt);
          },
          get unmatched() {
            return n(kn);
          },
          get busy() {
            return n(x);
          },
          ondelete: Ie,
          onmove: je
        });
      }
      var ar = b(Tr, 2);
      Sp(ar, { oncomplete: et }), ee("click", ke, () => y(a, "grid")), k(E, ne);
    };
    te(X, (E) => {
      n(a) === "triage" && E(de);
    });
  }
  var Ae = b(X, 2), ot = f(Ae);
  {
    var lt = (E) => {
      var ne = R1(), ke = $e(ne), Qe = f(ke), wt = b(ke, 2), fn = f(wt), yn = b(wt, 2);
      Ah(yn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(p);
        },
        get filesAt() {
          return n(m);
        },
        get stale() {
          return n(w);
        },
        get busy() {
          return n(g);
        },
        onfiles: At
      });
      var Kt = b(yn, 2);
      {
        var Ct = (Dt) => {
          hp(Dt, {});
        };
        te(Kt, (Dt) => {
          n(le).name === "dimensions" && Dt(Ct);
        });
      }
      var xn = b(Kt, 2);
      {
        var Tr = (Dt) => {
          var Sn = S1(), Wn = f(Sn), mr = f(Wn), an = b(Wn, 2), gn = f(an);
          {
            var mn = (bn) => {
              var cr = sn("Already excluded.");
              k(bn, cr);
            }, Gn = (bn) => {
              var cr = sn();
              H(
                (La, Oa) => F(cr, `Saves ${La ?? ""} exclude ${n(He).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Oa ?? ""}`),
                [
                  () => ft(n(He).length),
                  () => n(He).length < n(u).size ? ` ${ft(n(u).size - n(He).length)} already excluded.` : ""
                ]
              ), k(bn, cr);
            };
            te(gn, (bn) => {
              n(He).length ? bn(Gn, -1) : bn(mn);
            });
          }
          var or = b(an, 2), lr = f(or), ir = b(or, 2);
          H(
            (bn, cr) => {
              F(mr, `${bn ?? ""} ticked`), or.disabled = n(x) || !n(He).length, F(lr, cr), ir.disabled = n(x);
            },
            [
              () => ft(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${ft(n(He).length)}`
            ]
          ), ee("click", or, V), ee("click", ir, De), k(Dt, Sn);
        };
        te(xn, (Dt) => {
          n(u).size && Dt(Tr);
        });
      }
      var ar = b(xn, 2);
      {
        let Dt = /* @__PURE__ */ B(() => n(h) === n(i) ? n(v) : null);
        Ap(ar, {
          get candidate() {
            return n(i);
          },
          get screen() {
            return n(le);
          },
          get saving() {
            return n(x);
          },
          get counts() {
            return n(Dt);
          },
          get busy() {
            return n(g);
          },
          onedit: j,
          onconfirm: Ne,
          onclear: re
        });
      }
      var Xt = b(ar, 2);
      {
        var kn = (Dt) => {
          var Sn = E1(), Wn = f(Sn), mr = f(Wn);
          {
            var an = (mn) => {
              var Gn = sn("No kept files match.");
              k(mn, Gn);
            }, gn = (mn) => {
              var Gn = sn();
              H((or) => F(Gn, `${or ?? ""} files${n(R).loading ? " · loading…" : ""}`), [() => ft(n(R).total ?? n(R).count)]), k(mn, Gn);
            };
            te(mr, (mn) => {
              n(R).exhausted && !n(R).count ? mn(an) : mn(gn, -1);
            });
          }
          k(Dt, Sn);
        }, sr = (Dt) => {
          var Sn = A1(), Wn = f(Sn);
          {
            var mr = (gn) => {
              var mn = M1();
              k(gn, mn);
            }, an = (gn) => {
              var mn = T1(), Gn = $e(mn), or = f(Gn), lr = b(Gn, 2), ir = f(lr);
              H(() => {
                F(or, `${n(le).prompt ?? ""} on the left`), F(ir, `Its files appear here${n(le).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(gn, mn);
            };
            te(Wn, (gn) => {
              n(le).sheet === !1 ? gn(mr) : gn(an, -1);
            });
          }
          k(Dt, Sn);
        };
        te(Xt, (Dt) => {
          n(Ze) ? Dt(kn) : Dt(sr, -1);
        });
      }
      H(() => {
        F(Qe, n(le).title), F(fn, n(le).blurb);
      }), k(E, ne);
    };
    te(ot, (E) => {
      n(a) === "triage" && E(lt);
    });
  }
  var _t = b(ot, 2);
  {
    var jt = (E) => {
      var ne = er(), ke = $e(ne);
      go(ke, () => n(a), (Qe) => {
        {
          let wt = /* @__PURE__ */ B(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), fn = /* @__PURE__ */ B(() => n(a) === "triage"), yn = /* @__PURE__ */ B(() => n(a) === "grid" && n(Ee)), Kt = /* @__PURE__ */ B(() => n(a) === "grid" ? n(Pe) : "plain"), Ct = /* @__PURE__ */ B(() => n(a) === "grid" ? n(J) : void 0), xn = /* @__PURE__ */ B(() => !n(oe)), Tr = /* @__PURE__ */ B(() => n(a) === "grid" && n(q) ? n(C) : null), ar = /* @__PURE__ */ B(() => n(a) === "grid" ? Gt : null);
          Tn(
            ti(Qe, {
              get key() {
                return n(Ce);
              },
              fetchPage: Ve,
              get total() {
                return n(wt);
              },
              get triage() {
                return n(fn);
              },
              get excludedDirs() {
                return n(Je);
              },
              get selecting() {
                return n(yn);
              },
              get selectedKeys() {
                return n(We);
              },
              get look() {
                return n(Kt);
              },
              get tall() {
                return n(Ct);
              },
              get active() {
                return n(xn);
              },
              get dated() {
                return n(Tr);
              },
              get dates() {
                return n(K);
              },
              onDay: Jt,
              get onMenu() {
                return n(ar);
              },
              onActivate: G,
              onOverride: at,
              onExcludeFolder: Me,
              onSweepStart: Et,
              onSweepMove: Pt,
              onSweepEnd: zt,
              onState: (Xt) => y(R, { ...n(R), ...pt(Xt) }, !0)
            }),
            (Xt) => y(xe, Xt, !0),
            () => n(xe)
          );
        }
      }), k(E, ne);
    };
    te(_t, (E) => {
      (n(Ze) || n(a) === "grid") && E(jt);
    });
  }
  var Pn = b(_t, 2);
  {
    var Pa = (E) => {
      var ne = O1(), ke = f(ne);
      {
        var Qe = (Kt) => {
          var Ct = P1(), xn = b($e(Ct), 2);
          ee("click", xn, aa), k(Kt, Ct);
        }, wt = (Kt) => {
          var Ct = C1(), xn = b($e(Ct), 2);
          ee("click", xn, () => y(z, {}, !0)), k(Kt, Ct);
        }, fn = /* @__PURE__ */ B(() => Object.values(n(z)).some((Kt) => Kt.length)), yn = (Kt) => {
          var Ct = L1(), xn = b($e(Ct), 2);
          ee("click", xn, () => location.assign("/add")), k(Kt, Ct);
        };
        te(ke, (Kt) => {
          n(oe) ? Kt(Qe) : n(fn) ? Kt(wt, 1) : Kt(yn, -1);
        });
      }
      k(E, ne);
    };
    te(Pn, (E) => {
      n(a) === "grid" && n(pe).total === 0 && !n(pe).loading && E(Pa);
    });
  }
  var oa = b(Pn, 2);
  {
    var yt = (E) => {
      {
        let ne = /* @__PURE__ */ B(() => JSON.stringify(n(Q)));
        Tn(
          ti(E, {
            get key() {
              return n(ne);
            },
            fetchPage: Aa,
            get look() {
              return n(Pe);
            },
            get tall() {
              return n(J);
            },
            onMenu: Gt,
            onActivate: G,
            onState: (ke) => y(ie, { ...n(ie), ...pt(ke) }, !0)
          }),
          (ke) => y(ge, ke, !0),
          () => n(ge)
        );
      }
    };
    te(oa, (E) => {
      n(oe) && E(yt);
    });
  }
  var rn = b(O, 2);
  {
    var rs = (E) => {
      {
        let ne = /* @__PURE__ */ B(() => n(oe) ? null : (ke) => pn({ photo: ke }, n(Z).at));
        ip(E, {
          get frames() {
            return n(Z).frames;
          },
          get cover() {
            return n(Z).cover;
          },
          get origin() {
            return n(Z).origin;
          },
          get prints() {
            return n(Z).prints;
          },
          get name() {
            return n(Z).name;
          },
          get still() {
            return n(Z).still;
          },
          get fixing() {
            return n(pr);
          },
          onfix: ra,
          caption: Ea,
          get onsameday() {
            return n(ne);
          },
          get back() {
            return n(se);
          },
          get forward() {
            return n(Le);
          },
          onstep: Vt,
          onreveal: In,
          onclose: Nn
        });
      }
    };
    te(rn, (E) => {
      n(Z) && E(rs);
    });
  }
  var Ca = b(rn, 2);
  {
    var _c = (E) => {
      {
        let ne = /* @__PURE__ */ B(() => jr(n(ae)));
        Qi(E, {
          get x() {
            return n(ae).x;
          },
          get y() {
            return n(ae).y;
          },
          get items() {
            return n(ne);
          },
          onclose: Un
        });
      }
    };
    te(Ca, (E) => {
      n(ae) && E(_c);
    });
  }
  var Zo = b(Ca, 2);
  let Jo;
  var Qo = f(Zo);
  {
    var wc = (E) => {
      {
        let ne = /* @__PURE__ */ B(() => n(P)?.text), ke = /* @__PURE__ */ B(() => n(P)?.retries.size ? { label: "Try again", run: Be } : null);
        ni(E, {
          error: !0,
          get text() {
            return n(ne);
          },
          get action() {
            return n(ke);
          },
          onclose: () => y(P, null)
        });
      }
    };
    te(Qo, (E) => {
      n(P) && E(wc);
    });
  }
  var yc = b(Qo, 2);
  {
    var xc = (E) => {
      var ne = er(), ke = $e(ne);
      go(ke, () => n(A), (Qe) => {
        {
          let wt = /* @__PURE__ */ B(() => n(A)?.text), fn = /* @__PURE__ */ B(() => n(A)?.undo ? { label: "Undo", run: n(A).undo } : null);
          ni(Qe, {
            get text() {
              return n(wt);
            },
            get action() {
              return n(fn);
            },
            onclose: () => y(A, null)
          });
        }
      }), k(E, ne);
    };
    te(yc, (E) => {
      n(A) && E(xc);
    });
  }
  H(() => {
    Y = Fe(O, 1, "shell", null, Y, { bare: n(a) === "grid" }), Jo = Fe(Zo, 1, "status", null, Jo, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(Z) || n(Ee) && !n(oe))
    });
  }), k(e, ts), kt();
}
Rt(["click"]);
Ef();
Yo();
Ju(location.pathname === "/add" ? kh : N1, { target: document.getElementById("app") });
