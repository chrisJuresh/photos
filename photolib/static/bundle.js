var Ws = Array.isArray, $i = Array.prototype.indexOf, Ka = Array.prototype.includes, ts = Array.from, ec = Object.defineProperty, Zr = Object.getOwnPropertyDescriptor, tc = Object.getOwnPropertyDescriptors, nc = Object.prototype, rc = Array.prototype, Sl = Object.getPrototypeOf, Ao = Object.isExtensible;
function ac(e) {
  return typeof e == "function";
}
const vn = () => {
};
function sc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function El() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function oc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function Nr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const nn = 2, ea = 4, ns = 8, Tl = 1 << 24, On = 16, Dn = 32, pr = 64, Ts = 128, In = 512, Xt = 1024, Vt = 2048, Xn = 4096, hn = 8192, Sn = 16384, Hr = 32768, Ms = 1 << 25, kr = 65536, Ya = 1 << 17, lc = 1 << 18, la = 1 << 19, ic = 1 << 20, ar = 1 << 25, Fr = 65536, Ua = 1 << 21, Qr = 1 << 22, xr = 1 << 23, Or = Symbol("$state"), cc = Symbol("legacy props"), uc = Symbol(""), Ml = Symbol("attributes"), As = Symbol("class"), Rs = Symbol("style"), Ps = Symbol("text"), ja = Symbol("form reset"), Sa = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), dc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function fc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function vc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function hc(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function pc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function gc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function mc(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function _c() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function bc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function wc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function yc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function xc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function kc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Sc = 1, Ec = 2, Al = 4, Tc = 8, Mc = 16, Ac = 1, Rc = 4, Pc = 8, Cc = 16, Lc = 1, Nc = 2, Oc = 4, Rl = 1, Ic = 2, Gt = Symbol("uninitialized"), Dc = "http://www.w3.org/1999/xhtml";
function jc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function zc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Fc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Pl(e) {
  return e === this.v;
}
function qc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Cl(e) {
  return !qc(e, this.v);
}
let ln = null;
function ta(e) {
  ln = e;
}
function gt(e, t = !1, r) {
  ln = {
    p: ln,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      nt
    ),
    l: null
  };
}
function mt(e) {
  var t = (
    /** @type {ComponentContext} */
    ln
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Jl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, ln = t.p, e ?? /** @type {T} */
  {};
}
function Ll() {
  return !0;
}
let Cr = [];
function Nl() {
  var e = Cr;
  Cr = [], sc(e);
}
function Kn(e) {
  if (Cr.length === 0 && !wa) {
    var t = Cr;
    queueMicrotask(() => {
      t === Cr && Nl();
    });
  }
  Cr.push(e);
}
function Bc() {
  for (; Cr.length > 0; )
    Nl();
}
function Ol(e) {
  var t = nt;
  if (t === null)
    return lt.f |= xr, e;
  if ((t.f & Hr) === 0 && (t.f & ea) === 0)
    throw e;
  yr(e, t);
}
function yr(e, t) {
  if (!(t !== null && (t.f & Sn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ts) !== 0) {
        if ((t.f & Hr) === 0)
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
const Hc = -7169;
function Ft(e, t) {
  e.f = e.f & Hc | t;
}
function Gs(e) {
  (e.f & In) !== 0 || e.deps === null ? Ft(e, Xt) : Ft(e, Xn);
}
function Il(e) {
  if (e !== null)
    for (const t of e)
      (t.f & nn) === 0 || (t.f & Fr) === 0 || (t.f ^= Fr, Il(
        /** @type {Derived} */
        t.deps
      ));
}
function Dl(e, t, r) {
  (e.f & Vt) !== 0 ? t.add(e) : (e.f & Xn) !== 0 && r.add(e), Il(e.deps), Ft(e, Xt);
}
let Ca = !1;
function Kc(e) {
  var t = Ca;
  try {
    return Ca = !1, [e(), Ca];
  } finally {
    Ca = t;
  }
}
function jl(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Kn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ro = !1;
function Yc() {
  Ro || (Ro = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[ja]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Uc(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ta(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function lr(e) {
  var t = lt, r = nt;
  jn(null), or(null);
  try {
    return e();
  } finally {
    jn(t), or(r);
  }
}
function Wc(e, t, r, a = r) {
  e.addEventListener(t, () => lr(r));
  const s = (
    /** @type {any} */
    e[ja]
  );
  s ? e[ja] = () => {
    s(), a(!0);
  } : e[ja] = () => a(!0), Yc();
}
function Gc(e) {
  let t = 0, r = qr(0), a;
  return () => {
    Qs() && (n(r), rs(() => (t === 0 && (a = on(() => e(() => ya(r)))), t += 1, () => {
      Kn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ya(r));
      });
    })));
  };
}
var Xc = kr | la;
function Vc(e, t, r, a) {
  new Jc(e, t, r, a);
}
class Jc {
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
  #_ = Gc(() => (this.#d = qr(this.#p), () => {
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
        nt
      );
      l.b = this, l.f |= Ts, a(o);
    }, this.parent = /** @type {Effect} */
    nt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ma(() => {
      this.#v();
    }, Xc);
  }
  #m() {
    try {
      this.#o = Ln(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    Kn(s), r && (this.#i = Ln(() => {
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
        Fc();
        return;
      }
      r = !0, a && kc(), this.#i !== null && Dr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        yr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Ln(() => t(this.#e)), Kn(() => {
      var r = this.#s = document.createDocumentFragment(), a = hr();
      r.append(a), this.#o = this.#h(() => Ln(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Dr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        et
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Ln(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        eo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Ln(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          et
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
    Dl(t, this.#f, this.#g);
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
    var r = nt, a = lt, s = ln;
    or(this.#a), jn(this.#a), ta(this.#a.ctx);
    try {
      return Sr.ensure(), t();
    } catch (o) {
      return Ol(o), null;
    } finally {
      or(r), jn(a), ta(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Dr(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Kn(() => {
      this.#u = !1, this.#d && na(this.#d, this.#p);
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
    et?.is_fork ? (this.#o && et.skip_effect(this.#o), this.#n && et.skip_effect(this.#n), this.#i && et.skip_effect(this.#i), et.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (xn(this.#o), this.#o = null), this.#n && (xn(this.#n), this.#n = null), this.#i && (xn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Ln(() => {
            var i = (
              /** @type {Effect} */
              nt
            );
            i.b = this, i.f |= Ts, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return yr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Kn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        yr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => yr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Zc(e, t, r, a) {
  const s = xa;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    nt
  ), c = Qc(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Sn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        yr(w, i);
      }
      Wa();
    }
  }
  var v = zl();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((g) => /* @__PURE__ */ $c(g))).then(d).catch((g) => yr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), Wa();
  }) : h();
}
function Qc() {
  var e = (
    /** @type {Effect} */
    nt
  ), t = lt, r = ln, a = (
    /** @type {Batch} */
    et
  );
  return function(o = !0) {
    or(e), jn(t), ta(r), o && (e.f & Sn) === 0 && (a?.activate(), a?.apply());
  };
}
function Wa(e = !0) {
  or(null), jn(null), ta(null), e && et?.deactivate();
}
function zl() {
  var e = (
    /** @type {Effect} */
    nt
  ), t = e.b, r = (
    /** @type {Batch} */
    et
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function xa(e) {
  var t = nn | Vt;
  return nt !== null && (nt.f |= la), {
    ctx: ln,
    deps: null,
    effects: null,
    equals: Pl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Gt
    ),
    wv: 0,
    parent: nt,
    ac: null
  };
}
const pa = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function $c(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    nt
  );
  a === null && vc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = qr(
    /** @type {V} */
    Gt
  ), l = !lt, i = /* @__PURE__ */ new Set();
  return pu(() => {
    var c = (
      /** @type {Effect} */
      nt
    ), u = El();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== Sa && u.reject(g);
      }).finally(Wa);
    } catch (g) {
      u.reject(g), Wa();
    }
    var d = (
      /** @type {Batch} */
      et
    );
    if (l) {
      if ((c.f & Hr) !== 0)
        var v = zl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(pa);
      else
        for (const g of i.values())
          g.reject(pa);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, w = void 0) => {
      v?.(), i.delete(u), w !== pa && (d.activate(), w ? (o.f |= xr, na(o, w)) : ((o.f & xr) !== 0 && (o.f ^= xr), na(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), Ta(() => {
    for (const c of i)
      c.reject(pa);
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
function F(e) {
  const t = /* @__PURE__ */ xa(e);
  return ti(t), t;
}
// @__NO_SIDE_EFFECTS__
function Xs(e) {
  const t = /* @__PURE__ */ xa(e);
  return t.equals = Cl, t;
}
function eu(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      xn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Vs(e) {
  var t, r = nt, a = e.parent;
  if (!gr && a !== null && e.v !== Gt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Sn | hn)) !== 0)
    return jc(), e.v;
  or(a);
  try {
    e.f &= ~Fr, eu(e), t = si(e);
  } finally {
    or(r);
  }
  return t;
}
function Fl(e) {
  var t = Vs(e);
  if (!e.equals(t) && (e.wv = ri(), (!et?.is_fork || e.deps === null) && (et !== null ? (et.capture(e, t, !0), Cs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Ft(e, Xt);
    return;
  }
  gr || (Yn !== null ? (Qs() || et?.is_fork) && Yn.set(e, t) : Gs(e));
}
function tu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && lr(() => {
        t.ac.abort(Sa), t.ac = null;
      }), t.fn !== null && (t.teardown = vn), ka(t, 0), $s(t));
}
function ql(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && ra(t);
}
let ls = null, Kr = null, et = null, Cs = null, Yn = null, Ls = null, wa = !1, is = !1, Xr = null, za = null;
var Po = 0;
let nu = 1;
class Sr {
  id = nu++;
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
    Kr === null ? ls = Kr = this : (Kr.#t = this, this.#r = Kr), Kr = this;
  }
  #_() {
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
        Ft(s, Vt), r(s);
      for (s of a.m)
        Ft(s, Xn), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Po++ > 1e3 && (this.#h(), au());
    for (const c of this.#c)
      this.#u.delete(c), Ft(c, Vt), this.schedule(c);
    for (const c of this.#u)
      Ft(c, Xn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Xr = [], a = [], s = za = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Kl(c), this.#_() || this.discard(), u;
      }
    if (et = null, s.length > 0) {
      var o = Sr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Xr = null, za = null, this.#_()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Hl(c, u);
      s.length > 0 && /** @type {unknown} */
      et.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Cs = this, Co(a), Co(r), Cs = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      et
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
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
  #y(t, r, a) {
    t.f ^= Xt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Dn | pr)) !== 0, i = l && (o & Xt) !== 0, c = i || (o & hn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Xt : (o & ea) !== 0 ? r.push(s) : Aa(s) && ((o & On) !== 0 && this.#u.add(s), ra(s));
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
      if (s !== null && !((a.f & nn) !== 0 && (a.f & (Vt | Xn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & nn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Qr | On) && !this.async_deriveds.has(l) && (this.#u.delete(l), Ft(l, Vt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), et = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Dl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Gt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & xr) === 0 && (this.current.set(t, [r, a]), Yn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    et = this;
  }
  deactivate() {
    et = null, Yn = null;
  }
  flush() {
    try {
      is = !0, et = this, this.#m();
    } finally {
      Po = 0, Ls = null, Xr = null, za = null, is = !1, et = null, Yn = null, Ir.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(pa);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = ls; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [h, [g, w]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (t && g !== a)
            v.current.set(h, [g, w]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, g] of this.async_deriveds) {
          const w = v.async_deriveds.get(h);
          w && g.promise.then(w.resolve).catch(w.reject);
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
              v.unskip_effect(h, (g) => {
                (g.f & (On | Qr)) !== 0 ? v.schedule(g) : v.#v([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Bl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const w = this.current.get(h);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#p)
              (h.f & (Sn | hn | Ya)) === 0 && Js(h, u, i) && ((h.f & (Qr | On)) !== 0 ? (Ft(h, Vt), v.schedule(h)) : v.#c.add(h));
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
    this.#d || (this.#d = !0, Kn(() => {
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
    return (this.#i ??= El()).promise;
  }
  static ensure() {
    if (et === null) {
      const t = et = new Sr();
      !is && !wa && Kn(() => {
        t.#e || t.flush();
      });
    }
    return et;
  }
  apply() {
    {
      Yn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ls = t, t.b?.is_pending && (t.f & (ea | ns | Tl)) !== 0 && (t.f & Hr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Xr !== null && r === nt && (lt === null || (lt.f & nn) === 0))
        return;
      if ((a & (pr | Dn)) !== 0) {
        if ((a & Xt) === 0)
          return;
        r.f ^= Xt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? ls = r : t.#t = r, r === null ? Kr = t : r.#r = t, this.linked = !1;
    }
  }
}
function ru(e) {
  var t = wa;
  wa = !0;
  try {
    for (var r; ; ) {
      if (Bc(), et === null)
        return (
          /** @type {T} */
          r
        );
      et.flush();
    }
  } finally {
    wa = t;
  }
}
function au() {
  try {
    _c();
  } catch (e) {
    yr(e, Ls);
  }
}
let ur = null;
function Co(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Sn | hn)) === 0 && Aa(a) && (ur = /* @__PURE__ */ new Set(), ra(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Ql(a), ur?.size > 0)) {
        Ir.clear();
        for (const s of ur) {
          if ((s.f & (Sn | hn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Sn | hn)) === 0 && ra(c);
          }
        }
        ur.clear();
      }
    }
    ur = null;
  }
}
function Bl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & nn) !== 0 ? Bl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Qr | On)) !== 0 && (o & Vt) === 0 && Js(s, t, a) && (Ft(s, Vt), Zs(
        /** @type {Effect} */
        s
      ));
    }
}
function Js(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Ka.call(t, s))
        return !0;
      if ((s.f & nn) !== 0 && Js(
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
function Zs(e) {
  et.schedule(e);
}
function Hl(e, t) {
  if (!((e.f & Dn) !== 0 && (e.f & Xt) !== 0)) {
    (e.f & Vt) !== 0 ? t.d.push(e) : (e.f & Xn) !== 0 && t.m.push(e), Ft(e, Xt);
    for (var r = e.first; r !== null; )
      Hl(r, t), r = r.next;
  }
}
function Kl(e) {
  Ft(e, Xt);
  for (var t = e.first; t !== null; )
    Kl(t), t = t.next;
}
let Ga = /* @__PURE__ */ new Set();
const Ir = /* @__PURE__ */ new Map();
let Yl = !1;
function qr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Pl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const r = qr(e);
  return ti(r), r;
}
// @__NO_SIDE_EFFECTS__
function su(e, t = !1, r = !0) {
  const a = qr(e);
  return t || (a.equals = Cl), a;
}
function b(e, t, r = !1) {
  lt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Un || (lt.f & Ya) !== 0) && Ll() && (lt.f & (nn | On | Qr | Ya)) !== 0 && (sr === null || !sr.has(e)) && xc();
  let a = r ? bt(t) : t;
  return na(e, a, za);
}
function na(e, t, r = null) {
  if (!e.equals(t)) {
    Ir.set(e, gr ? t : e.v);
    var a = Sr.ensure();
    if (a.capture(e, t), (e.f & nn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Vt) !== 0 && Vs(s), Yn === null && Gs(s);
    }
    e.wv = ri(), Ul(e, Vt, r), nt !== null && (nt.f & Xt) !== 0 && (nt.f & (Dn | pr)) === 0 && (Pn === null ? _u([e]) : Pn.push(e)), !a.is_fork && Ga.size > 0 && !Yl && ou();
  }
  return t;
}
function ou() {
  Yl = !1;
  for (const e of Ga) {
    (e.f & Xt) !== 0 && Ft(e, Xn);
    let t;
    try {
      t = Aa(e);
    } catch {
      t = !0;
    }
    t && ra(e);
  }
  Ga.clear();
}
function lu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function ya(e) {
  b(e, e.v + 1);
}
function Ul(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Vt) === 0;
      if (c && Ft(l, t), (i & Ya) !== 0)
        Ga.add(
          /** @type {Effect} */
          l
        );
      else if ((i & nn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Yn?.delete(u), (i & Fr) === 0 && (i & In && (nt === null || (nt.f & Ua) === 0) && (l.f |= Fr), Ul(u, Xn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & On) !== 0 && ur !== null && ur.add(d), r !== null ? r.push(d) : Zs(d);
      }
    }
}
function bt(e) {
  if (typeof e != "object" || e === null || Or in e)
    return e;
  const t = Sl(e);
  if (t !== nc && t !== rc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Ws(e), s = /* @__PURE__ */ X(0), o = jr, l = (i) => {
    if (jr === o)
      return i();
    var c = lt, u = jr;
    jn(null), Oo(o);
    var d = i();
    return jn(c), Oo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && wc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ X(u.value);
          return r.set(c, v), v;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ X(Gt));
            r.set(c, d), ya(s);
          }
        } else
          b(u, Gt), ya(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Or)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Zr(i, c)?.writable) && (d = l(() => {
          var g = bt(v ? i[c] : Gt), w = /* @__PURE__ */ X(g);
          return w;
        }), r.set(c, d)), d !== void 0) {
          var h = n(d);
          return h === Gt ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), h = v?.v;
          if (v !== void 0 && h !== Gt)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Or)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Gt || Reflect.has(i, c);
        if (u !== void 0 || nt !== null && (!d || Zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? bt(i[c]) : Gt, g = /* @__PURE__ */ X(h);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === Gt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), h = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var w = r.get(g + "");
            w !== void 0 ? b(w, Gt) : g in i && (w = l(() => /* @__PURE__ */ X(Gt)), r.set(g + "", w));
          }
        if (v === void 0)
          (!h || Zr(i, c)?.writable) && (v = l(() => /* @__PURE__ */ X(void 0)), b(v, bt(u)), r.set(c, v));
        else {
          h = v.v !== Gt;
          var k = l(() => bt(u));
          b(v, k);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !h) {
          if (a && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= y.v && b(y, S + 1);
          }
          ya(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = r.get(v);
          return h === void 0 || h.v !== Gt;
        });
        for (var [u, d] of r)
          d.v !== Gt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        yc();
      }
    }
  );
}
function Lo(e) {
  try {
    if (e !== null && typeof e == "object" && Or in e)
      return e[Or];
  } catch {
  }
  return e;
}
function iu(e, t) {
  return Object.is(Lo(e), Lo(t));
}
var $t, Wl, Gl, Xl;
function cu() {
  if ($t === void 0) {
    $t = window, Wl = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Gl = Zr(t, "firstChild").get, Xl = Zr(t, "nextSibling").get, Ao(e) && (e[As] = void 0, e[Ml] = null, e[Rs] = void 0, e.__e = void 0), Ao(r) && (r[Ps] = void 0);
  }
}
function hr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
  return (
    /** @type {TemplateNode | null} */
    Gl.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ea(e) {
  return (
    /** @type {TemplateNode | null} */
    Xl.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ dr(e);
}
function Ge(e, t = !1) {
  {
    var r = /* @__PURE__ */ dr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ea(r) : r;
  }
}
function p(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ea(a);
  return a;
}
function uu(e) {
  e.textContent = "";
}
function Vl() {
  return !1;
}
function du(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function fu(e) {
  nt === null && (lt === null && mc(), gc()), gr && pc();
}
function vu(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function _r(e, t) {
  var r = nt;
  r !== null && (r.f & hn) !== 0 && (e |= hn);
  var a = {
    ctx: ln,
    deps: null,
    nodes: null,
    f: e | Vt | In,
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
  et?.register_created_effect(a);
  var s = a;
  if ((e & ea) !== 0)
    Xr !== null ? Xr.push(a) : Sr.ensure().schedule(a);
  else if (t !== null) {
    try {
      ra(a);
    } catch (l) {
      throw xn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & la) === 0 && (s = s.first, (e & On) !== 0 && (e & kr) !== 0 && s !== null && (s.f |= kr));
  }
  if (s !== null && (s.parent = r, r !== null && vu(s, r), lt !== null && (lt.f & nn) !== 0 && (e & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      lt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Qs() {
  return lt !== null && !Un;
}
function Ta(e) {
  const t = _r(ns, null);
  return Ft(t, Xt), t.teardown = e, t;
}
function yt(e) {
  fu();
  var t = (
    /** @type {Effect} */
    nt.f
  ), r = !lt && (t & Dn) !== 0 && ln !== null && !ln.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      ln
    );
    (a.e ??= []).push(e);
  } else
    return Jl(e);
}
function Jl(e) {
  return _r(ea | ic, e);
}
function hu(e) {
  Sr.ensure();
  const t = _r(pr | la, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Dr(t, () => {
      xn(t), a(void 0);
    }) : (xn(t), a(void 0));
  });
}
function ia(e) {
  return _r(ea, e);
}
function pu(e) {
  return _r(Qr | la, e);
}
function rs(e, t = 0) {
  return _r(ns | t, e);
}
function D(e, t = [], r = [], a = []) {
  Zc(a, t, r, (s) => {
    _r(ns, () => {
      e(...s.map(n));
    });
  });
}
function Ma(e, t = 0) {
  var r = _r(On | t, e);
  return r;
}
function Ln(e) {
  return _r(Dn | la, e);
}
function Zl(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = gr, a = lt;
    No(!0), jn(null);
    try {
      t.call(null);
    } finally {
      No(r), jn(a);
    }
  }
}
function $s(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && lr(() => {
      s.abort(Sa);
    });
    var a = r.next;
    (r.f & pr) !== 0 ? r.parent = null : xn(r, t), r = a;
  }
}
function gu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Dn) === 0 && xn(t), t = r;
  }
}
function xn(e, t = !0) {
  var r = !1;
  (t || (e.f & lc) !== 0) && e.nodes !== null && e.nodes.end !== null && (mu(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ms, $s(e, t && !r), ka(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Zl(e), e.f ^= Ms, e.f |= Sn;
  var s = e.parent;
  s !== null && s.first !== null && Ql(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function mu(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ea(e);
    e.remove(), e = r;
  }
}
function Ql(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Dr(e, t, r = !0) {
  var a = [];
  $l(e, a, !0);
  var s = () => {
    r && xn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function $l(e, t, r) {
  if ((e.f & hn) === 0) {
    e.f ^= hn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & pr) === 0) {
        var l = (s.f & kr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Dn) !== 0 && (e.f & On) !== 0;
        $l(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Xa(e) {
  ei(e, !0);
}
function ei(e, t) {
  if ((e.f & hn) !== 0) {
    e.f ^= hn, (e.f & Xt) === 0 && (Ft(e, Vt), Sr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & kr) !== 0 || (r.f & Dn) !== 0;
      ei(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function eo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ea(r);
      t.append(r), r = s;
    }
}
let Fa = !1, gr = !1;
function No(e) {
  gr = e;
}
let lt = null, Un = !1;
function jn(e) {
  lt = e;
}
let nt = null;
function or(e) {
  nt = e;
}
let sr = null;
function ti(e) {
  lt !== null && (sr ??= /* @__PURE__ */ new Set()).add(e);
}
let yn = null, kn = 0, Pn = null;
function _u(e) {
  Pn = e;
}
let ni = 1, Lr = 0, jr = Lr;
function Oo(e) {
  jr = e;
}
function ri() {
  return ++ni;
}
function Aa(e) {
  var t = e.f;
  if ((t & Vt) !== 0)
    return !0;
  if (t & nn && (e.f &= ~Fr), (t & Xn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Aa(
        /** @type {Derived} */
        o
      ) && Fl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & In) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Yn === null && Ft(e, Xt);
  }
  return !1;
}
function ai(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(sr !== null && sr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & nn) !== 0 ? ai(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Ft(o, Vt) : (o.f & Xt) !== 0 && Ft(o, Xn), Zs(
        /** @type {Effect} */
        o
      ));
    }
}
function si(e) {
  var t = yn, r = kn, a = Pn, s = lt, o = sr, l = ln, i = Un, c = jr, u = e.f;
  yn = /** @type {null | Value[]} */
  null, kn = 0, Pn = null, lt = (u & (Dn | pr)) === 0 ? e : null, sr = null, ta(e.ctx), Un = !1, jr = ++Lr, e.ac !== null && (lr(() => {
    e.ac.abort(Sa);
  }), e.ac = null);
  try {
    e.f |= Ua;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= Hr;
    var h = e.deps, g = et?.is_fork;
    if (yn !== null) {
      var w;
      if (g || ka(e, kn), h !== null && kn > 0)
        for (h.length = kn + yn.length, w = 0; w < yn.length; w++)
          h[kn + w] = yn[w];
      else
        e.deps = h = yn;
      if (Qs() && (e.f & In) !== 0)
        for (w = kn; w < h.length; w++)
          (h[w].reactions ??= []).push(e);
    } else !g && h !== null && kn < h.length && (ka(e, kn), h.length = kn);
    if (Ll() && Pn !== null && !Un && h !== null && (e.f & (nn | Xn | Vt)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Pn.length; w++)
        ai(
          Pn[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Lr++, s.deps !== null)
        for (let k = 0; k < r; k += 1)
          s.deps[k].rv = Lr;
      if (t !== null)
        for (const k of t)
          k.rv = Lr;
      Pn !== null && (a === null ? a = Pn : a.push(.../** @type {Source[]} */
      Pn));
    }
    return (e.f & xr) !== 0 && (e.f ^= xr), v;
  } catch (k) {
    return Ol(k);
  } finally {
    e.f ^= Ua, yn = t, kn = r, Pn = a, lt = s, sr = o, ta(l), Un = i, jr = c;
  }
}
function bu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = $i.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & nn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (yn === null || !Ka.call(yn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & In) !== 0 && (o.f ^= In, o.f &= ~Fr), o.v !== Gt && Gs(o), o.ac !== null && lr(() => {
      o.ac.abort(Sa), o.ac = null, Ft(o, Vt);
    }), tu(o), ka(o, 0);
  }
}
function ka(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      bu(e, r[a]);
}
function ra(e) {
  var t = e.f;
  if ((t & Sn) === 0) {
    Ft(e, Xt);
    var r = nt, a = Fa;
    nt = e, Fa = (t & (Dn | pr)) === 0;
    try {
      (t & (On | Tl)) !== 0 ? gu(e) : $s(e), Zl(e);
      var s = si(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ni;
      var o;
    } finally {
      Fa = a, nt = r;
    }
  }
}
async function Er() {
  await Promise.resolve(), ru();
}
function n(e) {
  var t = e.f, r = (t & nn) !== 0;
  if (lt !== null && !Un) {
    var a = nt !== null && (nt.f & Sn) !== 0;
    if (!a && (sr === null || !sr.has(e))) {
      var s = lt.deps;
      if ((lt.f & Ua) !== 0)
        e.rv < Lr && (e.rv = Lr, yn === null && s !== null && s[kn] === e ? kn++ : yn === null ? yn = [e] : yn.push(e));
      else {
        lt.deps ??= [], Ka.call(lt.deps, e) || lt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [lt] : Ka.call(o, lt) || o.push(lt);
      }
    }
  }
  if (gr && Ir.has(e))
    return Ir.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (gr) {
      var i = l.v;
      return ((l.f & Xt) === 0 && l.reactions !== null || li(l)) && (i = Vs(l)), Ir.set(l, i), i;
    }
    var c = (l.f & In) === 0 && !Un && lt !== null && (Fa || (lt.f & In) !== 0), u = (l.f & Hr) === 0;
    Aa(l) && (c && (l.f |= In), Fl(l)), c && !u && (ql(l), oi(l));
  }
  if (Yn?.has(e))
    return Yn.get(e);
  if ((e.f & xr) !== 0)
    throw e.v;
  return e.v;
}
function oi(e) {
  if (e.f |= In, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & nn) !== 0 && (t.f & In) === 0 && (ql(
        /** @type {Derived} */
        t
      ), oi(
        /** @type {Derived} */
        t
      ));
}
function li(e) {
  if (e.v === Gt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Ir.has(t) || (t.f & nn) !== 0 && li(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function on(e) {
  var t = Un;
  try {
    return Un = !0, e();
  } finally {
    Un = t;
  }
}
const wu = ["touchstart", "touchmove"];
function yu(e) {
  return wu.includes(e);
}
const ga = Symbol("events"), ii = /* @__PURE__ */ new Set(), Ns = /* @__PURE__ */ new Set();
function xu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Os.call(t, o), !o.cancelBubble)
      return lr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Kn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function kt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = xu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ta(() => {
    t.removeEventListener(e, l, o);
  });
}
function Q(e, t, r) {
  (t[ga] ??= {})[e] = r;
}
function St(e) {
  for (var t = 0; t < e.length; t++)
    ii.add(e[t]);
  for (var r of Ns)
    r(e);
}
let Io = null;
function Os(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Io = e;
  var l = 0, i = Io === e && e[ga];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ga] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    ec(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = lt, v = nt;
    jn(null), or(null);
    try {
      for (var h, g = []; o !== null && o !== t; ) {
        try {
          var w = o[ga]?.[a];
          w != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && w.call(o, e);
        } catch (k) {
          h ? g.push(k) : h = k;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let k of g)
          queueMicrotask(() => {
            throw k;
          });
        throw h;
      }
    } finally {
      e[ga] = t, delete e.currentTarget, jn(d), or(v);
    }
  }
}
const ku = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Su(e) {
  return (
    /** @type {string} */
    ku?.createHTML(e) ?? e
  );
}
function ci(e) {
  var t = du("template");
  return t.innerHTML = Su(e.replaceAll("<!>", "<!---->")), t.content;
}
function aa(e, t) {
  var r = (
    /** @type {Effect} */
    nt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function L(e, t) {
  var r = (t & Rl) !== 0, a = (t & Ic) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = ci(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ dr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Wl ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      aa(i, c);
    } else
      aa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Eu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Rl) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        ci(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ dr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ dr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ dr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ dr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      aa(d, v);
    } else
      aa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Tn(e, t) {
  return /* @__PURE__ */ Eu(e, t, "svg");
}
function en(e = "") {
  {
    var t = hr(e + "");
    return aa(t, t), t;
  }
}
function Wn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = hr();
  return e.append(t, r), aa(t, r), e;
}
function x(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Is = !0;
function O(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ps] ??= e.nodeValue) && (e[Ps] = r, e.nodeValue = `${r}`);
}
function Tu(e, t) {
  return Mu(e, t);
}
const La = /* @__PURE__ */ new Map();
function Mu(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  cu();
  var c = void 0, u = hu(() => {
    var d = r ?? t.appendChild(hr());
    Vc(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        gt({});
        var w = (
          /** @type {ComponentContext} */
          ln
        );
        o && (w.c = o), s && (a.$$events = s), Is = l, c = e(g, a) || {}, Is = !0, mt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var w = 0; w < g.length; w++) {
        var k = g[w];
        if (!v.has(k)) {
          v.add(k);
          var m = yu(k);
          for (const P of [t, document]) {
            var y = La.get(P);
            y === void 0 && (y = /* @__PURE__ */ new Map(), La.set(P, y));
            var S = y.get(k);
            S === void 0 ? (P.addEventListener(k, Os, { passive: m }), y.set(k, 1)) : y.set(k, S + 1);
          }
        }
      }
    };
    return h(ts(ii)), Ns.add(h), () => {
      for (var g of v)
        for (const m of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            La.get(m)
          ), k = (
            /** @type {number} */
            w.get(g)
          );
          --k == 0 ? (m.removeEventListener(g, Os), w.delete(g), w.size === 0 && La.delete(m)) : w.set(g, k);
        }
      Ns.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Au.set(c, u), c;
}
let Au = /* @__PURE__ */ new WeakMap();
class to {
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
        Xa(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Xa(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (xn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            eo(l, u), u.append(hr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            xn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Dr(l, i, !1)) : i();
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
      r.includes(a) || (xn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      et
    ), s = Vl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = hr();
        o.append(l), this.#t.set(t, {
          effect: Ln(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Ln(() => r(this.anchor))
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
function V(e, t, r = !1) {
  var a = new to(e), s = r ? kr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ma(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Ru = Symbol("NaN");
function Ds(e, t, r) {
  var a = new to(e);
  Ma(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Ru), a.ensure(s, r);
  });
}
function rr(e, t) {
  return t;
}
function Pu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    Dr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            js(e, ts(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      uu(d), d.append(u), e.items.clear();
    }
    js(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function js(e, t, r = !0) {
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
      o.f |= ar;
      const l = document.createDocumentFragment();
      eo(o, l);
    } else
      xn(t[s], r);
  }
}
var Do;
function it(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Al) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(hr());
  }
  var d = null, v = /* @__PURE__ */ Xs(() => {
    var P = r();
    return (
      /** @type {V[]} */
      Ws(P) ? P : P == null ? [] : ts(P)
    );
  }), h, g = /* @__PURE__ */ new Map(), w = !0;
  function k(P) {
    (S.effect.f & Sn) === 0 && (S.pending.delete(P), S.fallback = d, Cu(S, h, l, t, a), d !== null && (h.length === 0 ? (d.f & ar) === 0 ? Xa(d) : (d.f ^= ar, ma(d, null, l)) : Dr(d, () => {
      d = null;
    })));
  }
  function m(P) {
    S.pending.delete(P);
  }
  var y = Ma(() => {
    h = /** @type {V[]} */
    n(v);
    for (var P = h.length, M = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      et
    ), N = Vl(), j = 0; j < P; j += 1) {
      var W = h[j], z = a(W, j), R = w ? null : i.get(z);
      R ? (R.v && na(R.v, W), R.i && na(R.i, j), N && C.unskip_effect(R.e)) : (R = Lu(
        i,
        w ? l : Do ??= hr(),
        W,
        z,
        j,
        s,
        t,
        r
      ), w || (R.e.f |= ar), i.set(z, R)), M.add(z);
    }
    if (P === 0 && o && !d && (w ? d = Ln(() => o(l)) : (d = Ln(() => o(Do ??= hr())), d.f |= ar)), P > M.size && hc(), !w)
      if (g.set(C, M), N) {
        for (const [I, q] of i)
          M.has(I) || C.skip_effect(q.e);
        C.oncommit(k), C.ondiscard(m);
      } else
        k(C);
    n(v);
  }), S = { effect: y, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function fa(e) {
  for (; e !== null && (e.f & Dn) === 0; )
    e = e.next;
  return e;
}
function Cu(e, t, r, a, s) {
  var o = (a & Tc) !== 0, l = t.length, i = e.items, c = fa(e.effect.first), u, d = null, v, h = [], g = [], w, k, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      w = t[y], k = s(w, y), m = /** @type {EachItem} */
      i.get(k).e, (m.f & ar) === 0 && (m.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (w = t[y], k = s(w, y), m = /** @type {EachItem} */
    i.get(k).e, e.outrogroups !== null)
      for (const R of e.outrogroups)
        R.pending.delete(m), R.done.delete(m);
    if ((m.f & hn) !== 0 && (Xa(m), o && (m.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & ar) !== 0)
      if (m.f ^= ar, m === c)
        ma(m, null, r);
      else {
        var S = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), wr(e, d, m), wr(e, m, S), ma(m, S, r), d = m, h = [], g = [], c = fa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < g.length) {
          var P = g[0], M;
          d = P.prev;
          var C = h[0], N = h[h.length - 1];
          for (M = 0; M < h.length; M += 1)
            ma(h[M], P, r);
          for (M = 0; M < g.length; M += 1)
            u.delete(g[M]);
          wr(e, C.prev, N.next), wr(e, d, C), wr(e, N, P), c = P, d = N, y -= 1, h = [], g = [];
        } else
          u.delete(m), ma(m, c, r), wr(e, m.prev, m.next), wr(e, m, d === null ? e.effect.first : d.next), wr(e, d, m), d = m;
        continue;
      }
      for (h = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = fa(c.next);
      if (c === null)
        continue;
    }
    (m.f & ar) === 0 && h.push(m), d = m, c = fa(m.next);
  }
  if (e.outrogroups !== null) {
    for (const R of e.outrogroups)
      R.pending.size === 0 && (js(e, ts(R.done)), e.outrogroups?.delete(R));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var j = [];
    if (u !== void 0)
      for (m of u)
        (m.f & hn) === 0 && j.push(m);
    for (; c !== null; )
      (c.f & hn) === 0 && c !== e.fallback && j.push(c), c = fa(c.next);
    var W = j.length;
    if (W > 0) {
      var z = (a & Al) !== 0 && l === 0 ? r : null;
      if (o) {
        for (y = 0; y < W; y += 1)
          j[y].nodes?.a?.measure();
        for (y = 0; y < W; y += 1)
          j[y].nodes?.a?.fix();
      }
      Pu(e, j, z);
    }
  }
  o && Kn(() => {
    if (v !== void 0)
      for (m of v)
        m.nodes?.a?.apply();
  });
}
function Lu(e, t, r, a, s, o, l, i) {
  var c = (l & Sc) !== 0 ? (l & Mc) === 0 ? /* @__PURE__ */ su(r, !1, !1) : qr(r) : null, u = (l & Ec) !== 0 ? qr(s) : null;
  return {
    v: c,
    i: u,
    e: Ln(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ma(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & ar) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ea(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function wr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function as(e, t, ...r) {
  var a = new to(e);
  Ma(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, kr);
}
const Nu = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Nu(),
  tasks: /* @__PURE__ */ new Set()
};
function ui() {
  const e = fr.now();
  fr.tasks.forEach((t) => {
    t.c(e) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(ui);
}
function Ou(e) {
  let t;
  return fr.tasks.size === 0 && fr.tick(ui), {
    promise: new Promise((r) => {
      fr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      fr.tasks.delete(t);
    }
  };
}
function Na(e, t) {
  lr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Iu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function jo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Iu(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Du = (e) => e;
function ju(e, t, r) {
  var a = (
    /** @type {Effect} */
    nt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        i = Va(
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
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = v;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var w = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            h.transform = h.transform ? `${h.transform} ${w}` : w;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function Tr(e, t, r, a) {
  var s = (e & Lc) !== 0, o = (e & Nc) !== 0, l = s && o, i = (e & Oc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, h, g;
  function w() {
    return lr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var k = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = Va(
        t,
        w(),
        g,
        1,
        () => {
          Na(t, "introstart");
        },
        () => {
          Na(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(P) {
      if (!o) {
        P?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Va(
        t,
        w(),
        h,
        0,
        () => {
          Na(t, "outrostart");
        },
        () => {
          Na(t, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    nt
  );
  if ((m.nodes.t ??= []).push(k), s && Is) {
    var y = i;
    if (!y) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & kr) !== 0; )
        for (; (S = S.parent) && (S.f & On) === 0; )
          ;
      y = !S || (S.f & Hr) !== 0;
    }
    y && ia(() => {
      on(() => k.in());
    });
  }
}
function Va(e, t, r, a, s, o) {
  var l = a === 1;
  if (ac(t)) {
    var i, c = !1;
    return Kn(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = Va(e, y, r, a, s, o);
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
      abort: vn,
      deactivate: vn,
      reset: vn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = Du } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var w = jo(d(0, 1));
    g.push(w, w);
  }
  var k = () => 1 - a, m = e.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - y, P = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), M = [];
    if (P > 0) {
      var C = !1;
      if (d)
        for (var N = Math.ceil(P / 16.666666666666668), j = 0; j <= N; j += 1) {
          var W = y + S * h(j / N), z = jo(d(W, 1 - W));
          M.push(z), C ||= z.overflow === "hidden";
        }
      C && (e.style.overflow = "hidden"), k = () => {
        var R = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + S * h(R / P);
      }, v && Ou(() => {
        if (m.playState !== "running") return !1;
        var R = k();
        return v(R, 1 - R), !0;
      });
    }
    m = e.animate(M, { duration: P, fill: "forwards" }), m.onfinish = () => {
      k = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = vn);
    },
    deactivate: () => {
      o = vn;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => k()
  };
}
function Yt(e, t, r) {
  ia(() => {
    var a = on(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function di(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = di(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function zu() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = di(e)) && (a && (a += " "), a += t);
  return a;
}
function no(e) {
  return typeof e == "object" ? zu(e) : e ?? "";
}
const zo = [...` 	
\r\f \v\uFEFF`];
function Fu(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || zo.includes(a[l - 1])) && (i === a.length || zo.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Fo(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function qu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Fo(a)), s && (r += Fo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Le(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[As]
  );
  if (l !== r || l === void 0) {
    var i = Fu(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[As] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function cs(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function xt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Rs]
  );
  if (s !== t) {
    var o = qu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Rs] = t;
  } else a && (Array.isArray(a) ? (cs(e, r?.[0], a[0]), cs(e, r?.[1], a[1], "important")) : cs(e, r, a));
  return a;
}
function _a(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Ws(t))
      return zc();
    for (var a of e.options)
      a.selected = t.includes(qo(a));
    return;
  }
  for (a of e.options) {
    var s = qo(a);
    if (iu(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Oa(e) {
  var t = new MutationObserver(() => {
    "__value" in e && _a(e, e.__value);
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
  }), Ta(() => {
    t.disconnect();
  });
}
function qo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Bu = Symbol("is custom element"), Hu = Symbol("is html"), Ku = dc ? "progress" : "PROGRESS";
function Gr(e, t) {
  var r = ro(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Ku) || (e.value = t ?? "");
}
function Yu(e, t) {
  var r = ro(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function le(e, t, r, a) {
  var s = ro(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[uc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Uu(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function ro(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ml] ??= {
      [Bu]: e.nodeName.includes("-"),
      [Hu]: e.namespaceURI === Dc
    }
  );
}
var Bo = /* @__PURE__ */ new Map();
function Uu(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Bo.get(t);
  if (r) return r;
  Bo.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = tc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Sl(s);
  }
  return r;
}
function fi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Wc(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = us(e) ? ds(o) : o, r(o), et !== null && a.add(et), await Er(), o !== (o = t())) {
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
  on(t) == null && e.value && (r(us(e) ? ds(e.value) : e.value), et !== null && a.add(et)), rs(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        et
      );
      if (a.has(o))
        return;
    }
    us(e) && s === ds(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function us(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ds(e) {
  return e === "" ? null : +e;
}
class ao {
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
          ao.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Wu = /* @__PURE__ */ new ao({
  box: "border-box"
});
function Br(e, t, r) {
  var a = Wu.observe(e, () => r(e[t]));
  ia(() => (on(() => r(e[t])), a));
}
function fs(e, t) {
  return e === t || e?.[Or] === t;
}
function cn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    ln.r
  ), o = (
    /** @type {Effect} */
    nt
  );
  return ia(() => {
    var l, i;
    return rs(() => {
      l = i, i = [], on(() => {
        fs(r(...i), e) || (t(e, ...i), l && fs(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ms; )
        c = c.parent;
      const u = () => {
        i && fs(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function Gu(e, t, r = t) {
  var a = e === "x", s = () => lr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  rs(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ia(s), Ta(() => {
    removeEventListener("scroll", s);
  });
}
function vi(e, t) {
  Uc(window, ["resize"], () => lr(() => t(window[e])));
}
function ae(e, t, r, a) {
  var s = !0, o = (r & Pc) !== 0, l = (r & Cc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ xa(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var h = Or in e || cc in e;
    v = Zr(e, t)?.set ?? (h && t in e ? (M) => e[t] = M : void 0);
  }
  var g, w = !1;
  o ? [g, w] = Kc(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (bc(), v(g)));
  var k;
  if (k = () => {
    var M = (
      /** @type {V} */
      e[t]
    );
    return M === void 0 ? d() : (c = !0, M);
  }, (r & Rc) === 0)
    return k;
  if (v) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, C) {
        return arguments.length > 0 ? ((!C || m || w) && v(C ? k() : M), M) : k();
      })
    );
  }
  var y = !1, S = ((r & Ac) !== 0 ? xa : Xs)(() => (y = !1, k()));
  o && n(S);
  var P = (
    /** @type {Effect} */
    nt
  );
  return (
    /** @type {() => V} */
    (function(M, C) {
      if (arguments.length > 0) {
        const N = C ? n(S) : o ? bt(M) : M;
        return b(S, N), y = !0, i !== void 0 && (i = N), M;
      }
      return gr && y || (P.f & Sn) !== 0 ? S.v : n(S);
    })
  );
}
function pn(e) {
  ln === null && fc(), yt(() => {
    const t = on(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Xu = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Xu);
function Vu(e) {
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
async function tr(e, t = {}) {
  const r = await fetch(e + Vu(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Mr(e, t) {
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
function Ho(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Nt = {
  // --- reads
  photos: (e) => tr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => tr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => tr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => tr("/api/triage/counts", { ...Ho(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => tr("/api/triage/files"),
  screen: (e, t = {}) => tr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => tr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => tr("/api/triage/page", { ...Ho(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => tr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Mr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Mr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Mr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Mr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Mr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Mr("/api/reveal", { id: e }),
  revealOrigin: (e) => Mr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => tr("/api/triage/rebuild")
};
function Ju() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Zu(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Ko = ["B", "KB", "MB", "GB", "TB"];
function En(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Ko.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Ko[r]}`;
}
function tt(e) {
  return (Number(e) || 0).toLocaleString();
}
function zr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
const Qu = new Intl.DateTimeFormat(void 0, { month: "long", year: "numeric" }), $u = new Intl.DateTimeFormat(void 0, { month: "short", year: "numeric" });
function so(e, t = !1) {
  if (!e) return "No date";
  const [r, a] = e.split("-").map(Number);
  return (t ? $u : Qu).format(new Date(r, a - 1));
}
const ed = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "long" }), td = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), nd = new Intl.DateTimeFormat(void 0, { weekday: "long" });
function Yo(e, t = !1) {
  if (!e) return { name: "No date", weekday: "" };
  const [r, a, s] = e.split("-").map(Number), o = new Date(r, a - 1, s);
  return { name: (t ? td : ed).format(o), weekday: nd.format(o) };
}
async function cr(e, t) {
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
const Uo = 2e3, Cn = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (e) => cr("/scan", e === void 0 ? {} : { source: e }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Uo)
      await cr("/choose", { [e]: t.slice(r, r + Uo) });
  }
}, zs = (e) => `/api/import/t/${e.s}.webp`, rd = (e) => `/api/import/p/${e.s}.webp`, ad = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ja = (e) => ad[e.hint], hi = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Fs = (e) => e ? zr(e) : "No reliable date";
function sd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ss(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const qs = (e, t, r = t + "s") => `${tt(e)} ${e === 1 ? t : r}`, Bs = (e, t) => [e && qs(e, "photo"), t && qs(t, "video")].filter(Boolean).join(" and "), Hs = "http://www.w3.org/2000/svg", Pr = {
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
}, vr = {
  ...Pr,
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
}, od = [
  { dark: "tint", light: "tintLight", base: Pr },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], Ks = /* @__PURE__ */ new Set();
let Hn = { ...vr };
function ld() {
  return Hn;
}
function vs(e) {
  Hn = ud(e), oo();
  for (const t of Ks) t(Hn);
  return Hn;
}
function id(e) {
  return Ks.add(e), () => Ks.delete(e);
}
function ba(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function cd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: tn(ba(e.r, t.r), 0, 255),
    g: tn(ba(e.g, t.g), 0, 255),
    b: tn(ba(e.b, t.b), 0, 255),
    a: tn(ba(e.a, t.a), 0, 1)
  };
}
function ud(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(vr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = cd(t[a], s) : r[a] = ba(t[a], s);
  return r;
}
function Rn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${zt(a, 3)})`;
}
function zt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Wo(e, t) {
  const r = 0.4 + tn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - tn(t, 0, 100) / 100) };
}
function Go(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? tn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return tn(o ** (0.1 + tn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const dd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function fd(e, t, r) {
  const a = tn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const w = g / u * (Math.PI / 2);
    d.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const v = [], h = (g, w, k, m) => {
    let y = Math.atan2(g, -w);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(m, k);
    S < 0 && (S += Math.PI * 2);
    const P = zt(Go(S, r), 3);
    v.push(`rgba(255, 255, 255, ${P}) ${zt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, w, k] of dd)
    for (let m = 0; m <= u; m++) {
      const [y, S] = d[k ? u - m : m];
      h(g * (i + y), w * (c + S), g * y ** (a - 1), -w * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${zt(Go(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function oo() {
  const e = Hn, t = document.documentElement.style, r = Wo(e.refFresnelRange, e.refFresnelHardness), a = Wo(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${zt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${zt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Rn(e.tint)), t.setProperty("--glass-tint-light", Rn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Rn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Rn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Rn(e.control)), t.setProperty("--glass-ctl-light", Rn(e.controlLight)), t.setProperty("--glass-text-dark", Rn(e.ink)), t.setProperty("--glass-text-light", Rn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Rn(e.tally)), t.setProperty("--glass-tint-tally-light", Rn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Rn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Rn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${zt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${zt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${zt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${zt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${zt(e.shadowX)}px ${zt(-e.shadowY)}px ${zt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(zt(tn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${zt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(zt(Math.log2(tn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${zt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${zt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${zt(tn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${zt(a.width)}px`), t.setProperty("--glass-glare-blur", `${zt(a.blur)}px`);
}
function tn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function vd(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const hd = 0.75;
function pd(e, t, r) {
  const a = e / 2, s = t / 2, o = tn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (h, g) => vd(h - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, w = Math.asin(tn(g * g, 0, 1)), k = Math.asin(tn(Math.sin(w) / c, 0, 1));
    v[h] = Math.tan(w - k) * i;
  }
  return (h, g) => {
    const w = Math.max(-u(h, g), hd);
    if (w >= i) return null;
    const k = v[Math.round(w / i * d)];
    if (k === 0) return null;
    const m = 0.75, y = u(h + m, g) - u(h - m, g), S = u(h, g + m) - u(h, g - m), P = Math.hypot(y, S);
    if (P === 0) return null;
    const M = -k / P;
    return { dx: y * M, dy: S * M };
  };
}
function gd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let k = 0; k < o; k++)
    for (let m = 0; m < s; m++) {
      const y = a((m + 0.5) / r, (k + 0.5) / r);
      if (!y) continue;
      const S = k * s + m;
      v[S] = y.dx, h[S] = y.dy;
      const P = Math.hypot(y.dx, y.dy);
      P > g && (g = P);
    }
  const w = g > 0 ? 127 / g : 0;
  for (let k = 0; k < d; k++) {
    const m = k * 4;
    u[m] = 128 + tn(Math.round(v[k] * w), -127, 127), u[m + 1] = 128 + tn(Math.round(h[k] * w), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const hs = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ps(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${zt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const md = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Yr = null, _d = 0;
function bd() {
  if (Yr) return Yr;
  const e = document.createElementNS(Hs, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Yr = document.createElementNS(Hs, "defs"), e.appendChild(Yr), document.body.appendChild(e), Yr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${md}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Yr;
}
function Ut(e) {
  const t = `glass-refract-${++_d}`, r = document.createElementNS(Hs, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), bd().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function h() {
    const M = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return M.endsWith("px") ? { ...Hn, shapeRadius: Number.parseFloat(M) } : Hn;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", fd(a, s, h()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const M = h(), C = gd(a, s, o, pd(a, s, M)), N = M.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${C.url}" result="map"/>` + ps(C.scale * (1 + N), hs[0], "r") + ps(C.scale, hs[1], "g") + ps(C.scale * (1 - N), hs[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const j = getComputedStyle(e).backdropFilter.includes("url(");
    j || (d = "", v()), e.classList.toggle("bends", j), u = c.map((W) => Hn[W]).join(" ");
  }
  function k() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const m = new ResizeObserver(([M]) => {
    const C = M.borderBoxSize?.[0], N = C ? { w: Math.round(C.inlineSize), h: Math.round(C.blockSize) } : { w: Math.round(M.contentRect.width), h: Math.round(M.contentRect.height) };
    N.w === a && N.h === s || (a = N.w, s = N.h, g(), k());
  });
  m.observe(e);
  let y = null;
  function S() {
    y?.removeEventListener("change", S), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", S), k();
  }
  S();
  const P = id(() => {
    g(), c.map((M) => Hn[M]).join(" ") !== u ? k() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), m.disconnect(), y.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var wd = /* @__PURE__ */ L('<h2 class="svelte-6fjrsh"> </h2>'), yd = /* @__PURE__ */ L("<section><!> <!></section>");
function lo(e, t) {
  let r = ae(t, "title", 3, ""), a = ae(t, "middle", 3, !1);
  var s = yd();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = wd(), v = f(d);
      D(() => O(v, r())), x(u, d);
    };
    V(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  as(c, () => t.children), Yt(s, (u) => Ut?.(u)), D(() => o = Le(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), x(e, s);
}
var xd = /* @__PURE__ */ L('<span class="where svelte-7wjaef"> </span>'), kd = /* @__PURE__ */ Tn('<path d="m15 25 6.5 6.5L34 18"></path>'), Sd = /* @__PURE__ */ Tn('<path d="M24 14v13M24 33.5v.1"></path>'), Ed = /* @__PURE__ */ L(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Td = /* @__PURE__ */ L(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Md = /* @__PURE__ */ L('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Ad = /* @__PURE__ */ L('<li class="dim svelte-7wjaef"> </li>'), Rd = /* @__PURE__ */ L('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Pd = /* @__PURE__ */ L('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Cd = /* @__PURE__ */ L('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Ld(e, t) {
  gt(t, !0);
  const r = (i) => {
    var c = xd(), u = f(c);
    D(
      (d) => {
        le(c, "title", t.batch.source), O(u, d);
      },
      [() => ss(t.batch.source)]
    ), x(i, c);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      Bs(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && En(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && tt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && tt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && tt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && tt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && tt(n(s))
    ]
  ].filter((i) => i[1]));
  lo(e, {
    middle: !0,
    children: (i, c) => {
      var u = Cd(), d = Ge(u);
      let v;
      var h = p(f(d));
      {
        var g = (W) => {
          var z = kd();
          x(W, z);
        }, w = (W) => {
          var z = Sd();
          x(W, z);
        };
        V(h, (W) => {
          n(a).complete ? W(g) : W(w, -1);
        });
      }
      var k = p(d, 2);
      {
        var m = (W) => {
          var z = Ed(), R = p(Ge(z), 2), I = p(f(R));
          r(I), x(W, z);
        }, y = (W) => {
          var z = Td(), R = p(Ge(z), 2), I = f(R);
          r(I), x(W, z);
        }, S = (W) => {
          var z = Rd(), R = p(Ge(z), 2), I = f(R), q = p(I);
          r(q);
          var Y = p(q), te = p(R, 2), _e = f(te);
          it(_e, 17, () => n(a).problems, ($) => $.name + $.why, ($, we) => {
            var ue = Md(), oe = f(ue), de = f(oe), B = p(oe, 2), re = f(B);
            D(() => {
              O(de, n(we).name), O(re, n(we).why);
            }), x($, ue);
          });
          var ie = p(_e, 2);
          {
            var se = ($) => {
              var we = Ad(), ue = f(we);
              D((oe) => O(ue, `and ${oe ?? ""} more`), [
                () => tt(n(a).problem_count - n(a).problems.length)
              ]), x($, we);
            };
            V(ie, ($) => {
              n(a).problem_count > n(a).problems.length && $(se);
            });
          }
          D(
            ($) => {
              O(I, `${$ ?? ""} in `), O(Y, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => qs(n(a).problem_count, "file")]
          ), x(W, z);
        };
        V(k, (W) => {
          n(a).complete ? W(m) : n(a).checked ? W(S, -1) : W(y, 1);
        });
      }
      var P = p(k, 2);
      it(P, 21, () => n(l), ([W, z]) => W, (W, z) => {
        var R = /* @__PURE__ */ F(() => Nr(n(z), 2));
        let I = () => n(R)[0], q = () => n(R)[1];
        var Y = Pd(), te = f(Y), _e = f(te), ie = p(te), se = f(ie);
        D(() => {
          O(_e, I()), O(se, q());
        }), x(W, Y);
      });
      var M = p(P, 2), C = f(M), N = p(C, 2), j = f(N);
      D(() => {
        v = Le(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), O(j, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Q("click", C, function(...W) {
        t.onread?.apply(this, W);
      }), Q("click", N, () => {
        t.onread(), location.assign("/");
      }), x(i, u);
    },
    $$slots: { default: !0 }
  }), mt();
}
St(["click"]);
const Nd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function pi(e) {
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
  const o = va(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Nd[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = va(d)[va(d).indexOf(t) + u];
    else if (d) {
      const v = va(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? va(h) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function va(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Za(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Qa(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Od = /* @__PURE__ */ L('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Id = /* @__PURE__ */ L('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function gi(e, t) {
  gt(t, !0);
  let r = ae(t, "items", 19, () => []), a = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  yt(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), pn(() => {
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
  var c = Id();
  kt("pointerdown", $t, (d) => n(s) && !n(s).contains(d.target) && a()()), kt("scroll", $t, () => a()()), kt("blur", $t, () => a()()), kt("keydown", $t, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  it(c, 21, r, (d) => d.label, (d, v) => {
    var h = Od(), g = f(h), w = f(g);
    D(() => O(w, n(v).label)), Q("click", h, () => i(n(v))), x(d, h);
  }), cn(c, (d) => b(s, d), () => n(s)), Yt(c, (d) => Ut?.(d)), D(() => u = xt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    pi?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), Tr(1, c, () => Za, () => ({ duration: 140 })), Tr(2, c, () => Za, () => ({ duration: 90 })), x(e, c), mt();
}
St(["keydown", "contextmenu", "click"]);
var Dd = /* @__PURE__ */ L('<button class="menu svelte-boz1c"> </button>'), jd = /* @__PURE__ */ L('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function gs(e, t) {
  gt(t, !0);
  let r = ae(t, "no", 3, "Keep reviewing"), a = ae(t, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  yt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = jd(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  as(u, () => t.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (m) => {
      var y = Dd(), S = f(y);
      D(() => O(S, r())), Q("click", y, function(...P) {
        t.onno?.apply(this, P);
      }), x(m, y);
    };
    V(v, (m) => {
      r() && m(h);
    });
  }
  var g = p(v, 2);
  let w;
  var k = f(g);
  Yt(o, (m) => Ut?.(m)), cn(o, (m) => b(s, m), () => n(s)), D(() => {
    le(o, "aria-label", t.title), O(c, t.title), w = Le(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), O(k, t.yes);
  }), kt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), Q("click", o, (m) => m.target === n(s) && t.onno()), Q("keydown", o, (m) => m.stopPropagation()), Q("click", g, function(...m) {
    t.onyes?.apply(this, m);
  }), x(e, o), mt();
}
St(["click", "keydown"]);
const Ar = 236, zd = 300, Vr = 6, qa = 8, Ys = 12, Fd = 42, Xo = 58, mi = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function _i(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: hi(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function qd(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Vo(r, s, a, t)), s = [];
  }, l = _i(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Xo, indices: u }), a += Xo;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Rr([v], t) < Ar * 0.8) {
        o();
        const w = [[]];
        for (const m of d.items)
          Rr([{ unit: d, items: w.at(-1) }], t) <= Ar && w.push([]), w.at(-1).push(m);
        const k = Rr([{ unit: d, items: w[0] }], t);
        w.forEach((m, y) => {
          const S = y === w.length - 1;
          a = Vo(r, [{ unit: d, items: m, first: !y, last: S }], a, t, k);
        });
        continue;
      }
      const h = Rr(s, t), g = Rr([...s, v], t);
      s.length && g < Ar && Ar / g > h / Ar && o(), s.push(v), Rr(s, t) <= Ar && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const $r = (e) => e.unit.items.length > 1;
function bi(e, t) {
  return $r(e) || $r(t) ? Ys : Vr;
}
function Rr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Vr * (s.items.length - 1) + ($r(s) ? qa * 2 : 0), o && (r -= bi(e[o - 1], s));
    for (const l of s.items) a += mi(l);
  }), a ? r / a : 1 / 0;
}
function Vo(e, t, r, a, s = 0) {
  const o = Rr(t, a), l = s ? Math.min(o, s) : o <= zd ? o : Ar, i = Math.round(l), c = t.some($r), { first: u, last: d } = t[0], v = c && u ? Fd : 0, h = d ? qa : Vr;
  c && e.at(-1)?.panels?.length === 0 && (r += Ys - Vr);
  const g = [], w = [];
  let k = 0;
  t.forEach((y, S) => {
    S && (k += bi(t[S - 1], y));
    const P = Math.round(k);
    if ($r(y) && (k += qa), y.items.forEach((M, C) => {
      C && (k += Vr);
      const N = Math.round(k);
      k += mi(M) * l, g.push({ index: M.index, twin: M.twin, x: N, y: v, w: Math.round(k) - N, h: i });
    }), $r(y)) {
      k += qa;
      const { g: M, size: C } = y.unit, N = s ? a : Math.round(k) - P;
      w.push({ g: M, size: C, x: P, w: N, h: v + i + h, label: u, last: d });
    }
  });
  const m = v + i + (c ? h : 0);
  return e.push({ top: r, height: m, tiles: g, panels: w }), r + m + (c ? d ? Ys : 0 : Vr);
}
function Bd(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Hd(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function ms(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ba = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function wi(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const Kd = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Jo(e, t, r, a = wi(t)) {
  const s = t.filter((l) => Ba[e].has(l, a, r)), o = _i(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Yd(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function yi(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, k = 0;
    const m = (q, Y, te) => {
      const _e = [];
      for (let ie = 0; ie < Y; ie++)
        for (let se = ie ? 0 : 1; se * Y < q * (Y - ie); se++) {
          const $ = t[w + (k >> 1)] >> ((k++ & 1) << 2) & 15;
          _e.push(($ / 7.5 - 1) * te);
        }
      return _e;
    }, y = m(h, g, i), S = m(3, 3, u * 1.25), P = m(3, 3, d * 1.25), M = h / g, C = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), N = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), j = document.createElement("canvas");
    j.width = C, j.height = N;
    const W = j.getContext("2d", { willReadFrequently: !0 }), z = W.createImageData(C, N), R = [], I = [];
    for (let q = 0, Y = 0; q < N; q++)
      for (let te = 0; te < C; te++, Y += 4) {
        let _e = s, ie = o, se = l;
        for (let oe = 0; oe < h; oe++) R[oe] = Math.cos(Math.PI / C * (te + 0.5) * oe);
        for (let oe = 0; oe < g; oe++) I[oe] = Math.cos(Math.PI / N * (q + 0.5) * oe);
        for (let oe = 0, de = 0; oe < g; oe++)
          for (let B = oe ? 0 : 1; B * g < h * (g - oe); B++, de++)
            _e += y[de] * R[B] * I[oe] * 2;
        for (let oe = 0, de = 0; oe < 3; oe++)
          for (let B = oe ? 0 : 1; B < 3 - oe; B++, de++) {
            const re = R[B] * I[oe] * 2;
            ie += S[de] * re, se += P[de] * re;
          }
        const $ = _e - 2 / 3 * ie, we = (3 * _e - $ + se) / 2, ue = we - se;
        z.data[Y] = Math.max(0, Math.min(255, Math.round(255 * we))), z.data[Y + 1] = Math.max(0, Math.min(255, Math.round(255 * ue))), z.data[Y + 2] = Math.max(0, Math.min(255, Math.round(255 * $))), z.data[Y + 3] = 255;
      }
    return W.putImageData(z, 0, 0), j.toDataURL();
  } catch {
    return null;
  }
}
var Ud = /* @__PURE__ */ L("<span> </span>"), Wd = /* @__PURE__ */ L('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Gd = /* @__PURE__ */ L('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Xd(e, t) {
  gt(t, !0);
  const r = /* @__PURE__ */ F(() => [
    t.best && "Best",
    Ja(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Gd();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  it(c, 20, () => n(r), (g) => g, (g, w) => {
    var k = Ud();
    let m;
    var y = f(k);
    D(
      (S) => {
        m = Le(k, 1, "svelte-1q5l86f", null, m, S), O(y, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Ja(t.shot) })
      ]
    ), x(g, k);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var w = en("Discard");
      x(g, w);
    }, h = (g) => {
      var w = Wd(), k = Ge(w), m = f(k);
      D(() => O(m, t.shot.old ? "Turned down before" : "Discarded")), x(g, w);
    };
    V(d, (g) => {
      t.kept ? g(v) : g(h, -1);
    });
  }
  D(
    (g, w) => {
      s = Le(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), le(a, "data-shot", t.shot.s), le(a, "data-at", t.box.index), o = xt(a, "", o, g), le(l, "aria-label", t.shot.files[0]), le(i, "src", w), le(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${yi(t.shot.th)})` : null
      }),
      () => zs(t.shot)
    ]
  ), Q("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Q("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Q("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), x(e, a), mt();
}
St(["contextmenu", "click"]);
const xi = "photos.theme", ki = "dark";
function Si() {
  return document.documentElement.dataset.theme === "light" ? "light" : ki;
}
function Vd() {
  const e = localStorage.getItem(xi), t = e === "dark" || e === "light" ? e : ki;
  return document.documentElement.dataset.theme = t, t;
}
function Ei(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(xi, e), e;
}
var Jd = /* @__PURE__ */ Tn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Zd = /* @__PURE__ */ Tn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Qd = /* @__PURE__ */ L('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Us(e, t) {
  gt(t, !0);
  let r = /* @__PURE__ */ X(bt(Si()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Qd(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Jd();
      x(u, d);
    }, c = (u) => {
      var d = Zd();
      x(u, d);
    };
    V(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    le(s, "title", n(a)), le(s, "aria-label", n(a));
  }), Q("click", s, () => b(r, Ei(n(r) === "dark" ? "light" : "dark"), !0)), x(e, s), mt();
}
St(["click"]);
var $d = /* @__PURE__ */ L('<h1 class="svelte-1i8pk67">Add photos</h1>'), ef = /* @__PURE__ */ L('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ti(e, t) {
  gt(t, !0);
  let r = ae(t, "children", 3, void 0), a = ae(t, "wide", 3, !1), s = ae(t, "height", 15, 0);
  var o = ef();
  let l;
  var i = f(o), c = f(i), u = f(c), d = p(c, 2), v = f(d);
  {
    var h = (m) => {
      var y = Wn(), S = Ge(y);
      as(S, r), x(m, y);
    }, g = (m) => {
      var y = $d();
      x(m, y);
    };
    V(v, (m) => {
      r() ? m(h) : m(g, -1);
    });
  }
  var w = p(d, 2), k = f(w);
  Us(k, {}), Yt(i, (m) => Ut?.(m)), ia(() => Br(i, "clientHeight", s)), D(() => l = Le(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Q("click", u, () => location.assign("/")), x(e, o), mt();
}
St(["click"]);
var tf = /* @__PURE__ */ L('<span class="hint svelte-nogjv9"> </span>'), nf = /* @__PURE__ */ L('<img alt="" decoding="sync" draggable="false"/>'), rf = /* @__PURE__ */ L('<figcaption class="svelte-nogjv9">New</figcaption>'), af = /* @__PURE__ */ L('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), sf = /* @__PURE__ */ L('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), of = /* @__PURE__ */ L('<span class="best svelte-nogjv9">Best</span> ', 1), lf = /* @__PURE__ */ L('<span class="which svelte-nogjv9"><!> alike</span>'), cf = /* @__PURE__ */ L('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), uf = /* @__PURE__ */ L('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function df(e, t) {
  gt(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((U) => U.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const U = t.members.findIndex((Ne) => Ne.g === n(a).g), ke = t.members.filter((Ne) => Ne.g === n(a).g).length, Te = ke > r ? t.index : U + Math.floor((ke - 1) / 2), je = Math.max(0, Math.min(Te - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(je, je + r).map((Ne, Ae) => ({ item: Ne, at: je + Ae }));
  }), l = /* @__PURE__ */ F(() => t.members.map((U, ke) => ({ item: U, at: ke })).filter(({ item: U, at: ke }) => Math.abs(ke - t.index) < 2 || U.g === n(a).g && Math.abs(ke - t.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(U) {
    if (!U.w || !U.h) return { w: n(i), h: n(c) };
    const ke = Math.min(n(i) / U.w, n(c) / U.h);
    return { w: Math.round(U.w * ke), h: Math.round(U.h * ke) };
  }
  let d = /* @__PURE__ */ X(null);
  yt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ X(null);
  yt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = uf(), g = f(h), w = f(g), k = f(w), m = p(w, 2), y = f(m), S = p(m, 2);
  {
    var P = (U) => {
      var ke = tf(), Te = f(ke);
      D((je) => O(Te, je), [() => Ja(n(a))]), x(U, ke);
    }, M = /* @__PURE__ */ F(() => Ja(n(a)));
    V(S, (U) => {
      n(M) && U(P);
    });
  }
  var C = p(S, 4), N = f(C), j = p(C, 2);
  Yt(j, (U) => Ut?.(U));
  var W = p(g, 2), z = f(W);
  Yt(z, (U) => Ut?.(U));
  var R = p(z, 2);
  let I;
  var q = f(R);
  it(q, 21, () => n(l), ({ item: U, at: ke }) => U.s, (U, ke) => {
    let Te = () => n(ke).item, je = () => n(ke).at;
    const Ne = /* @__PURE__ */ F(() => u(Te()));
    var Ae = nf();
    let Fe, Je;
    D(
      (Oe, ze) => {
        le(Ae, "src", Oe), Fe = Le(Ae, 1, "svelte-nogjv9", null, Fe, { now: je() === t.index }), Je = xt(Ae, "", Je, ze);
      },
      [
        () => rd(Te()),
        () => ({
          width: `${n(Ne).w ?? ""}px`,
          height: `${n(Ne).h ?? ""}px`,
          "background-image": `url(${zs(Te()) ?? ""})`
        })
      ]
    ), x(U, Ae);
  });
  var Y = p(q, 2);
  {
    var te = (U) => {
      var ke = rf();
      x(U, ke);
    };
    V(Y, (U) => {
      n(s) && U(te);
    });
  }
  var _e = p(R, 2);
  {
    var ie = (U) => {
      const ke = /* @__PURE__ */ F(() => u(n(s)));
      var Te = af(), je = f(Te), Ne = f(je);
      let Ae;
      var Fe = p(je, 2), Je = f(Fe);
      D(
        (Oe) => {
          le(Ne, "src", `/d/${n(s).s ?? ""}.webp`), Ae = xt(Ne, "", Ae, {
            width: `${n(ke).w ?? ""}px`,
            height: `${n(ke).h ?? ""}px`
          }), O(Je, `Already in your library${Oe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Fs(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(U, Te);
    };
    V(_e, (U) => {
      n(s) && U(ie);
    });
  }
  var se = p(_e, 2);
  Yt(se, (U) => Ut?.(U));
  var $ = p(W, 2), we = f($);
  it(we, 21, () => n(o), ({ item: U, at: ke }) => U.s, (U, ke) => {
    let Te = () => n(ke).item, je = () => n(ke).at;
    var Ne = sf();
    let Ae;
    var Fe = f(Ne);
    D(
      (Je) => {
        Ae = Le(Ne, 1, "small svelte-nogjv9", null, Ae, {
          now: je() === t.index,
          out: !t.kept[Te().s],
          linked: je() > 0 && t.members[je() - 1].g === Te().g
        }), le(Ne, "aria-label", Te().files[0]), le(Fe, "src", Je);
      },
      [() => zs(Te())]
    ), Q("click", Ne, () => t.ongo(je() - t.index)), x(U, Ne);
  }), cn(we, (U) => b(v, U), () => n(v));
  var ue = p(we, 2), oe = f(ue);
  {
    var de = (U) => {
      var ke = lf(), Te = f(ke);
      {
        var je = (Ae) => {
          var Fe = of(), Je = p(Ge(Fe));
          D(() => O(Je, ` of ${t.group.length ?? ""}`)), x(Ae, Fe);
        }, Ne = (Ae) => {
          var Fe = en();
          D((Je) => O(Fe, `${Je ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), x(Ae, Fe);
        };
        V(Te, (Ae) => {
          t.best ? Ae(je) : Ae(Ne, -1);
        });
      }
      x(U, ke);
    };
    V(oe, (U) => {
      t.group.length > 1 && U(de);
    });
  }
  var B = p(oe, 2);
  let re;
  var Se = f(B), fe = p(B, 2), ge = f(fe), Ee = p(ge), Xe = f(Ee), be = p(fe, 2);
  {
    var ye = (U) => {
      var ke = cf();
      Q("click", ke, function(...Te) {
        t.onbest?.apply(this, Te);
      }), x(U, ke);
    };
    V(be, (U) => {
      t.group.length > 1 && U(ye);
    });
  }
  Yt(ue, (U) => Ut?.(U)), cn(h, (U) => b(d, U), () => n(d)), D(
    (U, ke, Te, je) => {
      le(h, "aria-label", n(a).files[0]), O(k, U), O(y, `${ke ?? ""}${Te ?? ""} · ${je ?? ""}`), O(N, `${t.index + 1} of ${t.members.length ?? ""}`), z.disabled = t.index === 0, I = Le(R, 1, "svelte-nogjv9", null, I, { out: !t.kept[n(a).s] }), se.disabled = t.index === t.members.length - 1, re = Le(B, 1, "state svelte-nogjv9", null, re, { gone: !t.kept[n(a).s] }), O(Se, t.kept[n(a).s] ? "Keeping" : "Discarded"), O(ge, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), O(Xe, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Fs(hi(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => En(n(a).bytes)
    ]
  ), kt("cancel", h, (U) => {
    U.preventDefault(), t.onclose();
  }), kt("wheel", h, (U) => U.preventDefault()), Q("click", j, function(...U) {
    t.onclose?.apply(this, U);
  }), Q("click", z, () => t.ongo(-1)), Br(q, "clientWidth", (U) => b(i, U)), Br(q, "clientHeight", (U) => b(c, U)), Q("click", se, () => t.ongo(1)), Q("click", fe, function(...U) {
    t.onflip?.apply(this, U);
  }), x(e, h), mt();
}
St(["click"]);
var ff = /* @__PURE__ */ L('<button> <span class="size svelte-1bn1j5r"> </span></button>'), vf = /* @__PURE__ */ L('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), hf = /* @__PURE__ */ L('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), pf = /* @__PURE__ */ L("<div><!></div>"), gf = /* @__PURE__ */ L('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), mf = /* @__PURE__ */ L('<div class="row svelte-1bn1j5r"><!> <!></div>'), _f = /* @__PURE__ */ L('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), bf = /* @__PURE__ */ L('<p class="empty svelte-1bn1j5r"> </p>'), wf = /* @__PURE__ */ L('<p class="error svelte-1bn1j5r" role="alert"> </p>'), yf = /* @__PURE__ */ L('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Zo = /* @__PURE__ */ L("<li> </li>"), xf = /* @__PURE__ */ L('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), kf = /* @__PURE__ */ L("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Sf = /* @__PURE__ */ L('<kbd class="svelte-1bn1j5r"> </kbd>'), Ef = /* @__PURE__ */ L('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Tf = /* @__PURE__ */ L('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Mf = /* @__PURE__ */ L('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Af(e, t) {
  gt(t, !0);
  let r = ae(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(bt({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X("all"), u = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ X(!1), w = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), k = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ X(0), S = /* @__PURE__ */ X(0), P = /* @__PURE__ */ X(800), M = /* @__PURE__ */ X(56);
  const C = /* @__PURE__ */ F(() => wi(n(s))), N = /* @__PURE__ */ F(() => new Set([...n(C).values()].filter((_) => _.length > 1).map((_) => ms(_).s))), j = /* @__PURE__ */ F(() => qd(n(u), n(y))), W = /* @__PURE__ */ F(() => n(j).rows.filter((_) => _.top + _.height > n(S) - a && _.top < n(S) + n(P) + a)), z = /* @__PURE__ */ F(() => {
    const _ = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const T of n(s))
      n(o)[T.s] ? (_.keeping += 1, _.bytes += T.bytes, T.k === "video" && (_.videos += 1)) : T.old || (_.discarding += 1);
    return _;
  }), R = /* @__PURE__ */ F(() => Bs(n(z).keeping - n(z).videos, n(z).videos)), I = /* @__PURE__ */ F(() => Object.keys(Ba).map((_) => [
    _,
    n(s).reduce((T, J) => T + (Ba[_].has(J, n(C), n(o)) ? 1 : 0), 0)
  ]));
  async function q() {
    try {
      b(s, Kd((await Cn.shots()).shots)), b(o, Object.fromEntries(n(s).map((_) => [_.s, _.keep])), !0), n(l) ? b(u, Jo(n(c), n(s), n(o))) : await ie(te.view ?? n(c)), b(l, !0);
    } catch (_) {
      b(i, _.message, !0);
    }
  }
  const Y = "photos.import.places";
  let te = {};
  const _e = () => {
    n(l) && (te = {
      ...te,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(Y, JSON.stringify(te)));
  };
  pn(() => {
    const _ = JSON.parse(sessionStorage.getItem(Y) ?? "{}");
    _.of === t.batch.created_at && (te = _), q();
  });
  async function ie(_) {
    _e();
    const T = _ === n(c) && n(l) ? 0 : te[_] ?? 0;
    b(c, _, !0), b(u, Jo(_, n(s), n(o), n(C))), b(d, 0), b(v, h = !1, !0), await Er(), scrollTo(0, T);
  }
  let se = Promise.resolve();
  function $(_) {
    for (const [T, J] of _) n(o)[T] = J;
    se = se.then(async () => {
      try {
        for (const T of [!0, !1]) {
          const J = _.filter((ce) => ce[1] === T).map((ce) => ce[0]);
          J.length && await Cn.choose(T ? "keep" : "discard", J);
        }
        b(i, "");
      } catch (T) {
        await q(), b(i, `That was not saved. ${T.message}`);
      }
    });
  }
  function we(_) {
    const T = _.filter(([J, ce]) => n(o)[J.s] !== ce).map(([J, ce]) => [J.s, ce]);
    return T.length ? (b(k, [
      ...n(k),
      T.map(([J, ce]) => [J, !ce])
    ]), $(T), !0) : !1;
  }
  function ue() {
    const _ = n(k).at(-1);
    if (!_) return;
    b(k, n(k).slice(0, -1)), $(_);
    const T = n(u).findIndex((J) => J.s === _[0][0]);
    T >= 0 && Se(T);
  }
  const oe = (_, T) => we(n(C).get(_).map((J) => [J, T]));
  function de(_) {
    const T = ms(n(C).get(_));
    we(n(C).get(_).map((J) => [J, J === T])), n(g) && n(u).includes(T) && Se(n(u).indexOf(T));
  }
  function B(_) {
    b(d, _, !0), h = b(g, !0);
  }
  function re(_) {
    const T = [
      { label: "Open", run: () => B(n(u).indexOf(_)) },
      {
        label: n(o)[_.s] ? "Discard" : "Keep",
        run: () => we([[_, !n(o)[_.s]]])
      }
    ];
    return n(C).get(_.g).length < 2 ? T : [
      ...T,
      {
        label: "Keep only the best alike",
        run: () => de(_.g)
      },
      { label: "Keep all alike", run: () => oe(_.g, !0) },
      { label: "Discard all alike", run: () => oe(_.g, !1) }
    ];
  }
  async function Se(_) {
    b(d, Math.min(Math.max(_, 0), n(u).length - 1), !0), b(v, h = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Er();
    const T = fe(n(d));
    if (!T) return;
    const J = n(M) + 30;
    T.top < scrollY ? scrollTo({ top: T.top - 12 }) : T.top + T.height + J > scrollY + innerHeight - 90 && scrollTo({ top: T.top + T.height + J - innerHeight + 90 });
  }
  const fe = (_) => n(j).rows.find((T) => T.tiles?.some((J) => J.index === _));
  function ge() {
    const _ = fe(n(d)), T = _ && _.top + n(M) + 30 - scrollY;
    return h && _ && T + _.height > n(M) && T < innerHeight;
  }
  function Ee(_) {
    if (!_.movementX && !_.movementY) return;
    const T = _.target.closest("[data-shot]");
    T && (b(d, Number(T.dataset.at), !0), h = !0, b(v, !1));
  }
  function Xe(_) {
    if (n(w) || n(m) || !n(u).length || _.altKey || _.metaKey) return;
    const T = _.key.length === 1 ? _.key.toLowerCase() : _.key, J = n(u)[n(d)];
    if (_.ctrlKey) {
      if (T !== "z") return;
      ue();
    } else if (T === "Escape") b(g, !1);
    else if (T === "?") b(w, "keys");
    else if (T === "u") ue();
    else {
      if ((T === "Enter" || T === " ") && _.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (be.has(T)) {
        if (!n(g) && !ge()) Se(U());
        else if (n(g) && (T === "ArrowUp" || T === "ArrowDown"))
          Se(Hd(n(u), n(d), T === "ArrowDown" ? 1 : -1));
        else if (T.startsWith("Arrow")) Se(Bd(n(j).rows, n(d), T));
        else if (T === "Enter" || T === " ")
          b(g, !n(g)), b(v, !0);
        else if (T === "a") oe(J.g, !0);
        else if (T === "b") de(J.g);
        else if (T === "k") we([[J, !0]]);
        else if ((T === "x" || T === "Delete") && _.shiftKey) oe(J.g, !1);
        else if (T === "x" || T === "Delete") {
          const ce = n(o)[J.s];
          we([[J, !ce]]), ce && n(g) && Se(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !_.ctrlKey && T.length === 1 && b(v, h, !0), _.preventDefault();
  }
  const be = /* @__PURE__ */ new Set([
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
  function ye(_) {
    const T = _.filter((J) => n(u)[J].k === "video").length;
    return Bs(_.length - T, T);
  }
  function U() {
    return n(j).rows.find((T) => T.tiles?.some((J) => J.index !== void 0) && T.top >= scrollY)?.tiles.find((T) => T.index !== void 0).index ?? 0;
  }
  function ke(_) {
    const T = n(C).get(_.g), J = T.filter((Ie) => n(o)[Ie.s]), ce = _.size < T.length ? `${_.size} of ${T.length} alike` : `${T.length} alike`;
    return {
      several: T.length > 1,
      says: T.length > 1 ? ce : "Like one you have",
      twin: T.length > 1 && T.some((Ie) => Ie.twin) ? "and like one you have" : "",
      keeping: J.length < T.length ? `keeping ${J.length ? tt(J.length) : "none"}` : "",
      best: J.length === 1 && J[0] === ms(T),
      all: J.length === T.length,
      none: !J.length
    };
  }
  var Te = Mf();
  kt("keydown", $t, Xe), kt("pagehide", $t, _e);
  var je = Ge(Te);
  Ti(je, {
    wide: !0,
    get height() {
      return n(M);
    },
    set height(_) {
      b(M, _, !0);
    },
    children: (_, T) => {
      var J = Wn(), ce = Ge(J);
      it(ce, 17, () => n(I), ([Ie, Ke]) => Ie, (Ie, Ke) => {
        var G = /* @__PURE__ */ F(() => Nr(n(Ke), 2));
        let ve = () => n(G)[0], Ve = () => n(G)[1];
        var Be = Wn(), Ye = Ge(Be);
        {
          var Me = (xe) => {
            var De = ff();
            let He;
            var st = f(De), Re = p(st), Ue = f(Re);
            D(
              (We) => {
                He = Le(De, 1, "menu", null, He, { on: n(c) === ve() }), le(De, "aria-pressed", n(c) === ve()), O(st, `${Ba[ve()].label ?? ""} `), O(Ue, We);
              },
              [() => tt(Ve())]
            ), Q("click", De, () => ie(ve())), x(xe, De);
          };
          V(Ye, (xe) => {
            (Ve() || ve() === "all" || ve() === n(c)) && xe(Me);
          });
        }
        x(Ie, Be);
      }), x(_, J);
    },
    $$slots: { default: !0 }
  });
  var Ne = p(je, 2);
  let Ae;
  var Fe = f(Ne);
  let Je;
  it(Fe, 21, () => n(W), (_) => _.top, (_, T) => {
    var J = Wn(), ce = Ge(J);
    {
      var Ie = (G) => {
        var ve = mf();
        let Ve;
        var Be = f(ve);
        it(Be, 17, () => n(T).panels, (Me) => Me.x, (Me, xe) => {
          var De = pf();
          let He, st;
          var Re = f(De);
          {
            var Ue = (We) => {
              const rt = /* @__PURE__ */ F(() => ke(n(xe)));
              var pt = hf(), Ot = Ge(pt), Pt = f(Ot), Jt = f(Pt), It = p(Pt, 2);
              {
                var Ct = (Lt) => {
                  var Zt = en();
                  D((ee) => O(Zt, ee), [
                    () => [n(rt).twin, n(rt).keeping].filter(Boolean).join(", ")
                  ]), x(Lt, Zt);
                };
                V(It, (Lt) => {
                  n(xe).w > 480 && Lt(Ct);
                });
              }
              var Mt = p(Ot, 2);
              {
                var qt = (Lt) => {
                  var Zt = vf(), ee = Ge(Zt), Pe = p(ee, 2), qe = p(Pe, 2);
                  D(() => {
                    ee.disabled = n(rt).best, Pe.disabled = n(rt).all, qe.disabled = n(rt).none;
                  }), Q("click", ee, () => de(n(xe).g)), Q("click", Pe, () => oe(n(xe).g, !0)), Q("click", qe, () => oe(n(xe).g, !1)), x(Lt, Zt);
                };
                V(Mt, (Lt) => {
                  n(rt).several && Lt(qt);
                });
              }
              D(() => O(Jt, n(rt).says)), x(We, pt);
            };
            V(Re, (We) => {
              n(xe).label && We(Ue);
            });
          }
          D(() => {
            He = Le(De, 1, "panel svelte-1bn1j5r", null, He, { first: n(xe).label, last: n(xe).last }), st = xt(De, "", st, {
              left: `${n(xe).x ?? ""}px`,
              width: `${n(xe).w ?? ""}px`,
              height: `${n(xe).h ?? ""}px`
            });
          }), x(Me, De);
        });
        var Ye = p(Be, 2);
        it(Ye, 17, () => n(T).tiles, (Me) => Me.twin ? `twin ${Me.x}` : n(u)[Me.index].s, (Me, xe) => {
          var De = Wn(), He = Ge(De);
          {
            var st = (Ue) => {
              var We = gf();
              let rt;
              var pt = f(We);
              D(() => {
                rt = xt(We, "", rt, {
                  left: `${n(xe).x ?? ""}px`,
                  top: `${n(xe).y ?? ""}px`,
                  width: `${n(xe).w ?? ""}px`,
                  height: `${n(xe).h ?? ""}px`
                }), le(pt, "src", `/t/${n(xe).twin.s ?? ""}.webp`);
              }), x(Ue, We);
            }, Re = (Ue) => {
              const We = /* @__PURE__ */ F(() => n(u)[n(xe).index]);
              {
                let rt = /* @__PURE__ */ F(() => n(N).has(n(We).s)), pt = /* @__PURE__ */ F(() => n(v) && n(d) === n(xe).index);
                Xd(Ue, {
                  get shot() {
                    return n(We);
                  },
                  get box() {
                    return n(xe);
                  },
                  get kept() {
                    return n(o)[n(We).s];
                  },
                  get best() {
                    return n(rt);
                  },
                  get focused() {
                    return n(pt);
                  },
                  onopen: () => B(n(xe).index),
                  onflip: () => we([[n(We), !n(o)[n(We).s]]]),
                  onmenu: (Ot) => {
                    Ot.preventDefault(), b(d, n(xe).index, !0), b(m, { x: Ot.clientX, y: Ot.clientY, shot: n(We) });
                  }
                });
              }
            };
            V(He, (Ue) => {
              n(xe).twin ? Ue(st) : Ue(Re, -1);
            });
          }
          x(Me, De);
        }), D(() => Ve = xt(ve, "", Ve, {
          top: `${n(T).top ?? ""}px`,
          height: `${n(T).height ?? ""}px`
        })), x(G, ve);
      }, Ke = (G) => {
        var ve = _f();
        let Ve;
        var Be = f(ve), Ye = p(Be), Me = f(Ye);
        D(
          (xe, De) => {
            Ve = xt(ve, "", Ve, { top: `${n(T).top ?? ""}px` }), O(Be, `${xe ?? ""} `), O(Me, De);
          },
          [
            () => Fs(n(T).day),
            () => ye(n(T).indices)
          ]
        ), x(G, ve);
      };
      V(ce, (G) => {
        n(T).tiles ? G(Ie) : G(Ke, -1);
      });
    }
    x(_, J);
  });
  var Oe = p(Fe, 2);
  {
    var ze = (_) => {
      var T = bf(), J = f(T);
      D(() => O(J, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(_, T);
    };
    V(Oe, (_) => {
      n(l) && !n(u).length && _(ze);
    });
  }
  var $e = p(Ne, 2);
  {
    var at = (_) => {
      var T = yf(), J = f(T);
      {
        var ce = (Ue) => {
          var We = wf(), rt = f(We);
          D(() => O(rt, n(i) || r())), x(Ue, We);
        };
        V(J, (Ue) => {
          (n(i) || r()) && Ue(ce);
        });
      }
      var Ie = p(J, 2), Ke = f(Ie);
      let G;
      var ve = p(f(Ke)), Ve = f(ve), Be = p(ve, 4);
      let Ye;
      var Me = f(Be), xe = p(Ke, 2), De = p(xe, 2), He = p(De, 2), st = p(He, 2), Re = f(st);
      Yt(Ie, (Ue) => Ut?.(Ue)), D(
        (Ue, We, rt) => {
          G = xt(Ke, "", G, Ue), O(Ve, We), Ye = Le(Be, 1, "svelte-1bn1j5r", null, Ye, { some: n(z).discarding }), O(Me, rt), He.disabled = !n(k).length, st.disabled = !n(l), O(Re, n(R) ? `Add ${n(R)}` : "Finish");
        },
        [
          () => ({ "--digits": `${tt(n(s).length).length ?? ""}ch` }),
          () => tt(n(z).keeping),
          () => tt(n(z).discarding)
        ]
      ), Q("click", xe, () => b(w, "cancel")), Q("click", De, () => b(w, "keys")), Q("click", He, ue), Q("click", st, () => b(w, "add")), x(_, T);
    };
    V($e, (_) => {
      (n(l) || n(i)) && _(at);
    });
  }
  var _t = p($e, 2);
  {
    var ut = (_) => {
      {
        let T = /* @__PURE__ */ F(() => re(n(m).shot));
        gi(_, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(T);
          },
          onclose: () => b(m, null)
        });
      }
    };
    V(_t, (_) => {
      n(m) && _(ut);
    });
  }
  var Qe = p(_t, 2);
  {
    var ft = (_) => {
      const T = /* @__PURE__ */ F(() => n(C).get(n(u)[n(d)].g));
      {
        let J = /* @__PURE__ */ F(() => n(N).has(n(u)[n(d)].s));
        df(_, {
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
            return n(J);
          },
          get group() {
            return n(T);
          },
          ongo: (ce) => Se(n(d) + ce),
          onflip: () => we([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => de(n(u)[n(d)].g),
          onclose: () => b(g, !1)
        });
      }
    };
    V(Qe, (_) => {
      n(g) && n(u)[n(d)] && _(ft);
    });
  }
  var dt = p(Qe, 2);
  {
    var Et = (_) => {
      {
        let T = /* @__PURE__ */ F(() => n(R) ? `Add ${n(R)}?` : "Finish without adding any?"), J = /* @__PURE__ */ F(() => n(R) ? `Add ${n(R)}` : "Finish");
        gs(_, {
          get title() {
            return n(T);
          },
          get yes() {
            return n(J);
          },
          onno: () => b(w, ""),
          onyes: async () => {
            b(w, ""), await se, t.onadd();
          },
          children: (ce, Ie) => {
            var Ke = xf(), G = f(Ke);
            {
              var ve = (De) => {
                var He = Zo(), st = f(He);
                D((Re) => O(st, `${Re ?? ""} will be copied into the library.`), [() => En(n(z).bytes)]), x(De, He);
              };
              V(G, (De) => {
                n(R) && De(ve);
              });
            }
            var Ve = p(G, 2);
            {
              var Be = (De) => {
                var He = Zo(), st = f(He);
                D((Re) => O(st, `The ${Re ?? ""} discarded will be remembered as turned down.`), [() => tt(n(z).discarding)]), x(De, He);
              };
              V(Ve, (De) => {
                n(z).discarding && De(Be);
              });
            }
            var Ye = p(Ve, 2), Me = p(f(Ye)), xe = f(Me);
            D(
              (De) => {
                le(Me, "title", t.batch.source), O(xe, De);
              },
              [() => ss(t.batch.source)]
            ), x(ce, Ke);
          },
          $$slots: { default: !0 }
        });
      }
    }, Tt = (_) => {
      gs(_, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (T, J) => {
          var ce = kf();
          x(T, ce);
        },
        $$slots: { default: !0 }
      });
    }, Ht = (_) => {
      gs(_, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(w, ""),
        onyes: () => b(w, ""),
        children: (T, J) => {
          var ce = Tf(), Ie = Ge(ce);
          it(
            Ie,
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
            ([Ke, G]) => Ke,
            (Ke, G) => {
              var ve = /* @__PURE__ */ F(() => Nr(G, 2));
              let Ve = () => n(ve)[0], Be = () => n(ve)[1];
              var Ye = Ef(), Me = Ge(Ye);
              it(Me, 20, () => Ve().split(" "), (He) => He, (He, st) => {
                var Re = Sf(), Ue = f(Re);
                D(() => O(Ue, st)), x(He, Re);
              });
              var xe = p(Me, 2), De = f(xe);
              D(() => O(De, Be())), x(Ke, Ye);
            }
          ), x(T, ce);
        },
        $$slots: { default: !0 }
      });
    };
    V(dt, (_) => {
      n(w) === "add" ? _(Et) : n(w) === "cancel" ? _(Tt, 1) : n(w) === "keys" && _(Ht, 2);
    });
  }
  D(() => {
    Ae = xt(Ne, "", Ae, { "padding-top": `${n(M) + 30}px` }), Je = xt(Fe, "", Je, { height: `${n(j).height ?? ""}px` });
  }), Gu("y", () => n(S), (_) => b(S, _, !0)), vi("innerHeight", (_) => b(P, _, !0)), Q("pointermove", Fe, Ee), Br(Fe, "clientWidth", (_) => b(y, _)), x(e, Te), mt();
}
St(["click", "pointermove"]);
var Rf = /* @__PURE__ */ L('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Pf = /* @__PURE__ */ L('<div class="drive none svelte-n43wxv"> </div>'), Cf = /* @__PURE__ */ L('<p class="error svelte-n43wxv" role="alert"> </p>'), Lf = /* @__PURE__ */ L(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Nf(e, t) {
  gt(t, !0);
  let r = ae(t, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
  async function u() {
    b(s, (await Cn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const h = (await Cn.pick()).path;
      h && (b(a, h, !0), await Er(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      b(i, h.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function v(h) {
    b(l, h, !0), b(i, ""), await t.onscan(h), b(l, "");
  }
  lo(e, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var w = Lf(), k = p(Ge(w), 2);
      it(
        k,
        17,
        () => n(s) ?? [],
        (R) => R.path,
        (R, I) => {
          var q = Rf(), Y = p(f(q), 2), te = f(Y), _e = f(te), ie = p(te, 2), se = f(ie), $ = p(Y, 2), we = f($);
          D(
            (ue, oe) => {
              q.disabled = !!n(l), le(q, "title", n(I).path), O(_e, n(I).label || "Card"), O(se, `${ue ?? ""} · ${oe ?? ""} on it`), O(we, n(l) === n(I).path ? "Starting…" : "Find new photos");
            },
            [
              () => ss(n(I).path, 40),
              () => En(n(I).used)
            ]
          ), Q("click", q, () => v(n(I).path)), x(R, q);
        },
        (R) => {
          var I = Pf(), q = f(I);
          D(() => O(q, n(s) ? "Put a card in and it will show up here." : "")), x(R, I);
        }
      );
      var m = p(k, 2), y = p(f(m), 2), S = f(y);
      jl(S);
      var P = p(S, 2), M = f(P), C = p(P, 2);
      let N;
      var j = f(C);
      cn(C, (R) => b(c, R), () => n(c));
      var W = p(m, 2);
      {
        var z = (R) => {
          var I = Cf(), q = f(I);
          D(() => O(q, n(i) || r())), x(R, I);
        };
        V(W, (R) => {
          (n(i) || r()) && R(z);
        });
      }
      D(
        (R, I) => {
          le(S, "title", n(a)), P.disabled = n(o), O(M, n(o) ? "Choosing…" : "Choose…"), N = Le(C, 1, "menu", null, N, R), C.disabled = I, O(j, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), kt("submit", m, (R) => {
        R.preventDefault(), v(n(a));
      }), fi(S, () => n(a), (R) => b(a, R)), Q("click", P, d), x(h, w);
    },
    $$slots: { default: !0 }
  }), mt();
}
St(["click"]);
var Of = /* @__PURE__ */ L('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), If = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Df = /* @__PURE__ */ L('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), jf = /* @__PURE__ */ L('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), zf = /* @__PURE__ */ L('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Ff = /* @__PURE__ */ L('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), qf = /* @__PURE__ */ L('<button class="menu">Cancel import</button>'), Bf = /* @__PURE__ */ L('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Hf = /* @__PURE__ */ L('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Kf = /* @__PURE__ */ L('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Yf(e, t) {
  gt(t, !0);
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? En(w) : tt(w), d = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ F(() => n(d) > 0.05 ? sd(n(l).left) : ""), h = /* @__PURE__ */ F(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    lo(e, {
      get title() {
        return n(w);
      },
      children: (k, m) => {
        var y = Kf(), S = Ge(y), P = f(S), M = p(S, 2);
        {
          var C = (N) => {
            var j = Hf(), W = Ge(j);
            Ds(W, () => n(i), (ue) => {
              var oe = Of();
              let de;
              var B = f(oe);
              let re;
              D(
                (Se) => {
                  de = Le(oe, 1, "track svelte-1p70u5a", null, de, { unknown: t.running && !n(d) }), le(oe, "aria-label", r[n(o)[n(i)]]), le(oe, "aria-valuenow", Se), re = xt(B, "", re, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), x(ue, oe);
            });
            var z = p(W, 2), R = f(z), I = f(R), q = p(R, 2), Y = f(q), te = p(z, 2);
            it(te, 22, () => n(o), (ue) => ue, (ue, oe, de) => {
              var B = Df();
              let re;
              var Se = f(B), fe = f(Se);
              {
                var ge = (Xe) => {
                  var be = If();
                  x(Xe, be);
                };
                V(fe, (Xe) => {
                  n(de) < n(i) && Xe(ge);
                });
              }
              var Ee = p(Se);
              D(() => {
                le(B, "aria-current", n(de) === n(i) ? "step" : void 0), re = Le(B, 1, "svelte-1p70u5a", null, re, {
                  done: n(de) < n(i),
                  now: n(de) === n(i),
                  still: !t.running
                }), O(Ee, ` ${r[oe] ?? ""}`);
              }), x(ue, B);
            });
            var _e = p(te, 2);
            {
              var ie = (ue) => {
                var oe = zf(), de = f(oe), B = f(de), re = f(B), Se = p(B), fe = f(Se), ge = p(de, 2);
                it(ge, 17, () => n(h), ([Ee, Xe]) => Ee, (Ee, Xe) => {
                  var be = /* @__PURE__ */ F(() => Nr(n(Xe), 2));
                  let ye = () => n(be)[0], U = () => n(be)[1];
                  var ke = jf(), Te = f(ke), je = f(Te), Ne = p(Te), Ae = f(Ne);
                  D(
                    (Fe) => {
                      Le(ke, 1, no(ye()), "svelte-1p70u5a"), O(je, Fe), O(Ae, U());
                    },
                    [
                      () => t.batch?.files ? tt(t.batch.counts[ye()] ?? 0) : "–"
                    ]
                  ), x(Ee, ke);
                }), D(
                  (Ee, Xe) => {
                    O(re, Ee), O(fe, `found${Xe ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? tt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${En(t.batch.bytes)}` : ""
                  ]
                ), x(ue, oe);
              };
              V(_e, (ue) => {
                n(s) || ue(ie);
              });
            }
            var se = p(_e, 2);
            {
              var $ = (ue) => {
                var oe = Ff(), de = p(f(oe), 2);
                Q("click", de, function(...B) {
                  t.onstop?.apply(this, B);
                }), x(ue, oe);
              }, we = (ue) => {
                var oe = Bf(), de = f(oe);
                let B;
                var re = f(de), Se = p(de, 2);
                {
                  var fe = (Ee) => {
                    var Xe = qf();
                    Q("click", Xe, function(...be) {
                      t.oncancel?.apply(this, be);
                    }), x(Ee, Xe);
                  };
                  V(Se, (Ee) => {
                    n(s) || Ee(fe);
                  });
                }
                var ge = p(Se, 2);
                D(
                  (Ee) => {
                    B = Le(de, 1, "svelte-1p70u5a", null, B, Ee), O(re, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Q("click", ge, function(...Ee) {
                  t.oncontinue?.apply(this, Ee);
                }), x(ue, oe);
              };
              V(se, (ue) => {
                t.running ? ue($) : ue(we, -1);
              });
            }
            D(
              (ue) => {
                O(I, `${ue ?? ""} `), O(Y, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), x(N, j);
          };
          V(M, (N) => {
            t.running !== "drop" && N(C);
          });
        }
        D(
          (N) => {
            le(S, "title", t.batch?.source), O(P, `${N ?? ""} `);
          },
          [
            () => t.batch ? ss(t.batch.source, 72) : ""
          ]
        ), x(k, y);
      },
      $$slots: { default: !0 }
    });
  }
  mt();
}
St(["click"]);
var Uf = /* @__PURE__ */ L('<p class="quiet svelte-1aecffl"> </p>'), Wf = /* @__PURE__ */ L("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Gf = /* @__PURE__ */ L('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Xf(e, t) {
  gt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(bt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), i = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      b(r, await Cn.status(), !0), b(a, "");
    } catch (k) {
      b(a, k.message, !0);
    }
  }
  async function u(k) {
    try {
      await k(), await c();
    } catch (m) {
      await c(), b(a, m.message, !0);
    }
  }
  yt(() => {
    const k = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = k ? `${k}…` : m ?? "Add photos";
  }), pn(() => {
    let k = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), k = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(k);
  });
  function d() {
    b(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Wn(), h = Ge(v);
  {
    var g = (k) => {
      {
        let m = /* @__PURE__ */ F(() => n(r).error || n(a));
        Af(k, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Cn.add),
          oncancel: () => u(Cn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, w = (k) => {
      var m = Gf(), y = Ge(m);
      Ti(y, {});
      var S = p(y, 2), P = f(S);
      {
        var M = (z) => {
          var R = Uf(), I = f(R);
          D(() => O(I, n(a) || "Loading…")), x(z, R);
        }, C = (z) => {
          var R = Wf();
          x(z, R);
        }, N = (z) => {
          {
            let R = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Nf(z, {
              onscan: (I) => u(() => Cn.scan(I)),
              get error() {
                return n(R);
              }
            });
          }
        }, j = (z) => {
          Ld(z, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, W = (z) => {
          {
            let R = /* @__PURE__ */ F(() => n(i) === "start" ? null : n(l)), I = /* @__PURE__ */ F(() => n(a) || n(r).error);
            Yf(z, {
              get batch() {
                return n(R);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(I);
              },
              onstop: () => u(Cn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Cn.add() : Cn.scan()),
              oncancel: () => u(Cn.drop)
            });
          }
        };
        V(P, (z) => {
          n(r) === null ? z(M) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? z(N, 2) : n(i) === "done" && !n(r).running ? z(j, 3) : z(W, -1) : z(C, 1);
        });
      }
      x(k, m);
    };
    V(h, (k) => {
      n(i) === "review" && !n(r).running ? k(g) : k(w, -1);
    });
  }
  x(e, v), mt();
}
const sa = "G:\\photos", Qo = [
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
      value: t ? `${sa}\\${t}\\${e.key}` : `${sa}\\${e.key}`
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
function Mi(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = sa.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function io(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Vf(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const $o = { width: "wide", height: "tall", long_edge: "on the long side" };
function $a(e) {
  const { column: t, op: r, value: a } = e;
  if (t in $o)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${$o[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Jf(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Ai(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Jf(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Ia = (e, t = vn, r = vn, a = vn, s = vn) => {
  var o = Zf(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  D(
    (g, w) => {
      Le(l, 1, no(t()), "svelte-1vgp6n7"), O(i, r()), O(d, g), O(h, w);
    },
    [
      () => a() === void 0 ? "…" : tt(a()),
      () => a() === void 0 ? "" : En(s())
    ]
  ), x(e, o);
};
var Zf = /* @__PURE__ */ L('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Qf = /* @__PURE__ */ L('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function $f(e, t) {
  gt(t, !0);
  let r = ae(t, "counts", 3, null), a = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ F(() => a() === "loading");
  var c = Qf(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  Ia(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(h, 2);
  Ia(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = p(u, 2), k = p(f(w), 2), m = f(k);
  let y;
  var S = f(m);
  Ia(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var P = p(S, 2);
  Ia(P, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var M = p(m, 2), C = f(M), N = p(k, 2);
  let j;
  var W = f(N);
  {
    var z = (Y) => {
      var te = en("This can take half a minute.");
      x(Y, te);
    }, R = (Y) => {
      var te = en("Rules changed since this count. Recounting can take half a minute.");
      x(Y, te);
    }, I = (Y) => {
      var te = en();
      D(() => O(te, `Saved rules only, counted at ${s() ?? ""}.`)), x(Y, te);
    }, q = (Y) => {
      var te = en("Not counted yet.");
      x(Y, te);
    };
    V(W, (Y) => {
      n(i) ? Y(z) : o() ? Y(R, 1) : a() ? Y(I, 2) : Y(q, -1);
    });
  }
  D(() => {
    d = Le(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Le(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || n(i) }), M.disabled = n(i), O(C, n(i) ? "Counting…" : "Recount"), j = Le(N, 1, "svelte-1vgp6n7", null, j, { stale: o() });
  }), Q("click", M, function(...Y) {
    t.onfiles?.apply(this, Y);
  }), x(e, c), mt();
}
St(["click"]);
let el = "";
var ev = /* @__PURE__ */ L('<span class="badge"> </span>'), tv = /* @__PURE__ */ L('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), nv = /* @__PURE__ */ L('<button class="link">Clear</button>'), rv = /* @__PURE__ */ L('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), av = /* @__PURE__ */ L('<span class="n"> </span>'), sv = /* @__PURE__ */ L('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ov = /* @__PURE__ */ L('<p class="quiet svelte-19tg5h7"> </p>'), lv = /* @__PURE__ */ L('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), iv = /* @__PURE__ */ L('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function cv(e, t) {
  gt(t, !0);
  let r = ae(t, "dimensions", 19, () => []), a = ae(t, "filters", 19, () => ({})), s = ae(t, "onfilter", 3, () => {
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
  }, i = (C) => {
    const [N, j] = [
      l[r()[C - 1]?.name],
      l[r()[C].name]
    ];
    return N !== void 0 && j !== void 0 && N !== j;
  };
  let c = /* @__PURE__ */ X(bt(el)), u = /* @__PURE__ */ X("");
  const d = (C) => a()[C] ?? [], v = /* @__PURE__ */ F(() => r().find((C) => C.name === n(c)) ?? r().find((C) => d(C.name).length > 0) ?? r().find((C) => C.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ F(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ F(() => (n(v)?.options ?? []).filter((C) => n(h).every((N) => C.label.toLowerCase().includes(N))));
  function w(C) {
    b(c, el = C, !0), b(u, "");
  }
  function k(C) {
    C.key !== "Escape" || !n(u) || (C.preventDefault(), C.stopPropagation(), b(u, ""));
  }
  function m(C) {
    const N = d(n(v).name);
    s()(n(v).name, N.includes(C) ? N.filter((j) => j !== C) : [...N, C]);
  }
  var y = iv(), S = f(y);
  it(S, 23, r, (C) => C.name, (C, N, j, W) => {
    const z = /* @__PURE__ */ F(() => d(n(N).name).length);
    var R = tv();
    let I;
    var q = f(R), Y = f(q), te = p(q, 2);
    {
      var _e = (ie) => {
        var se = ev(), $ = f(se);
        D(() => O($, n(z))), x(ie, se);
      };
      V(te, (ie) => {
        n(z) && ie(_e);
      });
    }
    D(
      (ie) => {
        I = Le(R, 1, "item kind svelte-19tg5h7", null, I, ie), le(R, "aria-selected", n(N) === n(v)), le(R, "data-current", n(N) === n(v)), O(Y, n(N).title);
      },
      [
        () => ({
          here: n(N) === n(v),
          starts: i(n(j))
        })
      ]
    ), Q("click", R, () => w(n(N).name)), x(C, R);
  });
  var P = p(S, 2);
  {
    var M = (C) => {
      var N = lv(), j = f(N), W = f(j), z = f(W), R = p(W, 2);
      {
        var I = (ie) => {
          var se = nv();
          Q("click", se, () => s()(n(v).name, [])), x(ie, se);
        }, q = /* @__PURE__ */ F(() => d(n(v).name).length);
        V(R, (ie) => {
          n(q) && ie(I);
        });
      }
      var Y = p(j, 2);
      {
        var te = (ie) => {
          var se = rv();
          D(() => le(se, "aria-label", `Search ${n(v).title ?? ""}`)), Q("keydown", se, k), fi(se, () => n(u), ($) => b(u, $)), x(ie, se);
        };
        V(Y, (ie) => {
          n(v).options.length > o && ie(te);
        });
      }
      var _e = p(Y, 2);
      it(
        _e,
        21,
        () => n(g),
        (ie) => ie.value,
        (ie, se) => {
          const $ = /* @__PURE__ */ F(() => d(n(v).name).includes(n(se).value));
          var we = sv();
          let ue;
          var oe = p(f(we), 2), de = f(oe), B = p(oe, 2);
          {
            var re = (Se) => {
              var fe = av(), ge = f(fe);
              D((Ee) => O(ge, Ee), [() => tt(n(se).count)]), x(Se, fe);
            };
            V(B, (Se) => {
              n(se).count !== null && Se(re);
            });
          }
          D(() => {
            ue = Le(we, 1, "item", null, ue, { on: n($) }), le(we, "aria-checked", n($)), le(we, "title", n(se).label), O(de, n(se).label);
          }), Q("click", we, () => m(n(se).value)), x(ie, we);
        },
        (ie) => {
          var se = ov(), $ = f(se);
          D((we) => O($, we), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), x(ie, se);
        }
      ), D(() => {
        le(N, "aria-label", n(v).title), O(z, n(v).title);
      }), x(C, N);
    };
    V(P, (C) => {
      n(v) && C(M);
    });
  }
  x(e, y), mt();
}
St(["click", "keydown"]);
var uv = /* @__PURE__ */ L('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Da(e, t) {
  gt(t, !0);
  let r = ae(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  pn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = uv();
  let o;
  var l = f(s);
  as(l, () => t.children), cn(s, (i) => b(a, i), () => n(a)), Yt(s, (i) => Ut?.(i)), D(() => {
    le(s, "aria-label", t.label), o = xt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    pi?.apply(this, i);
  }), Tr(1, s, () => Za, () => ({ duration: 180 })), Tr(2, s, () => Za, () => ({ duration: 110 })), x(e, s), mt();
}
St(["keydown"]);
const Ri = "photos.stack", co = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], _s = { on: !0, look: co[0].value, level: null };
function dv(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ..._s };
  }
  return t === null || typeof t != "object" ? { ..._s } : {
    on: t.on !== !1,
    look: co.some((r) => r.value === t.look) ? t.look : _s.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function fv() {
  return dv(localStorage.getItem(Ri));
}
function tl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Ri, JSON.stringify(a)), a;
}
function vv(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function nl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var hv = /* @__PURE__ */ L('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), pv = /* @__PURE__ */ L('<button role="radio" data-item=""> </button>'), gv = /* @__PURE__ */ L('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), mv = /* @__PURE__ */ L('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), _v = /* @__PURE__ */ L('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), bv = /* @__PURE__ */ L('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), wv = /* @__PURE__ */ L('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function yv(e, t) {
  gt(t, !0);
  let r = ae(t, "offered", 3, null), a = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), i = /* @__PURE__ */ F(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(P) {
    const M = { ...t.stacking, ...P };
    a().photos > 0 ? b(c, M, !0) : o()(M);
  }
  function d(P) {
    P !== n(i) && u({ level: P === r().default ? null : P });
  }
  var v = wv(), h = f(v), g = p(f(h), 2);
  let w;
  var k = p(h, 2);
  {
    var m = (P) => {
      var M = _v(), C = Ge(M), N = p(f(C), 2);
      it(N, 21, () => co, (I) => I.value, (I, q) => {
        var Y = hv();
        let te;
        var _e = f(Y), ie = p(_e);
        D(() => {
          te = Le(Y, 1, "look svelte-qfl0n1", null, te, { on: t.stacking.look === n(q).value }), le(Y, "aria-checked", t.stacking.look === n(q).value), Le(_e, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), O(ie, ` ${n(q).label ?? ""}`);
        }), Q("click", Y, () => o()({ ...t.stacking, look: n(q).value })), x(I, Y);
      });
      var j = p(C, 2);
      {
        var W = (I) => {
          var q = gv(), Y = p(f(q), 2);
          it(Y, 21, () => n(l), (te) => te.value, (te, _e) => {
            var ie = pv();
            let se;
            var $ = f(ie);
            D(() => {
              se = Le(ie, 1, "segment svelte-qfl0n1", null, se, { on: n(_e).value === n(i) }), le(ie, "aria-checked", n(_e).value === n(i)), O($, n(_e).label);
            }), Q("click", ie, () => d(n(_e).value)), x(te, ie);
          }), x(I, q);
        };
        V(j, (I) => {
          n(l).length && I(W);
        });
      }
      var z = p(j, 2);
      {
        var R = (I) => {
          var q = mv();
          x(I, q);
        };
        V(z, (I) => {
          s() && I(R);
        });
      }
      x(P, M);
    };
    V(k, (P) => {
      t.stacking.on && P(m);
    });
  }
  var y = p(k, 2);
  {
    var S = (P) => {
      var M = bv(), C = f(M), N = f(C), j = p(C, 2), W = f(j), z = p(W, 2);
      D(
        (R) => O(N, `This clears your selection of ${R ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => tt(a().photos)]
      ), Q("click", W, () => b(c, null)), Q("click", z, () => {
        const R = n(c);
        b(c, null), o()(R);
      }), x(P, M);
    };
    V(y, (P) => {
      n(c) && P(S);
    });
  }
  D(() => {
    le(h, "aria-checked", t.stacking.on), w = Le(g, 1, "switch svelte-qfl0n1", null, w, { on: t.stacking.on });
  }), Q("click", h, () => u({ on: !t.stacking.on })), x(e, v), mt();
}
St(["click"]);
var xv = /* @__PURE__ */ L('<span class="badge"> </span>'), kv = /* @__PURE__ */ L("Filters<!>", 1), Sv = /* @__PURE__ */ L('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ev = /* @__PURE__ */ L('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Tv = /* @__PURE__ */ L('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), Mv = /* @__PURE__ */ L('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Av = /* @__PURE__ */ L('<button class="link svelte-zne36e">Clear all</button>'), Rv = /* @__PURE__ */ L("<div><!> <!></div>"), Pv = /* @__PURE__ */ L('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Cv = /* @__PURE__ */ L('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Lv = /* @__PURE__ */ L('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), Nv = /* @__PURE__ */ L('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), Ov = /* @__PURE__ */ L('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Iv = /* @__PURE__ */ L('<button class="menu go">Stack these</button>'), Dv = /* @__PURE__ */ L('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), jv = /* @__PURE__ */ L('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), zv = /* @__PURE__ */ L('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Fv = /* @__PURE__ */ L('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function qv(e, t) {
  gt(t, !0);
  const r = (G, ve = vn, Ve) => {
    let Be = /* @__PURE__ */ Xs(() => oc(Ve?.(), !1));
    var Ye = Sv();
    let Me;
    var xe = f(Ye);
    {
      var De = (Re) => {
        var Ue = en();
        D(() => O(Ue, n(we))), x(Re, Ue);
      }, He = (Re) => {
        var Ue = kv(), We = p(Ge(Ue));
        {
          var rt = (pt) => {
            var Ot = xv(), Pt = f(Ot);
            D(() => O(Pt, n(ue))), x(pt, Ot);
          };
          V(We, (pt) => {
            n(ue) && pt(rt);
          });
        }
        x(Re, Ue);
      }, st = (Re) => {
        var Ue = en();
        D(() => O(Ue, l().on ? "Stacks" : "Stacks off")), x(Re, Ue);
      };
      V(xe, (Re) => {
        ve() === "sort" ? Re(De) : ve() === "filters" ? Re(He, 1) : Re(st, -1);
      });
    }
    D(() => {
      Me = Le(Ye, 1, "menu svelte-zne36e", null, Me, { open: n(R) === ve(), on: n(Be) }), le(Ye, "aria-expanded", n(R) === ve());
    }), Q("click", Ye, (Re) => Ee(ve(), Re)), x(G, Ye);
  };
  let a = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = ae(t, "total", 3, null), c = ae(t, "tiles", 3, null), u = ae(t, "stacked", 3, null), d = ae(t, "loading", 3, !1), v = ae(t, "day", 3, null), h = ae(t, "selecting", 3, !1), g = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = ae(t, "onfilter", 3, () => {
  }), k = ae(t, "onsort", 3, () => {
  }), m = ae(t, "onstack", 3, () => {
  }), y = ae(t, "onclear", 3, () => {
  }), S = ae(t, "onday", 3, () => {
  }), P = ae(t, "onleaveday", 3, () => {
  }), M = ae(t, "onselecting", 3, () => {
  }), C = ae(t, "oncopy", 3, () => {
  }), N = ae(t, "ondeselect", 3, () => {
  }), j = ae(t, "onstackthese", 3, null), W = ae(t, "fixing", 3, !1), z = ae(t, "ontriage", 3, () => {
  }), R = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), I = /* @__PURE__ */ X(null), q = /* @__PURE__ */ X(0), Y = /* @__PURE__ */ X(null);
  const te = /* @__PURE__ */ F(() => c() ?? i()), _e = /* @__PURE__ */ F(() => l().on ? u() ?? 0 : 0), ie = ({ options: G }) => G.length > 1 || G.length === 1 && G[0].count < a().total, se = /* @__PURE__ */ F(() => (a()?.dimensions ?? []).filter((G) => ie(G) || s()[G.name]?.length)), $ = /* @__PURE__ */ F(() => a()?.sorts ?? []), we = /* @__PURE__ */ F(() => n($).find((G) => G.value === o())?.label ?? o()), ue = /* @__PURE__ */ F(() => Object.values(s()).reduce((G, ve) => G + ve.length, 0)), oe = /* @__PURE__ */ F(() => n(se).flatMap((G) => (s()[G.name] ?? []).map((ve) => ({
    dimension: G.name,
    value: ve,
    title: G.title,
    label: G.options.find((Ve) => Ve.value === ve)?.label ?? String(ve)
  }))));
  function de(G) {
    w()(G.dimension, s()[G.dimension].filter((ve) => ve !== G.value));
  }
  let B = /* @__PURE__ */ X(!1);
  const re = /* @__PURE__ */ F(() => n(R) === "filters" ? n(B) : n(oe).length > 0), Se = { sort: 216, filters: 540, stacks: 304, more: 176 }, fe = /* @__PURE__ */ F(() => Math.min(Se[n(R)] ?? 0, n(q))), ge = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(Y)?.offsetLeft ?? 0) - 13, n(q) - n(fe))));
  function Ee(G, ve) {
    b(Y, ve.currentTarget, !0), b(B, n(oe).length > 0), b(R, n(R) === G ? "" : G, !0);
  }
  function Xe() {
    b(R, ""), n(Y)?.focus({ preventScroll: !0 });
  }
  function be(G) {
    G.key === "Escape" && n(R) && Xe();
  }
  function ye(G) {
    n(R) && !G.target.closest(".popover, [aria-haspopup]") && b(R, "");
  }
  function U(G) {
    n(R) && !G.target.closest(".popover, [aria-haspopup]") && b(R, "");
  }
  yt(() => {
    v()?.day, b(R, "");
  }), pn(() => {
    const G = new ResizeObserver(([ve]) => {
      const Ve = Math.round(ve.borderBoxSize?.[0]?.blockSize ?? ve.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ve + "px");
    });
    return G.observe(n(I)), () => {
      G.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ke = Fv();
  kt("keydown", $t, be), kt("pointerdown", $t, ye), kt("focusin", $t, U);
  var Te = Ge(ke), je = f(Te), Ne = f(je);
  let Ae;
  var Fe = f(Ne), Je = f(Fe), Oe = f(Je), ze = p(Je, 2), $e = f(ze), at = p(ze, 2);
  {
    var _t = (G) => {
      var ve = Ev(), Ve = p(Ge(ve), 2), Be = f(Ve), Ye = p(Ve, 2), Me = f(Ye);
      D(
        (xe) => {
          O(Be, xe), O(Me, n(_e) === 1 ? "stack" : "stacks");
        },
        [() => tt(n(_e))]
      ), x(G, ve);
    };
    V(at, (G) => {
      n(_e) && G(_t);
    });
  }
  Yt(Ne, (G) => Ut?.(G));
  var ut = p(je, 2), Qe = f(ut);
  let ft;
  var dt = f(Qe);
  {
    var Et = (G) => {
      var ve = Tv(), Ve = Ge(ve), Be = f(Ve), Ye = p(Ve, 2), Me = f(Ye), xe = p(Me, 2), De = f(xe), He = p(xe, 2), st = p(Ye, 2), Re = f(st);
      r(Re, () => "stacks", () => !l().on);
      var Ue = p(Re, 2);
      Us(Ue, {}), D(
        (We, rt, pt) => {
          le(Me, "title", We), Me.disabled = !v().previous, O(De, rt), le(He, "title", pt), He.disabled = !v().next;
        },
        [
          () => v().previous ? zr(v().previous) : "No earlier photos",
          () => zr(v().day),
          () => v().next ? zr(v().next) : "No later photos"
        ]
      ), Q("click", Be, () => P()()), Q("click", Me, () => S()(v().previous)), Q("click", He, () => S()(v().next)), x(G, ve);
    }, Tt = (G) => {
      var ve = Pv(), Ve = Ge(ve), Be = f(Ve);
      r(Be, () => "sort");
      var Ye = p(Be, 2);
      r(Ye, () => "filters", () => n(ue) > 0);
      var Me = p(Ye, 2);
      r(Me, () => "stacks", () => !l().on);
      var xe = p(Me, 2);
      let De;
      var He = p(xe, 2);
      {
        var st = (pt) => {
          var Ot = Rv();
          let Pt;
          var Jt = f(Ot);
          it(Jt, 17, () => n(oe), (Mt) => Mt.dimension + " " + Mt.value, (Mt, qt) => {
            var Lt = Mv(), Zt = f(Lt), ee = f(Zt);
            D(() => {
              le(Lt, "title", `${n(qt).title ?? ""}: ${n(qt).label ?? ""}`), le(Lt, "aria-label", `Remove ${n(qt).title ?? ""}: ${n(qt).label ?? ""}`), O(ee, n(qt).label);
            }), Q("click", Lt, () => de(n(qt))), x(Mt, Lt);
          });
          var It = p(Jt, 2);
          {
            var Ct = (Mt) => {
              var qt = Av();
              Q("click", qt, () => y()()), x(Mt, qt);
            };
            V(It, (Mt) => {
              n(oe).length > 1 && Mt(Ct);
            });
          }
          D(() => Pt = Le(Ot, 1, "chips svelte-zne36e", null, Pt, { waiting: !n(re) })), x(pt, Ot);
        };
        V(He, (pt) => {
          (n(oe).length || n(re)) && pt(st);
        });
      }
      var Re = p(Ve, 2), Ue = f(Re);
      Us(Ue, {});
      var We = p(Ue, 2);
      let rt;
      D(() => {
        De = Le(xe, 1, "menu svelte-zne36e", null, De, { on: h() }), le(xe, "aria-checked", h()), rt = Le(We, 1, "menu round svelte-zne36e", null, rt, { open: n(R) === "more" }), le(We, "aria-expanded", n(R) === "more");
      }), Q("click", xe, () => M()(!h())), Q("click", We, (pt) => Ee("more", pt)), x(G, ve);
    };
    V(dt, (G) => {
      v() ? G(Et) : G(Tt, -1);
    });
  }
  Yt(Qe, (G) => Ut?.(G));
  var Ht = p(Qe, 2);
  {
    var _ = (G) => {
      Da(G, {
        label: "Sort",
        get left() {
          return n(ge);
        },
        get width() {
          return n(fe);
        },
        children: (ve, Ve) => {
          var Be = Lv();
          it(Be, 23, () => n($), (Ye) => Ye.value, (Ye, Me, xe) => {
            var De = Cv();
            let He;
            var st = f(De), Re = f(st);
            D(() => {
              He = Le(De, 1, "item svelte-zne36e", null, He, {
                pair: n(xe) > 0 && n(xe) % 2 === 0,
                on: n(Me).value === o()
              }), le(De, "aria-checked", n(Me).value === o()), le(De, "data-current", n(Me).value === o()), O(Re, n(Me).label);
            }), Q("click", De, () => {
              k()(n(Me).value), Xe();
            }), x(Ye, De);
          }), x(ve, Be);
        },
        $$slots: { default: !0 }
      });
    }, T = (G) => {
      Da(G, {
        label: "Filters",
        get left() {
          return n(ge);
        },
        get width() {
          return n(fe);
        },
        children: (ve, Ve) => {
          cv(ve, {
            get dimensions() {
              return n(se);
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
    }, J = (G) => {
      Da(G, {
        label: "Stacks",
        get left() {
          return n(ge);
        },
        get width() {
          return n(fe);
        },
        children: (ve, Ve) => {
          {
            let Be = /* @__PURE__ */ F(() => a()?.stacking), Ye = /* @__PURE__ */ F(() => !d() && i() !== null && i() === c());
            yv(ve, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(Be);
              },
              get selected() {
                return g();
              },
              get none() {
                return n(Ye);
              },
              get onstack() {
                return m();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ce = (G) => {
      Da(G, {
        label: "More",
        get left() {
          return n(ge);
        },
        get width() {
          return n(fe);
        },
        children: (ve, Ve) => {
          var Be = Nv(), Ye = f(Be), Me = p(Ye, 2);
          Q("click", Ye, () => location.assign("/add")), Q("click", Me, () => z()()), x(ve, Be);
        },
        $$slots: { default: !0 }
      });
    };
    V(Ht, (G) => {
      n(R) === "sort" ? G(_) : n(R) === "filters" ? G(T, 1) : n(R) === "stacks" ? G(J, 2) : n(R) === "more" && G(ce, 3);
    });
  }
  cn(Te, (G) => b(I, G), () => n(I));
  var Ie = p(Te, 2);
  {
    var Ke = (G) => {
      var ve = zv(), Ve = f(ve);
      {
        var Be = (Me) => {
          var xe = Dv(), De = Ge(xe), He = f(De), st = f(He), Re = p(He, 2), Ue = f(Re), We = p(Re, 2);
          {
            var rt = (It) => {
              var Ct = Ov(), Mt = p(Ge(Ct), 2), qt = f(Mt), Lt = p(Mt, 2), Zt = f(Lt);
              D(
                (ee) => {
                  O(qt, ee), O(Zt, g().stacks === 1 ? "stack" : "stacks");
                },
                [() => tt(g().stacks)]
              ), x(It, Ct);
            };
            V(We, (It) => {
              g().stacks && It(rt);
            });
          }
          var pt = p(De, 2);
          {
            var Ot = (It) => {
              var Ct = Iv();
              D(() => Ct.disabled = W()), Q("click", Ct, () => j()()), x(It, Ct);
            };
            V(pt, (It) => {
              j() && It(Ot);
            });
          }
          var Pt = p(pt, 2), Jt = p(Pt, 2);
          D(
            (It) => {
              O(st, It), O(Ue, g().photos === 1 ? "photo" : "photos");
            },
            [() => tt(g().photos)]
          ), Q("click", Pt, () => C()()), Q("click", Jt, () => N()()), x(Me, xe);
        }, Ye = (Me) => {
          var xe = jv(), De = p(Ge(xe), 2);
          Q("click", De, () => M()(!1)), x(Me, xe);
        };
        V(Ve, (Me) => {
          g().photos ? Me(Be) : Me(Ye, -1);
        });
      }
      Yt(ve, (Me) => Ut?.(Me)), Tr(1, ve, () => Qa, () => ({ duration: 180 })), Tr(2, ve, () => Qa, () => ({ duration: 120 })), x(G, ve);
    };
    V(Ie, (G) => {
      h() && !v() && G(Ke);
    });
  }
  D(
    (G) => {
      Ae = Le(Ne, 1, "glass lifts tally svelte-zne36e", null, Ae, { paired: l().on, loading: d() }), le(Ne, "aria-busy", d()), O(Oe, G), O($e, n(te) === 1 ? "photo" : "photos"), ft = Le(Qe, 1, "glass lifts bar svelte-zne36e", null, ft, { chipped: n(re) });
    },
    [() => n(te) === null ? "…" : tt(n(te))]
  ), Br(ut, "clientWidth", (G) => b(q, G)), x(e, ke), mt();
}
St(["click"]);
const Bv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], rl = "That photo is no longer in the library.", al = "The file for that photo is not where it should be.", Hv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": rl,
  "/api/reveal 404": rl,
  "/api/reveal 403": al,
  "/api/reveal 409": al
};
function Kv(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = Bv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: Hv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Yv(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Uv(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (N) => Math.sqrt(N) * 120, easing: l = Yv } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Wv(e), h = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, w = t.left + t.width * u, k = t.top + t.height * d, m = r.left + r.width * u, y = r.top + r.height * d, S = (w - m) * h, P = (k - y) * g, M = t.width / r.width, C = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + P * P)) : o,
    easing: l,
    css: (N, j) => {
      var W = j * S, z = j * P, R = N + j * M, I = N + j * C;
      return `transform: ${c} translate(${W}px, ${z}px) scale(${R}, ${I});`;
    }
  };
}
function Wv(e) {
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
function Gv(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Xv(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Vv(e) {
  return { action: "remove", photos: [e.s] };
}
function Jv(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Zv(e) {
  return e?.endsWith("-alone") ?? !1;
}
const an = 4, Gn = 220, Qv = 340, uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, $v = 3;
function fo(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (uo[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function mr(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function eh(e, t, r, a, s, o) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, u = 0, d = 1 / 0;
    for (; i < e.length && (c += mr(e[i]), u += mr(e[i]) * fo(o, e[i]), i++, d = (r - an * (i - l - 1) + u) / c, !(d <= Gn)); )
      ;
    if (d > Gn && !a) break;
    s(l, i, Math.round(d > Qv ? Gn : d)), l = i;
  }
  return l;
}
const vo = 28, Pi = 30, Ci = 44, th = 22, nh = 160, Li = 300, rh = (e) => Math.min(nh, e * 0.3), ah = 4, sl = 64, ho = 8;
function Nn(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; s <= t + ho && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ha(e, t, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = t; u < r; u++)
    l += mr(e[u]), i += mr(e[u]) * fo(o, e[u]);
  const c = an * (r - t - 1) + (vo - an) * (a - 1);
  return (s - c + i) / l;
}
function sh(e) {
  return e > Li ? 2 + 2 * (1 - Gn / e) : 0.1 + 3 * (e / Gn - 1) ** 2;
}
function ol(e, t, r) {
  const a = [{ cost: 0, from: 0, height: 0 }];
  for (let o = 1; o <= e; o++) {
    a[o] = { cost: 1 / 0, from: o - 1, height: 0 };
    for (let l = o - 1; l >= 0; l--) {
      const i = r(l, o);
      if (i < t && l < o - 1) break;
      const c = a[l].cost + sh(i);
      c < a[o].cost && (a[o] = { cost: c, from: l, height: i });
    }
  }
  const s = [];
  for (let o = e; o > 0; o = a[o].from) s.unshift({ from: a[o].from, to: o, height: a[o].height });
  return s;
}
function oh(e, t, r, a, s, o, l) {
  const i = a ? e.length : e.length - ho, c = (v, h, g) => {
    const w = g > Li;
    s(v, h, Math.round(w ? Gn : g), w);
  }, u = rh(r);
  let d = t;
  for (; d < i; ) {
    const v = [];
    let h = d, g = !0;
    for (; h < i && h - d < sl; ) {
      const S = Nn(e, h, l), P = h > 0 && Nn(e, h - 1, l) === S;
      let M = h + 1;
      for (; M < i && Nn(e, M, l) === S; ) M++;
      if (P || ha(e, h, M, 1, r, o) < u) break;
      if (M === i && !a) {
        g = !1;
        break;
      }
      v.push({ from: h, to: M }), h = M;
    }
    if (v.length) {
      if (!g || h === i && !a) return d;
      const S = ol(v.length, u, (P, M) => ha(e, v[P].from, v[M - 1].to, M - P, r, o));
      h - d >= sl && h < i && S.length > 2 && (S.length -= 2);
      for (const P of S) c(v[P.from].from, v[P.to - 1].to, P.height);
      d = v[S[S.length - 1].to - 1].to;
      continue;
    }
    if (!g) return d;
    const w = Nn(e, d, l);
    let k = d + 1;
    for (; k < i && Nn(e, k, l) === w; ) k++;
    let m = 0;
    for (let S = d; S < k; S++) m += mr(e[S]) * Gn;
    for (; m > r * ah; ) {
      let S = d + 1;
      for (; S < k && ha(e, d, S, 1, r, o) > Gn; ) S++;
      for (c(d, S, ha(e, d, S, 1, r, o)); d < S; d++) m -= mr(e[d]) * Gn;
    }
    if (k === i && !a) return d;
    const y = d;
    for (const S of ol(k - y, u, (P, M) => ha(e, y + P, y + M, 1, r, o)))
      c(y + S.from, y + S.to, S.height);
    d = k;
  }
  return d;
}
function Ni(e, t, r, a, s, o, l = null) {
  const i = e[e.length - 1];
  let c = i ? i.top + i.height + an : 0;
  return (l ? oh : eh)(t, r, a, s, (d, v, h, g = !1) => {
    const w = [];
    for (let m = d; l && m < v; m++) {
      const y = Nn(t, m, l), S = m > 0 ? Nn(t, m - 1, l) : void 0;
      y !== S && w.push({ at: m, day: y, month: S === void 0 || y?.slice(0, 7) !== S?.slice(0, 7) });
    }
    const k = w.length ? Pi + (w.some((m) => m.month) ? Ci : 0) + (d > 0 ? th : 0) : 0;
    e.push({ top: c + k, height: h, from: d, to: v, lead: k, loose: g, days: w }), c += k + h + an;
  }, o, l);
}
function oa(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    l > e.from && e.days?.some((d) => d.at === l) && (o += vo - an);
    const i = fo(a, t[l]), c = Math.round(mr(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + an;
  }
  return s;
}
const lh = 160, ih = 210;
function ch(e, t, r, a) {
  if (!e.days.length) return [];
  const s = oa(e, t, r, a), o = e.days.map((c, u) => {
    const d = s[c.at - e.from], v = e.days[u + 1], h = v ? s[v.at - e.from].x - vo : r, g = Pi + (c.month ? Ci : 0);
    return { ...c, x: d.x, w: h - d.x, top: e.top - g, height: g };
  }), l = o.some((c) => c.w < lh), i = o.some((c) => c.month && c.w < ih);
  return o.map((c) => ({ ...c, short: l, brief: i }));
}
function uh(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function dh(e, t, r, a) {
  const { steps: s, lean: o } = uo[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + $v * (u + 1) / t) };
  });
}
function bs(e, t, r, a, s) {
  const o = Bn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of oa(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Bn(e, t, r) {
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
const fh = 25;
function ll(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = mr(o) * r;
    s + an + l > t && (a.push([]), s = -an), a.at(-1).push(l), s += an + l;
  }
  return a;
}
function il(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(mr)));
  const o = (d) => {
    const v = ll(e, t, d).length;
    return v * d + an * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < fh && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ll(e, t, a), i = (d) => d.reduce((v, h) => v + h, 0) + an * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - an * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((g) => {
      const w = {
        x: Math.round(h),
        y: Math.round(u + v * (a + an)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return h += g + an, w;
    });
  });
}
function cl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function vh(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const ws = (e) => {
  var t = hh();
  x(e, t);
};
var hh = /* @__PURE__ */ Tn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), ph = /* @__PURE__ */ L('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), gh = /* @__PURE__ */ L('<button class="picture svelte-5g1i2z" type="button"><!></button>'), mh = /* @__PURE__ */ L('<div class="picture svelte-5g1i2z"><!></div>'), _h = /* @__PURE__ */ L('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), bh = /* @__PURE__ */ L('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), wh = /* @__PURE__ */ L('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), yh = /* @__PURE__ */ L("<div><!> <!></div>"), xh = /* @__PURE__ */ L('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), kh = /* @__PURE__ */ L('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Sh = /* @__PURE__ */ L('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Eh = /* @__PURE__ */ L('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Th = /* @__PURE__ */ L('<button class="reset svelte-5g1i2z" type="button"> </button>'), Mh = /* @__PURE__ */ L('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Ah(e, t) {
  gt(t, !0);
  const r = (ee, Pe = vn) => {
    var qe = ph(), vt = Ge(qe), Dt = p(vt, 2);
    let Bt;
    D(
      (A) => {
        le(vt, "src", `/t/${Pe().s ?? ""}.webp`), le(Dt, "src", `/d/${Pe().s ?? ""}.webp`), le(Dt, "decoding", n($) >= 0 ? "sync" : "async"), Bt = Le(Dt, 1, "svelte-5g1i2z", null, Bt, A);
      },
      [() => ({ loaded: n(Y).has(Pe().id) })]
    ), kt("load", Dt, () => b(Y, new Set(n(Y)).add(Pe().id), !0)), x(ee, qe);
  };
  let a = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), v = ae(t, "fixing", 3, !1), h = ae(t, "still", 3, !1), g = ae(t, "back", 3, !1), w = ae(t, "forward", 3, !1), k = ae(t, "onstep", 3, () => {
  }), m = ae(t, "onreveal", 3, () => {
  }), y = ae(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ X(bt(document.documentElement.clientWidth)), P = /* @__PURE__ */ X(bt(document.documentElement.clientHeight));
  const M = 84, C = 44, N = /* @__PURE__ */ F(() => n(S) < 640), j = /* @__PURE__ */ F(() => n(N) ? 64 : 28), W = /* @__PURE__ */ F(() => n(N) ? 12 : 72), z = /* @__PURE__ */ F(() => a().length > 1), R = /* @__PURE__ */ F(() => n(z) ? `${a().length} photos in this stack` : "One photo"), I = /* @__PURE__ */ F(() => a().findIndex((ee) => ee.id === s()));
  let q = /* @__PURE__ */ X(null), Y = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ F(() => Math.max(0, n(S) - n(W) * 2)), _e = /* @__PURE__ */ F(() => Math.max(0, n(P) - n(j) - M)), ie = /* @__PURE__ */ F(() => il(a(), n(te), n(_e)));
  let se = /* @__PURE__ */ X(null);
  const $ = /* @__PURE__ */ F(() => vh(a(), n(se))), we = /* @__PURE__ */ F(() => n(ie).map((ee, Pe) => Pe === n($) ? il([a()[Pe]], n(te), n(_e))[0] : ee)), ue = /* @__PURE__ */ F(() => n($) >= 0 ? `${n($) + 1} of ${a().length}` : `${a().length} photos`), oe = /* @__PURE__ */ F(() => a()[n($) >= 0 ? n($) : Math.max(0, n(I))]);
  function de(ee, Pe, qe) {
    const vt = ee.id === s() || qe === n($) ? o() : l().get(ee.id);
    return vt ? cl(
      {
        x: vt.left - n(W),
        y: vt.top - n(re) - n(j),
        w: vt.width,
        h: vt.height
      },
      Pe
    ) : null;
  }
  let B = window.scrollY, re = /* @__PURE__ */ X(0);
  yt(() => {
    o(), B = window.scrollY;
  });
  let Se = /* @__PURE__ */ X(null);
  const fe = /* @__PURE__ */ F(() => n(oe)?.id);
  yt(() => {
    const ee = n(fe);
    let Pe = !0;
    const qe = setTimeout(
      async () => {
        const vt = await i()(ee);
        Pe && b(Se, vt, !0);
      },
      90
    );
    return () => {
      Pe = !1, clearTimeout(qe);
    };
  });
  const ge = 220, Ee = 110, Xe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let be = /* @__PURE__ */ X(null), ye = null, U = 0;
  const ke = (ee) => n(q)?.querySelectorAll(".frame")[ee];
  function Te() {
    ye?.cancel(), ye = null, b(be, null);
  }
  async function je(ee, Pe) {
    const qe = n(q).querySelector(".frames").getBoundingClientRect(), vt = ke(ee).getBoundingClientRect();
    if (Te(), b(se, Pe, !0), Xe() || (b(be, a()[ee].id, !0), await Er(), !n(
      q
      // closed meanwhile
    ))) return;
    const Dt = {
      x: vt.left - qe.left,
      y: vt.top - qe.top,
      w: vt.width,
      h: vt.height
    }, Bt = ke(ee)?.animate({ transform: [cl(Dt, n(we)[ee]) ?? "none", "none"] }, {
      duration: ge,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Bt) return Te();
    ye = Bt, Bt.onfinish = () => ye === Bt && Te();
  }
  let Ne = !1;
  function Ae(ee, Pe) {
    n(ut) || (Ne = Pe, je(ee, { id: a()[ee].id, at: ee }), n(q).focus({ preventScroll: !0 }));
  }
  async function Fe() {
    const ee = n($);
    await je(ee, null), Ne && n(q) && ke(ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Je(ee) {
    const Pe = n($) + ee;
    Pe < 0 || Pe >= a().length || (Te(), b(se, { id: a()[Pe].id, at: Pe }, !0));
  }
  yt(() => {
    n($), a().length < 2 && b(se, null), Er().then(() => {
      document.activeElement === document.body && n(q)?.focus({ preventScroll: !0 });
    });
  });
  const Oe = 1600;
  let ze = /* @__PURE__ */ X(!1), $e = 0;
  function at() {
    b(ze, !1), clearTimeout($e), $e = setTimeout(() => b(ze, !0), Oe);
  }
  const _t = 220;
  let ut = /* @__PURE__ */ X(!1), Qe = 0;
  function ft() {
    n(ut) || (Te(), b(re, window.scrollY - B), b(ut, !0), Qe = setTimeout(y(), _t));
  }
  function dt(ee, Pe = !1) {
    if (n(ut)) return;
    if (n($) < 0) {
      k()(ee, Pe);
      return;
    }
    const qe = performance.now();
    Pe && qe - U < Ee || (U = qe, Je(ee));
  }
  function Et(ee) {
    const Pe = [...n(q).querySelectorAll("button:not(:disabled)")].filter((Dt) => Dt.checkVisibility({ visibilityProperty: !0 })), qe = Pe.indexOf(document.activeElement), vt = qe >= 0 || document.activeElement === n(q);
    (ee.shiftKey ? qe > 0 : vt && qe < Pe.length - 1) || (ee.preventDefault(), Pe.at(ee.shiftKey ? -1 : 0)?.focus());
  }
  function Tt(ee) {
    if (!(ee.altKey || ee.ctrlKey || ee.metaKey)) {
      if (ee.key === "Tab") {
        Et(ee);
        return;
      }
      if (ee.key === "Escape") {
        n($) >= 0 && !n(ut) ? Fe() : ft();
        return;
      }
      if ((ee.key === "Enter" || ee.key === " ") && ee.target === n(q)) {
        if (ee.preventDefault(), ee.repeat || !n(z)) return;
        n($) >= 0 ? Fe() : Ae(Math.max(0, n(I)), !1);
        return;
      }
      ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), dt(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
    }
  }
  function Ht(ee) {
    ee.button !== 0 || !n(q).contains(ee.target) || ee.target.closest(".frame, .lane, .actions") || ft();
  }
  pn(() => (n(q)?.focus(), at(), () => {
    ye?.cancel(), clearTimeout($e), clearTimeout(Qe);
  }));
  var _ = Mh();
  kt("keydown", $t, Tt), kt("pointerdown", $t, Ht), kt("pointermove", $t, at);
  let T;
  xt(_, "", {}, { "--leave": "220ms" });
  var J = f(_);
  let ce, Ie;
  it(J, 31, a, (ee) => ee.id, (ee, Pe, qe) => {
    var vt = yh();
    let Dt, Bt;
    var A = f(vt);
    {
      var H = (he) => {
        var Ce = gh(), ct = f(Ce);
        r(ct, () => n(Pe)), D(() => le(Ce, "aria-label", n(qe) === n($) ? "Back to the whole stack" : `Enlarge photo ${n(qe) + 1} of ${a().length}${n(qe) === n(I) ? ", the cover" : ""}`)), Q("click", Ce, (At) => n(qe) === n($) ? Fe() : Ae(n(qe), At.detail === 0)), x(he, Ce);
      }, K = (he) => {
        var Ce = mh(), ct = f(Ce);
        r(ct, () => n(Pe)), x(he, Ce);
      };
      V(A, (he) => {
        n(z) ? he(H) : he(K, -1);
      });
    }
    var ne = p(A, 2);
    {
      var me = (he) => {
        var Ce = wh();
        let ct;
        var At = f(Ce);
        {
          var Kt = (zn) => {
            var Mn = _h(), ot = f(Mn);
            ws(ot), x(zn, Mn);
          }, gn = (zn) => {
            var Mn = bh(), ot = f(Mn);
            ws(ot), Q("click", Mn, () => d()("cover", n(Pe))), x(zn, Mn);
          };
          V(At, (zn) => {
            n(qe) === n(I) ? zn(Kt) : zn(gn, -1);
          });
        }
        var Vn = p(At, 2);
        D(() => ct = Le(Ce, 1, "tools svelte-5g1i2z", null, ct, {
          small: n(we)[n(qe)].w < 264,
          tiny: n(we)[n(qe)].w < 130
        })), Q("click", Vn, () => d()("remove", n(Pe))), x(he, Ce);
      };
      V(ne, (he) => {
        n(z) && u() && he(me);
      });
    }
    D(
      (he, Ce) => {
        Dt = Le(vt, 1, "frame svelte-5g1i2z", null, Dt, he), Bt = xt(vt, "", Bt, Ce);
      },
      [
        () => ({
          cover: n(qe) === n(I),
          large: n(qe) === n($),
          top: n(Pe).id === n(be),
          flies: n(qe) === n(I) || l().has(n(Pe).id) || n(ut) && n(qe) === n($)
        }),
        () => ({
          left: `${n(we)[n(qe)].x ?? ""}px`,
          top: `${n(we)[n(qe)].y ?? ""}px`,
          width: `${n(we)[n(qe)].w ?? ""}px`,
          height: `${n(we)[n(qe)].h ?? ""}px`,
          "--flight": de(n(Pe), n(we)[n(qe)], n(qe))
        })
      ]
    ), ju(vt, () => Uv, () => ({ duration: n($) >= 0 || Xe() ? 0 : 220 })), x(ee, vt);
  });
  var Ke = p(J, 2);
  let G;
  var ve = f(Ke);
  {
    var Ve = (ee) => {
      var Pe = xh(), qe = f(Pe);
      D(() => O(qe, n(ue))), x(ee, Pe);
    };
    V(ve, (ee) => {
      n(z) && ee(Ve);
    });
  }
  var Be = p(ve, 2), Ye = f(Be), Me = p(Be, 2);
  {
    var xe = (ee) => {
      var Pe = kh(), qe = Ge(Pe);
      let vt;
      var Dt = f(qe);
      ws(Dt);
      var Bt = p(Dt, 1, !0), A = p(qe, 2), H = f(A);
      D(() => {
        vt = Le(qe, 1, "crown svelte-5g1i2z", null, vt, { on: n($) === n(I) }), le(qe, "aria-disabled", n($) === n(I)), O(Bt, n($) === n(I) ? "Cover" : "Make cover"), O(H, n(N) ? "Take out" : "Take out of stack");
      }), Q("click", qe, () => n($) !== n(I) && d()("cover", n(oe))), Q("click", A, () => d()("remove", n(oe))), x(ee, Pe);
    }, De = (ee) => {
      var Pe = Sh(), qe = p(f(Pe)), vt = f(qe);
      D(
        (Dt) => {
          Pe.disabled = !n(Se)?.day, O(vt, Dt);
        },
        [() => n(Se)?.day ? tt(n(Se).count) : ""]
      ), Q("click", Pe, () => c()(s())), x(ee, Pe);
    };
    V(Me, (ee) => {
      n($) >= 0 && u() ? ee(xe) : c() && ee(De, 1);
    });
  }
  var He = p(Me, 2);
  {
    var st = (ee) => {
      var Pe = Eh();
      D(() => le(Pe, "title", n(z) && n($) < 0 ? "Show the cover in its folder" : null)), Q("click", Pe, () => m()(n(oe))), x(ee, Pe);
    };
    V(He, (ee) => {
      n(N) && n($) >= 0 || ee(st);
    });
  }
  var Re = p(He, 2);
  {
    var Ue = (ee) => {
      var Pe = Th(), qe = f(Pe);
      D(() => O(qe, n(z) ? "Reset stack" : "Put back in stack")), Q("click", Pe, () => d()("reset")), x(ee, Pe);
    }, We = /* @__PURE__ */ F(() => n($) < 0 && u() && (n(z) || Zv(u())));
    V(Re, (ee) => {
      n(We) && ee(Ue);
    });
  }
  Yt(Ke, (ee) => Ut?.(ee));
  var rt = p(Ke, 2);
  let pt, Ot;
  var Pt = f(rt);
  Yt(Pt, (ee) => Ut?.(ee));
  var Jt = p(rt, 2);
  let It, Ct;
  var Mt = f(Jt);
  Yt(Mt, (ee) => Ut?.(ee));
  var qt = p(Jt, 2);
  let Lt;
  var Zt = f(qt);
  Yt(Zt, (ee) => Ut?.(ee)), cn(_, (ee) => b(q, ee), () => n(q)), D(
    (ee) => {
      T = Le(_, 1, "glass pane svelte-5g1i2z", null, T, {
        resting: n(ze),
        leaving: n(ut),
        still: h(),
        fixing: v()
      }), le(_, "aria-label", n(R)), ce = Le(J, 1, "frames svelte-5g1i2z", null, ce, { one: n($) >= 0, moving: n(be) !== null }), Ie = xt(J, "", Ie, { inset: `${n(j) ?? ""}px ${n(W) ?? ""}px 84px` }), G = Le(Ke, 1, "glass actions svelte-5g1i2z", null, G, { narrow: n(N) }), O(Ye, ee), pt = Le(rt, 1, "lane svelte-5g1i2z", null, pt, { narrow: n(N) }), Ot = xt(rt, "", Ot, {
        width: "44px",
        left: `${(n(N) ? n(W) : (n(W) - C) / 2) ?? ""}px`
      }), le(Pt, "title", `${n($) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), le(Pt, "aria-label", n($) >= 0 ? "Previous in this stack" : "Previous"), Pt.disabled = n($) >= 0 ? n($) === 0 : !g(), It = Le(Jt, 1, "lane svelte-5g1i2z", null, It, { narrow: n(N) }), Ct = xt(Jt, "", Ct, {
        width: "44px",
        right: `${(n(N) ? n(W) : (n(W) - C) / 2) ?? ""}px`
      }), le(Mt, "title", `${n($) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), le(Mt, "aria-label", n($) >= 0 ? "Next in this stack" : "Next"), Mt.disabled = n($) >= 0 ? n($) === a().length - 1 : !w(), Lt = xt(qt, "", Lt, {
        width: "44px",
        right: `${(n(N) ? n(W) : (n(W) - C) / 2) ?? ""}px`
      }), le(Zt, "title", n($) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Se)?.day ? zr(n(Se).day, n(N) ? "short" : "long") : ""
    ]
  ), Q("click", Pt, () => dt(-1)), Q("click", Mt, () => dt(1)), Q("click", Zt, ft), Br(_, "clientWidth", (ee) => b(S, ee)), Br(_, "clientHeight", (ee) => b(P, ee)), x(e, _), mt();
}
St(["click"]);
var Rh = /* @__PURE__ */ L('<span class="err svelte-uzy12d"> </span>'), Ph = /* @__PURE__ */ L('<span class="muted svelte-uzy12d"> </span>'), Ch = /* @__PURE__ */ L(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Lh = /* @__PURE__ */ L('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Nh(e, t) {
  gt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await Nt.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Lh(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = Rh(), w = f(g);
      D(() => O(w, n(s))), x(h, g);
    }, v = (h) => {
      var g = Wn(), w = Ge(g);
      {
        var k = (y) => {
          var S = Ph(), P = f(S);
          D(
            (M) => O(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${M ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), x(y, S);
        }, m = (y) => {
          var S = Ch(), P = f(S), M = f(P), C = p(P, 2), N = f(C);
          D(
            (j) => {
              O(M, j), O(N, n(r).command);
            },
            [() => tt(n(r).worklist)]
          ), x(y, S);
        };
        V(w, (y) => {
          n(r).worklist === 0 ? y(k) : y(m, -1);
        });
      }
      x(h, g);
    };
    V(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  D(() => {
    i.disabled = n(a), O(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), x(e, l), mt();
}
St(["click"]);
var Oh = /* @__PURE__ */ L("<button> </button>"), Ih = /* @__PURE__ */ L('<p class="bad svelte-1xjbga"> </p>'), Dh = /* @__PURE__ */ L('<p class="muted svelte-1xjbga"> </p>'), jh = /* @__PURE__ */ Tn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), zh = /* @__PURE__ */ Tn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Fh = /* @__PURE__ */ Tn('<circle cx="8" cy="8"></circle>'), qh = /* @__PURE__ */ L('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Bh = /* @__PURE__ */ L('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Hh = /* @__PURE__ */ L(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Kh = /* @__PURE__ */ L('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Yh(e, t) {
  gt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ F(() => n(a)?.state === "running"), u = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ F(() => n(a)?.steps.find((B) => B.state === "failed"));
  yt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const B = await Nt.rebuildStatus();
      b(a, B, !0), b(o, null), B.state === "done" && B.started_at !== n(i) && (b(i, B.started_at, !0), t.oncomplete?.());
    } catch (B) {
      b(o, String(B), !0);
    }
  }
  pn(() => {
    v();
  }), yt(() => {
    if (!n(c)) return;
    const B = setInterval(v, 700);
    return () => clearInterval(B);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(a, await Nt.rebuild(), !0);
    } catch (B) {
      b(o, String(B), !0);
    }
  }
  var g = Kh(), w = Ge(g), k = f(w), m = f(k), y = p(k, 2);
  {
    var S = (B) => {
      var re = Oh();
      let Se;
      var fe = f(re);
      D(() => {
        Se = Le(re, 1, "link svelte-1xjbga", null, Se, { bad: n(a).state === "failed" }), O(fe, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", re, () => b(s, !0)), x(B, re);
    };
    V(y, (B) => {
      n(a) && n(a).state !== "idle" && B(S);
    });
  }
  var P = p(w, 2), M = f(P), C = f(M), N = f(C), j = p(C, 2);
  {
    var W = (B) => {
      var re = Ih(), Se = f(re);
      D(() => O(Se, n(o))), x(B, re);
    };
    V(j, (B) => {
      n(o) && B(W);
    });
  }
  var z = p(j, 2), R = f(z);
  {
    var I = (B) => {
      var re = en();
      D(() => O(re, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(B, re);
    }, q = (B) => {
      var re = en("The grid now matches your rules.");
      x(B, re);
    }, Y = (B) => {
      var re = en("This can take a few minutes. You can close this and it carries on.");
      x(B, re);
    };
    V(R, (B) => {
      n(a)?.state === "failed" ? B(I) : n(a)?.state === "done" ? B(q, 1) : n(c) && B(Y, 2);
    });
  }
  var te = p(z, 2);
  {
    var _e = (B) => {
      var re = Dh(), Se = f(re);
      D(() => O(Se, n(a).error)), x(B, re);
    };
    V(te, (B) => {
      n(a)?.state === "failed" && B(_e);
    });
  }
  var ie = p(te, 2);
  it(ie, 21, () => n(a)?.steps ?? [], rr, (B, re) => {
    var Se = Bh(), fe = f(Se), ge = f(fe), Ee = f(ge);
    {
      var Xe = (Oe) => {
        var ze = jh();
        x(Oe, ze);
      }, be = (Oe) => {
        var ze = zh();
        x(Oe, ze);
      }, ye = (Oe) => {
        var ze = Fh();
        D(() => le(ze, "r", n(re).state === "running" ? 4 : 2)), x(Oe, ze);
      };
      V(Ee, (Oe) => {
        n(re).state === "done" ? Oe(Xe) : n(re).state === "failed" ? Oe(be, 1) : Oe(ye, -1);
      });
    }
    var U = p(fe, 2), ke = f(U), Te = p(ke), je = f(Te), Ne = p(U, 2), Ae = f(Ne), Fe = p(Ne, 2);
    {
      var Je = (Oe) => {
        var ze = qh(), $e = p(f(ze), 2), at = f($e);
        D(
          (_t) => {
            ze.open = n(re).state === "failed", O(at, _t);
          },
          [() => n(re).log.join(`
`)]
        ), x(Oe, ze);
      };
      V(Fe, (Oe) => {
        n(re).log.length && Oe(Je);
      });
    }
    D(() => {
      Le(Se, 1, no(n(re).state), "svelte-1xjbga"), O(ke, r[n(re).name] ?? n(re).name), O(je, `, ${n(re).state ?? ""}`), O(Ae, n(re).seconds === null ? "" : n(re).seconds + " s");
    }), x(B, Se);
  });
  var se = p(ie, 2);
  {
    var $ = (B) => {
      var re = Hh(), Se = p(f(re), 6), fe = f(Se);
      D(() => O(fe, `python -m photolib.restore_state ${n(u) ?? ""}`)), x(B, re);
    };
    V(se, (B) => {
      n(u) && B($);
    });
  }
  var we = p(se, 2), ue = f(we), oe = f(ue), de = p(ue, 2);
  jl(de), cn(P, (B) => b(l, B), () => n(l)), D(() => {
    k.disabled = n(c), O(m, n(c) ? "Applying…" : "Apply to grid"), O(N, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), O(oe, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", k, h), kt("close", P, () => b(s, !1)), Q("click", P, (B) => B.target === n(l) && b(s, !1)), Q("click", de, () => b(s, !1)), x(e, g), mt();
}
St(["click"]);
var Uh = /* @__PURE__ */ L('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ul = /* @__PURE__ */ L("<option> </option>"), Wh = /* @__PURE__ */ L('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Gh = /* @__PURE__ */ L('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Xh(e, t) {
  gt(t, !0);
  let r = ae(t, "candidate", 3, null), a = ae(t, "saving", 3, !1), s = ae(t, "counts", 3, null), o = ae(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ F(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), w = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const M = s().candidate_excluded_paths - s().excluded_paths, C = En(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!M) return "Changes nothing with your current rules.";
    const N = `${tt(Math.abs(M))} ${Math.abs(M) === 1 ? "file" : "files"} (${C})`;
    return M > 0 ? `Excludes ${N} more.` : `Brings back ${N}.`;
  });
  function k(M, C) {
    const N = { ...r(), [M]: C };
    if (M === "column") {
      const j = i[C] ?? ["="];
      j.includes(N.op) || (N.op = j[0]), N.value = d.has(C) ? 0 : "";
    }
    M === "op" && C === "is null" && (N.value = null), M === "value" && d.has(N.column) && (N.value = Number(C) || 0), t.onedit(N);
  }
  var m = Wn(), y = Ge(m);
  {
    var S = (M) => {
      var C = Uh(), N = f(C), j = f(N), W = p(N, 2);
      D((z) => O(j, `Showing ${z ?? ""}.`), [() => $a(r()).toLowerCase()]), Q("click", W, function(...z) {
        t.onclear?.apply(this, z);
      }), x(M, C);
    }, P = (M) => {
      var C = Gh(), N = f(C), j = f(N), W = f(j);
      W.value = W.__value = "exclude";
      var z = p(W);
      z.value = z.__value = "include";
      var R;
      Oa(j);
      var I = p(j, 2);
      it(I, 21, () => l, rr, (be, ye) => {
        var U = ul(), ke = f(U), Te = {};
        D(() => {
          O(ke, c[n(ye)]), Te !== (Te = n(ye)) && (U.value = (U.__value = n(ye)) ?? "");
        }), x(be, U);
      });
      var q;
      Oa(I);
      var Y = p(I, 2);
      it(Y, 21, () => n(v), rr, (be, ye) => {
        var U = ul(), ke = f(U), Te = {};
        D(() => {
          O(ke, u[n(ye)]), Te !== (Te = n(ye)) && (U.value = (U.__value = n(ye)) ?? "");
        }), x(be, U);
      });
      var te;
      Oa(Y);
      var _e = p(Y, 2);
      {
        var ie = (be) => {
          var ye = Wh();
          D(() => Gr(ye, r().value ?? "")), Q("input", ye, (U) => k("value", U.currentTarget.value)), x(be, ye);
        };
        V(_e, (be) => {
          n(h) && be(ie);
        });
      }
      var se = p(_e, 2), $ = f(se);
      $.value = $.__value = "end";
      var we = p($);
      we.value = we.__value = "0";
      var ue;
      Oa(se);
      var oe = p(N, 2), de = f(oe), B = f(de), re = f(B), Se = p(B, 2), fe = f(Se), ge = p(de, 2), Ee = f(ge), Xe = p(ge, 2);
      D(
        (be, ye, U) => {
          R !== (R = r().decision ?? "exclude") && (j.value = (j.__value = r().decision ?? "exclude") ?? "", _a(j, r().decision ?? "exclude")), q !== (q = r().column) && (I.value = (I.__value = r().column) ?? "", _a(I, r().column)), te !== (te = r().op) && (Y.value = (Y.__value = r().op) ?? "", _a(Y, r().op)), ue !== (ue = be) && (se.value = (se.__value = be) ?? "", _a(se, be)), O(re, n(w)), le(Se, "title", ye), O(fe, U), ge.disabled = a(), O(Ee, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Vf(r()),
          () => $a(r())
        ]
      ), Q("change", j, (be) => k("decision", be.currentTarget.value)), Q("change", I, (be) => k("column", be.currentTarget.value)), Q("change", Y, (be) => k("op", be.currentTarget.value)), Q("change", se, (be) => k("at", be.currentTarget.value)), Q("click", ge, function(...be) {
        t.onconfirm?.apply(this, be);
      }), Q("click", Xe, function(...be) {
        t.onclear?.apply(this, be);
      }), x(M, C);
    };
    V(y, (M) => {
      r() && t.screen.rule === !1 ? M(S) : r() && M(P, 1);
    });
  }
  x(e, m), mt();
}
St(["click", "change", "input"]);
var Vh = /* @__PURE__ */ L('<span class="svelte-aof9c2"> </span>'), Jh = /* @__PURE__ */ L('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Zh = /* @__PURE__ */ L('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Qh = /* @__PURE__ */ L('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function $h(e, t) {
  gt(t, !0);
  let r = ae(t, "rules", 19, () => []), a = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = Qh(), l = f(o), i = p(f(l));
  {
    var c = (k) => {
      var m = Vh(), y = f(m);
      D(() => O(y, r().length)), x(k, m);
    };
    V(i, (k) => {
      r().length && k(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  it(h, 19, r, (k) => k.id, (k, m, y) => {
    var S = Jh(), P = f(S), M = f(P), C = p(P, 2), N = f(C), j = p(C, 2);
    let W;
    var z = f(j), R = p(j, 2), I = f(R), q = p(R, 2), Y = f(q), te = p(Y, 2), _e = p(te, 2);
    D(
      (ie, se, $) => {
        O(M, n(y) + 1), le(C, "title", n(m).predicate), O(N, ie), W = Le(j, 1, "dec svelte-aof9c2", null, W, { exclude: n(m).decision === "exclude" }), O(z, n(m).decision === "exclude" ? "Exclude" : "Keep"), O(I, `${se ?? ""} files · ${$ ?? ""}`), Y.disabled = s() || n(y) === 0, le(Y, "aria-label", `Move rule ${n(y) + 1} up`), te.disabled = s() || n(y) === r().length - 1, le(te, "aria-label", `Move rule ${n(y) + 1} down`), _e.disabled = s(), le(_e, "aria-label", `Delete rule ${n(y) + 1}`);
      },
      [
        () => $a(n(m).term),
        () => tt(n(m).paths),
        () => En(n(m).bytes)
      ]
    ), Q("click", Y, () => t.onmove(n(m), n(y) - 1)), Q("click", te, () => t.onmove(n(m), n(y) + 1)), Q("click", _e, () => t.ondelete(n(m))), x(k, S);
  });
  var g = p(h, 2);
  {
    var w = (k) => {
      var m = Zh(), y = p(f(m), 6), S = f(y);
      D((P, M) => O(S, `${P ?? ""} files · ${M ?? ""}`), [
        () => tt(a().paths),
        () => En(a().bytes)
      ]), x(k, m);
    };
    V(g, (k) => {
      a() && k(w);
    });
  }
  D(() => O(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(e, o), mt();
}
St(["click"]);
function es(e) {
  return e.k ?? e.s;
}
function Ur(e) {
  const t = e.m ?? [e];
  return {
    key: es(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function ep(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || tp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function tp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function dl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function ys(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function np(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function rp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Oi(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Oi(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function ap(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return rp(e) + `
` + r;
}
function sp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(l, i, c, u, d = null) {
      (l[0] !== e[0] || l.length < r || i !== a || c !== s || d !== o) && (t = [], r = 0, a = i, s = c, o = d), e = l, !(a <= 0) && (r = Ni(t, e, r, a, u, s, o));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(l) {
      const i = Bn(t, l, l);
      return i ? Nn(e, t[i[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (l) => (l.days ?? []).filter((i) => i.month).map((i) => ({ day: i.day, top: l.top - l.lead }))
    ),
    /** The row an item is in. */
    rowOf: (l) => t[Ii(t, l)],
    /** The first item whose whole row is below `y`. */
    firstBelow(l) {
      const i = Bn(t, l, l);
      if (!i) return -1;
      const c = t[i[0]];
      return (c.top < l ? t[i[0] + 1] ?? c : c).from;
    },
    step: (l, i, c, u) => op({ rows: t, items: e, width: a, look: s }, l, i, c, u)
  };
}
function Ii(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function op({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ii(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const h = oa(e[d], t, r, a)[s - e[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const w = (y) => Math.max(y.x - g, g - y.x - y.w, 0);
  return { at: oa(e[v], t, r, a).reduce(
    (y, S) => w(S) < w(y) ? S : y
  ).index, goal: g };
  function m(y) {
    return Bn(e, y, y)[0];
  }
}
var lp = /* @__PURE__ */ L('<div aria-hidden="true">&nbsp;</div>');
function ip(e, t) {
  gt(t, !0);
  let r = ae(t, "quiet", 3, !1);
  const a = 700;
  let s = /* @__PURE__ */ X(null);
  pn(() => {
    const i = n(s).firstChild;
    let c = "", u = !1, d = 0;
    function v() {
      const g = window.scrollY;
      clearTimeout(d);
      const w = g > 0 ? t.dayAt(g) : void 0;
      if (w === void 0) return;
      const k = w ? w.slice(0, 7) : "none";
      k !== c && (c = k, i.data = so(w)), u || n(s).classList.toggle("shown", u = !0);
    }
    function h() {
      clearTimeout(d), d = setTimeout(() => n(s).classList.toggle("shown", u = !1), a);
    }
    return window.addEventListener("scroll", v, { passive: !0 }), window.addEventListener("scrollend", h), () => {
      clearTimeout(d), window.removeEventListener("scroll", v), window.removeEventListener("scrollend", h);
    };
  });
  var o = lp();
  let l;
  cn(o, (i) => b(s, i), () => n(s)), Yt(o, (i) => Ut?.(i)), D(() => l = Le(o, 1, "glass date svelte-1y04kqt", null, l, { quiet: r() })), x(e, o), mt();
}
const Jr = 256, fl = Jr * Jr / 2, Wr = 256, cp = 128, up = 64, vl = 2, dp = 2, fp = 5e3, vp = 8, hp = 16, pp = 4, gp = 5, hl = 1, xs = 11, mp = `#version 300 es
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
}`, _p = `#version 300 es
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
function bp(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function wp(e, t, r, a, s) {
  const o = s ? r - t * (1 + hl) : t * hl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function yp(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, mp], [e.FRAGMENT_SHADER, _p]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function xp(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? yp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, w = !1, k = !1;
  a.useProgram(o);
  const m = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const de of [0, 1, 2])
    a.enableVertexAttribArray(de), a.vertexAttribDivisor(de, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const y = [];
  let S = 0, P = !1, M = 0, C = 0;
  function N() {
    for (; !k && !w && !P && S < vl && S + y.length < vl + dp; ) {
      const de = [];
      for (let B; de.length < up && (B = t.next()) !== null; )
        d.add(B), de.push(B);
      if (!de.length) break;
      W(de);
    }
    k || S || y.length || (v.size && !w && !C && M < vp && (C = setTimeout(j, fp * 2 ** Math.min(M++, 4))), t.idle());
  }
  function j() {
    clearTimeout(C), C = 0, P = !1, v.size && (we = !0);
    for (const de of v) d.delete(de);
    v.clear(), N();
  }
  async function W(de) {
    S++;
    try {
      const B = await fetch("/g?s=" + de.join("."));
      if (!B.ok) throw new Error(String(B.status));
      const re = new Uint8Array(await B.arrayBuffer()), Se = de.filter((fe, ge) => re[ge] === 1);
      Se.length && (y.push({ hashes: Se, data: re.subarray(de.length) }), M = 0), de.forEach((fe, ge) => re[ge] === 1 || v.add(fe));
    } catch {
      for (const B of de) v.add(B);
      P = !0;
    }
    S--, !k && (y.length && I(), N());
  }
  const z = [];
  let R = 0;
  function I() {
    !R && !k && (R = requestAnimationFrame(q));
  }
  function q() {
    if (R = 0, k) return;
    for (; z.length && a.getSyncParameter(z[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(z.shift());
    const de = performance.now() + 2;
    let B = !1;
    for (; y.length && !w && z.length < pp && performance.now() < de; ) {
      const re = y[0], Se = g % Wr;
      if (Se === 0 && !Y()) break;
      const fe = Math.min(hp, re.hashes.length, Wr - Se);
      a.bindTexture(i, h[Math.floor(g / Wr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        Se,
        Jr,
        Jr,
        fe,
        l,
        re.data.subarray(0, fe * fl)
      );
      for (const ge of re.hashes.splice(0, fe)) u.set(ge, g++);
      re.data = re.data.subarray(fe * fl), re.hashes.length || y.shift(), z.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), B = !0;
    }
    w && (y.length = 0), B && t.arrived(), y.length && I(), N();
  }
  function Y() {
    if (h.length >= cp)
      return w = !0, !1;
    const de = a.createTexture();
    return a.bindTexture(i, de), a.texStorage3D(i, 1, l, Jr, Jr, Wr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(de), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(de), !0);
  }
  let te = 0, _e = 0, ie = 0, se = 0, $ = !0, we = !0;
  function ue({ rows: de, items: B, width: re, look: Se, top: fe, upward: ge, vh: Ee, whole: Xe, between: be }) {
    if (k || re <= 0) return;
    const ye = window.devicePixelRatio || 1, U = Math.min(Ee * gp, Math.ceil(Xe), Math.floor(c / ye));
    if (r.hidden = U <= 0, r.hidden) return;
    (U !== _e || re !== ie || ye !== se) && (_e = U, ie = re, se = ye, r.width = Math.round(re * ye), r.height = Math.round(U * ye), r.style.width = re + "px", r.style.height = U + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(m, r.width, r.height), $ = !0);
    const ke = wp(fe, Ee, _e, Xe, ge), Te = fe - te < Ee * (ge ? 2 : 0.25) && te > 0 || te + _e - fe - Ee < Ee * (ge ? 0.25 : 2) && te + _e < Xe;
    if (!$ && (!Te || ke === te)) return;
    $ = !1, te = ke, r.style.transform = "translateY(" + te + "px)";
    const je = /* @__PURE__ */ new Map();
    let Ne = 0;
    we = !1;
    const Ae = be(te, te + _e);
    for (let ze = Ae ? Ae[0] : 0; Ae && ze <= Ae[1]; ze++) {
      const $e = de[ze];
      for (const at of oa($e, B, re, Se)) {
        const _t = B[at.index], ut = u.get(_t.s), Qe = $e.height - at.dy;
        let ft = -1, dt = [0, 0, 0], Et = 0;
        if (ut === void 0) {
          if (v.has(_t.s) || (we = !0), dt = t.colour(_t), !dt) continue;
        } else
          ft = ut % Wr, Et = Math.floor(ut / Wr);
        const [Tt, Ht] = bp(_t, at.w, Qe), _ = (Se !== "plain" && _t.m?.length > 1 ? 5 : 3) * ye;
        let T = je.get(Et);
        T || je.set(Et, T = []), T.push(
          at.x * ye,
          ($e.top + at.dy - te) * ye,
          at.w * ye,
          Qe * ye,
          Tt,
          Ht,
          ft,
          _,
          dt[0],
          dt[1],
          dt[2]
        ), Ne++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !Ne) return;
    const Fe = new Float32Array(Ne * xs);
    let Je = 0;
    for (const ze of je.values())
      Fe.set(ze, Je), Je += ze.length;
    a.bufferData(a.ARRAY_BUFFER, Fe, a.STREAM_DRAW);
    let Oe = 0;
    for (const [ze, $e] of je) {
      const at = xs * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, at, Oe), a.vertexAttribPointer(1, 4, a.FLOAT, !1, at, Oe + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, at, Oe + 32), a.bindTexture(i, h[ze] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, $e.length / xs), Oe += $e.length * 4;
    }
  }
  function oe() {
    k = !0, clearTimeout(C), cancelAnimationFrame(R), y.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    k || (oe(), t.lost());
  }), e.prepend(r), {
    paint: ue,
    /** Whether a photograph's picture is here to draw. */
    has: (de) => u.has(de),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (de) => d.has(de),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      M = 0, P ? j() : N();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      $ = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return we && ($ = !0), we;
    },
    destroy() {
      oe(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const pl = 2500, kp = 6e4, gl = 2, Sp = 200, ml = 0.5, Ep = 2, Tp = 2, Mp = 3e3, Ap = 4, _l = 1, ks = 2, bl = 4, Rp = 3e7, wl = 1.2, Ss = 110, Pp = 40, Cp = 2200, nr = /* @__PURE__ */ new WeakMap();
function Lp(e) {
  return nr.get(e).photo.getBoundingClientRect();
}
function Np(e) {
  const { cards: t } = nr.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Op(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, h = r.look ?? "plain", g = r.order ?? null, w = 0, k = null, m = null, y = null, S = null, P = !1, M = !1, C = 0, N = 0, j = 0, W = r.onState || (() => {
  }), z = !0, R = 0, I = !1, q = !1;
  function Y(A) {
    if (C <= 0) return;
    const H = s.length;
    if (v = Ni(s, a, v, C, A, h, g), s.length > H) {
      const K = s[s.length - 1];
      w = K.top + K.height + an;
      for (const ne of s.slice(H)) o.push(...ch(ne, a, C, h));
    }
    _e();
  }
  function te() {
    if (m === null || P || C <= 0 || v >= m) return 0;
    const A = s.length ? v / s.length : Math.max(1, C / Gn), H = s.length ? w / s.length : Gn + an, K = Math.round((m - v) / A * H);
    return Math.max(0, Math.min(K, Rp - w));
  }
  function _e() {
    e.style.height = w + te() + "px", t.style.top = Math.max(0, w - 1) + "px";
  }
  function ie() {
    return window.scrollY - e.offsetTop;
  }
  function se(A) {
    for (const me of [c, i])
      for (let he = me.length - 1; he >= 0; he--)
        if (me[he].classList.contains("stacked") === A) return me.splice(he, 1)[0];
    const H = document.createElement("div");
    H.className = A ? "tile stacked" : "tile", H.tabIndex = -1;
    const K = document.createElement("div");
    K.className = "tile-photo";
    const ne = document.createElement("img");
    return ne.decoding = "async", ne.draggable = !1, ne.addEventListener("load", () => H.classList.add("loaded")), ne.addEventListener("error", () => H.classList.add("missing")), K.appendChild(ne), H.appendChild(K), nr.set(H, { img: ne, photo: K, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(H), H;
  }
  function $(A, H, K = !1) {
    const ne = nr.get(H);
    for (const me of [ne.img, ...ne.cards.map((he) => he.firstChild)])
      me.complete || me.removeAttribute("src");
    if (ne.asked = !1, H.classList.remove("loaded", "missing", "error", "found"), ne.photo.style.backgroundImage = "", l.delete(A), ne.kept = K && !H.contains(document.activeElement), ne.kept) {
      c.push(H);
      return;
    }
    H.remove(), i.push(H);
  }
  function we(A, H) {
    const K = nr.get(A);
    for (; K.cards.length < H; ) {
      const ne = document.createElement("div");
      ne.className = "print", ne.hidden = !0;
      const me = document.createElement("img");
      me.decoding = "async", me.draggable = !1, me.fetchPriority = "low", me.addEventListener("load", () => ne.classList.add("in")), ne.appendChild(me), A.insertBefore(ne, A.firstChild), ne.style.setProperty("--deep", String(K.cards.length + 1)), K.cards.push(ne);
    }
    K.tally || (K.tally = document.createElement("span"), K.tally.className = "tally-chip", K.tally.textContent = "0", K.photo.appendChild(K.tally));
  }
  const ue = (A) => h === "plain" ? [] : uh(A, uo[h].steps.length);
  function oe(A, H, K, ne, me) {
    const he = nr.get(A);
    K.length && we(A, K.length), he.frames = K, he.w = ne, he.h = me;
    for (const Ce of he.cards)
      Ce.hidden || (Ce.hidden = !0, Ce.className = "print");
    he.tally && (he.tally.firstChild.data = String(H.n));
  }
  function de(A, H) {
    const K = dh(h, A.frames.length, A.w, A.h);
    A.frames.forEach((ne, me) => {
      const he = A.cards[me];
      he.dataset.id = String(ne.id), he.className = H ? "print" : "print prompt", he.style.setProperty("--rest", B(K[me].rest)), he.style.setProperty("--open", B(K[me].open)), he.hidden = !1, he.firstChild.src = "/t/" + ne.s + ".webp";
    });
  }
  const B = ({ y: A, s: H }) => `translateY(${A.toFixed(2)}px) scale(${H.toFixed(4)})`;
  let re = 0;
  function Se(A = ie()) {
    if (clearTimeout(re), re = 0, h === "plain" || !z) return;
    const H = window.innerHeight, K = A - H / 2, ne = Bn(s, K, K + H * 2);
    if (ne)
      for (let me = s[ne[0]].from; me < s[ne[1]].to; me++) {
        const he = nr.get(l.get(me));
        !he || he.asked || (he.asked = !0, he.frames.length && de(he, Ee === 0 && !he.kept && ze.has(me)));
      }
  }
  let fe = 0, ge = 0, Ee = 0;
  function Xe(A) {
    Ee < wl ? Se(A) : (clearTimeout(re), re = setTimeout(() => {
      Ee = 0, Se();
    }, Ss));
  }
  function be(A, H, K, ne, me, he) {
    let Ce = l.get(A);
    const ct = a[A];
    if (!Ce) {
      const At = ue(ct);
      Ce = se(At.length > 0), Ce.dataset.index = String(A);
      const Kt = nr.get(Ce).img;
      oe(Ce, ct, At, ne, me), Kt.fetchPriority = he ? "high" : "low", Ce.classList.remove("loaded", "missing"), Kt.src = "/t/" + ct.s + ".webp";
      const gn = d?.has(ct.s) ?? !1;
      Ce.classList.toggle("backed", gn), gn || u.push(A), r.fill && r.fill(Ce, ct), Ce.isConnected || e.appendChild(Ce), l.set(A, Ce);
    }
    Ce.style.width = ne + "px", Ce.style.height = me + "px", Ce.style.transform = "translate(" + H + "px," + K + "px)";
  }
  function ye(A) {
    return A.tint === void 0 && (A.tint = A.th ? r.average(A.th) : null), A.tint;
  }
  function U(A, H) {
    H.th && (H.url === void 0 && (H.url = r.thumbHash(H.th)), H.url && (nr.get(A).photo.style.backgroundImage = "url(" + H.url + ")"));
  }
  function ke() {
    j = 0;
    const A = performance.now() + Ap, H = [];
    for (const ne of u) {
      const me = l.get(ne);
      me && !me.classList.contains("loaded") && H.push(ne);
    }
    H.sort((ne, me) => Number(ze.has(me)) - Number(ze.has(ne)));
    let K = 0;
    for (; K < H.length && performance.now() < A; ) {
      const ne = H[K++];
      U(l.get(ne), a[ne]);
    }
    u.length = 0;
    for (const ne of H.slice(K)) u.push(ne);
    u.length && (j = requestAnimationFrame(ke));
  }
  const Te = /* @__PURE__ */ new Map(), je = [];
  let Ne = "";
  function Ae(A, H) {
    const K = o.length ? Bn(o, A - H, A + H * 2) : null, ne = K ? K.join() : "";
    if (ne !== Ne) {
      Ne = ne;
      for (const [me, he] of Te)
        K && me >= K[0] && me <= K[1] || (Te.delete(me), he.remove(), je.push(he));
      for (let me = K?.[0] ?? 0; K && me <= K[1]; me++) {
        if (Te.has(me)) continue;
        const he = o[me], Ce = je.pop() ?? r.makeHead();
        Ce.dataset.head = String(me), Ce.style.width = he.w + "px", Ce.style.height = he.height + "px", Ce.style.transform = "translate(" + he.x + "px," + he.top + "px)", r.fillHead(Ce, he, Je(he.at)), e.appendChild(Ce), Te.set(me, Ce);
      }
    }
  }
  function Fe() {
    for (const A of Te.values())
      A.remove(), je.push(A);
    Te.clear(), o.length = 0, Ne = "";
  }
  function Je(A) {
    const H = Nn(a, A, g);
    let K = A + 1;
    for (; K < a.length && Nn(a, K, g) === H; ) K++;
    return a.slice(A, K);
  }
  let Oe = 0;
  const ze = /* @__PURE__ */ new Set();
  let $e = 0, at = 0;
  function _t(A, H, K) {
    cancelAnimationFrame($e), $e = 0;
    const ne = K || !d ? 1 / 0 : performance.now() + Tp, me = s[A[0]].from, he = s[A[1]].to, Ce = [];
    for (const ot of l.keys()) (ot < me || ot >= he) && Ce.push(ot);
    const ct = [];
    for (let ot = A[0]; ot <= A[1]; ot++) ct.push(ot);
    const At = window.innerHeight, Kt = (ot) => ot.top < H + At && ot.top + ot.height > H, gn = (ot) => Kt(ot) ? 0 : ot.top < H === I ? 1 : 2;
    ct.sort((ot, Wt) => gn(s[ot]) - gn(s[Wt]) || (I ? Wt - ot : ot - Wt)), ze.clear();
    for (const ot of ct) {
      if (!Kt(s[ot])) break;
      for (let Wt = s[ot].from; Wt < s[ot].to; Wt++) ze.add(Wt);
    }
    let Vn = !1, zn = 0;
    const Mn = !ft(H, At);
    for (const ot of ct) {
      const Wt = s[ot];
      if (!(l.has(Wt.from) && l.has(Wt.to - 1))) {
        if (!(Mn && Kt(Wt)) && ne < 1 / 0 && (Vn = zn++ >= Ep || performance.now() > ne))
          break;
        for (let Ra = Wt.from; Ra < Wt.to && Ce.length; Ra++) {
          const Pa = Ce.pop();
          $(Pa, l.get(Pa), !0);
        }
        ut(Wt, Kt(Wt));
      }
    }
    for (const ot of c) ot.remove();
    for (i.push(...c.splice(0)); Ce.length && !(Vn ||= performance.now() > ne); ) {
      const ot = Ce.pop();
      $(ot, l.get(ot));
    }
    Vn && ($e = requestAnimationFrame(() => Qe())), u.length && !j && (j = requestAnimationFrame(ke));
  }
  function ut(A, H) {
    for (const K of oa(A, a, C, h))
      be(K.index, K.x, A.top + K.dy, K.w, A.height - K.dy, H);
  }
  function Qe(A = !1) {
    if (!z) return;
    const H = window.innerHeight, K = window.scrollY, ne = K - e.offsetTop, me = performance.now();
    if (K !== fe) {
      I = K > 0 && K < fe;
      const Kt = Math.max(1, me - ge);
      Ee += (Math.abs(K - fe) / Kt - Ee) * (1 - Math.exp(-Kt / Pp)), fe = R = K, ge = me;
    } else me - ge >= Ss && (Ee = 0);
    d?.paint({
      rows: s,
      items: a,
      width: C,
      look: h,
      top: ne,
      upward: I,
      vh: H,
      whole: w,
      between: (Kt, gn) => Bn(s, Kt, gn)
    }), Ae(ne, H);
    const he = ft(ne, H), Ce = he ? ml : I ? ks : _l, ct = he ? ml : I ? _l : ks, At = Bn(s, ne - H * Ce, ne + H * (1 + ct));
    if (At) {
      if (K !== Oe && (Oe = K, G = I ? Math.max(0, s[At[0]].from - Sp) : s[At[0]].from), clearTimeout(at), !A && Ee >= wl && he) {
        clearTimeout(re), at = setTimeout(Qe, Ss);
        return;
      }
      _t(At, ne, A), Xe(ne);
    }
  }
  function ft(A, H) {
    const K = d && Bn(s, A, A + H);
    if (!K) return !1;
    const ne = s[K[0]].from, me = s[K[1]].to;
    let he = 0;
    for (let Ce = ne; Ce < me; Ce++) d.has(a[Ce].s) || he++;
    return he <= (me - ne) * 0.1;
  }
  function dt(A = ie()) {
    return C <= 0 || !z ? !1 : w - (A + window.innerHeight) < pl;
  }
  function Et() {
    return r.readAhead && z && C > 0 && !P && a.length < kp;
  }
  function Tt() {
    Et() ? T(!0) : d ? d.load() : Ht();
  }
  function Ht() {
    for (let A = 0; A < gl; A++) Be();
  }
  let _ = Promise.resolve();
  function T(A = !1) {
    return M || P || (M = !0, _ = ce(A)), _;
  }
  function J(A) {
    typeof A.stacks == "number" ? (m = A.stacks, y = typeof A.total == "number" ? A.total : null, S = A.stacked ?? null) : typeof A.total == "number" && (m = A.total);
  }
  async function ce(A) {
    const H = N;
    let K = !1;
    W({ loading: !A, count: a.length, exhausted: P, total: m, tiles: y, stacked: S });
    try {
      do {
        const ne = await r.fetchPage(k);
        if (H !== N) return;
        for (const me of ne.photos) a.push(me);
        k = ne.next, P = k === null, J(ne), Y(P), d?.spoil(), Qe(), d?.load(), W({ loading: !A, count: a.length, exhausted: P, total: m, tiles: y, stacked: S });
      } while (!P && dt());
    } catch (ne) {
      K = !0, H === N && W({ error: String(ne) });
    } finally {
      H === N && (M = !1, W({ loading: !1, count: a.length, exhausted: P, total: m, tiles: y, stacked: S }), K || Tt());
    }
  }
  const Ie = /* @__PURE__ */ new Set();
  let Ke = 0, G = 0;
  function ve(A) {
    for (let H = 0; H < a.length; H++) {
      G >= a.length && (G = 0);
      const { s: K } = a[G++];
      if (!A(K)) return K;
    }
    return null;
  }
  const Ve = () => ve((A) => Ie.has(A) || d?.has(A));
  async function Be() {
    if (!r.readAhead || Ke >= gl) return;
    Ke++;
    let A = 0;
    for (let H; z && !M && A < 3 && (H = Ve()) !== null; ) {
      Ie.add(H);
      try {
        await (await fetch("/t/" + H + ".webp", { priority: "low" })).arrayBuffer(), A = 0;
      } catch {
        A++, Ie.delete(H), await new Promise((K) => setTimeout(K, 1e3));
      }
    }
    Ke--;
  }
  let Ye = 0;
  function Me() {
    z && (R = window.scrollY, !Ye && (Ye = requestAnimationFrame(() => {
      Ye = 0;
      const A = ie();
      Qe(), Re && Pt(), dt(A) && T();
    })));
  }
  function xe(A) {
    const H = Bn(s, ie(), ie() + window.innerHeight), K = [];
    if (H)
      for (const he of s.slice(H[0], H[1] + 1))
        for (let Ce = he.from; Ce < he.to; Ce++)
          K.push({ id: a[Ce].id, at: Ce, offset: he.top - ie() });
    for (const [he, Ce] of Array.from(l)) $(he, Ce);
    s.length = 0, Fe(), u.length = 0, v = 0, w = 0, d?.spoil();
    let ne = K[0];
    if (A) {
      A();
      const he = new Map(a.flatMap((ct, At) => (ct.m ?? [ct]).map((Kt) => [Kt.id, At]))), Ce = K.filter((ct) => he.has(ct.id)).map((ct) => ({ ...ct, at: he.get(ct.id), by: Math.abs(he.get(ct.id) - ct.at) }));
      ne = Ce.reduce((ct, At) => At.by < ct.by ? At : ct, Ce[0]);
    }
    Y(P);
    const me = ne && s.find((he) => he.to > ne.at);
    me && window.scrollY > 0 && window.scrollTo(0, me.top + e.offsetTop - ne.offset), Qe(!0), r.laid?.(), dt() && T();
  }
  async function De() {
    const A = ++N;
    M = !0, W({ loading: !0 });
    const H = () => {
      if (!r.readAhead) return a.length;
      const he = Bn(s, ie(), ie() + window.innerHeight * (1 + ks));
      return he ? s[he[1]].to : 0;
    }, K = [];
    let ne = null, me = !1;
    try {
      do {
        const he = await r.fetchPage(ne);
        if (A !== N) return;
        K.push(...he.photos), ne = he.next, J(he);
      } while (ne !== null && K.length < H());
      M = !1, k = ne, P = ne === null, xe(() => {
        a.length = 0;
        for (const he of K) a.push(he);
      });
    } catch (he) {
      me = !0, A === N && W({ error: String(he) });
    } finally {
      A === N && (me && (M = !1), W({ loading: !1, count: a.length, exhausted: P, total: m, tiles: y, stacked: S }), me || Tt());
    }
  }
  function He() {
    if (!z) return;
    const A = e.clientWidth;
    A === C || A <= 0 || (C = A, xe());
  }
  let st = !1, Re = null, Ue = 0, We = null, rt = !1;
  function pt(A, H) {
    const K = e.getBoundingClientRect();
    return { x: A - K.left, y: H - K.top };
  }
  function Ot(A) {
    We || (We = document.createElement("div"), We.className = "marquee", e.appendChild(We)), We.hidden = !1, We.style.width = A.right - A.left + "px", We.style.height = A.bottom - A.top + "px", We.style.transform = "translate(" + A.left + "px," + A.top + "px)";
  }
  function Pt() {
    if (!Re) return;
    const { x: A, y: H } = pt(Re.cx, Re.cy);
    if (!Re.live) {
      if (Math.abs(A - Re.ax) < bl && Math.abs(H - Re.ay) < bl) return;
      Re.live = !0, r.sweepStart(Re.index === null ? null : a[Re.index], Re.index);
    }
    const K = {
      left: Math.min(Re.ax, A),
      right: Math.max(Re.ax, A),
      top: Math.min(Re.ay, H),
      bottom: Math.max(Re.ay, H)
    };
    Ot(K), r.sweepMove(bs(s, a, C, K, h).map((ne) => a[ne]));
  }
  function Jt(A) {
    if (rt = !1, !st || A.button !== 0 || A.shiftKey) return;
    const { x: H, y: K } = pt(A.clientX, A.clientY), me = bs(s, a, C, { left: H, top: K, right: H, bottom: K }, h);
    Re = {
      ax: H,
      ay: K,
      cx: A.clientX,
      cy: A.clientY,
      index: me.length ? me[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Ct), window.addEventListener("pointercancel", Ct);
  }
  function It(A) {
    Re && (Re.cx = A.clientX, Re.cy = A.clientY, !Ue && (Ue = requestAnimationFrame(() => {
      Ue = 0, Pt();
    })));
  }
  function Ct(A) {
    if (!Re) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Ct), window.removeEventListener("pointercancel", Ct), cancelAnimationFrame(Ue), Ue = 0, Re.cx = A.clientX, Re.cy = A.clientY, Pt();
    const H = Re.live;
    Re = null, We && (We.hidden = !0), H && (rt = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Jt);
  function Mt(A) {
    const H = A.target.closest(".tile");
    if (H || !d) return H;
    const { x: K, y: ne } = pt(A.clientX, A.clientY), [me] = bs(s, a, C, { left: K, top: ne, right: K, bottom: ne }, h);
    return me === void 0 ? null : (Qe(!0), l.get(me) ?? null);
  }
  function qt(A) {
    if (rt) {
      rt = !1;
      return;
    }
    const H = A.target.closest(".day");
    if (H) {
      r.head(o[Number(H.dataset.head)], A);
      return;
    }
    const K = Mt(A);
    if (!K || !e.contains(K)) return;
    const ne = Number(K.dataset.index), me = a[ne];
    me && r.activate && r.activate(me, A, K, ne);
  }
  e.addEventListener("click", qt);
  function Lt(A) {
    const H = nr.get(A.target.closest(".tile"));
    for (const K of H?.cards ?? []) K.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Lt);
  function Zt(A) {
    const H = r.menu && Mt(A);
    if (!H) return;
    const K = Number(H.dataset.index);
    a[K] && r.menu(a[K], A, H, K);
  }
  e.addEventListener("contextmenu", Zt), window.addEventListener("scroll", Me, { passive: !0 });
  let ee = 0;
  const Pe = new ResizeObserver(() => {
    clearTimeout(ee), ee = setTimeout(He, 100);
  });
  Pe.observe(e);
  const qe = new IntersectionObserver(
    (A) => {
      z && A.some((H) => H.isIntersecting) && T();
    },
    { rootMargin: "0px 0px " + pl + "px 0px" }
  );
  qe.observe(t);
  let vt = 3, Dt = 0;
  function Bt() {
    !r.readAhead || vt-- <= 0 || (d = xp(e, {
      next: () => z ? ve(d.asked) : null,
      colour: ye,
      arrived: () => {
        d.freshen() && Qe();
      },
      idle: Ht,
      lost: () => {
        d = null, xe(), Tt(), Dt = setTimeout(() => {
          Bt(), Tt();
        }, Mp);
      }
    }));
  }
  return C = e.clientWidth, T(), Bt(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(A = null) {
      N++, g = A, M = !1;
      for (const [H, K] of Array.from(l)) $(H, K);
      a.length = 0, s.length = 0, Fe(), u.length = 0, v = 0, w = 0, k = null, m = null, y = null, S = null, P = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), Qe(), T();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(A) {
      const H = typeof A == "number" ? A : null;
      H !== m && (m = H, _e(), W({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [A, H] of Te) r.fillHead(H, o[A], Je(o[A].at));
      if (r.fill)
        for (const [A, H] of l) r.fill(H, a[A]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(A) {
      A !== h && (h = A, C = e.clientWidth, xe());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(A) {
      A !== z && (z = A, clearTimeout(re), A && (window.scrollTo(0, R), He(), Qe(!0), q ? this.refresh() : dt() ? T() : Tt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !z, q ? Promise.resolve() : (_ = De(), _);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(A) {
      return { item: a[A], tile: l.get(A) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(A) {
      const H = (ne) => ne.id === A || ne.m?.some((me) => me.id === A);
      let K = 0;
      for (; ; ) {
        for (; K < a.length; K++) if (H(a[K])) return K;
        if (P) return -1;
        const ne = a.length;
        if (await T(), a.length === ne) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(A) {
      const H = l.get(A);
      H && (H.classList.add("found"), setTimeout(() => H.classList.remove("found"), Cp));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(A) {
      for (; A >= v && !P; ) {
        const me = v;
        if (await T(), v === me) break;
      }
      const H = s.find((me) => me.to > A);
      if (!H) return null;
      const K = Math.max(0, (window.innerHeight - H.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + H.top - K)), Qe(!0);
      const ne = l.get(A);
      return ne ? { item: a[A], tile: ne } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(A) {
      l.get(A)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(A) {
      st = A;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(A) {
      const H = N, K = Nn(a, A, g);
      let ne = A;
      for (; ne > 0 && Nn(a, ne - 1, g) === K; ) ne--;
      for (; ; ) {
        const me = Je(ne), he = a.length;
        if (P || ne + me.length < he - ho) return { from: ne, day: K, items: me };
        if (await T(), H !== N || a.length === he) return { from: A, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(A, H) {
      return a.slice(Math.min(A, H), Math.max(A, H) + 1);
    },
    destroy() {
      N++, z = !1, e.removeEventListener("click", qt), e.removeEventListener("pointerover", Lt), e.removeEventListener("contextmenu", Zt), clearTimeout(re), e.removeEventListener("pointerdown", Jt), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Ct), window.removeEventListener("pointercancel", Ct), window.removeEventListener("scroll", Me), Pe.disconnect(), qe.disconnect(), clearTimeout(ee), clearTimeout(at), clearTimeout(Dt), cancelAnimationFrame($e), cancelAnimationFrame(j), d?.destroy(), cancelAnimationFrame(Ue), We?.remove();
    }
  };
}
const Ha = 18, Ip = 8, Di = (e, t, r) => Math.min(1, e / t) * r;
function Dp(e, t, r) {
  if (r <= 0) return [];
  const a = [];
  let s = -1 / 0, o = -1 / 0, l = "";
  for (const { day: i, top: c } of e) {
    if (!i) continue;
    const u = Di(c, t, r), d = i.slice(0, 4);
    if (d !== l && u - s >= Ha) {
      for (; a.length && a.at(-1).year === null && u - a.at(-1).y < Ha / 2; ) a.pop();
      a.push({ day: i, top: c, y: u, year: d }), s = o = u, l = d;
    } else u - o >= Ip && u - s >= Ha / 2 + 2 && (a.push({ day: i, top: c, y: u, year: null }), o = u);
  }
  return a;
}
function yl(e, t, r, a, s) {
  const o = t.find((i) => i.year !== null && Math.abs(i.y - s) <= Ha / 2);
  if (o) return { day: o.day, top: o.top };
  let l = e[0] ?? null;
  for (const i of e) {
    if (Di(i.top, r, a) > s) break;
    l = i;
  }
  return l;
}
var jp = /* @__PURE__ */ L("<span> </span>"), zp = /* @__PURE__ */ L('<div class="glass month svelte-x2htv8"> </div>'), Fp = /* @__PURE__ */ L('<div aria-hidden="true"><div class="face svelte-x2htv8"><!> <i class="svelte-x2htv8"></i></div> <!></div>');
function qp(e, t) {
  gt(t, !0);
  let r = ae(t, "hidden", 3, !1), a = ae(t, "using", 15, !1);
  const s = 900, o = 4;
  let l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(
    0
    // the track, in px
  ), c = /* @__PURE__ */ X(
    1
    // how far the page scrolls
  ), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(
    0
    // the pointer, down the track
  ), v = null;
  const h = /* @__PURE__ */ F(() => Dp(t.months, n(c), n(i))), g = /* @__PURE__ */ F(() => a() ? yl(t.months, n(h), n(c), n(i), n(d)) : null);
  yt(() => {
    t.months, r() || w();
  });
  function w() {
    b(i, n(l)?.clientHeight ?? 0, !0), b(c, Math.max(1, document.documentElement.scrollHeight - window.innerHeight), !0);
  }
  pn(() => {
    let R = 0;
    const I = () => {
      clearTimeout(R), !n(u) && window.scrollY > 0 && b(u, !0);
    }, q = () => {
      clearTimeout(R), R = setTimeout(() => b(u, !1), s);
    };
    return window.addEventListener("scroll", I, { passive: !0 }), window.addEventListener("scrollend", q), () => {
      clearTimeout(R), window.removeEventListener("scroll", I), window.removeEventListener("scrollend", q);
    };
  });
  function k(R) {
    b(d, Math.max(0, Math.min(n(i), R.clientY - n(l).getBoundingClientRect().top)), !0);
  }
  function m(R) {
    if (R.button !== 0) return;
    R.preventDefault(), w(), k(R), a(!0), n(l).setPointerCapture(R.pointerId), v = { from: n(d), live: !1 };
    const I = yl(t.months, n(h), n(c), n(i), n(d));
    I && window.scrollTo(0, I.top);
  }
  function y(R) {
    k(R), a(!0), !(!v || !v.live && Math.abs(n(d) - v.from) < o) && (v.live = !0, window.scrollTo(0, n(d) / n(i) * n(c)));
  }
  function S(R) {
    v = null, R.pointerType !== "mouse" && a(!1);
  }
  function P() {
    v || a(!1);
  }
  var M = Fp();
  kt("resize", $t, w);
  let C;
  var N = f(M), j = f(N);
  it(j, 17, () => n(h), (R) => R.day, (R, I) => {
    var q = jp();
    let Y, te;
    var _e = f(q);
    D(() => {
      Y = Le(q, 1, "svelte-x2htv8", null, Y, { year: n(I).year }), te = xt(q, "", te, { top: `${n(I).y ?? ""}px` }), O(_e, n(I).year ?? "");
    }), x(R, q);
  });
  var W = p(N, 2);
  {
    var z = (R) => {
      var I = zp();
      let q;
      var Y = f(I);
      Yt(I, (te) => Ut?.(te)), D(
        (te) => {
          q = xt(I, "", q, { top: `${n(d) ?? ""}px` }), O(Y, te);
        },
        [() => so(n(g).day)]
      ), x(R, I);
    };
    V(W, (R) => {
      n(g) && R(z);
    });
  }
  cn(M, (R) => b(l, R), () => n(l)), D(() => {
    C = Le(M, 1, "scale svelte-x2htv8", null, C, {
      shown: n(u) || a(),
      using: a(),
      empty: n(h).length < 2
    }), le(M, "hidden", r());
  }), Q("pointerdown", M, m), Q("pointermove", M, y), Q("pointerup", M, S), kt("pointercancel", M, S), kt("pointerleave", M, P), x(e, M), mt();
}
St(["pointerdown", "pointermove", "pointerup"]);
var Bp = /* @__PURE__ */ L("<!> <!>", 1), Hp = /* @__PURE__ */ L('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function xl(e, t) {
  gt(t, !0);
  let r = ae(t, "key", 3, ""), a = ae(t, "total", 3, null), s = ae(t, "triage", 3, !1), o = ae(t, "look", 3, "plain"), l = ae(t, "active", 3, !0), i = ae(t, "dated", 3, null), c = ae(t, "excludedDirs", 19, () => []), u = ae(t, "selecting", 3, !1), d = ae(t, "selectedKeys", 19, () => []), v = ae(t, "onActivate", 3, () => {
  }), h = ae(t, "onMenu", 3, null), g = ae(t, "onDay", 3, () => {
  }), w = ae(t, "onOverride", 3, async () => null), k = ae(t, "onExcludeFolder", 3, () => {
  }), m = ae(t, "onState", 3, () => {
  }), y = ae(t, "onSweepStart", 3, () => {
  }), S = ae(t, "onSweepMove", 3, () => {
  }), P = ae(t, "onSweepEnd", 3, () => {
  }), M = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(null), N = /* @__PURE__ */ X(null), j = null, W = "";
  const z = /* @__PURE__ */ F(() => new Set(d())), R = { null: "exclude", exclude: "include", include: "clear" };
  function I(_) {
    const T = _.toLowerCase().startsWith(sa.toLowerCase()) ? _.slice(sa.length + 1) : _;
    return T.length > 64 ? "…" + T.slice(-64) : T;
  }
  function q(_) {
    const T = document.createElement("div");
    T.className = "tile-path", _.appendChild(T);
    const J = document.createElement("button");
    J.className = "chip", J.type = "button", _.appendChild(J);
    const ce = document.createElement("button");
    ce.className = "dirchip", ce.type = "button", ce.textContent = "Exclude folder", _.appendChild(ce);
  }
  function Y(_, T) {
    const J = _.querySelector(".tile-path");
    J && (J.textContent = T.p ? I(T.p) : "");
    const ce = _.querySelector(".dirchip");
    if (ce) {
      const Ke = Mi(T.p ?? ""), G = Ke !== "" && io(c(), Ke);
      ce.hidden = Ke === "", ce.disabled = G, ce.dataset.state = G ? "exclude" : "none", ce.title = G ? `Already excluded: ${Ke}` : `Exclude everything in ${Ke}, subfolders too`;
    }
    const Ie = _.querySelector(".chip");
    Ie && (Ie.dataset.state = T.o || "none", Ie.textContent = T.o === "exclude" ? "Excluded" : T.o === "include" ? "Kept" : "Exclude this file", Ie.title = T.o === "exclude" ? "You excluded this file. Click to keep it" : T.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const te = sp();
  let _e = !0, ie = !1;
  function se() {
    return _e && n(M).clientWidth > 0 && (te.update(j.itemsBetween(0, 1 / 0), n(M).clientWidth, o(), ie, i()), _e = !1), te;
  }
  const $ = (_) => l() ? se().dayAt(_) : void 0;
  let we = /* @__PURE__ */ X(
    []
    // for the scale; none until the whole view has been read
  ), ue = /* @__PURE__ */ X(
    !1
    // the pointer is on it
  );
  function oe() {
    _e = !0, i() && requestIdleCallback(() => {
      n(M) && i() && b(we, se() && ie ? te.months() : []);
    });
  }
  let de = null;
  function B(_) {
    const T = _.target.closest(".tile");
    if (!T || _.ctrlKey || _.altKey || _.metaKey) return;
    const J = Number(T.dataset.index);
    if (_.key === "Tab" && _.shiftKey) {
      n(N).tabIndex = -1, setTimeout(() => n(N).tabIndex = 0);
      return;
    }
    if (_.key === "Enter" || _.key === " " && u()) {
      _.preventDefault(), _.repeat || v()(j.at(J).item, T, J, _.shiftKey);
      return;
    }
    const ce = se().step(J, _.key, window.innerHeight - n(M).offsetTop, de);
    ce && (_.preventDefault(), de = ce.goal, ce.at !== J && re(ce.at));
  }
  async function re(_) {
    Se(_), j.at(_).tile || await j.walkTo(_), j.focus(_);
  }
  function Se(_) {
    const { top: T, height: J, lead: ce } = te.rowOf(_), Ie = T - ce, Ke = J + ce, G = u() ? 78 : 14, ve = Ie + Ke + n(M).offsetTop + G - window.innerHeight;
    window.scrollY > Ie ? window.scrollTo(0, Ie) : window.scrollY < ve && window.scrollTo(0, ve);
  }
  function fe() {
    const _ = se().firstBelow(window.scrollY);
    _ >= 0 && re(_);
  }
  function ge(_) {
    const T = _.target.closest(".tile"), J = T && j.at(Number(T.dataset.index)).item;
    if (!J) return;
    const ce = J.d ? zr(J.d) : "No date";
    T.setAttribute("role", "button"), T.setAttribute("aria-label", J.n > 1 ? `${ce}, stack of ${J.n}` : ce);
  }
  function Ee() {
    n(N).tabIndex = 0, n(N).addEventListener("focus", fe), n(M).addEventListener("keydown", B), n(M).addEventListener("pointerdown", () => de = null), n(M).addEventListener("focusin", ge);
  }
  function Xe(_) {
    const T = document.createElement("span");
    T.className = "tick", _.appendChild(T);
  }
  function be(_, T) {
    _.dataset.selected = n(z).has(es(T)) ? "on" : "off";
  }
  function ye() {
    const _ = document.createElement("div");
    _.className = "day";
    const T = document.createElement("div");
    T.className = "day-month", T.setAttribute("role", "heading"), T.setAttribute("aria-level", "2");
    const J = document.createElement("div");
    J.className = "day-line";
    const ce = document.createElement("div");
    ce.setAttribute("role", "heading"), ce.setAttribute("aria-level", "3");
    const Ie = document.createElement("button");
    Ie.type = "button", Ie.className = "day-name", Ie.tabIndex = -1;
    const Ke = document.createElement("span");
    Ke.className = "day-week";
    const G = document.createElement("button");
    return G.type = "button", G.className = "day-all", G.tabIndex = -1, ce.append(Ie), J.append(ce, G, Ke), _.append(T, J), _;
  }
  function U(_, { day: T, month: J, short: ce, brief: Ie }, Ke) {
    const [G, ve] = _.children, [Ve, Be, Ye] = ve.children, Me = Ve.firstChild;
    G.hidden = !J, G.textContent = J && T ? so(T, Ie) : "";
    const xe = Yo(T);
    Me.textContent = Yo(T, ce).name, Me.title = u() || !T ? "" : `See only ${xe.name}`, Ye.textContent = xe.weekday;
    const De = u() ? Ke.filter((st) => n(z).has(es(st))).length : 0, He = De ? De === Ke.length ? "all" : "some" : "none";
    Be.dataset.state = He, Be.title = He === "all" ? "Deselect the whole day" : "Select the whole day", Be.setAttribute("aria-label", `Select the whole day, ${xe.name}`), Be.setAttribute("aria-pressed", He === "some" ? "mixed" : String(He === "all"));
  }
  pn(() => (j = Op(n(M), n(C), {
    fetchPage: (_) => t.fetchPage(_),
    thumbHash: yi,
    average: Yd,
    readAhead: !s(),
    extend: s() ? q : Xe,
    fill: s() ? Y : be,
    look: on(() => o()),
    order: on(() => i()),
    makeHead: ye,
    fillHead: U,
    head: ({ day: _, at: T }, J) => {
      const ce = J.target.closest(".day-all") !== null;
      (ce || J.target.closest(".day-name")) && g()(_, T, ce);
    },
    laid: oe,
    menu: h() ? (_, T, J, ce) => {
      T.preventDefault(), h()(_, J, ce, T.clientX, T.clientY);
    } : null,
    onState: (_) => {
      ie = _.exhausted ?? ie, oe(), m()(_);
    },
    sweepStart: (_, T) => y()(_, T),
    sweepMove: (_) => S()(_),
    sweepEnd: () => P()(),
    activate: async (_, T, J, ce) => {
      if (T.target.closest(".dirchip")) {
        k()(_);
        return;
      }
      if (!T.target.closest(".chip")) {
        v()(_, J, ce, T.shiftKey);
        return;
      }
      const Ie = R[_.o ?? "null"];
      _.o = await w()(_, Ie), Y(J, _);
    }
  }), W = r(), j.setSweeping(u()), j.setActive(l()), s() || Ee(), () => j?.destroy())), yt(() => {
    j?.setSweeping(u());
  }), yt(() => {
    const _ = r(), T = a(), J = l(), ce = o(), Ie = i();
    j && (j.setActive(J), J && (j.setLook(ce), _e = !0, _ !== W && (W = _, b(we, []), j.reset(Ie)), T !== null && j.setTotal(T)));
  });
  function ke(_) {
    return j?.walkTo(_);
  }
  function Te() {
    return j?.refresh();
  }
  function je(_) {
    return j?.at(_);
  }
  function Ne(_) {
    j?.focus(_);
  }
  async function Ae(_) {
    return await j?.indexOf(_) ?? -1;
  }
  function Fe(_) {
    j?.flash(_);
  }
  function Je(_, T) {
    return j?.itemsBetween(_, T) ?? [];
  }
  async function Oe(_) {
    return await j?.dayAround(_) ?? { from: _, day: null, items: [] };
  }
  let ze = "";
  yt(() => {
    const _ = c().join(`
`);
    !j || _ === ze || (ze = _, j.refill());
  });
  let $e = null, at = !1;
  yt(() => {
    const _ = d(), T = u();
    !j || _ === $e && T === at || ($e = _, at = T, j.refill());
  });
  var _t = {
    walkTo: ke,
    refresh: Te,
    tileAt: je,
    focusTile: Ne,
    indexOf: Ae,
    flash: Fe,
    itemsBetween: Je,
    dayAround: Oe
  }, ut = Hp();
  kt("resize", $t, () => _e = !0);
  var Qe = Ge(ut);
  {
    var ft = (_) => {
      var T = Bp(), J = Ge(T);
      ip(J, {
        dayAt: $,
        get quiet() {
          return n(ue);
        }
      });
      var ce = p(J, 2);
      {
        let Ie = /* @__PURE__ */ F(() => !l());
        qp(ce, {
          get months() {
            return n(we);
          },
          get hidden() {
            return n(Ie);
          },
          get using() {
            return n(ue);
          },
          set using(Ke) {
            b(ue, Ke, !0);
          }
        });
      }
      x(_, T);
    };
    V(Qe, (_) => {
      i() && _(ft);
    });
  }
  var dt = p(Qe, 2);
  cn(dt, (_) => b(N, _), () => n(N));
  var Et = p(dt, 2);
  let Tt;
  var Ht = f(Et);
  return cn(Ht, (_) => b(C, _), () => n(C)), cn(Et, (_) => b(M, _), () => n(M)), D(() => {
    le(dt, "hidden", !l()), Tt = Le(Et, 1, "canvas", null, Tt, { selecting: u(), framed: o() === "framed" }), le(Et, "hidden", !l());
  }), x(e, ut), mt(_t);
}
var Kp = /* @__PURE__ */ L('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Yp = /* @__PURE__ */ L('<th class="num svelte-1v3p82v"> </th>'), Up = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Wp = /* @__PURE__ */ L('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Gp = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Xp = /* @__PURE__ */ L('<button type="button" class="pick svelte-1v3p82v"> </button>'), Vp = /* @__PURE__ */ L('<td class="num svelte-1v3p82v"> </td>'), Jp = /* @__PURE__ */ L('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Zp = /* @__PURE__ */ L('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Qp(e, t) {
  gt(t, !0);
  let r = ae(t, "rows", 19, () => []), a = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function c(w) {
    const k = t.screen.id === 0 && a().find((m) => m.predicate === w.key)?.term;
    return k ? $a(k) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ F(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Ai(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Wn(), h = Ge(v);
  {
    var g = (w) => {
      var k = Zp(), m = f(k), y = f(m), S = f(y);
      {
        var P = (z) => {
          var R = Kp();
          x(z, R);
        };
        V(S, (z) => {
          n(i) && z(P);
        });
      }
      var M = p(S), C = f(M), N = p(M, 3);
      {
        var j = (z) => {
          var R = Yp(), I = f(R);
          D(() => O(I, t.screen.heading[1])), x(z, R);
        };
        V(N, (z) => {
          t.screen.heading[1] && z(j);
        });
      }
      var W = p(m);
      it(W, 21, r, rr, (z, R, I) => {
        const q = /* @__PURE__ */ F(() => n(u).get(n(R).key));
        var Y = Jp();
        let te;
        var _e = f(Y);
        {
          var ie = (be) => {
            const ye = /* @__PURE__ */ F(() => l().has(n(R).key));
            var U = Wp(), ke = f(U);
            let Te;
            var je = f(ke);
            {
              var Ne = (Ae) => {
                var Fe = Up();
                x(Ae, Fe);
              };
              V(je, (Ae) => {
                n(ye) && Ae(Ne);
              });
            }
            D(
              (Ae) => {
                Te = Le(ke, 1, "check svelte-1v3p82v", null, Te, { on: n(ye) }), le(ke, "aria-checked", n(ye)), le(ke, "aria-label", `Tick ${Ae ?? ""}`);
              },
              [() => c(n(R))]
            ), Q("click", ke, (Ae) => {
              Ae.stopPropagation(), t.oncheck(n(R), I, Ae.shiftKey);
            }), x(be, U);
          };
          V(_e, (be) => {
            n(i) && be(ie);
          });
        }
        var se = p(_e), $ = f(se), we = f($);
        {
          var ue = (be) => {
            var ye = Gp(), U = f(ye);
            D(() => {
              le(ye, "aria-label", d[n(q)]), le(U, "d", n(q) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(be, ye);
          };
          V(we, (be) => {
            n(q) && be(ue);
          });
        }
        var oe = p($, 2);
        {
          var de = (be) => {
            var ye = Xp(), U = f(ye);
            D(
              (ke) => {
                le(ye, "aria-pressed", o() === n(R).key), O(U, ke);
              },
              [() => c(n(R))]
            ), x(be, ye);
          }, B = (be) => {
            var ye = en();
            D((U) => O(ye, U), [() => c(n(R))]), x(be, ye);
          };
          V(oe, (be) => {
            t.screen.sheet !== !1 ? be(de) : be(B, -1);
          });
        }
        var re = p(se), Se = f(re), fe = p(re), ge = f(fe), Ee = p(fe);
        {
          var Xe = (be) => {
            var ye = Vp(), U = f(ye);
            D(() => O(U, n(R).detail ?? "")), x(be, ye);
          };
          V(Ee, (be) => {
            t.screen.heading[1] && be(Xe);
          });
        }
        D(
          (be, ye) => {
            te = Le(Y, 1, "svelte-1v3p82v", null, te, {
              picked: o() === n(R).key,
              clickable: t.screen.sheet !== !1
            }), Le($, 1, `mark ${n(q) ?? "" ?? ""}`, "svelte-1v3p82v"), le($, "title", d[n(q)] ?? ""), O(Se, be), O(ge, ye);
          },
          [() => tt(n(R).paths), () => En(n(R).bytes)]
        ), Q("click", Y, () => t.onpick(n(R))), x(z, Y);
      }), D(() => O(C, t.screen.heading[0] ?? "")), x(w, k);
    };
    V(h, (w) => {
      r().length && w(g);
    });
  }
  x(e, v), mt();
}
St(["click"]);
var $p = /* @__PURE__ */ Tn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), eg = /* @__PURE__ */ L('<button class="menu svelte-1q6vvua"> </button>'), tg = /* @__PURE__ */ L('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), ng = /* @__PURE__ */ L('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function kl(e, t) {
  gt(t, !0);
  let r = ae(t, "error", 3, !1), a = ae(t, "action", 3, null), s = ae(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  pn(() => (c(), i));
  var u = ng();
  let d;
  var v = f(u);
  {
    var h = (P) => {
      var M = $p();
      x(P, M);
    };
    V(v, (P) => {
      r() && P(h);
    });
  }
  var g = p(v, 2), w = f(g), k = p(g, 2);
  {
    var m = (P) => {
      var M = eg(), C = f(M);
      D(() => O(C, a().label)), Q("click", M, () => {
        a().run(), s()();
      }), x(P, M);
    };
    V(k, (P) => {
      a() && P(m);
    });
  }
  var y = p(k, 2);
  {
    var S = (P) => {
      var M = tg();
      Q("click", M, () => s()()), x(P, M);
    };
    V(y, (P) => {
      r() && P(S);
    });
  }
  Yt(u, (P) => Ut?.(P)), D(() => {
    d = Le(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), O(w, t.text);
  }), kt("pointerenter", u, i), kt("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), Tr(1, u, () => Qa, () => ({ duration: 180 })), Tr(2, u, () => Qa, () => ({ duration: 120 })), x(e, u), mt();
}
St(["focusin", "focusout", "click"]);
var rg = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), ag = /* @__PURE__ */ L('<button class="twisty svelte-pucy57"><!></button>'), sg = /* @__PURE__ */ L('<span class="twisty svelte-pucy57"></span>'), og = /* @__PURE__ */ L('<span class="name root svelte-pucy57"> </span>'), lg = /* @__PURE__ */ L('<button class="name svelte-pucy57"> </button>'), ig = /* @__PURE__ */ L('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), cg = /* @__PURE__ */ L('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), ug = /* @__PURE__ */ L('<div class="note svelte-pucy57"> </div>'), dg = /* @__PURE__ */ L('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), fg = /* @__PURE__ */ L('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), vg = /* @__PURE__ */ L('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function hg(e, t) {
  gt(t, !0);
  let r = ae(t, "version", 3, 0), a = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set()));
  async function d(y) {
    b(c, new Set(n(c)).add(y), !0);
    const S = await t.onload(y), P = new Map(n(l)), M = new Set(n(u));
    S ? (P.set(y, S), M.delete(y)) : M.add(y), b(l, P, !0), b(u, M, !0), b(c, new Set([...n(c)].filter((C) => C !== y)), !0);
  }
  function v(y) {
    if (n(i).has(y)) {
      b(i, new Set([...n(i)].filter((S) => S !== y)), !0);
      return;
    }
    b(i, new Set(n(i)).add(y), !0), n(l).has(y) || d(y);
  }
  let h = -1;
  yt(() => {
    const y = r();
    if (y !== h) {
      h = y, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ F(() => {
    const y = [], S = (N, j, W, z, R, I) => {
      const q = n(l).get(N), Y = n(i).has(N);
      if (y.push({
        key: N,
        name: j,
        depth: W,
        paths: z,
        bytes: R,
        deeper: I,
        expanded: Y,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: n(c).has(N),
        failed: n(u).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: io(a(), N)
      }), !(!Y || !q))
        for (const te of q.children)
          S(te.path, te.name, W + 1, te.paths, te.bytes, te.deeper);
    }, P = n(l).get(t.root), M = P ? P.children.reduce((N, j) => N + j.paths, 0) + P.here.paths : 0, C = P ? P.children.reduce((N, j) => N + j.bytes, 0) + P.here.bytes : 0;
    return S(t.root, t.root, 0, M, C, !0), y;
  }), w = 8;
  var k = vg(), m = p(f(k), 2);
  it(m, 17, () => n(g), (y) => y.key, (y, S) => {
    var P = fg(), M = Ge(P);
    let C;
    var N = f(M);
    let j;
    var W = p(N, 2);
    {
      var z = (fe) => {
        var ge = ag(), Ee = f(ge);
        {
          var Xe = (ye) => {
            var U = en("…");
            x(ye, U);
          }, be = (ye) => {
            var U = rg(), ke = f(U);
            D(() => le(ke, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(ye, U);
          };
          V(Ee, (ye) => {
            n(S).loading ? ye(Xe) : ye(be, -1);
          });
        }
        D(() => {
          le(ge, "aria-expanded", n(S).expanded), le(ge, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), le(ge, "title", n(S).expanded ? "Close" : "Open");
        }), Q("click", ge, () => v(n(S).key)), x(fe, ge);
      }, R = (fe) => {
        var ge = sg();
        x(fe, ge);
      };
      V(W, (fe) => {
        n(S).deeper ? fe(z) : fe(R, -1);
      });
    }
    var I = p(W, 2);
    {
      var q = (fe) => {
        var ge = og(), Ee = f(ge);
        D(() => O(Ee, n(S).key)), x(fe, ge);
      }, Y = (fe) => {
        var ge = lg(), Ee = f(ge);
        D(() => {
          le(ge, "title", `Show the kept files in ${n(S).key ?? ""}`), O(Ee, n(S).name);
        }), Q("click", ge, () => t.onpick(n(S))), x(fe, ge);
      };
      V(I, (fe) => {
        n(S).depth === 0 ? fe(q) : fe(Y, -1);
      });
    }
    var te = p(I, 2), _e = f(te), ie = p(te, 2), se = f(ie), $ = p(ie, 2), we = f($);
    {
      var ue = (fe) => {
        var ge = ig();
        D(() => {
          ge.disabled = o() || n(S).excluded, le(ge, "aria-label", `Exclude ${n(S).name ?? ""}`), le(ge, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), Q("click", ge, () => t.onexclude(n(S))), x(fe, ge);
      };
      V(we, (fe) => {
        n(S).depth > 0 && fe(ue);
      });
    }
    var oe = p(M, 2);
    {
      var de = (fe) => {
        var ge = cg();
        let Ee;
        D((Xe) => Ee = xt(ge, "", Ee, Xe), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), x(fe, ge);
      }, B = (fe) => {
        var ge = ug();
        let Ee;
        var Xe = f(ge);
        D(
          (be, ye, U) => {
            Ee = xt(ge, "", Ee, be), O(Xe, `${ye ?? ""} files directly inside · ${U ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => tt(n(S).here.paths),
            () => En(n(S).here.bytes)
          ]
        ), x(fe, ge);
      };
      V(oe, (fe) => {
        n(S).expanded && n(S).failed ? fe(de) : n(S).expanded && n(S).here && n(S).here.paths > 0 && fe(B, 1);
      });
    }
    var re = p(oe, 2);
    {
      var Se = (fe) => {
        var ge = dg();
        let Ee;
        D((Xe) => Ee = xt(ge, "", Ee, Xe), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), x(fe, ge);
      };
      V(re, (fe) => {
        n(S).truncated && fe(Se);
      });
    }
    D(
      (fe, ge, Ee) => {
        C = Le(M, 1, "row svelte-pucy57", null, C, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), j = xt(N, "", j, fe), O(_e, ge), O(se, Ee);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => tt(n(S).paths),
        () => En(n(S).bytes)
      ]
    ), x(y, P);
  }), x(e, k), mt();
}
St(["click"]);
var pg = /* @__PURE__ */ L('<button title="Back to its default">↺</button>'), gg = /* @__PURE__ */ L('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), mg = /* @__PURE__ */ L('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), _g = /* @__PURE__ */ L('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), bg = /* @__PURE__ */ L('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), wg = /* @__PURE__ */ L('<li><code class="svelte-1hh0fwb"> </code> </li>'), yg = /* @__PURE__ */ L(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), xg = /* @__PURE__ */ L('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function kg(e, t) {
  gt(t, !0);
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
        ["headerSide", "Sides", 0, (q) => Math.floor(q / 2), 1],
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
  let i = /* @__PURE__ */ X(bt(ld())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(bt(Si())), v = /* @__PURE__ */ X(bt(window.innerWidth));
  const h = (q) => n(d) === "light" ? q.light : q.dark, g = (q) => q in Pr ? Pr : vr, w = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, k = /* @__PURE__ */ F(() => JSON.stringify(n(i), null, 2));
  pn(() => {
    const q = localStorage.getItem(r);
    if (q)
      try {
        b(i, vs(JSON.parse(q)), !0);
        return;
      } catch {
      }
    oo();
  });
  function m(q) {
    b(i, vs({ ...n(i), ...q }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function y(q) {
    b(i, vs(q), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function S(q) {
    m({ [q]: g(q)[q] });
  }
  function P() {
    b(d, Ei(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(n(k)), b(u, !0);
  }
  var C = xg();
  let N;
  var j = f(C), W = p(f(j), 4), z = f(W), R = p(j, 2);
  {
    var I = (q) => {
      var Y = yg();
      {
        const Te = (Ne, Ae = vn, Fe = vn, Je = vn) => {
          var Oe = pg();
          let ze;
          D(() => {
            ze = Le(Oe, 1, "undo svelte-1hh0fwb", null, ze, { idle: !Fe() }), le(Oe, "aria-label", `Reset ${Ae() ?? ""}`);
          }), Q("click", Oe, function(...$e) {
            Je()?.apply(this, $e);
          }), x(Ne, Oe);
        };
        var te = p(f(Y), 2);
        it(te, 17, () => a, rr, (Ne, Ae) => {
          var Fe = mg(), Je = f(Fe), Oe = f(Je), ze = p(Je, 2), $e = f(ze), at = p(ze, 2);
          it(at, 17, () => n(Ae).rows, rr, (_t, ut) => {
            var Qe = /* @__PURE__ */ F(() => Nr(n(ut), 5));
            let ft = () => n(Qe)[0], dt = () => n(Qe)[1], Et = () => n(Qe)[2], Tt = () => n(Qe)[3], Ht = () => n(Qe)[4];
            const _ = /* @__PURE__ */ F(() => n(i)[ft()] !== g(ft())[ft()]), T = /* @__PURE__ */ F(() => typeof Tt() == "function" ? Tt()(n(v)) : Tt());
            var J = gg();
            let ce;
            var Ie = f(J), Ke = f(Ie), G = p(Ie, 2), ve = p(G, 2), Ve = p(ve, 2);
            Te(Ve, dt, () => n(_), () => () => S(ft())), D(() => {
              ce = Le(J, 1, "row svelte-1hh0fwb", null, ce, { moved: n(_) }), O(Ke, dt()), le(G, "min", Et()), le(G, "max", n(T)), le(G, "step", Ht()), le(G, "aria-label", dt()), Gr(G, n(i)[ft()]), le(ve, "min", Et()), le(ve, "max", n(T)), le(ve, "step", Ht()), le(ve, "aria-label", `${dt() ?? ""} value`), Gr(ve, n(i)[ft()]);
            }), Q("input", G, (Be) => m({ [ft()]: Number(Be.currentTarget.value) })), Q("input", ve, (Be) => m({ [ft()]: Number(Be.currentTarget.value) })), x(_t, J);
          }), D(() => {
            O(Oe, n(Ae).title), O($e, n(Ae).note);
          }), x(Ne, Fe);
        });
        var _e = p(te, 2), ie = f(_e), se = p(_e, 2), $ = f(se), we = p(se, 2);
        it(we, 17, () => od, rr, (Ne, Ae) => {
          const Fe = /* @__PURE__ */ F(() => h(n(Ae))), Je = /* @__PURE__ */ F(() => n(i)[n(Fe)]), Oe = /* @__PURE__ */ F(() => n(Ae).base[n(Fe)]);
          var ze = bg(), $e = f(ze), at = f($e), _t = p(at), ut = f(_t), Qe = p($e, 2), ft = f(Qe), dt = p(Qe, 2);
          it(dt, 17, () => o, rr, (_, T) => {
            var J = /* @__PURE__ */ F(() => Nr(n(T), 3));
            let ce = () => n(J)[0], Ie = () => n(J)[1], Ke = () => n(J)[2];
            const G = /* @__PURE__ */ F(() => n(Je)[ce()] !== n(Oe)[ce()]);
            var ve = _g();
            let Ve;
            var Be = f(ve), Ye = f(Be), Me = p(Be, 2), xe = p(Me, 2), De = p(xe, 2);
            Te(De, Ie, () => n(G), () => () => m({
              [n(Fe)]: { ...n(Je), [ce()]: n(Oe)[ce()] }
            })), D(() => {
              Ve = Le(ve, 1, "row svelte-1hh0fwb", null, Ve, { moved: n(G) }), O(Ye, Ie()), le(Me, "max", Ke()), le(Me, "step", Ke() === 1 ? 0.01 : 1), le(Me, "aria-label", `${n(d) ?? ""} ${s[n(Ae).dark].title ?? ""} ${Ie() ?? ""}`), Gr(Me, n(Je)[ce()]), le(xe, "max", Ke()), le(xe, "step", Ke() === 1 ? 0.01 : 1), le(xe, "aria-label", `${n(d) ?? ""} ${s[n(Ae).dark].title ?? ""} ${Ie() ?? ""} value`), Gr(xe, n(Je)[ce()]);
            }), Q("input", Me, (He) => m({
              [n(Fe)]: {
                ...n(Je),
                [ce()]: Number(He.currentTarget.value)
              }
            })), Q("input", xe, (He) => m({
              [n(Fe)]: {
                ...n(Je),
                [ce()]: Number(He.currentTarget.value)
              }
            })), x(_, ve);
          });
          var Et = p(dt, 2);
          let Tt;
          var Ht = f(Et);
          D(
            (_, T) => {
              O(at, `${s[n(Ae).dark].title ?? ""} `), O(ut, n(d)), O(ft, s[n(Ae).dark].note), Tt = xt(Et, "", Tt, _), O(Ht, T);
            },
            [
              () => ({ background: w(n(Je)) }),
              () => w(n(Je))
            ]
          ), x(Ne, ze);
        });
        var ue = p(we, 2), oe = p(f(ue), 4);
        let je;
        var de = f(oe), B = f(de), re = p(de, 2);
        Te(re, () => "Blur at the edge", () => n(i).blurEdge !== Pr.blurEdge, () => () => S("blurEdge"));
        var Se = p(ue, 2), fe = p(f(Se), 4);
        it(fe, 21, () => l, rr, (Ne, Ae) => {
          var Fe = /* @__PURE__ */ F(() => Nr(n(Ae), 2));
          let Je = () => n(Fe)[0], Oe = () => n(Fe)[1];
          var ze = wg(), $e = f(ze), at = f($e), _t = p($e);
          D(() => {
            O(at, Je()), O(_t, ` — ${Oe() ?? ""}`);
          }), x(Ne, ze);
        });
        var ge = p(Se, 2), Ee = p(f(ge), 4), Xe = f(Ee), be = p(Xe, 2), ye = p(be, 2), U = f(ye), ke = p(Ee, 2);
        D(() => {
          O(ie, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), O($, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), je = Le(oe, 1, "row toggle svelte-1hh0fwb", null, je, { moved: n(i).blurEdge !== Pr.blurEdge }), Yu(B, n(i).blurEdge), O(U, n(u) ? "Copied" : "Copy"), Gr(ke, n(k));
        }), Q("click", se, P), Q("change", B, (Ne) => m({ blurEdge: Ne.currentTarget.checked })), Q("click", Xe, () => y(vr)), Q("click", be, () => y(Pr)), Q("click", ye, M);
      }
      x(q, Y);
    };
    V(R, (q) => {
      n(c) && q(I);
    });
  }
  D(() => {
    N = Le(C, 1, "tuner svelte-1hh0fwb", null, N, { folded: !n(c) }), le(W, "title", n(c) ? "Fold away" : "Open"), O(z, n(c) ? "–" : "+");
  }), vi("innerWidth", (q) => b(v, q, !0)), Q("click", W, () => b(c, !n(c))), x(e, C), mt();
}
St(["click", "input", "change"]);
function Es(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Sg = /* @__PURE__ */ L('<button><span class="n svelte-1n46o8q"> </span> </button>'), Eg = /* @__PURE__ */ L("<h2> </h2>"), Tg = /* @__PURE__ */ L('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Mg = /* @__PURE__ */ L('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Ag = /* @__PURE__ */ L('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Rg = /* @__PURE__ */ L('<div class="tablehead svelte-1n46o8q"><!></div>'), Pg = /* @__PURE__ */ L('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Cg = /* @__PURE__ */ L("<!> <!> <!>", 1), Lg = /* @__PURE__ */ L('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Ng = /* @__PURE__ */ L('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Og = /* @__PURE__ */ L(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Ig = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Dg = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), jg = /* @__PURE__ */ L('<div class="empty svelte-1n46o8q"><!></div>'), zg = /* @__PURE__ */ L('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Fg = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), qg = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Bg = /* @__PURE__ */ L('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Hg = /* @__PURE__ */ L('<div class="nothing svelte-1n46o8q"><!></div>'), Kg = /* @__PURE__ */ L('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Yg(e, t) {
  gt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(bt([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(bt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), w = /* @__PURE__ */ X(null), k = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), y = /* @__PURE__ */ X(!1), S = /* @__PURE__ */ X(!1), P = /* @__PURE__ */ X(bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), M = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(null), N = /* @__PURE__ */ X(0), j = /* @__PURE__ */ X(null), W = /* @__PURE__ */ X(bt({})), z = /* @__PURE__ */ X("newest"), R = /* @__PURE__ */ X(bt(fv())), I = /* @__PURE__ */ X(null), q = /* @__PURE__ */ X(null), Y = /* @__PURE__ */ X(null), te = /* @__PURE__ */ X(null), _e = /* @__PURE__ */ X(bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ie = /* @__PURE__ */ F(() => n(Y) ? n(te) : n(q)), se = /* @__PURE__ */ F(() => n(Y) ? n(_e) : n(P));
  let $ = /* @__PURE__ */ X(null), we = /* @__PURE__ */ X(!1), ue = /* @__PURE__ */ X(bt([])), oe = /* @__PURE__ */ X(null), de = null;
  const B = /* @__PURE__ */ F(() => Qo[n(s)]), re = /* @__PURE__ */ F(() => n(B).table !== !1), Se = /* @__PURE__ */ F(() => n(re) || n(B).tree === !0), fe = /* @__PURE__ */ F(() => n(B).sheet !== !1 && (n(c) !== null || !n(Se))), ge = /* @__PURE__ */ F(() => ({
    sort: n(z),
    ...nl(n(R)),
    ...Object.fromEntries(Object.entries(n(W)).filter(([, E]) => E.length > 0))
  })), Ee = /* @__PURE__ */ F(() => n(W).kind?.length ? { kind: n(W).kind } : {}), Xe = /* @__PURE__ */ F(() => ({
    sort: "oldest",
    day: n(Y)?.day,
    ...nl(n(R)),
    ...n(Ee)
  })), be = /* @__PURE__ */ F(() => n(R).on ? n(R).look : "plain"), ye = /* @__PURE__ */ F(() => n(ue).map((E) => E.key)), U = /* @__PURE__ */ F(() => np(n(ue))), ke = /* @__PURE__ */ F(() => Oi(n(R)));
  yt(() => {
    n(ke), on(() => {
      b(ue, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && b(C, null);
    });
  }), yt(() => {
    n(ge), on(() => {
      b(oe, null);
    });
  });
  const Te = /* @__PURE__ */ F(() => n(a) === "grid" ? `grid:${JSON.stringify(n(ge))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), je = /* @__PURE__ */ F(() => n(B).rule === !1 || n(u).size === 0 ? [] : n(l).filter((E) => n(u).has(E.key)).map((E) => n(B).toRule(E, n(o))).filter((E) => E && Ai(n(v)?.rules ?? [], E) !== "exclude")), Ne = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ae = Ju();
  function Fe(E, Z = null) {
    const { text: pe, again: Ze } = Kv(E), ht = new Set(n(M)?.retries);
    Z && Ze && ht.add(Z), b(M, { text: pe, retries: ht }, !0);
  }
  function Je() {
    const { retries: E } = n(M);
    b(M, null);
    for (const Z of E) Z();
  }
  async function Oe(E, Z = null) {
    try {
      return n(M)?.retries.size || b(M, null), await E();
    } catch (pe) {
      return Fe(pe, Z), null;
    }
  }
  function ze(E, { undo: Z = null } = {}) {
    b(C, { text: E, undo: Z }, !0);
  }
  const $e = () => n(ie)?.refresh();
  async function at(E) {
    const Z = await E;
    return n(M)?.retries.has($e) && b(M, null), Z;
  }
  function _t({ error: E, ...Z }) {
    return E && Fe(E, $e), Z;
  }
  const ut = Zu(
    () => {
      b(m, !0), Oe(async () => {
        const E = n(c), Z = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: pe, value: Ze } = await Ae(() => Nt.counts(E, Z));
        pe || (b(v, Ze, !0), b(h, E, !0));
      }).finally(() => {
        b(m, !1);
      });
    },
    220
  );
  async function Qe() {
    b(g, "loading");
    const E = await Oe(() => Nt.files());
    b(g, E, !0), b(k, !1), b(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ft(E = !1) {
    if (n(a) !== "triage" || !n(re)) {
      b(l, [], !0);
      return;
    }
    b(S, !0);
    const Z = n(B).name === "source_folder" && n(o) ? { root: n(o) } : {};
    E && (Z.live = "1");
    const pe = await Oe(() => Nt.screen(n(B).name, Z));
    b(l, pe?.rows ?? [], !0), b(S, !1);
  }
  let dt = !1;
  yt(() => {
    n(s), n(a), on(() => {
      b(i, null), b(c, null), b(o, null), T(), n(a) === "triage" && (ft(), ut.now(), dt || (dt = !0, Qe()));
    });
  }), yt(() => {
    n(o), on(() => {
      n(a) === "triage" && (T(), ft());
    });
  });
  async function Et() {
    await Oe(
      async () => {
        b(j, await Nt.facets(), !0);
      },
      Et
    );
  }
  pn(Et), yt(() => {
    if (!n(j)) return;
    const E = n(j).stacking?.levels ?? [];
    on(() => {
      const Z = vv(n(R), E);
      Z !== n(R) && b(R, tl(Z), !0);
    });
  });
  function Tt(E, Z) {
    b(W, { ...n(W), [E]: Z }, !0);
  }
  function Ht(E) {
    if (n(B).sheet !== !1) {
      if (n(B).drill && !n(o)) {
        b(i, E.key, !0), b(
          c,
          {
            ...n(B).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, E.key, !0), ut();
        return;
      }
      b(i, E.key, !0), b(
        c,
        {
          ...n(B).toRule(E, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function _(E, Z, pe) {
    const Ze = new Set(n(u)), ht = !Ze.has(E.key), sn = pe && n(d) !== null ? n(l).findIndex((wt) => wt.key === n(d)) : -1, [mn, jt] = sn < 0 ? [Z, Z] : sn < Z ? [sn, Z] : [Z, sn];
    for (let wt = mn; wt <= jt; wt++)
      ht ? Ze.add(n(l)[wt].key) : Ze.delete(n(l)[wt].key);
    b(u, Ze, !0), b(d, E.key, !0);
  }
  function T() {
    b(u, /* @__PURE__ */ new Set(), !0), b(d, null);
  }
  function J(E) {
    b(c, E, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function ce(E = !1) {
    b(c, null), b(i, null), E && b(o, null), ut.now();
  }
  async function Ie() {
    b(
      k,
      !0
      // the distinct-content number now says so on its face
    ), lu(N), await ft(), ut.now();
  }
  async function Ke() {
    if (!n(c)) return;
    b(y, !0);
    const E = n(c).at === "end" ? void 0 : 0, Z = await Oe(() => Nt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(B).id} ${n(B).title}`
      },
      E
    ));
    b(y, !1), Z && (b(c, null), b(i, null), await Ie());
  }
  async function G() {
    const E = n(je);
    if (!E.length) {
      T();
      return;
    }
    b(y, !0);
    for (const Z of E)
      if (!await Oe(() => Nt.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(B).id} ${n(B).title}`
      }))) break;
    b(y, !1), T(), b(c, null), b(i, null), await Ie();
  }
  async function ve(E) {
    if (!E || io(n(Ne), E)) return;
    b(y, !0);
    const Z = await Oe(() => Nt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(B).id} ${n(B).title}`
    }));
    b(y, !1), Z && await Ie();
  }
  const Ve = (E) => ve(Mi(E.p ?? "")), Be = (E) => ve(E.key);
  async function Ye(E) {
    b(y, !0), await Oe(() => Nt.deleteRule(E.id)), b(y, !1), await Ie();
  }
  async function Me(E, Z) {
    b(y, !0), await Oe(() => Nt.moveRule(E.id, Z)), b(y, !1), await Ie();
  }
  async function xe() {
    await Oe(async () => {
      b(j, await Nt.facets(), !0);
    });
  }
  async function De(E, Z) {
    const pe = await Oe(() => Nt.override(E.s, Z));
    return pe ? (b(k, !0), ut(), pe.decision) : E.o ?? null;
  }
  async function He(E) {
    if (n(a) !== "grid") return Nt.page(n(c), E);
    const Z = n(Te), pe = E ? 1e3 : 200, Ze = await at(Nt.photos({ limit: pe, ...n(ge), ...E || {} }));
    return n(ue).length && Z === n(Te) && b(ue, ep(n(ue), Ze.photos.map(Ur)), !0), Ze;
  }
  const st = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Re(E, Z, pe, Ze = !1) {
    if (n(a) === "grid") {
      if (n(we) && !n(Y)) {
        if (Ze && n(oe) !== null) {
          const ht = n(q)?.itemsBetween(n(oe), pe) ?? [];
          b(ue, ys(n(ue), ht.map(Ur), !We(E)), !0);
        } else
          b(ue, dl(n(ue), Ur(E)), !0);
        b(oe, pe, !0);
        return;
      }
      Ue(E, Z, pe);
      return;
    }
    Oe(() => Nt.revealOrigin(E.id));
  }
  function Ue(E, Z, pe) {
    b(
      I,
      {
        name: E.k ?? null,
        frames: st(E),
        cover: E.id,
        origin: Z && Lp(Z),
        prints: Z ? Np(Z) : /* @__PURE__ */ new Map(),
        at: pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const We = (E) => n(ue).some((Z) => Z.key === es(E));
  function rt(E, Z) {
    de = {
      from: n(ue),
      adding: E === null || !We(E)
    }, Z !== null && b(oe, Z, !0);
  }
  function pt(E) {
    b(ue, ys(de.from, E.map(Ur), de.adding), !0);
  }
  function Ot() {
    de = null;
  }
  function Pt() {
    b(ue, [], !0), b(oe, null);
  }
  function Jt() {
    const E = n(ue);
    Pt(), !(E.length < 2) && ze("Selection cleared", {
      undo: () => {
        b(we, !0), b(ue, E, !0);
      }
    });
  }
  function It(E, Z) {
    b(we, !0), b(ue, dl(n(ue), Ur(E)), !0), b(oe, Z, !0);
  }
  async function Ct(E, Z = !1) {
    const pe = n(Te), { from: Ze, items: ht } = await n(q)?.dayAround(E) ?? { from: E, items: [] };
    !ht.length || pe !== n(Te) || (b(we, !0), b(ue, ys(n(ue), ht.map(Ur), Z || !ht.every(We)), !0), b(oe, Ze, !0));
  }
  function Mt(E, Z, pe) {
    pe || n(we) ? Ct(Z) : E && Vn({ day: E }, Z);
  }
  const qt = /* @__PURE__ */ F(() => n(I) !== null && Es(n(I).at, -1, n(se).count, n(se).exhausted) !== null), Lt = /* @__PURE__ */ F(() => n(I) !== null && Es(n(I).at, 1, n(se).count, n(se).exhausted) !== null), Zt = 120;
  let ee = !1, Pe = 0;
  async function qe(E, Z = !1) {
    const pe = performance.now();
    if (!n(I) || ee || Z && pe - Pe < Zt) return;
    const Ze = Es(n(I).at, E, n(se).count, n(se).exhausted);
    if (Ze !== null) {
      Pe = pe, ee = !0;
      try {
        const ht = await n(ie)?.walkTo(Ze);
        if (!ht || !n(I)) return;
        Ue(ht.item, ht.tile, Ze), n(I).still = !0;
      } finally {
        ee = !1;
      }
    }
  }
  yt(() => {
    const E = n(I)?.at;
    if (E === void 0) return;
    const Z = setTimeout(
      () => {
        for (const pe of [E + 1, E - 1]) {
          const Ze = pe >= 0 && pe < n(se).count ? n(ie)?.tileAt(pe)?.item : null;
          Ze && (new Image().src = `/d/${Ze.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(Z);
  });
  async function vt() {
    const E = n(I)?.at ?? null;
    b(I, null), await Er(), E !== null && n(ie)?.focusTile(E);
  }
  function Dt(E) {
    Oe(() => Nt.revealPhoto(E.id));
  }
  let Bt = /* @__PURE__ */ X(!1);
  async function A(E) {
    if (n(Bt)) return !1;
    b(Bt, !0);
    try {
      return await Oe(async () => (await Nt.fixStack(E), !0)) ? (n(
        Y
        // hidden, so it waits until it is shown
      ) && n(q)?.refresh(), await n(ie)?.refresh(), !0) : !1;
    } finally {
      b(Bt, !1);
    }
  }
  async function H(E, Z) {
    const { frames: pe, cover: Ze, taken: ht } = n(I), sn = E === "cover" ? Xv(pe, Z) : E === "remove" ? Vv(Z) : Jv(pe, ht);
    if (!await A(sn) || (ze(E === "reset" && pe.length === 1 ? "Put back in its stack" : K[E]), !n(I))) return;
    const mn = E === "remove" ? pe.filter((An) => An.id !== Z.id) : pe, jt = E === "cover" ? Z : mn.find((An) => An.id === Ze) ?? mn[0], wt = await n(ie)?.indexOf(jt.id) ?? -1;
    if (!n(I)) return;
    if (wt < 0) {
      b(I, null);
      return;
    }
    const { item: _n, tile: br } = n(ie).tileAt(wt);
    Ue(_n, br, wt), n(I).still = !0, n(I).taken = E === "remove" ? [...ht, Z.s] : E === "reset" ? [] : ht;
  }
  const K = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function ne() {
    const [E] = n(ue)[0].ids, { photos: Z } = n(U);
    if (!await A(Gv(n(ue)))) return;
    Pt(), ze(`Stacked ${tt(Z)} photos`);
    const pe = await n(q)?.indexOf(E) ?? -1;
    pe >= 0 && n(q).flash(pe);
  }
  function me(E, Z, pe, Ze, ht) {
    b($, { item: E, tile: Z, at: pe, x: Ze, y: ht }, !0);
  }
  function he() {
    const E = n($)?.at ?? null;
    b($, null), E !== null && n(ie)?.focusTile(E);
  }
  function Ce({ item: E, tile: Z, at: pe }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ue(E, Z, pe)
      },
      ...n(Y) ? [] : [
        {
          label: "Same day",
          run: () => Vn({ photo: E.id }, pe)
        }
      ],
      { label: "Show in folder", run: () => Dt(E) },
      ...n(Y) ? [] : [
        {
          label: We(E) ? "Deselect" : "Select",
          run: () => It(E, pe)
        }
      ],
      ...!n(Y) && (n(z) === "newest" || n(z) === "oldest") ? [{ label: "Select whole day", run: () => Ct(pe, !0) }] : []
    ];
  }
  const ct = (E) => Nt.day({ photo: E, ...n(Ee) }).catch(() => null), At = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Kt(E, Z) {
    const pe = await Oe(() => Nt.day({ ...E, ...n(Ee) }), Z);
    return pe && !pe.day && ze("That photo has no date, so it is not in any day"), pe?.day ? pe : null;
  }
  let gn = null;
  async function Vn(E, Z) {
    const pe = await Kt(E, () => Vn(E, Z));
    if (!pe || n(Y)) return;
    const Ze = E.photo ?? null;
    b(I, null), gn = Z, history.pushState({ photo: Ze, entered: !0 }, "", At(pe.day)), b(Y, { ...pe, photo: Ze }, !0);
  }
  async function zn(E) {
    const Z = await Kt({ day: E }, () => zn(E));
    !Z || !n(Y) || (history.replaceState({ ...history.state, photo: null }, "", At(Z.day)), b(Y, { ...Z, photo: null }, !0));
  }
  function Mn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", At(null)), ot();
  }
  async function ot() {
    b(I, null), b($, null), n(Y) && (b(Y, null), await Er(), gn !== null && n(q)?.flash(gn), gn = null);
  }
  async function Wt() {
    const E = new URLSearchParams(location.search).get("day"), Z = E ? await Kt({ day: E }, Wt) : null;
    if (!Z) {
      ot();
      return;
    }
    b(I, null), b($, null), b(Y, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  pn(Wt), yt(() => {
    const E = n(Y)?.photo, Z = n(te);
    !E || !Z || on(async () => {
      const pe = await Z.indexOf(E);
      pe < 0 || n(Y)?.photo !== E || (await Z.walkTo(pe), Z.flash(pe));
    });
  });
  const Ra = (E) => at(Nt.photos({ limit: 500, ...n(Xe), ...E || {} }));
  async function Pa() {
    const { photos: E } = n(U);
    try {
      await navigator.clipboard.writeText(ap(
        {
          stacking: n(R),
          sort: n(z),
          filters: n(W)
        },
        n(ue)
      )), ze(`Copied the ${E === 1 ? "id" : "ids"} of ${tt(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        M,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ji(E) {
    E.key !== "Escape" || n(a) !== "grid" || n(I) || n($) || document.querySelector(".popover") || (n(Y) ? Mn() : n(ue).length ? Jt() : b(we, !1));
  }
  yt(() => {
    document.title = n(Y) ? `${zr(n(Y).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var po = Kg();
  kt("popstate", $t, Wt), kt("keydown", $t, ji, !0);
  var go = Ge(po);
  {
    var zi = (E) => {
      {
        let Z = /* @__PURE__ */ F(() => n(R).on && n(ue).length > 1 ? ne : null);
        qv(E, {
          get facets() {
            return n(j);
          },
          get filters() {
            return n(W);
          },
          get sort() {
            return n(z);
          },
          get stacking() {
            return n(R);
          },
          get total() {
            return n(se).total;
          },
          get tiles() {
            return n(se).tiles;
          },
          get stacked() {
            return n(se).stacked;
          },
          get loading() {
            return n(se).loading;
          },
          get day() {
            return n(Y);
          },
          onday: zn,
          onleaveday: Mn,
          get selecting() {
            return n(we);
          },
          get selectedTally() {
            return n(U);
          },
          onfilter: Tt,
          onsort: (pe) => b(z, pe, !0),
          onstack: (pe) => b(R, tl(pe), !0),
          onclear: () => b(W, {}, !0),
          onselecting: (pe) => {
            b(we, pe, !0), pe || Jt();
          },
          oncopy: Pa,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(Bt);
          },
          ondeselect: Jt,
          ontriage: () => b(a, "triage")
        });
      }
    };
    V(go, (E) => {
      n(a) === "grid" && E(zi);
    });
  }
  var mo = p(go, 2);
  {
    var Fi = (E) => {
      kg(E, {});
    };
    V(mo, (E) => {
      r && E(Fi);
    });
  }
  var os = p(mo, 2);
  let _o;
  var bo = f(os);
  {
    var qi = (E) => {
      var Z = Lg(), pe = f(Z), Ze = p(pe, 4);
      it(Ze, 21, () => Qo, rr, (rn, bn, Jn) => {
        var Rt = Sg();
        let wn;
        var Fn = f(Rt), ir = f(Fn), Qt = p(Fn, 1, !0);
        D(() => {
          wn = Le(Rt, 1, "nav svelte-1n46o8q", null, wn, { on: Jn === n(s) }), le(Rt, "aria-current", Jn === n(s) ? "page" : void 0), O(ir, n(bn).id), O(Qt, n(bn).title);
        }), Q("click", Rt, () => b(s, Jn, !0)), x(rn, Rt);
      });
      var ht = p(Ze, 2);
      {
        var sn = (rn) => {
          var bn = Eg(), Jn = f(bn);
          D(() => O(Jn, n(B).picker)), x(rn, bn);
        };
        V(ht, (rn) => {
          n(B).picker && rn(sn);
        });
      }
      var mn = p(ht, 2);
      {
        var jt = (rn) => {
          var bn = Cg(), Jn = Ge(bn);
          {
            var Rt = (Qt) => {
              var un = Rg(), dn = f(un);
              {
                var qn = (Qn) => {
                  var $n = Tg(), fn = Ge($n), er = /* @__PURE__ */ F(() => ce.bind(null, !0)), ca = p(fn, 2), ua = f(ca);
                  D(() => O(ua, `in ${n(o) ?? ""}`)), Q("click", fn, function(...da) {
                    n(er)?.apply(this, da);
                  }), x(Qn, $n);
                }, Zn = (Qn) => {
                  var $n = Ag(), fn = Ge($n), er = f(fn), ca = p(fn, 2);
                  {
                    var ua = (da) => {
                      var Qi = Mg();
                      x(da, Qi);
                    };
                    V(ca, (da) => {
                      n(l)[0]?.scope === "whole inventory" && da(ua);
                    });
                  }
                  D(() => O(er, n(B).relive)), Q("click", fn, () => ft(!0)), x(Qn, $n);
                };
                V(dn, (Qn) => {
                  n(B).drill && n(o) ? Qn(qn) : Qn(Zn, -1);
                });
              }
              x(Qt, un);
            };
            V(Jn, (Qt) => {
              (n(B).drill && n(o) || n(B).relive) && Qt(Rt);
            });
          }
          var wn = p(Jn, 2);
          {
            var Fn = (Qt) => {
              var un = Pg();
              x(Qt, un);
            };
            V(wn, (Qt) => {
              n(S) && Qt(Fn);
            });
          }
          var ir = p(wn, 2);
          {
            let Qt = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            Qp(ir, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(B);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Qt);
              },
              get picked() {
                return n(i);
              },
              onpick: Ht,
              oncheck: _
            });
          }
          x(rn, bn);
        };
        V(mn, (rn) => {
          n(re) && rn(jt);
        });
      }
      var wt = p(mn, 2);
      {
        var _n = (rn) => {
          hg(rn, {
            get root() {
              return sa;
            },
            get version() {
              return n(N);
            },
            get excludedDirs() {
              return n(Ne);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(y);
            },
            onload: (bn) => Oe(() => Nt.tree(bn)),
            onpick: Ht,
            onexclude: Be
          });
        };
        V(wt, (rn) => {
          n(B).tree && rn(_n);
        });
      }
      var br = p(wt, 2);
      {
        let rn = /* @__PURE__ */ F(() => n(v)?.rules ?? []), bn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        $h(br, {
          get rules() {
            return n(rn);
          },
          get unmatched() {
            return n(bn);
          },
          get busy() {
            return n(y);
          },
          ondelete: Ye,
          onmove: Me
        });
      }
      var An = p(br, 2);
      Yh(An, { oncomplete: xe }), Q("click", pe, () => b(a, "grid")), x(E, Z);
    };
    V(bo, (E) => {
      n(a) === "triage" && E(qi);
    });
  }
  var Bi = p(bo, 2), wo = f(Bi);
  {
    var Hi = (E) => {
      var Z = zg(), pe = Ge(Z), Ze = f(pe), ht = p(pe, 2), sn = f(ht), mn = p(ht, 2);
      $f(mn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(w);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(m);
        },
        onfiles: Qe
      });
      var jt = p(mn, 2);
      {
        var wt = (Rt) => {
          Nh(Rt, {});
        };
        V(jt, (Rt) => {
          n(B).name === "dimensions" && Rt(wt);
        });
      }
      var _n = p(jt, 2);
      {
        var br = (Rt) => {
          var wn = Ng(), Fn = f(wn), ir = f(Fn), Qt = p(Fn, 2), un = f(Qt);
          {
            var dn = (fn) => {
              var er = en("Already excluded.");
              x(fn, er);
            }, qn = (fn) => {
              var er = en();
              D(
                (ca, ua) => O(er, `Saves ${ca ?? ""} exclude ${n(je).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ua ?? ""}`),
                [
                  () => tt(n(je).length),
                  () => n(je).length < n(u).size ? ` ${tt(n(u).size - n(je).length)} already excluded.` : ""
                ]
              ), x(fn, er);
            };
            V(un, (fn) => {
              n(je).length ? fn(qn, -1) : fn(dn);
            });
          }
          var Zn = p(Qt, 2), Qn = f(Zn), $n = p(Zn, 2);
          D(
            (fn, er) => {
              O(ir, `${fn ?? ""} ticked`), Zn.disabled = n(y) || !n(je).length, O(Qn, er), $n.disabled = n(y);
            },
            [
              () => tt(n(u).size),
              () => n(y) ? "Saving…" : `Exclude ${tt(n(je).length)}`
            ]
          ), Q("click", Zn, G), Q("click", $n, T), x(Rt, wn);
        };
        V(_n, (Rt) => {
          n(u).size && Rt(br);
        });
      }
      var An = p(_n, 2);
      {
        let Rt = /* @__PURE__ */ F(() => n(h) === n(c) ? n(v) : null);
        Xh(An, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(B);
          },
          get saving() {
            return n(y);
          },
          get counts() {
            return n(Rt);
          },
          get busy() {
            return n(m);
          },
          onedit: J,
          onconfirm: Ke,
          onclear: ce
        });
      }
      var rn = p(An, 2);
      {
        var bn = (Rt) => {
          var wn = Og(), Fn = f(wn), ir = f(Fn);
          {
            var Qt = (dn) => {
              var qn = en("No kept files match.");
              x(dn, qn);
            }, un = (dn) => {
              var qn = en();
              D((Zn) => O(qn, `${Zn ?? ""} files${n(P).loading ? " · loading…" : ""}`), [() => tt(n(P).total ?? n(P).count)]), x(dn, qn);
            };
            V(ir, (dn) => {
              n(P).exhausted && !n(P).count ? dn(Qt) : dn(un, -1);
            });
          }
          x(Rt, wn);
        }, Jn = (Rt) => {
          var wn = jg(), Fn = f(wn);
          {
            var ir = (un) => {
              var dn = Ig();
              x(un, dn);
            }, Qt = (un) => {
              var dn = Dg(), qn = Ge(dn), Zn = f(qn), Qn = p(qn, 2), $n = f(Qn);
              D(() => {
                O(Zn, `${n(B).prompt ?? ""} on the left`), O($n, `Its files appear here${n(B).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(un, dn);
            };
            V(Fn, (un) => {
              n(B).sheet === !1 ? un(ir) : un(Qt, -1);
            });
          }
          x(Rt, wn);
        };
        V(rn, (Rt) => {
          n(fe) ? Rt(bn) : Rt(Jn, -1);
        });
      }
      D(() => {
        O(Ze, n(B).title), O(sn, n(B).blurb);
      }), x(E, Z);
    };
    V(wo, (E) => {
      n(a) === "triage" && E(Hi);
    });
  }
  var yo = p(wo, 2);
  {
    var Ki = (E) => {
      var Z = Wn(), pe = Ge(Z);
      Ds(pe, () => n(a), (Ze) => {
        {
          let ht = /* @__PURE__ */ F(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), sn = /* @__PURE__ */ F(() => n(a) === "triage"), mn = /* @__PURE__ */ F(() => n(a) === "grid" && n(we)), jt = /* @__PURE__ */ F(() => n(a) === "grid" ? n(be) : "plain"), wt = /* @__PURE__ */ F(() => !n(Y)), _n = /* @__PURE__ */ F(() => n(a) === "grid" && (n(z) === "newest" || n(z) === "oldest") ? n(z) : null), br = /* @__PURE__ */ F(() => n(a) === "grid" ? me : null);
          cn(
            xl(Ze, {
              get key() {
                return n(Te);
              },
              fetchPage: He,
              get total() {
                return n(ht);
              },
              get triage() {
                return n(sn);
              },
              get excludedDirs() {
                return n(Ne);
              },
              get selecting() {
                return n(mn);
              },
              get selectedKeys() {
                return n(ye);
              },
              get look() {
                return n(jt);
              },
              get active() {
                return n(wt);
              },
              get dated() {
                return n(_n);
              },
              onDay: Mt,
              get onMenu() {
                return n(br);
              },
              onActivate: Re,
              onOverride: De,
              onExcludeFolder: Ve,
              onSweepStart: rt,
              onSweepMove: pt,
              onSweepEnd: Ot,
              onState: (An) => b(P, { ...n(P), ..._t(An) }, !0)
            }),
            (An) => b(q, An, !0),
            () => n(q)
          );
        }
      }), x(E, Z);
    };
    V(yo, (E) => {
      (n(fe) || n(a) === "grid") && E(Ki);
    });
  }
  var xo = p(yo, 2);
  {
    var Yi = (E) => {
      var Z = Hg(), pe = f(Z);
      {
        var Ze = (jt) => {
          var wt = Fg(), _n = p(Ge(wt), 2);
          Q("click", _n, Mn), x(jt, wt);
        }, ht = (jt) => {
          var wt = qg(), _n = p(Ge(wt), 2);
          Q("click", _n, () => b(W, {}, !0)), x(jt, wt);
        }, sn = /* @__PURE__ */ F(() => Object.values(n(W)).some((jt) => jt.length)), mn = (jt) => {
          var wt = Bg(), _n = p(Ge(wt), 2);
          Q("click", _n, () => location.assign("/add")), x(jt, wt);
        };
        V(pe, (jt) => {
          n(Y) ? jt(Ze) : n(sn) ? jt(ht, 1) : jt(mn, -1);
        });
      }
      x(E, Z);
    };
    V(xo, (E) => {
      n(a) === "grid" && n(se).total === 0 && !n(se).loading && E(Yi);
    });
  }
  var Ui = p(xo, 2);
  {
    var Wi = (E) => {
      {
        let Z = /* @__PURE__ */ F(() => JSON.stringify(n(Xe)));
        cn(
          xl(E, {
            get key() {
              return n(Z);
            },
            fetchPage: Ra,
            get look() {
              return n(be);
            },
            onMenu: me,
            onActivate: Re,
            onState: (pe) => b(_e, { ...n(_e), ..._t(pe) }, !0)
          }),
          (pe) => b(te, pe, !0),
          () => n(te)
        );
      }
    };
    V(Ui, (E) => {
      n(Y) && E(Wi);
    });
  }
  var ko = p(os, 2);
  {
    var Gi = (E) => {
      {
        let Z = /* @__PURE__ */ F(() => n(Y) ? null : (pe) => Vn({ photo: pe }, n(I).at));
        Ah(E, {
          get frames() {
            return n(I).frames;
          },
          get cover() {
            return n(I).cover;
          },
          get origin() {
            return n(I).origin;
          },
          get prints() {
            return n(I).prints;
          },
          get name() {
            return n(I).name;
          },
          get still() {
            return n(I).still;
          },
          get fixing() {
            return n(Bt);
          },
          onfix: H,
          caption: ct,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(qt);
          },
          get forward() {
            return n(Lt);
          },
          onstep: qe,
          onreveal: Dt,
          onclose: vt
        });
      }
    };
    V(ko, (E) => {
      n(I) && E(Gi);
    });
  }
  var So = p(ko, 2);
  {
    var Xi = (E) => {
      {
        let Z = /* @__PURE__ */ F(() => Ce(n($)));
        gi(E, {
          get x() {
            return n($).x;
          },
          get y() {
            return n($).y;
          },
          get items() {
            return n(Z);
          },
          onclose: he
        });
      }
    };
    V(So, (E) => {
      n($) && E(Xi);
    });
  }
  var Eo = p(So, 2);
  let To;
  var Mo = f(Eo);
  {
    var Vi = (E) => {
      {
        let Z = /* @__PURE__ */ F(() => n(M)?.text), pe = /* @__PURE__ */ F(() => n(M)?.retries.size ? { label: "Try again", run: Je } : null);
        kl(E, {
          error: !0,
          get text() {
            return n(Z);
          },
          get action() {
            return n(pe);
          },
          onclose: () => b(M, null)
        });
      }
    };
    V(Mo, (E) => {
      n(M) && E(Vi);
    });
  }
  var Ji = p(Mo, 2);
  {
    var Zi = (E) => {
      var Z = Wn(), pe = Ge(Z);
      Ds(pe, () => n(C), (Ze) => {
        {
          let ht = /* @__PURE__ */ F(() => n(C)?.text), sn = /* @__PURE__ */ F(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          kl(Ze, {
            get text() {
              return n(ht);
            },
            get action() {
              return n(sn);
            },
            onclose: () => b(C, null)
          });
        }
      }), x(E, Z);
    };
    V(Ji, (E) => {
      n(C) && E(Zi);
    });
  }
  D(() => {
    _o = Le(os, 1, "shell", null, _o, { bare: n(a) === "grid" }), To = Le(Eo, 1, "status", null, To, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(I) || n(we) && !n(Y))
    });
  }), x(e, po), mt();
}
St(["click"]);
Vd();
oo();
Tu(location.pathname === "/add" ? Xf : Yg, { target: document.getElementById("app") });
