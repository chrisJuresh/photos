var Ha = Array.isArray, Ui = Array.prototype.indexOf, Jr = Array.prototype.includes, ca = Array.from, Yi = Object.defineProperty, fr = Object.getOwnPropertyDescriptor, Gi = Object.getOwnPropertyDescriptors, Vi = Object.prototype, Xi = Array.prototype, Bs = Object.getPrototypeOf, as = Object.isExtensible;
const Yr = () => {
};
function Ji(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Hs() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function vr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const wt = 2, pr = 4, ua = 8, qs = 1 << 24, tn = 16, Xt = 32, Sn = 64, Ta = 128, Vt = 512, ht = 1024, pt = 2048, an = 4096, Rt = 8192, Dt = 16384, yr = 32768, Ma = 1 << 25, Zn = 65536, Zr = 1 << 17, Zi = 1 << 18, kr = 1 << 19, Qi = 1 << 20, un = 1 << 25, Qn = 65536, Qr = 1 << 21, hr = 1 << 22, Ln = 1 << 23, Gn = Symbol("$state"), $i = Symbol("legacy props"), el = Symbol(""), Ks = Symbol("attributes"), Aa = Symbol("class"), Ra = Symbol("style"), Pa = Symbol("text"), Gr = Symbol("form reset"), Or = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), tl = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function nl(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function rl() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function al(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function sl(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function il() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ll(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ol() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function cl(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ul() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function dl() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function fl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function vl() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const hl = 1, pl = 2, Ws = 4, gl = 8, _l = 16, bl = 1, ml = 4, wl = 8, yl = 16, kl = 1, xl = 2, vt = Symbol("uninitialized"), Sl = "http://www.w3.org/1999/xhtml";
function El() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Tl() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ml() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Us(e) {
  return e === this.v;
}
function Al(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ys(e) {
  return !Al(e, this.v);
}
let Et = null;
function gr(e) {
  Et = e;
}
function lt(e, t = !1, r) {
  Et = {
    p: Et,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ze
    ),
    l: null
  };
}
function ot(e) {
  var t = (
    /** @type {ComponentContext} */
    Et
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      di(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, Et = t.p, e ?? /** @type {T} */
  {};
}
function Gs() {
  return !0;
}
let Wn = [];
function Vs() {
  var e = Wn;
  Wn = [], Ji(e);
}
function dn(e) {
  if (Wn.length === 0 && !jr) {
    var t = Wn;
    queueMicrotask(() => {
      t === Wn && Vs();
    });
  }
  Wn.push(e);
}
function Rl() {
  for (; Wn.length > 0; )
    Vs();
}
function Xs(e) {
  var t = ze;
  if (t === null)
    return Le.f |= Ln, e;
  if ((t.f & yr) === 0 && (t.f & pr) === 0)
    throw e;
  zn(e, t);
}
function zn(e, t) {
  if (!(t !== null && (t.f & Dt) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ta) !== 0) {
        if ((t.f & yr) === 0)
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
const Pl = -7169;
function it(e, t) {
  e.f = e.f & Pl | t;
}
function qa(e) {
  (e.f & Vt) !== 0 || e.deps === null ? it(e, ht) : it(e, an);
}
function Js(e) {
  if (e !== null)
    for (const t of e)
      (t.f & wt) === 0 || (t.f & Qn) === 0 || (t.f ^= Qn, Js(
        /** @type {Derived} */
        t.deps
      ));
}
function Zs(e, t, r) {
  (e.f & pt) !== 0 ? t.add(e) : (e.f & an) !== 0 && r.add(e), Js(e.deps), it(e, ht);
}
let qr = !1;
function jl(e) {
  var t = qr;
  try {
    return qr = !1, [e(), qr];
  } finally {
    qr = t;
  }
}
function Cl(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, dn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let ss = !1;
function Nl() {
  ss || (ss = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Gr]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function zl(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ir(() => {
    for (var i of t)
      e.removeEventListener(i, r);
  });
}
function Fn(e) {
  var t = Le, r = ze;
  Jt(null), pn(null);
  try {
    return e();
  } finally {
    Jt(t), pn(r);
  }
}
function Ol(e, t, r, a = r) {
  e.addEventListener(t, () => Fn(r));
  const s = (
    /** @type {any} */
    e[Gr]
  );
  s ? e[Gr] = () => {
    s(), a(!0);
  } : e[Gr] = () => a(!0), Nl();
}
function Ll(e) {
  let t = 0, r = $n(0), a;
  return () => {
    Ya() && (n(r), da(() => (t === 0 && (a = Gt(() => e(() => Cr(r)))), t += 1, () => {
      dn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Cr(r));
      });
    })));
  };
}
var Il = Zn | kr;
function Fl(e, t, r, a) {
  new Dl(e, t, r, a);
}
class Dl {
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
  #i = null;
  /** @type {Effect | null} */
  #n = null;
  /** @type {Effect | null} */
  #o = null;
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
  #b = Ll(() => (this.#d = $n(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (i) => {
      var l = (
        /** @type {Effect} */
        ze
      );
      l.b = this, l.f |= Ta, a(i);
    }, this.parent = /** @type {Effect} */
    ze.b, this.transform_error = s ?? this.parent?.transform_error ?? ((i) => i), this.#a = Dr(() => {
      this.#v();
    }, Il);
  }
  #_() {
    try {
      this.#i = Yt(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(t);
    dn(s), r && (this.#o = Yt(() => {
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
        Ml();
        return;
      }
      r = !0, a && vl(), this.#o !== null && Xn(this.#o, () => {
        this.#o = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        zn(l, this.#a && this.#a.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Yt(() => t(this.#e)), dn(() => {
      var r = this.#s = document.createDocumentFragment(), a = xn();
      r.append(a), this.#i = this.#h(() => Yt(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Xn(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ne
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#i = Yt(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Va(this.#i, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Yt(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ne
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
    Zs(t, this.#f, this.#g);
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
    var r = ze, a = Le, s = Et;
    pn(this.#a), Jt(this.#a), gr(this.#a.ctx);
    try {
      return In.ensure(), t();
    } catch (i) {
      return Xs(i), null;
    } finally {
      pn(r), Jt(a), gr(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Xn(this.#n, () => {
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
    this.#x(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, dn(() => {
      this.#u = !1, this.#d && _r(this.#d, this.#p);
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
    Ne?.is_fork ? (this.#i && Ne.skip_effect(this.#i), this.#n && Ne.skip_effect(this.#n), this.#o && Ne.skip_effect(this.#o), Ne.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#i && (Lt(this.#i), this.#i = null), this.#n && (Lt(this.#n), this.#n = null), this.#o && (Lt(this.#o), this.#o = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: i, invoke_onerror: l } = this.#m(s);
      l(), r && (this.#o = this.#h(() => {
        try {
          return Yt(() => {
            var u = (
              /** @type {Effect} */
              ze
            );
            u.b = this, u.f |= Ta, r(
              this.#e,
              () => s,
              () => i
            );
          });
        } catch (u) {
          return zn(
            u,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    dn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (i) {
        zn(i, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (i) => zn(i, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Bl(e, t, r, a) {
  const s = Nr;
  var i = e.filter((h) => !h.settled), l = t.map(s);
  if (r.length === 0 && i.length === 0) {
    a(l);
    return;
  }
  var u = (
    /** @type {Effect} */
    ze
  ), o = Hl(), f = i.length === 1 ? i[0].promise : i.length > 1 ? Promise.all(i.map((h) => h.promise)) : null;
  function v(h) {
    if ((u.f & Dt) === 0) {
      o();
      try {
        a([...l, ...h]);
      } catch (w) {
        zn(w, u);
      }
      $r();
    }
  }
  var m = Qs();
  if (r.length === 0) {
    f.then(() => v([])).finally(m);
    return;
  }
  function g() {
    Promise.all(r.map((h) => /* @__PURE__ */ ql(h))).then(v).catch((h) => zn(h, u)).finally(m);
  }
  f ? f.then(() => {
    o(), g(), $r();
  }) : g();
}
function Hl() {
  var e = (
    /** @type {Effect} */
    ze
  ), t = Le, r = Et, a = (
    /** @type {Batch} */
    Ne
  );
  return function(i = !0) {
    pn(e), Jt(t), gr(r), i && (e.f & Dt) === 0 && (a?.activate(), a?.apply());
  };
}
function $r(e = !0) {
  pn(null), Jt(null), gr(null), e && Ne?.deactivate();
}
function Qs() {
  var e = (
    /** @type {Effect} */
    ze
  ), t = e.b, r = (
    /** @type {Batch} */
    Ne
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Nr(e) {
  var t = wt | pt;
  return ze !== null && (ze.f |= kr), {
    ctx: Et,
    deps: null,
    effects: null,
    equals: Us,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      vt
    ),
    wv: 0,
    parent: ze,
    ac: null
  };
}
const Tr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ql(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ze
  );
  a === null && rl();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), i = $n(
    /** @type {V} */
    vt
  ), l = !Le, u = /* @__PURE__ */ new Set();
  return ao(() => {
    var o = (
      /** @type {Effect} */
      ze
    ), f = Hs();
    s = f.promise;
    try {
      Promise.resolve(e()).then(f.resolve, (h) => {
        h !== Or && f.reject(h);
      }).finally($r);
    } catch (h) {
      f.reject(h), $r();
    }
    var v = (
      /** @type {Batch} */
      Ne
    );
    if (l) {
      if ((o.f & yr) !== 0)
        var m = Qs();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        v.async_deriveds.get(o)?.reject(Tr);
      else
        for (const h of u.values())
          h.reject(Tr);
      u.add(f), v.async_deriveds.set(o, f);
    }
    const g = (h, w = void 0) => {
      m?.(), u.delete(f), w !== Tr && (v.activate(), w ? (i.f |= Ln, _r(i, w)) : ((i.f & Ln) !== 0 && (i.f ^= Ln), _r(i, h)), v.deactivate());
    };
    f.promise.then(g, (h) => g(null, h || "unknown"));
  }), Ir(() => {
    for (const o of u)
      o.reject(Tr);
  }), new Promise((o) => {
    function f(v) {
      function m() {
        v === s ? o(i) : f(s);
      }
      v.then(m, m);
    }
    f(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(e) {
  const t = /* @__PURE__ */ Nr(e);
  return gi(t), t;
}
// @__NO_SIDE_EFFECTS__
function $s(e) {
  const t = /* @__PURE__ */ Nr(e);
  return t.equals = Ys, t;
}
function Kl(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Lt(
        /** @type {Effect} */
        t[r]
      );
  }
}
function Ka(e) {
  var t, r = ze, a = e.parent;
  if (!En && a !== null && e.v !== vt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Dt | Rt)) !== 0)
    return El(), e.v;
  pn(a);
  try {
    e.f &= ~Qn, Kl(e), t = wi(e);
  } finally {
    pn(r);
  }
  return t;
}
function ei(e) {
  var t = Ka(e);
  if (!e.equals(t) && (e.wv = bi(), (!Ne?.is_fork || e.deps === null) && (Ne !== null ? (Ne.capture(e, t, !0), ja?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    it(e, ht);
    return;
  }
  En || (nn !== null ? (Ya() || Ne?.is_fork) && nn.set(e, t) : qa(e));
}
function Wl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Fn(() => {
        t.ac.abort(Or), t.ac = null;
      }), t.fn !== null && (t.teardown = Yr), zr(t, 0), Ga(t));
}
function ti(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && br(t);
}
let pa = null, sr = null, Ne = null, ja = null, nn = null, Ca = null, jr = !1, ga = !1, dr = null, Vr = null;
var is = 0;
let Ul = 1;
class In {
  id = Ul++;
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
  #i = 0;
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
  #o = null;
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
    sr === null ? pa = sr = this : (sr.#t = this, this.#r = sr), sr = this;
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
        it(s, pt), r(s);
      for (s of a.m)
        it(s, an), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, is++ > 1e3 && (this.#h(), Gl());
    for (const o of this.#c)
      this.#u.delete(o), it(o, pt), this.schedule(o);
    for (const o of this.#u)
      it(o, an), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = dr = [], a = [], s = Vr = [];
    for (const o of t)
      try {
        this.#y(o, r, a);
      } catch (f) {
        throw ai(o), this.#b() || this.discard(), f;
      }
    if (Ne = null, s.length > 0) {
      var i = In.ensure();
      for (const o of s)
        i.schedule(o);
    }
    if (dr = null, Vr = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [o, f] of this.#f)
        ri(o, f);
      s.length > 0 && /** @type {unknown} */
      Ne.#_();
      return;
    }
    const l = this.#m();
    if (l) {
      this.#v(a), this.#v(r), l.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const o of this.#l) o(this);
    this.#l.clear(), ja = this, ls(a), ls(r), ja = null, this.#o?.resolve();
    var u = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ne
    );
    if (this.#i === 0 && (this.#s.length === 0 || u !== null) && this.#h(), this.#s.length > 0)
      if (u !== null) {
        const o = u;
        o.#s.push(...this.#s.filter((f) => !o.#s.includes(f)));
      } else
        u = this;
    u !== null && u.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= ht;
    for (var s = t.first; s !== null; ) {
      var i = s.f, l = (i & (Xt | Sn)) !== 0, u = l && (i & ht) !== 0, o = u || (i & Rt) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        l ? s.f ^= ht : (i & pr) !== 0 ? r.push(s) : Br(s) && ((i & tn) !== 0 && this.#u.add(s), br(s));
        var f = s.first;
        if (f !== null) {
          s = f;
          continue;
        }
      }
      for (; s !== null; ) {
        var v = s.next;
        if (v !== null) {
          s = v;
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
  #k(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const i = this.async_deriveds.get(a);
      i && s.promise.then(i.resolve).catch(i.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & wt) !== 0 && (a.f & (pt | an)) === 0))
        for (const u of s) {
          var i = u.f;
          if ((i & wt) !== 0)
            r(
              /** @type {Derived} */
              u
            );
          else {
            var l = (
              /** @type {Effect} */
              u
            );
            i & (hr | tn) && !this.async_deriveds.has(l) && (this.#u.delete(l), it(l, pt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), Ne = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Zs(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== vt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Ln) === 0 && (this.current.set(t, [r, a]), nn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    Ne = this;
  }
  deactivate() {
    Ne = null, nn = null;
  }
  flush() {
    try {
      ga = !0, Ne = this, this.#_();
    } finally {
      is = 0, Ca = null, dr = null, Vr = null, ga = !1, Ne = null, nn = null, Vn.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Tr);
    this.#h(), this.#o?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let m = pa; m !== null; m = m.#t) {
      var t = m.id < this.id, r = [];
      for (const [g, [h, w]] of this.current) {
        if (m.current.has(g)) {
          var a = (
            /** @type {[any, boolean]} */
            m.current.get(g)[0]
          );
          if (t && h !== a)
            m.current.set(g, [h, w]);
          else
            continue;
        }
        r.push(g);
      }
      if (t)
        for (const [g, h] of this.async_deriveds) {
          const w = m.async_deriveds.get(g);
          w && h.promise.then(w.resolve).catch(w.reject);
        }
      var s = [...m.current.keys()].filter(
        (g) => !/** @type {[any, boolean]} */
        m.current.get(g)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var i = s.filter((g) => !this.current.has(g));
        if (i.length === 0)
          t && m.discard();
        else if (r.length > 0) {
          if (t)
            for (const g of this.#g)
              m.unskip_effect(g, (h) => {
                (h.f & (tn | hr)) !== 0 ? m.schedule(h) : m.#v([h]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
          for (var o of r)
            ni(o, i, l, u);
          u = /* @__PURE__ */ new Map();
          var f = [...m.current].filter(([g, h]) => {
            const w = this.current.get(g);
            return w ? w[0] !== h[0] || w[1] !== h[1] : !0;
          }).map(([g]) => g);
          if (f.length > 0)
            for (const g of this.#p)
              (g.f & (Dt | Rt | Zr)) === 0 && Wa(g, f, u) && ((g.f & (hr | tn)) !== 0 ? (it(g, pt), m.schedule(g)) : m.#c.add(g));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var v of m.#s)
              m.#y(v, [], []);
            m.#s = [];
          }
          m.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, r) {
    if (this.#i += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#i -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, dn(() => {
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
    return (this.#o ??= Hs()).promise;
  }
  static ensure() {
    if (Ne === null) {
      const t = Ne = new In();
      !ga && !jr && dn(() => {
        t.#e || t.flush();
      });
    }
    return Ne;
  }
  apply() {
    {
      nn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ca = t, t.b?.is_pending && (t.f & (pr | ua | qs)) !== 0 && (t.f & yr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (dr !== null && r === ze && (Le === null || (Le.f & wt) === 0))
        return;
      if ((a & (Sn | Xt)) !== 0) {
        if ((a & ht) === 0)
          return;
        r.f ^= ht;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? pa = r : t.#t = r, r === null ? sr = t : r.#r = t, this.linked = !1;
    }
  }
}
function Yl(e) {
  var t = jr;
  jr = !0;
  try {
    for (var r; ; ) {
      if (Rl(), Ne === null)
        return (
          /** @type {T} */
          r
        );
      Ne.flush();
    }
  } finally {
    jr = t;
  }
}
function Gl() {
  try {
    ol();
  } catch (e) {
    zn(e, Ca);
  }
}
let wn = null;
function ls(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Dt | Rt)) === 0 && Br(a) && (wn = /* @__PURE__ */ new Set(), br(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && vi(a), wn?.size > 0)) {
        Vn.clear();
        for (const s of wn) {
          if ((s.f & (Dt | Rt)) !== 0) continue;
          const i = [s];
          let l = s.parent;
          for (; l !== null; )
            wn.has(l) && (wn.delete(l), i.push(l)), l = l.parent;
          for (let u = i.length - 1; u >= 0; u--) {
            const o = i[u];
            (o.f & (Dt | Rt)) === 0 && br(o);
          }
        }
        wn.clear();
      }
    }
    wn = null;
  }
}
function ni(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const i = s.f;
      (i & wt) !== 0 ? ni(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (i & (hr | tn)) !== 0 && (i & pt) === 0 && Wa(s, t, a) && (it(s, pt), Ua(
        /** @type {Effect} */
        s
      ));
    }
}
function Wa(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Jr.call(t, s))
        return !0;
      if ((s.f & wt) !== 0 && Wa(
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
function Ua(e) {
  Ne.schedule(e);
}
function ri(e, t) {
  if (!((e.f & Xt) !== 0 && (e.f & ht) !== 0)) {
    (e.f & pt) !== 0 ? t.d.push(e) : (e.f & an) !== 0 && t.m.push(e), it(e, ht);
    for (var r = e.first; r !== null; )
      ri(r, t), r = r.next;
  }
}
function ai(e) {
  it(e, ht);
  for (var t = e.first; t !== null; )
    ai(t), t = t.next;
}
let ea = /* @__PURE__ */ new Set();
const Vn = /* @__PURE__ */ new Map();
let si = !1;
function $n(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Us,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function $(e, t) {
  const r = $n(e);
  return gi(r), r;
}
// @__NO_SIDE_EFFECTS__
function Vl(e, t = !1, r = !0) {
  const a = $n(e);
  return t || (a.equals = Ys), a;
}
function y(e, t, r = !1) {
  Le !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!rn || (Le.f & Zr) !== 0) && Gs() && (Le.f & (wt | tn | hr | Zr)) !== 0 && (hn === null || !hn.has(e)) && fl();
  let a = r ? Ue(t) : t;
  return _r(e, a, Vr);
}
function _r(e, t, r = null) {
  if (!e.equals(t)) {
    Vn.set(e, En ? t : e.v);
    var a = In.ensure();
    if (a.capture(e, t), (e.f & wt) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & pt) !== 0 && Ka(s), nn === null && qa(s);
    }
    e.wv = bi(), ii(e, pt, r), ze !== null && (ze.f & ht) !== 0 && (ze.f & (Xt | Sn)) === 0 && (Wt === null ? lo([e]) : Wt.push(e)), !a.is_fork && ea.size > 0 && !si && Xl();
  }
  return t;
}
function Xl() {
  si = !1;
  for (const e of ea) {
    (e.f & ht) !== 0 && it(e, an);
    let t;
    try {
      t = Br(e);
    } catch {
      t = !0;
    }
    t && br(e);
  }
  ea.clear();
}
function Jl(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function Cr(e) {
  y(e, e.v + 1);
}
function ii(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, i = 0; i < s; i++) {
      var l = a[i], u = l.f, o = (u & pt) === 0;
      if (o && it(l, t), (u & Zr) !== 0)
        ea.add(
          /** @type {Effect} */
          l
        );
      else if ((u & wt) !== 0) {
        var f = (
          /** @type {Derived} */
          l
        );
        nn?.delete(f), (u & Qn) === 0 && (u & Vt && (ze === null || (ze.f & Qr) === 0) && (l.f |= Qn), ii(f, an, r));
      } else if (o) {
        var v = (
          /** @type {Effect} */
          l
        );
        (u & tn) !== 0 && wn !== null && wn.add(v), r !== null ? r.push(v) : Ua(v);
      }
    }
}
function Ue(e) {
  if (typeof e != "object" || e === null || Gn in e)
    return e;
  const t = Bs(e);
  if (t !== Vi && t !== Xi)
    return e;
  var r = /* @__PURE__ */ new Map(), a = Ha(e), s = /* @__PURE__ */ $(0), i = Jn, l = (u) => {
    if (Jn === i)
      return u();
    var o = Le, f = Jn;
    Jt(null), us(i);
    var v = u();
    return Jt(o), us(f), v;
  };
  return a && r.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(u, o, f) {
        (!("value" in f) || f.configurable === !1 || f.enumerable === !1 || f.writable === !1) && ul();
        var v = r.get(o);
        return v === void 0 ? l(() => {
          var m = /* @__PURE__ */ $(f.value);
          return r.set(o, m), m;
        }) : y(v, f.value, !0), !0;
      },
      deleteProperty(u, o) {
        var f = r.get(o);
        if (f === void 0) {
          if (o in u) {
            const v = l(() => /* @__PURE__ */ $(vt));
            r.set(o, v), Cr(s);
          }
        } else
          y(f, vt), Cr(s);
        return !0;
      },
      get(u, o, f) {
        if (o === Gn)
          return e;
        var v = r.get(o), m = o in u;
        if (v === void 0 && (!m || fr(u, o)?.writable) && (v = l(() => {
          var h = Ue(m ? u[o] : vt), w = /* @__PURE__ */ $(h);
          return w;
        }), r.set(o, v)), v !== void 0) {
          var g = n(v);
          return g === vt ? void 0 : g;
        }
        return Reflect.get(u, o, f);
      },
      getOwnPropertyDescriptor(u, o) {
        var f = Reflect.getOwnPropertyDescriptor(u, o);
        if (f && "value" in f) {
          var v = r.get(o);
          v && (f.value = n(v));
        } else if (f === void 0) {
          var m = r.get(o), g = m?.v;
          if (m !== void 0 && g !== vt)
            return {
              enumerable: !0,
              configurable: !0,
              value: g,
              writable: !0
            };
        }
        return f;
      },
      has(u, o) {
        if (o === Gn)
          return !0;
        var f = r.get(o), v = f !== void 0 && f.v !== vt || Reflect.has(u, o);
        if (f !== void 0 || ze !== null && (!v || fr(u, o)?.writable)) {
          f === void 0 && (f = l(() => {
            var g = v ? Ue(u[o]) : vt, h = /* @__PURE__ */ $(g);
            return h;
          }), r.set(o, f));
          var m = n(f);
          if (m === vt)
            return !1;
        }
        return v;
      },
      set(u, o, f, v) {
        var m = r.get(o), g = o in u;
        if (a && o === "length")
          for (var h = f; h < /** @type {Source<number>} */
          m.v; h += 1) {
            var w = r.get(h + "");
            w !== void 0 ? y(w, vt) : h in u && (w = l(() => /* @__PURE__ */ $(vt)), r.set(h + "", w));
          }
        if (m === void 0)
          (!g || fr(u, o)?.writable) && (m = l(() => /* @__PURE__ */ $(void 0)), y(m, Ue(f)), r.set(o, m));
        else {
          g = m.v !== vt;
          var b = l(() => Ue(f));
          y(m, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(u, o);
        if (p?.set && p.set.call(v, f), !g) {
          if (a && typeof o == "string") {
            var _ = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(o);
            Number.isInteger(S) && S >= _.v && y(_, S + 1);
          }
          Cr(s);
        }
        return !0;
      },
      ownKeys(u) {
        n(s);
        var o = Reflect.ownKeys(u).filter((m) => {
          var g = r.get(m);
          return g === void 0 || g.v !== vt;
        });
        for (var [f, v] of r)
          v.v !== vt && !(f in u) && o.push(f);
        return o;
      },
      setPrototypeOf() {
        dl();
      }
    }
  );
}
function os(e) {
  try {
    if (e !== null && typeof e == "object" && Gn in e)
      return e[Gn];
  } catch {
  }
  return e;
}
function Zl(e, t) {
  return Object.is(os(e), os(t));
}
var kn, li, oi, ci;
function Ql() {
  if (kn === void 0) {
    kn = window, li = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    oi = fr(t, "firstChild").get, ci = fr(t, "nextSibling").get, as(e) && (e[Aa] = void 0, e[Ks] = null, e[Ra] = void 0, e.__e = void 0), as(r) && (r[Pa] = void 0);
  }
}
function xn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function ta(e) {
  return (
    /** @type {TemplateNode | null} */
    oi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Lr(e) {
  return (
    /** @type {TemplateNode | null} */
    ci.call(e)
  );
}
function c(e, t) {
  return /* @__PURE__ */ ta(e);
}
function Be(e, t = !1) {
  {
    var r = /* @__PURE__ */ ta(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Lr(r) : r;
  }
}
function d(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Lr(a);
  return a;
}
function $l(e) {
  e.textContent = "";
}
function ui() {
  return !1;
}
function eo(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function to(e) {
  ze === null && (Le === null && ll(), il()), En && sl();
}
function no(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Tn(e, t) {
  var r = ze;
  r !== null && (r.f & Rt) !== 0 && (e |= Rt);
  var a = {
    ctx: Et,
    deps: null,
    nodes: null,
    f: e | pt | Vt,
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
  Ne?.register_created_effect(a);
  var s = a;
  if ((e & pr) !== 0)
    dr !== null ? dr.push(a) : In.ensure().schedule(a);
  else if (t !== null) {
    try {
      br(a);
    } catch (l) {
      throw Lt(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & kr) === 0 && (s = s.first, (e & tn) !== 0 && (e & Zn) !== 0 && s !== null && (s.f |= Zn));
  }
  if (s !== null && (s.parent = r, r !== null && no(s, r), Le !== null && (Le.f & wt) !== 0 && (e & Sn) === 0)) {
    var i = (
      /** @type {Derived} */
      Le
    );
    (i.effects ??= []).push(s);
  }
  return a;
}
function Ya() {
  return Le !== null && !rn;
}
function Ir(e) {
  const t = Tn(ua, null);
  return it(t, ht), t.teardown = e, t;
}
function At(e) {
  to();
  var t = (
    /** @type {Effect} */
    ze.f
  ), r = !Le && (t & Xt) !== 0 && Et !== null && !Et.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Et
    );
    (a.e ??= []).push(e);
  } else
    return di(e);
}
function di(e) {
  return Tn(pr | Qi, e);
}
function ro(e) {
  In.ensure();
  const t = Tn(Sn | kr, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Xn(t, () => {
      Lt(t), a(void 0);
    }) : (Lt(t), a(void 0));
  });
}
function Fr(e) {
  return Tn(pr, e);
}
function ao(e) {
  return Tn(hr | kr, e);
}
function da(e, t = 0) {
  return Tn(ua | t, e);
}
function P(e, t = [], r = [], a = []) {
  Bl(a, t, r, (s) => {
    Tn(ua, () => {
      e(...s.map(n));
    });
  });
}
function Dr(e, t = 0) {
  var r = Tn(tn | t, e);
  return r;
}
function Yt(e) {
  return Tn(Xt | kr, e);
}
function fi(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = En, a = Le;
    cs(!0), Jt(null);
    try {
      t.call(null);
    } finally {
      cs(r), Jt(a);
    }
  }
}
function Ga(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Fn(() => {
      s.abort(Or);
    });
    var a = r.next;
    (r.f & Sn) !== 0 ? r.parent = null : Lt(r, t), r = a;
  }
}
function so(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Xt) === 0 && Lt(t), t = r;
  }
}
function Lt(e, t = !0) {
  var r = !1;
  (t || (e.f & Zi) !== 0) && e.nodes !== null && e.nodes.end !== null && (io(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ma, Ga(e, t && !r), zr(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const i of a)
      i.stop();
  fi(e), e.f ^= Ma, e.f |= Dt;
  var s = e.parent;
  s !== null && s.first !== null && vi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function io(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Lr(e);
    e.remove(), e = r;
  }
}
function vi(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Xn(e, t, r = !0) {
  var a = [];
  hi(e, a, !0);
  var s = () => {
    r && Lt(e), t && t();
  }, i = a.length;
  if (i > 0) {
    var l = () => --i || s();
    for (var u of a)
      u.out(l);
  } else
    s();
}
function hi(e, t, r) {
  if ((e.f & Rt) === 0) {
    e.f ^= Rt;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const u of a)
        (u.is_global || r) && t.push(u);
    for (var s = e.first; s !== null; ) {
      var i = s.next;
      if ((s.f & Sn) === 0) {
        var l = (s.f & Zn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Xt) !== 0 && (e.f & tn) !== 0;
        hi(s, t, l ? r : !1);
      }
      s = i;
    }
  }
}
function na(e) {
  pi(e, !0);
}
function pi(e, t) {
  if ((e.f & Rt) !== 0) {
    e.f ^= Rt, (e.f & ht) === 0 && (it(e, pt), In.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Zn) !== 0 || (r.f & Xt) !== 0;
      pi(r, s ? t : !1), r = a;
    }
    var i = e.nodes && e.nodes.t;
    if (i !== null)
      for (const l of i)
        (l.is_global || t) && l.in();
  }
}
function Va(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Lr(r);
      t.append(r), r = s;
    }
}
let Xr = !1, En = !1;
function cs(e) {
  En = e;
}
let Le = null, rn = !1;
function Jt(e) {
  Le = e;
}
let ze = null;
function pn(e) {
  ze = e;
}
let hn = null;
function gi(e) {
  Le !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let zt = null, Ft = 0, Wt = null;
function lo(e) {
  Wt = e;
}
let _i = 1, Un = 0, Jn = Un;
function us(e) {
  Jn = e;
}
function bi() {
  return ++_i;
}
function Br(e) {
  var t = e.f;
  if ((t & pt) !== 0)
    return !0;
  if (t & wt && (e.f &= ~Qn), (t & an) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var i = r[s];
      if (Br(
        /** @type {Derived} */
        i
      ) && ei(
        /** @type {Derived} */
        i
      ), i.wv > e.wv)
        return !0;
    }
    (t & Vt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    nn === null && it(e, ht);
  }
  return !1;
}
function mi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var i = a[s];
      (i.f & wt) !== 0 ? mi(
        /** @type {Derived} */
        i,
        t,
        !1
      ) : t === i && (r ? it(i, pt) : (i.f & ht) !== 0 && it(i, an), Ua(
        /** @type {Effect} */
        i
      ));
    }
}
function wi(e) {
  var t = zt, r = Ft, a = Wt, s = Le, i = hn, l = Et, u = rn, o = Jn, f = e.f;
  zt = /** @type {null | Value[]} */
  null, Ft = 0, Wt = null, Le = (f & (Xt | Sn)) === 0 ? e : null, hn = null, gr(e.ctx), rn = !1, Jn = ++Un, e.ac !== null && (Fn(() => {
    e.ac.abort(Or);
  }), e.ac = null);
  try {
    e.f |= Qr;
    var v = (
      /** @type {Function} */
      e.fn
    ), m = v();
    e.f |= yr;
    var g = e.deps, h = Ne?.is_fork;
    if (zt !== null) {
      var w;
      if (h || zr(e, Ft), g !== null && Ft > 0)
        for (g.length = Ft + zt.length, w = 0; w < zt.length; w++)
          g[Ft + w] = zt[w];
      else
        e.deps = g = zt;
      if (Ya() && (e.f & Vt) !== 0)
        for (w = Ft; w < g.length; w++)
          (g[w].reactions ??= []).push(e);
    } else !h && g !== null && Ft < g.length && (zr(e, Ft), g.length = Ft);
    if (Gs() && Wt !== null && !rn && g !== null && (e.f & (wt | an | pt)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Wt.length; w++)
        mi(
          Wt[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Un++, s.deps !== null)
        for (let b = 0; b < r; b += 1)
          s.deps[b].rv = Un;
      if (t !== null)
        for (const b of t)
          b.rv = Un;
      Wt !== null && (a === null ? a = Wt : a.push(.../** @type {Source[]} */
      Wt));
    }
    return (e.f & Ln) !== 0 && (e.f ^= Ln), m;
  } catch (b) {
    return Xs(b);
  } finally {
    e.f ^= Qr, zt = t, Ft = r, Wt = a, Le = s, hn = i, gr(l), rn = u, Jn = o;
  }
}
function oo(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Ui.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & wt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (zt === null || !Jr.call(zt, t))) {
    var i = (
      /** @type {Derived} */
      t
    );
    (i.f & Vt) !== 0 && (i.f ^= Vt, i.f &= ~Qn), i.v !== vt && qa(i), i.ac !== null && Fn(() => {
      i.ac.abort(Or), i.ac = null, it(i, pt);
    }), Wl(i), zr(i, 0);
  }
}
function zr(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      oo(e, r[a]);
}
function br(e) {
  var t = e.f;
  if ((t & Dt) === 0) {
    it(e, ht);
    var r = ze, a = Xr;
    ze = e, Xr = (t & (Xt | Sn)) === 0;
    try {
      (t & (tn | qs)) !== 0 ? so(e) : Ga(e), fi(e);
      var s = wi(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = _i;
      var i;
    } finally {
      Xr = a, ze = r;
    }
  }
}
async function Xa() {
  await Promise.resolve(), Yl();
}
function n(e) {
  var t = e.f, r = (t & wt) !== 0;
  if (Le !== null && !rn) {
    var a = ze !== null && (ze.f & Dt) !== 0;
    if (!a && (hn === null || !hn.has(e))) {
      var s = Le.deps;
      if ((Le.f & Qr) !== 0)
        e.rv < Un && (e.rv = Un, zt === null && s !== null && s[Ft] === e ? Ft++ : zt === null ? zt = [e] : zt.push(e));
      else {
        Le.deps ??= [], Jr.call(Le.deps, e) || Le.deps.push(e);
        var i = e.reactions;
        i === null ? e.reactions = [Le] : Jr.call(i, Le) || i.push(Le);
      }
    }
  }
  if (En && Vn.has(e))
    return Vn.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (En) {
      var u = l.v;
      return ((l.f & ht) === 0 && l.reactions !== null || ki(l)) && (u = Ka(l)), Vn.set(l, u), u;
    }
    var o = (l.f & Vt) === 0 && !rn && Le !== null && (Xr || (Le.f & Vt) !== 0), f = (l.f & yr) === 0;
    Br(l) && (o && (l.f |= Vt), ei(l)), o && !f && (ti(l), yi(l));
  }
  if (nn?.has(e))
    return nn.get(e);
  if ((e.f & Ln) !== 0)
    throw e.v;
  return e.v;
}
function yi(e) {
  if (e.f |= Vt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & wt) !== 0 && (t.f & Vt) === 0 && (ti(
        /** @type {Derived} */
        t
      ), yi(
        /** @type {Derived} */
        t
      ));
}
function ki(e) {
  if (e.v === vt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Vn.has(t) || (t.f & wt) !== 0 && ki(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Gt(e) {
  var t = rn;
  try {
    return rn = !0, e();
  } finally {
    rn = t;
  }
}
const co = ["touchstart", "touchmove"];
function uo(e) {
  return co.includes(e);
}
const Mr = Symbol("events"), xi = /* @__PURE__ */ new Set(), Na = /* @__PURE__ */ new Set();
function fo(e, t, r, a = {}) {
  function s(i) {
    if (a.capture || za.call(t, i), !i.cancelBubble)
      return Fn(() => r?.call(this, i));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? dn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function fn(e, t, r, a, s) {
  var i = { capture: a, passive: s }, l = fo(e, t, r, i);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ir(() => {
    t.removeEventListener(e, l, i);
  });
}
function te(e, t, r) {
  (t[Mr] ??= {})[e] = r;
}
function gt(e) {
  for (var t = 0; t < e.length; t++)
    xi.add(e[t]);
  for (var r of Na)
    r(e);
}
let ds = null;
function za(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], i = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ds = e;
  var l = 0, u = ds === e && e[Mr];
  if (u) {
    var o = s.indexOf(u);
    if (o !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Mr] = t;
      return;
    }
    var f = s.indexOf(t);
    if (f === -1)
      return;
    o <= f && (l = o);
  }
  if (i = /** @type {Element} */
  s[l] || e.target, i !== t) {
    Yi(e, "currentTarget", {
      configurable: !0,
      get() {
        return i || r;
      }
    });
    var v = Le, m = ze;
    Jt(null), pn(null);
    try {
      for (var g, h = []; i !== null && i !== t; ) {
        try {
          var w = i[Mr]?.[a];
          w != null && (!/** @type {any} */
          i.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === i) && w.call(i, e);
        } catch (b) {
          g ? h.push(b) : g = b;
        }
        if (e.cancelBubble) break;
        l++, i = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (g) {
        for (let b of h)
          queueMicrotask(() => {
            throw b;
          });
        throw g;
      }
    } finally {
      e[Mr] = t, delete e.currentTarget, Jt(v), pn(m);
    }
  }
}
const vo = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function ho(e) {
  return (
    /** @type {string} */
    vo?.createHTML(e) ?? e
  );
}
function po(e) {
  var t = eo("template");
  return t.innerHTML = ho(e.replaceAll("<!>", "<!---->")), t.content;
}
function ra(e, t) {
  var r = (
    /** @type {Effect} */
    ze
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
  var r = (t & kl) !== 0, a = (t & xl) !== 0, s, i = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = po(i ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ta(s)));
    var l = (
      /** @type {TemplateNode} */
      a || li ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ta(l)
      ), o = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      ra(u, o);
    } else
      ra(l, l);
    return l;
  };
}
function On(e = "") {
  {
    var t = xn(e + "");
    return ra(t, t), t;
  }
}
function vn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = xn();
  return e.append(t, r), ra(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
function x(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Pa] ??= e.nodeValue) && (e[Pa] = r, e.nodeValue = `${r}`);
}
function go(e, t) {
  return _o(e, t);
}
const Kr = /* @__PURE__ */ new Map();
function _o(e, { target: t, anchor: r, props: a = {}, events: s, context: i, intro: l = !0, transformError: u }) {
  Ql();
  var o = void 0, f = ro(() => {
    var v = r ?? t.appendChild(xn());
    Fl(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (h) => {
        lt({});
        var w = (
          /** @type {ComponentContext} */
          Et
        );
        i && (w.c = i), s && (a.$$events = s), o = e(h, a) || {}, ot();
      },
      u
    );
    var m = /* @__PURE__ */ new Set(), g = (h) => {
      for (var w = 0; w < h.length; w++) {
        var b = h[w];
        if (!m.has(b)) {
          m.add(b);
          var p = uo(b);
          for (const R of [t, document]) {
            var _ = Kr.get(R);
            _ === void 0 && (_ = /* @__PURE__ */ new Map(), Kr.set(R, _));
            var S = _.get(b);
            S === void 0 ? (R.addEventListener(b, za, { passive: p }), _.set(b, 1)) : _.set(b, S + 1);
          }
        }
      }
    };
    return g(ca(xi)), Na.add(g), () => {
      for (var h of m)
        for (const p of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Kr.get(p)
          ), b = (
            /** @type {number} */
            w.get(h)
          );
          --b == 0 ? (p.removeEventListener(h, za), w.delete(h), w.size === 0 && Kr.delete(p)) : w.set(h, b);
        }
      Na.delete(g), v !== r && v.parentNode?.removeChild(v);
    };
  });
  return bo.set(o, f), o;
}
let bo = /* @__PURE__ */ new WeakMap();
class Ja {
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
  #i = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        na(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (na(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [i, l] of this.#e) {
        if (this.#e.delete(i), i === t)
          break;
        const u = this.#t.get(l);
        u && (Lt(u.effect), this.#t.delete(l));
      }
      for (const [i, l] of this.#r) {
        if (i === r || this.#l.has(i)) continue;
        const u = () => {
          if (Array.from(this.#e.values()).includes(i)) {
            var f = document.createDocumentFragment();
            Va(l, f), f.append(xn()), this.#t.set(i, { effect: l, fragment: f });
          } else
            Lt(l);
          this.#l.delete(i), this.#r.delete(i);
        };
        this.#a || !a ? (this.#l.add(i), Xn(l, u, !1)) : u();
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
      r.includes(a) || (Lt(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      Ne
    ), s = ui();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var i = document.createDocumentFragment(), l = xn();
        i.append(l), this.#t.set(t, {
          effect: Yt(() => r(l)),
          fragment: i
        });
      } else
        this.#r.set(
          t,
          Yt(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [u, o] of this.#r)
        u === t ? a.unskip_effect(o) : a.skip_effect(o);
      for (const [u, o] of this.#t)
        u === t ? a.unskip_effect(o.effect) : a.skip_effect(o.effect);
      a.oncommit(this.#i), a.ondiscard(this.#n);
    } else
      this.#i(a);
  }
}
function W(e, t, r = !1) {
  var a = new Ja(e), s = r ? Zn : 0;
  function i(l, u) {
    a.ensure(l, u);
  }
  Dr(() => {
    var l = !1;
    t((u, o = 0) => {
      l = !0, i(o, u);
    }), l || i(-1, null);
  }, s);
}
const mo = Symbol("NaN");
function wo(e, t, r) {
  var a = new Ja(e);
  Dr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    mo), a.ensure(s, r);
  });
}
function Ot(e, t) {
  return t;
}
function yo(e, t, r) {
  for (var a = [], s = t.length, i, l = t.length, u = 0; u < s; u++) {
    let m = t[u];
    Xn(
      m,
      () => {
        if (i) {
          if (i.pending.delete(m), i.done.add(m), i.pending.size === 0) {
            var g = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Oa(e, ca(i.done)), g.delete(i), g.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var o = a.length === 0 && r !== null;
    if (o) {
      var f = (
        /** @type {Element} */
        r
      ), v = (
        /** @type {Element} */
        f.parentNode
      );
      $l(v), v.append(f), e.items.clear();
    }
    Oa(e, t, !o);
  } else
    i = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(i);
}
function Oa(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const u of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(u).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var i = t[s];
    if (a?.has(i)) {
      i.f |= un;
      const l = document.createDocumentFragment();
      Va(i, l);
    } else
      Lt(t[s], r);
  }
}
var fs;
function He(e, t, r, a, s, i = null) {
  var l = e, u = /* @__PURE__ */ new Map(), o = (t & Ws) !== 0;
  if (o) {
    var f = (
      /** @type {Element} */
      e
    );
    l = f.appendChild(xn());
  }
  var v = null, m = /* @__PURE__ */ $s(() => {
    var R = r();
    return (
      /** @type {V[]} */
      Ha(R) ? R : R == null ? [] : ca(R)
    );
  }), g, h = /* @__PURE__ */ new Map(), w = !0;
  function b(R) {
    (S.effect.f & Dt) === 0 && (S.pending.delete(R), S.fallback = v, ko(S, g, l, t, a), v !== null && (g.length === 0 ? (v.f & un) === 0 ? na(v) : (v.f ^= un, Ar(v, null, l)) : Xn(v, () => {
      v = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var _ = Dr(() => {
    g = /** @type {V[]} */
    n(m);
    for (var R = g.length, L = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      Ne
    ), Q = ui(), Z = 0; Z < R; Z += 1) {
      var ie = g[Z], q = a(ie, Z), U = w ? null : u.get(q);
      U ? (U.v && _r(U.v, ie), U.i && _r(U.i, Z), Q && z.unskip_effect(U.e)) : (U = xo(
        u,
        w ? l : fs ??= xn(),
        ie,
        q,
        Z,
        s,
        t,
        r
      ), w || (U.e.f |= un), u.set(q, U)), L.add(q);
    }
    if (R === 0 && i && !v && (w ? v = Yt(() => i(l)) : (v = Yt(() => i(fs ??= xn())), v.f |= un)), R > L.size && al(), !w)
      if (h.set(z, L), Q) {
        for (const [re, j] of u)
          L.has(re) || z.skip_effect(j.e);
        z.oncommit(b), z.ondiscard(p);
      } else
        b(z);
    n(m);
  }), S = { effect: _, items: u, pending: h, outrogroups: null, fallback: v };
  w = !1;
}
function Sr(e) {
  for (; e !== null && (e.f & Xt) === 0; )
    e = e.next;
  return e;
}
function ko(e, t, r, a, s) {
  var i = (a & gl) !== 0, l = t.length, u = e.items, o = Sr(e.effect.first), f, v = null, m, g = [], h = [], w, b, p, _;
  if (i)
    for (_ = 0; _ < l; _ += 1)
      w = t[_], b = s(w, _), p = /** @type {EachItem} */
      u.get(b).e, (p.f & un) === 0 && (p.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(p));
  for (_ = 0; _ < l; _ += 1) {
    if (w = t[_], b = s(w, _), p = /** @type {EachItem} */
    u.get(b).e, e.outrogroups !== null)
      for (const U of e.outrogroups)
        U.pending.delete(p), U.done.delete(p);
    if ((p.f & Rt) !== 0 && (na(p), i && (p.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & un) !== 0)
      if (p.f ^= un, p === o)
        Ar(p, null, r);
      else {
        var S = v ? v.next : o;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Cn(e, v, p), Cn(e, p, S), Ar(p, S, r), v = p, g = [], h = [], o = Sr(v.next);
        continue;
      }
    if (p !== o) {
      if (f !== void 0 && f.has(p)) {
        if (g.length < h.length) {
          var R = h[0], L;
          v = R.prev;
          var z = g[0], Q = g[g.length - 1];
          for (L = 0; L < g.length; L += 1)
            Ar(g[L], R, r);
          for (L = 0; L < h.length; L += 1)
            f.delete(h[L]);
          Cn(e, z.prev, Q.next), Cn(e, v, z), Cn(e, Q, R), o = R, v = Q, _ -= 1, g = [], h = [];
        } else
          f.delete(p), Ar(p, o, r), Cn(e, p.prev, p.next), Cn(e, p, v === null ? e.effect.first : v.next), Cn(e, v, p), v = p;
        continue;
      }
      for (g = [], h = []; o !== null && o !== p; )
        (f ??= /* @__PURE__ */ new Set()).add(o), h.push(o), o = Sr(o.next);
      if (o === null)
        continue;
    }
    (p.f & un) === 0 && g.push(p), v = p, o = Sr(p.next);
  }
  if (e.outrogroups !== null) {
    for (const U of e.outrogroups)
      U.pending.size === 0 && (Oa(e, ca(U.done)), e.outrogroups?.delete(U));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || f !== void 0) {
    var Z = [];
    if (f !== void 0)
      for (p of f)
        (p.f & Rt) === 0 && Z.push(p);
    for (; o !== null; )
      (o.f & Rt) === 0 && o !== e.fallback && Z.push(o), o = Sr(o.next);
    var ie = Z.length;
    if (ie > 0) {
      var q = (a & Ws) !== 0 && l === 0 ? r : null;
      if (i) {
        for (_ = 0; _ < ie; _ += 1)
          Z[_].nodes?.a?.measure();
        for (_ = 0; _ < ie; _ += 1)
          Z[_].nodes?.a?.fix();
      }
      yo(e, Z, q);
    }
  }
  i && dn(() => {
    if (m !== void 0)
      for (p of m)
        p.nodes?.a?.apply();
  });
}
function xo(e, t, r, a, s, i, l, u) {
  var o = (l & hl) !== 0 ? (l & _l) === 0 ? /* @__PURE__ */ Vl(r, !1, !1) : $n(r) : null, f = (l & pl) !== 0 ? $n(s) : null;
  return {
    v: o,
    i: f,
    e: Yt(() => (i(t, o ?? r, f ?? s, u), () => {
      e.delete(a);
    }))
  };
}
function Ar(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, i = t && (t.f & un) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Lr(a)
      );
      if (i.before(a), a === s)
        return;
      a = l;
    }
}
function Cn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Si(e, t, ...r) {
  var a = new Ja(e);
  Dr(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((i) => s(i, ...r)));
  }, Zn);
}
function on(e, t, r) {
  Fr(() => {
    var a = Gt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Ei(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Ei(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function So() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Ei(e)) && (a && (a += " "), a += t);
  return a;
}
function Eo(e) {
  return typeof e == "object" ? So(e) : e ?? "";
}
const vs = [...` 	
\r\f \v\uFEFF`];
function To(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var i = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var u = l + i;
          (l === 0 || vs.includes(a[l - 1])) && (u === a.length || vs.includes(a[u])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(u + 1) : l = u;
        }
  }
  return a === "" ? null : a;
}
function hs(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var i = e[s];
    i != null && i !== "" && (a += " " + s + ": " + i + r);
  }
  return a;
}
function Mo(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += hs(a)), s && (r += hs(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Ae(e, t, r, a, s, i) {
  var l = (
    /** @type {any} */
    e[Aa]
  );
  if (l !== r || l === void 0) {
    var u = To(r, a, i);
    u == null ? e.removeAttribute("class") : e.className = u, e[Aa] = r;
  } else if (i && s !== i)
    for (var o in i) {
      var f = !!i[o];
      (s == null || f !== !!s[o]) && e.classList.toggle(o, f);
    }
  return i;
}
function _a(e, t = {}, r, a) {
  for (var s in r) {
    var i = r[s];
    t[s] !== i && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, i, a));
  }
}
function bt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ra]
  );
  if (s !== t) {
    var i = Mo(t, a);
    i == null ? e.removeAttribute("style") : e.style.cssText = i, e[Ra] = t;
  } else a && (Array.isArray(a) ? (_a(e, r?.[0], a[0]), _a(e, r?.[1], a[1], "important")) : _a(e, r, a));
  return a;
}
function Rr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Ha(t))
      return Tl();
    for (var a of e.options)
      a.selected = t.includes(ps(a));
    return;
  }
  for (a of e.options) {
    var s = ps(a);
    if (Zl(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Wr(e) {
  var t = new MutationObserver(() => {
    "__value" in e && Rr(e, e.__value);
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
  }), Ir(() => {
    t.disconnect();
  });
}
function ps(e) {
  return "__value" in e ? e.__value : e.value;
}
const Ao = Symbol("is custom element"), Ro = Symbol("is html"), Po = tl ? "progress" : "PROGRESS";
function or(e, t) {
  var r = Za(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Po) || (e.value = t ?? "");
}
function jo(e, t) {
  var r = Za(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ke(e, t, r, a) {
  var s = Za(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[el] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Co(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Za(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ks] ??= {
      [Ao]: e.nodeName.includes("-"),
      [Ro]: e.namespaceURI === Sl
    }
  );
}
var gs = /* @__PURE__ */ new Map();
function Co(e) {
  var t = e.getAttribute("is") || e.nodeName, r = gs.get(t);
  if (r) return r;
  gs.set(t, r = []);
  for (var a, s = e, i = Element.prototype; i !== s; ) {
    a = Gi(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Bs(s);
  }
  return r;
}
function No(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Ol(e, "input", async (s) => {
    var i = s ? e.defaultValue : e.value;
    if (i = ba(e) ? ma(i) : i, r(i), Ne !== null && a.add(Ne), await Xa(), i !== (i = t())) {
      var l = e.selectionStart, u = e.selectionEnd, o = e.value.length;
      if (e.value = i ?? "", u !== null) {
        var f = e.value.length;
        l === u && u === o && f > o ? (e.selectionStart = f, e.selectionEnd = f) : (e.selectionStart = l, e.selectionEnd = Math.min(u, f));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Gt(t) == null && e.value && (r(ba(e) ? ma(e.value) : e.value), Ne !== null && a.add(Ne)), da(() => {
    var s = t();
    if (e === document.activeElement) {
      var i = (
        /** @type {Batch} */
        Ne
      );
      if (a.has(i))
        return;
    }
    ba(e) && s === ma(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ba(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function ma(e) {
  return e === "" ? null : +e;
}
class Qa {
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
          Qa.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var zo = /* @__PURE__ */ new Qa({
  box: "border-box"
});
function aa(e, t, r) {
  var a = zo.observe(e, () => r(e[t]));
  Fr(() => (Gt(() => r(e[t])), a));
}
function wa(e, t) {
  return e === t || e?.[Gn] === t;
}
function mr(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Et.r
  ), i = (
    /** @type {Effect} */
    ze
  );
  return Fr(() => {
    var l, u;
    return da(() => {
      l = u, u = [], Gt(() => {
        wa(r(...u), e) || (t(e, ...u), l && wa(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let o = i;
      for (; o !== s && o.parent !== null && o.parent.f & Ma; )
        o = o.parent;
      const f = () => {
        u && wa(r(...u), e) && t(null, ...u);
      }, v = o.teardown;
      o.teardown = () => {
        f(), v?.();
      };
    };
  }), e;
}
function Oo(e, t, r = t) {
  var a = e === "x", s = () => Fn(() => {
    i = !0, clearTimeout(l), l = setTimeout(u, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var i = !1, l, u = () => {
    i = !1;
  }, o = !0;
  da(() => {
    var f = t();
    o ? o = !1 : !i && f != null && (i = !0, clearTimeout(l), scrollTo(window.scrollX, f), l = setTimeout(u, 100));
  }), Fr(s), Ir(() => {
    removeEventListener("scroll", s);
  });
}
function Ti(e, t) {
  zl(window, ["resize"], () => Fn(() => t(window[e])));
}
function ve(e, t, r, a) {
  var s = !0, i = (r & wl) !== 0, l = (r & yl) !== 0, u = (
    /** @type {V} */
    a
  ), o = !0, f = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), v = () => l && s ? (f ??= /* @__PURE__ */ Nr(
    /** @type {() => V} */
    a
  ), n(f)) : (o && (o = !1, u = l ? Gt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), u);
  let m;
  if (i) {
    var g = Gn in e || $i in e;
    m = fr(e, t)?.set ?? (g && t in e ? (L) => e[t] = L : void 0);
  }
  var h, w = !1;
  i ? [h, w] = jl(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = v(), m && (cl(), m(h)));
  var b;
  if (b = () => {
    var L = (
      /** @type {V} */
      e[t]
    );
    return L === void 0 ? v() : (o = !0, L);
  }, (r & ml) === 0)
    return b;
  if (m) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(L, z) {
        return arguments.length > 0 ? ((!z || p || w) && m(z ? b() : L), L) : b();
      })
    );
  }
  var _ = !1, S = ((r & bl) !== 0 ? Nr : $s)(() => (_ = !1, b()));
  i && n(S);
  var R = (
    /** @type {Effect} */
    ze
  );
  return (
    /** @type {() => V} */
    (function(L, z) {
      if (arguments.length > 0) {
        const Q = z ? n(S) : i ? Ue(L) : L;
        return y(S, Q), _ = !0, u !== void 0 && (u = Q), L;
      }
      return En && _ || (R.f & Dt) !== 0 ? S.v : n(S);
    })
  );
}
function Mn(e) {
  Et === null && nl(), At(() => {
    const t = Gt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Lo = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Lo);
async function bn(e, t) {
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
const _s = 2e3, Ut = {
  status: () => bn(""),
  drives: () => bn("/drives"),
  shots: () => bn("/shots"),
  pick: () => bn("/pick", {}),
  scan: (e) => bn("/scan", e === void 0 ? {} : { source: e }),
  add: () => bn("/add", {}),
  stop: () => bn("/stop", {}),
  drop: () => bn("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += _s)
      await bn("/choose", { [e]: t.slice(r, r + _s) });
  }
}, Mi = (e) => `/api/import/t/${e.s}.webp`, bs = (e) => `/api/import/p/${e.s}.webp`, Io = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, sa = (e) => Io[e.hint];
function La(e) {
  return e ? (/* @__PURE__ */ new Date(`${e}T12:00:00`)).toLocaleDateString(void 0, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }) : "No reliable date";
}
function Fo(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const $t = (e, t, r = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : r}`;
function Do(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const i of s) t.append(a, String(i));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function mn(e, t = {}) {
  const r = await fetch(e + Do(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function ir(e, t) {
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
function ms(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const ft = {
  // --- reads
  photos: (e) => mn("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => mn("/api/facets"),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => mn("/api/triage/counts", { ...ms(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => mn("/api/triage/files"),
  screen: (e, t = {}) => mn("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => mn("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => mn("/api/triage/page", { ...ms(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => mn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => ir("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => ir("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => ir("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => ir("/api/triage/override", { sha256: e, decision: t }),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => ir("/api/reveal", { id: e }),
  revealOrigin: (e) => ir("/api/reveal", { origin: e }),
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
  rebuildStatus: () => mn("/api/triage/rebuild")
};
function Bo() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, i = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: i });
  };
}
function Ho(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const ws = ["B", "KB", "MB", "GB", "TB"];
function kt(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < ws.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ws[r]}`;
}
function De(e) {
  return (Number(e) || 0).toLocaleString();
}
var lr = /* @__PURE__ */ T('<li class="svelte-7wjaef"> </li>'), qo = /* @__PURE__ */ T(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Ko = /* @__PURE__ */ T(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Wo = /* @__PURE__ */ T('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Uo = /* @__PURE__ */ T('<p class="why svelte-7wjaef"> </p>'), Yo = /* @__PURE__ */ T('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Go = /* @__PURE__ */ T('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button>Add more</button></footer></section>');
function Vo(e, t) {
  lt(t, !0);
  const r = /* @__PURE__ */ Y(() => t.batch.summary), a = /* @__PURE__ */ Y(() => [
    n(r).photos && $t(n(r).photos, "photo"),
    n(r).videos && $t(n(r).videos, "video")
  ].filter(Boolean).join(" and ")), s = /* @__PURE__ */ Y(() => Object.values(n(r).other).reduce((N, K) => N + K, 0)), i = /* @__PURE__ */ Y(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var l = Go(), u = c(l), o = c(u), f = d(u, 2), v = c(f);
  {
    var m = (N) => {
      var K = lr(), I = c(K);
      P((G) => x(I, `${G ?? ""} copied into the library and checked`), [() => kt(n(r).bytes)]), k(N, K);
    };
    W(v, (N) => {
      n(r).bytes && N(m);
    });
  }
  var g = d(v, 2);
  {
    var h = (N) => {
      var K = lr(), I = c(K);
      P((G) => x(I, `${G ?? ""} turned down, and remembered for next time`), [() => De(n(r).discarded)]), k(N, K);
    };
    W(g, (N) => {
      n(r).discarded && N(h);
    });
  }
  var w = d(g, 2);
  {
    var b = (N) => {
      var K = lr(), I = c(K);
      P((G) => x(I, `${G ?? ""} already in the library`), [() => $t(n(r).library, "file was", "files were")]), k(N, K);
    };
    W(w, (N) => {
      n(r).library && N(b);
    });
  }
  var p = d(w, 2);
  {
    var _ = (N) => {
      var K = lr(), I = c(K);
      P((G) => x(I, `${G ?? ""} you turned down before`), [() => $t(n(r).turned_down, "file", "files")]), k(N, K);
    };
    W(p, (N) => {
      n(r).turned_down && N(_);
    });
  }
  var S = d(p, 2);
  {
    var R = (N) => {
      var K = lr(), I = c(K);
      P((G) => x(I, `${G ?? ""} of another here`), [
        () => $t(n(r).repeats, "file was a repeat", "files were repeats")
      ]), k(N, K);
    };
    W(S, (N) => {
      n(r).repeats && N(R);
    });
  }
  var L = d(S, 2);
  {
    var z = (N) => {
      var K = lr(), I = c(K);
      P((G) => x(I, `${G ?? ""} not photos or videos (${n(i) ?? ""})`), [
        () => $t(n(s), "other file is", "other files are")
      ]), k(N, K);
    };
    W(L, (N) => {
      n(s) && N(z);
    });
  }
  var Q = d(f, 2);
  {
    var Z = (N) => {
      var K = qo(), I = d(c(K), 2), G = c(I);
      P(() => x(G, t.batch.source)), k(N, K);
    }, ie = (N) => {
      var K = Ko(), I = d(c(K), 2), G = c(I);
      P(() => x(G, t.batch.source)), k(N, K);
    }, q = (N) => {
      var K = Yo(), I = Be(K), G = d(c(I)), ue = d(G), be = c(ue), O = d(ue), F = d(I, 2), B = c(F);
      He(B, 17, () => n(r).problems, (V) => V.name + V.why, (V, se) => {
        var we = Wo(), Se = c(we), ye = c(Se), ae = d(Se, 2), de = c(ae);
        P(() => {
          x(ye, n(se).name), x(de, n(se).why);
        }), k(V, we);
      });
      var ne = d(B, 2);
      {
        var C = (V) => {
          var se = Uo(), we = c(se);
          P((Se) => x(we, `and ${Se ?? ""} more`), [
            () => De(n(r).problem_count - n(r).problems.length)
          ]), k(V, se);
        };
        W(ne, (V) => {
          n(r).problem_count > n(r).problems.length && V(C);
        });
      }
      P(
        (V) => {
          x(G, ` ${V ?? ""} in `), x(be, t.batch.source), x(O, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => $t(n(r).problem_count, "file")]
      ), k(N, K);
    };
    W(Q, (N) => {
      n(r).complete ? N(Z) : n(r).checked ? N(q, -1) : N(ie, 1);
    });
  }
  var U = d(Q, 2), re = c(U), j = d(re, 2);
  P(() => x(o, n(a) ? `${n(a)} added` : "Nothing new was added")), te("click", re, function(...N) {
    t.onread?.apply(this, N);
  }), te("click", j, function(...N) {
    t.onread?.apply(this, N);
  }), k(e, l), ot();
}
gt(["click"]);
const Ia = "http://www.w3.org/2000/svg", Kn = {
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
}, yn = {
  ...Kn,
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
}, Xo = [
  { dark: "tint", light: "tintLight", base: Kn },
  { dark: "sheet", light: "sheetLight", base: yn },
  { dark: "control", light: "controlLight", base: yn },
  { dark: "ink", light: "inkLight", base: yn },
  { dark: "tally", light: "tallyLight", base: yn },
  { dark: "tallyInk", light: "tallyInkLight", base: yn }
], Fa = /* @__PURE__ */ new Set();
let en = { ...yn };
function Jo() {
  return en;
}
function ya(e) {
  en = $o(e), $a();
  for (const t of Fa) t(en);
  return en;
}
function Zo(e) {
  return Fa.add(e), () => Fa.delete(e);
}
function Pr(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Qo(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: mt(Pr(e.r, t.r), 0, 255),
    g: mt(Pr(e.g, t.g), 0, 255),
    b: mt(Pr(e.b, t.b), 0, 255),
    a: mt(Pr(e.a, t.a), 0, 1)
  };
}
function $o(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(yn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Qo(t[a], s) : r[a] = Pr(t[a], s);
  return r;
}
function Kt({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${st(a, 3)})`;
}
function st(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function ys(e, t) {
  const r = 0.4 + mt(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - mt(t, 0, 100) / 100) };
}
function ks(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? mt(t.glareOppositeFactor, 0, 100) / 100 : 1), i = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return mt(i ** (0.1 + mt(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ec = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function tc(e, t, r) {
  const a = mt(r.shapeRoundness, 2, 7), s = e / 2, i = t / 2, l = Math.min(r.shapeRadius, s, i), u = s - l, o = i - l, f = 8, v = [];
  for (let h = 0; h <= f; h++) {
    const w = h / f * (Math.PI / 2);
    v.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const m = [], g = (h, w, b, p) => {
    let _ = Math.atan2(h, -w);
    _ < 0 && (_ += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const R = st(ks(S, r), 3);
    m.push(`rgba(255, 255, 255, ${R}) ${st(_ / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -i, 0, 1);
  for (const [h, w, b] of ec)
    for (let p = 0; p <= f; p++) {
      const [_, S] = v[b ? f - p : p];
      g(h * (u + _), w * (o + S), h * _ ** (a - 1), -w * S ** (a - 1));
    }
  return m.push(`rgba(255, 255, 255, ${st(ks(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function $a() {
  const e = en, t = document.documentElement.style, r = ys(e.refFresnelRange, e.refFresnelHardness), a = ys(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${st(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${st(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Kt(e.tint)), t.setProperty("--glass-tint-light", Kt(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Kt(e.sheet)), t.setProperty("--glass-tint-sheet-light", Kt(e.sheetLight)), t.setProperty("--glass-ctl-dark", Kt(e.control)), t.setProperty("--glass-ctl-light", Kt(e.controlLight)), t.setProperty("--glass-text-dark", Kt(e.ink)), t.setProperty("--glass-text-light", Kt(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Kt(e.tally)), t.setProperty("--glass-tint-tally-light", Kt(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Kt(e.tallyInk)), t.setProperty("--glass-text-tally-light", Kt(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${st(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${st(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${st(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${st(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${st(e.shadowX)}px ${st(-e.shadowY)}px ${st(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(st(mt(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${st(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(st(Math.log2(mt(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${st(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${st(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${st(mt(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${st(a.width)}px`), t.setProperty("--glass-glare-blur", `${st(a.blur)}px`);
}
function mt(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function nc(e, t, r, a, s, i) {
  const l = Math.abs(e) - r + s, u = Math.abs(t) - a + s, o = Math.max(l, 0), f = Math.max(u, 0), v = i === 2 ? Math.hypot(o, f) : (o ** i + f ** i) ** (1 / i);
  return Math.min(Math.max(l, u), 0) + v - s;
}
function rc(e, t, r) {
  const a = e / 2, s = t / 2, i = mt(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), u = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, r.refFactor), f = (g, h) => nc(g - a, h - s, a, s, l, i), v = 256, m = new Float32Array(v + 1);
  for (let g = 0; g <= v; g++) {
    const h = 1 - g / v, w = Math.asin(mt(h * h, 0, 1)), b = Math.asin(mt(Math.sin(w) / o, 0, 1));
    m[g] = Math.tan(w - b) * u;
  }
  return (g, h) => {
    const w = -f(g, h);
    if (w < 0 || w >= u) return null;
    const b = m[Math.round(w / u * v)];
    if (b === 0) return null;
    const p = 0.75, _ = f(g + p, h) - f(g - p, h), S = f(g, h + p) - f(g, h - p), R = Math.hypot(_, S);
    if (R === 0) return null;
    const L = -b / R;
    return { dx: _ * L, dy: S * L };
  };
}
function ac(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), i = s.createImageData(e, t), l = i.data, u = e * t, o = new Float32Array(u), f = new Float32Array(u);
  let v = 0;
  for (let g = 0; g < t; g++)
    for (let h = 0; h < e; h++) {
      const w = r(h + 0.5, g + 0.5);
      if (!w) continue;
      const b = g * e + h;
      o[b] = w.dx, f[b] = w.dy;
      const p = Math.hypot(w.dx, w.dy);
      p > v && (v = p);
    }
  const m = v > 0 ? 127 / v : 0;
  for (let g = 0; g < u; g++) {
    const h = g * 4;
    l[h] = 128 + mt(Math.round(o[g] * m), -127, 127), l[h + 1] = 128 + mt(Math.round(f[g] * m), -127, 127), l[h + 2] = 128, l[h + 3] = 255;
  }
  return s.putImageData(i, 0, 0), { url: a.toDataURL(), scale: v * 2 };
}
const ka = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function xa(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${st(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
let Er = null, sc = 0;
function ic() {
  if (Er) return Er;
  const e = document.createElementNS(Ia, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Er = document.createElementNS(Ia, "defs"), e.appendChild(Er), document.body.appendChild(e), Er;
}
function cn(e) {
  const t = `glass-refract-${++sc}`, r = document.createElementNS(Ia, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), ic().appendChild(r);
  let a = 0, s = 0, i = 0, l = 0;
  const u = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, f = "";
  function v() {
    e.style.setProperty("--glass-pre", en.blurEdge ? "" : f), e.style.setProperty("--glass-post", en.blurEdge ? f : "");
  }
  function m() {
    const _ = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return _.endsWith("px") ? { ...en, shapeRadius: Number.parseFloat(_) } : en;
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", tc(a, s, m()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const _ = m(), S = ac(a, s, rc(a, s, _)), R = _.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${S.url}" result="map"/>` + xa(S.scale * (1 + R), ka[0], "r") + xa(S.scale, ka[1], "g") + xa(S.scale * (1 - R), ka[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++i}`, f = `url(#${r.id})`, v(), getComputedStyle(e).backdropFilter.includes("url(") || (f = "", v()), o = u.map((L) => en[L]).join(" ");
  }
  function w() {
    l || (l = requestAnimationFrame(() => {
      l = 0, h();
    }));
  }
  const b = new ResizeObserver(([_]) => {
    const S = _.borderBoxSize?.[0], R = S ? { w: Math.round(S.inlineSize), h: Math.round(S.blockSize) } : { w: Math.round(_.contentRect.width), h: Math.round(_.contentRect.height) };
    R.w === a && R.h === s || (a = R.w, s = R.h, g(), w());
  });
  b.observe(e);
  const p = Zo(() => {
    g(), u.map((_) => en[_]).join(" ") !== o ? w() : v();
  });
  return {
    destroy() {
      l && cancelAnimationFrame(l), p(), b.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var lc = /* @__PURE__ */ T('<dialog class="svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><button>Back</button> <button class="yes svelte-boz1c"> </button></footer></dialog>');
function Sa(e, t) {
  lt(t, !0);
  let r = /* @__PURE__ */ $(void 0);
  At(() => n(r).showModal());
  var a = lc(), s = c(a), i = c(s), l = d(s, 2);
  Si(l, () => t.children);
  var u = d(l, 2), o = c(u), f = d(o, 2), v = c(f);
  mr(a, (m) => y(r, m), () => n(r)), P(() => {
    x(i, t.title), x(v, t.yes);
  }), fn("cancel", a, (m) => {
    m.preventDefault(), t.onno();
  }), te("keydown", a, (m) => m.stopPropagation()), te("click", o, function(...m) {
    t.onno?.apply(this, m);
  }), te("click", f, function(...m) {
    t.onyes?.apply(this, m);
  }), k(e, a), ot();
}
gt(["keydown", "click"]);
const Hn = 236, oc = 300, ia = 6, cr = 8, Ai = 12, cc = 38, xs = 58, Ri = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function uc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: dc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((i) => i.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
const dc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "";
function fc(e, t) {
  const r = [];
  let a = 0, s = [];
  const i = () => {
    s.length && (a = Ss(r, s, a, t)), s = [];
  }, l = uc(e);
  for (const u of new Set(l.map((o) => o.day))) {
    const o = l.filter((v) => v.day === u), f = o.flatMap((v) => v.items.flatMap((m) => m.index ?? []));
    r.push({ day: u, top: a, height: xs, indices: f }), a += xs;
    for (const v of o) {
      const m = { unit: v, items: v.items, first: !0 };
      if (ur([m], t) < Hn * 0.8) {
        i();
        let w = [], b = !0;
        for (const p of v.items)
          w.push(p), ur([{ unit: v, items: w }], t) <= Hn && (a = Ss(r, [{ unit: v, items: w, first: b }], a, t), w = [], b = !1);
        w.length && (s = [{ unit: v, items: w, first: b }]), i();
        continue;
      }
      const g = ur(s, t), h = ur([...s, m], t);
      s.length && h < Hn && Hn / h > g / Hn && i(), s.push(m), ur(s, t) <= Hn && i();
    }
    i();
  }
  return { rows: r, height: a };
}
const Yn = (e) => e.unit.items.length > 1;
function Pi(e, t) {
  return Yn(e) || Yn(t) ? Ai : ia;
}
function ur(e, t) {
  let r = t, a = 0;
  return e.forEach((s, i) => {
    r -= ia * (s.items.length - 1) + (Yn(s) ? cr * 2 : 0), i && (r -= Pi(e[i - 1], s));
    for (const l of s.items) a += Ri(l);
  }), a ? r / a : 1 / 0;
}
function Ss(e, t, r, a) {
  const s = ur(t, a), i = Math.round(s <= oc ? s : Hn), l = t.some(Yn), u = l ? t.some((g) => Yn(g) && g.first) ? cc : cr : 0, o = [], f = [];
  let v = 0;
  t.forEach((g, h) => {
    h && (v += Pi(t[h - 1], g));
    const w = v;
    if (Yn(g) && (v += cr), g.items.forEach((b, p) => {
      p && (v += ia);
      const _ = Math.round(Ri(b) * i);
      o.push({ index: b.index, twin: b.twin, x: v, y: u, w: _, h: i }), v += _;
    }), Yn(g)) {
      v += cr;
      const { g: b, size: p } = g.unit;
      f.push({ g: b, size: p, x: w, w: v - w, h: u + i + cr, label: g.first });
    }
  });
  const m = u + i + (l ? cr : 0);
  return e.push({ top: r, height: m, tiles: o, panels: f }), r + m + (l ? Ai : ia);
}
function vc(e, t, r) {
  const a = e.filter((o) => o.tiles).map((o) => o.tiles.filter((f) => f.index !== void 0)).filter((o) => o.length), s = a.findIndex((o) => o.some((f) => f.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const o = a.flat(), f = o.findIndex((v) => v.index === t) + (r === "ArrowRight" ? 1 : -1);
    return o[f]?.index ?? t;
  }
  const i = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!i) return t;
  const l = a[s].find((o) => o.index === t), u = (o) => o.x + o.w / 2;
  return i.reduce(
    (o, f) => Math.abs(u(f) - u(l)) < Math.abs(u(o) - u(l)) ? f : o
  ).index;
}
function Es(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Da = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function ji(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const Ts = (e, t, r) => {
  const a = ji(t);
  return t.filter((s) => Da[e].has(s, a, r));
};
function Ci(e) {
  try {
    const t = Uint8Array.from(atob(e), (j) => j.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, i = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, u = (r >> 18 & 31) / 31, o = r >> 23, f = (a >> 3 & 63) / 63, v = (a >> 9 & 63) / 63, m = a >> 15, g = Math.max(3, m ? o ? 5 : 7 : a & 7), h = Math.max(3, m ? a & 7 : o ? 5 : 7);
    let w = o ? 6 : 5, b = 0;
    const p = (j, N, K) => {
      const I = [];
      for (let G = 0; G < N; G++)
        for (let ue = G ? 0 : 1; ue * N < j * (N - G); ue++) {
          const be = t[w + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          I.push((be / 7.5 - 1) * K);
        }
      return I;
    }, _ = p(g, h, u), S = p(3, 3, f * 1.25), R = p(3, 3, v * 1.25), L = g / h, z = Math.max(1, Math.round(L > 1 ? 32 : 32 * L)), Q = Math.max(1, Math.round(L > 1 ? 32 / L : 32)), Z = document.createElement("canvas");
    Z.width = z, Z.height = Q;
    const ie = Z.getContext("2d"), q = ie.createImageData(z, Q), U = [], re = [];
    for (let j = 0, N = 0; j < Q; j++)
      for (let K = 0; K < z; K++, N += 4) {
        let I = s, G = i, ue = l;
        for (let B = 0; B < g; B++) U[B] = Math.cos(Math.PI / z * (K + 0.5) * B);
        for (let B = 0; B < h; B++) re[B] = Math.cos(Math.PI / Q * (j + 0.5) * B);
        for (let B = 0, ne = 0; B < h; B++)
          for (let C = B ? 0 : 1; C * h < g * (h - B); C++, ne++)
            I += _[ne] * U[C] * re[B] * 2;
        for (let B = 0, ne = 0; B < 3; B++)
          for (let C = B ? 0 : 1; C < 3 - B; C++, ne++) {
            const V = U[C] * re[B] * 2;
            G += S[ne] * V, ue += R[ne] * V;
          }
        const be = I - 2 / 3 * G, O = (3 * I - be + ue) / 2, F = O - ue;
        q.data[N] = Math.max(0, Math.min(255, Math.round(255 * O))), q.data[N + 1] = Math.max(0, Math.min(255, Math.round(255 * F))), q.data[N + 2] = Math.max(0, Math.min(255, Math.round(255 * be))), q.data[N + 3] = 255;
      }
    return ie.putImageData(q, 0, 0), Z.toDataURL();
  } catch {
    return null;
  }
}
var hc = /* @__PURE__ */ T("<span> </span>"), pc = /* @__PURE__ */ T('<span class="gone svelte-1q5l86f"> </span>'), gc = /* @__PURE__ */ T('<div><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function _c(e, t) {
  lt(t, !0);
  const r = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    sa(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = gc();
  let s, i;
  var l = c(a), u = c(l), o = d(l, 2);
  He(o, 20, () => n(r), (h) => h, (h, w) => {
    var b = hc();
    let p;
    var _ = c(b);
    P(
      (S) => {
        p = Ae(b, 1, "svelte-1q5l86f", null, p, S), x(_, w);
      },
      [
        () => ({ best: w === "Best", hint: w === sa(t.shot) })
      ]
    ), k(h, b);
  });
  var f = d(o, 2);
  {
    var v = (h) => {
      var w = pc(), b = c(w);
      P(() => x(b, t.shot.old ? "Turned down before" : "Discarded")), k(h, w);
    };
    W(f, (h) => {
      t.kept || h(v);
    });
  }
  var m = d(f, 2), g = c(m);
  P(
    (h, w) => {
      s = Ae(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ke(a, "data-shot", t.shot.s), i = bt(a, "", i, h), ke(l, "aria-label", t.shot.files[0]), ke(u, "src", w), ke(m, "title", t.kept ? "Discard (X)" : "Keep (K)"), x(g, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ci(t.shot.th)})` : null
      }),
      () => Mi(t.shot)
    ]
  ), te("click", l, function(...h) {
    t.onopen?.apply(this, h);
  }), te("click", m, function(...h) {
    t.onflip?.apply(this, h);
  }), k(e, a), ot();
}
gt(["click"]);
const Ni = "photos.theme", zi = "dark";
function es() {
  return document.documentElement.dataset.theme === "light" ? "light" : zi;
}
function bc() {
  const e = localStorage.getItem(Ni), t = e === "dark" || e === "light" ? e : zi;
  return document.documentElement.dataset.theme = t, t;
}
function ts(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ni, e), e;
}
var mc = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), wc = /* @__PURE__ */ T('<div><div class="glass bar svelte-1i8pk67"><a class="pill" href="/"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1i8pk67"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</a> <div class="middle svelte-1i8pk67"><!></div> <button class="pill round svelte-1i8pk67"> </button></div></div>');
function Oi(e, t) {
  lt(t, !0);
  let r = ve(t, "children", 3, void 0), a = ve(t, "wide", 3, !1), s = ve(t, "height", 15, 0), i = /* @__PURE__ */ $(Ue(es()));
  var l = wc();
  let u;
  var o = c(l), f = d(c(o), 2), v = c(f);
  {
    var m = (b) => {
      var p = vn(), _ = Be(p);
      Si(_, r), k(b, p);
    }, g = (b) => {
      var p = mc();
      k(b, p);
    };
    W(v, (b) => {
      r() ? b(m) : b(g, -1);
    });
  }
  var h = d(f, 2), w = c(h);
  on(o, (b) => cn?.(b)), Fr(() => aa(o, "clientHeight", s)), P(() => {
    u = Ae(l, 1, "topbar svelte-1i8pk67", null, u, { wide: a() }), ke(h, "title", n(i) === "dark" ? "White background" : "Black background"), ke(h, "aria-label", n(i) === "dark" ? "White background" : "Black background"), x(w, n(i) === "dark" ? "☀" : "☾");
  }), te("click", h, () => y(i, ts(n(i) === "dark" ? "light" : "dark"), !0)), k(e, l), ot();
}
gt(["click"]);
var yc = /* @__PURE__ */ T("<span> </span>"), kc = /* @__PURE__ */ T('<span class="tag hint svelte-nogjv9"> </span>'), xc = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Sc = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Ec = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Tc = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Mc = /* @__PURE__ */ T('<button>Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Ac = /* @__PURE__ */ T('<link rel="preload" as="image"/>'), Rc = /* @__PURE__ */ T('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button>Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous">‹</button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next">›</button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Pc(e, t) {
  lt(t, !0);
  const r = /* @__PURE__ */ Y(() => t.members[t.index]), a = /* @__PURE__ */ Y(() => t.members.map((ae, de) => ({ item: ae, at: de })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ Y(() => t.members[t.index + 1]);
  var i = Rc(), l = c(i), u = c(l), o = c(u), f = c(o), v = d(o, 2), m = c(v), g = d(u, 2);
  {
    var h = (ae) => {
      var de = yc();
      let fe;
      var me = c(de);
      P(() => {
        fe = Ae(de, 1, "tag svelte-nogjv9", null, fe, { best: t.best }), x(me, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), k(ae, de);
    };
    W(g, (ae) => {
      t.groupSize > 1 && ae(h);
    });
  }
  var w = d(g, 2);
  {
    var b = (ae) => {
      var de = kc(), fe = c(de);
      P((me) => x(fe, me), [() => sa(n(r))]), k(ae, de);
    }, p = /* @__PURE__ */ Y(() => sa(n(r)));
    W(w, (ae) => {
      n(p) && ae(b);
    });
  }
  var _ = d(w, 4), S = c(_), R = d(_, 2), L = d(l, 2);
  let z;
  var Q = c(L), Z = d(Q, 2);
  let ie;
  var q = c(Z);
  wo(q, () => n(r).s, (ae) => {
    var de = xc();
    P((fe) => ke(de, "src", fe), [() => bs(n(r))]), k(ae, de);
  });
  var U = d(q, 2);
  {
    var re = (ae) => {
      var de = Sc();
      k(ae, de);
    };
    W(U, (ae) => {
      n(r).twin && ae(re);
    });
  }
  var j = d(Z, 2);
  {
    var N = (ae) => {
      var de = Ec(), fe = c(de), me = d(fe, 2), Ce = c(me);
      P(
        (ee) => {
          ke(fe, "src", `/d/${n(r).twin.s ?? ""}.webp`), x(Ce, `Already in your library${ee ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${La(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), k(ae, de);
    };
    W(j, (ae) => {
      n(r).twin && ae(N);
    });
  }
  var K = d(j, 2), I = d(L, 2), G = c(I);
  He(G, 21, () => n(a), ({ item: ae, at: de }) => ae.s, (ae, de) => {
    let fe = () => n(de).item, me = () => n(de).at;
    var Ce = Tc();
    let ee;
    var Te = c(Ce);
    P(
      (ce) => {
        ee = Ae(Ce, 1, "small svelte-nogjv9", null, ee, {
          now: me() === t.index,
          out: !t.kept[fe().s],
          linked: me() > 0 && t.members[me() - 1].g === fe().g
        }), ke(Ce, "aria-label", fe().files[0]), ke(Te, "src", ce);
      },
      [() => Mi(fe())]
    ), te("click", Ce, () => t.ongo(me() - t.index)), k(ae, Ce);
  });
  var ue = d(G, 2), be = c(ue);
  let O;
  var F = c(be), B = d(be, 2), ne = c(B), C = d(ne), V = c(C), se = d(B, 2);
  {
    var we = (ae) => {
      var de = Mc();
      te("click", de, function(...fe) {
        t.onbest?.apply(this, fe);
      }), k(ae, de);
    };
    W(se, (ae) => {
      t.groupSize > 1 && ae(we);
    });
  }
  var Se = d(I, 2);
  {
    var ye = (ae) => {
      var de = Ac();
      P((fe) => ke(de, "href", fe), [() => bs(n(s))]), k(ae, de);
    };
    W(Se, (ae) => {
      n(s) && ae(ye);
    });
  }
  P(
    (ae, de, fe, me) => {
      ke(i, "aria-label", n(r).files[0]), x(f, ae), x(m, `${de ?? ""}${fe ?? ""} · ${me ?? ""}`), x(S, `${t.index + 1} of ${t.members.length ?? ""}`), z = Ae(L, 1, "stage svelte-nogjv9", null, z, { pair: n(r).twin }), Q.disabled = t.index === 0, ie = Ae(Z, 1, "svelte-nogjv9", null, ie, { out: !t.kept[n(r).s] }), K.disabled = !n(s), O = Ae(be, 1, "state svelte-nogjv9", null, O, { gone: !t.kept[n(r).s] }), x(F, t.kept[n(r).s] ? "Keeping" : "Discarded"), x(ne, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), x(V, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => n(r).sure ? La(n(r).t.slice(0, 10)) : "No reliable date",
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => kt(n(r).bytes)
    ]
  ), te("click", R, function(...ae) {
    t.onclose?.apply(this, ae);
  }), te("click", Q, () => t.ongo(-1)), te("click", K, () => t.ongo(1)), te("click", B, function(...ae) {
    t.onflip?.apply(this, ae);
  }), k(e, i), ot();
}
gt(["click"]);
var jc = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Cc = /* @__PURE__ */ T('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Nc = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"> </span> <!>', 1), zc = /* @__PURE__ */ T('<div class="panel svelte-1bn1j5r"><!></div>'), Oc = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Lc = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ic = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Fc = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), Dc = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Bc = /* @__PURE__ */ T('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Hc = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), qc = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"> </dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Kc = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl>'), Wc = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="pill svelte-1bn1j5r">Undo</button> <button class="pill svelte-1bn1j5r">Keys</button> <button class="pill svelte-1bn1j5r">Cancel import</button> <button class="go svelte-1bn1j5r"> </button></div></div> <!> <!>', 1);
function Uc(e, t) {
  lt(t, !0);
  let r = ve(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ $([]), i = /* @__PURE__ */ $(Ue({})), l = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(""), o = /* @__PURE__ */ $("all"), f = /* @__PURE__ */ $([]), v = /* @__PURE__ */ $(0), m = /* @__PURE__ */ $(
    !1
    // no ring until a key has been used
  ), g = /* @__PURE__ */ $(!1), h = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ $([]), b = /* @__PURE__ */ $(0), p = /* @__PURE__ */ $(0), _ = /* @__PURE__ */ $(800), S = /* @__PURE__ */ $(56);
  const R = /* @__PURE__ */ Y(() => ji(n(s))), L = /* @__PURE__ */ Y(() => new Set([...n(R).values()].filter((H) => H.length > 1).map((H) => Es(H).s))), z = /* @__PURE__ */ Y(() => fc(n(f), n(b))), Q = /* @__PURE__ */ Y(() => n(z).rows.filter((H) => H.top + H.height > n(p) - a && H.top < n(p) + n(_) + a)), Z = /* @__PURE__ */ Y(() => {
    const H = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const J of n(s))
      n(i)[J.s] ? (H.keeping += 1, H.bytes += J.bytes, J.k === "video" && (H.videos += 1)) : J.old || (H.discarding += 1);
    return H;
  }), ie = /* @__PURE__ */ Y(() => n(Z).videos ? "item" : "photo"), q = /* @__PURE__ */ Y(() => Object.keys(Da).map((H) => [H, Ts(H, n(s), n(i)).length]));
  async function U() {
    try {
      y(s, (await Ut.shots()).shots), y(i, Object.fromEntries(n(s).map((H) => [H.s, H.keep])), !0), re(n(o)), y(l, !0);
    } catch (H) {
      y(u, H.message, !0);
    }
  }
  Mn(U);
  function re(H) {
    y(o, H, !0), y(f, Ts(H, n(s), n(i))), y(v, 0), y(m, !1), scrollTo(0, 0);
  }
  let j = Promise.resolve();
  function N(H) {
    for (const [J, pe] of H) n(i)[J] = pe;
    j = j.then(async () => {
      try {
        for (const J of [!0, !1]) {
          const pe = H.filter((Me) => Me[1] === J).map((Me) => Me[0]);
          pe.length && await Ut.choose(J ? "keep" : "discard", pe);
        }
        y(u, "");
      } catch (J) {
        await U(), y(u, `That was not saved. ${J.message}`);
      }
    });
  }
  function K(H) {
    const J = H.filter(([pe, Me]) => n(i)[pe.s] !== Me).map(([pe, Me]) => [pe.s, Me]);
    return J.length ? (y(w, [
      ...n(w),
      J.map(([pe, Me]) => [pe, !Me])
    ]), N(J), !0) : !1;
  }
  function I() {
    const H = n(w).at(-1);
    if (!H) return;
    y(w, n(w).slice(0, -1)), N(H);
    const J = n(f).findIndex((pe) => pe.s === H[0][0]);
    J >= 0 && be(J);
  }
  const G = (H, J) => K(n(R).get(H).map((pe) => [pe, J]));
  function ue(H) {
    const J = Es(n(R).get(H));
    K(n(R).get(H).map((pe) => [pe, pe === J]));
  }
  async function be(H) {
    y(v, Math.min(Math.max(H, 0), n(f).length - 1), !0), y(m, !0), await Xa();
    const J = n(z).rows.find((Me) => Me.tiles?.some((Ke) => Ke.index === n(v)));
    if (!J) return;
    const pe = n(S) + 30;
    J.top < scrollY ? scrollTo({ top: J.top - 12 }) : J.top + J.height + pe > scrollY + innerHeight - 90 && scrollTo({ top: J.top + J.height + pe - innerHeight + 90 });
  }
  function O(H) {
    if (n(h) || !n(f).length || H.altKey || H.metaKey) return;
    const J = H.key.length === 1 ? H.key.toLowerCase() : H.key, pe = n(f)[n(v)];
    if (H.ctrlKey) {
      if (J !== "z") return;
      I();
    } else if (J.startsWith("Arrow")) {
      if (n(g) && (J === "ArrowUp" || J === "ArrowDown")) return;
      !n(m) && !n(g) ? be(F()) : be(vc(n(z).rows, n(v), J));
    } else if (J === "Enter" || J === " ") {
      if (H.target.closest?.("button, a") && !n(g)) return;
      y(g, !n(g)), y(m, !0);
    } else if (J === "Escape") y(g, !1);
    else if (J === "?") y(h, "keys");
    else if (J === "u") I();
    else if (J === "a") G(pe.g, !0);
    else if (J === "b") ue(pe.g);
    else if (J === "k") K([[pe, !0]]);
    else if ((J === "x" || J === "Delete") && H.shiftKey) G(pe.g, !1);
    else if (J === "x" || J === "Delete") {
      const Me = n(i)[pe.s];
      K([[pe, !Me]]), Me && n(g) && be(n(v) + 1);
    } else return;
    H.preventDefault();
  }
  function F() {
    return n(z).rows.find((J) => J.tiles?.some((pe) => pe.index !== void 0) && J.top >= scrollY)?.tiles.find((J) => J.index !== void 0).index ?? 0;
  }
  const B = (H) => {
    const J = n(R).get(H.g).some((pe) => pe.twin);
    return H.size === 1 ? "Like one you have" : `${H.size} alike${J ? ", and like one you have" : ""}`;
  };
  var ne = Wc();
  fn("keydown", kn, O);
  var C = Be(ne);
  Oi(C, {
    wide: !0,
    get height() {
      return n(S);
    },
    set height(H) {
      y(S, H, !0);
    },
    children: (H, J) => {
      var pe = vn(), Me = Be(pe);
      He(Me, 17, () => n(q), ([Ke, Qe]) => Ke, (Ke, Qe) => {
        var Ye = /* @__PURE__ */ Y(() => vr(n(Qe), 2));
        let Fe = () => n(Ye)[0], qe = () => n(Ye)[1];
        var Je = vn(), rt = Be(Je);
        {
          var $e = (xe) => {
            var D = jc();
            let ge;
            var je = c(D), Ge = d(je), Oe = c(Ge);
            P(
              (Re) => {
                ge = Ae(D, 1, "pill", null, ge, { on: n(o) === Fe() }), x(je, `${Da[Fe()].label ?? ""} `), x(Oe, Re);
              },
              [() => De(qe())]
            ), te("click", D, () => re(Fe())), k(xe, D);
          };
          W(rt, (xe) => {
            (qe() || Fe() === "all" || Fe() === n(o)) && xe($e);
          });
        }
        k(Ke, Je);
      }), k(H, pe);
    },
    $$slots: { default: !0 }
  });
  var V = d(C, 2);
  let se;
  var we = c(V);
  let Se;
  He(we, 21, () => n(Q), (H) => H.top, (H, J) => {
    var pe = vn(), Me = Be(pe);
    {
      var Ke = (Ye) => {
        var Fe = Lc();
        let qe;
        var Je = c(Fe);
        He(Je, 17, () => n(J).panels, ($e) => $e.x, ($e, xe) => {
          var D = zc();
          let ge;
          var je = c(D);
          {
            var Ge = (Oe) => {
              var Re = Nc(), Ve = Be(Re), at = c(Ve), Pt = d(Ve, 2);
              {
                var dt = (jt) => {
                  var Bt = Cc(), Ht = Be(Bt), Ze = d(Ht, 2), Tt = d(Ze, 2);
                  te("click", Ht, () => ue(n(xe).g)), te("click", Ze, () => G(n(xe).g, !0)), te("click", Tt, () => G(n(xe).g, !1)), k(jt, Bt);
                };
                W(Pt, (jt) => {
                  n(xe).size > 1 && jt(dt);
                });
              }
              P((jt) => x(at, jt), [() => B(n(xe))]), k(Oe, Re);
            };
            W(je, (Oe) => {
              n(xe).label && Oe(Ge);
            });
          }
          P(() => ge = bt(D, "", ge, {
            left: `${n(xe).x ?? ""}px`,
            width: `${n(xe).w ?? ""}px`,
            height: `${n(xe).h ?? ""}px`
          })), k($e, D);
        });
        var rt = d(Je, 2);
        He(rt, 17, () => n(J).tiles, ($e) => $e.twin ? `twin ${$e.x}` : n(f)[$e.index].s, ($e, xe) => {
          var D = vn(), ge = Be(D);
          {
            var je = (Oe) => {
              var Re = Oc();
              let Ve;
              var at = c(Re);
              P(() => {
                Ve = bt(Re, "", Ve, {
                  left: `${n(xe).x ?? ""}px`,
                  top: `${n(xe).y ?? ""}px`,
                  width: `${n(xe).w ?? ""}px`,
                  height: `${n(xe).h ?? ""}px`
                }), ke(at, "src", `/t/${n(xe).twin.s ?? ""}.webp`);
              }), k(Oe, Re);
            }, Ge = (Oe) => {
              const Re = /* @__PURE__ */ Y(() => n(f)[n(xe).index]);
              {
                let Ve = /* @__PURE__ */ Y(() => n(L).has(n(Re).s)), at = /* @__PURE__ */ Y(() => n(m) && n(v) === n(xe).index);
                _c(Oe, {
                  get shot() {
                    return n(Re);
                  },
                  get box() {
                    return n(xe);
                  },
                  get kept() {
                    return n(i)[n(Re).s];
                  },
                  get best() {
                    return n(Ve);
                  },
                  get focused() {
                    return n(at);
                  },
                  onopen: () => {
                    y(v, n(xe).index, !0), y(g, !0);
                  },
                  onflip: () => K([[n(Re), !n(i)[n(Re).s]]])
                });
              }
            };
            W(ge, (Oe) => {
              n(xe).twin ? Oe(je) : Oe(Ge, -1);
            });
          }
          k($e, D);
        }), P(() => qe = bt(Fe, "", qe, {
          top: `${n(J).top ?? ""}px`,
          height: `${n(J).height ?? ""}px`
        })), k(Ye, Fe);
      }, Qe = (Ye) => {
        var Fe = Ic();
        let qe;
        var Je = c(Fe), rt = d(Je), $e = c(rt);
        P(
          (xe, D) => {
            qe = bt(Fe, "", qe, { top: `${n(J).top ?? ""}px` }), x(Je, `${xe ?? ""} `), x($e, D);
          },
          [
            () => La(n(J).day),
            () => $t(n(J).indices.length, n(ie))
          ]
        ), k(Ye, Fe);
      };
      W(Me, (Ye) => {
        n(J).tiles ? Ye(Ke) : Ye(Qe, -1);
      });
    }
    k(H, pe);
  });
  var ye = d(we, 2);
  {
    var ae = (H) => {
      var J = Fc(), pe = c(J);
      P(() => x(pe, n(o) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(H, J);
    };
    W(ye, (H) => {
      n(l) && !n(f).length && H(ae);
    });
  }
  var de = d(V, 2), fe = c(de);
  {
    var me = (H) => {
      var J = Dc(), pe = c(J);
      P(() => x(pe, n(u) || r())), k(H, J);
    };
    W(fe, (H) => {
      (n(u) || r()) && H(me);
    });
  }
  var Ce = d(fe, 2), ee = c(Ce), Te = d(c(ee)), ce = c(Te), E = d(Te, 4);
  let A;
  var X = c(E), oe = d(ee, 2), Ee = d(oe, 2), _e = d(Ee, 2), he = d(_e, 2), Ie = c(he);
  on(Ce, (H) => cn?.(H));
  var tt = d(de, 2);
  {
    var Xe = (H) => {
      {
        let J = /* @__PURE__ */ Y(() => n(L).has(n(f)[n(v)].s)), pe = /* @__PURE__ */ Y(() => n(R).get(n(f)[n(v)].g).length);
        Pc(H, {
          get members() {
            return n(f);
          },
          get index() {
            return n(v);
          },
          get kept() {
            return n(i);
          },
          get best() {
            return n(J);
          },
          get groupSize() {
            return n(pe);
          },
          ongo: (Me) => be(n(v) + Me),
          onflip: () => K([
            [
              n(f)[n(v)],
              !n(i)[n(f)[n(v)].s]
            ]
          ]),
          onbest: () => ue(n(f)[n(v)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    W(tt, (H) => {
      n(g) && n(f)[n(v)] && H(Xe);
    });
  }
  var nt = d(tt, 2);
  {
    var xt = (H) => {
      {
        let J = /* @__PURE__ */ Y(() => n(Z).keeping ? `Add ${$t(n(Z).keeping, n(ie))}?` : "Finish without adding any?"), pe = /* @__PURE__ */ Y(() => n(Z).keeping ? "Add to library" : "Finish");
        Sa(H, {
          get title() {
            return n(J);
          },
          get yes() {
            return n(pe);
          },
          onno: () => y(h, ""),
          onyes: async () => {
            y(h, ""), await j, t.onadd();
          },
          children: (Me, Ke) => {
            var Qe = Bc(), Ye = c(Qe);
            {
              var Fe = (xe) => {
                var D = On();
                P((ge) => x(D, `${ge ?? ""} will be copied into the library.`), [() => kt(n(Z).bytes)]), k(xe, D);
              };
              W(Ye, (xe) => {
                n(Z).keeping && xe(Fe);
              });
            }
            var qe = d(Ye, 2);
            {
              var Je = (xe) => {
                var D = On();
                P((ge) => x(D, `${ge ?? ""} will be remembered as turned down.`), [
                  () => $t(n(Z).discarding, "discarded " + n(ie))
                ]), k(xe, D);
              };
              W(qe, (xe) => {
                n(Z).discarding && xe(Je);
              });
            }
            var rt = d(qe, 2), $e = c(rt);
            P(() => x($e, t.batch.source)), k(Me, Qe);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (H) => {
      Sa(H, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => y(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (J, pe) => {
          var Me = Hc();
          k(J, Me);
        },
        $$slots: { default: !0 }
      });
    }, _t = (H) => {
      Sa(H, {
        title: "Keys",
        yes: "Got it",
        onno: () => y(h, ""),
        onyes: () => y(h, ""),
        children: (J, pe) => {
          var Me = Kc();
          He(
            Me,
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
            ([Ke, Qe]) => Ke,
            (Ke, Qe) => {
              var Ye = /* @__PURE__ */ Y(() => vr(Qe, 2));
              let Fe = () => n(Ye)[0], qe = () => n(Ye)[1];
              var Je = qc(), rt = Be(Je), $e = c(rt), xe = d(rt, 2), D = c(xe);
              P(() => {
                x($e, Fe()), x(D, qe());
              }), k(Ke, Je);
            }
          ), k(J, Me);
        },
        $$slots: { default: !0 }
      });
    };
    W(nt, (H) => {
      n(h) === "add" ? H(xt) : n(h) === "cancel" ? H(ct, 1) : n(h) === "keys" && H(_t, 2);
    });
  }
  P(
    (H, J, pe) => {
      se = bt(V, "", se, { "padding-top": `${n(S) + 30}px` }), Se = bt(we, "", Se, { height: `${n(z).height ?? ""}px` }), x(ce, H), A = Ae(E, 1, "svelte-1bn1j5r", null, A, { some: n(Z).discarding }), x(X, J), oe.disabled = !n(w).length, he.disabled = !n(l), x(Ie, pe);
    },
    [
      () => De(n(Z).keeping),
      () => De(n(Z).discarding),
      () => n(Z).keeping ? `Add ${$t(n(Z).keeping, n(ie))}` : "Finish"
    ]
  ), Oo("y", () => n(p), (H) => y(p, H, !0)), Ti("innerHeight", (H) => y(_, H, !0)), aa(we, "clientWidth", (H) => y(b, H)), te("click", oe, I), te("click", Ee, () => y(h, "keys")), te("click", _e, () => y(h, "cancel")), te("click", he, () => y(h, "add")), k(e, ne), ot();
}
gt(["click"]);
var Yc = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), Gc = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), Vc = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Xc = /* @__PURE__ */ T(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function Jc(e, t) {
  lt(t, !0);
  let r = ve(t, "error", 3, ""), a = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(Ue([])), i = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $("");
  async function o() {
    y(s, (await Ut.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  Mn(() => {
    o();
    const z = setInterval(o, 4e3);
    return () => clearInterval(z);
  });
  async function f() {
    y(i, !0), y(u, "");
    try {
      y(a, (await Ut.pick()).path ?? n(a), !0);
    } catch (z) {
      y(u, z.message, !0);
    } finally {
      y(i, !1);
    }
  }
  async function v(z) {
    y(l, !0), await t.onscan(z), y(l, !1);
  }
  var m = Xc(), g = d(c(m), 4);
  He(
    g,
    17,
    () => n(s),
    (z) => z.path,
    (z, Q) => {
      var Z = Yc(), ie = d(c(Z), 2), q = c(ie), U = d(q), re = c(U), j = d(ie, 2), N = c(j);
      P(
        (K) => {
          Z.disabled = n(l), x(q, `${(n(Q).label || "Card") ?? ""} `), x(re, n(Q).path), x(N, `${K ?? ""} on it`);
        },
        [() => kt(n(Q).used)]
      ), te("click", Z, () => v(n(Q).path)), k(z, Z);
    },
    (z) => {
      var Q = Gc();
      k(z, Q);
    }
  );
  var h = d(g, 2), w = c(h);
  Cl(w);
  var b = d(w, 2), p = c(b), _ = d(b, 2), S = c(_), R = d(h, 2);
  {
    var L = (z) => {
      var Q = Vc(), Z = c(Q);
      P(() => x(Z, n(u) || r())), k(z, Q);
    };
    W(R, (z) => {
      (n(u) || r()) && z(L);
    });
  }
  P(
    (z) => {
      b.disabled = n(i), x(p, n(i) ? "Choosing…" : "Browse…"), _.disabled = z, x(S, n(l) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(l)]
  ), fn("submit", h, (z) => {
    z.preventDefault(), v(n(a));
  }), No(w, () => n(a), (z) => y(a, z)), te("click", b, f), k(e, m), ot();
}
gt(["click"]);
var Zc = /* @__PURE__ */ T('<p class="source mono svelte-1p70u5a"> </p>'), Qc = /* @__PURE__ */ T("<p>Cancelling…</p>"), $c = /* @__PURE__ */ T('<span class="figures svelte-1p70u5a"> </span>'), eu = /* @__PURE__ */ T('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), tu = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), nu = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), ru = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), au = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button>Stop</button></footer>'), su = /* @__PURE__ */ T("<button>Cancel this import</button>"), iu = /* @__PURE__ */ T('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), lu = /* @__PURE__ */ T('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), ou = /* @__PURE__ */ T('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function cu(e, t) {
  lt(t, !0);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), i = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => t.batch?.progress ?? null), u = /* @__PURE__ */ Y(() => n(i).indexOf(n(l)?.step)), o = /* @__PURE__ */ Y(() => n(l)?.step === "reading" || n(l)?.step === "copying"), f = (L) => n(o) ? kt(L) : De(L), v = /* @__PURE__ */ Y(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null);
  var m = ou(), g = c(m), h = c(g), w = c(h), b = d(h, 2);
  {
    var p = (L) => {
      var z = Zc(), Q = c(z);
      P(() => x(Q, t.batch.source)), k(L, z);
    };
    W(b, (L) => {
      t.batch && L(p);
    });
  }
  var _ = d(g, 2);
  {
    var S = (L) => {
      var z = Qc();
      k(L, z);
    }, R = (L) => {
      var z = lu(), Q = Be(z);
      He(Q, 22, () => n(i), (j) => j, (j, N, K) => {
        var I = tu(), G = Be(I);
        let ue;
        var be = c(G), O = c(be), F = d(be, 2), B = c(F), ne = d(F, 2);
        {
          var C = (we) => {
            var Se = $c(), ye = c(Se);
            P((ae, de) => x(ye, `${ae ?? ""} of ${de ?? ""}`), [
              () => f(n(l).done),
              () => f(n(l).total)
            ]), k(we, Se);
          };
          W(ne, (we) => {
            n(K) === n(u) && n(l).total && we(C);
          });
        }
        var V = d(G, 2);
        {
          var se = (we) => {
            var Se = eu(), ye = Be(Se);
            let ae;
            var de = c(ye);
            let fe;
            var me = d(ye, 2), Ce = c(me);
            P(
              (ee) => {
                ae = Ae(ye, 1, "track svelte-1p70u5a", null, ae, { unknown: n(v) === null }), fe = bt(de, "", fe, { width: `${(n(v) ?? 0.3) * 100}%` }), x(Ce, `${ee ?? ""} `);
              },
              [() => Fo(n(l).left)]
            ), k(we, Se);
          };
          W(V, (we) => {
            n(K) === n(u) && t.running && we(se);
          });
        }
        P(() => {
          ue = Ae(G, 1, "svelte-1p70u5a", null, ue, { done: n(K) < n(u), now: n(K) === n(u) }), x(O, n(K) < n(u) ? "✓" : ""), x(B, r[N]);
        }), k(j, I);
      });
      var Z = d(Q, 2);
      {
        var ie = (j) => {
          var N = ru(), K = c(N), I = c(K), G = c(I), ue = d(I), be = c(ue), O = d(K, 2);
          He(O, 17, () => a, ([F, B]) => F, (F, B) => {
            var ne = /* @__PURE__ */ Y(() => vr(n(B), 2));
            let C = () => n(ne)[0], V = () => n(ne)[1];
            var se = vn(), we = Be(se);
            {
              var Se = (ye) => {
                var ae = nu(), de = c(ae), fe = c(de), me = d(de), Ce = c(me);
                P(
                  (ee) => {
                    Ae(ae, 1, Eo(C()), "svelte-1p70u5a"), x(fe, ee), x(Ce, V());
                  },
                  [() => De(t.batch.counts[C()] ?? 0)]
                ), k(ye, ae);
              };
              W(we, (ye) => {
                (t.batch.counts[C()] || C() === "new") && ye(Se);
              });
            }
            k(F, se);
          }), P(
            (F, B) => {
              x(G, F), x(be, `found, ${B ?? ""}`);
            },
            [
              () => De(t.batch.files),
              () => kt(t.batch.bytes)
            ]
          ), k(j, N);
        };
        W(Z, (j) => {
          t.batch && !n(s) && t.batch.files && j(ie);
        });
      }
      var q = d(Z, 2);
      {
        var U = (j) => {
          var N = au(), K = d(c(N), 2);
          te("click", K, function(...I) {
            t.onstop?.apply(this, I);
          }), k(j, N);
        }, re = (j) => {
          var N = iu(), K = Be(N), I = c(K), G = d(K, 2), ue = c(G), be = d(ue, 2);
          {
            var O = (F) => {
              var B = su();
              te("click", B, function(...ne) {
                t.oncancel?.apply(this, ne);
              }), k(F, B);
            };
            W(be, (F) => {
              n(s) || F(O);
            });
          }
          P(() => x(I, t.error || "This was interrupted. Everything done so far is kept.")), te("click", ue, function(...F) {
            t.oncontinue?.apply(this, F);
          }), k(j, N);
        };
        W(q, (j) => {
          t.running ? j(U) : j(re, -1);
        });
      }
      k(L, z);
    };
    W(_, (L) => {
      t.running === "drop" ? L(S) : L(R, -1);
    });
  }
  P(() => x(w, n(s) ? "Adding your photos" : "Looking for new photos")), k(e, m), ot();
}
gt(["click"]);
var uu = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), du = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), fu = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function vu(e, t) {
  lt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let i = /* @__PURE__ */ $(Ue(Number(localStorage.getItem(s))));
  const l = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), u = /* @__PURE__ */ Y(() => !n(l) || n(l).phase === "done" && n(i) === n(l).id ? "start" : n(l).phase);
  async function o() {
    try {
      y(r, await Ut.status(), !0), y(a, "");
    } catch (b) {
      y(a, b.message, !0);
    }
  }
  async function f(b) {
    try {
      await b(), await o();
    } catch (p) {
      await o(), y(a, p.message, !0);
    }
  }
  Mn(() => {
    document.title = "Add photos";
    let b = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await o(), b = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function v() {
    y(i, n(l).id, !0), localStorage.setItem(s, String(n(i)));
  }
  var m = vn(), g = Be(m);
  {
    var h = (b) => {
      {
        let p = /* @__PURE__ */ Y(() => n(r).error || n(a));
        Uc(b, {
          get batch() {
            return n(l);
          },
          onadd: () => f(Ut.add),
          oncancel: () => f(Ut.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, w = (b) => {
      var p = fu(), _ = Be(p);
      Oi(_, {});
      var S = d(_, 2), R = c(S);
      {
        var L = (q) => {
          var U = uu(), re = c(U);
          P(() => x(re, n(a) || "Loading…")), k(q, U);
        }, z = (q) => {
          var U = du();
          k(q, U);
        }, Q = (q) => {
          {
            let U = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            Jc(q, {
              onscan: (re) => f(() => Ut.scan(re)),
              get error() {
                return n(U);
              }
            });
          }
        }, Z = (q) => {
          Vo(q, {
            get batch() {
              return n(l);
            },
            onread: v
          });
        }, ie = (q) => {
          {
            let U = /* @__PURE__ */ Y(() => n(u) === "start" ? null : n(l)), re = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            cu(q, {
              get batch() {
                return n(U);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(re);
              },
              onstop: () => f(Ut.stop),
              oncontinue: () => f(() => n(u) === "adding" ? Ut.add() : Ut.scan()),
              oncancel: () => f(Ut.drop)
            });
          }
        };
        W(R, (q) => {
          n(r) === null ? q(L) : n(r).ready ? n(u) === "start" && n(r).running !== "scan" ? q(Q, 2) : n(u) === "done" && !n(r).running ? q(Z, 3) : q(ie, -1) : q(z, 1);
        });
      }
      k(b, p);
    };
    W(g, (b) => {
      n(u) === "review" && !n(r).running ? b(h) : b(w, -1);
    });
  }
  k(e, m), ot();
}
const wr = "G:\\photos", Ms = [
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
      value: t ? `${wr}\\${t}\\${e.key}` : `${wr}\\${e.key}`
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
function Li(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = wr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function ns(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function hu(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function pu(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Ii(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && pu(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var gu = /* @__PURE__ */ T('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), _u = /* @__PURE__ */ T('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), bu = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7">…</div>'), mu = /* @__PURE__ */ T('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), wu = /* @__PURE__ */ T('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), yu = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7"> </div>'), ku = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function xu(e, t) {
  lt(t, !0);
  let r = ve(t, "counts", 3, null), a = ve(t, "files", 3, null), s = ve(t, "filesAt", 3, null), i = ve(t, "stale", 3, !1), l = ve(t, "candidate", 3, null), u = ve(t, "busy", 3, !1);
  const o = /* @__PURE__ */ Y(() => r() && l() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var f = ku(), v = c(f);
  let m;
  var g = d(c(v), 2);
  {
    var h = (q) => {
      var U = _u(), re = Be(U), j = c(re), N = c(j), K = d(j, 2), I = c(K), G = d(K, 4), ue = c(G), be = d(G, 2), O = c(be), F = d(re, 2);
      {
        var B = (ne) => {
          var C = gu(), V = d(c(C), 2), se = c(V), we = d(V, 2), Se = c(we), ye = d(we, 4), ae = c(ye), de = d(ye, 2), fe = c(de), me = d(de, 2), Ce = c(me);
          P(
            (ee, Te, ce, E, A) => {
              x(se, `kept ${ee ?? ""}`), x(Se, Te), x(ae, `excluded ${ce ?? ""}`), x(fe, E), x(Ce, `${n(o) >= 0 ? "+" : ""}${A ?? ""} excluded`);
            },
            [
              () => De(r().candidate_kept_paths),
              () => kt(r().candidate_kept_bytes),
              () => De(r().candidate_excluded_paths),
              () => kt(r().candidate_excluded_bytes),
              () => De(n(o))
            ]
          ), k(ne, C);
        };
        W(F, (ne) => {
          l() && ne(B);
        });
      }
      P(
        (ne, C, V, se) => {
          x(N, `kept ${ne ?? ""}`), x(I, C), x(ue, `excluded ${V ?? ""}`), x(O, se);
        },
        [
          () => De(r().kept_paths),
          () => kt(r().kept_bytes),
          () => De(r().excluded_paths),
          () => kt(r().excluded_bytes)
        ]
      ), k(q, U);
    }, w = (q) => {
      var U = bu();
      k(q, U);
    };
    W(g, (q) => {
      r() ? q(h) : q(w, -1);
    });
  }
  var b = d(v, 2);
  let p;
  var _ = c(b), S = d(c(_), 3), R = c(S), L = d(S, 2);
  {
    var z = (q) => {
      var U = mu();
      k(q, U);
    };
    W(L, (q) => {
      i() && a() && a() !== "loading" && q(z);
    });
  }
  var Q = d(_, 2);
  {
    var Z = (q) => {
      var U = wu(), re = Be(U);
      let j;
      var N = c(re), K = c(N), I = d(N, 2), G = c(I), ue = d(I, 4), be = c(ue), O = d(ue, 2), F = c(O), B = d(re, 2), ne = c(B);
      P(
        (C, V, se, we) => {
          j = Ae(re, 1, "line svelte-1vgp6n7", null, j, { outdated: i() }), x(K, `kept ${C ?? ""}`), x(G, V), x(be, `excluded ${se ?? ""}`), x(F, we), x(ne, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => De(a().kept_files),
          () => kt(a().kept_bytes),
          () => De(a().excluded_files),
          () => kt(a().excluded_bytes)
        ]
      ), k(q, U);
    }, ie = (q) => {
      var U = yu(), re = c(U);
      P(() => x(re, a() === "loading" ? "counting…" : "not counted yet")), k(q, U);
    };
    W(Q, (q) => {
      a() && a() !== "loading" ? q(Z) : q(ie, -1);
    });
  }
  P(() => {
    m = Ae(v, 1, "block svelte-1vgp6n7", null, m, { busy: u() }), p = Ae(b, 1, "block svelte-1vgp6n7", null, p, { busy: a() === "loading" }), S.disabled = a() === "loading", x(R, a() === "loading" ? "counting…" : "recount");
  }), te("click", S, function(...q) {
    t.onfiles?.apply(this, q);
  }), k(e, f), ot();
}
gt(["click"]);
const Fi = "photos.stack", As = { on: !1, strictness: null, linkage: null };
function Su() {
  let e = null;
  try {
    e = JSON.parse(localStorage.getItem(Fi) ?? "");
  } catch {
    return { ...As };
  }
  return e === null || typeof e != "object" ? { ...As } : {
    on: e.on === !0,
    strictness: Number.isInteger(e.strictness) && e.strictness >= 0 ? e.strictness : null,
    linkage: typeof e.linkage == "string" && e.linkage ? e.linkage : null
  };
}
function Rs(e) {
  return localStorage.setItem(
    Fi,
    JSON.stringify({ on: e.on, strictness: e.strictness, linkage: e.linkage })
  ), e;
}
function Di(e, t) {
  return e.some(
    (r) => r.strictness === t.strictness && r.linkage === t.linkage
  );
}
function Eu(e, t) {
  return e.strictness === null && e.linkage === null || Di(t, e) ? e : { ...e, strictness: null, linkage: null };
}
function Ps(e, t, r) {
  const a = { ...t, ...r };
  if (Di(e, a)) return a;
  const s = "strictness" in r ? "strictness" : "linkage", i = e.find((l) => l[s] === a[s]);
  return { strictness: i.strictness, linkage: i.linkage };
}
var Tu = /* @__PURE__ */ T('<div class="glass selected svelte-zne36e"><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <button class="menu small svelte-zne36e" title="Copy the conditions and the selected ids to the clipboard">Share</button> <button class="menu small svelte-zne36e">Clear</button></div>'), Mu = /* @__PURE__ */ T('<span class="spin svelte-zne36e" aria-label="loading"></span>'), js = /* @__PURE__ */ T('<span class="badge svelte-zne36e"> </span>'), Au = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="muted svelte-zne36e"> </span> <span class="x svelte-zne36e">×</span></button>'), Ru = /* @__PURE__ */ T('<div class="chips svelte-zne36e"><!> <button class="clear svelte-zne36e">Clear all</button></div>'), Pu = /* @__PURE__ */ T('<button><span class="mark svelte-zne36e" aria-hidden="true"> </span> </button>'), ju = /* @__PURE__ */ T('<div class="glass sheet sorts svelte-zne36e"></div>'), Cs = /* @__PURE__ */ T("<button> </button>"), Cu = /* @__PURE__ */ T('<section><h2 class="svelte-zne36e">Strictness <span class="help svelte-zne36e" title="How many distinctive points two frames have to agree on before they are one stack.">?</span></h2> <div class="options svelte-zne36e"></div></section> <section><h2 class="svelte-zne36e">Linkage <span class="help svelte-zne36e" title="How many members of a stack a frame has to agree with, rather than only the frame before it.">?</span></h2> <div class="options svelte-zne36e"></div></section>', 1), Nu = /* @__PURE__ */ T(`<p class="note svelte-zne36e">Nothing has been grouped at this setting, so every tile is a stack of its
            own. <code class="svelte-zne36e">python -m photolib.membership</code> is the pass that writes
            one, and the settings it has been run at are what this panel offers.</p>`), zu = /* @__PURE__ */ T('<section class="warn svelte-zne36e"><p class="note svelte-zne36e">Regrouping empties what you have selected — <strong> </strong> </p> <div class="options svelte-zne36e"><button class="option svelte-zne36e">Regroup anyway</button> <button class="option on svelte-zne36e">Keep the selection</button></div></section>'), Ou = /* @__PURE__ */ T(`<div class="glass sheet stacks svelte-zne36e"><section><h2 class="svelte-zne36e">Stacking</h2> <div class="options svelte-zne36e"><button role="switch"> </button></div> <p class="note svelte-zne36e">The same photograph taken more than once is drawn as one tile — a
            bracket or a burst, checked frame against frame rather than guessed
            from the clock. Narrowing the filters takes frames out of a stack and
            never breaks one in two.</p></section> <!> <!> <!></div>`), Lu = /* @__PURE__ */ T('<p class="muted svelte-zne36e">loading…</p>'), Iu = /* @__PURE__ */ T('<span class="help svelte-zne36e">?</span>'), Fu = /* @__PURE__ */ T('<span class="n svelte-zne36e"> </span>'), Du = /* @__PURE__ */ T("<button> <!></button>"), Bu = /* @__PURE__ */ T('<span class="muted svelte-zne36e">nothing here</span>'), Hu = /* @__PURE__ */ T('<section class="svelte-zne36e"><h2 class="svelte-zne36e"> <!></h2> <div class="options svelte-zne36e"><!> <!></div></section>'), qu = /* @__PURE__ */ T('<div class="glass sheet filters svelte-zne36e"><!></div>'), Ku = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><!> <div class="glass tally svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div class="glass bar svelte-zne36e" role="toolbar" aria-label="Grid controls" tabindex="-1"><div class="controls svelte-zne36e"><button> <span class="caret svelte-zne36e">▾</span></button> <button>Filters<!><span class="caret svelte-zne36e">▾</span></button> <button>Stacks<!><span class="caret svelte-zne36e">▾</span></button> <button role="switch" title="Select tiles by clicking them, then copy their ids">Select</button> <!></div> <button class="menu theme svelte-zne36e"> </button> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e" title="Leave the grid and go to triage">Triage</button></div> <!> <!> <!></div></div>');
function Wu(e, t) {
  lt(t, !0);
  let r = ve(t, "facets", 3, null), a = ve(t, "filters", 19, () => ({})), s = ve(t, "sort", 3, "newest"), i = ve(t, "stacking", 19, () => ({ on: !1, strictness: null, linkage: null })), l = ve(t, "total", 3, null), u = ve(t, "tiles", 3, null), o = ve(t, "loading", 3, !1), f = ve(t, "selecting", 3, !1), v = ve(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ve(t, "onfilter", 3, () => {
  }), g = ve(t, "onsort", 3, () => {
  }), h = ve(t, "onstack", 3, () => {
  }), w = ve(t, "onclear", 3, () => {
  }), b = ve(t, "onselecting", 3, () => {
  }), p = ve(t, "onshare", 3, () => {
  }), _ = ve(t, "ondeselect", 3, () => {
  }), S = ve(t, "ontriage", 3, () => {
  }), R = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), L = /* @__PURE__ */ $(Ue(es())), z = /* @__PURE__ */ $(null);
  const Q = /* @__PURE__ */ Y(() => u() ?? l()), Z = /* @__PURE__ */ Y(() => r()?.dimensions ?? []), ie = /* @__PURE__ */ Y(() => r()?.sorts ?? []), q = /* @__PURE__ */ Y(() => n(ie).find((D) => D.value === s())?.label ?? s()), U = /* @__PURE__ */ Y(() => Object.values(a()).reduce((D, ge) => D + ge.length, 0)), re = /* @__PURE__ */ Y(() => n(Z).flatMap((D) => (a()[D.name] ?? []).map((ge) => ({
    dimension: D.name,
    value: ge,
    title: D.title,
    label: D.options.find((je) => je.value === ge)?.label ?? String(ge)
  }))));
  function j(D, ge) {
    const je = a()[D] ?? [], Ge = je.includes(ge) ? je.filter((Oe) => Oe !== ge) : [...je, ge];
    m()(D, Ge);
  }
  function N(D, ge) {
    return (a()[D] ?? []).includes(ge);
  }
  function K() {
    y(L, ts(n(L) === "dark" ? "light" : "dark"), !0);
  }
  const I = /* @__PURE__ */ Y(() => r()?.stacking?.settings ?? []), G = /* @__PURE__ */ Y(() => ({
    strictness: i().strictness ?? r()?.stacking?.default?.strictness,
    linkage: i().linkage ?? r()?.stacking?.default?.linkage
  })), ue = /* @__PURE__ */ Y(() => [...new Set(n(I).map((D) => D.strictness))].sort((D, ge) => D - ge)), be = /* @__PURE__ */ Y(() => n(I).filter((D) => D.strictness === n(G).strictness)), O = /* @__PURE__ */ Y(() => n(I).some((D) => D.strictness === n(G).strictness && D.linkage === n(G).linkage));
  let F = /* @__PURE__ */ $(null);
  function B(D) {
    D.on === i().on && (D.strictness ?? n(G).strictness) === n(G).strictness && (D.linkage ?? n(G).linkage) === n(G).linkage || (v().stacks > 0 ? y(F, D, !0) : h()(D));
  }
  function ne() {
    const D = n(F);
    y(F, null), h()(D);
  }
  At(() => {
    n(R) !== "stacks" && y(F, null);
  });
  function C(D) {
    D.key === "Escape" && y(R, "");
  }
  function V(D) {
    n(R) && !D.target.closest(".topbar") && y(R, "");
  }
  Mn(() => {
    const D = new ResizeObserver(([ge]) => {
      const je = Math.round(ge.borderBoxSize?.[0]?.blockSize ?? ge.contentRect.height);
      document.documentElement.style.setProperty("--header-h", je + "px");
    });
    return D.observe(n(z)), () => {
      D.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var se = Ku();
  fn("keydown", kn, C), fn("pointerdown", kn, V);
  var we = c(se), Se = c(we);
  {
    var ye = (D) => {
      var ge = Tu(), je = c(ge), Ge = c(je), Oe = c(Ge), Re = d(Ge, 2), Ve = c(Re), at = d(Re, 2), Pt = c(at), dt = d(at, 2), jt = c(dt), Bt = d(je, 2), Ht = d(Bt, 2);
      on(ge, (Ze) => cn?.(Ze)), P(
        (Ze, Tt) => {
          x(Oe, Ze), x(Ve, v().stacks === 1 ? "stack" : "stacks"), x(Pt, Tt), x(jt, v().photos === 1 ? "photo" : "photos");
        },
        [
          () => De(v().stacks),
          () => De(v().photos)
        ]
      ), te("click", Bt, () => p()()), te("click", Ht, () => _()()), k(D, ge);
    };
    W(Se, (D) => {
      v().stacks && D(ye);
    });
  }
  var ae = d(Se, 2), de = c(ae), fe = c(de), me = d(de, 2), Ce = c(me), ee = d(me, 2);
  {
    var Te = (D) => {
      var ge = Mu();
      k(D, ge);
    };
    W(ee, (D) => {
      o() && D(Te);
    });
  }
  on(ae, (D) => cn?.(D));
  var ce = d(we, 2), E = c(ce), A = c(E), X = c(A);
  let oe;
  var Ee = c(X), _e = d(X, 2);
  let he;
  var Ie = d(c(_e));
  {
    var tt = (D) => {
      var ge = js(), je = c(ge);
      P(() => x(je, n(U))), k(D, ge);
    };
    W(Ie, (D) => {
      n(U) && D(tt);
    });
  }
  var Xe = d(_e, 2);
  let nt;
  var xt = d(c(Xe));
  {
    var ct = (D) => {
      var ge = js(), je = c(ge);
      P((Ge) => x(je, Ge), [() => De(l())]), k(D, ge);
    };
    W(xt, (D) => {
      i().on && l() !== null && D(ct);
    });
  }
  var _t = d(Xe, 2);
  let H;
  var J = d(_t, 2);
  {
    var pe = (D) => {
      var ge = Ru(), je = c(ge);
      He(je, 17, () => n(re), (Oe) => Oe.dimension + " " + Oe.value, (Oe, Re) => {
        var Ve = Au(), at = c(Ve), Pt = c(at), dt = d(at, 1, !0);
        P(() => {
          ke(Ve, "title", `${n(Re).title ?? ""}: ${n(Re).label ?? ""} — click to remove`), x(Pt, n(Re).title), x(dt, n(Re).label);
        }), te("click", Ve, () => j(n(Re).dimension, n(Re).value)), k(Oe, Ve);
      });
      var Ge = d(je, 2);
      te("click", Ge, () => w()()), k(D, ge);
    };
    W(J, (D) => {
      n(re).length && D(pe);
    });
  }
  var Me = d(A, 2), Ke = c(Me), Qe = d(Me, 2), Ye = d(Qe, 2);
  on(E, (D) => cn?.(D));
  var Fe = d(E, 2);
  {
    var qe = (D) => {
      var ge = ju();
      He(ge, 21, () => n(ie), Ot, (je, Ge) => {
        var Oe = Pu();
        let Re;
        var Ve = c(Oe), at = c(Ve), Pt = d(Ve);
        P(() => {
          Re = Ae(Oe, 1, "option svelte-zne36e", null, Re, { on: n(Ge).value === s() }), x(at, n(Ge).value === s() ? "✓" : ""), x(Pt, ` ${n(Ge).label ?? ""}`);
        }), te("click", Oe, () => {
          g()(n(Ge).value), y(R, "");
        }), k(je, Oe);
      }), on(ge, (je) => cn?.(je)), k(D, ge);
    };
    W(Fe, (D) => {
      n(R) === "sort" && D(qe);
    });
  }
  var Je = d(Fe, 2);
  {
    var rt = (D) => {
      var ge = Ou(), je = c(ge), Ge = d(c(je), 2), Oe = c(Ge);
      let Re;
      var Ve = c(Oe), at = d(je, 2);
      {
        var Pt = (Ze) => {
          var Tt = Cu(), gn = Be(Tt), sn = d(c(gn), 2);
          He(sn, 21, () => n(ue), Ot, (yt, M) => {
            var le = Cs();
            let Pe;
            var We = c(le);
            P(() => {
              Pe = Ae(le, 1, "option svelte-zne36e", null, Pe, { on: n(M) === n(G).strictness }), x(We, n(M));
            }), te("click", le, () => B({
              ...i(),
              ...Ps(n(I), n(G), { strictness: n(M) })
            })), k(yt, le);
          });
          var Dn = d(gn, 2), Bn = d(c(Dn), 2);
          He(Bn, 21, () => n(be), Ot, (yt, M) => {
            var le = Cs();
            let Pe;
            var We = c(le);
            P(() => {
              Pe = Ae(le, 1, "option svelte-zne36e", null, Pe, { on: n(M).linkage === n(G).linkage }), x(We, n(M).label);
            }), te("click", le, () => B({
              ...i(),
              ...Ps(n(I), n(G), { linkage: n(M).linkage })
            })), k(yt, le);
          }), k(Ze, Tt);
        };
        W(at, (Ze) => {
          i().on && n(ue).length && Ze(Pt);
        });
      }
      var dt = d(at, 2);
      {
        var jt = (Ze) => {
          var Tt = Nu();
          k(Ze, Tt);
        };
        W(dt, (Ze) => {
          r() && !n(O) && Ze(jt);
        });
      }
      var Bt = d(dt, 2);
      {
        var Ht = (Ze) => {
          var Tt = zu(), gn = c(Tt), sn = d(c(gn)), Dn = c(sn), Bn = d(sn), yt = d(gn, 2), M = c(yt), le = d(M, 2);
          P(
            (Pe, We) => {
              x(Dn, Pe), x(Bn, ` ${v().stacks === 1 ? "stack" : "stacks"}, ${We ?? ""}
              ${v().photos === 1 ? "photograph" : "photographs"}. The stacks
              it names will not exist afterwards.`);
            },
            [
              () => De(v().stacks),
              () => De(v().photos)
            ]
          ), te("click", M, ne), te("click", le, () => y(F, null)), k(Ze, Tt);
        };
        W(Bt, (Ze) => {
          n(F) && Ze(Ht);
        });
      }
      on(ge, (Ze) => cn?.(Ze)), P(() => {
        Re = Ae(Oe, 1, "option svelte-zne36e", null, Re, { on: i().on }), ke(Oe, "aria-checked", i().on), x(Ve, i().on ? "On" : "Off");
      }), te("click", Oe, () => B({ ...i(), on: !i().on })), k(D, ge);
    };
    W(Je, (D) => {
      n(R) === "stacks" && D(rt);
    });
  }
  var $e = d(Je, 2);
  {
    var xe = (D) => {
      var ge = qu(), je = c(ge);
      {
        var Ge = (Re) => {
          var Ve = Lu();
          k(Re, Ve);
        }, Oe = (Re) => {
          var Ve = vn(), at = Be(Ve);
          He(at, 17, () => n(Z), Ot, (Pt, dt) => {
            var jt = Hu(), Bt = c(jt), Ht = c(Bt), Ze = d(Ht);
            {
              var Tt = (yt) => {
                var M = Iu();
                P(() => ke(M, "title", n(dt).hint)), k(yt, M);
              };
              W(Ze, (yt) => {
                n(dt).hint && yt(Tt);
              });
            }
            var gn = d(Bt, 2), sn = c(gn);
            He(sn, 17, () => n(dt).options, Ot, (yt, M) => {
              var le = Du();
              let Pe;
              var We = c(le), ut = d(We);
              {
                var Zt = (qt) => {
                  var _n = Fu(), It = c(_n);
                  P((er) => x(It, er), [() => De(n(M).count)]), k(qt, _n);
                };
                W(ut, (qt) => {
                  n(M).count !== null && qt(Zt);
                });
              }
              P(
                (qt) => {
                  Pe = Ae(le, 1, "option svelte-zne36e", null, Pe, qt), x(We, `${n(M).label ?? ""} `);
                },
                [
                  () => ({ on: N(n(dt).name, n(M).value) })
                ]
              ), te("click", le, () => j(n(dt).name, n(M).value)), k(yt, le);
            });
            var Dn = d(sn, 2);
            {
              var Bn = (yt) => {
                var M = Bu();
                k(yt, M);
              };
              W(Dn, (yt) => {
                n(dt).options.length || yt(Bn);
              });
            }
            P(() => x(Ht, `${n(dt).title ?? ""} `)), k(Pt, jt);
          }), k(Re, Ve);
        };
        W(je, (Re) => {
          r() ? Re(Oe, -1) : Re(Ge);
        });
      }
      on(ge, (Re) => cn?.(Re)), k(D, ge);
    };
    W($e, (D) => {
      n(R) === "filters" && D(xe);
    });
  }
  mr(se, (D) => y(z, D), () => n(z)), P(
    (D) => {
      x(fe, D), x(Ce, n(Q) === 1 ? "photo" : "photos"), oe = Ae(X, 1, "menu svelte-zne36e", null, oe, { open: n(R) === "sort" }), ke(X, "aria-expanded", n(R) === "sort"), x(Ee, n(q)), he = Ae(_e, 1, "menu svelte-zne36e", null, he, { open: n(R) === "filters", on: n(U) > 0 }), ke(_e, "aria-expanded", n(R) === "filters"), nt = Ae(Xe, 1, "menu svelte-zne36e", null, nt, { open: n(R) === "stacks", on: i().on }), ke(Xe, "aria-expanded", n(R) === "stacks"), H = Ae(_t, 1, "menu svelte-zne36e", null, H, { on: f() }), ke(_t, "aria-checked", f()), ke(Me, "title", n(L) === "dark" ? "Switch to a white background" : "Switch to a black background"), ke(Me, "aria-label", n(L) === "dark" ? "Switch to a white background" : "Switch to a black background"), x(Ke, n(L) === "dark" ? "☀" : "☾");
    },
    [() => n(Q) === null ? "…" : De(n(Q))]
  ), te("click", X, () => y(R, n(R) === "sort" ? "" : "sort", !0)), te("click", _e, () => y(R, n(R) === "filters" ? "" : "filters", !0)), te("click", Xe, () => y(R, n(R) === "stacks" ? "" : "stacks", !0)), te("click", _t, () => b()(!f())), te("click", Me, K), te("click", Qe, () => location.assign("/add")), te("click", Ye, () => S()()), k(e, se), ot();
}
gt(["click"]);
const ln = 4, la = 220, Uu = 340, Nn = 12, Ns = ln + Nn, Bi = 6, Yu = 5, Gu = 0.025, Vu = 9;
function oa(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Xu(e, t, r, a, s) {
  let i = t;
  for (; i < e.length; ) {
    let l = i, u = 0, o = 1 / 0;
    for (; l < e.length && (u += oa(e[l]), l++, o = (r - ln * (l - i - 1)) / u, !(o <= la)); )
      ;
    if (o > la && !a) break;
    s(i, l, Math.round(Math.min(o, Uu))), i = l;
  }
  return i;
}
function Hi(e, t, r) {
  const a = [];
  let s = 0;
  for (let i = e.from; i < e.to; i++) {
    const u = i === e.to - 1 ? r - s : Math.round(oa(t[i]) * e.height);
    a.push({ index: i, x: s, w: u }), s += u + ln;
  }
  return a;
}
function Ju(e, t) {
  const r = Math.min((e | 0) - 1, Bi);
  if (r < 1) return [];
  const a = Math.min(Yu, t * Gu), s = [];
  for (let i = 1; i <= r; i++)
    s.push({
      top: Math.round(Nn * (r - i) / r),
      inset: Math.round(i * a),
      // Integer percent, so the value lands on the decimal it reads as rather
      // than on whatever a chain of float multiplies leaves behind.
      opacity: (100 - (i - 1) * Vu) / 100
    });
  return s;
}
function zs(e, t, r, a) {
  const s = Ba(e, a.top, a.bottom);
  if (!s) return [];
  const i = [];
  for (let l = s[0]; l <= s[1]; l++) {
    const u = e[l];
    if (!(u.top > a.bottom || u.top + u.height < a.top))
      for (const o of Hi(u, t, r))
        o.x <= a.right && o.x + o.w >= a.left && i.push(o.index);
  }
  return i;
}
function Ba(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const i = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [i, Math.max(i, a)];
}
var Zu = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt=""/>'), Qu = /* @__PURE__ */ T('<button type="button" title="Reveal this frame in Explorer"><!> <img alt="" decoding="async"/></button>'), $u = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div class="lane svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div class="lane svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function ed(e, t) {
  lt(t, !0);
  let r = ve(t, "frames", 19, () => []), a = ve(t, "cover", 3, null), s = ve(t, "origin", 3, null), i = ve(t, "back", 3, !1), l = ve(t, "forward", 3, !1), u = ve(t, "onstep", 3, () => {
  }), o = ve(t, "onreveal", 3, () => {
  }), f = ve(t, "onclose", 3, () => {
  });
  const v = 40, m = 72, g = /* @__PURE__ */ Y(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), h = /* @__PURE__ */ Y(() => r().findIndex((ee) => ee.id === a()));
  let w = /* @__PURE__ */ $(Ue(document.documentElement.clientWidth)), b = /* @__PURE__ */ $(Ue(document.documentElement.clientHeight)), p = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(Ue(/* @__PURE__ */ new Set()));
  const S = 4, R = 25, L = { x: 0, y: 0, w: 0, h: 0 }, z = /* @__PURE__ */ Y(() => Math.max(0, n(w) - m * 2)), Q = /* @__PURE__ */ Y(() => Math.max(0, n(b) - v * 2)), Z = /* @__PURE__ */ Y(() => n(z) > 0 && n(Q) > 0 ? re(r(), n(z), n(Q)) : r().map(() => L));
  function ie(ee, Te, ce) {
    const E = [];
    let A = 0, X = 0;
    for (let oe = 0; oe < ee.length; oe++)
      X += oa(ee[oe]), X * ce + ln * (oe - A) >= Te && (E.push({ from: A, to: oe + 1, sum: X }), A = oe + 1, X = 0);
    return A < ee.length && E.push({ from: A, to: ee.length, sum: X }), E;
  }
  function q(ee, Te, ce) {
    return ee.map((E, A) => {
      const X = (Te - ln * (E.to - E.from - 1)) / E.sum;
      return A === ee.length - 1 && X > ce ? ce : X;
    });
  }
  function U(ee, Te, ce) {
    return q(ee, Te, ce).reduce((E, A) => E + A, 0) + ln * (ee.length - 1);
  }
  function re(ee, Te, ce) {
    let E = S, A = Math.max(S, ce);
    for (let he = 0; he < R; he++) {
      const Ie = (E + A) / 2;
      U(ie(ee, Te, Ie), Te, Ie) <= ce ? E = Ie : A = Ie;
    }
    const X = ie(ee, Te, E), oe = q(X, Te, E), Ee = [];
    let _e = (ce - (oe.reduce((he, Ie) => he + Ie, 0) + ln * (X.length - 1))) / 2;
    return X.forEach((he, Ie) => {
      const tt = oe[Ie], Xe = [];
      for (let ct = he.from; ct < he.to; ct++) Xe.push(oa(ee[ct]) * tt);
      const nt = Xe.reduce((ct, _t) => ct + _t, 0) + ln * (Xe.length - 1);
      let xt = (Te - nt) / 2;
      for (const ct of Xe)
        Ee.push({
          x: Math.round(xt),
          y: Math.round(_e),
          w: Math.round(ct),
          h: Math.round(tt)
        }), xt += ct + ln;
      _e += tt + ln;
    }), Ee;
  }
  function j(ee) {
    if (!s() || !ee || !ee.w || !ee.h) return "none";
    const Te = s().left - (m + ee.x), ce = s().top - n(K) - (v + ee.y);
    return `translate(${Te}px, ${ce}px) scale(${s().width / ee.w}, ${s().height / ee.h})`;
  }
  let N = window.scrollY, K = /* @__PURE__ */ $(0);
  At(() => {
    s(), N = window.scrollY;
  });
  const I = 1600;
  let G = /* @__PURE__ */ $(!1), ue = 0;
  function be() {
    y(G, !1), clearTimeout(ue), ue = setTimeout(() => y(G, !0), I);
  }
  const O = 220;
  let F = /* @__PURE__ */ $(!1), B = 0;
  function ne() {
    n(F) || (y(K, window.scrollY - N), y(F, !0), B = setTimeout(f(), O));
  }
  function C(ee, Te = !1) {
    n(F) || u()(ee, Te);
  }
  function V(ee) {
    if (ee.key === "Escape") {
      ne();
      return;
    }
    ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), C(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
  }
  function se(ee) {
    ee.target.closest(".frame, .lane") || ne();
  }
  function we(ee) {
    n(F) || (o()(ee), ne());
  }
  Mn(() => (n(p)?.focus(), be(), () => {
    clearTimeout(ue), clearTimeout(B);
  }));
  var Se = $u();
  fn("keydown", kn, V), fn("pointerdown", kn, se), fn("pointermove", kn, be);
  let ye;
  bt(Se, "", {}, { "--leave": "220ms" });
  var ae = c(Se);
  bt(ae, "", {}, { inset: "40px 72px" }), He(ae, 23, r, (ee) => ee.id, (ee, Te, ce) => {
    var E = Qu();
    let A, X;
    var oe = c(E);
    {
      var Ee = (Ie) => {
        var tt = Zu();
        P(() => ke(tt, "src", `/t/${n(Te).s ?? ""}.webp`)), k(Ie, tt);
      };
      W(oe, (Ie) => {
        n(ce) === n(h) && Ie(Ee);
      });
    }
    var _e = d(oe, 2);
    let he;
    P(
      (Ie, tt) => {
        A = Ae(E, 1, "frame svelte-5g1i2z", null, A, { cover: n(ce) === n(h) }), X = bt(E, "", X, Ie), ke(_e, "src", `/d/${n(Te).s ?? ""}.webp`), he = Ae(_e, 1, "svelte-5g1i2z", null, he, tt);
      },
      [
        () => ({
          left: `${n(Z)[n(ce)].x ?? ""}px`,
          top: `${n(Z)[n(ce)].y ?? ""}px`,
          width: `${n(Z)[n(ce)].w ?? ""}px`,
          height: `${n(Z)[n(ce)].h ?? ""}px`,
          "--flight": n(ce) === n(h) ? j(n(Z)[n(ce)]) : null
        }),
        () => ({ loaded: n(_).has(n(Te).id) })
      ]
    ), te("click", E, () => we(n(Te))), fn("load", _e, () => y(_, new Set(n(_)).add(n(Te).id), !0)), k(ee, E);
  });
  var de = d(ae, 2);
  bt(de, "", {}, { width: "44px", left: "14px" });
  var fe = c(de);
  on(fe, (ee) => cn?.(ee));
  var me = d(de, 2);
  bt(me, "", {}, { width: "44px", right: "14px" });
  var Ce = c(me);
  on(Ce, (ee) => cn?.(ee)), mr(Se, (ee) => y(p, ee), () => n(p)), P(() => {
    ye = Ae(Se, 1, "glass pane svelte-5g1i2z", null, ye, { resting: n(G), leaving: n(F) }), ke(Se, "aria-label", n(g)), fe.disabled = !i(), Ce.disabled = !l();
  }), te("click", fe, () => C(-1)), te("click", Ce, () => C(1)), aa(Se, "clientWidth", (ee) => y(w, ee)), aa(Se, "clientHeight", (ee) => y(b, ee)), k(e, Se), ot();
}
gt(["click"]);
var td = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), nd = /* @__PURE__ */ T(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), rd = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), ad = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), sd = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function id(e, t) {
  lt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function i() {
    y(a, !0), y(s, null);
    try {
      y(r, await ft.probe(), !0);
    } catch (h) {
      y(s, String(h), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = sd(), u = c(l), o = c(u), f = d(u, 2);
  {
    var v = (h) => {
      var w = td(), b = c(w);
      P(() => x(b, n(s))), k(h, w);
    }, m = (h) => {
      var w = vn(), b = Be(w);
      {
        var p = (S) => {
          var R = nd(), L = d(c(R), 2);
          P(
            (z) => x(L, ` above are formats the header
        reader cannot measure (${z ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), k(S, R);
        }, _ = (S) => {
          var R = rd(), L = c(R), z = c(L), Q = d(L, 2), Z = c(Q);
          P(
            (ie) => {
              x(z, ie), x(Z, n(r).command);
            },
            [() => De(n(r).worklist)]
          ), k(S, R);
        };
        W(b, (S) => {
          n(r).worklist === 0 ? S(p) : S(_, -1);
        });
      }
      k(h, w);
    }, g = (h) => {
      var w = ad(), b = c(w);
      P(() => x(b, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), k(h, w);
    };
    W(f, (h) => {
      n(s) ? h(v) : n(r) ? h(m, 1) : h(g, -1);
    });
  }
  P(() => {
    u.disabled = n(a), x(o, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), te("click", u, i), k(e, l), ot();
}
gt(["click"]);
var ld = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), od = /* @__PURE__ */ T('<pre class="svelte-1xjbga"> </pre>'), cd = /* @__PURE__ */ T('<div><div class="row svelte-1xjbga"><span class="mark svelte-1xjbga"><!></span> <span class="name svelte-1xjbga"> </span> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span></div> <!></div>'), ud = /* @__PURE__ */ T(
  `<p class="bad svelte-1xjbga"> </p> <p class="muted svelte-1xjbga">Nothing was lost. The tiles are whatever the last complete rebuild left,
        and the snapshot above — if it got that far — still stands.</p>`,
  1
), dd = /* @__PURE__ */ T('<p class="svelte-1xjbga">Done. The grid is showing the tile set your rules and overrides describe.</p>'), fd = /* @__PURE__ */ T('<p class="muted svelte-1xjbga">Safe to close — this runs in the server, not in this tab.</p>'), vd = /* @__PURE__ */ T(`<div class="rollback svelte-1xjbga"><div class="head svelte-1xjbga">roll back to before this run</div> <p class="muted svelte-1xjbga">That snapshot is the state this run applied. To undo a triage session,
          restore the one <em>before</em> it — stop the grid first, the command
          refuses while it is up.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></div>`), hd = /* @__PURE__ */ T('<div class="scrim svelte-1xjbga"></div> <div class="popup svelte-1xjbga" role="dialog" aria-label="Apply triage to the grid"><div class="top svelte-1xjbga"><strong>Apply triage to the grid</strong> <span class="spacer svelte-1xjbga"></span> <span class="muted svelte-1xjbga"> </span> <button class="link svelte-1xjbga">close</button></div> <!> <!> <!> <!></div>', 1), pd = /* @__PURE__ */ T(
  `<div class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <button class="link svelte-1xjbga">last run</button> <p class="muted note svelte-1xjbga">Snapshots the triage state, rebuilds the tiles, and drops the counts this
    server cached. Nothing leaves the grid until this runs.</p></div> <!>`,
  1
);
function gd(e, t) {
  lt(t, !0);
  let r = /* @__PURE__ */ $(null), a = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const l = /* @__PURE__ */ Y(() => n(r)?.state === "running"), u = /* @__PURE__ */ Y(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null);
  async function o() {
    try {
      const S = await ft.rebuildStatus();
      y(r, S, !0), y(s, null), S.state === "done" && S.started_at !== n(i) && (y(i, S.started_at, !0), t.oncomplete?.());
    } catch (S) {
      y(s, String(S), !0);
    }
  }
  Mn(() => {
    o();
  }), At(() => {
    if (!n(l)) return;
    const S = setInterval(o, 700);
    return () => clearInterval(S);
  });
  async function f() {
    y(a, !0), y(s, null);
    try {
      y(r, await ft.rebuild(), !0);
    } catch (S) {
      y(s, String(S), !0);
    }
  }
  function v(S) {
    S.key === "Escape" && y(a, !1);
  }
  var m = pd();
  fn("keydown", kn, v);
  var g = Be(m), h = c(g), w = c(h), b = d(h, 2), p = d(g, 2);
  {
    var _ = (S) => {
      var R = hd(), L = Be(R), z = d(L, 2), Q = c(z), Z = d(c(Q), 4), ie = c(Z), q = d(Z, 2), U = d(Q, 2);
      {
        var re = (O) => {
          var F = ld(), B = c(F);
          P(() => x(B, n(s))), k(O, F);
        };
        W(U, (O) => {
          n(s) && O(re);
        });
      }
      var j = d(U, 2);
      He(j, 17, () => n(r)?.steps ?? [], Ot, (O, F) => {
        var B = cd();
        let ne;
        var C = c(B), V = c(C), se = c(V);
        {
          var we = (ce) => {
            var E = On("✓");
            k(ce, E);
          }, Se = (ce) => {
            var E = On("✕");
            k(ce, E);
          }, ye = (ce) => {
            var E = On("·");
            k(ce, E);
          }, ae = (ce) => {
            var E = On(" ");
            k(ce, E);
          };
          W(se, (ce) => {
            n(F).state === "done" ? ce(we) : n(F).state === "failed" ? ce(Se, 1) : n(F).state === "running" ? ce(ye, 2) : ce(ae, -1);
          });
        }
        var de = d(V, 2), fe = c(de), me = d(de, 4), Ce = c(me), ee = d(C, 2);
        {
          var Te = (ce) => {
            var E = od(), A = c(E);
            P((X) => x(A, X), [() => n(F).log.join(`
`)]), k(ce, E);
          };
          W(ee, (ce) => {
            n(F).log.length && ce(Te);
          });
        }
        P(() => {
          ne = Ae(B, 1, "step svelte-1xjbga", null, ne, {
            on: n(F).state === "running",
            bad: n(F).state === "failed"
          }), x(fe, n(F).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), x(Ce, n(F).seconds === null ? "" : n(F).seconds + "s");
        }), k(O, B);
      });
      var N = d(j, 2);
      {
        var K = (O) => {
          var F = ud(), B = Be(F), ne = c(B);
          P(() => x(ne, n(r).error)), k(O, F);
        }, I = (O) => {
          var F = dd();
          k(O, F);
        }, G = (O) => {
          var F = fd();
          k(O, F);
        };
        W(N, (O) => {
          n(r)?.state === "failed" ? O(K) : n(r)?.state === "done" ? O(I, 1) : n(l) && O(G, 2);
        });
      }
      var ue = d(N, 2);
      {
        var be = (O) => {
          var F = vd(), B = d(c(F), 6), ne = c(B);
          P(() => x(ne, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(O, F);
        };
        W(ue, (O) => {
          n(u) && O(be);
        });
      }
      P(() => x(ie, `${n(r)?.seconds ?? 0 ?? ""}s`)), te("click", L, () => y(a, !1)), te("click", q, () => y(a, !1)), k(S, R);
    };
    W(p, (S) => {
      n(a) && S(_);
    });
  }
  P(() => {
    h.disabled = n(l), x(w, n(l) ? "applying…" : "Apply to grid"), b.disabled = !n(r) || n(r).state === "idle";
  }), te("click", h, f), te("click", b, () => y(a, !0)), k(e, m), ot();
}
gt(["click"]);
var _d = /* @__PURE__ */ T('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), Os = /* @__PURE__ */ T("<option> </option>"), bd = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), md = /* @__PURE__ */ T('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), wd = /* @__PURE__ */ T('<div class="none muted svelte-bqi9ky"> </div>'), yd = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><!></div>');
function kd(e, t) {
  lt(t, !0);
  let r = ve(t, "candidate", 3, null), a = ve(t, "saving", 3, !1);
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
  }, l = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), u = /* @__PURE__ */ Y(() => r() ? i[r().column] ?? ["="] : ["="]), o = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null");
  function f(b, p) {
    const _ = { ...r(), [b]: p };
    if (b === "column") {
      const S = i[p] ?? ["="];
      S.includes(_.op) || (_.op = S[0]), _.value = l.has(p) ? 0 : "";
    }
    b === "op" && p === "is null" && (_.value = null), b === "value" && l.has(_.column) && (_.value = Number(p) || 0), t.onedit(_);
  }
  var v = yd(), m = c(v);
  {
    var g = (b) => {
      var p = _d(), _ = c(p), S = c(_), R = d(_, 2), L = c(R);
      P(() => {
        x(S, `${t.screen.title ?? ""} does not save a rule.`), x(L, t.screen.blurb);
      }), k(b, p);
    }, h = (b) => {
      var p = md(), _ = Be(p), S = c(_);
      He(S, 21, () => s, Ot, (B, ne) => {
        var C = Os(), V = c(C), se = {};
        P(() => {
          x(V, n(ne)), se !== (se = n(ne)) && (C.value = (C.__value = n(ne)) ?? "");
        }), k(B, C);
      });
      var R;
      Wr(S);
      var L = d(S, 2);
      He(L, 21, () => n(u), Ot, (B, ne) => {
        var C = Os(), V = c(C), se = {};
        P(() => {
          x(V, n(ne)), se !== (se = n(ne)) && (C.value = (C.__value = n(ne)) ?? "");
        }), k(B, C);
      });
      var z;
      Wr(L);
      var Q = d(L, 2);
      {
        var Z = (B) => {
          var ne = bd();
          P(() => or(ne, r().value ?? "")), te("input", ne, (C) => f("value", C.currentTarget.value)), k(B, ne);
        };
        W(Q, (B) => {
          n(o) && B(Z);
        });
      }
      var ie = d(Q, 2), q = c(ie);
      q.value = q.__value = "exclude";
      var U = d(q);
      U.value = U.__value = "include";
      var re;
      Wr(ie);
      var j = d(ie, 2), N = c(j);
      N.value = N.__value = "end";
      var K = d(N);
      K.value = K.__value = "0";
      var I;
      Wr(j);
      var G = d(j, 2), ue = c(G), be = d(G, 2), O = d(_, 2), F = c(O);
      P(
        (B, ne) => {
          R !== (R = r().column) && (S.value = (S.__value = r().column) ?? "", Rr(S, r().column)), z !== (z = r().op) && (L.value = (L.__value = r().op) ?? "", Rr(L, r().op)), re !== (re = r().decision ?? "exclude") && (ie.value = (ie.__value = r().decision ?? "exclude") ?? "", Rr(ie, r().decision ?? "exclude")), I !== (I = B) && (j.value = (j.__value = B) ?? "", Rr(j, B)), G.disabled = a(), x(ue, a() ? "saving…" : "Confirm"), x(F, `${ne ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => hu(r())
        ]
      ), te("change", S, (B) => f("column", B.currentTarget.value)), te("change", L, (B) => f("op", B.currentTarget.value)), te("change", ie, (B) => f("decision", B.currentTarget.value)), te("change", j, (B) => f("at", B.currentTarget.value)), te("click", G, function(...B) {
        t.onconfirm?.apply(this, B);
      }), te("click", be, function(...B) {
        t.onclear?.apply(this, B);
      }), k(b, p);
    }, w = (b) => {
      var p = wd(), _ = c(p);
      P(() => x(_, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), k(b, p);
    };
    W(m, (b) => {
      t.screen.rule === !1 ? b(g) : r() ? b(h, 1) : b(w, -1);
    });
  }
  k(e, v), ot();
}
gt(["change", "input", "click"]);
var xd = /* @__PURE__ */ T('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), Sd = /* @__PURE__ */ T('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), Ed = /* @__PURE__ */ T('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), Td = /* @__PURE__ */ T('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function Md(e, t) {
  lt(t, !0);
  let r = ve(t, "rules", 19, () => []), a = ve(t, "unmatched", 3, null), s = ve(t, "busy", 3, !1);
  var i = Td(), l = c(i), u = d(c(l)), o = c(u), f = d(l, 2);
  {
    var v = (w) => {
      var b = xd();
      k(w, b);
    };
    W(f, (w) => {
      r().length === 0 && w(v);
    });
  }
  var m = d(f, 2);
  He(m, 19, r, (w) => w.id, (w, b, p) => {
    var _ = Sd();
    let S;
    var R = c(_), L = c(R), z = c(L), Q = d(L, 2), Z = c(Q), ie = d(Q, 2), q = c(ie), U = d(R, 2), re = c(U), j = c(re), N = d(re, 2), K = c(N), I = d(N, 4), G = d(I, 2), ue = d(G, 2);
    P(
      (be, O) => {
        S = Ae(_, 1, "rule svelte-aof9c2", null, S, { exclude: n(b).decision === "exclude" }), x(z, n(p)), x(Z, n(b).predicate), x(q, n(b).decision), x(j, `${be ?? ""} paths`), x(K, O), I.disabled = s() || n(p) === 0, G.disabled = s() || n(p) === r().length - 1, ue.disabled = s();
      },
      [
        () => De(n(b).paths),
        () => kt(n(b).bytes)
      ]
    ), te("click", I, () => t.onmove(n(b), n(p) - 1)), te("click", G, () => t.onmove(n(b), n(p) + 1)), te("click", ue, () => t.ondelete(n(b))), k(w, _);
  });
  var g = d(m, 2);
  {
    var h = (w) => {
      var b = Ed(), p = d(c(b), 2), _ = c(p), S = c(_), R = d(_, 2), L = c(R);
      P(
        (z, Q) => {
          x(S, `${z ?? ""} paths`), x(L, Q);
        },
        [
          () => De(a().paths),
          () => kt(a().bytes)
        ]
      ), k(w, b);
    };
    W(g, (w) => {
      a() && w(h);
    });
  }
  P(() => x(o, `${r().length ?? ""} rules · top-down, first match wins`)), k(e, i), ot();
}
gt(["click"]);
function rs(e) {
  return e.k ?? e.s;
}
function Ur(e) {
  return { key: rs(e), ids: (e.m ?? [e]).map((t) => t.id) };
}
function Ad(e, t) {
  const r = new Map(t.map((i) => [i.key, i.ids]));
  let a = !1;
  const s = e.map((i) => {
    const l = r.get(i.key);
    return l === void 0 || Rd(i.ids, l) ? i : (a = !0, { key: i.key, ids: l });
  });
  return a ? s : e;
}
function Rd(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Pd(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Ls(e, t, r) {
  if (!r) {
    const s = new Set(t.map((i) => i.key));
    return e.filter((i) => !s.has(i.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function jd(e) {
  return {
    stacks: e.length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function Cd(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${qi(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function qi(e) {
  return e.on ? "on" + (e.strictness === null && e.linkage === null ? "" : ` strictness=${e.strictness} linkage=${e.linkage}`) : "off";
}
function Nd(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return Cd(e) + `
` + r;
}
const Is = 2500, zd = 1, Od = 2, Fs = 4, Ld = 3e7, qn = /* @__PURE__ */ new WeakMap();
function Ds(e) {
  return qn.get(e).photo.getBoundingClientRect();
}
function Id(e, t, r) {
  const a = [], s = [], i = /* @__PURE__ */ new Map(), l = [], u = [];
  let o = 0, f = Nn, v = null, m = null, g = null, h = !1, w = !1, b = 0, p = 0, _ = 0, S = r.onState || (() => {
  });
  function R(E) {
    b <= 0 || (o = Xu(a, o, b, E, (A, X, oe) => {
      s.push({ top: f, height: oe, from: A, to: X }), f += oe + Ns;
    }), z());
  }
  function L() {
    if (m === null || h || b <= 0 || o >= m) return 0;
    const E = s.length ? o / s.length : Math.max(1, b / la), A = s.length ? (f - Nn) / s.length : la + Ns, X = Math.round((m - o) / E * A);
    return Math.max(0, Math.min(X, Ld - f));
  }
  function z() {
    e.style.height = f + L() + "px", t.style.top = Math.max(0, f - 1) + "px";
  }
  function Q() {
    return window.scrollY - e.offsetTop;
  }
  function Z() {
    const E = l.pop();
    if (E) return E;
    const A = document.createElement("div");
    A.className = "tile", A.tabIndex = -1;
    const X = document.createElement("div");
    X.className = "deck", X.style.height = Nn + "px";
    const oe = [];
    for (let he = 0; he < Bi; he++) {
      const Ie = document.createElement("div");
      Ie.className = "card", Ie.hidden = !0, oe.push(Ie);
    }
    for (let he = oe.length - 1; he >= 0; he--) X.appendChild(oe[he]);
    A.appendChild(X);
    const Ee = document.createElement("div");
    Ee.className = "tile-photo";
    const _e = document.createElement("img");
    return _e.decoding = "async", _e.draggable = !1, _e.addEventListener("load", () => A.classList.add("loaded")), _e.addEventListener("error", () => A.classList.add("missing")), Ee.appendChild(_e), A.appendChild(Ee), qn.set(A, { img: _e, photo: Ee, strip: X, cards: oe, above: 0 }), r.extend && r.extend(A), A;
  }
  function ie(E, A) {
    const { img: X, photo: oe } = qn.get(A);
    X.removeAttribute("src"), A.classList.remove("loaded", "missing", "error"), oe.style.backgroundImage = "", A.remove(), i.delete(E), l.push(A);
  }
  function q(E, A, X) {
    const oe = qn.get(E), Ee = Ju(A.n, X);
    oe.above = Ee.length ? Nn : 0, oe.strip.hidden = Ee.length === 0;
    for (let _e = 0; _e < oe.cards.length; _e++) {
      const he = Ee[_e];
      oe.cards[_e].hidden = he === void 0, he !== void 0 && (oe.cards[_e].style.top = he.top + "px", oe.cards[_e].style.left = he.inset + "px", oe.cards[_e].style.right = he.inset + "px", oe.cards[_e].style.opacity = String(he.opacity));
    }
  }
  function U(E, A, X, oe, Ee, _e) {
    let he = i.get(E);
    const Ie = a[E];
    if (!he) {
      he = Z(), he.dataset.index = String(E);
      const nt = qn.get(he).img;
      q(he, Ie, oe), nt.fetchPriority = _e ? "high" : "low", nt.src = "/t/" + Ie.s + ".webp", u.push(E), r.fill && r.fill(he, Ie), e.appendChild(he), i.set(E, he);
    }
    const { above: tt, photo: Xe } = qn.get(he);
    he.style.width = oe + "px", he.style.height = Ee + tt + "px", he.style.transform = "translate(" + A + "px," + (X - tt) + "px)", Xe.style.height = Ee + "px";
  }
  function re(E, A) {
    A.th && (A.url === void 0 && (A.url = r.thumbHash(A.th)), A.url && (qn.get(E).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function j() {
    _ = 0;
    for (const E of u) {
      const A = i.get(E);
      A && !A.classList.contains("loaded") && re(A, a[E]);
    }
    u.length = 0;
  }
  function N(E, A) {
    for (const X of Hi(E, a, b))
      U(X.index, X.x, E.top, X.w, E.height, A);
  }
  function K() {
    const E = window.innerHeight, A = Q(), X = Ba(s, A - E * zd, A + E * (1 + Od));
    if (!X) return;
    const oe = s[X[0]].from, Ee = s[X[1]].to;
    for (const [_e, he] of Array.from(i))
      (_e < oe || _e >= Ee) && ie(_e, he);
    for (let _e = X[0]; _e <= X[1]; _e++) {
      const he = s[_e];
      N(he, he.top < A + E && he.top + he.height > A);
    }
    u.length && !_ && (_ = requestAnimationFrame(j));
  }
  function I() {
    return b <= 0 ? !1 : f - (Q() + window.innerHeight) < Is;
  }
  let G = Promise.resolve();
  function ue() {
    return w || h || (w = !0, G = be()), G;
  }
  async function be() {
    const E = p;
    S({ loading: !0, count: a.length, exhausted: h, total: m, tiles: g });
    try {
      do {
        const A = await r.fetchPage(v);
        if (E !== p) return;
        for (const X of A.photos) a.push(X);
        v = A.next, h = v === null, typeof A.stacks == "number" ? (m = A.stacks, g = typeof A.total == "number" ? A.total : null) : typeof A.total == "number" && (m = A.total), R(h), K(), S({ loading: !0, count: a.length, exhausted: h, total: m, tiles: g });
      } while (!h && I());
    } catch (A) {
      E === p && S({ error: String(A) });
    } finally {
      E === p && (w = !1, S({ loading: !1, count: a.length, exhausted: h, total: m, tiles: g }));
    }
  }
  let O = 0;
  function F() {
    O || (O = requestAnimationFrame(() => {
      O = 0, K(), C && ae(), I() && ue();
    }));
  }
  function B() {
    const E = e.clientWidth;
    if (E === b) return;
    const A = Ba(s, Q(), Q()), X = A ? s[A[0]].from : 0;
    b = E;
    for (const [Ee, _e] of Array.from(i)) ie(Ee, _e);
    s.length = 0, o = 0, f = Nn, R(h), K();
    const oe = s.find((Ee) => Ee.to > X);
    oe && window.scrollTo(0, oe.top + e.offsetTop), I() && ue();
  }
  let ne = !1, C = null, V = 0, se = null, we = !1;
  function Se(E, A) {
    const X = e.getBoundingClientRect();
    return { x: E - X.left, y: A - X.top };
  }
  function ye(E) {
    se || (se = document.createElement("div"), se.className = "marquee", e.appendChild(se)), se.hidden = !1, se.style.width = E.right - E.left + "px", se.style.height = E.bottom - E.top + "px", se.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function ae() {
    if (!C) return;
    const { x: E, y: A } = Se(C.cx, C.cy);
    if (!C.live) {
      if (Math.abs(E - C.ax) < Fs && Math.abs(A - C.ay) < Fs) return;
      C.live = !0, r.sweepStart(C.index === null ? null : a[C.index], C.index);
    }
    const X = {
      left: Math.min(C.ax, E),
      right: Math.max(C.ax, E),
      top: Math.min(C.ay, A),
      bottom: Math.max(C.ay, A)
    };
    ye(X), r.sweepMove(zs(s, a, b, X).map((oe) => a[oe]));
  }
  function de(E) {
    if (we = !1, !ne || E.button !== 0 || E.shiftKey) return;
    const { x: A, y: X } = Se(E.clientX, E.clientY), oe = zs(s, a, b, { left: A, top: X, right: A, bottom: X });
    C = {
      ax: A,
      ay: X,
      cx: E.clientX,
      cy: E.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", fe), window.addEventListener("pointerup", me), window.addEventListener("pointercancel", me);
  }
  function fe(E) {
    C && (C.cx = E.clientX, C.cy = E.clientY, !V && (V = requestAnimationFrame(() => {
      V = 0, ae();
    })));
  }
  function me(E) {
    if (!C) return;
    window.removeEventListener("pointermove", fe), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", me), cancelAnimationFrame(V), V = 0, C.cx = E.clientX, C.cy = E.clientY, ae();
    const A = C.live;
    C = null, se && (se.hidden = !0), A && (we = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", de);
  function Ce(E) {
    if (we) {
      we = !1;
      return;
    }
    const A = E.target.closest(".tile");
    if (!A || !e.contains(A)) return;
    const X = Number(A.dataset.index), oe = a[X];
    oe && r.activate && r.activate(oe, E, A, X);
  }
  e.addEventListener("click", Ce), window.addEventListener("scroll", F, { passive: !0 });
  let ee = 0;
  const Te = new ResizeObserver(() => {
    clearTimeout(ee), ee = setTimeout(B, 100);
  });
  Te.observe(e);
  const ce = new IntersectionObserver(
    (E) => {
      E.some((A) => A.isIntersecting) && ue();
    },
    { rootMargin: "0px 0px " + Is + "px 0px" }
  );
  return ce.observe(t), b = e.clientWidth, ue(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      p++, w = !1;
      for (const [E, A] of Array.from(i)) ie(E, A);
      a.length = 0, s.length = 0, u.length = 0, o = 0, f = Nn, v = null, m = null, g = null, h = !1, e.style.height = "0px", window.scrollTo(0, 0), ue();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const A = typeof E == "number" ? E : null;
      A !== m && (m = A, z(), S({ total: m }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [E, A] of i) r.fill(A, a[E]);
    },
    // Walk to one tile: read pages until it has a box, scroll the sheet so it
    // sits in the middle of the window, mount it, and hand back the item with
    // the element it was mounted into.
    //
    // Not `reveal`: that word is taken, and it means Explorer everywhere else in
    // this codebase. The overlay steps with this, and stepping *is* this scroll:
    // the tile the pane is drawing is the tile behind the pane, so the flight
    // has a real rect to leave from on every step rather than only on the first,
    // running off the loaded end pages the same way scrolling always has, and
    // closing the overlay leaves the reader where the walk ended.
    //
    // `packed` and not `items.length`, because a trailing partial row is held
    // back until the page after it — an item can be read and still have no box.
    async walkTo(E) {
      for (; E >= o && !h; ) {
        const Ee = o;
        if (await ue(), o === Ee) break;
      }
      const A = s.find((Ee) => Ee.to > E);
      if (!A) return null;
      const X = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + A.top - X)), K();
      const oe = i.get(E);
      return oe ? { item: a[E], tile: oe } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      i.get(E)?.focus();
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      ne = E;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, A) {
      return a.slice(Math.min(E, A), Math.max(E, A) + 1);
    },
    // Re-bind one already-mounted item, for an override toggle that changed it.
    refresh(E) {
      for (const [A, X] of i)
        a[A] === E && r.fill && r.fill(X, E);
    },
    destroy() {
      p++, e.removeEventListener("click", Ce), e.removeEventListener("pointerdown", de), window.removeEventListener("pointermove", fe), window.removeEventListener("pointerup", me), window.removeEventListener("pointercancel", me), window.removeEventListener("scroll", F), Te.disconnect(), ce.disconnect(), clearTimeout(ee), cancelAnimationFrame(_), cancelAnimationFrame(V), se?.remove();
    }
  };
}
var Fd = /* @__PURE__ */ T('<main id="canvas"><div id="sentinel"></div></main>');
function Dd(e, t) {
  lt(t, !0);
  let r = ve(t, "key", 3, ""), a = ve(t, "total", 3, null), s = ve(t, "triage", 3, !1), i = ve(t, "excludedDirs", 19, () => []), l = ve(t, "selecting", 3, !1), u = ve(t, "selectedKeys", 19, () => []), o = ve(t, "onActivate", 3, () => {
  }), f = ve(t, "onOverride", 3, async () => null), v = ve(t, "onExcludeFolder", 3, () => {
  }), m = ve(t, "onState", 3, () => {
  }), g = ve(t, "onSweepStart", 3, () => {
  }), h = ve(t, "onSweepMove", 3, () => {
  }), w = ve(t, "onSweepEnd", 3, () => {
  }), b = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), _ = null, S = "";
  const R = /* @__PURE__ */ Y(() => new Set(u())), L = { null: "exclude", exclude: "include", include: "clear" };
  function z(O) {
    const F = O.toLowerCase().startsWith(wr.toLowerCase()) ? O.slice(wr.length + 1) : O;
    return F.length > 64 ? "…" + F.slice(-64) : F;
  }
  function Q(O) {
    const F = document.createElement("div");
    F.className = "tile-path", O.appendChild(F);
    const B = document.createElement("button");
    B.className = "chip", B.type = "button", O.appendChild(B);
    const ne = document.createElement("button");
    ne.className = "dirchip", ne.type = "button", ne.textContent = "dir", O.appendChild(ne);
  }
  function Z(O, F) {
    const B = O.querySelector(".tile-path");
    B && (B.textContent = F.p ? z(F.p) : "");
    const ne = O.querySelector(".dirchip");
    if (ne) {
      const V = Li(F.p ?? ""), se = V !== "" && ns(i(), V);
      ne.hidden = V === "", ne.disabled = se, ne.dataset.state = se ? "exclude" : "none", ne.title = se ? `already excluded: ${V}` : `exclude everything under ${V}, subfolders included — one exclude rule at the end of the order`;
    }
    const C = O.querySelector(".chip");
    C && (C.dataset.state = F.o || "none", C.textContent = F.o === "exclude" ? "drop" : F.o === "include" ? "keep" : "·", C.title = F.o === "exclude" ? "overridden: excluded — click to keep" : F.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function ie(O) {
    const F = document.createElement("span");
    F.className = "tick", O.appendChild(F);
  }
  function q(O, F) {
    O.dataset.selected = n(R).has(rs(F)) ? "on" : "off";
  }
  Mn(() => (_ = Id(n(b), n(p), {
    fetchPage: (O) => t.fetchPage(O),
    thumbHash: Ci,
    extend: s() ? Q : ie,
    fill: s() ? Z : q,
    onState: (O) => m()(O),
    sweepStart: (O, F) => g()(O, F),
    sweepMove: (O) => h()(O),
    sweepEnd: () => w()(),
    activate: async (O, F, B, ne) => {
      if (F.target.closest(".dirchip")) {
        v()(O);
        return;
      }
      if (!F.target.closest(".chip")) {
        o()(O, B, ne, F.shiftKey);
        return;
      }
      const C = L[O.o ?? "null"];
      O.o = await f()(O, C), Z(B, O);
    }
  }), S = r(), _.setSweeping(l()), () => _?.destroy())), At(() => {
    _?.setSweeping(l());
  }), At(() => {
    const O = r(), F = a();
    _ && (O !== S && (S = O, _.reset()), _.setTotal(F));
  });
  function U(O) {
    return _?.walkTo(O);
  }
  function re(O) {
    _?.focus(O);
  }
  function j(O, F) {
    return _?.itemsBetween(O, F) ?? [];
  }
  let N = "";
  At(() => {
    const O = i().join(`
`);
    !_ || O === N || (N = O, _.refill());
  });
  let K = null;
  At(() => {
    const O = u();
    !_ || O === K || (K = O, _.refill());
  });
  var I = { walkTo: U, focusTile: re, itemsBetween: j }, G = Fd();
  let ue;
  var be = c(G);
  return mr(be, (O) => y(p, O), () => n(p)), mr(G, (O) => y(b, O), () => n(b)), P(() => ue = Ae(G, 1, "", null, ue, { selecting: l() })), k(e, G), ot(I);
}
var Bd = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Hd = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), qd = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Kd = /* @__PURE__ */ T('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), Wd = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), Ud = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Yd = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Gd(e, t) {
  lt(t, !0);
  let r = ve(t, "rows", 19, () => []), a = ve(t, "rules", 19, () => []), s = ve(t, "root", 3, null), i = ve(t, "picked", 3, null), l = ve(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const u = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function o(b) {
    return t.screen.label ? t.screen.label(b) : b.key;
  }
  const f = /* @__PURE__ */ Y(() => new Map(r().map((b) => [
    b.key,
    t.screen.rule === !1 ? null : Ii(a(), t.screen.toRule(b, s()))
  ]))), v = { exclude: "✕", include: "✓" }, m = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var g = vn(), h = Be(g);
  {
    var w = (b) => {
      var p = Yd(), _ = c(p), S = c(_), R = c(S);
      {
        var L = (U) => {
          var re = Bd();
          k(U, re);
        };
        W(R, (U) => {
          n(u) && U(L);
        });
      }
      var z = d(R), Q = c(z), Z = d(z, 3);
      {
        var ie = (U) => {
          var re = Hd(), j = c(re);
          P(() => x(j, t.screen.heading[1])), k(U, re);
        };
        W(Z, (U) => {
          t.screen.heading[1] && U(ie);
        });
      }
      var q = d(_);
      He(q, 23, r, (U) => U.key, (U, re, j) => {
        const N = /* @__PURE__ */ Y(() => n(f).get(n(re).key));
        var K = Ud();
        let I;
        var G = c(K);
        {
          var ue = (fe) => {
            const me = /* @__PURE__ */ Y(() => l().has(n(re).key));
            var Ce = qd(), ee = c(Ce);
            let Te;
            var ce = c(ee);
            P(
              (E) => {
                Te = Ae(ee, 1, "tick svelte-1v3p82v", null, Te, { on: n(me) }), ke(ee, "aria-checked", n(me)), ke(ee, "aria-label", `select ${E ?? ""}`), x(ce, n(me) ? "✓" : "");
              },
              [() => o(n(re))]
            ), te("click", ee, (E) => {
              E.stopPropagation(), t.oncheck(n(re), n(j), E.shiftKey);
            }), k(fe, Ce);
          };
          W(G, (fe) => {
            n(u) && fe(ue);
          });
        }
        var be = d(G), O = c(be);
        let F;
        var B = c(O), ne = d(O), C = d(ne);
        {
          var V = (fe) => {
            var me = Kd();
            k(fe, me);
          };
          W(C, (fe) => {
            n(re).scope === "whole inventory" && fe(V);
          });
        }
        var se = d(be), we = c(se), Se = d(se), ye = c(Se), ae = d(Se);
        {
          var de = (fe) => {
            var me = Wd(), Ce = c(me);
            P(() => x(Ce, n(re).detail ?? "")), k(fe, me);
          };
          W(ae, (fe) => {
            t.screen.heading[1] && fe(de);
          });
        }
        P(
          (fe, me, Ce) => {
            I = Ae(K, 1, "svelte-1v3p82v", null, I, {
              picked: i() === n(re).key,
              clickable: t.screen.sheet !== !1
            }), F = Ae(O, 1, "mark svelte-1v3p82v", null, F, {
              exclude: n(N) === "exclude",
              include: n(N) === "include"
            }), ke(O, "title", m[n(N)] ?? ""), x(B, v[n(N)] ?? ""), x(ne, `${fe ?? ""} `), x(we, me), x(ye, Ce);
          },
          [
            () => o(n(re)),
            () => De(n(re).paths),
            () => kt(n(re).bytes)
          ]
        ), te("click", K, () => t.onpick(n(re))), k(U, K);
      }), P(() => x(Q, t.screen.heading[0] ?? "")), k(b, p);
    };
    W(h, (b) => {
      r().length && b(w);
    });
  }
  k(e, g), ot();
}
gt(["click"]);
var Vd = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"> </button>'), Xd = /* @__PURE__ */ T('<span class="twisty leaf svelte-pucy57">·</span>'), Jd = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), Zd = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), Qd = /* @__PURE__ */ T('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), $d = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), ef = /* @__PURE__ */ T('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), tf = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), nf = /* @__PURE__ */ T('<div class="tree svelte-pucy57"></div>');
function rf(e, t) {
  lt(t, !0);
  let r = ve(t, "version", 3, 0), a = ve(t, "excludedDirs", 19, () => []), s = ve(t, "picked", 3, null), i = ve(t, "busy", 3, !1), l = /* @__PURE__ */ $(Ue(/* @__PURE__ */ new Map())), u = /* @__PURE__ */ $(Ue(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ $(Ue(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ $(Ue(/* @__PURE__ */ new Set()));
  async function v(p) {
    y(o, new Set(n(o)).add(p), !0);
    const _ = await t.onload(p), S = new Map(n(l)), R = new Set(n(f));
    _ ? (S.set(p, _), R.delete(p)) : R.add(p), y(l, S, !0), y(f, R, !0), y(o, new Set([...n(o)].filter((L) => L !== p)), !0);
  }
  function m(p) {
    if (n(u).has(p)) {
      y(u, new Set([...n(u)].filter((_) => _ !== p)), !0);
      return;
    }
    y(u, new Set(n(u)).add(p), !0), n(l).has(p) || v(p);
  }
  let g = -1;
  At(() => {
    const p = r();
    if (p !== g) {
      g = p, n(u).has(t.root) || y(u, new Set(n(u)).add(t.root), !0);
      for (const _ of n(u)) v(_);
    }
  });
  const h = /* @__PURE__ */ Y(() => {
    const p = [], _ = (z, Q, Z, ie, q, U) => {
      const re = n(l).get(z), j = n(u).has(z);
      if (p.push({
        key: z,
        name: Q,
        depth: Z,
        paths: ie,
        bytes: q,
        deeper: U,
        expanded: j,
        here: re?.here ?? null,
        truncated: !!re?.truncated,
        loading: n(o).has(z),
        failed: n(f).has(z),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ns(a(), z)
      }), !(!j || !re))
        for (const N of re.children)
          _(N.path, N.name, Z + 1, N.paths, N.bytes, N.deeper);
    }, S = n(l).get(t.root), R = S ? S.children.reduce((z, Q) => z + Q.paths, 0) + S.here.paths : 0, L = S ? S.children.reduce((z, Q) => z + Q.bytes, 0) + S.here.bytes : 0;
    return _(t.root, t.root, 0, R, L, !0), p;
  }), w = 8;
  var b = nf();
  He(b, 21, () => n(h), (p) => p.key, (p, _) => {
    var S = tf(), R = Be(S);
    let L;
    var z = c(R);
    let Q;
    var Z = d(z, 2);
    {
      var ie = (C) => {
        var V = Vd(), se = c(V);
        P(() => {
          ke(V, "aria-expanded", n(_).expanded), ke(V, "aria-label", `${n(_).expanded ? "collapse" : "expand"} ${n(_).name ?? ""}`), ke(V, "title", n(_).expanded ? "collapse" : "expand"), x(se, n(_).loading ? "·" : n(_).expanded ? "▾" : "▸");
        }), te("click", V, () => m(n(_).key)), k(C, V);
      }, q = (C) => {
        var V = Xd();
        k(C, V);
      };
      W(Z, (C) => {
        n(_).deeper ? C(ie) : C(q, -1);
      });
    }
    var U = d(Z, 2);
    {
      var re = (C) => {
        var V = Jd(), se = c(V);
        P(() => x(se, n(_).key)), k(C, V);
      }, j = (C) => {
        var V = Zd(), se = c(V);
        P(() => {
          ke(V, "title", `Show every kept file under ${n(_).key ?? ""}`), x(se, n(_).name);
        }), te("click", V, () => t.onpick(n(_))), k(C, V);
      };
      W(U, (C) => {
        n(_).depth === 0 ? C(re) : C(j, -1);
      });
    }
    var N = d(U, 2), K = c(N), I = d(N, 2), G = c(I), ue = d(I, 2), be = d(R, 2);
    {
      var O = (C) => {
        var V = Qd();
        let se;
        P((we) => se = bt(V, "", se, we), [
          () => ({
            "padding-left": `${Math.min(n(_).depth, w) * 11 + 18}px`
          })
        ]), k(C, V);
      }, F = (C) => {
        var V = $d();
        let se;
        var we = c(V);
        P(
          (Se, ye, ae) => {
            se = bt(V, "", se, Se), x(we, `${ye ?? ""} directly here · ${ae ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(_).depth, w) * 11 + 18}px`
            }),
            () => De(n(_).here.paths),
            () => kt(n(_).here.bytes)
          ]
        ), k(C, V);
      };
      W(be, (C) => {
        n(_).expanded && n(_).failed ? C(O) : n(_).expanded && n(_).here && n(_).here.paths > 0 && C(F, 1);
      });
    }
    var B = d(be, 2);
    {
      var ne = (C) => {
        var V = ef();
        let se;
        P((we) => se = bt(V, "", se, we), [
          () => ({
            "padding-left": `${Math.min(n(_).depth, w) * 11 + 18}px`
          })
        ]), k(C, V);
      };
      W(B, (C) => {
        n(_).truncated && C(ne);
      });
    }
    P(
      (C, V, se) => {
        L = Ae(R, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(_).key,
          gone: n(_).excluded
        }), Q = bt(z, "", Q, C), x(K, V), x(G, se), ue.disabled = i() || n(_).excluded || n(_).depth === 0, ke(ue, "title", n(_).depth === 0 ? "The library root is not excludable from here." : n(_).excluded ? "already excluded" : `Exclude everything under ${n(_).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(_).depth, w) * 11}px` }),
        () => De(n(_).paths),
        () => kt(n(_).bytes)
      ]
    ), te("click", ue, () => t.onexclude(n(_))), k(p, S);
  }), k(e, b), ot();
}
gt(["click"]);
var af = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), sf = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), lf = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), of = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), cf = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), uf = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), df = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), ff = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function vf(e, t) {
  lt(t, !0);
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
        ["headerSide", "Sides", 0, (j) => Math.floor(j / 2), 1],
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
  }, i = [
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
  let u = /* @__PURE__ */ $(Ue(Jo())), o = /* @__PURE__ */ $(!0), f = /* @__PURE__ */ $(!1), v = /* @__PURE__ */ $(Ue(es())), m = /* @__PURE__ */ $(Ue(window.innerWidth));
  const g = (j) => n(v) === "light" ? j.light : j.dark, h = (j) => j in Kn ? Kn : yn, w = (j) => `rgba(${j.r}, ${j.g}, ${j.b}, ${j.a})`, b = /* @__PURE__ */ Y(() => JSON.stringify(n(u), null, 2));
  Mn(() => {
    const j = localStorage.getItem(r);
    if (j)
      try {
        y(u, ya(JSON.parse(j)), !0);
        return;
      } catch {
      }
    $a();
  });
  function p(j) {
    y(u, ya({ ...n(u), ...j }), !0), localStorage.setItem(r, JSON.stringify(n(u))), y(f, !1);
  }
  function _(j) {
    y(u, ya(j), !0), localStorage.setItem(r, JSON.stringify(n(u))), y(f, !1);
  }
  function S(j) {
    p({ [j]: h(j)[j] });
  }
  function R() {
    y(v, ts(n(v) === "dark" ? "light" : "dark"), !0);
  }
  async function L() {
    await navigator.clipboard.writeText(n(b)), y(f, !0);
  }
  var z = ff();
  let Q;
  var Z = c(z), ie = d(c(Z), 4), q = c(ie), U = d(Z, 2);
  {
    var re = (j) => {
      var N = df();
      {
        const ee = (ce, E = Yr, A = Yr, X = Yr) => {
          var oe = af();
          let Ee;
          P(() => {
            Ee = Ae(oe, 1, "undo svelte-1hh0fwb", null, Ee, { idle: !A() }), ke(oe, "aria-label", `Reset ${E() ?? ""}`);
          }), te("click", oe, function(..._e) {
            X()?.apply(this, _e);
          }), k(ce, oe);
        };
        var K = d(c(N), 2);
        He(K, 17, () => a, Ot, (ce, E) => {
          var A = lf(), X = c(A), oe = c(X), Ee = d(X, 2), _e = c(Ee), he = d(Ee, 2);
          He(he, 17, () => n(E).rows, Ot, (Ie, tt) => {
            var Xe = /* @__PURE__ */ Y(() => vr(n(tt), 5));
            let nt = () => n(Xe)[0], xt = () => n(Xe)[1], ct = () => n(Xe)[2], _t = () => n(Xe)[3], H = () => n(Xe)[4];
            const J = /* @__PURE__ */ Y(() => n(u)[nt()] !== h(nt())[nt()]), pe = /* @__PURE__ */ Y(() => typeof _t() == "function" ? _t()(n(m)) : _t());
            var Me = sf();
            let Ke;
            var Qe = c(Me), Ye = c(Qe), Fe = d(Qe, 2), qe = d(Fe, 2), Je = d(qe, 2);
            ee(Je, xt, () => n(J), () => () => S(nt())), P(() => {
              Ke = Ae(Me, 1, "row svelte-1hh0fwb", null, Ke, { moved: n(J) }), x(Ye, xt()), ke(Fe, "min", ct()), ke(Fe, "max", n(pe)), ke(Fe, "step", H()), ke(Fe, "aria-label", xt()), or(Fe, n(u)[nt()]), ke(qe, "min", ct()), ke(qe, "max", n(pe)), ke(qe, "step", H()), ke(qe, "aria-label", `${xt() ?? ""} value`), or(qe, n(u)[nt()]);
            }), te("input", Fe, (rt) => p({ [nt()]: Number(rt.currentTarget.value) })), te("input", qe, (rt) => p({ [nt()]: Number(rt.currentTarget.value) })), k(Ie, Me);
          }), P(() => {
            x(oe, n(E).title), x(_e, n(E).note);
          }), k(ce, A);
        });
        var I = d(K, 2), G = c(I), ue = d(I, 2), be = c(ue), O = d(ue, 2);
        He(O, 17, () => Xo, Ot, (ce, E) => {
          const A = /* @__PURE__ */ Y(() => g(n(E))), X = /* @__PURE__ */ Y(() => n(u)[n(A)]), oe = /* @__PURE__ */ Y(() => n(E).base[n(A)]);
          var Ee = cf(), _e = c(Ee), he = c(_e), Ie = d(he), tt = c(Ie), Xe = d(_e, 2), nt = c(Xe), xt = d(Xe, 2);
          He(xt, 17, () => i, Ot, (J, pe) => {
            var Me = /* @__PURE__ */ Y(() => vr(n(pe), 3));
            let Ke = () => n(Me)[0], Qe = () => n(Me)[1], Ye = () => n(Me)[2];
            const Fe = /* @__PURE__ */ Y(() => n(X)[Ke()] !== n(oe)[Ke()]);
            var qe = of();
            let Je;
            var rt = c(qe), $e = c(rt), xe = d(rt, 2), D = d(xe, 2), ge = d(D, 2);
            ee(ge, Qe, () => n(Fe), () => () => p({
              [n(A)]: { ...n(X), [Ke()]: n(oe)[Ke()] }
            })), P(() => {
              Je = Ae(qe, 1, "row svelte-1hh0fwb", null, Je, { moved: n(Fe) }), x($e, Qe()), ke(xe, "max", Ye()), ke(xe, "step", Ye() === 1 ? 0.01 : 1), ke(xe, "aria-label", `${n(v) ?? ""} ${s[n(E).dark].title ?? ""} ${Qe() ?? ""}`), or(xe, n(X)[Ke()]), ke(D, "max", Ye()), ke(D, "step", Ye() === 1 ? 0.01 : 1), ke(D, "aria-label", `${n(v) ?? ""} ${s[n(E).dark].title ?? ""} ${Qe() ?? ""} value`), or(D, n(X)[Ke()]);
            }), te("input", xe, (je) => p({
              [n(A)]: {
                ...n(X),
                [Ke()]: Number(je.currentTarget.value)
              }
            })), te("input", D, (je) => p({
              [n(A)]: {
                ...n(X),
                [Ke()]: Number(je.currentTarget.value)
              }
            })), k(J, qe);
          });
          var ct = d(xt, 2);
          let _t;
          var H = c(ct);
          P(
            (J, pe) => {
              x(he, `${s[n(E).dark].title ?? ""} `), x(tt, n(v)), x(nt, s[n(E).dark].note), _t = bt(ct, "", _t, J), x(H, pe);
            },
            [
              () => ({ background: w(n(X)) }),
              () => w(n(X))
            ]
          ), k(ce, Ee);
        });
        var F = d(O, 2), B = d(c(F), 4);
        let Te;
        var ne = c(B), C = c(ne), V = d(ne, 2);
        ee(V, () => "Blur at the edge", () => n(u).blurEdge !== Kn.blurEdge, () => () => S("blurEdge"));
        var se = d(F, 2), we = d(c(se), 4);
        He(we, 21, () => l, Ot, (ce, E) => {
          var A = /* @__PURE__ */ Y(() => vr(n(E), 2));
          let X = () => n(A)[0], oe = () => n(A)[1];
          var Ee = uf(), _e = c(Ee), he = c(_e), Ie = d(_e);
          P(() => {
            x(he, X()), x(Ie, ` — ${oe() ?? ""}`);
          }), k(ce, Ee);
        });
        var Se = d(se, 2), ye = d(c(Se), 4), ae = c(ye), de = d(ae, 2), fe = d(de, 2), me = c(fe), Ce = d(ye, 2);
        P(() => {
          x(G, `The five colours below are per theme, and you are editing the ${n(v) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), x(be, `Edit the ${n(v) === "dark" ? "light" : "dark"} colours`), Te = Ae(B, 1, "row toggle svelte-1hh0fwb", null, Te, { moved: n(u).blurEdge !== Kn.blurEdge }), jo(C, n(u).blurEdge), x(me, n(f) ? "Copied" : "Copy"), or(Ce, n(b));
        }), te("click", ue, R), te("change", C, (ce) => p({ blurEdge: ce.currentTarget.checked })), te("click", ae, () => _(yn)), te("click", de, () => _(Kn)), te("click", fe, L);
      }
      k(j, N);
    };
    W(U, (j) => {
      n(o) && j(re);
    });
  }
  P(() => {
    Q = Ae(z, 1, "tuner svelte-1hh0fwb", null, Q, { folded: !n(o) }), ke(ie, "title", n(o) ? "Fold away" : "Open"), x(q, n(o) ? "–" : "+");
  }), Ti("innerWidth", (j) => y(m, j, !0)), te("click", ie, () => y(o, !n(o))), k(e, z), ot();
}
gt(["click", "input", "change"]);
function Ea(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var hf = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), pf = /* @__PURE__ */ T('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), gf = /* @__PURE__ */ T('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), _f = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">loading…</div>'), bf = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), mf = /* @__PURE__ */ T('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), wf = /* @__PURE__ */ T('<p class="blurb"> </p>'), yf = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), kf = /* @__PURE__ */ T('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), xf = /* @__PURE__ */ T('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), Sf = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), Ef = /* @__PURE__ */ T("<div> </div>"), Tf = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!></div></div> <!> <!>', 1);
function Mf(e, t) {
  lt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ $("grid"), s = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ $(Ue([])), u = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(null), f = /* @__PURE__ */ $(Ue(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(null), w = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(!1), p = /* @__PURE__ */ $(!1), _ = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(Ue({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), R = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(0), z = /* @__PURE__ */ $(null), Q = /* @__PURE__ */ $(Ue({})), Z = /* @__PURE__ */ $("newest"), ie = /* @__PURE__ */ $(Ue(Su())), q = /* @__PURE__ */ $(null), U = /* @__PURE__ */ $(null), re = /* @__PURE__ */ $(!1), j = /* @__PURE__ */ $(Ue([])), N = /* @__PURE__ */ $(null), K = null;
  const I = /* @__PURE__ */ Y(() => Ms[n(s)]), G = /* @__PURE__ */ Y(() => n(I).table !== !1), ue = /* @__PURE__ */ Y(() => n(G) || n(I).tree === !0), be = /* @__PURE__ */ Y(() => n(I).sheet !== !1 && (n(o) !== null || !n(ue))), O = /* @__PURE__ */ Y(() => ({
    sort: n(Z),
    ...n(ie).on ? {
      stack: "on",
      ...n(ie).strictness === null ? {} : {
        strictness: String(n(ie).strictness),
        linkage: n(ie).linkage
      }
    } : {},
    ...Object.fromEntries(Object.entries(n(Q)).filter(([, M]) => M.length > 0))
  })), F = /* @__PURE__ */ Y(() => n(j).map((M) => M.key)), B = /* @__PURE__ */ Y(() => jd(n(j))), ne = /* @__PURE__ */ Y(() => qi(n(ie)));
  At(() => {
    n(ne), Gt(() => {
      y(j, [], !0);
    });
  }), At(() => {
    n(O), Gt(() => {
      y(N, null);
    });
  });
  const C = /* @__PURE__ */ Y(() => n(a) === "grid" ? `grid:${JSON.stringify(n(O))}` : `triage:${n(s)}:${JSON.stringify(n(o))}`), V = /* @__PURE__ */ Y(() => n(I).rule === !1 || n(f).size === 0 ? [] : n(l).filter((M) => n(f).has(M.key)).map((M) => n(I).toRule(M, n(i))).filter((M) => M && Ii(n(m)?.rules ?? [], M) !== "exclude")), se = /* @__PURE__ */ Y(() => (n(m)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), we = Bo();
  function Se(M) {
    y(R, String(M), !0);
  }
  async function ye(M) {
    try {
      return y(R, null), await M();
    } catch (le) {
      return Se(le), null;
    }
  }
  const ae = Ho(
    () => {
      y(b, !0), ye(async () => {
        const M = n(o)?.at === "end" || n(o)?.at === void 0 ? void 0 : 0, { stale: le, value: Pe } = await we(() => ft.counts(n(o), M));
        le || y(m, Pe, !0);
      }).finally(() => {
        y(b, !1);
      });
    },
    220
  );
  async function de() {
    y(g, "loading");
    const M = await ye(() => ft.files());
    y(g, M, !0), y(w, !1), y(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function fe(M = !1) {
    if (n(a) !== "triage" || !n(G)) {
      y(l, [], !0);
      return;
    }
    y(_, !0);
    const le = n(I).name === "source_folder" && n(i) ? { root: n(i) } : {};
    M && (le.live = "1");
    const Pe = await ye(() => ft.screen(n(I).name, le));
    y(l, Pe?.rows ?? [], !0), y(_, !1);
  }
  let me = !1;
  At(() => {
    n(s), n(a), Gt(() => {
      y(u, null), y(o, null), y(i, null), ce(), n(a) === "triage" && (fe(), ae.now(), me || (me = !0, de()));
    });
  }), At(() => {
    n(i), Gt(() => {
      n(a) === "triage" && (ce(), fe());
    });
  }), Mn(() => {
    ye(async () => {
      y(z, await ft.facets(), !0);
    });
  }), At(() => {
    const M = n(z)?.stacking?.settings;
    M && Gt(() => {
      const le = Eu(n(ie), M);
      le !== n(ie) && y(ie, Rs(le), !0);
    });
  });
  function Ce(M, le) {
    y(Q, { ...n(Q), [M]: le }, !0);
  }
  function ee(M) {
    if (n(I).sheet !== !1) {
      if (n(I).drill && !n(i)) {
        y(u, M.key, !0), y(
          o,
          {
            ...n(I).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, M.key, !0);
        return;
      }
      y(u, M.key, !0), y(
        o,
        {
          ...n(I).toRule(M, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ae();
    }
  }
  function Te(M, le, Pe) {
    const We = new Set(n(f)), ut = !We.has(M.key), Zt = Pe && n(v) !== null ? n(l).findIndex((It) => It.key === n(v)) : -1, [qt, _n] = Zt < 0 ? [le, le] : Zt < le ? [Zt, le] : [le, Zt];
    for (let It = qt; It <= _n; It++)
      ut ? We.add(n(l)[It].key) : We.delete(n(l)[It].key);
    y(f, We, !0), y(v, M.key, !0);
  }
  function ce() {
    y(f, /* @__PURE__ */ new Set(), !0), y(v, null);
  }
  function E(M) {
    y(o, M, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), ae();
  }
  function A(M = !1) {
    y(o, null), y(u, null), M && y(i, null), ae.now();
  }
  async function X() {
    y(
      w,
      !0
      // the distinct-content number now says so on its face
    ), Jl(L), await fe(), ae.now();
  }
  async function oe() {
    if (!n(o)) return;
    y(p, !0);
    const M = n(o).at === "end" ? void 0 : 0, le = await ye(() => ft.addRule(
      {
        column: n(o).column,
        op: n(o).op,
        value: n(o).value,
        decision: n(o).decision ?? "exclude",
        note: `screen ${n(I).id} ${n(I).title}`
      },
      M
    ));
    y(p, !1), le && (y(o, null), y(u, null), await X());
  }
  async function Ee() {
    const M = n(V);
    if (!M.length) {
      ce();
      return;
    }
    y(p, !0);
    for (const le of M)
      if (!await ye(() => ft.addRule({
        column: le.column,
        op: le.op,
        value: le.value,
        decision: "exclude",
        note: `screen ${n(I).id} ${n(I).title}`
      }))) break;
    y(p, !1), ce(), y(o, null), y(u, null), await X();
  }
  async function _e(M) {
    if (!M || ns(n(se), M)) return;
    y(p, !0);
    const le = await ye(() => ft.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${n(I).id} ${n(I).title}`
    }));
    y(p, !1), le && await X();
  }
  const he = (M) => _e(Li(M.p ?? "")), Ie = (M) => _e(M.key);
  async function tt(M) {
    y(p, !0), await ye(() => ft.deleteRule(M.id)), y(p, !1), await X();
  }
  async function Xe(M, le) {
    y(p, !0), await ye(() => ft.moveRule(M.id, le)), y(p, !1), await X();
  }
  async function nt() {
    await ye(async () => {
      y(z, await ft.facets(), !0);
    });
  }
  async function xt(M, le) {
    const Pe = await ye(() => ft.override(M.s, le));
    return Pe ? (y(w, !0), ae(), Pe.decision) : M.o ?? null;
  }
  async function ct(M) {
    if (n(a) !== "grid") return ft.page(n(o), M);
    const le = n(C), Pe = await ft.photos({ limit: 500, ...n(O), ...M || {} });
    return n(j).length && le === n(C) && y(j, Ad(n(j), Pe.photos.map(Ur)), !0), Pe;
  }
  const _t = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function H(M, le, Pe, We = !1) {
    if (n(a) === "grid") {
      if (n(re)) {
        if (We && n(N) !== null) {
          const ut = n(U)?.itemsBetween(n(N), Pe) ?? [];
          y(j, Ls(n(j), ut.map(Ur), !J(M)), !0);
        } else
          y(j, Pd(n(j), Ur(M)), !0);
        y(N, Pe, !0);
        return;
      }
      y(
        q,
        {
          frames: _t(M),
          cover: M.id,
          origin: Ds(le),
          at: Pe
        },
        !0
      );
      return;
    }
    ye(() => ft.revealOrigin(M.id));
  }
  const J = (M) => n(j).some((le) => le.key === rs(M));
  function pe(M, le) {
    K = {
      from: n(j),
      adding: M === null || !J(M)
    }, le !== null && y(N, le, !0);
  }
  function Me(M) {
    y(j, Ls(K.from, M.map(Ur), K.adding), !0);
  }
  function Ke() {
    K = null;
  }
  function Qe() {
    y(j, [], !0), y(N, null);
  }
  const Ye = /* @__PURE__ */ Y(() => n(q) !== null && Ea(n(q).at, -1, n(S).count, n(S).exhausted) !== null), Fe = /* @__PURE__ */ Y(() => n(q) !== null && Ea(n(q).at, 1, n(S).count, n(S).exhausted) !== null), qe = 120;
  let Je = !1, rt = 0;
  async function $e(M, le = !1) {
    const Pe = performance.now();
    if (!n(q) || Je || le && Pe - rt < qe) return;
    const We = Ea(n(q).at, M, n(S).count, n(S).exhausted);
    if (We !== null) {
      rt = Pe, Je = !0;
      try {
        const ut = await n(U)?.walkTo(We);
        if (!ut || !n(q)) return;
        y(
          q,
          {
            frames: _t(ut.item),
            cover: ut.item.id,
            origin: Ds(ut.tile),
            at: We
          },
          !0
        );
      } finally {
        Je = !1;
      }
    }
  }
  async function xe() {
    const M = n(q)?.at ?? null;
    y(q, null), await Xa(), M !== null && n(U)?.focusTile(M);
  }
  function D(M) {
    ye(() => ft.revealPhoto(M.id));
  }
  function ge() {
    ye(() => navigator.clipboard.writeText(Nd(
      {
        stacking: n(ie),
        sort: n(Z),
        filters: n(Q)
      },
      n(j)
    )));
  }
  var je = Tf(), Ge = Be(je);
  {
    var Oe = (M) => {
      Wu(M, {
        get facets() {
          return n(z);
        },
        get filters() {
          return n(Q);
        },
        get sort() {
          return n(Z);
        },
        get stacking() {
          return n(ie);
        },
        get total() {
          return n(S).total;
        },
        get tiles() {
          return n(S).tiles;
        },
        get loading() {
          return n(S).loading;
        },
        get selecting() {
          return n(re);
        },
        get selectedTally() {
          return n(B);
        },
        onfilter: Ce,
        onsort: (le) => y(Z, le, !0),
        onstack: (le) => y(ie, Rs(le), !0),
        onclear: () => y(Q, {}, !0),
        onselecting: (le) => y(re, le, !0),
        onshare: ge,
        ondeselect: Qe,
        ontriage: () => y(a, "triage")
      });
    };
    W(Ge, (M) => {
      n(a) === "grid" && M(Oe);
    });
  }
  var Re = d(Ge, 2);
  {
    var Ve = (M) => {
      vf(M, {});
    };
    W(Re, (M) => {
      r && M(Ve);
    });
  }
  var at = d(Re, 2);
  let Pt;
  var dt = c(at);
  {
    var jt = (M) => {
      var le = mf(), Pe = c(le), We = c(Pe), ut = d(Pe, 2);
      He(ut, 21, () => Ms, Ot, (Ct, Qt, An) => {
        var Rn = hf();
        let tr;
        var nr = c(Rn), et = c(nr), Nt = d(nr, 1, !0);
        P(() => {
          tr = Ae(Rn, 1, "nav svelte-1n46o8q", null, tr, { on: An === n(s) }), x(et, n(Qt).id), x(Nt, n(Qt).title);
        }), te("click", Rn, () => y(s, An, !0)), k(Ct, Rn);
      });
      var Zt = d(ut, 2);
      {
        var qt = (Ct) => {
          var Qt = bf(), An = Be(Qt), Rn = c(An);
          {
            var tr = (St) => {
              var Mt = pf(), rr = Be(Mt), xr = /* @__PURE__ */ Y(() => A.bind(null, !0)), fa = d(rr, 2), va = c(fa);
              P(() => x(va, `inside ${n(i) ?? ""}`)), te("click", rr, function(...ha) {
                n(xr)?.apply(this, ha);
              }), k(St, Mt);
            }, nr = (St) => {
              var Mt = gf(), rr = c(Mt);
              P(() => x(rr, n(I).relive)), te("click", Mt, () => fe(!0)), k(St, Mt);
            };
            W(Rn, (St) => {
              n(I).drill && n(i) ? St(tr) : n(I).relive && St(nr, 1);
            });
          }
          var et = d(An, 2);
          {
            var Nt = (St) => {
              var Mt = _f();
              k(St, Mt);
            };
            W(et, (St) => {
              n(_) && St(Nt);
            });
          }
          var Pn = d(et, 2);
          {
            let St = /* @__PURE__ */ Y(() => n(m)?.rules ?? []);
            Gd(Pn, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(I);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(f);
              },
              get rules() {
                return n(St);
              },
              get picked() {
                return n(u);
              },
              onpick: ee,
              oncheck: Te
            });
          }
          k(Ct, Qt);
        };
        W(Zt, (Ct) => {
          n(G) && Ct(qt);
        });
      }
      var _n = d(Zt, 2);
      {
        var It = (Ct) => {
          rf(Ct, {
            get root() {
              return wr;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(se);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(p);
            },
            onload: (Qt) => ye(() => ft.tree(Qt)),
            onpick: ee,
            onexclude: Ie
          });
        };
        W(_n, (Ct) => {
          n(I).tree && Ct(It);
        });
      }
      var er = d(_n, 2);
      {
        let Ct = /* @__PURE__ */ Y(() => n(m)?.rules ?? []), Qt = /* @__PURE__ */ Y(() => n(m)?.unmatched ?? null);
        Md(er, {
          get rules() {
            return n(Ct);
          },
          get unmatched() {
            return n(Qt);
          },
          get busy() {
            return n(p);
          },
          ondelete: tt,
          onmove: Xe
        });
      }
      var Hr = d(er, 2);
      gd(Hr, { oncomplete: nt }), te("click", We, () => y(a, "grid")), k(M, le);
    };
    W(dt, (M) => {
      n(a) === "triage" && M(jt);
    });
  }
  var Bt = d(dt, 2), Ht = c(Bt);
  {
    var Ze = (M) => {
      var le = Sf(), Pe = Be(le), We = c(Pe), ut = d(Pe, 2), Zt = c(ut), qt = d(ut, 2);
      {
        var _n = (et) => {
          var Nt = wf(), Pn = c(Nt);
          P(() => x(Pn, n(I).note)), k(et, Nt);
        };
        W(qt, (et) => {
          n(I).note && et(_n);
        });
      }
      var It = d(qt, 2);
      {
        var er = (et) => {
          id(et, {
            get screen() {
              return n(I);
            }
          });
        };
        W(It, (et) => {
          n(I).name === "dimensions" && et(er);
        });
      }
      var Hr = d(It, 2);
      xu(Hr, {
        get counts() {
          return n(m);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(w);
        },
        get candidate() {
          return n(o);
        },
        get busy() {
          return n(b);
        },
        onfiles: de
      });
      var Ct = d(Hr, 2);
      {
        var Qt = (et) => {
          var Nt = yf(), Pn = c(Nt), St = c(Pn), Mt = d(Pn, 2), rr = c(Mt), xr = d(Mt, 2), fa = d(xr, 2), va = c(fa);
          {
            var ha = (jn) => {
              var ar = On("already excluded — nothing left to write");
              k(jn, ar);
            }, Ki = (jn) => {
              var ar = On();
              P((Wi) => x(ar, `one exclude rule each, at the end of the order${Wi ?? ""}`), [
                () => n(V).length < n(f).size ? ` · ${De(n(f).size - n(V).length)} already excluded, skipped` : ""
              ]), k(jn, ar);
            };
            W(va, (jn) => {
              n(V).length ? jn(Ki, -1) : jn(ha);
            });
          }
          P(
            (jn, ar) => {
              x(St, `${jn ?? ""} ticked`), Mt.disabled = n(p) || !n(V).length, x(rr, ar), xr.disabled = n(p);
            },
            [
              () => De(n(f).size),
              () => n(p) ? "saving…" : `Exclude ${De(n(V).length)}`
            ]
          ), te("click", Mt, Ee), te("click", xr, ce), k(et, Nt);
        };
        W(Ct, (et) => {
          n(f).size && et(Qt);
        });
      }
      var An = d(Ct, 2);
      kd(An, {
        get candidate() {
          return n(o);
        },
        get screen() {
          return n(I);
        },
        get saving() {
          return n(p);
        },
        onedit: E,
        onconfirm: oe,
        onclear: A
      });
      var Rn = d(An, 2);
      {
        var tr = (et) => {
          var Nt = kf(), Pn = c(Nt);
          P((St, Mt) => x(Pn, `${St ?? ""}${Mt ?? ""} loaded${n(S).exhausted ? " · all of them" : ""}${n(S).loading ? " · loading…" : ""} `), [
            () => De(n(S).count),
            () => n(S).total ? " of " + De(n(S).total) : ""
          ]), k(et, Nt);
        }, nr = (et) => {
          var Nt = xf();
          k(et, Nt);
        };
        W(Rn, (et) => {
          n(be) ? et(tr) : n(I).sheet === !1 && et(nr, 1);
        });
      }
      P(() => {
        x(We, `${n(I).id ?? ""} · ${n(I).title ?? ""}`), x(Zt, n(I).blurb);
      }), k(M, le);
    };
    W(Ht, (M) => {
      n(a) === "triage" && M(Ze);
    });
  }
  var Tt = d(Ht, 2);
  {
    var gn = (M) => {
      {
        let le = /* @__PURE__ */ Y(() => n(a) === "grid" ? null : n(m)?.page_paths ?? null), Pe = /* @__PURE__ */ Y(() => n(a) === "triage"), We = /* @__PURE__ */ Y(() => n(a) === "grid" && n(re));
        mr(
          Dd(M, {
            get key() {
              return n(C);
            },
            fetchPage: ct,
            get total() {
              return n(le);
            },
            get triage() {
              return n(Pe);
            },
            get excludedDirs() {
              return n(se);
            },
            get selecting() {
              return n(We);
            },
            get selectedKeys() {
              return n(F);
            },
            onActivate: H,
            onOverride: xt,
            onExcludeFolder: he,
            onSweepStart: pe,
            onSweepMove: Me,
            onSweepEnd: Ke,
            onState: (ut) => y(S, { ...n(S), ...ut }, !0)
          }),
          (ut) => y(U, ut, !0),
          () => n(U)
        );
      }
    };
    W(Tt, (M) => {
      (n(be) || n(a) === "grid") && M(gn);
    });
  }
  var sn = d(at, 2);
  {
    var Dn = (M) => {
      ed(M, {
        get frames() {
          return n(q).frames;
        },
        get cover() {
          return n(q).cover;
        },
        get origin() {
          return n(q).origin;
        },
        get back() {
          return n(Ye);
        },
        get forward() {
          return n(Fe);
        },
        onstep: $e,
        onreveal: D,
        onclose: xe
      });
    };
    W(sn, (M) => {
      n(q) && M(Dn);
    });
  }
  var Bn = d(sn, 2);
  {
    var yt = (M) => {
      var le = Ef();
      let Pe;
      var We = c(le);
      P(() => {
        Pe = Ae(le, 1, "status", null, Pe, { bare: n(a) === "grid" }), x(We, n(R));
      }), k(M, le);
    };
    W(Bn, (M) => {
      n(R) && M(yt);
    });
  }
  P(() => Pt = Ae(at, 1, "shell", null, Pt, { bare: n(a) === "grid" })), k(e, je), ot();
}
gt(["click"]);
bc();
$a();
go(location.pathname === "/add" ? vu : Mf, { target: document.getElementById("app") });
